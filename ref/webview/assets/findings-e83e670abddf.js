import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  Hcn as n,
  Lg as r,
  Nin as i,
  Oin as a,
  Rg as o,
  Rin as s,
  Ucn as c,
  VS as l,
  YS as u,
  cfn as d,
  eln as f,
  qS as p,
  sfn as m,
} from "./app-shared-122c56612a72.js";
import {
  Ir as h,
  bs as g,
  ys as _,
  zr as v,
} from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let a = (0, x.c)(39),
    { explanation: o, inDialog: c, onCopy: l } = e,
    u = c !== void 0 && c,
    d = s(),
    f = (0, S.useId)(),
    m = u ? `h3` : `h2`,
    h;
  a[0] === d
    ? (h = a[1])
    : ((h = d.formatMessage({
        id: `localConversation.misalignmentPolicyViolation.copyExplanation`,
        defaultMessage: `Copy explanation`,
        description: `Tooltip and accessible label for copying the full safety explanation to the clipboard`,
      })),
      (a[0] = d),
      (a[1] = h));
  let g = h,
    _ = u && `flex-1`,
    y;
  a[2] === _
    ? (y = a[3])
    : ((y = n(`min-h-0 w-full`, _)), (a[2] = _), (a[3] = y));
  let w;
  a[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, C.jsx)(i, {
        id: `localConversation.misalignmentPolicyViolation.findings`,
        defaultMessage: `What we detected`,
        description: `Heading above the detailed safety findings`,
      })),
      (a[4] = w))
    : (w = a[4]);
  let T;
  a[5] !== m || a[6] !== f
    ? ((T = (0, C.jsx)(m, { id: f, className: `font-semibold`, children: w })),
      (a[5] = m),
      (a[6] = f),
      (a[7] = T))
    : (T = a[7]);
  let E;
  a[8] !== o || a[9] !== l
    ? ((E = (e) => {
        (l?.(), t(o, e));
      }),
      (a[8] = o),
      (a[9] = l),
      (a[10] = E))
    : (E = a[10]);
  let D;
  a[11] !== g || a[12] !== E
    ? ((D = (0, C.jsx)(r, {
        ariaLabel: g,
        buttonText: g,
        iconClassName: `icon-2xs`,
        iconOnly: !0,
        onCopy: E,
      })),
      (a[11] = g),
      (a[12] = E),
      (a[13] = D))
    : (D = a[13]);
  let O;
  a[14] !== T || a[15] !== D
    ? ((O = (0, C.jsxs)(`div`, {
        className: `flex items-center gap-1`,
        children: [T, D],
      })),
      (a[14] = T),
      (a[15] = D),
      (a[16] = O))
    : (O = a[16]);
  let k;
  a[17] === u
    ? (k = a[18])
    : ((k =
        u &&
        (0, C.jsx)(`span`, {
          className: `text-xs text-secondary`,
          children: (0, C.jsx)(i, {
            id: `localConversation.misalignmentPolicyViolation.scrollHint`,
            defaultMessage: `Scroll to read the full explanation`,
            description: `Hint that the safety explanation can be scrolled`,
          }),
        })),
      (a[17] = u),
      (a[18] = k));
  let A;
  a[19] !== k || a[20] !== O
    ? ((A = (0, C.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-between gap-2 select-none`,
        children: [O, k],
      })),
      (a[19] = k),
      (a[20] = O),
      (a[21] = A))
    : (A = a[21]);
  let j =
      u &&
      `min-h-0 flex-1 overflow-x-hidden overflow-y-auto rounded-xl border border-default px-3 py-2`,
    M;
  a[22] === j
    ? (M = a[23])
    : ((M = n(`select-text`, j)), (a[22] = j), (a[23] = M));
  let N = u ? 0 : void 0,
    P;
  a[24] === u
    ? (P = a[25])
    : ((P = u ? { a: b } : void 0), (a[24] = u), (a[25] = P));
  let F;
  a[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = { kind: `base` }), (a[26] = F))
    : (F = a[26]);
  let I;
  a[27] !== o || a[28] !== P
    ? ((I = (0, C.jsx)(v, {
        components: P,
        externalResourcePolicy: `restricted`,
        forceCodeBlockWordWrap: !0,
        renderCodeBlocksImmediately: !0,
        textStyle: F,
        children: o,
      })),
      (a[27] = o),
      (a[28] = P),
      (a[29] = I))
    : (I = a[29]);
  let L;
  a[30] !== f || a[31] !== M || a[32] !== N || a[33] !== I
    ? ((L = (0, C.jsx)(`div`, {
        className: M,
        "aria-labelledby": f,
        role: `region`,
        tabIndex: N,
        children: I,
      })),
      (a[30] = f),
      (a[31] = M),
      (a[32] = N),
      (a[33] = I),
      (a[34] = L))
    : (L = a[34]);
  let R;
  return (
    a[35] !== A || a[36] !== L || a[37] !== y
      ? ((R = (0, C.jsxs)(p, { className: y, children: [A, L] })),
        (a[35] = A),
        (a[36] = L),
        (a[37] = y),
        (a[38] = R))
      : (R = a[38]),
    R
  );
}
function b(e) {
  let t = (0, x.c)(3),
    { children: n, href: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, C.jsx)(_, {
          href: r,
          externalResourcePolicy: `restricted`,
          openTarget: `external-browser`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = m()), c(), (S = d()), a(), o(), u(), h(), g(), l(), (C = f()));
  }))();
}
export { w as n, y as t };
//# sourceMappingURL=findings-e83e670abddf.js.map
