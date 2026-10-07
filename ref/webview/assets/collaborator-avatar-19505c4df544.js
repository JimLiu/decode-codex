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
  let n = (0, c.c)(15),
    {
      ariaLabel: r,
      borderClassName: a,
      children: o,
      disabled: s,
      muted: u,
      onClick: d,
      tooltip: f,
    } = e,
    p = a === void 0 ? `border-transparent` : a,
    m = u !== void 0 && u ? `opacity-40` : `opacity-100`,
    h;
  n[0] === m
    ? (h = n[1])
    : ((h = t(
        `inline-flex transition-opacity duration-basic motion-reduce:transition-none`,
        m,
      )),
      (n[0] = m),
      (n[1] = h));
  let g;
  n[2] !== r ||
  n[3] !== p ||
  n[4] !== o ||
  n[5] !== s ||
  n[6] !== d ||
  n[7] !== f
    ? ((g =
        d == null
          ? (0, l.jsx)(`span`, {
              "aria-label": r ?? f,
              className: t(`relative inline-flex rounded-full border p-px`, p),
              children: o,
            })
          : (0, l.jsx)(`button`, {
              "aria-label": r ?? f,
              className: t(
                `relative inline-flex cursor-interaction rounded-full border p-px`,
                p,
              ),
              disabled: s,
              type: `button`,
              onClick: d,
              children: o,
            })),
      (n[2] = r),
      (n[3] = p),
      (n[4] = o),
      (n[5] = s),
      (n[6] = d),
      (n[7] = f),
      (n[8] = g))
    : (g = n[8]);
  let _;
  n[9] !== g || n[10] !== f
    ? ((_ = (0, l.jsx)(i, { tooltipContent: f, children: g })),
      (n[9] = g),
      (n[10] = f),
      (n[11] = _))
    : (_ = n[11]);
  let v;
  return (
    n[12] !== h || n[13] !== _
      ? ((v = (0, l.jsx)(`span`, {
          className: `inline-flex rounded-full bg-surface`,
          children: (0, l.jsx)(`span`, { className: h, children: _ }),
        })),
        (n[12] = h),
        (n[13] = _),
        (n[14] = v))
      : (v = n[14]),
    v
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = o()), r(), n(), (l = a()));
  }))();
}
export { u as n, s as t };
//# sourceMappingURL=collaborator-avatar-19505c4df544.js.map
