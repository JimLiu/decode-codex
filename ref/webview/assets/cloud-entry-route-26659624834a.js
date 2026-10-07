import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  HE as n,
  KJt as r,
  VE as i,
  Y5t as a,
  cfn as o,
  eln as s,
  f7t as c,
  m7t as l,
  n7t as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as f,
  $qt as p,
  B9 as m,
  Qqt as h,
  U_n as g,
  V9 as _,
  X8 as v,
  Y8 as y,
  nIt as b,
} from "./app-initial-69cd8dbddec5.js";
function x() {
  let e = (0, C.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, T.jsx)(m, { children: (0, T.jsx)(S, {}) })), (e[0] = t))
      : (t = e[0]),
    t
  );
}
function S() {
  let e = (0, C.c)(5),
    n = l(t),
    { key: r } = u(),
    a = (0, w.useRef)(null),
    o,
    s;
  (e[0] !== r || e[1] !== n
    ? ((o = () =>
        n.watch((e) => {
          let t = e.get(i, { name: `codex.browser` }),
            o = e.get(g);
          t.isCapable &&
            o != null &&
            a.current !== r &&
            ((a.current = r),
            b(n, {
              activeProject: null,
              codexAppMode: `codex`,
              replace: !0,
              onNavigate: () => void v(n, o),
            }));
        })),
      (s = [n, r]),
      (e[0] = r),
      (e[1] = n),
      (e[2] = o),
      (e[3] = s))
    : ((o = e[2]), (s = e[3])),
    (0, w.useEffect)(o, s));
  let c;
  return (
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (0, T.jsx)(h, {})), (e[4] = c))
      : (c = e[4]),
    c
  );
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = d()), c(), (w = o()), a(), n(), f(), p(), r(), y(), _(), (T = s()));
  }))();
}
E();
export { x as BrowserCodexCloudEntryRoute };
//# sourceMappingURL=cloud-entry-route-26659624834a.js.map
