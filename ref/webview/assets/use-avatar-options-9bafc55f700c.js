import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { f7t as t, sfn as n, y7t as r } from "./app-shared-122c56612a72.js";
import {
  A4 as i,
  E4 as a,
  F4 as o,
  J4 as s,
  K4 as c,
  R4 as l,
  T4 as u,
  k4 as d,
} from "./app-initial-69cd8dbddec5.js";
function f(e) {
  let t = (0, p.c)(14),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { includeCloudPets: i } = n,
    s = i === void 0 || i,
    { data: l, isError: u, isFetching: f, isLoading: m } = r(d),
    h;
  t[2] === s ? (h = t[3]) : ((h = { enabled: s }), (t[2] = s), (t[3] = h));
  let g = r(o, h),
    _ = r(a),
    v = l?.avatarDirectory ?? null,
    y = l?.avatars,
    b = s ? g.data : void 0,
    x;
  t[4] !== _ || t[5] !== y || t[6] !== b
    ? ((x = c(y, b, _)), (t[4] = _), (t[5] = y), (t[6] = b), (t[7] = x))
    : (x = t[7]);
  let S = f || (s && g.isFetching),
    C = m || (s && g.isLoading),
    w;
  return (
    t[8] !== u || t[9] !== v || t[10] !== x || t[11] !== S || t[12] !== C
      ? ((w = {
          avatarDirectory: v,
          avatarOptions: x,
          isError: u,
          isFetching: S,
          isLoading: C,
        }),
        (t[8] = u),
        (t[9] = v),
        (t[10] = x),
        (t[11] = S),
        (t[12] = C),
        (t[13] = w))
      : (w = t[13]),
    w
  );
}
var p;
function m() {
  return (m = e(() => {
    ((p = n()), t(), s(), u(), l(), i());
  }))();
}
export { f as n, m as t };
//# sourceMappingURL=use-avatar-options-9bafc55f700c.js.map
