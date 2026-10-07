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
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import { n as b, t as x } from "./learning-block-path-6cee608f096f.js";
import { n as S, r as C } from "./model-85aa75328d7c.js";
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = `_standardVisualization_hvpyk_2`),
      (T = `_standardLayout_hvpyk_6`),
      (E = { standardVisualization: w, standardLayout: T }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      g(),
      b(),
      v(),
      S(),
      D(),
      (O = s()),
      (k = t({
        selectInput: {
          id: `learningBlock.fourToOneMultiplexer.selectInput`,
          defaultMessage: `Select bit S{index}`,
        },
        inputToggle: {
          id: `learningBlock.fourToOneMultiplexer.inputToggle`,
          defaultMessage: `Toggle data input I{index}, currently {value}`,
        },
        inputHint: {
          id: `learningBlock.fourToOneMultiplexer.inputHint`,
          defaultMessage: `Toggle I0–I3`,
        },
        visualizationAria: {
          id: `learningBlock.fourToOneMultiplexer.visualizationAria`,
          defaultMessage: `Four-to-one multiplexer. Select code S1S0 is {select1}{select0}, so I{selected} is routed to Y. I0 is {input0}, I1 is {input1}, I2 is {input2}, I3 is {input3}. Output Y is {output}.`,
        },
        tableAria: {
          id: `learningBlock.fourToOneMultiplexer.tableAria`,
          defaultMessage: `Multiplexer selection table. Current select code is {select1}{select0}, selecting I{selected}.`,
        },
        inputColumn: {
          id: `learningBlock.fourToOneMultiplexer.inputColumn`,
          defaultMessage: `Input`,
        },
        valueColumn: {
          id: `learningBlock.fourToOneMultiplexer.valueColumn`,
          defaultMessage: `Value`,
        },
      })),
      (A = h([
        { value: 0, label: `0` },
        { value: 1, label: `1` },
      ])),
      (j = [`input0`, `input1`, `input2`, `input3`]),
      (M = [`select1`, `select0`]),
      (N = [28, 53, 78, 103]),
      (P = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = C(e);
        return (0, O.jsx)(f, {
          screenReaderContent: (0, O.jsx)(r, {
            id: `learningBlock.fourToOneMultiplexer.controlsDescription`,
            defaultMessage: `Set S1 and S0 to choose one data input. Toggle I0 through I3 directly on the diagram; only the selected input changes the output.`,
          }),
          children: (0, O.jsx)(_, {
            inputs: M.map((e, r) => {
              let a = +(r === 0);
              return {
                variable: `S${a}`,
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: +!!i[e],
                options: A,
                ariaLabel: n.formatMessage(k.selectInput, { index: a }),
                ariaValueText: String(+!!i[e]),
                onChange: (n) =>
                  t(
                    (t) => ({ ...t, [e]: n === 1 }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              };
            }),
          }),
        });
      }),
      (F = ({ values: e }) => {
        "use forget";
        let t = C(e);
        return (0, O.jsx)(p, {
          children: (0, O.jsx)(d, {
            children: (0, O.jsx)(r, {
              id: `learningBlock.fourToOneMultiplexer.caption`,
              defaultMessage: `S1S0 = {select1}{select0} selects I{selected}, so Y = {output}`,
              values: {
                select1: t.select1Bit,
                select0: t.select0Bit,
                selected: t.selectedIndex,
                output: t.output,
              },
            }),
          }),
        });
      }),
      (I = ({ value: e, active: t = !1 }) =>
        (0, O.jsx)(`span`, {
          className: n(
            `inline-flex size-6 items-center justify-center rounded-full border text-xs font-semibold transition-colors duration-200 motion-reduce:transition-none`,
            t
              ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-[var(--learning-block-accent)]`
              : e === 1
                ? `border-[var(--learning-block-color-primary)] text-[var(--learning-block-color-primary)]`
                : `border-[var(--border-heavy)] text-token-text-secondary`,
          ),
          children: e,
        })),
      (L = ({ active: e }) =>
        (0, O.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `h-1 w-full overflow-visible`,
          viewBox: `0 0 100 4`,
          preserveAspectRatio: `none`,
          children: (0, O.jsx)(y, {
            from: { x: 0, y: 2 },
            to: { x: 100, y: 2 },
            variant: e ? `solidAccent` : `solidNeutral`,
            color: e ? void 0 : `var(--border-heavy)`,
          }),
        })),
      (R = ({ state: e, onToggleInput: t }) => {
        let r = a(),
          i = N[e.selectedIndex];
        return (0, O.jsxs)(`div`, {
          className: `relative mx-auto h-[146px] w-full max-w-[380px]`,
          children: [
            (0, O.jsx)(`span`, {
              className: `text-token-text-tertiary absolute top-0 left-0 text-xs`,
              children: r.formatMessage(k.inputHint),
            }),
            (0, O.jsxs)(`div`, {
              className: `absolute inset-x-0 top-0 grid items-stretch`,
              style: {
                bottom: 30,
                gridTemplateColumns: `66px minmax(12px,1fr) 108px minmax(12px,.7fr) 42px`,
              },
              children: [
                (0, O.jsx)(`div`, {
                  className: `grid items-center pt-4`,
                  style: { gridTemplateRows: `repeat(4,minmax(0,1fr))` },
                  children: e.dataBits.map((i, a) => {
                    let o = e.selectedIndex === a;
                    return (0, O.jsxs)(
                      `div`,
                      {
                        className: `flex items-center gap-1`,
                        children: [
                          (0, O.jsxs)(`span`, {
                            className: n(
                              `w-4 text-xs font-semibold`,
                              o
                                ? `text-[var(--learning-block-accent)]`
                                : `text-token-text-secondary`,
                            ),
                            children: [`I`, a],
                          }),
                          (0, O.jsx)(`button`, {
                            type: `button`,
                            "aria-label": r.formatMessage(k.inputToggle, {
                              index: a,
                              value: i,
                            }),
                            "aria-pressed": i === 1,
                            className: `cursor-pointer rounded-full transition-shadow outline-none focus-visible:ring-2 focus-visible:ring-[var(--learning-block-accent)] focus-visible:ring-offset-2 motion-reduce:transition-none`,
                            onClick: () => t(a),
                            children: (0, O.jsx)(I, { value: i, active: o }),
                          }),
                        ],
                      },
                      a,
                    );
                  }),
                }),
                (0, O.jsx)(`div`, {
                  className: `grid items-center pt-4`,
                  style: { gridTemplateRows: `repeat(4,minmax(0,1fr))` },
                  children: e.dataBits.map((t, n) =>
                    (0, O.jsx)(L, { active: e.selectedIndex === n }, n),
                  ),
                }),
                (0, O.jsxs)(`div`, {
                  className: `relative h-full w-full`,
                  children: [
                    (0, O.jsxs)(`svg`, {
                      "aria-hidden": `true`,
                      className: `absolute inset-0 h-full w-full`,
                      viewBox: `0 0 108 116`,
                      preserveAspectRatio: `none`,
                      children: [
                        (0, O.jsx)(`path`, {
                          d: `M 1 1 L 107 18 L 107 98 L 1 115 Z`,
                          fill: `var(--bg-secondary)`,
                          stroke: `var(--learning-block-color-primary)`,
                          strokeWidth: `2`,
                          strokeLinejoin: `round`,
                        }),
                        (0, O.jsx)(x, {
                          path: `M 0 ${i} L 54 ${i} L 91 58 L 108 58`,
                          variant: `solidAccent`,
                        }),
                      ],
                    }),
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-primary absolute top-3 left-1/2 -translate-x-1/2 text-xs font-semibold whitespace-nowrap`,
                      children: `4:1 MUX`,
                    }),
                  ],
                }),
                (0, O.jsx)(`div`, {
                  className: `flex items-center`,
                  children: (0, O.jsx)(L, { active: !0 }),
                }),
                (0, O.jsxs)(`div`, {
                  className: `flex items-center justify-end gap-1`,
                  children: [
                    (0, O.jsx)(`span`, {
                      className: `text-xs font-semibold text-[var(--learning-block-accent)]`,
                      children: `Y`,
                    }),
                    (0, O.jsx)(I, { value: e.output, active: !0 }),
                  ],
                }),
              ],
            }),
            (0, O.jsx)(`div`, {
              className: `absolute bottom-0 flex items-end gap-4`,
              style: { left: `50%`, transform: `translateX(-8px)` },
              children: [
                { label: `S1`, value: e.select1Bit },
                { label: `S0`, value: e.select0Bit },
              ].map(({ label: e, value: t }) =>
                (0, O.jsxs)(
                  `div`,
                  {
                    className: `flex flex-col items-center`,
                    children: [
                      (0, O.jsx)(`svg`, {
                        "aria-hidden": `true`,
                        className: `h-3 w-1 overflow-visible`,
                        viewBox: `0 0 4 12`,
                        children: (0, O.jsx)(y, {
                          from: { x: 2, y: 0 },
                          to: { x: 2, y: 12 },
                          variant: `solidNeutral`,
                          color: `var(--learning-block-color-primary)`,
                        }),
                      }),
                      (0, O.jsxs)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: [
                          e,
                          ` `,
                          (0, O.jsx)(`span`, {
                            className: `text-token-text-primary`,
                            children: t,
                          }),
                        ],
                      }),
                    ],
                  },
                  e,
                ),
              ),
            }),
          ],
        });
      }),
      (z = ({ state: e }) => {
        let t = a();
        return (0, O.jsxs)(`table`, {
          "aria-label": t.formatMessage(k.tableAria, {
            select1: e.select1Bit,
            select0: e.select0Bit,
            selected: e.selectedIndex,
          }),
          className: `w-full max-w-[250px] table-fixed border-collapse justify-self-center`,
          children: [
            (0, O.jsx)(`thead`, {
              children: (0, O.jsxs)(`tr`, {
                className: `h-6 border-b border-[var(--border-light)]`,
                children: [
                  (0, O.jsx)(`th`, {
                    scope: `col`,
                    className: `text-token-text-secondary text-xs font-semibold`,
                    children: `S1S0`,
                  }),
                  (0, O.jsx)(`th`, {
                    scope: `col`,
                    className: `text-token-text-secondary text-xs font-semibold`,
                    children: t.formatMessage(k.inputColumn),
                  }),
                  (0, O.jsx)(`th`, {
                    scope: `col`,
                    className: `text-token-text-secondary text-xs font-semibold`,
                    children: t.formatMessage(k.valueColumn),
                  }),
                ],
              }),
            }),
            (0, O.jsx)(`tbody`, {
              children: e.dataBits.map((t, r) => {
                let i = e.selectedIndex === r,
                  a = r.toString(2).padStart(2, `0`);
                return (0, O.jsxs)(
                  `tr`,
                  {
                    "aria-current": i ? `true` : void 0,
                    className: n(
                      `h-6 border-b border-[var(--border-light)] text-center text-xs transition-colors duration-200 last:border-b-0 motion-reduce:transition-none`,
                      i &&
                        `bg-[var(--learning-block-accent-surface)] font-semibold text-[var(--learning-block-accent)]`,
                    ),
                    children: [
                      (0, O.jsx)(`td`, { children: a }),
                      (0, O.jsxs)(`td`, { children: [`I`, r] }),
                      (0, O.jsx)(`td`, { children: t }),
                    ],
                  },
                  a,
                );
              }),
            }),
          ],
        });
      }),
      (B = ({ state: e }) => {
        let t = [16, 32, 48, 64],
          n = t[e.selectedIndex];
        return (0, O.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 80 80`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            e.dataBits.map((n, r) => {
              let i = e.selectedIndex === r,
                a = i
                  ? `var(--learning-block-accent)`
                  : n === 1
                    ? `var(--learning-block-color-primary)`
                    : `var(--border-heavy)`;
              return (0, O.jsxs)(
                `g`,
                {
                  children: [
                    (0, O.jsx)(`circle`, {
                      cx: `7`,
                      cy: t[r],
                      r: `4`,
                      fill: n === 1 ? a : `var(--bg-primary)`,
                      stroke: a,
                      strokeWidth: `1.5`,
                    }),
                    (0, O.jsx)(y, {
                      from: { x: 12, y: t[r] },
                      to: { x: 27, y: t[r] },
                      variant: i ? `solidAccent` : `solidNeutral`,
                      color: i ? void 0 : `var(--border-heavy)`,
                    }),
                  ],
                },
                r,
              );
            }),
            (0, O.jsx)(`path`, {
              d: `M 27 8 L 59 18 L 59 62 L 27 72 Z`,
              fill: `var(--bg-secondary)`,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: `2`,
              strokeLinejoin: `round`,
            }),
            (0, O.jsx)(x, {
              path: `M 27 ${n} L 43 ${n} L 54 40 L 59 40`,
              variant: `solidAccent`,
            }),
            (0, O.jsx)(y, {
              from: { x: 59, y: 40 },
              to: { x: 70, y: 40 },
              variant: `solidAccent`,
            }),
            (0, O.jsx)(`circle`, {
              cx: `74`,
              cy: `40`,
              r: `4`,
              fill:
                e.output === 1
                  ? `var(--learning-block-accent)`
                  : `var(--bg-primary)`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: `1.5`,
            }),
            (0, O.jsx)(y, {
              from: { x: 39, y: 70 },
              to: { x: 39, y: 78 },
              variant: `solidNeutral`,
              color: `var(--learning-block-color-primary)`,
            }),
            (0, O.jsx)(y, {
              from: { x: 48, y: 67 },
              to: { x: 48, y: 78 },
              variant: `solidNeutral`,
              color: `var(--learning-block-color-primary)`,
            }),
          ],
        });
      }),
      (V = ({ values: e, setValues: t, presentationMode: r }) => {
        "use forget";
        let i = a(),
          o = C(e),
          s = i.formatMessage(k.visualizationAria, {
            select1: o.select1Bit,
            select0: o.select0Bit,
            selected: o.selectedIndex,
            input0: o.dataBits[0],
            input1: o.dataBits[1],
            input2: o.dataBits[2],
            input3: o.dataBits[3],
            output: o.output,
          });
        return r === `thumbnail`
          ? (0, O.jsx)(`div`, {
              role: `group`,
              "aria-label": s,
              className: `text-token-text-primary h-full min-h-0 w-full p-1`,
              children: (0, O.jsx)(B, { state: o }),
            })
          : (0, O.jsx)(`div`, {
              role: `group`,
              "aria-label": s,
              "data-learning-block-wide-width": `44rem`,
              className: n(
                E.standardVisualization,
                `text-token-text-primary @container h-[330px] w-full px-6 pb-6`,
              ),
              children: (0, O.jsxs)(`div`, {
                className: n(
                  E.standardLayout,
                  `mx-auto grid h-full min-h-0 w-full max-w-[680px] grid-rows-[146px_minmax(0,1fr)] items-center gap-2`,
                ),
                children: [
                  (0, O.jsx)(R, {
                    state: o,
                    onToggleInput: (e) => {
                      let n = j[e];
                      n &&
                        t(
                          (e) => ({ ...e, [n]: !o[n] }),
                          c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                        );
                    },
                  }),
                  (0, O.jsx)(z, { state: o }),
                ],
              }),
            });
      }));
  }))();
}
H();
export {
  F as FourToOneMultiplexerCaption,
  P as FourToOneMultiplexerControls,
  V as FourToOneMultiplexerVisualization,
};
//# sourceMappingURL=visualization-5fa8b9e499ad.js.map
