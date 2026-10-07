import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(12),
    {
      actions: r,
      ariaLabel: i,
      children: a,
      compact: c,
      ref: l,
      tabIndex: u,
      title: d,
    } = e,
    f = !(c !== void 0 && c) && `flex-1`,
    p;
  n[0] === f
    ? (p = n[1])
    : ((p = t(`flex min-h-0 flex-col gap-2`, f)), (n[0] = f), (n[1] = p));
  let m;
  n[2] !== r || n[3] !== d
    ? ((m =
        d != null || r != null
          ? (0, s.jsxs)(`div`, {
              className: `flex min-h-9 flex-wrap items-center justify-between gap-2`,
              children: [
                (0, s.jsx)(`h2`, {
                  className: `text-base font-medium`,
                  children: d,
                }),
                (0, s.jsx)(`div`, {
                  className: `flex flex-wrap items-center gap-2`,
                  children: r,
                }),
              ],
            })
          : null),
      (n[2] = r),
      (n[3] = d),
      (n[4] = m))
    : (m = n[4]);
  let h;
  return (
    n[5] !== i ||
    n[6] !== a ||
    n[7] !== l ||
    n[8] !== p ||
    n[9] !== m ||
    n[10] !== u
      ? ((h = (0, s.jsxs)(`section`, {
          ref: l,
          "aria-label": i,
          className: p,
          tabIndex: u,
          children: [m, a],
        })),
        (n[5] = i),
        (n[6] = a),
        (n[7] = l),
        (n[8] = p),
        (n[9] = m),
        (n[10] = u),
        (n[11] = h))
      : (h = n[11]),
    h
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = i()), n(), (s = r()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=content-section-6431ee05f83b.js.map
