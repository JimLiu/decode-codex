import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  Ayt as n,
  D$ as r,
  Fpt as i,
  G7t as a,
  Hyt as o,
  Iyt as s,
  Lpt as c,
  NPt as l,
  O$ as u,
  P$ as d,
  Rpt as f,
  Uyt as p,
  cdn as m,
  f7t as h,
  ikt as g,
  ldn as _,
  lkt as v,
  mkt as y,
  pkt as b,
} from "./app-shared-122c56612a72.js";
import {
  Bwn as x,
  GTn as S,
  HTn as C,
  Hd as w,
  ICn as T,
  LCn as E,
  Rwn as D,
  Ud as O,
  Vd as k,
  avn as A,
  iV as j,
  ivn as M,
  oV as N,
  rf as P,
  tf as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as I,
  r as L,
  t as R,
} from "./library-multiplayer-access-7e10a82924f1.js";
function z(e, { conversationId: l, file: d, navigate: f, routeKind: p }) {
  let m = e.get(t),
    h = e.get(g),
    y = e.get(v),
    x = e.get(N),
    S = f() !== !1;
  if (!S || d == null || m == null) return S;
  return (
    w(d).catch((e) => {
      _.warning(`Library chat preview failed to open`, {
        safe: {},
        sensitive: { error: e },
      });
    }),
    !0
  );
  async function w(d) {
    await e.when(
      (e) =>
        e.get(t)?.key !== m?.key ||
        e.get(g) !== h ||
        e.get(v) !== y ||
        (x?.entry?.node.id === d.id && e.get(N) !== x),
    );
    let f = e.get(t);
    if (
      f == null ||
      h == null ||
      y == null ||
      e.get(g) !== h ||
      e.get(v) !== y ||
      !e.get(b) ||
      e.get(M, l)
    )
      return;
    let _ = u({
        pathname: f.pathname,
        routeTemplate: f.pathname,
        search: f.search,
      }),
      S = f.state;
    if (
      _.routeKind !== p ||
      (_.routeKind === `home` && S?.initialChatGptConversationId !== l) ||
      (_.routeKind === `chatgpt-thread` &&
        c(e.get, _.conversationId) !== c(e.get, l))
    )
      return;
    _.routeKind === `chatgpt-thread` &&
      (_.conversationId = e.get(i, _.conversationId) ?? _.conversationId);
    let w = a(e, n, e.get(s, o(_))),
      T = w == null ? null : a(w, r, r.getKey?.(_));
    if (T == null) return;
    let A = d.mountedLibraryFileId ?? (C(d.id) == null ? void 0 : d.id),
      j = d.providerMimeType ?? d.mime_type,
      F = A == null ? d.file_name : D(d.file_name, j),
      R = E(F, j),
      z = (e) => e.get(M, l);
    if (
      (d.library_artifact_type === `writing_block` && (e.get(L) || e.get(I))) ||
      !k({ browserPreview: R })
    ) {
      P(T, {
        file: {
          id: A ?? d.id,
          fileId: A ?? d.file_id,
          name: d.file_name,
          category: d.library_file_category,
          mimeType: j ?? null,
          libraryArtifactType: d.library_artifact_type,
          currentVersion: d.current_version_number,
          gizmoId: d.gizmo_id,
          originationThreadId: d.origination_thread_id,
          originationMessageId: d.origination_message_id,
          sizeBytes: d.file_size_bytes ?? null,
          modifiedAt: null,
          provider: d.mountedLibraryProvider ?? d.provider ?? C(d.id) ?? void 0,
          sourceUrl: d.sourceUrl,
        },
        fullWidth: !1,
        isAccessBlocked: z,
      });
      return;
    }
    await O(T, {
      browserPreview: R,
      conversationId: c(e.get, l),
      downloadFallback: !1,
      fileName: F,
      fullWidth: !1,
      gizmoId: d.gizmo_id,
      isAccessBlocked: z,
      mimeType: j,
      tabKey: d.id,
      versionNumber: d.current_version_number,
      target:
        A == null
          ? { type: `file-id`, fileId: d.file_id, libraryFileId: d.id }
          : {
              type: `mounted-library`,
              fileName: F,
              mountedLibraryFileId: A,
              mimeType: j,
              sourceFileName: d.file_name,
              sourceUrl: d.sourceUrl,
            },
    });
  }
}
function B() {
  return (B = e(() => {
    (h(), y(), T(), x(), f(), A(), w(), l(), d(), p(), m(), R(), j(), S(), F());
  }))();
}
export { z as n, B as t };
//# sourceMappingURL=navigate-with-file-preview-873019b25c4e.js.map
