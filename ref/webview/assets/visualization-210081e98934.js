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
import {
  a as g,
  c as _,
  i as v,
  n as y,
  o as b,
  r as x,
  s as S,
  t as C,
} from "./model-435009a98def.js";
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (n(),
      a(),
      u(),
      f(),
      m(),
      S(),
      (w = i()),
      (T = 0.34),
      (E = 0.88),
      (D = `color-mix(in srgb, var(--learning-block-color-primary) 50%, transparent)`),
      (O = `var(--learning-block-accent)`),
      (k = {
        fill: `transparent`,
        stroke: `transparent`,
        strokeWidth: 0,
        radius: 0,
      }),
      (A = {
        fill: `var(--learning-block-accent)`,
        stroke: `var(--learning-block-accent)`,
        text: `var(--text-primary)`,
        divider: `color-mix(in srgb, var(--text-primary) 42%, transparent)`,
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = _(e);
        return (0, w.jsx)(s, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.geometricDistribution.controlsDescription`,
            defaultMessage: `Change the constant success probability and select the trial of the first success. The bars and the failure-to-success sequence update together.`,
          }),
          children: (0, w.jsx)(d, {
            inputs: [
              l(`success_probability`, y, a, n, {
                variable: `p`,
                variableFormat: `katex`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.geometricDistribution.successProbabilityControl`,
                  defaultMessage: `Per-trial success probability p`,
                }),
                ariaValueText: g(a.success_probability),
              }),
              l(`selected_trial`, C, a, n, {
                variable: `k`,
                variableFormat: `katex`,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.geometricDistribution.selectedTrialControl`,
                  defaultMessage: `Trial of the first success k`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.geometricDistribution.selectedTrialValue`,
                    defaultMessage: `First success on trial {trial}`,
                  },
                  { trial: a.selected_trial },
                ),
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let n = x(e),
          r = v(n.successProbability, 3),
          i = v(n.failureProbability, 3),
          a = b(n.selectedProbability),
          s = v(n.expectedTrials, 2);
        return (0, w.jsxs)(c, {
          children: [
            (0, w.jsx)(o, {
              format: `katex`,
              content: String.raw`P(X=${n.selectedTrial})=${r}(${i})^{${n.selectedTrial - 1}}${a}\qquad E[X]=${s}`,
            }),
            (0, w.jsx)(o, {
              children: (0, w.jsx)(t, {
                id: `learningBlock.geometricDistribution.ratioCaption`,
                defaultMessage: `Each successive bar is {ratio} times the one before it`,
                values: { ratio: i },
              }),
            }),
          ],
        });
      }),
      (N = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = n === `thumbnail`,
          o = x(e),
          s = i.formatMessage(
            {
              id: `learningBlock.geometricDistribution.selectedBarLabel`,
              defaultMessage: `trial {trial}, {probability}`,
            },
            { trial: o.selectedTrial, probability: g(o.selectedProbability) },
          ),
          c = o.outcomes.map((e) => ({
            points: [
              { x: e.trial - T, y: 0 },
              { x: e.trial + T, y: 0 },
              { x: e.trial + T, y: e.probability },
              { x: e.trial - T, y: e.probability },
            ],
            fill: e.trial === o.selectedTrial ? O : D,
            opacity: e.trial === o.selectedTrial ? 0.95 : 1,
          })),
          l = a
            ? []
            : [
                {
                  x: o.selectedTrial,
                  y: o.selectedProbability,
                  label: s,
                  labelFontSize: 9,
                  labelPosition:
                    o.selectedProbability > E * 0.77 ? `below` : `above`,
                  labelStyle: `derived_pill`,
                  labelPillColorOverride: A,
                  appearance: k,
                },
              ],
          u = i.formatMessage(
            {
              id: `learningBlock.geometricDistribution.visualizationSummary`,
              defaultMessage: `Geometric probability bars for a {successChance} success chance on every independent trial. The highlighted outcome is first success on trial {trial}, after {failures, plural, one {# failure} other {# failures}}, with probability {probability}. Each next bar is {ratio} times as high, and the expected wait is {expectedCount, plural, one {{expected} trial} other {{expected} trials}}.`,
            },
            {
              successChance: g(o.successProbability),
              trial: o.selectedTrial,
              failures: o.selectedTrial - 1,
              probability: g(o.selectedProbability),
              ratio: v(o.failureProbability, 3),
              expected: v(o.expectedTrials, 2),
              expectedCount: Number(o.expectedTrials.toFixed(2)),
            },
          ),
          d = (0, w.jsx)(p, {
            ...h(n),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0.45, xMax: 17.05, yMin: 0, yMax: E },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            polygons: c,
            points: l,
            ariaLabel: u,
            showCoordinateTooltip: !1,
            xAxisLabel: a
              ? void 0
              : i.formatMessage({
                  id: `learningBlock.geometricDistribution.xAxisLabel`,
                  defaultMessage: `Trial number k →`,
                }),
            yAxisLabel: a
              ? void 0
              : i.formatMessage({
                  id: `learningBlock.geometricDistribution.yAxisLabel`,
                  defaultMessage: `P(X = k)`,
                }),
          });
        return a
          ? (0, w.jsx)(`div`, {
              className: `h-full w-full overflow-hidden`,
              children: d,
            })
          : (0, w.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full flex-col`,
              children: [
                (0, w.jsxs)(`div`, {
                  className: `mb-1 w-full`,
                  children: [
                    (0, w.jsxs)(`div`, {
                      className: `text-token-text-secondary mb-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs`,
                      children: [
                        (0, w.jsx)(`span`, {
                          children: (0, w.jsx)(t, {
                            id: `learningBlock.geometricDistribution.sequenceLabel`,
                            defaultMessage: `{failures, plural, one {# failure} other {# failures}}, then first success`,
                            values: { failures: o.selectedTrial - 1 },
                          }),
                        }),
                        (0, w.jsx)(`span`, {
                          children: (0, w.jsx)(t, {
                            id: `learningBlock.geometricDistribution.constantChance`,
                            defaultMessage: `p = {probability} each trial`,
                            values: { probability: g(o.successProbability) },
                          }),
                        }),
                      ],
                    }),
                    (0, w.jsxs)(`div`, {
                      "aria-hidden": !0,
                      className: `flex items-center gap-1`,
                      children: [
                        Array.from({ length: o.selectedTrial }, (e, t) => {
                          let n = t === o.selectedTrial - 1;
                          return (0, w.jsx)(
                            `span`,
                            {
                              className: n
                                ? `flex h-5 min-w-0 flex-1 items-center justify-center rounded-sm text-xs font-semibold text-white`
                                : `text-token-text-secondary bg-token-bg-secondary border-token-border-heavy flex h-5 min-w-0 flex-1 items-center justify-center rounded-sm border text-xs`,
                              style: n ? { backgroundColor: O } : void 0,
                              children: n ? `S` : `F`,
                            },
                            `trial-${t + 1}`,
                          );
                        }),
                        (0, w.jsx)(`span`, {
                          className: `text-token-text-tertiary ms-1 text-xs`,
                          children: `→`,
                        }),
                      ],
                    }),
                  ],
                }),
                d,
              ],
            });
      }));
  }))();
}
P();
export {
  M as GeometricDistributionCaption,
  j as GeometricDistributionControls,
  N as GeometricDistributionVisualization,
};
//# sourceMappingURL=visualization-210081e98934.js.map
