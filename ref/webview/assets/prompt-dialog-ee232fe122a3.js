import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Hcn as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  US as ee,
  Ucn as s,
  WS as c,
  YS as l,
  ZS as te,
  cfn as u,
  eC as d,
  eln as f,
  sfn as p,
  tC as m,
} from "./app-shared-122c56612a72.js";
import { Qc as h, sl as ne } from "./app-initial-69cd8dbddec5.js";
import { _t as g, gt as re } from "./app-primary-1a9a7a89414a.js";
import { n as _, t as v } from "./uploads-integration-rail-199ad85756d8.js";
function y(e) {
  let a = (0, b.c)(73),
    {
      item: o,
      group: s,
      conversationId: l,
      disabled: u,
      uploadDisabled: f,
      onClose: p,
      onCreate: m,
      onUpload: h,
      onRecentImageSelected: g,
      onFilesSelected: _,
    } = e,
    [y] = (0, x.useState)(se),
    [C] = (0, x.useState)(oe),
    [w, ce] = (0, x.useState)(!1),
    T;
  (a[0] === y ? (T = a[1]) : ((T = () => y.abort()), (a[0] = y), (a[1] = T)),
    ne(T, y));
  let E = (o.action ?? s.action).input_requirements?.source === `prompt_only`,
    D;
  a[2] !== y || a[3] !== p
    ? ((D = function () {
        (y.abort(), p());
      }),
      (a[2] = y),
      (a[3] = p),
      (a[4] = D))
    : (D = a[4]);
  let O = D,
    k;
  a[5] !== u || a[6] !== _ || a[7] !== E
    ? ((k = function (e, t) {
        if (u || E) return;
        let n = e.filter(ae);
        n.length > 0 && _?.(n, t);
      }),
      (a[5] = u),
      (a[6] = _),
      (a[7] = E),
      (a[8] = k))
    : (k = a[8]);
  let A = k,
    j;
  a[9] === O
    ? (j = a[10])
    : ((j = (e) => {
        e || O();
      }),
      (a[9] = O),
      (a[10] = j));
  let M;
  a[11] === C
    ? (M = a[12])
    : ((M = {
        "aria-describedby": void 0,
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), C instanceof HTMLElement && C.focus());
        },
      }),
      (a[11] = C),
      (a[12] = M));
  let N = u || E || _ == null,
    P;
  a[13] === A
    ? (P = a[14])
    : ((P = (e) => A(e, `drop`)), (a[13] = A), (a[14] = P));
  let F;
  a[15] !== E || a[16] !== A
    ? ((F = (e) => {
        !E &&
          e.clipboardData.files.length > 0 &&
          (e.preventDefault(),
          e.stopPropagation(),
          A(Array.from(e.clipboardData.files), `paste`));
      }),
      (a[15] = E),
      (a[16] = A),
      (a[17] = F))
    : (F = a[17]);
  let I;
  a[18] !== u || a[19] !== m || a[20] !== E
    ? ((I = (e) => {
        (e.preventDefault(), E && !u && m());
      }),
      (a[18] = u),
      (a[19] = m),
      (a[20] = E),
      (a[21] = I))
    : (I = a[21]);
  let L = o.description ?? o.title,
    R;
  a[22] === L
    ? (R = a[23])
    : ((R = (0, S.jsx)(d, {
        className: `box-trim-0.5 mb-3 text-heading-app leading-tight font-normal tracking-normal text-balance select-none`,
        children: L,
      })),
      (a[22] = L),
      (a[23] = R));
  let z;
  a[24] !== o.prompt_text || a[25] !== E
    ? ((z = E
        ? null
        : (0, S.jsx)(t, {
            className: `box-trim-0.5 line-clamp-3 text-base leading-relaxed text-secondary select-none`,
            children: o.prompt_text,
          })),
      (a[24] = o.prompt_text),
      (a[25] = E),
      (a[26] = z))
    : (z = a[26]);
  let B;
  a[27] !== l ||
  a[28] !== u ||
  a[29] !== w ||
  a[30] !== o.prompt_text ||
  a[31] !== y.signal ||
  a[32] !== g ||
  a[33] !== h ||
  a[34] !== E ||
  a[35] !== f
    ? ((B = E
        ? (0, S.jsx)(`section`, {
            className: `mt-5`,
            children: (0, S.jsx)(`button`, {
              className: `w-full cursor-interaction rounded-2xl bg-surface-secondary px-4 py-3 text-start text-base leading-relaxed text-default outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`,
              type: `button`,
              "aria-expanded": w,
              onClick: () => ce(ie),
              children: (0, S.jsx)(`span`, {
                className: n(
                  `text-pretty break-words`,
                  w ? `block whitespace-pre-wrap` : `line-clamp-2`,
                ),
                children: o.prompt_text,
              }),
            }),
          })
        : (0, S.jsx)(v, {
            conversationId: l,
            layout: `recents`,
            disabled: u,
            uploadDisabled: f,
            signal: y.signal,
            onUpload: () => h(y.signal),
            onRecentImageSelected: g,
          })),
      (a[27] = l),
      (a[28] = u),
      (a[29] = w),
      (a[30] = o.prompt_text),
      (a[31] = y.signal),
      (a[32] = g),
      (a[33] = h),
      (a[34] = E),
      (a[35] = f),
      (a[36] = B))
    : (B = a[36]);
  let V = E ? `submit` : `button`,
    H = u || (!E && f),
    U;
  a[37] !== y.signal || a[38] !== h || a[39] !== E
    ? ((U = E ? void 0 : () => h(y.signal)),
      (a[37] = y.signal),
      (a[38] = h),
      (a[39] = E),
      (a[40] = U))
    : (U = a[40]);
  let W;
  a[41] === E
    ? (W = a[42])
    : ((W = E
        ? (0, S.jsx)(i, {
            id: `images.promptDialog.create`,
            defaultMessage: `Create image`,
            description: `Generate an image from the prompt previewed in the dialog`,
          })
        : (0, S.jsx)(i, {
            id: `images.promptDialog.choosePhoto`,
            defaultMessage: `Choose a new photo`,
            description: `Open the image picker to create an image from the selected prompt and a new photo`,
          })),
      (a[41] = E),
      (a[42] = W));
  let G;
  a[43] !== V || a[44] !== H || a[45] !== U || a[46] !== W
    ? ((G = (0, S.jsx)(r, {
        className: `w-full`,
        type: V,
        color: `primary`,
        size: `beaconAction`,
        disabled: H,
        onClick: U,
        children: W,
      })),
      (a[43] = V),
      (a[44] = H),
      (a[45] = U),
      (a[46] = W),
      (a[47] = G))
    : (G = a[47]);
  let K;
  a[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, S.jsx)(`span`, {
        className: `font-semibold underline decoration-solid underline-offset-2`,
        children: (0, S.jsx)(i, {
          id: `images.promptDialog.cancel`,
          defaultMessage: `Cancel`,
          description: `Dismiss the image prompt dialog without starting image generation`,
        }),
      })),
      (a[48] = K))
    : (K = a[48]);
  let q;
  a[49] === O
    ? (q = a[50])
    : ((q = (0, S.jsx)(r, {
        className: `w-full`,
        color: `ghostSecondary`,
        size: `beaconAction`,
        onClick: O,
        children: K,
      })),
      (a[49] = O),
      (a[50] = q));
  let J;
  a[51] !== G || a[52] !== q
    ? ((J = (0, S.jsxs)(c, {
        className: `mt-6 flex-col`,
        expandSingleButton: !1,
        children: [G, q],
      })),
      (a[51] = G),
      (a[52] = q),
      (a[53] = J))
    : (J = a[53]);
  let Y;
  a[54] !== B || a[55] !== J
    ? ((Y = (0, S.jsxs)(`div`, {
        className: `px-4 pt-1 pb-4`,
        children: [B, J],
      })),
      (a[54] = B),
      (a[55] = J),
      (a[56] = Y))
    : (Y = a[56]);
  let X;
  a[57] !== R || a[58] !== z || a[59] !== Y
    ? ((X = (0, S.jsxs)(`div`, {
        className: `p-6 text-center sm:p-10`,
        children: [R, z, Y],
      })),
      (a[57] = R),
      (a[58] = z),
      (a[59] = Y),
      (a[60] = X))
    : (X = a[60]);
  let Z;
  a[61] !== X || a[62] !== F || a[63] !== I
    ? ((Z = (0, S.jsx)(ee, {
        as: `form`,
        variant: `chatgpt`,
        size: `viewport`,
        onPaste: F,
        onSubmit: I,
        children: X,
      })),
      (a[61] = X),
      (a[62] = F),
      (a[63] = I),
      (a[64] = Z))
    : (Z = a[64]);
  let Q;
  a[65] !== Z || a[66] !== N || a[67] !== P
    ? ((Q = (0, S.jsx)(re, { disabled: N, onFilesDropped: P, children: Z })),
      (a[65] = Z),
      (a[66] = N),
      (a[67] = P),
      (a[68] = Q))
    : (Q = a[68]);
  let $;
  return (
    a[69] !== Q || a[70] !== j || a[71] !== M
      ? (($ = (0, S.jsx)(te, {
          open: !0,
          variant: `chatgpt`,
          size: `medium`,
          showDialogClose: !1,
          onOpenChange: j,
          contentProps: M,
          children: Q,
        })),
        (a[69] = Q),
        (a[70] = j),
        (a[71] = M),
        (a[72] = $))
      : ($ = a[72]),
    $
  );
}
function ie(e) {
  return !e;
}
function ae(e) {
  return e.type.startsWith(`image/`);
}
function oe() {
  return document.activeElement;
}
function se() {
  return new AbortController();
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = p()), s(), (x = u()), a(), g(), o(), m(), l(), h(), _(), (S = f()));
  }))();
}
C();
export { y as ImagePromptDialog };
//# sourceMappingURL=prompt-dialog-ee232fe122a3.js.map
