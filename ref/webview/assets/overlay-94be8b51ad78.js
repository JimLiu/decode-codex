import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as n,
  $x as r,
  BT as i,
  D$ as a,
  ET as o,
  Ev as s,
  Gx as c,
  Nin as ee,
  Oin as l,
  P$ as u,
  Qcn as d,
  Rin as te,
  TT as ne,
  Ux as re,
  V0t as ie,
  ZS as ae,
  _7t as oe,
  cE as se,
  cdn as ce,
  cfn as le,
  eC as ue,
  eln as f,
  ex as de,
  f7t as fe,
  kAt as p,
  l6 as pe,
  lE as me,
  ldn as he,
  m7t as ge,
  s6 as _e,
  sfn as ve,
  tC as m,
  vYt as h,
  vtt as g,
  z0t as ye,
  zT as _,
} from "./app-shared-122c56612a72.js";
import {
  Aa as v,
  BEn as y,
  Cr as b,
  Da as x,
  LEn as be,
  Sr as xe,
  Xn as S,
  Zn as Se,
  _r as Ce,
  br as we,
  dUt as C,
  fUt as Te,
  fr as Ee,
  hr as De,
  iJt as Oe,
  ir as ke,
  ja as Ae,
  ka as je,
  mUt as Me,
  or as w,
  sJt as Ne,
  vHt as Pe,
  yHt as T,
} from "./app-initial-69cd8dbddec5.js";
import { n as Fe, t as Ie } from "./composer-scope-provider-25dffb6bf3af.js";
import {
  a as Le,
  i as Re,
  n as ze,
  o as Be,
  r as Ve,
  t as He,
} from "./local-generated-image-side-panel-bec035d10b44.js";
import { n as Ue, t as We } from "./image-side-panel-71c65b9e2f4b.js";
function Ge(e) {
  let t = (0, Xe.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, D.jsx)(Ie, { children: (0, D.jsx)(Ke, { ...e }) })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Ke(e) {
  let t = (0, Xe.c)(157),
    {
      image: s,
      onClose: l,
      onPreviousImage: u,
      onNextImage: d,
      onCloseAutoFocus: ne,
      getThumbnail: re,
      bottomContent: se,
      hideComposer: ce,
    } = e,
    le = ce !== void 0 && ce,
    f = ge(a),
    fe = (0, E.useId)(),
    p = s.viewerId ?? fe,
    ve = oe(xe, p),
    m = (0, E.useContext)(Pe),
    h = !le && m?.composerHost != null && !s.readOnly,
    g = (0, E.useRef)(null),
    _;
  t[0] !== m?.target || t[1] !== f
    ? ((_ = () => ({ composer: m?.target, imageContext: f.get(Ee) })),
      (t[0] = m?.target),
      (t[1] = f),
      (t[2] = _))
    : (_ = t[2]);
  let [v] = (0, E.useState)(_),
    y = te(),
    b = i(),
    x = (0, E.useRef)(!1),
    S = (0, E.useRef)(!1),
    Ce = (0, E.useRef)(null),
    C = (0, E.useRef)(null),
    [w, Ne] = (0, E.useState)(!1),
    [T, Fe] = (0, E.useState)(!1),
    Ie = (0, E.useRef)(null),
    Re = (0, E.useRef)(null),
    [ze, Be] = (0, E.useState)(0),
    Ue;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = (e) => {
        Be(r(e).height);
      }),
      (t[3] = Ue))
    : (Ue = t[3]);
  let Ge = c(Ue),
    Ke;
  t[4] === Ge
    ? (Ke = t[5])
    : ((Ke = (e) => {
        ((Re.current = e), Ge(e), Be(e?.offsetHeight ?? 0));
      }),
      (t[4] = Ge),
      (t[5] = Ke));
  let $e = me(Ke),
    [O, et] = (0, E.useState)(null),
    k = (0, E.useRef)(null),
    [A, tt] = (0, E.useState)(null),
    nt;
  t[6] !== s.generatedImages || t[7] !== s.initialImageId
    ? ((nt = s.generatedImages?.find((e) => e.id === s.initialImageId)),
      (t[6] = s.generatedImages),
      (t[7] = s.initialImageId),
      (t[8] = nt))
    : (nt = t[8]);
  let [j, rt] = (0, E.useState)(nt),
    it;
  if (t[9] !== j || t[10] !== s || t[11] !== p || t[12] !== ve) {
    let e = j == null ? void 0 : we(ve, j);
    ((it =
      e == null
        ? { ...s, viewerId: p }
        : {
            ...s,
            viewerId: p,
            alt: e.alt,
            attachmentId: ke(e.id),
            attachmentSrc: e.src,
            imageId: e.id,
            isAnimated: e.isAnimated,
            sourceImage: e.sourceImage,
            src: e.previewSrc,
            downloadSrc: e.src,
            title: e.tabTitle,
          }),
      (t[9] = j),
      (t[10] = s),
      (t[11] = p),
      (t[12] = ve),
      (t[13] = it));
  } else it = t[13];
  let M = it,
    at;
  (t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((at = []), (t[14] = at))
    : (at = t[14]),
    (0, E.useEffect)(Te, at));
  let ot, st;
  (t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ot = () => () => C.current?.abort()),
      (st = []),
      (t[15] = ot),
      (t[16] = st))
    : ((ot = t[15]), (st = t[16])),
    (0, E.useEffect)(ot, st));
  let ct;
  t[17] !== m ||
  t[18] !== s.imageEditAttribution ||
  t[19] !== s.readOnly ||
  t[20] !== s.sourceImage ||
  t[21] !== f ||
  t[22] !== h ||
  t[23] !== p
    ? ((ct = function (e) {
        if (!h || (g.current != null && m.target?.container !== g.current))
          return;
        let t = e?.sourceImage ?? s.sourceImage,
          n =
            !s.readOnly &&
            t?.status === `completed` &&
            t.src != null &&
            be(t.src) != null
              ? { image: t, attribution: s.imageEditAttribution, viewerId: p }
              : null,
          r = f.get(Ee);
        (r == null ||
          r.target?.image !== n?.image ||
          r.target?.attribution !== n?.attribution ||
          r.target?.viewerId !== n?.viewerId) &&
          f.set(Ee, {
            target: n,
            useImageEditDraft:
              r?.useImageEditDraft ??
              (s.imageEditAttribution?.editEntryPoint === `composer` ||
              n == null
                ? f.get(De)
                : !0),
          });
      }),
      (t[17] = m),
      (t[18] = s.imageEditAttribution),
      (t[19] = s.readOnly),
      (t[20] = s.sourceImage),
      (t[21] = f),
      (t[22] = h),
      (t[23] = p),
      (t[24] = ct))
    : (ct = t[24]);
  let N = ct,
    lt;
  t[25] !== re || t[26] !== l || t[27] !== b || t[28] !== M.imageId
    ? ((lt = function () {
        if (S.current) return;
        ((S.current = !0), Ce.current?.abort(), C.current?.abort());
        let e = re?.(M.imageId);
        if (e == null || !e.isConnected) {
          l();
          return;
        }
        let t = e.getBoundingClientRect(),
          n = e.ownerDocument.defaultView,
          r = Math.max(0, t.left),
          i = Math.max(0, t.top),
          a = Math.min(t.right, n?.innerWidth ?? t.right),
          o = Math.min(t.bottom, n?.innerHeight ?? t.bottom);
        if (a <= r || o <= i) {
          l();
          return;
        }
        for (let t = e.parentElement; t != null; t = t.parentElement) {
          let e = getComputedStyle(t),
            n = [`auto`, `scroll`, `hidden`, `clip`].includes(e.overflowX),
            s = [`auto`, `scroll`, `hidden`, `clip`].includes(e.overflowY);
          if (!n && !s) continue;
          let c = t.getBoundingClientRect();
          if (
            (n && ((r = Math.max(r, c.left)), (a = Math.min(a, c.right))),
            s && ((i = Math.max(i, c.top)), (o = Math.min(o, c.bottom))),
            a <= r || o <= i)
          ) {
            l();
            return;
          }
        }
        je({
          source: Ie.current,
          kind: `close`,
          reducedMotion: b,
          destination: () => e,
          update: l,
        });
      }),
      (t[25] = re),
      (t[26] = l),
      (t[27] = b),
      (t[28] = M.imageId),
      (t[29] = lt))
    : (lt = t[29]);
  let P = lt,
    ut;
  t[30] !== P || t[31] !== m?.target?.container
    ? ((ut = () => {
        let e = g.current;
        e?.isConnected && m?.target?.container === e && P();
      }),
      (t[30] = P),
      (t[31] = m?.target?.container),
      (t[32] = ut))
    : (ut = t[32]);
  let dt = me(ut),
    ft;
  t[33] !== m || t[34] !== v || t[35] !== f
    ? ((ft = (e) => {
        if (m?.target?.container !== e) return;
        let t = v.composer?.container.isConnected ? v.composer : null;
        (f.set(Ee, t == null ? null : v.imageContext), m.setTarget(t));
      }),
      (t[33] = m),
      (t[34] = v),
      (t[35] = f),
      (t[36] = ft))
    : (ft = t[36]);
  let pt = me(ft),
    mt;
  t[37] !== j ||
  t[38] !== dt ||
  t[39] !== m ||
  t[40] !== pt ||
  t[41] !== N ||
  t[42] !== h
    ? ((mt = (e) => {
        if (e != null && h)
          return (
            N(j),
            (g.current = e),
            m.setTarget({ container: e, onSubmitSuccess: dt }),
            () => {
              ((g.current = null), pt(e));
            }
          );
      }),
      (t[37] = j),
      (t[38] = dt),
      (t[39] = m),
      (t[40] = pt),
      (t[41] = N),
      (t[42] = h),
      (t[43] = mt))
    : (mt = t[43]);
  let ht = me(mt),
    gt;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((gt = function (e) {
        let t = e.target;
        if (
          !(t instanceof Element) ||
          !e.currentTarget.contains(t) ||
          t.closest(
            `button, a, input, textarea, select, [role="toolbar"], [role="menu"], [role="menuitem"], [data-annotation-control], [data-image-preview-composer], [contenteditable="true"]`,
          )
        )
          return !1;
        let n = Ie.current?.getBoundingClientRect();
        return (
          n == null ||
          e.clientX < n.left ||
          e.clientX > n.right ||
          e.clientY < n.top ||
          e.clientY > n.bottom
        );
      }),
      (t[44] = gt))
    : (gt = t[44]);
  let _t = gt,
    F;
  t[45] !== j || t[46] !== s.imageRef || t[47] !== N
    ? ((F = (e) => {
        (o(Ie, s.imageRef)(e), e != null && N(j));
      }),
      (t[45] = j),
      (t[46] = s.imageRef),
      (t[47] = N),
      (t[48] = F))
    : (F = t[48]);
  let vt = s.generatedImages == null,
    I;
  t[49] !== P || t[50] !== s.generatedImages
    ? ((I =
        s.generatedImages == null
          ? (e) => {
              e === `pending`
                ? ((C.current = new AbortController()), Fe(!0))
                : C.current?.signal.aborted === !1 &&
                  (e === `submitted` ? P() : ((C.current = null), Fe(!1)));
            }
          : void 0),
      (t[49] = P),
      (t[50] = s.generatedImages),
      (t[51] = I))
    : (I = t[51]);
  let L;
  t[52] !== s.generatedImages ||
  t[53] !== M.alt ||
  t[54] !== M.renderHeaderTitle ||
  t[55] !== M.title
    ? ((L =
        M.renderHeaderTitle ??
        (s.generatedImages == null
          ? () => (0, D.jsx)(n, { fileType: `image`, title: M.title ?? M.alt })
          : void 0)),
      (t[52] = s.generatedImages),
      (t[53] = M.alt),
      (t[54] = M.renderHeaderTitle),
      (t[55] = M.title),
      (t[56] = L))
    : (L = t[56]);
  let R;
  t[57] !== A || t[58] !== M.zoom
    ? ((R = M.zoom ?? {
        manualZoomPercent: A,
        onZoomPercentChange: tt,
        onZoomToFit: () => tt(null),
      }),
      (t[57] = A),
      (t[58] = M.zoom),
      (t[59] = R))
    : (R = t[59]);
  let z;
  t[60] !== j ||
  t[61] !== s ||
  t[62] !== w ||
  t[63] !== A ||
  t[64] !== l ||
  t[65] !== O?.isConnected ||
  t[66] !== b ||
  t[67] !== f ||
  t[68] !== M
    ? ((z = (e) => {
        if (x.current || S.current || w || C.current?.signal.aborted === !1)
          return !0;
        if (e === `resize` || e === `remove-background`) return !1;
        let t = Ie.current,
          n =
            t != null && t.naturalWidth > 0
              ? (t.getBoundingClientRect().width / t.naturalWidth) * 100
              : null,
          r = new AbortController();
        Ce.current = r;
        let i = ie(),
          a = null,
          o = !1,
          c = !1,
          ee = (0, E.createRef)(),
          u = () => {
            o &&
              a != null &&
              !r.signal.aborted &&
              ((o = !1), a.startEditing(e));
          },
          d = ye(i.promise.then(Ye), r.signal)
            .catch((e) => {
              if (!r.signal.aborted) throw e;
              return null;
            })
            .then(
              (e) => (
                c && !r.signal.aborted && (0, Qe.flushSync)(l),
                r.signal.aborted ? null : e
              ),
            );
        Ne(!0);
        let te = je({
          source: t,
          destination: () => d,
          toolbar: { source: Re.current, destination: () => ee.current },
          kind: `edit`,
          reducedMotion: b,
          signal: r.signal,
          update: () => {
            if (S.current || !O?.isConnected) {
              r.abort();
              return;
            }
            x.current = !0;
            try {
              ((c = Se(
                f,
                {
                  ...s,
                  ...M,
                  generatedImages:
                    s.generatedImages == null || j == null
                      ? s.generatedImages
                      : (0, Ze.default)([...s.generatedImages, j], `id`),
                  initialImageId: M.imageId ?? s.initialImageId,
                  initialEditTool: void 0,
                  onImageEditSubmit: s.onImageEditSubmit,
                  entrypoint: `lightbox_edit_button`,
                  title: M.title ?? M.alt,
                  initialZoomPercent: M.zoom?.manualZoomPercent ?? A ?? n,
                  openInEditor: !0,
                  imageRef: (e) => {
                    e != null && i?.resolve(e);
                  },
                  onImageError: () => {
                    (i?.resolve(null), s.onImageError?.());
                  },
                  ref: (e) => {
                    ((a = e), u());
                  },
                  toolbarRef: ee,
                },
                {
                  durableIdentity:
                    j != null &&
                    s.imageAssetResolver == null &&
                    f.value.routeKind === `local-thread`
                      ? { imageItemId: j.id, source: `generated-image` }
                      : void 0,
                  onClose: () => {
                    i != null && (r.abort(), (x.current = !1), Ne(!1));
                  },
                  onRenderError: () => {
                    i != null && !r.signal.aborted && (r.abort(), l());
                  },
                },
              )),
                c || (r.abort(), (x.current = !1), Ne(!1)));
            } catch (e) {
              let t = e;
              (r.abort(),
                (x.current = !1),
                Ne(!1),
                he.error(`Failed to open image editor`, {
                  safe: {},
                  sensitive: { error: t },
                }));
            }
          },
        });
        return (
          Promise.all([te, d]).then((e) => {
            let [, t] = e;
            ((i = null), (Ce.current = null), (o = c && t != null), u());
          }),
          !0
        );
      }),
      (t[60] = j),
      (t[61] = s),
      (t[62] = w),
      (t[63] = A),
      (t[64] = l),
      (t[65] = O?.isConnected),
      (t[66] = b),
      (t[67] = f),
      (t[68] = M),
      (t[69] = z))
    : (z = t[69]);
  let yt;
  t[70] !== P ||
  t[71] !== O ||
  t[72] !== M ||
  t[73] !== $e ||
  t[74] !== F ||
  t[75] !== vt ||
  t[76] !== I ||
  t[77] !== L ||
  t[78] !== R ||
  t[79] !== z ||
  t[80] !== ze
    ? ((yt = {
        ...M,
        toolbarRef: $e,
        toolbarDragBoundary: O,
        overlayToolbarHeight: ze,
        imageRef: F,
        hasNavigationGutters: vt,
        presentation: `overlay`,
        standalone: !0,
        onClose: P,
        onImageEditSubmitStatusChange: I,
        renderHeaderTitle: L,
        zoom: R,
        onEditToolSelected: z,
      }),
      (t[70] = P),
      (t[71] = O),
      (t[72] = M),
      (t[73] = $e),
      (t[74] = F),
      (t[75] = vt),
      (t[76] = I),
      (t[77] = L),
      (t[78] = R),
      (t[79] = z),
      (t[80] = ze),
      (t[81] = yt))
    : (yt = t[81]);
  let B = yt,
    V;
  if (s.generatedImages != null && s.initialImageId != null) {
    let e;
    t[82] !== s || t[83] !== N
      ? ((e = (e) => {
          (N(e), rt(e), s.onActiveImageChange?.(e));
        }),
        (t[82] = s),
        (t[83] = N),
        (t[84] = e))
      : (e = t[84]);
    let n;
    t[85] !== s.generatedImages ||
    t[86] !== s.imageAssetResolver ||
    t[87] !== s.initialImageId ||
    t[88] !== B ||
    t[89] !== e
      ? ((n = {
          fallbackImage: B,
          imageAssetResolver: s.imageAssetResolver,
          initialImages: s.generatedImages,
          initialImageId: s.initialImageId,
          onActiveImageChange: e,
          onViewChange: Je,
          view: `single`,
        }),
        (t[85] = s.generatedImages),
        (t[86] = s.imageAssetResolver),
        (t[87] = s.initialImageId),
        (t[88] = B),
        (t[89] = e),
        (t[90] = n))
      : (n = t[90]);
    let r = n;
    if (s.generatedImagesSource === `provided`) {
      let e;
      t[91] === s.generatedImages
        ? (e = t[92])
        : ((e = [
            {
              id: `provided-images`,
              images: s.generatedImages,
              turnStartedAtMs: null,
            },
          ]),
          (t[91] = s.generatedImages),
          (t[92] = e));
      let n;
      (t[93] !== r || t[94] !== e
        ? ((n = (0, D.jsx)(Le, {
            ...r,
            conversationId: null,
            conversationTitle: null,
            historicalGeneratedImageGroups: e,
            liveTailGeneratedImageGroup: null,
            optimisticImageEditMessageId: null,
          })),
          (t[93] = r),
          (t[94] = e),
          (t[95] = n))
        : (n = t[95]),
        (V = n));
    } else if (f.value.routeKind === `chatgpt-thread`) {
      let e;
      (t[96] === r
        ? (e = t[97])
        : ((e = (0, D.jsx)(Ve, { ...r })), (t[96] = r), (t[97] = e)),
        (V = e));
    } else {
      let e;
      (t[98] === r
        ? (e = t[99])
        : ((e = (0, D.jsx)(He, { ...r })), (t[98] = r), (t[99] = e)),
        (V = e));
    }
  } else {
    let e;
    (t[100] !== s.attachmentSrc || t[101] !== B
      ? ((e = (0, D.jsx)(We, { ...B }, s.attachmentSrc)),
        (t[100] = s.attachmentSrc),
        (t[101] = B),
        (t[102] = e))
      : (e = t[102]),
      (V = e));
  }
  let bt = M.sourceImage?.transparentBackground,
    H;
  t[103] === P
    ? (H = t[104])
    : ((H = (e) => {
        e || P();
      }),
      (t[103] = P),
      (t[104] = H));
  let U;
  t[105] === ne
    ? (U = t[106])
    : ((U = (e) => {
        x.current ? e.preventDefault() : ne?.(e);
      }),
      (t[105] = ne),
      (t[106] = U));
  let xt, St, Ct;
  t[107] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xt = (e) => {
        k.current =
          e.isPrimary && e.button === 0 && _t(e)
            ? { x: e.clientX, y: e.clientY }
            : null;
      }),
      (St = (e) => {
        let t = k.current;
        t != null &&
          Math.hypot(e.clientX - t.x, e.clientY - t.y) > 5 &&
          (k.current = null);
      }),
      (Ct = () => {
        k.current = null;
      }),
      (t[107] = xt),
      (t[108] = St),
      (t[109] = Ct))
    : ((xt = t[107]), (St = t[108]), (Ct = t[109]));
  let W;
  t[110] === P
    ? (W = t[111])
    : ((W = (e) => {
        let t = k.current != null;
        ((k.current = null),
          t && e.detail > 0 && !e.defaultPrevented && _t(e) && P());
      }),
      (t[110] = P),
      (t[111] = W));
  let G;
  t[112] !== w || t[113] !== T || t[114] !== d || t[115] !== u
    ? ((G = (e) => {
        if (
          x.current ||
          w ||
          T ||
          e.defaultPrevented ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey ||
          e.nativeEvent.isComposing ||
          !Me(e.target) ||
          (e.target instanceof Element && e.target.closest(`[role="toolbar"]`))
        )
          return;
        let t;
        (e.key === `ArrowLeft` ? (t = u) : e.key === `ArrowRight` && (t = d),
          t != null && (e.preventDefault(), tt(null), t()));
      }),
      (t[112] = w),
      (t[113] = T),
      (t[114] = d),
      (t[115] = u),
      (t[116] = G))
    : (G = t[116]);
  let K;
  t[117] !== U || t[118] !== W || t[119] !== G
    ? ((K = {
        "aria-describedby": void 0,
        onCloseAutoFocus: U,
        onInteractOutside: qe,
        onPointerDownCapture: xt,
        onPointerMoveCapture: St,
        onPointerCancelCapture: Ct,
        onClick: W,
        onKeyDown: G,
      }),
      (t[117] = U),
      (t[118] = W),
      (t[119] = G),
      (t[120] = K))
    : (K = t[120]);
  let wt;
  t[121] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wt = (0, D.jsx)(ue, {
        className: `sr-only`,
        children: (0, D.jsx)(ee, {
          id: `imagePreviewDialog.label`,
          defaultMessage: `Image preview`,
          description: `Accessible label for the image preview dialog`,
        }),
      })),
      (t[121] = wt))
    : (wt = t[121]);
  let q;
  t[122] !== s.generatedImages ||
  t[123] !== y ||
  t[124] !== w ||
  t[125] !== T ||
  t[126] !== u
    ? ((q =
        s.generatedImages == null
          ? (0, D.jsx)(`div`, {
              className: `pointer-events-none relative z-30 flex w-18 shrink-0 items-center justify-center`,
              children:
                u == null
                  ? null
                  : (0, D.jsx)(de, {
                      className: `pointer-events-auto`,
                      disabled: w || T,
                      uniform: !0,
                      "aria-label": y.formatMessage({
                        id: `imagePreviewDialog.previousImage`,
                        defaultMessage: `Previous image`,
                        description: `Button to show the previous image in the image preview gallery`,
                      }),
                      onClick: () => {
                        (tt(null), u());
                      },
                      children: (0, D.jsx)(_e, {}),
                    }),
            })
          : null),
      (t[122] = s.generatedImages),
      (t[123] = y),
      (t[124] = w),
      (t[125] = T),
      (t[126] = u),
      (t[127] = q))
    : (q = t[127]);
  let Tt = w || T,
    J;
  t[128] !== V || t[129] !== Tt
    ? ((J = (0, D.jsx)(`div`, {
        ref: et,
        className: `@container relative min-h-0 min-w-0 flex-1`,
        inert: Tt,
        children: V,
      })),
      (t[128] = V),
      (t[129] = Tt),
      (t[130] = J))
    : (J = t[130]);
  let Y;
  t[131] !== s.generatedImages ||
  t[132] !== y ||
  t[133] !== w ||
  t[134] !== T ||
  t[135] !== d
    ? ((Y =
        s.generatedImages == null
          ? (0, D.jsx)(`div`, {
              className: `pointer-events-none relative z-30 flex w-18 shrink-0 items-center justify-center`,
              children:
                d == null
                  ? null
                  : (0, D.jsx)(de, {
                      className: `pointer-events-auto`,
                      disabled: w || T,
                      uniform: !0,
                      "aria-label": y.formatMessage({
                        id: `imagePreviewDialog.nextImage`,
                        defaultMessage: `Next image`,
                        description: `Button to show the next image in the image preview gallery`,
                      }),
                      onClick: () => {
                        (tt(null), d());
                      },
                      children: (0, D.jsx)(pe, {}),
                    }),
            })
          : null),
      (t[131] = s.generatedImages),
      (t[132] = y),
      (t[133] = w),
      (t[134] = T),
      (t[135] = d),
      (t[136] = Y))
    : (Y = t[136]);
  let X;
  t[137] !== q || t[138] !== J || t[139] !== Y
    ? ((X = (0, D.jsxs)(`div`, {
        className: `flex min-h-0 flex-1`,
        children: [q, J, Y],
      })),
      (t[137] = q),
      (t[138] = J),
      (t[139] = Y),
      (t[140] = X))
    : (X = t[140]);
  let Z;
  t[141] === se
    ? (Z = t[142])
    : ((Z =
        se == null
          ? null
          : (0, D.jsx)(`div`, {
              className: `flex min-w-0 shrink-0 items-center justify-center gap-3 p-4 text-sm`,
              children: se,
            })),
      (t[141] = se),
      (t[142] = Z));
  let Q;
  t[143] !== ht || t[144] !== w || t[145] !== T || t[146] !== h
    ? ((Q = h
        ? (0, D.jsx)(`div`, {
            className: `shrink-0 px-6 py-6`,
            "data-image-preview-composer": !0,
            inert: w || T,
            children: (0, D.jsx)(`div`, { ref: ht, className: Oe }),
          })
        : null),
      (t[143] = ht),
      (t[144] = w),
      (t[145] = T),
      (t[146] = h),
      (t[147] = Q))
    : (Q = t[147]);
  let $;
  t[148] !== X || t[149] !== Z || t[150] !== Q
    ? (($ = (0, D.jsxs)(`div`, {
        className: `relative flex h-full min-h-0 flex-col`,
        children: [X, Z, Q],
      })),
      (t[148] = X),
      (t[149] = Z),
      (t[150] = Q),
      (t[151] = $))
    : ($ = t[151]);
  let Et;
  return (
    t[152] !== bt || t[153] !== H || t[154] !== K || t[155] !== $
      ? ((Et = (0, D.jsxs)(ae, {
          open: !0,
          variant: `image`,
          transparentImage: bt,
          showDialogClose: !1,
          viewportSized: !0,
          overlayClassName: Ae.backdrop,
          contentClassName: Ae.chrome,
          onOpenChange: H,
          contentProps: K,
          children: [wt, $],
        })),
        (t[152] = bt),
        (t[153] = H),
        (t[154] = K),
        (t[155] = $),
        (t[156] = Et))
      : (Et = t[156]),
    Et
  );
}
function qe(e) {
  return e.preventDefault();
}
function Je() {}
async function Ye(e) {
  if (e != null)
    try {
      await e.decode();
    } catch {}
  return e;
}
var Xe, Ze, E, Qe, D;
function $e() {
  return ($e = e(() => {
    ((Xe = ve()),
      (Ze = t(p(), 1)),
      fe(),
      h(),
      y(),
      (E = le()),
      (Qe = d()),
      l(),
      Ce(),
      Re(),
      m(),
      g(),
      _(),
      w(),
      Be(),
      Ue(),
      ze(),
      re(),
      u(),
      Ne(),
      ce(),
      ne(),
      se(),
      s(),
      T(),
      Fe(),
      b(),
      S(),
      C(),
      x(),
      v(),
      (D = f()));
  }))();
}
$e();
export { Ge as ImagePreviewOverlay };
//# sourceMappingURL=overlay-94be8b51ad78.js.map
