import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Ev as n,
  HMt as r,
  Oin as i,
  P$ as a,
  Rin as o,
  YMt as s,
  cfn as c,
  eln as l,
  f7t as u,
  m7t as d,
  nx as f,
  ox as p,
  sfn as m,
  y7t as ee,
} from "./app-shared-122c56612a72.js";
import {
  GPn as te,
  Gin as ne,
  HPn as re,
  Sin as ie,
  Uin as h,
  Wan as g,
  Win as _,
  _L as ae,
  er as oe,
  fGt as se,
  gL as ce,
  iFn as v,
  mGt as y,
  mL as le,
  pGt as b,
  tr as x,
  xan as ue,
  xin as S,
} from "./app-initial-69cd8dbddec5.js";
import { n as C, t as w } from "./generated-image-source-3981c1fd9c6a.js";
import {
  a as de,
  i as T,
  n as E,
  o as fe,
  r as pe,
  t as me,
} from "./local-generated-image-side-panel-bec035d10b44.js";
import { n as he, t as ge } from "./image-side-panel-71c65b9e2f4b.js";
function D(e) {
  let n = (0, ve.c)(119),
    {
      ref: r,
      alt: i,
      attachmentId: a,
      attachmentSrc: c,
      chatGptConversationId: l,
      downloadAriaLabel: u,
      downloadSrc: m,
      durableIdentity: ne,
      generatedImages: g,
      generatedImagesSource: ae,
      imageRef: v,
      toolbarRef: y,
      imageSourceContext: b,
      transferState: x,
      imageSource: S,
      imageEditAttribution: C,
      imageAssetResolver: w,
      initialImageId: T,
      viewerId: E,
      initialEditTool: fe,
      isActive: he,
      liveTailImagePolicy: D,
      onImageEditSubmit: A,
      onImageError: ye,
      onDownloadClick: be,
      onDownloaded: xe,
      onPanoramaInteraction: Se,
      onActiveImageChange: Ce,
      renderHeaderActions: we,
      renderHeaderMenuActions: Te,
      onGeneratedImageSelection: Ee,
      readOnly: De,
      referrerPolicy: Oe,
      renderSlots: j,
      setTabState: M,
      sourceImage: ke,
      sourceConversationId: Ae,
      src: N,
      tabId: P,
      tabState: F,
      title: je,
    } = e,
    Me = ae === void 0 ? `conversation` : ae,
    I = d(t),
    Ne = o(),
    L;
  n[0] !== I || n[1] !== P
    ? ((L = _(I, P)), (n[0] = I), (n[1] = P), (n[2] = L))
    : (L = n[2]);
  let R = L,
    Pe = ee((R === `right` && te) || (R === `bottom` && re)),
    Fe = ne == null || !he || !Pe || N.length === 0,
    z;
  (n[3] === Fe
    ? (z = n[4])
    : ((z = { disableExposureLog: Fe }), (n[3] = Fe), (n[4] = z)),
    s(`2983946247`, z).get(`image_overlay_enabled`, !1));
  let B, V;
  (n[5] !== R || n[6] !== I || n[7] !== P
    ? ((B = () => {}),
      (V = [R, I, P]),
      (n[5] = R),
      (n[6] = I),
      (n[7] = P),
      (n[8] = B),
      (n[9] = V))
    : ((B = n[8]), (V = n[9])),
    (0, O.useEffect)(B, V));
  let [Ie, Le] = (0, O.useState)(fe),
    H;
  (n[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = () => ({ startEditing: Le })), (n[10] = H))
    : (H = n[10]),
    (0, O.useImperativeHandle)(r, H));
  let U;
  n[11] === M
    ? (U = n[12])
    : ((U = (e) => {
        M((t) => ({ ...t, manualZoomPercent: e }));
      }),
      (n[11] = M),
      (n[12] = U));
  let W = U,
    Re = (F.activeImageId ?? T) === T ? Ie : void 0,
    G;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = () => Le(void 0)), (n[13] = G))
    : (G = n[13]);
  let K;
  n[14] !== Ne || n[15] !== R || n[16] !== I || n[17] !== P
    ? ((K =
        R != null && h(R).singleTab
          ? (0, k.jsxs)(p, {
              variant: `window`,
              label: Ne.formatMessage({
                id: `imagePreview.windowControls`,
                defaultMessage: `Viewer controls`,
                description: `Accessible label for expanding and closing the image viewer`,
              }),
              children: [
                (0, k.jsx)(se, { appearance: `viewer` }),
                (0, k.jsx)(f, { onClick: () => h(R).closeTab(I, P) }),
              ],
            })
          : null),
      (n[14] = Ne),
      (n[15] = R),
      (n[16] = I),
      (n[17] = P),
      (n[18] = K))
    : (K = n[18]);
  let q;
  n[19] !== i ||
  n[20] !== a ||
  n[21] !== c ||
  n[22] !== l ||
  n[23] !== u ||
  n[24] !== m ||
  n[25] !== w ||
  n[26] !== C ||
  n[27] !== v ||
  n[28] !== S ||
  n[29] !== T ||
  n[30] !== be ||
  n[31] !== xe ||
  n[32] !== A ||
  n[33] !== ye ||
  n[34] !== Se ||
  n[35] !== De ||
  n[36] !== Oe ||
  n[37] !== we ||
  n[38] !== Te ||
  n[39] !== Ae ||
  n[40] !== ke ||
  n[41] !== N ||
  n[42] !== K ||
  n[43] !== Re ||
  n[44] !== P ||
  n[45] !== je ||
  n[46] !== y ||
  n[47] !== E
    ? ((q = {
        viewerId: E,
        alt: i,
        attachmentId: a,
        attachmentSrc: c,
        chatGptConversationId: l,
        downloadAriaLabel: u,
        downloadSrc: m,
        imageId: T,
        imageAssetResolver: w,
        imageRef: v,
        toolbarRef: y,
        initialEditTool: Re,
        onInitialEditToolApplied: G,
        imageSource: S,
        imageEditAttribution: C,
        onImageEditSubmit: A,
        onImageError: ye,
        onDownloadClick: be,
        onDownloaded: xe,
        onPanoramaInteraction: Se,
        renderHeaderActions: we,
        renderHeaderMenuActions: Te,
        readOnly: De,
        referrerPolicy: Oe,
        sourceImage: ke,
        sourceConversationId: Ae,
        src: N,
        tabId: P,
        title: je,
        headerWindowControls: K,
      }),
      (n[19] = i),
      (n[20] = a),
      (n[21] = c),
      (n[22] = l),
      (n[23] = u),
      (n[24] = m),
      (n[25] = w),
      (n[26] = C),
      (n[27] = v),
      (n[28] = S),
      (n[29] = T),
      (n[30] = be),
      (n[31] = xe),
      (n[32] = A),
      (n[33] = ye),
      (n[34] = Se),
      (n[35] = De),
      (n[36] = Oe),
      (n[37] = we),
      (n[38] = Te),
      (n[39] = Ae),
      (n[40] = ke),
      (n[41] = N),
      (n[42] = K),
      (n[43] = Re),
      (n[44] = P),
      (n[45] = je),
      (n[46] = y),
      (n[47] = E),
      (n[48] = q))
    : (q = n[48]);
  let J = q;
  if (g != null && T != null) {
    let e = F.manualZoomPercent ?? null,
      t;
    n[49] === W ? (t = n[50]) : ((t = () => W(null)), (n[49] = W), (n[50] = t));
    let r;
    n[51] !== W || n[52] !== e || n[53] !== t
      ? ((r = { manualZoomPercent: e, onZoomPercentChange: W, onZoomToFit: t }),
        (n[51] = W),
        (n[52] = e),
        (n[53] = t),
        (n[54] = r))
      : (r = n[54]);
    let i;
    n[55] !== J || n[56] !== r
      ? ((i = { ...J, zoom: r }), (n[55] = J), (n[56] = r), (n[57] = i))
      : (i = n[57]);
    let a = F.activeImageId ?? T,
      o;
    n[58] !== T || n[59] !== Ce || n[60] !== I || n[61] !== M || n[62] !== P
      ? ((o = (e) => {
          (e.id !== T && Le(void 0),
            Ce?.(e),
            M((t) =>
              t.activeImageId === e.id ? t : { ...t, activeImageId: e.id },
            ));
          let t = h(_(I, P) ?? `right`),
            n = I.get(t.tabById$, P),
            r =
              n?.durableRoute?.kind === `image-preview` &&
              n.durableRoute.payloadVersion === 1
                ? ce.safeParse(n.durableRoute.params)
                : null;
          t.updateTab(I, P, {
            ...(r?.success === !0 && r.data.source === `generated-image`
              ? {
                  durableRoute: le({
                    imageItemId: e.id,
                    source: `generated-image`,
                  }),
                }
              : {}),
            title: e.tabTitle,
            tooltip: e.tabTitle,
          });
        }),
        (n[58] = T),
        (n[59] = Ce),
        (n[60] = I),
        (n[61] = M),
        (n[62] = P),
        (n[63] = o))
      : (o = n[63]);
    let s;
    n[64] !== I || n[65] !== M || n[66] !== P
      ? ((s = (e) => {
          (e === `playground` && _(I, P) === `right` && ue(I, !0),
            M((t) => (t.view === e ? t : { ...t, view: e })));
        }),
        (n[64] = I),
        (n[65] = M),
        (n[66] = P),
        (n[67] = s))
      : (s = n[67]);
    let c;
    n[68] !== g ||
    n[69] !== w ||
    n[70] !== Ee ||
    n[71] !== i ||
    n[72] !== a ||
    n[73] !== o ||
    n[74] !== s ||
    n[75] !== F.view
      ? ((c = {
          fallbackImage: i,
          imageAssetResolver: w,
          initialImageId: a,
          initialImages: g,
          onGeneratedImageSelection: Ee,
          view: F.view,
          onActiveImageChange: o,
          onViewChange: s,
        }),
        (n[68] = g),
        (n[69] = w),
        (n[70] = Ee),
        (n[71] = i),
        (n[72] = a),
        (n[73] = o),
        (n[74] = s),
        (n[75] = F.view),
        (n[76] = c))
      : (c = n[76]);
    let l = c;
    if (Me === `provided`) {
      let e;
      if (n[77] !== l || n[78] !== g || n[79] !== j) {
        let t;
        n[81] === g
          ? (t = n[82])
          : ((t = [
              { id: `provided-images`, images: g, turnStartedAtMs: null },
            ]),
            (n[81] = g),
            (n[82] = t));
        let r;
        (n[83] !== l || n[84] !== t
          ? ((r = (0, k.jsx)(de, {
              ...l,
              conversationId: null,
              conversationTitle: null,
              historicalGeneratedImageGroups: t,
              liveTailGeneratedImageGroup: null,
              optimisticImageEditMessageId: null,
            })),
            (n[83] = l),
            (n[84] = t),
            (n[85] = r))
          : (r = n[85]),
          (e = j({ headerRows: [], content: r })),
          (n[77] = l),
          (n[78] = g),
          (n[79] = j),
          (n[80] = e));
      } else e = n[80];
      return e;
    }
    let u;
    if (
      n[86] !== l ||
      n[87] !== D ||
      n[88] !== j ||
      n[89] !== I.value.routeKind
    ) {
      let e;
      (n[91] !== l || n[92] !== D || n[93] !== I.value.routeKind
        ? ((e =
            I.value.routeKind === `chatgpt-thread`
              ? (0, k.jsx)(pe, { ...l })
              : (0, k.jsx)(me, {
                  ...l,
                  restrictLiveTailToInitialImages: D === `initial-only`,
                })),
          (n[91] = l),
          (n[92] = D),
          (n[93] = I.value.routeKind),
          (n[94] = e))
        : (e = n[94]),
        (u = j({ headerRows: [], content: e })),
        (n[86] = l),
        (n[87] = D),
        (n[88] = j),
        (n[89] = I.value.routeKind),
        (n[90] = u));
    } else u = n[90];
    return u;
  }
  let ze = F.manualZoomPercent ?? null,
    Y;
  n[95] === W ? (Y = n[96]) : ((Y = () => W(null)), (n[95] = W), (n[96] = Y));
  let X;
  n[97] !== W || n[98] !== ze || n[99] !== Y
    ? ((X = { manualZoomPercent: ze, onZoomPercentChange: W, onZoomToFit: Y }),
      (n[97] = W),
      (n[98] = ze),
      (n[99] = Y),
      (n[100] = X))
    : (X = n[100]);
  let Z = X,
    Be;
  n[101] !== I || n[102] !== P
    ? ((Be = () => {
        let e = _(I, P);
        e != null && (h(e).closeTab(I, P), ie(I));
      }),
      (n[101] = I),
      (n[102] = P),
      (n[103] = Be))
    : (Be = n[103]);
  let Q = Be,
    $;
  if (
    n[104] !== J ||
    n[105] !== b ||
    n[106] !== Q ||
    n[107] !== j ||
    n[108] !== x ||
    n[109] !== Z
  ) {
    let e;
    n[111] !== J || n[112] !== b || n[113] !== Q || n[114] !== Z
      ? ((e =
          b == null
            ? (0, k.jsx)(ge, { ...J, onImageEditSubmitted: Q, zoom: Z })
            : (0, k.jsx)(_e, {
                ...J,
                conversationId: b.conversationId,
                hostId: b.hostId,
                onImageEditSubmitted: Q,
                zoom: Z,
              })),
        (n[111] = J),
        (n[112] = b),
        (n[113] = Q),
        (n[114] = Z),
        (n[115] = e))
      : (e = n[115]);
    let t;
    (n[116] !== e || n[117] !== x
      ? ((t = (0, k.jsx)(oe, { value: x, children: e })),
        (n[116] = e),
        (n[117] = x),
        (n[118] = t))
      : (t = n[118]),
      ($ = j({ headerRows: [], content: t })),
      (n[104] = J),
      (n[105] = b),
      (n[106] = Q),
      (n[107] = j),
      (n[108] = x),
      (n[109] = Z),
      (n[110] = $));
  } else $ = n[110];
  return $;
}
function _e(e) {
  let t = (0, ve.c)(16),
    n,
    r,
    i,
    a,
    o,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]))
    : (({
        attachmentSrc: n,
        conversationId: r,
        downloadSrc: i,
        hostId: a,
        src: s,
        ...o
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s));
  let c;
  t[7] !== n || t[8] !== r || t[9] !== a
    ? ((c = {
        conversationId: r,
        hostId: a,
        shouldLoadFileDataUrl: !1,
        src: n,
      }),
      (t[7] = n),
      (t[8] = r),
      (t[9] = a),
      (t[10] = c))
    : (c = t[10]);
  let { downloadSrc: l, previewSrc: u } = C(c),
    d = l ?? i ?? u ?? s,
    f = u ?? s,
    p;
  return (
    t[11] !== n || t[12] !== o || t[13] !== d || t[14] !== f
      ? ((p = (0, k.jsx)(ge, {
          ...o,
          attachmentSrc: n,
          downloadSrc: d,
          src: f,
        })),
        (t[11] = n),
        (t[12] = o),
        (t[13] = d),
        (t[14] = f),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
var ve, O, k;
function A() {
  return (A = e(() => {
    ((ve = m()),
      u(),
      (O = c()),
      i(),
      g(),
      y(),
      b(),
      v(),
      T(),
      fe(),
      w(),
      he(),
      E(),
      ae(),
      x(),
      a(),
      r(),
      ne(),
      S(),
      n(),
      (k = l()));
  }))();
}
A();
export { D as ImagePreviewPanel };
//# sourceMappingURL=tab-content-f197aceaa5c3.js.map
