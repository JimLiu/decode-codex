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
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  t as C,
} from "./model-4103c7cd2d50.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      g(),
      v(),
      (w = a()),
      (T = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (E = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (D = `var(--text-secondary)`),
      (O = `var(--learning-block-color-third)`),
      (k = `var(--red-500)`),
      (A = `var(--text-tertiary)`),
      (j = 2),
      (M = 18),
      (N = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 20, yMin: 0, yMax: 9 },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (P = t({
        quotaControl: {
          id: `learningBlock.importQuota.controls.quota`,
          defaultMessage: `Import quota`,
        },
        units: {
          id: `learningBlock.importQuota.controls.units`,
          defaultMessage: `units`,
        },
        controls: {
          id: `learningBlock.importQuota.controlsWithDeadweightLoss`,
          defaultMessage: `The import quota slider changes the permitted import quantity. A tighter binding quota raises the domestic price and changes the quota-rent and deadweight-loss regions.`,
        },
        quantityAxis: {
          id: `learningBlock.importQuota.axis.quantity`,
          defaultMessage: `Quantity`,
        },
        priceAxis: {
          id: `learningBlock.importQuota.axis.price`,
          defaultMessage: `Price`,
        },
        demand: {
          id: `learningBlock.importQuota.legend.demand`,
          defaultMessage: `Demand`,
        },
        supply: {
          id: `learningBlock.importQuota.legend.supply`,
          defaultMessage: `Supply`,
        },
        worldPrice: {
          id: `learningBlock.importQuota.legend.worldPrice`,
          defaultMessage: `World price`,
        },
        quotaPrice: {
          id: `learningBlock.importQuota.legend.quotaPrice`,
          defaultMessage: `Price with quota`,
        },
        imports: {
          id: `learningBlock.importQuota.importsLabel`,
          defaultMessage: `Imports`,
        },
        rents: {
          id: `learningBlock.importQuota.rentsLabel`,
          defaultMessage: `Rents`,
        },
        bindingCaption: {
          id: `learningBlock.importQuota.caption.bindingWithDeadweightLoss`,
          defaultMessage: `Binding quota: {imports} imports, price {price}, quota rent {rent}, deadweight loss {loss}`,
        },
        nonbindingCaption: {
          id: `learningBlock.importQuota.caption.nonbindingWithDeadweightLoss`,
          defaultMessage: `Nonbinding quota: {imports} imports at the world price; quota rent and deadweight loss are zero`,
        },
        visualizationBinding: {
          id: `learningBlock.importQuota.visualization.bindingWithDeadweightLoss`,
          defaultMessage: `Domestic import market graph. The binding quota permits {imports} imports, raises price from world price {worldPrice} to {quotaPrice}, leaves domestic supply at {supply} and domestic demand at {demand}, and creates quota rents of {rent} and deadweight loss of {loss}.`,
        },
        visualizationNonbinding: {
          id: `learningBlock.importQuota.visualization.nonbinding`,
          defaultMessage: `Domestic import market graph. The quota does not bind, so price remains at world price {worldPrice}, domestic supply is {supply}, domestic demand is {demand}, and imports are {imports}.`,
        },
      })),
      (F = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (I = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (L = ({ values: e }) => {
        let t = i(),
          r = b(x(e));
        return (0, w.jsx)(d, {
          children: (0, w.jsx)(l, {
            children: r.isBinding
              ? (0, w.jsx)(n, {
                  ...P.bindingCaption,
                  values: {
                    imports: F(t, r.imports),
                    price: F(t, r.quotaPrice),
                    rent: F(t, r.quotaRent),
                    loss: I(t, r.deadweightLoss),
                  },
                })
              : (0, w.jsx)(n, {
                  ...P.nonbindingCaption,
                  values: { imports: F(t, r.imports) },
                }),
          }),
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = x(e),
          s = p(r);
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(n, { ...P.controls }),
          children: (0, w.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage(P.quotaControl),
                variableFormat: `text`,
                unit: r.formatMessage(P.units),
                min: C.min,
                max: C.max,
                step: C.step,
                value: a.quotaUnits,
                ...s,
                onChange: (e) => {
                  t(
                    { ...a, quotaUnits: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = b(x(e)),
          a = [
            {
              from: { x: r.domesticSupply, y: 0 },
              to: { x: r.domesticSupply, y: r.quotaPrice },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: r.domesticDemand, y: 0 },
              to: { x: r.domesticDemand, y: r.quotaPrice },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: r.domesticSupply, y: r.worldPrice - 0.32 },
              to: { x: r.domesticDemand, y: r.worldPrice - 0.32 },
              kind: `measurement`,
              stroke: D,
            },
          ],
          o = r.isBinding
            ? [
                {
                  kind: `highlight`,
                  points: [
                    { x: r.domesticSupply, y: r.worldPrice },
                    { x: r.domesticDemand, y: r.worldPrice },
                    { x: r.domesticDemand, y: r.quotaPrice },
                    { x: r.domesticSupply, y: r.quotaPrice },
                  ],
                  fill: O,
                },
                {
                  kind: `highlight`,
                  points: [
                    { x: r.freeTradeSupply, y: r.worldPrice },
                    { x: r.domesticSupply, y: r.worldPrice },
                    { x: r.domesticSupply, y: r.quotaPrice },
                  ],
                  fill: k,
                },
                {
                  kind: `highlight`,
                  points: [
                    { x: r.domesticDemand, y: r.quotaPrice },
                    { x: r.domesticDemand, y: r.worldPrice },
                    { x: r.freeTradeDemand, y: r.worldPrice },
                  ],
                  fill: k,
                },
              ]
            : [],
          s = r.isBinding
            ? n.formatMessage(P.visualizationBinding, {
                imports: F(n, r.imports),
                worldPrice: F(n, r.worldPrice),
                quotaPrice: F(n, r.quotaPrice),
                supply: F(n, r.domesticSupply),
                demand: F(n, r.domesticDemand),
                rent: F(n, r.quotaRent),
                loss: I(n, r.deadweightLoss),
              })
            : n.formatMessage(P.visualizationNonbinding, {
                worldPrice: F(n, r.worldPrice),
                supply: F(n, r.domesticSupply),
                demand: F(n, r.domesticDemand),
                imports: F(n, r.imports),
              });
        return (0, w.jsx)(_, {
          presentationMode: t,
          viewport: N,
          series: [
            {
              id: `domestic-demand`,
              kind: `line-segment`,
              from: { x: j, y: S(j) },
              to: { x: M, y: S(M) },
              label: n.formatMessage(P.demand),
              stroke: T,
            },
            {
              id: `domestic-supply`,
              kind: `line-segment`,
              from: { x: j, y: y(j) },
              to: { x: M, y: y(M) },
              label: n.formatMessage(P.supply),
              stroke: E,
            },
            {
              id: `world-price`,
              kind: `line-segment`,
              from: { x: 0, y: r.worldPrice },
              to: { x: 20, y: r.worldPrice },
              label: n.formatMessage(P.worldPrice),
              variant: `baseline`,
              stroke: A,
            },
            ...(r.isBinding
              ? [
                  {
                    id: `quota-price`,
                    kind: `line-segment`,
                    from: { x: 0, y: r.quotaPrice },
                    to: { x: 20, y: r.quotaPrice },
                    label: n.formatMessage(P.quotaPrice),
                    variant: `secondary`,
                    stroke: D,
                  },
                ]
              : []),
          ],
          legend: [
            { label: n.formatMessage(P.demand), stroke: T },
            { label: n.formatMessage(P.supply), stroke: E },
            {
              label: n.formatMessage(P.worldPrice),
              stroke: A,
              variant: `baseline`,
            },
            {
              label: n.formatMessage(P.quotaPrice),
              stroke: D,
              variant: `secondary`,
              active: r.isBinding,
            },
          ],
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.importQuota.legend.quotaRent`,
                defaultMessage: `Quota rent`,
              }),
              stroke: O,
              fill: O,
              active: r.isBinding,
            },
            {
              label: n.formatMessage({
                id: `learningBlock.importQuota.legend.deadweightLoss`,
                defaultMessage: `Deadweight loss`,
              }),
              stroke: k,
              fill: k,
              active: r.isBinding,
            },
          ],
          polygons: o,
          segments: a,
          points: [
            { x: r.domesticSupply, y: r.quotaPrice, appearance: { fill: E } },
            { x: r.domesticDemand, y: r.quotaPrice, appearance: { fill: T } },
          ],
          ariaLabel: s,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage(P.quantityAxis),
          yAxisLabel: n.formatMessage(P.priceAxis),
        });
      }));
  }))();
}
B();
export {
  L as ImportQuotaCaption,
  R as ImportQuotaControls,
  z as ImportQuotaVisualization,
};
//# sourceMappingURL=visualization-b562f3a9638c.js.map
