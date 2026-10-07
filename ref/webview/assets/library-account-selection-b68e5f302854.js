import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  if (e == null) return;
  let t = {};
  for (let n of r) {
    let r = e[n];
    r != null && (t[n] = [...new Set(r)].sort());
  }
  return t;
}
function n({ accountId: e, accountUserId: t, connectorLinks: n }) {
  if (e == null || t == null) return;
  let r = (n ?? [])
    .filter((e) => e.auth_status === `ACTIVE` && e.id.length > 0)
    .map((e) =>
      JSON.stringify([
        e.connector_id,
        e.id,
        e.owner_profile?.id ?? null,
        e.auth_status_updated_at ?? e.created_at,
        e.callable_actions == null
          ? null
          : [...new Set(e.callable_actions.action_names)].sort(),
        e.unavailable_reason ?? null,
      ]),
    )
    .sort();
  return r.length > 0 ? JSON.stringify([e, t, r]) : void 0;
}
var r;
function i() {
  return (i = e(() => {
    r = [`google_drive`, `box`, `dropbox`, `sharepoint`];
  }))();
}
export { t as i, n, i as r, r as t };
//# sourceMappingURL=library-account-selection-b68e5f302854.js.map
