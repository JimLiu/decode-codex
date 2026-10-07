const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-94696624e2ef.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./workspace-plugin-permissions-e9e7b942befd.js",
      "./permission-explanation-26db71b03c08.js",
      "./gpt-management-url-e06e14b9dc20.js",
      "./migrated-plugin-59f547c210e5.js",
      "./chat-choice-view-8ab8444dfcc1.js",
      "./retirement-99ada51d59c3.js",
      "./skipped-files-8a1f0d447043.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  ADt as n,
  FG as r,
  GJt as i,
  HMt as a,
  IKt as o,
  KJt as s,
  PG as c,
  Qun as l,
  RKt as u,
  TE as d,
  UMt as f,
  WMt as p,
  Y5t as m,
  _7t as h,
  eln as g,
  f7t as _,
  i7t as v,
  kDt as y,
  m7t as b,
  n7t as x,
  sfn as S,
  wE as C,
} from "./app-shared-122c56612a72.js";
import {
  B0t as w,
  Hyt as T,
  q0t as E,
  zyt as D,
} from "./app-initial-69cd8dbddec5.js";
import {
  $g as O,
  e_ as ee,
  i_ as k,
  r_ as te,
  t_ as ne,
} from "./app-primary-1a9a7a89414a.js";
import { n as A, t as j } from "./chat-choice-view-8ab8444dfcc1.js";
import { r as M, t as N } from "./workspace-plugin-permissions-e9e7b942befd.js";
import {
  a as P,
  i as F,
  l as I,
  r as L,
  s as R,
  u as z,
} from "./permission-explanation-26db71b03c08.js";
import { i as B, n as V, r as H, t as U } from "./notices-2d8418c32a64.js";
import { r as W, t as G } from "./migrated-plugin-59f547c210e5.js";
function re(e) {
  let t = (0, K.c)(22),
    { gizmoId: n, pluginId: r, gptName: a } = e,
    o = b(i),
    s = x(),
    c = v(),
    { data: l, isPending: u, isFetching: d, isError: f, refetch: p } = h(F, r),
    m;
  t[0] !== l || t[1] !== f || t[2] !== d || t[3] !== u
    ? ((m = `denied`),
      u || d
        ? (m = `pending`)
        : f
          ? (m = `error`)
          : l?.type === `admin`
            ? (m = `admin`)
            : l != null && (m = `allowed`),
      (t[0] = l),
      (t[1] = f),
      (t[2] = d),
      (t[3] = u),
      (t[4] = m))
    : (m = t[4]);
  let g;
  t[5] === p ? (g = t[6]) : ((g = () => void p()), (t[5] = p), (t[6] = g));
  let _;
  t[7] !== m || t[8] !== l || t[9] !== c || t[10] !== r
    ? ((_ = () => {
        m !== `pending` &&
          ((m === `allowed` || m === `admin`) && l != null
            ? P(r, l, c)
            : c(`/plugins`));
      }),
      (t[7] = m),
      (t[8] = l),
      (t[9] = c),
      (t[10] = r),
      (t[11] = _))
    : (_ = t[11]);
  let y;
  t[12] !== n || t[13] !== s.pathname || t[14] !== o
    ? ((y = () => O(o, { gizmoId: n, visitKey: s.pathname })),
      (t[12] = n),
      (t[13] = s.pathname),
      (t[14] = o),
      (t[15] = y))
    : (y = t[15]);
  let S;
  return (
    t[16] !== m || t[17] !== a || t[18] !== g || t[19] !== _ || t[20] !== y
      ? ((S = (0, q.jsx)(j, {
          gptName: a,
          accessState: m,
          onRetry: g,
          onUsePlugin: _,
          onKeepUsingGpt: y,
        })),
        (t[16] = m),
        (t[17] = a),
        (t[18] = g),
        (t[19] = _),
        (t[20] = y),
        (t[21] = S))
      : (S = t[21]),
    S
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = S()), _(), m(), s(), A(), k(), L(), (q = g()));
  }))();
}
function Y(e) {
  let t = (0, X.c)(32),
    { gizmoId: n } = e,
    a = b(i),
    o = v(),
    s = x(),
    { accountId: c, userId: l } = r(),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { preview: !1 }), (t[0] = d))
    : (d = t[0]);
  let { data: m } = E(void 0, d),
    { data: g } = h(D, n),
    _ = f(`2562735250`),
    S;
  t[1] === _
    ? (S = t[2])
    : ((S = _.get(`enabled`, !1)), (t[1] = _), (t[2] = S));
  let C = S,
    w = M(m, p(`1355972088`)),
    T = f(`2826703856`),
    k;
  t[3] === T
    ? (k = t[4])
    : ((k = T.get(`enable_gpt_fe_controls`, !1)), (t[3] = T), (t[4] = k));
  let A = k,
    j =
      C && c != null && m?.id === c && m.structure === `workspace` && (w || A),
    { data: P, isPending: F, isError: I } = h(y, c ?? ``, { enabled: j }),
    L;
  t[5] !== n || t[6] !== s.pathname
    ? ((L = { gizmoId: n, visitKey: s.pathname }),
      (t[5] = n),
      (t[6] = s.pathname),
      (t[7] = L))
    : (L = t[7]);
  let B = h(te, L),
    W;
  t[8] !== n || t[9] !== s.pathname
    ? ((W = { gizmoId: n, visitKey: s.pathname }),
      (t[8] = n),
      (t[9] = s.pathname),
      (t[10] = W))
    : (W = t[10]);
  let K = h(ne, W);
  if (g?.gizmo.gizmo_type !== `gpt`) return null;
  let q = g.gizmo.migrated_plugin_id;
  if (
    j &&
    !I &&
    z({
      resource: g,
      account: m,
      accountId: c,
      permissions: P?.permissions,
      rbacEnabled: w,
    })
  ) {
    let e = q ? `migrated` : `gpt`,
      r;
    t[11] !== K ||
    t[12] !== n ||
    t[13] !== s.pathname ||
    t[14] !== q ||
    t[15] !== a
      ? ((r =
          q && K ? () => O(a, { gizmoId: n, visitKey: s.pathname }) : void 0),
        (t[11] = K),
        (t[12] = n),
        (t[13] = s.pathname),
        (t[14] = q),
        (t[15] = a),
        (t[16] = r))
      : (r = t[16]);
    let i;
    return (
      t[17] !== e || t[18] !== r
        ? ((i = (0, Z.jsx)(`div`, {
            className: `mx-auto mb-3 w-full max-w-[var(--thread-content-max-width)]`,
            children: (0, Z.jsx)(U, { surface: e, onKeepUsingGpt: r }),
          })),
          (t[17] = e),
          (t[18] = r),
          (t[19] = i))
        : (i = t[19]),
      i
    );
  }
  if (q) {
    let e;
    return (
      t[20] !== K ||
      t[21] !== n ||
      t[22] !== q ||
      t[23] !== g.gizmo.display.name
        ? ((e = K
            ? (0, Z.jsx)(re, {
                gizmoId: n,
                pluginId: q,
                gptName: g.gizmo.display.name,
              })
            : (0, Z.jsx)(G, { pluginId: q, gptName: g.gizmo.display.name })),
          (t[20] = K),
          (t[21] = n),
          (t[22] = q),
          (t[23] = g.gizmo.display.name),
          (t[24] = e))
        : (e = t[24]),
      e
    );
  }
  if (
    m == null ||
    m.id !== c ||
    g.gizmo.current_user_permission?.can_preview_business_agent_tools != null ||
    (g.gizmo.live_version ?? 0) <= 0 ||
    B ||
    (j && F)
  )
    return null;
  let J =
      C &&
      N(m, w, P?.permissions) &&
      R({ resource: g, account: m, accountId: c, userId: l, enabled: !0 }),
    Y;
  return (
    t[25] !== J ||
    t[26] !== n ||
    t[27] !== s.pathname ||
    t[28] !== o ||
    t[29] !== g ||
    t[30] !== a
      ? ((Y = (0, Z.jsx)(`div`, {
          className: `mx-auto mb-3 w-full max-w-[var(--thread-content-max-width)]`,
          children: J
            ? (0, Z.jsx)(V, {
                surface: `chat`,
                onDismiss: () => ee(a, { gizmoId: n, visitKey: s.pathname }),
                onMigrate: () => {
                  u(a, Q, { resource: g });
                },
              })
            : (0, Z.jsx)(H, {
                currentGpt: !0,
                onExplore: () => void o(`/plugins`),
              }),
        })),
        (t[25] = J),
        (t[26] = n),
        (t[27] = s.pathname),
        (t[28] = o),
        (t[29] = g),
        (t[30] = a),
        (t[31] = Y))
      : (Y = t[31]),
    Y
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = S()),
      _(),
      m(),
      n(),
      c(),
      w(),
      C(),
      o(),
      s(),
      a(),
      T(),
      J(),
      k(),
      I(),
      W(),
      B(),
      (Z = g()),
      t(),
      (Q = d(
        async () =>
          (
            await l(
              async () => {
                let { GptPluginMigrationDialog: e } = await import(
                  `./dialog-94696624e2ef.js`
                );
                return { GptPluginMigrationDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
              import.meta.url,
            )
          ).GptPluginMigrationDialog,
      )));
  }))();
}
$();
export { Y as GptPluginMigrationBannerContent };
//# sourceMappingURL=banner-content-2c1c29882987.js.map
