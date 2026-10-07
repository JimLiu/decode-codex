import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Y5t as n,
  d7t as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { FD as o } from "./app-initial-69cd8dbddec5.js";
import { t as s } from "./session-e9f705bab8a2.js";
function c() {
  let e = (0, l.c)(6),
    [n] = r(),
    i = `/`;
  try {
    let t;
    (e[0] === n
      ? (t = e[1])
      : ((t = n.get(`toUrl`) ?? `/`), (e[0] = n), (e[1] = t)),
      (i = decodeURIComponent(t)));
  } catch {}
  let a;
  e[2] === i ? (a = e[3]) : ((a = new URL(o(i))), (e[2] = i), (e[3] = a));
  let s = a,
    c = `${s.pathname}${s.search}${s.hash}`,
    d;
  return (
    e[4] === c
      ? (d = e[5])
      : ((d = (0, u.jsx)(t, { to: c, replace: !0 })), (e[4] = c), (e[5] = d)),
    d
  );
}
var l, u;
function d() {
  return (d = e(() => {
    ((l = a()), n(), s(), (u = i()));
  }))();
}
d();
export { c as BrowserLoadPageWithAuth };
//# sourceMappingURL=load-page-1e9ce7d20ba2.js.map
