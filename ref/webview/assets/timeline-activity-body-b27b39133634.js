import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(15),
    r,
    i,
    a,
    c,
    l;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]), (c = n[4]), (l = n[5]))
    : (({ ref: a, className: r, indent: c, variant: l, ...i } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = c),
      (n[5] = l));
  let u = c !== void 0 && c,
    d = l === void 0 ? `default` : l,
    f = d === "default" && `gap-2 pt-2 pb-1`,
    p =
      d === `grouped` && `gap-[var(--conversation-grouped-item-gap,4px)] pt-1`,
    m = u && `ps-6`,
    h;
  n[6] !== r || n[7] !== f || n[8] !== p || n[9] !== m
    ? ((h = t(`flex flex-col`, f, p, m, r)),
      (n[6] = r),
      (n[7] = f),
      (n[8] = p),
      (n[9] = m),
      (n[10] = h))
    : (h = n[10]);
  let g;
  return (
    n[11] !== i || n[12] !== a || n[13] !== h
      ? ((g = (0, s.jsx)(`div`, { ref: a, className: h, ...i })),
        (n[11] = i),
        (n[12] = a),
        (n[13] = h),
        (n[14] = g))
      : (g = n[14]),
    g
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = i()), n(), (s = r()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=timeline-activity-body-b27b39133634.js.map
