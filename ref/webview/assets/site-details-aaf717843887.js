import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  HMt as t,
  Lbt as n,
  Pbt as r,
  WMt as i,
  X5t as a,
  Y5t as o,
  eln as s,
  f7t as c,
  sfn as l,
  y7t as u,
} from "./app-shared-122c56612a72.js";
import {
  $9 as d,
  J9 as f,
  Q9 as p,
  Y9 as m,
  Z9 as h,
  eet as g,
  tet as _,
} from "./app-initial-69cd8dbddec5.js";
import {
  l as v,
  n as y,
  t as b,
  u as x,
} from "./appgen-site-detail-layout-6fb37ad74e4a.js";
function S(e) {
  let t = (0, C.c)(19),
    { path: n, onNavigate: o } = e,
    s = u(f),
    c = i(`262557526`),
    l = i(`663642302`),
    m,
    _,
    y,
    x,
    S;
  if (t[0] !== c || t[1] !== s || t[2] !== o || t[3] !== n) {
    S = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = a(`/sites/:projectId/*`, n);
      if (((_ = e?.params.projectId), _ == null || s === `loading`)) {
        S = null;
        break bb0;
      }
      if (((m = { projectId: _, onNavigate: o }), s === `unavailable`)) {
        S = (0, w.jsx)(v, { navigation: m, to: `/sites` });
        break bb0;
      }
      if (((x = e?.params[`*`]), x === ``)) {
        S = (0, w.jsx)(v, { navigation: m, to: r(_) });
        break bb0;
      }
      if (
        ((y = `settings`),
        x === `database` || x === `automations`
          ? (y = x)
          : x?.startsWith(`analytics`) && (y = `analytics`),
        y === `analytics` && !c)
      ) {
        S = (0, w.jsx)(v, { navigation: m, to: r(_) });
        break bb0;
      }
    }
    ((t[0] = c),
      (t[1] = s),
      (t[2] = o),
      (t[3] = n),
      (t[4] = m),
      (t[5] = _),
      (t[6] = y),
      (t[7] = x),
      (t[8] = S));
  } else ((m = t[4]), (_ = t[5]), (y = t[6]), (x = t[7]), (S = t[8]));
  if (S !== Symbol.for(`react.early_return_sentinel`)) return S;
  let T;
  t[9] !== l || t[10] !== m || t[11] !== y || t[12] !== x
    ? ((T = () => {
        switch (y) {
          case `settings`:
            return (0, w.jsx)(g, { navigation: m });
          case `analytics`:
            return (0, w.jsx)(h, {
              navigation: m,
              section: x === `analytics/events` && l ? `events` : `overview`,
            });
          case `database`:
            return (0, w.jsx)(d, { navigation: m });
          case `automations`:
            return (0, w.jsx)(p, { navigation: m });
        }
      }),
      (t[9] = l),
      (t[10] = m),
      (t[11] = y),
      (t[12] = x),
      (t[13] = T))
    : (T = t[13]);
  let E;
  return (
    t[14] !== m || t[15] !== _ || t[16] !== y || t[17] !== T
      ? ((E = (0, w.jsx)(b, {
          navigation: m,
          projectId: _,
          selectedTab: y,
          children: T,
        })),
        (t[14] = m),
        (t[15] = _),
        (t[16] = y),
        (t[17] = T),
        (t[18] = E))
      : (E = t[18]),
    E
  );
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = l()), c(), o(), m(), _(), n(), y(), x(), t(), (w = s()));
  }))();
}
T();
export { S as SpaceSiteDetails };
//# sourceMappingURL=site-details-aaf717843887.js.map
