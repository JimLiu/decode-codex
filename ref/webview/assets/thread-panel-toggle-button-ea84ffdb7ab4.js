import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  ME as n,
  PE as r,
  QT as i,
  XT as a,
  eln as o,
  ex as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  let t = (0, u.c)(14),
    {
      children: r,
      disabled: i,
      label: o,
      onClick: c,
      color: l,
      appearance: f,
      pressed: p,
      shortcut: m,
    } = e,
    h = i !== void 0 && i,
    g = f === void 0 ? `toolbar` : f,
    _ = p ? `secondary` : `ghost`;
  l === `outline` && (_ = p ? `outlineActive` : `outline`);
  let v;
  t[0] !== r || t[1] !== h || t[2] !== o || t[3] !== c || t[4] !== p
    ? ((v = {
        "aria-label": o,
        "aria-pressed": p,
        disabled: h,
        onClick: c,
        uniform: !0,
        children: r,
      }),
      (t[0] = r),
      (t[1] = h),
      (t[2] = o),
      (t[3] = c),
      (t[4] = p),
      (t[5] = v))
    : (v = t[5]);
  let y = v,
    b;
  t[6] !== g || t[7] !== _ || t[8] !== y
    ? ((b =
        g === `floating`
          ? (0, d.jsx)(s, { ...y })
          : (0, d.jsx)(n, { size: `toolbar`, color: _, ...y })),
      (t[6] = g),
      (t[7] = _),
      (t[8] = y),
      (t[9] = b))
    : (b = t[9]);
  let x;
  return (
    t[10] !== o || t[11] !== m || t[12] !== b
      ? ((x = (0, d.jsx)(a, {
          tooltipContent: o,
          shortcut: m,
          delayOpen: !0,
          children: b,
        })),
        (t[10] = o),
        (t[11] = m),
        (t[12] = b),
        (t[13] = x))
      : (x = t[13]),
    x
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = c()), r(), i(), t(), (d = o()));
  }))();
}
export { f as n, l as t };
//# sourceMappingURL=thread-panel-toggle-button-ea84ffdb7ab4.js.map
