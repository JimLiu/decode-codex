import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  S as t,
  T as n,
  d as r,
  g as i,
  h as a,
  m as o,
  o as s,
  r as c,
  v as l,
} from "./dist-83074df72a1b.js";
import { n as u, t as d } from "./dist-9a2f61daa4d5.js";
function f() {
  return new s(p);
}
var p;
function m() {
  return (m = e(() => {
    (d(),
      n(),
      (p = c.define({
        name: `java`,
        parser: u.configure({
          props: [
            t.add({
              IfStatement: r({ except: /^\s*({|else\b)/ }),
              TryStatement: r({ except: /^\s*({|catch|finally)\b/ }),
              LabeledStatement: a,
              SwitchBlock: (e) => {
                let t = e.textAfter,
                  n = /^\s*\}/.test(t),
                  r = /^\s*(case|default)\b/.test(t);
                return e.baseIndent + (n ? 0 : r ? 1 : 2) * e.unit;
              },
              Block: o({ closing: `}` }),
              BlockComment: () => null,
              Statement: r({ except: /^{/ }),
            }),
            l.add({
              "Block SwitchBlock ClassBody ElementValueArrayInitializer ModuleBody EnumBody ConstructorBody InterfaceBody ArrayInitializer":
                i,
              BlockComment(e) {
                return { from: e.from + 2, to: e.to - 2 };
              },
            }),
          ],
        }),
        languageData: {
          commentTokens: { line: `//`, block: { open: `/*`, close: `*/` } },
          indentOnInput: /^\s*(?:case |default:|\{|\})$/,
        },
      })));
  }))();
}
m();
export { f as java };
//# sourceMappingURL=dist-e8884c8f67ea.js.map
