import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ET as t,
  Fv as n,
  Gv as r,
  Hcn as i,
  IT as a,
  Iv as o,
  Kv as s,
  Stn as c,
  TT as l,
  Ucn as u,
  Uv as d,
  Wv as f,
  eln as p,
  jT as m,
  kE as h,
  sfn as g,
  xtn as _,
} from "./app-shared-122c56612a72.js";
import { UZ as v, YZ as y } from "./app-initial-69cd8dbddec5.js";
import {
  n as b,
  t as x,
} from "./quick-chat-floating-resize-handles-acf18e9fee9f.js";
var S, C, w, T;
function E() {
  return (E = e(() => {
    ((S = `_zoomedViewport_kp34y_1`),
      (C = `_minimizeButton_kp34y_7`),
      (w = `_frame_kp34y_17`),
      (T = { zoomedViewport: S, minimizeButton: C, frame: w }));
  }))();
}
function D(e) {
  let n = (0, O.c)(46),
    {
      allowCompactResize: a,
      animateSurface: s,
      background: l,
      children: u,
      currentSize: f,
      heightLabel: p,
      isCompact: h,
      isCompactChromeRevealed: g,
      isMinimized: _,
      keepSurfaceInset: y,
      maximumSize: b,
      minimizedContent: S,
      minimizedSurfaceBounds: C,
      minimumSize: w,
      onResize: E,
      onResizeEnd: D,
      onResizingChange: A,
      prefersCompactPresentation: j,
      sectionProps: M,
      sectionRef: N,
      shouldReduceMotion: P,
      variant: F,
      verticalResizeEdge: I,
      widthLabel: L,
    } = e,
    R = a !== void 0 && a,
    z = s === void 0 || s,
    B = !_ && (y || (h && !g)) ? 6 : 0,
    V;
  n[0] !== _ || n[1] !== C || n[2] !== B
    ? ((V = _ && C != null ? C : { top: 0, right: B, bottom: B, left: B }),
      (n[0] = _),
      (n[1] = C),
      (n[2] = B),
      (n[3] = V))
    : (V = n[3]);
  let H = V,
    U = l !== `panel` || j,
    W;
  n[4] !== M.ref || n[5] !== N
    ? ((W = t(N, M.ref, o)), (n[4] = M.ref), (n[5] = N), (n[6] = W))
    : (W = n[6]);
  let G;
  n[7] !== l || n[8] !== y || n[9] !== C || n[10] !== j || n[11] !== F
    ? ((G = i(
        `flex flex-col text-default`,
        j && T.frame,
        j && `group/quick-chat-frame focus:outline-none`,
        l === `window` && `bg-surface-tertiary/55`,
        C == null ? `pointer-events-auto` : `pointer-events-none`,
        F !== `window` &&
          i(
            j && r.floatingSurface,
            y && r.singleLineSurface,
            F === `floating`
              ? `fixed top-0 left-0 z-30 max-h-[calc(100dvh/var(--codex-window-zoom)-var(--height-toolbar)-2rem)] max-w-[calc(50vw/var(--codex-window-zoom))]`
              : `absolute top-0 left-0 z-30 max-h-full max-w-full`,
            j ? `overflow-visible` : `overflow-hidden`,
          ),
        F === `window` && i(T.zoomedViewport, `relative overflow-hidden`),
      )),
      (n[7] = l),
      (n[8] = y),
      (n[9] = C),
      (n[10] = j),
      (n[11] = F),
      (n[12] = G))
    : (G = n[12]);
  let K;
  n[13] !== z ||
  n[14] !== l ||
  n[15] !== y ||
  n[16] !== S ||
  n[17] !== j ||
  n[18] !== P ||
  n[19] !== H
    ? ((K = j
        ? (0, k.jsx)(d, {
            asChild: !0,
            unstyled: l !== `panel`,
            variant: y ? `single-line` : `default`,
            children: (0, k.jsx)(c.div, {
              "aria-hidden": S == null || void 0,
              animate: H,
              className: i(
                `pointer-events-none absolute group-focus-visible/quick-chat-frame:ring-2 group-focus-visible/quick-chat-frame:ring-ring group-focus-visible/quick-chat-frame:ring-offset-0 forced-colors:group-focus-visible/quick-chat-frame:outline-auto`,
                l !== `panel` && `rounded-[inherit]`,
              ),
              initial: !1,
              transition:
                P || !z ? { duration: 0 } : { duration: 300 / 1e3, ease: m },
              children: S,
            }),
          })
        : null),
      (n[13] = z),
      (n[14] = l),
      (n[15] = y),
      (n[16] = S),
      (n[17] = j),
      (n[18] = P),
      (n[19] = H),
      (n[20] = K))
    : (K = n[20]);
  let q;
  n[21] !== R ||
  n[22] !== f ||
  n[23] !== p ||
  n[24] !== h ||
  n[25] !== _ ||
  n[26] !== b ||
  n[27] !== w ||
  n[28] !== E ||
  n[29] !== D ||
  n[30] !== A ||
  n[31] !== H ||
  n[32] !== F ||
  n[33] !== I ||
  n[34] !== L
    ? ((q =
        F !== `window` && (!h || R) && !_
          ? (0, k.jsx)(`div`, {
              className: `pointer-events-none absolute`,
              style: H,
              children: (0, k.jsx)(`div`, {
                className: `pointer-events-auto contents`,
                children: (0, k.jsx)(x, {
                  currentSize: f,
                  defaultSize: v,
                  extendIntoToolbar: !1,
                  heightLabel: p,
                  maximumSize: b,
                  minimumSize: w,
                  verticalEdge: h ? null : I,
                  widthLabel: L,
                  onResize: E,
                  onResizeEnd: D,
                  onResizingChange: A,
                }),
              }),
            })
          : null),
      (n[21] = R),
      (n[22] = f),
      (n[23] = p),
      (n[24] = h),
      (n[25] = _),
      (n[26] = b),
      (n[27] = w),
      (n[28] = E),
      (n[29] = D),
      (n[30] = A),
      (n[31] = H),
      (n[32] = F),
      (n[33] = I),
      (n[34] = L),
      (n[35] = q))
    : (q = n[35]);
  let J;
  n[36] !== u ||
  n[37] !== M ||
  n[38] !== W ||
  n[39] !== G ||
  n[40] !== K ||
  n[41] !== q
    ? ((J = (0, k.jsxs)(c.section, {
        ...M,
        ref: W,
        className: G,
        children: [K, q, u],
      })),
      (n[36] = u),
      (n[37] = M),
      (n[38] = W),
      (n[39] = G),
      (n[40] = K),
      (n[41] = q),
      (n[42] = J))
    : (J = n[42]);
  let Y;
  return (
    n[43] !== U || n[44] !== J
      ? ((Y = (0, k.jsx)(d, { asChild: !0, unstyled: U, children: J })),
        (n[43] = U),
        (n[44] = J),
        (n[45] = Y))
      : (Y = n[45]),
    Y
  );
}
var O, k;
function A() {
  return (A = e(() => {
    ((O = g()),
      u(),
      _(),
      b(),
      y(),
      f(),
      h(),
      a(),
      l(),
      n(),
      E(),
      s(),
      (k = p()));
  }))();
}
export { T as i, A as n, E as r, D as t };
//# sourceMappingURL=quick-chat-frame-5fe77f108380.js.map
