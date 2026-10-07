import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  b7t as r,
  eln as i,
  f7t as a,
  m7t as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import {
  $In as c,
  HIn as l,
  QIn as u,
  UIn as d,
  cE as f,
  sE as p,
} from "./app-initial-69cd8dbddec5.js";
function m(e) {
  let n = (0, h.c)(7),
    { children: i } = e,
    a = o(t);
  if (a.value.routeKind === `home`) {
    let e;
    return (
      n[0] === i
        ? (e = n[1])
        : ((e = (0, g.jsx)(p, { children: i })), (n[0] = i), (n[1] = e)),
      e
    );
  }
  let s;
  n[2] === a
    ? (s = n[3])
    : ((s = u(a)?.getOwnValue(l) ?? d(a.value, void 0, a.value.clientThreadId)),
      (n[2] = a),
      (n[3] = s));
  let c = s,
    f;
  return (
    n[4] !== i || n[5] !== c
      ? ((f = (0, g.jsx)(r, { scope: l, value: c, children: i })),
        (n[4] = i),
        (n[5] = c),
        (n[6] = f))
      : (f = n[6]),
    f
  );
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = s()), a(), c(), f(), n(), (g = i()));
  }))();
}
export { _ as n, m as t };
//# sourceMappingURL=composer-scope-provider-25dffb6bf3af.js.map
