import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  cfn as r,
  eln as i,
  f7t as a,
  m7t as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import { D_ as c, T_ as l } from "./app-primary-1a9a7a89414a.js";
function u(e) {
  let n = (0, d.c)(5),
    { source: r, candidate: i } = e,
    a = o(t),
    s = (0, f.useId)(),
    c;
  return (
    n[0] !== i || n[1] !== s || n[2] !== a || n[3] !== r
      ? ((c = (0, p.jsx)(`span`, {
          hidden: !0,
          ref: (e) => {
            a.set(l, (t) => {
              let n = new Map(t);
              return (
                e == null ? n.delete(s) : n.set(s, { source: r, candidate: i }),
                n
              );
            });
          },
        })),
        (n[0] = i),
        (n[1] = s),
        (n[2] = a),
        (n[3] = r),
        (n[4] = c))
      : (c = n[4]),
    c
  );
}
var d, f, p;
function m() {
  return (m = e(() => {
    ((d = s()), a(), (f = r()), n(), c(), (p = i()));
  }))();
}
export { m as n, u as t };
//# sourceMappingURL=announcement-modal-source-bridge-295b1ff050c3.js.map
