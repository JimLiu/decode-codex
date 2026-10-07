import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  KF as n,
  QMt as r,
  WF as i,
  _7t as a,
  b7t as o,
  cfn as s,
  eln as c,
  f7t as l,
  ikt as u,
  lkt as d,
  m7t as f,
  mkt as p,
  pz as m,
  rz as h,
  sfn as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import { Wot as v, lot as y, tot as b } from "./app-initial-69cd8dbddec5.js";
function x() {
  let e = (0, C.c)(6),
    r = a(t, `3907610828`),
    i = _(m),
    s = _(n),
    c = _(u),
    l = _(d);
  if (!r || !i || !s || c == null || l == null) return null;
  let f;
  e[0] !== c || e[1] !== l
    ? ((f = { accountId: c, userId: l }), (e[0] = c), (e[1] = l), (e[2] = f))
    : (f = e[2]);
  let p;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, T.jsx)(S, {})), (e[3] = p))
    : (p = e[3]);
  let h;
  return (
    e[4] === f
      ? (h = e[5])
      : ((h = (0, T.jsx)(o, { scope: b, value: f, children: p })),
        (e[4] = f),
        (e[5] = h)),
    h
  );
}
function S() {
  let e = (0, C.c)(3),
    t = f(b),
    n,
    r;
  return (
    e[0] === t
      ? ((n = e[1]), (r = e[2]))
      : ((n = () => v(t)), (r = [t]), (e[0] = t), (e[1] = n), (e[2] = r)),
    (0, w.useEffect)(n, r),
    null
  );
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = g()), l(), (w = s()), p(), y(), i(), r(), h(), (T = c()));
  }))();
}
E();
export { x as SpaceProviderPrefetch };
//# sourceMappingURL=provider-prefetch-4304f8ff1f26.js.map
