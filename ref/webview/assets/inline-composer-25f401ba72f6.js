import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CT as t,
  GJt as n,
  Hcn as r,
  KJt as i,
  Nin as a,
  Oin as o,
  Rin as s,
  Ucn as c,
  eln as l,
  f7t as u,
  m7t as d,
  sfn as f,
  wT as p,
  y7t as m,
} from "./app-shared-122c56612a72.js";
import {
  XFn as ee,
  ZFn as h,
  bC as g,
  eIn as _,
  fHt as v,
  pHt as y,
  tIn as b,
  vC as x,
} from "./app-initial-69cd8dbddec5.js";
var S, C;
function w() {
  return (w = e(() => {
    ((S = `_input_14g4t_2`), (C = { input: S }));
  }))();
}
function T(e) {
  let r = (0, O.c)(48),
    {
      children: i,
      label: o,
      submitLabel: c,
      multiline: l,
      embedded: u,
      generating: f,
      canSubmit: p,
      canCancel: h,
      status: g,
      hint: v,
      leadingAction: b,
      onSubmit: S,
      onCancel: w,
      onBlurOutside: T,
    } = e,
    A = l !== void 0 && l,
    j = u !== void 0 && u,
    M = h === void 0 || h,
    N = d(n),
    P = s(),
    F = m(y),
    I = f || void 0,
    L;
  r[0] !== f || r[1] !== T
    ? ((L = (e) => {
        !f && !e.currentTarget.contains(e.relatedTarget) && T?.();
      }),
      (r[0] = f),
      (r[1] = T),
      (r[2] = L))
    : (L = r[2]);
  let R;
  r[3] !== M || r[4] !== w
    ? ((R = (e) => {
        (e.stopPropagation(),
          !e.defaultPrevented &&
            (e.nativeEvent.isComposing || e.keyCode === 229
              ? e.key === `Enter` && e.preventDefault()
              : e.key === `Escape`
                ? (e.preventDefault(), M && w())
                : e.key === `Enter` &&
                  !e.shiftKey &&
                  e.target instanceof HTMLTextAreaElement &&
                  (e.preventDefault(), e.currentTarget.requestSubmit())));
      }),
      (r[3] = M),
      (r[4] = w),
      (r[5] = R))
    : (R = r[5]);
  let z;
  r[6] !== p || r[7] !== f || r[8] !== S || r[9] !== N
    ? ((z = (e) => {
        (e.preventDefault(), !f && p && !N.get(y) && S(e.currentTarget));
      }),
      (r[6] = p),
      (r[7] = f),
      (r[8] = S),
      (r[9] = N),
      (r[10] = z))
    : (z = r[10]);
  let B = f ? `sr-only` : void 0,
    V;
  r[11] !== i || r[12] !== F || r[13] !== B
    ? ((V = (0, k.jsx)(`div`, { className: B, inert: F, children: i })),
      (r[11] = i),
      (r[12] = F),
      (r[13] = B),
      (r[14] = V))
    : (V = r[14]);
  let H;
  r[15] !== f || r[16] !== g
    ? ((H =
        f &&
        (0, k.jsx)(x, {
          className: `block max-w-full truncate text-sm select-none`,
          role: `status`,
          children:
            g ??
            (0, k.jsx)(a, {
              id: `codex.inlineComposer.working`,
              defaultMessage: `Working…`,
              description: `Fallback activity status while an inline composer generates content before a short progress summary is available`,
            }),
        })),
      (r[15] = f),
      (r[16] = g),
      (r[17] = H))
    : (H = r[17]);
  let U;
  r[18] !== H || r[19] !== V
    ? ((U = (0, k.jsxs)(`div`, { className: C.input, children: [V, H] })),
      (r[18] = H),
      (r[19] = V),
      (r[20] = U))
    : (U = r[20]);
  let W = f ? `stop` : `submit`,
    G;
  r[21] !== f || r[22] !== P || r[23] !== c
    ? ((G = f
        ? P.formatMessage({
            id: `codex.inlineComposer.stop`,
            defaultMessage: `Stop generation`,
            description: `Accessible label for stopping content generation in an inline composer`,
          })
        : c),
      (r[21] = f),
      (r[22] = P),
      (r[23] = c),
      (r[24] = G))
    : (G = r[24]);
  let K = f ? !M : F || !p,
    q = f ? `button` : `submit`,
    J = f ? _ : t,
    Y = f ? w : void 0,
    X;
  r[25] !== W ||
  r[26] !== G ||
  r[27] !== K ||
  r[28] !== q ||
  r[29] !== J ||
  r[30] !== Y
    ? ((X = (0, k.jsx)(
        ee,
        { ariaLabel: G, disabled: K, type: q, Icon: J, onClick: Y },
        W,
      )),
      (r[25] = W),
      (r[26] = G),
      (r[27] = K),
      (r[28] = q),
      (r[29] = J),
      (r[30] = Y),
      (r[31] = X))
    : (X = r[31]);
  let Z;
  r[32] !== j || r[33] !== b || r[34] !== A || r[35] !== U || r[36] !== X
    ? ((Z = (0, k.jsxs)(E, {
        multiline: A,
        embedded: j,
        leadingAction: b,
        children: [U, X],
      })),
      (r[32] = j),
      (r[33] = b),
      (r[34] = A),
      (r[35] = U),
      (r[36] = X),
      (r[37] = Z))
    : (Z = r[37]);
  let Q;
  r[38] === v
    ? (Q = r[39])
    : ((Q = v != null && (0, k.jsx)(D, { children: v })),
      (r[38] = v),
      (r[39] = Q));
  let $;
  return (
    r[40] !== o ||
    r[41] !== Z ||
    r[42] !== Q ||
    r[43] !== I ||
    r[44] !== L ||
    r[45] !== R ||
    r[46] !== z
      ? (($ = (0, k.jsxs)(`form`, {
          className: `pointer-events-auto w-full min-w-0 font-sans font-normal not-italic outline-none`,
          "aria-label": o,
          "aria-busy": I,
          "data-inline-composer": !0,
          tabIndex: -1,
          onBlur: L,
          onKeyDown: R,
          onSubmit: z,
          children: [Z, Q],
        })),
        (r[40] = o),
        (r[41] = Z),
        (r[42] = Q),
        (r[43] = I),
        (r[44] = L),
        (r[45] = R),
        (r[46] = z),
        (r[47] = $))
      : ($ = r[47]),
    $
  );
}
function E(e) {
  let t = (0, O.c)(8),
    { children: n, multiline: i, embedded: a, leadingAction: o } = e,
    s = i !== void 0 && i,
    c = a !== void 0 && a,
    l =
      !c && `border border-default bg-surface-elevated-secondary p-1 shadow-lg`,
    u = !c && (s ? `rounded-token-composer-single-line` : `rounded-full`),
    d = o == null && (c ? `ps-2.5` : `ps-3.5`),
    f;
  t[0] !== l || t[1] !== u || t[2] !== d
    ? ((f = r(`flex max-w-full items-center gap-1.5`, l, u, d)),
      (t[0] = l),
      (t[1] = u),
      (t[2] = d),
      (t[3] = f))
    : (f = t[3]);
  let p;
  return (
    t[4] !== n || t[5] !== o || t[6] !== f
      ? ((p = (0, k.jsxs)(`div`, { className: f, children: [o, n] })),
        (t[4] = n),
        (t[5] = o),
        (t[6] = f),
        (t[7] = p))
      : (p = t[7]),
    p
  );
}
function D(e) {
  let t = (0, O.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, k.jsx)(`div`, {
          className: `mt-2 font-sans text-xs leading-4 font-normal text-tertiary not-italic select-none`,
          role: `status`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var O, k;
function A() {
  return (A = e(() => {
    ((O = f()), c(), u(), o(), v(), h(), p(), b(), g(), i(), w(), (k = l()));
  }))();
}
export { A as i, D as n, E as r, T as t };
//# sourceMappingURL=inline-composer-25f401ba72f6.js.map
