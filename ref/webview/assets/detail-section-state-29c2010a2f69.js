import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(12),
    r,
    i,
    a,
    c;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]), (c = n[4]))
    : (({ children: r, className: i, tone: c, ...a } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = c));
  let l =
      (c === void 0 ? `secondary` : c) === `danger`
        ? `text-chart-red`
        : `text-tertiary`,
    u;
  n[5] !== i || n[6] !== l
    ? ((u = t(
        `flex min-h-[var(--height-token-row)] items-center justify-center gap-2 py-row-y text-[length:var(--detail-row-font-size,var(--text-base))] leading-5`,
        l,
        i,
      )),
      (n[5] = i),
      (n[6] = l),
      (n[7] = u))
    : (u = n[7]);
  let d;
  return (
    n[8] !== r || n[9] !== a || n[10] !== u
      ? ((d = (0, s.jsx)(`div`, { className: u, ...a, children: r })),
        (n[8] = r),
        (n[9] = a),
        (n[10] = u),
        (n[11] = d))
      : (d = n[11]),
    d
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = i()), n(), (s = r()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=detail-section-state-29c2010a2f69.js.map
