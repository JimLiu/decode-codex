import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ctn as t,
  Din as n,
  F6 as r,
  F9 as i,
  H6 as a,
  Hcn as o,
  I6 as s,
  I9 as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  R4 as p,
  Ret as m,
  Rin as ee,
  S5 as h,
  Stn as g,
  U6 as _,
  US as v,
  UT as y,
  Ucn as b,
  WT as x,
  X3 as S,
  YS as C,
  Z3 as w,
  ZS as T,
  _E as E,
  _tn as D,
  aS as O,
  att as k,
  b9 as A,
  cfn as j,
  d9 as M,
  dE as N,
  e3 as P,
  eC as te,
  eln as F,
  f7t as I,
  hE as L,
  htt as ne,
  itn as R,
  itt as z,
  ltn as re,
  met as B,
  mtt as ie,
  n3 as ae,
  n5 as V,
  o8 as H,
  oS as U,
  pE as oe,
  pet as se,
  r3 as ce,
  r5 as le,
  rS as ue,
  rtn as de,
  s8 as fe,
  sfn as pe,
  t3 as me,
  tC as he,
  tS as ge,
  u9 as _e,
  utn as ve,
  v6 as W,
  vtn as G,
  vtt as K,
  wtn as q,
  x5 as ye,
  xtn as be,
  y6 as xe,
  y7t as Se,
  y9 as Ce,
  z4 as we,
  zet as Te,
} from "./app-shared-122c56612a72.js";
import { n as Ee, t as De } from "./drawing-size-slider-ff08308adeb9.js";
import { l as Oe, o as ke, t as Ae } from "./sketch-df4e03bdab5b.js";
var J;
function je() {
  return (je = e(() => {
    (d(),
      (J = n({
        title: {
          id: `chatgpt.sketch.composer_modal.title`,
          defaultMessage: `Sketch editor`,
          description: `Accessible title for the sketch editor modal opened from the ChatGPT composer. It is announced to assistive technology and is not shown visually. Short modal title; no placeholders.`,
        },
        canvas: {
          id: `chatgpt.sketch.composer_modal.canvas.aria_label`,
          defaultMessage: `Sketch canvas`,
          description: `Accessible label for the interactive drawing canvas inside the sketch editor modal. Short control label; no placeholders.`,
        },
        close: {
          id: `chatgpt.sketch.composer_modal.close.button_label`,
          defaultMessage: `Close sketch editor`,
          description: `Accessible label for the icon button that closes the sketch editor without attaching the sketch. Short button label; no placeholders.`,
        },
        undo: {
          id: `chatgpt.sketch.composer_modal.undo.button_label`,
          defaultMessage: `Undo`,
          description: `Accessible label for the icon button that undoes the latest sketch edit. Short button label; no placeholders.`,
        },
        redo: {
          id: `chatgpt.sketch.composer_modal.redo.button_label`,
          defaultMessage: `Redo`,
          description: `Accessible label for the icon button that redoes the latest undone sketch edit. Short button label; no placeholders.`,
        },
        done: {
          id: `chatgpt.sketch.composer_modal.done.button_label`,
          defaultMessage: `Attach sketch`,
          description: `Accessible label for the checkmark button that finishes the sketch and attaches it to the composer. Short button label; no placeholders.`,
        },
        saving: {
          id: `chatgpt.sketch.composer_modal.saving.button_label`,
          defaultMessage: `Saving sketch`,
          description: `Accessible label for the disabled checkmark button while the sketch is being saved and attached. Short status label; no placeholders.`,
        },
        tools: {
          id: `chatgpt.sketch.composer_modal.tools.aria_label`,
          defaultMessage: `Drawing tools`,
          description: `Accessible label for the sketch editor toolbar containing drawing tool choices. Short group label; no placeholders.`,
        },
        colors: {
          id: `chatgpt.sketch.composer_modal.colors.legend`,
          defaultMessage: `Ink color`,
          description: `Accessible legend for the row of color choices in the sketch editor. Short group label; no placeholders.`,
        },
        select: {
          id: `chatgpt.sketch.composer_modal.tool.select`,
          defaultMessage: `Select`,
          description: `Accessible label for the sketch select tool, which selects, moves, and resizes objects. Short tool name; no placeholders.`,
        },
        pen: {
          id: `chatgpt.sketch.composer_modal.tool.pen`,
          defaultMessage: `Pen`,
          description: `Accessible label for the freehand pen tool in the sketch editor. Short tool name; no placeholders.`,
        },
        text: {
          id: `chatgpt.sketch.composer_modal.tool.text`,
          defaultMessage: `Text`,
          description: `Accessible label for the text tool in the sketch editor. Short tool name; no placeholders.`,
        },
        eraser: {
          id: `chatgpt.sketch.composer_modal.tool.eraser`,
          defaultMessage: `Eraser`,
          description: `Accessible label for the eraser tool in the sketch editor. Short tool name; no placeholders.`,
        },
        line: {
          id: `chatgpt.sketch.composer_modal.tool.line`,
          defaultMessage: `Line`,
          description: `Accessible label for the line shape tool in the sketch editor. Short tool name; no placeholders.`,
        },
        arrow: {
          id: `chatgpt.sketch.composer_modal.tool.arrow`,
          defaultMessage: `Arrow`,
          description: `Accessible label for the arrow shape tool in the sketch editor. Short tool name; no placeholders.`,
        },
        rectangle: {
          id: `chatgpt.sketch.composer_modal.tool.rectangle`,
          defaultMessage: `Rectangle`,
          description: `Accessible label for the rectangle shape tool in the sketch editor. Short tool name; no placeholders.`,
        },
        ellipse: {
          id: `chatgpt.sketch.composer_modal.tool.ellipse`,
          defaultMessage: `Ellipse`,
          description: `Accessible label for the ellipse shape tool in the sketch editor. Short tool name; no placeholders.`,
        },
        triangle: {
          id: `chatgpt.sketch.composer_modal.tool.triangle`,
          defaultMessage: `Triangle`,
          description: `Accessible label for the triangle shape tool in the sketch editor. Short tool name; no placeholders.`,
        },
        diamond: {
          id: `chatgpt.sketch.composer_modal.tool.diamond`,
          defaultMessage: `Diamond`,
          description: `Accessible label for the diamond shape tool in the sketch editor. Short tool name; no placeholders.`,
        },
        star: {
          id: `chatgpt.sketch.composer_modal.tool.star`,
          defaultMessage: `Star`,
          description: `Accessible label for the star shape tool in the sketch editor. Short tool name; no placeholders.`,
        },
        heart: {
          id: `chatgpt.sketch.composer_modal.tool.heart`,
          defaultMessage: `Heart`,
          description: `Accessible label for the heart shape tool in the sketch editor. Short tool name; no placeholders.`,
        },
        shapes: {
          id: `chatgpt.sketch.composer_modal.tool.shapes`,
          defaultMessage: `Shapes`,
          description: `Accessible label for the sketch toolbar menu containing shape tools. Short control label; no placeholders.`,
        },
        strokeWidth: {
          id: `chatgpt.sketch.composer_modal.stroke_width.aria_label`,
          defaultMessage: `Stroke width`,
          description: `Accessible label for the vertical slider that changes drawing stroke width. Short slider label; no placeholders.`,
        },
        eraserSize: {
          id: `chatgpt.sketch.composer_modal.eraser_size.aria_label`,
          defaultMessage: `Eraser size`,
          description: `Label for the brush-size slider shown when Eraser is selected in the ChatGPT sketch editor or image markup editor. It changes the diameter of the circular area erased, independently of pen thickness and text size. Short slider label; no placeholders.`,
        },
        textSize: {
          id: `chatgpt.sketch.composer_modal.text_size.aria_label`,
          defaultMessage: `Text size`,
          description: `Accessible label for the vertical slider that changes sketch text size. Short slider label; no placeholders.`,
        },
        customColor: {
          id: `chatgpt.sketch.composer_modal.color.custom`,
          defaultMessage: `Choose a custom color`,
          description: `Accessible label for the sketch color swatch that opens the native custom color picker. Short control label; no placeholders.`,
        },
        black: {
          id: `chatgpt.sketch.composer_modal.color.black`,
          defaultMessage: `Use black`,
          description: `Accessible label for the black sketch color swatch. Short button label; no placeholders.`,
        },
        white: {
          id: `chatgpt.sketch.composer_modal.color.white`,
          defaultMessage: `Use white`,
          description: `Accessible label for the white sketch color swatch shown on the dark sketch canvas. Short button label; no placeholders.`,
        },
        gray: {
          id: `chatgpt.sketch.composer_modal.color.gray`,
          defaultMessage: `Use gray`,
          description: `Accessible label for the gray sketch color swatch. Short button label; no placeholders.`,
        },
        brown: {
          id: `chatgpt.sketch.composer_modal.color.brown`,
          defaultMessage: `Use brown`,
          description: `Accessible label for the brown sketch color swatch. Short button label; no placeholders.`,
        },
        red: {
          id: `chatgpt.sketch.composer_modal.color.red`,
          defaultMessage: `Use red`,
          description: `Accessible label for the red sketch color swatch. Short button label; no placeholders.`,
        },
        orange: {
          id: `chatgpt.sketch.composer_modal.color.orange`,
          defaultMessage: `Use orange`,
          description: `Accessible label for the orange sketch color swatch. Short button label; no placeholders.`,
        },
        yellow: {
          id: `chatgpt.sketch.composer_modal.color.yellow`,
          defaultMessage: `Use yellow`,
          description: `Accessible label for the yellow sketch color swatch. Short button label; no placeholders.`,
        },
        green: {
          id: `chatgpt.sketch.composer_modal.color.green`,
          defaultMessage: `Use green`,
          description: `Accessible label for the green sketch color swatch. Short button label; no placeholders.`,
        },
        teal: {
          id: `chatgpt.sketch.composer_modal.color.teal`,
          defaultMessage: `Use teal`,
          description: `Accessible label for the teal sketch color swatch. Short button label; no placeholders.`,
        },
        cyan: {
          id: `chatgpt.sketch.composer_modal.color.cyan`,
          defaultMessage: `Use cyan`,
          description: `Accessible label for the cyan sketch color swatch. Short button label; no placeholders.`,
        },
        blue: {
          id: `chatgpt.sketch.composer_modal.color.blue`,
          defaultMessage: `Use blue`,
          description: `Accessible label for the blue sketch color swatch. Short button label; no placeholders.`,
        },
        indigo: {
          id: `chatgpt.sketch.composer_modal.color.indigo`,
          defaultMessage: `Use indigo`,
          description: `Accessible label for the indigo sketch color swatch. Short button label; no placeholders.`,
        },
        purple: {
          id: `chatgpt.sketch.composer_modal.color.purple`,
          defaultMessage: `Use purple`,
          description: `Accessible label for the purple sketch color swatch. Short button label; no placeholders.`,
        },
        pink: {
          id: `chatgpt.sketch.composer_modal.color.pink`,
          defaultMessage: `Use pink`,
          description: `Accessible label for the pink sketch color swatch. Short button label; no placeholders.`,
        },
      })));
  }))();
}
function Me(e) {
  let t = (0, Ne.c)(93),
    {
      editor: n,
      snapshot: r,
      disabled: i,
      isDarkMode: a,
      open: s,
      dismissalBoundary: c,
      onOpenChange: l,
      compact: d,
      preserveTextFocus: f,
      onBeforeChange: p,
      onPresetSelect: m,
    } = e,
    h = d !== void 0 && d,
    g = f !== void 0 && f,
    _ = ee(),
    v = (0, Y.useId)(),
    y = (0, Y.useId)(),
    b = (0, Y.useRef)(0),
    x = (0, Y.useRef)(void 0),
    S = (0, Y.useRef)(null),
    C = (0, Y.useRef)(null),
    w = (0, Y.useRef)(null),
    T = (0, Y.useRef)(null),
    E = a ? Fe : Pe,
    D;
  t[0] !== E || t[1] !== r
    ? ((D = () =>
        E.some((e) => {
          let { color: t } = e;
          return t === r.style.color;
        })
          ? null
          : r.style.color),
      (t[0] = E),
      (t[1] = r),
      (t[2] = D))
    : (D = t[2]);
  let [O, k] = (0, Y.useState)(D),
    A;
  if (t[3] !== E || t[4] !== r) {
    let e;
    (t[6] === r
      ? (e = t[7])
      : ((e = (e) => {
          let { color: t } = e;
          return t === r.style.color;
        }),
        (t[6] = r),
        (t[7] = e)),
      (A = E.some(e)),
      (t[3] = E),
      (t[4] = r),
      (t[5] = A));
  } else A = t[5];
  let j = !A,
    M = j ? r.style.color : O,
    N;
  t[8] !== n || t[9] !== p
    ? ((N = (e, t) => {
        (p?.(), n.setStyle({ color: e }, { historyGroup: t }));
        let r = n.getSnapshot();
        (r.activeTool === `eraser` ||
          (r.activeTool === `select` && r.selectionId == null)) &&
          n.setTool(`pen`);
      }),
      (t[8] = n),
      (t[9] = p),
      (t[10] = N))
    : (N = t[10]);
  let P = N,
    te;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = () => {
        (T.current?.(), (T.current = null), (x.current = void 0));
      }),
      (t[11] = te))
    : (te = t[11]);
  let F = te,
    I;
  t[12] === l
    ? (I = t[13])
    : ((I = () => {
        x.current != null && (F(), l(!1));
      }),
      (t[12] = l),
      (t[13] = I));
  let L = I,
    ne;
  t[14] !== L || t[15] !== c || t[16] !== v || t[17] !== l
    ? ((ne = () => {
        (F(), (x.current = `${v}-${(b.current += 1)}`), l(!0));
        let e = S.current?.ownerDocument.defaultView,
          t = (e) => {
            let t = e.target;
            if (t instanceof Node && C.current?.contains(t)) return;
            let n = c ?? w.current;
            (((t instanceof Element &&
              t.closest(`[data-sketch-canvas-surface]`) != null) ||
              (n != null && !(t instanceof Node && n.contains(t)))) &&
              (e.preventDefault(), e.stopPropagation()),
              L());
          };
        (e?.addEventListener(`pointerdown`, t, !0),
          (T.current = () => e?.removeEventListener(`pointerdown`, t, !0)));
      }),
      (t[14] = L),
      (t[15] = c),
      (t[16] = v),
      (t[17] = l),
      (t[18] = ne))
    : (ne = t[18]);
  let R = ne,
    z;
  t[19] === P
    ? (z = t[20])
    : ((z = (e) => {
        (k(e), P(e, x.current));
      }),
      (t[19] = P),
      (t[20] = z));
  let re = z,
    B = (0, Y.useEffectEvent)(F),
    ie = (0, Y.useEffectEvent)(L),
    ae = (0, Y.useEffectEvent)(re),
    V;
  t[21] !== ae || t[22] !== ie || t[23] !== B
    ? ((V = () => {
        let e = S.current,
          t = () => ie(),
          n = () => {
            (e != null && ae(e.value), ie());
          };
        return (
          e?.addEventListener(`cancel`, t),
          e?.addEventListener(`change`, n),
          () => {
            (e?.removeEventListener(`cancel`, t),
              e?.removeEventListener(`change`, n),
              B());
          }
        );
      }),
      (t[21] = ae),
      (t[22] = ie),
      (t[23] = B),
      (t[24] = V))
    : (V = t[24]);
  let H;
  (t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = []), (t[25] = H))
    : (H = t[25]),
    (0, Y.useEffect)(V, H));
  let U;
  t[26] !== i || t[27] !== B || t[28] !== s
    ? ((U = () => {
        (!s || i) && B();
      }),
      (t[26] = i),
      (t[27] = B),
      (t[28] = s),
      (t[29] = U))
    : (U = t[29]);
  let oe;
  (t[30] !== i || t[31] !== s
    ? ((oe = [i, s]), (t[30] = i), (t[31] = s), (t[32] = oe))
    : (oe = t[32]),
    (0, Y.useEffect)(U, oe));
  let se = h ? `grid grid-cols-7 p-0` : `flex px-1 py-1 browser:py-1.5`,
    ce;
  t[33] === se
    ? (ce = t[34])
    : ((ce = o(
        `pointer-events-auto mx-auto w-max items-center gap-2 border-0 select-none`,
        se,
      )),
      (t[33] = se),
      (t[34] = ce));
  let le;
  t[35] === _
    ? (le = t[36])
    : ((le = _.formatMessage(J.colors)), (t[35] = _), (t[36] = le));
  let ue;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, X.jsx)(`legend`, {
        className: `sr-only`,
        children: (0, X.jsx)(u, { ...J.colors }),
      })),
      (t[37] = ue))
    : (ue = t[37]);
  let de;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, X.jsx)(`span`, {
        className: `sr-only`,
        children: (0, X.jsx)(u, { ...J.customColor }),
      })),
      (t[38] = de))
    : (de = t[38]);
  let fe = `sketch-custom-color-${v}`,
    pe = M ?? `#a855f7`,
    me;
  t[39] !== M || t[40] !== R || t[41] !== P
    ? ((me = (e) => {
        (e.stopPropagation(), R(), M != null && P(M, x.current));
      }),
      (t[39] = M),
      (t[40] = R),
      (t[41] = P),
      (t[42] = me))
    : (me = t[42]);
  let he;
  t[43] !== R || t[44] !== re
    ? ((he = (e) => {
        (x.current ?? R(), re(e.currentTarget.value));
      }),
      (t[43] = R),
      (t[44] = re),
      (t[45] = he))
    : (he = t[45]);
  let ge;
  t[46] !== i ||
  t[47] !== y ||
  t[48] !== fe ||
  t[49] !== pe ||
  t[50] !== me ||
  t[51] !== he
    ? ((ge = (0, X.jsx)(`input`, {
        ref: S,
        "aria-describedby": y,
        className: `peer absolute inset-0 z-20 m-0 h-full w-full cursor-interaction touch-manipulation border-0 bg-transparent p-0 opacity-0 disabled:cursor-not-allowed`,
        disabled: i,
        name: fe,
        type: `color`,
        value: pe,
        onClick: me,
        onInput: he,
      })),
      (t[46] = i),
      (t[47] = y),
      (t[48] = fe),
      (t[49] = pe),
      (t[50] = me),
      (t[51] = he),
      (t[52] = ge))
    : (ge = t[52]);
  let _e = j
      ? `ring-2 ring-[#2c67c5] ring-offset-2`
      : `peer-enabled:peer-hover:scale-105 peer-enabled:peer-hover:ring-2 peer-enabled:peer-hover:ring-black/15 dark:peer-enabled:peer-hover:ring-white/25`,
    ve = a ? `ring-offset-[#212121]` : `ring-offset-white`,
    W;
  t[53] !== _e || t[54] !== ve
    ? ((W = o(
        `pointer-events-none relative z-10 size-full rounded-full bg-[conic-gradient(from_210deg,#ff375f_0deg,#ff9f0a_48deg,#ffd60a_92deg,#30d158_142deg,#64d2ff_202deg,#0a84ff_242deg,#5e5ce6_282deg,#bf5af2_324deg,#ff375f_360deg)] shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] transition-transform peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2c67c5] peer-disabled:opacity-50 motion-reduce:transition-none`,
        _e,
        ve,
      )),
      (t[53] = _e),
      (t[54] = ve),
      (t[55] = W))
    : (W = t[55]);
  let G;
  t[56] === M
    ? (G = t[57])
    : ((G =
        M != null &&
        (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(`span`, {
              className: `absolute inset-[3px] rounded-full bg-white`,
            }),
            (0, X.jsx)(`span`, {
              className: `absolute inset-[5px] rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.18)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]`,
              style: { backgroundColor: M },
            }),
          ],
        })),
      (t[56] = M),
      (t[57] = G));
  let K;
  t[58] !== W || t[59] !== G
    ? ((K = (0, X.jsx)(`span`, {
        "aria-hidden": !0,
        className: W,
        children: G,
      })),
      (t[58] = W),
      (t[59] = G),
      (t[60] = K))
    : (K = t[60]);
  let q;
  t[61] !== ge || t[62] !== K
    ? ((q = (0, X.jsxs)(`label`, {
        ref: C,
        className: `relative flex size-5 shrink-0 items-center justify-center rounded-full browser:size-6`,
        children: [de, ge, K],
      })),
      (t[61] = ge),
      (t[62] = K),
      (t[63] = q))
    : (q = t[63]);
  let ye;
  t[64] === j
    ? (ye = t[65])
    : ((ye = j
        ? (0, X.jsx)(u, {
            id: `chatgpt.sketch.composer_modal.color.custom.selected`,
            defaultMessage: `Selected`,
            description: `Accessible state description announced for the custom sketch color swatch when it is the active drawing color. Short status; no placeholders.`,
          })
        : (0, X.jsx)(u, {
            id: `chatgpt.sketch.composer_modal.color.custom.not_selected`,
            defaultMessage: `Not selected`,
            description: `Accessible state description announced for the custom sketch color swatch when it is not the active drawing color. Short status; no placeholders.`,
          })),
      (t[64] = j),
      (t[65] = ye));
  let be;
  t[66] !== y || t[67] !== ye
    ? ((be = (0, X.jsx)(`span`, { id: y, className: `sr-only`, children: ye })),
      (t[66] = y),
      (t[67] = ye),
      (t[68] = be))
    : (be = t[68]);
  let xe;
  if (
    t[69] !== i ||
    t[70] !== _ ||
    t[71] !== a ||
    t[72] !== m ||
    t[73] !== E ||
    t[74] !== g ||
    t[75] !== P ||
    t[76] !== r
  ) {
    let e;
    (t[78] !== i ||
    t[79] !== _ ||
    t[80] !== a ||
    t[81] !== m ||
    t[82] !== g ||
    t[83] !== P ||
    t[84] !== r
      ? ((e = (e) => {
          let { color: t, message: n } = e;
          return (0, X.jsx)(
            `button`,
            {
              className: o(
                `size-5 shrink-0 cursor-interaction rounded-full border border-black/20 shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c67c5] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none browser:size-6 dark:border-white/25`,
                r.style.color === t
                  ? `ring-2 ring-[#2c67c5] ring-offset-2`
                  : `enabled:hover:scale-105 enabled:hover:ring-2 enabled:hover:ring-black/15 dark:enabled:hover:ring-white/25`,
                a ? `ring-offset-[#212121]` : `ring-offset-white`,
              ),
              "aria-label": _.formatMessage(n),
              "aria-pressed": r.style.color === t,
              disabled: i,
              style: { backgroundColor: t },
              type: `button`,
              onPointerDown: (e) => {
                g && e.preventDefault();
              },
              onClick: () => {
                (P(t), m?.());
              },
            },
            t,
          );
        }),
        (t[78] = i),
        (t[79] = _),
        (t[80] = a),
        (t[81] = m),
        (t[82] = g),
        (t[83] = P),
        (t[84] = r),
        (t[85] = e))
      : (e = t[85]),
      (xe = E.map(e)),
      (t[69] = i),
      (t[70] = _),
      (t[71] = a),
      (t[72] = m),
      (t[73] = E),
      (t[74] = g),
      (t[75] = P),
      (t[76] = r),
      (t[77] = xe));
  } else xe = t[77];
  let Se;
  return (
    t[86] !== i ||
    t[87] !== ce ||
    t[88] !== le ||
    t[89] !== q ||
    t[90] !== be ||
    t[91] !== xe
      ? ((Se = (0, X.jsxs)(`fieldset`, {
          ref: w,
          className: ce,
          "aria-label": le,
          disabled: i,
          children: [ue, q, be, xe],
        })),
        (t[86] = i),
        (t[87] = ce),
        (t[88] = le),
        (t[89] = q),
        (t[90] = be),
        (t[91] = xe),
        (t[92] = Se))
      : (Se = t[92]),
    Se
  );
}
var Ne, Y, X, Pe, Fe;
function Ie() {
  return (Ie = e(() => {
    ((Ne = pe()),
      b(),
      (Y = j()),
      d(),
      je(),
      (X = F()),
      (Pe = [
        { color: `#000000`, message: J.black },
        { color: `#6b7280`, message: J.gray },
        { color: `#92400e`, message: J.brown },
        { color: `#dc2626`, message: J.red },
        { color: `#f97316`, message: J.orange },
        { color: `#f59e0b`, message: J.yellow },
        { color: `#16a34a`, message: J.green },
        { color: `#0d9488`, message: J.teal },
        { color: `#06b6d4`, message: J.cyan },
        { color: `#2563eb`, message: J.blue },
        { color: `#4f46e5`, message: J.indigo },
        { color: `#9333ea`, message: J.purple },
        { color: `#db2777`, message: J.pink },
      ]),
      (Fe = [{ color: `#ffffff`, message: J.white }, ...Pe.slice(1)]));
  }))();
}
function Le(e) {
  return e !== `select` && e !== `text` && e !== `comment`;
}
var Re, ze, Be;
function Ve() {
  return (Ve = e(() => {
    ((Re = [
      `line`,
      `arrow`,
      `rectangle`,
      `ellipse`,
      `triangle`,
      `diamond`,
      `star`,
      `heart`,
    ]),
      (ze = [`select`, `pen`, `text`, `shapes`, `eraser`]),
      (Be = [`pen`, `shapes`, `eraser`]));
  }))();
}
function He(e) {
  let t = (0, Ge.c)(35),
    {
      activeTool: n,
      disabled: r,
      isMobile: i,
      isUnifiedViewerEnabled: a,
      open: o,
      onOpenChange: s,
      onToolChange: c,
      tools: l,
      leadingControls: u,
      children: d,
      trailingControls: f,
    } = e,
    p = a !== void 0 && a,
    m = l === void 0 ? (i ? Be : ze) : l,
    h = ee(),
    g = (0, Z.useRef)(!1),
    _ = (0, Z.useRef)(null),
    v;
  t[0] === s ? (v = t[1]) : ((v = () => s(!1)), (t[0] = s), (t[1] = v));
  let y = (0, Z.useEffectEvent)(v),
    b;
  t[2] === y ? (b = t[3]) : ((b = () => () => y()), (t[2] = y), (t[3] = b));
  let x;
  (t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = []), (t[4] = x))
    : (x = t[4]),
    (0, Z.useEffect)(b, x));
  let S;
  t[5] !== y || t[6] !== r || t[7] !== o
    ? ((S = () => {
        let e = _.current;
        if (!o || r || e == null) return;
        let t = e.ownerDocument,
          n = e.closest(`[role="dialog"]`),
          i = (r) => {
            let i = r.target,
              a = e.getAttribute(`aria-controls`),
              o = a == null ? null : t.getElementById(a);
            !(i instanceof Node) ||
              e.contains(i) ||
              o?.contains(i) ||
              (((i instanceof Element &&
                i.closest(`[data-sketch-canvas-surface]`) != null) ||
                (n != null && !n.contains(i))) &&
                (r.preventDefault(), r.stopPropagation()),
              y());
          };
        return (
          t.addEventListener(`pointerdown`, i, !0),
          () => t.removeEventListener(`pointerdown`, i, !0)
        );
      }),
      (t[5] = y),
      (t[6] = r),
      (t[7] = o),
      (t[8] = S))
    : (S = t[8]);
  let C;
  (t[9] !== r || t[10] !== o
    ? ((C = [r, o]), (t[9] = r), (t[10] = o), (t[11] = C))
    : (C = t[11]),
    (0, Z.useEffect)(S, C));
  let w;
  t[12] === h
    ? (w = t[13])
    : ((w = h.formatMessage(J.tools)), (t[12] = h), (t[13] = w));
  let T = p
      ? `flex min-w-0 items-center`
      : `flex max-w-full items-center gap-0.5 rounded-full border border-default bg-surface-elevated p-1 text-default shadow-sm`,
    E;
  t[14] !== n ||
  t[15] !== r ||
  t[16] !== h ||
  t[17] !== i ||
  t[18] !== p ||
  t[19] !== s ||
  t[20] !== c ||
  t[21] !== o ||
  t[22] !== m
    ? ((E = m.map((e) =>
        e === `shapes`
          ? (0, Q.jsxs)(
              ge,
              {
                open: o && !r,
                onOpenChange: s,
                children: [
                  (0, Q.jsx)(O, {
                    asChild: !0,
                    children: (0, Q.jsx)(Ue, {
                      ref: _,
                      isUnifiedViewerEnabled: p,
                      "aria-label": h.formatMessage(J.shapes),
                      "aria-pressed": Re.some((e) => e === n),
                      disabled: r,
                      title: h.formatMessage(J.shapes),
                      onPointerDown: (e) => {
                        ((g.current = !0), e.preventDefault(), i && s(!o));
                      },
                      onClick: (e) => {
                        (e.preventDefault(),
                          e.stopPropagation(),
                          e.detail === 0
                            ? ((g.current = !1), s(!o))
                            : i || s(!o));
                      },
                      onKeyDown: () => {
                        g.current = !1;
                      },
                      children: (0, Q.jsx)(L, { icon: { 16: Ce, 20: A } }),
                    }),
                  }),
                  (0, Q.jsx)(ue, {
                    "aria-label": h.formatMessage(J.shapes),
                    align: `center`,
                    collisionPadding: 10,
                    opaque: !0,
                    side: p ? `top` : `bottom`,
                    sideOffset: 4,
                    size: `content`,
                    onEscapeKeyDown: (e) => {
                      (e.stopPropagation(), (g.current = !1));
                    },
                    onKeyDown: () => {
                      g.current = !1;
                    },
                    onOpenAutoFocus: (e) => {
                      g.current && e.preventDefault();
                    },
                    onCloseAutoFocus: (e) => {
                      (!i && g.current && e.preventDefault(), (g.current = !1));
                    },
                    children: (0, Q.jsx)(`div`, {
                      className: `grid grid-cols-4 grid-rows-2 gap-0.5`,
                      children: Re.map((e) =>
                        (0, Q.jsx)(
                          Ue,
                          {
                            "aria-label": h.formatMessage(J[e]),
                            "aria-pressed": n === e,
                            disabled: r,
                            title: h.formatMessage(J[e]),
                            onPointerDown: (e) => {
                              i || e.preventDefault();
                            },
                            onClick: () => {
                              (i && (g.current = !1), c(e), s(!1));
                            },
                            children: Ke[e],
                          },
                          e,
                        ),
                      ),
                    }),
                  }),
                ],
              },
              e,
            )
          : (0, Q.jsx)(
              Ue,
              {
                isUnifiedViewerEnabled: p,
                "aria-label": h.formatMessage(J[e]),
                "aria-pressed": n === e,
                disabled: r,
                title: h.formatMessage(J[e]),
                onPointerDown: (e) => {
                  i || e.preventDefault();
                },
                onClick: () => c(e),
                children: Ke[e],
              },
              e,
            ),
      )),
      (t[14] = n),
      (t[15] = r),
      (t[16] = h),
      (t[17] = i),
      (t[18] = p),
      (t[19] = s),
      (t[20] = c),
      (t[21] = o),
      (t[22] = m),
      (t[23] = E))
    : (E = t[23]);
  let D;
  t[24] !== d || t[25] !== u || t[26] !== E
    ? ((D = (0, Q.jsxs)(`div`, {
        className: `no-scrollbar flex min-w-0 items-center gap-0.5 overflow-x-auto`,
        children: [u, E, d],
      })),
      (t[24] = d),
      (t[25] = u),
      (t[26] = E),
      (t[27] = D))
    : (D = t[27]);
  let k;
  t[28] !== D || t[29] !== T || t[30] !== f
    ? ((k = (0, Q.jsxs)(`div`, { className: T, children: [D, f] })),
      (t[28] = D),
      (t[29] = T),
      (t[30] = f),
      (t[31] = k))
    : (k = t[31]);
  let j;
  return (
    t[32] !== k || t[33] !== w
      ? ((j = (0, Q.jsx)(`fieldset`, {
          className: `pointer-events-auto m-0 min-w-0 border-0 p-0 select-none`,
          "aria-label": w,
          children: k,
        })),
        (t[32] = k),
        (t[33] = w),
        (t[34] = j))
      : (j = t[34]),
    j
  );
}
function Ue(e) {
  let t = (0, Ge.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ isUnifiedViewerEnabled: r, ...n } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r));
  let i = r !== void 0 && r,
    a = n[`aria-pressed`] === !0 ? `segmentedSelected` : `ghostSecondary`,
    o = i ? `large` : `full`,
    s = i ? `imageToolbar` : `composer`,
    c;
  return (
    t[3] !== n || t[4] !== a || t[5] !== o || t[6] !== s
      ? ((c = (0, Q.jsx)(l, {
          ...n,
          color: a,
          radius: o,
          size: s,
          type: `button`,
          uniform: !0,
        })),
        (t[3] = n),
        (t[4] = a),
        (t[5] = o),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function We(e) {
  let t = (0, Ge.c)(59),
    {
      className: n,
      editor: r,
      forceExpanded: i,
      snapshot: a,
      disabled: o,
      viewportScale: s,
    } = e,
    c = s === void 0 ? 1 : s,
    l = ee(),
    u = (0, Z.useId)(),
    d = (0, Z.useRef)(0),
    f = (0, Z.useRef)(void 0),
    [p, m] = (0, Z.useState)(null),
    h,
    g,
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w,
    T,
    E,
    D;
  if (
    t[0] !== n ||
    t[1] !== l ||
    t[2] !== p ||
    t[3] !== a.activeTool ||
    t[4] !== a.document.objects ||
    t[5] !== a.drawingWidthPx ||
    t[6] !== a.eraserSizePx ||
    t[7] !== a.hasPendingTextEdit ||
    t[8] !== a.selectionId ||
    t[9] !== a.style.width ||
    t[10] !== a.textSizePx ||
    t[11] !== c
  ) {
    let e;
    (t[25] === a.selectionId
      ? (e = t[26])
      : ((e = (e) => e.id === a.selectionId),
        (t[25] = a.selectionId),
        (t[26] = e)),
      (w = a.document.objects.find(e)),
      (y = a.activeTool === `text` || w?.kind === `text`),
      (v = a.activeTool === `eraser`),
      (_ = !v && w?.kind === `ink`),
      (g = a.activeTool === `comment` || w?.kind === `comment`),
      t[27] !== g ||
      t[28] !== y ||
      t[29] !== a.drawingWidthPx ||
      t[30] !== a.textSizePx
        ? ((C = g ? void 0 : a.drawingWidthPx),
          y && (C = a.textSizePx),
          (t[27] = g),
          (t[28] = y),
          (t[29] = a.drawingWidthPx),
          (t[30] = a.textSizePx),
          (t[31] = C))
        : (C = t[31]),
      (D = a.style.width),
      v
        ? (D = a.eraserSizePx)
        : C != null && (D = w == null ? C : a.style.width * c));
    let r = `stroke`;
    if (
      (v ? (r = `eraser`) : y && (r = `text`),
      (S = {
        stroke: {
          min: Math.min(C == null ? 2 : 1, D),
          max: Math.max(C == null ? 48 : 32, D),
          name: `sketch-stroke-width`,
          label: J.strokeWidth,
        },
        text: {
          min: Math.min(8, D),
          max: Math.max(128, D),
          name: `sketch-text-size`,
          label: J.textSize,
        },
        eraser: {
          min: 4,
          max: 96,
          name: `sketch-eraser-size`,
          label: J.eraserSize,
        },
      }[r]),
      ({ min: x, max: b } = S),
      !v && (w != null || a.hasPendingTextEdit))
    ) {
      let e = w?.id ?? null,
        t = p?.objectId === e && p.viewportScale === c;
      (t && ((x = Math.min(x, p.min)), (b = Math.max(b, p.max))),
        (!t || p.min !== x || p.max !== b) &&
          m({ objectId: e, viewportScale: c, min: x, max: b }));
    } else p != null && m(null);
    ((h = De),
      (T = n),
      (E = l.formatMessage(S.label)),
      (t[0] = n),
      (t[1] = l),
      (t[2] = p),
      (t[3] = a.activeTool),
      (t[4] = a.document.objects),
      (t[5] = a.drawingWidthPx),
      (t[6] = a.eraserSizePx),
      (t[7] = a.hasPendingTextEdit),
      (t[8] = a.selectionId),
      (t[9] = a.style.width),
      (t[10] = a.textSizePx),
      (t[11] = c),
      (t[12] = h),
      (t[13] = g),
      (t[14] = _),
      (t[15] = v),
      (t[16] = y),
      (t[17] = b),
      (t[18] = x),
      (t[19] = S),
      (t[20] = C),
      (t[21] = w),
      (t[22] = T),
      (t[23] = E),
      (t[24] = D));
  } else
    ((h = t[12]),
      (g = t[13]),
      (_ = t[14]),
      (v = t[15]),
      (y = t[16]),
      (b = t[17]),
      (x = t[18]),
      (S = t[19]),
      (C = t[20]),
      (w = t[21]),
      (T = t[22]),
      (E = t[23]),
      (D = t[24]));
  let O = o || _ || (!v && g),
    k;
  t[32] !== l || t[33] !== _
    ? ((k = _
        ? l.formatMessage({
            id: `chatgpt.sketch.composer_modal.stroke_width.erased_help_text`,
            defaultMessage: `Width cannot be changed after partial erasing. Use the selection handles to resize.`,
            description: `Tooltip on the disabled stroke-width slider in Sketch and image Markup when the selected drawing has been partially erased. Erasing preserves the remaining painted shape but removes its editable stroke path, so users can resize it with the handles around the selection instead. Width means the thickness of the drawn line. Two short explanatory sentences; no placeholders.`,
          })
        : void 0),
      (t[32] = l),
      (t[33] = _),
      (t[34] = k))
    : (k = t[34]);
  let A;
  t[35] === u
    ? (A = t[36])
    : ((A = () => {
        f.current = `${u}-${(d.current += 1)}`;
      }),
      (t[35] = u),
      (t[36] = A));
  let j;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = () => {
        f.current = void 0;
      }),
      (t[37] = j))
    : (j = t[37]);
  let M;
  t[38] !== r ||
  t[39] !== v ||
  t[40] !== y ||
  t[41] !== C ||
  t[42] !== w ||
  t[43] !== c
    ? ((M = (e) => {
        v
          ? r.setEraserSize(e)
          : C != null && w == null
            ? y
              ? r.setTextSize(e)
              : r.setDrawingWidth(e)
            : r.setStyle(
                { width: C == null ? e : e / c },
                { historyGroup: f.current },
              );
      }),
      (t[38] = r),
      (t[39] = v),
      (t[40] = y),
      (t[41] = C),
      (t[42] = w),
      (t[43] = c),
      (t[44] = M))
    : (M = t[44]);
  let N;
  return (
    t[45] !== h ||
    t[46] !== i ||
    t[47] !== y ||
    t[48] !== b ||
    t[49] !== x ||
    t[50] !== S.name ||
    t[51] !== T ||
    t[52] !== E ||
    t[53] !== O ||
    t[54] !== k ||
    t[55] !== A ||
    t[56] !== M ||
    t[57] !== D
      ? ((N = (0, Q.jsx)(h, {
          className: T,
          "aria-label": E,
          disabled: O,
          forceExpanded: i,
          min: x,
          max: b,
          name: S.name,
          preserveTextFocus: y,
          title: k,
          value: D,
          onInteractionStart: A,
          onInteractionEnd: j,
          onValueChange: M,
        })),
        (t[45] = h),
        (t[46] = i),
        (t[47] = y),
        (t[48] = b),
        (t[49] = x),
        (t[50] = S.name),
        (t[51] = T),
        (t[52] = E),
        (t[53] = O),
        (t[54] = k),
        (t[55] = A),
        (t[56] = M),
        (t[57] = D),
        (t[58] = N))
      : (N = t[58]),
    N
  );
}
var Ge, Z, Q, Ke;
function qe() {
  return (qe = e(() => {
    ((Ge = pe()),
      Ae(),
      (Z = j()),
      d(),
      f(),
      Ee(),
      K(),
      U(),
      E(),
      je(),
      Ve(),
      (Q = F()),
      (Ke = {
        select: (0, Q.jsx)(L, {
          className: `translate-x-px translate-y-px`,
          icon: { 16: r, 20: s },
        }),
        text: (0, Q.jsx)(L, { icon: { 16: m, 20: Te } }),
        pen: (0, Q.jsx)(L, { icon: { 16: i, 20: c } }),
        eraser: (0, Q.jsx)(L, { icon: { 16: H, 20: fe } }),
        line: (0, Q.jsx)(L, { icon: { 16: ye, 20: h } }),
        arrow: (0, Q.jsx)(L, { icon: { 16: p, 20: we } }),
        rectangle: (0, Q.jsx)(L, { icon: { 16: _e, 20: M } }),
        ellipse: (0, Q.jsx)(L, { icon: { 16: W, 20: xe } }),
        triangle: (0, Q.jsx)(L, { icon: { 16: z, 20: k } }),
        diamond: (0, Q.jsx)(L, { icon: { 16: a, 20: _ } }),
        star: (0, Q.jsx)(L, { icon: { 16: se, 20: B } }),
        heart: (0, Q.jsx)(L, { icon: { 16: V, 20: le } }),
      }));
  }))();
}
function Je(e) {
  let n = (0, Ye.c)(67),
    r,
    i,
    a,
    s,
    c,
    l;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]), (s = n[4]), (c = n[5]), (l = n[6]))
    : (({
        children: r,
        contentProps: i,
        overlayClassName: s,
        shouldIgnoreClickOutside: l,
        onRequestClose: a,
        ...c
      } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = s),
      (n[5] = c),
      (n[6] = l));
  let u = oe(),
    d = Se(x),
    f = R(),
    p = G(0),
    m = (0, Xe.useRef)(null),
    ee = (0, Xe.useRef)(null),
    h = (0, Xe.useRef)(0),
    _ = (0, Xe.useRef)(l),
    v = (0, Xe.useRef)(null),
    [y, b] = (0, Xe.useState)(!1),
    S;
  n[7] === d
    ? (S = n[8])
    : ((S = d ? { duration: 0 } : Qe), (n[7] = d), (n[8] = S));
  let C = S,
    w,
    E;
  (n[9] === l
    ? ((w = n[10]), (E = n[11]))
    : ((w = () => {
        _.current = l;
      }),
      (E = [l]),
      (n[9] = l),
      (n[10] = w),
      (n[11] = E)),
    (0, Xe.useLayoutEffect)(w, E));
  let D, O;
  (n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = () => () => {
        ((h.current += 1),
          ee.current?.stop(),
          v.current != null && cancelAnimationFrame(v.current));
      }),
      (O = []),
      (n[12] = D),
      (n[13] = O))
    : ((D = n[12]), (O = n[13])),
    (0, Xe.useEffect)(D, O));
  let k;
  n[14] !== p || n[15] !== C
    ? ((k = () => {
        (b(!1),
          (ee.current = re(p, 0, C)),
          (v.current = requestAnimationFrame(() => m.current?.focus())));
      }),
      (n[14] = p),
      (n[15] = C),
      (n[16] = k))
    : (k = n[16]);
  let A = k,
    j;
  n[17] !== y ||
  n[18] !== p ||
  n[19] !== a ||
  n[20] !== A ||
  n[21] !== l ||
  n[22] !== C
    ? ((j = async () => {
        if (l || y || m.current == null) return;
        b(!0);
        let e = (h.current += 1);
        if (
          ((ee.current = re(p, m.current.offsetHeight, C)),
          await ee.current,
          e === h.current)
        ) {
          if (_.current) {
            A();
            return;
          }
          a(A);
        }
      }),
      (n[17] = y),
      (n[18] = p),
      (n[19] = a),
      (n[20] = A),
      (n[21] = l),
      (n[22] = C),
      (n[23] = j))
    : (j = n[23]);
  let M = j,
    N;
  n[24] === u
    ? (N = n[25])
    : ((N = (e) => {
        let { x: t, y: n } = e;
        return { x: t / u, y: n / u };
      }),
      (n[24] = u),
      (n[25] = N));
  let P;
  n[26] === i
    ? (P = n[27])
    : ((P = { ...i, asChild: !0 }), (n[26] = i), (n[27] = P));
  let te = y && `opacity-0`,
    F;
  n[28] !== s || n[29] !== te
    ? ((F = o(s, te)), (n[28] = s), (n[29] = te), (n[30] = F))
    : (F = n[30]);
  let I = l || y,
    L;
  n[31] === M
    ? (L = n[32])
    : ((L = (e) => {
        e || M();
      }),
      (n[31] = M),
      (n[32] = L));
  let ne;
  n[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = { y: 0 }), (n[33] = ne))
    : (ne = n[33]);
  let z;
  n[34] === d
    ? (z = n[35])
    : ((z = !d && { y: `100%` }), (n[34] = d), (n[35] = z));
  let B;
  n[36] === p ? (B = n[37]) : ((B = { y: p }), (n[36] = p), (n[37] = B));
  let ie;
  n[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = { top: 0 }), (n[38] = ie))
    : (ie = n[38]);
  let ae;
  n[39] !== f || n[40] !== y || n[41] !== l
    ? ((ae = (e) => {
        e.target === e.currentTarget && !l && !y && f.start(e);
      }),
      (n[39] = f),
      (n[40] = y),
      (n[41] = l),
      (n[42] = ae))
    : (ae = n[42]);
  let V;
  n[43] !== M || n[44] !== p || n[45] !== l || n[46] !== C
    ? ((V = (e, t) => {
        let n = m.current?.offsetHeight ?? 0;
        !l && (p.get() > n / 2 || t.velocity.y > 500)
          ? M()
          : (ee.current = re(p, 0, C));
      }),
      (n[43] = M),
      (n[44] = p),
      (n[45] = l),
      (n[46] = C),
      (n[47] = V))
    : (V = n[47]);
  let H;
  n[48] !== r ||
  n[49] !== f ||
  n[50] !== y ||
  n[51] !== z ||
  n[52] !== B ||
  n[53] !== ae ||
  n[54] !== V ||
  n[55] !== C
    ? ((H = (0, Ze.jsx)(g.div, {
        ref: m,
        className: `touch-pan-x`,
        inert: y,
        animate: ne,
        initial: z,
        transition: C,
        style: B,
        drag: `y`,
        dragControls: f,
        dragConstraints: ie,
        dragElastic: 0,
        dragListener: !1,
        dragMomentum: !1,
        onPointerDown: ae,
        onDragEnd: V,
        children: r,
      })),
      (n[48] = r),
      (n[49] = f),
      (n[50] = y),
      (n[51] = z),
      (n[52] = B),
      (n[53] = ae),
      (n[54] = V),
      (n[55] = C),
      (n[56] = H))
    : (H = n[56]);
  let U;
  n[57] !== c ||
  n[58] !== F ||
  n[59] !== I ||
  n[60] !== L ||
  n[61] !== H ||
  n[62] !== P
    ? ((U = (0, Ze.jsx)(T, {
        ...c,
        contentProps: P,
        overlayClassName: F,
        shouldIgnoreClickOutside: I,
        onOpenChange: L,
        children: H,
      })),
      (n[57] = c),
      (n[58] = F),
      (n[59] = I),
      (n[60] = L),
      (n[61] = H),
      (n[62] = P),
      (n[63] = U))
    : (U = n[63]);
  let se;
  return (
    n[64] !== U || n[65] !== N
      ? ((se = (0, Ze.jsx)(t, { transformPagePoint: N, children: U })),
        (n[64] = U),
        (n[65] = N),
        (n[66] = se))
      : (se = n[66]),
    se
  );
}
var Ye, Xe, Ze, Qe;
function $e() {
  return ($e = e(() => {
    ((Ye = pe()),
      b(),
      ve(),
      be(),
      q(),
      de(),
      D(),
      I(),
      (Xe = j()),
      N(),
      he(),
      y(),
      (Ze = F()),
      (Qe = { type: `spring`, stiffness: 350, damping: 28, mass: 0.65 }));
  }))();
}
function et(e) {
  let t = (0, ot.c)(130),
    {
      allowCloseWhileSaving: n,
      editor: r,
      canSave: i,
      doneLabel: a,
      isSaving: o,
      isDarkMode: s,
      onRequestClose: c,
      onDone: l,
    } = e,
    d = n !== void 0 && n,
    f = ee(),
    p = oe(),
    [m] = (0, st.useState)(rt),
    [h, g] = (0, st.useState)(null),
    [_, y] = (0, st.useState)(null),
    [b, C] = (0, st.useState)(null),
    E = Se(x),
    D;
  t[0] === E ? (D = t[1]) : ((D = () => !E), (t[0] = E), (t[1] = D));
  let [O, k] = (0, st.useState)(D),
    A = (0, st.useRef)(`pen`),
    j = Oe(r),
    M = !i || o,
    N = o && !d,
    F;
  t[2] !== a || t[3] !== f || t[4] !== o
    ? ((F = o ? f.formatMessage(J.saving) : (a ?? f.formatMessage(J.done))),
      (t[2] = a),
      (t[3] = f),
      (t[4] = o),
      (t[5] = F))
    : (F = t[5]);
  let I = F;
  M && b != null && C(null);
  let R = M || j.effectiveDocument.objects.length === 0,
    z = s ? `#212121` : `#ffffff`,
    re,
    B;
  (t[6] === O
    ? ((re = t[7]), (B = t[8]))
    : ((re = () => {
        if (!O) return;
        let e = window.setTimeout(() => k(!1), 600);
        return () => window.clearTimeout(e);
      }),
      (B = [O]),
      (t[6] = O),
      (t[7] = re),
      (t[8] = B)),
    (0, st.useEffect)(re, B));
  let V, H;
  (t[9] === h
    ? ((V = t[10]), (H = t[11]))
    : ((V = () => {
        if (h == null) return;
        let e = () => {
          let e = h.clientWidth,
            t = h.clientHeight;
          e <= 0 ||
            t <= 0 ||
            y((n) =>
              n?.width === e && n.height === t ? n : { width: e, height: t },
            );
        };
        e();
        let t = new ResizeObserver(e);
        return (t.observe(h), () => t.disconnect());
      }),
      (H = [h]),
      (t[9] = h),
      (t[10] = V),
      (t[11] = H)),
    (0, st.useLayoutEffect)(V, H));
  let U, se;
  (t[12] !== r ||
  t[13] !== m ||
  t[14] !== j.activeTool ||
  t[15] !== j.selectionId
    ? ((U = () => {
        m &&
          (Le(j.activeTool)
            ? ((A.current = j.activeTool),
              j.selectionId != null && r.clearSelection())
            : j.activeTool === `select` && r.setTool(A.current));
      }),
      (se = [r, m, j.activeTool, j.selectionId]),
      (t[12] = r),
      (t[13] = m),
      (t[14] = j.activeTool),
      (t[15] = j.selectionId),
      (t[16] = U),
      (t[17] = se))
    : ((U = t[16]), (se = t[17])),
    (0, st.useLayoutEffect)(U, se));
  let le;
  t[18] !== z || t[19] !== h || t[20] !== _ || t[21] !== p
    ? ((le = (e) => {
        if (h == null || _ == null) return null;
        let t = h.getBoundingClientRect(),
          n = h.ownerDocument.defaultView?.visualViewport,
          r = Math.min(t.width / _.width, t.height / _.height);
        return {
          left:
            (t.left +
              (n?.offsetLeft ?? 0) +
              (t.width - _.width * r) / 2 +
              e.x * r) /
            p,
          top:
            (t.top +
              (n?.offsetTop ?? 0) +
              (t.height - _.height * r) / 2 +
              e.y * r) /
            p,
          width: (e.width * r) / p,
          height: (e.height * r) / p,
          backgroundColor: z,
          borderRadius: 12,
        };
      }),
      (t[18] = z),
      (t[19] = h),
      (t[20] = _),
      (t[21] = p),
      (t[22] = le))
    : (le = t[22]);
  let ue = le,
    de;
  t[23] !== N || t[24] !== c
    ? ((de = () => {
        N || c();
      }),
      (t[23] = N),
      (t[24] = c),
      (t[25] = de))
    : (de = t[25]);
  let fe = de,
    pe = m ? Je : T,
    he = m ? `sheet` : `square`,
    ge = m ? `pb-4` : void 0,
    _e = E ? void 0 : `transition-opacity duration-250 starting:opacity-0`,
    ve = N || b != null,
    W;
  t[26] !== m || t[27] !== p
    ? ((W = m ? { height: `calc(70dvh / ${p} + 1rem)` } : void 0),
      (t[26] = m),
      (t[27] = p),
      (t[28] = W))
    : (W = t[28]);
  let G;
  t[29] !== N || t[30] !== r || t[31] !== o
    ? ((G = (e) => {
        let t = r.getSnapshot();
        (N ||
          (!o &&
            e.target instanceof Element &&
            e.target.closest(`[data-sketch-canvas-surface]`) != null &&
            (t.hasActiveGesture ||
              t.hasPendingTextEdit ||
              t.selectionId != null ||
              t.activeTool === `text`))) &&
          e.preventDefault();
      }),
      (t[29] = N),
      (t[30] = r),
      (t[31] = o),
      (t[32] = G))
    : (G = t[32]);
  let K;
  t[33] !== W || t[34] !== G
    ? ((K = {
        "aria-describedby": void 0,
        style: W,
        shouldStopPointerDownPropagation: !1,
        onOpenAutoFocus: nt,
        onEscapeKeyDown: G,
      }),
      (t[33] = W),
      (t[34] = G),
      (t[35] = K))
    : (K = t[35]);
  let q;
  t[36] === fe
    ? (q = t[37])
    : ((q = (e) => {
        e || fe();
      }),
      (t[36] = fe),
      (t[37] = q));
  let ye;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = (0, $.jsx)(te, {
        className: `sr-only`,
        children: (0, $.jsx)(u, { ...J.title }),
      })),
      (t[38] = ye))
    : (ye = t[38]);
  let be;
  t[39] !== R || t[40] !== ue || t[41] !== l
    ? ((be = (e) => {
        (e.preventDefault(), e.stopPropagation(), R || l(ue));
      }),
      (t[39] = R),
      (t[40] = ue),
      (t[41] = l),
      (t[42] = be))
    : (be = t[42]);
  let xe;
  t[43] === b
    ? (xe = t[44])
    : ((xe = (e) => {
        b != null &&
          e.target instanceof Element &&
          e.target.closest(`[data-sketch-canvas-surface]`) != null &&
          e.preventDefault();
      }),
      (t[43] = b),
      (t[44] = xe));
  let Ce;
  t[45] !== z ||
  t[46] !== h ||
  t[47] !== M ||
  t[48] !== r ||
  t[49] !== f ||
  t[50] !== _ ||
  t[51] !== p
    ? ((Ce =
        _ != null &&
        (0, $.jsx)(`div`, {
          className: `absolute top-0 left-0`,
          style: { zoom: 1 / p, width: _.width * p, height: _.height * p },
          children: (0, $.jsx)(ke, {
            "aria-label": f.formatMessage(J.canvas),
            className: `h-full w-full`,
            backgroundColor: z,
            clipboardScope: h,
            editor: r,
            surfaceSize: _,
            readOnly: M,
          }),
        })),
      (t[45] = z),
      (t[46] = h),
      (t[47] = M),
      (t[48] = r),
      (t[49] = f),
      (t[50] = _),
      (t[51] = p),
      (t[52] = Ce))
    : (Ce = t[52]);
  let we;
  t[53] === f
    ? (we = t[54])
    : ((we = f.formatMessage(J.close)), (t[53] = f), (t[54] = we));
  let Te;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (0, $.jsx)(L, { icon: { 16: ie, 20: ne } })), (t[55] = Te))
    : (Te = t[55]);
  let Ee;
  t[56] !== N || t[57] !== fe || t[58] !== we
    ? ((Ee = (0, $.jsx)(`div`, {
        className: `absolute inset-y-0 start-0 flex items-center`,
        children: (0, $.jsx)(it, {
          label: we,
          disabled: N,
          onClick: fe,
          children: Te,
        }),
      })),
      (t[56] = N),
      (t[57] = fe),
      (t[58] = we),
      (t[59] = Ee))
    : (Ee = t[59]);
  let De;
  t[60] !== M ||
  t[61] !== r ||
  t[62] !== m ||
  t[63] !== b ||
  t[64] !== j.activeTool ||
  t[65] !== j.hasActiveGesture
    ? ((De =
        (!m || !j.hasActiveGesture) &&
        (0, $.jsx)(He, {
          activeTool: j.activeTool,
          disabled: M,
          isMobile: m,
          open: b === `shapes`,
          onOpenChange: (e) => C(e ? `shapes` : null),
          onToolChange: (e) => {
            (r.commitPendingTextEdit(), Le(e) && (A.current = e), r.setTool(e));
          },
        })),
      (t[60] = M),
      (t[61] = r),
      (t[62] = m),
      (t[63] = b),
      (t[64] = j.activeTool),
      (t[65] = j.hasActiveGesture),
      (t[66] = De))
    : (De = t[66]);
  let Ae;
  t[67] === f
    ? (Ae = t[68])
    : ((Ae = f.formatMessage(J.undo)), (t[67] = f), (t[68] = Ae));
  let je = M || !j.canUndo,
    Ne;
  t[69] === r
    ? (Ne = t[70])
    : ((Ne = () => {
        (r.commitPendingTextEdit(), r.undo());
      }),
      (t[69] = r),
      (t[70] = Ne));
  let Y;
  t[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, $.jsx)(L, { icon: { 16: P, 20: me } })), (t[71] = Y))
    : (Y = t[71]);
  let X;
  t[72] !== Ae || t[73] !== je || t[74] !== Ne
    ? ((X = (0, $.jsx)(it, {
        label: Ae,
        disabled: je,
        onClick: Ne,
        children: Y,
      })),
      (t[72] = Ae),
      (t[73] = je),
      (t[74] = Ne),
      (t[75] = X))
    : (X = t[75]);
  let Pe;
  t[76] !== M ||
  t[77] !== r ||
  t[78] !== f ||
  t[79] !== m ||
  t[80] !== j.canRedo
    ? ((Pe =
        !m &&
        (0, $.jsx)(it, {
          label: f.formatMessage(J.redo),
          disabled: M || !j.canRedo,
          onClick: () => {
            (r.commitPendingTextEdit(), r.redo());
          },
          children: (0, $.jsx)(L, { icon: { 16: ae, 20: ce } }),
        })),
      (t[76] = M),
      (t[77] = r),
      (t[78] = f),
      (t[79] = m),
      (t[80] = j.canRedo),
      (t[81] = Pe))
    : (Pe = t[81]);
  let Fe;
  t[82] !== X || t[83] !== Pe
    ? ((Fe = (0, $.jsxs)(`div`, {
        className: `absolute inset-y-0 end-0 flex items-center gap-token-button-composer-gap`,
        children: [X, Pe],
      })),
      (t[82] = X),
      (t[83] = Pe),
      (t[84] = Fe))
    : (Fe = t[84]);
  let Ie;
  t[85] !== Ee || t[86] !== De || t[87] !== Fe
    ? ((Ie = (0, $.jsxs)(`div`, {
        className: `pointer-events-none absolute inset-x-button-toolbar-inline top-3 z-30 flex h-token-button-composer items-center justify-center`,
        children: [Ee, De, Fe],
      })),
      (t[85] = Ee),
      (t[86] = De),
      (t[87] = Fe),
      (t[88] = Ie))
    : (Ie = t[88]);
  let Re = O && !E,
    ze;
  t[89] !== M || t[90] !== r || t[91] !== j || t[92] !== Re
    ? ((ze = (0, $.jsx)(`div`, {
        className: `pointer-events-none absolute start-button-toolbar-inline top-1/2 z-30 flex w-token-button-composer -translate-y-1/2 justify-center`,
        children: (0, $.jsx)(We, {
          className: `pointer-events-auto shrink-0`,
          editor: r,
          snapshot: j,
          disabled: M,
          forceExpanded: Re,
        }),
      })),
      (t[89] = M),
      (t[90] = r),
      (t[91] = j),
      (t[92] = Re),
      (t[93] = ze))
    : (ze = t[93]);
  let Be = b === `color`,
    Ve;
  t[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = (e) => C(e ? `color` : null)), (t[94] = Ve))
    : (Ve = t[94]);
  let Ue;
  t[95] !== h ||
  t[96] !== M ||
  t[97] !== r ||
  t[98] !== s ||
  t[99] !== j ||
  t[100] !== Be
    ? ((Ue = (0, $.jsx)(`div`, {
        className: `horizontal-scroll-fade-mask pointer-events-auto min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto overflow-y-hidden overscroll-x-contain [--edge-fade-distance:1.25rem] @[552px]/sketch-canvas:pointer-events-none @[552px]/sketch-canvas:absolute @[552px]/sketch-canvas:inset-x-0 @[552px]/sketch-canvas:flex @[552px]/sketch-canvas:justify-center`,
        children: (0, $.jsx)(Me, {
          editor: r,
          snapshot: j,
          disabled: M,
          isDarkMode: s,
          open: Be,
          dismissalBoundary: h,
          onOpenChange: Ve,
        }),
      })),
      (t[95] = h),
      (t[96] = M),
      (t[97] = r),
      (t[98] = s),
      (t[99] = j),
      (t[100] = Be),
      (t[101] = Ue))
    : (Ue = t[101]);
  let Ge;
  t[102] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ge = (0, $.jsx)(L, { icon: { 16: S, 20: w } })), (t[102] = Ge))
    : (Ge = t[102]);
  let Z;
  t[103] !== R || t[104] !== o || t[105] !== I
    ? ((Z = (0, $.jsx)(`button`, {
        className: `pointer-events-auto ms-auto flex size-token-button-composer shrink-0 cursor-interaction items-center justify-center rounded-full bg-composer-primary p-0 text-composer-primary transition-opacity focus-visible:outline-2 focus-visible:outline-background-composer-primary disabled:cursor-default disabled:opacity-50`,
        "aria-label": I,
        "aria-busy": o,
        disabled: R,
        title: I,
        type: `submit`,
        onPointerDown: tt,
        children: Ge,
      })),
      (t[103] = R),
      (t[104] = o),
      (t[105] = I),
      (t[106] = Z))
    : (Z = t[106]);
  let Q;
  t[107] !== Ue || t[108] !== Z
    ? ((Q = (0, $.jsxs)(`div`, {
        className: `pointer-events-none absolute inset-x-button-toolbar-inline bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] z-30 flex h-token-button-composer items-center gap-token-button-composer-gap`,
        children: [Ue, Z],
      })),
      (t[107] = Ue),
      (t[108] = Z),
      (t[109] = Q))
    : (Q = t[109]);
  let Ke;
  t[110] !== xe ||
  t[111] !== Ce ||
  t[112] !== Ie ||
  t[113] !== ze ||
  t[114] !== Q
    ? ((Ke = (0, $.jsxs)(`div`, {
        ref: g,
        className: `@container/sketch-canvas relative h-full w-full overflow-hidden`,
        onPointerDownCapture: xe,
        children: [Ce, Ie, ze, Q],
      })),
      (t[110] = xe),
      (t[111] = Ce),
      (t[112] = Ie),
      (t[113] = ze),
      (t[114] = Q),
      (t[115] = Ke))
    : (Ke = t[115]);
  let qe;
  t[116] !== o || t[117] !== be || t[118] !== Ke
    ? ((qe = (0, $.jsx)(v, {
        as: `form`,
        variant: `chatgpt`,
        size: `full`,
        "aria-busy": o,
        onSubmit: be,
        children: Ke,
      })),
      (t[116] = o),
      (t[117] = be),
      (t[118] = Ke),
      (t[119] = qe))
    : (qe = t[119]);
  let Ye;
  return (
    t[120] !== pe ||
    t[121] !== c ||
    t[122] !== he ||
    t[123] !== ge ||
    t[124] !== _e ||
    t[125] !== ve ||
    t[126] !== K ||
    t[127] !== q ||
    t[128] !== qe
      ? ((Ye = (0, $.jsxs)(pe, {
          open: !0,
          onRequestClose: c,
          size: he,
          contentClassName: ge,
          overlayClassName: _e,
          showDialogClose: !1,
          shouldIgnoreClickOutside: ve,
          contentProps: K,
          onOpenChange: q,
          children: [ye, qe],
        })),
        (t[120] = pe),
        (t[121] = c),
        (t[122] = he),
        (t[123] = ge),
        (t[124] = _e),
        (t[125] = ve),
        (t[126] = K),
        (t[127] = q),
        (t[128] = qe),
        (t[129] = Ye))
      : (Ye = t[129]),
    Ye
  );
}
function tt(e) {
  return e.preventDefault();
}
function nt(e) {
  (e.preventDefault(),
    e.currentTarget instanceof HTMLElement && e.currentTarget.focus());
}
function rt() {
  return window.matchMedia(`(max-width: 639px)`).matches;
}
function it(e) {
  let t = (0, ot.c)(5),
    { children: n, disabled: r, label: i, onClick: a } = e,
    o;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
      ? ((o = (0, $.jsx)(l, {
          className: `pointer-events-auto *:pointer-events-none`,
          "aria-label": i,
          color: `ghostSecondary`,
          disabled: r,
          radius: `full`,
          size: `composer`,
          title: i,
          type: `button`,
          uniform: !0,
          onPointerDown: at,
          onClick: a,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function at(e) {
  return e.preventDefault();
}
var ot, st, $;
function ct() {
  return (ct = e(() => {
    ((ot = pe()),
      Ae(),
      I(),
      (st = j()),
      d(),
      N(),
      f(),
      he(),
      C(),
      K(),
      E(),
      y(),
      Ie(),
      qe(),
      je(),
      $e(),
      Ve(),
      ($ = F()));
  }))();
}
export {
  He as a,
  Ie as c,
  Ue as i,
  je as l,
  ct as n,
  qe as o,
  We as r,
  Me as s,
  et as t,
  J as u,
};
//# sourceMappingURL=editor-97e9447576d2.js.map
