import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { n as y, r as b } from "./tokenize-math-block-92dba400da42.js";
import { n as x, t as S } from "./null-throws-c7a886463bcb.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (_(),
      (C = i()),
      n(),
      d(),
      y(),
      o(),
      p(),
      h(),
      S(),
      (w = a()),
      (T = { min: 20, max: 100, step: 5, defaultValue: 60 }),
      (E = { min: 0.05, max: 0.35, step: 0.05, defaultValue: 0.2 }),
      (D = { min: 1e3, max: 2e3, step: 100, defaultValue: 1500 }),
      (O = 40),
      (k = 0),
      (A = D.max + D.step * 4),
      (j = 0),
      (M = x(b(`y = k / (1 + ((k - n) / n) * exp(-r*x))`))),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t) => Number((Math.round(e / t) * t).toFixed(6))),
      (F = (e, t) =>
        P(N(Number.isFinite(e) ? e : t.defaultValue, t.min, t.max), t.step)),
      (I = (e) => {
        let t = F(e.carryingCapacity, D);
        return {
          initialPopulation: F(e.initialPopulation, T),
          growthRate: F(e.growthRate, E),
          carryingCapacity: t,
        };
      }),
      (L = (e) => {
        let t = I(e),
          { initialPopulation: n, growthRate: r, carryingCapacity: i } = t;
        return { ...t, initialRate: r * n * (1 - n / i) };
      }),
      (R = ({ values: e }) => {
        let t = r(),
          n = (e, n = 2) =>
            v(t.formatNumber(e, { maximumFractionDigits: n, useGrouping: !1 })),
          {
            initialPopulation: i,
            growthRate: a,
            carryingCapacity: o,
            initialRate: c,
          } = L(e),
          u = `\\left.\\frac{dN}{dt}\\right|_{N=${n(i)}}=${n(a)}(${n(i)})\\left(1-\\frac{${n(i)}}{${n(o)}}\\right)=${n(c)}`;
        return (0, w.jsx)(l, {
          children: (0, w.jsx)(s, { content: u, format: `katex` }),
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let r = L(e),
          i = {
            initialPopulation: r.initialPopulation,
            growthRate: r.growthRate,
            carryingCapacity: r.carryingCapacity,
          },
          a = (e, t) => {
            n(typeof e == `function` ? (t) => I(e(t)) : I(e), t);
          };
        return (0, w.jsx)(c, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.logisticGrowth.initialPopulationGrowthRateAndCarryingCapacity`,
            defaultMessage: `Initial population, growth rate, and carrying capacity sliders update the logistic growth curve and its labeled key points.`,
          }),
          children: (0, w.jsx)(f, {
            inputs: [
              u(`initialPopulation`, T, i, a, {
                variable: `N_0`,
                variableFormat: `katex`,
              }),
              u(`growthRate`, E, i, a, {
                variable: `r`,
                variableFormat: `katex`,
              }),
              u(`carryingCapacity`, D, i, a, {
                variable: `K`,
                variableFormat: `katex`,
              }),
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = L(e),
          o = (0, C.useMemo)(
            () => ({
              k: a.carryingCapacity,
              n: a.initialPopulation,
              r: a.growthRate,
            }),
            [a.carryingCapacity, a.growthRate, a.initialPopulation],
          ),
          s = n.formatMessage({
            id: `learningBlock.logisticGrowth.carryingCapacityGraphLabel`,
            defaultMessage: `Carrying Capacity K`,
          }),
          c = n.formatMessage({
            id: `learningBlock.logisticGrowth.fastestGrowthRateGraphLabel`,
            defaultMessage: `Fastest growth occurs at K / 2`,
          }),
          l = n.formatMessage({
            id: `learningBlock.logisticGrowth.startingPopulationGraphLabel`,
            defaultMessage: `Starting Population N₀`,
          }),
          u = n.formatMessage({
            id: `learningBlock.logisticGrowth.timeAxisLabel`,
            defaultMessage: `Time`,
          }),
          d = n.formatMessage({
            id: `learningBlock.logisticGrowth.populationAxisLabel`,
            defaultMessage: `Population`,
          }),
          f = (e, t) =>
            n.formatNumber(e, { maximumFractionDigits: t, useGrouping: !1 }),
          p = i
            ? [
                {
                  kind: `horizontalLineWithLabel`,
                  y: a.carryingCapacity,
                  label: `K`,
                  labelStyle: `foreground_text`,
                  line: `dashed`,
                  anchor: `left`,
                  offsetPx: -8,
                },
              ]
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: a.carryingCapacity,
                  label: s,
                  labelStyle: `background_text`,
                  line: `dashed`,
                  anchor: `left`,
                  offsetPx: -14,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: a.carryingCapacity / 2,
                  label: c,
                  labelStyle: `background_text`,
                  line: `dashed`,
                  offsetPx: -14,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: a.initialPopulation,
                  label: l,
                  labelStyle: `background_text`,
                  anchor: `left`,
                  line: `dashed`,
                  offsetPx: -8,
                },
              ],
          h = n.formatMessage(
            {
              id: `learningBlock.logisticGrowth.ariaLabel.standardGrowth`,
              defaultMessage: `Logistic population growth with starting population {start}, growth rate {rate}, and carrying capacity {capacity}. The population curve moves toward carrying capacity over time.`,
            },
            {
              start: f(a.initialPopulation, 0),
              rate: f(a.growthRate, 2),
              capacity: f(a.carryingCapacity, 0),
            },
          );
        return (0, w.jsx)(m, {
          ...g(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: k, xMax: O, yMin: j, yMax: A },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          xAxisLabel: i ? void 0 : u,
          yAxisLabel: i ? void 0 : d,
          seriesStrokeWidthScale: i ? 2.5 : 1,
          series: [
            {
              id: `logistic-growth`,
              kind: `sampled-function`,
              rpn: M,
              constants: o,
            },
          ],
          annotations: p,
          ariaLabel: h,
        });
      }));
  }))();
}
V();
export {
  R as LogisticGrowthCaption,
  z as LogisticGrowthControls,
  B as LogisticGrowthVisualization,
};
//# sourceMappingURL=visualization-4dcbb76381eb.js.map
