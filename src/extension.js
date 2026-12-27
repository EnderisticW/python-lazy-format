'use strict';

const vscode = require('vscode');
const { canFormat, formatLine } = require('./format');
const { SyntaxCache } = require('./syntax');

const MAX_DOCUMENT_LENGTH = 1000000;

function enabled(document) {
  return document.languageId === 'python' &&
    vscode.workspace.getConfiguration('pythonLazyFormat', document).get('enabled', true);
}

function documentSize(document) {
  return document.offsetAt(document.lineAt(document.lineCount - 1).range.end);
}

function activate(context) {
  const cache = new SyntaxCache();

  function warmup(editor) {
    const doc = editor?.document;
    if (!doc || !enabled(doc)) return;
    if (documentSize(doc) <= MAX_DOCUMENT_LENGTH) cache.get(doc).catch(reportError);
  }

  async function onChange(event) {
    const { document, contentChanges } = event;
    cache.changed(document, contentChanges);
    const editor = vscode.window.activeTextEditor;
    if (!editor || editor.document !== document || event.reason !== undefined ||
        contentChanges.length !== 1 || editor.selections.length !== 1) return;

    // Observe the resulting edit instead of taking over the Enter key.
    const change = contentChanges[0];
    if (change.rangeLength !== 0 || !/^\r?\n[ \t]*$/.test(change.text) || !enabled(document)) return;
    const index = change.range.start.line;
    const line = document.lineAt(index);
    if (index + 1 >= document.lineCount || document.lineAt(index + 1).text.trim() ||
        !canFormat(line.text) || documentSize(document) > MAX_DOCUMENT_LENGTH) return;
    // A raw string can continue after an escaped newline without triple quotes.
    if (index > 0 && document.lineAt(index - 1).text.endsWith('\\')) return;

    const version = document.version;
    const start = document.offsetAt(line.range.start) -
      (document.eol === vscode.EndOfLine.CRLF ? index : 0);
    const tree = await cache.get(document);
    if (!tree || document.isClosed || document.version !== version ||
        vscode.window.activeTextEditor !== editor) return;
    const formatted = formatLine(tree, start, line.text);
    if (formatted === line.text) return;

    // VS Code checks the document version before applying the edit. Never
    // replay a stale replacement over code the user has since typed.
    await editor.edit(edit => edit.replace(line.range, formatted), {
      undoStopBefore: false, undoStopAfter: true,
    });
  }

  context.subscriptions.push(
    vscode.workspace.onDidChangeTextDocument(event => onChange(event).catch(reportError)),
    vscode.window.onDidChangeActiveTextEditor(warmup),
  );
  warmup(vscode.window.activeTextEditor);
}

function reportError(error) {
  console.error('[python-lazy-format]', error);
}

module.exports = { activate };
