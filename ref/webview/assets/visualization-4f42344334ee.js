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
import { i as d, o as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as v,
  i as y,
  n as b,
  r as x,
  t as S,
} from "./model-19940c6ab18e.js";
var C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      s(),
      m(),
      d(),
      g(),
      y(),
      (C = i()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-companion)`),
      (E = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (D = `var(--text-secondary)`),
      (O = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (k = (e) => x(v(e))),
      (A = (e) => [
        { x: e.labor, y: e.marginalProduct, appearance: { fill: w } },
        { x: e.labor, y: e.averageProduct, appearance: { fill: T } },
      ]),
      (j = ({ values: e }) => {
        let n = r(),
          i = k(e);
        return (0, C.jsx)(u, {
          children: (0, C.jsx)(c, {
            children: (0, C.jsx)(t, {
              id: `learningBlock.diminishingMarginalReturns.caption.currentProducts`,
              defaultMessage: `At {workersCount, plural, one {{workers} worker} other {{workers} workers}}, marginal product is {mp} and average product is {ap}; average product is {trend, select, rising {rising} maximum {near its maximum} other {falling}}`,
              values: {
                workersCount: f(i.labor, { maximumFractionDigits: 3 }),
                workers: n.formatNumber(i.labor),
                mp: O(n, i.marginalProduct),
                ap: O(n, i.averageProduct),
                trend: i.averageProductDirection,
              },
            }),
          }),
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = p(i),
          c = i.formatMessage({
            id: `learningBlock.diminishingMarginalReturns.controls.workers`,
            defaultMessage: `Workers`,
          }),
          u = i.formatMessage(
            {
              id: `learningBlock.diminishingMarginalReturns.controls.workerValue`,
              defaultMessage: `{count, plural, one {# worker} other {# workers}}`,
            },
            { count: o.labor },
          );
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.diminishingMarginalReturns.controls.description`,
            defaultMessage: `Choose the number of workers to move the guide line and compare marginal product with average product.`,
          }),
          children: (0, C.jsx)(h, {
            inputs: [
              {
                variable: c,
                variableFormat: `text`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.labor,
                ...s,
                ariaLabel: c,
                ariaValueText: u,
                onChange: (e) => {
                  n({ labor: e }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
                },
              },
            ],
          }),
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = k(e),
          a = n.formatMessage(
            {
              id: `learningBlock.diminishingMarginalReturns.chart.ariaLabel`,
              defaultMessage: `Marginal product and average product graph with {laborCount, plural, one {{labor} worker} other {{labor} workers}} selected. Marginal product is {mp}, average product is {ap}, and diminishing marginal returns begin after worker {threshold}.`,
            },
            {
              laborCount: f(i.labor, { maximumFractionDigits: 3 }),
              labor: n.formatNumber(i.labor),
              mp: O(n, i.marginalProduct),
              ap: O(n, i.averageProduct),
              threshold: n.formatNumber(4),
            },
          ),
          o = [
            {
              from: { x: 4, y: 0 },
              to: { x: 4, y: b[4].marginalProduct },
              kind: `guide`,
              stroke: D,
            },
            {
              from: { x: i.labor, y: 0 },
              to: {
                x: i.labor,
                y: Math.max(i.marginalProduct, i.averageProduct),
              },
              kind: `guide`,
              stroke: E,
            },
          ];
        return (0, C.jsx)(_, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 9, yMin: 0, yMax: 34 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `marginal-product`,
              kind: `polyline`,
              points: b.map((e) => ({ x: e.labor, y: e.marginalProduct })),
              label: n.formatMessage({
                id: `learningBlock.diminishingMarginalReturns.legend.marginal`,
                defaultMessage: `Marginal product`,
              }),
              stroke: w,
            },
            {
              id: `average-product`,
              kind: `polyline`,
              points: b
                .slice(1)
                .map((e) => ({ x: e.labor, y: e.averageProduct })),
              label: n.formatMessage({
                id: `learningBlock.diminishingMarginalReturns.legend.average`,
                defaultMessage: `Average product`,
              }),
              stroke: T,
            },
          ],
          legend: !0,
          segments: o,
          points: [
            ...A(i),
            { x: 4, y: b[4].marginalProduct, appearance: { fill: D } },
          ],
          ariaLabel: a,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.diminishingMarginalReturns.chart.axis.labor`,
            defaultMessage: `Workers`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.diminishingMarginalReturns.chart.axis.product`,
            defaultMessage: `Product`,
          }),
        });
      }));
  }))();
}
P();
export {
  j as MarginalProductCaption,
  M as MarginalProductControls,
  N as MarginalProductVisualization,
};
//# sourceMappingURL=visualization-4f42344334ee.js.map
