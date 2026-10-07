import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as ee,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, o as te, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as h,
  n as g,
  o as _,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  i as v,
  n as y,
  r as b,
  t as x,
} from "./format-currency-eb8e6670acd3.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import { n as ne, t as re } from "./interactive-chart-a6cd716b321f.js";
import { n as ie, t as ae } from "./math-block-graph-a434ba164e72.js";
import {
  a as oe,
  r as se,
  t as ce,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as le, r as w } from "./tokenize-math-block-92dba400da42.js";
import { n as T, t as ue } from "./null-throws-c7a886463bcb.js";
import { n as E, t as de } from "./type-ea02b25da175.js";
var D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  fe,
  X,
  Z,
  pe,
  Q,
  $,
  me,
  he,
  ge;
function _e() {
  return (_e = e(() => {
    (s(),
      (D = i()),
      n(),
      g(),
      p(),
      c(),
      le(),
      S(),
      v(),
      d(),
      ie(),
      oe(),
      ne(),
      ue(),
      de(),
      (O = a()),
      (k = { min: 100, max: 1e5, step: 100, defaultValue: 1e3 }),
      (A = { min: 0, max: 20, step: 0.1, defaultValue: 5 }),
      (j = { min: 0, max: 50, step: 1, defaultValue: 20 }),
      (M = E.parameters.amount),
      (N = E.parameters.ratePercent),
      (P = E.parameters.periods),
      (F = { baseMin: k.min, baseMax: k.max, step: k.step }),
      (I = { baseMin: A.min, baseMax: A.max, step: A.step }),
      (L = { baseMin: j.min, baseMax: j.max, step: j.step }),
      (R = 1e100),
      (z = Math.log(R)),
      (B = T(w(`y = a * (1 + r)^x`))),
      (V = T(w(`y = a * exp(r*x)`))),
      (H = T(w(`y = a * ((1 + r)^x - 1)/r`))),
      (U = T(w(`y = a * (1 - (1 + r)^(-x))/r`))),
      (W = T(w(`y = a * x`))),
      (G = (e, t, n) => Math.min(Math.max(e, t), n)),
      (K = (e, t) => (Number.isFinite(e) ? e : t)),
      (q = (e) => Math.round(e)),
      (J = (e, t, n = 2) =>
        e.formatNumber(t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (Y = (e, t) => x(e, t, { currencyCode: b(e) })),
      (fe = (e) =>
        e === `annuity_fv` || e === `annuity_pv` || e === `continuous`
          ? e
          : `lump_sum`),
      (X = (e) => ({
        mode: fe(e.mode),
        amount: G(K(e.amount, k.defaultValue), M.min, M.max),
        ratePercent: G(K(e.ratePercent, A.defaultValue), N.min, N.max),
        periods: q(G(K(e.periods, j.defaultValue), P.min, P.max)),
      })),
      (Z = (e) => {
        if (!Number.isFinite(e) || e > z) return null;
        let t = Math.exp(e);
        return Number.isFinite(t) ? t : null;
      }),
      (pe = (e) =>
        e === 0
          ? -1 / 0
          : e < 50
            ? Math.log(Math.expm1(e))
            : e + Math.log1p(-Math.exp(-e))),
      (Q = (e, t, n, r) => {
        if (r === 0) return e === `lump_sum` || e === `continuous` ? t : 0;
        if (n === 0) {
          let n = e === `lump_sum` || e === `continuous` ? t : t * r;
          return n <= R ? n : null;
        }
        if (e === `continuous`) return t === 0 ? 0 : Z(Math.log(t) + n * r);
        let i = r * Math.log1p(n);
        if (e === `annuity_fv`) return Z(Math.log(t) + pe(i) - Math.log(n));
        if (e === `annuity_pv`) {
          let e = (t * -Math.expm1(-i)) / Math.max(n, Number.MIN_VALUE);
          return Number.isFinite(e) && e <= R ? e : null;
        }
        return Z(Math.log(t) + i);
      }),
      ($ = (e) => {
        let t = X(e),
          n = t.ratePercent / 100,
          r = Q(t.mode, t.amount, n, t.periods);
        return {
          mode: t.mode,
          amount: t.amount,
          amountLabel:
            t.mode === `lump_sum` || t.mode === `continuous` ? `PV` : `PMT`,
          valueLabel: t.mode === `annuity_pv` ? `PV` : `FV`,
          ratePercent: t.ratePercent,
          rateDecimal: n,
          periods: t.periods,
          finalValue: r,
          graphRpn:
            t.mode === `continuous`
              ? V
              : t.mode === `annuity_fv`
                ? n === 0
                  ? W
                  : H
                : t.mode === `annuity_pv`
                  ? n === 0
                    ? W
                    : U
                  : B,
        };
      }),
      (me = ({ values: e }) => {
        let t = r(),
          n = $(X(e)),
          i =
            n.finalValue === null
              ? C(
                  t.formatMessage({
                    id: `learningBlock.compoundInterest.exceedsDisplayRange`,
                    defaultMessage: `exceeds display range`,
                  }),
                )
              : C(Y(t, n.finalValue)),
          a = J(t, n.amount, 0),
          o = J(t, n.rateDecimal, 3),
          s =
            n.rateDecimal === 0 &&
            (n.mode === `annuity_fv` || n.mode === `annuity_pv`)
              ? `${n.valueLabel}=PMT\\cdot n=${a}\\cdot${n.periods}=${i}`
              : n.mode === `continuous`
                ? `FV=PV\\,e^{rt}=${a}e^{${o}\\cdot${n.periods}}=${i}`
                : n.mode === `annuity_fv`
                  ? `FV=PMT\\frac{(1+r)^n-1}{r}=${a}\\frac{(1+${o})^{${n.periods}}-1}{${o}}=${i}`
                  : n.mode === `annuity_pv`
                    ? `PV=PMT\\frac{1-(1+r)^{-n}}{r}=${a}\\frac{1-(1+${o})^{-${n.periods}}}{${o}}=${i}`
                    : `FV=PV(1+r)^n=${a}(1+${o})^{${n.periods}}=${i}`,
          c =
            n.mode === `continuous`
              ? t.formatMessage({
                  id: `learningBlock.compoundInterest.symbolDefinitionsContinuous`,
                  defaultMessage: `PV = starting value; FV = future value; r = rate; t = time`,
                })
              : n.mode === `annuity_fv`
                ? t.formatMessage({
                    id: `learningBlock.compoundInterest.symbolDefinitionsAnnuityFutureValue`,
                    defaultMessage: `PMT = payment; FV = future value; r = rate; n = periods`,
                  })
                : n.mode === `annuity_pv`
                  ? t.formatMessage({
                      id: `learningBlock.compoundInterest.symbolDefinitionsAnnuityPresentValue`,
                      defaultMessage: `PMT = payment; PV = present value; r = rate; n = periods`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.compoundInterest.symbolDefinitionsLumpSum`,
                      defaultMessage: `PV = starting value; FV = future value; r = rate; n = periods`,
                    });
        return (0, O.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, O.jsx)(l, { content: s, format: `katex` }),
            (0, O.jsx)(l, { content: c, format: `text` }),
          ],
        });
      }),
      (he = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = f(a),
          c = X(e),
          l = c.mode,
          { inputSelectorProps: u, safeValue: d } = h({
            allowed: M,
            control: F,
            onChange: (e) =>
              i(
                { ...c, amount: e },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: c.amount,
            valuesVersion: n,
          }),
          { inputSelectorProps: te, safeValue: p } = h({
            allowed: N,
            control: I,
            onChange: (e) =>
              i(
                { ...c, ratePercent: e },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: c.ratePercent,
            valuesVersion: n,
          }),
          { inputSelectorProps: g, safeValue: _ } = h({
            allowed: P,
            control: L,
            onChange: (e) =>
              i(
                { ...c, periods: Math.round(e) },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: c.periods,
            valuesVersion: n,
          }),
          v = { mode: l, amount: d, ratePercent: p, periods: Math.round(_) },
          x = v.mode === `lump_sum` || v.mode === `continuous` ? `PV` : `PMT`;
        return (0, O.jsx)(ee, {
          screenReaderContent: (0, O.jsx)(O.Fragment, {
            children: (0, O.jsx)(t, {
              id: `learningBlock.compoundInterest.amountRateAndPeriodSlidersUpdateThe`,
              defaultMessage: `Amount, rate, and period sliders update the compound growth graph.`,
            }),
          }),
          children: (0, O.jsx)(m, {
            inputs: [
              {
                variable: `\\mathrm{${x}}`,
                variableFormat: `katex`,
                unit: y(a, b(a)),
                ...u,
                ...s,
              },
              { variable: `r`, unit: `%`, ...te, ...s, value: v.ratePercent },
              {
                variable: v.mode === `continuous` ? `t` : `n`,
                ...g,
                ...s,
                value: v.periods,
              },
            ],
          }),
        });
      }),
      (ge = ({ values: e, presentationMode: n, logEdit: i }) => {
        "use forget";
        let a = r(),
          s = n === `thumbnail`,
          c = X(e),
          { safeValue: l } = _({ allowed: M, control: F, value: c.amount }),
          { safeValue: ee } = _({
            allowed: N,
            control: I,
            value: c.ratePercent,
          }),
          { safeValue: u } = _({ allowed: P, control: L, value: c.periods }),
          d = $({
            mode: c.mode,
            amount: l,
            ratePercent: ee,
            periods: Math.round(u),
          }),
          f = a.formatMessage({
            id: `learningBlock.compoundInterest.exceedsDisplayRange`,
            defaultMessage: `exceeds display range`,
          }),
          p = (0, D.useMemo)(
            () => ({ a: d.amount, r: d.rateDecimal }),
            [d.amount, d.rateDecimal],
          ),
          m = (0, D.useMemo)(() => {
            if (d.finalValue === null) return null;
            let e = Math.max(d.periods, 1),
              t = Q(d.mode, d.amount, d.rateDecimal, 0),
              n = Q(d.mode, d.amount, d.rateDecimal, e);
            if (t === null || n === null) return null;
            let r =
                d.mode === `lump_sum` || d.mode === `continuous`
                  ? d.amount * 0.5
                  : 0,
              i = Math.max(t, n, d.finalValue, 0),
              a = i + (i > 0 ? i * 0.12 : 1);
            return { xDomain: [0, e], yDomain: [r, a] };
          }, [d.amount, d.finalValue, d.mode, d.periods, d.rateDecimal]),
          h = (0, D.useMemo)(
            () => (m ? ce(d.graphRpn, p, m, n) : null),
            [p, m, d.graphRpn, n],
          ),
          g = (0, D.useMemo)(
            () =>
              d.finalValue === null
                ? []
                : [
                    {
                      x: d.periods,
                      y: d.finalValue,
                      label: `${d.valueLabel} = ${Y(a, d.finalValue)}`,
                    },
                  ],
            [a, d.finalValue, d.periods, d.valueLabel],
          ),
          v = a.formatMessage(
            {
              id: `learningBlock.compoundInterest.compoundInterestGraphWithAmountlabelAmountRate`,
              defaultMessage: `Compound interest graph with {amountLabel} {amount}, rate {rateCount, plural, one {{rate} percent} other {{rate} percent}}, {periods, plural, one {# period} other {# periods}}, and {valueLabel} {finalValue}.`,
            },
            {
              rateCount: te(d.ratePercent, { maximumFractionDigits: 1 }),
              amountLabel: d.amountLabel,
              amount: Y(a, d.amount),
              rate: J(a, d.ratePercent, 1),
              periods: d.periods,
              valueLabel: d.valueLabel,
              finalValue: d.finalValue === null ? f : Y(a, d.finalValue),
            },
          );
        if (d.finalValue === null)
          return (0, O.jsx)(`div`, {
            role: `img`,
            "aria-label": v,
            className: `text-token-text-secondary flex h-full w-full items-center justify-center p-4 text-center text-sm`,
            children: (0, O.jsx)(t, {
              id: `learningBlock.compoundInterest.resultExceedsDisplayRange`,
              defaultMessage: `The result exceeds the graph's display range. Reduce the rate or number of periods to view the curve.`,
            }),
          });
        if (!h) return null;
        let x = se(n),
          S = a.formatMessage(
            d.mode === `continuous`
              ? {
                  id: `learningBlock.compoundInterest.timeAxis`,
                  defaultMessage: `Time (t)`,
                  description: `Horizontal-axis label for continuous compounding. Preserve the time symbol t.`,
                }
              : {
                  id: `learningBlock.compoundInterest.periodsAxis`,
                  defaultMessage: `Periods (n)`,
                  description: `Horizontal-axis label for discrete compounding and annuities. Preserve the period-count symbol n.`,
                },
          ),
          C = a.formatMessage(
            {
              id: `learningBlock.compoundInterest.valueAxis`,
              defaultMessage: `Value ({currency})`,
            },
            { currency: y(a, b(a)) },
          );
        return (0, O.jsx)(`div`, {
          className: `relative flex h-full w-full items-center justify-center`,
          children: s
            ? (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(ae, {
                    ...x,
                    viewport: h,
                    series: [
                      {
                        id: `compound-interest-growth-${d.mode}`,
                        paths: h.paths,
                        rpn: d.graphRpn,
                        constants: p,
                      },
                    ],
                    points: g,
                    showPointLabels: !0,
                    ariaLabel: v,
                  }),
                  (0, O.jsx)(`span`, {
                    "aria-hidden": `true`,
                    className: `text-token-text-secondary pointer-events-none absolute start-1.5 bottom-1 text-[9px] font-semibold`,
                    children: `PV`,
                  }),
                  (0, O.jsx)(`span`, {
                    "aria-hidden": `true`,
                    className: `text-token-text-primary pointer-events-none absolute end-1.5 top-1 text-[9px] font-semibold`,
                    children: d.valueLabel,
                  }),
                ],
              })
            : (0, O.jsxs)(`div`, {
                className: `grid h-full w-full grid-cols-[auto_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] gap-x-2 gap-y-1 ps-6 pb-6`,
                children: [
                  (0, O.jsx)(`span`, {
                    className: `text-token-text-secondary pointer-events-none rotate-180 self-center text-xs whitespace-nowrap [writing-mode:vertical-rl]`,
                    children: C,
                  }),
                  (0, O.jsx)(re, {
                    viewport: { xDomain: h.xDomain, yDomain: h.yDomain },
                    rpn: d.graphRpn,
                    constants: p,
                    points: g,
                    showPointLabels: !0,
                    ariaLabel: v,
                    onViewportPan: () =>
                      i?.(o.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
                    onViewportReset: () =>
                      i?.(o.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
                  }),
                  (0, O.jsx)(`span`, {
                    className: `text-token-text-secondary pointer-events-none col-start-2 text-center text-xs`,
                    children: S,
                  }),
                ],
              }),
        });
      }));
  }))();
}
_e();
export {
  me as CompoundInterestCaption,
  he as CompoundInterestControls,
  ge as CompoundInterestVisualization,
};
//# sourceMappingURL=visualization-0f83d29897f5.js.map
