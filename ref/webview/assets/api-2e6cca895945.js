import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Bvt as t, Gvt as n, Uvt as r } from "./app-shared-122c56612a72.js";
import {
  c as i,
  f as a,
  h as o,
  m as s,
  o as c,
  p as l,
  r as u,
  s as d,
  t as f,
  u as p,
} from "./model-a47df9af7c52.js";
function m({ scope: e, assertCurrentScope: n }) {
  let a =
      e.resourceKind === `file`
        ? `/files/library/files/{library_file_id}`
        : `/files/library/directories/{directory_id}`,
    m =
      e.resourceKind === `file`
        ? { parameters: { path: { library_file_id: e.libraryFileId } } }
        : { parameters: { path: { directory_id: e.libraryFileId } } },
    h =
      e.resourceKind === `file`
        ? {
            parameters: {
              path: { library_file_id: e.libraryFileId },
              query: { include_profile_photos: !0 },
            },
          }
        : {
            parameters: {
              path: { directory_id: e.libraryFileId },
              query: { include_profile_photos: !0 },
            },
          };
  function g() {
    if (
      (n(),
      e.accountId.length === 0 ||
        e.accountUserId.length === 0 ||
        e.libraryFileId.length === 0)
    )
      throw Error(`Library sharing account scope is unavailable`);
  }
  async function _(t, n) {
    (g(), n?.throwIfAborted());
    let i = { ...r(), "ChatGPT-Account-Id": e.accountId };
    (g(), n?.throwIfAborted());
    let a = await t({ additionalHeaders: i, signal: n });
    return (g(), n?.throwIfAborted(), a);
  }
  function v(t, n) {
    if (
      !l(t.resource, e) ||
      t.owner.principal_type !== `user` ||
      t.owner.principal_id.length === 0 ||
      o(t.owner) !== o(n)
    )
      throw Error(`Invalid Library effective-access owner or resource scope`);
  }
  function y(t, n) {
    let r = t[n];
    if (
      !l(t.resource, e) ||
      r.principal_type !== `user` ||
      r.principal_id !== e.accountUserId
    )
      throw Error(`Invalid Library access-request response scope`);
    let i = new Set(t.recipients.map(o)),
      a = new Set(t.decisions.map(({ recipient: e }) => o(e)));
    for (let e of t.already_satisfied_recipients ?? []) {
      let t = o(e);
      if (!i.has(t) || a.has(t))
        throw Error(`Invalid Library access-request terminal history`);
      a.add(t);
    }
  }
  async function b({ decision: n, recipient: r, requestId: i }) {
    let s = await _((o) =>
      t.safePost(`${a}/access-requests/{request_id}/${n}`, {
        ...o,
        ...(e.resourceKind === `file`
          ? {
              parameters: {
                path: { library_file_id: e.libraryFileId, request_id: i },
              },
            }
          : {
              parameters: {
                path: { directory_id: e.libraryFileId, request_id: i },
              },
            }),
        requestBody: { recipient: { recipient_type: `principal`, ...r } },
      }),
    );
    if (
      (y(s, `resource_owner`),
      s.request_id !== i ||
        !s.decisions.some(
          (t) =>
            o(t.recipient) === o(r) &&
            t.decision === (n === `approve` ? `approved` : `declined`) &&
            t.decided_by.principal_type === `user` &&
            t.decided_by.principal_id === e.accountUserId,
        ))
    )
      throw Error(`Library access-request decision was not confirmed`);
    return s;
  }
  async function x(n, { cursor: r, signal: i } = {}) {
    let o = await _(
      (i) =>
        t.safeGet(
          n === `requester`
            ? `${a}/access-requests/mine`
            : `${a}/access-requests`,
          {
            ...i,
            ...(e.resourceKind === `file`
              ? {
                  parameters: {
                    path: { library_file_id: e.libraryFileId },
                    query: { cursor: r, include_profile_photos: !0 },
                  },
                }
              : {
                  parameters: {
                    path: { directory_id: e.libraryFileId },
                    query: { cursor: r, include_profile_photos: !0 },
                  },
                }),
          },
        ),
      i,
    );
    for (let e of o.requests) y(e, n);
    return o;
  }
  return {
    async getSharingState(n) {
      let r = await _(
        (e) => t.safeGet(`${a}/sharing-state`, { ...e, ...h }),
        n,
      );
      if (!s(r, e)) throw Error(`Invalid Library sharing-state response scope`);
      return r;
    },
    async getShares(n, r) {
      let i,
        s,
        c = [],
        u = new Set();
      do {
        if (
          ((s = await _(
            (n) =>
              t.safeGet(`${a}/shares`, {
                ...n,
                ...(e.resourceKind === `file`
                  ? {
                      parameters: {
                        path: { library_file_id: e.libraryFileId },
                        query: { cursor: i, include_profile_photos: !0 },
                      },
                    }
                  : {
                      parameters: {
                        path: { directory_id: e.libraryFileId },
                        query: { cursor: i, include_profile_photos: !0 },
                      },
                    }),
              }),
            r,
          )),
          !l(s.resource, e) ||
            s.owner.principal_type !== `user` ||
            s.owner.principal_id.length === 0 ||
            o(s.owner) !== o(n) ||
            s.shares.some((t) => !l(t.resource, e)))
        )
          throw Error(`Invalid Library shares owner or resource scope`);
        if (s.next_cursor != null) {
          if (u.has(s.next_cursor))
            throw Error(`Repeated Library shares cursor`);
          u.add(s.next_cursor);
        }
        (c.push(...s.shares), (i = s.next_cursor));
      } while (i != null);
      return { ...s, shares: c };
    },
    async getEffectiveAccess(e, n) {
      let r = await _(
        (e) => t.safeGet(`${a}/effective-access`, { ...e, ...h }),
        n,
      );
      return (v(r, e), r);
    },
    async getCollaborators({ accessRequestIds: n = [], signal: r } = {}) {
      let i = c(n),
        o = await _(
          (e) =>
            t.safeGet(`${a}/collaborators`, {
              ...e,
              additionalHeaders:
                i.length === 0
                  ? e.additionalHeaders
                  : {
                      ...e.additionalHeaders,
                      "x-oai-library-access-request-ids": i.join(`,`),
                    },
              ...h,
            }),
          r,
        );
      if (
        !l(o.resource, e) ||
        o.owner.principal_type !== `user` ||
        o.owner.principal_id.length === 0
      )
        throw Error(`Invalid Library collaborators response scope`);
      return o;
    },
    async createShare({ expectedInvitationId: n, recipient: r, roleId: o }) {
      let s = i(o, e.resourceKind);
      if (s == null) throw Error(`Invalid Library sharing role`);
      let c = await _((i) =>
        t.safePost(
          `${a}/shares`,
          e.resourceKind === `file`
            ? {
                ...i,
                parameters: { path: { library_file_id: e.libraryFileId } },
                requestBody: {
                  expected_invitation_id: n,
                  recipient: r,
                  role_id: f.file[s],
                },
              }
            : {
                ...i,
                parameters: { path: { directory_id: e.libraryFileId } },
                requestBody: {
                  expected_invitation_id: n,
                  recipient: r,
                  role_id: f.folder[s],
                },
              },
        ),
      );
      if (
        !l(c.resource, e) ||
        c.role_id !== o ||
        (r.recipient_type === `principal` &&
          (c.recipient.recipient_type !== `principal` ||
            c.recipient.principal_id !== r.principal_id ||
            (c.recipient.principal_type ?? `user`) !==
              (r.principal_type ?? `user`)))
      )
        throw Error(`Invalid Library invitation response scope`);
      return c;
    },
    async removeShare(n) {
      let r = n.recipient;
      if (!l(n.resource, e))
        throw Error(`Library share removal is no longer available`);
      if (
        r.recipient_type === `principal` &&
        r.principal_type != null &&
        r.principal_type !== `user` &&
        r.principal_type !== `group`
      )
        throw Error(`Invalid Library share removal recipient`);
      let i =
          r.recipient_type === `principal` && r.principal_type === `group`
            ? `group`
            : `user`,
        o =
          r.recipient_type === `principal`
            ? {
                recipient_principal_type: i,
                recipient_principal_id: r.principal_id,
                expected_status: n.status,
                expected_role_id: n.role_id,
              }
            : void 0;
      await _((r) =>
        t.safeDelete(`${a}/shares/{share_id}`, {
          ...r,
          ...(e.resourceKind === `file`
            ? {
                parameters: {
                  path: {
                    library_file_id: e.libraryFileId,
                    share_id: n.share_id,
                  },
                  query: o,
                },
              }
            : {
                parameters: {
                  path: { directory_id: e.libraryFileId, share_id: n.share_id },
                  query: o,
                },
              }),
        }),
      );
    },
    async updateLinkAccess({
      expectedOwner: n,
      expectedInvitationId: r,
      expectedRoleId: i,
      linkAccess: s,
    }) {
      if (s.mode === `workspace` && s.workspaceId !== e.accountId)
        throw Error(
          `Library link sharing workspace is outside the account scope`,
        );
      let c = await _((n) =>
          t.safePatch(
            `${a}/sharing-state`,
            e.resourceKind === `file`
              ? {
                  ...n,
                  parameters: { path: { library_file_id: e.libraryFileId } },
                  requestBody:
                    s.mode === `workspace`
                      ? {
                          expected_invitation_id: r,
                          link_access: `workspace`,
                          workspace_id: s.workspaceId,
                          role_id: f.file[s.role],
                        }
                      : {
                          expected_invitation_id: r,
                          expected_role_id: i,
                          link_access: `collaborators_only`,
                        },
                }
              : {
                  ...n,
                  parameters: { path: { directory_id: e.libraryFileId } },
                  requestBody:
                    s.mode === `workspace`
                      ? {
                          expected_invitation_id: r,
                          link_access: `workspace`,
                          workspace_id: s.workspaceId,
                          role_id: f.folder[s.role],
                        }
                      : {
                          expected_invitation_id: r,
                          expected_role_id: i,
                          link_access: `collaborators_only`,
                        },
                },
          ),
        ),
        l = d({ scope: e, sharingState: c });
      if (
        o(c.owner.principal) !== o(n) ||
        l?.mode !== s.mode ||
        (s.mode === `workspace` &&
          (l.mode !== `workspace` ||
            l.workspaceId !== s.workspaceId ||
            l.role !== s.role))
      )
        throw Error(`Library link access change was not confirmed`);
      return c;
    },
    async previewAccessChange({ recipient: n, desiredRole: r }) {
      let i = await _((e) =>
        t.safePost(`${a}/access-change/preview`, {
          ...e,
          ...m,
          requestBody: {
            recipient: { recipient_type: `principal`, ...n },
            desired_role: r,
          },
        }),
      );
      if (!l(i.resource, e) || o(i.recipient) !== o(n) || i.desired_role !== r)
        throw Error(`Invalid Library access-change preview scope`);
      return i;
    },
    async applyAccessChange(n, r) {
      if (!l(n.resource, e))
        throw Error(`Invalid Library access-change confirmation scope`);
      let i = await _((e) =>
        t.safePost(`${a}/access-change/apply`, {
          ...e,
          ...m,
          requestBody: {
            recipient: { recipient_type: `principal`, ...n.recipient },
            desired_role: n.desired_role,
            fingerprint: n.fingerprint,
          },
        }),
      );
      return (v(i.effective_access, r), i);
    },
    getOwnerAccessRequests(e) {
      return x(`resource_owner`, e);
    },
    getRequesterAccessRequests(e) {
      return x(`requester`, e);
    },
    async createAccessRequest({ recipients: n, role: r }) {
      let i = f[e.resourceKind][r],
        o = await _((i) =>
          t.safePost(
            `${a}/access-requests`,
            e.resourceKind === `file`
              ? {
                  ...i,
                  parameters: { path: { library_file_id: e.libraryFileId } },
                  requestBody: { recipients: n, requested_role_id: f.file[r] },
                }
              : {
                  ...i,
                  parameters: { path: { directory_id: e.libraryFileId } },
                  requestBody: {
                    recipients: n,
                    requested_role_id: f.folder[r],
                  },
                },
          ),
        );
      if ((y(o, `requester`), o.requested_role_id !== i))
        throw Error(`Invalid Library access-request role response`);
      if (
        n.some(
          (e) =>
            e.recipient_type === `principal` &&
            !o.recipients.some(
              (t) =>
                t.principal_id === e.principal_id &&
                t.principal_type === (e.principal_type ?? `user`),
            ),
        )
      )
        throw Error(`Invalid Library access-request recipient response`);
      return o;
    },
    async decideAccessRequestGroup({ decision: e, recipient: t, requests: n }) {
      let r = n[0];
      if (r == null) throw Error(`Invalid Library access-request group`);
      let i = u({ recipient: t, request: r }),
        a = new Set();
      for (let e of n) {
        if (
          (y(e, `resource_owner`),
          a.has(e.request_id) ||
            u({ recipient: t, request: e }) !== i ||
            !p(e).some((e) => o(e) === o(t)))
        )
          throw Error(`Invalid Library access-request group`);
        a.add(e.request_id);
      }
      let s = [];
      for (let r of n)
        try {
          let n = await b({
            decision: e,
            recipient: t,
            requestId: r.request_id,
          });
          if (
            n.created_at !== r.created_at ||
            o(n.requester) !== o(r.requester) ||
            u({ recipient: t, request: n }) !== i
          )
            throw Error(`Invalid Library access-request generation response`);
          s.push(n);
        } catch {
          g();
          break;
        }
      return { confirmedRequests: s, remainingRequests: n.slice(s.length) };
    },
  };
}
function h() {
  return (h = e(() => {
    (n(), a());
  }))();
}
export { h as n, m as t };
//# sourceMappingURL=api-2e6cca895945.js.map
