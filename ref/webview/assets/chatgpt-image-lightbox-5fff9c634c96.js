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
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as ee,
  $un as t,
  Ev as n,
  F$ as te,
  HMt as r,
  Nin as i,
  O5t as a,
  Oin as o,
  P$ as s,
  Qun as c,
  Rin as l,
  TE as u,
  YMt as d,
  cfn as f,
  eln as p,
  f7t as m,
  sfn as h,
  vYt as g,
  wE as ne,
  y7t as re,
} from "./app-shared-122c56612a72.js";
import {
  Fa as _,
  Ma as ie,
  Na as v,
  Pa as ae,
  XFt as y,
  YFt as oe,
  mo as se,
  nZt as b,
  po as x,
  tZt as ce,
} from "./app-initial-69cd8dbddec5.js";
import { n as le, t as S } from "./generated-image-source-3981c1fd9c6a.js";
import { n as ue, t as de } from "./action-c3423a76aecc.js";
import { n as C, t as fe } from "./image-source-link-ed1a8a5d6baa.js";
function w(e) {
  let t = (0, he.c)(103),
    {
      getThumbnail: n,
      imageRef: r,
      onClose: o,
      onDownloadClick: s,
      portalContainer: c,
      request: u,
      variant: f,
    } = e,
    p = l(),
    m = (0, T.useContext)(ae),
    h = c ?? m,
    g = se(),
    ne = !re(te) && h == null,
    _ = !ne,
    v;
  t[0] === _
    ? (v = t[1])
    : ((v = { disableExposureLog: _ }), (t[0] = _), (t[1] = v));
  let y = d(`2983946247`, v),
    b;
  t[2] === y
    ? (b = t[3])
    : ((b = y.get(`image_overlay_enabled`, !1)), (t[2] = y), (t[3] = b));
  let x = ne && b,
    [S, ue] = (0, T.useState)(u.selectedIndex),
    C;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = []), (t[4] = C))
    : (C = t[4]);
  let [w, D] = (0, T.useState)(C),
    [_e] = (0, T.useState)(me),
    O = u.images[S],
    ve = O?.src ?? ``,
    k;
  t[5] === u.imageAssetContext?.conversationId
    ? (k = t[6])
    : ((k = u.imageAssetContext?.conversationId ?? a(`chatgpt:image-lightbox`)),
      (t[5] = u.imageAssetContext?.conversationId),
      (t[6] = k));
  let ye = u.imageAssetContext?.imageAssetResolver,
    be;
  t[7] !== ve || t[8] !== k || t[9] !== ye
    ? ((be = {
        src: ve,
        conversationId: k,
        imageAssetResolver: ye,
        shouldLoadFileDataUrl: !1,
      }),
      (t[7] = ve),
      (t[8] = k),
      (t[9] = ye),
      (t[10] = be))
    : (be = t[10]);
  let { previewSrc: A } = le(be);
  if (O == null) return null;
  let xe;
  t[11] !== w || t[12] !== O.fallbackSrc || t[13] !== A
    ? ((xe = A != null && w.includes(A) ? (O.fallbackSrc ?? A) : A),
      (t[11] = w),
      (t[12] = O.fallbackSrc),
      (t[13] = A),
      (t[14] = xe))
    : (xe = t[14]);
  let j = xe,
    M;
  t[15] !== w || t[16] !== j
    ? ((M = j != null && w.includes(j)), (t[15] = w), (t[16] = j), (t[17] = M))
    : (M = t[17]);
  let Se = M,
    N = u.favorites?.sources[S],
    P;
  t[18] !== N || t[19] !== u.favorites || t[20] !== x
    ? ((P =
        N == null || u.favorites == null
          ? void 0
          : (0, E.jsx)(de, {
              source: N,
              sources: u.favorites.sources.flatMap(pe),
              conversationId: u.favorites.conversationId,
              messageId: u.favorites.messageId,
              surface: `image_lightbox`,
              presentation: x ? `menuItem` : `button`,
            })),
      (t[18] = N),
      (t[19] = u.favorites),
      (t[20] = x),
      (t[21] = P))
    : (P = t[21]);
  let F = P,
    I = O.destinationUrl,
    Ce = S + 1,
    L;
  t[22] !== O.title || t[23] !== Ce || t[24] !== p
    ? ((L =
        O.title ??
        p.formatMessage(
          {
            id: `quickChat.imageLightbox.imageAlt`,
            defaultMessage: `Image {imageNumber}`,
            description: `Fallback alt text for an image opened in the ChatGPT image lightbox`,
          },
          { imageNumber: Ce },
        )),
      (t[22] = O.title),
      (t[23] = Ce),
      (t[24] = p),
      (t[25] = L))
    : (L = t[25]);
  let R = L,
    z;
  t[26] !== u.images.length || t[27] !== S
    ? ((z =
        u.images.length > 1
          ? (0, E.jsx)(`span`, {
              className: `shrink-0 select-none`,
              role: `status`,
              children: (0, E.jsx)(oe, {
                children: (0, E.jsx)(i, {
                  id: `chatgptConversations.imageLightbox.position`,
                  defaultMessage: `{current} of {total}`,
                  description: `Position shown below the selected image in the ChatGPT image lightbox. current is the one-based image number and total is the number of images in the gallery.`,
                  values: { current: S + 1, total: u.images.length },
                }),
              }),
            })
          : void 0),
      (t[26] = u.images.length),
      (t[27] = S),
      (t[28] = z))
    : (z = t[28]);
  let B = z,
    V;
  t[29] !== w || t[30] !== O.fallbackSrc || t[31] !== Se || t[32] !== A
    ? ((V = Se
        ? (0, E.jsx)(`div`, {
            className: `m-auto select-none`,
            children: (0, E.jsx)(ce, {
              role: `status`,
              variant: `callout`,
              layout: `vertical`,
              content: (0, E.jsx)(i, {
                id: `chatgptConversations.imageLightbox.loadFailed`,
                defaultMessage: `Couldn't load this image`,
                description: `Shown when both the full-size image and its thumbnail fail to load in the image viewer`,
              }),
              onPrimaryCtaClick: () =>
                D(w.filter((e) => e !== A && e !== O.fallbackSrc)),
              primaryCtaText: (0, E.jsx)(i, {
                id: `chatgptConversations.imageLightbox.retry`,
                defaultMessage: `Try again`,
                description: `Button to retry loading an image in the image viewer`,
              }),
            }),
          })
        : void 0),
      (t[29] = w),
      (t[30] = O.fallbackSrc),
      (t[31] = Se),
      (t[32] = A),
      (t[33] = V))
    : (V = t[33]);
  let H = V,
    U;
  t[34] !== O.attribution ||
  t[35] !== O.title ||
  t[36] !== I ||
  t[37] !== h ||
  t[38] !== g?.shouldBlockExternalEgress
    ? ((U = (e) =>
        I == null
          ? null
          : (0, E.jsx)(fe, {
              className: e,
              href: I,
              title: O.title,
              attribution: O.attribution,
              loadRemote: g?.shouldBlockExternalEgress !== !0,
              openTarget: h == null ? `external-browser` : void 0,
            })),
      (t[34] = O.attribution),
      (t[35] = O.title),
      (t[36] = I),
      (t[37] = h),
      (t[38] = g?.shouldBlockExternalEgress),
      (t[39] = U))
    : (U = t[39]);
  let W = U,
    G;
  t[40] !== w || t[41] !== j
    ? ((G = () => {
        j != null && D([...w, j]);
      }),
      (t[40] = w),
      (t[41] = j),
      (t[42] = G))
    : (G = t[42]);
  let K = G,
    q;
  t[43] !== c || t[44] !== _e
    ? ((q = (e) => {
        (e.preventDefault(), c ?? _e?.focus());
      }),
      (t[43] = c),
      (t[44] = _e),
      (t[45] = q))
    : (q = t[45]);
  let J = q,
    Y;
  t[46] !== u.images.length || t[47] !== S
    ? ((Y = S >= u.images.length - 1 ? void 0 : () => ue(S + 1)),
      (t[46] = u.images.length),
      (t[47] = S),
      (t[48] = Y))
    : (Y = t[48]);
  let X = Y,
    we;
  t[49] === S
    ? (we = t[50])
    : ((we = S === 0 ? void 0 : () => ue(S - 1)), (t[49] = S), (t[50] = we));
  let Z = we;
  if (x) {
    let e;
    t[51] !== n || t[52] !== S
      ? ((e = () => n?.(S) ?? null), (t[51] = n), (t[52] = S), (t[53] = e))
      : (e = t[53]);
    let te = A != null && w.includes(A) ? (O.fallbackSrc ?? O.src) : O.src,
      i = j ?? O.src,
      a;
    t[54] === u.viewOnly
      ? (a = t[55])
      : ((a = (e) => {
          let { saveAction: ee } = e;
          return (0, E.jsx)(E.Fragment, { children: u.viewOnly ? null : ee });
        }),
        (t[54] = u.viewOnly),
        (t[55] = a));
    let c;
    t[56] !== R || t[57] !== F || t[58] !== O.title
      ? ((c = () =>
          (0, E.jsx)(ee, {
            fileType: `image`,
            title: O.title ?? R,
            children: F,
          })),
        (t[56] = R),
        (t[57] = F),
        (t[58] = O.title),
        (t[59] = c))
      : (c = t[59]);
    let l = j ?? O.src,
      d = O.title ?? R,
      f;
    t[60] !== R ||
    t[61] !== H ||
    t[62] !== r ||
    t[63] !== s ||
    t[64] !== K ||
    t[65] !== te ||
    t[66] !== i ||
    t[67] !== a ||
    t[68] !== c ||
    t[69] !== l ||
    t[70] !== d
      ? ((f = {
          alt: R,
          attachmentSrc: te,
          downloadSrc: i,
          imageRef: r,
          loadingContent: H,
          onImageError: K,
          onDownloadClick: s,
          readOnly: !0,
          referrerPolicy: `no-referrer`,
          renderHeaderActions: a,
          renderHeaderTitle: c,
          src: l,
          title: d,
        }),
        (t[60] = R),
        (t[61] = H),
        (t[62] = r),
        (t[63] = s),
        (t[64] = K),
        (t[65] = te),
        (t[66] = i),
        (t[67] = a),
        (t[68] = c),
        (t[69] = l),
        (t[70] = d),
        (t[71] = f))
      : (f = t[71]);
    let p;
    t[72] === W ? (p = t[73]) : ((p = W()), (t[72] = W), (t[73] = p));
    let m;
    t[74] !== B || t[75] !== p
      ? ((m = (0, E.jsxs)(E.Fragment, { children: [B, p] })),
        (t[74] = B),
        (t[75] = p),
        (t[76] = m))
      : (m = t[76]);
    let h;
    return (
      t[77] !== o ||
      t[78] !== J ||
      t[79] !== X ||
      t[80] !== Z ||
      t[81] !== e ||
      t[82] !== f ||
      t[83] !== m
        ? ((h = (0, E.jsx)(ge, {
            getThumbnail: e,
            image: f,
            bottomContent: m,
            onClose: o,
            onCloseAutoFocus: J,
            onNextImage: X,
            onPreviousImage: Z,
          })),
          (t[77] = o),
          (t[78] = J),
          (t[79] = X),
          (t[80] = Z),
          (t[81] = e),
          (t[82] = f),
          (t[83] = m),
          (t[84] = h))
        : (h = t[84]),
      h
    );
  }
  let Te = I == null ? (O.title ?? void 0) : void 0,
    Ee = h != null,
    De = f === `window` ? `all` : `top-and-sides`,
    Q;
  t[85] === o
    ? (Q = t[86])
    : ((Q = (e) => {
        e || o();
      }),
      (t[85] = o),
      (t[86] = Q));
  let Oe = I == null ? void 0 : W,
    ke =
      j ??
      `data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==`,
    $;
  return (
    t[87] !== R ||
    t[88] !== H ||
    t[89] !== F ||
    t[90] !== J ||
    t[91] !== K ||
    t[92] !== X ||
    t[93] !== Z ||
    t[94] !== h ||
    t[95] !== B ||
    t[96] !== Te ||
    t[97] !== Ee ||
    t[98] !== De ||
    t[99] !== Q ||
    t[100] !== Oe ||
    t[101] !== ke
      ? (($ = (0, E.jsx)(ie, {
          alt: R,
          caption: Te,
          bottomContent: B,
          containedInPortal: Ee,
          containerResizeEdges: De,
          imageReferrerPolicy: `no-referrer`,
          onCloseAutoFocus: J,
          onImageError: K,
          onNextImage: X,
          onOpenChange: Q,
          onPreviousImage: Z,
          open: !0,
          portalContainer: h,
          previewContent: H,
          renderBottomAction: Oe,
          toolbarContent: F,
          showDownload: !1,
          src: ke,
        })),
        (t[87] = R),
        (t[88] = H),
        (t[89] = F),
        (t[90] = J),
        (t[91] = K),
        (t[92] = X),
        (t[93] = Z),
        (t[94] = h),
        (t[95] = B),
        (t[96] = Te),
        (t[97] = Ee),
        (t[98] = De),
        (t[99] = Q),
        (t[100] = Oe),
        (t[101] = ke),
        (t[102] = $))
      : ($ = t[102]),
    $
  );
}
function pe(e) {
  return e == null ? [] : [e];
}
function me() {
  let e = document.activeElement;
  for (; e?.shadowRoot?.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e instanceof HTMLElement ? e : null;
}
var he, T, E, ge;
function D() {
  return (D = e(() => {
    ((he = h()),
      m(),
      g(),
      (T = f()),
      o(),
      y(),
      b(),
      ne(),
      S(),
      _(),
      v(),
      s(),
      r(),
      n(),
      x(),
      C(),
      ue(),
      (E = p()),
      t(),
      (ge = u(
        async () =>
          (
            await c(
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
export { D as n, w as t };
//# sourceMappingURL=chatgpt-image-lightbox-5fff9c634c96.js.map
