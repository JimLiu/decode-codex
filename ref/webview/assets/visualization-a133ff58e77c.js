import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./multivariable-scene-91f13d9a2cdf.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
} from "./model-44d6ee3a3108.js";
var x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      _(),
      (x = a()),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-color-secondary)`),
      (w = t({
        rankSelector: {
          id: `learningBlock.columnSpace.rankSelector`,
          defaultMessage: `Matrix rank`,
        },
        rankOption: {
          id: `learningBlock.columnSpace.rankOption`,
          defaultMessage: `Rank {rank}`,
        },
        inputVectorLegend: {
          id: `learningBlock.columnSpace.inputVectorLegend`,
          defaultMessage: `Input vector`,
        },
        columnSpaceLegend: {
          id: `learningBlock.columnSpace.columnSpaceLegend`,
          defaultMessage: `Column space`,
        },
        dragInstruction: {
          id: `learningBlock.columnSpace.dragInstruction`,
          defaultMessage: `Drag the input vector`,
        },
        inputVectorHandle: {
          id: `learningBlock.columnSpace.inputVectorHandle`,
          defaultMessage: `Input vector, coordinates ({x}, {y}, {z})`,
        },
        line: { id: `learningBlock.columnSpace.line`, defaultMessage: `line` },
        plane: {
          id: `learningBlock.columnSpace.plane`,
          defaultMessage: `plane`,
        },
        space: {
          id: `learningBlock.columnSpace.space`,
          defaultMessage: `three-dimensional space`,
        },
        visualization: {
          id: `learningBlock.columnSpace.visualization`,
          defaultMessage: `Rank {rank}. The column space is {shape, select, line {a line} plane {a plane} space {a three-dimensional space} other {a space}}. Input ({inputX}, {inputY}, {inputZ}) maps to ({outputX}, {outputY}, {outputZ}).`,
        },
      })),
      (T = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 3,
          useGrouping: !1,
        })),
      (E = (e, t) =>
        `\\begin{bmatrix}${T(e, t.x)}\\\\${T(e, t.y)}\\\\${T(e, t.z)}\\end{bmatrix}`),
      (D = (e, t) =>
        `\\begin{bmatrix}${t.map((t) => t.map((t) => T(e, t)).join(`&`)).join(`\\\\`)}\\end{bmatrix}`),
      (O = ({ values: e }) => {
        let t = i(),
          n = v(e),
          r = `A=${D(t, n.matrix)},`,
          a = `\\operatorname{span}(A)=\\operatorname{span}\\left\\{${n.columnBasis.map((e) => E(t, e)).join(`,`)}\\right\\}`;
        return (0, x.jsx)(d, {
          reserveLines: 1,
          children: (0, x.jsxs)(`div`, {
            className: `flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1`,
            children: [
              (0, x.jsx)(`div`, {
                className: `shrink-0`,
                children: (0, x.jsx)(l, { content: r, format: `katex` }),
              }),
              (0, x.jsx)(`div`, {
                className: `shrink-0`,
                children: (0, x.jsx)(l, { content: a, format: `katex` }),
              }),
            ],
          }),
        });
      }),
      (k = ({ values: e, setValues: t }) => {
        let r = i(),
          a = y(e);
        return (0, x.jsx)(u, {
          screenReaderContent: (0, x.jsx)(n, {
            id: `learningBlock.columnSpace.controlsDescription`,
            defaultMessage: `Choose matrix rank one, two, or three. Drag the input vector to see its output remain in the selected matrix's column space.`,
          }),
          children: (0, x.jsx)(p, {
            inputs: [
              {
                min: 1,
                max: 3,
                step: 1,
                value: a.rank,
                ariaLabel: r.formatMessage(w.rankSelector),
                options: [1, 2, 3].map((e) => ({
                  value: e,
                  label: r.formatMessage(w.rankOption, { rank: T(r, e) }),
                })),
                onChange: (e) =>
                  t(
                    { ...a, rank: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (A = ({ values: e, presentationMode: t, setValues: r }) => {
        let a = i(),
          s = y(e),
          c = v(s),
          l = t === `thumbnail`,
          u = a.formatMessage(w.inputVectorHandle, {
            x: T(a, c.input.x),
            y: T(a, c.input.y),
            z: T(a, c.input.z),
          }),
          d = b(c, u),
          f = a.formatMessage(w.visualization, {
            rank: T(a, c.rank),
            shape: c.columnSpaceShape,
            inputX: T(a, c.input.x),
            inputY: T(a, c.input.y),
            inputZ: T(a, c.input.z),
            outputX: T(a, c.output.x),
            outputY: T(a, c.output.y),
            outputZ: T(a, c.output.z),
          });
        return (0, x.jsxs)(`div`, {
          className: l ? `relative h-full w-full` : `relative w-full`,
          children: [
            (0, x.jsx)(h, {
              scene: d,
              ariaLabel: f,
              presentationMode: t,
              onDragPoint: l
                ? void 0
                : (e, t) =>
                    r(g(s, t), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            }),
            l
              ? null
              : (0, x.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `pointer-events-none absolute start-3 top-3 flex flex-col gap-1.5 text-xs`,
                  children: [
                    (0, x.jsx)(n, { ...w.dragInstruction }),
                    (0, x.jsxs)(`div`, {
                      className: `flex flex-wrap items-center gap-x-3 gap-y-1`,
                      children: [
                        (0, x.jsxs)(`span`, {
                          className: `flex items-center gap-1.5`,
                          children: [
                            (0, x.jsx)(`span`, {
                              className: `size-2 rounded-full`,
                              style: { backgroundColor: C },
                            }),
                            (0, x.jsx)(n, { ...w.inputVectorLegend }),
                          ],
                        }),
                        (0, x.jsxs)(`span`, {
                          className: `flex items-center gap-1.5`,
                          children: [
                            (0, x.jsx)(`span`, {
                              className: `size-2 rounded-full`,
                              style: { backgroundColor: S },
                            }),
                            (0, x.jsx)(n, { ...w.columnSpaceLegend }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
j();
export {
  O as ColumnSpaceCaption,
  k as ColumnSpaceControls,
  A as ColumnSpaceVisualization,
};
//# sourceMappingURL=visualization-a133ff58e77c.js.map
