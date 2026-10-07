import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  GJt as n,
  KJt as r,
  QMt as i,
  R7t as a,
  eOt as o,
  f7t as s,
  fkt as c,
  ikt as l,
  mkt as u,
  nNt as d,
  rNt as f,
  rOt as p,
} from "./app-shared-122c56612a72.js";
var m, h;
function g() {
  return (g = e(() => {
    (s(),
      p(),
      u(),
      r(),
      (m = a(n, ({ get: e }) => {
        let t = e(l);
        if (t != null && e(c) === `allowed`)
          return e(o, t).data?.accounts[t]?.features;
      })),
      (h = a(n, ({ get: e }) => {
        let t = e(c);
        return t === `loading` || (t === `allowed` && e(o, e(l)).isPending);
      })));
  }))();
}
var _, v, y, b;
function x() {
  return (x = e(() => {
    (s(),
      u(),
      r(),
      i(),
      g(),
      (_ = a(n, ({ get: e }) =>
        e(c) === `denied`
          ? !1
          : e(f) || e(d, `3813052382`)
            ? !0
            : e(t, `3813052382`)
              ? e(h)
              : !1,
      )),
      (v = a(n, ({ get: e }) => e(y) && e(t, `3813052382`))),
      (y = a(
        n,
        ({ get: e }) =>
          e(m)?.includes(`library_shared_content_available`) === !0,
      )),
      (b = a(n, ({ get: e }) => !e(h) && !e(y))));
  }))();
}
export { b as a, y as i, v as n, _ as r, x as t };
//# sourceMappingURL=library-multiplayer-access-7e10a82924f1.js.map
