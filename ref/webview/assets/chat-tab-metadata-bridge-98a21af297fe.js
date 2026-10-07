import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  cfn as r,
  f7t as i,
  m7t as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { Jan as s, Qan as c, Xan as l } from "./app-initial-69cd8dbddec5.js";
function u(e) {
  let n = (0, d.c)(8),
    { isVisible: r, title: i } = e,
    o = r === void 0 || r,
    s = a(t),
    u,
    p;
  (n[0] !== o || n[1] !== s || n[2] !== i
    ? ((u = () => {
        (s.set(l, i), s.set(c, o));
      }),
      (p = [o, s, i]),
      (n[0] = o),
      (n[1] = s),
      (n[2] = i),
      (n[3] = u),
      (n[4] = p))
    : ((u = n[3]), (p = n[4])),
    (0, f.useLayoutEffect)(u, p));
  let m, h;
  return (
    n[5] === s
      ? ((m = n[6]), (h = n[7]))
      : ((m = () => () => {
          (s.set(l, null), s.set(c, !0));
        }),
        (h = [s]),
        (n[5] = s),
        (n[6] = m),
        (n[7] = h)),
    (0, f.useLayoutEffect)(m, h),
    null
  );
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = o()), i(), (f = r()), n(), s());
  }))();
}
export { p as n, u as t };
//# sourceMappingURL=chat-tab-metadata-bridge-98a21af297fe.js.map
