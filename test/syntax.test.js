'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { parser } = require('@lezer/python');
const { SyntaxCache } = require('../src/syntax');
const { formatLine } = require('../src/format');

for (const newline of ['\n', '\r\n']) {
  test('incremental parsing with ' + JSON.stringify(newline), async () => {
    const cache = new SyntaxCache();
    let source = ('名 = "🌿"' + newline).repeat(150) + 'a=1+2';
    const document = {
      eol: newline.length, version: 1, isClosed: false, getText: () => source,
    };
    function replace(offset, length, text) {
      const lineAt = pos => source.slice(0, pos).split(newline).length - 1;
      const change = {
        rangeOffset: offset, rangeLength: length, text,
        range: { start: { line: lineAt(offset) }, end: { line: lineAt(offset + length) } },
      };
      source = source.slice(0, offset) + text + source.slice(offset + length);
      document.version++;
      cache.changed(document, [change]);
    }
    async function check(expected) {
      const tree = await cache.get(document);
      const normalized = source.split(newline).join('\n');
      assert.equal(tree.toString(), parser.parse(normalized).toString());
      assert.equal(formatLine(tree, normalized.indexOf('a=1+2'), 'a=1+2'), expected);
    }
    await check('a = 1 + 2');
    replace(source.length, 0, newline);
    await check('a = 1 + 2');
    const open = 's="""' + newline;
    replace(0, 0, open);
    replace(source.length, 0, '"""' + newline);
    await check('a=1+2');
    replace(source.length - 3 - newline.length, 3 + newline.length, '');
    replace(0, open.length, '');
    await check('a = 1 + 2');
  });
}

test('a stale parse cannot update the document cache', async () => {
  const cache = new SyntaxCache();
  let source = ('x = [1,2,3]\n').repeat(3000);
  const document = { eol: 1, version: 1, getText: () => source };
  const pending = cache.get(document);
  source = 'x=42\n';
  document.version++;
  cache.changed(document, []);
  await pending;
  const tree = await cache.get(document);
  assert.equal(tree.length, source.length);
  assert.equal(formatLine(tree, 0, 'x=42'), 'x = 42');
});
