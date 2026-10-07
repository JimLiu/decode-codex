import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  CG as n,
  EU as r,
  GJt as i,
  IE as a,
  IG as o,
  JU as s,
  KJt as c,
  L7t as l,
  Nin as u,
  Oin as d,
  P7t as f,
  PG as p,
  QU as m,
  Rin as h,
  SG as g,
  XU as _,
  Xft as v,
  YH as y,
  YU as b,
  ZH as x,
  ZU as S,
  _7t as ee,
  bR as C,
  cC as w,
  cW as T,
  cfn as E,
  eU as te,
  eln as D,
  f7t as O,
  gU as ne,
  kAt as k,
  lR as A,
  lS as j,
  nU as re,
  p4t as ie,
  pC as M,
  qG as N,
  qU as P,
  sfn as F,
  tU as I,
  uS as ae,
  vYt as L,
  wG as oe,
  xG as se,
  zU as ce,
} from "./app-shared-122c56612a72.js";
import {
  $X as le,
  Arn as R,
  OLt as ue,
  Trn as de,
  Ubn as fe,
  ZX as pe,
  _Z as me,
  cZ as he,
  jrn as z,
  kLt as ge,
  pZ as B,
  uZ as V,
  vZ as H,
  yrn as U,
} from "./app-initial-69cd8dbddec5.js";
import { t as W } from "./use-search-plugins-5341585c6bb2.js";
import { n as G, t as K } from "./connect-plugins-submenu-item-2d453b38c115.js";
function q(e, t) {
  let n = e.get(v);
  if (n == null) return;
  let r = J(t);
  e.set(Y, n, (e) => ({ ...e, [r]: Math.min((e[r] ?? 0) + 1, 2 ** 53 - 1) }));
}
function J(e) {
  return N(
    e.canonicalAppId?.trim() || e.plugin.remotePluginId || e.plugin.name,
  );
}
var Y, _e;
function X() {
  return (X = e(() => {
    (O(),
      t(),
      fe(),
      y(),
      c(),
      (Y = l(i, (e) => ({}))),
      (_e = f(
        i,
        (e, { get: t }) => (t(v), { data: void 0, error: null, isLoading: !1 }),
      )));
  }))();
}
function Z(e) {
  let t = (0, xe.c)(54),
    {
      cwd: n,
      hostId: r,
      pluginHostId: i,
      marketplaceAnalytics: a,
      workComposer: c,
    } = e,
    l = i === void 0 ? r : i,
    u = c !== void 0 && c,
    d;
  t[0] === r ? (d = t[1]) : ((d = { hostId: r }), (t[0] = r), (t[1] = d));
  let f = g(d),
    p;
  t[2] === l ? (p = t[3]) : ((p = x(l)), (t[2] = l), (t[3] = p));
  let h = p,
    v = u && !1,
    y;
  t[4] !== n || t[5] !== h
    ? ((y = h ? void 0 : [n].filter(ie)), (t[4] = n), (t[5] = h), (t[6] = y))
    : (y = t[6]);
  let b;
  t[7] !== l || t[8] !== f || t[9] !== y
    ? ((b = { enabled: f, hostId: l, roots: y }),
      (t[7] = l),
      (t[8] = f),
      (t[9] = y),
      (t[10] = b))
    : (b = t[10]);
  let { data: S, error: C, isLoading: w, refetch: T } = te(b),
    E = o(r),
    D = ee(re, r),
    O;
  t[11] !== E?.authMethod || t[12] !== f || t[13] !== D || t[14] !== v
    ? ((O = f && !v && D === !0 && ce(E?.authMethod ?? null)),
      (t[11] = E?.authMethod),
      (t[12] = f),
      (t[13] = D),
      (t[14] = v),
      (t[15] = O))
    : (O = t[15]);
  let k = O,
    A;
  t[16] === k ? (A = t[17]) : ((A = { enabled: k }), (t[16] = k), (t[17] = A));
  let { data: j } = ee(le, r, A),
    M;
  t[18] !== l || t[19] !== f
    ? ((M = f && !x(l)), (t[18] = l), (t[19] = f), (t[20] = M))
    : (M = t[20]);
  let N = M,
    P;
  t[21] !== r || t[22] !== N
    ? ((P = { enabled: N, hostId: r }), (t[21] = r), (t[22] = N), (t[23] = P))
    : (P = t[23]);
  let F = oe(P),
    I;
  t[24] !== F || t[25] !== r
    ? ((I = { computerUseAvailability: F, hostId: r }),
      (t[24] = F),
      (t[25] = r),
      (t[26] = I))
    : (I = t[26]);
  let ae = s(I),
    L;
  t[27] !== r || t[28] !== N
    ? ((L = { enabled: N, hostId: r }), (t[27] = r), (t[28] = N), (t[29] = L))
    : (L = t[29]);
  let se = m(L),
    R;
  t[30] !== r || t[31] !== N
    ? ((R = { enabled: N, hostId: r }), (t[30] = r), (t[31] = N), (t[32] = R))
    : (R = t[32]);
  let ue = _(R),
    { data: fe, error: pe, isLoading: he } = ee(f && v ? _e : null, l) ?? {},
    { installPlugin: z, status: ge } = de(),
    B;
  t[33] !== r || t[34] !== z || t[35] !== a || t[36] !== T
    ? ((B = (e, t) =>
        z(
          e.installedPlugin ?? {
            displayName: e.displayName,
            remoteMarketplaceName: `chatgpt-workspace`,
            remotePluginId: e.remotePluginId ?? e.id,
          },
          {
            ...t,
            hostId: r,
            ...(a == null ? {} : { marketplaceAnalytics: a }),
            onSuccess: async () => {
              await T();
            },
          },
        )),
      (t[33] = r),
      (t[34] = z),
      (t[35] = a),
      (t[36] = T),
      (t[37] = B))
    : (B = t[37]);
  let V = B,
    H = me(
      ne({
        plugins: (v ? fe : S) ?? [],
        isComputerUseAvailable: F.available,
        isExternalBrowserUseAvailable: se.available,
        isInAppBrowserUseAvailable: ue.available,
        isMessagesAvailable: ae.available,
      }),
    ),
    U;
  t[38] === S
    ? (U = t[39])
    : ((U = new Set(S?.flatMap(be))), (t[38] = S), (t[39] = U));
  let W = U,
    G;
  t[40] !== k || t[41] !== j?.sections || t[42] !== W || t[43] !== S
    ? ((G =
        !k || S == null
          ? []
          : (j?.sections
              .find(ye)
              ?.plugins.filter(
                (e) => !W.has(e.id) && e.status !== `DISABLED_BY_ADMIN`,
              )
              .slice(0, 8)
              .map(ve) ?? [])),
      (t[40] = k),
      (t[41] = j?.sections),
      (t[42] = W),
      (t[43] = S),
      (t[44] = G))
    : (G = t[44]);
  let K = G,
    q = ge?.hostId === r ? ge : null,
    J = v ? 10 : void 0,
    Y = (C != null || pe != null) && H.length === 0,
    X = w || he || F.isLoading || ae.isLoading || se.isLoading || ue.isLoading,
    Z;
  return (
    t[45] !== H ||
    t[46] !== K ||
    t[47] !== V ||
    t[48] !== q ||
    t[49] !== f ||
    t[50] !== J ||
    t[51] !== Y ||
    t[52] !== X
      ? ((Z = {
          connectedPlugins: H,
          defaultConnectedPluginLimit: J,
          featuredPlugins: K,
          hasLoadError: Y,
          isLoading: X,
          openPluginInstall: V,
          pluginsFeatureEnabled: f,
          pluginInstallationStatus: q,
        }),
        (t[45] = H),
        (t[46] = K),
        (t[47] = V),
        (t[48] = q),
        (t[49] = f),
        (t[50] = J),
        (t[51] = Y),
        (t[52] = X),
        (t[53] = Z))
      : (Z = t[53]),
    Z
  );
}
function ve(e) {
  return he(e, null);
}
function ye(e) {
  return e.id === `featured`;
}
function be(e) {
  let { plugin: t } = e;
  return [t.id, t.remotePluginId, t.shareContext?.remotePluginId];
}
var xe;
function Se() {
  return (Se = e(() => {
    ((xe = F()),
      O(),
      L(),
      p(),
      n(),
      S(),
      b(),
      se(),
      P(),
      X(),
      U(),
      B(),
      V(),
      y(),
      pe(),
      I(),
      r());
  }))();
}
function Ce(e) {
  let t = (0, Te.c)(17),
    { onSelectionChange: n, plugin: r, selected: i } = e,
    a;
  t[0] === r ? (a = t[1]) : ((a = A(r)), (t[0] = r), (t[1] = a));
  let o = a,
    s = o?.iconSmall ?? r.logoDarkPath,
    c = o?.iconSmall ?? r.logoPath,
    l;
  t[2] !== r.plugin.name || t[3] !== s || t[4] !== c
    ? ((l = (0, Q.jsx)(we, {
        name: r.plugin.name,
        logoDarkUrl: s,
        logoUrl: c,
      })),
      (t[2] = r.plugin.name),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l))
    : (l = t[5]);
  let u = l,
    d;
  t[6] !== o?.displayName || t[7] !== r
    ? ((d = o?.displayName ?? R(r)),
      (t[6] = o?.displayName),
      (t[7] = r),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === d
    ? (f = t[10])
    : ((f = (0, Q.jsx)(`span`, { children: d })), (t[9] = d), (t[10] = f));
  let p = f,
    m;
  return (
    t[11] !== u || t[12] !== p || t[13] !== n || t[14] !== r || t[15] !== i
      ? ((m =
          i == null
            ? (0, Q.jsx)(w.Item, {
                leftIcon: u,
                onSelect: () => n(r, !0),
                children: p,
              })
            : (0, Q.jsx)(w.CheckboxItem, {
                checked: i,
                leftIcon: u,
                onCheckedChange: (e) => n(r, e),
                children: p,
              })),
        (t[11] = u),
        (t[12] = p),
        (t[13] = n),
        (t[14] = r),
        (t[15] = i),
        (t[16] = m))
      : (m = t[16]),
    m
  );
}
function we(e) {
  let t = (0, Te.c)(5),
    { logoDarkUrl: n, logoUrl: r, name: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Q.jsx)(j, { className: `size-full text-secondary` })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  return (
    t[1] !== n || t[2] !== r || t[3] !== i
      ? ((o = (0, Q.jsx)(w.ItemIcon, {
          size: `xs`,
          children: (0, Q.jsx)(ue, {
            alt: ``,
            className: `size-full object-contain`,
            knownAppId: i,
            logoDarkUrl: n,
            logoUrl: r,
            fallback: a,
          }),
        })),
        (t[1] = n),
        (t[2] = r),
        (t[3] = i),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
var Te, Q;
function Ee() {
  return (Ee = e(() => {
    ((Te = F()), z(), C(), ge(), M(), ae(), (Q = D()));
  }))();
}
function De() {
  return (De = e(() => {
    (F(), k(), T(), C(), M(), a(), X(), Ee(), W(), D());
  }))();
}
function Oe(e) {
  let t = (0, je.c)(51),
    n = h(),
    [r, i] = (0, Me.useState)(``),
    a,
    o,
    s,
    c,
    l,
    d,
    f;
  if (
    t[0] !== n ||
    t[1] !== e.connectedPlugins ||
    t[2] !== e.defaultConnectedPluginLimit ||
    t[3] !== e.featuredPlugins ||
    t[4] !== e.onConnectPlugin ||
    t[5] !== e.onOpenPluginDirectory ||
    t[6] !== e.onPluginSelectionChange ||
    t[7] !== e.selectedPluginIds ||
    t[8] !== e.workRecommendationsHostId ||
    t[9] !== r
  ) {
    s = H({
      additionalSearchValues: ke,
      plugins: e.connectedPlugins,
      query: r,
    });
    let p =
        e.defaultConnectedPluginLimit != null && r.trim().length === 0
          ? s.slice(0, e.defaultConnectedPluginLimit)
          : s,
      m;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, $.jsx)(w.Separator, {})), (t[17] = m))
      : (m = t[17]);
    let h;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((h = (0, $.jsx)(u, {
          id: `composer.workMode.plugins.connect`,
          defaultMessage: `Connect plugins`,
          description: `Label and action for connecting plugins from the Chat home composer plugin picker`,
        })),
        (t[18] = h))
      : (h = t[18]);
    let g;
    (t[19] !== e.featuredPlugins ||
    t[20] !== e.onConnectPlugin ||
    t[21] !== e.onOpenPluginDirectory ||
    t[22] !== e.workRecommendationsHostId
      ? ((g = (0, $.jsxs)($.Fragment, {
          children: [
            m,
            (0, $.jsx)(w.Section, {
              className: `flex flex-col`,
              children: (0, $.jsx)(K, {
                featuredPlugins: e.featuredPlugins,
                label: h,
                onConnectPlugin: e.onConnectPlugin,
                onOpenPluginDirectory: e.onOpenPluginDirectory,
                workRecommendationsHostId: e.workRecommendationsHostId,
              }),
            }),
          ],
        })),
        (t[19] = e.featuredPlugins),
        (t[20] = e.onConnectPlugin),
        (t[21] = e.onOpenPluginDirectory),
        (t[22] = e.workRecommendationsHostId),
        (t[23] = g))
      : (g = t[23]),
      (o = g));
    let _;
    t[24] === n
      ? (_ = t[25])
      : ((_ = n.formatMessage({
          id: `composer.workMode.plugins.search`,
          defaultMessage: `Search plugins…`,
          description: `Placeholder for the plugin search field in the Chat home composer`,
        })),
        (t[24] = n),
        (t[25] = _));
    let v;
    (t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((v = (e) => i(e.currentTarget.value)), (t[26] = v))
      : (v = t[26]),
      t[27] !== r || t[28] !== _
        ? ((d = (0, $.jsx)(w.SearchInput, {
            autoFocus: !0,
            className: `mb-1`,
            placeholder: _,
            value: r,
            onChange: v,
          })),
          (t[27] = r),
          (t[28] = _),
          (t[29] = d))
        : (d = t[29]),
      (f = null),
      (a = w.Section),
      (c = `min-h-0 flex-1 overflow-y-auto`));
    let y;
    (t[30] !== e.onPluginSelectionChange || t[31] !== e.selectedPluginIds
      ? ((y = (t) =>
          (0, $.jsx)(
            Ce,
            {
              onSelectionChange: e.onPluginSelectionChange,
              plugin: t,
              selected: e.selectedPluginIds?.includes(t.plugin.id),
            },
            t.plugin.id,
          )),
        (t[30] = e.onPluginSelectionChange),
        (t[31] = e.selectedPluginIds),
        (t[32] = y))
      : (y = t[32]),
      (l = p.map(y)),
      (t[0] = n),
      (t[1] = e.connectedPlugins),
      (t[2] = e.defaultConnectedPluginLimit),
      (t[3] = e.featuredPlugins),
      (t[4] = e.onConnectPlugin),
      (t[5] = e.onOpenPluginDirectory),
      (t[6] = e.onPluginSelectionChange),
      (t[7] = e.selectedPluginIds),
      (t[8] = e.workRecommendationsHostId),
      (t[9] = r),
      (t[10] = a),
      (t[11] = o),
      (t[12] = s),
      (t[13] = c),
      (t[14] = l),
      (t[15] = d),
      (t[16] = f));
  } else
    ((a = t[10]),
      (o = t[11]),
      (s = t[12]),
      (c = t[13]),
      (l = t[14]),
      (d = t[15]),
      (f = t[16]));
  let p = e.hasLoadError,
    m = s.length === 0,
    g;
  t[33] === r ? (g = t[34]) : ((g = r.trim()), (t[33] = r), (t[34] = g));
  let _ = g.length > 0,
    v;
  t[35] !== e.hasLoadError || t[36] !== m || t[37] !== _
    ? ((v = (0, $.jsx)(Ae, { hasLoadError: p, isEmpty: m, isSearching: _ })),
      (t[35] = e.hasLoadError),
      (t[36] = m),
      (t[37] = _),
      (t[38] = v))
    : (v = t[38]);
  let y;
  t[39] !== a || t[40] !== c || t[41] !== l || t[42] !== v
    ? ((y = (0, $.jsxs)(a, { className: c, children: [l, v] })),
      (t[39] = a),
      (t[40] = c),
      (t[41] = l),
      (t[42] = v),
      (t[43] = y))
    : (y = t[43]);
  let b;
  t[44] !== o || t[45] !== y
    ? ((b = (0, $.jsxs)($.Fragment, { children: [y, o] })),
      (t[44] = o),
      (t[45] = y),
      (t[46] = b))
    : (b = t[46]);
  let x;
  return (
    t[47] !== b || t[48] !== d || t[49] !== f
      ? ((x = (0, $.jsxs)($.Fragment, { children: [d, f, b] })),
        (t[47] = b),
        (t[48] = d),
        (t[49] = f),
        (t[50] = x))
      : (x = t[50]),
    x
  );
}
function ke(e) {
  let t = A(e);
  return t == null ? [] : [t.displayName];
}
function Ae(e) {
  let t = (0, je.c)(3),
    { hasLoadError: n, isEmpty: r, isSearching: i } = e;
  if (n) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(w.Message, {
            compact: !0,
            role: `status`,
            tone: `error`,
            children: (0, $.jsx)(u, {
              id: `composer.workMode.plugins.loadError`,
              defaultMessage: `Couldn't load plugins`,
              description: `Error shown when plugins fail to load in the Chat home composer`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (!r) return null;
  let a;
  return (
    t[1] === i
      ? (a = t[2])
      : ((a = (0, $.jsx)(w.Message, {
          compact: !0,
          role: `status`,
          children: i
            ? (0, $.jsx)(u, {
                id: `composer.workMode.plugins.search.empty`,
                defaultMessage: `No plugins found`,
                description: `Empty state when plugin search has no matches in the Chat home composer`,
              })
            : (0, $.jsx)(u, {
                id: `composer.workMode.plugins.installed.empty`,
                defaultMessage: `No connected plugins`,
                description: `Empty state when there are no connected and available plugins in the Chat home composer`,
              }),
        })),
        (t[1] = i),
        (t[2] = a)),
    a
  );
}
var je, Me, $;
function Ne() {
  return (Ne = e(() => {
    ((je = F()),
      O(),
      (Me = E()),
      d(),
      t(),
      C(),
      M(),
      De(),
      G(),
      Ee(),
      B(),
      ($ = D()));
  }))();
}
export { X as a, Z as i, Ne as n, q as o, Se as r, Oe as t };
//# sourceMappingURL=plugin-picker-menu-content-7e753e587f92.js.map
