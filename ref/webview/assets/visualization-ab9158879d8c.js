import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as p,
  i as m,
  t as h,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as g, i as _, t as v, u as y } from "./notation-db130bf677b5.js";
import { n as b, r as x, t as S } from "./model-1bcf71fb73f9.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      s(),
      d(),
      g(),
      p(),
      x(),
      (C = i()),
      (w = t({
        fxAxisY: {
          id: `learningBlock.fxNetExportsAd.foreignCurrencyPerDomesticCurrencyAxis`,
          defaultMessage: `Foreign currency per unit of domestic currency`,
        },
        fxAxisX: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyQuantityAxis`,
          defaultMessage: `Quantity of domestic currency`,
        },
        adAxisY: {
          id: `learningBlock.fxNetExportsAd.adAxisY`,
          defaultMessage: `Price level`,
        },
        fxPanel: {
          id: `learningBlock.fxNetExportsAd.fxPanel`,
          defaultMessage: `Foreign exchange`,
        },
        adPanel: {
          id: `learningBlock.fxNetExportsAd.adPanel`,
          defaultMessage: `Aggregate demand`,
        },
        demandLegend: {
          id: `learningBlock.fxNetExportsAd.legend.demand`,
          defaultMessage: `Demand`,
        },
        supplyLegend: {
          id: `learningBlock.fxNetExportsAd.legend.supply`,
          defaultMessage: `Supply`,
        },
        demandAndAdLegend: {
          id: `learningBlock.fxNetExportsAd.legend.demandAndAd`,
          defaultMessage: `Demand ({notation})`,
        },
        supplyAndSrasLegend: {
          id: `learningBlock.fxNetExportsAd.legend.supplyAndSras`,
          defaultMessage: `Supply ({notation})`,
        },
        domesticCurrencyValue: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyValue`,
          defaultMessage: `Domestic currency value`,
        },
        domesticCurrencyValueAria: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyValueAria`,
          defaultMessage: `Change the domestic currency value`,
        },
        strongAppreciation: {
          id: `learningBlock.fxNetExportsAd.strongDomesticCurrencyAppreciation`,
          defaultMessage: `strong domestic-currency appreciation`,
        },
        appreciation: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyAppreciation`,
          defaultMessage: `domestic-currency appreciation`,
        },
        unchanged: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyUnchanged`,
          defaultMessage: `domestic currency unchanged`,
        },
        depreciation: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyDepreciation`,
          defaultMessage: `domestic-currency depreciation`,
        },
        strongDepreciation: {
          id: `learningBlock.fxNetExportsAd.strongDomesticCurrencyDepreciation`,
          defaultMessage: `strong domestic-currency depreciation`,
        },
        appreciationCaption: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyAppreciationCaption`,
          defaultMessage: `A stronger domestic currency reduces exports and increases imports, so net exports fall and aggregate demand shifts left`,
        },
        depreciationCaption: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyDepreciationCaption`,
          defaultMessage: `A weaker domestic currency increases exports and reduces imports, so net exports rise and aggregate demand shifts right`,
        },
        unchangedCaption: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyUnchangedCaption`,
          defaultMessage: `An unchanged domestic currency value leaves net exports and aggregate demand unchanged`,
        },
        visualAriaAppreciation: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyAppreciationVisualAria`,
          defaultMessage: `Linked foreign-exchange and aggregate-demand graphs. The domestic currency appreciates, exports fall, imports rise, net exports fall, and aggregate demand shifts left.`,
        },
        visualAriaDepreciation: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyDepreciationVisualAria`,
          defaultMessage: `Linked foreign-exchange and aggregate-demand graphs. The domestic currency depreciates, exports rise, imports fall, net exports rise, and aggregate demand shifts right.`,
        },
        visualAriaUnchanged: {
          id: `learningBlock.fxNetExportsAd.domesticCurrencyUnchangedVisualAria`,
          defaultMessage: `Linked foreign-exchange and aggregate-demand graphs. Domestic currency value, net exports, and aggregate demand remain at their reference positions.`,
        },
      })),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--learning-block-accent)`),
      (O = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (k = (e, t) => [
        ...(e === 0
          ? []
          : [
              {
                id: `fx-demand-reference`,
                kind: `line-segment`,
                from: { x: 2, y: 8 },
                to: { x: 8, y: 2 },
                variant: `reference`,
                stroke: T,
              },
            ]),
        {
          id: `fx-demand-active`,
          kind: `line-segment`,
          from: { x: 2 + e, y: 8 },
          to: { x: 8 + e, y: 2 },
          label: t.demand,
          stroke: T,
        },
        {
          id: `fx-supply`,
          kind: `line-segment`,
          from: { x: 2, y: 2 },
          to: { x: 8, y: 8 },
          label: t.supply,
          stroke: E,
        },
      ]),
      (A = (e, t) => [
        ...(e === 0
          ? []
          : [
              {
                id: `ad-reference`,
                kind: `line-segment`,
                from: { x: 2, y: 8 },
                to: { x: 8, y: 2 },
                variant: `reference`,
                stroke: T,
              },
            ]),
        {
          id: `ad-active`,
          kind: `line-segment`,
          from: { x: 2 + e, y: 8 },
          to: { x: 8 + e, y: 2 },
          label: _(t, `aggregateDemand`),
          stroke: T,
        },
        {
          id: `sras`,
          kind: `line-segment`,
          from: { x: 2, y: 2 },
          to: { x: 8, y: 8 },
          label: _(t, `shortRunAggregateSupply`),
          stroke: E,
        },
      ]),
      (j = (e) => ({ x: 5 + e / 2, y: 5 + e / 2 })),
      (M = ({ x: e, y: t }) => [
        { from: { x: 0, y: t }, to: { x: e, y: t }, kind: `guide`, stroke: D },
        { from: { x: e, y: 0 }, to: { x: e, y: t }, kind: `guide`, stroke: D },
      ]),
      (N = (e, t) =>
        t <= -2
          ? e.formatMessage(w.strongDepreciation)
          : t < 0
            ? e.formatMessage(w.depreciation)
            : t >= 2
              ? e.formatMessage(w.strongAppreciation)
              : t > 0
                ? e.formatMessage(w.appreciation)
                : e.formatMessage(w.unchanged)),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = j(i.fxDemandShift),
          s = j(i.adShift),
          c = n.formatMessage(
            i.direction === `appreciation`
              ? w.visualAriaAppreciation
              : i.direction === `depreciation`
                ? w.visualAriaDepreciation
                : w.visualAriaUnchanged,
          ),
          l = [{ ...o, appearance: { fill: D } }],
          u = [{ ...s, appearance: { fill: D } }];
        return a
          ? (0, C.jsx)(h, {
              viewport: O,
              series: k(i.fxDemandShift, {
                demand: n.formatMessage(w.demandLegend),
                supply: n.formatMessage(w.supplyLegend),
              }),
              points: l,
              presentationMode: t,
              ariaLabel: c,
            })
          : (0, C.jsx)(m, {
              ariaLabel: c,
              legend: [
                {
                  label: n.formatMessage(w.demandAndAdLegend, {
                    notation: v.aggregateDemand,
                  }),
                  stroke: T,
                },
                {
                  label: n.formatMessage(w.supplyAndSrasLegend, {
                    notation: v.shortRunAggregateSupply,
                  }),
                  stroke: E,
                },
              ],
              panels: [
                {
                  title: n.formatMessage(w.fxPanel),
                  visualization: (0, C.jsx)(h, {
                    viewport: O,
                    series: k(i.fxDemandShift, {
                      demand: n.formatMessage(w.demandLegend),
                      supply: n.formatMessage(w.supplyLegend),
                    }),
                    segments: M(o),
                    points: l,
                    xAxisLabel: n.formatMessage(w.fxAxisX),
                    yAxisLabel: n.formatMessage(w.fxAxisY),
                    showCoordinateTooltip: !1,
                    presentationMode: t,
                    ariaLabel: n.formatMessage(w.fxPanel),
                  }),
                },
                {
                  title: n.formatMessage(w.adPanel),
                  visualization: (0, C.jsx)(h, {
                    viewport: O,
                    series: A(i.adShift, n),
                    segments: M(s),
                    points: u,
                    xAxisLabel: y(n),
                    yAxisLabel: n.formatMessage(w.adAxisY),
                    showCoordinateTooltip: !1,
                    presentationMode: t,
                    ariaLabel: n.formatMessage(w.adPanel),
                  }),
                },
              ],
            });
      }),
      (F = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = b(e),
          i =
            n.direction === `appreciation`
              ? w.appreciationCaption
              : n.direction === `depreciation`
                ? w.depreciationCaption
                : w.unchangedCaption;
        return (0, C.jsx)(u, {
          children: (0, C.jsx)(c, { children: t.formatMessage(i) }),
        });
      }),
      (I = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = b(e);
        return (0, C.jsx)(l, {
          children: (0, C.jsx)(f, {
            inputs: [
              {
                min: S.min,
                max: S.max,
                step: S.step,
                value: i.domesticCurrencyValue,
                variable: n.formatMessage(w.domesticCurrencyValue),
                ariaLabel: n.formatMessage(w.domesticCurrencyValueAria),
                ariaValueText: N(n, i.domesticCurrencyValue),
                showValueInput: !1,
                onChange: (n) =>
                  t(
                    { ...e, currency_value: n },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
L();
export {
  F as FxNetExportsAdCaption,
  I as FxNetExportsAdControls,
  P as FxNetExportsAdVisualization,
};
//# sourceMappingURL=visualization-ab9158879d8c.js.map
