import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ix as n,
  LE as r,
  Lx as i,
  ME as a,
  PE as o,
  RE as s,
  Ucn as c,
  cE as l,
  cfn as u,
  eln as d,
  lE as f,
  sfn as p,
  vst as m,
  yst as h,
} from "./app-shared-122c56612a72.js";
import { n as g, r as _, t as v } from "./card-carousel-scroll-33171fac1dbf.js";
function y(e) {
  let i = (0, b.c)(31),
    {
      ariaInvalid: o,
      ariaLabel: s,
      backLabel: c,
      children: l,
      forwardLabel: u,
      header: d,
      layout: p,
      role: h,
      shouldUseReducedMotion: _,
    } = e,
    y = p === void 0 ? `form` : p,
    C = h === void 0 ? `group` : h,
    w;
  i[0] === l ? (w = i[1]) : ((w = x.Children.count(l)), (i[0] = l), (i[1] = w));
  let T = w,
    E = (0, x.useRef)(null),
    [D, O] = (0, x.useState)(!1),
    [k, A] = (0, x.useState)(!1),
    j;
  i[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (e) => {
        let { maximum: t, minimum: n } = v(e);
        (O(e.scrollLeft > n + 1), A(e.scrollLeft < t - 1));
      }),
      (i[2] = j))
    : (j = i[2]);
  let M = f(j),
    N = (e) => {
      if (
        ((E.current = e),
        e == null || T === 0 || (M(e), typeof ResizeObserver > `u`))
      )
        return;
      let t = new ResizeObserver(() => M(e));
      return (
        t.observe(e),
        e.firstElementChild != null && t.observe(e.firstElementChild),
        e.lastElementChild != null && t.observe(e.lastElementChild),
        () => {
          (t.disconnect(), (E.current = null));
        }
      );
    },
    P = (e) => {
      let t = E.current;
      t?.scrollTo({ left: g(t, e), behavior: _ ? `instant` : `smooth` });
    },
    F =
      y === `gallery`
        ? `flex items-center gap-2`
        : `pointer-events-none absolute inset-x-0 top-1 z-10 flex h-34 items-center justify-between px-3`,
    I = [-1, 1].map((e) => {
      let i = e === -1 ? D : k,
        o = e === -1 ? c : u;
      return (0, S.jsx)(
        a,
        {
          className: t(
            `pointer-events-auto`,
            y === `form` && !i && `invisible`,
          ),
          "aria-label": o,
          color: y === `form` ? `secondarySurface` : `outlineSurface`,
          disabled: !i,
          onClick: () => P(e),
          radius: `full`,
          size: y === `form` ? `actionSm` : `dialog`,
          title: o,
          uniform: !0,
          children: (0, S.jsx)(r, {
            className: e === -1 ? `rotate-180` : void 0,
            asset: y === `form` ? m : n,
          }),
        },
        e,
      );
    }),
    L;
  i[3] !== F || i[4] !== I
    ? ((L = (0, S.jsx)(`div`, { className: F, children: I })),
      (i[3] = F),
      (i[4] = I),
      (i[5] = L))
    : (L = i[5]);
  let R = L,
    z = y === `gallery` ? `gap-4` : `gap-1.5`,
    B;
  i[6] === z
    ? (B = i[7])
    : ((B = t(`flex min-w-0 flex-col`, z)), (i[6] = z), (i[7] = B));
  let V;
  i[8] !== d || i[9] !== y || i[10] !== R
    ? ((V =
        d != null || y === `gallery`
          ? (0, S.jsxs)(`div`, {
              className: t(
                `flex min-w-0 items-center`,
                y === `gallery` ? `min-h-9 gap-3` : `gap-1 px-4 py-1.5`,
              ),
              children: [
                (0, S.jsx)(`div`, { className: `min-w-0 flex-1`, children: d }),
                y === `gallery` ? R : null,
              ],
            })
          : null),
      (i[8] = d),
      (i[9] = y),
      (i[10] = R),
      (i[11] = V))
    : (V = i[11]);
  let H =
      y === `gallery`
        ? `-my-1.5 gap-3 overscroll-x-contain py-1.5`
        : `snap-x snap-mandatory scroll-px-4 gap-4 px-4 py-1`,
    U;
  i[12] === H
    ? (U = i[13])
    : ((U = t(`hide-scrollbar flex overflow-x-auto`, H)),
      (i[12] = H),
      (i[13] = U));
  let W = o || void 0,
    G;
  i[14] === M
    ? (G = i[15])
    : ((G = (e) => M(e.currentTarget)), (i[14] = M), (i[15] = G));
  let K;
  i[16] !== s ||
  i[17] !== l ||
  i[18] !== C ||
  i[19] !== N ||
  i[20] !== U ||
  i[21] !== W ||
  i[22] !== G
    ? ((K = (0, S.jsx)(`div`, {
        ref: N,
        className: U,
        role: C,
        "aria-invalid": W,
        "aria-label": s,
        onScroll: G,
        children: l,
      })),
      (i[16] = s),
      (i[17] = l),
      (i[18] = C),
      (i[19] = N),
      (i[20] = U),
      (i[21] = W),
      (i[22] = G),
      (i[23] = K))
    : (K = i[23]);
  let q = y === `form` ? R : null,
    J;
  i[24] !== K || i[25] !== q
    ? ((J = (0, S.jsxs)(`div`, {
        className: `relative min-w-0`,
        children: [K, q],
      })),
      (i[24] = K),
      (i[25] = q),
      (i[26] = J))
    : (J = i[26]);
  let Y;
  return (
    i[27] !== V || i[28] !== J || i[29] !== B
      ? ((Y = (0, S.jsxs)(`div`, { className: B, children: [V, J] })),
        (i[27] = V),
        (i[28] = J),
        (i[29] = B),
        (i[30] = Y))
      : (Y = i[30]),
    Y
  );
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = p()), i(), h(), c(), (x = u()), o(), _(), s(), l(), (S = d()));
  }))();
}
export { C as n, y as t };
//# sourceMappingURL=option-carousel-d7d3114e1bf5.js.map
