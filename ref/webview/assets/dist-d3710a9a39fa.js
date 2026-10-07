import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { c as t, f as n, g as r } from "./dist-c49309ceeb35.js";
import {
  A as i,
  S as a,
  T as o,
  g as s,
  m as c,
  o as l,
  r as u,
  v as d,
} from "./dist-83074df72a1b.js";
import { a as f, i as p, n as m, o as h } from "./dist-33bbf047d197.js";
import { n as g, t as _ } from "./dist-340268e76fe9.js";
function v(e) {
  return (t, n, r) => {
    if (r) return !1;
    let i = t.node.getChild(`VariableName`);
    return (i && n(i, e), !0);
  };
}
function y(e, n) {
  let r = w.get(n);
  if (r) return r;
  let i = [],
    a = !0;
  function o(t, n) {
    let r = e.sliceString(t.from, t.to);
    i.push({ label: r, type: n });
  }
  return (
    n.cursor(t.IncludeAnonymous).iterate((t) => {
      if (t.name) {
        let e = E[t.name];
        if ((e && e(t, o, a)) || (!a && T.has(t.name))) return !1;
        a = !1;
      } else if (t.to - t.from > 8192) {
        for (let n of y(e, t.node)) i.push(n);
        return !1;
      }
    }),
    w.set(n, i),
    i
  );
}
function b(e) {
  let t = i(e.state).resolveInner(e.pos, -1);
  if (O.indexOf(t.name) > -1) return null;
  let n =
    t.name == `VariableName` ||
    (t.to - t.from < 20 && D.test(e.state.sliceDoc(t.from, t.to)));
  if (!n && !e.explicit) return null;
  let r = [];
  for (let n = t; n; n = n.parent)
    T.has(n.name) && (r = r.concat(y(e.state.doc, n)));
  return { options: r, from: n ? t.from : e.pos, validFor: D };
}
function x(e) {
  let { node: t, pos: n } = e,
    r = e.lineIndent(n, -1),
    i = null;
  for (;;) {
    let a = t.childBefore(n);
    if (!a) break;
    if (a.name == `Comment`) n = a.from;
    else if (a.name == `Body` || a.name == `MatchBody`)
      (e.baseIndentFor(a) + e.unit <= r && (i = a), (t = a));
    else if (a.name == `MatchClause`) t = a;
    else if (a.type.is(`Statement`)) t = a;
    else break;
  }
  return i;
}
function S(e, t) {
  let n = e.baseIndentFor(t),
    r = e.lineAt(e.pos, -1),
    i = r.from + r.text.length;
  return (/^\s*($|#)/.test(r.text) &&
    e.node.to < i + 100 &&
    !/\S/.test(e.state.sliceDoc(i, e.node.to)) &&
    e.lineIndent(e.pos, -1) <= n) ||
    (/^\s*(else:|elif |except |finally:|case\s+[^=:]+:)/.test(e.textAfter) &&
      e.lineIndent(e.pos, -1) > n)
    ? null
    : n + e.unit;
}
function C() {
  return new l(M, [
    M.data.of({ autocomplete: b }),
    M.data.of({ autocomplete: j }),
  ]);
}
var w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (_(),
      o(),
      r(),
      f(),
      (w = new n()),
      (T = new Set([
        `Script`,
        `Body`,
        `FunctionDefinition`,
        `ClassDefinition`,
        `LambdaExpression`,
        `ForStatement`,
        `MatchClause`,
      ])),
      (E = {
        FunctionDefinition: v(`function`),
        ClassDefinition: v(`class`),
        ForStatement(e, t, n) {
          if (n) {
            for (let n = e.node.firstChild; n; n = n.nextSibling)
              if (n.name == `VariableName`) t(n, `variable`);
              else if (n.name == `in`) break;
          }
        },
        ImportStatement(e, t) {
          let { node: n } = e,
            r = n.firstChild?.name == `from`;
          for (let e = n.getChild(`import`); e; e = e.nextSibling)
            e.name == `VariableName` &&
              e.nextSibling?.name != `as` &&
              t(e, r ? `variable` : `namespace`);
        },
        AssignStatement(e, t) {
          for (let n = e.node.firstChild; n; n = n.nextSibling)
            if (n.name == `VariableName`) t(n, `variable`);
            else if (n.name == `:` || n.name == `AssignOp`) break;
        },
        ParamList(e, t) {
          for (let n = null, r = e.node.firstChild; r; r = r.nextSibling)
            (r.name == `VariableName` &&
              (!n || !/\*|AssignOp/.test(n.name)) &&
              t(r, `variable`),
              (n = r));
        },
        CapturePattern: v(`variable`),
        AsPattern: v(`variable`),
        __proto__: null,
      }),
      (D = /^[\w\xa1-\uffff][\w\d\xa1-\uffff]*$/),
      (O = [`String`, `FormatString`, `Comment`, `PropertyName`]),
      (k = [
        `__annotations__`,
        `__builtins__`,
        `__debug__`,
        `__doc__`,
        `__import__`,
        `__name__`,
        `__loader__`,
        `__package__`,
        `__spec__`,
        `False`,
        `None`,
        `True`,
      ]
        .map((e) => ({ label: e, type: `constant` }))
        .concat(
          `ArithmeticError.AssertionError.AttributeError.BaseException.BlockingIOError.BrokenPipeError.BufferError.BytesWarning.ChildProcessError.ConnectionAbortedError.ConnectionError.ConnectionRefusedError.ConnectionResetError.DeprecationWarning.EOFError.Ellipsis.EncodingWarning.EnvironmentError.Exception.FileExistsError.FileNotFoundError.FloatingPointError.FutureWarning.GeneratorExit.IOError.ImportError.ImportWarning.IndentationError.IndexError.InterruptedError.IsADirectoryError.KeyError.KeyboardInterrupt.LookupError.MemoryError.ModuleNotFoundError.NameError.NotADirectoryError.NotImplemented.NotImplementedError.OSError.OverflowError.PendingDeprecationWarning.PermissionError.ProcessLookupError.RecursionError.ReferenceError.ResourceWarning.RuntimeError.RuntimeWarning.StopAsyncIteration.StopIteration.SyntaxError.SyntaxWarning.SystemError.SystemExit.TabError.TimeoutError.TypeError.UnboundLocalError.UnicodeDecodeError.UnicodeEncodeError.UnicodeError.UnicodeTranslateError.UnicodeWarning.UserWarning.ValueError.Warning.ZeroDivisionError`
            .split(`.`)
            .map((e) => ({ label: e, type: `type` })),
        )
        .concat(
          [
            `bool`,
            `bytearray`,
            `bytes`,
            `classmethod`,
            `complex`,
            `float`,
            `frozenset`,
            `int`,
            `list`,
            `map`,
            `memoryview`,
            `object`,
            `range`,
            `set`,
            `staticmethod`,
            `str`,
            `super`,
            `tuple`,
            `type`,
          ].map((e) => ({ label: e, type: `class` })),
        )
        .concat(
          `abs.aiter.all.anext.any.ascii.bin.breakpoint.callable.chr.compile.delattr.dict.dir.divmod.enumerate.eval.exec.exit.filter.format.getattr.globals.hasattr.hash.help.hex.id.input.isinstance.issubclass.iter.len.license.locals.max.min.next.oct.open.ord.pow.print.property.quit.repr.reversed.round.setattr.slice.sorted.sum.vars.zip`
            .split(`.`)
            .map((e) => ({ label: e, type: `function` })),
        )),
      (A = [
        h("def ${name}(${params}):\n	${}", {
          label: `def`,
          detail: `function`,
          type: `keyword`,
        }),
        h("for ${name} in ${collection}:\n	${}", {
          label: `for`,
          detail: `loop`,
          type: `keyword`,
        }),
        h("while ${}:\n	${}", {
          label: `while`,
          detail: `loop`,
          type: `keyword`,
        }),
        h(
          `try:
	\${}
except \${error}:
	\${}`,
          { label: `try`, detail: `/ except block`, type: `keyword` },
        ),
        h(
          `if \${}:
	
`,
          { label: `if`, detail: `block`, type: `keyword` },
        ),
        h(
          `if \${}:
	\${}
else:
	\${}`,
          { label: `if`, detail: `/ else block`, type: `keyword` },
        ),
        h("class ${name}:\n	def __init__(self, ${params}):\n			${}", {
          label: `class`,
          detail: `definition`,
          type: `keyword`,
        }),
        h("import ${module}", {
          label: `import`,
          detail: `statement`,
          type: `keyword`,
        }),
        h("from ${module} import ${names}", {
          label: `from`,
          detail: `import`,
          type: `keyword`,
        }),
      ]),
      (j = p(O, m(k.concat(A)))),
      (M = u.define({
        name: `python`,
        parser: g.configure({
          props: [
            a.add({
              Body: (e) =>
                S(e, (/^\s*(#|$)/.test(e.textAfter) && x(e)) || e.node) ??
                e.continue(),
              MatchBody: (e) => S(e, x(e) || e.node) ?? e.continue(),
              IfStatement: (e) =>
                /^\s*(else:|elif )/.test(e.textAfter)
                  ? e.baseIndent
                  : e.continue(),
              "ForStatement WhileStatement": (e) =>
                /^\s*else:/.test(e.textAfter) ? e.baseIndent : e.continue(),
              TryStatement: (e) =>
                /^\s*(except[ :]|finally:|else:)/.test(e.textAfter)
                  ? e.baseIndent
                  : e.continue(),
              MatchStatement: (e) =>
                /^\s*case /.test(e.textAfter)
                  ? e.baseIndent + e.unit
                  : e.continue(),
              "TupleExpression ComprehensionExpression ParamList ArgList ParenthesizedExpression":
                c({ closing: `)` }),
              "DictionaryExpression DictionaryComprehensionExpression SetExpression SetComprehensionExpression":
                c({ closing: `}` }),
              "ArrayExpression ArrayComprehensionExpression": c({
                closing: `]`,
              }),
              MemberExpression: (e) => e.baseIndent + e.unit,
              "String FormatString": () => null,
              Script: (e) => {
                let t = x(e);
                return (t && S(e, t)) ?? e.continue();
              },
            }),
            d.add({
              "ArrayExpression DictionaryExpression SetExpression TupleExpression":
                s,
              Body: (e, t) => ({
                from: e.from + 1,
                to: e.to - (e.to == t.doc.length ? 0 : 1),
              }),
              "String FormatString": (e, t) => ({
                from: t.doc.lineAt(e.from).to,
                to: e.to,
              }),
            }),
          ],
        }),
        languageData: {
          closeBrackets: {
            brackets: [`(`, `[`, `{`, `'`, `"`, `'''`, `"""`],
            stringPrefixes: [
              `f`,
              `fr`,
              `rf`,
              `r`,
              `u`,
              `b`,
              `br`,
              `rb`,
              `F`,
              `FR`,
              `RF`,
              `R`,
              `U`,
              `B`,
              `BR`,
              `RB`,
            ],
          },
          commentTokens: { line: `#` },
          indentOnInput:
            /^\s*([\}\]\)]|else:|elif |except |finally:|case\s+[^:]*:?)$/,
        },
      })));
  }))();
}
N();
export { C as python };
//# sourceMappingURL=dist-d3710a9a39fa.js.map
