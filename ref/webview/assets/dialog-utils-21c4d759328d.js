import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return e.name ?? e.email ?? e.id;
}
function n(e) {
  return {
    chipLabel: e.email ?? void 0,
    colorKey: e.account_user_id,
    id: `user:${e.account_user_id}`,
    label: t(e),
    secondaryLabel: e.email ?? void 0,
  };
}
function r({
  currentAccountUserId: e,
  existingAccountUserIds: t,
  selectedAccountUserIds: n,
  workspaceUsers: r,
}) {
  let i = new Set(t),
    a = new Set(n);
  return r?.filter(
    (t) =>
      t.account_user_id !== e &&
      !i.has(t.account_user_id) &&
      !a.has(t.account_user_id),
  );
}
function i() {
  return (i = e(() => {}))();
}
export { i, n, t as r, r as t };
//# sourceMappingURL=dialog-utils-21c4d759328d.js.map
