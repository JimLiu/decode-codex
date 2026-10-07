import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  cfn as r,
  eln as i,
  f7t as a,
  m7t as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import {
  $L as c,
  B5t as l,
  D5t as u,
  QL as d,
  X9t as f,
  Z9t as p,
} from "./app-initial-69cd8dbddec5.js";
function m(e) {
  let n = (0, h.c)(10),
    { spaceId: r, rootPageId: i, ready: a, failed: s } = e,
    c = o(t),
    u,
    f;
  (n[0] !== s || n[1] !== r
    ? ((u = () => {
        s && p.collectionFailed(r);
      }),
      (f = [s, r]),
      (n[0] = s),
      (n[1] = r),
      (n[2] = u),
      (n[3] = f))
    : ((u = n[2]), (f = n[3])),
    (0, g.useLayoutEffect)(u, f));
  let m;
  return (
    n[4] !== s || n[5] !== a || n[6] !== i || n[7] !== c || n[8] !== r
      ? ((m =
          a && !s
            ? (0, _.jsx)(d, {
                requireVisibleAtPaint: !0,
                onPaint: () => {
                  (p.collectionPaintOpportunity(r),
                    i != null && c.get(l, i)?.metrics?.paintOpportunity());
                },
              })
            : null),
        (n[4] = s),
        (n[5] = a),
        (n[6] = i),
        (n[7] = c),
        (n[8] = r),
        (n[9] = m))
      : (m = n[9]),
    m
  );
}
var h, g, _;
function v() {
  return (v = e(() => {
    ((h = s()), a(), (g = r()), c(), n(), f(), u(), (_ = i()));
  }))();
}
export { v as n, m as t };
//# sourceMappingURL=collection-paint-marker-15e84833f7a7.js.map
