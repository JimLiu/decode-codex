import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D2 as t,
  GJt as n,
  HMt as r,
  I1t as i,
  KJt as a,
  KNt as o,
  L6t as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  UMt as f,
  Y5t as p,
  YH as m,
  cW as h,
  eU as g,
  eln as _,
  f7t as v,
  i7t as y,
  m7t as b,
  n7t as ee,
  nK as te,
  r7t as ne,
  sW as x,
  sfn as S,
  tK as C,
  vYt as w,
  w2 as T,
} from "./app-shared-122c56612a72.js";
import {
  Arn as E,
  CZ as re,
  DZ as D,
  F3 as ie,
  Gyn as ae,
  H3 as oe,
  J3 as O,
  Kyn as k,
  OLt as A,
  OZ as j,
  PGt as M,
  Qyn as N,
  RGt as P,
  TZ as F,
  V3 as I,
  Yyn as L,
  _xt as R,
  jrn as z,
  kLt as B,
  lj as V,
  pZ as H,
  ps as U,
  uj as W,
  vZ as G,
  vxt as K,
  wZ as q,
} from "./app-initial-69cd8dbddec5.js";
import { n as J, t as se } from "./color-icon-df7618180f72.js";
import { n as ce, t as le } from "./installed-plugin-actions-a51b8629fce9.js";
import { t as ue } from "./model-71cc142cf9c6.js";
function Y(e) {
  let t = (0, Z.c)(21),
    { hostId: r, searchQuery: a } = e,
    o = b(n),
    u = y(),
    d = ee(),
    p = ne(`${s}/:pluginId`),
    { referrer: m, source: h } = N(),
    _ = te(),
    v;
  t[0] === r
    ? (v = t[1])
    : ((v = { hostId: r, roots: void 0, resolveActiveRoots: !0 }),
      (t[0] = r),
      (t[1] = v));
  let { data: S, error: C, isFetching: w, refetch: T } = g(v),
    { value: D } = f(`1349514884`),
    { hiddenPluginIds: O } = j(D),
    k =
      S == null
        ? void 0
        : G({ plugins: re(S, O, _), query: a, dedupeSearchResults: !0 }),
    P;
  t[2] !== p || t[3] !== S
    ? ((P =
        S != null && p?.params.pluginId != null
          ? oe({ plugins: S, requestedPluginId: p.params.pluginId })
          : null),
      (t[2] = p),
      (t[3] = S),
      (t[4] = P))
    : (P = t[4]);
  let R = P,
    { data: z } = K({ hostId: i, appIds: k?.flatMap(de) ?? [] }),
    B;
  t[5] !== C || t[6] !== S
    ? ((B = S == null && C == null ? (0, Q.jsx)(V, {}) : null),
      (t[5] = C),
      (t[6] = S),
      (t[7] = B))
    : (B = t[7]);
  let H;
  t[8] !== C || t[9] !== w || t[10] !== T
    ? ((H =
        C == null
          ? null
          : (0, Q.jsxs)(`div`, {
              className: `flex flex-col gap-2 p-2 text-sm text-secondary`,
              role: `alert`,
              children: [
                (0, Q.jsx)(l, {
                  id: `plugins.page.loadError.title`,
                  defaultMessage: `Failed to load plugins`,
                  description: `Title shown when plugins could not be loaded`,
                }),
                (0, Q.jsx)(c, {
                  color: `secondary`,
                  size: `toolbar`,
                  loading: w,
                  onClick: () => {
                    T();
                  },
                  children: (0, Q.jsx)(l, {
                    id: `plugins.page.loadError.retry`,
                    defaultMessage: `Retry`,
                    description: `Button in the Plugins Store page error state. Clicking it retries loading the plugin directory after a request fails`,
                  }),
                }),
              ],
            })),
      (t[8] = C),
      (t[9] = w),
      (t[10] = T),
      (t[11] = H))
    : (H = t[11]);
  let W = k?.map((e) => {
      let t = z?.find((t) => t.id === X(e)),
        n = E(e),
        i = I(e, { hostId: r }),
        a = ae(e.plugin),
        s = i,
        c = () => {
          u(i, {
            state: {
              ...d.state,
              initialHostId: r,
              ...ie(
                {
                  navigationStartedAtMs: performance.now(),
                  referrer: m,
                  source: h,
                },
                n,
              ),
              returnToBrowseHistoryEntry: void 0,
              pluginCategoryBreadcrumb: void 0,
            },
          });
        };
      return (0, Q.jsx)(
        M,
        {
          className: `group`,
          icon: (0, Q.jsx)(A, {
            className: `icon-leading`,
            alt: ``,
            knownAppId: e.canonicalAppId ?? e.plugin.name,
            logoDarkUrl: e.logoDarkPath ?? t?.iconUrlDark,
            logoUrl:
              e.logoPath ?? e.logoDarkPath ?? t?.iconUrl ?? t?.iconUrlDark,
            fallback: (0, Q.jsx)(se, { name: `puzzle` }),
          }),
          label: n,
          isActive: R === e,
          interactiveTrailing: (0, Q.jsx)(`span`, {
            className: `pointer-events-none opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 has-[[data-state=open]]:pointer-events-auto has-[[data-state=open]]:opacity-100`,
            children: (0, Q.jsx)(le, {
              hostId: r,
              isDisabledByAdmin: F(e.plugin),
              manageTo: s,
              menuVariant: `sidebar`,
              plugin: e,
              onManage: () => {
                s === i ? c() : u(s);
              },
            }),
          }),
          to: i,
          onClick: (t) => {
            (L(o, { pluginId: e.plugin.id, remotePluginId: a, source: h }),
              U(t, c));
          },
        },
        x(e.plugin),
      );
    }),
    q;
  t[12] !== C || t[13] !== a || t[14] !== k?.length
    ? ((q =
        k?.length === 0 && C == null
          ? (0, Q.jsx)(`div`, {
              className: `p-2 text-sm text-secondary`,
              role: `status`,
              children:
                a.trim().length > 0
                  ? (0, Q.jsx)(l, {
                      id: `sidebar.customize.noMatchingPlugins`,
                      defaultMessage: `No matching plugins`,
                      description: `Empty state when the Customize sidebar search matches no installed plugins`,
                    })
                  : (0, Q.jsx)(l, {
                      id: `sidebar.customize.noInstalledPlugins`,
                      defaultMessage: `No installed plugins`,
                      description: `Empty state when no plugins are installed for the selected host in the Customize sidebar`,
                    }),
            })
          : null),
      (t[12] = C),
      (t[13] = a),
      (t[14] = k?.length),
      (t[15] = q))
    : (q = t[15]);
  let J;
  return (
    t[16] !== B || t[17] !== H || t[18] !== W || t[19] !== q
      ? ((J = (0, Q.jsxs)(Q.Fragment, { children: [B, H, W, q] })),
        (t[16] = B),
        (t[17] = H),
        (t[18] = W),
        (t[19] = q),
        (t[20] = J))
      : (J = t[20]),
    J
  );
}
function de(e) {
  let t = X(e);
  return t == null ? [] : [t];
}
function X(e) {
  if (
    e.logoPath == null &&
    e.logoDarkPath == null &&
    T(e.canonicalAppId ?? e.plugin.name) == null
  )
    return e.canonicalAppId ?? void 0;
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = S()),
      v(),
      w(),
      h(),
      z(),
      u(),
      p(),
      t(),
      R(),
      C(),
      J(),
      B(),
      d(),
      q(),
      ce(),
      O(),
      k(),
      D(),
      H(),
      m(),
      a(),
      ue(),
      o(),
      P(),
      r(),
      W(),
      (Q = _()));
  }))();
}
$();
export { Y as InstalledPlugins };
//# sourceMappingURL=installed-plugins-96e0e868bafa.js.map
