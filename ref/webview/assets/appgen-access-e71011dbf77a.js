import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import { wH as n } from "./app-shared-122c56612a72.js";
function r(e) {
  return e?.current_user_role === `owner`;
}
function i({
  availableAccessModes: e,
  currentAccessMode: t,
  isWorkspaceAccount: n,
}) {
  let r = e ?? (n ? [`workspace_all`, `custom`] : []),
    i = r.map((e) => ({ disabled: !1, value: e }));
  return r.some((e) => e === t) ? i : [...i, { disabled: !0, value: t }];
}
function a({
  accessGroups: e,
  allowedUserEmails: t,
  canManageInvitees: n,
  editorAccountUserIds: r = [],
  existingGroups: i,
  knownAccessGroups: a,
  removedEditorAccountUserIds: o = [],
  selectedGroups: s,
}) {
  return {
    ...(n && {
      allowed_user_emails: c(t),
      ...u({
        accessGroups: e,
        knownAccessGroups: a,
        existingGroups: i,
        removedGroups: [],
        selectedGroups: s,
      }),
    }),
    ...((r.length > 0 || o.length > 0) && {
      editor_changes: {
        ...(r.length > 0 && { add_editor_account_user_ids: (0, f.default)(r) }),
        ...(o.length > 0 && {
          remove_editor_account_user_ids: (0, f.default)(o),
        }),
      },
    }),
  };
}
function o(e) {
  if (e == null)
    return { accessMode: `admins_only`, groupCount: 0, userCount: 0 };
  let t = e.allowed_account_user_ids[0],
    n = new Set(e.allowed_account_user_ids.slice(1));
  for (let r of e.allowed_editors ?? [])
    r.account_user_id !== t && n.add(r.account_user_id);
  return {
    accessMode: e.access_mode,
    groupCount:
      e.allowed_tenant_group_ids.length + e.allowed_workspace_group_ids.length,
    userCount: n.size + (e.external_visitor_count ?? 0),
  };
}
function s({ accessMode: e, groupCount: t, userCount: n }) {
  return (e === `admins_only` || e === `custom`) && t === 0 && n === 0;
}
function c(e) {
  return (0, f.default)(e.flatMap((e) => (e == null ? [] : [e])));
}
function l({ accessPolicy: e, group: t }) {
  return {
    ...(e.allowed_workspace_group_ids.includes(t.id)
      ? {
          allowed_workspace_group_ids: e.allowed_workspace_group_ids.filter(
            (e) => e !== t.id,
          ),
        }
      : {}),
    ...(e.allowed_tenant_group_ids.includes(t.id)
      ? {
          allowed_tenant_group_ids: e.allowed_tenant_group_ids.filter(
            (e) => e !== t.id,
          ),
        }
      : {}),
  };
}
function u({
  accessGroups: e,
  knownAccessGroups: t,
  existingGroups: n,
  removedGroups: r,
  selectedGroups: i,
}) {
  let a = new Map([...t, ...e].map((e) => [e.id, e])),
    o = n.flatMap((e) => {
      let t = a.get(e.id);
      return t == null ? [] : [t];
    }),
    s = r.flatMap((e) => {
      let t = a.get(e.id);
      return t == null ? [] : [t];
    }),
    c = [...o, ...i],
    l = [...i, ...s],
    u = l.some((e) => e.source === `workspace`),
    f = l.some((e) => e.source === `tenant`);
  return {
    ...(u
      ? {
          allowed_workspace_group_ids: d(
            c.filter((e) => e.source === `workspace`),
          ),
        }
      : {}),
    ...(f
      ? { allowed_tenant_group_ids: d(c.filter((e) => e.source === `tenant`)) }
      : {}),
  };
}
function d(e) {
  return Array.from(new Set(e.map((e) => e.id)));
}
var f;
function p() {
  return (p = e(() => {
    f = t(n(), 1);
  }))();
}
export { l as a, a as i, i as n, p as o, o as r, s, r as t };
//# sourceMappingURL=appgen-access-e71011dbf77a.js.map
