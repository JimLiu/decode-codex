import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u, r as d } from "./format-number-input-b026fe0339b2.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
  s as x,
  t as S,
} from "./model-f74641a9853d.js";
var C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      n(),
      s(),
      f(),
      l(),
      m(),
      y(),
      (C = i()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-companion)`),
      (E = Math.max(S.x, b.x) + 1),
      (D = Math.max(S.y, b.y) + 3),
      (O = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (k = ({
        currentX: e,
        currentY: n,
        baselineX: r,
        baselineY: i,
        specializedX: a,
        specializedY: o,
      }) =>
        (0, C.jsxs)(`div`, {
          className: `border-token-border-heavy bg-token-bg-secondary overflow-hidden rounded-lg border text-xs`,
          children: [
            (0, C.jsxs)(`div`, {
              className: `text-token-text-secondary border-token-border-default grid grid-cols-[1.25fr_1fr_1fr] border-b font-medium`,
              children: [
                (0, C.jsx)(`div`, { className: `px-2 py-1` }),
                (0, C.jsx)(`div`, {
                  className: `px-2 py-1 text-center`,
                  children: (0, C.jsx)(t, {
                    id: `learningBlock.comparativeAdvantageTrade.totalX`,
                    defaultMessage: `Total X`,
                  }),
                }),
                (0, C.jsx)(`div`, {
                  className: `px-2 py-1 text-center`,
                  children: (0, C.jsx)(t, {
                    id: `learningBlock.comparativeAdvantageTrade.totalY`,
                    defaultMessage: `Total Y`,
                  }),
                }),
              ],
            }),
            [
              {
                key: `current`,
                label: (0, C.jsx)(t, {
                  id: `learningBlock.comparativeAdvantageTrade.currentAllocation`,
                  defaultMessage: `Current allocation`,
                }),
                x: e,
                y: n,
              },
              {
                key: `baseline`,
                label: (0, C.jsx)(t, {
                  id: `learningBlock.comparativeAdvantageTrade.fiftyFiftyBaseline`,
                  defaultMessage: `50/50 baseline`,
                }),
                x: r,
                y: i,
              },
              {
                key: `specialized`,
                label: (0, C.jsx)(t, {
                  id: `learningBlock.comparativeAdvantageTrade.specialized`,
                  defaultMessage: `Specialized`,
                }),
                x: a,
                y: o,
              },
            ].map((e, t) =>
              (0, C.jsxs)(
                `div`,
                {
                  className: [
                    `grid grid-cols-[1.25fr_1fr_1fr] items-center`,
                    t > 0 ? `border-token-border-default border-t` : ``,
                  ].join(` `),
                  children: [
                    (0, C.jsx)(`div`, {
                      className: `text-token-text-secondary px-2 py-1 font-medium`,
                      children: e.label,
                    }),
                    (0, C.jsx)(`div`, {
                      className: `text-token-text-primary px-2 py-1 text-center font-semibold`,
                      children: e.x,
                    }),
                    (0, C.jsx)(`div`, {
                      className: `text-token-text-primary px-2 py-1 text-center font-semibold`,
                      children: e.y,
                    }),
                  ],
                },
                e.key,
              ),
            ),
          ],
        })),
      (A = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = x(e),
          s = d(i);
        return (0, C.jsx)(c, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.comparativeAdvantageTrade.controls`,
            defaultMessage: `Producer A and Producer B each move along a linear production possibility frontier. Adjust the sliders to direct each producer's capacity toward Good X.`,
          }),
          children: (0, C.jsx)(p, {
            inputs: [
              {
                variable: v.label,
                variableFormat: `katex`,
                unit: `%`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.comparativeAdvantageTrade.producerAXShareAriaLabel`,
                  defaultMessage: `Producer A capacity allocated to Good X, percent`,
                }),
                min: v.min,
                max: v.max,
                step: v.step,
                value: o.producerAXShare,
                ...s,
                onChange: (e) => {
                  n(
                    { ...o, producerAXShare: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: _.label,
                variableFormat: `katex`,
                unit: `%`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.comparativeAdvantageTrade.producerBXShareAriaLabel`,
                  defaultMessage: `Producer B capacity allocated to Good X, percent`,
                }),
                min: _.min,
                max: _.max,
                step: _.step,
                value: o.producerBXShare,
                ...s,
                onChange: (e) => {
                  n(
                    { ...o, producerBXShare: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = x(e),
          o = g(a),
          s = g({ producerAXShare: 100, producerBXShare: 0 }),
          c = [
            { x: o.producerA.x, y: o.producerA.y, appearance: { fill: w } },
            { x: o.producerB.x, y: o.producerB.y, appearance: { fill: T } },
          ],
          l = n.formatMessage(
            {
              id: `learningBlock.comparativeAdvantageTrade.visualization`,
              defaultMessage: `Two production possibility frontiers. Producer A makes {aXCount, plural, one {{aX} unit of X} other {{aX} units of X}} and {aYCount, plural, one {{aY} unit of Y} other {{aY} units of Y}}. Producer B makes {bXCount, plural, one {{bX} unit of X} other {{bX} units of X}} and {bYCount, plural, one {{bY} unit of Y} other {{bY} units of Y}}. Combined output is {totalX} X and {totalY} Y.`,
            },
            {
              aXCount: u(o.producerA.x, { maximumFractionDigits: 1 }),
              aYCount: u(o.producerA.y, { maximumFractionDigits: 1 }),
              bXCount: u(o.producerB.x, { maximumFractionDigits: 1 }),
              bYCount: u(o.producerB.y, { maximumFractionDigits: 1 }),
              aX: O(n, o.producerA.x),
              aY: O(n, o.producerA.y),
              bX: O(n, o.producerB.x),
              bY: O(n, o.producerB.y),
              totalX: O(n, o.total.x),
              totalY: O(n, o.total.y),
            },
          ),
          d = (0, C.jsx)(h, {
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: E, yMin: 0, yMax: D },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `producer-a-ppf`,
                kind: `line-segment`,
                from: { x: 0, y: S.y },
                to: { x: S.x, y: 0 },
                label: n.formatMessage(
                  {
                    id: `learningBlock.comparativeAdvantageTrade.legend.producerA`,
                    defaultMessage: `A · {opportunityCost} Y/X`,
                  },
                  { opportunityCost: O(n, S.y / S.x) },
                ),
                stroke: w,
              },
              {
                id: `producer-b-ppf`,
                kind: `line-segment`,
                from: { x: 0, y: b.y },
                to: { x: b.x, y: 0 },
                label: n.formatMessage(
                  {
                    id: `learningBlock.comparativeAdvantageTrade.legend.producerB`,
                    defaultMessage: `B · {opportunityCost} Y/X`,
                  },
                  { opportunityCost: O(n, b.y / b.x) },
                ),
                stroke: T,
              },
            ],
            points: c,
            legend: !0,
            ariaLabel: l,
            showCoordinateTooltip: !1,
            xAxisLabel: n.formatMessage({
              id: `learningBlock.comparativeAdvantageTrade.chart.axis.goodX`,
              defaultMessage: `Good X`,
            }),
            yAxisLabel: n.formatMessage({
              id: `learningBlock.comparativeAdvantageTrade.chart.axis.goodY`,
              defaultMessage: `Good Y`,
            }),
          });
        return i
          ? d
          : (0, C.jsxs)(`div`, {
              className: `flex w-full min-w-0 flex-col gap-1`,
              "data-learning-block-wide-width": `full`,
              children: [
                d,
                (0, C.jsx)(`div`, {
                  className: `px-2 pb-2`,
                  children: (0, C.jsx)(k, {
                    currentX: O(n, o.total.x),
                    currentY: O(n, o.total.y),
                    baselineX: O(n, o.mixedBaseline.x),
                    baselineY: O(n, o.mixedBaseline.y),
                    specializedX: O(n, s.total.x),
                    specializedY: O(n, s.total.y),
                  }),
                }),
              ],
            });
      }));
  }))();
}
M();
export {
  A as ComparativeAdvantageTradeControls,
  j as ComparativeAdvantageTradeVisualization,
};
//# sourceMappingURL=visualization-89b63def77f7.js.map
