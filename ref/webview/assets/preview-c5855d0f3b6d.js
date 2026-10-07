import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as ee,
  Hpt as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  Qcn as o,
  Rin as s,
  Ucn as c,
  Uv as l,
  Vpt as u,
  Wv as d,
  Y4 as te,
  ZS as f,
  _tt as p,
  cfn as m,
  dDt as h,
  eC as g,
  eln as _,
  pDt as v,
  sfn as y,
  tC as b,
  vtt as x,
} from "./app-shared-122c56612a72.js";
import {
  P3t as S,
  QN as C,
  ZN as w,
  cE as T,
  iJt as ne,
  p8t as E,
  sE as D,
  sJt as O,
} from "./app-initial-69cd8dbddec5.js";
import { c as k, t as A } from "./chatgpt-conversation-page-9d7293dc6bf3.js";
function j(e) {
  let t = (0, N.c)(55),
    {
      ref: i,
      container: a,
      conversationId: o,
      emit: c,
      onClose: d,
      onCloseAutoFocus: m,
      onExpand: _,
      onMarkRead: v,
    } = e,
    y = s(),
    b = (0, P.useRef)(!0),
    x,
    C;
  if (
    (t[0] === c
      ? ((x = t[1]), (C = t[2]))
      : ((x = () => () =>
          c(S.CHATGPT_LIGHTHOUSE_LIFECYCLE_STEP_PREVIEW_CLOSED)),
        (C = [c]),
        (t[0] = c),
        (t[1] = x),
        (t[2] = C)),
    (0, P.useEffect)(x, C),
    a == null)
  )
    return null;
  let T;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = ee(ne, `h-full min-h-0 py-4`)), (t[3] = T))
    : (T = t[3]);
  let E;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = () => {
        b.current = !1;
      }),
      (t[4] = E))
    : (E = t[4]);
  let O;
  t[5] === m
    ? (O = t[6])
    : ((O = {
        "aria-describedby": void 0,
        onInteractOutside: E,
        onCloseAutoFocus: (e) => {
          b.current ? m(e) : e.preventDefault();
        },
        onEscapeKeyDown: M,
      }),
      (t[5] = m),
      (t[6] = O));
  let k;
  t[7] === d
    ? (k = t[8])
    : ((k = (e) => {
        e || d();
      }),
      (t[7] = d),
      (t[8] = k));
  let j;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, I.jsx)(g, {
        className: `min-w-0 flex-1 truncate`,
        children: (0, I.jsx)(r, {
          id: `lighthouseHome.preview.title`,
          defaultMessage: `Conversation preview`,
          description: `Title of the inline chat preview on the Work homepage`,
        }),
      })),
      (t[9] = j))
    : (j = t[9]);
  let L;
  t[10] === v
    ? (L = t[11])
    : ((L =
        v == null
          ? null
          : (0, I.jsx)(n, {
              color: `ghost`,
              size: `compact`,
              onClick: v,
              children: (0, I.jsx)(r, {
                id: `lighthouseHome.preview.markRead`,
                defaultMessage: `Mark as read`,
                description: `Button that marks the previewed Work homepage chat as read and returns to the feed`,
              }),
            })),
      (t[10] = v),
      (t[11] = L));
  let R;
  t[12] === y
    ? (R = t[13])
    : ((R = y.formatMessage({
        id: `lighthouseHome.preview.expand`,
        defaultMessage: `Open conversation`,
        description: `Open the full conversation from a Work homepage inline preview`,
      })),
      (t[12] = y),
      (t[13] = R));
  let z;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, I.jsx)(te, {})), (t[14] = z))
    : (z = t[14]);
  let B;
  t[15] !== _ || t[16] !== R
    ? ((B = (0, I.jsx)(n, {
        color: `ghost`,
        size: `toolbar`,
        uniform: !0,
        onClick: _,
        "aria-label": R,
        children: z,
      })),
      (t[15] = _),
      (t[16] = R),
      (t[17] = B))
    : (B = t[17]);
  let V;
  t[18] === y
    ? (V = t[19])
    : ((V = y.formatMessage({
        id: `lighthouseHome.preview.close`,
        defaultMessage: `Close preview`,
        description: `Close the Work homepage preview without marking the chat as read or stopping its response`,
      })),
      (t[18] = y),
      (t[19] = V));
  let H;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, I.jsx)(p, {})), (t[20] = H))
    : (H = t[20]);
  let U;
  t[21] !== d || t[22] !== V
    ? ((U = (0, I.jsx)(n, {
        color: `ghost`,
        size: `toolbar`,
        uniform: !0,
        onClick: d,
        "aria-label": V,
        children: H,
      })),
      (t[21] = d),
      (t[22] = V),
      (t[23] = U))
    : (U = t[23]);
  let W;
  t[24] !== B || t[25] !== U || t[26] !== L
    ? ((W = (0, I.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-2 px-4 py-3 select-none`,
        children: [j, L, B, U],
      })),
      (t[24] = B),
      (t[25] = U),
      (t[26] = L),
      (t[27] = W))
    : (W = t[27]);
  let G;
  t[28] === o ? (G = t[29]) : ((G = h(o)), (t[28] = o), (t[29] = G));
  let K;
  t[30] !== o || t[31] !== G
    ? ((K = {
        routeKind: `chatgpt-thread`,
        conversationId: o,
        pathname: G,
        routeTemplate: `/c/:conversationId`,
      }),
      (t[30] = o),
      (t[31] = G),
      (t[32] = K))
    : (K = t[32]);
  let q;
  t[33] === o ? (q = t[34]) : ((q = u(o)), (t[33] = o), (t[34] = q));
  let J;
  t[35] !== c || t[36] !== d || t[37] !== q
    ? ((J = (0, I.jsx)(D, {
        children: (0, I.jsx)(A, {
          conversationId: q,
          isInlinePreview: !0,
          previewLifecycle: c,
          onBackgroundSubmitAccepted: d,
          isTemporaryChat: !1,
          sharedConversationId: null,
        }),
      })),
      (t[35] = c),
      (t[36] = d),
      (t[37] = q),
      (t[38] = J))
    : (J = t[38]);
  let Y;
  t[39] !== K || t[40] !== J
    ? ((Y = (0, I.jsx)(`div`, {
        className: `min-h-0 flex-1 px-4 pb-4`,
        children: (0, I.jsx)(w, { route: K, children: J }),
      })),
      (t[39] = K),
      (t[40] = J),
      (t[41] = Y))
    : (Y = t[41]);
  let X;
  t[42] !== W || t[43] !== Y
    ? ((X = (0, I.jsxs)(l, {
        className: `flex h-full min-h-0 flex-col overflow-hidden`,
        variant: `island`,
        children: [W, Y],
      })),
      (t[42] = W),
      (t[43] = Y),
      (t[44] = X))
    : (X = t[44]);
  let Z;
  t[45] !== X || t[46] !== O || t[47] !== k
    ? ((Z = (0, I.jsx)(f, {
        open: !0,
        modal: !1,
        contentPosition: `inline`,
        unstyledContent: !0,
        showDialogClose: !1,
        contentClassName: `pointer-events-auto flex h-full min-h-0 flex-col outline-none`,
        contentProps: O,
        onOpenChange: k,
        children: X,
      })),
      (t[45] = X),
      (t[46] = O),
      (t[47] = k),
      (t[48] = Z))
    : (Z = t[48]);
  let Q;
  t[49] !== i || t[50] !== Z
    ? ((Q = (0, I.jsx)(`div`, {
        ref: i,
        className: T,
        "data-home-inline-preview": !0,
        children: Z,
      })),
      (t[49] = i),
      (t[50] = Z),
      (t[51] = Q))
    : (Q = t[51]);
  let $;
  return (
    t[52] !== a || t[53] !== Q
      ? (($ = (0, F.createPortal)(Q, a)), (t[52] = a), (t[53] = Q), (t[54] = $))
      : ($ = t[54]),
    $
  );
}
function M(e) {
  window.getSelection()?.isCollapsed === !1 && e.preventDefault();
}
var N, P, F, I;
function L() {
  return (L = e(() => {
    ((N = y()),
      E(),
      c(),
      (P = m()),
      (F = o()),
      i(),
      k(),
      t(),
      v(),
      a(),
      b(),
      d(),
      x(),
      T(),
      C(),
      O(),
      (I = _()));
  }))();
}
L();
export { j as LighthousePreview };
//# sourceMappingURL=preview-c5855d0f3b6d.js.map
