import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import {
  N2 as i,
  P2 as a,
  aTn as o,
  bX as s,
  nTn as c,
  yX as l,
} from "./app-initial-69cd8dbddec5.js";
function u(e) {
  let t = (0, d.c)(9),
    { alt: n, assetPointer: r, fallbackUrl: a, name: s, size: c } = e,
    u = c === void 0 ? `sm` : c,
    [m, h] = (0, f.useState)(null),
    g = a && a !== m ? a : null,
    _;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = i()), (t[0] = _))
    : (_ = t[0]);
  let { dataUrl: v, src: y } = o(g == null ? (r ?? ``) : ``, _),
    b = g ?? v ?? y,
    x;
  t[1] === g
    ? (x = t[2])
    : ((x = g == null ? void 0 : () => h(g)), (t[1] = g), (t[2] = x));
  let S;
  return (
    t[3] !== n || t[4] !== s || t[5] !== u || t[6] !== b || t[7] !== x
      ? ((S = (0, p.jsx)(l, {
          alt: n,
          name: s,
          size: u,
          src: b,
          onImageError: x,
        })),
        (t[3] = n),
        (t[4] = s),
        (t[5] = u),
        (t[6] = b),
        (t[7] = x),
        (t[8] = S))
      : (S = t[8]),
    S
  );
}
var d, f, p;
function m() {
  return (m = e(() => {
    ((d = r()), (f = t()), s(), c(), a(), (p = n()));
  }))();
}
export { m as n, u as t };
//# sourceMappingURL=thumbnail-eebb6c5e5161.js.map
