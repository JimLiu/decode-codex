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
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { t as g } from "./interactive-chart-a6cd716b321f.js";
import { n as _, t as v } from "./math-block-graph-13be93175bba.js";
import { t as y } from "./math-block-graph-a434ba164e72.js";
import {
  a as b,
  n as x,
  r as S,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import {
  a as C,
  i as w,
  n as T,
  o as E,
  r as D,
} from "./model-41a7cd3908a8.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      _(),
      v(),
      b(),
      C(),
      (O = a()),
      (k = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-secondary)`,
      ]),
      (A = { "--learning-block-accent": `var(--learning-block-color-third)` }),
      (j = t({
        originalStage: {
          id: `learningBlock.elementaryRowOperations.originalStage`,
          defaultMessage: `Original system`,
        },
        eliminateXStage: {
          id: `learningBlock.elementaryRowOperations.eliminateXStage`,
          defaultMessage: `Eliminate x`,
        },
        normalizeStage: {
          id: `learningBlock.elementaryRowOperations.normalizeStage`,
          defaultMessage: `Normalize the pivot`,
        },
        eliminateYStage: {
          id: `learningBlock.elementaryRowOperations.eliminateYStage`,
          defaultMessage: `Eliminate y`,
        },
        firstRow: {
          id: `learningBlock.elementaryRowOperations.firstRow`,
          defaultMessage: `Equation 1`,
        },
        secondRow: {
          id: `learningBlock.elementaryRowOperations.secondRow`,
          defaultMessage: `Equation 2`,
        },
        originalSummary: {
          id: `learningBlock.elementaryRowOperations.originalSummary`,
          defaultMessage: `Both equations meet at ({x}, {y})`,
        },
        eliminateXSummary: {
          id: `learningBlock.elementaryRowOperations.eliminateXSummary`,
          defaultMessage: `The second line changes; the solution stays ({x}, {y})`,
        },
        normalizeSummary: {
          id: `learningBlock.elementaryRowOperations.normalizeSummary`,
          defaultMessage: `Scaling the row leaves its line and solution unchanged`,
        },
        eliminateYSummary: {
          id: `learningBlock.elementaryRowOperations.eliminateYSummary`,
          defaultMessage: `The reduced system gives x = {x}, y = {y}`,
        },
      })),
      (M = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 3,
          useGrouping: !1,
        })),
      (N = (e, t) => `(${M(e, t.x)}, ${M(e, t.y)})`),
      (P = (e, t) => {
        let n = M(e, t.xCoefficient),
          r = M(e, Math.abs(t.yCoefficient));
        return `${n}x ${t.yCoefficient < 0 ? `−` : `+`} ${r}y = ${M(e, t.constant)}`;
      }),
      (F = (e, t) =>
        e.formatMessage(
          t === 0
            ? j.originalStage
            : t === 1
              ? j.eliminateXStage
              : t === 2
                ? j.normalizeStage
                : j.eliminateYStage,
        )),
      (I = (e, t, n) =>
        e.formatMessage(
          t === 0
            ? j.originalSummary
            : t === 1
              ? j.eliminateXSummary
              : t === 2
                ? j.normalizeSummary
                : j.eliminateYSummary,
          { x: M(e, n.x), y: M(e, n.y) },
        )),
      (L = (e, t) =>
        `\\left[\\begin{array}{cc|c}${t.map((t) => `${M(e, t.xCoefficient)}&${M(e, t.yCoefficient)}&${M(e, t.constant)}`).join(`\\\\`)}\\end{array}\\right]`),
      (R = (e, t, n) => ({
        x:
          n.padding +
          ((e.x - t.xDomain[0]) / (t.xDomain[1] - t.xDomain[0])) *
            (n.width - n.padding * 2),
        y:
          n.height -
          n.padding -
          ((e.y - t.yDomain[0]) / (t.yDomain[1] - t.yDomain[0])) *
            (n.height - n.padding * 2),
      })),
      (z = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = D(e),
          r = L(t, n.rows);
        return (0, O.jsxs)(d, {
          reserveLines: 2,
          children: [
            (0, O.jsx)(l, {
              children: (0, O.jsxs)(`span`, {
                className: `inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1`,
                children: [
                  n.operation
                    ? (0, O.jsx)(p, {
                        className: `shrink-0 whitespace-nowrap`,
                        latex: n.operation,
                      })
                    : null,
                  (0, O.jsx)(p, {
                    className: `shrink-0 whitespace-nowrap`,
                    latex: r,
                  }),
                ],
              }),
            }),
            (0, O.jsx)(l, { children: I(t, n.values.step, n.solution) }),
          ],
        });
      }),
      (B = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = D(e),
          s = F(r, a.values.step);
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(n, {
            id: `learningBlock.elementaryRowOperations.controlsDescription`,
            defaultMessage: `Move through Gaussian elimination steps. Every row operation preserves the same solution.`,
          }),
          children: (0, O.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: a.values.step,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.elementaryRowOperations.stepControl`,
                  defaultMessage: `Gaussian elimination step`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.elementaryRowOperations.stepValue`,
                    defaultMessage: `Step {step} of {total}: {stage}`,
                  },
                  {
                    step: r.formatNumber(a.values.step + 1),
                    total: r.formatNumber(4),
                    stage: s,
                  },
                ),
                onChange: (e) =>
                  t(
                    (t) => E({ ...t, step: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          a = D(e),
          o = { ...a.solution, label: N(r, a.solution) },
          s = a.rows.flatMap((e, t) => {
            let n = w(e);
            return n
              ? [
                  {
                    id: `equation-${t + 1}`,
                    ...n,
                    stroke: k[t],
                    strokeWidth: 3,
                  },
                ]
              : [];
          }),
          c = r.formatMessage(
            {
              id: `learningBlock.elementaryRowOperations.visualizationDescription`,
              defaultMessage: `{stage}. Equation one is {firstEquation}; equation two is {secondEquation}. Their unchanged solution is {solution}.`,
            },
            {
              stage: F(r, a.values.step),
              firstEquation: P(r, a.rows[0]),
              secondEquation: P(r, a.rows[1]),
              solution: N(r, a.solution),
            },
          );
        if (t === `thumbnail`) {
          let e = x(t),
            n = s.map((t) => {
              let n = R(t.from, T, e),
                r = R(t.to, T, e);
              return {
                id: t.id,
                paths: [`M ${n.x} ${n.y} L ${r.x} ${r.y}`],
                stroke: t.stroke,
                strokeWidth: t.strokeWidth,
              };
            });
          return (0, O.jsx)(y, {
            ...S(t),
            viewport: T,
            series: n,
            points: [o],
            integerGrid: !0,
            showPointLabels: !1,
            showHoverTooltip: !1,
            svgStyle: A,
            ariaLabel: c,
          });
        }
        return (0, O.jsxs)(`div`, {
          className: `text-token-text-primary relative flex h-full min-h-[250px] w-full min-w-0`,
          style: A,
          children: [
            (0, O.jsx)(g, {
              viewport: T,
              geometrySegments: s,
              points: [o],
              integerGrid: !0,
              showPointLabels: !0,
              showHoverTooltip: !1,
              enableViewportGestures: !1,
              ariaLabel: c,
            }),
            (0, O.jsxs)(`div`, {
              className: `pointer-events-none absolute start-3 top-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs`,
              children: [
                (0, O.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1.5`,
                  children: [
                    (0, O.jsx)(`span`, {
                      className: `size-2 rounded-full`,
                      style: { backgroundColor: k[0] },
                    }),
                    (0, O.jsx)(n, { ...j.firstRow }),
                  ],
                }),
                (0, O.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1.5`,
                  children: [
                    (0, O.jsx)(`span`, {
                      className: `size-2 rounded-full`,
                      style: { backgroundColor: k[1] },
                    }),
                    (0, O.jsx)(n, { ...j.secondRow }),
                  ],
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
H();
export {
  z as ElementaryRowOperationsCaption,
  B as ElementaryRowOperationsControls,
  V as ElementaryRowOperationsVisualization,
};
//# sourceMappingURL=visualization-16331faaa9ff.js.map
