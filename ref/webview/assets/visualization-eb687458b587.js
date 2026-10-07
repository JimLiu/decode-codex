import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, r as o } from "./control-panel-8a714d48e044.js";
import { n as s, t as c } from "./learning-block-katex-c3eca68090f3.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as m,
  t as h,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as g,
  i as _,
  n as v,
  r as y,
  t as b,
} from "./model-4378a4161730.js";
var x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (n(),
      a(),
      u(),
      s(),
      f(),
      m(),
      _(),
      (x = i()),
      (S = 0.33),
      (C = 112),
      (w = 92),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-accent)`),
      (D = {
        fill: `transparent`,
        stroke: `transparent`,
        strokeWidth: 0,
        radius: 0,
      }),
      (O = {
        fill: `var(--learning-block-accent)`,
        stroke: `var(--learning-block-accent)`,
        text: `var(--text-primary)`,
        divider: `var(--text-tertiary)`,
      }),
      (k = ({ values: e, setValues: n }) => {
        "use forget";
        let r = g(e);
        return (0, x.jsx)(o, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.binomialDistribution.controlsDescription`,
            defaultMessage: `Change the number of independent trials and the shared success chance. The probability bars update for every possible success count.`,
          }),
          children: (0, x.jsx)(d, {
            inputs: [
              l(`trials`, v, r, n, {
                variable: `n`,
                variableFormat: `katex`,
                value: r.trials,
              }),
              l(`successPercent`, b, r, n, {
                variable: `p`,
                variableFormat: `katex`,
                unit: `%`,
                value: r.successPercent,
              }),
            ],
          }),
        });
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = g(e),
          o = y(a),
          s = (e) =>
            n.formatNumber(e, {
              style: `percent`,
              maximumFractionDigits: e * 100 >= 1 ? 1 : 2,
            }),
          l = (e) =>
            n.formatNumber(e / 100, {
              style: `percent`,
              maximumFractionDigits: e % 1 == 0 ? 0 : 1,
            }),
          u = n.formatMessage({
            id: `learningBlock.binomialDistribution.xAxisLabel`,
            defaultMessage: `Success count k`,
          }),
          d = n.formatMessage({
            id: `learningBlock.binomialDistribution.yAxisLabel`,
            defaultMessage: `Probability (%)`,
          }),
          f = o.mostLikelyOutcomes[0],
          m = o.mostLikelyOutcomes[1] ?? f,
          _ = o.mostLikelyOutcomes.length > 1,
          v = s(f.probability),
          b = _
            ? n.formatMessage(
                {
                  id: `learningBlock.binomialDistribution.tiedModeBarLabel`,
                  defaultMessage: `k = {first} or {second}, {probability} each`,
                },
                { first: f.successes, second: m.successes, probability: v },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.binomialDistribution.modeBarLabel`,
                  defaultMessage: `{successes, plural, one {# success} other {# successes}}, {probability}`,
                },
                { successes: f.successes, probability: v },
              ),
          k = o.outcomes.map((e) => {
            let t = o.mostLikelyOutcomes.some(
              (t) => t.successes === e.successes,
            );
            return {
              points: [
                { x: e.successes - S, y: 0 },
                { x: e.successes + S, y: 0 },
                { x: e.successes + S, y: e.probabilityPercent },
                { x: e.successes - S, y: e.probabilityPercent },
              ],
              fill: t ? E : T,
              opacity: t ? 0.88 : 0.28,
            };
          }),
          A = i
            ? []
            : [
                {
                  x: _ ? (f.successes + m.successes) / 2 : f.successes,
                  y: f.probabilityPercent,
                  label: b,
                  labelPosition: f.probabilityPercent >= w ? `below` : `above`,
                  labelStyle: `derived_pill`,
                  labelPillColorOverride: O,
                  appearance: D,
                },
              ],
          j = _
            ? n.formatMessage(
                {
                  id: `learningBlock.binomialDistribution.tiedVisualizationSummary`,
                  defaultMessage: `Binomial probability bars for {trials, plural, one {# independent trial} other {# independent trials}} with a {successChance} success chance per trial. The tallest bars tie at {first, plural, one {# success} other {# successes}} and {second, plural, one {# success} other {# successes}}, each {probability}.`,
                },
                {
                  trials: o.trials,
                  successChance: l(o.successPercent),
                  first: f.successes,
                  second: m.successes,
                  probability: v,
                },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.binomialDistribution.singleVisualizationSummary`,
                  defaultMessage: `Binomial probability bars for {trials, plural, one {# independent trial} other {# independent trials}} with a {successChance} success chance per trial. The tallest bar is {successes, plural, one {# success} other {# successes}} at {probability}.`,
                },
                {
                  trials: o.trials,
                  successChance: l(o.successPercent),
                  successes: f.successes,
                  probability: v,
                },
              ),
          M = (0, x.jsx)(p, {
            ...h(t),
            viewport: {
              mode: `bounds`,
              bounds: {
                xMin: -0.5,
                xMax: o.trials + 0.5,
                yMin: 0,
                yMax: i ? Math.max(f.probabilityPercent * 1.25, 1) : C,
              },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !0,
            },
            polygons: k,
            points: A,
            ariaLabel: j,
            showCoordinateTooltip: !1,
            xAxisLabel: i ? void 0 : u,
            yAxisLabel: i ? void 0 : d,
          });
        return i
          ? (0, x.jsxs)(`div`, {
              className: `flex h-full w-full flex-col justify-center gap-1 overflow-hidden`,
              children: [
                (0, x.jsx)(`div`, {
                  "aria-hidden": !0,
                  className: `grid h-1.5 shrink-0 gap-0.5`,
                  style: {
                    gridTemplateColumns: `repeat(${o.trials}, minmax(0, 1fr))`,
                  },
                  children: Array.from({ length: o.trials }, (e, t) =>
                    (0, x.jsx)(
                      `div`,
                      {
                        className: `border-token-border-heavy bg-token-bg-secondary relative overflow-hidden rounded-sm border`,
                        children: (0, x.jsx)(`div`, {
                          className: `absolute inset-y-0 left-0 bg-[var(--learning-block-accent-surface)]`,
                          style: { width: `${o.successPercent}%` },
                        }),
                      },
                      `thumbnail-trial-${t}`,
                    ),
                  ),
                }),
                (0, x.jsx)(`div`, {
                  className: `min-h-0 w-full flex-1`,
                  children: M,
                }),
              ],
            })
          : (0, x.jsx)(`div`, {
              className: `w-full`,
              children: (0, x.jsxs)(`div`, {
                className: `w-full`,
                children: [
                  (0, x.jsxs)(`div`, {
                    className: `mb-2`,
                    children: [
                      (0, x.jsxs)(`div`, {
                        className: `text-token-text-secondary flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-semibold`,
                        children: [
                          (0, x.jsx)(`span`, {
                            children: n.formatMessage(
                              {
                                id: `learningBlock.binomialDistribution.trialStripLabel`,
                                defaultMessage: `{trials} independent yes/no trials`,
                              },
                              { trials: o.trials },
                            ),
                          }),
                          (0, x.jsxs)(`span`, {
                            className: `border-token-border-heavy flex items-center gap-1 rounded-full border px-2 py-0.5`,
                            children: [
                              (0, x.jsx)(c, { latex: `p` }),
                              ` =`,
                              ` `,
                              l(o.successPercent),
                            ],
                          }),
                        ],
                      }),
                      (0, x.jsx)(`div`, {
                        "aria-hidden": !0,
                        className: `mt-2 grid gap-1.5`,
                        style: {
                          gridTemplateColumns: `repeat(${o.trials}, minmax(0, 1fr))`,
                        },
                        children: Array.from({ length: o.trials }, (e, t) =>
                          (0, x.jsx)(
                            `div`,
                            {
                              className: `border-token-border-heavy bg-token-bg-secondary relative h-3 overflow-hidden rounded-sm border`,
                              children: (0, x.jsx)(`div`, {
                                className: `absolute inset-y-0 left-0 bg-[var(--learning-block-accent-surface)]`,
                                style: { width: `${o.successPercent}%` },
                              }),
                            },
                            `trial-${t}`,
                          ),
                        ),
                      }),
                    ],
                  }),
                  M,
                ],
              }),
            });
      }));
  }))();
}
j();
export {
  k as BinomialDistributionControls,
  A as BinomialDistributionVisualization,
};
//# sourceMappingURL=visualization-eb687458b587.js.map
