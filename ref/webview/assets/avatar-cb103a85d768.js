import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  PG as n,
  _7t as r,
  eln as i,
  f7t as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { Gvt as s, Kvt as c } from "./app-initial-69cd8dbddec5.js";
import { n as l, t as u } from "./profile-avatar-b44e1907dc25.js";
import { r as d, t as f } from "./state-27db385514c4.js";
function p(e) {
  let n = (0, m.c)(15),
    {
      accountUserId: i,
      fadeIn: a,
      loading: o,
      loadingFallback: s,
      name: l,
      size: f,
    } = e,
    p = f === void 0 ? `sm` : f,
    { accountId: g, userId: _ } = t(),
    v;
  n[0] !== i || n[1] !== _
    ? ((v = _ != null && i?.split(`__`)[0] === _.split(`__`)[0]),
      (n[0] = i),
      (n[1] = _),
      (n[2] = v))
    : (v = n[2]);
  let y = v,
    b = y && g != null,
    x;
  n[3] !== g || n[4] !== b || n[5] !== _
    ? ((x = { accountId: g, enabled: b, userId: _ }),
      (n[3] = g),
      (n[4] = b),
      (n[5] = _),
      (n[6] = x))
    : (x = n[6]);
  let { data: S, isLoading: C } = c(x),
    w = y ? S?.imageUrl : null,
    T = r(d, w == null ? i : null),
    E = w ?? T,
    D = i ?? void 0,
    O = o || (y && C),
    k;
  return (
    n[7] !== a ||
    n[8] !== s ||
    n[9] !== l ||
    n[10] !== p ||
    n[11] !== E ||
    n[12] !== D ||
    n[13] !== O
      ? ((k = (0, h.jsx)(u, {
          avatarUrl: E,
          colorKey: D,
          fadeIn: a,
          loading: O,
          loadingFallback: s,
          name: l,
          size: p,
        })),
        (n[7] = a),
        (n[8] = s),
        (n[9] = l),
        (n[10] = p),
        (n[11] = E),
        (n[12] = D),
        (n[13] = O),
        (n[14] = k))
      : (k = n[14]),
    k
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = o()), a(), n(), l(), s(), f(), (h = i()));
  }))();
}
export { g as n, p as t };
//# sourceMappingURL=avatar-cb103a85d768.js.map
