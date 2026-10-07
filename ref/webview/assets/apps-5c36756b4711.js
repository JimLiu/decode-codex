import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  ADt as n,
  Bdn as r,
  Bvt as i,
  FW as a,
  GJt as o,
  Gjt as s,
  Gvt as c,
  Hdn as l,
  Hz as u,
  JH as d,
  KJt as f,
  P7t as p,
  QMt as m,
  Uz as h,
  WH as g,
  Wjt as _,
  XH as v,
  YH as y,
  Zft as b,
  cft as x,
  f7t as S,
  ikt as C,
  k7t as w,
  kDt as T,
  lkt as ee,
  mkt as E,
  oft as D,
  qG as O,
  qW as k,
  rNt as A,
  tNt as j,
  udn as M,
  xW as N,
} from "./app-shared-122c56612a72.js";
import {
  BMn as P,
  DB as F,
  GMn as I,
  HMn as L,
  MB as R,
  NB as z,
} from "./app-initial-69cd8dbddec5.js";
var B;
function V() {
  return (V = e(() => {
    (S(),
      E(),
      n(),
      h(),
      x(),
      f(),
      m(),
      (B = p(o, (e, { get: n }) => {
        if (n(C) !== e.accountId || n(ee) !== e.userId || n(b) !== e.accountId)
          return !1;
        let r = n(D);
        if (r.isPending) return;
        if (!r.isSuccess || r.data.developerMode !== !0) return !1;
        let i = n(j);
        if (n(A) || i == null) return;
        if (
          (n(t, `2042715633`),
          n(t, `1627064618`),
          i.checkGate(`2042715633`) || !i.checkGate(`1627064618`))
        )
          return !0;
        let a = n(u, e.accountId);
        if (a.isPending) return;
        let o = a.data?.accounts?.[e.accountId]?.account;
        if (!a.isSuccess || o?.account_id !== e.accountId) return !1;
        if (
          o.account_user_role === `account-admin` ||
          o.account_user_role === `account-owner`
        )
          return !0;
        let s = n(T, e.accountId);
        if (!s.isPending)
          return (
            s.isSuccess &&
            s.data.permissions?.includes(
              `chatgpt.workspace.connector.dev_mode`,
            ) === !0
          );
      })));
  }))();
}
function H(e, t, n, r, i = !0) {
  let a = new Set();
  return e.flatMap((e) => {
    let o = e
      .flatMap((e) => t.filter((t) => O(t.id) === O(e)))
      .find(
        (e) =>
          (e.status === `ENABLED` || (i && e.status === `ONLY_ME`)) &&
          e.name.trim().length > 0 &&
          !Z.has(O(e.id)) &&
          e.labels?.admin_only_connector !== `true`,
      );
    if (!o || a.has(O(o.id))) return [];
    a.add(O(o.id));
    let s = new Set(e.map(O));
    return [
      {
        connector: o,
        familyIds: e,
        connected: n.some(
          ({ canonicalAppId: e, plugin: t }) =>
            e != null &&
            s.has(O(e)) &&
            t.enabled &&
            t.availability !== `DISABLED_BY_ADMIN`,
        ),
        teammateCount: Math.max(
          0,
          ...(r?.connector_stats
            ?.filter((e) => s.has(O(e.connector_id)))
            .map((e) => e.unique_user_cnt ?? 0) ?? []),
        ),
      },
    ];
  });
}
function U(e, t) {
  let n = e?.getDynamicConfig(`3365181325`).get(`old_to_new_mapping`, {}),
    r = Y.parse(n ?? {});
  return (t ? [...J.slice(0, 8), ...J.slice(-2)] : J).map((e) =>
    [Object.entries(r).find(([t]) => O(t) === O(e))?.[1], e].filter(
      (e) => !!e && !Z.has(O(e)),
    ),
  );
}
async function W(e, t) {
  let n = U(e.get(j), !1),
    r = K.map((e) => ({
      ...e,
      familyIds: n.find((t) => t.some((t) => O(t) === O(e.connectorId))) ?? [
        e.connectorId,
      ],
    })),
    a = [...new Set(r.flatMap(({ familyIds: e }) => e))],
    o = { accountId: t.accountId, hostId: g, roots: void 0 };
  await Promise.all([
    e.queryClient.invalidateQueries({
      queryKey: e.query.getOptions(Q, t).queryKey,
      exact: !0,
      refetchType: `none`,
    }),
    e.queryClient.invalidateQueries({
      queryKey: e.query.getOptions(v, o).queryKey,
      exact: !0,
      refetchType: `none`,
    }),
  ]);
  let [s, c, l] = await Promise.all([
      e.query.getOrFetch(Q, t),
      i.safePost(`/aip/connectors/batch`, {
        additionalHeaders: {
          "ChatGPT-Account-Id": t.accountId,
          [k]: `CONNECTOR_SETTING`,
        },
        parameters: { query: { apply_eligibility_filter: !0 } },
        requestBody: { connector_ids: a, include_actions: !1 },
      }),
      d(e, o, `connector_setup`),
    ]),
    u = c.connectors;
  return {
    provider: s.provider,
    mxProvider: s.mxProvider,
    recommendationSucceeded: s.requestSucceeded,
    connectors: r.map(
      ({ provider: e, kind: t, connectorId: n, familyIds: r }) => {
        let i = new Set(r.map(O)),
          a = r.flatMap((e) => u.filter((t) => O(t.id) === O(e))),
          o = a.find(({ status: e }) => e === `ENABLED` || e === `ONLY_ME`),
          s = a.find(
            (e) =>
              O(e.id) === O(n) &&
              (e.status === `ENABLED` || e.status === `ONLY_ME`),
          ),
          c = (o ?? a[0])?.status ?? null,
          d = l.filter(
            ({ canonicalAppId: e, plugin: t }) =>
              e != null && i.has(O(e)) && t.installed,
          ),
          f =
            o != null &&
            d.some(
              ({ plugin: e }) =>
                e.enabled && e.availability !== `DISABLED_BY_ADMIN`,
            );
        return {
          provider: e,
          kind: t,
          connectorId: n,
          availableConnectorId: (s ?? o)?.id ?? null,
          status: c,
          enabledForWorkspace: c === `ENABLED`,
          availableToUser: o != null,
          installed: d.length > 0,
          usable: f,
          blockedByAdmin:
            !f &&
            ((o == null && a.some((e) => e.status === `DISABLED_BY_ADMIN`)) ||
              d.some(
                ({ plugin: e }) => e.availability === `DISABLED_BY_ADMIN`,
              )),
        };
      },
    ),
  };
}
function G(e, t, n) {
  if (t == null) return [];
  let r = q[t].flatMap((t) =>
      e.filter(
        (e) =>
          e.familyIds.some((e) => O(e) === O(t)) && N(e.connector, `OAUTH`),
      ),
    ),
    i = r.find((e) => !e.connected);
  if (i == null) return [];
  let a = q[t].find((e) => i.familyIds.some((t) => O(t) === O(e)));
  if (a == null) return [i];
  let o = [];
  return (
    t === `google`
      ? (o = L({
          connectorId: a,
          statsigClient: n,
          disableExposureLog: !0,
        }).map(({ connectorId: e }) => e))
      : z({ connectorId: a, statsigClient: n, disableExposureLog: !0 }) &&
        (o = [...q.microsoft]),
    r.filter(
      (e) => e === i || e.familyIds.some((e) => o.some((t) => O(t) === O(e))),
    )
  );
}
var K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (S(),
      M(),
      a(),
      I(),
      R(),
      c(),
      y(),
      f(),
      m(),
      s(),
      V(),
      (K = [
        { provider: `google`, kind: `email`, connectorId: P[0].connectorId },
        { provider: `google`, kind: `calendar`, connectorId: P[1].connectorId },
        { provider: `google`, kind: `contacts`, connectorId: P[2].connectorId },
        { provider: `google`, kind: `drive`, connectorId: P[3].connectorId },
        { provider: `microsoft`, kind: `email`, connectorId: F[0].connectorId },
        {
          provider: `microsoft`,
          kind: `calendar`,
          connectorId: F[1].connectorId,
        },
        {
          provider: `microsoft`,
          kind: `sharepoint`,
          connectorId: F[2].connectorId,
        },
        { provider: `microsoft`, kind: `teams`, connectorId: F[3].connectorId },
      ]),
      (q = {
        google: [
          P[0].connectorId,
          P[3].connectorId,
          P[1].connectorId,
          P[2].connectorId,
        ],
        microsoft: [
          F[0].connectorId,
          F[1].connectorId,
          F[3].connectorId,
          F[2].connectorId,
        ],
      }),
      (J = [
        P[3].connectorId,
        F[2].connectorId,
        `asdk_app_69a1d78e929881919bba0dbda1f6436d`,
        F[3].connectorId,
        P[0].connectorId,
        F[0].connectorId,
        P[1].connectorId,
        F[1].connectorId,
        P[2].connectorId,
        `asdk_app_69c18c28f1188191bf5b8445c4ab0a2e`,
        `connector_76869538009648d5b282a4bb21c3d157`,
        `asdk_app_69b31dc2110c8191b8b47dc98fe5a052`,
        `asdk_app_695bfc98071c8191bac7bc479aa27de7`,
      ]),
      (Y = r(l(), l().min(1).catch(``))),
      (X = w(o, (e, { get: t, scope: n }) => {
        let r = !e.education || t(B, e);
        return {
          queryKey: [
            `workspace-onboarding-apps`,
            e.accountId,
            e.userId,
            e.education,
            ...(e.education ? [r] : []),
          ],
          enabled: r !== void 0,
          staleTime: _.ONE_MINUTE,
          retry: !1,
          queryFn: async ({ signal: t }) => {
            let a = U(n.get(j), e.education),
              o = {
                "ChatGPT-Account-Id": e.accountId,
                [k]: `CONNECTOR_SETTING`,
              },
              [s, c, l] = await Promise.all([
                i.safePost(`/aip/connectors/batch`, {
                  additionalHeaders: o,
                  parameters: { query: { apply_eligibility_filter: !0 } },
                  requestBody: {
                    connector_ids: [...new Set(a.flat())],
                    include_actions: !1,
                  },
                  signal: t,
                }),
                d(
                  n,
                  { accountId: e.accountId, hostId: g, roots: void 0 },
                  `connector_setup`,
                ),
                i
                  .safeGet(`/aip/workspace/connector-stats`, {
                    additionalHeaders: o,
                    signal: t,
                  })
                  .catch(() => null),
              ]);
            return (t.throwIfAborted(), H(a, s.connectors, c, l, r === !0));
          },
        };
      })),
      (Z = new Set(
        [
          `connector_bd313622bce5485cb3d0b338715f7108`,
          `connector_3f8d1a79f27c4c7ba1a897ab13bf37dc`,
          `connector_8cbe1e9e357f4ec79fa9f1a8aa78f4c1`,
          `connector_fdb98b59c8d44f678b086d20e82bd316`,
        ].map(O),
      )),
      (Q = w(o, (e, t) => ({
        queryKey: [
          `workspace-onboarding-recommendation`,
          e.accountId,
          e.userId,
        ],
        staleTime: _.FIVE_MINUTES,
        retry: !1,
        queryFn: async ({ signal: n }) => {
          let r = await i
            .safeGet(`/aip/workspace/connector-recommendation`, {
              additionalHeaders: { "ChatGPT-Account-Id": e.accountId },
              signal: n,
            })
            .catch(() => null);
          n.throwIfAborted();
          let a = U(t.get(j), !1).find((e) =>
              e.some((e) => O(e) === O(r?.connector_id ?? ``)),
            ),
            o =
              r?.mx_provider === `google` || r?.mx_provider === `microsoft`
                ? r.mx_provider
                : null;
          for (let e of [`google`, `microsoft`])
            if (a?.some((t) => q[e].some((e) => O(t) === O(e))))
              return { provider: e, mxProvider: o, requestSucceeded: !0 };
          return { provider: o, mxProvider: o, requestSucceeded: r != null };
        },
      }))));
  }))();
}
export { Q as a, X as i, G as n, B as o, $ as r, V as s, W as t };
//# sourceMappingURL=apps-5c36756b4711.js.map
