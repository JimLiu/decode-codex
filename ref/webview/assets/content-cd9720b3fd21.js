import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `SPHERICAL_COORDINATES`),
      (n = `spherical-coordinates-v1`),
      (r = `\\int_{a_p}^{b_p}\\int_{a_{\\phi}}^{b_{\\phi}}\\int_{a_{\\theta}}^{b_{\\theta}}p^2\\sin\\phi\\,d\\theta\\,d\\phi\\,dp`),
      (i = {
        p: { kind: `number`, defaultValue: 3, min: 0, max: 5 },
        phi: {
          kind: `number`,
          defaultValue: 3.141592653589793,
          min: 0,
          max: 3.141592653589793,
        },
        theta: {
          kind: `number`,
          defaultValue: 6.283185307179586,
          min: 0,
          max: 6.283185307179586,
        },
        radialInnerFraction: {
          kind: `number`,
          defaultValue: 0,
          min: 0,
          max: 1,
        },
        polarLowerFraction: { kind: `number`, defaultValue: 0, min: 0, max: 1 },
        azimuthalLowerFraction: {
          kind: `number`,
          defaultValue: 0,
          min: 0,
          max: 1,
        },
        shape: {
          kind: `enum`,
          defaultValue: `sphere`,
          allowedValues: [`sphere`, `cone`, `donut`],
        },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (o(),
      (s = a.parameters.shape.allowedValues),
      (c = { ...a.parameters.p, controlMin: 0, step: 0.1 }),
      (l = { ...a.parameters.phi, controlMin: 0, sliderStep: 0.05 }),
      (u = { ...a.parameters.theta, controlMin: 0, sliderStep: 0.05 }),
      (d = a.parameters.radialInnerFraction),
      (f = a.parameters.polarLowerFraction),
      (p = a.parameters.azimuthalLowerFraction),
      (m = (e, t, n) => Math.min(Math.max(e, t), n)),
      (h = (e, t, n = t.min, r = t.max) =>
        m(
          typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue,
          n,
          r,
        )),
      (g = (e) => typeof e == `string` && s.some((t) => t === e)),
      (_ = (e) => {
        let t = {
          radialInnerFraction: d.defaultValue,
          p: c.defaultValue,
          polarLowerFraction: f.defaultValue,
          phi: l.defaultValue,
          azimuthalLowerFraction: p.defaultValue,
          theta: u.defaultValue,
          shape: e,
        };
        return e === `cone`
          ? { ...t, phi: Math.PI / 4 }
          : e === `donut`
            ? {
                ...t,
                radialInnerFraction: 0.5,
                polarLowerFraction: 2 / 3,
                phi: (3 * Math.PI) / 5,
              }
            : t;
      }),
      (v = (e) => {
        let t = g(e.shape) ? e.shape : `sphere`,
          n = _(t),
          r = h(e.p ?? n.p, c, c.controlMin),
          i = h(e.phi ?? n.phi, l, l.controlMin),
          a = h(e.theta ?? n.theta, u, u.controlMin),
          o = h(e.radialInnerFraction ?? n.radialInnerFraction, d),
          s = h(e.polarLowerFraction ?? n.polarLowerFraction, f),
          m = h(e.azimuthalLowerFraction ?? n.azimuthalLowerFraction, p);
        return {
          radialInnerFraction: o,
          pStart: r * o,
          p: r,
          polarLowerFraction: s,
          phiStart: i * s,
          phi: i,
          azimuthalLowerFraction: m,
          thetaStart: a * m,
          theta: a,
          shape: t,
        };
      }),
      (y = (e, t) => e * Math.sin(t)),
      (b = (e, t, n) => {
        let r = y(e, t);
        return [r * Math.cos(n), r * Math.sin(n), e * Math.cos(t)];
      }),
      (x = ([e, t, n]) => [e, n, t]),
      (S = (e) => Math.PI - e),
      (C = (e, t, n, r, i = 48) =>
        Array.from({ length: i + 1 }, (a, o) =>
          b(e, o === i ? n : t + ((n - t) * o) / i, r),
        )),
      (w = (e, t, n, r, i = 64) =>
        Array.from({ length: i + 1 }, (a, o) =>
          b(e, t, o === i ? r : n + ((r - n) * o) / i),
        )),
      (T = (e, t, n = 64) =>
        Array.from({ length: n + 1 }, (r, i) => {
          let a = (Math.PI * 2 * i) / n;
          return t === `equatorial`
            ? [e * Math.cos(a), e * Math.sin(a), 0]
            : [e * Math.sin(a), 0, e * Math.cos(a)];
        })));
  }))();
}
var D, O, k, A, j;
function M() {
  return (M = e(() => {
    (E(),
      (D = 1e-6),
      (O = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (k = (e, t) => {
        let n = t / Math.PI;
        return Math.abs(n) < D
          ? `0`
          : Math.abs(n - 1) < D
            ? `\\pi`
            : Math.abs(n - 2) < D
              ? `2\\pi`
              : Math.abs(n - 0.5) < D
                ? `\\frac{\\pi}{2}`
                : Math.abs(n - 1.5) < D
                  ? `\\frac{3\\pi}{2}`
                  : `${O(e, n)}\\pi`;
      }),
      (A = (e, t) => {
        let n = t / Math.PI;
        return Math.abs(n) < D
          ? `0`
          : Math.abs(n - 1) < D
            ? `π`
            : `${O(e, n)}π`;
      }),
      (j = (e, t) => {
        let {
          pStart: n,
          p: r,
          phiStart: i,
          phi: a,
          thetaStart: o,
          theta: s,
        } = v(t);
        return `\\int_{${O(e, n)}}^{${O(e, r)}}\\int_{${k(e, i)}}^{${k(e, a)}}\\int_{${k(e, o)}}^{${k(e, s)}}p^2\\sin\\phi\\,d\\theta\\,d\\phi\\,dp`;
      }));
  }))();
}
export {
  v as _,
  l as a,
  a as b,
  u as c,
  T as d,
  S as f,
  g,
  E as h,
  M as i,
  w as l,
  _ as m,
  A as n,
  c as o,
  y as p,
  O as r,
  s,
  j as t,
  C as u,
  x as v,
  o as y,
};
//# sourceMappingURL=content-cd9720b3fd21.js.map
