import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  cfn as r,
  f7t as i,
  m7t as a,
  sfn as o,
  y7t as s,
} from "./app-shared-122c56612a72.js";
import {
  $In as c,
  C_t as l,
  HIn as u,
  Int as d,
  _nt as f,
  aQt as p,
  b_t as m,
  f_t as h,
  l_t as g,
  xnt as _,
  zQt as v,
} from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let n = (0, b.c)(14),
    r;
  n[0] === e
    ? (r = n[1])
    : ((r = e === void 0 ? {} : e), (n[0] = e), (n[1] = r));
  let {
      transcriptMcpAppIds: i,
      blockedWidgetSource: o,
      shouldBlockExternalEgress: c,
    } = r,
    f = c !== void 0 && c,
    m = a(t),
    h = a(u),
    v = s(_),
    y = s(p),
    S,
    C;
  (n[2] !== y ||
  n[3] !== o ||
  n[4] !== h ||
  n[5] !== v ||
  n[6] !== m ||
  n[7] !== f ||
  n[8] !== i
    ? ((S = () => {
        m.value.routeKind === `chatgpt-thread` &&
          g(
            h,
            y.filter(
              (e) => f || (o != null && (e.widgetSource ?? `descriptor`) === o),
            ),
          );
        for (let [e, t] of v)
          (f ||
            (o != null &&
              (t.content.mcpAppScope.widgetSource ?? `descriptor`) === o) ||
            (t.hostedInThreadScrollLayout && i?.has(e) === !1)) &&
            d(m, e);
      }),
      (C = [y, o, i, h, v, m, f]),
      (n[2] = y),
      (n[3] = o),
      (n[4] = h),
      (n[5] = v),
      (n[6] = m),
      (n[7] = f),
      (n[8] = i),
      (n[9] = S),
      (n[10] = C))
    : ((S = n[9]), (C = n[10])),
    (0, x.useLayoutEffect)(S, C));
  let w, T;
  return (
    n[11] === m
      ? ((w = n[12]), (T = n[13]))
      : ((w = () => {
          l(m);
        }),
        (T = [m]),
        (n[11] = m),
        (n[12] = w),
        (n[13] = T)),
    (0, x.useLayoutEffect)(w, T),
    null
  );
}
var b, x;
function S() {
  return (S = e(() => {
    ((b = o()), i(), (x = r()), v(), h(), c(), n(), m(), f());
  }))();
}
export { S as n, y as t };
//# sourceMappingURL=thread-bridge-f9284d0aad60.js.map
