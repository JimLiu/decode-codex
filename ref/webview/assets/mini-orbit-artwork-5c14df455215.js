import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  UT as n,
  Ucn as r,
  WT as i,
  cfn as a,
  eln as o,
  f7t as s,
  sfn as c,
  y7t as l,
} from "./app-shared-122c56612a72.js";
import {
  Gp as u,
  L2 as d,
  N2 as f,
  P2 as p,
  R2 as m,
  V4 as h,
  Wp as g,
  a3 as _,
  aTn as v,
  e3 as y,
  nTn as b,
} from "./app-initial-69cd8dbddec5.js";
function x(e) {
  let n = (0, C.c)(3),
    { artwork: r, size: a } = e,
    o = a === void 0 ? 32 : a,
    s =
      r.kind === `image` &&
      r.src ===
        `data:image/svg+xml,%3csvg%20width='1024'%20height='1024'%20viewBox='102%20102%20820%20820'%20fill='%23BAC1D3'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M512%20102C738.437%20102%20922%20285.563%20922%20512C922%20738.437%20738.437%20922%20512%20922C285.563%20922%20102%20738.437%20102%20512C102%20285.563%20285.563%20102%20512%20102ZM512%20349.796C422.417%20349.796%20349.796%20422.417%20349.796%20512C349.796%20601.583%20422.417%20674.204%20512%20674.204C601.583%20674.204%20674.204%20601.583%20674.204%20512C674.204%20422.417%20601.583%20349.796%20512%20349.796Z'/%3e%3c/svg%3e`,
    c = { 16: `size-4`, 20: `size-5`, 32: `size-8` }[o],
    u = l(i);
  if (r.kind === `snapshot`) return (0, T.jsx)(S, { artwork: r, className: c });
  if (r.kind === `pet`) {
    let e = r.working ? `running` : `idle`,
      t;
    return (
      n[0] !== u || n[1] !== e
        ? ((t = u ? _(e, !0).frames[0] : void 0),
          (n[0] = u),
          (n[1] = e),
          (n[2] = t))
        : (t = n[2]),
      (0, T.jsx)(d, {
        className: c,
        source: r,
        bounds: r.contentBounds,
        state: e,
        lookFrame: t,
      })
    );
  }
  return r.kind === `generated`
    ? (0, T.jsx)(g, { className: c, seed: r.seed, "aria-hidden": !0 })
    : (0, T.jsx)(`img`, {
        className: t(
          `object-contain`,
          c,
          s && `brightness-75`,
          r.monochrome && `rounded-full brightness-0 dark:invert`,
        ),
        src: r.src,
        alt: ``,
        "aria-hidden": !0,
        draggable: !1,
      });
}
function S(e) {
  let n = (0, C.c)(17),
    { artwork: r, className: i } = e,
    a = r.inlineSrc == null,
    o;
  n[0] === a ? (o = n[1]) : ((o = { enabled: a }), (n[0] = a), (n[1] = o));
  let { src: s, isError: c } = v(r.assetPointer, E, o),
    l = r.inlineSrc ?? s,
    [u, d] = (0, w.useState)(null),
    [f, p] = (0, w.useState)(null),
    m;
  n[2] === i
    ? (m = n[3])
    : ((m = t(`object-contain`, i)), (n[2] = i), (n[3] = m));
  let h =
      (r.inlineSrc == null && c) || (l != null && l === f)
        ? r.fallbackSrc
        : (u ?? r.fallbackSrc),
    g;
  n[4] === u
    ? (g = n[5])
    : ((g = () => {
        (p(u), d(null));
      }),
      (n[4] = u),
      (n[5] = g));
  let _;
  n[6] !== m || n[7] !== h || n[8] !== g
    ? ((_ = (0, T.jsx)(`img`, {
        className: m,
        src: h,
        alt: ``,
        "aria-hidden": !0,
        draggable: !1,
        onError: g,
      })),
      (n[6] = m),
      (n[7] = h),
      (n[8] = g),
      (n[9] = _))
    : (_ = n[9]);
  let y;
  n[10] !== f || n[11] !== u || n[12] !== l
    ? ((y =
        l != null && l !== u && l !== f
          ? (0, T.jsx)(`img`, {
              src: l,
              alt: ``,
              "aria-hidden": !0,
              hidden: !0,
              onLoad: () => d(l),
              onError: () => p(l),
            })
          : null),
      (n[10] = f),
      (n[11] = u),
      (n[12] = l),
      (n[13] = y))
    : (y = n[13]);
  let b;
  return (
    n[14] !== _ || n[15] !== y
      ? ((b = (0, T.jsxs)(T.Fragment, { children: [_, y] })),
        (n[14] = _),
        (n[15] = y),
        (n[16] = b))
      : (b = n[16]),
    b
  );
}
var C, w, T, E;
function D() {
  return (D = e(() => {
    ((C = c()),
      y(),
      r(),
      s(),
      (w = a()),
      p(),
      n(),
      u(),
      b(),
      h(),
      m(),
      (T = o()),
      (E = f()));
  }))();
}
export { D as n, x as t };
//# sourceMappingURL=mini-orbit-artwork-5c14df455215.js.map
