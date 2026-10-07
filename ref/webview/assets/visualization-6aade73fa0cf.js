import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
var m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((m = 2.5),
      (h = 3.75),
      (g = 16.25),
      (_ = 1),
      (v = 9),
      (y = 0.4),
      (b = (e) => _ + y * e),
      (x = (e) => v - y * e),
      (S = (e) =>
        Math.min(
          2,
          Math.max(0, typeof e == `number` && Number.isFinite(e) ? e : 1),
        )),
      (C = (e) => {
        let t = S(e),
          n = m + t,
          r = (n - _) / y,
          i = (v - n) / y,
          a = i - r;
        return {
          tariff: t,
          domesticPrice: n,
          freeTradeSupply: h,
          freeTradeDemand: g,
          tariffSupply: r,
          tariffDemand: i,
          freeTradeImports: 12.5,
          tariffImports: a,
          tariffRevenue: t * a,
          deadweightLoss: 0.5 * t * (r - h) + 0.5 * t * (g - i),
        };
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (n(),
      a(),
      u(),
      f(),
      w(),
      (T = i()),
      (E = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (D = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (O = `var(--text-secondary)`),
      (k = `var(--learning-block-color-third)`),
      (A = `var(--red-500)`),
      (j = `var(--text-tertiary)`),
      (M = 2),
      (N = 18),
      (P = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 20, yMin: 0, yMax: 9 },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (F = t({
        price: {
          id: `learningBlock.tariff.axis.price`,
          defaultMessage: `Price`,
        },
        quantity: {
          id: `learningBlock.tariff.axis.quantity`,
          defaultMessage: `Quantity`,
        },
        demand: {
          id: `learningBlock.tariff.legend.demand`,
          defaultMessage: `Demand`,
        },
        supply: {
          id: `learningBlock.tariff.legend.supply`,
          defaultMessage: `Supply`,
        },
        worldPrice: {
          id: `learningBlock.tariff.legend.worldPrice`,
          defaultMessage: `World price`,
        },
        domesticPrice: {
          id: `learningBlock.tariff.legend.domesticPrice`,
          defaultMessage: `Price with tariff`,
        },
        imports: {
          id: `learningBlock.tariff.imports`,
          defaultMessage: `Imports`,
        },
        revenue: {
          id: `learningBlock.tariff.revenue`,
          defaultMessage: `Revenue`,
        },
        tariff: {
          id: `learningBlock.tariff.control.tariff`,
          defaultMessage: `Tariff`,
        },
        perUnit: {
          id: `learningBlock.tariff.control.perUnit`,
          defaultMessage: `per unit`,
        },
        tariffAria: {
          id: `learningBlock.tariff.control.aria`,
          defaultMessage: `Per-unit tariff`,
        },
        tariffAriaValue: {
          id: `learningBlock.tariff.control.ariaValue`,
          defaultMessage: `{tariff} per unit`,
        },
        graphAriaNoTariff: {
          id: `learningBlock.tariff.graphAria.noTariff`,
          defaultMessage: `Domestic supply and demand with the world price at {price}. With no tariff, imports are {imports}.`,
        },
        graphAriaTariff: {
          id: `learningBlock.tariff.graphAria.tariff`,
          defaultMessage: `Domestic supply and demand with world price {worldPrice} and domestic price {domesticPrice}. A tariff of {tariff} reduces imports to {imports}, creates revenue {revenue}, and deadweight loss {loss}.`,
        },
        captionNoTariff: {
          id: `learningBlock.tariff.caption.noTariff`,
          defaultMessage: `With no tariff, price stays at the world price and imports are {imports}`,
        },
        captionTariff: {
          id: `learningBlock.tariff.caption.tariff`,
          defaultMessage: `Tariff {tariff}: price rises, imports are {imports}, revenue is {revenue}; consumers lose, producers gain`,
        },
      })),
      (I = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (L = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = C(e.tariff),
          a = i.tariff > 0,
          o = {
            domesticPrice: I(n, i.domesticPrice),
            imports: I(n, i.tariffImports),
            loss: I(n, i.deadweightLoss),
            revenue: I(n, i.tariffRevenue),
            tariff: I(n, i.tariff),
            worldPrice: I(n, m),
          },
          s = a
            ? n.formatMessage(F.graphAriaTariff, o)
            : n.formatMessage(F.graphAriaNoTariff, {
                imports: o.imports,
                price: o.worldPrice,
              }),
          c = a
            ? [
                {
                  kind: `highlight`,
                  points: [
                    { x: i.tariffSupply, y: m },
                    { x: i.tariffDemand, y: m },
                    { x: i.tariffDemand, y: i.domesticPrice },
                    { x: i.tariffSupply, y: i.domesticPrice },
                  ],
                  fill: k,
                },
                {
                  kind: `highlight`,
                  points: [
                    { x: i.freeTradeSupply, y: m },
                    { x: i.tariffSupply, y: m },
                    { x: i.tariffSupply, y: i.domesticPrice },
                  ],
                  fill: A,
                },
                {
                  kind: `highlight`,
                  points: [
                    { x: i.tariffDemand, y: m },
                    { x: i.freeTradeDemand, y: m },
                    { x: i.tariffDemand, y: i.domesticPrice },
                  ],
                  fill: A,
                },
              ]
            : [];
        return (0, T.jsx)(p, {
          presentationMode: t,
          ariaLabel: s,
          viewport: P,
          xAxisLabel: n.formatMessage(F.quantity),
          yAxisLabel: n.formatMessage(F.price),
          showCoordinateTooltip: !1,
          legend: [
            { label: n.formatMessage(F.demand), stroke: E },
            { label: n.formatMessage(F.supply), stroke: D },
            {
              label: n.formatMessage(F.worldPrice),
              stroke: j,
              variant: `baseline`,
            },
            {
              label: n.formatMessage(F.domesticPrice),
              stroke: O,
              variant: `secondary`,
              active: a,
            },
          ],
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.tariff.legend.tariffRevenue`,
                defaultMessage: `Tariff revenue`,
              }),
              stroke: k,
              fill: k,
              active: a,
            },
            {
              label: n.formatMessage({
                id: `learningBlock.tariff.legend.deadweightLoss`,
                defaultMessage: `Deadweight loss`,
              }),
              stroke: A,
              fill: A,
              active: a,
            },
          ],
          series: [
            {
              kind: `line-segment`,
              from: { x: M, y: x(M) },
              to: { x: N, y: x(N) },
              label: n.formatMessage(F.demand),
              stroke: E,
            },
            {
              kind: `line-segment`,
              from: { x: M, y: b(M) },
              to: { x: N, y: b(N) },
              label: n.formatMessage(F.supply),
              stroke: D,
            },
            {
              kind: `line-segment`,
              from: { x: 0, y: m },
              to: { x: 20, y: m },
              label: n.formatMessage(F.worldPrice),
              variant: `baseline`,
              stroke: j,
            },
            ...(a
              ? [
                  {
                    kind: `line-segment`,
                    from: { x: 0, y: i.domesticPrice },
                    to: { x: 20, y: i.domesticPrice },
                    label: n.formatMessage(F.domesticPrice),
                    variant: `secondary`,
                    stroke: O,
                  },
                ]
              : []),
          ],
          polygons: c,
          points: [
            { x: i.tariffSupply, y: i.domesticPrice, appearance: { fill: D } },
            { x: i.tariffDemand, y: i.domesticPrice, appearance: { fill: E } },
          ],
          segments: [
            {
              from: { x: i.tariffSupply, y: 0 },
              to: { x: i.tariffSupply, y: i.domesticPrice },
              kind: `guide`,
              stroke: j,
            },
            {
              from: { x: i.tariffDemand, y: 0 },
              to: { x: i.tariffDemand, y: i.domesticPrice },
              kind: `guide`,
              stroke: j,
            },
            {
              from: { x: i.tariffSupply, y: m - 0.32 },
              to: { x: i.tariffDemand, y: m - 0.32 },
              kind: `measurement`,
              stroke: O,
            },
          ],
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = S(e.tariff);
        return (0, T.jsx)(s, {
          children: (0, T.jsx)(d, {
            inputs: [
              l(
                `tariff`,
                {
                  min: 0,
                  max: 2,
                  step: 0.1,
                  variable: n.formatMessage(F.tariff),
                  unit: n.formatMessage(F.perUnit),
                },
                e,
                t,
                {
                  value: i,
                  mapValue: S,
                  ariaLabel: n.formatMessage(F.tariffAria),
                  ariaValueText: n.formatMessage(F.tariffAriaValue, {
                    tariff: I(n, i),
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = C(e.tariff),
          i =
            n.tariff === 0
              ? t.formatMessage(F.captionNoTariff, {
                  imports: I(t, n.tariffImports),
                })
              : t.formatMessage(F.captionTariff, {
                  imports: I(t, n.tariffImports),
                  revenue: I(t, n.tariffRevenue),
                  tariff: I(t, n.tariff),
                });
        return (0, T.jsx)(c, { children: (0, T.jsx)(o, { children: i }) });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-6aade73fa0cf.js.map
