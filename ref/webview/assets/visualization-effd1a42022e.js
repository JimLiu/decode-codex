import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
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
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as b,
  c as x,
  l as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
  u as O,
} from "./model-5ff129cd0465.js";
var k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      r(),
      c(),
      m(),
      g(),
      f(),
      v(),
      S(),
      (k = a()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-accent)`),
      (N = `var(--text-tertiary)`),
      (P = t({
        exportsEvent: {
          id: `learningBlock.currencyAppreciation.event.domesticExports`,
          defaultMessage: `Higher export demand`,
        },
        foreignAssetsEvent: {
          id: `learningBlock.currencyAppreciation.event.foreignAssets`,
          defaultMessage: `More foreign-asset purchases`,
        },
        fewerImportsEvent: {
          id: `learningBlock.currencyAppreciation.event.domesticImports`,
          defaultMessage: `Fewer imports`,
        },
        eventControl: {
          id: `learningBlock.currencyAppreciation.control.event`,
          defaultMessage: `Event`,
        },
        controlsDescription: {
          id: `learningBlock.currencyAppreciation.controlsDescription`,
          defaultMessage: `Choose an event to shift one curve in the foreign exchange market and compare the new exchange rate with the original rate.`,
        },
        captionDemandIncrease: {
          id: `learningBlock.currencyAppreciation.caption.domesticCurrencyDemandIncrease`,
          defaultMessage: `Demand for the domestic currency increases: the exchange rate rises to {rate}, so the domestic currency appreciates`,
        },
        captionSupplyIncrease: {
          id: `learningBlock.currencyAppreciation.caption.domesticCurrencySupplyIncrease`,
          defaultMessage: `Supply of the domestic currency increases: the exchange rate falls to {rate}, so the domestic currency depreciates`,
        },
        captionSupplyDecrease: {
          id: `learningBlock.currencyAppreciation.caption.domesticCurrencySupplyDecrease`,
          defaultMessage: `Supply of the domestic currency decreases: the exchange rate rises to {rate}, so the domestic currency appreciates`,
        },
        demand: {
          id: `learningBlock.currencyAppreciation.chart.demandForDomesticCurrency`,
          defaultMessage: `Demand for domestic currency`,
        },
        supply: {
          id: `learningBlock.currencyAppreciation.chart.supplyOfDomesticCurrency`,
          defaultMessage: `Supply of domestic currency`,
        },
        quantityAxis: {
          id: `learningBlock.currencyAppreciation.chart.domesticCurrencyQuantityAxis`,
          defaultMessage: `Quantity of domestic currency`,
        },
        exchangeRateAxis: {
          id: `learningBlock.currencyAppreciation.chart.foreignCurrencyPerDomesticCurrencyAxis`,
          defaultMessage: `Foreign currency per unit of domestic currency`,
        },
        visualizationDemandIncrease: {
          id: `learningBlock.currencyAppreciation.visualization.description.domesticCurrencyDemandIncrease`,
          defaultMessage: `Foreign-exchange market for the domestic currency. Demand increases, and the exchange rate rises from {oldRate} to {newRate}, so the domestic currency appreciates.`,
        },
        visualizationSupplyIncrease: {
          id: `learningBlock.currencyAppreciation.visualization.description.domesticCurrencySupplyIncrease`,
          defaultMessage: `Foreign-exchange market for the domestic currency. Supply increases, and the exchange rate falls from {oldRate} to {newRate}, so the domestic currency depreciates.`,
        },
        visualizationSupplyDecrease: {
          id: `learningBlock.currencyAppreciation.visualization.description.domesticCurrencySupplyDecrease`,
          defaultMessage: `Foreign-exchange market for the domestic currency. Supply decreases, and the exchange rate rises from {oldRate} to {newRate}, so the domestic currency appreciates.`,
        },
      })),
      (F = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        })),
      (I = (e) => {
        let t = E(e);
        return t.curve === `demand`
          ? P.captionDemandIncrease
          : t.direction === `increase`
            ? P.captionSupplyIncrease
            : P.captionSupplyDecrease;
      }),
      (L = (e) => {
        let t = E(e);
        return t.curve === `demand`
          ? P.visualizationDemandIncrease
          : t.direction === `increase`
            ? P.visualizationSupplyIncrease
            : P.visualizationSupplyDecrease;
      }),
      (R = ({ values: e }) => {
        let t = i(),
          r = O(e),
          a = x(E(r.event, r.shift_magnitude));
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(l, {
            content: (0, k.jsx)(n, {
              ...I(r.event),
              values: { rate: F(t, a.rate) },
            }),
          }),
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = O(e),
          s = p(r),
          c = h([
            { value: 0, label: r.formatMessage(P.exportsEvent) },
            { value: 1, label: r.formatMessage(P.foreignAssetsEvent) },
            { value: 2, label: r.formatMessage(P.fewerImportsEvent) },
          ]);
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(n, { ...P.controlsDescription }),
          children: (0, k.jsx)(_, {
            inputs: [
              {
                variable: r.formatMessage(P.eventControl),
                min: b.min,
                max: b.max,
                step: b.step,
                value: a.event,
                options: c,
                showValueInput: !1,
                sliderStyle: `stepped`,
                onChange: (e) =>
                  t(
                    (t) => O({ ...t, event: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: r.formatMessage({
                  id: `learningBlock.currencyAppreciation.control.magnitude`,
                  defaultMessage: `Event size`,
                }),
                min: T.min,
                max: T.max,
                step: T.step,
                value: a.shift_magnitude,
                ...s,
                onChange: (e) =>
                  t(
                    (t) => O({ ...t, shift_magnitude: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = O(e),
          a = E(r.event, r.shift_magnitude),
          o = x(a),
          s = a.curve === `demand`,
          c = a.curve === `supply`,
          l = s ? a.shift : 0,
          u = c ? a.shift : 0,
          d = w(`demand`, l),
          f = w(`supply`, u),
          p = [
            {
              x: D.quantity,
              y: D.rate,
              variant: `reference`,
              appearance: { fill: N },
            },
            { x: o.quantity, y: o.rate, appearance: { fill: M } },
          ],
          m = n.formatMessage(L(r.event), {
            oldRate: F(n, D.rate),
            newRate: F(n, o.rate),
          }),
          h = n.formatMessage(P.demand),
          g = n.formatMessage(P.supply);
        return (0, k.jsx)(y, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: C,
            paddingUnits: 0,
            equalScale: !1,
          },
          xAxisLabel: n.formatMessage(P.quantityAxis),
          yAxisLabel: n.formatMessage(P.exchangeRateAxis),
          showCoordinateTooltip: !1,
          series: [
            {
              id: `demand-reference`,
              kind: `line-segment`,
              ...w(`demand`),
              label: s ? void 0 : h,
              variant: s ? `reference` : void 0,
              stroke: A,
            },
            {
              id: `supply-reference`,
              kind: `line-segment`,
              ...w(`supply`),
              label: c ? void 0 : g,
              variant: c ? `reference` : void 0,
              stroke: j,
            },
            ...(s
              ? [
                  {
                    id: `demand-shifted`,
                    kind: `line-segment`,
                    ...d,
                    label: h,
                    stroke: A,
                  },
                ]
              : []),
            ...(c
              ? [
                  {
                    id: `supply-shifted`,
                    kind: `line-segment`,
                    ...f,
                    label: g,
                    stroke: j,
                  },
                ]
              : []),
          ],
          legend: [
            { label: h, stroke: A },
            { label: g, stroke: j },
          ],
          points: p,
          segments: [
            {
              from: { x: 0, y: D.rate },
              to: { x: D.quantity, y: D.rate },
              kind: `guide`,
              variant: `reference`,
            },
            {
              from: { x: D.quantity, y: 0 },
              to: { x: D.quantity, y: D.rate },
              kind: `guide`,
              variant: `reference`,
            },
            {
              from: { x: 0, y: o.rate },
              to: { x: o.quantity, y: o.rate },
              kind: `guide`,
              stroke: M,
            },
            {
              from: { x: o.quantity, y: 0 },
              to: { x: o.quantity, y: o.rate },
              kind: `guide`,
              stroke: M,
            },
          ],
          ariaLabel: m,
        });
      }));
  }))();
}
V();
export {
  R as CurrencyAppreciationCaption,
  z as CurrencyAppreciationControls,
  B as CurrencyAppreciationVisualization,
};
//# sourceMappingURL=visualization-effd1a42022e.js.map
