import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { c as t, f as n, g as r } from "./dist-c49309ceeb35.js";
import {
  A as i,
  S as a,
  T as o,
  d as s,
  g as c,
  h as l,
  m as u,
  o as d,
  r as f,
  v as p,
} from "./dist-83074df72a1b.js";
import { n as m, t as h } from "./dist-d7965aef2585.js";
import { a as g, i as _, n as v, o as y } from "./dist-33bbf047d197.js";
function b(e, t) {
  return (n, r) => {
    outer: for (let i = n.node.firstChild, a = 0, o = null; ; ) {
      for (; !i; ) {
        if (!a) break outer;
        (a--, (i = o.nextSibling), (o = o.parent));
      }
      (t && i.name == t) || i.name == `SpecList`
        ? (a++, (o = i), (i = i.firstChild))
        : (i.name == `DefName` && r(i, e), (i = i.nextSibling));
    }
    return !0;
  };
}
function x(e, n) {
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
      if (a) a = !1;
      else if (t.name) {
        let e = E[t.name];
        if ((e && e(t, o)) || T.has(t.name)) return !1;
      } else if (t.to - t.from > 8192) {
        for (let n of x(e, t.node)) i.push(n);
        return !1;
      }
    }),
    w.set(n, i),
    i
  );
}
function S() {
  let e = C.concat(M);
  return new d(A, [
    A.data.of({ autocomplete: _(O, v(e)) }),
    A.data.of({ autocomplete: k }),
  ]);
}
var C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (h(),
      o(),
      g(),
      r(),
      (C = [
        y("func ${name}(${params}) ${type} {\n	${}\n}", {
          label: `func`,
          detail: `declaration`,
          type: `keyword`,
        }),
        y("func (${receiver}) ${name}(${params}) ${type} {\n	${}\n}", {
          label: `func`,
          detail: `method declaration`,
          type: `keyword`,
        }),
        y("var ${name} = ${value}", {
          label: `var`,
          detail: `declaration`,
          type: `keyword`,
        }),
        y("type ${name} ${type}", {
          label: `type`,
          detail: `declaration`,
          type: `keyword`,
        }),
        y("const ${name} = ${value}", {
          label: `const`,
          detail: `declaration`,
          type: `keyword`,
        }),
        y("type ${name} = ${type}", {
          label: `type`,
          detail: `alias declaration`,
          type: `keyword`,
        }),
        y("for ${init}; ${test}; ${update} {\n	${}\n}", {
          label: `for`,
          detail: `loop`,
          type: `keyword`,
        }),
        y("for ${i} := range ${value} {\n	${}\n}", {
          label: `for`,
          detail: `range`,
          type: `keyword`,
        }),
        y(
          `select {
	\${}
}`,
          { label: `select`, detail: `statement`, type: `keyword` },
        ),
        y("case ${}:\n${}", { label: `case`, type: `keyword` }),
        y(
          `switch \${} {
	\${}
}`,
          { label: `switch`, detail: `statement`, type: `keyword` },
        ),
        y("switch ${}.(${type}) {\n	${}\n}", {
          label: `switch`,
          detail: `type statement`,
          type: `keyword`,
        }),
        y(
          `if \${} {
	\${}
}`,
          { label: `if`, detail: `block`, type: `keyword` },
        ),
        y(
          `if \${} {
	\${}
} else {
	\${}
}`,
          { label: `if`, detail: `/ else block`, type: `keyword` },
        ),
        y('import ${name} "${module}"\n${}', {
          label: `import`,
          detail: `declaration`,
          type: `keyword`,
        }),
      ]),
      (w = new n()),
      (T = new Set([
        `SourceFile`,
        `Block`,
        `FunctionDecl`,
        `MethodDecl`,
        `FunctionLiteral`,
        `ForStatement`,
        `SwitchStatement`,
        `TypeSwitchStatement`,
        `IfStatement`,
      ])),
      (E = {
        FunctionDecl: b(`function`),
        VarDecl: b(`var`, `VarSpec`),
        ConstDecl: b(`constant`, `ConstSpec`),
        TypeDecl: b(`type`, `TypeSpec`),
        ImportDecl: b(`constant`, `ImportSpec`),
        Parameter: b(`var`),
        __proto__: null,
      }),
      (D = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/),
      (O = [
        `String`,
        `LineComment`,
        `BlockComment`,
        `DefName`,
        `LabelName`,
        `FieldName`,
        `.`,
        `?.`,
      ]),
      (k = (e) => {
        let t = i(e.state).resolveInner(e.pos, -1);
        if (O.indexOf(t.name) > -1) return null;
        let n =
          t.name == `VariableName` ||
          (t.to - t.from < 20 && D.test(e.state.sliceDoc(t.from, t.to)));
        if (!n && !e.explicit) return null;
        let r = [];
        for (let n = t; n; n = n.parent)
          T.has(n.name) && (r = r.concat(x(e.state.doc, n)));
        return { options: r, from: n ? t.from : e.pos, validFor: D };
      }),
      (A = f.define({
        name: `go`,
        parser: m.configure({
          props: [
            a.add({
              IfStatement: s({ except: /^\s*({|else\b)/ }),
              LabeledStatement: l,
              "SwitchBlock SelectBlock": (e) => {
                let t = e.textAfter,
                  n = /^\s*\}/.test(t),
                  r = /^\s*(case|default)\b/.test(t);
                return e.baseIndent + (n || r ? 0 : e.unit);
              },
              Block: u({ closing: `}` }),
              BlockComment: () => null,
              Statement: s({ except: /^{/ }),
            }),
            p.add({
              "Block SwitchBlock SelectBlock LiteralValue InterfaceType StructType SpecList":
                c,
              BlockComment(e) {
                return { from: e.from + 2, to: e.to - 2 };
              },
            }),
          ],
        }),
        languageData: {
          closeBrackets: { brackets: [`(`, `[`, `{`, `'`, `"`, "`"] },
          commentTokens: { line: `//`, block: { open: `/*`, close: `*/` } },
          indentOnInput: /^\s*(?:case\b|default\b|\})$/,
        },
      })),
      (j = (e) => ({ label: e, type: `keyword` })),
      (M =
        `interface struct chan map package go return break continue goto fallthrough else defer range true false nil`
          .split(` `)
          .map(j)));
  }))();
}
N();
export { S as go };
//# sourceMappingURL=dist-e7e85f6eb8a7.js.map
