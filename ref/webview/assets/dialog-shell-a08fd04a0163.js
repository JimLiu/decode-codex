import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  YS as r,
  ZS as i,
  eC as a,
  eln as o,
  sfn as s,
  tC as c,
} from "./app-shared-122c56612a72.js";
import { dz as l, uz as u } from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let r = (0, f.c)(42),
    {
      children: o,
      headerContent: s,
      headerActions: c,
      footer: l,
      collapseEmptyContent: d,
      isDismissalDisabled: m,
      subtitle: h,
      title: g,
      onClose: _,
      onOpenAutoFocus: v,
      onCloseAutoFocus: y,
      onPortalContainerChange: b,
      onSubmit: x,
      size: S,
      variant: C,
    } = e,
    w = d !== void 0 && d,
    T = m !== void 0 && m,
    E;
  r[0] === g
    ? (E = r[1])
    : ((E = (0, p.jsx)(a, { className: `contents`, children: g })),
      (r[0] = g),
      (r[1] = E));
  let D;
  r[2] === h
    ? (D = r[3])
    : ((D =
        h == null
          ? void 0
          : (0, p.jsx)(t, { className: `contents`, children: h })),
      (r[2] = h),
      (r[3] = D));
  let O;
  r[4] !== E || r[5] !== D
    ? ((O = (0, p.jsx)(n, {
        className: `min-w-0 flex-1`,
        title: E,
        titleClassName: `truncate`,
        subtitle: D,
      })),
      (r[4] = E),
      (r[5] = D),
      (r[6] = O))
    : (O = r[6]);
  let k;
  r[7] !== c || r[8] !== O
    ? ((k = (0, p.jsxs)(`div`, {
        className: `mb-2 flex items-center gap-2 pe-8`,
        children: [O, c],
      })),
      (r[7] = c),
      (r[8] = O),
      (r[9] = k))
    : (k = r[9]);
  let A;
  r[10] !== s || r[11] !== k
    ? ((A = (0, p.jsxs)(p.Fragment, { children: [k, s] })),
      (r[10] = s),
      (r[11] = k),
      (r[12] = A))
    : (A = r[12]);
  let j = A,
    M;
  r[13] === h
    ? (M = r[14])
    : ((M = h == null ? { "aria-describedby": void 0 } : {}),
      (r[13] = h),
      (r[14] = M));
  let N;
  r[15] !== v || r[16] !== b
    ? ((N = (e) => {
        (e.currentTarget instanceof HTMLElement && b?.(e.currentTarget),
          v?.(e));
      }),
      (r[15] = v),
      (r[16] = b),
      (r[17] = N))
    : (N = r[17]);
  let P;
  r[18] !== y || r[19] !== M || r[20] !== N
    ? ((P = {
        ...M,
        shouldStopPointerDownPropagation: !1,
        onCloseAutoFocus: y,
        onOpenAutoFocus: N,
      }),
      (r[18] = y),
      (r[19] = M),
      (r[20] = N),
      (r[21] = P))
    : (P = r[21]);
  let F = !T,
    I = C ?? `opaque`,
    L;
  r[22] !== T || r[23] !== _
    ? ((L = (e) => {
        !e && !T && _();
      }),
      (r[22] = T),
      (r[23] = _),
      (r[24] = L))
    : (L = r[24]);
  let R;
  r[25] !== T || r[26] !== x
    ? ((R =
        x == null
          ? void 0
          : (e) => {
              (e.preventDefault(), e.stopPropagation(), T || x());
            }),
      (r[25] = T),
      (r[26] = x),
      (r[27] = R))
    : (R = r[27]);
  let z;
  r[28] !== o || r[29] !== w || r[30] !== l || r[31] !== j || r[32] !== R
    ? ((z = (0, p.jsx)(u, {
        collapseEmptyContent: w,
        header: j,
        footer: l,
        onSubmit: R,
        children: o,
      })),
      (r[28] = o),
      (r[29] = w),
      (r[30] = l),
      (r[31] = j),
      (r[32] = R),
      (r[33] = z))
    : (z = r[33]);
  let B;
  return (
    r[34] !== T ||
    r[35] !== S ||
    r[36] !== P ||
    r[37] !== F ||
    r[38] !== I ||
    r[39] !== L ||
    r[40] !== z
      ? ((B = (0, p.jsx)(i, {
          open: !0,
          contentOverflow: `visible`,
          contentProps: P,
          shouldIgnoreClickOutside: T,
          showDialogClose: F,
          size: S,
          variant: I,
          onOpenChange: L,
          children: z,
        })),
        (r[34] = T),
        (r[35] = S),
        (r[36] = P),
        (r[37] = F),
        (r[38] = I),
        (r[39] = L),
        (r[40] = z),
        (r[41] = B))
      : (B = r[41]),
    B
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = s()), c(), r(), l(), (p = o()));
  }))();
}
export { m as n, d as t };
//# sourceMappingURL=dialog-shell-a08fd04a0163.js.map
