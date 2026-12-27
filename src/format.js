'use strict';

// Work on token boundaries only. All offsets, including VS Code's, are UTF-16.
const literalKinds = new Set(['String', 'FormatString']);
const atomicKinds = new Set([...literalKinds, 'Comment', 'ArithOp', 'BitOp', 'LogicOp']);
const attachedBrackets = new Set([
  'ArgList', 'ParamList', 'PatternArgList', 'Subscript', 'TypeParamList',
]);

function canFormat(line) {
  return line.length <= 10000 && !/^[ \t]*(?:#|$)/.test(line) && !line.includes('\f');
}

function isCompleteString(text) {
  const quote = text.match(/^[rubf]*("""|'''|"|')/i)?.[1];
  if (!quote || !text.endsWith(quote) || text.length < text.indexOf(quote) + 2 * quote.length) {
    return false;
  }
  // The parser can recover at a newline even without a closing quote.
  let i = text.length - quote.length;
  while (text[i - 1] === '\\') i--;
  return (text.length - quote.length - i) % 2 === 0;
}

function tokensForLine(tree, start, line) {
  const end = start + line.length;
  const tokens = [];
  let unsafe = false;
  tree.iterate({
    from: start, to: end,
    enter(ref) {
      if (unsafe) return false;
      if (ref.type.isError) {
        unsafe = true;
        return false;
      }
      const node = ref.node;
      if (!atomicKinds.has(node.name) && node.firstChild) return;
      if (node.from === node.to || node.to <= start || node.from >= end) return false;

      // Never treat the contents of a multiline string as a Python statement.
      if (node.from < start || node.to > end) {
        unsafe = true;
        return false;
      }
      const from = node.from - start;
      const to = node.to - start;
      const text = line.slice(from, to);
      if (literalKinds.has(node.name) && !isCompleteString(text)) unsafe = true;
      if (node.name === 'Comment' && /^#\s*fmt:\s*(skip|off)\b/i.test(text)) unsafe = true;

      // Lezer leaves a few punctuation marks unnamed (e.g. a return arrow).
      // Explicitly recognize those gaps. Never discard unknown source text.
      const prev = tokens[tokens.length - 1];
      const gapStart = prev?.to ?? 0;
      const gap = line.slice(gapStart, from);
      // The grammar accepts the legacy print statement and can split the
      // identifier in print中文(1). Don't insert a space inside a name.
      if (prev?.kind === 'print' && !gap && node.name === 'VariableName') unsafe = true;
      const mark = gap.trim();
      if (mark) {
        if (!prev || !['->', '/', '='].includes(mark)) {
          unsafe = true;
          return false;
        }
        tokens.push({
          text: mark,
          compactEqual: mark === '=' && prev.parent === 'KeywordPattern',
        });
      }

      const parent = node.parent?.name;
      const compactEqual = text === '=' && (parent === 'ArgList' || parent === 'KeywordPattern' ||
        (parent === 'ParamList' && node.prevSibling?.name !== 'TypeDef'));
      const prefix = (parent === 'UnaryExpression' && ['+', '-', '~'].includes(text)) ||
        (parent === 'LiteralPattern' && text === '-' && !node.prevSibling) ||
        (node.name === '*' && parent !== 'TryStatement' && parent !== 'ImportStatement') ||
        node.name === '**' || node.name === 'At';
      tokens.push({ text, to, parent, kind: node.name, compactEqual, prefix });
      return false;
    },
  });
  const last = tokens[tokens.length - 1];
  if (unsafe || !last || !/^[ \t]*$/.test(line.slice(last.to))) return null;
  return tokens;
}

function spaceBetween(left, right) {
  const a = left.text;
  const b = right.text;
  if (right.kind === 'Comment') return '  ';
  if (a === 'except' && b === '*') return '';
  if (a === 'from' || b === 'import') return ' ';
  if (a === '.' || b === '.' || (a === '...' && left.parent === 'ImportStatement')) return '';
  if (a === '(' || a === '[' || a === '{' || [')', ']', '}', ',', ';'].includes(b)) return '';
  if (a === ',' || a === ';') return ' ';
  if (b === ':' || (a === ':' && left.parent === 'Slice')) return '';
  if ((b === '(' || b === '[') && attachedBrackets.has(right.parent)) return '';
  if (left.compactEqual || right.compactEqual || left.prefix) return '';
  return ' ';
}

function formatLine(tree, start, line) {
  if (!canFormat(line)) return line;
  const tokens = tokensForLine(tree, start, line);
  if (!tokens || tokens.length < 2) return line;
  let result = line.slice(0, tokens[0].to);
  for (let i = 1; i < tokens.length; i++) {
    const left = tokens[i - 1];
    const right = tokens[i];
    // A dot after a number may be a decimal point (1.e+3) or require a gap
    // for attribute lookup (1 .real). Leave ambiguous numeric lines alone.
    if (right.text === '.' && (left.kind === 'Number' || left.kind === 'Ellipsis')) return line;
    result += spaceBetween(left, right) + right.text;
  }
  return result + line.slice(tokens[tokens.length - 1].to);
}

module.exports = { canFormat, formatLine };
