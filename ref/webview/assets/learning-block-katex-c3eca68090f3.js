import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import { c as r, l as i } from "./katex-b62b0c0d6a07.js";
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    (r(),
      (a = t()),
      (o = n()),
      (s = 500),
      (c = new Map()),
      (l = (e, t) => {
        let n = `${t ? `display` : `inline`}:${e}`,
          r = c.get(n);
        if (r != null) return r;
        let a = i.renderToString(e, { throwOnError: !1, displayMode: t });
        if ((c.set(n, a), c.size > s)) {
          let e = c.keys().next().value;
          e != null && c.delete(e);
        }
        return a;
      }),
      (u = (0, a.memo)(function ({ latex: e, displayMode: t = !1, ...n }) {
        return (0, o.jsx)(`span`, {
          ...n,
          dangerouslySetInnerHTML: { __html: l(e, t) },
        });
      })));
  }))();
}
export { d as n, u as t };
//# sourceMappingURL=learning-block-katex-c3eca68090f3.js.map
