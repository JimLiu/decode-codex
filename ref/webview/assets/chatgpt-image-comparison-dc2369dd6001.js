import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dan as n,
  GJt as r,
  Hcn as i,
  KJt as a,
  LE as ee,
  LSt as o,
  Lun as s,
  M4 as te,
  ME as ne,
  Oan as re,
  Oin as c,
  P7t as l,
  PE as u,
  QT as d,
  RE as f,
  Rin as ie,
  Tan as ae,
  Ucn as p,
  WSt as m,
  XT as oe,
  YSt as h,
  ZRt as g,
  _7t as se,
  cfn as _,
  ds as ce,
  eln as v,
  f7t as y,
  fs as b,
  kan as x,
  m7t as le,
  nzt as S,
  sfn as C,
  vtt as w,
  y7t as ue,
} from "./app-shared-122c56612a72.js";
import {
  B0t as T,
  F2 as de,
  FEn as E,
  I2 as D,
  Kkn as O,
  M2 as fe,
  N2 as pe,
  P2 as k,
  PEn as A,
  Wxn as j,
  aTn as M,
  nTn as N,
  q0t as me,
} from "./app-initial-69cd8dbddec5.js";
import { a as P, i as he } from "./chatgpt_conversation_image-ea0e433caffc.js";
var F, ge;
function I() {
  return (I = e(() => {
    ((F = t(s(), 1)),
      y(),
      E(),
      a(),
      j(),
      (ge = l(
        r,
        ({ conversationId: e, messageId: t }, { get: n }) => {
          let r = n(O, e),
            i = m(r?.[t]?.message?.metadata?.comparison_source_asset_pointer);
          if (r == null || i == null) return null;
          let a = o({ mapping: r, current_node: t });
          for (let e of a) {
            if (e.id === t || h(e)) continue;
            let n = A(e).find((e) => e.src === i);
            if (n != null) return n;
          }
          return null;
        },
        { isEqual: F.default },
      )));
  }))();
}
function L(e) {
  let t = (0, be.c)(44),
    {
      children: a,
      conversationId: o,
      image: s,
      imageNumber: c,
      isComparing: l,
      position: u,
      onToggle: d,
      onPositionChange: f,
    } = e,
    p = le(r),
    m = ie(),
    { data: h } = me(),
    g = h == null || h.plan_type === `free` || h.plan_type === `free_workspace`,
    _ = s.chatGptMessageId ?? s.id,
    v;
  t[0] !== o || t[1] !== _
    ? ((v = { conversationId: o, messageId: _ }),
      (t[0] = o),
      (t[1] = _),
      (t[2] = v))
    : (v = t[2]);
  let y = se(ge, v),
    b = se(fe, o),
    x = ue(de),
    C = b ?? void 0,
    w;
  t[3] !== C || t[4] !== x
    ? ((w = pe(C, void 0, x)), (t[3] = C), (t[4] = x), (t[5] = w))
    : (w = t[5]);
  let T = w,
    E = y != null && y.src !== s.src && b != null,
    D = g ? (y?.watermarkedSrc ?? y?.src) : y?.src,
    O = g ? (s.watermarkedSrc ?? s.src) : s.src,
    k = M(l && E ? (D ?? ``) : ``, T),
    A = M(l && E ? (O ?? ``) : ``, T),
    [j, N] = (0, R.useState)(),
    [P, F] = (0, R.useState)(),
    [I, L] = (0, R.useState)(!1),
    B =
      E &&
      !I &&
      !k.isError &&
      !A.isError &&
      k.deleted == null &&
      A.deleted == null,
    V = B && l && k.src != null && A.src != null && j === k.src && P === A.src,
    H,
    U;
  (t[6] !== V || t[7] !== p
    ? ((H = () => {
        V && p.get(S).trackCounter(he.CHATGPT_IMAGE_COMPARISON_SHOWN);
      }),
      (U = [V, p]),
      (t[6] = V),
      (t[7] = p),
      (t[8] = H),
      (t[9] = U))
    : ((H = t[8]), (U = t[9])),
    (0, R.useEffect)(H, U));
  let W;
  t[10] === m
    ? (W = t[11])
    : ((W = m.formatMessage({
        id: `imageGenActionOverlay.compareImages`,
        defaultMessage: `Compare images`,
        description: `Accessible label and tooltip for a button that toggles inline image-generation comparison. The reference is the attached image or the single generated image in the preceding response. The button shows or hides a slider comparing it with each new generated result.`,
      })),
      (t[10] = m),
      (t[11] = W));
  let G = W,
    K = V && `pb-14`,
    q;
  t[12] === K
    ? (q = t[13])
    : ((q = i(`relative`, K)), (t[12] = K), (t[13] = q));
  let J;
  t[14] !== a || t[15] !== V
    ? ((J = (0, z.jsx)(`div`, { inert: V, children: a })),
      (t[14] = a),
      (t[15] = V),
      (t[16] = J))
    : (J = t[16]);
  let Y;
  t[17] !== B ||
  t[18] !== V ||
  t[19] !== m ||
  t[20] !== l ||
  t[21] !== f ||
  t[22] !== A ||
  t[23] !== u ||
  t[24] !== p ||
  t[25] !== k
    ? ((Y =
        B && l && k.src != null && A.src != null
          ? (0, z.jsxs)(ae, {
              className: i(
                `absolute inset-0 touch-none select-none`,
                !V && `invisible`,
              ),
              dir: `ltr`,
              min: 0,
              max: 100,
              step: 1,
              value: [u],
              disabled: !V,
              onPointerDown: ye,
              onClick: ve,
              onKeyDown: _e,
              onValueChange: (e) => {
                let [t] = e;
                t != null && f(t);
              },
              onValueCommit: () => {
                p.get(S).trackCounter(he.CHATGPT_IMAGE_COMPARISON_SLIDER_USED);
              },
              children: [
                (0, z.jsxs)(`div`, {
                  className: `relative size-full overflow-hidden rounded-lg bg-surface`,
                  children: [
                    (0, z.jsx)(`img`, {
                      className: `absolute inset-0 size-full object-contain`,
                      src: k.src,
                      alt: m.formatMessage({
                        id: `imageGenParagen.comparison.referenceImage`,
                        defaultMessage: `Reference image`,
                        description: `Accessible description of the attached image or the single generated image in the preceding response, shown on the left in an inline image-generation comparison while choosing between two generated results.`,
                      }),
                      draggable: !1,
                      style: { clipPath: `inset(0 ${100 - u}% 0 0)` },
                      onLoad: () => N(k.src ?? void 0),
                      onError: () => L(!0),
                    }),
                    (0, z.jsx)(`img`, {
                      className: `absolute inset-0 size-full object-contain`,
                      src: A.src,
                      alt: m.formatMessage({
                        id: `imageGenParagen.comparison.outputImage`,
                        defaultMessage: `Output image`,
                        description: `Accessible description of the generated result, shown on the right in an inline image-generation comparison while choosing between two generated results.`,
                      }),
                      draggable: !1,
                      style: { clipPath: `inset(0 0 0 ${u}%)` },
                      onLoad: () => F(A.src ?? void 0),
                      onError: () => L(!0),
                    }),
                    (0, z.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `pointer-events-none absolute inset-y-0 w-px bg-media-foreground`,
                      style: { left: `${u}%` },
                    }),
                  ],
                }),
                (0, z.jsxs)(`div`, {
                  className: `relative mt-2 flex h-11 w-full items-center`,
                  children: [
                    (0, z.jsx)(re, {
                      className: `relative h-0.5 w-full rounded-full bg-border`,
                    }),
                    (0, z.jsx)(n, {
                      className: `relative flex h-11 w-0 cursor-ew-resize items-center justify-center before:absolute before:inset-y-0 before:left-1/2 before:w-11 before:-translate-x-1/2 focus-visible:outline-2`,
                      "aria-label": m.formatMessage({
                        id: `imageGenParagen.comparison.slider`,
                        defaultMessage: `Compare reference and generated images`,
                        description: `Accessible label for the slider below each image in an inline comparison while choosing between two generated results. Dragging reveals the reference image on the left and the generated image on the right.`,
                      }),
                      children: (0, z.jsx)(`span`, {
                        className: `flex size-8 shrink-0 items-center justify-center rounded-full bg-media-background text-media-foreground`,
                        children: (0, z.jsx)(te, {}),
                      }),
                    }),
                  ],
                }),
              ],
            })
          : null),
      (t[17] = B),
      (t[18] = V),
      (t[19] = m),
      (t[20] = l),
      (t[21] = f),
      (t[22] = A),
      (t[23] = u),
      (t[24] = p),
      (t[25] = k),
      (t[26] = Y))
    : (Y = t[26]);
  let X;
  t[27] !== V || t[28] !== c
    ? ((X = V
        ? (0, z.jsx)(`span`, {
            className: `pointer-events-none absolute start-0 bottom-0 flex size-6 items-center justify-center rounded-md bg-media-background px-1 text-center text-sm font-semibold text-media-foreground select-none dark:bg-media-foreground dark:text-media-background`,
            children: c,
          })
        : null),
      (t[27] = V),
      (t[28] = c),
      (t[29] = X))
    : (X = t[29]);
  let Z;
  t[30] !== B || t[31] !== V || t[32] !== l || t[33] !== G || t[34] !== d
    ? ((Z = B
        ? (0, z.jsx)(`div`, {
            className: `absolute end-0 bottom-0`,
            children: (0, z.jsx)(oe, {
              tooltipContent: G,
              children: (0, z.jsx)(ne, {
                "aria-label": G,
                "aria-pressed": l,
                "aria-busy": l && !V,
                color: `primary`,
                size: `formatToolbarIcon`,
                onClick: (e) => {
                  (e.stopPropagation(), d());
                },
                children: (0, z.jsx)(ee, { asset: ce }),
              }),
            }),
          })
        : null),
      (t[30] = B),
      (t[31] = V),
      (t[32] = l),
      (t[33] = G),
      (t[34] = d),
      (t[35] = Z))
    : (Z = t[35]);
  let Q;
  t[36] !== J || t[37] !== Y || t[38] !== X || t[39] !== Z
    ? ((Q = (0, z.jsxs)(`div`, {
        className: `relative`,
        children: [J, Y, X, Z],
      })),
      (t[36] = J),
      (t[37] = Y),
      (t[38] = X),
      (t[39] = Z),
      (t[40] = Q))
    : (Q = t[40]);
  let $;
  return (
    t[41] !== Q || t[42] !== q
      ? (($ = (0, z.jsx)(`div`, { className: q, children: Q })),
        (t[41] = Q),
        (t[42] = q),
        (t[43] = $))
      : ($ = t[43]),
    $
  );
}
function _e(e) {
  return e.stopPropagation();
}
function ve(e) {
  return e.stopPropagation();
}
function ye(e) {
  return e.stopPropagation();
}
var be, R, z;
function B() {
  return (B = e(() => {
    ((be = C()),
      P(),
      b(),
      x(),
      p(),
      y(),
      (R = _()),
      c(),
      T(),
      u(),
      f(),
      w(),
      d(),
      g(),
      a(),
      N(),
      k(),
      D(),
      I(),
      (z = v()));
  }))();
}
B();
export { L as ChatGptImageComparison };
//# sourceMappingURL=chatgpt-image-comparison-dc2369dd6001.js.map
