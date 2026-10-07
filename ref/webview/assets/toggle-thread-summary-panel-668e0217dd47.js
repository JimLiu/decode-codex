import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  aS as t,
  cfn as n,
  dE as r,
  eln as i,
  nS as a,
  oS as o,
  pE as s,
  rS as c,
  sfn as l,
  tS as u,
} from "./app-shared-122c56612a72.js";
import {
  QPn as d,
  aFn as f,
  bGt as p,
  fFn as m,
  iFn as h,
  nFn as g,
  vGt as _,
} from "./app-initial-69cd8dbddec5.js";
import { i as v, o as y } from "./use-thread-summary-panel-2e6d8c37589b.js";
function b(e) {
  let n = (0, C.c)(23),
    {
      children: r,
      isOpen: i,
      onOpenChange: o,
      shouldPreventAutoFocus: l,
      trigger: d,
    } = e,
    f = l !== void 0 && l,
    p = (0, w.useContext)(_),
    [m, h] = (0, w.useState)(null),
    g = 8 * s(),
    v = m ?? void 0,
    y;
  n[0] !== p || n[1] !== v || n[2] !== m
    ? ((y = {
        contextElement: v,
        getBoundingClientRect() {
          let e =
            (
              m?.closest(`[data-app-shell-main-titlebar]`) ??
              m?.closest(
                `[data-app-shell-header-toolbar], [data-app-shell-titlebar]`,
              ) ??
              m
            )?.getBoundingClientRect() ?? new DOMRect();
          if (p == null) return e;
          let t = p.getBoundingClientRect(),
            n = Math.max(e.left, t.left),
            r = Math.min(e.right, t.right);
          return new DOMRect(n, e.top, Math.max(0, r - n), e.height);
        },
      }),
      (n[0] = p),
      (n[1] = v),
      (n[2] = m),
      (n[3] = y))
    : (y = n[3]);
  let b = y,
    E;
  n[4] === b
    ? (E = n[5])
    : ((E = (0, T.jsx)(a, { virtualRef: { current: b } })),
      (n[4] = b),
      (n[5] = E));
  let D;
  n[6] === d
    ? (D = n[7])
    : ((D = (0, T.jsx)(t, { ref: h, asChild: !0, children: d })),
      (n[6] = d),
      (n[7] = D));
  let O, k;
  n[8] === f
    ? ((O = n[9]), (k = n[10]))
    : ((O = (e) => {
        f && e.preventDefault();
      }),
      (k = (e) => {
        f && e.preventDefault();
      }),
      (n[8] = f),
      (n[9] = O),
      (n[10] = k));
  let A;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = { maxHeight: `none`, maxWidth: `none` }), (n[11] = A))
    : (A = n[11]);
  let j = i ? r : null,
    M;
  n[12] !== g || n[13] !== O || n[14] !== k || n[15] !== j
    ? ((M = (0, T.jsx)(c, {
        align: `end`,
        alignOffset: g,
        collisionPadding: g,
        side: `bottom`,
        sideOffset: g,
        className: `!w-auto !overflow-visible !rounded-3xl !bg-transparent !p-0 !shadow-none !ring-0 !backdrop-blur-none`,
        onOpenAutoFocus: O,
        onCloseAutoFocus: k,
        onFocusOutside: S,
        onPointerDownOutside: x,
        style: A,
        children: j,
      })),
      (n[12] = g),
      (n[13] = O),
      (n[14] = k),
      (n[15] = j),
      (n[16] = M))
    : (M = n[16]);
  let N;
  return (
    n[17] !== i || n[18] !== o || n[19] !== M || n[20] !== E || n[21] !== D
      ? ((N = (0, T.jsxs)(u, {
          open: i,
          onOpenChange: o,
          children: [E, D, M],
        })),
        (n[17] = i),
        (n[18] = o),
        (n[19] = M),
        (n[20] = E),
        (n[21] = D),
        (n[22] = N))
      : (N = n[22]),
    N
  );
}
function x(e) {
  e.target instanceof Element &&
    e.target.closest(`[data-app-shell-tab-strip-controller="right"]`) != null &&
    e.preventDefault();
}
function S(e) {
  e.target instanceof Element &&
    e.target.matches(
      `[role="tabpanel"][data-app-shell-tab-panel-controller="right"]`,
    ) &&
    e.preventDefault();
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = l()), (w = n()), p(), r(), o(), (T = i()));
  }))();
}
function D(e, t = !0) {
  let n = e.get(y),
    r = g(t === !0 ? e.get(m) : e.get(f, t), t);
  if (n.displayMode !== `overlay`) {
    t === !0 ? e.set(m, !r) : e.set(f, t, d(t, !r));
    return;
  }
  let i = n.isPopoverOpen || (typeof t != `boolean` && r);
  (typeof t != `boolean` && e.set(f, t, d(t, !i)),
    e.set(y, { ...n, isPopoverOpen: !i }));
}
function O() {
  return (O = e(() => {
    (h(), v());
  }))();
}
export { E as i, D as n, b as r, O as t };
//# sourceMappingURL=toggle-thread-summary-panel-668e0217dd47.js.map
