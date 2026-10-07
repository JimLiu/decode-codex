import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  S as t,
  T as n,
  d as r,
  g as i,
  o as a,
  r as o,
  v as s,
} from "./dist-83074df72a1b.js";
import { n as c, t as l } from "./dist-1714c9e08bb0.js";
function u() {
  return new a(d);
}
var d;
function f() {
  return (f = e(() => {
    (l(),
      n(),
      (d = o.define({
        name: `rust`,
        parser: c.configure({
          props: [
            t.add({
              IfExpression: r({ except: /^\s*({|else\b)/ }),
              "String BlockComment": () => null,
              AttributeItem: (e) => e.continue(),
              "Statement MatchArm": r(),
            }),
            s.add((e) => {
              if (/(Block|edTokens|List)$/.test(e.name)) return i;
              if (e.name == `BlockComment`)
                return (e) => ({ from: e.from + 2, to: e.to - 2 });
            }),
          ],
        }),
        languageData: {
          commentTokens: { line: `//`, block: { open: `/*`, close: `*/` } },
          indentOnInput: /^\s*(?:\{|\})$/,
          closeBrackets: { stringPrefixes: [`b`, `r`, `br`] },
        },
      })));
  }))();
}
f();
export { u as rust };
//# sourceMappingURL=dist-706e57ae64c2.js.map
