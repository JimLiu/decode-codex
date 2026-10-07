import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  BT as r,
  Ctn as i,
  GJt as a,
  Hcn as o,
  Hs as s,
  KJt as c,
  KT as l,
  LE as u,
  ME as d,
  MKt as f,
  Nin as ee,
  Oin as p,
  PE as m,
  QMt as h,
  RE as g,
  Rin as te,
  Stn as ne,
  Ucn as _,
  Vs as re,
  ZRt as v,
  ZS as ie,
  _tn as y,
  _tt as b,
  cfn as x,
  dE as S,
  eC as C,
  eln as w,
  f7t as T,
  itn as ae,
  ltn as E,
  m7t as D,
  nzt as O,
  oHt as k,
  pE as A,
  qT as j,
  rtn as M,
  sHt as N,
  sfn as P,
  tC as oe,
  tNt as se,
  utn as ce,
  vtn as le,
  vtt as ue,
  wqt as de,
  wtn as F,
  xtn as I,
  y7t as L,
  zT as R,
} from "./app-shared-122c56612a72.js";
import {
  e1t as z,
  mo as B,
  n1t as V,
  po as H,
  t1t as U,
} from "./app-initial-69cd8dbddec5.js";
import { a as W, i as G, s as K } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { r as fe } from "./color-roles-cd6b3c2b72e9.js";
import { m as q, n as J, r as Y, t as pe } from "./analytics-6fadb24fe95c.js";
import { d as me, f as he } from "./chatgpt_engagement-c4bdc2e975a1.js";
function ge(e) {
  let t = (0, ve.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ open: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = n ? `visible` : `hidden`,
    a;
  t[3] === r
    ? (a = t[4])
    : ((a = (0, Z.jsx)(_e, { ...r })), (t[3] = r), (t[4] = a));
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, Z.jsx)(X.Activity, { mode: i, children: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function _e(e) {
  let t = (0, ve.c)(67),
    { actions: n, children: a, onOpenChange: o, returnFocusRef: s } = e,
    c = te(),
    l = A(),
    u = j(`(min-width: 640px)`),
    f = r() || u,
    p = ae(),
    m = le(0),
    [h, g] = (0, X.useState)(null),
    _ = (0, X.useRef)(null),
    re = (0, X.useRef)(0),
    v = (0, X.useRef)(!1),
    y;
  t[0] === f
    ? (y = t[1])
    : ((y = f ? { duration: 0 } : ye), (t[0] = f), (t[1] = y));
  let x = y,
    S,
    w;
  (t[2] !== h || t[3] !== m || t[4] !== f
    ? ((S = () => {
        if (h != null)
          return (
            m.set(f ? 0 : h.offsetHeight),
            (_.current = E(m, 0, f ? { duration: 0 } : ye)),
            () => {
              ((re.current += 1), (v.current = !1), _.current?.stop());
            }
          );
      }),
      (w = [h, m, f]),
      (t[2] = h),
      (t[3] = m),
      (t[4] = f),
      (t[5] = S),
      (t[6] = w))
    : ((S = t[5]), (w = t[6])),
    (0, X.useLayoutEffect)(S, w));
  let T, D;
  (t[7] === h
    ? ((T = t[8]), (D = t[9]))
    : ((T = () => {
        let e = window.visualViewport;
        if (h == null || e == null) return;
        let t = () => {
          let t = document.documentElement;
          for (let [n, r] of Object.entries({
            height: e.height,
            width: e.width,
            top: e.offsetTop,
            left: e.offsetLeft,
            right: t.clientWidth - e.width - e.offsetLeft,
            bottom: t.clientHeight - e.height - e.offsetTop,
          }))
            h.style.setProperty(`--sheet-viewport-${n}`, `${r}px`);
        };
        return (
          t(),
          e.addEventListener(`resize`, t),
          e.addEventListener(`scroll`, t),
          () => {
            (e.removeEventListener(`resize`, t),
              e.removeEventListener(`scroll`, t));
          }
        );
      }),
      (D = [h]),
      (t[7] = h),
      (t[8] = T),
      (t[9] = D)),
    (0, X.useLayoutEffect)(T, D));
  let O;
  t[10] !== h || t[11] !== m || t[12] !== o || t[13] !== x
    ? ((O = async () => {
        if (v.current || h == null) return;
        v.current = !0;
        let e = (re.current += 1);
        ((_.current = E(m, h.offsetHeight, x)),
          await _.current,
          e === re.current && ((v.current = !1), o(!1)));
      }),
      (t[10] = h),
      (t[11] = m),
      (t[12] = o),
      (t[13] = x),
      (t[14] = O))
    : (O = t[14]);
  let k = O,
    M;
  t[15] === l
    ? (M = t[16])
    : ((M = (e) => {
        let { x: t, y: n } = e;
        return { x: t / l, y: n / l };
      }),
      (t[15] = l),
      (t[16] = M));
  let N;
  t[17] === s
    ? (N = t[18])
    : ((N = (e) => {
        s?.current != null &&
          (e.preventDefault(), s.current.focus({ preventScroll: !0 }));
      }),
      (t[17] = s),
      (t[18] = N));
  let P = u
      ? `calc((var(--sheet-viewport-top, 0px) + var(--sheet-viewport-height, 100dvh) / 2) / ${l})`
      : void 0,
    oe = u ? `auto` : `calc(var(--sheet-viewport-bottom, 0px) / ${l})`,
    se = `calc(var(--sheet-viewport-left, 0px) / ${l})`,
    ce = `calc(var(--sheet-viewport-right, 0px) / ${l})`,
    ue = `calc(var(--sheet-viewport-width, 100vw) / ${l})`,
    de = `calc((var(--sheet-viewport-height, 100dvh) - max(env(safe-area-inset-top), calc(var(--spacing) * 14))) / ${l})`,
    F;
  t[19] !== oe ||
  t[20] !== se ||
  t[21] !== ce ||
  t[22] !== ue ||
  t[23] !== de ||
  t[24] !== P
    ? ((F = {
        top: P,
        bottom: oe,
        left: se,
        right: ce,
        width: ue,
        maxHeight: de,
      }),
      (t[19] = oe),
      (t[20] = se),
      (t[21] = ce),
      (t[22] = ue),
      (t[23] = de),
      (t[24] = P),
      (t[25] = F))
    : (F = t[25]);
  let I;
  t[26] !== F || t[27] !== N
    ? ((I = {
        asChild: !0,
        "aria-describedby": void 0,
        onCloseAutoFocus: N,
        style: F,
      }),
      (t[26] = F),
      (t[27] = N),
      (t[28] = I))
    : (I = t[28]);
  let L;
  t[29] === k
    ? (L = t[30])
    : ((L = (e) => {
        e || k();
      }),
      (t[29] = k),
      (t[30] = L));
  let R;
  t[31] === m ? (R = t[32]) : ((R = { y: m }), (t[31] = m), (t[32] = R));
  let z;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = { top: 0 }), (t[33] = z))
    : (z = t[33]);
  let B;
  t[34] !== h || t[35] !== k || t[36] !== m || t[37] !== x
    ? ((B = (e, t) => {
        h != null && (m.get() > h.offsetHeight / 2 || t.velocity.y > 500)
          ? k()
          : (_.current = E(m, 0, x));
      }),
      (t[34] = h),
      (t[35] = k),
      (t[36] = m),
      (t[37] = x),
      (t[38] = B))
    : (B = t[38]);
  let V;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, Z.jsx)(C, {
        className: `sr-only`,
        children: (0, Z.jsx)(ee, {
          id: `chatgpt.contentReferences.learningBlock.dialog.title`,
          defaultMessage: `Interactive learning block`,
          description: `Accessible title for the sheet containing an interactive learning visualization and controls`,
        }),
      })),
      (t[39] = V))
    : (V = t[39]);
  let H;
  t[40] === p
    ? (H = t[41])
    : ((H = (e) => {
        e.target === e.currentTarget && !v.current && p.start(e);
      }),
      (t[40] = p),
      (t[41] = H));
  let U;
  t[42] === c
    ? (U = t[43])
    : ((U = c.formatMessage({
        id: `chatgpt.contentReferences.learningBlock.mobile.close`,
        defaultMessage: `Close`,
        description: `Button closing the interactive learning sheet`,
      })),
      (t[42] = c),
      (t[43] = U));
  let W;
  t[44] === k ? (W = t[45]) : ((W = () => void k()), (t[44] = k), (t[45] = W));
  let G;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, Z.jsx)(b, {})), (t[46] = G))
    : (G = t[46]);
  let K;
  t[47] !== U || t[48] !== W
    ? ((K = (0, Z.jsx)(d, {
        "aria-label": U,
        color: `outlineSurface`,
        size: `imageToolbar`,
        uniform: !0,
        onClick: W,
        children: G,
      })),
      (t[47] = U),
      (t[48] = W),
      (t[49] = K))
    : (K = t[49]);
  let q;
  t[50] !== n || t[51] !== H || t[52] !== K
    ? ((q = (0, Z.jsxs)(`div`, {
        className: `relative z-10 flex touch-pan-x items-center justify-between bg-surface px-2 pt-2 pb-1`,
        onPointerDown: H,
        children: [K, n],
      })),
      (t[50] = n),
      (t[51] = H),
      (t[52] = K),
      (t[53] = q))
    : (q = t[53]);
  let J;
  t[54] !== a || t[55] !== p || t[56] !== R || t[57] !== B || t[58] !== q
    ? ((J = (0, Z.jsxs)(ne.div, {
        ref: g,
        style: R,
        drag: `y`,
        dragControls: p,
        dragConstraints: z,
        dragElastic: 0,
        dragListener: !1,
        dragMomentum: !1,
        onDragEnd: B,
        children: [V, q, a],
      })),
      (t[54] = a),
      (t[55] = p),
      (t[56] = R),
      (t[57] = B),
      (t[58] = q),
      (t[59] = J))
    : (J = t[59]);
  let Y;
  t[60] !== I || t[61] !== L || t[62] !== J
    ? ((Y = (0, Z.jsx)(ie, {
        open: !0,
        contentClassName: fe,
        contentPosition: `anchored`,
        contentProps: I,
        showDialogClose: !1,
        size: `responsiveSheet`,
        variant: `chatgpt`,
        onOpenChange: L,
        children: J,
      })),
      (t[60] = I),
      (t[61] = L),
      (t[62] = J),
      (t[63] = Y))
    : (Y = t[63]);
  let pe;
  return (
    t[64] !== Y || t[65] !== M
      ? ((pe = (0, Z.jsx)(i, { transformPagePoint: M, children: Y })),
        (t[64] = Y),
        (t[65] = M),
        (t[66] = pe))
      : (pe = t[66]),
    pe
  );
}
var ve, X, Z, ye;
function be() {
  return (be = e(() => {
    ((ve = P()),
      Y(),
      ce(),
      I(),
      F(),
      M(),
      y(),
      (X = x()),
      p(),
      S(),
      m(),
      oe(),
      ue(),
      l(),
      R(),
      (Z = w()),
      (ye = { type: `spring`, stiffness: 350, damping: 28, mass: 0.65 }));
  }))();
}
function xe(e) {
  let t = (0, Se.c)(38),
    {
      ref: r,
      block: i,
      fallback: s,
      initialValues: c,
      math: l,
      onExpand: d,
      reference: f,
    } = e,
    p = D(a),
    m = L(se),
    h = B(),
    g = te(),
    ne = U(),
    _ = V(ne),
    [v, ie] = (0, we.useState)(),
    y = f.data.thumbnail_asset_key ?? i.thumbnailAssetKey,
    b;
  t[0] !== y || t[1] !== v || t[2] !== c || t[3] !== m
    ? ((b =
        y != null &&
        Te.test(y) &&
        (c == null || Object.keys(c).length === 0) &&
        m?.getLayer(`3972672161`).get(`enable_thumbnail_asset`, !1) === !0 &&
        y !== v),
      (t[0] = y),
      (t[1] = v),
      (t[2] = c),
      (t[3] = m),
      (t[4] = b))
    : (b = t[4]);
  let x = b,
    S;
  if (t[5] === Symbol.for(`react.memo_cache_sentinel`)) {
    let e = document.documentElement.dataset.chatTheme?.toLowerCase();
    ((S =
      e != null &&
      [`blue`, `green`, `yellow`, `orange`, `purple`, `pink`].includes(e)
        ? e
        : `blue`),
      (t[5] = S));
  } else S = t[5];
  let C = `https://persistent.oaistatic.com/learning-block-thumbnails/${y}/${S}/${_}`,
    { visualization: w } = i,
    T;
  t[6] === g
    ? (T = t[7])
    : ((T = g.formatMessage({
        id: `chatgpt.contentReferences.learningBlock.preview.expand`,
        defaultMessage: `Show visualization`,
        description: `Accessible label for a collapsed interactive learning visualization preview. Activating the preview expands the full visualization and its controls.`,
      })),
      (t[6] = g),
      (t[7] = T));
  let ae;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = o(
        fe,
        `not-prose relative clear-both my-4 flex h-fit w-fit max-w-full cursor-interaction items-center gap-5 overflow-hidden rounded-2xl bg-surface p-1 pe-4 text-start text-default ring-1 ring-inset ring-border hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring`,
      )),
      (t[8] = ae))
    : (ae = t[8]);
  let E;
  t[9] !== w ||
  t[10] !== y ||
  t[11] !== C ||
  t[12] !== i.analyticsMathBlockType ||
  t[13] !== i.template ||
  t[14] !== x ||
  t[15] !== c ||
  t[16] !== g ||
  t[17] !== l ||
  t[18] !== f.data.matched_type ||
  t[19] !== f.data.widgetType ||
  t[20] !== f.data.widget_type ||
  t[21] !== p ||
  t[22] !== h?.conversationId ||
  t[23] !== h?.isStreaming ||
  t[24] !== h?.messageId
    ? ((E = (0, Q.jsx)(`span`, {
        className: `relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-default bg-surface shadow-sm`,
        children: x
          ? (0, Q.jsx)(`img`, {
              alt: g.formatMessage({
                id: `chatgpt.contentReferences.learningBlock.preview.image`,
                defaultMessage: `Learning block preview`,
                description: `Accessible description of a small preview image representing a collapsed interactive learning visualization in a ChatGPT conversation shown in Codex`,
              }),
              className: `size-full object-contain`,
              src: `${C}@1x.webp`,
              srcSet: `${C}@1x.webp 1x, ${C}@2x.webp 2x, ${C}@3x.webp 3x`,
              onError: () => {
                (ie(y),
                  n(p, N, {
                    action: k.CODEX_LEARNING_BLOCK_ACTION_THUMBNAIL_FAILED,
                    hasThumbnailAsset: !0,
                    learningBlockType: f.data.matched_type ?? void 0,
                    messageId: h?.messageId,
                    threadId: h?.conversationId,
                    widgetType:
                      f.data.widget_type ?? f.data.widgetType ?? void 0,
                  }));
              },
              onLoad: () => {
                n(p, N, {
                  action: k.CODEX_LEARNING_BLOCK_ACTION_THUMBNAIL_LOADED,
                  hasThumbnailAsset: !0,
                  learningBlockType: f.data.matched_type ?? void 0,
                  messageId: h?.messageId,
                  threadId: h?.conversationId,
                  widgetType: f.data.widget_type ?? f.data.widgetType ?? void 0,
                });
              },
            })
          : (0, Q.jsx)(we.Suspense, {
              fallback: null,
              children: (0, Q.jsx)(w, {
                analyticsMathBlockType: i.analyticsMathBlockType,
                content: l ?? ``,
                isActivelyStreaming: h?.isStreaming === !0,
                presentationMode: `thumbnail`,
                setContent: Ce.default,
                setValues: Ce.default,
                values: q(i.template, l, {
                  initialValues: c,
                  presentationMode: `thumbnail`,
                }),
              }),
            }),
      })),
      (t[9] = w),
      (t[10] = y),
      (t[11] = C),
      (t[12] = i.analyticsMathBlockType),
      (t[13] = i.template),
      (t[14] = x),
      (t[15] = c),
      (t[16] = g),
      (t[17] = l),
      (t[18] = f.data.matched_type),
      (t[19] = f.data.widgetType),
      (t[20] = f.data.widget_type),
      (t[21] = p),
      (t[22] = h?.conversationId),
      (t[23] = h?.isStreaming),
      (t[24] = h?.messageId),
      (t[25] = E))
    : (E = t[25]);
  let O;
  t[26] !== s || t[27] !== l
    ? ((O = l?.trim()
        ? s
        : (0, Q.jsx)(`span`, {
            className: `text-sm font-medium select-none`,
            children: (0, Q.jsx)(ee, {
              id: `chatgpt.contentReferences.learningBlock.preview.learnMore`,
              defaultMessage: `Learn more`,
              description: `Label in a collapsed interactive learning visualization preview when the visualization has no mathematical expression to show`,
            }),
          })),
      (t[26] = s),
      (t[27] = l),
      (t[28] = O))
    : (O = t[28]);
  let A;
  t[29] === O
    ? (A = t[30])
    : ((A = (0, Q.jsx)(`span`, {
        className: `relative z-10 min-w-0 overflow-hidden py-2 leading-none`,
        children: (0, Q.jsx)(`span`, {
          className: `inline-block`,
          children: O,
        }),
      })),
      (t[29] = O),
      (t[30] = A));
  let j;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Q.jsx)(`span`, {
        "aria-hidden": `true`,
        className: `flex size-8 shrink-0 items-center justify-center rounded-full border border-default`,
        children: (0, Q.jsx)(u, { asset: re }),
      })),
      (t[31] = j))
    : (j = t[31]);
  let M;
  return (
    t[32] !== d || t[33] !== r || t[34] !== T || t[35] !== E || t[36] !== A
      ? ((M = (0, Q.jsxs)(`button`, {
          ref: r,
          "aria-label": T,
          className: ae,
          type: `button`,
          onClick: d,
          children: [E, A, j],
        })),
        (t[32] = d),
        (t[33] = r),
        (t[34] = T),
        (t[35] = E),
        (t[36] = A),
        (t[37] = M))
      : (M = t[37]),
    M
  );
}
var Se, Ce, we, Q, Te;
function Ee() {
  return (Ee = e(() => {
    ((Se = P()),
      f(),
      s(),
      Y(),
      _(),
      (Ce = t(de(), 1)),
      T(),
      (we = x()),
      p(),
      g(),
      v(),
      c(),
      h(),
      z(),
      H(),
      (Q = w()),
      (Te = /^[a-z0-9]+(?:-[a-z0-9]+)*-v[1-9][0-9]*$/));
  }))();
}
function De({
  actions: e,
  block: t,
  children: r,
  onDismiss: i,
  fallback: o,
  initialValues: s,
  math: c,
  reference: l,
}) {
  let u = D(a),
    d = B(),
    [f, ee] = (0, Oe.useState)(!1),
    p = (0, Oe.useRef)(!1),
    m = (0, Oe.useRef)(null),
    h = (e) => {
      if (
        p.current === e ||
        ((p.current = e),
        ee(e),
        d?.messageId == null || !u.get(O).isChatgptBrowserReplacement)
      )
        return;
      let { conversationId: r, messageId: i } = d;
      (J(u, {
        widgetType: (l.data.widget_type ?? l.data.widgetType)?.trim() || void 0,
        widgetAffordance: e
          ? me.CHATGPT_WIDGET_AFFORDANCE_EXPAND_BUTTON
          : me.CHATGPT_WIDGET_AFFORDANCE_COLLAPSE_BUTTON,
        widgetActionTarget: `math_block`,
        messageId: i,
        conversationId: r,
      }),
        n(u, e ? W : G, {
          mathBlockType: t.analyticsMathBlockType,
          equation: c ?? ``,
          isInline: !1,
          messageId: i,
        }));
    };
  return (0, $.jsxs)($.Fragment, {
    children: [
      (0, $.jsx)(xe, {
        ref: m,
        block: t,
        fallback: o,
        initialValues: s,
        math: c,
        reference: l,
        onExpand: () => h(!0),
      }),
      (0, $.jsx)(ge, {
        actions: e(() => {
          (h(!1), i());
        }),
        open: f,
        returnFocusRef: m,
        onOpenChange: h,
        children: r,
      }),
    ],
  });
}
var Oe, $;
function ke() {
  return (ke = e(() => {
    (he(), K(), T(), (Oe = x()), v(), c(), H(), pe(), be(), Ee(), ($ = w()));
  }))();
}
ke();
export { De as ChatGptMobileLearningBlock };
//# sourceMappingURL=mobile-block-973f078b4624.js.map
