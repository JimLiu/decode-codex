import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, r as y, t as b } from "./button-a9047f567576.js";
import { r as x, t as S } from "./model-467b7dfbb450.js";
var C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (l(),
      o(),
      i(),
      y(),
      u(),
      m(),
      g(),
      x(),
      (C = s()),
      (w = t({
        width: {
          id: `learningBlock.twosComplement.width`,
          defaultMessage: `Width`,
        },
        value: {
          id: `learningBlock.twosComplement.value`,
          defaultMessage: `Integer`,
        },
        replay: {
          id: `learningBlock.twosComplement.replay`,
          defaultMessage: `Replay conversion`,
        },
        next: {
          id: `learningBlock.twosComplement.next`,
          defaultMessage: `Next step`,
        },
        width4: {
          id: `learningBlock.twosComplement.width4`,
          defaultMessage: `4-bit`,
        },
        width8: {
          id: `learningBlock.twosComplement.width8`,
          defaultMessage: `8-bit`,
        },
        width16: {
          id: `learningBlock.twosComplement.width16`,
          defaultMessage: `16-bit`,
        },
      })),
      (T = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (E = (e) =>
        `${e}`
          .split(``)
          .map((e) => `⁰¹²³⁴⁵⁶⁷⁸⁹`[Number(e)])
          .join(``)),
      (D = (e, t) => {
        let n = t.contributions.filter((e) => e !== 0);
        return n.length === 0
          ? T(e, 0)
          : n
              .map((t, n) =>
                n === 0
                  ? T(e, t)
                  : t < 0
                    ? `− ${T(e, Math.abs(t))}`
                    : `+ ${T(e, t)}`,
              )
              .join(` `);
      }),
      (O = (e) => {
        let t = e.contributions.filter((e) => e !== 0);
        if (t.length === 0) return `0=0`;
        if (e.width === 16 && t.length > 8) {
          let n = t[0] ?? 0,
            r = t.filter((e) => e > 0);
          if (
            r.every((e, t) => t === 0 || e * 2 === r[t - 1]) &&
            r.length > 1
          ) {
            let t = `${r[0]}+\\cdots+${r[r.length - 1]}`;
            return n < 0 ? `${n}+${t}=${e.value}` : `${t}=${e.value}`;
          }
          let i = r.reduce((e, t) => e + t, 0);
          return n < 0 ? `${n}+${i}=${e.value}` : `${i}=${e.value}`;
        }
        let n = t.map((e, t) =>
            t === 0 ? `${e}` : e < 0 ? `-${Math.abs(e)}` : `+${e}`,
          ),
          r = [],
          i = ``,
          a = e.width === 16 ? 20 : 30;
        return (
          n.forEach((e) => {
            if (i.length > 0 && i.length + e.length > a) {
              (r.push(i), (i = e));
              return;
            }
            i += e;
          }),
          r.push(`${i}=${e.value}`),
          r.length === 1
            ? (r[0] ?? `0=0`)
            : `\\begin{gathered}${r.join(`\\\\[-1pt]`)}\\end{gathered}`
        );
      }),
      (k = (e) =>
        Array.from({ length: e }, (t, n) =>
          e === 16 && n > 0 && n % 4 == 0
            ? `2px minmax(0, 1fr)`
            : `minmax(0, 1fr)`,
        ).join(` `)),
      (A = (e, t) => (e === 16 ? t + 1 + Math.floor(t / 4) : t + 1)),
      (j = ({ bits: e, width: t, emphasized: r = !1 }) =>
        (0, C.jsx)(`div`, {
          dir: `ltr`,
          className: `grid min-w-0 gap-px`,
          style: { gridTemplateColumns: k(t) },
          children: e.map((e, i) =>
            (0, C.jsx)(
              `div`,
              {
                style: { gridColumn: A(t, i) },
                className: n(
                  `flex min-w-0 items-center justify-center rounded-sm border text-xs font-semibold transition-colors duration-200 motion-reduce:transition-none`,
                  r ? `h-8 md:h-10` : `h-5 md:h-6`,
                  e === 1 && i === 0
                    ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-token-text-primary`
                    : e === 1
                      ? `border-[var(--learning-block-color-primary)] text-token-text-primary`
                      : `border-token-border-light text-token-text-tertiary`,
                ),
                children: e,
              },
              i,
            ),
          ),
        })),
      (M = ({ values: e, presentationMode: t }) => {
        "use forget";
        let i = a(),
          o = S(e),
          s = i.formatMessage(
            {
              id: `learningBlock.twosComplement.visualizationAria`,
              defaultMessage: `{width, number}-bit two's-complement pattern {pattern} represents {value}. The leading bit has weight {leading}. Active contributions are {sum}. The signed range is {min} to {max}.`,
            },
            {
              leading: T(i, o.weights[0] ?? 0),
              max: T(i, o.max),
              min: T(i, o.min),
              pattern: o.bits.join(``),
              sum: D(i, o),
              value: T(i, o.value),
              width: o.width,
            },
          );
        if (t === `thumbnail`) {
          let e = [o.bits[0] ?? 0, ...o.bits.slice(-3)];
          return (0, C.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center px-2`,
            role: `img`,
            "aria-label": s,
            children: (0, C.jsx)(`div`, {
              className: `grid w-full max-w-24 grid-cols-4 gap-0.5`,
              dir: `ltr`,
              children: e.map((e, t) =>
                (0, C.jsxs)(
                  `div`,
                  {
                    className: n(
                      `relative flex h-8 items-center justify-center rounded-sm border`,
                      t === 0
                        ? `border-2 border-[var(--learning-block-accent)]`
                        : e === 1
                          ? `border-[var(--learning-block-color-primary)]`
                          : `border-token-border-light`,
                    ),
                    children: [
                      t === 0
                        ? (0, C.jsx)(`span`, {
                            className: `absolute top-1 h-0.5 w-2 rounded-full bg-[var(--learning-block-accent)]`,
                          })
                        : null,
                      (0, C.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: n(
                          `mt-1 block h-3`,
                          e === 1
                            ? `w-0.5 rounded-full bg-[var(--learning-block-color-primary)]`
                            : `border-token-border-heavy w-2 rounded-full border`,
                        ),
                      }),
                    ],
                  },
                  t,
                ),
              ),
            }),
          });
        }
        let c =
          o.value < 0 && o.magnitudeBits && o.invertedBits
            ? [
                {
                  label: i.formatMessage({
                    id: `learningBlock.twosComplement.magnitude`,
                    defaultMessage: `Magnitude`,
                  }),
                  bits: o.magnitudeBits,
                  visible: !0,
                },
                {
                  label: i.formatMessage({
                    id: `learningBlock.twosComplement.invert`,
                    defaultMessage: `Invert bits`,
                  }),
                  bits: o.invertedBits,
                  visible: o.stage >= 1,
                },
                {
                  label: i.formatMessage({
                    id: `learningBlock.twosComplement.addOne`,
                    defaultMessage: `Add one`,
                  }),
                  bits: o.bits,
                  visible: o.stage >= 2,
                },
              ]
            : null;
        return (0, C.jsx)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
          role: `img`,
          "aria-label": s,
          children: (0, C.jsxs)(`div`, {
            className: n(
              `flex min-h-0 w-full flex-col gap-1.5 md:gap-2`,
              o.width === 4 ? `max-w-[34rem]` : `max-w-[42rem]`,
            ),
            children: [
              (0, C.jsxs)(`div`, {
                className: `flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs`,
                children: [
                  (0, C.jsx)(`span`, {
                    className: `text-token-text-primary font-semibold`,
                    children: (0, C.jsx)(r, {
                      id: `learningBlock.twosComplement.heading`,
                      defaultMessage: `{width, number}-bit signed integer`,
                      values: { width: o.width },
                    }),
                  }),
                  (0, C.jsx)(`span`, {
                    className: `text-token-text-secondary`,
                    children: (0, C.jsx)(r, {
                      id: `learningBlock.twosComplement.range`,
                      defaultMessage: `Range {min} to {max}`,
                      values: { min: T(i, o.min), max: T(i, o.max) },
                    }),
                  }),
                ],
              }),
              o.width === 16
                ? (0, C.jsx)(`div`, {
                    className: `text-token-text-secondary text-center text-xs md:hidden`,
                    children: (0, C.jsx)(r, {
                      id: `learningBlock.twosComplement.compactWeights`,
                      defaultMessage: `Weights: −2¹⁵ (MSB) · 2¹⁴ through 2⁰`,
                    }),
                  })
                : null,
              (0, C.jsx)(`div`, {
                dir: `ltr`,
                className: `grid min-w-0 gap-px`,
                style: { gridTemplateColumns: k(o.width) },
                children: o.weights.map((e, t) => {
                  let r = o.width - t - 1;
                  return (0, C.jsx)(
                    `div`,
                    {
                      style: { gridColumn: A(o.width, t) },
                      className: n(
                        `flex min-w-0 justify-center text-center text-xs font-semibold`,
                        o.width === 16 &&
                          `h-8 border-l border-token-border-light first:border-l-0 md:h-auto md:items-center md:border-l-0`,
                        o.width === 16 &&
                          (t % 2 == 0 ? `items-start` : `items-end`),
                        t === 0
                          ? `text-[var(--learning-block-accent)]`
                          : o.bits[t] === 1
                            ? `text-[var(--learning-block-color-primary)]`
                            : `text-token-text-tertiary`,
                      ),
                      children:
                        o.width === 16
                          ? (0, C.jsxs)(C.Fragment, {
                              children: [
                                (0, C.jsx)(`span`, {
                                  className: `md:hidden`,
                                  children: r,
                                }),
                                (0, C.jsx)(`span`, {
                                  className: `hidden md:inline`,
                                  children: `${t === 0 ? `−` : ``}2${E(r)}`,
                                }),
                              ],
                            })
                          : `${t === 0 ? `−` : ``}2${E(r)}`,
                    },
                    t,
                  );
                }),
              }),
              (0, C.jsx)(j, { bits: o.bits, width: o.width, emphasized: !0 }),
              c
                ? (0, C.jsx)(`div`, {
                    className: `flex flex-col gap-1 md:gap-1.5`,
                    children: c.map((e) =>
                      (0, C.jsxs)(
                        `div`,
                        {
                          className: `flex min-w-0 flex-col`,
                          children: [
                            (0, C.jsx)(`span`, {
                              className: `text-token-text-secondary text-xs`,
                              children: e.label,
                            }),
                            e.visible
                              ? (0, C.jsx)(j, { bits: e.bits, width: o.width })
                              : (0, C.jsx)(`div`, {
                                  className: `border-token-border-light h-5 rounded-sm border border-dashed`,
                                }),
                          ],
                        },
                        e.label,
                      ),
                    ),
                  })
                : null,
            ],
          }),
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = S(e),
          o = i.value < 0 && !i.isMostNegative,
          s = h([
            { value: 4, label: n.formatMessage(w.width4) },
            { value: 8, label: n.formatMessage(w.width8) },
            { value: 16, label: n.formatMessage(w.width16) },
          ]),
          l = (e) =>
            t(
              {
                bit_width: `${i.width}`,
                initial_value: i.value,
                stage: i.stage,
                ...e,
              },
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, C.jsxs)(f, {
          screenReaderContent: o
            ? (0, C.jsx)(r, {
                id: `learningBlock.twosComplement.controlsHelp`,
                defaultMessage: `Choose a bit width and signed integer, then advance or replay the magnitude, invert-bits, and add-one conversion.`,
              })
            : (0, C.jsx)(r, {
                id: `learningBlock.twosComplement.controlsHelpNoConversion`,
                defaultMessage: `Choose a bit width and signed integer to inspect its fixed-width encoding.`,
              }),
          children: [
            (0, C.jsx)(_, {
              inputs: [
                {
                  variable: n.formatMessage(w.width),
                  variableFormat: `text`,
                  min: 4,
                  max: 16,
                  step: 4,
                  value: i.width,
                  options: s,
                  ariaLabel: n.formatMessage(w.width),
                  onChange: (e) => {
                    let t = `${e}`,
                      n = S({
                        bit_width: t,
                        initial_value: i.value,
                        stage: i.stage,
                      });
                    l({ bit_width: t, initial_value: n.value, stage: 2 });
                  },
                },
                {
                  variable: n.formatMessage(w.value),
                  variableFormat: `text`,
                  min: i.min,
                  max: i.max,
                  step: 1,
                  value: i.value,
                  ariaLabel: n.formatMessage(w.value),
                  ariaValueText: T(n, i.value),
                  formatValueForInput: (e) =>
                    n.formatNumber(e, {
                      maximumFractionDigits: 0,
                      useGrouping: !1,
                    }),
                  onChange: (e) => l({ initial_value: e, stage: 2 }),
                },
              ],
            }),
            o
              ? (0, C.jsx)(v, {
                  columns: 1,
                  children: (0, C.jsx)(b, {
                    onClick: () =>
                      l({ stage: i.stage === 2 ? 0 : i.stage + 1 }),
                    children: n.formatMessage(
                      i.stage === 2 ? w.replay : w.next,
                    ),
                  }),
                })
              : null,
          ],
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = a(),
          n = S(e),
          r = n.value < 0 && !n.isMostNegative,
          i = r
            ? n.stage === 0
              ? t.formatMessage({
                  id: `learningBlock.twosComplement.captionMagnitudeTitle`,
                  defaultMessage: `Magnitude`,
                })
              : n.stage === 1
                ? t.formatMessage({
                    id: `learningBlock.twosComplement.captionInvertTitle`,
                    defaultMessage: `Invert bits`,
                  })
                : t.formatMessage({
                    id: `learningBlock.twosComplement.captionAddTitle`,
                    defaultMessage: `Add one`,
                  })
            : null,
          o = n.isMostNegative
            ? t.formatMessage(
                {
                  id: `learningBlock.twosComplement.captionMostNegative`,
                  defaultMessage: `+{magnitude} is outside this range, so {value} has no positive opposite at {width, plural, one {# bit} other {# bits}}`,
                },
                {
                  magnitude: T(t, Math.abs(n.min)),
                  value: T(t, n.value),
                  width: n.width,
                },
              )
            : r && n.stage === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.twosComplement.captionMagnitude`,
                    defaultMessage: `Write +{value} across {width, plural, one {# bit} other {# bits}}.`,
                  },
                  { value: T(t, Math.abs(n.value)), width: n.width },
                )
              : r && n.stage === 1
                ? t.formatMessage({
                    id: `learningBlock.twosComplement.captionInvert`,
                    defaultMessage: `Flip every bit; this is ones' complement.`,
                  })
                : r
                  ? t.formatMessage(
                      {
                        id: `learningBlock.twosComplement.captionAdd`,
                        defaultMessage: `The aligned result represents {value}.`,
                      },
                      { value: T(t, n.value) },
                    )
                  : null;
        return (0, C.jsxs)(p, {
          reserveLines: r || n.isMostNegative ? 3 : 1,
          children: [
            (0, C.jsx)(d, { content: O(n), format: `katex` }),
            i ? (0, C.jsx)(d, { content: i, variant: `title` }) : null,
            o ? (0, C.jsx)(d, { content: o }) : null,
          ],
        });
      }));
  }))();
}
F();
export {
  P as TwosComplementCaption,
  N as TwosComplementControls,
  M as TwosComplementVisualization,
};
//# sourceMappingURL=visualization-1bb4cccb671f.js.map
