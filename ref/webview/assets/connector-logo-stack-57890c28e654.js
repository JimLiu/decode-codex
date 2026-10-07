import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  cfn as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
function o(e) {
  let n = (0, s.c)(19),
    { ariaLabel: r, children: i, size: a, surface: o } = e,
    d = a === void 0 ? `small` : a,
    f = o === void 0 ? `default` : o,
    p,
    m,
    h,
    g,
    _,
    v;
  if (n[0] !== r || n[1] !== i || n[2] !== d || n[3] !== f) {
    v = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = c.Children.toArray(i);
      if (e.length === 0) {
        v = null;
        break bb0;
      }
      ((p = r == null || void 0),
        (m = r),
        (h = `flex shrink-0 items-center`),
        (g = r == null ? void 0 : `img`));
      let a;
      (n[10] !== d || n[11] !== f
        ? ((a = (e) =>
            (0, l.jsx)(`span`, {
              className: t(
                `flex items-center justify-center overflow-hidden rounded-md first:ms-0`,
                f !== `transparent` && `ring-1 ring-inset`,
                f === `white`
                  ? `bg-brand-logo-background text-brand-logo-foreground ring-brand-logo-foreground/10`
                  : `text-default`,
                f === "default" && `bg-surface ring-border`,
                f === `transparent` && `bg-transparent`,
                u[d],
              ),
              children: e,
            })),
          (n[10] = d),
          (n[11] = f),
          (n[12] = a))
        : (a = n[12]),
        (_ = c.Children.map(e, a)));
    }
    ((n[0] = r),
      (n[1] = i),
      (n[2] = d),
      (n[3] = f),
      (n[4] = p),
      (n[5] = m),
      (n[6] = h),
      (n[7] = g),
      (n[8] = _),
      (n[9] = v));
  } else
    ((p = n[4]), (m = n[5]), (h = n[6]), (g = n[7]), (_ = n[8]), (v = n[9]));
  if (v !== Symbol.for(`react.early_return_sentinel`)) return v;
  let y;
  return (
    n[13] !== p || n[14] !== m || n[15] !== h || n[16] !== g || n[17] !== _
      ? ((y = (0, l.jsx)(`span`, {
          "aria-hidden": p,
          "aria-label": m,
          className: h,
          role: g,
          children: _,
        })),
        (n[13] = p),
        (n[14] = m),
        (n[15] = h),
        (n[16] = g),
        (n[17] = _),
        (n[18] = y))
      : (y = n[18]),
    y
  );
}
var s, c, l, u;
function d() {
  return (d = e(() => {
    ((s = a()),
      n(),
      (c = r()),
      (l = i()),
      (u = { small: `-ms-1 size-5`, medium: `-ms-1.5 size-6` }));
  }))();
}
export { d as n, o as t };
//# sourceMappingURL=connector-logo-stack-57890c28e654.js.map
