import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  c as t,
  o as n,
  r,
  t as i,
} from "./multivariable-geometry-1d1450791b70.js";
var a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((a = `LAGRANGE_GRADIENT_PARALLELISM`),
      (o = `lagrange-gradient-parallelism-v1`),
      (s = `\\nabla f=\\lambda\\nabla g`),
      (c = {
        example: {
          kind: `enum`,
          defaultValue: `linear`,
          allowedValues: [`linear`, `product`, `ellipse`],
        },
        angleDegrees: { kind: `number`, defaultValue: 30, min: 0, max: 360 },
      }),
      (l = {
        type: a,
        version: 1,
        thumbnailAssetKey: o,
        canonicalFormula: s,
        parameters: c,
      }));
  }))();
}
var d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (r(),
      u(),
      (d = [`linear`, `product`, `ellipse`]),
      (f = (Math.asin(1 / (2 * Math.sqrt(2))) * 180) / Math.PI),
      (p = [
        {
          id: `linear`,
          objectiveLatex: `x+y`,
          constraintLatex: `x^2+y^2=1`,
          levelRange: { min: -1.6, max: 1.6 },
          minimumAngles: [225],
          maximumAngles: [45],
          sampleLevels: [-1.5, -1, -0.5, 0, 0.5, 1, 1.5],
        },
        {
          id: `product`,
          objectiveLatex: `xy`,
          constraintLatex: `x^2+y^2=1`,
          levelRange: { min: -0.65, max: 0.65 },
          minimumAngles: [135, 315],
          maximumAngles: [45, 225],
          sampleLevels: [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6],
        },
        {
          id: `ellipse`,
          objectiveLatex: `x^2+y`,
          constraintLatex: `x^2+2y^2=1`,
          levelRange: { min: -0.85, max: 1.35 },
          minimumAngles: [270],
          maximumAngles: [f, 180 - f],
          sampleLevels: [-0.65, -0.25, 0.15, 0.55, 0.95, 1.35],
        },
      ]),
      (m = {
        min: l.parameters.angleDegrees.min,
        max: l.parameters.angleDegrees.max,
        step: 1,
        defaultValue: l.parameters.angleDegrees.defaultValue,
      }),
      (h = { min: -1.6, max: 1.6, step: 0.01 }),
      (g = (e, t, n) => Math.min(Math.max(e, t), n)),
      (_ = (e) => p.find((t) => t.id === e) ?? p[0]),
      (v = (e) =>
        typeof e == `string` && d.includes(e)
          ? e
          : l.parameters.example.defaultValue),
      (y = (e) => (e * Math.PI) / 180),
      (b = (e, t = `linear`) => {
        let n = y(e);
        return {
          x: Math.cos(n),
          y: Math.sin(n) / (t === `ellipse` ? Math.sqrt(2) : 1),
        };
      }),
      (x = ({ x: e, y: t }, n = `linear`) =>
        n === `product` ? e * t : n === `ellipse` ? e * e + t : e + t),
      (S = ({ x: e, y: t }, n = `linear`) =>
        n === `product`
          ? { x: t, y: e }
          : n === `ellipse`
            ? { x: 2 * e, y: 1 }
            : { x: 1, y: 1 }),
      (C = ({ x: e, y: t }, n = `linear`) => ({
        x: 2 * e,
        y: n === `ellipse` ? 4 * t : 2 * t,
      })),
      (w = ({ x: e, y: t }) => Math.hypot(e, t)),
      (T = (e, t) => {
        let n = w(e) * w(t);
        if (n <= 2 ** -52) return 90;
        let r = g((e.x * t.x + e.y * t.y) / n, -1, 1);
        return (Math.acos(r) * 180) / Math.PI;
      }),
      (E = (e, t) => {
        let n = t.x * t.x + t.y * t.y;
        return n <= 2 ** -52 ? 0 : (e.x * t.x + e.y * t.y) / n;
      }),
      (D = (e, t) => {
        let n = Math.abs(e - t) % 360;
        return Math.min(n, 360 - n);
      }),
      (O = (e, t = `linear`) => {
        let n = _(t);
        return n.minimumAngles.some((t) => D(e, t) <= 0.6)
          ? `minimum`
          : n.maximumAngles.some((t) => D(e, t) <= 0.6)
            ? `maximum`
            : null;
      }),
      (k = (e) => {
        let t = w(e);
        return t <= 2 ** -52 ? { x: 0, y: 0 } : { x: e.x / t, y: e.y / t };
      }),
      (A = (e) => {
        let t = v(e.example),
          n =
            typeof e.angleDegrees == `number` && Number.isFinite(e.angleDegrees)
              ? g(e.angleDegrees, m.min, m.max)
              : m.defaultValue;
        return {
          angleDegrees: n,
          example: t,
          objectiveLevel:
            typeof e.objectiveLevel == `number` &&
            Number.isFinite(e.objectiveLevel)
              ? g(e.objectiveLevel, h.min, h.max)
              : x(b(n, t), t),
        };
      }),
      (j = 1.25),
      (M = 15),
      (N = 97),
      (P = (e) => {
        let r = A(e),
          a = b(r.angleDegrees, r.example),
          o = x(a, r.example),
          s = S(a, r.example),
          c = C(a, r.example),
          l = n(a.x, a.y, o),
          u = t(-1.25, j, M),
          d = u.map((e) => u.map((t) => n(e, t, x({ x: e, y: t }, r.example)))),
          f = t(0, 360, N).map((e) => b(e, r.example)),
          p = f.map(({ x: e, y: t }) => n(e, t, 0)),
          m = f.map((e) => n(e.x, e.y, x(e, r.example))),
          h = k(s),
          g = k(c);
        return {
          point: a,
          liftedPoint: l,
          objectiveValue: o,
          objectiveGradient: s,
          constraintGradient: c,
          gradientAngle: T(s, c),
          multiplier: E(s, c),
          extremum: O(r.angleDegrees, r.example),
          scene: {
            kind: `three`,
            extent: 1.9,
            camera: [4.5, -5.1, 4.8],
            axisExtents: [1.55, 1.55, 1.8],
            axisLabels: [`x`, `y`, `z`],
            upAxis: `z`,
            surfaces: [
              { grid: d, role: `primary`, opacity: 0.11, wireOpacity: 0.28 },
            ],
            curtains: [{ lower: p, upper: m, role: `secondary`, opacity: 0.1 }],
            lines: [
              { points: p, role: `secondary`, width: 1.7, opacity: 0.58 },
              { points: m, role: `secondary`, width: 3, opacity: 0.97 },
              {
                points: [n(a.x, a.y, 0), l],
                role: `neutral`,
                width: 1.35,
                opacity: 0.62,
              },
            ],
            arrows: [
              {
                from: l,
                to: i(l, n(h.x * 0.86, h.y * 0.86, 0)),
                role: `primary`,
                shaftRadius: 0.019,
                headRadius: 0.065,
                headLength: 0.17,
              },
              {
                from: l,
                to: i(l, n(g.x * 0.59, g.y * 0.59, 0)),
                role: `secondary`,
                shaftRadius: 0.019,
                headRadius: 0.065,
                headLength: 0.17,
              },
            ],
            points: [{ point: l, role: `primary`, radius: 0.075 }],
          },
        };
      }));
  }))();
}
export {
  _ as a,
  A as c,
  b as i,
  u as l,
  p as n,
  x as o,
  P as r,
  F as s,
  m as t,
  l as u,
};
//# sourceMappingURL=model-b583204f43e9.js.map
