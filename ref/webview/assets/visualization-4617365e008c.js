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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, t as b } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
} from "./model-63190570fb43.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (o(),
      n(),
      s(),
      p(),
      y(),
      d(),
      h(),
      _(),
      w(),
      (O = i()),
      (k = 20),
      (A = 320),
      (j = 290),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--text-secondary)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 1, useGrouping: !1 })),
      (I = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (L = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.reorderPointAndSafetyStock.unit.units`,
            defaultMessage: `{value, plural, one {unit} other {units}}`,
          },
          { value: t },
        )),
      (R = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.reorderPointAndSafetyStock.unit.unitsPerDay`,
            defaultMessage: `{value, plural, one {unit/day} other {units/day}}`,
          },
          { value: t },
        )),
      (z = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.reorderPointAndSafetyStock.unit.days`,
            defaultMessage: `{value, plural, one {day} other {days}}`,
          },
          { value: t },
        )),
      (B = (e, t) => {
        let n = x(e),
          r = (e) =>
            t ? F(t, e) : Number.isInteger(e) ? e.toFixed(0) : e.toFixed(1),
          i = t ? L(t, n.reorderPoint) : `units`;
        return `ROP=${r(n.reorderPoint)}\\,${b(i)}`;
      }),
      (V = ({ values: e }) => {
        let t = r();
        return (0, O.jsx)(u, {
          children: (0, O.jsx)(c, { content: B(e, t), format: `katex` }),
        });
      }),
      (H = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = x(e),
          s = f(i),
          c = E(e),
          u = L(i, o.initialInventory);
        return (0, O.jsx)(l, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.reorderPointAndSafetyStock.controls`,
            defaultMessage: `Initial inventory, demand rate, lead time, and safety stock sliders update the inventory timeline. Reorder point equals lead-time demand plus safety stock.`,
          }),
          children: (0, O.jsx)(m, {
            inputs: [
              {
                variable: `I_0`,
                variableFormat: `katex`,
                unit: u,
                min: C.min,
                max: C.max,
                step: C.step,
                value: o.initialInventory,
                ...s,
                onChange: (e) =>
                  n(
                    { ...c, initialInventory: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `d`,
                unit: R(i, o.demandRateUnitsPerDay),
                min: D.min,
                max: D.max,
                step: D.step,
                value: o.demandRateUnitsPerDay,
                ...s,
                onChange: (e) =>
                  n(
                    { ...c, demandRateUnitsPerDay: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `L`,
                unit: z(i, o.leadTimeDays),
                min: T.min,
                max: T.max,
                step: T.step,
                value: o.leadTimeDays,
                ...s,
                onChange: (e) =>
                  n(
                    { ...c, leadTimeDays: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `SS`,
                unit: L(i, o.safetyStock),
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.safetyStock,
                ...s,
                onChange: (e) =>
                  n(
                    { ...c, safetyStock: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = x(E(e)),
          o =
            a.safetyStock > 0
              ? [
                  {
                    points: [
                      { x: 0, y: 0 },
                      { x: k, y: 0 },
                      { x: k, y: a.safetyStock },
                      { x: 0, y: a.safetyStock },
                    ],
                    fill: P,
                    opacity: i ? 0.12 : 0.1,
                  },
                ]
              : [],
          s = [
            {
              from: { x: 0, y: a.initialInventory },
              to: { x: a.deliveryDay, y: a.safetyStock },
              stroke: M,
              strokeWidth: i ? 2.6 : 2.2,
            },
            {
              from: { x: 0, y: a.reorderPoint },
              to: { x: k, y: a.reorderPoint },
              stroke: N,
              strokeWidth: i ? 1.4 : 1.6,
              strokeDasharray: `5 4`,
            },
            ...(i
              ? []
              : [
                  {
                    from: { x: a.orderDay, y: a.reorderPoint },
                    to: { x: a.orderDay, y: j },
                    kind: `guide`,
                  },
                  {
                    from: { x: a.deliveryDay, y: a.safetyStock },
                    to: { x: a.deliveryDay, y: j },
                    kind: `guide`,
                  },
                  {
                    from: { x: a.orderDay, y: j },
                    to: { x: a.deliveryDay, y: j },
                    kind: `measurement`,
                    stroke: N,
                    label: n.formatMessage(
                      {
                        id: `learningBlock.reorderPointAndSafetyStock.chart.leadTime.label`,
                        defaultMessage: `{leadTime, plural, one {# day lead time} other {# days lead time}}`,
                      },
                      { leadTime: a.leadTimeDays },
                    ),
                    labelStyle: `background_text`,
                    labelPlacement: `below`,
                  },
                ]),
          ],
          c = i
            ? void 0
            : [
                ...(a.safetyStock > 0
                  ? [
                      {
                        kind: `horizontalLineWithLabel`,
                        y: a.safetyStock / 4,
                        label: n.formatMessage({
                          id: `learningBlock.reorderPointAndSafetyStock.chart.safetyStock`,
                          defaultMessage: `Safety stock`,
                        }),
                        labelStyle: `background_text`,
                        anchor: `left`,
                        line: `none`,
                        offsetPx: -8,
                      },
                    ]
                  : []),
                {
                  kind: `horizontalLineWithLabel`,
                  y: a.reorderPoint,
                  label: n.formatMessage({
                    id: `learningBlock.reorderPointAndSafetyStock.chart.reorderPoint`,
                    defaultMessage: `Reorder point`,
                  }),
                  labelStyle: `background_text`,
                  line: `none`,
                  offsetPx: -8,
                },
              ],
          l = [
            {
              x: 0,
              y: a.initialInventory,
              appearance: {
                fill: M,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 1 : 1.5,
                radius: i ? 2.8 : 4,
              },
            },
            {
              x: a.orderDay,
              y: a.reorderPoint,
              ...(i
                ? {}
                : {
                    label: n.formatMessage(
                      {
                        id: `learningBlock.reorderPointAndSafetyStock.chart.orderEvent`,
                        defaultMessage: `Order {day}`,
                      },
                      { day: I(n, a.orderDay) },
                    ),
                    labelPosition: a.orderDay < 2.5 ? `right` : `left`,
                    labelStyle: `background_text`,
                  }),
              appearance: {
                fill: M,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 1 : 1.5,
                radius: i ? 2.8 : 4,
              },
            },
            {
              x: a.deliveryDay,
              y: a.safetyStock,
              ...(i
                ? {}
                : {
                    label: n.formatMessage(
                      {
                        id: `learningBlock.reorderPointAndSafetyStock.chart.deliveryEvent`,
                        defaultMessage: `Delivery {day}`,
                      },
                      { day: I(n, a.deliveryDay) },
                    ),
                    labelPosition: `above`,
                    labelStyle: `background_text`,
                  }),
              appearance: {
                fill: P,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 1 : 1.5,
                radius: i ? 2.8 : 4,
              },
            },
          ],
          u = n.formatMessage(
            {
              id: `learningBlock.reorderPointAndSafetyStock.chart.ariaLabel`,
              defaultMessage: `Inventory timeline with {initialInventory, plural, one {# unit} other {# units}} initially, demand of {demandRate, plural, one {# unit per day} other {# units per day}}, lead time of {leadTime, plural, one {# day} other {# days}}, safety stock of {safetyStock, plural, one {# unit} other {# units}}, and a reorder point of {reorderPoint, plural, one {# unit} other {# units}}.`,
            },
            {
              initialInventory: a.initialInventory,
              demandRate: a.demandRateUnitsPerDay,
              leadTime: a.leadTimeDays,
              safetyStock: a.safetyStock,
              reorderPoint: a.reorderPoint,
            },
          );
        return (0, O.jsx)(g, {
          className: i ? void 0 : `learning-block-wide-safe-bottom`,
          ...v(t),
          wideLayoutWidth: i ? void 0 : `full`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: k, yMin: 0, yMax: A },
            equalScale: !1,
            paddingUnits: 0,
          },
          polygons: o,
          segments: s,
          annotations: c,
          points: l,
          ariaLabel: u,
          showCoordinateTooltip: !1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.reorderPointAndSafetyStock.chart.axis.days`,
                defaultMessage: `Days`,
              }),
          yAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.reorderPointAndSafetyStock.chart.axis.units`,
                defaultMessage: `Units`,
              }),
        });
      }));
  }))();
}
W();
export {
  V as ReorderPointAndSafetyStockCaption,
  H as ReorderPointAndSafetyStockControls,
  U as ReorderPointAndSafetyStockVisualization,
};
//# sourceMappingURL=visualization-4617365e008c.js.map
