import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  _7t as r,
  cfn as i,
  eln as a,
  f7t as o,
  m7t as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import { mY as l, pY as u } from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let n = (0, m.c)(2),
    { title: i } = e,
    a = s(t),
    o = r(l, `${a.value.pathname}${a.value.search ?? ``}`),
    c = i ?? o,
    u;
  return (
    n[0] === c
      ? (u = n[1])
      : ((u = (0, g.jsx)(f, { title: c })), (n[0] = c), (n[1] = u)),
    u
  );
}
function f(e) {
  let t = (0, m.c)(3),
    { title: n } = e,
    r,
    i;
  return (
    t[0] === n
      ? ((r = t[1]), (i = t[2]))
      : ((r = () => {
          if (n == null) return;
          let e = document.title;
          p(n);
          let t = document.title;
          return () => {
            document.title === t && p(e);
          };
        }),
        (i = [n]),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i)),
    (0, h.useEffect)(r, i),
    null
  );
}
function p(e) {
  let t = document.head.querySelector(`title`)?.firstChild;
  t instanceof Text && t.nextSibling == null
    ? (t.data = e)
    : (document.title = e);
}
var m, h, g;
function _() {
  return (_ = e(() => {
    ((m = c()), o(), (h = i()), n(), u(), (g = a()));
  }))();
}
export { d as n, _ as r, f as t };
//# sourceMappingURL=document-title-bf42f134362c.js.map
