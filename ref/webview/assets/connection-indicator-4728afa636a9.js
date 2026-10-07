import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  QT as n,
  Ucn as r,
  XT as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let n = (0, c.c)(18),
    { children: r, color: a, showLabel: o, tooltipContent: s } = e,
    u = o !== void 0 && o,
    d = s ?? r,
    f = u
      ? `gap-2 text-xs text-secondary`
      : `icon-2xs overflow-hidden rounded-full`,
    p;
  n[0] === f
    ? (p = n[1])
    : ((p = t(
        `inline-flex shrink-0 items-center justify-center self-center select-none no-drag`,
        f,
      )),
      (n[0] = f),
      (n[1] = p));
  let m = a === `red`,
    h = a === `green`,
    g = a === `gray`,
    _;
  n[2] !== m || n[3] !== h || n[4] !== g
    ? ((_ = t(`block size-2 rounded-full`, {
        "bg-red": m,
        "bg-green": h,
        "bg-codex-description": g,
      })),
      (n[2] = m),
      (n[3] = h),
      (n[4] = g),
      (n[5] = _))
    : (_ = n[5]);
  let v;
  n[6] === _
    ? (v = n[7])
    : ((v = (0, l.jsx)(`span`, { "aria-hidden": !0, className: _ })),
      (n[6] = _),
      (n[7] = v));
  let y = u ? void 0 : `sr-only`,
    b;
  n[8] !== r || n[9] !== y
    ? ((b = (0, l.jsx)(`span`, { className: y, children: r })),
      (n[8] = r),
      (n[9] = y),
      (n[10] = b))
    : (b = n[10]);
  let x;
  n[11] !== b || n[12] !== p || n[13] !== v
    ? ((x = (0, l.jsxs)(`span`, {
        className: p,
        role: `status`,
        children: [v, b],
      })),
      (n[11] = b),
      (n[12] = p),
      (n[13] = v),
      (n[14] = x))
    : (x = n[14]);
  let S;
  return (
    n[15] !== x || n[16] !== d
      ? ((S = (0, l.jsx)(i, { tooltipContent: d, children: x })),
        (n[15] = x),
        (n[16] = d),
        (n[17] = S))
      : (S = n[17]),
    S
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = o()), r(), n(), (l = a()));
  }))();
}
export { u as n, s as t };
//# sourceMappingURL=connection-indicator-4728afa636a9.js.map
