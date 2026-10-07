import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  c as t,
  o as n,
  r,
  s as i,
} from "./multivariable-geometry-1d1450791b70.js";
import { n as a, t as o } from "./multivariable-values-7824504b85e5.js";
var s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((s = `MULTIVARIABLE_LIMIT_PATHS`),
      (c = `multivariable-limit-paths-v1`),
      (l = `f(x,y)=\\frac{x^2-y^2}{x^2+y^2}`),
      (u = {
        mode: {
          kind: `enum`,
          defaultValue: `dne`,
          allowedValues: [`dne`, `exists`],
        },
        path: {
          kind: `enum`,
          defaultValue: `y-zero`,
          allowedValues: [`y-zero`, `x-zero`],
        },
        distance: { kind: `number`, defaultValue: 0.75, min: 0, max: 1.2 },
      }),
      (d = {
        type: s,
        version: 1,
        thumbnailAssetKey: c,
        canonicalFormula: l,
        parameters: u,
      }));
  }))();
}
var p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (r(),
      o(),
      f(),
      (p = `f(x,y)=\\frac{x^2-y^2}{x^2+y^2}`),
      (m = `f(x,y)=\\frac{x^2y^2}{x^2+y^2}`),
      (h = 1.7),
      (g = 35),
      (_ = 0.045),
      (v = 1e-9),
      (y = (e) => {
        let t = Number(e.toFixed(3));
        return Object.is(t, -0) ? 0 : t;
      }),
      (b = ({ x: e, y: t }) => {
        let n = e * e + t * t;
        return n < v ? NaN : (e * e - t * t) / n;
      }),
      (x = ({ x: e, y: t }) => {
        let n = e * e + t * t;
        return n < v ? NaN : (e * e * t * t) / n;
      }),
      (S = (e, t) =>
        e * e * Math.cos(t) * Math.cos(t) * Math.sin(t) * Math.sin(t)),
      (C = (e) => {
        let r = t(-1.7, h, g),
          i = [];
        return {
          grid: r.map(
            (t, a) => (
              (i[a] = []),
              r.map((r, o) => {
                let s = e({ x: t, y: r }),
                  c = Number.isFinite(s);
                return ((i[a][o] = c), n(t, r, c ? s : 0));
              })
            ),
          ),
          validity: i,
          role: `secondary`,
          opacity: 0.14,
          wireOpacity: 0.34,
        };
      }),
      (w = C(b)),
      (T = C(x)),
      (E = (e, r) => {
        let i = [t(-1.7, -0.045, 28), t(_, h, 28)],
          a = e === `y-zero` ? `primary` : `third`;
        return i.map((t) => ({
          points: t.map((t) => {
            let r = e === `y-zero` ? { x: t, y: 0 } : { x: 0, y: t };
            return n(r.x, r.y, b(r));
          }),
          role: a,
          width: r ? 3.3 : 1.9,
          opacity: r ? 1 : 0.58,
        }));
      }),
      (D = (e) => a(e, d.parameters)),
      (O = (e) => (D(e).mode === `exists` ? m : p)),
      (k = (e) => {
        let { mode: t, path: r, distance: i } = D(e),
          a =
            t === `exists`
              ? { x: i / Math.SQRT2, y: i / Math.SQRT2 }
              : r === `x-zero`
                ? { x: 0, y: i }
                : { x: i, y: 0 },
          o = t === `exists` ? S(i, Math.PI / 4) : r === `y-zero` ? 1 : -1;
        return {
          mode: t,
          path: r,
          distance: i,
          selectedPoint: n(a.x, a.y, o),
          selectedValue: o,
          xAxisValue: 1,
          yAxisValue: -1,
          maximumNeighborhoodValue: (i * i) / 4,
        };
      }),
      (A = (e) => {
        let { distance: t, path: n, selectedPoint: r, selectedValue: i } = e,
          a = [...E(`y-zero`, n === `y-zero`), ...E(`x-zero`, n === `x-zero`)],
          o = n === `x-zero` ? `y` : `x`,
          s = n === `x-zero` ? `0,y` : `x,0`,
          c = n === `x-zero` ? `0,${y(t)}` : `${y(t)},0`,
          l =
            t < v
              ? `f(0,0)\\text{ undefined};\\ \\lim_{${o}\\to0}f(${s})=${i}`
              : `f(${c})=${i}\\xrightarrow{${o}\\to0}${i}`;
        return {
          ...e,
          scene: {
            kind: `three`,
            extent: 2.05,
            camera: [4.4, -5.6, 3.8],
            axisExtents: [1.85, 1.85, 1.35],
            surfaces: [w],
            lines: a,
            points: [
              {
                point: r,
                role: n === `y-zero` ? `primary` : `third`,
                radius: 0.105,
              },
            ],
          },
          formula: `\\begin{gathered}${l}\\\\1\\ne-1\\Rightarrow\\text{Limit DNE}\\end{gathered}`,
          state: `distance=${y(t)}, x-axis=1, y-axis=-1`,
        };
      }),
      (j = (e) => {
        let { distance: r, selectedValue: a } = e,
          o = t(0, 2 * Math.PI, 73).map((e) => {
            let t = { x: r * Math.cos(e), y: r * Math.sin(e) };
            return n(t.x, t.y, S(r, e));
          });
        return {
          ...e,
          scene: {
            kind: `three`,
            extent: 2.05,
            camera: [4.4, -5.6, 3.8],
            axisExtents: [1.85, 1.85, 1.35],
            surfaces: [T],
            lines: [
              {
                points: i({ radius: r, count: 73 }),
                role: `neutral`,
                width: 1.35,
                opacity: 0.45,
              },
              { points: o, role: `primary`, width: 3.2 },
            ],
            points: [
              { point: e.selectedPoint, role: `primary`, radius: 0.105 },
            ],
          },
          formula: `\\begin{gathered}f(r,\\theta)=r^2\\cos^2\\theta\\sin^2\\theta\\\\f(r,\\tfrac{\\pi}{4})=${y(a)}\\xrightarrow{r\\to0}0\\end{gathered}`,
          state: `distance=${y(r)}, value=${y(a)}`,
        };
      }),
      (M = (e) => {
        let t = k(e);
        return t.mode === `exists` ? j(t) : A(t);
      }));
  }))();
}
export { f as a, D as i, O as n, d as o, N as r, M as t };
//# sourceMappingURL=model-2e64cf87fd64.js.map
