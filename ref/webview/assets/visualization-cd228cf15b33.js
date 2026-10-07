import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { n as g, r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { a as y, t as b } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as x,
  t as S,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as C, t as w } from "./escape-latex-text-77b4ee5f398b.js";
import { a as T, i as E, n as D, r as O } from "./model-501467f4520d.js";
var k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      s(),
      m(),
      _(),
      y(),
      x(),
      C(),
      d(),
      T(),
      (k = i()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-color-secondary)`),
      (N = (e, t, n) =>
        p(e, t, {
          minimumFractionDigits: n,
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (P = ({ values: e }) => {
        let t = r(),
          n = O(e),
          i = w(
            t.formatMessage({
              id: `learningBlock.reactionRateOverTime.rateLabel`,
              defaultMessage: `rate`,
            }),
          ),
          a = w(
            t.formatMessage({
              id: `learningBlock.reactionRateOverTime.tangentLabel`,
              defaultMessage: `tangent`,
            }),
          ),
          o = w(
            t.formatMessage({
              id: `learningBlock.reactionRateOverTime.rateUnit`,
              defaultMessage: `units/min`,
            }),
          ),
          s = w(N(t, n.rateMagnitude, 3));
        return (0, k.jsx)(u, {
          children: (0, k.jsx)(c, {
            content: `${i}=\\left|\\frac{\\Delta c_{${a}}}{\\Delta t}\\right|=${s}\\,${o}`,
            format: `katex`,
          }),
        });
      }),
      (F = ({ values: e, setValues: n }) => {
        let i = r(),
          o = O(e),
          s = h([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.reactionRateOverTime.reactant`,
                defaultMessage: `Reactant`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.reactionRateOverTime.product`,
                defaultMessage: `Product`,
              }),
            },
          ]);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.reactionRateOverTime.controlsDescription`,
            defaultMessage: `Select a time to compare the tangent early and late in the reaction, or switch between a disappearing reactant and a forming product.`,
          }),
          children: (0, k.jsx)(v, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: o.values.observed_species === `reactant` ? 0 : 1,
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.reactionRateOverTime.speciesAriaLabel`,
                  defaultMessage: `Observed species`,
                }),
                onChange: (e) =>
                  n(
                    {
                      ...o.values,
                      observed_species: e === 0 ? `reactant` : `product`,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              g(`selectedTimeMinutes`, D, o.values, n, {
                variable: i.formatMessage({
                  id: `learningBlock.reactionRateOverTime.timeLabel`,
                  defaultMessage: `Time`,
                }),
                unit: i.formatMessage({
                  id: `learningBlock.reactionRateOverTime.timeUnit`,
                  defaultMessage: `min`,
                }),
                ...f(i),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.reactionRateOverTime.timeAriaLabel`,
                  defaultMessage: `Selected reaction time`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.reactionRateOverTime.timeAriaValue`,
                    defaultMessage: `{time, plural, one {# minute} other {# minutes}}, instantaneous rate {rate} concentration units per minute`,
                  },
                  {
                    time: o.values.selectedTimeMinutes,
                    rate: N(i, o.rateMagnitude, 3),
                  },
                ),
              }),
            ],
          }),
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = O(e),
          a = t === `thumbnail`,
          o = i.guideEnd.y,
          s = i.values.observed_species === `product`,
          c = n.formatMessage({
            id: `learningBlock.reactionRateOverTime.timeChangeLabel`,
            defaultMessage: `Δt`,
          }),
          l = n.formatMessage({
            id: `learningBlock.reactionRateOverTime.concentrationChangeLabel`,
            defaultMessage: `Δc`,
          }),
          u = [
            {
              id: `tangent`,
              from: i.tangentStart,
              to: i.tangentEnd,
              kind: `measurement`,
              stroke: j,
              strokeWidth: a ? 3.4 : 2.6,
            },
            {
              id: `run`,
              from: { x: i.guideStart.x, y: o },
              to: { x: i.guideEnd.x, y: o },
              kind: `guide`,
              label: a ? void 0 : c,
              labelPlacement:
                o <= 0.2 ? `above` : o >= 0.8 ? `below` : s ? `above` : `below`,
              labelOffsetPx: 12,
              stroke: M,
              strokeWidth: a ? 1.8 : 1.5,
              strokeDasharray: a ? `3 2` : `4 3`,
            },
            {
              id: `rise`,
              from: i.guideStart,
              to: { x: i.guideStart.x, y: o },
              kind: `guide`,
              label: a ? void 0 : l,
              labelPlacement: i.guideStart.x <= 0.5 ? `right` : `left`,
              labelOffsetPx: 12,
              stroke: M,
              strokeWidth: a ? 1.8 : 1.5,
              strokeDasharray: a ? `3 2` : `4 3`,
            },
          ],
          d =
            i.values.observed_species === `reactant`
              ? n.formatMessage({
                  id: `learningBlock.reactionRateOverTime.reactantAria`,
                  defaultMessage: `reactant`,
                })
              : n.formatMessage({
                  id: `learningBlock.reactionRateOverTime.productAria`,
                  defaultMessage: `product`,
                }),
          f =
            i.values.observed_species === `reactant`
              ? n.formatMessage({
                  id: `learningBlock.reactionRateOverTime.falling`,
                  defaultMessage: `falls`,
                })
              : n.formatMessage({
                  id: `learningBlock.reactionRateOverTime.rising`,
                  defaultMessage: `rises`,
                }),
          m = () =>
            (0, k.jsx)(b, {
              ...S(t),
              viewport: {
                mode: `bounds`,
                bounds: {
                  xMin: -0.5,
                  xMax: 20.5,
                  yMin: -0.12,
                  yMax: a ? 1.08 : 1.22,
                },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: [
                {
                  id: `reaction-progress`,
                  kind: `polyline`,
                  points: E(i.values.observed_species),
                  stroke: A,
                  strokeWidth: a ? 2.6 : 2.8,
                },
              ],
              segments: u,
              points: [
                {
                  x: i.values.selectedTimeMinutes,
                  y: i.concentration,
                  appearance: {
                    fill: j,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: a ? 1.2 : 1.6,
                    radius: a ? 4.2 : 4.5,
                  },
                },
              ],
              xAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.reactionRateOverTime.timeAxisLabel`,
                    defaultMessage: `time / min`,
                  }),
              yAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.reactionRateOverTime.concentrationAxisLabel`,
                    defaultMessage: `concentration`,
                  }),
              formatCoordinateValue: (e) =>
                p(n, e, { maximumFractionDigits: 1, useGrouping: !1 }),
              showCoordinateTooltip: !1,
              presentationMode: t,
              ariaLabel: n.formatMessage(
                {
                  id: `learningBlock.reactionRateOverTime.visualizationAria`,
                  defaultMessage: `{species} concentration {direction} over time. At {timeCount, plural, one {{time} minute} other {{time} minutes}} the concentration is {concentration}, the signed gradient is {gradient}, and the positive instantaneous reaction rate is {rate} concentration units per minute.`,
                },
                {
                  species: d,
                  direction: f,
                  time: N(n, i.values.selectedTimeMinutes, 1),
                  timeCount: i.values.selectedTimeMinutes,
                  concentration: N(n, i.concentration, 2),
                  gradient: N(n, i.signedGradient, 3),
                  rate: N(n, i.rateMagnitude, 3),
                },
              ),
            });
        return a
          ? m()
          : (0, k.jsx)(`div`, {
              "data-learning-block-time-loop": ``,
              className: `text-token-text-primary w-full`,
              children: m(),
            });
      }));
  }))();
}
L();
export {
  P as ReactionRateCaption,
  F as ReactionRateControls,
  I as ReactionRateVisualization,
};
//# sourceMappingURL=visualization-cd228cf15b33.js.map
