import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as m,
  t as h,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as g, t as _ } from "./type-f010dd668ee0.js";
var v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (_(),
      (v = { x: 2, y: 1 }),
      (y = { x: -1, y: 2 }),
      (b = { ...g.parameters.coefficientA, step: 0.25 }),
      (x = { ...g.parameters.coefficientB, step: 0.25 }),
      (S = (e, t, n) => Math.min(Math.max(e, t), n)),
      (C = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return S(n, t.min, t.max);
      }),
      (w = (e) => ({
        coefficientA: C(e.coefficientA, b),
        coefficientB: C(e.coefficientB, x),
      })),
      (T = (e, t) => ({ x: e.x * t, y: e.y * t })),
      (E = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (D = (e) => {
        let t = w(e),
          n = T(v, t.coefficientA),
          r = T(y, t.coefficientB);
        return { ...t, scaledU: n, scaledV: r, result: E(n, r) };
      }),
      (O = ({ scaledU: e, scaledV: t, result: n }) =>
        Math.max(
          Math.abs(v.x),
          Math.abs(v.y),
          Math.abs(y.x),
          Math.abs(y.y),
          Math.abs(e.x),
          Math.abs(e.y),
          Math.abs(t.x),
          Math.abs(t.y),
          Math.abs(n.x),
          Math.abs(n.y),
        ) + 0.75),
      (k = (e) => {
        let t = Number(e.toFixed(2));
        return Object.is(t, -0) ? `0` : t.toString();
      }));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (n(),
      u(),
      a(),
      f(),
      m(),
      A(),
      (j = i()),
      (M = { x: 0, y: 0 }),
      (N = 1e-9),
      (P = Math.max(Math.abs(b.min), Math.abs(b.max))),
      (F = Math.max(Math.abs(x.min), Math.abs(x.max))),
      (I =
        Math.max(
          Math.abs(v.x) * P + Math.abs(y.x) * F,
          Math.abs(v.y) * P + Math.abs(y.y) * F,
        ) + 2),
      (L = {
        vectorU: `var(--learning-block-color-primary)`,
        vectorV: `var(--learning-block-color-companion)`,
        result: `var(--text-primary)`,
      }),
      (R = (e) => `(${k(e.x)}, ${k(e.y)})`),
      (z = (e) => `${e < 0 ? `-` : `+`}${k(Math.abs(e))}\\vec{v}`),
      (B = (e, t) => Math.hypot(t.x - e.x, t.y - e.y)),
      (V = ({
        from: e,
        to: t,
        color: n,
        opacity: r = 1,
        size: i = `component`,
      }) => {
        let a = t.x - e.x,
          o = t.y - e.y,
          s = Math.hypot(a, o);
        if (s <= N) return null;
        let c = a / s,
          l = o / s,
          u = -l,
          d = c,
          f = i === `result` ? 0.62 : i === `reference` ? 0.42 : 0.5,
          p = i === `result` ? 0.34 : i === `reference` ? 0.22 : 0.28,
          m = Math.min(f, s * 0.48),
          h = Math.min(p, s * 0.28),
          g = { x: t.x - c * m, y: t.y - l * m };
        return {
          points: [
            t,
            { x: g.x + u * h, y: g.y + d * h },
            { x: g.x - u * h, y: g.y - d * h },
          ],
          fill: n,
          stroke: n,
          opacity: r,
        };
      }),
      (H = (e) => e.filter((e) => e != null)),
      (U = ({ values: e }) => {
        "use forget";
        let { coefficientA: t, coefficientB: n, result: r } = D(e);
        return (0, j.jsxs)(c, {
          children: [
            (0, j.jsx)(o, {
              content: `\\vec{u}=(2,1),\\qquad\\vec{v}=(-1,2)`,
              format: `katex`,
            }),
            (0, j.jsx)(o, {
              content: `\\vec{w}=${k(t)}\\vec{u}${z(n)}=${R(r)}`,
              format: `katex`,
            }),
          ],
        });
      }),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = w(e);
        return (0, j.jsx)(s, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.linearCombination.controlsDescription`,
            defaultMessage: `Use the sliders to choose how much of vectors {vectorU} and {vectorV} to include.`,
            values: { vectorU: `u`, vectorV: `v` },
          }),
          children: (0, j.jsx)(`div`, {
            className: `min-w-0`,
            children: (0, j.jsx)(d, {
              inputs: [
                l(`coefficientA`, b, a, n, {
                  formatValueForInput: k,
                  variable: `a`,
                  variableFormat: `katex`,
                  ariaLabel: i.formatMessage(
                    {
                      id: `learningBlock.linearCombination.coefficientAAriaLabel`,
                      defaultMessage: `Multiplier {multiplier} for vector {vector}`,
                    },
                    { multiplier: `a`, vector: `u` },
                  ),
                }),
                l(`coefficientB`, x, a, n, {
                  formatValueForInput: k,
                  variable: `b`,
                  variableFormat: `katex`,
                  ariaLabel: i.formatMessage(
                    {
                      id: `learningBlock.linearCombination.coefficientBAriaLabel`,
                      defaultMessage: `Multiplier {multiplier} for vector {vector}`,
                    },
                    { multiplier: `b`, vector: `v` },
                  ),
                }),
              ],
            }),
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          {
            coefficientA: a,
            coefficientB: o,
            scaledU: s,
            scaledV: c,
            result: l,
          } = D(e),
          u = B(M, s) > N,
          d = B(M, c) > N,
          f = B(M, l) > N,
          m = u && d,
          g = i ? O({ scaledU: s, scaledV: c, result: l }) : I,
          _ = (e) => n.formatNumber(e, { maximumFractionDigits: 2 }),
          b = (e) =>
            n.formatMessage(
              {
                id: `learningBlock.linearCombination.coordinatePair`,
                defaultMessage: `({x}, {y})`,
              },
              { x: _(e.x), y: _(e.y) },
            ),
          x = [
            {
              from: M,
              to: v,
              stroke: L.vectorU,
              strokeWidth: 1.35,
              strokeDasharray: `3 3`,
              opacity: 0.58,
            },
            {
              from: M,
              to: y,
              stroke: L.vectorV,
              strokeWidth: 1.35,
              strokeDasharray: `3 3`,
              opacity: 0.58,
            },
            ...(m
              ? [{ from: M, to: s, stroke: L.vectorU, strokeWidth: 2.5 }]
              : []),
            ...(m
              ? [{ from: M, to: c, stroke: L.vectorV, strokeWidth: 2.5 }]
              : []),
            ...(m
              ? [
                  {
                    from: s,
                    to: l,
                    kind: `guide`,
                    stroke: L.vectorV,
                    strokeWidth: 1.35,
                    strokeDasharray: `5 4`,
                    opacity: 0.72,
                  },
                  {
                    from: c,
                    to: l,
                    kind: `guide`,
                    stroke: L.vectorU,
                    strokeWidth: 1.35,
                    strokeDasharray: `5 4`,
                    opacity: 0.72,
                  },
                ]
              : []),
            { from: M, to: l, stroke: L.result, strokeWidth: 3.4 },
          ],
          S = H([
            V({
              from: M,
              to: v,
              color: L.vectorU,
              opacity: 0.58,
              size: `reference`,
            }),
            V({
              from: M,
              to: y,
              color: L.vectorV,
              opacity: 0.58,
              size: `reference`,
            }),
            m ? V({ from: M, to: s, color: L.vectorU }) : null,
            m ? V({ from: M, to: c, color: L.vectorV }) : null,
            f ? V({ from: M, to: l, color: L.result, size: `result` }) : null,
          ]),
          C = f
            ? []
            : [
                {
                  ...l,
                  appearance: {
                    fill: L.result,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: 1.5,
                    radius: 5,
                  },
                },
              ],
          w = n.formatMessage(
            {
              id: `learningBlock.linearCombination.visualizationDescription`,
              defaultMessage: `On the coordinate plane, fixed vectors {vectorU}={referenceU} and {vectorV}={referenceV} are multiplied by {coefficientAName}={coefficientA} and {coefficientBName}={coefficientB}, producing {scaledU} and {scaledV}. The colored arrows and dashed guides show how these vectors add to the dark result {resultVector}={result}.`,
            },
            {
              coefficientAName: `a`,
              coefficientA: _(a),
              coefficientBName: `b`,
              coefficientB: _(o),
              referenceU: b(v),
              referenceV: b(y),
              scaledU: b(s),
              scaledV: b(c),
              result: b(l),
              resultVector: `w`,
              vectorU: `u`,
              vectorV: `v`,
            },
          );
        return (0, j.jsx)(p, {
          ...h(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -g, xMax: g, yMin: -g, yMax: g },
            equalScale: !0,
            equalScaleMode: `preserve-bounds`,
            paddingUnits: 0,
          },
          showCoordinateTooltip: !1,
          segments: x,
          polygons: S,
          points: C,
          ariaLabel: w,
        });
      }));
  }))();
}
K();
export {
  U as LinearCombinationCaption,
  W as LinearCombinationControls,
  G as LinearCombinationVisualization,
};
//# sourceMappingURL=visualization-ff28c11f2fd9.js.map
