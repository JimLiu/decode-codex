import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bpt as n,
  Bvt as r,
  EJt as i,
  Ejt as a,
  Ev as o,
  GJt as s,
  Gvt as c,
  HMt as l,
  Hpt as ee,
  KJt as u,
  ME as d,
  Nin as f,
  Oin as p,
  PE as m,
  Qpt as h,
  Rin as te,
  UPt as g,
  WMt as ne,
  Y5t as _,
  YPt as v,
  ZRt as re,
  Zft as y,
  _E as ie,
  blt as ae,
  cfn as b,
  cft as oe,
  dDt as se,
  dYt as ce,
  eln as le,
  ex as ue,
  f7t as de,
  gc as fe,
  hE as pe,
  hc as me,
  i7t as he,
  iMt as ge,
  ikt as _e,
  kjt as x,
  lkt as ve,
  m7t as ye,
  mkt as S,
  pDt as C,
  pkt as w,
  sfn as be,
  uYt as T,
  wJt as xe,
  xlt as E,
  y7t as Se,
} from "./app-shared-122c56612a72.js";
import {
  Akn as D,
  Ar as Ce,
  BEn as O,
  Cat as we,
  Dr as Te,
  Er as Ee,
  FEn as De,
  GTn as k,
  Gh as A,
  HTn as Oe,
  Hat as ke,
  KLn as Ae,
  Kh as je,
  LEn as Me,
  Lat as Ne,
  NEn as j,
  Oat as Pe,
  P as Fe,
  Qc as M,
  R as N,
  TAn as P,
  Tat as F,
  Tr as Ie,
  Uat as I,
  Vun as Le,
  Wxn as L,
  YLn as R,
  _m as Re,
  aTn as ze,
  cTn as Be,
  cl as Ve,
  dTn as He,
  eTn as z,
  fdn as B,
  iAn as Ue,
  nSn as We,
  nTn as Ge,
  nZt as V,
  sSn as H,
  tZt as Ke,
  tdn as U,
  uAn as W,
  uTn as G,
  vm as qe,
} from "./app-initial-69cd8dbddec5.js";
import { Xc as Je, Zc as K } from "./app-primary-1a9a7a89414a.js";
import { n as Ye, t as Xe } from "./header-actions-7301dc767b50.js";
import {
  a as q,
  c as Ze,
  i as Qe,
} from "./library-artifact-preview-chrome-e179db3a23d9.js";
import { a as $e, t as et } from "./library-file-download-16ba4737cabb.js";
import {
  a as tt,
  i as nt,
  o as J,
  r as rt,
  t as it,
} from "./library-cloud-file-preview-cf1bfdbd2569.js";
import { i as at, r as ot } from "./preview-layout-cb3bcc02ceb2.js";
import { n as st, t as ct } from "./image-side-panel-71c65b9e2f4b.js";
import { i as Y, t as lt } from "./inline-composer-25f401ba72f6.js";
async function ut(
  e,
  { document: r, file: i, isCurrent: a, request: o, signal: s, sourceFile: c },
) {
  let l = e.get(y),
    ee = e.get(_e),
    u = e.get(ve),
    d = () =>
      !s?.aborted &&
      a() &&
      e.get(w) &&
      e.get(y) === l &&
      e.get(_e) === ee &&
      e.get(ve) === u,
    f = () => {
      if ((s?.throwIfAborted(), !d()))
        throw new DOMException(
          `Library image edit is no longer current`,
          `AbortError`,
        );
    };
  f();
  let p = c.file_id,
    m =
      typeof i.library_artifact_type == `string` &&
      i.origination_thread_id != null
        ? n(i.origination_thread_id)
        : null;
  if (m != null && W(e.get(Ue, m))) return null;
  let {
    image: h,
    sourceAttachment: te,
    conversation: g,
  } = await dt({ file: i, sourceFile: c, signal: s, assertCurrent: f });
  if (g != null && m != null) {
    if (W(e.get(Ue, m))) return null;
    H(e, g);
  }
  f();
  let ne = g == null,
    _ = (g == null ? null : m) ?? We(e),
    v = !1;
  try {
    return (
      (v = await N(e, {
        beforeRequest: f,
        conversationId: _,
        document: r,
        image: h,
        isSubmissionCurrent: d,
        isTemporaryChat: !1,
        request: o,
        requireDispatchAcceptance: !0,
        signal: s,
        sourceAttachment: te,
      })),
      v &&
        d() &&
        t(e, U, {
          artifactIds: [p],
          selectedCount: ge(1),
          libraryOrigin: Le.CHATGPT_FILE_LIBRARY_ORIGIN_IMAGE_PREVIEW,
          conversationId: e.get(D, _) ?? _,
          productExperience: e.get(Ae) === `work` ? `work` : `chat`,
        }),
      v ? _ : null
    );
  } finally {
    ne &&
      !v &&
      e.get(D, _) == null &&
      e.set(P, (e) => e.filter((e) => e !== _));
  }
}
async function dt({
  file: e,
  sourceFile: t,
  signal: n,
  assertCurrent: i = () => n?.throwIfAborted(),
}) {
  i();
  let a = t.file_id;
  if (
    typeof e.library_artifact_type == `string` &&
    e.origination_thread_id != null
  ) {
    let t = await r
      .safeGet(`/conversation/{conversation_id}`, {
        parameters: { path: { conversation_id: e.origination_thread_id } },
        expectedErrorStatuses: [403, 404],
        signal: n,
      })
      .catch((e) => {
        if (e instanceof x && (e.status === 403 || e.status === 404))
          return null;
        throw e;
      });
    if ((i(), t != null))
      for (let n of Object.values(t.mapping)) {
        if (
          n.message == null ||
          (e.origination_message_id != null &&
            n.message.id !== e.origination_message_id)
        )
          continue;
        let r = j(n.message, { isActiveTurn: !1, isStreaming: !1 }).find(
          (e) => e.status === `completed` && Me(e.src ?? ``) === a,
        );
        if (r != null) return { image: r, conversation: t };
      }
  }
  let o = e.height,
    s = e.width,
    c = t.file_size_bytes;
  if (o == null || s == null || c == null) {
    let e = await z(await Be(t, { showInline: !0 }));
    i();
    let n = await createImageBitmap(e);
    ((o = n.height), (s = n.width), (c = e.size), n.close());
  }
  return (
    i(),
    {
      image: {
        height: o,
        id: e.id,
        sizeBytes: c,
        src: `${a.startsWith(`file_`) ? `sediment` : `file-service`}://${a}`,
        status: `completed`,
        type: `generated-image`,
        width: s,
      },
      sourceAttachment: {
        height: o,
        id: a,
        libraryFileId: e.id,
        libraryProvider: Oe(e.id) ?? `native`,
        mimeType: t.mime_type ?? null,
        name: t.file_name,
        size: c,
        source: `library`,
        width: s,
      },
    }
  );
}
function X() {
  return (X = e(() => {
    (h(),
      B(),
      O(),
      De(),
      S(),
      c(),
      ee(),
      L(),
      oe(),
      Fe(),
      R(),
      re(),
      Ge(),
      a(),
      k(),
      G());
  }))();
}
function Z(e) {
  let t = (0, ft.c)(64),
    {
      accountId: r,
      file: i,
      knownParentDirectories: a,
      libraryItem: o,
      analyticsContext: c,
      onClose: l,
      onShare: ee,
      showComposer: u,
      isCurrent: p,
    } = e,
    m = u === void 0 || u,
    h = ye(s),
    g = Se(ve),
    _ = te(),
    re = he(),
    [y, ie] = (0, Q.useState)(!1),
    [b, oe] = (0, Q.useState)(!1),
    [le, de] = (0, Q.useState)(null),
    [fe, ge] = (0, Q.useState)(!1),
    x = (0, Q.useRef)(null),
    S = (0, Q.useRef)(null),
    C = Oe(i.id),
    w = typeof i.library_artifact_type == `string` ? `generated` : `uploaded`,
    be = C != null,
    T;
  t[0] !== r || t[1] !== i.id || t[2] !== i.updated_at
    ? ((T = [`library-provider-image`, r, i.id, i.updated_at]),
      (t[0] = r),
      (t[1] = i.id),
      (t[2] = i.updated_at),
      (t[3] = T))
    : (T = t[3]);
  let E;
  t[4] !== i.id || t[5] !== i.mime_type || t[6] !== i.name
    ? ((E = (e) => {
        let { signal: t } = e;
        return He(
          { file_id: i.id, file_name: i.name, mime_type: i.mime_type },
          { indexForRetrieval: !0, signal: t },
        );
      }),
      (t[4] = i.id),
      (t[5] = i.mime_type),
      (t[6] = i.name),
      (t[7] = E))
    : (E = t[7]);
  let D;
  t[8] !== be || t[9] !== T || t[10] !== E
    ? ((D = {
        enabled: be,
        queryKey: T,
        queryFn: E,
        retry: !1,
        staleTime: 1 / 0,
        gcTime: 0,
      }),
      (t[8] = be),
      (t[9] = T),
      (t[10] = E),
      (t[11] = D))
    : (D = t[11]);
  let { data: O, isError: Te, isFetching: Ee, refetch: De } = ce(D),
    k = {
      file_id: C == null ? (i.file_id ?? i.id) : i.id,
      file_name: i.name,
      file_size_bytes: i.file_size_bytes,
      gizmo_id: i.gizmo_id,
      id: i.id,
      library_file_category: i.library_file_category ?? `image`,
      mime_type: i.mime_type,
      mountedLibraryFileId: C == null ? void 0 : i.id,
      mountedLibraryProvider: C ?? void 0,
      provider: C ?? void 0,
      providerMimeType: C == null ? void 0 : i.mime_type,
      sourceUrl: i.cloud_doc_url ?? void 0,
    },
    A = null;
  C == null
    ? (A = k)
    : O != null &&
      (A = {
        ...k,
        file_id: O.file_id,
        file_name: O.file_name,
        file_size_bytes: O.file_size_bytes,
        mime_type: O.mime_type ?? k.mime_type,
        provider: void 0,
      });
  let Ae = je({
      fileName: k.file_name,
      libraryArtifactType: k.library_artifact_type,
      mimeType: k.providerMimeType ?? k.mime_type,
      mountedLibraryFileId: k.mountedLibraryFileId ?? k.id,
      provider: k.mountedLibraryProvider ?? k.provider,
    }),
    {
      dataUrl: Me,
      src: j,
      isLoading: Pe,
      isError: Fe,
      refetch: M,
    } = ze(A?.file_id ?? ``, {
      cacheKey: [`library-file-preview-image`, i.id],
      resolveAsset: async (e) => ({
        kind: `available`,
        ...(await Be({ ...A, file_id: e }, { showInline: !0 })),
      }),
    }),
    N = Ie({ mimeType: A?.mime_type ?? k.mime_type }),
    P = ne(N.isAnimated ? `3380420130` : !1),
    F = A != null && j != null && !Pe && !Fe && !fe,
    I = b && F,
    L;
  t[12] !== r || t[13] !== i.id || t[14] !== i.updated_at
    ? ((L = [`library-image-edit-source`, r, i.id, i.updated_at]),
      (t[12] = r),
      (t[13] = i.id),
      (t[14] = i.updated_at),
      (t[15] = L))
    : (L = t[15]);
  let R = (e) => {
      let { signal: t } = e;
      return dt({ file: i, sourceFile: A ?? k, signal: t });
    },
    z;
  t[16] !== I || t[17] !== L || t[18] !== R
    ? ((z = {
        enabled: I,
        queryKey: L,
        queryFn: R,
        retry: !1,
        staleTime: 1 / 0,
        gcTime: 0,
      }),
      (t[16] = I),
      (t[17] = L),
      (t[18] = R),
      (t[19] = z))
    : (z = t[19]);
  let { data: B, isError: Ue, isFetching: We, refetch: Ge } = ce(z),
    V,
    H;
  (t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = () => () => S.current?.abort()), (H = []), (t[20] = V), (t[21] = H))
    : ((V = t[20]), (H = t[21])),
    (0, Q.useEffect)(V, H));
  let U;
  t[22] !== b || t[23] !== l
    ? ((U = () => {
        b && x.current != null
          ? x.current.requestClose()
          : (S.current?.abort(), l());
      }),
      (t[22] = b),
      (t[23] = l),
      (t[24] = U))
    : (U = t[24]);
  let W = U,
    G;
  t[25] !== i ||
  t[26] !== P ||
  t[27] !== N.canEdit ||
  t[28] !== N.isAnimated ||
  t[29] !== w ||
  t[30] !== _ ||
  t[31] !== p ||
  t[32] !== b ||
  t[33] !== re ||
  t[34] !== l ||
  t[35] !== A ||
  t[36] !== F ||
  t[37] !== h
    ? ((G = async (e) => {
        if (
          A == null ||
          !F ||
          (!N.canEdit &&
            !(
              P &&
              N.isAnimated &&
              e.annotationCount != null &&
              e.annotationCount > 0 &&
              e.editMode == null &&
              e.maskSrc == null
            )) ||
          S.current != null
        )
          return !1;
        let t = b ? x.current : null;
        if (
          b &&
          (t == null || t.isReadOnly || t.editor.getSnapshot().hasActiveGesture)
        )
          return !1;
        (t?.commitComment(), t?.editor.commitPendingTextEdit());
        let n = t?.editor.getSnapshot().effectiveDocument,
          r = new AbortController();
        return (
          (S.current = r),
          ie(!0),
          ut(h, {
            file: i,
            sourceFile: A,
            request: e,
            document: n,
            signal: r.signal,
            isCurrent: () => !r.signal.aborted && (p?.() ?? !0),
          })
            .then((e) => {
              if (r.signal.aborted || !(p?.() ?? !0)) return !1;
              if (e == null) throw Error(`Image edit was not accepted`);
              return (
                t != null &&
                  Ce(h, {
                    imageSource: w,
                    mode: `markup`,
                    selectedImageCount: 1,
                  }),
                l(),
                re(se(e)),
                !0
              );
            })
            .catch(
              () => (
                !r.signal.aborted &&
                  (p?.() ?? !0) &&
                  h.get(v).danger(
                    _.formatMessage({
                      id: `libraryImagePreview.editError`,
                      defaultMessage: `Could not edit this image. Try again`,
                      description: `An image edit from Library failed; the image and edit draft remain available to retry`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `libraryImagePreview.editError`,
                      },
                    },
                  ),
                !1
              ),
            )
            .finally(() => {
              ((S.current = null), ie(!1));
            })
        );
      }),
      (t[25] = i),
      (t[26] = P),
      (t[27] = N.canEdit),
      (t[28] = N.isAnimated),
      (t[29] = w),
      (t[30] = _),
      (t[31] = p),
      (t[32] = b),
      (t[33] = re),
      (t[34] = l),
      (t[35] = A),
      (t[36] = F),
      (t[37] = h),
      (t[38] = G))
    : (G = t[38]);
  let qe = G,
    K;
  t[39] !== r ||
  t[40] !== c ||
  t[41] !== i ||
  t[42] !== o ||
  t[43] !== h ||
  t[44] !== g
    ? ((K = (e) => {
        h.get(_e) === r &&
          h.get(ve) === g &&
          Ne(
            h,
            [i.id],
            Le.CHATGPT_FILE_LIBRARY_ORIGIN_FILE_PREVIEW,
            e ?? {
              ...c,
              ...ke(h, o ?? { node: i }, { accountId: r, userId: g }),
            },
          );
      }),
      (t[39] = r),
      (t[40] = c),
      (t[41] = i),
      (t[42] = o),
      (t[43] = h),
      (t[44] = g),
      (t[45] = K))
    : (K = t[45]);
  let Ye = K,
    q = async () => {
      if (!Ae) return;
      let e = { ...c, ...ke(h, o ?? { node: i }, { accountId: r, userId: g }) };
      try {
        (await et(A ?? k), Ye(e));
      } catch {
        h.get(v).danger(
          _.formatMessage({
            id: `libraryFilePreview.downloadError`,
            defaultMessage: `Unable to download file`,
            description: `Toast shown when downloading a Library file from the preview fails`,
          }),
          { errorAnalytics: { toastId: `libraryFilePreview.downloadError` } },
        );
      }
    },
    $e;
  if (A == null)
    $e = Te
      ? (0, $.jsx)(tt, {
          file: k,
          action: (0, $.jsx)(d, {
            color: `outline`,
            disabled: Ee,
            onClick: () => void De(),
            children: (0, $.jsx)(f, {
              id: `libraryFilePreview.retryImage`,
              defaultMessage: `Retry preview`,
              description: `Button label to retry loading an image preview`,
            }),
          }),
        })
      : (0, $.jsx)(Re, { fileName: k.file_name, importKind: `image` });
  else if (!F) {
    let e;
    t[46] === q
      ? (e = t[47])
      : ((e = () => void q()), (t[46] = q), (t[47] = e));
    let n;
    (t[48] === M
      ? (n = t[49])
      : ((n = () => {
          (ge(!1), M());
        }),
        (t[48] = M),
        (t[49] = n)),
      ($e = (0, $.jsx)(nt, {
        file: A,
        previewKind: `image`,
        imagePreviewIsPending: Pe,
        imagePreviewIsError: Fe || fe,
        onDownload: e,
        onRetryImagePreview: n,
      })));
  }
  let J = A ?? k,
    rt = F ? Me : null,
    at = A == null || (b && (!F || B == null)),
    st = (e) => {
      let {
        renderComposer: t,
        composerController: o,
        chatGptConversationId: s,
        isSubmitting: u,
      } = e;
      return (0, $.jsx)(ct, {
        chatGptConversationId: s,
        sourceImage: B?.image,
        isAnimated: N.isAnimated,
        alt: i.name,
        attachmentId: i.id,
        attachmentSrc:
          A == null
            ? ``
            : `${A.file_id.startsWith(`file_`) ? `sediment` : `file-service`}://${A.file_id}`,
        renderComposer: (e) =>
          (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsxs)(Q.Activity, {
                mode:
                  (!m && !b) || !e || y || (b && s == null)
                    ? `hidden`
                    : `visible`,
                children: [
                  Ue && b
                    ? (0, $.jsx)(Ke, {
                        type: `error`,
                        content: (0, $.jsx)(f, {
                          id: `libraryImagePreview.editError`,
                          defaultMessage: `Could not edit this image. Try again`,
                          description: `An image edit from Library failed; the image and edit draft remain available to retry`,
                        }),
                        isPrimaryCtaDisabled: We,
                        onPrimaryCtaClick: () => void Ge(),
                        primaryCtaText: (0, $.jsx)(f, {
                          id: `libraryFilePreview.retryImage`,
                          defaultMessage: `Retry preview`,
                          description: `Button label to retry loading an image preview`,
                        }),
                      })
                    : null,
                  t?.(),
                ],
              }),
              b && s == null
                ? (0, $.jsx)(lt, {
                    submitLabel: _.formatMessage({
                      id: `libraryImagePreview.submit`,
                      defaultMessage: `Send image edit`,
                      description: `Accessible label for sending an image edit from Library`,
                    }),
                    canSubmit: F,
                    canCancel: !y,
                    generating: y,
                    onCancel: W,
                    onSubmit: () => void qe({ prompt: o.getText().trim() }),
                    children: (0, $.jsx)(`div`, {
                      inert: y,
                      children: (0, $.jsx)(Ve, {
                        composerController: o,
                        submitReady: F && !y,
                        placeholder: _.formatMessage({
                          id: `libraryImagePreview.prompt`,
                          defaultMessage: `Describe edits`,
                          description: `Label and placeholder for image editing instructions in the Library viewer`,
                        }),
                        onSubmit: () => {
                          y || qe({ prompt: o.getText().trim() });
                        },
                      }),
                    }),
                  })
                : null,
            ],
          }),
        downloadSrc: Me ?? j ?? ``,
        downloadFilename: xe((A ?? k).file_name),
        fileInfo: { accountId: r, source: Ze(i), userId: g },
        imageSource: w,
        imageRef: (e) => {
          if (e == null) return;
          let t = () => ge(!0);
          return (
            e.addEventListener(`error`, t),
            () => e.removeEventListener(`error`, t)
          );
        },
        loadingContent: $e,
        markupMode: {
          active: b,
          onActiveChange: oe,
          editorRef: x,
          isSubmitting: y || u,
          standaloneComposer: s != null,
          sourceConversationId:
            B?.conversation == null
              ? void 0
              : n(B.conversation.conversation_id),
        },
        onImageEditSubmit: qe,
        onClose: W,
        onDownloaded: P ? () => Ye() : void 0,
        renderHeaderTitle: (e) => {
          let { navigationDisabled: t } = e;
          return (0, $.jsx)(Qe, {
            enableDelete: !0,
            analyticsContext: c,
            entry: { node: i },
            fileType: `image`,
            knownParentDirectories: a,
            navigationDisabled: t || y,
            onDeleted: l,
            onOpenLibrary: W,
          });
        },
        renderHeaderActions: (e) => {
          let {
            isImageActionsDisabled: t,
            navigationDisabled: n,
            onDownload: r,
          } = e;
          return (0, $.jsx)(Xe, {
            downloadImageCount: 1,
            isAnimated: N.isAnimated,
            isImageActionsDisabled: t,
            shareImageCount: 1,
            isUnifiedViewerEnabled: !0,
            showShareText: !0,
            moreActions: (0, $.jsx)(we, {
              fileId: i.id,
              mimeType: i.mime_type,
              sourceUrl: i.cloud_doc_url ?? void 0,
              toolbar: !0,
            }),
            onShare: ee,
            saveAction: Ae
              ? (0, $.jsx)(ue, {
                  "aria-label": _.formatMessage(N.downloadFileLabel),
                  disabled: n,
                  uniform: !0,
                  onClick: () => void (P && F ? r() : q()),
                  children: (0, $.jsx)(pe, {
                    icon: { assets: { 16: me, 20: ae } },
                  }),
                })
              : null,
          });
        },
        standalone: !0,
        src: j ?? ``,
        title: i.name,
        zoom: {
          manualZoomPercent: le,
          onZoomPercentChange: de,
          onZoomToFit: () => de(null),
        },
      });
    },
    Y;
  t[50] !== b ||
  t[51] !== l ||
  t[52] !== J ||
  t[53] !== rt ||
  t[54] !== at ||
  t[55] !== st
    ? ((Y = (0, $.jsx)(it, {
        file: J,
        imageDataUrl: rt,
        submitDisabled: at,
        requireImageMarkup: b,
        onClose: l,
        renderSurface: st,
      })),
      (t[50] = b),
      (t[51] = l),
      (t[52] = J),
      (t[53] = rt),
      (t[54] = at),
      (t[55] = st),
      (t[56] = Y))
    : (Y = t[56]);
  let X;
  t[57] !== W || t[58] !== Y
    ? ((X = (0, $.jsx)(Je, { value: W, children: Y })),
      (t[57] = W),
      (t[58] = Y),
      (t[59] = X))
    : (X = t[59]);
  let Z;
  return (
    t[60] !== W || t[61] !== i.name || t[62] !== X
      ? ((Z = (0, $.jsx)(ot, {
          assetName: i.name,
          contentOwnsHeader: !0,
          onClose: W,
          children: X,
        })),
        (t[60] = W),
        (t[61] = i.name),
        (t[62] = X),
        (t[63] = Z))
      : (Z = t[63]),
    Z
  );
}
var ft, Q, $;
function pt() {
  return (pt = e(() => {
    ((ft = be()),
      B(),
      fe(),
      E(),
      T(),
      de(),
      (Q = b()),
      p(),
      _(),
      S(),
      ee(),
      C(),
      K(),
      Y(),
      V(),
      m(),
      ie(),
      g(),
      Te(),
      Ee(),
      st(),
      Ye(),
      Pe(),
      I(),
      k(),
      rt(),
      $e(),
      A(),
      J(),
      qe(),
      G(),
      F(),
      at(),
      M(),
      u(),
      l(),
      Ge(),
      i(),
      o(),
      q(),
      X(),
      ($ = le()));
  }))();
}
pt();
export { Z as LibraryImagePreview };
//# sourceMappingURL=image-preview-8fa3841bd311.js.map
