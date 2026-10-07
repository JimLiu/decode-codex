import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  ME as n,
  Oin as r,
  PE as i,
  Rin as a,
  Ucn as o,
  _tt as s,
  eln as c,
  sfn as l,
  vtt as u,
} from "./app-shared-122c56612a72.js";
function d(e) {
  let r = (0, p.c)(36),
    {
      actions: i,
      leadingAction: o,
      title: c,
      isTransparent: l,
      border: u,
      onClose: d,
      closeLabel: h,
      autoFocusClose: g,
    } = e,
    _ = u === void 0 ? `visible` : u,
    v = g !== void 0 && g,
    y = a(),
    b = l && `bg-surface`,
    x;
  r[0] === b
    ? (x = r[1])
    : ((x = t(`pointer-events-auto flex shrink-0 items-center rounded-xl`, b)),
      (r[0] = b),
      (r[1] = x));
  let S = x,
    C = l
      ? `pointer-events-none bg-transparent`
      : `pointer-events-auto bg-surface`,
    w = !l && _ === `visible` && `border-b border-default`,
    T;
  r[2] !== C || r[3] !== w
    ? ((T = t(
        `flex h-14 w-full shrink-0 items-center gap-2.5 px-3 py-2 select-none`,
        C,
        w,
      )),
      (r[2] = C),
      (r[3] = w),
      (r[4] = T))
    : (T = r[4]);
  let E;
  r[5] !== S || r[6] !== o
    ? ((E =
        o == null ? null : (0, m.jsx)(`div`, { className: S, children: o })),
      (r[5] = S),
      (r[6] = o),
      (r[7] = E))
    : (E = r[7]);
  let D = l ? null : c,
    O;
  r[8] !== E || r[9] !== D
    ? ((O = (0, m.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-center`,
        children: [E, D],
      })),
      (r[8] = E),
      (r[9] = D),
      (r[10] = O))
    : (O = r[10]);
  let k = l && `gap-3`,
    A;
  r[11] === k
    ? (A = r[12])
    : ((A = t(`pointer-events-auto flex shrink-0 items-center`, k)),
      (r[11] = k),
      (r[12] = A));
  let j;
  r[13] !== S || r[14] !== i
    ? ((j = (0, m.jsx)(`div`, { className: S, children: i })),
      (r[13] = S),
      (r[14] = i),
      (r[15] = j))
    : (j = r[15]);
  let M;
  r[16] !== l || r[17] !== d
    ? ((M =
        !l && d != null
          ? (0, m.jsx)(`div`, {
              "aria-hidden": `true`,
              className: `flex w-3 shrink-0 justify-center`,
              children: (0, m.jsx)(`div`, { className: `h-5 w-px bg-border` }),
            })
          : null),
      (r[16] = l),
      (r[17] = d),
      (r[18] = M))
    : (M = r[18]);
  let N;
  r[19] !== j || r[20] !== M
    ? ((N = (0, m.jsxs)(`div`, {
        className: `flex shrink-0 items-center not-has-[button]:hidden`,
        children: [j, M],
      })),
      (r[19] = j),
      (r[20] = M),
      (r[21] = N))
    : (N = r[21]);
  let P;
  r[22] !== S || r[23] !== v || r[24] !== h || r[25] !== y || r[26] !== d
    ? ((P =
        d == null
          ? null
          : (0, m.jsx)(`div`, {
              className: S,
              children: (0, m.jsx)(n, {
                ref: v ? f : void 0,
                "aria-label":
                  h ??
                  y.formatMessage({
                    id: `chatgpt.entitySheet.close`,
                    defaultMessage: `Close details`,
                    description: `Accessible label for the close button in a product or place details header`,
                  }),
                color: `ghostActive`,
                onClick: d,
                size: `entityHeader`,
                children: (0, m.jsx)(s, {}),
              }),
            })),
      (r[22] = S),
      (r[23] = v),
      (r[24] = h),
      (r[25] = y),
      (r[26] = d),
      (r[27] = P))
    : (P = r[27]);
  let F;
  r[28] !== A || r[29] !== N || r[30] !== P
    ? ((F = (0, m.jsxs)(`div`, { className: A, children: [N, P] })),
      (r[28] = A),
      (r[29] = N),
      (r[30] = P),
      (r[31] = F))
    : (F = r[31]);
  let I;
  return (
    r[32] !== O || r[33] !== F || r[34] !== T
      ? ((I = (0, m.jsxs)(`header`, { className: T, children: [O, F] })),
        (r[32] = O),
        (r[33] = F),
        (r[34] = T),
        (r[35] = I))
      : (I = r[35]),
    I
  );
}
function f(e) {
  e?.focus({ preventScroll: !0 });
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = l()), o(), r(), i(), u(), (m = c()));
  }))();
}
export { h as n, d as t };
//# sourceMappingURL=entity-sheet-header-24163a1f2132.js.map
