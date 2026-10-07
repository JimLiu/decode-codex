import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as m, t as h } from "./type-62569be7b3b6.js";
var g, _, v, y;
function b() {
  return (b = e(() => {
    (h(),
      (g = m.parameters.score),
      (_ = { min: g.min, max: g.max, step: 1 }),
      (v = (e) => {
        let t = Number.isFinite(e) ? e : g.defaultValue;
        return Math.min(g.max, Math.max(g.min, Math.round(t)));
      }),
      (y = (e) => {
        let t = v(e.score),
          n = t >= 60;
        return {
          conditionIsTrue: n,
          executedBranch: n ? `true` : `false`,
          result: n ? `Pass` : `Try again`,
          score: t,
        };
      }));
  }))();
}
var x, S, C, w, T;
function E() {
  return (E = e(() => {
    (a(),
      r(),
      u(),
      s(),
      f(),
      b(),
      (x = o()),
      (S = ({
        assignment: e,
        branchLabel: n,
        compact: r = !1,
        isExecuted: i,
        side: a,
        statusLabel: o,
        testId: s,
      }) =>
        (0, x.jsxs)(`div`, {
          "data-testid": s,
          className: t(
            `absolute z-10 flex w-[calc(50%-6px)] min-w-0 flex-col items-center justify-center rounded-lg border px-1.5 text-center`,
            r ? `top-[34px] h-9` : `top-[62px] h-[62px]`,
            a === `left` ? `left-0` : `right-0`,
            i
              ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`
              : `border-token-border-default bg-token-bg-primary opacity-60`,
          ),
          children: [
            (0, x.jsxs)(`div`, {
              className: `text-token-text-secondary flex min-w-0 items-center justify-center gap-1 text-xs font-semibold`,
              children: [
                (0, x.jsx)(`span`, { children: n }),
                (0, x.jsx)(`span`, { "aria-hidden": `true`, children: `/` }),
                (0, x.jsx)(`span`, { children: o }),
              ],
            }),
            (0, x.jsx)(`code`, {
              className: t(
                `text-token-text-primary block min-w-0 text-[11px] leading-3.5 font-semibold`,
                !r && `mt-1`,
              ),
              children: e,
            }),
          ],
        })),
      (C = ({ children: e, isActive: n, isSkipped: r = !1, testId: i }) =>
        (0, x.jsx)(`div`, {
          "data-testid": i,
          className: t(
            `min-w-0 border-s-2 py-0.5 ps-2 font-mono text-[11px] leading-4 whitespace-pre`,
            n
              ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-token-text-primary font-semibold`
              : `border-transparent text-token-text-tertiary`,
            r && `line-through decoration-1 opacity-55`,
          ),
          children: e,
        })),
      (w = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = y(e),
          o = a.conditionIsTrue
            ? r.formatMessage({
                id: `learningBlock.ifStatementExecutionFlow.conditionTrue`,
                defaultMessage: `True`,
              })
            : r.formatMessage({
                id: `learningBlock.ifStatementExecutionFlow.conditionFalse`,
                defaultMessage: `False`,
              });
        return (0, x.jsx)(c, {
          screenReaderContent: (0, x.jsx)(n, {
            id: `learningBlock.ifStatementExecutionFlow.controlInstructions`,
            defaultMessage: `Adjust the score to compare it with 60. A score of 60 follows the true branch because the comparison uses greater than or equal to.`,
          }),
          children: (0, x.jsx)(d, {
            inputs: [
              l(`score`, _, { ...e, score: a.score }, t, {
                variable: `score`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.ifStatementExecutionFlow.scoreControl`,
                  defaultMessage: `Score`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.ifStatementExecutionFlow.scoreControlValue`,
                    defaultMessage: `Score {score}; score greater than or equal to 60 is {conditionResult}`,
                  },
                  { score: a.score, conditionResult: o },
                ),
              }),
            ],
          }),
        });
      }),
      (T = ({ values: e, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = y(e),
          s = r === `thumbnail`,
          c = a.formatMessage({
            id: `learningBlock.ifStatementExecutionFlow.truePath`,
            defaultMessage: `True path`,
          }),
          l = a.formatMessage({
            id: `learningBlock.ifStatementExecutionFlow.falsePath`,
            defaultMessage: `False path`,
          }),
          u = a.formatMessage({
            id: `learningBlock.ifStatementExecutionFlow.executed`,
            defaultMessage: `Runs`,
          }),
          d = a.formatMessage({
            id: `learningBlock.ifStatementExecutionFlow.skipped`,
            defaultMessage: `Skipped`,
          }),
          f = o.conditionIsTrue
            ? a.formatMessage({
                id: `learningBlock.ifStatementExecutionFlow.conditionTrue`,
                defaultMessage: `True`,
              })
            : a.formatMessage({
                id: `learningBlock.ifStatementExecutionFlow.conditionFalse`,
                defaultMessage: `False`,
              }),
          m = o.conditionIsTrue ? c : l,
          h = a.formatMessage(
            {
              id: `learningBlock.ifStatementExecutionFlow.visualSummary`,
              defaultMessage: `Score {score}. The condition score greater than or equal to 60 is {conditionResult}. The {activeBranchLabel} runs and assigns result to {result}; the other branch is skipped. Both paths rejoin before execution continues.`,
            },
            {
              activeBranchLabel: m,
              conditionResult: f,
              result: o.result,
              score: o.score,
            },
          );
        return (0, x.jsx)(`div`, {
          className: t(
            `text-token-text-primary flex w-full min-w-0 items-center justify-center overflow-hidden`,
            s
              ? `h-[136px] p-4`
              : `min-h-[232px] max-h-[380px] p-6 learning-block-wide-safe-spacing`,
          ),
          children: (0, x.jsxs)(`div`, {
            className: t(
              `grid w-full min-w-0 items-center gap-2`,
              s && `max-w-[360px]`,
            ),
            style: {
              gridTemplateColumns: s
                ? `minmax(0, 1fr)`
                : `repeat(auto-fit, minmax(min(100%, 220px), 1fr))`,
            },
            children: [
              (0, x.jsxs)(`div`, {
                role: `img`,
                "aria-label": h,
                className: t(`relative min-w-0`, s ? `h-[104px]` : `h-[184px]`),
                children: [
                  (0, x.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute inset-0 h-full w-full overflow-visible`,
                    viewBox: s ? `0 0 320 104` : `0 0 320 184`,
                    preserveAspectRatio: `none`,
                    children: [
                      (0, x.jsx)(p, {
                        "data-testid": `false-path-entry`,
                        from: { x: 160, y: s ? 26 : 48 },
                        to: { x: 80, y: s ? 34 : 62 },
                        variant: o.conditionIsTrue
                          ? `guideDashed`
                          : `roundedArrowAccent`,
                        opacity: o.conditionIsTrue ? 0.28 : 1,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                      (0, x.jsx)(p, {
                        "data-testid": `true-path-entry`,
                        from: { x: 160, y: s ? 26 : 48 },
                        to: { x: 240, y: s ? 34 : 62 },
                        variant: o.conditionIsTrue
                          ? `roundedArrowAccent`
                          : `guideDashed`,
                        opacity: o.conditionIsTrue ? 1 : 0.28,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                      (0, x.jsx)(p, {
                        "data-testid": `false-path-rejoin`,
                        from: { x: 80, y: s ? 70 : 124 },
                        to: { x: 160, y: s ? 74 : 140 },
                        variant: o.conditionIsTrue
                          ? `guideDashed`
                          : `roundedArrowAccent`,
                        opacity: o.conditionIsTrue ? 0.28 : 1,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                      (0, x.jsx)(p, {
                        "data-testid": `true-path-rejoin`,
                        from: { x: 240, y: s ? 70 : 124 },
                        to: { x: 160, y: s ? 74 : 140 },
                        variant: o.conditionIsTrue
                          ? `roundedArrowAccent`
                          : `guideDashed`,
                        opacity: o.conditionIsTrue ? 1 : 0.28,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: `160`,
                        cy: s ? 74 : 140,
                        r: `3.5`,
                        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        stroke: `var(--learning-block-accent)`,
                        strokeWidth: `2`,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                      (0, x.jsx)(p, {
                        "data-testid": `continuation-path`,
                        from: { x: 160, y: s ? 76 : 144 },
                        to: { x: 160, y: s ? 78 : 148 },
                        variant: `roundedArrowAccent`,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                    ],
                  }),
                  (0, x.jsxs)(`div`, {
                    className: t(
                      `bg-token-bg-primary absolute top-0 left-1/2 z-10 flex min-w-0 -translate-x-1/2 items-center justify-center rounded-lg border border-[var(--learning-block-accent)] px-2 text-center`,
                      s ? `h-[26px] w-[64%] gap-1` : `h-12 w-[58%] gap-2`,
                    ),
                    children: [
                      (0, x.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [
                          s
                            ? null
                            : (0, x.jsx)(`div`, {
                                className: `text-token-text-tertiary text-[11px] leading-3 font-semibold`,
                                children: (0, x.jsx)(n, {
                                  id: `learningBlock.ifStatementExecutionFlow.condition`,
                                  defaultMessage: `Condition`,
                                }),
                              }),
                          (0, x.jsxs)(`code`, {
                            className: `text-token-text-primary block text-xs leading-4 font-semibold whitespace-nowrap`,
                            children: [o.score, ` >= 60`],
                          }),
                        ],
                      }),
                      (0, x.jsx)(`span`, {
                        className: `text-token-text-primary rounded bg-[var(--learning-block-accent-surface)] px-1.5 py-0.5 text-[11px] leading-4 font-semibold whitespace-nowrap`,
                        children: f,
                      }),
                    ],
                  }),
                  (0, x.jsx)(S, {
                    assignment: (0, x.jsxs)(x.Fragment, {
                      children: [
                        `result =`,
                        ` `,
                        (0, x.jsx)(`span`, {
                          className: `whitespace-nowrap`,
                          children: `"Try again"`,
                        }),
                      ],
                    }),
                    branchLabel: l,
                    compact: s,
                    isExecuted: !o.conditionIsTrue,
                    side: `left`,
                    statusLabel: o.conditionIsTrue ? d : u,
                    testId: `false-branch`,
                  }),
                  (0, x.jsx)(S, {
                    assignment: (0, x.jsxs)(x.Fragment, {
                      children: [
                        `result =`,
                        ` `,
                        (0, x.jsx)(`span`, {
                          className: `whitespace-nowrap`,
                          children: `"Pass"`,
                        }),
                      ],
                    }),
                    branchLabel: c,
                    compact: s,
                    isExecuted: o.conditionIsTrue,
                    side: `right`,
                    statusLabel: o.conditionIsTrue ? u : d,
                    testId: `true-branch`,
                  }),
                  (0, x.jsxs)(`div`, {
                    className: t(
                      `bg-token-bg-primary absolute left-1/2 z-10 flex min-w-0 -translate-x-1/2 items-center justify-center rounded-lg border border-[var(--learning-block-accent)] px-2 text-center`,
                      s
                        ? `top-[78px] h-[26px] w-[82%]`
                        : `top-[148px] h-9 w-[72%]`,
                    ),
                    children: [
                      (0, x.jsx)(`span`, {
                        className: `text-token-text-secondary me-1 text-[11px] font-semibold`,
                        children: (0, x.jsx)(n, {
                          id: `learningBlock.ifStatementExecutionFlow.continue`,
                          defaultMessage: `Continue:`,
                        }),
                      }),
                      (0, x.jsxs)(`code`, {
                        "data-testid": `final-result`,
                        className: `text-token-text-primary text-[11px] font-semibold whitespace-nowrap`,
                        children: [`result = "`, o.result, `"`],
                      }),
                    ],
                  }),
                ],
              }),
              s
                ? null
                : (0, x.jsxs)(`div`, {
                    "aria-label": a.formatMessage({
                      id: `learningBlock.ifStatementExecutionFlow.matchingCodeAriaLabel`,
                      defaultMessage: `Matching code`,
                    }),
                    className: `border-token-border-default bg-token-bg-secondary min-w-0 rounded-lg border p-2.5`,
                    children: [
                      (0, x.jsx)(`div`, {
                        className: `text-token-text-tertiary mb-1 text-[11px] leading-4 font-semibold`,
                        children: (0, x.jsx)(n, {
                          id: `learningBlock.ifStatementExecutionFlow.matchingCode`,
                          defaultMessage: `Matching code`,
                        }),
                      }),
                      (0, x.jsxs)(`code`, {
                        className: `block min-w-0`,
                        children: [
                          (0, x.jsx)(C, {
                            isActive: !0,
                            testId: `code-condition`,
                            children: `if score >= 60:`,
                          }),
                          (0, x.jsx)(C, {
                            isActive: o.conditionIsTrue,
                            isSkipped: !o.conditionIsTrue,
                            testId: `code-true-assignment`,
                            children: `    result = "Pass"`,
                          }),
                          (0, x.jsx)(C, {
                            isActive: !o.conditionIsTrue,
                            isSkipped: o.conditionIsTrue,
                            testId: `code-else`,
                            children: `else:`,
                          }),
                          (0, x.jsx)(C, {
                            isActive: !o.conditionIsTrue,
                            isSkipped: o.conditionIsTrue,
                            testId: `code-false-assignment`,
                            children: `    result = "Try again"`,
                          }),
                          (0, x.jsx)(C, {
                            isActive: !0,
                            testId: `code-continuation`,
                            children: `print(result)`,
                          }),
                        ],
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
E();
export {
  w as IfStatementExecutionFlowControls,
  T as IfStatementExecutionFlowVisualization,
};
//# sourceMappingURL=visualization-5721a23bb4e1.js.map
