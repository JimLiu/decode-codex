import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $3 as t,
  Lg as n,
  Rg as r,
  eln as i,
  iet as a,
  sfn as o,
  vtt as s,
} from "./app-shared-122c56612a72.js";
function c(e) {
  let r = (0, l.c)(6),
    { className: i, isDisabled: o, onCopy: s, renderButton: c } = e,
    d;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { copy: (0, u.jsx)(a, {}), copied: (0, u.jsx)(t, {}) }), (r[0] = d))
    : (d = r[0]);
  let f;
  return (
    r[1] !== i || r[2] !== o || r[3] !== s || r[4] !== c
      ? ((f = (0, u.jsx)(n, {
          className: i,
          icons: d,
          isDisabled: o,
          iconOnly: !0,
          renderButton: c,
          tooltipSideOffset: 0,
          variant: `toolbar`,
          onCopy: s,
        })),
        (r[1] = i),
        (r[2] = o),
        (r[3] = s),
        (r[4] = c),
        (r[5] = f))
      : (f = r[5]),
    f
  );
}
var l, u;
function d() {
  return (d = e(() => {
    ((l = o()), r(), s(), (u = i()));
  }))();
}
export { d as n, c as t };
//# sourceMappingURL=writing-block-copy-button-323335c9d4b7.js.map
