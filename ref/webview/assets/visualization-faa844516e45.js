import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as p, t as m } from "./learning-block-katex-c3eca68090f3.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-e76cabbd5aab.js";
var T, E;
function D() {
  return (D = e(() => {
    ((T = `_bitButton_1x1vn_1`), (E = { bitButton: T }));
  }))();
}
var O, k, A, j;
function M() {
  return (M = e(() => {
    (c(),
      a(),
      r(),
      l(),
      g(),
      p(),
      v(),
      D(),
      (O = o()),
      (k = ({ values: e }) => {
        let t = i(),
          n = S(e.initial_value);
        return (0, O.jsx)(f, {
          reserveLines: 2,
          children: (0, O.jsx)(u, {
            format: `katex`,
            children: y(n, (e) =>
              t.formatNumber(e, {
                maximumFractionDigits: 0,
                numberingSystem: `latn`,
                useGrouping: !1,
              }),
            ),
          }),
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        let r = i(),
          a = { initial_value: x(e.initial_value) };
        return (0, O.jsx)(d, {
          screenReaderContent: (0, O.jsx)(n, {
            id: `learningBlock.binaryPlaceValue.controlsDescription`,
            defaultMessage: `Change the decimal value or toggle any binary place in the chart.`,
          }),
          children: (0, O.jsx)(_, {
            inputs: [
              h(
                `initial_value`,
                {
                  min: w.min,
                  max: w.max,
                  step: 1,
                  variable: r.formatMessage({
                    id: `learningBlock.binaryPlaceValue.decimalValue`,
                    defaultMessage: `Decimal value`,
                  }),
                  variableFormat: `text`,
                },
                a,
                t,
                {
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.binaryPlaceValue.decimalValueAria`,
                    defaultMessage: `Decimal value from 0 to 255`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.binaryPlaceValue.decimalValueAriaValue`,
                      defaultMessage: `{value, number} in decimal`,
                    },
                    { value: a.initial_value },
                  ),
                  formatValueForInput: (e) =>
                    r.formatNumber(e, {
                      maximumFractionDigits: 0,
                      useGrouping: !1,
                    }),
                },
              ),
            ],
          }),
        });
      }),
      (j = ({ values: e, setValues: r, presentationMode: a = `standard` }) => {
        let o = i(),
          c = S(e.initial_value),
          l = a === `thumbnail`,
          u = (e) =>
            o.formatNumber(e, { maximumFractionDigits: 0, useGrouping: !1 }),
          d = o.formatList(c.activePlaces.map(u), { type: `conjunction` }),
          f = o.formatMessage(
            {
              id: `learningBlock.binaryPlaceValue.visualizationDescription`,
              defaultMessage: `Binary place-value chart. {binary} in binary equals {value, number} in decimal. Selected place values: {activeValues}.`,
            },
            {
              binary: c.binary.split(``).join(` `),
              value: c.value,
              activeValues:
                d ||
                o.formatMessage({
                  id: `learningBlock.binaryPlaceValue.noPlaces`,
                  defaultMessage: `none`,
                }),
            },
          );
        return l
          ? (0, O.jsx)(`div`, {
              role: `img`,
              "aria-label": f,
              className: `grid h-full w-full grid-cols-8 items-center gap-px p-2`,
              children: c.bits.map((e, n) =>
                (0, O.jsxs)(
                  `div`,
                  {
                    className: `flex h-full min-w-0 flex-col items-stretch justify-center gap-1`,
                    children: [
                      (0, O.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: `border-token-border-heavy bg-token-bg-tertiary h-2.5 w-full rounded-xs border`,
                      }),
                      (0, O.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: t(
                          `h-5 w-full rounded-xs border`,
                          e
                            ? `border-(--learning-block-accent) bg-(--learning-block-accent-surface)`
                            : `border-token-border-heavy bg-transparent`,
                        ),
                      }),
                      (0, O.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: t(
                          `h-1.5 w-full rounded-xs`,
                          e
                            ? `bg-(--learning-block-accent)`
                            : `bg-token-bg-tertiary`,
                        ),
                      }),
                    ],
                  },
                  b[n],
                ),
              ),
            })
          : (0, O.jsx)(`div`, {
              role: `group`,
              "aria-label": f,
              "data-learning-block-wide-width": `40rem`,
              className: t(
                `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
              ),
              children: (0, O.jsxs)(`div`, {
                className: `min-h-0 w-full`,
                children: [
                  (0, O.jsxs)(`div`, {
                    className: `mb-3 flex items-end justify-between gap-3 text-xs`,
                    children: [
                      (0, O.jsx)(`span`, {
                        className: `text-token-text-secondary font-semibold`,
                        children: (0, O.jsx)(n, {
                          id: `learningBlock.binaryPlaceValue.placeValues`,
                          defaultMessage: `Place value`,
                        }),
                      }),
                      (0, O.jsx)(`span`, {
                        className: `text-token-text-tertiary`,
                        children: (0, O.jsx)(n, {
                          id: `learningBlock.binaryPlaceValue.onesPlace`,
                          defaultMessage: `ones place →`,
                        }),
                      }),
                    ],
                  }),
                  (0, O.jsx)(`div`, {
                    className: `grid grid-cols-8 gap-1 sm:gap-2`,
                    children: b.map((e, n) => {
                      let i = c.bits[n],
                        a = b.length - n - 1;
                      return (0, O.jsxs)(
                        `div`,
                        {
                          className: `flex min-w-0 flex-col items-center gap-1`,
                          children: [
                            (0, O.jsx)(`span`, {
                              className: t(
                                `text-xs font-semibold`,
                                i
                                  ? `text-token-text-primary`
                                  : `text-token-text-secondary`,
                              ),
                              children: u(e),
                            }),
                            (0, O.jsx)(`span`, {
                              className: `text-token-text-tertiary text-xs`,
                              children: (0, O.jsx)(m, { latex: `2^{${a}}` }),
                            }),
                            (0, O.jsx)(`button`, {
                              type: `button`,
                              "aria-pressed": i === 1,
                              "aria-label": o.formatMessage(
                                {
                                  id: `learningBlock.binaryPlaceValue.toggleBit`,
                                  defaultMessage: `Toggle the {place, number} place, currently {bit, number}`,
                                },
                                { bit: i, place: e },
                              ),
                              onClick: () =>
                                r(
                                  (t) => ({
                                    ...t,
                                    initial_value: C(t.initial_value, e),
                                  }),
                                  s.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                                ),
                              className: t(
                                E.bitButton,
                                `flex h-11 w-full items-center justify-center rounded-lg border text-lg transition-colors motion-reduce:transition-none`,
                                i
                                  ? `border-(--learning-block-accent) bg-(--learning-block-accent-surface) font-semibold text-token-text-primary`
                                  : `border-token-border-light bg-token-bg-secondary text-token-text-secondary hover:border-token-border-heavy`,
                              ),
                              children: i,
                            }),
                            (0, O.jsx)(`span`, {
                              className: t(
                                `text-xs font-semibold`,
                                i
                                  ? `text-(--learning-block-accent)`
                                  : `text-token-text-tertiary`,
                              ),
                              children: i ? `+${u(e)}` : u(0),
                            }),
                          ],
                        },
                        e,
                      );
                    }),
                  }),
                ],
              }),
            });
      }));
  }))();
}
M();
export {
  k as BinaryPlaceValueCaption,
  A as BinaryPlaceValueControls,
  j as BinaryPlaceValueVisualization,
};
//# sourceMappingURL=visualization-faa844516e45.js.map
