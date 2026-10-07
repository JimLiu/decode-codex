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
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
  t as x,
} from "./model-848a1637af6a.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (l(),
      a(),
      (S = o()),
      r(),
      u(),
      m(),
      g(),
      (C = s()),
      (w = 7),
      (T = {
        "ones-ones": {
          fill: `color-mix(in srgb, var(--learning-block-color-primary) 14%, transparent)`,
          border: `var(--learning-block-color-primary)`,
        },
        "tens-ones": {
          fill: `color-mix(in srgb, var(--learning-block-color-primary) 14%, transparent)`,
          border: `var(--learning-block-color-primary)`,
        },
        "ones-tens": {
          fill: `color-mix(in srgb, var(--learning-block-color-secondary) 14%, transparent)`,
          border: `var(--learning-block-color-secondary)`,
        },
        "tens-tens": {
          fill: `color-mix(in srgb, var(--learning-block-color-secondary) 14%, transparent)`,
          border: `var(--learning-block-color-secondary)`,
        },
      }),
      (E = (e) => Math.round(e).toString()),
      (D = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (O = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 0,
          minimumIntegerDigits: 2,
          useGrouping: !1,
        })),
      (k = (e, t) => {
        switch (t) {
          case `ones-ones`:
            return e.formatMessage({
              id: `learningBlock.twoDigitMultiply.term.onesByOnes`,
              defaultMessage: `Ones × ones`,
            });
          case `tens-ones`:
            return e.formatMessage({
              id: `learningBlock.twoDigitMultiply.term.tensByOnes`,
              defaultMessage: `Tens × ones`,
            });
          case `ones-tens`:
            return e.formatMessage({
              id: `learningBlock.twoDigitMultiply.term.onesByTens`,
              defaultMessage: `Ones × tens`,
            });
          case `tens-tens`:
            return e.formatMessage({
              id: `learningBlock.twoDigitMultiply.term.tensByTens`,
              defaultMessage: `Tens × tens`,
            });
        }
      }),
      (A = (e, t) => {
        switch (t) {
          case 1:
            return k(e, `ones-ones`);
          case 2:
            return k(e, `tens-ones`);
          case 3:
            return k(e, `ones-tens`);
          case 4:
            return k(e, `tens-tens`);
          case 5:
            return e.formatMessage({
              id: `learningBlock.twoDigitMultiply.stage.addRows.title`,
              defaultMessage: `Add partial products`,
            });
          case 6:
            return e.formatMessage({
              id: `learningBlock.twoDigitMultiply.stage.answer.title`,
              defaultMessage: `Product`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.twoDigitMultiply.stage.start.title`,
              defaultMessage: `Break apart numbers`,
            });
        }
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = i(),
          r = _(e);
        return (0, C.jsx)(p, {
          children: (0, C.jsx)(d, {
            children: (0, C.jsx)(n, {
              id: `learningBlock.twoDigitMultiply.caption`,
              defaultMessage: `For {factor1} × {factor2}, add {onesPartial} + {tensPartial} to get {product}.`,
              values: {
                factor1: D(t, r.factor1),
                factor2: D(t, r.factor2),
                onesPartial: D(t, r.onesPartial),
                tensPartial: D(t, r.tensPartial),
                product: D(t, r.product),
              },
            }),
          }),
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = y(e),
          o = r.formatMessage({
            id: `learningBlock.twoDigitMultiply.controls.firstNumber`,
            defaultMessage: `First number`,
          }),
          s = r.formatMessage({
            id: `learningBlock.twoDigitMultiply.controls.secondNumber`,
            defaultMessage: `Second number`,
          }),
          l = r.formatMessage({
            id: `learningBlock.twoDigitMultiply.controls.lessonStep`,
            defaultMessage: `Lesson step`,
          }),
          u = r.formatMessage({
            id: `learningBlock.twoDigitMultiply.controls.lessonStepAria`,
            defaultMessage: `Multiplication lesson step`,
          }),
          d = (e, n) =>
            t(
              y({ ...a, [e]: n, lessonStep: b.min }),
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, C.jsx)(f, {
          screenReaderContent: (0, C.jsx)(n, {
            id: `learningBlock.twoDigitMultiply.controls`,
            defaultMessage: `Choose two numbers from 10 through 99. The lesson shows their standard multiplication steps and matching area-model parts.`,
          }),
          children: (0, C.jsx)(h, {
            inputs: [
              {
                variable: o,
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.twoDigitMultiply.controls.firstNumberAria`,
                  defaultMessage: `First two-digit factor`,
                }),
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.factor1,
                formatValueForInput: E,
                onChange: (e) => d(`factor1`, e),
              },
              {
                variable: s,
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.twoDigitMultiply.controls.secondNumberAria`,
                  defaultMessage: `Second two-digit factor`,
                }),
                min: v.min,
                max: v.max,
                step: v.step,
                value: a.factor2,
                formatValueForInput: E,
                onChange: (e) => d(`factor2`, e),
              },
              {
                variable: l,
                variableFormat: `text`,
                ariaLabel: u,
                ariaValueText: A(r, a.lessonStep - 1),
                min: b.min,
                max: b.max,
                step: b.step,
                sliderStyle: `stepped`,
                value: a.lessonStep,
                formatValueForInput: E,
                onChange: (e) =>
                  t(
                    y({ ...a, lessonStep: e }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({
        activeTerm: e,
        children: n,
        className: r,
        discovered: a,
        onActivate: o,
        onHover: s,
        term: c,
        variant: l,
      }) => {
        let u = i(),
          d = e === c.id,
          f = T[c.id],
          p = k(u, c.id),
          m = u.formatMessage(
            {
              id: `learningBlock.twoDigitMultiply.linkedTermAria`,
              defaultMessage: `{termName}: {left} times {right} equals {product}.`,
            },
            {
              termName: p,
              left: D(u, c.left),
              right: D(u, c.right),
              product: D(u, c.product),
            },
          );
        return (0, C.jsx)(`button`, {
          type: `button`,
          "aria-label": m,
          "aria-pressed": d,
          className: t(
            `relative min-w-0 cursor-pointer transition-[opacity,border-color,outline-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--learning-block-accent)] focus-visible:ring-offset-2`,
            a ? `opacity-100` : `opacity-30`,
            l === `area`
              ? `min-h-0 overflow-hidden rounded-lg border text-start`
              : `border-t-2 border-transparent text-center`,
            r,
          ),
          style:
            l === `area`
              ? {
                  background: a ? f.fill : `transparent`,
                  borderColor: f.border,
                  borderWidth: c.product === 0 ? 0 : void 0,
                  outline:
                    c.product === 0
                      ? `none`
                      : `1px solid ${d ? f.border : `transparent`}`,
                  outlineOffset: `1px`,
                }
              : { borderTopColor: d ? f.border : `transparent` },
          onClick: () => o(c),
          onFocus: () => s(c.id),
          onBlur: () => s(null),
          onPointerEnter: () => s(c.id),
          onPointerLeave: () => s(null),
          children: n,
        });
      }),
      (P = ({ analysis: e, stage: n }) => {
        let r = i(),
          a = Math.floor(((e.factor1Ones * e.factor2Ones) % 100) / 10),
          o = Math.floor(((e.factor1Ones * e.factor2TensDigit) % 100) / 10),
          s = n === 1 ? a : n === 3 ? o : void 0,
          c = n >= 2,
          l = n >= 4,
          u = n >= 5,
          d = n >= 6;
        return (0, C.jsx)(`div`, {
          className: `flex h-full min-w-0 items-center justify-center`,
          children: (0, C.jsxs)(`div`, {
            className: `relative w-[144px] text-lg tabular-nums`,
            dir: `ltr`,
            "aria-label": r.formatMessage(
              {
                id: `learningBlock.twoDigitMultiply.problemAria`,
                defaultMessage: `{factor1} times {factor2}`,
              },
              { factor1: D(r, e.factor1), factor2: D(r, e.factor2) },
            ),
            children: [
              s !== void 0 && s > 0
                ? (0, C.jsx)(`span`, {
                    className: `absolute -top-3 right-[30px] text-xs font-semibold`,
                    "aria-hidden": `true`,
                    children: s,
                  })
                : null,
              (0, C.jsx)(`div`, {
                className: `h-8 pe-2 text-end`,
                children: D(r, e.factor1),
              }),
              (0, C.jsxs)(`div`, {
                className: `border-token-border-heavy flex h-8 items-center border-b-2 pe-2`,
                children: [
                  (0, C.jsx)(`span`, { className: `text-lg`, children: `×` }),
                  (0, C.jsx)(`span`, {
                    className: `ms-auto`,
                    children: D(r, e.factor2),
                  }),
                ],
              }),
              (0, C.jsx)(`div`, {
                className: `h-8 pe-2 text-end transition-opacity`,
                style: { opacity: +(n >= 1) },
                children: c
                  ? D(r, e.onesPartial)
                  : n === 1
                    ? D(r, e.terms[0]?.product % 10)
                    : null,
              }),
              (0, C.jsxs)(`div`, {
                className: t(
                  `flex h-8 items-center pe-2 transition-[opacity,border-color]`,
                  n >= 3
                    ? `border-token-border-heavy border-b-2`
                    : `border-b-2 border-transparent`,
                ),
                style: { opacity: +(n >= 3) },
                children: [
                  (0, C.jsx)(`span`, {
                    className: t(
                      `w-6 shrink-0 text-start text-lg`,
                      u ? `visible` : `invisible`,
                    ),
                    children: `+`,
                  }),
                  (0, C.jsx)(`span`, {
                    className: `ms-auto text-end`,
                    children: l
                      ? D(r, e.tensPartial)
                      : n === 3
                        ? O(r, (e.terms[2]?.product ?? 0) % 100)
                        : null,
                  }),
                ],
              }),
              (0, C.jsx)(`div`, {
                className: `h-8 pe-2 text-end text-lg transition-opacity`,
                style: { opacity: +!!d },
                children: d ? D(r, e.product) : null,
              }),
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t, setValues: r }) => {
        "use forget";
        let a = i(),
          o = _(e),
          s = t === `thumbnail`,
          l = s ? 6 : o.lessonStep - 1,
          [u, d] = (0, S.useState)(null);
        (0, S.useEffect)(() => {
          s || d(null);
        }, [o.factor1, o.factor2, s]);
        let f = o.terms.find((e) => e.stage === l)?.id ?? null,
          p = u ?? f,
          m = A(a, l),
          h = a.formatMessage(
            {
              id: `learningBlock.twoDigitMultiply.visualization`,
              defaultMessage: `{factor1} times {factor2}. The partial products are {onesPartial} and {tensPartial}. The four area terms are {term1}, {term2}, {term3}, and {term4}. The answer is {product}.`,
            },
            {
              factor1: D(a, o.factor1),
              factor2: D(a, o.factor2),
              onesPartial: D(a, o.onesPartial),
              tensPartial: D(a, o.tensPartial),
              term1: D(a, o.terms[0]?.product ?? 0),
              term2: D(a, o.terms[1]?.product ?? 0),
              term3: D(a, o.terms[2]?.product ?? 0),
              term4: D(a, o.terms[3]?.product ?? 0),
              product: D(a, o.product),
            },
          );
        if (s)
          return (0, C.jsx)(`div`, {
            role: `img`,
            "aria-label": h,
            className: `grid h-full w-full place-items-center text-center`,
            children: (0, C.jsxs)(`div`, {
              dir: `ltr`,
              children: [
                (0, C.jsxs)(`div`, {
                  className: `text-lg tabular-nums`,
                  children: [D(a, o.factor1), ` ×`, ` `, D(a, o.factor2)],
                }),
                (0, C.jsx)(`div`, {
                  className: `bg-token-border-heavy my-2 h-px`,
                }),
                (0, C.jsx)(`div`, {
                  className: `text-lg tabular-nums`,
                  children: D(a, o.product),
                }),
              ],
            }),
          });
        let g = (e) => {
            (r(
              y({ ...o, lessonStep: e.stage + 1 }),
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            ),
              d(null));
          },
          v = (e) =>
            r(
              y({ ...o, lessonStep: e + 1 }),
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, C.jsxs)(`div`, {
          role: `group`,
          className: `flex h-full min-h-0 w-full flex-col p-6`,
          "aria-label": h,
          children: [
            (0, C.jsxs)(`div`, {
              className: `grid h-[200px] shrink-0 grid-cols-2 gap-4`,
              children: [
                (0, C.jsxs)(`section`, {
                  className: `flex min-w-0 flex-col items-center`,
                  children: [
                    (0, C.jsx)(`div`, {
                      className: `flex h-8 w-full items-start justify-center px-1 text-center`,
                      children: (0, C.jsx)(`div`, {
                        className: `max-w-full text-xs font-semibold text-balance break-words hyphens-auto`,
                        children: (0, C.jsx)(n, {
                          id: `learningBlock.twoDigitMultiply.standardMethod`,
                          defaultMessage: `Standard algorithm`,
                        }),
                      }),
                    }),
                    (0, C.jsx)(`div`, {
                      className: `mt-1 h-40 w-full`,
                      children: (0, C.jsx)(P, { analysis: o, stage: l }),
                    }),
                  ],
                }),
                (0, C.jsxs)(`section`, {
                  className: `flex min-w-0 flex-col items-center`,
                  children: [
                    (0, C.jsx)(`div`, {
                      className: `flex h-8 w-full flex-col items-center justify-start px-1 text-center`,
                      children: (0, C.jsx)(`div`, {
                        className: `max-w-full text-xs font-semibold text-balance break-words hyphens-auto`,
                        children: (0, C.jsx)(n, {
                          id: `learningBlock.twoDigitMultiply.areaModel`,
                          defaultMessage: `Area model`,
                        }),
                      }),
                    }),
                    (0, C.jsx)(`div`, {
                      className: `mt-1 grid h-40 w-full gap-2`,
                      dir: `ltr`,
                      style: {
                        gridTemplateColumns: `minmax(0, ${o.factor1TensValue}fr) minmax(0, ${o.factor1Ones}fr)`,
                        gridTemplateRows: `minmax(0, ${o.factor2TensValue}fr) minmax(0, ${o.factor2Ones}fr)`,
                      },
                      children: [o.terms[3], o.terms[2], o.terms[1], o.terms[0]]
                        .filter((e) => !!e)
                        .map((e) => {
                          let t =
                            e.left / o.factor1 >= 0.14 &&
                            e.right / o.factor2 >= 0.14;
                          return (0, C.jsx)(
                            N,
                            {
                              activeTerm: p,
                              discovered: l >= e.stage,
                              term: e,
                              onActivate: g,
                              onHover: d,
                              variant: `area`,
                              className: `flex flex-col items-center justify-center text-center`,
                              children: t
                                ? (0, C.jsx)(`span`, {
                                    className: `text-xs font-semibold tabular-nums`,
                                    children: D(a, e.product),
                                  })
                                : null,
                            },
                            e.id,
                          );
                        }),
                    }),
                  ],
                }),
              ],
            }),
            (0, C.jsx)(`section`, {
              className: `mt-2 h-20 shrink-0`,
              children: (0, C.jsx)(`div`, {
                className: `grid h-20 grid-cols-4 items-stretch gap-2`,
                dir: `ltr`,
                children: o.terms.map((e) =>
                  (0, C.jsxs)(
                    N,
                    {
                      activeTerm: p,
                      discovered: l >= e.stage,
                      term: e,
                      onActivate: g,
                      onHover: d,
                      variant: `row`,
                      className: `flex h-20 flex-col items-center justify-center px-1`,
                      children: [
                        (0, C.jsx)(`span`, {
                          className: `block max-w-full text-xs text-balance break-words hyphens-auto`,
                          dir: `auto`,
                          children: k(a, e.id),
                        }),
                        (0, C.jsxs)(`span`, {
                          className: `block max-w-full text-xs font-semibold tabular-nums`,
                          dir: `ltr`,
                          children: [
                            (0, C.jsxs)(`span`, {
                              className: `block`,
                              children: [D(a, e.left), `×`, D(a, e.right)],
                            }),
                            (0, C.jsxs)(`span`, {
                              className: `block`,
                              children: [`=`, D(a, e.product)],
                            }),
                          ],
                        }),
                      ],
                    },
                    e.id,
                  ),
                ),
              }),
            }),
            (0, C.jsx)(`div`, {
              className: `border-token-border-light shrink-0 border-t pt-2`,
              children: (0, C.jsxs)(`div`, {
                className: `flex h-16 items-center justify-between gap-3`,
                children: [
                  (0, C.jsx)(`button`, {
                    type: `button`,
                    "aria-label": a.formatMessage({
                      id: `learningBlock.twoDigitMultiply.previousStep`,
                      defaultMessage: `Previous multiplication step`,
                    }),
                    disabled: l === 0,
                    onClick: () => v(Math.max(0, l - 1)),
                    className: `border-token-border-light grid size-8 shrink-0 place-items-center rounded-full border text-lg disabled:opacity-30`,
                    children: `‹`,
                  }),
                  (0, C.jsxs)(`div`, {
                    className: `flex min-w-0 flex-1 flex-col items-center justify-center text-center`,
                    children: [
                      (0, C.jsx)(`div`, {
                        className: `max-w-full text-xs break-words hyphens-auto`,
                        children: a.formatMessage(
                          {
                            id: `learningBlock.twoDigitMultiply.stepCount`,
                            defaultMessage: `Step {step} of {stepCount}`,
                          },
                          { step: l + 1, stepCount: w },
                        ),
                      }),
                      (0, C.jsx)(`div`, {
                        className: `max-w-full text-xs font-semibold text-balance break-words hyphens-auto`,
                        children: m,
                      }),
                      (0, C.jsx)(`div`, {
                        className: `max-w-full text-xs text-balance break-words hyphens-auto`,
                        children: (0, C.jsx)(n, {
                          id: `learningBlock.twoDigitMultiply.interactionHint`,
                          defaultMessage: `Select a product or use the lesson step control`,
                        }),
                      }),
                    ],
                  }),
                  (0, C.jsx)(`button`, {
                    type: `button`,
                    "aria-label": a.formatMessage({
                      id: `learningBlock.twoDigitMultiply.nextStep`,
                      defaultMessage: `Next multiplication step`,
                    }),
                    disabled: l === 6,
                    onClick: () => v(Math.min(6, l + 1)),
                    className: `border-token-border-light grid size-8 shrink-0 place-items-center rounded-full border text-lg disabled:opacity-30`,
                    children: `›`,
                  }),
                ],
              }),
            }),
          ],
        });
      }));
  }))();
}
I();
export {
  j as TwoDigitMultiplyCaption,
  M as TwoDigitMultiplyControls,
  F as TwoDigitMultiplyVisualization,
};
//# sourceMappingURL=visualization-705a2abaab4c.js.map
