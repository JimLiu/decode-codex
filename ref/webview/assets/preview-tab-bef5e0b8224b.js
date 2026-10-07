import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  eln as n,
  f7t as r,
  ikt as i,
  lkt as a,
  mkt as o,
  sfn as s,
  y7t as c,
} from "./app-shared-122c56612a72.js";
import { fa as l, pa as u } from "./app-primary-1a9a7a89414a.js";
import { n as d, r as f } from "./library-cloud-file-preview-cf1bfdbd2569.js";
function p(e) {
  let n = (0, m.c)(20),
    {
      accountId: r,
      userId: o,
      file: s,
      sharedFrameKey: l,
      onClose: f,
      tabId: p,
    } = e,
    g = c(i),
    _ = c(a),
    v = s.origination_thread_id ?? null,
    y;
  n[0] !== s.id || n[1] !== v
    ? ((y = { conversationId: v, libraryFileId: s.id }),
      (n[0] = s.id),
      (n[1] = v),
      (n[2] = y))
    : (y = n[2]);
  let b = t(u, y),
    x = b?.currentContentFileId,
    S = b?.currentVersionNumber,
    C =
      x != null &&
      (s.current_version_number == null ||
        (S != null && S >= s.current_version_number));
  if (g !== r || _ !== o) return null;
  let w = C ? x : s.file_id,
    T = C ? (S ?? void 0) : s.current_version_number,
    E = s.mime_type ?? null,
    D = s.file_size_bytes ?? null,
    O;
  n[3] !== s.file_name ||
  n[4] !== s.gizmo_id ||
  n[5] !== s.id ||
  n[6] !== s.library_artifact_type ||
  n[7] !== s.library_file_category ||
  n[8] !== s.origination_message_id ||
  n[9] !== s.origination_thread_id ||
  n[10] !== w ||
  n[11] !== T ||
  n[12] !== E ||
  n[13] !== D
    ? ((O = {
        id: s.id,
        fileId: w,
        gizmoId: s.gizmo_id,
        name: s.file_name,
        libraryArtifactType: s.library_artifact_type,
        originationThreadId: s.origination_thread_id,
        originationMessageId: s.origination_message_id,
        category: s.library_file_category,
        currentVersion: T,
        mimeType: E,
        sizeBytes: D,
        modifiedAt: null,
      }),
      (n[3] = s.file_name),
      (n[4] = s.gizmo_id),
      (n[5] = s.id),
      (n[6] = s.library_artifact_type),
      (n[7] = s.library_file_category),
      (n[8] = s.origination_message_id),
      (n[9] = s.origination_thread_id),
      (n[10] = w),
      (n[11] = T),
      (n[12] = E),
      (n[13] = D),
      (n[14] = O))
    : (O = n[14]);
  let k;
  return (
    n[15] !== f || n[16] !== l || n[17] !== O || n[18] !== p
      ? ((k = (0, h.jsx)(d, {
          onClose: f,
          showComposer: !1,
          sitesPreviewFrameKey: l,
          tabId: p,
          file: O,
        })),
        (n[15] = f),
        (n[16] = l),
        (n[17] = O),
        (n[18] = p),
        (n[19] = k))
      : (k = n[19]),
    k
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = s()), r(), o(), l(), f(), (h = n()));
  }))();
}
g();
export { p as LibraryHtmlPreviewTab };
//# sourceMappingURL=preview-tab-bef5e0b8224b.js.map
