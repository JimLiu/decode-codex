import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Cen as n,
  D$ as r,
  G7 as i,
  Hcn as a,
  Hpt as o,
  Lun as s,
  ME as c,
  Oin as l,
  P$ as u,
  PE as d,
  Q3 as f,
  Rin as p,
  Sen as m,
  Ucn as h,
  Ux as g,
  Vpt as _,
  Wx as v,
  Zft as y,
  _7t as b,
  aS as x,
  bE as S,
  cfn as C,
  cft as w,
  dE as ee,
  eln as T,
  f7t as E,
  gtt as D,
  htt as O,
  ikt as k,
  lkt as A,
  m7t as te,
  mkt as ne,
  ntt as j,
  oS as M,
  pE as re,
  pkt as N,
  r3 as ie,
  rS as ae,
  s8 as P,
  sfn as F,
  t3 as oe,
  tS as se,
  vtt as I,
  xE as ce,
  y7t as le,
} from "./app-shared-122c56612a72.js";
import {
  BEn as L,
  Gin as ue,
  I as R,
  LEn as de,
  P as z,
  TQt as fe,
  Ucn as pe,
  Uin as me,
  VDt as he,
  Win as ge,
  X as _e,
  Y as B,
  Yln as V,
  Z as H,
  ZDt as U,
  _Ln as W,
  _r as ve,
  bcn as ye,
  pr as G,
  qln as be,
  vLn as xe,
  zQt as Se,
} from "./app-initial-69cd8dbddec5.js";
import { Am as K, jm as q } from "./app-primary-1a9a7a89414a.js";
import { n as J, t as Ce } from "./image-edit-toolbar-2aedf6299baf.js";
import { n as Y, t as we } from "./image-edit-size-control-b54bdd4011cc.js";
import {
  d as Te,
  i as X,
  l as Ee,
  n as Z,
  o as De,
  p as Oe,
  t as ke,
} from "./sketch-df4e03bdab5b.js";
import { n as Ae, r as je } from "./composer-host-50bf2934259e.js";
import {
  a as Me,
  c as Ne,
  i as Pe,
  l as Fe,
  o as Ie,
  r as Le,
  s as Re,
  u as ze,
} from "./editor-97e9447576d2.js";
import { i as Be, r as Ve } from "./export-dd506ade9d99.js";
function He(e) {
  let t = (0, We.c)(50),
    {
      alt: n,
      src: i,
      sourceImage: a,
      imageEditAttribution: o,
      sourceConversationId: s,
      prepareNativeMarkup: c,
      conversationId: l,
      tabId: u,
      document: d,
      imageSize: f,
      isReady: p,
      readDocument: m,
      onDiscard: h,
      onAccepted: g,
    } = e,
    v = te(r),
    [b] = (0, Ke.useState)(Ue),
    [x, S] = (0, Ke.useState)(),
    C = (0, Ke.useRef)(null),
    w;
  t[0] === h
    ? (w = t[1])
    : ((w = () => {
        (C.current?.abort(), h());
      }),
      (t[0] = h),
      (t[1] = w));
  let ee = (0, Ke.useEffectEvent)(w),
    T = (0, Ke.useEffectEvent)(g),
    E = (0, Ke.useEffectEvent)(m),
    D;
  t[2] === f
    ? (D = t[3])
    : ((D = f == null ? null : Ve(f)), (t[2] = f), (t[3] = D));
  let O = D,
    ne,
    j;
  (t[4] !== v || t[5] !== b
    ? ((ne = () => {
        let e = v.get(G);
        return () => {
          (C.current?.abort(), v.get(q)?.sessionId === b && v.set(q, null));
          let t = v.get(G);
          t?.markup?.sessionId === b &&
            v.set(
              G,
              e?.markup == null
                ? e
                : { attachment: t.attachment, tabId: t.tabId },
            );
        };
      }),
      (j = [v, b]),
      (t[4] = v),
      (t[5] = b),
      (t[6] = ne),
      (t[7] = j))
    : ((ne = t[6]), (j = t[7])),
    (0, Ke.useEffect)(ne, j));
  let M;
  t[8] !== T ||
  t[9] !== n ||
  t[10] !== l ||
  t[11] !== ee ||
  t[12] !== d ||
  t[13] !== o ||
  t[14] !== f?.height ||
  t[15] !== f?.width ||
  t[16] !== p ||
  t[17] !== x ||
  t[18] !== c ||
  t[19] !== E ||
  t[20] !== v ||
  t[21] !== b ||
  t[22] !== s ||
  t[23] !== a ||
  t[24] !== i ||
  t[25] !== u
    ? ((M = () => {
        p || C.current?.abort();
        let e = de(a?.src ?? ``),
          t = v.get(y),
          r = v.get(k),
          m = v.get(A),
          h,
          g,
          S,
          w = () => (
            (C.current == null || C.current.signal.aborted) &&
              (C.current = new AbortController()),
            (g = void 0),
            (S = o == null ? void 0 : { ...o }),
            u != null &&
              ge(v, u) === `right` &&
              (g = v.get(xe)
                ? he.CHATGPT_IMAGEGEN_EDITOR_SURFACE_FULLSCREEN
                : he.CHATGPT_IMAGEGEN_EDITOR_SURFACE_SIDE_BY_SIDE),
            (h = C.current.signal),
            h
          ),
          D = () => {
            let e = c == null ? v.get(G)?.markup : v.get(q);
            return (
              e?.sessionId === b &&
              !h?.aborted &&
              (0, Ge.default)(e.document, d) &&
              (0, Ge.default)(E(), d) &&
              e.isReady &&
              (c != null ||
                (v.get(y) === t &&
                  v.get(k) === r &&
                  v.get(A) === m &&
                  v.get(N)))
            );
          };
        if (c != null) {
          if (u == null) return;
          v.set(q, {
            sessionId: b,
            tabId: u,
            name: n,
            previewSrc: i,
            overlaySrc: x,
            document: d,
            isReady: p,
            beginSubmission: w,
            prepare: (e) => c(d, e),
            isCurrent: D,
            onDiscard: ee,
            onAccepted: T,
          });
          return;
        }
        a != null &&
          l != null &&
          v.set(G, {
            attachment: {
              id: e ?? a.id,
              name: n,
              mimeType: `image/png`,
              width: a.width ?? f?.width,
              height: a.height ?? f?.height,
              size: a.sizeBytes ?? void 0,
            },
            tabId: u ?? null,
            markup: {
              sessionId: b,
              document: d,
              isReady: p,
              previewSrc: i,
              overlaySrc: x,
              beginSubmission: w,
              prepare: (e, t) =>
                R(v, {
                  conversationId: _(l),
                  sourceConversationId: s,
                  image: a,
                  document: d,
                  prompt: e,
                  signal: t,
                }),
              isCurrent: D,
              onDiscard: ee,
              onAccepted: () => {
                (_e(v, l, a, {
                  editMode: `markup`,
                  document: d,
                  surface: g,
                  attribution: S,
                }),
                  T());
              },
            },
          });
      }),
      (t[8] = T),
      (t[9] = n),
      (t[10] = l),
      (t[11] = ee),
      (t[12] = d),
      (t[13] = o),
      (t[14] = f?.height),
      (t[15] = f?.width),
      (t[16] = p),
      (t[17] = x),
      (t[18] = c),
      (t[19] = E),
      (t[20] = v),
      (t[21] = b),
      (t[22] = s),
      (t[23] = a),
      (t[24] = i),
      (t[25] = u),
      (t[26] = M))
    : (M = t[26]);
  let re;
  (t[27] !== n ||
  t[28] !== l ||
  t[29] !== d ||
  t[30] !== o ||
  t[31] !== f ||
  t[32] !== p ||
  t[33] !== x ||
  t[34] !== c ||
  t[35] !== v ||
  t[36] !== b ||
  t[37] !== s ||
  t[38] !== a ||
  t[39] !== i ||
  t[40] !== u
    ? ((re = [n, l, f, o, x, v, b, d, p, a, s, c, i, u]),
      (t[27] = n),
      (t[28] = l),
      (t[29] = d),
      (t[30] = o),
      (t[31] = f),
      (t[32] = p),
      (t[33] = x),
      (t[34] = c),
      (t[35] = v),
      (t[36] = b),
      (t[37] = s),
      (t[38] = a),
      (t[39] = i),
      (t[40] = u),
      (t[41] = re))
    : (re = t[41]),
    (0, Ke.useEffect)(M, re));
  let ie, ae;
  (t[42] !== d || t[43] !== p || t[44] !== O
    ? ((ie = () => {
        if (O == null || !p) return;
        let e = !1,
          t = window.setTimeout(() => {
            X(d, {
              outputBounds: { x: 0, y: 0, ...O },
              scale: 0.25,
              maxDimension: 256,
              maxPixelCount: 65536,
              padding: 0,
              mimeType: `image/png`,
            }).then(
              (t) => {
                e ||
                  S(
                    t.kind === `success` ? URL.createObjectURL(t.blob) : void 0,
                  );
              },
              () => {
                e || S(void 0);
              },
            );
          }, 150);
        return () => {
          ((e = !0), window.clearTimeout(t));
        };
      }),
      (ae = [d, p, O]),
      (t[42] = d),
      (t[43] = p),
      (t[44] = O),
      (t[45] = ie),
      (t[46] = ae))
    : ((ie = t[45]), (ae = t[46])),
    (0, Ke.useEffect)(ie, ae));
  let P, F;
  return (
    t[47] === x
      ? ((P = t[48]), (F = t[49]))
      : ((F = () => () => {
          x != null && URL.revokeObjectURL(x);
        }),
        (P = [x]),
        (t[47] = x),
        (t[48] = P),
        (t[49] = F)),
    (0, Ke.useEffect)(F, P),
    null
  );
}
function Ue() {
  return n();
}
var We, Ge, Ke;
function qe() {
  return (qe = e(() => {
    ((We = F()),
      U(),
      ke(),
      (Ge = t(s(), 1)),
      E(),
      L(),
      (Ke = C()),
      m(),
      W(),
      ne(),
      o(),
      w(),
      z(),
      ve(),
      B(),
      K(),
      u(),
      ue(),
      Be());
  }))();
}
function Je(e) {
  let t = (0, Qe.c)(83),
    {
      editor: n,
      clipboardScope: r,
      surfaceSize: i,
      sizeControlContainer: o,
      viewport: s,
      disabled: l,
      draft: u,
      onDraftChange: d,
      onBeforeInteraction: m,
      onSaveComment: h,
      onEditComment: g,
    } = e,
    _ = p(),
    y = re(),
    b = Ee(n),
    x = (0, $e.useRef)(null),
    S = (0, $e.useRef)(null),
    C = (0, $e.useRef)(null),
    [w, ee] = v(),
    [T, E] = v(),
    [O, k] = (0, $e.useState)(null),
    A = s.imageRect.width / i.width,
    te,
    ne;
  if (
    t[0] !== l ||
    t[1] !== u ||
    t[2] !== O ||
    t[3] !== b.activeTool ||
    t[4] !== b.effectiveDocument ||
    t[5] !== b.hasActiveGesture
  ) {
    let e = Te(b.effectiveDocument),
      n;
    (t[8] === u?.id
      ? (n = t[9])
      : ((n = (e) => e.id === u?.id), (t[8] = u?.id), (t[9] = n)),
      (te = e.find(n)),
      (ne =
        !l &&
        !b.hasActiveGesture &&
        (b.activeTool === `select` || b.activeTool === `comment`) &&
        u == null
          ? e.find((e) => e.id === O)
          : void 0),
      (t[0] = l),
      (t[1] = u),
      (t[2] = O),
      (t[3] = b.activeTool),
      (t[4] = b.effectiveDocument),
      (t[5] = b.hasActiveGesture),
      (t[6] = te),
      (t[7] = ne));
  } else ((te = t[6]), (ne = t[7]));
  let M = ne,
    N = te?.bounds ?? u?.bounds ?? M?.bounds,
    ie;
  t[10] !== N || t[11] !== A
    ? ((ie = N == null || A <= 0 ? null : Oe(N, A)),
      (t[10] = N),
      (t[11] = A),
      (t[12] = ie))
    : (ie = t[12]);
  let ae = ie,
    P = ee.width ?? 0,
    F = ee.height ?? 0,
    oe = Math.max(0, Math.min(P - 24, s.imageRect.left + (ae?.x ?? 0) * A)),
    se = oe + (ae?.width ?? 0) * A,
    I = Math.max(0, P - 8 - se - 6),
    ce = Math.max(0, oe - 6 - 8),
    le = (u == null ? 268 : 309) * y,
    L = Math.max(ce, I) < le,
    ue = I < le && ce > I,
    R = Math.min(le, L ? Math.max(0, P - 16) : ue ? ce : I),
    de = (E.height ?? 40) * y,
    z = s.imageRect.top + (ae?.y ?? 0) * A,
    fe = (ae?.height ?? 0) * A,
    pe = z + fe + 10,
    me = pe + de <= F ? pe : z - de - 10,
    he = Math.max(0, Math.min(L ? me : z + (fe - de) / 2, F - de)),
    ge = ue ? oe - 6 - R : se + 6,
    _e;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = () => {
        let e = x.current,
          t = e?.ownerDocument.activeElement;
        (t === e?.ownerDocument.body ||
          (t != null &&
            (S.current?.contains(t) ||
              e?.querySelector(`[data-annotation-control]`)?.contains(t)))) &&
          e
            ?.querySelector(`[role="application"]`)
            ?.focus({ preventScroll: !0 });
      }),
      (t[13] = _e))
    : (_e = t[13]);
  let B = _e,
    V;
  t[14] === d
    ? (V = t[15])
    : ((V = () => {
        (B(), d(null), k(null));
      }),
      (t[14] = d),
      (t[15] = V));
  let H = V,
    U;
  t[16] === w
    ? (U = t[17])
    : ((U = (e) => {
        ((x.current = e), w(e));
      }),
      (t[16] = w),
      (t[17] = U));
  let W;
  t[18] !== H || t[19] !== u || t[20] !== n
    ? ((W = (e) => {
        ((e.key === `Enter` || (e.key === `Escape` && e.defaultPrevented)) &&
          e.stopPropagation(),
          u?.id != null &&
            !n.getSnapshot().document.objects.some((e) => e.id === u.id) &&
            H());
      }),
      (t[18] = H),
      (t[19] = u),
      (t[20] = n),
      (t[21] = W))
    : (W = t[21]);
  let ve;
  t[22] === _
    ? (ve = t[23])
    : ((ve = _.formatMessage({
        id: `imageMarkup.canvas`,
        defaultMessage: `Draw on image`,
        description: `Accessible label for the interactive image markup canvas, where users draw, place shapes, and add comment pins`,
      })),
      (t[22] = _),
      (t[23] = ve));
  let ye = l || s.isInteracting,
    G = s.fitImageRect.width / i.width,
    xe;
  t[24] !== A ||
  t[25] !== G ||
  t[26] !== s.imageRect.left ||
  t[27] !== s.imageRect.top
    ? ((xe = {
        scale: A,
        fitScale: G,
        offsetX: s.imageRect.left,
        offsetY: s.imageRect.top,
      }),
      (t[24] = A),
      (t[25] = G),
      (t[26] = s.imageRect.left),
      (t[27] = s.imageRect.top),
      (t[28] = xe))
    : (xe = t[28]);
  let Se = u?.id == null ? u?.bounds : void 0,
    K;
  t[29] === _
    ? (K = t[30])
    : ((K = (e, t) =>
        _.formatMessage(
          {
            id: `imageMarkup.editComment`,
            defaultMessage: `Edit comment {number}`,
            description: `Accessible label for a numbered image markup pin. Number is the pin's one-based comment number`,
          },
          { number: t },
        )),
      (t[29] = _),
      (t[30] = K));
  let q;
  t[31] === m
    ? (q = t[32])
    : ((q = (e) => {
        (m(e), k(null));
      }),
      (t[31] = m),
      (t[32] = q));
  let J;
  t[33] === d
    ? (J = t[34])
    : ((J = (e) => {
        (d({ id: null, bounds: e, text: `` }),
          C.current?.focus({ preventScroll: !0 }));
      }),
      (t[33] = d),
      (t[34] = J));
  let Y;
  t[35] !== u?.id || t[36] !== g
    ? ((Y = (e) => {
        u?.id === e ? C.current?.focus({ preventScroll: !0 }) : g(e);
      }),
      (t[35] = u?.id),
      (t[36] = g),
      (t[37] = Y))
    : (Y = t[37]);
  let X;
  t[38] !== r ||
  t[39] !== n ||
  t[40] !== i ||
  t[41] !== xe ||
  t[42] !== Se ||
  t[43] !== K ||
  t[44] !== q ||
  t[45] !== J ||
  t[46] !== Y ||
  t[47] !== ve ||
  t[48] !== ye
    ? ((X = (0, Q.jsx)(`div`, {
        className: `absolute inset-0 overflow-hidden`,
        children: (0, Q.jsx)(De, {
          "aria-label": ve,
          className: `h-full w-full`,
          backgroundColor: null,
          editor: n,
          clipboardScope: r,
          surfaceSize: i,
          readOnly: ye,
          viewport: xe,
          pendingCommentBounds: Se,
          getCommentLabel: K,
          onBeforeInteraction: q,
          onCreateComment: J,
          onEditComment: Y,
          onPreviewComment: k,
        }),
      })),
      (t[38] = r),
      (t[39] = n),
      (t[40] = i),
      (t[41] = xe),
      (t[42] = Se),
      (t[43] = K),
      (t[44] = q),
      (t[45] = J),
      (t[46] = Y),
      (t[47] = ve),
      (t[48] = ye),
      (t[49] = X))
    : (X = t[49]);
  let Z;
  t[50] !== H ||
  t[51] !== T ||
  t[52] !== he ||
  t[53] !== R ||
  t[54] !== l ||
  t[55] !== ae ||
  t[56] !== u ||
  t[57] !== n ||
  t[58] !== _ ||
  t[59] !== d ||
  t[60] !== h ||
  t[61] !== oe ||
  t[62] !== L ||
  t[63] !== M ||
  t[64] !== ge ||
  t[65] !== P ||
  t[66] !== y
    ? ((Z =
        (u != null || M != null) &&
        ae != null &&
        (0, Q.jsx)(`div`, {
          ref: T,
          className: a(`absolute z-30`, u == null && `pointer-events-none`),
          "data-annotation-control": u == null ? void 0 : ``,
          "aria-hidden": u == null || void 0,
          inert: l,
          style: {
            zoom: y,
            width: R / y,
            left: (L ? Math.max(8, Math.min(oe, P - R - 8)) : ge) / y,
            top: he / y,
          },
          onPointerDown: Xe,
          children: (0, Q.jsx)(Ce, {
            variant: `imageTools`,
            children:
              u == null
                ? (0, Q.jsx)(`span`, {
                    className: `truncate px-2.5 py-2 text-sm text-default`,
                    children: M?.text,
                  })
                : (0, Q.jsxs)(`form`, {
                    className: `flex min-w-0 flex-1 items-center`,
                    onSubmit: (e) => {
                      (e.preventDefault(), B(), h(), k(null));
                    },
                    children: [
                      (0, Q.jsx)(
                        be,
                        {
                          ref: C,
                          autoFocus: !0,
                          name: `image-annotation-instruction`,
                          variant: `ghost`,
                          value: u.text,
                          disabled: l,
                          "aria-label": _.formatMessage({
                            id: `imageMarkup.commentText`,
                            defaultMessage: `Comment`,
                            description: `Accessible label for the text input beside an image markup pin, used to enter or edit its comment`,
                          }),
                          placeholder: _.formatMessage({
                            id: `imageMarkup.commentPlaceholder`,
                            defaultMessage: `Add a comment…`,
                            description: `Placeholder in the inline text input beside an image markup pin, asking users to describe an image change or question`,
                          }),
                          onChange: (e) => d({ ...u, text: e.target.value }),
                          onKeyDown: (e) => {
                            e.nativeEvent.isComposing ||
                              (e.key === `Escape`
                                ? (e.preventDefault(), e.stopPropagation(), H())
                                : e.key === `Enter` &&
                                  (e.preventDefault(),
                                  e.stopPropagation(),
                                  B(),
                                  h(),
                                  k(null)));
                          },
                        },
                        u.id,
                      ),
                      (0, Q.jsx)(c, {
                        color: `primary`,
                        size: `composerSm`,
                        radius: `full`,
                        uniform: !0,
                        type: `submit`,
                        disabled: l || !u.text.trim(),
                        "aria-label": _.formatMessage({
                          id: `imageMarkup.saveComment`,
                          defaultMessage: `Save comment`,
                          description: `Accessible label for the checkmark button that saves an image markup pin's comment without sending a message to ChatGPT`,
                        }),
                        children: (0, Q.jsx)(f, {}),
                      }),
                      (0, Q.jsx)(c, {
                        color: `ghostSecondary`,
                        size: `imageToolbar`,
                        uniform: !0,
                        type: `button`,
                        disabled: l,
                        "aria-label":
                          u.id == null
                            ? _.formatMessage({
                                id: `imageMarkup.cancelComment`,
                                defaultMessage: `Cancel comment`,
                                description: `Accessible label for the close button beside a new image markup pin. Discards this unsaved comment and keeps the markup editor open`,
                              })
                            : _.formatMessage({
                                id: `imageMarkup.deleteComment`,
                                defaultMessage: `Delete comment`,
                                description: `Accessible label for the trash button beside an existing image markup pin. Removes this pin and its saved comment`,
                              }),
                        onPointerDown: Ye,
                        onClick: () => {
                          (u.id != null && n.deleteObject(u.id), H());
                        },
                        children:
                          u.id == null ? (0, Q.jsx)(D, {}) : (0, Q.jsx)(j, {}),
                      }),
                    ],
                  }),
          }),
        })),
      (t[50] = H),
      (t[51] = T),
      (t[52] = he),
      (t[53] = R),
      (t[54] = l),
      (t[55] = ae),
      (t[56] = u),
      (t[57] = n),
      (t[58] = _),
      (t[59] = d),
      (t[60] = h),
      (t[61] = oe),
      (t[62] = L),
      (t[63] = M),
      (t[64] = ge),
      (t[65] = P),
      (t[66] = y),
      (t[67] = Z))
    : (Z = t[67]);
  let ke;
  t[68] !== l || t[69] !== n || t[70] !== A || t[71] !== b
    ? ((ke = (0, Q.jsx)(Le, {
        editor: n,
        snapshot: b,
        viewportScale: A,
        disabled: l,
      })),
      (t[68] = l),
      (t[69] = n),
      (t[70] = A),
      (t[71] = b),
      (t[72] = ke))
    : (ke = t[72]);
  let Ae;
  t[73] !== o || t[74] !== ke || t[75] !== y
    ? ((Ae = (0, Q.jsx)(we, { ref: S, container: o, zoom: y, children: ke })),
      (t[73] = o),
      (t[74] = ke),
      (t[75] = y),
      (t[76] = Ae))
    : (Ae = t[76]);
  let je;
  return (
    t[77] !== X || t[78] !== Z || t[79] !== Ae || t[80] !== U || t[81] !== W
      ? ((je = (0, Q.jsxs)(`div`, {
          ref: U,
          className: `relative h-full w-full`,
          role: `presentation`,
          "data-markup-stage": !0,
          onKeyDown: W,
          onKeyUp: Ze,
          children: [X, Z, Ae],
        })),
        (t[77] = X),
        (t[78] = Z),
        (t[79] = Ae),
        (t[80] = U),
        (t[81] = W),
        (t[82] = je))
      : (je = t[82]),
    je
  );
}
function Ye(e) {
  return e.preventDefault();
}
function Xe(e) {
  return e.stopPropagation();
}
function Ze(e) {
  (e.key === `Enter` || e.key === `Escape`) && e.stopPropagation();
}
var Qe, $e, Q;
function et() {
  return (et = e(() => {
    ((Qe = F()),
      ke(),
      h(),
      ($e = C()),
      l(),
      ee(),
      d(),
      I(),
      V(),
      Y(),
      J(),
      g(),
      Ie(),
      (Q = T()));
  }))();
}
function tt(e) {
  let t = (0, st.c)(114),
    {
      editor: n,
      disabled: r,
      isUnifiedViewerEnabled: a,
      showCommentTool: o,
      hasPendingComment: s,
      onCommitComment: c,
      onCancel: l,
    } = e,
    u = a !== void 0 && a,
    d = p(),
    f = ce() === !0,
    m = Ee(n),
    [h, g] = (0, ct.useState)(null),
    [_, v] = (0, ct.useState)(!1),
    y = (0, ct.useRef)(null),
    b = (0, ct.useRef)(!1),
    S;
  t[0] === c
    ? (S = t[1])
    : ((S = (e, t) => {
        (t && c(), g(t ? e : null));
      }),
      (t[0] = c),
      (t[1] = S));
  let C = S,
    w;
  t[2] === C
    ? (w = t[3])
    : ((w = () => C(`color`, !1)), (t[2] = C), (t[3] = w));
  let ee = (0, ct.useEffectEvent)(w),
    T;
  t[4] !== ee || t[5] !== _ || t[6] !== h
    ? ((T = () => {
        let e = y.current;
        if (h !== `color` || e == null || _) return;
        let t = e.ownerDocument,
          n = (n) => {
            let r = n.target,
              i = e.getAttribute(`aria-controls`),
              a = i == null ? null : t.getElementById(i);
            !(r instanceof Node) ||
              e.contains(r) ||
              a?.contains(r) ||
              (r instanceof Element &&
                r.closest(`[data-sketch-canvas-surface]`) != null &&
                (n.preventDefault(), n.stopPropagation()),
              ee());
          };
        return (
          t.addEventListener(`pointerdown`, n, !0),
          () => t.removeEventListener(`pointerdown`, n, !0)
        );
      }),
      (t[4] = ee),
      (t[5] = _),
      (t[6] = h),
      (t[7] = T))
    : (T = t[7]);
  let E;
  (t[8] !== _ || t[9] !== h
    ? ((E = [h, _]), (t[8] = _), (t[9] = h), (t[10] = E))
    : (E = t[10]),
    (0, ct.useEffect)(T, E));
  let D;
  t[11] !== n || t[12] !== c
    ? ((D = (e) => {
        (c(), n.commitPendingTextEdit(), n.setTool(e));
      }),
      (t[11] = n),
      (t[12] = c),
      (t[13] = D))
    : (D = t[13]);
  let k = D,
    A;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, $.jsx)(`span`, {
        "aria-hidden": !0,
        className: `mx-0.5 h-5 w-px shrink-0 bg-border`,
      })),
      (t[14] = A))
    : (A = t[14]);
  let te = A,
    ne = m.activeTool,
    j = h === `shapes`,
    M;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = [`select`, `pen`, `text`, `shapes`]), (t[15] = M))
    : (M = t[15]);
  let re;
  t[16] === C
    ? (re = t[17])
    : ((re = (e) => C(`shapes`, e)), (t[16] = C), (t[17] = re));
  let N;
  t[18] !== r ||
  t[19] !== d ||
  t[20] !== u ||
  t[21] !== k ||
  t[22] !== o ||
  t[23] !== m.activeTool
    ? ((N =
        o &&
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(Pe, {
              isUnifiedViewerEnabled: u,
              "aria-label": d.formatMessage({
                id: `imageMarkup.comment`,
                defaultMessage: `Add comment`,
                description: `Markup tool for placing numbered comment pins on an image`,
              }),
              "aria-pressed": m.activeTool === `comment`,
              disabled: r,
              onPointerDown: ot,
              onClick: () => k(`comment`),
              children: (0, $.jsx)(i, {}),
            }),
            te,
          ],
        })),
      (t[18] = r),
      (t[19] = d),
      (t[20] = u),
      (t[21] = k),
      (t[22] = o),
      (t[23] = m.activeTool),
      (t[24] = N))
    : (N = t[24]);
  let F;
  t[25] === d
    ? (F = t[26])
    : ((F = d.formatMessage({
        id: `imageMarkup.cancel`,
        defaultMessage: `Cancel markup`,
        description: `Leave the image markup editor`,
      })),
      (t[25] = d),
      (t[26] = F));
  let I;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, $.jsx)(O, {})), (t[27] = I))
    : (I = t[27]);
  let le;
  t[28] !== u || t[29] !== l || t[30] !== F
    ? ((le = (0, $.jsxs)($.Fragment, {
        children: [
          te,
          (0, $.jsx)(Pe, {
            isUnifiedViewerEnabled: u,
            "aria-label": F,
            onClick: l,
            children: I,
          }),
        ],
      })),
      (t[28] = u),
      (t[29] = l),
      (t[30] = F),
      (t[31] = le))
    : (le = t[31]);
  let L = h === `color` && !r,
    ue;
  t[32] === C
    ? (ue = t[33])
    : ((ue = (e) => C(`color`, e)), (t[32] = C), (t[33] = ue));
  let R;
  t[34] === d
    ? (R = t[35])
    : ((R = d.formatMessage(ze.colors)), (t[34] = d), (t[35] = R));
  let de, z;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (e) => {
        ((b.current = !0), e.preventDefault());
      }),
      (z = () => {
        b.current = !1;
      }),
      (t[36] = de),
      (t[37] = z))
    : ((de = t[36]), (z = t[37]));
  let fe;
  t[38] === m.style.color
    ? (fe = t[39])
    : ((fe = (0, $.jsx)(`span`, {
        "aria-hidden": !0,
        className: `size-5 rounded-full border border-default`,
        style: { backgroundColor: m.style.color },
      })),
      (t[38] = m.style.color),
      (t[39] = fe));
  let pe;
  t[40] !== r || t[41] !== u || t[42] !== R || t[43] !== fe
    ? ((pe = (0, $.jsx)(x, {
        asChild: !0,
        children: (0, $.jsx)(Pe, {
          ref: y,
          isUnifiedViewerEnabled: u,
          "aria-label": R,
          disabled: r,
          onPointerDown: de,
          onKeyDown: z,
          children: fe,
        }),
      })),
      (t[40] = r),
      (t[41] = u),
      (t[42] = R),
      (t[43] = fe),
      (t[44] = pe))
    : (pe = t[44]);
  let me;
  t[45] === d
    ? (me = t[46])
    : ((me = d.formatMessage(ze.colors)), (t[45] = d), (t[46] = me));
  let he = u ? `top` : `bottom`,
    ge,
    _e;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = (e) => {
        b.current && e.preventDefault();
      }),
      (_e = (e) => {
        (b.current && e.preventDefault(), (b.current = !1));
      }),
      (t[47] = ge),
      (t[48] = _e))
    : ((ge = t[47]), (_e = t[48]));
  let B;
  t[49] === C
    ? (B = t[50])
    : ((B = () => C(`color`, !1)), (t[49] = C), (t[50] = B));
  let V;
  t[51] !== _ ||
  t[52] !== r ||
  t[53] !== n ||
  t[54] !== f ||
  t[55] !== c ||
  t[56] !== m ||
  t[57] !== B
    ? ((V = (0, $.jsx)(Re, {
        editor: n,
        snapshot: m,
        disabled: r,
        isDarkMode: f,
        compact: !0,
        preserveTextFocus: !0,
        open: _,
        onOpenChange: v,
        onBeforeChange: c,
        onPresetSelect: B,
      })),
      (t[51] = _),
      (t[52] = r),
      (t[53] = n),
      (t[54] = f),
      (t[55] = c),
      (t[56] = m),
      (t[57] = B),
      (t[58] = V))
    : (V = t[58]);
  let H;
  t[59] !== me || t[60] !== he || t[61] !== V
    ? ((H = (0, $.jsx)(ae, {
        "aria-label": me,
        size: `content`,
        variant: `menu`,
        align: `center`,
        side: he,
        opaque: !0,
        onOpenAutoFocus: ge,
        onCloseAutoFocus: _e,
        onEscapeKeyDown: at,
        children: V,
      })),
      (t[59] = me),
      (t[60] = he),
      (t[61] = V),
      (t[62] = H))
    : (H = t[62]);
  let U;
  t[63] !== L || t[64] !== ue || t[65] !== pe || t[66] !== H
    ? ((U = (0, $.jsxs)(se, { open: L, onOpenChange: ue, children: [pe, H] })),
      (t[63] = L),
      (t[64] = ue),
      (t[65] = pe),
      (t[66] = H),
      (t[67] = U))
    : (U = t[67]);
  let W;
  t[68] === d
    ? (W = t[69])
    : ((W = d.formatMessage(ze.eraser)), (t[68] = d), (t[69] = W));
  let ve = m.activeTool === `eraser`,
    ye;
  t[70] === k
    ? (ye = t[71])
    : ((ye = () => k(`eraser`)), (t[70] = k), (t[71] = ye));
  let G;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, $.jsx)(P, {})), (t[72] = G))
    : (G = t[72]);
  let be;
  t[73] !== r || t[74] !== u || t[75] !== W || t[76] !== ve || t[77] !== ye
    ? ((be = (0, $.jsx)(Pe, {
        isUnifiedViewerEnabled: u,
        "aria-label": W,
        "aria-pressed": ve,
        disabled: r,
        onPointerDown: it,
        onClick: ye,
        children: G,
      })),
      (t[73] = r),
      (t[74] = u),
      (t[75] = W),
      (t[76] = ve),
      (t[77] = ye),
      (t[78] = be))
    : (be = t[78]);
  let xe;
  t[79] === d
    ? (xe = t[80])
    : ((xe = d.formatMessage(ze.undo)), (t[79] = d), (t[80] = xe));
  let Se = r || (!m.canUndo && m.effectiveDocument === m.document && !s),
    K;
  t[81] !== n || t[82] !== c
    ? ((K = () => {
        (c(), n.commitPendingTextEdit(), n.undo());
      }),
      (t[81] = n),
      (t[82] = c),
      (t[83] = K))
    : (K = t[83]);
  let q;
  t[84] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, $.jsx)(oe, {})), (t[84] = q))
    : (q = t[84]);
  let J;
  t[85] !== u || t[86] !== xe || t[87] !== Se || t[88] !== K
    ? ((J = (0, $.jsx)(Pe, {
        isUnifiedViewerEnabled: u,
        "aria-label": xe,
        disabled: Se,
        onPointerDown: rt,
        onClick: K,
        children: q,
      })),
      (t[85] = u),
      (t[86] = xe),
      (t[87] = Se),
      (t[88] = K),
      (t[89] = J))
    : (J = t[89]);
  let Ce;
  t[90] === d
    ? (Ce = t[91])
    : ((Ce = d.formatMessage(ze.redo)), (t[90] = d), (t[91] = Ce));
  let Y = r || !m.canRedo,
    we;
  t[92] !== n || t[93] !== c
    ? ((we = () => {
        (c(), n.commitPendingTextEdit(), n.redo());
      }),
      (t[92] = n),
      (t[93] = c),
      (t[94] = we))
    : (we = t[94]);
  let Te;
  t[95] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (0, $.jsx)(ie, {})), (t[95] = Te))
    : (Te = t[95]);
  let X;
  t[96] !== u || t[97] !== Ce || t[98] !== Y || t[99] !== we
    ? ((X = (0, $.jsx)(Pe, {
        isUnifiedViewerEnabled: u,
        "aria-label": Ce,
        disabled: Y,
        onPointerDown: nt,
        onClick: we,
        children: Te,
      })),
      (t[96] = u),
      (t[97] = Ce),
      (t[98] = Y),
      (t[99] = we),
      (t[100] = X))
    : (X = t[100]);
  let Z;
  return (
    t[101] !== r ||
    t[102] !== u ||
    t[103] !== k ||
    t[104] !== m.activeTool ||
    t[105] !== re ||
    t[106] !== N ||
    t[107] !== le ||
    t[108] !== U ||
    t[109] !== be ||
    t[110] !== J ||
    t[111] !== X ||
    t[112] !== j
      ? ((Z = (0, $.jsxs)(Me, {
          activeTool: ne,
          disabled: r,
          isMobile: !1,
          isUnifiedViewerEnabled: u,
          open: j,
          tools: M,
          onOpenChange: re,
          onToolChange: k,
          leadingControls: N,
          trailingControls: le,
          children: [U, be, te, J, X],
        })),
        (t[101] = r),
        (t[102] = u),
        (t[103] = k),
        (t[104] = m.activeTool),
        (t[105] = re),
        (t[106] = N),
        (t[107] = le),
        (t[108] = U),
        (t[109] = be),
        (t[110] = J),
        (t[111] = X),
        (t[112] = j),
        (t[113] = Z))
      : (Z = t[113]),
    Z
  );
}
function nt(e) {
  return e.preventDefault();
}
function rt(e) {
  return e.preventDefault();
}
function it(e) {
  return e.preventDefault();
}
function at(e) {
  return e.stopPropagation();
}
function ot(e) {
  return e.preventDefault();
}
var st, ct, $;
function lt() {
  return (lt = e(() => {
    ((st = F()),
      ke(),
      (ct = C()),
      l(),
      I(),
      M(),
      S(),
      Ne(),
      Ie(),
      Fe(),
      ($ = T()));
  }))();
}
function ut(e) {
  let t = (0, mt.c)(101),
    {
      ref: n,
      alt: i,
      src: a,
      isSubmitting: o,
      isUnifiedViewerEnabled: s,
      showCommentTool: c,
      sizeControlContainer: l,
      sourceImage: u,
      imageEditAttribution: d,
      chatGptConversationId: f,
      standaloneComposer: p,
      sourceConversationId: m,
      prepareNativeMarkup: h,
      tabId: g,
      imageSize: _,
      viewport: v,
      clipboardScope: y,
      renderToolbar: x,
      onCancel: S,
      onImageEditSubmitted: C,
    } = e,
    w = o !== void 0 && o,
    ee = s !== void 0 && s,
    T = p !== void 0 && p,
    E = te(r),
    D = re(),
    [O] = (0, ht.useState)(pt),
    k = Ee(O),
    [A, ne] = (0, ht.useState)(null),
    [j, M] = (0, ht.useState)(null),
    N =
      f ??
      (g != null && E.value.routeKind === `chatgpt-thread`
        ? E.value.conversationId
        : null),
    ie = b(N == null ? null : ye, N ?? ``),
    ae = le(h != null && fe),
    [P, F] = (0, ht.useState)(null),
    oe = (0, ht.useRef)(!1),
    se = w || ie === !0 || ae,
    I = se || P != null,
    ce;
  t[0] === k.effectiveDocument.objects
    ? (ce = t[1])
    : ((ce = k.effectiveDocument.objects.some(ft)),
      (t[0] = k.effectiveDocument.objects),
      (t[1] = ce));
  let L = ce || k.hasPendingTextEdit || k.hasActiveGesture || j != null,
    ue;
  t[2] !== L || t[3] !== se || t[4] !== S
    ? ((ue = (e) => {
        se || (L ? F(e === void 0 ? `editor` : e) : S());
      }),
      (t[2] = L),
      (t[3] = se),
      (t[4] = S),
      (t[5] = ue))
    : (ue = t[5]);
  let R = ue,
    de;
  t[6] !== j ||
  t[7] !== A ||
  t[8] !== N ||
  t[9] !== O ||
  t[10] !== E ||
  t[11] !== l ||
  t[12] !== u ||
  t[13] !== g
    ? ((de = () => {
        if (j != null) {
          if (j.id == null)
            j.text.trim().length > 0 &&
              O.insertComment({ bounds: j.bounds, text: j.text.trim() });
          else if ((O.updateComment(j.id, j.text), j.text.trim().length > 0)) {
            let e;
            (g != null &&
              ge(E, g) === `right` &&
              (e = E.get(xe)
                ? he.CHATGPT_IMAGEGEN_EDITOR_SURFACE_FULLSCREEN
                : he.CHATGPT_IMAGEGEN_EDITOR_SURFACE_SIDE_BY_SIDE),
              H(E, N, u, `annotation_edit`, !0, e));
          }
          (A != null &&
            (l?.contains(A.ownerDocument.activeElement) ||
              A.querySelector(`[data-annotation-control]`)?.contains(
                A.ownerDocument.activeElement,
              )) &&
            A.querySelector(`[role="application"]`)?.focus({
              preventScroll: !0,
            }),
            M(null));
        }
      }),
      (t[6] = j),
      (t[7] = A),
      (t[8] = N),
      (t[9] = O),
      (t[10] = E),
      (t[11] = l),
      (t[12] = u),
      (t[13] = g),
      (t[14] = de))
    : (de = t[14]);
  let z = de,
    pe;
  (t[15] !== z || t[16] !== O || t[17] !== I || t[18] !== R
    ? ((pe = () => ({
        editor: O,
        commitComment: z,
        requestClose: R,
        isReadOnly: I,
      })),
      (t[15] = z),
      (t[16] = O),
      (t[17] = I),
      (t[18] = R),
      (t[19] = pe))
    : (pe = t[19]),
    (0, ht.useImperativeHandle)(n, pe));
  let _e;
  t[20] !== L || t[21] !== R
    ? ((_e = () => (oe.current || !L ? !0 : (R(`tab`), !1))),
      (t[20] = L),
      (t[21] = R),
      (t[22] = _e))
    : (_e = t[22]);
  let B = (0, ht.useEffectEvent)(_e),
    V;
  t[23] !== B || t[24] !== E || t[25] !== g
    ? ((V = () => {
        if (g == null) return;
        let e = ge(E, g);
        if (e == null) return;
        let t = me(e),
          n = E.get(t.tabById$, g)?.onBeforeClose,
          r = (e) => {
            let t = n?.(e) ?? !0;
            return typeof t == `boolean` ? t && B() : t.then((e) => e && B());
          };
        return (
          t.updateTab(E, g, { onBeforeClose: r }),
          () => {
            let e = ge(E, g);
            if (e == null) return;
            let t = me(e);
            E.get(t.tabById$, g)?.onBeforeClose === r &&
              t.updateTab(E, g, { onBeforeClose: n });
          }
        );
      }),
      (t[23] = B),
      (t[24] = E),
      (t[25] = g),
      (t[26] = V))
    : (V = t[26]);
  let U;
  (t[27] !== E || t[28] !== g
    ? ((U = [E, g]), (t[27] = E), (t[28] = g), (t[29] = U))
    : (U = t[29]),
    (0, ht.useEffect)(V, U));
  let W;
  t[30] === j?.text
    ? (W = t[31])
    : ((W = j?.text.trim()), (t[30] = j?.text), (t[31] = W));
  let ve = !!W,
    G;
  t[32] === R ? (G = t[33]) : ((G = () => R()), (t[32] = R), (t[33] = G));
  let be;
  t[34] !== z ||
  t[35] !== O ||
  t[36] !== I ||
  t[37] !== ee ||
  t[38] !== c ||
  t[39] !== ve ||
  t[40] !== G
    ? ((be = (0, gt.jsx)(tt, {
        editor: O,
        disabled: I,
        isUnifiedViewerEnabled: ee,
        showCommentTool: c,
        hasPendingComment: ve,
        onCommitComment: z,
        onCancel: G,
      })),
      (t[34] = z),
      (t[35] = O),
      (t[36] = I),
      (t[37] = ee),
      (t[38] = c),
      (t[39] = ve),
      (t[40] = G),
      (t[41] = be))
    : (be = t[41]);
  let Se = be,
    K;
  t[42] !== j || t[43] !== I || t[44] !== R
    ? ((K = (e) => {
        if (
          !(e.defaultPrevented || e.nativeEvent.isComposing) &&
          e.key === `Escape`
        ) {
          if ((e.preventDefault(), e.stopPropagation(), I)) return;
          j == null ? R() : M(null);
        }
      }),
      (t[42] = j),
      (t[43] = I),
      (t[44] = R),
      (t[45] = K))
    : (K = t[45]);
  let q;
  t[46] !== i ||
  t[47] !== j ||
  t[48] !== N ||
  t[49] !== P ||
  t[50] !== O ||
  t[51] !== d ||
  t[52] !== _ ||
  t[53] !== S ||
  t[54] !== C ||
  t[55] !== h ||
  t[56] !== R ||
  t[57] !== k.document ||
  t[58] !== k.effectiveDocument ||
  t[59] !== k.hasActiveGesture ||
  t[60] !== m ||
  t[61] !== u ||
  t[62] !== a ||
  t[63] !== T ||
  t[64] !== g
    ? ((q =
        ((g != null && (N != null || h != null)) || (T && N != null)) &&
        (0, gt.jsx)(He, {
          alt: i,
          src: a,
          sourceImage: u,
          imageEditAttribution: d,
          sourceConversationId: m,
          prepareNativeMarkup: h,
          conversationId: N,
          tabId: g,
          document: k.hasActiveGesture ? k.document : k.effectiveDocument,
          imageSize: _,
          isReady: !k.hasActiveGesture && j == null && P == null,
          readDocument: () => {
            let e = O.getSnapshot();
            return e.hasActiveGesture || j != null || P != null
              ? null
              : e.effectiveDocument;
          },
          onDiscard: () => R(),
          onAccepted: () => {
            ((oe.current = !0), S(), C?.());
          },
        })),
      (t[46] = i),
      (t[47] = j),
      (t[48] = N),
      (t[49] = P),
      (t[50] = O),
      (t[51] = d),
      (t[52] = _),
      (t[53] = S),
      (t[54] = C),
      (t[55] = h),
      (t[56] = R),
      (t[57] = k.document),
      (t[58] = k.effectiveDocument),
      (t[59] = k.hasActiveGesture),
      (t[60] = m),
      (t[61] = u),
      (t[62] = a),
      (t[63] = T),
      (t[64] = g),
      (t[65] = q))
    : (q = t[65]);
  let J = y ?? A,
    Ce;
  t[66] === _ ? (Ce = t[67]) : ((Ce = Ve(_)), (t[66] = _), (t[67] = Ce));
  let Y;
  t[68] !== j?.id || t[69] !== z
    ? ((Y = (e) => {
        (e == null || e !== j?.id) && z();
      }),
      (t[68] = j?.id),
      (t[69] = z),
      (t[70] = Y))
    : (Y = t[70]);
  let we;
  t[71] !== j?.id || t[72] !== O
    ? ((we = (e) => {
        let t = Te(O.getSnapshot().document).find((t) => t.id === e);
        t != null &&
          j?.id !== e &&
          M({ id: e, bounds: t.bounds, text: t.text });
      }),
      (t[71] = j?.id),
      (t[72] = O),
      (t[73] = we))
    : (we = t[73]);
  let X;
  t[74] !== j ||
  t[75] !== z ||
  t[76] !== O ||
  t[77] !== I ||
  t[78] !== l ||
  t[79] !== J ||
  t[80] !== Ce ||
  t[81] !== Y ||
  t[82] !== we ||
  t[83] !== v
    ? ((X = (0, gt.jsx)(Je, {
        editor: O,
        clipboardScope: J,
        surfaceSize: Ce,
        sizeControlContainer: l,
        viewport: v,
        disabled: I,
        draft: j,
        onDraftChange: M,
        onBeforeInteraction: Y,
        onSaveComment: z,
        onEditComment: we,
      })),
      (t[74] = j),
      (t[75] = z),
      (t[76] = O),
      (t[77] = I),
      (t[78] = l),
      (t[79] = J),
      (t[80] = Ce),
      (t[81] = Y),
      (t[82] = we),
      (t[83] = v),
      (t[84] = X))
    : (X = t[84]);
  let Z;
  t[85] !== x || t[86] !== Se || t[87] !== D
    ? ((Z =
        x == null
          ? (0, gt.jsx)(`div`, {
              className: `pointer-events-none absolute inset-x-0 top-2 z-40 flex justify-center px-4 [@container_(max-width:630px)]:hidden`,
              style: { zoom: D },
              onPointerDown: dt,
              children: Se,
            })
          : x(Se)),
      (t[85] = x),
      (t[86] = Se),
      (t[87] = D),
      (t[88] = Z))
    : (Z = t[88]);
  let De;
  t[89] !== P || t[90] !== S || t[91] !== E || t[92] !== g
    ? ((De =
        P != null &&
        (0, gt.jsx)(Ae, {
          onDiscard: () => {
            let e = g == null ? null : ge(E, g);
            P === `tab` && e != null && g != null
              ? ((oe.current = !0), me(e).closeTab(E, g))
              : S();
          },
          onKeepEditing: () => F(null),
        })),
      (t[89] = P),
      (t[90] = S),
      (t[91] = E),
      (t[92] = g),
      (t[93] = De))
    : (De = t[93]);
  let Oe;
  return (
    t[94] !== se ||
    t[95] !== K ||
    t[96] !== q ||
    t[97] !== X ||
    t[98] !== Z ||
    t[99] !== De
      ? ((Oe = (0, gt.jsxs)(`div`, {
          ref: ne,
          className: `relative h-full min-h-0 w-full`,
          role: `presentation`,
          "aria-busy": se,
          onKeyDown: K,
          children: [q, X, Z, De],
        })),
        (t[94] = se),
        (t[95] = K),
        (t[96] = q),
        (t[97] = X),
        (t[98] = Z),
        (t[99] = De),
        (t[100] = Oe))
      : (Oe = t[100]),
    Oe
  );
}
function dt(e) {
  return e.stopPropagation();
}
function ft(e) {
  return e.kind !== `eraser`;
}
function pt() {
  return Z({
    tool: `pen`,
    style: { color: `#dc2626`, width: 8 },
    drawingWidthPx: 4,
    textSizePx: 24,
  });
}
var mt, ht, gt;
function _t() {
  return (_t = e(() => {
    ((mt = F()),
      U(),
      ke(),
      E(),
      (ht = C()),
      W(),
      ee(),
      pe(),
      B(),
      Se(),
      u(),
      ue(),
      je(),
      qe(),
      Be(),
      et(),
      lt(),
      (gt = T()));
  }))();
}
_t();
export { ut as ImageMarkupEditor };
//# sourceMappingURL=editor-dec374295563.js.map
