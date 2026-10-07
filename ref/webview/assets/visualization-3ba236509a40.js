import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g, t as _ } from "./format-currency-eb8e6670acd3.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import { n as b, t as x } from "./type-f80006839631.js";
var S, C, w;
function T() {
  return (T = e(() => {
    (x(),
      (S = [
        { key: `housing`, quantity: 4, basePrice: 250 },
        { key: `food`, quantity: 20, basePrice: 30 },
        { key: `apparel`, quantity: 10, basePrice: 40 },
      ]),
      (C = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (w = (e) => {
        let t = b.parameters.earlier_cpi,
          n = b.parameters.later_cpi,
          r = C(e.earlier_cpi, t.min, t.max, t.defaultValue),
          i = C(e.later_cpi, n.min, n.max, n.defaultValue),
          a = Math.round(C(e.selected_category, 0, S.length - 1, 0)),
          o = ((i - r) / r) * 100,
          s = Math.min(-50, Math.floor(o)),
          c = Math.max(100, Math.ceil(o)),
          l =
            e.movement_override === null ? o : C(e.movement_override, s, c, o),
          u = S.reduce((e, t) => e + t.quantity * t.basePrice, 0),
          d = r / 100,
          f = i / 100,
          p = S.map((e, t) => {
            let n = e.quantity * e.basePrice,
              r = e.basePrice * d,
              i = n * d,
              o = t === a ? d * (1 + l / 100) : f,
              s = e.basePrice * o,
              c = n * o;
            return {
              key: e.key,
              quantity: e.quantity,
              basePrice: e.basePrice,
              baseCost: n,
              earlierPrice: r,
              earlierCost: i,
              laterPrice: s,
              laterCost: c,
              weightPercent: (n / u) * 100,
              movementPercent: ((s - r) / r) * 100,
            };
          }),
          m = p.reduce((e, t) => e + t.earlierCost, 0),
          h = p.reduce((e, t) => e + t.laterCost, 0),
          g = (h / u) * 100,
          _ = ((g - r) / r) * 100,
          v = u * f,
          y = d * (1 + c / 100);
        return {
          rows: p,
          baseTotal: u,
          earlierTotal: m,
          laterTotal: h,
          earlierCpi: r,
          laterCpi: g,
          inflationPercent: _,
          selectedCategory: a,
          selectedMovement: l,
          movementMin: s,
          movementMax: c,
          barMaxTotal: Math.max(
            m,
            ...S.map(({ quantity: e, basePrice: t }) => {
              let n = e * t;
              return v - n * f + n * y;
            }),
          ),
          comparisonInterval:
            e.comparison_interval === `one_month`
              ? `one_month`
              : `twelve_months`,
        };
      }));
  }))();
}
var E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    ((E = `_basketGrid_1pqfy_1`),
      (D = `_cellSeparator_1pqfy_5`),
      (O = `_itemHeader_1pqfy_14`),
      (k = `_rowLabel_1pqfy_18`),
      (A = `_totalLabel_1pqfy_19`),
      (j = `_quantityWeight_1pqfy_32`),
      (M = `_periodCell_1pqfy_37`),
      (N = {
        basketGrid: E,
        cellSeparator: D,
        itemHeader: O,
        rowLabel: k,
        totalLabel: A,
        quantityWeight: j,
        periodCell: M,
      }));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (i(),
      n(),
      o(),
      u(),
      p(),
      v(),
      h(),
      T(),
      P(),
      (F = a()),
      (I = d([
        { value: 0, label: `Housing` },
        { value: 1, label: `Food` },
        { value: 2, label: `Apparel` },
      ])),
      (L = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-companion)`,
      ]),
      (R = (e, t) => {
        let n = Math.round(t * 100) / 100;
        return _(e, n, {
          currencyCode: g(e),
          minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
          maximumFractionDigits: 2,
        });
      }),
      (z = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (B = (e, t, n = !1) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: 1,
          signDisplay: n ? `exceptZero` : `auto`,
        })),
      (V = (e, t) => {
        switch (e) {
          case `housing`:
            return t.formatMessage({
              id: `learningBlock.inflationCpiV7.housing`,
              defaultMessage: `Housing`,
            });
          case `food`:
            return t.formatMessage({
              id: `learningBlock.inflationCpiV7.food`,
              defaultMessage: `Food & beverages`,
            });
          case `apparel`:
            return t.formatMessage({
              id: `learningBlock.inflationCpiV7.apparel`,
              defaultMessage: `Apparel`,
            });
        }
      }),
      (H = (e, t) =>
        e === `food`
          ? t.formatMessage({
              id: `learningBlock.inflationCpiV7.foodCompact`,
              defaultMessage: `Food`,
            })
          : V(e, t)),
      (U = (e, t) =>
        e === `one_month`
          ? t.formatMessage({
              id: `learningBlock.inflationCpiV7.oneMonth`,
              defaultMessage: `1 month`,
            })
          : t.formatMessage({
              id: `learningBlock.inflationCpiV7.twelveMonths`,
              defaultMessage: `12 months`,
            })),
      (W = ({ values: e, setValues: t }) => {
        let n = r(),
          i = w(e),
          a = I.map((e, t) => ({ ...e, label: H(i.rows[t].key, n) }));
        return (0, F.jsx)(c, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.inflationCpiV7.controlHelp`,
            defaultMessage: `Choose a spending category, then change its later-period price movement to compare its effect on the basket and inflation.`,
          }),
          children: (0, F.jsx)(m, {
            inputs: [
              f(`selected_category`, { min: 0, max: 2, step: 1 }, e, t, {
                options: a,
                value: i.selectedCategory,
                variable: n.formatMessage({
                  id: `learningBlock.inflationCpiV7.categoryControl`,
                  defaultMessage: `Category`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.inflationCpiV7.categoryAria`,
                  defaultMessage: `Spending category`,
                }),
              }),
              f(
                `movement_override`,
                { min: i.movementMin, max: i.movementMax, step: 0.1 },
                e,
                t,
                {
                  value: i.selectedMovement,
                  variable: n.formatMessage({
                    id: `learningBlock.inflationCpiV7.movementControl`,
                    defaultMessage: `Price movement`,
                  }),
                  variableFormat: `text`,
                  unit: `%`,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.inflationCpiV7.movementAria`,
                    defaultMessage: `Later-period price movement`,
                  }),
                  ariaValueText: B(n, i.selectedMovement, !0),
                },
              ),
            ],
          }),
        });
      }),
      (G = ({ costs: e, total: n, maximum: r, thumbnail: i = !1 }) =>
        (0, F.jsx)(`div`, {
          className: t(
            `bg-token-bg-tertiary min-w-0 overflow-hidden rounded-full`,
            i ? `h-3 w-full shrink-0` : `h-3 flex-1`,
          ),
          children: (0, F.jsx)(`div`, {
            className: `flex h-full min-w-0 overflow-hidden rounded-full`,
            style: { width: `${Math.min(100, (n / r) * 100)}%` },
            children: e.map((e, t) =>
              (0, F.jsx)(
                `span`,
                {
                  className: `block h-full min-w-0 border-e`,
                  style: {
                    width: `${(e / n) * 100}%`,
                    backgroundColor: L[t],
                    borderColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  },
                },
                t,
              ),
            ),
          }),
        })),
      (K = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = w(e),
          o = U(a.comparisonInterval, i),
          s = i.formatMessage(
            {
              id: `learningBlock.inflationCpiV7.visualAria`,
              defaultMessage: `Fixed consumer basket. Base cost {baseCost} gives CPI 100. Earlier cost {earlierCost} gives CPI {earlierCpi}. Later cost {laterCost} gives CPI {laterCpi}, for {inflation} inflation over {interval}. {category} has a {weight} base-period weight and moves {movement}.`,
            },
            {
              baseCost: R(i, a.baseTotal),
              earlierCost: R(i, a.earlierTotal),
              earlierCpi: z(i, a.earlierCpi),
              laterCost: R(i, a.laterTotal),
              laterCpi: z(i, a.laterCpi),
              inflation: B(i, a.inflationPercent, !0),
              interval: o,
              category: V(a.rows[a.selectedCategory].key, i),
              weight: B(i, a.rows[a.selectedCategory].weightPercent),
              movement: B(i, a.selectedMovement, !0),
            },
          );
        if (n === `thumbnail`)
          return (0, F.jsxs)(`div`, {
            role: `img`,
            "aria-label": s,
            className: `flex h-full w-full flex-col justify-center gap-1.5 px-2 py-2`,
            children: [
              (0, F.jsx)(G, {
                costs: a.rows.map((e) => e.earlierCost),
                total: a.earlierTotal,
                maximum: a.barMaxTotal,
                thumbnail: !0,
              }),
              (0, F.jsx)(G, {
                costs: a.rows.map((e) => e.laterCost),
                total: a.laterTotal,
                maximum: a.barMaxTotal,
                thumbnail: !0,
              }),
            ],
          });
        let c = [
          i.formatMessage({
            id: `learningBlock.inflationCpiV7.baseHeader`,
            defaultMessage: `Base`,
          }),
          i.formatMessage({
            id: `learningBlock.inflationCpiV7.earlierHeader`,
            defaultMessage: `Early`,
          }),
          i.formatMessage({
            id: `learningBlock.inflationCpiV7.laterHeader`,
            defaultMessage: `Later`,
          }),
        ];
        return (0, F.jsx)(`div`, {
          role: `img`,
          "aria-label": s,
          "data-learning-block-wide-width": `full`,
          className: t(`text-token-text-primary w-full px-6 pb-6`),
          children: (0, F.jsxs)(`div`, {
            className: `mx-auto w-full max-w-xl`,
            children: [
              (0, F.jsxs)(`div`, {
                className: `mb-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs`,
                children: [
                  (0, F.jsx)(`span`, {
                    className: `font-semibold`,
                    children: i.formatMessage({
                      id: `learningBlock.inflationCpiV7.fixedBasket`,
                      defaultMessage: `Fixed basket`,
                    }),
                  }),
                  (0, F.jsx)(`span`, {
                    className: `text-token-text-secondary`,
                    children: o,
                  }),
                ],
              }),
              (0, F.jsx)(`div`, {
                className: `text-token-text-secondary mb-1 text-right text-xs`,
                children: i.formatMessage({
                  id: `learningBlock.inflationCpiV7.priceCostKey`,
                  defaultMessage: `Base CPI 100 · unit price / cost`,
                }),
              }),
              (0, F.jsxs)(`div`, {
                className: t(N.basketGrid, `grid items-stretch text-xs`),
                children: [
                  (0, F.jsx)(`div`, {
                    className: t(
                      N.itemHeader,
                      `text-token-text-secondary border-token-border-light border-b pb-1 font-semibold`,
                    ),
                    children: i.formatMessage({
                      id: `learningBlock.inflationCpiV7.itemHeader`,
                      defaultMessage: `Qty · wt.`,
                    }),
                  }),
                  c.map((e) =>
                    (0, F.jsx)(
                      `div`,
                      {
                        className: `text-token-text-secondary border-token-border-light min-w-0 border-b px-1 pb-1 text-right font-semibold break-words`,
                        children: e,
                      },
                      e,
                    ),
                  ),
                  a.rows.map((e, n) => {
                    let r = n === a.selectedCategory,
                      o = [
                        [e.basePrice, e.baseCost],
                        [e.earlierPrice, e.earlierCost],
                        [e.laterPrice, e.laterCost],
                      ];
                    return (0, F.jsxs)(
                      `div`,
                      {
                        className: `contents`,
                        children: [
                          (0, F.jsxs)(`div`, {
                            className: t(
                              N.rowLabel,
                              `border-token-border-light min-w-0 border-b py-1 pr-1`,
                              r && `bg-[var(--learning-block-accent-surface)]`,
                            ),
                            children: [
                              (0, F.jsxs)(`div`, {
                                className: `flex min-w-0 items-start gap-1 leading-4 font-semibold`,
                                children: [
                                  (0, F.jsx)(`span`, {
                                    "aria-hidden": `true`,
                                    className: `mt-1 block size-2 shrink-0 rounded-full`,
                                    style: { backgroundColor: L[n] },
                                  }),
                                  (0, F.jsx)(`span`, {
                                    className: `min-w-0 break-words`,
                                    children: H(e.key, i),
                                  }),
                                ],
                              }),
                              (0, F.jsx)(`div`, {
                                className: t(
                                  N.quantityWeight,
                                  `text-token-text-secondary pl-3 leading-4`,
                                ),
                                children: i.formatMessage(
                                  {
                                    id: `learningBlock.inflationCpiV7.quantityWeight`,
                                    defaultMessage: `×{quantity} · {weight}`,
                                  },
                                  {
                                    quantity: z(i, e.quantity),
                                    weight: B(i, e.weightPercent),
                                  },
                                ),
                              }),
                            ],
                          }),
                          o.map(([n, a], o) =>
                            (0, F.jsxs)(
                              `div`,
                              {
                                className: t(
                                  N.periodCell,
                                  `border-token-border-light min-w-0 border-b px-1 py-1 text-right leading-4`,
                                  r &&
                                    `bg-[var(--learning-block-accent-surface)]`,
                                ),
                                children: [
                                  (0, F.jsx)(`div`, {
                                    className: `text-token-text-secondary break-words`,
                                    children: R(i, n),
                                  }),
                                  (0, F.jsx)(`span`, {
                                    "aria-hidden": `true`,
                                    className: t(
                                      N.cellSeparator,
                                      `text-token-text-tertiary`,
                                    ),
                                    children: `/`,
                                  }),
                                  (0, F.jsx)(`div`, {
                                    className: `font-semibold break-words`,
                                    children: R(i, a),
                                  }),
                                ],
                              },
                              `${e.key}-${o}`,
                            ),
                          ),
                        ],
                      },
                      e.key,
                    );
                  }),
                  (0, F.jsx)(`div`, {
                    className: t(N.totalLabel, `pt-1 leading-4 font-semibold`),
                    children: i.formatMessage({
                      id: `learningBlock.inflationCpiV7.totalHeader`,
                      defaultMessage: `Total`,
                    }),
                  }),
                  [a.baseTotal, a.earlierTotal, a.laterTotal].map((e, t) =>
                    (0, F.jsx)(
                      `div`,
                      {
                        className: `min-w-0 px-1 pt-1 text-right leading-4 font-semibold break-words`,
                        children: R(i, e),
                      },
                      t,
                    ),
                  ),
                ],
              }),
              (0, F.jsx)(`div`, {
                className: `border-token-border-light mt-1 space-y-1 border-t pt-1`,
                children: [
                  {
                    label: c[1],
                    cpi: a.earlierCpi,
                    total: a.earlierTotal,
                    costs: a.rows.map((e) => e.earlierCost),
                  },
                  {
                    label: c[2],
                    cpi: a.laterCpi,
                    total: a.laterTotal,
                    costs: a.rows.map((e) => e.laterCost),
                  },
                ].map(({ label: e, cpi: t, total: n, costs: r }) =>
                  (0, F.jsxs)(
                    `div`,
                    {
                      className: `flex min-w-0 items-center gap-2`,
                      children: [
                        (0, F.jsxs)(`span`, {
                          className: `text-token-text-secondary w-28 shrink-0 text-xs leading-4 break-words`,
                          children: [e, ` · CPI `, z(i, t)],
                        }),
                        (0, F.jsx)(G, {
                          costs: r,
                          total: n,
                          maximum: a.barMaxTotal,
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
        });
      }),
      (q = ({ values: e }) => {
        let t = r(),
          n = w(e),
          i = y(z(t, n.laterTotal)),
          a = y(z(t, n.baseTotal)),
          o = y(z(t, n.laterCpi)),
          c = y(z(t, n.earlierCpi)),
          u = y(z(t, n.inflationPercent)),
          d = y(
            t.formatMessage({
              id: `learningBlock.inflationCpiV7.inflationFormula`,
              defaultMessage: `Inflation`,
            }),
          );
        return (0, F.jsxs)(l, {
          reserveLines: 2,
          children: [
            (0, F.jsx)(s, {
              format: `katex`,
              content: String.raw`\mathrm{CPI}_{l}=\frac{${i}}{${a}}\times100=${o}`,
            }),
            (0, F.jsx)(s, {
              format: `katex`,
              content: String.raw`${d}=\frac{${o}-${c}}{${c}}\times100=${u}\%`,
            }),
          ],
        });
      }));
  }))();
}
J();
export { q as Caption, W as Controls, K as Visualization };
//# sourceMappingURL=visualization-3ba236509a40.js.map
