import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as f,
  n as p,
  t as m,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as _,
  i as v,
  n as y,
  o as b,
  r as x,
} from "./model-e077e5821034.js";
var S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (n(),
      a(),
      u(),
      f(),
      h(),
      b(),
      (S = i()),
      (C = 0.34),
      (w = 112),
      (T = {
        fill: `transparent`,
        stroke: `transparent`,
        strokeWidth: 0,
        radius: 0,
      }),
      (E = ({ values: e, setValues: n }) => {
        let i = r(),
          a = _(e);
        return (0, S.jsx)(s, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.hypergeometricDistribution.controlsDescription`,
            defaultMessage: `Change the number of successes in the population, the number sampled without replacement, and the success count to inspect. The exact probability bars, sampled items, and feasible counts update.`,
          }),
          children: (0, S.jsx)(d, {
            inputs: [
              l(
                `population_successes`,
                { ...y, max: a.population_size },
                a,
                n,
                {
                  variable: `K`,
                  variableFormat: `katex`,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.hypergeometricDistribution.populationSuccessesControl`,
                    defaultMessage: `Successes in the population`,
                  }),
                },
              ),
              l(`sample_size`, { ...x, max: a.population_size }, a, n, {
                variable: `n`,
                variableFormat: `katex`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.hypergeometricDistribution.sampleSizeControl`,
                  defaultMessage: `Sample size`,
                }),
              }),
              l(
                `selected_successes`,
                { ...v, min: a.minimumSuccesses, max: a.maximumSuccesses },
                a,
                n,
                {
                  variable: `k`,
                  variableFormat: `katex`,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.hypergeometricDistribution.selectedSuccessesControl`,
                    defaultMessage: `Successes in the sample to inspect`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (D = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = _(e),
          a = t === `thumbnail`,
          o = i.sample_size - i.selectedOutcome.successes,
          s = ((e) =>
            e > 0 && e < 0.001
              ? `<${n.formatNumber(0.001, { style: `percent`, maximumFractionDigits: 1 })}`
              : n.formatNumber(e, {
                  style: `percent`,
                  maximumFractionDigits: e * 100 >= 10 ? 0 : 1,
                }))(i.selectedOutcome.probability),
          c =
            i.modes.length > 1
              ? n.formatMessage(
                  {
                    id: `learningBlock.hypergeometricDistribution.tiedModes`,
                    defaultMessage: `Most likely k: {first} and {second}, tied`,
                  },
                  {
                    first: i.modes[0]?.successes,
                    second: i.modes[1]?.successes,
                  },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.hypergeometricDistribution.singleMode`,
                    defaultMessage: `Most likely k: {successes}`,
                  },
                  { successes: i.modes[0]?.successes },
                ),
          l = i.outcomes.map((e) => {
            let t = e.successes === i.selectedOutcome.successes,
              n = i.modes.some((t) => t.successes === e.successes);
            return {
              points: [
                { x: e.successes - C, y: 0 },
                { x: e.successes + C, y: 0 },
                { x: e.successes + C, y: e.probabilityPercent },
                { x: e.successes - C, y: e.probabilityPercent },
              ],
              fill: t
                ? `var(--learning-block-accent)`
                : `var(--learning-block-color-primary)`,
              opacity: t ? 0.96 : n ? 0.74 : 0.42,
            };
          }),
          u = a
            ? []
            : [
                {
                  x: i.selectedOutcome.successes,
                  y: i.selectedOutcome.probabilityPercent,
                  label: n.formatMessage(
                    {
                      id: `learningBlock.hypergeometricDistribution.selectedOutcomeLabel`,
                      defaultMessage: `k = {successes}, {probability}`,
                    },
                    { successes: i.selectedOutcome.successes, probability: s },
                  ),
                  labelStyle: `derived_pill`,
                  labelPosition:
                    i.selectedOutcome.probabilityPercent > 90
                      ? `below`
                      : `above`,
                  appearance: T,
                },
              ],
          d = n.formatMessage(
            {
              id: `learningBlock.hypergeometricDistribution.visualizationSummary`,
              defaultMessage: `Hypergeometric probability bars for a sample of {sampleSize} taken without replacement from {populationSize, plural, one {# item} other {# items}}, with {populationSuccesses, plural, one {# success} other {# successes}} and {populationFailures, plural, one {# failure} other {# failures}}. Feasible success counts run from {minimum} to {maximum}. The selected outcome is {selected, plural, one {# success} other {# successes}} and {selectedFailures, plural, one {# failure} other {# failures}} at {probability}. {modeText}.`,
            },
            {
              sampleSize: i.sample_size,
              populationSize: i.population_size,
              populationSuccesses: i.population_successes,
              populationFailures: i.populationFailures,
              minimum: i.minimumSuccesses,
              maximum: i.maximumSuccesses,
              selected: i.selectedOutcome.successes,
              selectedFailures: o,
              probability: s,
              modeText: c,
            },
          ),
          f = (0, S.jsx)(m, {
            ...g(t),
            viewport: {
              mode: `bounds`,
              bounds: {
                xMin: -0.65,
                xMax: i.sample_size + 0.65,
                yMin: 0,
                yMax: w,
              },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !0,
            },
            polygons: l,
            points: u,
            ariaLabel: d,
            showCoordinateTooltip: !1,
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.hypergeometricDistribution.xAxisLabel`,
                  defaultMessage: `Selected successes k`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.hypergeometricDistribution.yAxisLabel`,
                  defaultMessage: `P(X = k) (%)`,
                }),
          });
        return a
          ? (0, S.jsx)(`div`, {
              className: `h-full w-full overflow-hidden`,
              children: f,
            })
          : (0, S.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full flex-col`,
              children: [
                (0, S.jsxs)(p, {
                  children: [
                    (0, S.jsxs)(`div`, {
                      className: `text-token-text-secondary flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs`,
                      children: [
                        (0, S.jsx)(`span`, {
                          children: n.formatMessage(
                            {
                              id: `learningBlock.hypergeometricDistribution.populationLabel`,
                              defaultMessage: `N = {population}: {successes, plural, one {# success} other {# successes}}, {failures, plural, one {# failure} other {# failures}}`,
                            },
                            {
                              population: i.population_size,
                              successes: i.population_successes,
                              failures: i.populationFailures,
                            },
                          ),
                        }),
                        (0, S.jsx)(`span`, {
                          children: n.formatMessage(
                            {
                              id: `learningBlock.hypergeometricDistribution.sampleLabel`,
                              defaultMessage: `n = {sample}: {successes} + {failures} drawn, no replacement`,
                            },
                            {
                              sample: i.sample_size,
                              successes: i.selectedOutcome.successes,
                              failures: o,
                            },
                          ),
                        }),
                      ],
                    }),
                    (0, S.jsx)(`div`, {
                      "aria-hidden": !0,
                      className: `mt-2 grid h-3 w-full gap-px overflow-hidden rounded-full`,
                      style: {
                        gridTemplateColumns: `repeat(${i.population_size}, minmax(0, 1fr))`,
                      },
                      children: Array.from(
                        { length: i.population_size },
                        (e, t) => {
                          let n = t < i.population_successes,
                            r = n
                              ? t < i.selectedOutcome.successes
                              : t < i.population_successes + o;
                          return (0, S.jsx)(
                            `span`,
                            {
                              className: n
                                ? `bg-[var(--learning-block-color-primary)]`
                                : `bg-token-text-tertiary`,
                              style: { opacity: r ? 1 : 0.2 },
                            },
                            t,
                          );
                        },
                      ),
                    }),
                  ],
                }),
                f,
              ],
            });
      }),
      (O = ({ values: e }) => {
        let t = r(),
          n = _(e),
          i = n.sample_size - n.selectedOutcome.successes,
          a = Number(n.selectedOutcome.probability.toFixed(3)),
          s =
            Math.abs(n.selectedOutcome.probability - a) < 1e-12
              ? `=`
              : `\\approx`,
          l = t.formatNumber(a, {
            minimumFractionDigits: 3,
            maximumFractionDigits: 3,
            useGrouping: !1,
          }),
          u = `P(X=${n.selectedOutcome.successes})=\\frac{\\binom{${n.population_successes}}{${n.selectedOutcome.successes}}\\binom{${n.populationFailures}}{${i}}}{\\binom{${n.population_size}}{${n.sample_size}}}${s}${l}`,
          d =
            n.modes.length > 1
              ? t.formatMessage(
                  {
                    id: `learningBlock.hypergeometricDistribution.captionTiedModes`,
                    defaultMessage: `; modes {first} and {second}, tied`,
                  },
                  {
                    first: n.modes[0]?.successes,
                    second: n.modes[1]?.successes,
                  },
                )
              : ``;
        return (0, S.jsxs)(c, {
          children: [
            (0, S.jsx)(o, { format: `katex`, content: u }),
            (0, S.jsx)(o, {
              content: t.formatMessage(
                {
                  id: `learningBlock.hypergeometricDistribution.captionInterpretation`,
                  defaultMessage: `Feasible k: {minimum}–{maximum}; {successes, plural, one {# success} other {# successes}} + {failures, plural, one {# failure} other {# failures}}, unordered{tiedModeText}`,
                },
                {
                  minimum: n.minimumSuccesses,
                  maximum: n.maximumSuccesses,
                  successes: n.selectedOutcome.successes,
                  failures: i,
                  tiedModeText: d,
                },
              ),
            }),
          ],
        });
      }));
  }))();
}
k();
export {
  O as HypergeometricDistributionCaption,
  E as HypergeometricDistributionControls,
  D as HypergeometricDistributionVisualization,
};
//# sourceMappingURL=visualization-3a559bdcb7c6.js.map
