import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ndn as t,
  Rdn as n,
  Tdn as r,
  udn as i,
} from "./app-shared-122c56612a72.js";
function a(e, t, n = []) {
  let r = [
    `library-sharing`,
    e.accountId,
    e.accountUserId,
    e.resourceKind,
    e.libraryFileId,
  ];
  return t == null ? r : [...r, t, ...f(n)];
}
function o(e, t) {
  return (
    e.resource_type ===
      (t.resourceKind === `file` ? `library_file` : `library_folder`) &&
    e.resource_id === t.libraryFileId
  );
}
function s(e, t) {
  return (
    o(e.resource, t) &&
    e.owner.principal.principal_type === `user` &&
    e.viewer.principal.principal_type === `user` &&
    e.viewer.principal.principal_id === t.accountUserId
  );
}
function c({
  sharingState: e,
  scope: t,
  legacyOwner: n,
  managementAvailable: r,
}) {
  let i = { canInvite: !1, canManageAccess: !1 };
  if (!r || e == null || t.accountUserId.length === 0 || !s(e, t)) return i;
  let a = b.safeParse(e.capabilities);
  if (!a.success) return i;
  let o = a.data ?? {};
  if (o.direct_sharing_capabilities_version === 1)
    return {
      canInvite: o.can_invite === !0,
      canManageAccess: o.can_manage_access === !0,
    };
  if (o.can_invite || o.can_manage_access) return i;
  let c =
    e.owner.principal.principal_id === t.accountUserId &&
    n?.principal_type === `user` &&
    n.principal_id === t.accountUserId;
  return { canInvite: c, canManageAccess: c };
}
function l(e, t = `file`) {
  let n = y[t];
  return [`viewer`, `commenter`, `editor`].find((t) => n[t] === e);
}
function u(e, t = `file`) {
  return [`viewer`, `commenter`, `editor`].filter((n) => e.includes(y[t][n]));
}
function d({ scope: e, sharingState: t }) {
  if (t == null || !s(t, e)) return;
  if (t.link_access === `collaborators_only`)
    return { mode: `collaborators_only` };
  if (
    t.link_access !== `workspace` ||
    t.workspace_id !== e.accountId ||
    t.role_id == null
  )
    return;
  let n = l(t.role_id, e.resourceKind);
  return n === `viewer` || n === `editor`
    ? { mode: `workspace`, role: n, workspaceId: e.accountId }
    : void 0;
}
function f(e) {
  return [...new Set(e)].sort().slice(0, 2);
}
function p(e) {
  return `${e.principal_type}:${e.principal_id}`;
}
function m(e, t) {
  let n = p(t),
    r = e.decisions.find((e) => p(e.recipient) === n);
  return r == null
    ? e.already_satisfied_recipients?.some((e) => p(e) === n)
      ? `satisfied`
      : `pending`
    : r.decision;
}
function h(e) {
  let t = new Set([
    ...e.decisions.map(({ recipient: e }) => p(e)),
    ...(e.already_satisfied_recipients ?? []).map(p),
  ]);
  return e.recipients.filter((e) => !t.has(p(e)));
}
function g({ recipient: e, request: t }) {
  return JSON.stringify([t.request_id, t.created_at, p(e)]);
}
function _({ recipient: e, request: t }) {
  return JSON.stringify([
    t.resource.resource_type,
    t.resource.resource_id,
    t.requested_role_id,
    p(e),
  ]);
}
function v(e) {
  let t = new Set(
      e.flatMap((e) =>
        [
          ...e.decisions.map(({ recipient: e }) => e),
          ...(e.already_satisfied_recipients ?? []),
        ].map((t) => g({ recipient: t, request: e })),
      ),
    ),
    n = new Map();
  for (let r of e)
    for (let e of h(r)) {
      if (t.has(g({ recipient: e, request: r }))) continue;
      let i = _({ recipient: e, request: r }),
        a = n.get(i);
      a == null
        ? n.set(i, { recipient: e, request: r, requests: [r] })
        : a.requests.some(
            (e) =>
              e.request_id === r.request_id && e.created_at === r.created_at,
          ) || a.requests.push(r);
    }
  return [...n.values()].map(
    (e) => (
      e.requests.sort(
        (e, t) =>
          Date.parse(t.created_at) - Date.parse(e.created_at) ||
          e.request_id.localeCompare(t.request_id),
      ),
      { ...e, request: e.requests[0] }
    ),
  );
}
var y, b;
function x() {
  return (x = e(() => {
    (i(),
      (y = {
        file: {
          viewer: `role-library-file-viewer`,
          commenter: `role-library-file-commenter`,
          editor: `role-library-file-editor`,
        },
        folder: {
          viewer: `role-library-folder-viewer`,
          commenter: `role-library-folder-commenter`,
          editor: `role-library-folder-editor`,
        },
      }),
      (b = n({
        direct_sharing_capabilities_version: t(1).nullish(),
        can_invite: r().optional(),
        can_manage_access: r().optional(),
        can_request_access: r().optional(),
        can_manage_access_requests: r().optional(),
      }).optional()));
  }))();
}
export {
  m as a,
  l as c,
  v as d,
  x as f,
  c as g,
  p as h,
  g as i,
  a as l,
  s as m,
  u as n,
  f as o,
  o as p,
  _ as r,
  d as s,
  y as t,
  h as u,
};
//# sourceMappingURL=model-a47df9af7c52.js.map
