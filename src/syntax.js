'use strict';

const { parser } = require('@lezer/python');
const { TreeFragment } = require('@lezer/common');

// Smaller reusable fragments keep the work near the user's edit.
const python = parser.configure({ bufferLength: 256 });

class SyntaxCache {
  constructor() {
    this.entries = new WeakMap();
  }

  // A change is in old document coordinates. The parser sees LF throughout,
  // so CRLF files have one fewer character per preceding line.
  changed(document, changes) {
    const entry = this.entries.get(document);
    if (!entry) return;
    if (entry.version + 1 !== document.version || changes.length !== 1 ||
        entry.eol !== document.eol || !entry.fragments) {
      this.entries.delete(document);
      return;
    }
    const change = changes[0];
    const { start, end } = change.range;
    const crlf = entry.eol === 2;
    const from = change.rangeOffset - (crlf ? start.line : 0);
    const oldLength = change.rangeLength - (crlf ? end.line - start.line : 0);
    const newLength = crlf ? change.text.replace(/\r\n/g, '\n').length : change.text.length;
    entry.fragments = TreeFragment.applyChanges(entry.fragments, [
      { fromA: from, toA: from + oldLength, fromB: from, toB: from + newLength },
    ]);
    entry.version = document.version;
    entry.task = null;
  }

  get(document) {
    let entry = this.entries.get(document);
    if (!entry || entry.version !== document.version) {
      entry = { version: document.version, eol: document.eol };
      this.entries.set(document, entry);
    }
    return entry.task ??= this.parse(document, entry);
  }

  async parse(document, entry) {
    const version = document.version;
    const source = document.getText().replace(/\r\n/g, '\n');
    const job = python.startParse(source, entry.fragments);
    // Yield regularly on cold parses so large files don't block other extensions.
    for (;;) {
      const deadline = Date.now() + 12;
      do {
        const tree = job.advance();
        if (tree) {
          entry.fragments = TreeFragment.addTree(tree);
          return tree;
        }
      } while (Date.now() < deadline);
      await new Promise(resolve => setTimeout(resolve, 0));
      if (document.isClosed || document.version !== version) return null;
    }
  }
}

module.exports = { SyntaxCache };
