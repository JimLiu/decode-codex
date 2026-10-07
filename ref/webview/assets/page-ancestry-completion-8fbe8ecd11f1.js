import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  _7t as r,
  dkt as i,
  eln as a,
  f7t as o,
  lkt as s,
  m7t as c,
  mkt as l,
  sfn as u,
  y7t as d,
} from "./app-shared-122c56612a72.js";
import {
  $L as f,
  D5t as p,
  Jen as m,
  QL as h,
  R5t as g,
  qen as _,
  z5t as v,
} from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let t = (0, S.c)(3),
    { pageId: n } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { enabled: !1 }), (t[0] = i))
    : (i = t[0]);
  let { missingAncestorPageId: a } = r(v, n, i),
    o = a ?? n,
    s;
  return (
    t[1] === o
      ? (s = t[2])
      : ((s = (0, C.jsx)(b, { pageId: o })), (t[1] = o), (t[2] = s)),
    s
  );
}
function b(e) {
  let n = (0, S.c)(15),
    { pageId: a } = e,
    o = c(t),
    l = d(m),
    u = d(s),
    { accountUserId: f } = d(i),
    p;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { enabled: !1 }), (n[0] = p))
    : (p = n[0]);
  let { data: _ } = r(g, a, p);
  if (
    l == null ||
    _?.metadata.access.can_read !== !0 ||
    _.metadata.deleted_at != null ||
    _?.metadata.display_metadata_included !== !1
  )
    return null;
  let v;
  n[1] !== l || n[2] !== f || n[3] !== a || n[4] !== u
    ? ((v = JSON.stringify([l, u, f, a])),
      (n[1] = l),
      (n[2] = f),
      (n[3] = a),
      (n[4] = u),
      (n[5] = v))
    : (v = n[5]);
  let y;
  n[6] !== l || n[7] !== f || n[8] !== a || n[9] !== o || n[10] !== u
    ? ((y = () => {
        o.get(m) === l &&
          o.get(s) === u &&
          o.get(i).accountUserId === f &&
          o.query.fetch(g, a).catch(x);
      }),
      (n[6] = l),
      (n[7] = f),
      (n[8] = a),
      (n[9] = o),
      (n[10] = u),
      (n[11] = y))
    : (y = n[11]);
  let b;
  return (
    n[12] !== v || n[13] !== y
      ? ((b = (0, C.jsx)(h, { requireVisibleAtPaint: !0, onPaint: y }, v)),
        (n[12] = v),
        (n[13] = y),
        (n[14] = b))
      : (b = n[14]),
    b
  );
}
function x() {}
var S, C;
function w() {
  return (w = e(() => {
    ((S = u()), o(), l(), f(), n(), _(), p(), (C = a()));
  }))();
}
export { w as n, y as t };
//# sourceMappingURL=page-ancestry-completion-8fbe8ecd11f1.js.map
