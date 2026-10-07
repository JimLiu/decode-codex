import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { a as l, i as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, t as y } from "./type-8c2ee062fabe.js";
var b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (y(),
      (b = v.parameters.successes),
      (x = v.parameters.trials),
      (S = 200),
      (C = { defaultValue: b.defaultValue, min: b.min, max: x.max, step: 1 }),
      (w = { defaultValue: x.defaultValue, min: x.min, max: x.max, step: 1 }),
      (T = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(r, Math.max(n, Math.round(e ?? t))) : t),
      (E = (e) => {
        let t = T(e.trials, w.defaultValue, w.min, w.max);
        return {
          trials: t,
          successes: T(e.successes, C.defaultValue, C.min, t),
        };
      }),
      (D = (e, t, n, r) => {
        if (e === 0) return +(t === 0);
        if (e === 1) return +(n === 0);
        let i = t === 0 ? 0 : t * Math.log(e / r),
          a = n === 0 ? 0 : n * Math.log((1 - e) / (1 - r));
        return Math.exp(i + a);
      }),
      (O = (e) => {
        let t = E(e),
          { successes: n, trials: r } = t,
          i = r - n,
          a = n / r,
          o = Array.from({ length: 201 }, (e, t) => {
            let r = t / S;
            return { x: r, y: D(r, n, i, a) };
          });
        return { ...t, failures: i, maximumLikelihoodEstimate: a, curve: o };
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (n(),
      a(),
      f(),
      u(),
      m(),
      g(),
      k(),
      (A = i()),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-accent)`),
      (N = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (P = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 3, useGrouping: !1 })),
      (F = (e, t) =>
        e.formatNumber(Math.round(t), {
          maximumFractionDigits: 0,
          useGrouping: !1,
        })),
      (I = ({ values: e }) => {
        let t = r(),
          n = O(e);
        return (0, A.jsx)(c, {
          children: (0, A.jsx)(o, {
            content: `\\hat p=\\frac{k}{n}=\\frac{${F(t, n.successes)}}{${F(t, n.trials)}}=${P(t, n.maximumLikelihoodEstimate)}`,
            format: `katex`,
          }),
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        let i = r(),
          a = E(e),
          o = (e) => F(i, e),
          c = (e) => l(i, e);
        return (0, A.jsx)(s, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.likelihoodFunction.controlsDescription`,
            defaultMessage: `Change the fixed observed successes and trials. The likelihood curve compares candidate success probabilities and marks the maximum-likelihood estimate.`,
          }),
          children: (0, A.jsx)(p, {
            inputs: [
              d(`successes`, { ...C, max: a.trials }, a, n, {
                variable: `k`,
                variableFormat: `katex`,
                unit: i.formatMessage({
                  id: `learningBlock.likelihoodFunction.successesUnit`,
                  defaultMessage: `successes`,
                }),
                formatValueForInput: o,
                parseInputValue: c,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.likelihoodFunction.successesControl`,
                  defaultMessage: `Observed successes`,
                }),
              }),
              d(`trials`, w, a, n, {
                variable: `n`,
                variableFormat: `katex`,
                unit: i.formatMessage({
                  id: `learningBlock.likelihoodFunction.trialsUnit`,
                  defaultMessage: `trials`,
                }),
                formatValueForInput: o,
                parseInputValue: c,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.likelihoodFunction.trialsControl`,
                  defaultMessage: `Observed trials`,
                }),
                mapValue: (e) => Math.max(a.successes, e),
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = O(e),
          o = a.maximumLikelihoodEstimate,
          s = n.formatMessage({
            id: `learningBlock.likelihoodFunction.maximumLabel`,
            defaultMessage: `MLE`,
          }),
          c = [
            {
              from: { x: o, y: 0 },
              to: { x: o, y: 1 },
              kind: `guide`,
              stroke: N,
              strokeWidth: i ? 2 : 1.2,
              strokeDasharray: i ? `5 3` : `4 4`,
            },
          ],
          l = n.formatMessage(
            {
              id: `learningBlock.likelihoodFunction.visualizationDescription`,
              defaultMessage: `Binomial likelihood curve for {successes, plural, one {# success} other {# successes}} and {failures, plural, one {# failure} other {# failures}} in {trials, plural, one {# fixed trial} other {# fixed trials}}. Candidate success probability runs from zero to one. Relative likelihood is highest at the maximum-likelihood estimate {estimate}.`,
            },
            {
              successes: a.successes,
              failures: a.failures,
              trials: a.trials,
              estimate: P(n, o),
            },
          );
        return (0, A.jsx)(h, {
          ..._(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 1, yMin: 0, yMax: i ? 1.08 : 1.24 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `relative-likelihood`,
              kind: `polyline`,
              points: a.curve,
              stroke: j,
              strokeWidth: i ? 4.2 : 2.4,
            },
          ],
          segments: c,
          points: [
            {
              x: o,
              y: 1,
              label: i ? void 0 : s,
              labelStyle: `active_pill`,
              labelPosition: o > 0.72 ? `left` : `right`,
              active: !0,
              appearance: {
                fill: M,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 2 : 1.5,
                radius: i ? 7.5 : 4.8,
              },
            },
          ],
          ariaLabel: l,
          showCoordinateTooltip: !1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.likelihoodFunction.xAxis`,
                defaultMessage: `Success probability p`,
              }),
          yAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.likelihoodFunction.yAxis`,
                defaultMessage: `Relative likelihood`,
              }),
        });
      }));
  }))();
}
z();
export {
  I as LikelihoodFunctionCaption,
  L as LikelihoodFunctionControls,
  R as LikelihoodFunctionVisualization,
};
//# sourceMappingURL=visualization-fa1a2ffc9c63.js.map
