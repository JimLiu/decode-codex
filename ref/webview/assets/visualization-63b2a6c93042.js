import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as _,
  i as v,
  n as y,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { i as b, r as x, t as ee } from "./format-currency-eb8e6670acd3.js";
import { n as S, t as te } from "./type-796063db4408.js";
var C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (y(),
      te(),
      (C = S.parameters.unitsProduced),
      (w = S.parameters.unitsSold),
      (T = { baseMin: 400, baseMax: 1e3, step: 50 }),
      (E = { baseMin: 400, baseMax: 1e3, step: 50 }),
      (D = 4800),
      (O = (e, t) => Math.round(v(e, t))),
      (k = (e) => ({
        unitsProduced: O(e.unitsProduced, C),
        unitsSold: O(e.unitsSold, w),
      })),
      (A = (e) => {
        let t = k(e),
          n = t.unitsProduced - t.unitsSold,
          r = D / t.unitsProduced,
          i = n * r,
          a = n > 0 ? `increase` : n < 0 ? `decrease` : `equal`;
        return {
          ...t,
          inventoryChange: n,
          relation: a,
          fixedManufacturingOverheadRate: r,
          operatingIncomeDifference: i,
          absorptionFixedOverheadExpensed: D - i,
          variableFixedOverheadExpensed: D,
          fixedOverheadDeferred: Math.max(0, i),
          fixedOverheadReleased: Math.max(0, -i),
        };
      }));
  }))();
}
var M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      (M = r()),
      t(),
      y(),
      s(),
      p(),
      b(),
      d(),
      h(),
      j(),
      (N = i()),
      (P = 432),
      (F = 304),
      (I = 112),
      (L = 240),
      (R = 24),
      (z = 408),
      (B = 176),
      (V = R),
      (H = 232),
      (U = P / 2),
      (W = {
        absorption: `var(--learning-block-color-primary)`,
        variable: `var(--learning-block-color-companion)`,
        quantity: `var(--learning-block-accent)`,
        accent: `var(--learning-block-accent)`,
        text: `var(--text-primary)`,
        muted: `var(--text-secondary)`,
        guide: `light-dark(#000, #fff)`,
      }),
      (G = ({ children: e, maxWidth: t, ...n }) => {
        let r = (0, M.useRef)(null);
        return (
          (0, M.useLayoutEffect)(() => {
            let e = r.current;
            if (!e) return;
            let n = () => {
              (e.removeAttribute(`textLength`),
                e.getComputedTextLength() > t
                  ? (e.setAttribute(`textLength`, String(t)),
                    e.setAttribute(`lengthAdjust`, `spacingAndGlyphs`))
                  : (e.removeAttribute(`textLength`),
                    e.removeAttribute(`lengthAdjust`)));
            };
            n();
            let i = new MutationObserver(n);
            return (
              i.observe(e, { characterData: !0, childList: !0, subtree: !0 }),
              () => i.disconnect()
            );
          }, [e, t]),
          (0, N.jsx)(`text`, {
            ref: r,
            ...n,
            "data-fit-max-width": t,
            children: e,
          })
        );
      }),
      (K = (e, t) =>
        e.formatNumber(Math.abs(Math.round(t)), { maximumFractionDigits: 0 })),
      (q = (e, t, n = 0) =>
        ee(e, t, {
          currencyCode: x(e),
          minimumFractionDigits: n,
          maximumFractionDigits: n,
        })),
      (J = (e, t) =>
        e.relation === `increase`
          ? {
              status: t.formatMessage(
                {
                  id: `learningBlock.absorptionVariableCosting.inventoryIncreases`,
                  defaultMessage: `{symbol} Inventory change: +{unitsCount, plural, one {{units} unit} other {{units} units}}`,
                },
                {
                  unitsCount: Math.abs(Math.round(e.inventoryChange)),
                  symbol: `↑`,
                  units: K(t, e.inventoryChange),
                },
              ),
              incomeComparison: t.formatMessage(
                {
                  id: `learningBlock.absorptionVariableCosting.absorptionProfitHigher`,
                  defaultMessage: `Absorption income is {amount} higher.`,
                },
                { amount: q(t, e.operatingIncomeDifference) },
              ),
              color: `light-dark(var(--green-700), var(--green-300))`,
              assumption: null,
            }
          : e.relation === `decrease`
            ? {
                status: t.formatMessage(
                  {
                    id: `learningBlock.absorptionVariableCosting.inventoryDecreases`,
                    defaultMessage: `{symbol} Inventory change: −{unitsCount, plural, one {{units} unit} other {{units} units}}`,
                  },
                  {
                    unitsCount: Math.abs(Math.round(e.inventoryChange)),
                    symbol: `↓`,
                    units: K(t, e.inventoryChange),
                  },
                ),
                incomeComparison: t.formatMessage(
                  {
                    id: `learningBlock.absorptionVariableCosting.absorptionProfitLower`,
                    defaultMessage: `Absorption income is {amount} lower.`,
                  },
                  { amount: q(t, -e.operatingIncomeDifference) },
                ),
                color: `light-dark(var(--red-600), var(--red-300))`,
                assumption: t.formatMessage({
                  id: `learningBlock.absorptionVariableCosting.beginningInventoryUsed`,
                  defaultMessage: `Beginning inventory used`,
                }),
              }
            : {
                status: t.formatMessage(
                  {
                    id: `learningBlock.absorptionVariableCosting.inventoryUnchanged`,
                    defaultMessage: `{symbol} Inventory change: 0 units`,
                  },
                  { symbol: `=` },
                ),
                incomeComparison: t.formatMessage({
                  id: `learningBlock.absorptionVariableCosting.profitsEqual`,
                  defaultMessage: `Both methods report equal income.`,
                }),
                color: W.accent,
                assumption: null,
              }),
      (Y = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = A(e);
        return (0, N.jsx)(u, {
          children: (0, N.jsx)(c, { children: J(r, t).incomeComparison }),
        });
      }),
      (X = ({
        allowed: e,
        control: t,
        field: n,
        setValues: r,
        value: i,
        valuesVersion: o,
      }) =>
        _({
          allowed: e,
          control: t,
          onChange: (e) => {
            r(
              (t) => k({ ...t, [n]: e }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          },
          options: { maxFractionDigits: 0 },
          value: i,
          valuesVersion: o,
        })),
      (Z = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          a = X({
            allowed: C,
            control: T,
            field: `unitsProduced`,
            setValues: r,
            value: e.unitsProduced,
            valuesVersion: t,
          }),
          o = X({
            allowed: w,
            control: E,
            field: `unitsSold`,
            setValues: r,
            value: e.unitsSold,
            valuesVersion: t,
          }),
          s = f(i),
          c = i.formatMessage({
            id: `learningBlock.absorptionVariableCosting.units`,
            defaultMessage: `units`,
          });
        return (0, N.jsx)(l, {
          children: (0, N.jsx)(`div`, {
            children: (0, N.jsx)(m, {
              inputs: [
                {
                  variable: i.formatMessage({
                    id: `learningBlock.absorptionVariableCosting.unitsProduced`,
                    defaultMessage: `Units produced`,
                  }),
                  unit: c,
                  ...a.inputSelectorProps,
                  ...s,
                },
                {
                  variable: i.formatMessage({
                    id: `learningBlock.absorptionVariableCosting.unitsSold`,
                    defaultMessage: `Units sold`,
                  }),
                  unit: c,
                  ...o.inputSelectorProps,
                  ...s,
                },
              ],
            }),
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let r = n(),
          i = t === `thumbnail`,
          a = A(e),
          o = J(a, r),
          s = Math.max(T.baseMax, a.unitsProduced, a.unitsSold),
          c = (a.unitsProduced / s) * L,
          l = (a.unitsSold / s) * L,
          u = r.formatMessage({
            id: `learningBlock.absorptionVariableCosting.produced`,
            defaultMessage: `Produced`,
          }),
          d = r.formatMessage({
            id: `learningBlock.absorptionVariableCosting.sold`,
            defaultMessage: `Sold`,
          }),
          f = r.formatMessage({
            id: `learningBlock.absorptionVariableCosting.absorptionCosting`,
            defaultMessage: `Absorption costing`,
          }),
          p = r.formatMessage({
            id: `learningBlock.absorptionVariableCosting.variableCosting`,
            defaultMessage: `Variable costing`,
          }),
          m = r.formatMessage({
            id: `learningBlock.absorptionVariableCosting.fixedOverheadExpensed`,
            defaultMessage: `Fixed overhead expensed`,
          }),
          h =
            a.relation === `decrease`
              ? r.formatMessage({
                  id: `learningBlock.absorptionVariableCosting.fixedOverheadReleased`,
                  defaultMessage: `Fixed overhead released`,
                })
              : r.formatMessage({
                  id: `learningBlock.absorptionVariableCosting.fixedOverheadDeferred`,
                  defaultMessage: `Fixed overhead deferred`,
                }),
          _ = r.formatMessage(
            {
              id: `learningBlock.absorptionVariableCosting.fixedOverheadRate`,
              defaultMessage: `Fixed overhead rate: {rate} per unit`,
            },
            { rate: q(r, a.fixedManufacturingOverheadRate, 2) },
          ),
          v =
            a.relation === `increase`
              ? a.fixedOverheadDeferred
              : a.relation === `decrease`
                ? a.fixedOverheadReleased
                : 0,
          y = r.formatMessage(
            {
              id: `learningBlock.absorptionVariableCosting.visualizationDescription`,
              defaultMessage: `{producedCount, plural, one {{produced} unit is produced} other {{produced} units are produced}} and {soldCount, plural, one {{sold} unit is sold} other {{sold} units are sold}}. {inventoryStatus}. Fixed manufacturing overhead is {fixedOverhead}, or {rate} per produced unit. When sales exceed production, beginning inventory supplies the difference and carries the same fixed manufacturing overhead rate. Under absorption costing, fixed manufacturing overhead expensed is {absorptionExpense}; under variable costing, fixed manufacturing overhead expensed is {variableExpense}. {profitResult}`,
            },
            {
              produced: K(r, a.unitsProduced),
              producedCount: a.unitsProduced,
              sold: K(r, a.unitsSold),
              soldCount: a.unitsSold,
              inventoryStatus: o.status,
              fixedOverhead: q(r, D),
              rate: q(r, a.fixedManufacturingOverheadRate, 2),
              absorptionExpense: q(r, a.absorptionFixedOverheadExpensed),
              variableExpense: q(r, a.variableFixedOverheadExpensed),
              profitResult: o.incomeComparison,
            },
          );
        if (i) {
          let e = (a.unitsProduced / s) * 192,
            t = (a.unitsSold / s) * 192,
            n = Math.max(
              a.absorptionFixedOverheadExpensed,
              a.variableFixedOverheadExpensed,
              1,
            ),
            r = (a.absorptionFixedOverheadExpensed / n) * 120,
            i = (a.variableFixedOverheadExpensed / n) * 120;
          return (0, N.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center p-2`,
            children: (0, N.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 320 136`,
              role: `img`,
              "aria-label": y,
              className: `h-full max-h-none w-full max-w-none`,
              children: [
                (0, N.jsx)(g, {
                  from: { x: 64, y: 24 },
                  to: { x: 256, y: 24 },
                  variant: `guideDashed`,
                  dashArray: `none`,
                  color: W.guide,
                  opacity: 0.2,
                  strokeWidth: 8,
                }),
                (0, N.jsx)(g, {
                  from: { x: 64, y: 24 },
                  to: { x: 64 + e, y: 24 },
                  variant: `solidAccent`,
                  color: W.quantity,
                  strokeWidth: 8,
                }),
                (0, N.jsx)(g, {
                  from: { x: 64, y: 40 },
                  to: { x: 256, y: 40 },
                  variant: `guideDashed`,
                  dashArray: `none`,
                  color: W.guide,
                  opacity: 0.2,
                  strokeWidth: 8,
                }),
                (0, N.jsx)(g, {
                  from: { x: 64, y: 40 },
                  to: { x: 64 + t, y: 40 },
                  variant: `solidAccent`,
                  color: W.quantity,
                  strokeWidth: 8,
                }),
                (0, N.jsx)(g, {
                  from: { x: 24, y: 104 },
                  to: { x: 144, y: 104 },
                  variant: `guideDashed`,
                  dashArray: `none`,
                  color: W.guide,
                  opacity: 0.2,
                  strokeWidth: 10,
                }),
                (0, N.jsx)(g, {
                  from: { x: 24, y: 104 },
                  to: { x: 24 + r, y: 104 },
                  variant: `solidAccent`,
                  color: W.absorption,
                  strokeWidth: 10,
                }),
                (0, N.jsx)(g, {
                  from: { x: 176, y: 104 },
                  to: { x: 296, y: 104 },
                  variant: `guideDashed`,
                  dashArray: `none`,
                  color: W.guide,
                  opacity: 0.2,
                  strokeWidth: 10,
                }),
                (0, N.jsx)(g, {
                  from: { x: 176, y: 104 },
                  to: { x: 176 + i, y: 104 },
                  variant: `solidAccent`,
                  color: W.variable,
                  strokeWidth: 10,
                }),
              ],
            }),
          });
        }
        return (0, N.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-3 sm:p-4`,
          children: (0, N.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${P} ${F}`,
            role: `img`,
            "aria-label": y,
            className: `h-full max-h-[400px] w-full max-w-[480px]`,
            children: [
              (0, N.jsx)(G, {
                x: U,
                y: 28,
                textAnchor: `middle`,
                fill: o.color,
                className: `text-xs font-semibold`,
                maxWidth: 336,
                children: o.status,
              }),
              o.assumption &&
                (0, N.jsx)(G, {
                  x: U,
                  y: 44,
                  textAnchor: `middle`,
                  fill: W.muted,
                  className: `text-xs`,
                  maxWidth: 336,
                  children: o.assumption,
                }),
              (0, N.jsx)(G, {
                x: R,
                y: 64,
                dominantBaseline: `middle`,
                fill: W.text,
                className: `text-xs`,
                maxWidth: 72,
                children: u,
              }),
              (0, N.jsx)(g, {
                from: { x: I, y: 64 },
                to: { x: 352, y: 64 },
                variant: `guideDashed`,
                dashArray: `none`,
                color: W.guide,
                opacity: 0.2,
                strokeWidth: 8,
              }),
              (0, N.jsx)(g, {
                from: { x: I, y: 64 },
                to: { x: I + c, y: 64 },
                variant: `solidAccent`,
                color: W.quantity,
                strokeWidth: 8,
              }),
              (0, N.jsx)(G, {
                x: z,
                y: 64,
                textAnchor: `end`,
                dominantBaseline: `middle`,
                fill: W.text,
                className: `text-xs font-semibold`,
                maxWidth: 32,
                children: K(r, a.unitsProduced),
              }),
              (0, N.jsx)(G, {
                x: R,
                y: 88,
                dominantBaseline: `middle`,
                fill: W.text,
                className: `text-xs`,
                maxWidth: 72,
                children: d,
              }),
              (0, N.jsx)(g, {
                from: { x: I, y: 88 },
                to: { x: 352, y: 88 },
                variant: `guideDashed`,
                dashArray: `none`,
                color: W.guide,
                opacity: 0.2,
                strokeWidth: 8,
              }),
              (0, N.jsx)(g, {
                from: { x: I, y: 88 },
                to: { x: I + l, y: 88 },
                variant: `solidAccent`,
                color: W.quantity,
                strokeWidth: 8,
              }),
              (0, N.jsx)(G, {
                x: z,
                y: 88,
                textAnchor: `end`,
                dominantBaseline: `middle`,
                fill: W.text,
                className: `text-xs font-semibold`,
                maxWidth: 48,
                children: K(r, a.unitsSold),
              }),
              (0, N.jsx)(G, {
                x: U,
                y: 112,
                textAnchor: `middle`,
                fill: W.muted,
                className: `text-xs`,
                maxWidth: 336,
                children: _,
              }),
              (0, N.jsx)(g, {
                from: { x: V, y: 160 },
                to: { x: 40, y: 160 },
                variant: `solidAccent`,
                color: W.absorption,
                strokeWidth: 4,
              }),
              (0, N.jsx)(G, {
                x: 48,
                y: 160,
                dominantBaseline: `middle`,
                fill: W.text,
                className: `text-xs font-semibold`,
                maxWidth: 152,
                children: f,
              }),
              (0, N.jsx)(G, {
                x: V,
                y: 192,
                fill: W.muted,
                className: `text-xs`,
                maxWidth: B,
                children: m,
              }),
              (0, N.jsx)(G, {
                x: V,
                y: 216,
                fill: W.text,
                className: `text-xs font-semibold`,
                maxWidth: B,
                children: q(r, a.absorptionFixedOverheadExpensed),
              }),
              (0, N.jsx)(G, {
                x: V,
                y: 248,
                fill: W.muted,
                className: `text-xs`,
                maxWidth: B,
                children: h,
              }),
              (0, N.jsx)(G, {
                x: V,
                y: 272,
                fill: o.color,
                className: `text-xs font-semibold`,
                maxWidth: B,
                children: q(r, v),
              }),
              (0, N.jsx)(g, {
                from: { x: H, y: 160 },
                to: { x: 248, y: 160 },
                variant: `solidAccent`,
                color: W.variable,
                strokeWidth: 4,
              }),
              (0, N.jsx)(G, {
                x: 256,
                y: 160,
                dominantBaseline: `middle`,
                fill: W.text,
                className: `text-xs font-semibold`,
                maxWidth: 152,
                children: p,
              }),
              (0, N.jsx)(G, {
                x: H,
                y: 192,
                fill: W.muted,
                className: `text-xs`,
                maxWidth: B,
                children: m,
              }),
              (0, N.jsx)(G, {
                x: H,
                y: 216,
                fill: W.text,
                className: `text-xs font-semibold`,
                maxWidth: B,
                children: q(r, a.variableFixedOverheadExpensed),
              }),
              (0, N.jsx)(G, {
                x: H,
                y: 248,
                fill: W.muted,
                className: `text-xs`,
                maxWidth: B,
                children: h,
              }),
              (0, N.jsx)(G, {
                x: H,
                y: 272,
                fill: W.muted,
                className: `text-xs font-semibold`,
                maxWidth: B,
                children: q(r, 0),
              }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  Y as AbsorptionVariableCostingCaption,
  Z as AbsorptionVariableCostingControls,
  Q as AbsorptionVariableCostingVisualization,
};
//# sourceMappingURL=visualization-63b2a6c93042.js.map
