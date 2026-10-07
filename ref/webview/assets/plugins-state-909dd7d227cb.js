import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  BD as r,
  D7t as i,
  DD as a,
  ED as o,
  GJt as s,
  Gjt as c,
  KJt as l,
  QMt as u,
  QW as d,
  R7t as f,
  T7t as p,
  Wjt as m,
  _B as h,
  aU as g,
  ajt as _,
  cjt as v,
  f7t as y,
  iU as b,
  jD as x,
  k7t as S,
  kAt as C,
  lW as w,
  qG as T,
  vB as E,
  vW as D,
  yW as O,
} from "./app-shared-122c56612a72.js";
import { DZ as k, OZ as A, frn as j } from "./app-initial-69cd8dbddec5.js";
function M(e) {
  return (
    e != null &&
    T(e.replace(/^plugin_/, ``)) ===
      T(`asdk_app_69a1d78e929881919bba0dbda1f6436d`)
  );
}
function N(e) {
  return (
    e.status === `DISABLED_BY_ADMIN` ||
    e.installation_policy === `NOT_AVAILABLE`
  );
}
function P(e) {
  return [e.id, e.connector_id, e.canonical_app_id].some(M)
    ? !1
    : e.connector_id != null || !I.some((t) => e.id.startsWith(t));
}
var F, I, L;
function R() {
  return (R = e(() => {
    (y(),
      d(),
      k(),
      l(),
      h(),
      (F = `connector_bd313622bce5485cb3d0b338715f7108`),
      (I = [
        `asdk_app_`,
        `connector_`,
        `plugin_asdk_app_`,
        `plugin_connector_`,
      ]),
      (L = f(
        s,
        ({ get: e }) => new Set(A(e(E, `1349514884`)?.value).hiddenPluginIds),
      )));
  }))();
}
var z, B;
function V() {
  return (V = e(() => {
    (y(),
      l(),
      R(),
      o(),
      c(),
      v(),
      (z = S(s, (e, { get: t, scope: n }) => ({
        enabled: t(r, e.accountId),
        queryFn: async ({ signal: t }) => {
          x(n, e.accountId);
          let r = await _.safeGet(
            `/ps/v2/service_accounts/{account_user_id}/workspace_connections`,
            {
              surface: `workspace_agents`,
              parameters: {
                path: {
                  account_user_id: encodeURIComponent(e.serviceAccountId),
                },
                query: { team_id: e.teamId },
              },
              signal: t,
            },
          );
          return (t.throwIfAborted(), x(n, e.accountId), r);
        },
        queryKey: [
          `team-connections`,
          e.accountId,
          e.teamId,
          e.serviceAccountId,
        ],
        select: (e) => ({
          ...e,
          links: e.links.filter(
            (e) => !M(e.connector_id) && !M(e.canonical_plugin_id),
          ),
        }),
        refetchOnMount: `always`,
        retry: !1,
        staleTime: m.ONE_MINUTE,
      }))),
      (B = p(s, (e, { scope: t }) => ({
        mutationFn: async ({ linkId: n, enabled: r }) => {
          (x(t, e.accountId), await t.query.cancel(z, e), x(t, e.accountId));
          try {
            let i = await _.safePatch(
              `/ps/v2/service_accounts/{account_user_id}/workspace_connections/{link_id}`,
              {
                surface: `workspace_agents`,
                parameters: {
                  path: {
                    account_user_id: encodeURIComponent(e.serviceAccountId),
                    link_id: encodeURIComponent(n),
                  },
                  query: { team_id: e.teamId },
                },
                requestBody: { enabled: r },
              },
            );
            return (t.query.setData(z, e, i), i);
          } finally {
            await Promise.all([
              t.query.invalidate(z, e),
              a(t, e.accountId, e.teamId),
            ]);
          }
        },
        mutationKey: [
          `team-connections`,
          e.accountId,
          e.teamId,
          e.serviceAccountId,
        ],
      }))));
  }))();
}
function H(e) {
  return encodeURIComponent(
    e.serviceAccountId.slice(0, -(e.accountId.length + 2)),
  );
}
function U(e, t) {
  let n = [e.connector_id, e.canonical_app_id, ...(e.release.app_ids ?? [])]
    .filter((e) => e != null)
    .map(T);
  return t.filter(
    (t) => t.canonical_plugin_id === e.id || n.includes(T(t.connector_id)),
  );
}
var W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    ((W = t(w(), 1)),
      (G = t(C(), 1)),
      y(),
      O(),
      g(),
      l(),
      u(),
      R(),
      V(),
      o(),
      c(),
      v(),
      (K = 50),
      (q = D(`codex`)),
      (J = S(s, (e, { get: t, scope: n }) => ({
        enabled: t(r, e.accountId),
        queryFn: async ({ signal: t }) => {
          x(n, e.accountId);
          let [r, { links: i }] = await Promise.all([
            _.safeGet(
              `/service-accounts/{service_account_user_id}/plugins/installed`,
              {
                parameters: {
                  path: { service_account_user_id: H(e) },
                  query: { team_id: e.teamId },
                },
                signal: t,
              },
            ),
            _.safePost(`/aip/connectors/service_accounts/links/list`, {
              surface: `workspace_agents`,
              requestBody: {
                service_account_account_user_id: e.serviceAccountId,
              },
              additionalHeaders: q,
              signal: t,
            }),
          ]);
          return (
            t.throwIfAborted(),
            x(n, e.accountId),
            { plugins: r, links: i.filter((e) => e.visibility !== `HIDDEN`) }
          );
        },
        queryKey: [
          `service-account-plugins`,
          e.accountId,
          e.serviceAccountId,
          e.teamId,
        ],
        select: (e) => ({
          plugins: {
            ...e.plugins,
            items: e.plugins.items.filter((e) => !M(e.id)),
            uninstallable_plugin_ids:
              e.plugins.uninstallable_plugin_ids?.filter((e) => !M(e)),
          },
          links: e.links.filter((e) => !M(e.connector_id)),
          ownerIdentityByLinkId: Object.fromEntries(
            e.links.map((e) => [e.id, j(e)]),
          ),
        }),
        refetchOnMount: `always`,
        retry: !1,
        staleTime: m.ONE_MINUTE,
      }))),
      (Y = i(s, ({ view: e, query: t, ...i }, { get: a, scope: o }) => {
        let s = a(L),
          { data: c, isError: l } = a(J, i),
          u = a(n, `971852422`) ? a(z, i) : void 0,
          d = u?.data?.links.flatMap((e) =>
            e.canonical_plugin_id == null ? [] : [e.canonical_plugin_id],
          ),
          f =
            c == null
              ? void 0
              : [
                  ...new Set([
                    ...c.plugins.items
                      .filter((e) => e.enabled)
                      .map((e) => e.id),
                    ...(d ?? []),
                  ]),
                ].sort(),
          p = c?.links.map((e) => e.connector_id).sort(),
          h = f == null || p == null ? void 0 : [...new Set([...f, ...p])],
          g = new Set(
            u?.data?.links
              .filter((e) => e.enabled)
              .map((e) => T(e.connector_id)),
          ),
          v = new Set(
            u?.data?.links.flatMap((e) =>
              e.enabled && e.canonical_plugin_id != null
                ? [e.canonical_plugin_id]
                : [],
            ),
          ),
          y = u?.data?.available
            ? u.data.links.filter(
                (e) =>
                  (e.canonical_plugin_id == null ||
                    !v.has(e.canonical_plugin_id)) &&
                  !g.has(T(e.connector_id)),
              )
            : [],
          S =
            e === `all`
              ? [
                  ...new Set([
                    ...y.flatMap((e) =>
                      e.canonical_plugin_id == null
                        ? []
                        : [e.canonical_plugin_id],
                    ),
                    ...(f ?? []),
                  ]),
                ]
              : f,
          C =
            e === `all`
              ? [
                  ...new Set([
                    ...y.flatMap((e) =>
                      e.canonical_plugin_id == null ? [e.connector_id] : [],
                    ),
                    ...(p ?? []),
                  ]),
                ]
              : p,
          w = e === `all` ? [...(S ?? []), ...(C ?? [])] : h,
          E = { scope: `GLOBAL`, pageToken: null };
        return (
          (e === `installed` && (t.length === 0 || h?.length === 0)) ||
          (e === `all` && t.length === 0 && w != null && w.length > 0)
            ? (E = { offset: 0 })
            : t.length > 0 &&
              (E = {
                searchPages: [
                  { scope: `GLOBAL`, pageToken: null },
                  { scope: `WORKSPACE`, pageToken: null },
                ],
              }),
          {
            enabled:
              a(r, i.accountId) &&
              f != null &&
              !l &&
              (u == null || u.data != null) &&
              !u?.isError,
            initialPageParam: E,
            getNextPageParam: (n, r) => {
              if (e === `installed` && t.length > 0) {
                let e = new Set(
                  r.flatMap((e) =>
                    e.plugins.flatMap((e) =>
                      e.connector_id == null ? [e.id] : [e.id, e.connector_id],
                    ),
                  ),
                );
                if (h?.every((t) => e.has(t))) return;
              }
              return n.nextPage;
            },
            queryFn: async ({ pageParam: n, signal: r }) => {
              x(o, i.accountId);
              let a;
              if (`offset` in n) {
                let t = w?.slice(n.offset, n.offset + K),
                  i = t?.filter((e) => S?.includes(e)),
                  [o, s] = await Promise.all([
                    i == null || i.length === 0
                      ? null
                      : _.safePost(`/ps/plugins/batch`, {
                          surface: `workspace_agents`,
                          requestBody: { plugin_ids: i },
                          additionalHeaders: q,
                          signal: b(r),
                        }),
                    Promise.all(
                      (t?.filter((e) => C?.includes(e)) ?? []).map(
                        async (e) => {
                          let { plugin: t } = await _.safeGet(
                            `/ps/plugins/canonical-app/{app_id}`,
                            {
                              surface: `workspace_agents`,
                              parameters: {
                                path: { app_id: encodeURIComponent(e) },
                              },
                              additionalHeaders: q,
                              signal: b(r),
                            },
                          );
                          return t;
                        },
                      ),
                    ),
                  ]).catch((t) => {
                    if (e !== `all`) throw t;
                    return [null, []];
                  }),
                  c;
                (w != null && n.offset + K < w.length
                  ? (c = { offset: n.offset + K })
                  : e === `all` && (c = { scope: `GLOBAL`, pageToken: null }),
                  (a = {
                    plugins: [
                      ...(0, W.default)(
                        o?.results,
                        ({ requested_plugin_id: e }) => i?.indexOf(e),
                      ).map(({ plugin: e }) => e),
                      ...s.filter((e) => e != null),
                    ],
                    nextPage: c,
                  }));
              } else {
                let i = await Promise.all(
                    (`searchPages` in n ? n.searchPages : [n]).map(
                      async (e) => {
                        let n = {
                            query: {
                              scope: e.scope,
                              limit: K,
                              pageToken: e.pageToken ?? void 0,
                            },
                          },
                          i =
                            t.length === 0
                              ? await _.safeGet(`/ps/plugins/list`, {
                                  surface: `workspace_agents`,
                                  parameters: n,
                                  additionalHeaders: q,
                                  signal: b(r),
                                })
                              : await _.safeGet(`/ps/plugins/search`, {
                                  surface: `workspace_agents`,
                                  parameters: { query: { ...n.query, q: t } },
                                  additionalHeaders: q,
                                  signal: b(r),
                                }),
                          a;
                        return (
                          i.pagination.next_page_token == null
                            ? t.length === 0 &&
                              e.scope === `GLOBAL` &&
                              (a = { scope: `WORKSPACE`, pageToken: null })
                            : (a = {
                                scope: e.scope,
                                pageToken: i.pagination.next_page_token,
                              }),
                          { plugins: i.plugins, nextPage: a }
                        );
                      },
                    ),
                  ),
                  o = i.flatMap((e) =>
                    e.nextPage == null ? [] : [e.nextPage],
                  ),
                  s = i.flatMap((e) => e.plugins);
                a = {
                  plugins:
                    e === `installed`
                      ? s.filter(
                          (e) =>
                            f?.includes(e.id) ||
                            (e.connector_id != null &&
                              p?.includes(e.connector_id)),
                        )
                      : s,
                  nextPage:
                    t.length > 0 && o.length > 0 ? { searchPages: o } : o[0],
                };
              }
              return (r.throwIfAborted(), x(o, i.accountId), a);
            },
            queryKey: [
              `team-plugin-directory`,
              i.accountId,
              i.teamId,
              i.serviceAccountId,
              e,
              t,
              ...(w ?? []),
            ],
            retry: !1,
            select: (e) =>
              (0, G.default)(
                e.pages
                  .flatMap((e) => e.plugins)
                  .filter((e) => P(e) && !s.has(e.id)),
                `id`,
              ),
            staleTime: m.ONE_MINUTE,
          }
        );
      })),
      (X = p(s, (e, { scope: t }) => ({
        mutationFn: async ({ pluginId: n, enabled: r, linkIds: i }) => {
          (x(t, e.accountId), await t.query.cancel(J, e), x(t, e.accountId));
          try {
            let t = {
              path: {
                service_account_user_id: H(e),
                plugin_id: encodeURIComponent(n),
              },
              query: { team_id: e.teamId },
            };
            if (i != null) {
              let e = (
                await Promise.allSettled(
                  i.map((e) =>
                    _.safeDelete(
                      `/aip/connectors/service_accounts/links/{link_id}`,
                      {
                        surface: `workspace_agents`,
                        parameters: {
                          path: { link_id: encodeURIComponent(e) },
                        },
                        additionalHeaders: q,
                      },
                    ),
                  ),
                )
              ).find((e) => e.status === `rejected`);
              if (e != null) throw e.reason;
            } else
              r
                ? await _.safePost(
                    `/service-accounts/{service_account_user_id}/plugins/{plugin_id}/install`,
                    { parameters: t },
                  )
                : await _.safePost(
                    `/service-accounts/{service_account_user_id}/plugins/{plugin_id}/uninstall`,
                    { parameters: t },
                  );
          } finally {
            await Promise.all([
              t.query.invalidate(J, e),
              a(t, e.accountId, e.teamId),
            ]);
          }
        },
        mutationKey: [
          `team-plugins`,
          e.accountId,
          e.teamId,
          e.serviceAccountId,
        ],
      }))),
      (Z = p(s, (e, { scope: t }) => ({
        mutationFn: async ({ linkId: n, readOnly: r }) => {
          (x(t, e.accountId), await t.query.cancel(J, e), x(t, e.accountId));
          try {
            let i = await _.safePatch(`/ps/v2/links/{link_id}`, {
              surface: `workspace_agents`,
              parameters: { path: { link_id: encodeURIComponent(n) } },
              requestBody: { is_read_only: r },
              additionalHeaders: q,
            });
            t.query.setData(J, e, (e) =>
              e == null
                ? e
                : { ...e, links: e.links.map((e) => (e.id === i.id ? i : e)) },
            );
          } finally {
            await t.query.invalidate(J, e);
          }
        },
        mutationKey: [
          `team-link-read-only`,
          e.accountId,
          e.teamId,
          e.serviceAccountId,
        ],
      }))));
  }))();
}
export {
  J as a,
  B as c,
  L as d,
  R as f,
  P as h,
  X as i,
  z as l,
  N as m,
  Q as n,
  Y as o,
  M as p,
  Z as r,
  V as s,
  U as t,
  F as u,
};
//# sourceMappingURL=plugins-state-909dd7d227cb.js.map
