import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  B5t as n,
  Gjt as r,
  Wjt as i,
  Xft as a,
  Y5t as o,
  a8t as s,
  ajt as c,
  cjt as l,
  dYt as u,
  eln as d,
  f7t as f,
  n7t as p,
  q6t as m,
  s7t as h,
  sfn as g,
  uYt as _,
  vW as v,
  vYt as y,
  y7t as b,
  yW as x,
} from "./app-shared-122c56612a72.js";
import { n as S, t as C } from "./plugin-detail-view-85d1ba24f587.js";
function w() {
  let e = (0, T.c)(18),
    { shareKey: t } = h(),
    { search: r } = p(),
    o = b(a),
    l;
  e[0] === t
    ? (l = e[1])
    : ((l =
        t != null &&
        /^[a-z0-9]+(?:-[a-z0-9]+)*@(?:openai-bundled|openai-primary-runtime)$/.test(
          t,
        )
          ? t
          : null),
      (e[0] = t),
      (e[1] = l));
  let d = l,
    f;
  e[2] !== o || e[3] !== t
    ? ((f = [`plugins`, `share-link`, o, t]),
      (e[2] = o),
      (e[3] = t),
      (e[4] = f))
    : (f = e[4]);
  let g = o != null && t != null && d == null,
    _;
  e[5] === t
    ? (_ = e[6])
    : ((_ = (e) => {
        let { signal: n } = e;
        if (t == null) throw Error(`Plugin share link requires a share key`);
        return c.safeGet(`/ps/plugin-shares/{share_key}`, {
          surface: `plugin_details`,
          parameters: { path: { share_key: t } },
          additionalHeaders: v(`chatgpt`),
          expectedErrorStatuses: [403, 404],
          signal: n,
        });
      }),
      (e[5] = t),
      (e[6] = _));
  let y;
  e[7] !== f || e[8] !== g || e[9] !== _
    ? ((y = {
        queryKey: f,
        enabled: g,
        queryFn: _,
        retry: !1,
        staleTime: i.FIVE_MINUTES,
      }),
      (e[7] = f),
      (e[8] = g),
      (e[9] = _),
      (e[10] = y))
    : (y = e[10]);
  let { data: x, isPending: S, isError: w } = u(y);
  if (d == null && S) {
    let t;
    return (
      e[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, E.jsx)(C, { state: `loading` })), (e[11] = t))
        : (t = e[11]),
      t
    );
  }
  let D = d ?? x?.plugin_id;
  if (w || D == null || !s(D)) {
    let t;
    return (
      e[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, E.jsx)(C, { state: `missing` })), (e[12] = t))
        : (t = e[12]),
      t
    );
  }
  let O;
  e[13] === D
    ? (O = e[14])
    : ((O = m({ pluginId: D })), (e[13] = D), (e[14] = O));
  let k;
  return (
    e[15] !== r || e[16] !== O
      ? ((k = (0, E.jsx)(n, { replace: !0, to: { pathname: O, search: r } })),
        (e[15] = r),
        (e[16] = O),
        (e[17] = k))
      : (k = e[17]),
    k
  );
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = g()), _(), f(), y(), o(), t(), r(), l(), S(), x(), (E = d()));
  }))();
}
D();
export { w as BrowserPluginSharePage };
//# sourceMappingURL=browser-plugin-share-page-cbdacb953edb.js.map
