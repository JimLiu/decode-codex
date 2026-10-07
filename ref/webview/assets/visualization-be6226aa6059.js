import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as v,
  c as y,
  d as b,
  i as x,
  l as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
  u as O,
} from "./model-71c00d3e4c5e.js";
var k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      (k = i()),
      n(),
      c(),
      m(),
      f(),
      g(),
      O(),
      (A = a()),
      (j = `var(--learning-block-color-primary)`),
      (M = `color-mix(in srgb, var(--learning-block-color-primary) 38%, var(--text-secondary))`),
      (N = `var(--text-secondary)`),
      (P = (e, t) =>
        e.formatNumber(Math.abs(t) < 0.05 ? 0 : t / 100, {
          maximumFractionDigits: 1,
          signDisplay: `exceptZero`,
          style: `percent`,
        })),
      (F = t({
        caption: {
          id: `learningBlock.crossPriceElasticity.caption.substitutes`,
          defaultMessage: `Because coffee and tea are substitutes, a {priceChange} price change for coffee changes demand for tea by {quantityChange}, so the demand curve {direction, select, right {moves right} other {moves left}}.`,
        },
        visualizationDescription: {
          id: `learningBlock.crossPriceElasticity.visualizationDescription.substitutes`,
          defaultMessage: `This graph compares demand for tea before and after the price change. Because coffee and tea are substitutes, a {priceChange} change in the price of coffee means demand for tea {direction, select, right {moves right} other {moves left}}.`,
        },
        priceControl: {
          id: `learningBlock.crossPriceElasticity.priceControl.substitutes`,
          defaultMessage: `Coffee price`,
        },
        priceControlAriaLabel: {
          id: `learningBlock.crossPriceElasticity.priceControlAriaLabel.substitutes`,
          defaultMessage: `Percentage change in the price of coffee`,
        },
        quantityAxis: {
          id: `learningBlock.crossPriceElasticity.quantityAxis.substitutes`,
          defaultMessage: `Quantity demanded: tea`,
        },
        priceAxis: {
          id: `learningBlock.crossPriceElasticity.priceAxis.substitutes`,
          defaultMessage: `Price: tea`,
        },
      })),
      (I = t({
        caption: {
          id: `learningBlock.crossPriceElasticity.caption.complements`,
          defaultMessage: `Because printers and ink cartridges are complements, a {priceChange} price change for printers changes demand for ink cartridges by {quantityChange}, so the demand curve {direction, select, right {moves right} other {moves left}}.`,
        },
        visualizationDescription: {
          id: `learningBlock.crossPriceElasticity.visualizationDescription.complements`,
          defaultMessage: `This graph compares demand for ink cartridges before and after the price change. Because printers and ink cartridges are complements, a {priceChange} change in the price of printers means demand for ink cartridges {direction, select, right {moves right} other {moves left}}.`,
        },
        priceControl: {
          id: `learningBlock.crossPriceElasticity.priceControl.complements`,
          defaultMessage: `Printer price`,
        },
        priceControlAriaLabel: {
          id: `learningBlock.crossPriceElasticity.priceControlAriaLabel.complements`,
          defaultMessage: `Percentage change in the price of printers`,
        },
        quantityAxis: {
          id: `learningBlock.crossPriceElasticity.quantityAxis.complements`,
          defaultMessage: `Quantity demanded: ink cartridges`,
        },
        priceAxis: {
          id: `learningBlock.crossPriceElasticity.priceAxis.complements`,
          defaultMessage: `Price: ink cartridges`,
        },
      })),
      (L = (e) => (e === x.substitutes ? F : I)),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = w(e),
          i = L(n.relationship);
        return (0, A.jsx)(d, {
          children: (0, A.jsx)(l, {
            children: t.formatMessage(i.caption, {
              priceChange: P(t, n.priceChangePercent),
              quantityChange: P(t, n.quantityChangePercent),
              direction: n.shiftDirection,
            }),
          }),
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = w(i),
          s = L(a.relationship),
          c = p(n),
          l = n.formatMessage({
            id: `learningBlock.crossPriceElasticity.relationshipControlLabel`,
            defaultMessage: `Relationship`,
          }),
          d = {
            increase: n.formatMessage({
              id: `learningBlock.crossPriceElasticity.priceIncreaseOption`,
              defaultMessage: `Price rises`,
            }),
            decrease: n.formatMessage({
              id: `learningBlock.crossPriceElasticity.priceDecreaseOption`,
              defaultMessage: `Price falls`,
            }),
          },
          f = (e) => {
            (0, k.startTransition)(() => {
              t(
                b({ ...i, ...e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, A.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.crossPriceElasticity.controlsDescription`,
            defaultMessage: `Choose whether the products are substitutes or complements, then change the price of Good A. The graph shows how demand for Good B shifts.`,
          }),
          children: (0, A.jsxs)(`div`, {
            className: `grid gap-2`,
            children: [
              (0, A.jsx)(h, {
                inputs: [
                  {
                    variable: l,
                    variableFormat: `text`,
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.crossPriceElasticity.relationshipControl`,
                      defaultMessage: `Product relationship`,
                    }),
                    min: v.min,
                    max: v.max,
                    step: v.step,
                    value: S(i.relationship),
                    options: [
                      {
                        value: S(x.substitutes),
                        label: n.formatMessage({
                          id: `learningBlock.crossPriceElasticity.substitutesOption`,
                          defaultMessage: `Substitute`,
                        }),
                      },
                      {
                        value: S(x.complements),
                        label: n.formatMessage({
                          id: `learningBlock.crossPriceElasticity.complementsOption`,
                          defaultMessage: `Complement`,
                        }),
                      },
                    ],
                    onChange: (e) => f({ relationship: y(e) }),
                  },
                  {
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.crossPriceElasticity.priceDirectionControl`,
                      defaultMessage: `Price-change direction`,
                    }),
                    min: 0,
                    max: C.length - 1,
                    step: 1,
                    value: C.indexOf(i.priceChangeDirection),
                    options: C.map((e, t) => ({ value: t, label: d[e] })),
                    onChange: (e) =>
                      f({
                        priceChangeDirection:
                          C[Math.round(e)] ?? i.priceChangeDirection,
                      }),
                  },
                ],
              }),
              (0, A.jsx)(h, {
                inputs: [
                  {
                    variable: n.formatMessage(s.priceControl),
                    unit: `%`,
                    min: T.min,
                    max: T.max,
                    step: T.step,
                    value: i.priceChangeMagnitudePercent,
                    ariaLabel: n.formatMessage(s.priceControlAriaLabel),
                    ariaValueText: P(n, a.priceChangePercent),
                    ...c,
                    onChange: (e) => f({ priceChangeMagnitudePercent: e }),
                  },
                ],
              }),
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, k.useDeferredValue)(e),
          a = b(i),
          o = w(a),
          s = L(o.relationship),
          c = t === `thumbnail`,
          l = [
            {
              x: o.baselineQuantity,
              y: 50,
              appearance: { fill: M },
              variant: `reference`,
            },
            { x: o.shiftedQuantity, y: 50, appearance: { fill: j } },
          ],
          u = c
            ? []
            : [
                {
                  from: { x: 0, y: 50 },
                  to: { x: D.quantityMax, y: 50 },
                  kind: `guide`,
                  stroke: N,
                  variant: `reference`,
                },
                {
                  from: { x: o.baselineQuantity, y: 0 },
                  to: { x: o.baselineQuantity, y: 50 },
                  kind: `guide`,
                  stroke: M,
                  variant: `reference`,
                },
                {
                  from: { x: o.shiftedQuantity, y: 0 },
                  to: { x: o.shiftedQuantity, y: 50 },
                  kind: `guide`,
                  stroke: j,
                },
              ],
          d = n.formatMessage({
            id: `learningBlock.crossPriceElasticity.legend.before`,
            defaultMessage: `Before`,
          }),
          f = n.formatMessage({
            id: `learningBlock.crossPriceElasticity.legend.after`,
            defaultMessage: `After`,
          }),
          p = n.formatMessage(s.visualizationDescription, {
            priceChange: P(n, o.priceChangePercent),
            direction: o.shiftDirection,
          });
        return (0, A.jsx)(_, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: D.quantityMin,
              xMax: D.quantityMax,
              yMin: D.priceMin,
              yMax: D.priceMax,
            },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `baseline-demand`,
              kind: `line-segment`,
              from: { x: D.quantityMin, y: E(D.quantityMin, 0) },
              to: { x: D.quantityMax, y: E(D.quantityMax, 0) },
              label: d,
              stroke: M,
              variant: `baseline`,
            },
            {
              id: `current-demand`,
              kind: `line-segment`,
              from: { x: D.quantityMin, y: E(D.quantityMin, o.curveShift) },
              to: { x: D.quantityMax, y: E(D.quantityMax, o.curveShift) },
              label: f,
              stroke: j,
            },
          ],
          segments: u,
          points: l,
          legend: [
            {
              label: d,
              stroke: M,
              variant: `baseline`,
              active: o.curveShift !== 0,
            },
            { label: f, stroke: j },
          ],
          ariaLabel: p,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage(s.quantityAxis),
          yAxisLabel: n.formatMessage(s.priceAxis),
        });
      }));
  }))();
}
V();
export {
  R as CrossPriceElasticityCaption,
  z as CrossPriceElasticityControls,
  B as CrossPriceElasticityVisualization,
};
//# sourceMappingURL=visualization-be6226aa6059.js.map
