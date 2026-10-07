import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(14),
    { ariaLabel: r, children: i, className: a, variant: c } = e,
    l = c === void 0 ? `compact` : c;
  if (l === `embedded`) {
    let e = r == null ? void 0 : `group`,
      t;
    return (
      n[0] !== r || n[1] !== i || n[2] !== e
        ? ((t = (0, s.jsx)(`div`, {
            role: e,
            "aria-label": r,
            className: `flex min-w-0 items-center`,
            children: i,
          })),
          (n[0] = r),
          (n[1] = i),
          (n[2] = e),
          (n[3] = t))
        : (t = n[3]),
      t
    );
  }
  let u = r == null ? void 0 : `toolbar`,
    d =
      l === `compact`
        ? `gap-0.5 bg-surface-tertiary/95 shadow-md ring-1 ring-border-subtle backdrop-blur-sm`
        : `border border-default bg-surface-elevated`,
    f = l === `imageTools` && `gap-0 shadow-md`,
    p = l === `playback` && `gap-2 shadow-sm`,
    m;
  n[4] !== a || n[5] !== d || n[6] !== f || n[7] !== p
    ? ((m = t(
        `flex w-fit max-w-full select-none items-center overflow-hidden rounded-full p-0.5`,
        d,
        f,
        p,
        a,
      )),
      (n[4] = a),
      (n[5] = d),
      (n[6] = f),
      (n[7] = p),
      (n[8] = m))
    : (m = n[8]);
  let h;
  return (
    n[9] !== r || n[10] !== i || n[11] !== u || n[12] !== m
      ? ((h = (0, s.jsx)(`div`, {
          role: u,
          "aria-label": r,
          className: m,
          children: i,
        })),
        (n[9] = r),
        (n[10] = i),
        (n[11] = u),
        (n[12] = m),
        (n[13] = h))
      : (h = n[13]),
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
//# sourceMappingURL=image-edit-toolbar-2aedf6299baf.js.map
