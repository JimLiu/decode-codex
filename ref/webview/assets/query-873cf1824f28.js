import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Bvt as t, Gvt as n } from "./app-shared-122c56612a72.js";
import { GTn as r, HTn as i } from "./app-initial-69cd8dbddec5.js";
import { n as a, t as o } from "./library-file-metadata-f1f8e248f32e.js";
async function s(e, n, r, a) {
  if (e.identity.type === `library`) {
    let t = e.identity.libraryFileId;
    return i(t) == null
      ? l(e, t, n, a)
      : c(e, t, await u(e.conversationId, n, a));
  }
  let [o, s] = await Promise.all([
    t
      .safeGet(`/files/{file_id}`, {
        parameters: {
          path: { file_id: e.identity.fileId },
          query: { gizmo_id: e.gizmoId },
        },
        additionalHeaders: { "ChatGPT-Account-ID": n },
        signal: a,
      })
      .catch((t) => {
        if (
          (a.throwIfAborted(), e.sourceUrl == null && e.externalAccount == null)
        )
          throw t;
        return null;
      }),
    u(e.conversationId, n, a),
  ]);
  if ((a.throwIfAborted(), o == null)) return c(e, null, s);
  let d = r != null && o.owner_id === r,
    f = d ? { kind: `you` } : null;
  return {
    access: d ? `owner` : `viewer`,
    conversation: s,
    createdAt: o.creation_time,
    createdBy: f,
    externalAccount: e.externalAccount ?? null,
    fileExtension: o.file_extension,
    libraryFileId: null,
    mimeType: o.mime_type ?? e.mimeType ?? null,
    name: o.name || e.name,
    parentDirectoryId: e.parentDirectoryId ?? null,
    sizeBytes: o.size ?? e.sizeBytes ?? null,
    sourceUrl: e.sourceUrl,
    updatedAt: o.ready_time ?? o.creation_time,
    updatedBy: f,
  };
}
function c(e, t, n) {
  return {
    access: null,
    conversation: n,
    createdAt: e.createdAt ?? null,
    createdBy: null,
    externalAccount: e.externalAccount ?? null,
    fileExtension: null,
    libraryFileId: t,
    mimeType: e.mimeType ?? null,
    name: e.name,
    parentDirectoryId: e.parentDirectoryId ?? null,
    sizeBytes: e.sizeBytes ?? null,
    sourceUrl: e.sourceUrl,
    updatedAt: e.updatedAt ?? null,
    updatedBy: null,
  };
}
async function l(e, n, r, i) {
  let a = await o(n, r, i);
  i.throwIfAborted();
  let s = a.access_kind,
    c = e.conversationId ?? a.origination_thread_id,
    l = { "ChatGPT-Account-ID": r },
    [h, g, _, v] = await Promise.allSettled([
      s === `mounted`
        ? Promise.resolve(null)
        : t.safeGet(`/files/library/files/{library_file_id}/sharing-state`, {
            parameters: {
              path: { library_file_id: n },
              query: { include_profile_photos: !1 },
            },
            additionalHeaders: l,
            expectedErrorStatuses: [403, 404],
            signal: i,
          }),
      s === `mounted`
        ? Promise.resolve(null)
        : t.safeGet(`/files/library/files/{library_file_id}/versions`, {
            parameters: { path: { library_file_id: n }, query: { limit: 1 } },
            additionalHeaders: l,
            expectedErrorStatuses: [403, 404],
            signal: i,
          }),
      s === `shared`
        ? t.safeGet(`/files/library/shared/files/{library_file_id}/access`, {
            parameters: { path: { library_file_id: n } },
            additionalHeaders: l,
            expectedErrorStatuses: [403, 404],
            signal: i,
          })
        : Promise.resolve(null),
      u(c, r, i),
    ]);
  i.throwIfAborted();
  let y = m(h),
    b = m(g)?.items[0] ?? null,
    x = m(_),
    S = p(y?.owner ?? null);
  return {
    access: d(s, y, x?.can_edit),
    conversation: m(v),
    createdAt:
      a.record_creation_time ?? a.file_upload_time ?? e.createdAt ?? null,
    createdBy: S,
    externalAccount: a.external_account ?? e.externalAccount ?? null,
    fileExtension: a.file_extension ?? null,
    libraryFileMetadata: a.library_file_category === `image` ? a : void 0,
    libraryFileId: n,
    mimeType: a.mime_type ?? e.mimeType ?? null,
    name: (`kind` in a ? a.name : a.file_name) || e.name,
    parentDirectoryId:
      (`kind` in a ? a.parent_directory_id : a.directory_id) ?? null,
    sizeBytes: a.file_size_bytes ?? e.sizeBytes ?? null,
    sourceUrl: a.cloud_doc_url ?? e.sourceUrl,
    updatedAt:
      b?.version_created_at ??
      a.updated_at ??
      a.file_upload_time ??
      e.updatedAt ??
      null,
    updatedBy: f(b, y, S),
  };
}
async function u(e, n, r) {
  if (e == null) return null;
  try {
    let i = await t.safeGet(`/conversation/{conversation_id}`, {
      parameters: { path: { conversation_id: e } },
      additionalHeaders: { "ChatGPT-Account-ID": n },
      expectedErrorStatuses: [403, 404],
      signal: r,
    });
    return (r.throwIfAborted(), { id: e, title: i.title ?? null });
  } catch {
    return (r.throwIfAborted(), null);
  }
}
function d(e, t, n) {
  return t != null &&
    t.viewer.principal.principal_type === t.owner.principal.principal_type &&
    t.viewer.principal.principal_id === t.owner.principal.principal_id
    ? `owner`
    : t?.viewer.role_id.includes(`editor`) || n === !0
      ? `editor`
      : e === `owned`
        ? `owner`
        : e !== `shared` || (t == null && n == null)
          ? null
          : `viewer`;
}
function f(e, t, n) {
  let r = e?.version_provenance;
  if (r == null) return null;
  if (r.actor === `agent`) return { kind: `chatgpt` };
  let i = r.actor_id?.trim();
  if (i != null && t != null) {
    if (i === t.owner.principal.principal_id) return p(t.owner);
    if (i === t.viewer.principal.principal_id)
      return p(t.viewer) ?? { kind: `you` };
  }
  let a = r.actor_display_name?.trim() || r.actor_email?.trim();
  return a == null
    ? r.action === `create` && n != null
      ? n
      : { kind: `collaborator` }
    : { kind: `person`, name: a };
}
function p(e) {
  let t = e?.display_name?.trim() || e?.email?.trim();
  return t == null ? null : { kind: `person`, name: t };
}
function m(e) {
  return e.status === `fulfilled` ? e.value : null;
}
function h() {
  return (h = e(() => {
    (n(), a(), r());
  }))();
}
function g({ accountId: e, source: t, userId: n }) {
  return {
    enabled: e != null,
    queryFn: ({ signal: r }) => {
      if (e == null) throw Error(`Cannot fetch file info without an account`);
      return s(t, e, n, r);
    },
    queryKey: [`chatgpt-file-preview-file-info`, e, n, t],
    refetchOnWindowFocus: !1,
    retry: !1,
    staleTime: 3e4,
  };
}
function _() {
  return (_ = e(() => {
    h();
  }))();
}
export { _ as n, g as t };
//# sourceMappingURL=query-873cf1824f28.js.map
