import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t({ account: e, statsigWorkspaceId: t, authoringDisabled: n }) {
  return e != null && (e.structure === `personal` || (t === e.id && !n));
}
function n({ connector: e, account: t, userId: n }) {
  if (e.connector_type !== `MCP`) return !1;
  let r = t.structure === `workspace`,
    i = t.structure === `personal` ? n : t.account_user_id;
  return e.owners.some(
    (e) =>
      (e.type === `USER` && e.id === i) ||
      (r &&
        (t.account_user_role === `account-admin` ||
          t.account_user_role === `account-owner`) &&
        e.type === `WORKSPACE` &&
        e.id === t.id),
  );
}
function r({ plugin: e, account: t, userId: n }) {
  let r =
      e.creator_account_user_id != null &&
      e.creator_account_user_id ===
        (e.scope === `USER` ? n : t.account_user_id),
    i =
      t.structure === `workspace` &&
      e.scope === `WORKSPACE` &&
      e.workspace_id === t.id &&
      (t.account_user_role === `account-admin` ||
        t.account_user_role === `account-owner`);
  return r || i;
}
function i({
  plugin: e,
  account: t,
  userId: n,
  canCreate: r,
  canReupload: i,
  canDeletePersonal: a,
}) {
  let o = t.structure === `workspace`,
    s = o && e.scope === `WORKSPACE` && e.workspace_id === t.id,
    c = e.scope === `USER` && e.workspace_id == null,
    l =
      e.creator_account_user_id != null &&
      e.creator_account_user_id ===
        (e.scope === `USER` ? n : t.account_user_id),
    u = i && l;
  return {
    canManageForWorkspace:
      o &&
      (t.account_user_role === `account-admin` ||
        t.account_user_role === `account-owner`) &&
      (e.scope !== `USER` || l) &&
      (e.scope !== `WORKSPACE` || s),
    canDownload: u && (s || c),
    canUploadPersonal: u && c && !o,
    shouldCheckWorkspaceUpload: u && s && r,
    canDelete:
      l &&
      e.canonical_app_id == null &&
      ((s && r) || (c && a && e.discoverability === `PRIVATE`)),
  };
}
function a() {
  return (a = e(() => {}))();
}
export { t as a, a as i, r as n, i as r, n as t };
//# sourceMappingURL=permissions-715408f13d25.js.map
