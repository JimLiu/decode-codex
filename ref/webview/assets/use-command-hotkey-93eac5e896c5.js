import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { _7t as t, f7t as n, sfn as r } from "./app-shared-122c56612a72.js";
import {
  LKt as i,
  NKt as a,
  aUt as o,
  nUt as s,
} from "./app-initial-69cd8dbddec5.js";
function c(e) {
  let n = (0, l.c)(8),
    {
      commandId: r,
      enabled: i,
      onKeyDown: s,
      onKeyUp: c,
      capture: u,
      ignoreWithin: d,
      keyboardEventTarget: f,
    } = e,
    p = i === void 0 || i,
    m = t(a, r),
    h = m ?? ``,
    g = p && m != null,
    _;
  (n[0] !== u ||
  n[1] !== d ||
  n[2] !== f ||
  n[3] !== s ||
  n[4] !== c ||
  n[5] !== h ||
  n[6] !== g
    ? ((_ = {
        accelerator: h,
        enabled: g,
        onKeyDown: s,
        onKeyUp: c,
        capture: u,
        ignoreWithin: d,
        keyboardEventTarget: f,
      }),
      (n[0] = u),
      (n[1] = d),
      (n[2] = f),
      (n[3] = s),
      (n[4] = c),
      (n[5] = h),
      (n[6] = g),
      (n[7] = _))
    : (_ = n[7]),
    o(_));
}
var l;
function u() {
  return (u = e(() => {
    ((l = r()), n(), s(), i());
  }))();
}
export { c as n, u as t };
//# sourceMappingURL=use-command-hotkey-93eac5e896c5.js.map
