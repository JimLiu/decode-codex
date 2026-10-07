import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `CYLINDRICAL_COORDINATES`),
      (n = `cylindrical-coordinates-v1`),
      (r = `\\int_{a_z}^{b_z}\\int_{a_{\\theta}}^{b_{\\theta}}\\int_{a_r}^{b_r}r\\,dr\\,d\\theta\\,dz`),
      (i = {
        rStart: { kind: `number`, defaultValue: 0, min: 0, max: 5 },
        r: { kind: `number`, defaultValue: 3, min: 0, max: 5 },
        thetaStart: {
          kind: `number`,
          defaultValue: 0,
          min: 0,
          max: 6.283185307179586,
        },
        theta: {
          kind: `number`,
          defaultValue: 6.283185307179586,
          min: 0,
          max: 6.283185307179586,
        },
        zStart: { kind: `number`, defaultValue: 0, min: 0, max: 5 },
        z: { kind: `number`, defaultValue: 3, min: 0, max: 5 },
        shape: {
          kind: `enum`,
          defaultValue: `cylinder`,
          allowedValues: [`cylinder`, `sector`, `cylindrical-shell`],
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
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (o(),
      (s = a.parameters.shape.allowedValues),
      (c = s.find((e) => e === a.parameters.shape.defaultValue) ?? `cylinder`),
      (l = a.parameters.rStart),
      (u = { ...a.parameters.r, step: 0.1 }),
      (d = a.parameters.thetaStart),
      (f = { ...a.parameters.theta, sliderStep: 0.05 }),
      (p = a.parameters.zStart),
      (m = { ...a.parameters.z, step: 0.1 }),
      (h = (e, t, n) => Math.min(Math.max(e, t), n)),
      (g = (e, t) =>
        h(
          typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue,
          t.min,
          t.max,
        )),
      (_ = (e) => typeof e == `string` && s.some((t) => t === e)),
      (v = (e) => (_(e) ? e : c)),
      (y = (e) => {
        let t = {
          rStart: l.defaultValue,
          r: u.defaultValue,
          thetaStart: d.defaultValue,
          theta: f.defaultValue,
          zStart: p.defaultValue,
          z: m.defaultValue,
          shape: e,
        };
        return e === `sector`
          ? { ...t, theta: Math.PI / 2 }
          : e === `cylindrical-shell`
            ? { ...t, rStart: u.defaultValue / 2 }
            : t;
      }),
      (b = (e) => {
        let t = v(e.shape),
          n = y(t),
          r = g(e.r ?? n.r, u),
          i = Math.min(g(e.rStart ?? n.rStart, l), r),
          a = g(e.theta ?? n.theta, f),
          o = Math.min(g(e.thetaStart ?? n.thetaStart, d), a),
          s = g(e.z ?? n.z, m);
        return {
          rStart: i,
          r,
          thetaStart: o,
          theta: a,
          zStart: Math.min(g(e.zStart ?? n.zStart, p), s),
          z: s,
          shape: t,
        };
      }),
      (x = (e, t, n) => [e * Math.cos(t), e * Math.sin(t), n]),
      (S = ([e, t, n]) => [e, n, t]),
      (C = (e, t, n, r, i = 64) =>
        Array.from({ length: i + 1 }, (a, o) =>
          x(e, t + ((n - t) * o) / i, r),
        )));
  }))();
}
var T, E, D, O, k;
function A() {
  return (A = e(() => {
    (w(),
      (T = 1e-6),
      (E = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (D = (e, t) => {
        let n = t / Math.PI;
        return Math.abs(n) < T
          ? `0`
          : Math.abs(n - 1) < T
            ? `\\pi`
            : Math.abs(n - 2) < T
              ? `2\\pi`
              : Math.abs(n - 0.5) < T
                ? `\\frac{\\pi}{2}`
                : Math.abs(n - 1.5) < T
                  ? `\\frac{3\\pi}{2}`
                  : `${E(e, n)}\\pi`;
      }),
      (O = (e, t) => {
        let n = t / Math.PI;
        return Math.abs(n) < T
          ? `0`
          : Math.abs(n - 1) < T
            ? `π`
            : `${E(e, n)}π`;
      }),
      (k = (e, t) => {
        let { rStart: n, r, thetaStart: i, theta: a, zStart: o, z: s } = b(t);
        return `\\int_{${E(e, o)}}^{${E(e, s)}}\\int_{${D(e, i)}}^{${D(e, a)}}\\int_{${E(e, n)}}^{${E(e, r)}}r\\,dr\\,d\\theta\\,dz`;
      }));
  }))();
}
export {
  b as _,
  s as a,
  a as b,
  f as c,
  p as d,
  C as f,
  v as g,
  w as h,
  A as i,
  d as l,
  y as m,
  O as n,
  u as o,
  x as p,
  E as r,
  l as s,
  k as t,
  m as u,
  S as v,
  o as y,
};
//# sourceMappingURL=content-c9925bc5b917.js.map
