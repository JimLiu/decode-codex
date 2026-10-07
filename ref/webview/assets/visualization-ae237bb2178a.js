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
import { i as v, r as y, t as b } from "./model-57f01654f1a3.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      g(),
      y(),
      (x = s()),
      (S = t({
        falseValue: {
          id: `learningBlock.booleanTruthTable.falseValue`,
          defaultMessage: `false`,
        },
        trueValue: {
          id: `learningBlock.booleanTruthTable.trueValue`,
          defaultMessage: `true`,
        },
        inputA: {
          id: `learningBlock.booleanTruthTable.inputA`,
          defaultMessage: `Input A`,
        },
        inputB: {
          id: `learningBlock.booleanTruthTable.inputB`,
          defaultMessage: `Input B`,
        },
        operator: {
          id: `learningBlock.booleanTruthTable.operator`,
          defaultMessage: `Operator`,
        },
        bitAriaLabel: {
          id: `learningBlock.booleanTruthTable.bitAriaLabel`,
          defaultMessage: `{bit}, {booleanName}`,
        },
        outputColumn: {
          id: `learningBlock.booleanTruthTable.outputColumn`,
          defaultMessage: `Output for {operator}`,
        },
        currentRow: {
          id: `learningBlock.booleanTruthTable.currentRow`,
          defaultMessage: `Current inputs`,
        },
        outputPattern: {
          id: `learningBlock.booleanTruthTable.outputPattern`,
          defaultMessage: `{operator} output column: {outputPattern}`,
        },
        tableAriaLabel: {
          id: `learningBlock.booleanTruthTable.tableAriaLabel`,
          defaultMessage: `Complete {operator} truth table. The row A equals {inputA}, B equals {inputB} matches the current inputs.`,
        },
        visualizationAriaLabel: {
          id: `learningBlock.booleanTruthTable.visualizationAriaLabel`,
          defaultMessage: `Two-input {operator} gate. Input A is {inputA}. Input B is {inputB}. Output Y is {output}. Row {inputABit}{inputBBit} is highlighted in the complete truth table. {rule}`,
        },
        andRule: {
          id: `learningBlock.booleanTruthTable.andRule`,
          defaultMessage: `AND outputs 1 only when both inputs are 1`,
        },
        orRule: {
          id: `learningBlock.booleanTruthTable.orRule`,
          defaultMessage: `OR outputs 1 when at least one input is 1`,
        },
        xorRule: {
          id: `learningBlock.booleanTruthTable.xorRule`,
          defaultMessage: `XOR outputs 1 when exactly one input is 1`,
        },
        xnorRule: {
          id: `learningBlock.booleanTruthTable.xnorRule`,
          defaultMessage: `XNOR outputs 1 when the inputs match`,
        },
      })),
      (C = h([
        { value: 0, label: `0` },
        { value: 1, label: `1` },
      ])),
      (w = h(b.map((e, t) => ({ value: t, label: e })))),
      (T = (e, t) => t.formatMessage(e === 1 ? S.trueValue : S.falseValue)),
      (E = (e, t) =>
        t.formatMessage(S.bitAriaLabel, { bit: e, booleanName: T(e, t) })),
      (D = (e, t) => {
        switch (e) {
          case `AND`:
            return t.formatMessage(S.andRule);
          case `OR`:
            return t.formatMessage(S.orRule);
          case `XOR`:
            return t.formatMessage(S.xorRule);
          case `XNOR`:
            return t.formatMessage(S.xnorRule);
        }
      }),
      (O = ({ values: e }) => {
        "use forget";
        let t = a(),
          n = v(e);
        return (0, x.jsx)(p, {
          children: (0, x.jsx)(d, { content: D(n.operator, t) }),
        });
      }),
      (k = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = v(e),
          o = n.formatMessage(S.inputA),
          s = n.formatMessage(S.inputB),
          l = n.formatMessage(S.operator),
          u = (e) => {
            t(
              {
                inputA: i.inputA,
                inputB: i.inputB,
                operator: i.operator,
                ...e,
              },
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, x.jsx)(f, {
          screenReaderContent: (0, x.jsx)(r, {
            id: `learningBlock.booleanTruthTable.controlsDescription`,
            defaultMessage: `Choose binary values for inputs A and B, then choose AND, inclusive OR, XOR, or XNOR. The gate output and highlighted truth-table row update together.`,
          }),
          children: (0, x.jsx)(_, {
            inputs: [
              {
                variable: `A`,
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: i.inputABit,
                options: C,
                ariaLabel: o,
                ariaValueText: E(i.inputABit, n),
                onChange: (e) => u({ inputA: e === 1 }),
              },
              {
                variable: `B`,
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: i.inputBBit,
                options: C,
                ariaLabel: s,
                ariaValueText: E(i.inputBBit, n),
                onChange: (e) => u({ inputB: e === 1 }),
              },
              {
                min: 0,
                max: b.length - 1,
                step: 1,
                value: b.indexOf(i.operator),
                options: w,
                ariaLabel: l,
                ariaValueText: i.operator,
                onChange: (e) => {
                  let t = b[e];
                  t && u({ operator: t });
                },
              },
            ],
          }),
        });
      }),
      (A = ({ bit: e, label: t, kind: r }) =>
        (0, x.jsxs)(`div`, {
          className: n(
            `flex h-11 w-full min-w-0 items-center justify-center gap-2 rounded-lg border bg-[var(--bg-secondary)] px-1 transition-colors duration-200 motion-reduce:transition-none`,
            r === `output`
              ? `border-[var(--learning-block-accent)]`
              : e === 1
                ? `border-[var(--learning-block-color-primary)]`
                : `border-[var(--border-light)]`,
          ),
          "data-signal-value": t,
          children: [
            (0, x.jsx)(`span`, {
              className: `text-token-text-secondary text-xs font-semibold`,
              children: t,
            }),
            (0, x.jsx)(`span`, {
              className: n(
                `text-lg font-semibold`,
                r === `output`
                  ? `text-[var(--learning-block-accent)]`
                  : e === 1
                    ? `text-[var(--learning-block-color-primary)]`
                    : `text-token-text-secondary`,
              ),
              children: e,
            }),
          ],
        })),
      (j = ({ active: e, output: t = !1 }) =>
        (0, x.jsx)(`div`, {
          "data-signal": e ? `1` : `0`,
          className: `-mx-px h-0.5 w-[calc(100%+2px)] transition-colors duration-200 motion-reduce:transition-none`,
          style: {
            backgroundColor: e
              ? t
                ? `var(--learning-block-accent)`
                : `var(--learning-block-color-primary)`
              : `var(--border-heavy)`,
          },
        })),
      (M = ({ active: e, input: t }) =>
        (0, x.jsx)(`div`, {
          className: `flex h-11 items-center`,
          "data-input-wire": t,
          children: (0, x.jsx)(j, { active: e }),
        })),
      (N = ({
        operator: e,
        inputA: t,
        inputB: r,
        output: i,
        compact: a = !1,
      }) => {
        let o = e === `AND`,
          s = e === `XOR` || e === `XNOR`,
          c = e === `XNOR`,
          l = o
            ? `M 12 8 H 46 A 34 28 0 0 1 46 64 H 12 Z`
            : `M 14 8 Q 36 36 14 64 Q 51 59 82 36 Q 51 13 14 8 Z`,
          u = o ? 14 : 22,
          d = c ? 93 : 81,
          f = (e) =>
            e === 1
              ? `var(--learning-block-color-primary)`
              : `var(--border-heavy)`;
        return (0, x.jsxs)(`div`, {
          className: n(`relative w-full`, a ? `h-7` : `h-[88px]`),
          children: [
            (0, x.jsxs)(`svg`, {
              "aria-hidden": `true`,
              "data-gate-shape": e.toLowerCase(),
              viewBox: `0 0 96 72`,
              className: `block h-full w-full`,
              children: [
                (0, x.jsx)(`path`, {
                  d: `M 0 23 H ` + u,
                  fill: `none`,
                  stroke: f(t),
                  strokeWidth: `2`,
                }),
                (0, x.jsx)(`path`, {
                  d: `M 0 49 H ` + u,
                  fill: `none`,
                  stroke: f(r),
                  strokeWidth: `2`,
                }),
                (0, x.jsx)(`path`, {
                  d: `M ` + d + ` 36 H 96`,
                  fill: `none`,
                  stroke:
                    i === 1
                      ? `var(--learning-block-accent)`
                      : `var(--border-heavy)`,
                  strokeWidth: `2`,
                }),
                (0, x.jsx)(`path`, {
                  d: l,
                  fill: `var(--bg-secondary)`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeLinejoin: `round`,
                  strokeWidth: a ? 3.5 : 3,
                }),
                s
                  ? (0, x.jsx)(`path`, {
                      d: `M 7 8 Q 29 36 7 64`,
                      fill: `none`,
                      stroke: `var(--learning-block-color-primary)`,
                      strokeLinecap: `round`,
                      strokeWidth: a ? 3.5 : 3,
                    })
                  : null,
                c
                  ? (0, x.jsx)(`circle`, {
                      cx: `88`,
                      cy: `36`,
                      r: `5`,
                      fill: `var(--bg-secondary)`,
                      stroke: `var(--learning-block-color-primary)`,
                      strokeWidth: a ? 3.5 : 3,
                    })
                  : null,
              ],
            }),
            a
              ? null
              : (0, x.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `text-token-text-primary pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-semibold`,
                  children: e,
                }),
          ],
        });
      }),
      (P = ({ state: e }) =>
        (0, x.jsxs)(`div`, {
          "aria-hidden": `true`,
          "data-current-row": `${e.inputABit}${e.inputBBit}`,
          "data-output-pattern": e.outputPattern,
          className: `grid h-full min-h-0 w-full grid-cols-[64px_minmax(14px,1fr)_96px_minmax(14px,1fr)_64px] grid-rows-2 items-center`,
          children: [
            (0, x.jsx)(`div`, {
              className: `row-start-1 self-end pb-1`,
              "data-input-a": e.inputABit,
              children: (0, x.jsx)(A, {
                bit: e.inputABit,
                label: `A`,
                kind: `input`,
              }),
            }),
            (0, x.jsx)(`div`, {
              className: `col-start-2 row-start-1 self-end pb-1`,
              children: (0, x.jsx)(M, {
                active: e.inputABit === 1,
                input: `a`,
              }),
            }),
            (0, x.jsx)(`div`, {
              className: `row-start-2 self-start pt-1`,
              "data-input-b": e.inputBBit,
              children: (0, x.jsx)(A, {
                bit: e.inputBBit,
                label: `B`,
                kind: `input`,
              }),
            }),
            (0, x.jsx)(`div`, {
              className: `col-start-2 row-start-2 self-start pt-1`,
              children: (0, x.jsx)(M, {
                active: e.inputBBit === 1,
                input: `b`,
              }),
            }),
            (0, x.jsx)(`div`, {
              "data-operator": e.operator,
              className: `col-start-3 row-span-2 row-start-1 flex items-center justify-center`,
              children: (0, x.jsx)(N, {
                operator: e.operator,
                inputA: e.inputABit,
                inputB: e.inputBBit,
                output: e.output,
              }),
            }),
            (0, x.jsx)(`div`, {
              className: `col-start-4 row-span-2 row-start-1 flex w-full items-center self-center`,
              children: (0, x.jsx)(j, { active: e.output === 1, output: !0 }),
            }),
            (0, x.jsx)(`div`, {
              className: `col-start-5 row-span-2 row-start-1 flex items-center`,
              "data-gate-output": e.output,
              children: (0, x.jsx)(A, {
                bit: e.output,
                label: `Y`,
                kind: `output`,
              }),
            }),
          ],
        })),
      (F = ({ bit: e }) => {
        let t = a();
        return (0, x.jsxs)(x.Fragment, {
          children: [
            (0, x.jsx)(`span`, { "aria-hidden": `true`, children: e }),
            (0, x.jsx)(`span`, { className: `sr-only`, children: E(e, t) }),
          ],
        });
      }),
      (I = ({ state: e }) => {
        let t = a(),
          r = t.formatMessage(S.tableAriaLabel, {
            operator: e.operator,
            inputA: e.inputABit,
            inputB: e.inputBBit,
          }),
          i = t.formatMessage(S.outputPattern, {
            operator: e.operator,
            outputPattern: e.outputPattern,
          });
        return (0, x.jsx)(`div`, {
          className: `flex h-full min-h-0 w-full flex-col justify-center`,
          children: (0, x.jsx)(`div`, {
            className: `min-h-0 overflow-hidden rounded-lg`,
            "data-boolean-truth-table-table": ``,
            children: (0, x.jsxs)(`table`, {
              className: `w-full table-fixed border-collapse`,
              "aria-label": r,
              children: [
                (0, x.jsx)(`caption`, { className: `sr-only`, children: i }),
                (0, x.jsx)(`thead`, {
                  children: (0, x.jsxs)(`tr`, {
                    className: `h-6 border-b border-[var(--border-light)]`,
                    children: [
                      (0, x.jsx)(`th`, {
                        scope: `col`,
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: `A`,
                      }),
                      (0, x.jsx)(`th`, {
                        scope: `col`,
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: `B`,
                      }),
                      (0, x.jsxs)(`th`, {
                        scope: `col`,
                        className: `text-token-text-secondary text-xs font-semibold`,
                        "aria-label": t.formatMessage(S.outputColumn, {
                          operator: e.operator,
                        }),
                        children: [`Y = `, e.operator],
                      }),
                    ],
                  }),
                }),
                (0, x.jsx)(`tbody`, {
                  children: e.rows.map((r, i) => {
                    let a = i === e.activeRowIndex,
                      o = `${r.inputA}${r.inputB}`;
                    return (0, x.jsxs)(
                      `tr`,
                      {
                        "data-truth-row": o,
                        "data-current": a ? `true` : `false`,
                        "data-output": r.output,
                        "aria-current": a ? `true` : void 0,
                        className: n(
                          `h-7 border-b border-[var(--border-light)] transition-colors duration-200 last:border-b-0 motion-reduce:transition-none`,
                          a && `bg-[var(--learning-block-accent-surface)]`,
                        ),
                        children: [
                          (0, x.jsxs)(`td`, {
                            className: `text-center text-xs font-semibold`,
                            children: [
                              a
                                ? (0, x.jsx)(`span`, {
                                    className: `sr-only`,
                                    children: t.formatMessage(S.currentRow),
                                  })
                                : null,
                              (0, x.jsx)(F, { bit: r.inputA }),
                            ],
                          }),
                          (0, x.jsx)(`td`, {
                            className: `text-center text-xs font-semibold`,
                            children: (0, x.jsx)(F, { bit: r.inputB }),
                          }),
                          (0, x.jsx)(`td`, {
                            className: n(
                              `text-center text-xs font-semibold`,
                              a
                                ? `text-[var(--learning-block-accent)]`
                                : r.output === 1
                                  ? `text-[var(--learning-block-color-primary)]`
                                  : `text-token-text-secondary`,
                            ),
                            children: (0, x.jsx)(F, { bit: r.output }),
                          }),
                        ],
                      },
                      o,
                    );
                  }),
                }),
              ],
            }),
          }),
        });
      }),
      (L = ({ bit: e, accent: t = !1 }) => {
        let n = t
          ? `var(--learning-block-accent)`
          : `var(--learning-block-color-primary)`;
        return (0, x.jsx)(`span`, {
          "data-thumbnail-bit": e,
          className: `mx-auto block size-2 rounded-full border`,
          style: {
            backgroundColor: e === 1 ? n : `transparent`,
            borderColor: e === 1 ? n : `var(--border-heavy)`,
          },
        });
      }),
      (R = ({ state: e }) =>
        (0, x.jsxs)(`div`, {
          "aria-hidden": `true`,
          "data-current-row": `${e.inputABit}${e.inputBBit}`,
          "data-output-pattern": e.outputPattern,
          className: `grid h-full min-h-0 w-full grid-rows-[28px_minmax(0,1fr)] gap-1 p-2`,
          children: [
            (0, x.jsxs)(`div`, {
              className: `grid min-w-0 grid-cols-[38px_minmax(8px,1fr)_44px_minmax(8px,1fr)_38px] grid-rows-2 items-center`,
              children: [
                (0, x.jsx)(`span`, {
                  "data-thumbnail-input-a": e.inputABit,
                  className: n(
                    `row-start-1 flex h-4 items-center justify-center rounded border bg-[var(--bg-secondary)]`,
                    e.inputABit === 1
                      ? `border-[var(--learning-block-color-primary)]`
                      : `border-[var(--border-light)]`,
                  ),
                  children: (0, x.jsx)(L, { bit: e.inputABit }),
                }),
                (0, x.jsx)(`div`, {
                  className: `col-start-2 row-start-1`,
                  children: (0, x.jsx)(j, { active: e.inputABit === 1 }),
                }),
                (0, x.jsx)(`span`, {
                  "data-thumbnail-input-b": e.inputBBit,
                  className: n(
                    `row-start-2 flex h-4 items-center justify-center rounded border bg-[var(--bg-secondary)]`,
                    e.inputBBit === 1
                      ? `border-[var(--learning-block-color-primary)]`
                      : `border-[var(--border-light)]`,
                  ),
                  children: (0, x.jsx)(L, { bit: e.inputBBit }),
                }),
                (0, x.jsx)(`div`, {
                  className: `col-start-2 row-start-2`,
                  children: (0, x.jsx)(j, { active: e.inputBBit === 1 }),
                }),
                (0, x.jsx)(`div`, {
                  "data-thumbnail-operator": e.operator,
                  className: `col-start-3 row-span-2 row-start-1 flex items-center justify-center`,
                  children: (0, x.jsx)(N, {
                    operator: e.operator,
                    inputA: e.inputABit,
                    inputB: e.inputBBit,
                    output: e.output,
                    compact: !0,
                  }),
                }),
                (0, x.jsx)(`div`, {
                  className: `col-start-4 row-span-2 row-start-1 flex w-full items-center self-center`,
                  children: (0, x.jsx)(j, {
                    active: e.output === 1,
                    output: !0,
                  }),
                }),
                (0, x.jsx)(`span`, {
                  "data-thumbnail-output": e.output,
                  className: `col-start-5 row-span-2 row-start-1 flex h-4 items-center justify-center rounded border border-[var(--learning-block-accent)] bg-[var(--bg-secondary)]`,
                  children: (0, x.jsx)(L, { bit: e.output, accent: !0 }),
                }),
              ],
            }),
            (0, x.jsx)(`div`, {
              className: `grid min-h-0 grid-rows-4 overflow-hidden rounded`,
              "data-boolean-truth-table-thumbnail-table": ``,
              children: e.rows.map((t, r) => {
                let i = r === e.activeRowIndex,
                  a = `${t.inputA}${t.inputB}`;
                return (0, x.jsxs)(
                  `div`,
                  {
                    "data-thumbnail-truth-row": a,
                    className: n(
                      `grid grid-cols-[10px_1fr_1fr_1fr] items-center border-b border-[var(--border-light)] last:border-b-0`,
                      i && `bg-[var(--learning-block-accent-surface)]`,
                    ),
                    children: [
                      (0, x.jsx)(`span`, {
                        className: n(
                          `mx-auto h-3 w-0.5 rounded-full`,
                          i
                            ? `bg-[var(--learning-block-accent)]`
                            : `bg-transparent`,
                        ),
                      }),
                      (0, x.jsx)(L, { bit: t.inputA }),
                      (0, x.jsx)(L, { bit: t.inputB }),
                      (0, x.jsx)(L, { bit: t.output, accent: i }),
                    ],
                  },
                  a,
                );
              }),
            }),
          ],
        })),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = a(),
          r = v(e),
          i = n.formatMessage(S.visualizationAriaLabel, {
            operator: r.operator,
            inputA: E(r.inputABit, n),
            inputB: E(r.inputBBit, n),
            output: E(r.output, n),
            inputABit: r.inputABit,
            inputBBit: r.inputBBit,
            rule: D(r.operator, n),
          });
        return t === `thumbnail`
          ? (0, x.jsx)(`div`, {
              role: `group`,
              "aria-label": i,
              "data-boolean-truth-table": `thumbnail`,
              "data-operator": r.operator,
              "data-output-pattern": r.outputPattern,
              className: `text-token-text-primary h-full min-h-0 w-full`,
              children: (0, x.jsx)(R, { state: r }),
            })
          : (0, x.jsx)(`div`, {
              role: `group`,
              "aria-label": i,
              "data-boolean-truth-table": `standard`,
              "data-operator": r.operator,
              "data-output-pattern": r.outputPattern,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary learning-block-wide-safe-spacing @container h-[240px] max-h-[380px] w-full px-6 py-4 @md:h-[260px]`,
              children: (0, x.jsxs)(`div`, {
                className: `grid h-full min-h-0 grid-rows-[72px_minmax(0,1fr)] gap-2 @md:grid-cols-[minmax(0,1fr)_minmax(216px,0.82fr)] @md:grid-rows-1 @md:gap-6`,
                children: [
                  (0, x.jsx)(P, { state: r }),
                  (0, x.jsx)(I, { state: r }),
                ],
              }),
            });
      }));
  }))();
}
B();
export {
  O as BooleanTruthTableCaption,
  k as BooleanTruthTableControls,
  z as BooleanTruthTableVisualization,
};
//# sourceMappingURL=visualization-ae237bb2178a.js.map
