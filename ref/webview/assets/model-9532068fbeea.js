import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { fOt as t, iOt as n } from "./app-shared-122c56612a72.js";
function r(e) {
  return new URL(
    `/g/${encodeURIComponent(e.gizmo.short_url || e.gizmo.id)}/project`,
    `https://chatgpt.com`,
  ).toString();
}
function i(e, n, r) {
  let i = n?.structure === `workspace`,
    a = n != null && (!i || r != null),
    o = r?.permissions,
    s =
      a &&
      (!i ||
        (o == null
          ? r?.beta_settings?.project_sharing === !0
          : o.includes(`chatgpt.workspace.project.share`))),
    c =
      a &&
      e?.gizmo.current_user_permission?.can_write === !0 &&
      (!i || o == null || o.includes(`chatgpt.workspace.project.crud`)),
    l =
      e != null &&
      (e.gizmo.share_recipient !== `private` ||
        (e.gizmo.sharing?.subjects.length ?? 0) > 0),
    u = e?.gizmo.current_user_permission?.can_share === !0 && (s || (i && l)),
    d =
      n != null &&
      e?.gizmo.author.user_id.split(`__`)[0] ===
        n.account_user_id.split(`__`)[0];
  return {
    canOpen:
      a &&
      e?.gizmo.current_user_permission?.can_read === !0 &&
      e.gizmo.gizmo_snorlax_type == null &&
      (!i || l || s),
    canInvite: c && s && (i || u),
    canManage: a && d && c && u,
    canShareWorkspaceLink:
      a &&
      i &&
      (o == null || o.includes(`chatgpt.workspace.project.share_workspace`)),
    canListWorkspaceMembers:
      a &&
      i &&
      (!t(n?.plan_type) ||
        n?.account_user_role === `account-owner` ||
        n?.account_user_role === `account-admin` ||
        o?.includes(`chatgpt.workspace.member.role.view`) === !0),
  };
}
function a(e) {
  return e.some((e) => e.type === 4)
    ? `link`
    : e.some((e) => e.type === 3)
      ? `workspace_link`
      : `private`;
}
function o(e) {
  switch (e.type) {
    case 1:
      return `user:${e.user_id.split(`__`)[0]}`;
    case 2:
      return `group:${e.group_id}`;
    case 10:
      return `email:${e.user_email.trim().toLowerCase()}`;
    case 3:
    case 4:
      return `visibility:${e.type}`;
  }
}
function s(e) {
  switch (e.type) {
    case 1:
      return e.user_name || e.user_email || e.user_id;
    case 2:
      return e.group_name || e.group_id;
    case 10:
      return e.user_email;
  }
}
function c(e, t) {
  let n = e.capabilities;
  switch (e.type) {
    case 1:
      return {
        type: `user`,
        user_id:
          t != null && !e.user_id.includes(`__`)
            ? `${e.user_id}__${t}`
            : e.user_id,
        capabilities: n,
      };
    case 2:
      return { type: `group`, group_id: e.group_id, capabilities: n };
    case 10:
      return { type: `email`, user_email: e.user_email, capabilities: n };
    case 3:
      return { type: `workspace_link`, capabilities: n };
    case 4:
      return { type: `link`, capabilities: n };
  }
}
function l(e, t) {
  let n = { private: 0, workspace_link: 1, link: 2 };
  if (n[a(t)] > n[a(e)]) return !0;
  let r = new Map(e.map((e) => [o(e), e]));
  return t.some((e) => {
    let t = r.get(o(e));
    return t == null
      ? e.type !== 3 && e.type !== 4
      : Object.entries(e.capabilities).some(
          ([e, n]) => n && !t.capabilities[e],
        );
  });
}
var u;
function d() {
  return (d = e(() => {
    (n(),
      (u = {
        chat: {
          can_read: !0,
          can_view_config: !0,
          can_write: !1,
          can_delete: !1,
          can_export: !1,
          can_share: !1,
        },
        edit: {
          can_read: !0,
          can_view_config: !0,
          can_write: !0,
          can_delete: !1,
          can_export: !1,
          can_share: !1,
        },
      }));
  }))();
}
export { d as a, o as c, r as i, c as l, a as n, l as o, i as r, s, u as t };
//# sourceMappingURL=model-9532068fbeea.js.map
