import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CE as t,
  Hcn as n,
  QT as r,
  SE as i,
  Ucn as a,
  XT as o,
  cfn as s,
  eln as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
function u(e) {
  let t = (0, d.c)(39),
    {
      description: r,
      disabled: a,
      icon: s,
      keyboardShortcut: c,
      label: l,
      tooltipContent: u,
      variant: m,
      onClick: h,
    } = e,
    g = m === void 0 ? `compact` : m,
    _ = (0, f.useId)(),
    v = `${_}-description`,
    y = `${_}-label`,
    b = r == null ? void 0 : v,
    x =
      g === `illustrated`
        ? `h-37.5 gap-4 rounded-3xl px-5 py-4`
        : `h-full min-h-26 rounded-2xl px-4 py-3`,
    S;
  t[0] === x
    ? (S = t[1])
    : ((S = n(
        `flex w-full min-w-0 cursor-interaction flex-col border border-primary-outline bg-surface text-start shadow-md-strong outline-none hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:opacity-50 electron:border-0 electron:ring-[0.5px] electron:ring-border-strong`,
        x,
      )),
      (t[0] = x),
      (t[1] = S));
  let C = g === `illustrated` ? `size-10` : `size-6`,
    w;
  t[2] === C
    ? (w = t[3])
    : ((w = n(
        `[&>svg]:icon-sm flex shrink-0 items-center justify-start text-info`,
        C,
      )),
      (t[2] = C),
      (t[3] = w));
  let T;
  t[4] !== s || t[5] !== w
    ? ((T = (0, p.jsx)(`span`, { className: w, children: s })),
      (t[4] = s),
      (t[5] = w),
      (t[6] = T))
    : (T = t[6]);
  let E;
  t[7] === c
    ? (E = t[8])
    : ((E = c
        ? (0, p.jsx)(`span`, {
            className: `shrink-0 text-secondary`,
            children: (0, p.jsx)(i, { keysLabel: c }),
          })
        : null),
      (t[7] = c),
      (t[8] = E));
  let D;
  t[9] !== T || t[10] !== E
    ? ((D = (0, p.jsxs)(`span`, {
        className: `flex w-full items-center justify-between gap-2`,
        children: [T, E],
      })),
      (t[9] = T),
      (t[10] = E),
      (t[11] = D))
    : (D = t[11]);
  let O = g === `illustrated` ? `min-h-0` : `mt-auto min-h-10 justify-end`,
    k;
  t[12] === O
    ? (k = t[13])
    : ((k = n(`flex w-full flex-col`, O)), (t[12] = O), (t[13] = k));
  let A = g === `illustrated` ? `line-clamp-1 text-document` : `text-sm`,
    j;
  t[14] === A
    ? (j = t[15])
    : ((j = n(`leading-5 font-medium text-default`, A)),
      (t[14] = A),
      (t[15] = j));
  let M;
  t[16] !== l || t[17] !== y || t[18] !== j
    ? ((M = (0, p.jsx)(`span`, { id: y, className: j, children: l })),
      (t[16] = l),
      (t[17] = y),
      (t[18] = j),
      (t[19] = M))
    : (M = t[19]);
  let N;
  t[20] !== r || t[21] !== v || t[22] !== g
    ? ((N =
        r == null
          ? null
          : (0, p.jsx)(`span`, {
              id: v,
              className: n(
                `mt-1 line-clamp-2 text-secondary`,
                g === `illustrated`
                  ? `text-suggestion-description font-normal`
                  : `text-xs leading-4`,
              ),
              children: r,
            })),
      (t[20] = r),
      (t[21] = v),
      (t[22] = g),
      (t[23] = N))
    : (N = t[23]);
  let P;
  t[24] !== k || t[25] !== M || t[26] !== N
    ? ((P = (0, p.jsxs)(`span`, { className: k, children: [M, N] })),
      (t[24] = k),
      (t[25] = M),
      (t[26] = N),
      (t[27] = P))
    : (P = t[27]);
  let F;
  t[28] !== a ||
  t[29] !== y ||
  t[30] !== h ||
  t[31] !== P ||
  t[32] !== b ||
  t[33] !== S ||
  t[34] !== D
    ? ((F = (0, p.jsxs)(`button`, {
        type: `button`,
        "aria-describedby": b,
        "aria-labelledby": y,
        className: S,
        disabled: a,
        onClick: h,
        children: [D, P],
      })),
      (t[28] = a),
      (t[29] = y),
      (t[30] = h),
      (t[31] = P),
      (t[32] = b),
      (t[33] = S),
      (t[34] = D),
      (t[35] = F))
    : (F = t[35]);
  let I;
  return (
    t[36] !== F || t[37] !== u
      ? ((I = (0, p.jsx)(o, {
          tooltipContent: u,
          tooltipMaxWidth: `min(24rem, var(--radix-tooltip-content-available-width), calc(100vw - 16px))`,
          children: F,
        })),
        (t[36] = F),
        (t[37] = u),
        (t[38] = I))
      : (I = t[38]),
    I
  );
}
var d, f, p;
function m() {
  return (m = e(() => {
    ((d = l()), a(), (f = s()), t(), r(), (p = c()));
  }))();
}
export { m as n, u as t };
//# sourceMappingURL=suggestion-card-3aaeb44a2a2d.js.map
