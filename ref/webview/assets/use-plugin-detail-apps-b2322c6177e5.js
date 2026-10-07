import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  FG as n,
  PG as r,
  Xft as i,
  _Yt as ee,
  dYt as a,
  dkt as te,
  f7t as o,
  fYt as s,
  gYt as c,
  mkt as l,
  pYt as u,
  qG as d,
  sfn as f,
  uYt as p,
  y7t as m,
} from "./app-shared-122c56612a72.js";
import {
  DMn as h,
  EMn as ne,
  EZ as re,
  SMn as ie,
  Wjn as ae,
  _xt as g,
  bxt as _,
  cMn as oe,
  eMn as v,
  gMn as y,
  lMn as b,
  pMn as x,
  rMn as S,
  tMn as C,
  uMn as w,
  vMn as se,
  vxt as T,
  wMn as E,
  wZ as D,
  xxt as O,
  yxt as ce,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as le,
  t as k,
} from "./first-app-connect-ambient-suggestions-6cea5830a4bb.js";
import {
  r as A,
  t as ue,
} from "./plugin-connected-account-links-adb50c29349b.js";
function j(e) {
  let t = (0, F.c)(8),
    { hostId: r, plugin: o } = e,
    { accountId: s, userId: c } = n(),
    l = m(i),
    f = m(te),
    p = ee(),
    h = O(r),
    g = o?.apps.map(P) ?? [],
    _ = !h,
    v;
  t[0] !== r || t[1] !== _
    ? ((v = { enabled: _, hostId: r }), (t[0] = r), (t[1] = _), (t[2] = v))
    : (v = t[2]);
  let { data: y, hardRefetchAppsList: E } = S(v),
    D = y === void 0 ? [] : y,
    { data: k } = T({
      hostId: r,
      appIds: [...g, ...(o?.appTemplates.map(N) ?? [])],
    }),
    A = k === void 0 ? [] : k,
    { data: j } = T({
      hostId: r,
      appIds:
        o?.summary.installPolicySource === `IMPLICIT_CANONICAL_APP` &&
        g.length === 1
          ? g
          : [],
      includeTools: !0,
    }),
    I = !h,
    L = o?.apps,
    R = o?.summary,
    z;
  t[3] !== r || t[4] !== I || t[5] !== L || t[6] !== R
    ? ((z = { enabled: I, hostId: r, pluginApps: L, pluginSummary: R }),
      (t[3] = r),
      (t[4] = I),
      (t[5] = L),
      (t[6] = R),
      (t[7] = z))
    : (z = t[7]);
  let B = re(z),
    {
      data: V,
      error: H,
      isPending: fe,
    } = u(ne({ accountId: l, appIds: g, enabled: h && !f.accountLoading })),
    U = ce({ userId: c, accountId: l, appIds: g, enabled: h }),
    { data: W, error: G, isPending: pe } = a(U),
    K = ie({ accountId: s, userId: c }),
    {
      data: q,
      error: J,
      isPending: me,
    } = a({
      ...K,
      enabled: h && !!K.enabled && (o == null || g.length > 0),
      staleTime: K.staleTime,
      refetchOnWindowFocus: `always`,
    }),
    Y = w({
      connectorMetadata: A,
      directoryApps: D,
      pluginApps: o?.apps ?? [],
      appTemplates: o?.appTemplates ?? [],
    }),
    he = C(h ? [] : Y.filter(M).map(de)),
    X = {
      appTemplates: b({
        connectorMetadata: A,
        directoryApps: D,
        appTemplates: o?.appTemplates ?? [],
      }),
      directoryApps: D,
      hasMultipleConnectedAccounts:
        q == null ? void 0 : o?.apps.some((e) => ue(q, e.id).length > 1),
      links: h ? q : void 0,
      showInPluginAppList: o == null || se({ connectorMetadata: j, plugin: o }),
      refresh: async (e) => {
        let { force: t } = e === void 0 ? {} : e,
          n = t !== void 0 && t;
        (g.length !== 0 || n) &&
          (await Promise.all([
            p.invalidateQueries({ queryKey: K.queryKey, exact: !0 }),
            h
              ? Promise.all([
                  p.invalidateQueries({ queryKey: U.queryKey, exact: !0 }),
                  E(),
                ])
              : le({ hostId: r, queryClient: p, refreshAppsList: E }),
          ]),
          h && (await p.invalidateQueries({ queryKey: ae })));
      },
    };
  if (!h)
    return {
      ...X,
      apps: Y,
      availability: B,
      connections: void 0,
      ownerProfileEmailByAppId: he,
      error: null,
      isLoading: !1,
    };
  let Z =
      W == null || q == null
        ? void 0
        : x({
            appIds: g,
            appsContent: V ?? void 0,
            availabilities: W,
            links: q,
          }),
    Q =
      V == null
        ? []
        : oe({
            appsContent: V,
            connections: Z,
            directoryApps: D,
            includeUnavailableApps:
              W != null && H == null && G == null && J == null,
            pluginApps: o?.apps ?? [],
          }),
    $ = g.length > 0 ? (H ?? G ?? J) : null;
  return {
    ...X,
    apps: Q,
    availability: {
      ...B,
      blockedReasonsByConnectorId: Object.fromEntries(
        g.map((e) => {
          let t = Z?.get(d(e));
          return t?.isDisabledByAdmin
            ? [e, `disabled-by-admin`]
            : [e, t?.isUnavailable ? `connector-unavailable` : null];
        }),
      ),
    },
    connections: Z,
    ownerProfileEmailByAppId: new Map(
      Q.flatMap((e) => {
        let t = Z?.get(d(e.id))?.linkId,
          n = q?.find((e) => e.id === t)?.owner_profile?.email;
        return n ? [[e.id, n]] : [];
      }),
    ),
    error: $,
    isLoading: g.length > 0 && $ == null && (fe || pe || me),
  };
}
function de(e) {
  return e.id;
}
function M(e) {
  return e.isAccessible;
}
function N(e) {
  return e.canonicalConnectorId ?? e.templateId;
}
function P(e) {
  return e.id;
}
var F;
function I() {
  return (I = e(() => {
    ((F = f()),
      s(),
      p(),
      c(),
      o(),
      k(),
      g(),
      v(),
      h(),
      _(),
      E(),
      t(),
      l(),
      r(),
      D(),
      A(),
      y());
  }))();
}
export { j as n, I as t };
//# sourceMappingURL=use-plugin-detail-apps-b2322c6177e5.js.map
