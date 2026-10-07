import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  VEt as t,
  cfn as n,
  eln as r,
  sfn as i,
  zEt as a,
} from "./app-shared-122c56612a72.js";
import { $L as o, QL as s } from "./app-initial-69cd8dbddec5.js";
function c(e) {
  let t = (0, l.c)(11),
    { name: n, ready: r, failed: i } = e,
    o = i !== void 0 && i,
    c = (0, u.useRef)(!1),
    f = (0, u.useRef)(null),
    p;
  t[0] === n
    ? (p = t[1])
    : ((p = () => ({
        name: n,
        key: crypto.randomUUID(),
        startedAtMs: performance.timeOrigin + performance.now(),
      })),
      (t[0] = n),
      (t[1] = p));
  let [m] = (0, u.useState)(p),
    h,
    g;
  (t[2] === m
    ? ((h = t[3]), (g = t[4]))
    : ((h = () => (
        (c.current = !0),
        (f.current = f.current ?? a.start(m.name, {}, m)),
        f.current.mark(`route_entered`),
        () => {
          ((c.current = !1),
            queueMicrotask(() => {
              c.current || f.current?.abort(`navigation_away`);
            }));
        }
      )),
      (g = [m]),
      (t[2] = m),
      (t[3] = h),
      (t[4] = g)),
    (0, u.useEffect)(h, g));
  let _, v;
  (t[5] !== o || t[6] !== r
    ? ((_ = () => {
        !r && o && f.current?.fail(`load_failed`);
      }),
      (v = [r, o]),
      (t[5] = o),
      (t[6] = r),
      (t[7] = _),
      (t[8] = v))
    : ((_ = t[7]), (v = t[8])),
    (0, u.useEffect)(_, v));
  let y;
  return (
    t[9] === r
      ? (y = t[10])
      : ((y = r
          ? (0, d.jsx)(s, {
              requireVisibleAtPaint: !0,
              onPaint: () => {
                (f.current?.mark(`content_visible`), f.current?.end());
              },
            })
          : null),
        (t[9] = r),
        (t[10] = y)),
    y
  );
}
var l, u, d;
function f() {
  return (f = e(() => {
    ((l = i()), (u = n()), t(), o(), (d = r()));
  }))();
}
export { f as n, c as t };
//# sourceMappingURL=load-performance-c5f3139cfe14.js.map
