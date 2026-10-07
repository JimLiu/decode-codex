const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./overlay-94be8b51ad78.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./composer-scope-provider-25dffb6bf3af.js",
      "./local-generated-image-side-panel-bec035d10b44.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./image-loading-state-6a89c07f66ba.js",
      "./image-loading-state-8c612077a546.css",
      "./generated-image-placeholder-6f1e50ba9d0c.js",
      "./generated-image-placeholder-696fd55735f4.css",
      "./generated-image-source-3981c1fd9c6a.js",
      "./generated-image-context-menu-dc7998d82da8.js",
      "./copy-generated-image-to-clipboard-c209b02e6c86.js",
      "./image-data-d2b5879ae2fb.js",
      "./image-edit-toolbar-2aedf6299baf.js",
      "./deleted-image-placeholder-b1b63c145756.js",
      "./image-side-panel-71c65b9e2f4b.js",
      "./panel-state-1e9acefa7a03.js",
      "./artifact-accessories-c70444a0fe5f.js",
      "./layout-ffcccb5cf8f3.js",
      "./menu-items-e6f6a863c5c9.js",
      "./query-873cf1824f28.js",
      "./library-file-metadata-f1f8e248f32e.js",
      "./artifact-preview-header-b399389569c2.js",
      "./open-in-google-drive-menu-item-992b985f9b0d.js",
      "./save-cloud-file-copy-14619f801fbd.js",
      "./use-target-apps-5013b9db96d7.js",
      "./codex-analytics-attribution-38415e08a301.js",
      "./artifact-originating-turn-5e432d9a35ec.js",
      "./row-62ae68b0e58e.js",
      "./diff-comment-card-a726a989d0e5.js",
      "./diff-comment-card-4f973c2b090e.css",
      "./artifact-preview-zoom-be9e5386c42a.js",
      "./image-favorite-actions-ec1c3210c660.js",
      "./chatgpt_engagement-c4bdc2e975a1.js",
      "./favorite-folders-e097d21259fe.js",
      "./generated-image-gallery-context-menu-1870c9e9b5f2.js",
      "./right-panel-composer-overlay-89ea93325c48.js",
      "./right-panel-composer-overlay-alignment-27af3e83d4bd.js",
      "./wheel-swipe-gesture-a0588361c8c1.js",
      "./right-panel-composer-overlay-ca1322ad39ef.css",
      "./generated-image-file-info-e4056b9ab09c.js",
      "./image-tools-toolbar-e75e4683a53c.js",
      "./drawing-size-slider-ff08308adeb9.js",
      "./image-edit-size-control-b54bdd4011cc.js",
      "./image-tools-toolbar-31339d60746a.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $un as r,
  D$ as i,
  EKt as a,
  F$ as o,
  HMt as s,
  LSt as c,
  MKt as l,
  Nin as u,
  Oin as d,
  P$ as f,
  Qun as p,
  Rin as m,
  TE as h,
  VMt as g,
  WSt as _,
  ZRt as v,
  _7t as y,
  _Q as b,
  cfn as x,
  eln as S,
  f7t as C,
  gQ as w,
  kAt as T,
  m7t as ee,
  mDt as E,
  pDt as D,
  qMt as te,
  sfn as O,
  vVt as k,
  wE as A,
} from "./app-shared-122c56612a72.js";
import {
  Akn as j,
  Cr as ne,
  Dr as re,
  G as M,
  JY as N,
  K as ie,
  Kbt as ae,
  Kkn as oe,
  L as se,
  Lkn as ce,
  N as le,
  P as ue,
  P2 as de,
  QTt as P,
  Sr as fe,
  W as pe,
  Wxn as F,
  Xn as me,
  YY as he,
  Zn as I,
  eEt as L,
  hEt as R,
  j2 as ge,
  jr as _e,
  qbt as z,
  rAn as B,
  rEt as V,
  vr as ve,
  xr as ye,
  zkn as be,
} from "./app-initial-69cd8dbddec5.js";
import { n as xe, t as Se } from "./image-output-thumbnail-72c4bdd3d63c.js";
import { n as Ce, r as we } from "./response-rating-control-a2c08be631ae.js";
import {
  a as Te,
  f as Ee,
  r as De,
} from "./chatgpt_image_lightbox-600530866e50.js";
import {
  i as H,
  n as U,
  r as W,
  t as Oe,
} from "./image-analytics-faa579278a34.js";
import {
  a as ke,
  i as Ae,
} from "./chatgpt-conversation-share-dialog-c26bfdde9bfb.js";
import { n as je, t as Me } from "./message-rating-366595a80789.js";
import { n as Ne, t as Pe } from "./header-actions-7301dc767b50.js";
import { n as G, t as K } from "./chatgpt-image-share-153da0a21294.js";
import { n as Fe, t as Ie } from "./output-type-label-a46a8dc69d96.js";
function Le(e, t, r) {
  if (e.get(ce, t) !== `tpp` || e.get(B, t) != null || E(e.value.search ?? ``))
    return;
  let i = e.get(j, t) ?? t,
    o = e.get(oe, t),
    s = o == null ? void 0 : c({ mapping: o, current_node: e.get(be, t) }),
    l =
      r.chatGptMessageId == null
        ? -1
        : (s?.findIndex((e) => e.id === r.chatGptMessageId) ?? -1),
    u = s?.findLastIndex((e, t) => t <= l && e.author.role === `user`) ?? -1,
    d = s?.[u],
    f = s?.findIndex((e, t) => t > u && e.author.role === `user`),
    p =
      d == null
        ? void 0
        : _(
            s
              ?.slice(u, f === -1 ? void 0 : f)
              .findLast((e) => _(e.metadata?.turn_exchange_id) != null)
              ?.metadata?.turn_exchange_id,
          ),
    m = w(r.chatGptDisplayTitle?.trim() ?? `generated-image.png`);
  (n(e, k, {
    threadId: i,
    turnId: p ?? d?.id ?? void 0,
    inputMessageId: d?.id ?? void 0,
    messageId: r.chatGptMessageId,
    fileExtension: m ?? `png`,
    openSource: `resource_card`,
  }),
    n(e, a, {
      extension: m ?? `none`,
      hostKind: `remote`,
      mimeType: `image/png`,
      modifiedClick: !1,
      outcome: `artifact_renderer`,
      windowType: `electron`,
    }));
}
function Re(e, t, r) {
  n(e, De, {
    metadata: {
      sessionId: Oe(),
      generationId: r.chatGptImageMetadata?.generationId,
      fileId:
        r.src != null && /^(?:file-service|sediment):\/\//.test(r.src)
          ? r.src
          : r.id,
      conversationId: e.get(j, t) ?? t,
      messageId: r.chatGptMessageId,
    },
    source: Te.CHATGPT_IMAGE_LIGHTBOX_SOURCE_TYPE_IMAGE_LIBRARY,
  });
}
function q() {
  return (q = e(() => {
    (Ee(), l(), b(), v(), F(), U(), D());
  }))();
}
function ze(e) {
  let t = (0, J.c)(31),
    { conversationId: n, image: r, shouldBlockExternalEgress: a } = e,
    s = ee(i),
    c = m(),
    l = te(),
    d = (0, X.useRef)(null),
    [f, p] = (0, X.useState)(null),
    h = y(ge, n),
    _;
  t[0] !== r.isPreview || t[1] !== r.src || t[2] !== a
    ? ((_ = r.isPreview === !0 || r.src == null || (a && z(r.src))),
      (t[0] = r.isPreview),
      (t[1] = r.src),
      (t[2] = a),
      (t[3] = _))
    : (_ = t[3]);
  let v = _,
    b = v || h == null,
    x;
  t[4] !== n ||
  t[5] !== r ||
  t[6] !== h ||
  t[7] !== c ||
  t[8] !== v ||
  t[9] !== s ||
  t[10] !== a ||
  t[11] !== l
    ? ((x = () => {
        if (v || h == null) return;
        let e =
            a && r.previewSrc != null && z(r.previewSrc)
              ? { ...r, previewSrc: void 0 }
              : r,
          t = (0, Y.default)([...(s.get(M, n) ?? []), e], `id`),
          i = ve({ conversationTitle: s.get(P, n), images: t, intl: c }),
          u = i.find((e) => e.id === r.id);
        if (u == null) return;
        let d = s.get(j, n),
          f =
            s.value.routeKind !== `chatgpt-thread` ||
            s.value.conversationId !== n ||
            s.get(B, n) != null ||
            s.get(o),
          m = (e) =>
            s.get(M, n)?.find((t) => t.id === e) ?? t.find((t) => t.id === e),
          _ = (e, t, n, i) => {
            let a = m(e ?? r.id);
            return f ||
              a?.isPreview === !0 ||
              d == null ||
              a?.chatGptMessageId == null
              ? null
              : (0, Z.jsx)(Me, {
                  conversationId: d,
                  disabled: n,
                  messageId: a.chatGptMessageId,
                  hasModelWrittenDil: !1,
                  isAnimated: a.isAnimated,
                  variant: t ? `imageViewerSubmenu` : `imageViewerMenu`,
                  onRatingSelected: (e) => W(s, d, a, e),
                  renderControl:
                    i == null
                      ? void 0
                      : (e) => i(e == null ? null : (0, Z.jsx)(Ce, { ...e })),
                });
          };
        Le(s, n, r);
        let y = {
          alt: u.alt,
          attachmentSrc: u.src,
          downloadSrc: u.src,
          generatedImages: i,
          imageEditAttribution: {
            imageSource: `generated`,
            editEntryPoint: `conversation`,
          },
          imageAssetResolver: h,
          initialImageId: r.id,
          onDownloaded: (e) => {
            let t = m(e ?? r.id);
            d != null && t != null && W(s, d, t, `download`);
          },
          onImageEditSubmit: f
            ? void 0
            : (e) => {
                let t = m(e.imageId ?? r.id);
                return t != null && !t.isPreview && le(t)
                  ? se(s, { conversationId: n, image: t, request: e })
                  : Promise.resolve(!1);
              },
          readOnly: f,
          referrerPolicy: `no-referrer`,
          renderHeaderMenuActions: (e) => {
            let {
              imageId: t,
              isImageActionsDisabled: n,
              isUnifiedViewerEnabled: r,
              renderMenu: i,
            } = e;
            return r ? _(t, !0, n, i) : null;
          },
          renderHeaderActions: (e) => {
            let {
                viewerId: t,
                alt: i,
                floatingToolbarVariant: a,
                image: o,
                imageId: l,
                isImageActionsDisabled: u,
                isUnifiedViewerEnabled: p,
                onDownload: h,
                saveAction: g,
                src: v,
              } = e,
              y = o ?? m(l ?? r.id);
            if (y == null) return null;
            let b = (
                s.get(pe, n)?.find((e) => e.images.some((e) => e.id === y.id))
                  ?.images ?? [y]
              )
                .filter(Be)
                .map((e) => (t == null ? e : ye(s.get(fe, t), e))),
              x = b.filter(V),
              S = !f && !y.isPreview && d != null && V(y);
            return (0, Z.jsx)(Pe, {
              downloadImageCount: b.length,
              floatingToolbarVariant: a,
              isAnimated: y.isAnimated,
              isImageActionsDisabled: u || !!y.isPreview,
              isUnifiedViewerEnabled: p,
              moreActions: p ? void 0 : _(y.id, !1, u),
              onDownload: h,
              onDownloadAll:
                !f && d != null && b.length > 1
                  ? async () => {
                      await Ae(s, {
                        images: b,
                        intl: c,
                        serverConversationId: d,
                      });
                    }
                  : void 0,
              onDownloadMenuOpen:
                d == null ? void 0 : () => H(s, d, y, `download`, b.length),
              onShare: S
                ? () =>
                    G(s, {
                      alt: i,
                      image: y,
                      isDirectLightboxShare: x.length <= 1,
                      previewSrc: v,
                      serverConversationId: d,
                      title: s.get(P, n),
                    })
                : void 0,
              onShareAll:
                S && x.length > 1
                  ? () => {
                      let e = x[0];
                      e != null &&
                        G(s, {
                          additionalImages: x.slice(1),
                          alt: i,
                          image: e,
                          previewSrc: v,
                          serverConversationId: d,
                          title: s.get(P, n),
                        });
                    }
                  : void 0,
              onShareMenuOpen:
                d == null ? void 0 : () => H(s, d, y, `share`, x.length),
              saveAction: g,
              shareImageCount: x.length,
              showShareText: !0,
            });
          },
          src: u.previewSrc,
          title: u.tabTitle,
        };
        if (!y.readOnly && g(l, `2983946247`).get(`image_overlay_enabled`, !1))
          (p(y),
            _e(s, {
              availableImageCount: i.length,
              entrypoint: `image_click`,
              imageSource: `generated`,
              view: `single`,
            }));
        else if (!I(s, { ...y, title: u.tabTitle })) return;
        Re(s, n, r);
      }),
      (t[4] = n),
      (t[5] = r),
      (t[6] = h),
      (t[7] = c),
      (t[8] = v),
      (t[9] = s),
      (t[10] = a),
      (t[11] = l),
      (t[12] = x))
    : (x = t[12]);
  let S = v || h == null ? `` : (r.src ?? ``),
    C = h ?? void 0,
    w;
  t[13] !== S || t[14] !== C
    ? ((w = (0, Z.jsx)(Se, { src: S, imageAssetResolver: C })),
      (t[13] = S),
      (t[14] = C),
      (t[15] = w))
    : (w = t[15]);
  let T;
  t[16] === r.chatGptDisplayTitle
    ? (T = t[17])
    : ((T =
        r.chatGptDisplayTitle ??
        (0, Z.jsx)(u, {
          id: `chatgptConversations.summaryPanel.outputs.generatedImage.label`,
          defaultMessage: `Generated image`,
          description: `Label for an image row in the Outputs section of the Work task details panel.`,
        })),
      (t[16] = r.chatGptDisplayTitle),
      (t[17] = T));
  let E;
  t[18] === T
    ? (E = t[19])
    : ((E = (0, Z.jsx)(N.ItemLabel, { children: T })),
      (t[18] = T),
      (t[19] = E));
  let D;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Z.jsx)(N.ItemMeta, {
        children: (0, Z.jsx)(Ie, { category: `image` }),
      })),
      (t[20] = D))
    : (D = t[20]);
  let O;
  t[21] !== b || t[22] !== x || t[23] !== w || t[24] !== E
    ? ((O = (0, Z.jsxs)(N.ItemButton, {
        ref: d,
        className: `select-none`,
        disabled: b,
        tone: `muted`,
        onClick: x,
        children: [w, E, D],
      })),
      (t[21] = b),
      (t[22] = x),
      (t[23] = w),
      (t[24] = E),
      (t[25] = O))
    : (O = t[25]);
  let k;
  t[26] === f
    ? (k = t[27])
    : ((k =
        f == null
          ? null
          : (0, Z.jsx)(Q, {
              image: f,
              onClose: () => p(null),
              onCloseAutoFocus: (e) => {
                (e.preventDefault(), d.current?.focus());
              },
            })),
      (t[26] = f),
      (t[27] = k));
  let A;
  return (
    t[28] !== O || t[29] !== k
      ? ((A = (0, Z.jsxs)(Z.Fragment, { children: [O, k] })),
        (t[28] = O),
        (t[29] = k),
        (t[30] = A))
      : (A = t[30]),
    A
  );
}
function Be(e) {
  return e.status === `completed` && !e.isPreview && e.src != null;
}
var J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((J = O()),
      (Y = t(T(), 1)),
      C(),
      (X = x()),
      d(),
      A(),
      we(),
      re(),
      ne(),
      Ne(),
      me(),
      ae(),
      f(),
      s(),
      xe(),
      he(),
      de(),
      R(),
      L(),
      F(),
      je(),
      ke(),
      ue(),
      K(),
      ie(),
      U(),
      q(),
      Fe(),
      (Z = S()),
      r(),
      (Q = h(
        async () =>
          (
            await p(
              async () => {
                let { ImagePreviewOverlay: e } = await import(
                  `./overlay-94be8b51ad78.js`
                );
                return { ImagePreviewOverlay: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
                34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49,
              ]),
              import.meta.url,
            )
          ).ImagePreviewOverlay,
      )));
  }))();
}
$();
export { ze as ChatGptThreadSummaryGeneratedImageRow };
//# sourceMappingURL=generated-image-row-5e5a9e5efab0.js.map
