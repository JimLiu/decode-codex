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
import {
  a as _,
  c as v,
  l as y,
  n as b,
  o as x,
  s as S,
  t as C,
} from "./model-65899196f0dd.js";
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    ((w = i()),
      n(),
      o(),
      d(),
      p(),
      h(),
      S(),
      (T = a()),
      (E = `var(--learning-block-color-secondary)`),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-accent)`),
      (k = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (A = (e, t) =>
        e.formatNumber(t, {
          style: `percent`,
          maximumFractionDigits: 0,
          useGrouping: !1,
        })),
      (j = ({ values: e }) => {
        let t = r(),
          n = _(e),
          i = `\\operatorname{Beta}(${x(n.prior_alpha)}+${n.observed_successes},\\,${x(n.prior_beta)}+${n.observed_failures})=\\operatorname{Beta}(${x(n.posteriorAlpha)},\\,${x(n.posteriorBeta)})`,
          a =
            n.observedRate === null
              ? t.formatMessage(
                  {
                    id: `learningBlock.bayesianBetaBinomialUpdating.caption.noData`,
                    defaultMessage: `No data · posterior = prior · mean {priorMean} · n=0`,
                  },
                  { priorMean: A(t, n.priorMean) },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.bayesianBetaBinomialUpdating.caption.data`,
                    defaultMessage: `Mean {posteriorMean} · prior {priorMean} · data {observedRate} · n={trials}`,
                  },
                  {
                    posteriorMean: A(t, n.posteriorMean),
                    priorMean: A(t, n.priorMean),
                    observedRate: A(t, n.observedRate),
                    trials: n.trials,
                  },
                );
        return (0, T.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(s, { content: i, format: `katex` }),
            (0, T.jsx)(s, { content: a }),
          ],
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        let i = r(),
          a = y(e),
          o = i.formatMessage({
            id: `learningBlock.bayesianBetaBinomialUpdating.controls.successes`,
            defaultMessage: `Successes`,
          }),
          s = i.formatMessage({
            id: `learningBlock.bayesianBetaBinomialUpdating.controls.failures`,
            defaultMessage: `Failures`,
          });
        return (0, T.jsx)(c, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.bayesianBetaBinomialUpdating.controls.description`,
            defaultMessage: `Adjust the observed successes and failures. Each success adds to the posterior alpha shape and each failure adds to the posterior beta shape while the prior curve stays fixed.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              u(`observed_successes`, b, a, n, {
                variable: o,
                variableFormat: `text`,
                ariaLabel: o,
              }),
              u(`observed_failures`, C, a, n, {
                variable: s,
                variableFormat: `text`,
                ariaLabel: s,
              }),
            ],
          }),
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = _(e),
          o = (0, w.useMemo)(
            () => v(a.prior_alpha, a.prior_beta),
            [a.prior_alpha, a.prior_beta],
          ),
          s = (0, w.useMemo)(
            () => v(a.posteriorAlpha, a.posteriorBeta),
            [a.posteriorAlpha, a.posteriorBeta],
          ),
          c = i
            ? Math.max(...o.map((e) => e.y), ...s.map((e) => e.y)) * 1.22
            : 10,
          l = n.formatMessage({
            id: `learningBlock.bayesianBetaBinomialUpdating.legend.prior`,
            defaultMessage: `Prior`,
          }),
          u = n.formatMessage({
            id: `learningBlock.bayesianBetaBinomialUpdating.legend.posterior`,
            defaultMessage: `Posterior`,
          }),
          d = n.formatMessage({
            id: `learningBlock.bayesianBetaBinomialUpdating.legend.observedRate`,
            defaultMessage: `Data`,
          }),
          f = [
            {
              from: { x: a.priorMean, y: 0 },
              to: { x: a.priorMean, y: 0.7 },
              kind: `guide`,
              stroke: E,
              strokeWidth: i ? 1 : 1.5,
              strokeDasharray: `3 3`,
            },
            {
              from: { x: a.posteriorMean, y: 0 },
              to: { x: a.posteriorMean, y: 1.05 },
              kind: `guide`,
              stroke: D,
              strokeWidth: i ? 1.1 : 1.7,
            },
            ...(a.observedRate === null
              ? []
              : [
                  {
                    from: { x: a.observedRate, y: 0 },
                    to: { x: a.observedRate, y: c * 0.78 },
                    kind: `guide`,
                    stroke: O,
                    strokeWidth: i ? 1 : 1.5,
                    strokeDasharray: `5 4`,
                  },
                ]),
          ],
          p = n.formatMessage(
            {
              id: `learningBlock.bayesianBetaBinomialUpdating.visualization`,
              defaultMessage: `Beta density plot for an unknown success probability. The unchanged prior is Beta {priorAlpha}, {priorBeta}. With {successes, plural, one {# success} other {# successes}} and {failures, plural, one {# failure} other {# failures}}, the posterior is Beta {posteriorAlpha}, {posteriorBeta}, with posterior mean {posteriorMean}. {observedSummary}`,
            },
            {
              priorAlpha: k(n, a.prior_alpha),
              priorBeta: k(n, a.prior_beta),
              successes: a.observed_successes,
              failures: a.observed_failures,
              posteriorAlpha: k(n, a.posteriorAlpha),
              posteriorBeta: k(n, a.posteriorBeta),
              posteriorMean: A(n, a.posteriorMean),
              observedSummary:
                a.observedRate === null
                  ? n.formatMessage({
                      id: `learningBlock.bayesianBetaBinomialUpdating.visualization.noData`,
                      defaultMessage: `There are no observations, so prior and posterior agree`,
                    })
                  : n.formatMessage(
                      {
                        id: `learningBlock.bayesianBetaBinomialUpdating.visualization.observed`,
                        defaultMessage: `The observed success rate is {rate}`,
                      },
                      { rate: A(n, a.observedRate) },
                    ),
            },
          ),
          h = (0, T.jsx)(m, {
            ...g(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 1, yMin: 0, yMax: c },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              ...(a.trials === 0
                ? [
                    {
                      id: `posterior`,
                      kind: `polyline`,
                      points: s,
                      stroke: D,
                      strokeWidth: i ? 3.2 : 2.8,
                    },
                  ]
                : []),
              {
                id: `prior`,
                kind: `polyline`,
                points: o,
                stroke: E,
                strokeWidth: i ? 4.4 : 2.2,
                strokeDasharray: `6 4`,
                opacity: 0.94,
              },
              ...(a.trials === 0
                ? []
                : [
                    {
                      id: `posterior`,
                      kind: `polyline`,
                      points: s,
                      stroke: D,
                      strokeWidth: i ? 4.6 : 2.8,
                    },
                  ]),
            ],
            segments: f,
            legend: i
              ? void 0
              : [
                  {
                    label: l,
                    stroke: E,
                    strokeWidth: 2,
                    strokeDasharray: `6 4`,
                  },
                  { label: u, stroke: D, strokeWidth: 2.5 },
                  {
                    label: d,
                    stroke: O,
                    strokeWidth: 1.5,
                    strokeDasharray: `5 4`,
                    active: a.observedRate !== null,
                  },
                ],
            ariaLabel: p,
            showCoordinateTooltip: !1,
            xAxisLabel: i ? void 0 : `p`,
            xAxisLabelFormat: `text`,
            xAxisLabelStyle: `background_text`,
            yAxisLabel: i
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.bayesianBetaBinomialUpdating.axis.density`,
                  defaultMessage: `Density`,
                }),
            yAxisLabelFormat: `text`,
            yAxisLabelStyle: `background_text`,
          });
        return i
          ? h
          : (0, T.jsx)(`div`, {
              "data-learning-block-time-loop": ``,
              className: `w-full`,
              children: h,
            });
      }));
  }))();
}
P();
export {
  j as BayesianBetaBinomialCaption,
  M as BayesianBetaBinomialControls,
  N as BayesianBetaBinomialVisualization,
};
//# sourceMappingURL=visualization-1b3c00f0aa2f.js.map
