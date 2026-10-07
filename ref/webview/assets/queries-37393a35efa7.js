import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  EU as n,
  FW as r,
  GJt as i,
  Gjt as a,
  KJt as o,
  Rdn as s,
  Tdn as c,
  Wjt as l,
  Xft as u,
  _dn as d,
  ajt as f,
  bW as p,
  cjt as m,
  ept as h,
  f7t as g,
  j7t as _,
  k7t as v,
  pU as y,
  qG as b,
  udn as x,
  vW as S,
  yW as C,
} from "./app-shared-122c56612a72.js";
import {
  CMn as w,
  J6 as T,
  q6 as E,
  wMn as D,
  xMn as O,
} from "./app-initial-69cd8dbddec5.js";
function k(e) {
  if (
    (e.auth_status !== `admin_connected` &&
      (e.knowledge_connector_type !== `google_drive_dwd` ||
        e.auth_status === `admin_managed_disconnected` ||
        (e.activation_status !== `activated` &&
          e.activation_status !== `partially_activated`))) ||
    e.connector_id == null
  )
    return null;
  let t = b(e.connector_id);
  return A.get(t) ?? t;
}
var A;
function j() {
  return (j = e(() => {
    A = new Map([
      [
        `connector_1ee51bd730c272434e1b17c46f8a2397`,
        `connector_69c18c28f1188191bf5b8445c4ab0a2e`,
      ],
      [
        `connector_bef400199679ee9f67f080058d5c9e89`,
        `connector_4aaab2856305417b993eca9a216aaf6e`,
      ],
      [
        `connector_5ae2fd76f08447718080f11bc2faac6c`,
        `connector_1e4f6a44acf14e3ca1d96672f8c945bc`,
      ],
      [
        `connector_601cc22bb3b740599c7274cf7e8084e8`,
        `connector_246af0940da3457da0e751171dc1ce60`,
      ],
    ]);
  }))();
}
async function M(e, t) {
  await f.safePatch(`/aip/connectors/links/{link_id}`, {
    surface: `settings`,
    parameters: { path: { link_id: e } },
    requestBody: { apps_privacy_control: t },
    additionalHeaders: w(),
  });
}
async function N(e) {
  await Promise.all([
    ...[
      y,
      O,
      p,
      [`apps`, `list`],
      [`apps`, `link`],
      [`plugin-settings-sync`],
      [`chatgpt-system-hints`, `plugins`],
    ].map((t) => e.invalidateQueries({ queryKey: t })),
    e.invalidateQueries({
      predicate: ({ queryKey: e }) =>
        e[0] === `library-api` && e[3] === `mounted-capabilities`,
    }),
  ]);
}
var P, F, I, L;
function R() {
  return (R = e(() => {
    (g(),
      x(),
      r(),
      D(),
      t(),
      C(),
      T(),
      n(),
      o(),
      a(),
      m(),
      j(),
      (P = s({
        settings: s({
          apps_privacy_control: d([
            `always_ask`,
            `ask_before_writes`,
            `review_important_actions`,
            `full_access`,
          ]).nullish(),
          lockdown_mode_enabled: c().optional(),
          h17180r_gmail: c().nullish(),
          h17180r_google_calendar: c().nullish(),
          h17180r_google_contacts: c().nullish(),
        }),
      })),
      v(i, (e, { get: t }) => ({
        queryKey: [`plugins`, `settings`, t(u), e],
        enabled: t(u) != null,
        queryFn: ({ signal: t }) =>
          f.safeGet(`/ps/plugins/{plugin_id}`, {
            surface: `settings`,
            parameters: { path: { plugin_id: e } },
            additionalHeaders: S(),
            signal: t,
          }),
        staleTime: l.ONE_MINUTE,
      })),
      (F = v(i, ({ pluginId: e, skillName: t }, { get: n }) => ({
        queryKey: [`plugins`, `settings`, n(h), e, `skill`, t],
        enabled: n(h) != null,
        retryOnMount: !1,
        queryFn: ({ signal: n }) =>
          f.safeGet(`/ps/plugins/{plugin_id}/skills/{skill_name}`, {
            surface: `settings`,
            parameters: {
              path: { plugin_id: e, skill_name: t },
              query: { includeDownloadUrls: !1 },
            },
            additionalHeaders: S(`chatgpt`),
            signal: n,
            expectedErrorStatuses: [403, 404],
          }),
        staleTime: l.FIVE_MINUTES,
      }))),
      v(i, (e, { get: t }) => ({
        queryKey: [`plugins`, `settings-app`, t(u), e],
        enabled: t(u) != null,
        queryFn: ({ signal: t }) =>
          f.safeGet(`/aip/connectors/{connector_id}`, {
            surface: `settings`,
            parameters: {
              path: { connector_id: e },
              query: { include_actions: !0 },
            },
            additionalHeaders: w(),
            signal: t,
          }),
        staleTime: l.FIVE_MINUTES,
      })),
      v(i, (e, { get: t }) => E(e, t(u))),
      (I = _(i, ({ get: e }) => ({
        queryKey: [`plugin-settings-user`, e(u)],
        enabled: e(u) != null,
        queryFn: async ({ signal: e }) =>
          P.parse(await f.safeGet(`/settings/user`, { signal: e })),
        staleTime: l.ONE_MINUTE,
      }))),
      (L = _(i, ({ get: e }) => ({
        queryKey: [`plugin-settings-sync`, e(u)],
        enabled: e(u) != null,
        queryFn: ({ signal: e }) =>
          f.safeGet(`/ca/v2/user/connection_status`, { signal: e }),
        staleTime: l.ONE_MINUTE,
      }))),
      _(i, ({ get: e }) => {
        let t = e(u),
          { data: n } = e(L),
          r = [
            ...new Set(
              n?.connection_statuses.flatMap(
                ({ user_connection_details: e }) => {
                  let t = k(e);
                  return t == null ? [] : [t];
                },
              ),
            ),
          ].sort();
        return {
          queryKey: [`plugins`, `settings-admin-sync`, t, r],
          enabled: t != null && n != null,
          queryFn: async ({ signal: e }) => {
            let n = {
              ...S(),
              ...(t == null ? {} : { "ChatGPT-Account-Id": t }),
            };
            return (
              await Promise.all(
                r.map(async (t) => {
                  let { plugin_id: r } = await f.safeGet(
                    `/ps/plugins/canonical-app/{app_id}`,
                    {
                      surface: `settings`,
                      parameters: { path: { app_id: t } },
                      additionalHeaders: n,
                      signal: e,
                    },
                  );
                  return r == null
                    ? []
                    : [
                        await f.safeGet(`/ps/plugins/{plugin_id}`, {
                          surface: `settings`,
                          parameters: { path: { plugin_id: r } },
                          additionalHeaders: n,
                          signal: e,
                        }),
                      ];
                }),
              )
            ).flat();
          },
          staleTime: l.ONE_MINUTE,
        };
      }));
  }))();
}
export { M as a, F as i, I as n, N as r, R as t };
//# sourceMappingURL=queries-37393a35efa7.js.map
