import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  a as t,
  n,
  o as r,
  r as i,
} from "./multivariable-geometry-1d1450791b70.js";
import { n as a, r as o } from "./matrix-rank-examples-08226fdf405c.js";
import { a as s, o as c } from "./model-586bdbb25400.js";
var l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((l = `SHIFTED_INVERSE_ITERATION`),
      (u = `shifted-inverse-iteration-v1`),
      (d = `\\mathbf{x}_{k+1}=\\frac{B\\mathbf{x}_k}{\\lVert B\\mathbf{x}_k\\rVert}`),
      (f = {
        mode: {
          kind: `enum`,
          defaultValue: `shifted`,
          allowedValues: [`shifted`, `inverse`, `shifted_inverse`],
        },
      }),
      (p = {
        type: l,
        version: 1,
        thumbnailAssetKey: u,
        canonicalFormula: d,
        parameters: f,
      }));
  }))();
}
var h, g, _, v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (o(),
      i(),
      c(),
      m(),
      (h = [`shifted`, `inverse`, `shifted_inverse`]),
      (g = 1.7),
      (_ = { mode: p.parameters.mode.defaultValue, iteration: 0 }),
      (v = [
        [3, 1, 0],
        [1, 3, 0],
        [0, 0, 1],
      ]),
      (y = r(1, 0, 1)),
      (b = {
        shifted: { direction: r(1, 1, 0), eigenvalue: 4 },
        inverse: { direction: r(0, 0, 1), eigenvalue: 1 },
        shifted_inverse: { direction: r(1, -1, 0), eigenvalue: 2 },
      }),
      (x = (e) => [
        [3 - e, 1, 0],
        [1, 3 - e, 0],
        [0, 0, 1 - e],
      ]),
      (S = (e) => {
        let t = e[0][0],
          n = t * t - 1;
        return [
          [t / n, -1 / n, 0],
          [-1 / n, t / n, 0],
          [0, 0, 1 / e[2][2]],
        ];
      }),
      (C = (e) => (e === `shifted` ? x(g) : S(e === `inverse` ? v : x(g)))),
      (w = (e) =>
        e === `shifted`
          ? `\\mathbf{v}_{\\max\\lvert\\lambda-\\mu\\rvert}`
          : e === `inverse`
            ? `\\mathbf{v}_{\\min\\lvert\\lambda\\rvert}`
            : `\\mathbf{v}_{\\min\\lvert\\lambda-\\mu\\rvert}`),
      (T = (e) => ({
        mode: h.includes(e.mode) ? e.mode : _.mode,
        iteration: Number.isFinite(e.iteration)
          ? Math.min(8, Math.max(0, Math.round(e.iteration)))
          : _.iteration,
      })),
      (E = (e) => {
        let r = T(e),
          i = b[r.mode],
          o = t(i.direction),
          s = C(r.mode),
          c = [y];
        for (let e = 0; e < r.iteration; e += 1) {
          let e = c[c.length - 1];
          c.push(t(a(s, e)));
        }
        let l = c[c.length - 1],
          u = Math.max(-1, Math.min(1, n(t(l), o)));
        return {
          values: r,
          mode: r.mode,
          matrix: v,
          shift: g,
          operator: s,
          dominantEigenvalue: i.eigenvalue,
          dominantEigenvector: o,
          targetDirection: i.direction,
          initialVector: y,
          vector: l,
          history: c,
          angleDegrees: (Math.acos(u) * 180) / Math.PI,
          eigenvalueEstimate: n(l, a(v, l)) / n(l, l),
        };
      }),
      (D = (e) => {
        let t = s(e);
        return {
          ...t,
          arrows: t.arrows?.map((t, n) =>
            n === 0 ? { ...t, label: w(e.mode) } : t,
          ),
        };
      }));
  }))();
}
export {
  O as a,
  m as c,
  D as i,
  p as l,
  h as n,
  T as o,
  E as r,
  w as s,
  _ as t,
};
//# sourceMappingURL=model-7393bb1ed478.js.map
