import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { Mqt as s, jqt as c } from "./app-initial-69cd8dbddec5.js";
import { _y as l, gy as u } from "./app-primary-1a9a7a89414a.js";
function d(e) {
  let r = (0, f.c)(11),
    { onClose: i, routeKind: a, routeResourceLabel: o } = e,
    s;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, p.jsx)(n, {
        id: `threadTabRoute.unrestored.dismiss`,
        defaultMessage: `Dismiss`,
        description: `Button label that dismisses a tab which could not be restored`,
      })),
      (r[0] = s))
    : (s = r[0]);
  let l;
  r[1] === i
    ? (l = r[2])
    : ((l = (0, p.jsx)(t, { color: `secondary`, onClick: i, children: s })),
      (r[1] = i),
      (r[2] = l));
  let d;
  r[3] !== a || r[4] !== o
    ? ((d =
        o == null
          ? (0, p.jsx)(n, {
              id: `threadTabRoute.unrestored.routeKind`,
              defaultMessage: `Saved tab type: {routeKind}`,
              description: `Description identifying the type of a persisted tab that could not be restored`,
              values: { routeKind: a },
            })
          : (0, p.jsx)(n, {
              id: `threadTabRoute.unrestored.routeResource`,
              defaultMessage: `Saved tab: {routeKind} — {routeResource}`,
              description: `Description identifying the type and resource of a persisted tab that could not be restored`,
              values: { routeKind: a, routeResource: o },
            })),
      (r[3] = a),
      (r[4] = o),
      (r[5] = d))
    : (d = r[5]);
  let m;
  r[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, p.jsx)(u, {})), (r[6] = m))
    : (m = r[6]);
  let h;
  r[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, p.jsx)(n, {
        id: `threadTabRoute.unrestored.title`,
        defaultMessage: `This tab couldn’t be restored`,
        description: `Title shown when a persisted tab cannot be restored`,
      })),
      (r[7] = h))
    : (h = r[7]);
  let g;
  return (
    r[8] !== l || r[9] !== d
      ? ((g = (0, p.jsx)(c, {
          className: `h-full`,
          actions: l,
          description: d,
          illustration: m,
          illustrationSize: `icon`,
          title: h,
        })),
        (r[8] = l),
        (r[9] = d),
        (r[10] = g))
      : (g = r[10]),
    g
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = o()), r(), i(), s(), l(), (p = a()));
  }))();
}
m();
export { d as UnrestoredThreadTabRoute };
//# sourceMappingURL=unrestored-thread-tab-route-4ce4a9c80ed2.js.map
