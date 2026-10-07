import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-image-visualization-5223abab8325.js";
import {
  a as o,
  i as s,
  n as c,
  o as l,
  r as u,
  t as d,
} from "./visualization-a37b61113845.js";
var f;
function p() {
  return (p = e(() => {
    f = `` + new URL(`anaphase-a48e5b25ea5a.webp?as=url`, import.meta.url).href;
  }))();
}
var m;
function h() {
  return (h = e(() => {
    m =
      `` +
      new URL(`anaphase@2x-85a5db4d6830.webp?as=url`, import.meta.url).href;
  }))();
}
var g;
function _() {
  return (_ = e(() => {
    g =
      `` +
      new URL(`anaphase@3x-ffe4937016a4.webp?as=url`, import.meta.url).href;
  }))();
}
var v;
function y() {
  return (y = e(() => {
    v =
      `` + new URL(`interphase-696f70f41fbd.webp?as=url`, import.meta.url).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(`interphase@2x-940408e6ce90.webp?as=url`, import.meta.url).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(`interphase@3x-6bde86e02558.webp?as=url`, import.meta.url).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w =
      `` + new URL(`metaphase-915612584768.webp?as=url`, import.meta.url).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(`metaphase@2x-9c9fb586e801.webp?as=url`, import.meta.url).href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    O =
      `` +
      new URL(`metaphase@3x-d7d1563e283e.webp?as=url`, import.meta.url).href;
  }))();
}
var A;
function j() {
  return (j = e(() => {
    A = `` + new URL(`prophase-30d71e9ed0e6.webp?as=url`, import.meta.url).href;
  }))();
}
var M;
function N() {
  return (N = e(() => {
    M =
      `` +
      new URL(`prophase@2x-9cc2bebe5141.webp?as=url`, import.meta.url).href;
  }))();
}
var P;
function F() {
  return (F = e(() => {
    P =
      `` +
      new URL(`prophase@3x-7d498d017188.webp?as=url`, import.meta.url).href;
  }))();
}
var I;
function L() {
  return (L = e(() => {
    I =
      `` +
      new URL(`telophase-cytokinesis-8411fe24b0a0.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var R;
function z() {
  return (z = e(() => {
    R =
      `` +
      new URL(
        `telophase-cytokinesis@2x-ac86b6a2a86d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var B;
function V() {
  return (V = e(() => {
    B =
      `` +
      new URL(
        `telophase-cytokinesis@3x-72d80326efea.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var H, U, W, G, K;
function q() {
  return (q = e(() => {
    (t(),
      o(),
      s(),
      i(),
      p(),
      h(),
      _(),
      y(),
      x(),
      C(),
      T(),
      D(),
      k(),
      j(),
      N(),
      F(),
      L(),
      z(),
      V(),
      (H = r()),
      (U = [
        { oneX: v, twoX: b, threeX: S },
        { oneX: A, twoX: M, threeX: P },
        { oneX: w, twoX: E, threeX: O },
        { oneX: f, twoX: m, threeX: g },
        { oneX: I, twoX: R, threeX: B },
      ]),
      (W = (e) => (0, H.jsx)(c, { ...e, divisionType: `mitosis` })),
      (G = (e) => (0, H.jsx)(d, { ...e, divisionType: `mitosis` })),
      (K = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = l(`mitosis`, e),
          o = U[i.phaseIndex] ?? U[0],
          s = U.slice(i.phaseIndex + 1, i.phaseIndex + 3),
          c = u(r, `mitosis`, i);
        return (0, H.jsx)(a, {
          sources: o,
          prefetchSources: s,
          alt: c,
          presentationMode: t,
        });
      }));
  }))();
}
q();
export { G as MitosisCaption, W as MitosisControls, K as MitosisVisualization };
//# sourceMappingURL=visualization-5694feaeaa90.js.map
