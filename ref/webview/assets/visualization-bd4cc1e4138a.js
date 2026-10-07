import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { i as m, r as h } from "./format-number-input-b026fe0339b2.js";
import { o as g, t as _ } from "./input-selector-0899bf1ff342.js";
import { i as v, t as y } from "./format-currency-eb8e6670acd3.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
} from "./model-8ce870eed550.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (l(),
      a(),
      (T = o()),
      r(),
      u(),
      g(),
      v(),
      m(),
      b(),
      (E = s()),
      (D = {
        jan: `var(--learning-block-color-primary)`,
        feb: `var(--orange-500)`,
        mar: `var(--green-500)`,
      }),
      (O = { width: 360, height: 136 }),
      (k = (e, t) => y(e, t, { maximumFractionDigits: 0 })),
      (A = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (j = (e, t) =>
        e.formatDate(new Date(Date.UTC(2025, t.purchaseMonth, t.purchaseDay)), {
          day: `numeric`,
          month: `short`,
          timeZone: `UTC`,
        })),
      (M = (e, t) =>
        t === `fifo`
          ? e.formatMessage({
              id: `learningBlock.fifoLifoCostFlow.fifo`,
              defaultMessage: `FIFO`,
            })
          : e.formatMessage({
              id: `learningBlock.fifoLifoCostFlow.lifo`,
              defaultMessage: `LIFO`,
            })),
      (N = (e) =>
        e.formatMessage({
          id: `learningBlock.fifoLifoCostFlow.cogs`,
          defaultMessage: `Cost of goods sold`,
        })),
      (P = { falling: `↘`, flat: `→`, rising: `↗` }),
      (F = (e, t) =>
        t === `rising`
          ? e.formatMessage({
              id: `learningBlock.fifoLifoCostFlow.risingTrend`,
              defaultMessage: `Rising`,
            })
          : t === `falling`
            ? e.formatMessage({
                id: `learningBlock.fifoLifoCostFlow.fallingTrend`,
                defaultMessage: `Falling`,
              })
            : e.formatMessage({
                id: `learningBlock.fifoLifoCostFlow.flatTrend`,
                defaultMessage: `Flat`,
              })),
      (I = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = x(e),
          r = {
            trend: F(t, n.values.priceTrend),
            sold: A(t, n.values.unitsSold),
            difference: k(t, Math.abs(n.cogsDifference)),
            cogs: k(t, n.fifo.cogs),
          },
          a =
            n.cogsDifference > 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.fifoLifoCostFlow.captionLifoHigher`,
                    defaultMessage: `{trend} unit costs with {sold} units sold put LIFO COGS {difference} above FIFO.`,
                  },
                  r,
                )
              : n.cogsDifference < 0
                ? t.formatMessage(
                    {
                      id: `learningBlock.fifoLifoCostFlow.captionLifoLower`,
                      defaultMessage: `{trend} unit costs with {sold} units sold put LIFO COGS {difference} below FIFO.`,
                    },
                    r,
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.fifoLifoCostFlow.captionEqual`,
                      defaultMessage: `{trend} unit costs with {sold} units sold give FIFO and LIFO equal COGS of {cogs}.`,
                    },
                    r,
                  );
        return (0, E.jsx)(p, { children: (0, E.jsx)(d, { children: a }) });
      }),
      (L = ({ intl: e, layers: t }) =>
        (0, E.jsx)(`div`, {
          className: `mt-4 grid grid-cols-3 gap-4`,
          children: t.map((t) =>
            (0, E.jsxs)(
              `div`,
              {
                className: `min-w-0`,
                children: [
                  (0, E.jsxs)(`div`, {
                    className: `flex min-w-0 items-start gap-2`,
                    children: [
                      (0, E.jsx)(`span`, {
                        "aria-hidden": !0,
                        className: `mt-1 size-2 shrink-0 rounded-full`,
                        style: { backgroundColor: D[t.id] },
                      }),
                      (0, E.jsx)(`span`, {
                        className: `min-w-0 text-xs font-semibold break-words`,
                        children: j(e, t),
                      }),
                    ],
                  }),
                  (0, E.jsx)(`div`, {
                    className: `mt-1 min-w-0 text-xs break-words`,
                    children: e.formatMessage(
                      {
                        id: `learningBlock.fifoLifoCostFlow.layerSummary`,
                        defaultMessage: `{quantity} units at {cost} each`,
                      },
                      { quantity: A(e, t.quantity), cost: k(e, t.unitCost) },
                    ),
                  }),
                ],
              },
              t.id,
            ),
          ),
        })),
      (R = ({ allocations: e, field: t, intl: n, label: r }) =>
        (0, E.jsxs)(`div`, {
          "data-allocation-lane": t,
          children: [
            (0, E.jsx)(`div`, {
              className: `mb-2 min-w-0 text-xs break-words`,
              children: r,
            }),
            (0, E.jsx)(`div`, {
              className: `grid min-h-12 grid-cols-3 gap-1`,
              children: e.map((e) => {
                let r = e[t],
                  i = (r / e.quantity) * 100,
                  a = j(n, e);
                return (0, E.jsxs)(
                  `div`,
                  {
                    className: `bg-token-bg-tertiary relative min-w-0 overflow-hidden rounded-md`,
                    "data-layer-segment": e.id,
                    title: n.formatMessage(
                      {
                        id: `learningBlock.fifoLifoCostFlow.allocationTooltip`,
                        defaultMessage: `{date}: {quantity} units at {cost} each`,
                      },
                      { date: a, quantity: A(n, r), cost: k(n, e.unitCost) },
                    ),
                    children: [
                      r > 0
                        ? (0, E.jsx)(`div`, {
                            "aria-hidden": !0,
                            className: `absolute inset-y-0 start-0 transition-[width] duration-200 motion-reduce:transition-none`,
                            style: {
                              backgroundColor: D[e.id],
                              opacity: 0.42,
                              width: `${i}%`,
                            },
                          })
                        : null,
                      (0, E.jsxs)(`div`, {
                        className: `relative flex min-h-12 min-w-0 flex-col items-center justify-center px-1 py-1 text-center`,
                        children: [
                          (0, E.jsx)(`span`, {
                            className: `text-xs font-semibold`,
                            children: A(n, r),
                          }),
                          (0, E.jsx)(`span`, {
                            className: `min-w-0 text-xs break-words`,
                            children: a,
                          }),
                        ],
                      }),
                    ],
                  },
                  e.id,
                );
              }),
            }),
          ],
        })),
      (z = ({ allocations: e, field: t, x: n, y: r }) => {
        let i = (140 - 3 * (e.length - 1)) / 3;
        return (0, E.jsx)(`g`, {
          "data-thumbnail-allocation": t,
          children: e.map((e, a) => {
            let o = n + a * (i + 3),
              s = (e[t] / e.quantity) * i;
            return (0, E.jsxs)(
              `g`,
              {
                children: [
                  (0, E.jsx)(`rect`, {
                    x: o,
                    y: r,
                    width: i,
                    height: 18,
                    rx: `3`,
                    fill: `var(--bg-tertiary)`,
                  }),
                  s > 0
                    ? (0, E.jsx)(`rect`, {
                        x: o,
                        y: r,
                        width: s,
                        height: 18,
                        rx: `3`,
                        fill: D[e.id],
                        opacity: `0.55`,
                      })
                    : null,
                ],
              },
              e.id,
            );
          }),
        });
      }),
      (B = ({ analysis: e, ariaLabel: t }) =>
        (0, E.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${O.width} ${O.height}`,
          role: `img`,
          "aria-label": t,
          className: `h-full max-h-none w-full max-w-none`,
          "data-fifo-lifo-thumbnail": !0,
          children: [
            e.layers.map((e, t) => {
              let n = 12 + t * 112;
              return (0, E.jsx)(
                `g`,
                {
                  "data-thumbnail-layer": e.id,
                  children: (0, E.jsx)(`rect`, {
                    x: n,
                    y: `8`,
                    width: `104`,
                    height: `24`,
                    rx: `6`,
                    fill: D[e.id],
                    opacity: `0.28`,
                  }),
                },
                e.id,
              );
            }),
            [e.fifo, e.lifo].map((e, t) => {
              let n = t === 0 ? 12 : 184;
              return (0, E.jsxs)(
                `g`,
                {
                  "data-thumbnail-method": e.method,
                  children: [
                    (0, E.jsx)(`rect`, {
                      x: n,
                      y: `40`,
                      width: `164`,
                      height: `88`,
                      rx: `8`,
                      fill: `var(--bg-secondary)`,
                    }),
                    (0, E.jsx)(z, {
                      allocations: e.allocations,
                      field: `cogsQuantity`,
                      x: n + 12,
                      y: 55,
                    }),
                    (0, E.jsx)(`line`, {
                      x1: n + 12,
                      x2: n + 152,
                      y1: `86`,
                      y2: `86`,
                      stroke: `var(--border-light)`,
                    }),
                    (0, E.jsx)(z, {
                      allocations: e.allocations,
                      field: `endingQuantity`,
                      x: n + 12,
                      y: 97,
                    }),
                  ],
                },
                e.method,
              );
            }),
          ],
        })),
      (V = ({ analysis: e, intl: r }) => {
        let i = e.method === `fifo`;
        return (0, E.jsxs)(`section`, {
          className: t(`min-w-0`, i ? `pb-6 sm:pb-0` : `pt-6 sm:pt-0`),
          "data-cost-flow-method": e.method,
          children: [
            (0, E.jsxs)(`div`, {
              children: [
                (0, E.jsx)(`h3`, {
                  className: `min-w-0 text-xs font-semibold break-words`,
                  children: M(r, e.method),
                }),
                (0, E.jsxs)(`div`, {
                  className: `mt-4 grid gap-2`,
                  "data-method-metrics": !0,
                  children: [
                    (0, E.jsxs)(`div`, {
                      className: `grid min-h-8 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2`,
                      children: [
                        (0, E.jsx)(`div`, {
                          className: `min-w-0 text-xs break-words`,
                          children: N(r),
                        }),
                        (0, E.jsx)(`div`, {
                          className: `text-xs font-semibold`,
                          children: k(r, e.cogs),
                        }),
                      ],
                    }),
                    (0, E.jsxs)(`div`, {
                      className: `grid min-h-8 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2`,
                      children: [
                        (0, E.jsx)(`div`, {
                          className: `min-w-0 text-xs break-words`,
                          children: (0, E.jsx)(n, {
                            id: `learningBlock.fifoLifoCostFlow.endingShort`,
                            defaultMessage: `Ending inventory`,
                          }),
                        }),
                        (0, E.jsx)(`div`, {
                          className: `text-xs font-semibold`,
                          children: k(r, e.endingInventory),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, E.jsxs)(`div`, {
              className: `mt-6 grid gap-4`,
              children: [
                (0, E.jsx)(R, {
                  allocations: e.allocations,
                  field: `cogsQuantity`,
                  intl: r,
                  label: r.formatMessage({
                    id: `learningBlock.fifoLifoCostFlow.costOfGoodsSold`,
                    defaultMessage: `Costs assigned to sales`,
                  }),
                }),
                (0, E.jsx)(R, {
                  allocations: e.allocations,
                  field: `endingQuantity`,
                  intl: r,
                  label: r.formatMessage({
                    id: `learningBlock.fifoLifoCostFlow.endingInventory`,
                    defaultMessage: `Costs left in inventory`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (H = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          r = C(e),
          a = (e) => {
            (0, T.startTransition)(() => {
              t(
                (t) => C({ ...t, ...e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          o = S.indexOf(r.priceTrend),
          s = h(n),
          l = n.formatMessage({
            id: `learningBlock.fifoLifoCostFlow.unitsSold`,
            defaultMessage: `Units sold`,
          }),
          u = n.formatMessage(
            {
              id: `learningBlock.fifoLifoCostFlow.unitsSoldValue`,
              defaultMessage: `{label} value`,
            },
            { label: l },
          ),
          d = n.formatMessage({
            id: `learningBlock.fifoLifoCostFlow.costTrend`,
            defaultMessage: `Unit cost trend`,
          });
        return (0, E.jsx)(f, {
          children: (0, E.jsxs)(`div`, {
            className: `mt-auto grid min-w-0 gap-4`,
            children: [
              (0, E.jsxs)(`div`, {
                className: `grid min-w-0 gap-2`,
                children: [
                  (0, E.jsx)(`div`, {
                    className: `min-w-0 break-words`,
                    "data-fifo-lifo-control-label": !0,
                    children: l,
                  }),
                  (0, E.jsx)(_, {
                    ariaLabel: u,
                    ...s,
                    max: w.max,
                    min: w.min,
                    step: w.step,
                    value: r.unitsSold,
                    variable: ` `,
                    variableFormat: `text`,
                    onChange: (e) => a({ unitsSold: e }),
                  }),
                ],
              }),
              (0, E.jsxs)(`div`, {
                className: `grid min-w-0 gap-2`,
                children: [
                  (0, E.jsx)(`div`, {
                    className: `min-w-0 break-words`,
                    "data-fifo-lifo-control-label": !0,
                    children: d,
                  }),
                  (0, E.jsx)(_, {
                    ariaLabel: d,
                    max: S.length - 1,
                    min: 0,
                    options: S.map((e, t) => ({
                      value: t,
                      label: P[e],
                      ariaLabel: F(n, e),
                    })),
                    step: 1,
                    value: Math.max(0, o),
                    variable: ` `,
                    variableFormat: `text`,
                    onChange: (e) =>
                      a({ priceTrend: S[Math.round(e)] ?? r.priceTrend }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          a = (0, T.useDeferredValue)(e),
          o = x(a),
          s = t === `thumbnail`,
          c = o.values.priceTrend,
          l = r.formatMessage(
            {
              id: `learningBlock.fifoLifoCostFlow.visualizationDescription`,
              defaultMessage: `{trend} purchase costs. {sold} of {available} units are sold. FIFO cost of goods sold is {fifoCogs} and ending inventory is {fifoEnding}. LIFO cost of goods sold is {lifoCogs} and ending inventory is {lifoEnding}.`,
            },
            {
              trend: F(r, c),
              sold: A(r, o.values.unitsSold),
              available: A(r, o.unitsAvailable),
              fifoCogs: k(r, o.fifo.cogs),
              fifoEnding: k(r, o.fifo.endingInventory),
              lifoCogs: k(r, o.lifo.cogs),
              lifoEnding: k(r, o.lifo.endingInventory),
            },
          );
        return s
          ? (0, E.jsx)(B, { analysis: o, ariaLabel: l })
          : (0, E.jsxs)(`div`, {
              "aria-label": l,
              className: `mx-auto w-full max-w-[720px] p-6 text-start`,
              "data-fifo-lifo-visualization": !0,
              role: `group`,
              children: [
                (0, E.jsxs)(`div`, {
                  className: `pb-6`,
                  "data-purchase-history": !0,
                  children: [
                    (0, E.jsx)(`div`, {
                      className: `flex items-end justify-between gap-6 max-sm:items-start`,
                      children: (0, E.jsx)(`div`, {
                        className: `w-full min-w-0`,
                        children: (0, E.jsx)(`div`, {
                          className: `min-w-0 text-center text-lg break-words`,
                          children: (0, E.jsx)(n, {
                            id: `learningBlock.fifoLifoCostFlow.purchaseLayers`,
                            defaultMessage: `Inventory cost layers`,
                          }),
                        }),
                      }),
                    }),
                    (0, E.jsx)(L, { intl: r, layers: o.layers }),
                  ],
                }),
                (0, E.jsxs)(`div`, {
                  className: `mt-6 grid grid-cols-1 sm:grid-cols-2 sm:gap-6`,
                  children: [
                    (0, E.jsx)(V, { analysis: o.fifo, intl: r }),
                    (0, E.jsx)(V, { analysis: o.lifo, intl: r }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
W();
export {
  I as FifoLifoCostFlowCaption,
  H as FifoLifoCostFlowControls,
  U as FifoLifoCostFlowVisualization,
};
//# sourceMappingURL=visualization-bd4cc1e4138a.js.map
