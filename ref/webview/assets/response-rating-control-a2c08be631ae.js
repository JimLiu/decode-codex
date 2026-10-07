import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $et as t,
  Din as n,
  Ev as r,
  Jet as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  QT as l,
  Rin as u,
  XT as d,
  Yet as f,
  Zet as p,
  _E as m,
  cC as h,
  cfn as g,
  eln as _,
  ett as ee,
  hE as v,
  hx as y,
  oC as b,
  pC as x,
  sfn as S,
  t8 as C,
  ttt as w,
  vtt as T,
} from "./app-shared-122c56612a72.js";
import { n as E, t as te } from "./thumb-mixed-aa0045e78425.js";
function D(e) {
  let n = (0, k.c)(95),
    {
      disabled: r,
      hideUnselectedRating: s,
      isAnimated: c,
      menuItems: l,
      rating: m,
      onRate: g,
      shouldRestoreFocus: _,
      variant: x,
    } = e,
    S = r !== void 0 && r,
    C = s !== void 0 && s,
    T = c !== void 0 && c,
    E = x === void 0 ? `response` : x,
    D = u(),
    N = (0, A.useRef)(null),
    P = (0, A.useRef)(null),
    F = (0, A.useRef)(!1),
    I;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = () => {
        F.current &&= ((P.current ?? N.current)?.focus(), !1);
      }),
      (n[0] = I))
    : (I = n[0]);
  let L;
  (n[1] === m ? (L = n[2]) : ((L = [m]), (n[1] = m), (n[2] = L)),
    (0, A.useLayoutEffect)(I, L));
  let R;
  n[3] !== g || n[4] !== m || n[5] !== _
    ? ((R = (e) => {
        ((F.current = _?.(m === e ? null : e) ?? !0), g(e));
      }),
      (n[3] = g),
      (n[4] = m),
      (n[5] = _),
      (n[6] = R))
    : (R = n[6]);
  let z = R;
  if (E === `imageTurn` || E === `imageOverlay`) {
    let e = E === `imageOverlay` ? `mediaOverlay` : `secondary`,
      r = E === `imageOverlay` ? `mediaOverlay` : `ghost`,
      o;
    n[7] !== D || n[8] !== T
      ? ((o = T ? D.formatMessage(M.likeGif) : D.formatMessage(M.likeImage)),
        (n[7] = D),
        (n[8] = T),
        (n[9] = o))
      : (o = n[9]);
    let s = o,
      c;
    n[10] !== D || n[11] !== T
      ? ((c = T
          ? D.formatMessage(M.dislikeGif)
          : D.formatMessage(M.dislikeImage)),
        (n[10] = D),
        (n[11] = T),
        (n[12] = c))
      : (c = n[12]);
    let l = c,
      u;
    n[13] !== S ||
    n[14] !== s ||
    n[15] !== z ||
    n[16] !== m ||
    n[17] !== e ||
    n[18] !== r ||
    n[19] !== E
      ? ((u =
          m === `thumbsDown`
            ? null
            : (0, j.jsx)(d, {
                tooltipContent: s,
                children: (0, j.jsx)(a, {
                  ref: N,
                  "aria-label": s,
                  "aria-pressed": m === `thumbsUp`,
                  color: m === `thumbsUp` ? e : r,
                  disabled: S || m === `thumbsUp`,
                  size: E === `imageOverlay` ? `inputIcon` : `icon`,
                  radius: E === `imageOverlay` ? `full` : `default`,
                  onClick: (e) => {
                    (E === `imageOverlay` && e.stopPropagation(),
                      z(`thumbsUp`));
                  },
                  children:
                    m === `thumbsUp` ? (0, j.jsx)(t, {}) : (0, j.jsx)(p, {}),
                }),
              })),
        (n[13] = S),
        (n[14] = s),
        (n[15] = z),
        (n[16] = m),
        (n[17] = e),
        (n[18] = r),
        (n[19] = E),
        (n[20] = u))
      : (u = n[20]);
    let h;
    n[21] !== S ||
    n[22] !== l ||
    n[23] !== z ||
    n[24] !== m ||
    n[25] !== e ||
    n[26] !== r ||
    n[27] !== E
      ? ((h =
          m === `thumbsUp`
            ? null
            : (0, j.jsx)(d, {
                tooltipContent: l,
                children: (0, j.jsx)(a, {
                  ref: N,
                  "aria-label": l,
                  "aria-pressed": m === `thumbsDown`,
                  color: m === `thumbsDown` ? e : r,
                  disabled: S || m === `thumbsDown`,
                  size: E === `imageOverlay` ? `inputIcon` : `icon`,
                  radius: E === `imageOverlay` ? `full` : `default`,
                  onClick: (e) => {
                    (E === `imageOverlay` && e.stopPropagation(),
                      z(`thumbsDown`));
                  },
                  children:
                    m === `thumbsDown` ? (0, j.jsx)(f, {}) : (0, j.jsx)(i, {}),
                }),
              })),
        (n[21] = S),
        (n[22] = l),
        (n[23] = z),
        (n[24] = m),
        (n[25] = e),
        (n[26] = r),
        (n[27] = E),
        (n[28] = h))
      : (h = n[28]);
    let g;
    return (
      n[29] !== u || n[30] !== h
        ? ((g = (0, j.jsxs)(j.Fragment, { children: [u, h] })),
          (n[29] = u),
          (n[30] = h),
          (n[31] = g))
        : (g = n[31]),
      g
    );
  }
  if (E === `imageViewerMenu` || E === `imageViewerSubmenu`) {
    let e;
    n[32] !== C || n[33] !== T || n[34] !== z || n[35] !== m
      ? ((e =
          !C || m !== `thumbsDown`
            ? (0, j.jsx)(h.Item, {
                leftIcon:
                  m === `thumbsUp` ? (0, j.jsx)(t, {}) : (0, j.jsx)(p, {}),
                onSelect: () => z(`thumbsUp`),
                children: T
                  ? (0, j.jsx)(o, { ...M.likeGif })
                  : (0, j.jsx)(o, { ...M.likeImage }),
              })
            : null),
        (n[32] = C),
        (n[33] = T),
        (n[34] = z),
        (n[35] = m),
        (n[36] = e))
      : (e = n[36]);
    let r;
    n[37] !== C || n[38] !== T || n[39] !== z || n[40] !== m
      ? ((r =
          !C || m !== `thumbsUp`
            ? (0, j.jsx)(h.Item, {
                leftIcon:
                  m === `thumbsDown` ? (0, j.jsx)(f, {}) : (0, j.jsx)(i, {}),
                onSelect: () => z(`thumbsDown`),
                children: T
                  ? (0, j.jsx)(o, { ...M.dislikeGif })
                  : (0, j.jsx)(o, { ...M.dislikeImage }),
              })
            : null),
        (n[37] = C),
        (n[38] = T),
        (n[39] = z),
        (n[40] = m),
        (n[41] = r))
      : (r = n[41]);
    let a;
    n[42] !== e || n[43] !== r
      ? ((a = (0, j.jsxs)(j.Fragment, { children: [e, r] })),
        (n[42] = e),
        (n[43] = r),
        (n[44] = a))
      : (a = n[44]);
    let s = a;
    if (E === `imageViewerSubmenu`) {
      let e;
      n[45] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, j.jsx)(o, { ...M.imageFeedback })), (n[45] = e))
        : (e = n[45]);
      let t;
      n[46] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, j.jsx)(v, { icon: { 16: ee, 20: w } })), (n[46] = t))
        : (t = n[46]);
      let r;
      return (
        n[47] !== S || n[48] !== s
          ? ((r = (0, j.jsx)(y, {
              ref: P,
              disabled: S,
              label: e,
              leftIcon: t,
              children: s,
            })),
            (n[47] = S),
            (n[48] = s),
            (n[49] = r))
          : (r = n[49]),
        r
      );
    }
    let c;
    return (
      n[50] !== S || n[51] !== s || n[52] !== l
        ? ((c = (0, j.jsxs)(O, {
            triggerRef: N,
            disabled: S,
            children: [l, s],
          })),
          (n[50] = S),
          (n[51] = s),
          (n[52] = l),
          (n[53] = c))
        : (c = n[53]),
      c
    );
  }
  if (m != null) {
    let e = m === `thumbsUp`,
      r = e ? t : f,
      i;
    n[54] !== D || n[55] !== e
      ? ((i = D.formatMessage(e ? M.removeGoodResponse : M.removeBadResponse)),
        (n[54] = D),
        (n[55] = e),
        (n[56] = i))
      : (i = n[56]);
    let o = i,
      s;
    n[57] !== z || n[58] !== m
      ? ((s = () => z(m)), (n[57] = z), (n[58] = m), (n[59] = s))
      : (s = n[59]);
    let c;
    n[60] === r
      ? (c = n[61])
      : ((c = (0, j.jsx)(r, {})), (n[60] = r), (n[61] = c));
    let l;
    n[62] !== S || n[63] !== o || n[64] !== c || n[65] !== s
      ? ((l = (0, j.jsx)(a, {
          ref: N,
          type: `button`,
          "aria-label": o,
          "aria-pressed": !0,
          color: `ghost`,
          disabled: S,
          size: `icon`,
          onClick: s,
          children: c,
        })),
        (n[62] = S),
        (n[63] = o),
        (n[64] = c),
        (n[65] = s),
        (n[66] = l))
      : (l = n[66]);
    let u;
    return (
      n[67] !== o || n[68] !== l
        ? ((u = (0, j.jsx)(d, { tooltipContent: o, children: l })),
          (n[67] = o),
          (n[68] = l),
          (n[69] = u))
        : (u = n[69]),
      u
    );
  }
  let B;
  n[70] === D
    ? (B = n[71])
    : ((B = D.formatMessage(M.feedback)), (n[70] = D), (n[71] = B));
  let V = B,
    H;
  n[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, j.jsx)(te, { className: `icon-xs` })), (n[72] = H))
    : (H = n[72]);
  let U;
  n[73] === V
    ? (U = n[74])
    : ((U = (0, j.jsx)(a, {
        ref: N,
        "aria-label": V,
        color: `ghost`,
        size: `icon`,
        children: H,
      })),
      (n[73] = V),
      (n[74] = U));
  let W;
  n[75] !== V || n[76] !== U
    ? ((W = (0, j.jsx)(d, { tooltipContent: V, children: U })),
      (n[75] = V),
      (n[76] = U),
      (n[77] = W))
    : (W = n[77]);
  let G;
  n[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, j.jsx)(p, {})), (n[78] = G))
    : (G = n[78]);
  let K;
  n[79] === z
    ? (K = n[80])
    : ((K = () => z(`thumbsUp`)), (n[79] = z), (n[80] = K));
  let q;
  n[81] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, j.jsx)(o, { ...M.goodResponse })), (n[81] = q))
    : (q = n[81]);
  let J;
  n[82] === K
    ? (J = n[83])
    : ((J = (0, j.jsx)(h.Item, { leftIcon: G, onSelect: K, children: q })),
      (n[82] = K),
      (n[83] = J));
  let Y;
  n[84] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, j.jsx)(i, {})), (n[84] = Y))
    : (Y = n[84]);
  let X;
  n[85] === z
    ? (X = n[86])
    : ((X = () => z(`thumbsDown`)), (n[85] = z), (n[86] = X));
  let Z;
  n[87] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Z = (0, j.jsx)(o, { ...M.badResponse })), (n[87] = Z))
    : (Z = n[87]);
  let Q;
  n[88] === X
    ? (Q = n[89])
    : ((Q = (0, j.jsx)(h.Item, { leftIcon: Y, onSelect: X, children: Z })),
      (n[88] = X),
      (n[89] = Q));
  let $;
  return (
    n[90] !== S || n[91] !== W || n[92] !== J || n[93] !== Q
      ? (($ = (0, j.jsxs)(b, {
          disabled: S,
          side: `top`,
          triggerButton: W,
          children: [J, Q],
        })),
        (n[90] = S),
        (n[91] = W),
        (n[92] = J),
        (n[93] = Q),
        (n[94] = $))
      : ($ = n[94]),
    $
  );
}
function O(e) {
  let t = (0, k.c)(14),
    { children: n, disabled: r, triggerRef: i } = e,
    o = r !== void 0 && r,
    s = u(),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.formatMessage(M.imageMenu)), (t[0] = s), (t[1] = c));
  let l = c,
    f;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, j.jsx)(C, {})), (t[2] = f))
    : (f = t[2]);
  let p;
  t[3] !== o || t[4] !== l || t[5] !== i
    ? ((p = (0, j.jsx)(a, {
        ref: i,
        "aria-label": l,
        color: `ghost`,
        disabled: o,
        size: `toolbar`,
        uniform: !0,
        children: f,
      })),
      (t[3] = o),
      (t[4] = l),
      (t[5] = i),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] !== l || t[8] !== p
    ? ((m = (0, j.jsx)(d, { tooltipContent: l, children: p })),
      (t[7] = l),
      (t[8] = p),
      (t[9] = m))
    : (m = t[9]);
  let h;
  return (
    t[10] !== n || t[11] !== o || t[12] !== m
      ? ((h = (0, j.jsx)(b, {
          disabled: o,
          align: `end`,
          side: `bottom`,
          triggerButton: m,
          children: n,
        })),
        (t[10] = n),
        (t[11] = o),
        (t[12] = m),
        (t[13] = h))
      : (h = t[13]),
    h
  );
}
var k, A, j, M;
function N() {
  return (N = e(() => {
    ((k = S()),
      (A = g()),
      s(),
      c(),
      x(),
      T(),
      m(),
      l(),
      E(),
      r(),
      (j = _()),
      (M = n({
        imageFeedback: {
          id: `imageSidePanel.feedback`,
          defaultMessage: `Feedback`,
          description: `Submenu in the generated-image title menu that contains Like this image and Dislike this image feedback actions.`,
        },
        imageMenu: {
          id: `imageSidePanel.more`,
          defaultMessage: `Show more`,
          description: `Accessible label for the image viewer header menu with Like this image and Dislike this image feedback actions.`,
        },
        likeImage: {
          id: `imageSidePanel.like`,
          defaultMessage: `Like this image`,
          description: `Image feedback button or menu item that submits positive feedback for the displayed image. In the image viewer menu, selecting it again removes the existing positive rating.`,
        },
        dislikeImage: {
          id: `imageSidePanel.dislike`,
          defaultMessage: `Dislike this image`,
          description: `Image feedback button or menu item that submits negative feedback and opens a form for more detail. In the image viewer menu, selecting it again removes the existing negative rating.`,
        },
        likeGif: {
          id: `imageSidePanel.likeGif`,
          defaultMessage: `Like this GIF`,
          description: `Short tooltip, accessible button label, or viewer menu item for a generated animated GIF in a ChatGPT conversation. Selecting it submits positive feedback for the GIF. In the viewer menu, selecting it again removes the existing positive rating.`,
        },
        dislikeGif: {
          id: `imageSidePanel.dislikeGif`,
          defaultMessage: `Dislike this GIF`,
          description: `Short tooltip, accessible button label, or viewer menu item for a generated animated GIF in a ChatGPT conversation. Selecting it submits negative feedback for the GIF and opens a form for more detail. In the viewer menu, selecting it again removes the existing negative rating.`,
        },
        goodResponse: {
          id: `ConversationTurn.goodResponseFeedbackMenuItem`,
          defaultMessage: `Good response`,
          description: `Short menu item label in the feedback menu beneath a completed assistant response. Selecting it submits positive feedback for that response.`,
        },
        badResponse: {
          id: `ConversationTurn.badResponseFeedbackMenuItem`,
          defaultMessage: `Bad response`,
          description: `Short menu item label in the feedback menu beneath a completed assistant response. Selecting it submits negative feedback for that response.`,
        },
        feedback: {
          id: `ConversationTurn.rateResponseTooltip`,
          defaultMessage: `Rate response`,
          description: `Short tooltip and accessible label for the feedback action beneath a completed assistant response. Selecting it opens a menu with Good response and Bad response choices.`,
        },
        removeGoodResponse: {
          id: `ConversationTurn.removeGoodResponseFeedbackTooltip`,
          defaultMessage: `Remove good response feedback`,
          description: `Short tooltip and accessible label for selected positive feedback beneath a completed assistant response. Selecting it removes the feedback.`,
        },
        removeBadResponse: {
          id: `ConversationTurn.removeBadResponseFeedbackTooltip`,
          defaultMessage: `Remove bad response feedback`,
          description: `Short tooltip and accessible label for selected negative feedback beneath a completed assistant response. Selecting it removes the feedback.`,
        },
      })));
  }))();
}
export { D as n, N as r, O as t };
//# sourceMappingURL=response-rating-control-a2c08be631ae.js.map
