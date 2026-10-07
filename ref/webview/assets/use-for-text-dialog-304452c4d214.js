import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  US as c,
  WS as l,
  YS as u,
  ZS as d,
  eC as f,
  eln as p,
  sfn as m,
  tC as h,
} from "./app-shared-122c56612a72.js";
import { Fhn as g, Ihn as _ } from "./app-initial-69cd8dbddec5.js";
function v(e) {
  let o = (0, x.c)(39),
    { orbitName: s, previousOrbitName: u, onClose: p, onConfirm: m } = e,
    h;
  o[0] !== p || o[1] !== m
    ? ((h = (e) => {
        (e.preventDefault(), p(), m());
      }),
      (o[0] = p),
      (o[1] = m),
      (o[2] = h))
    : (h = o[2]);
  let g;
  o[3] === s ? (g = o[4]) : ((g = _(s)), (o[3] = s), (o[4] = g));
  let v = !g,
    C;
  o[5] === s
    ? (C = o[6])
    : ((C = (0, S.jsx)(`strong`, { children: s })), (o[5] = s), (o[6] = C));
  let w;
  o[7] !== v || o[8] !== C
    ? ((w = (0, S.jsx)(f, {
        className: `contents`,
        children: (0, S.jsx)(a, {
          id: `restricted.primaryAeon.useForTextTitle.brand.dot`,
          defaultMessage: `Use {hasOrbitName, select, true {{orbitName}} other {your <b>dot</b>}} for texting?`,
          description: `Confirmation title for choosing the dot that receives texts. Use orbitName when available, otherwise refer to this dot. Keep dot untranslated. The b tag makes the name bold.`,
          values: { b, hasOrbitName: v, orbitName: C },
        }),
      })),
      (o[7] = v),
      (o[8] = C),
      (o[9] = w))
    : (w = o[9]);
  let T;
  o[10] === s ? (T = o[11]) : ((T = _(s)), (o[10] = s), (o[11] = T));
  let E = !T,
    D;
  o[12] === s
    ? (D = o[13])
    : ((D = (0, S.jsx)(`strong`, { children: s })), (o[12] = s), (o[13] = D));
  let O;
  o[14] === u ? (O = o[15]) : ((O = _(u)), (o[14] = u), (o[15] = O));
  let k = !O,
    A;
  o[16] === u
    ? (A = o[17])
    : ((A = (0, S.jsx)(`strong`, { children: u })), (o[16] = u), (o[17] = A));
  let j;
  o[18] !== k || o[19] !== A || o[20] !== E || o[21] !== D
    ? ((j = (0, S.jsx)(t, {
        className: `contents`,
        children: (0, S.jsx)(a, {
          id: `restricted.primaryAeon.useForTextDescription.brand.dot`,
          defaultMessage: `Your texts will go to {hasOrbitName, select, true {{orbitName}} other {your <b>dot</b>}}{hasPreviousOrbitName, select, true { instead of {previousOrbitName}} other {}}. You can change this anytime.`,
          description: `Explanation of texting destination. Name the selected dot when available, otherwise say this dot. If the previous dot's name is available, explain that texts go to the selected dot instead of that previous dot. Keep dot untranslated. The b tag makes the name bold.`,
          values: {
            b: y,
            hasOrbitName: E,
            orbitName: D,
            hasPreviousOrbitName: k,
            previousOrbitName: A,
          },
        }),
      })),
      (o[18] = k),
      (o[19] = A),
      (o[20] = E),
      (o[21] = D),
      (o[22] = j))
    : (j = o[22]);
  let M;
  o[23] !== j || o[24] !== w
    ? ((M = (0, S.jsx)(r, {
        children: (0, S.jsx)(n, { title: w, subtitle: j }),
      })),
      (o[23] = j),
      (o[24] = w),
      (o[25] = M))
    : (M = o[25]);
  let N;
  o[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, S.jsx)(a, {
        id: `restricted.primaryAeon.confirmCancel`,
        defaultMessage: `Cancel`,
        description: `Button to cancel changing the dot that receives texts`,
      })),
      (o[26] = N))
    : (N = o[26]);
  let P;
  o[27] === p
    ? (P = o[28])
    : ((P = (0, S.jsx)(i, {
        autoFocus: !0,
        color: `secondary`,
        type: `button`,
        onClick: p,
        children: N,
      })),
      (o[27] = p),
      (o[28] = P));
  let F;
  o[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, S.jsx)(i, {
        color: `primary`,
        type: `submit`,
        children: (0, S.jsx)(a, {
          id: `restricted.primaryAeon.confirmUse`,
          defaultMessage: `Use for texting`,
          description: `Button to confirm the selected dot should receive the user's texts`,
        }),
      })),
      (o[29] = F))
    : (F = o[29]);
  let I;
  o[30] === P
    ? (I = o[31])
    : ((I = (0, S.jsx)(r, { children: (0, S.jsxs)(l, { children: [P, F] }) })),
      (o[30] = P),
      (o[31] = I));
  let L;
  o[32] !== h || o[33] !== M || o[34] !== I
    ? ((L = (0, S.jsxs)(c, {
        as: `form`,
        className: `select-none`,
        onSubmit: h,
        children: [M, I],
      })),
      (o[32] = h),
      (o[33] = M),
      (o[34] = I),
      (o[35] = L))
    : (L = o[35]);
  let R;
  return (
    o[36] !== p || o[37] !== L
      ? ((R = (0, S.jsx)(d, {
          open: !0,
          onOpenChange: p,
          size: `compact`,
          children: L,
        })),
        (o[36] = p),
        (o[37] = L),
        (o[38] = R))
      : (R = o[38]),
    R
  );
}
function y(e) {
  return (0, S.jsx)(`strong`, { children: e });
}
function b(e) {
  return (0, S.jsx)(`strong`, { children: e });
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = m()), o(), s(), h(), u(), g(), (S = p()));
  }))();
}
C();
export { v as UseForTextDialog };
//# sourceMappingURL=use-for-text-dialog-304452c4d214.js.map
