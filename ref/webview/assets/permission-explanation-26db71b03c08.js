import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  Bvt as n,
  FW as r,
  GJt as i,
  Gvt as a,
  Hz as o,
  KJt as s,
  Nin as c,
  Oin as l,
  Uz as u,
  aU as d,
  ajt as f,
  cjt as p,
  eln as m,
  ept as h,
  f7t as g,
  iU as _,
  jjt as v,
  k7t as y,
  kjt as b,
  lkt as x,
  mkt as S,
  qW as C,
  sfn as w,
  vW as T,
  yW as E,
} from "./app-shared-122c56612a72.js";
import {
  $3 as D,
  e6 as O,
  eyn as k,
  nyn as A,
} from "./app-initial-69cd8dbddec5.js";
import { r as j } from "./workspace-plugin-permissions-e9e7b942befd.js";
function M({
  account: e,
  rbacEnabled: t,
  permissions: n,
  isPending: r,
  isError: i,
}) {
  return !t || e?.structure === `personal`
    ? `allowed`
    : e == null || r
      ? `loading`
      : i || n == null
        ? `unavailable`
        : n.includes(`chatgpt.workspace.gpt.crud`)
          ? `allowed`
          : `denied`;
}
function N(e) {
  return (e.allowMigrated === !0 || e.gptPermission === `allowed`) && P(e);
}
function P({
  resource: e,
  account: t,
  accountId: n,
  userId: r,
  enabled: i,
  allowMigrated: a = !1,
}) {
  let { gizmo: o } = e;
  return !i ||
    n == null ||
    t?.id !== n ||
    !I(e) ||
    (!a && o.migrated_plugin_id != null) ||
    (o.workspace_id ?? null) !== (t.structure === `workspace` ? t.id : null)
    ? !1
    : o.author.user_id === (t.structure === `personal` ? r : t.account_user_id)
      ? o.current_user_permission?.can_view_config === !0 &&
        o.current_user_permission.can_write === !0
      : t.structure === `workspace` &&
        (t.account_user_role === `account-owner` ||
          t.account_user_role === `account-admin`) &&
        o.share_recipient !== `private` &&
        o.current_user_permission?.can_read === !0;
}
function F({
  resource: e,
  account: t,
  accountId: n,
  permissions: r,
  rbacEnabled: i,
}) {
  return (
    j(t, i) &&
    t?.structure === `workspace` &&
    t.id === n &&
    e.gizmo.workspace_id === t.id &&
    e.gizmo.author.user_id === t.account_user_id &&
    I(e) &&
    r != null &&
    !r.includes(`chatgpt.workspace_plugins.use`)
  );
}
function I({ gizmo: e }) {
  return (
    e.gizmo_type === `gpt` &&
    e.current_user_permission?.can_preview_business_agent_tools == null &&
    (e.live_version ?? 0) > 0
  );
}
function L() {
  return (L = e(() => {}))();
}
function R(e, t, n) {
  if (t.type === `admin`) {
    let n = new URL(
      `/admin/plugins/${encodeURIComponent(e)}`,
      `https://chatgpt.com`,
    );
    (n.searchParams.set(`catalog`, `WORKSPACE`),
      n.searchParams.set(`account_id`, t.accountId),
      A({ href: n.toString(), initiator: `open_in_browser_bridge` }));
    return;
  }
  O(e, n);
}
var z;
function B() {
  return (B = e(() => {
    (g(),
      r(),
      t(),
      S(),
      u(),
      a(),
      k(),
      D(),
      E(),
      d(),
      s(),
      p(),
      v(),
      (z = y(i, (e, { get: t, scope: r }) => {
        let i = t(h),
          a = t(x);
        return {
          enabled: i != null && a != null,
          queryKey: [`plugins`, `gpt-migration-access`, e, i, a],
          queryFn: async ({ signal: t }) => {
            if (i == null || a == null) return null;
            let { results: s } = await f.safePost(`/ps/plugins/batch`, {
                surface: `other`,
                requestBody: { plugin_ids: [e] },
                additionalHeaders: { ...T(`chatgpt`), "ChatGPT-Account-Id": i },
                signal: _(t),
              }),
              c = s.find(({ plugin: t }) => t.id === e)?.plugin;
            if (c != null)
              return c.status === `ENABLED` &&
                c.installation_policy !== `NOT_AVAILABLE`
                ? { type: `plugin` }
                : null;
            let l = await r.query.fetch(o, i);
            t.throwIfAborted();
            let u = l.accounts[i]?.account;
            if (
              u?.account_id !== i ||
              u.structure !== `workspace` ||
              (u.account_user_role !== `account-admin` &&
                u.account_user_role !== `account-owner`)
            )
              return null;
            try {
              let r = await n.safeGet(`/ps/plugins/admin/{plugin_id}`, {
                surface: `plugin_management`,
                parameters: { path: { plugin_id: e } },
                additionalHeaders: {
                  "ChatGPT-Account-Id": i,
                  [C]: `ADMIN_SETTING`,
                },
                signal: _(t),
                expectedErrorStatuses: [403, 404],
              });
              return r.id === e &&
                r.scope === `WORKSPACE` &&
                r.workspace_id === i
                ? { type: `admin`, accountId: i }
                : null;
            } catch (e) {
              if (e instanceof b && (e.status === 403 || e.status === 404))
                return null;
              throw e;
            }
          },
          staleTime: 0,
          refetchOnMount: `always`,
          refetchOnWindowFocus: !0,
          retry: !1,
        };
      })));
  }))();
}
function V(e) {
  let t = (0, H.c)(3),
    { permission: n } = e;
  if (n === `allowed`) return null;
  if (n === `loading`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, U.jsx)(c, {
            id: `chatgptConversations.gpts.migration.checkingGptPermission`,
            defaultMessage: `Checking your workspace permissions…`,
            description: `Status on a disabled GPT migration button or in its confirmation dialog while the user's workspace permissions are loading`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `unavailable`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, U.jsx)(c, {
            id: `chatgptConversations.gpts.migration.gptPermissionUnavailable`,
            defaultMessage: `We couldn’t check your workspace permissions. Try again later.`,
            description: `Explanation on a disabled GPT migration button or in its confirmation dialog when workspace permissions could not be loaded; migration cannot proceed until permissions are verified`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let r;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, U.jsx)(c, {
          id: `chatgptConversations.gpts.migration.gptPermissionRequired`,
          defaultMessage: `You need Create and manage GPTs permission to migrate this GPT. Ask a workspace admin for access.`,
          description: `Explanation on a disabled GPT migration button or in its confirmation dialog when the acting user's role lacks the required workspace permission, including administrators migrating another user's GPT. Create and manage GPTs is the exact permission label in Admin Console that a workspace admin must enable for the user's role.`,
        })),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = w()), l(), (U = m()));
  }))();
}
export {
  R as a,
  M as c,
  z as i,
  L as l,
  W as n,
  N as o,
  B as r,
  P as s,
  V as t,
  F as u,
};
//# sourceMappingURL=permission-explanation-26db71b03c08.js.map
