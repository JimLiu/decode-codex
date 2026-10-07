import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import {
  Jvt as r,
  bX as i,
  f3 as a,
  m3 as o,
  qvt as s,
  yX as c,
} from "./app-initial-69cd8dbddec5.js";
function l(e) {
  let t = (0, u.c)(8),
    {
      avatarUrl: n,
      colorKey: i,
      fadeIn: a,
      loading: s,
      loadingFallback: l,
      name: f,
      size: p,
    } = e,
    m = p === void 0 ? `md` : p,
    { isProfileVisible: h } = r(),
    { src: g, isError: _ } = o(h ? n : null),
    v = h && (s || (n != null && g == null && !_)) ? l : void 0,
    y;
  return (
    t[0] !== i ||
    t[1] !== a ||
    t[2] !== l ||
    t[3] !== f ||
    t[4] !== m ||
    t[5] !== g ||
    t[6] !== v
      ? ((y = (0, d.jsx)(c, {
          alt: ``,
          colorKey: i,
          fadeIn: a,
          fallback: v,
          loadingFallback: l,
          name: f,
          size: m,
          src: g,
        })),
        (t[0] = i),
        (t[1] = a),
        (t[2] = l),
        (t[3] = f),
        (t[4] = m),
        (t[5] = g),
        (t[6] = v),
        (t[7] = y))
      : (y = t[7]),
    y
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = n()), a(), i(), s(), (d = t()));
  }))();
}
export { f as n, l as t };
//# sourceMappingURL=profile-avatar-b44e1907dc25.js.map
