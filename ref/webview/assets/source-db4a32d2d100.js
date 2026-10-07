import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t({ chatGptFile: e, libraryFile: t, providerFile: n, title: r }) {
  let i = e?.target,
    a = n?.fileId,
    o = t?.libraryFileId,
    s = n?.mimeType,
    c = n?.sourceUrl;
  if (i != null)
    switch (i.type) {
      case `file-id`:
        ((a = i.fileId), (o ??= i.libraryFileId));
        break;
      case `page-file`:
        return;
      case `mounted-library`:
        ((a = i.fileId ?? a),
          (o ??= i.mountedLibraryFileId),
          (s ??= i.mimeType),
          (c ??= i.sourceUrl));
        break;
      case `sandbox`:
        ((a = i.fileId ?? a), (o ??= i.libraryFileId));
    }
  let l;
  if (
    (o == null
      ? a != null && (l = { type: `file`, fileId: a })
      : (l = { type: `library`, libraryFileId: o, fileId: a }),
    l != null)
  )
    return {
      conversationId: e?.conversationId ?? t?.conversationId,
      gizmoId: e?.gizmoId ?? t?.gizmoId,
      identity: l,
      mimeType: s,
      name: r,
      sourceUrl: c,
    };
}
function n() {
  return (n = e(() => {}))();
}
export { n, t };
//# sourceMappingURL=source-db4a32d2d100.js.map
