import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { c as t, f as n, g as r } from "./dist-c49309ceeb35.js";
import {
  A as i,
  B as a,
  N as o,
  O as s,
  S as c,
  T as l,
  d as u,
  g as d,
  h as f,
  m as p,
  nt as m,
  o as h,
  p as g,
  r as _,
  v,
  yt as y,
} from "./dist-83074df72a1b.js";
import { a as b, i as x, n as S, o as C } from "./dist-33bbf047d197.js";
import { n as w, t as T } from "./dist-15e5c1229202.js";
function E(e) {
  return (t, n) => {
    let r = t.node.getChild(`VariableDefinition`);
    return (r && n(r, e), !0);
  };
}
function D(e, n) {
  let r = P.get(n);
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
        let e = L[t.name];
        if ((e && e(t, o)) || F.has(t.name)) return !1;
      } else if (t.to - t.from > 8192) {
        for (let n of D(e, t.node)) i.push(n);
        return !1;
      }
    }),
    P.set(n, i),
    i
  );
}
function O(e) {
  let t = i(e.state).resolveInner(e.pos, -1);
  if (z.indexOf(t.name) > -1) return null;
  let n =
    t.name == `VariableName` ||
    (t.to - t.from < 20 && R.test(e.state.sliceDoc(t.from, t.to)));
  if (!n && !e.explicit) return null;
  let r = [];
  for (let n = t; n; n = n.parent)
    F.has(n.name) && (r = r.concat(D(e.state.doc, n)));
  return { options: r, from: n ? t.from : e.pos, validFor: R };
}
function k(e = {}) {
  let t = e.jsx ? (e.typescript ? W : U) : e.typescript ? H : B,
    n = e.typescript ? N.concat(q) : M.concat(K);
  return new h(t, [
    B.data.of({ autocomplete: x(z, S(n)) }),
    B.data.of({ autocomplete: O }),
    e.jsx ? Y : [],
  ]);
}
function A(e) {
  for (;;) {
    if (
      e.name == `JSXOpenTag` ||
      e.name == `JSXSelfClosingTag` ||
      e.name == `JSXFragmentTag`
    )
      return e;
    if (e.name == `JSXEscape` || !e.parent) return null;
    e = e.parent;
  }
}
function j(e, t, n = e.length) {
  for (let r = t?.firstChild; r; r = r.nextSibling)
    if (
      r.name == `JSXIdentifier` ||
      r.name == `JSXBuiltin` ||
      r.name == `JSXNamespacedName` ||
      r.name == `JSXMemberExpression`
    )
      return e.sliceString(r.from, Math.min(r.to, n));
  return ``;
}
var M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (T(),
      l(),
      y(),
      a(),
      b(),
      r(),
      (M = [
        C("function ${name}(${params}) {\n	${}\n}", {
          label: `function`,
          detail: `definition`,
          type: `keyword`,
        }),
        C("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n	${}\n}", {
          label: `for`,
          detail: `loop`,
          type: `keyword`,
        }),
        C("for (let ${name} of ${collection}) {\n	${}\n}", {
          label: `for`,
          detail: `of loop`,
          type: `keyword`,
        }),
        C(
          `do {
	\${}
} while (\${})`,
          { label: `do`, detail: `loop`, type: `keyword` },
        ),
        C(
          `while (\${}) {
	\${}
}`,
          { label: `while`, detail: `loop`, type: `keyword` },
        ),
        C(
          `try {
	\${}
} catch (\${error}) {
	\${}
}`,
          { label: `try`, detail: `/ catch block`, type: `keyword` },
        ),
        C(
          `if (\${}) {
	\${}
}`,
          { label: `if`, detail: `block`, type: `keyword` },
        ),
        C(
          `if (\${}) {
	\${}
} else {
	\${}
}`,
          { label: `if`, detail: `/ else block`, type: `keyword` },
        ),
        C(
          `class \${name} {
	constructor(\${params}) {
		\${}
	}
}`,
          { label: `class`, detail: `definition`, type: `keyword` },
        ),
        C('import {${names}} from "${module}"\n${}', {
          label: `import`,
          detail: `named`,
          type: `keyword`,
        }),
        C('import ${name} from "${module}"\n${}', {
          label: `import`,
          detail: `default`,
          type: `keyword`,
        }),
      ]),
      (N = M.concat([
        C(
          `interface \${name} {
	\${}
}`,
          { label: `interface`, detail: `definition`, type: `keyword` },
        ),
        C("type ${name} = ${type}", {
          label: `type`,
          detail: `definition`,
          type: `keyword`,
        }),
        C(
          `enum \${name} {
	\${}
}`,
          { label: `enum`, detail: `definition`, type: `keyword` },
        ),
      ])),
      (P = new n()),
      (F = new Set([
        `Script`,
        `Block`,
        `FunctionExpression`,
        `FunctionDeclaration`,
        `ArrowFunction`,
        `MethodDeclaration`,
        `ForStatement`,
      ])),
      (I = [`FunctionDeclaration`]),
      (L = {
        FunctionDeclaration: E(`function`),
        ClassDeclaration: E(`class`),
        ClassExpression: () => !0,
        EnumDeclaration: E(`constant`),
        TypeAliasDeclaration: E(`type`),
        NamespaceDeclaration: E(`namespace`),
        VariableDefinition(e, t) {
          e.matchContext(I) || t(e, `variable`);
        },
        TypeDefinition(e, t) {
          t(e, `type`);
        },
        __proto__: null,
      }),
      (R = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/),
      (z = [
        `TemplateString`,
        `String`,
        `RegExp`,
        `LineComment`,
        `BlockComment`,
        `VariableDefinition`,
        `TypeDefinition`,
        `Label`,
        `PropertyDefinition`,
        `PropertyName`,
        `PrivatePropertyDefinition`,
        `PrivatePropertyName`,
        `JSXText`,
        `JSXAttributeValue`,
        `JSXOpenTag`,
        `JSXCloseTag`,
        `JSXSelfClosingTag`,
        `.`,
        `?.`,
      ]),
      (B = _.define({
        name: `javascript`,
        parser: w.configure({
          props: [
            c.add({
              IfStatement: u({ except: /^\s*({|else\b)/ }),
              TryStatement: u({ except: /^\s*({|catch\b|finally\b)/ }),
              LabeledStatement: f,
              SwitchBody: (e) => {
                let t = e.textAfter,
                  n = /^\s*\}/.test(t),
                  r = /^\s*(case|default)\b/.test(t);
                return e.baseIndent + (n ? 0 : r ? 1 : 2) * e.unit;
              },
              Block: p({ closing: `}` }),
              ArrowFunction: (e) => e.baseIndent + e.unit,
              "TemplateString BlockComment": () => null,
              "Statement Property": u({ except: /^\s*{/ }),
              JSXElement(e) {
                let t = /^\s*<\//.test(e.textAfter);
                return e.lineIndent(e.node.from) + (t ? 0 : e.unit);
              },
              JSXEscape(e) {
                let t = /\s*\}/.test(e.textAfter);
                return e.lineIndent(e.node.from) + (t ? 0 : e.unit);
              },
              "JSXOpenTag JSXSelfClosingTag"(e) {
                return e.column(e.node.from) + e.unit;
              },
            }),
            v.add({
              "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType":
                d,
              BlockComment(e) {
                return { from: e.from + 2, to: e.to - 2 };
              },
              JSXElement(e) {
                let t = e.firstChild;
                if (!t || t.name == `JSXSelfClosingTag`) return null;
                let n = e.lastChild;
                return { from: t.to, to: n.type.isError ? e.to : n.from };
              },
              "JSXSelfClosingTag JSXOpenTag"(e) {
                let t = e.firstChild?.nextSibling,
                  n = e.lastChild;
                return !t || t.type.isError
                  ? null
                  : { from: t.to, to: n.type.isError ? e.to : n.from };
              },
            }),
          ],
        }),
        languageData: {
          closeBrackets: { brackets: [`(`, `[`, `{`, `'`, `"`, "`"] },
          commentTokens: { line: `//`, block: { open: `/*`, close: `*/` } },
          indentOnInput: /^\s*(?:case |default:|\{|\}|<\/)$/,
          wordChars: `$`,
        },
      })),
      (V = {
        test: (e) => /^JSX/.test(e.name),
        facet: g({ commentTokens: { block: { open: `{/*`, close: `*/}` } } }),
      }),
      (H = B.configure({ dialect: `ts` }, `typescript`)),
      (U = B.configure({
        dialect: `jsx`,
        props: [s.add((e) => (e.isTop ? [V] : void 0))],
      })),
      (W = B.configure(
        { dialect: `jsx ts`, props: [s.add((e) => (e.isTop ? [V] : void 0))] },
        `typescript`,
      )),
      (G = (e) => ({ label: e, type: `keyword` })),
      (K =
        `break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield`
          .split(` `)
          .map(G)),
      (q = K.concat(
        [`declare`, `implements`, `private`, `protected`, `public`].map(G),
      )),
      (J =
        typeof navigator == `object` && /Android\b/.test(navigator.userAgent)),
      (Y = o.inputHandler.of((e, t, n, r, a) => {
        if (
          (J ? e.composing : e.compositionStarted) ||
          e.state.readOnly ||
          t != n ||
          (r != `>` && r != `/`) ||
          !B.isActiveAt(e.state, t, -1)
        )
          return !1;
        let o = a(),
          { state: s } = o,
          c = s.changeByRange((e) => {
            let { head: t } = e,
              n = i(s).resolveInner(t - 1, -1),
              a;
            if (
              (n.name == `JSXStartTag` && (n = n.parent),
              !(
                s.doc.sliceString(t - 1, t) != r ||
                (n.name == `JSXAttributeValue` && n.to > t)
              ))
            ) {
              if (r == `>` && n.name == `JSXFragmentTag`)
                return { range: e, changes: { from: t, insert: `</>` } };
              if (r == `/` && n.name == `JSXStartCloseTag`) {
                let e = n.parent,
                  r = e.parent;
                if (
                  r &&
                  e.from == t - 2 &&
                  ((a = j(s.doc, r.firstChild, t)) ||
                    r.firstChild?.name == `JSXFragmentTag`)
                ) {
                  let e = `${a}>`;
                  return {
                    range: m.cursor(t + e.length, -1),
                    changes: { from: t, insert: e },
                  };
                }
              } else if (r == `>`) {
                let r = A(n);
                if (
                  r &&
                  r.name == `JSXOpenTag` &&
                  !/^\/?>|^<\//.test(s.doc.sliceString(t, t + 2)) &&
                  (a = j(s.doc, r, t))
                )
                  return { range: e, changes: { from: t, insert: `</${a}>` } };
              }
            }
            return { range: e };
          });
        return (
          !c.changes.empty &&
          (e.dispatch([
            o,
            s.update(c, { userEvent: `input.complete`, scrollIntoView: !0 }),
          ]),
          !0)
        );
      })));
  }))();
}
export {
  U as a,
  W as c,
  B as i,
  H as l,
  X as n,
  O as o,
  k as r,
  M as s,
  Y as t,
  N as u,
};
//# sourceMappingURL=dist-f994ce701e95.js.map
