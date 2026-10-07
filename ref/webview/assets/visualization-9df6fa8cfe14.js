import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u, r as d } from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, t as b } from "./type-5da229a6a104.js";
var x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (b(),
      (x = y.parameters.elapsed_periods.max),
      (S = (e, t, n) => Math.min(n, Math.max(t, e))),
      (C = (e, t) => (Number.isFinite(e) ? e : t)),
      (w = (e) => ({
        initial_population: Math.round(
          S(
            C(
              e.initial_population,
              y.parameters.initial_population.defaultValue,
            ),
            y.parameters.initial_population.min,
            y.parameters.initial_population.max,
          ),
        ),
        growth_rate_percent: S(
          C(
            e.growth_rate_percent,
            y.parameters.growth_rate_percent.defaultValue,
          ),
          y.parameters.growth_rate_percent.min,
          y.parameters.growth_rate_percent.max,
        ),
        elapsed_periods: S(
          C(e.elapsed_periods, y.parameters.elapsed_periods.defaultValue),
          y.parameters.elapsed_periods.min,
          y.parameters.elapsed_periods.max,
        ),
      })),
      (T = (e, t, n) => e * (1 + t / 100) ** n),
      (E = (e) => {
        let t = w(e),
          n = 1 + t.growth_rate_percent / 100,
          r = n ** 5,
          i = Array.from({ length: x / 5 + 1 }, (e, n) => {
            let r = n * 5;
            return {
              time: r,
              population: T(t.initial_population, t.growth_rate_percent, r),
            };
          }),
          a = i.slice(1).map((e, t) => ({
            time: e.time,
            fromPopulation: i[t].population,
            toPopulation: e.population,
            gain: e.population - i[t].population,
          })),
          o = Array.from({ length: 101 }, (e, n) => {
            let r = (x * n) / 100;
            return {
              x: r,
              y: T(t.initial_population, t.growth_rate_percent, r),
            };
          });
        return {
          ...t,
          growthFactor: n,
          intervalFactor: r,
          doublingTime: Math.log(2) / Math.log(n),
          selectedPopulation: T(
            t.initial_population,
            t.growth_rate_percent,
            t.elapsed_periods,
          ),
          milestones: i,
          gains: a,
          curve: o,
          yMax:
            T(t.initial_population, y.parameters.growth_rate_percent.max, x) *
            1.12,
        };
      }));
  }))();
}
var O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (n(),
      a(),
      p(),
      l(),
      h(),
      _(),
      D(),
      b(),
      (O = i()),
      (k = {
        min: y.parameters.growth_rate_percent.min,
        max: y.parameters.growth_rate_percent.max,
        step: 0.5,
      }),
      (A = {
        min: y.parameters.elapsed_periods.min,
        max: y.parameters.elapsed_periods.max,
        step: 0.5,
      }),
      (j = (e) => {
        if (Math.abs(e) >= 1e3) {
          let t = e / 1e3;
          return `${t.toFixed(t >= 10 ? 0 : 1).replace(/\.0$/, ``)}k`;
        }
        return e.toFixed(0);
      }),
      (M = ({ values: e, setValues: n }) => {
        let i = r(),
          a = d(i),
          o = i.formatMessage({
            id: `learningBlock.exponentialPopulationGrowth.growthRate`,
            defaultMessage: `Growth rate`,
          }),
          c = i.formatMessage({
            id: `learningBlock.exponentialPopulationGrowth.elapsedTime`,
            defaultMessage: `Elapsed time`,
          });
        return (0, O.jsx)(s, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.exponentialPopulationGrowth.controlsDescription`,
            defaultMessage: `Adjust the growth rate and elapsed time to explore the population curve and its equal-interval gains.`,
          }),
          children: (0, O.jsx)(m, {
            inputs: [
              f(`growth_rate_percent`, k, e, n, {
                ...a,
                variable: o,
                unit: `%`,
                ariaLabel: o,
              }),
              f(`elapsed_periods`, A, e, n, {
                ...a,
                variable: c,
                ariaLabel: c,
              }),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = r(),
          n = E(e),
          i = (e, n = 1) => t.formatNumber(e, { maximumFractionDigits: n });
        return (0, O.jsxs)(c, {
          children: [
            (0, O.jsx)(o, {
              format: `katex`,
              content: `N(${i(n.elapsed_periods)})=${i(n.initial_population, 0)}(${i(n.growthFactor, 3)})^{${i(n.elapsed_periods)}}\\approx ${i(n.selectedPopulation, 0)}`,
            }),
            (0, O.jsx)(o, {
              content: t.formatMessage(
                {
                  id: `learningBlock.exponentialPopulationGrowth.intervalSummary`,
                  defaultMessage: `Every {interval, plural, one {# period} other {# periods}} multiplies by {factor}; gains grow from +{firstGain} to +{lastGain}. Doubling time: {doublingCount, plural, one {{doubling} period} other {{doubling} periods}}`,
                },
                {
                  interval: 5,
                  factor: i(n.intervalFactor, 2),
                  firstGain: i(n.gains[0].gain, 0),
                  lastGain: i(n.gains[n.gains.length - 1].gain, 0),
                  doubling: i(n.doublingTime, 1),
                  doublingCount: u(n.doublingTime, {
                    maximumFractionDigits: 1,
                  }),
                },
              ),
            }),
          ],
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = E(e),
          a = t === `thumbnail`,
          o = (e) => n.formatNumber(e, { maximumFractionDigits: 0 }),
          s = [
            ...i.milestones.map((e) => ({
              x: e.time,
              y: e.population,
              style: `dot`,
              appearance: {
                fill: `var(--learning-block-color-primary)`,
                radius: a ? 2.5 : 3,
              },
            })),
            {
              x: i.elapsed_periods,
              y: i.selectedPopulation,
              label: a ? j(i.selectedPopulation) : o(i.selectedPopulation),
              labelStyle: `active_pill`,
              style: `handle`,
              appearance: {
                fill: `var(--learning-block-accent)`,
                radius: a ? 3.5 : 4,
              },
            },
          ],
          c = i.gains.map((e) => ({
            from: { x: e.time, y: e.fromPopulation },
            to: { x: e.time, y: e.toPopulation },
            kind: `measurement`,
            stroke: `var(--learning-block-color-companion)`,
            strokeWidth: a ? 2 : 2.5,
            opacity: 1,
          })),
          l = a
            ? []
            : [
                {
                  from: { x: i.elapsed_periods, y: 0 },
                  to: { x: i.elapsed_periods, y: i.selectedPopulation },
                  kind: `guide`,
                  strokeDasharray: `4 3`,
                },
                {
                  from: { x: 0, y: i.selectedPopulation },
                  to: { x: i.elapsed_periods, y: i.selectedPopulation },
                  kind: `guide`,
                  strokeDasharray: `4 3`,
                },
              ],
          d = n.formatMessage(
            {
              id: `learningBlock.exponentialPopulationGrowth.visualDescription`,
              defaultMessage: `Population-versus-time graph. An initial population of {initial} grows by {rateCount, plural, one {{rate} percent} other {{rate} percent}} per period to about {selected} after {timeCount, plural, one {{time} period} other {{time} periods}}. Each {interval}-period interval multiplies the population by {factor}, while the gains increase from {firstGain} to {lastGain}. The doubling time is {doublingCount, plural, one {{doubling} period} other {{doubling} periods}}.`,
            },
            {
              rateCount: u(i.growth_rate_percent, { maximumFractionDigits: 1 }),
              initial: o(i.initial_population),
              rate: n.formatNumber(i.growth_rate_percent, {
                maximumFractionDigits: 1,
              }),
              selected: o(i.selectedPopulation),
              time: n.formatNumber(i.elapsed_periods, {
                maximumFractionDigits: 1,
              }),
              timeCount: u(i.elapsed_periods, { maximumFractionDigits: 1 }),
              interval: 5,
              factor: n.formatNumber(i.intervalFactor, {
                maximumFractionDigits: 2,
              }),
              firstGain: o(i.gains[0].gain),
              lastGain: o(i.gains[i.gains.length - 1].gain),
              doubling: n.formatNumber(i.doublingTime, {
                maximumFractionDigits: 1,
              }),
              doublingCount: u(i.doublingTime, { maximumFractionDigits: 1 }),
            },
          );
        return (0, O.jsx)(g, {
          ...v(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: x + 1.5, yMin: 0, yMax: i.yMax },
            equalScale: !1,
            paddingUnits: 0,
          },
          series: [
            {
              id: `population-growth`,
              kind: `polyline`,
              points: i.curve,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: a ? 2.5 : 3,
            },
          ],
          segments: [...c, ...l],
          points: s,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.exponentialPopulationGrowth.timeAxis`,
            defaultMessage: `Time (periods)`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.exponentialPopulationGrowth.populationAxis`,
            defaultMessage: `Population`,
          }),
          yAxisLabelRotation: -90,
          showCoordinateTooltip: !1,
          formatCoordinateValue: j,
          ariaLabel: d,
        });
      }));
  }))();
}
F();
export { N as Caption, M as Controls, P as Visualization };
//# sourceMappingURL=visualization-9df6fa8cfe14.js.map
