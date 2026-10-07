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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { a as h, i as g, n as _, r as v } from "./model-dabd83a67c23.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      (y = i()),
      (b = 448),
      (x = 200),
      (S = 48),
      (C = 48),
      (w = 96),
      (T = 32),
      (E = 424),
      (D = 400),
      (O = 24),
      (k = 128),
      (A = 184),
      (j = (e, t) => D - (t - 1 - e) * S),
      (M = (e) =>
        e
          .replaceAll(`x^5`, `x⁵`)
          .replaceAll(`x^4`, `x⁴`)
          .replaceAll(`x^3`, `x³`)
          .replaceAll(`x^2`, `x²`)),
      (N = (e) => (e < 0 ? `(${v(e)})` : v(e))),
      (P = (e) => (e === 0 ? `` : e === 1 ? `x` : M(`x^${e}`))),
      (F = (e, t, n) => {
        switch (e.kind) {
          case `setup`:
            return n.formatMessage(
              {
                id: `learningBlock.syntheticDivision.setupInstruction`,
                defaultMessage: `The dividend coefficients are arranged in descending powers, including zeros for missing terms.`,
              },
              {},
            );
          case `bringDown`:
            return n.formatMessage(
              {
                id: `learningBlock.syntheticDivision.bringDownInstruction`,
                defaultMessage: `The first coefficient, {value}, is brought down.`,
              },
              { value: v(e.value) },
            );
          case `multiply`:
            return n.formatMessage(
              {
                id: `learningBlock.syntheticDivision.multiplyInstruction`,
                defaultMessage: `Multiplying {left} by {syntheticValue} gives {product}.`,
              },
              {
                left: v(e.left),
                syntheticValue: N(e.syntheticValue),
                product: v(e.product),
              },
            );
          case `add`:
            return n.formatMessage(
              {
                id: `learningBlock.syntheticDivision.addInstruction`,
                defaultMessage: `Adding {coefficient} and {product} gives {sum}.`,
              },
              {
                coefficient: v(e.coefficient),
                product: N(e.product),
                sum: v(e.sum),
              },
            );
          case `result`:
            return n.formatMessage(
              {
                id: `learningBlock.syntheticDivision.resultInstruction`,
                defaultMessage: `The quotient is {quotient}, with remainder {remainder}.`,
              },
              { quotient: M(t.quotientLabel), remainder: v(t.remainder) },
            );
        }
      }),
      (I = (e, t, n) =>
        n.formatMessage(
          {
            id: `learningBlock.syntheticDivision.stepAriaValue`,
            defaultMessage: `Step {step} of {total}. {instruction}`,
          },
          { step: e.currentStepNumber, total: e.totalSteps, instruction: t },
        )),
      (L = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = _(e);
        return (0, y.jsx)(u, {
          children: (0, y.jsx)(c, { children: F(n.currentStep, n, t) }),
        });
      }),
      (R = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = _(e),
          s = F(o.currentStep, o, i),
          c = i.formatMessage({
            id: `learningBlock.syntheticDivision.stepLabel`,
            defaultMessage: `Step`,
          });
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.syntheticDivision.controlsDescription`,
            defaultMessage: `Move the stepped slider to reveal each bring-down, multiply, and add operation in synthetic division.`,
          }),
          children: (0, y.jsx)(f, {
            inputs: [
              {
                variable: c,
                variableFormat: `text`,
                min: 1,
                max: o.totalSteps,
                step: 1,
                value: o.currentStepNumber,
                sliderStyle: `stepped`,
                formatValueForInput: (e) => String(Math.round(e)),
                ariaLabel: c,
                ariaValueText: I(o, s, i),
                onChange: (e) =>
                  n(
                    h({ ...o.safeValues, step: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (z = ({ x: e, y: t, width: n = 24 }) =>
        (0, y.jsx)(m, {
          from: { x: e - n / 2, y: t },
          to: { x: e + n / 2, y: t },
          variant: `solidAccent`,
        })),
      (B = ({ state: e, ariaLabel: t }) => {
        let n = e.dividendCoefficients.length,
          r = e.currentStepNumber - 1,
          i = e.currentStep,
          a = i.kind === `result`,
          o = i.kind === `multiply`;
        return (0, y.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${b} ${x}`,
          role: `img`,
          "aria-label": t,
          className: `h-full w-full max-w-[448px]`,
          "data-synthetic-division-board": !0,
          children: [
            o ? (0, y.jsx)(z, { x: C, y: 72 }) : null,
            (0, y.jsx)(`text`, {
              x: C,
              y: 60,
              textAnchor: `middle`,
              fill: o ? `var(--learning-block-accent)` : `var(--text-primary)`,
              className: `text-xs font-semibold`,
              children: v(e.syntheticValue),
            }),
            (0, y.jsxs)(`g`, {
              "data-synthetic-division-bracket": !0,
              children: [
                (0, y.jsx)(m, {
                  from: { x: w, y: T },
                  to: { x: w, y: k },
                  variant: `solidNeutral`,
                  opacity: 0.8,
                  strokeWidth: 1.5,
                }),
                (0, y.jsx)(m, {
                  from: { x: w, y: k },
                  to: { x: E, y: k },
                  variant: `solidNeutral`,
                  opacity: 0.8,
                  strokeWidth: 1.5,
                }),
              ],
            }),
            e.dividendCoefficients.map((t, r) => {
              let a = j(r, n),
                o = e.safeValues.dividendDegree - r,
                s =
                  (i.kind === `bringDown` && r === 0) ||
                  (i.kind === `add` && i.column === r);
              return (0, y.jsxs)(
                `g`,
                {
                  children: [
                    s ? (0, y.jsx)(z, { x: a, y: 72 }) : null,
                    (0, y.jsx)(`text`, {
                      x: a,
                      y: 60,
                      textAnchor: `middle`,
                      fill: s
                        ? `var(--learning-block-accent)`
                        : `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      children: v(t),
                    }),
                    (0, y.jsx)(`text`, {
                      x: a,
                      y: O,
                      textAnchor: `middle`,
                      fill: `var(--text-secondary)`,
                      className: `text-xs`,
                      children: P(o),
                    }),
                  ],
                },
                `coefficient-${o}`,
              );
            }),
            e.products.map((e, t) => {
              if (t === 0 || e == null || r < t * 2) return null;
              let a = j(t, n),
                o =
                  (i.kind === `multiply` || i.kind === `add`) && i.column === t;
              return (0, y.jsxs)(
                `g`,
                {
                  children: [
                    o ? (0, y.jsx)(z, { x: a, y: 120 }) : null,
                    (0, y.jsx)(`text`, {
                      x: a,
                      y: 108,
                      textAnchor: `middle`,
                      fill: o
                        ? `var(--learning-block-accent)`
                        : `var(--text-secondary)`,
                      className: `text-xs font-semibold`,
                      children: v(e),
                    }),
                  ],
                },
                `product-${t}`,
              );
            }),
            e.syntheticBottom.map((t, o) => {
              if (!(o === 0 ? r >= 1 : r >= o * 2 + 1)) return null;
              let s = j(o, n),
                c =
                  (i.kind === `bringDown` && o === 0) ||
                  (i.kind === `multiply` && i.column - 1 === o) ||
                  (i.kind === `add` && i.column === o),
                l = a && o === n - 1;
              return (0, y.jsxs)(
                `g`,
                {
                  children: [
                    c || l
                      ? (0, y.jsx)(z, { x: s, y: 176, width: l ? 32 : 24 })
                      : null,
                    (0, y.jsx)(`text`, {
                      x: s,
                      y: 164,
                      textAnchor: `middle`,
                      fill:
                        c || l
                          ? `var(--learning-block-accent)`
                          : `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      children: v(t),
                    }),
                    a
                      ? (0, y.jsx)(`text`, {
                          x: s,
                          y: A,
                          textAnchor: `middle`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          children:
                            o === n - 1
                              ? `R`
                              : P(e.safeValues.dividendDegree - 1 - o),
                        })
                      : null,
                  ],
                },
                `bottom-${o}`,
              );
            }),
          ],
        });
      }),
      (V = ({ state: e, ariaLabel: t }) => {
        let n = e.dividendCoefficients.length,
          r = (e) => 104 - (n - 1 - e) * 14;
        return (0, y.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 112 80`,
          role: `img`,
          "aria-label": t,
          className: `h-full w-full`,
          children: [
            (0, y.jsx)(`circle`, {
              cx: 12,
              cy: 22,
              r: 5,
              fill: `var(--learning-block-accent)`,
              opacity: 0.16,
            }),
            (0, y.jsx)(`text`, {
              x: 12,
              y: 25,
              textAnchor: `middle`,
              fill: `var(--text-primary, currentColor)`,
              className: `text-xs font-semibold`,
              children: v(e.syntheticValue),
            }),
            (0, y.jsxs)(`g`, {
              "data-synthetic-division-thumbnail-bracket": !0,
              children: [
                (0, y.jsx)(m, {
                  from: { x: 26, y: 10 },
                  to: { x: 26, y: 46 },
                  variant: `solidNeutral`,
                  strokeWidth: 1.4,
                }),
                (0, y.jsx)(m, {
                  from: { x: 26, y: 46 },
                  to: { x: 108, y: 46 },
                  variant: `solidNeutral`,
                  strokeWidth: 1.4,
                }),
              ],
            }),
            e.dividendCoefficients.map((e, t) =>
              (0, y.jsxs)(
                `g`,
                {
                  "data-synthetic-division-thumbnail-column": t,
                  children: [
                    (0, y.jsx)(`circle`, {
                      cx: r(t),
                      cy: 22,
                      r: 3.5,
                      fill: `var(--learning-block-accent)`,
                      opacity: 0.16,
                    }),
                    t > 0
                      ? (0, y.jsx)(`circle`, {
                          cx: r(t),
                          cy: 38,
                          r: 1.75,
                          fill: `var(--learning-block-accent)`,
                          opacity: 0.72,
                          "data-synthetic-division-thumbnail-product": !0,
                        })
                      : null,
                    (0, y.jsx)(`circle`, {
                      cx: r(t),
                      cy: 62,
                      r: t === n - 1 ? 5 : 3.5,
                      fill:
                        t === n - 1
                          ? `var(--learning-block-accent)`
                          : `var(--text-secondary)`,
                      opacity: t === n - 1 ? 0.16 : 0.12,
                    }),
                  ],
                },
                `thumbnail-shape-${t}`,
              ),
            ),
            e.dividendCoefficients.map((e, t) =>
              (0, y.jsx)(
                `text`,
                {
                  x: r(t),
                  y: 25,
                  textAnchor: `middle`,
                  fill: `var(--text-primary, currentColor)`,
                  className: `text-xs font-semibold`,
                  children: v(e),
                },
                `thumbnail-top-${t}`,
              ),
            ),
            e.syntheticBottom.map((e, t) =>
              (0, y.jsx)(
                `g`,
                {
                  children: (0, y.jsx)(`text`, {
                    x: r(t),
                    y: 65,
                    textAnchor: `middle`,
                    fill: `var(--text-primary, currentColor)`,
                    className: `text-xs font-semibold`,
                    children: v(e),
                  }),
                },
                `thumbnail-bottom-${t}`,
              ),
            ),
          ],
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = _(e),
          a = F(i.currentStep, i, n),
          o = t === `thumbnail`,
          s = i.currentStep.kind === `result`,
          c = n.formatMessage({
            id: `learningBlock.syntheticDivision.remainderLabel`,
            defaultMessage: `Remainder`,
          }),
          l = n.formatMessage({
            id: `learningBlock.syntheticDivision.quotientLabel`,
            defaultMessage: `Quotient`,
          }),
          u = s
            ? n.formatMessage(
                {
                  id: `learningBlock.syntheticDivision.finalVisualizationAriaLabel`,
                  defaultMessage: `Synthetic division of {dividend} by {divisor}. Step {step} of {total}. {instruction} Quotient {quotient}; remainder {remainder}.`,
                },
                {
                  dividend: i.dividendLabel,
                  divisor: i.divisorLabel,
                  step: i.currentStepNumber,
                  total: i.totalSteps,
                  instruction: a,
                  quotient: i.quotientLabel,
                  remainder: v(i.remainder),
                },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.syntheticDivision.progressVisualizationAriaLabel`,
                  defaultMessage: `Synthetic division of {dividend} by {divisor}. Step {step} of {total}. {instruction}`,
                },
                {
                  dividend: i.dividendLabel,
                  divisor: i.divisorLabel,
                  step: i.currentStepNumber,
                  total: i.totalSteps,
                  instruction: a,
                },
              );
        return o
          ? (0, y.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, y.jsx)(V, { state: i, ariaLabel: u }),
            })
          : (0, y.jsxs)(`div`, {
              className: `flex min-h-[264px] w-full min-w-0 flex-col items-center justify-center gap-2 p-6`,
              "data-synthetic-division-step": i.currentStep.kind,
              children: [
                (0, y.jsx)(`div`, {
                  className: `flex h-40 w-full shrink-0 items-center justify-center`,
                  "data-synthetic-division-board-region": !0,
                  children: (0, y.jsx)(B, { state: i, ariaLabel: u }),
                }),
                (0, y.jsx)(`div`, {
                  className: `flex min-h-6 w-full min-w-0 flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-xs leading-4`,
                  "data-synthetic-division-result": s ? `visible` : `reserved`,
                  "aria-hidden": !s,
                  children: s
                    ? (0, y.jsxs)(y.Fragment, {
                        children: [
                          (0, y.jsxs)(`span`, {
                            className: `inline-flex max-w-full min-w-0 flex-wrap items-baseline justify-center gap-x-1 text-center`,
                            "data-synthetic-division-result-item": `quotient`,
                            children: [
                              (0, y.jsx)(`span`, {
                                className: `text-token-text-secondary text-xs break-words`,
                                "data-synthetic-division-result-label": `quotient`,
                                children: l,
                              }),
                              (0, y.jsx)(`span`, {
                                className: `text-token-text-primary min-w-0 text-xs font-semibold break-words`,
                                children: M(i.quotientLabel),
                              }),
                            ],
                          }),
                          (0, y.jsxs)(`span`, {
                            className: `inline-flex max-w-full min-w-0 flex-wrap items-baseline justify-center gap-x-1 text-center`,
                            "data-synthetic-division-result-item": `remainder`,
                            children: [
                              (0, y.jsx)(`span`, {
                                className: `text-token-text-secondary text-xs break-words`,
                                "data-synthetic-division-result-label": `remainder`,
                                children: c,
                              }),
                              (0, y.jsx)(`span`, {
                                className: `text-token-text-primary min-w-0 text-xs font-semibold break-words`,
                                children: v(i.remainder),
                              }),
                            ],
                          }),
                        ],
                      })
                    : null,
                }),
              ],
            });
      }));
  }))();
}
U();
export {
  L as SyntheticDivisionCaption,
  R as SyntheticDivisionControls,
  H as SyntheticDivisionVisualization,
};
//# sourceMappingURL=visualization-99cea6d0cab1.js.map
