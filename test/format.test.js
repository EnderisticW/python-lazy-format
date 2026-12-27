'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { parser } = require('@lezer/python');
const { formatLine } = require('../src/format');

function format(line, before = '', after = '\n') {
  return formatLine(parser.parse(before + line + after), before.length, line);
}

const examples = [
  ['a=1+2+[3,4,5]', 'a = 1 + 2 + [3, 4, 5]'],
  ['  a  =1 +  2+ [ 3 ,4,5 ]', '  a = 1 + 2 + [3, 4, 5]'],
  ['\treturn a+b', '\treturn a + b'],
  ['if(x!=0 and y>=2):', 'if (x != 0 and y >= 2):'],
  ['if not(a or b):', 'if not (a or b):'],
  ['while (result:=read()):', 'while (result := read()):'],
  ['def add(a,b):', 'def add(a, b):'],
  ['def f(x=-1,y:int=2)->str:', 'def f(x=-1, y: int = 2) -> str:'],
  ['def f(a,/,*,k=True):', 'def f(a, /, *, k=True):'],
  ['f=lambda x=1,y=2:x+y', 'f = lambda x=1, y=2: x + y'],
  ['print ( "Hi,there", x ,end ="" )', 'print("Hi,there", x, end="")'],
  ['obj . f(a=1,*args,**kwargs)', 'obj.f(a=1, *args, **kwargs)'],
  ['x=-1*-2+3**-4', 'x = -1 * -2 + 3 ** -4'],
  ['x+=a//2%3', 'x += a // 2 % 3'],
  ['n=1_000+0xff+3.2e-5', 'n = 1_000 + 0xff + 3.2e-5'],
  ['x=~mask&0x0f|2', 'x = ~mask & 0x0f | 2'],
  ['matrix=a@b', 'matrix = a @ b'],
  ['@app.route("/",methods=["POST","GET"])', '@app.route("/", methods=["POST", "GET"])'],
  ['d={"a":1,"b":[2,3],**rest}', 'd = {"a": 1, "b": [2, 3], **rest}'],
  ['x=a[1:4,:: -1, :2]', 'x = a[1:4, ::-1, :2]'],
  ['a=[*xs,*ys]', 'a = [*xs, *ys]'],
  ['x=[i*i for i in range(1,4) if i%2==0]', 'x = [i * i for i in range(1, 4) if i % 2 == 0]'],
  ['a,b=b,a;print(a,b)', 'a, b = b, a; print(a, b)'],
  ['from ..utils import foo,bar', 'from ..utils import foo, bar'],
  ['s="x=1+2, # hi"#a=b+3', 's = "x=1+2, # hi"  #a=b+3'],
  ['提示=f"😸{a+b=}, {x:>3}"', '提示 = f"😸{a+b=}, {x:>3}"'],
  ['s=r"a=1+2,3"', 's = r"a=1+2,3"'],
  ['s="He said \\"x=2\\""', 's = "He said \\"x=2\\""'],
  ['s="""a=1,2"""', 's = """a=1,2"""'],
];

for (const [input, expected] of examples) {
  test(input, () => {
    assert.equal(format(input), expected);
    assert.equal(format(expected), expected, 'a second pass should preserve the result');
  });
}

test('leave comments, skipped lines and ambiguous input alone', () => {
  for (const line of ['', '\t', '  # a=1,2', 'x=1+2 # fmt: skip', 'x=1 .real',
    'x=1.e-3', 's="missing', 's="abc\\"', 'x=1+', 'a=1+2\\', 'print中文(a,b)',
    'x=' + '1'.repeat(10001)]) {
    assert.equal(format(line), line);
  }
});

test('leave lines within multiline strings alone, even with no closing delimiter yet', () => {
  const line = 'a=1+2+[3,4,5]';
  for (const before of ['s="""\n', "r'''\n", 'f"""text\n', 's="first\\\n']) {
    assert.equal(format(line, before), line);
  }
  assert.equal(format(line, 's="""\n', '\n"""\n'), line);
  assert.equal(format('s="""a=1+2', '', '\nmore\n"""\n'), 's="""a=1+2');
  assert.equal(format('a=2+3', 's="""\n文🌿\n"""\n'), 'a = 2 + 3');
});

test('respect the surrounding statement across line breaks', () => {
  assert.equal(format('    x=1,y=2,', 'f(\n', '\n)'), '    x=1, y=2,');
  assert.equal(format('    x=1+2', 'if one:\n', '\n    '), '    x = 1 + 2');
  assert.equal(format('    case Point(x=1,y=2):', 'match p:\n'), '    case Point(x=1, y=2):');
});
