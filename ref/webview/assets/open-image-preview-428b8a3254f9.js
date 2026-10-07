import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  Ayt as n,
  D$ as r,
  G7t as i,
  Hyt as a,
  Iyt as o,
  NPt as s,
  P$ as c,
  Uyt as l,
  Zft as u,
  cft as d,
  dDt as f,
  f7t as p,
  ikt as m,
  lDt as h,
  lkt as g,
  mkt as _,
  pDt as v,
  pkt as y,
  rFt as b,
  tFt as x,
} from "./app-shared-122c56612a72.js";
import {
  L as S,
  P as C,
  Qcn as w,
  RTn as T,
  Ucn as E,
  VTn as D,
  Wxn as O,
  Xn as k,
  Zn as A,
  _r as j,
  ban as M,
  cTn as N,
  eTn as P,
  gan as F,
  nSn as I,
  nTn as L,
  ngn as R,
  pr as z,
  tgn as B,
  uTn as V,
} from "./app-initial-69cd8dbddec5.js";
async function H(e, s, c) {
  let l = e.get(t);
  if (l == null) return;
  let d = e.get(u),
    p = e.get(m),
    _ = e.get(g),
    v = () => e.get(u) === d && e.get(m) === p && e.get(g) === _ && e.get(y),
    b = await P(
      await N({ file_id: s.fileId, gizmo_id: s.gizmoId }, { showInline: !0 }),
    ),
    C = await D(new File([b], s.name, { type: s.mimeType ?? b.type }));
  if (C == null) throw Error(`Search image could not be prepared for editing`);
  if (!v() || e.get(t)?.key !== l.key) return;
  let T = I(e),
    E = {
      conversationId: T,
      pathname: f(T),
      routeKind: `chatgpt-thread`,
      routeTemplate: h,
    },
    O = e.get(x).prepareNavigation(E.pathname);
  if (
    O == null ||
    (await O(),
    await e.when((e) => e.get(t)?.key !== l.key),
    !v() || e.get(t)?.pathname !== E.pathname)
  )
    return;
  let k = i(e, n, e.get(o, a(E))),
    j = k == null ? null : i(k, r, r.getKey?.(E));
  if (j == null) throw Error(`Search image draft route is unavailable`);
  let F = {
    height: C.height,
    id: s.fileId,
    libraryFileId: s.id,
    libraryProvider: `native`,
    mimeType: s.mimeType,
    name: s.name,
    size: b.size,
    source: `library`,
    width: C.width,
  };
  w(e, T, [`picture_v2`]);
  let L = s.fileId.startsWith(`file_`)
      ? `sediment://${s.fileId}`
      : `file-service://${s.fileId}`,
    R = {
      chatGptGenerationId: ``,
      height: C.height,
      id: s.id,
      sizeBytes: b.size,
      src: L,
      status: `completed`,
      type: `generated-image`,
      width: C.width,
    },
    V = null;
  if (
    !A(
      j,
      {
        alt: s.name,
        attachmentId: s.id,
        attachmentSrc: L,
        downloadSrc: C.previewSrc,
        imageSource: `uploaded`,
        onImageEditSubmit: async (e) => {
          if (!v()) return !1;
          let t = await S(j, {
            conversationId: T,
            image: R,
            request: e,
            sourceAttachment: F,
          });
          return (t && V != null && M.closeTab(j, V), t);
        },
        openInEditor: !0,
        referrerPolicy: `no-referrer`,
        sourceImage: R,
        src: C.previewSrc,
        title: s.name,
      },
      { addToHistory: !1 },
    )
  ) {
    c(-1);
    return;
  }
  ((V = j.get(M.activeTab$)?.tabId ?? null),
    V != null &&
      (j.set(z, { attachment: F, tabId: V }),
      M.updateTab(j, V, {
        onClose: () => {
          (j.set(z, null),
            queueMicrotask(() => {
              j.get(M.tabs$).length === 0 &&
                !e.get(B, T)?.length &&
                e.get(t)?.pathname === E.pathname &&
                c(-1);
            }));
        },
      })));
}
function U() {
  return (U = e(() => {
    (p(),
      b(),
      F(),
      _(),
      E(),
      R(),
      T(),
      O(),
      d(),
      C(),
      j(),
      v(),
      k(),
      V(),
      s(),
      c(),
      l(),
      L());
  }))();
}
U();
export { H as openChatGptSearchImagePreview };
//# sourceMappingURL=open-image-preview-428b8a3254f9.js.map
