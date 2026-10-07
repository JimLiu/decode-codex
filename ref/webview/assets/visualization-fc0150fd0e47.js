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
import { o as h, r as g } from "./input-selector-0899bf1ff342.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { i as y, r as b } from "./learning-block-stroke-9948196f3e51.js";
import { o as x, u as S } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as C, t as w } from "./learning-block-path-6cee608f096f.js";
import { n as T, r as E, t as D } from "./button-a9047f567576.js";
import { n as O, t as k } from "./type-161aea9178de.js";
var A, j, M, N, P;
function F() {
  return (F = e(() => {
    (k(),
      (A = O.parameters.initial_counter),
      (j = O.parameters.stopping_bound),
      (M = { min: A.min, max: A.max, step: 1 }),
      (N = (e, t) => {
        let n = Number.isFinite(e) ? e : t.defaultValue;
        return Math.min(t.max, Math.max(t.min, Math.round(n)));
      }),
      (P = (e) => {
        let t = N(e.initial_counter, A),
          n = N(e.stopping_bound, j),
          r = e.update_mode === 1 ? `unchanged` : `increment`,
          i = r === `unchanged` && t < n,
          a = Math.max(0, n - t),
          o = i ? 10 : a * 3 + 2,
          s = Number.isFinite(e.step) ? e.step : 0,
          c = Math.min(o, Math.max(0, Math.round(s)));
        if (i)
          return {
            conditionIsTrue: !0,
            counter: t,
            initialCounter: t,
            iterations: null,
            iterationsCompleted: Math.min(3, Math.floor(c / 3) + +(c % 3 == 2)),
            maxStep: o,
            phase:
              c === o
                ? `repeat`
                : c % 3 == 0
                  ? `test`
                  : c % 3 == 1
                    ? `true`
                    : `update`,
            step: c,
            stoppingBound: n,
            testCounter: t,
            updateMode: r,
          };
        if (c >= a * 3) {
          let e = c - a * 3;
          return {
            conditionIsTrue: !1,
            counter: t + a,
            initialCounter: t,
            iterations: a,
            iterationsCompleted: a,
            maxStep: o,
            phase: e === 0 ? `test` : e === 1 ? `false` : `after`,
            step: c,
            stoppingBound: n,
            testCounter: t + a,
            updateMode: r,
          };
        }
        let l = Math.floor(c / 3),
          u = c % 3,
          d = u === 2,
          f = t + l + +!!d,
          p = t + l;
        return {
          conditionIsTrue: p < n,
          counter: f,
          initialCounter: t,
          iterations: a,
          iterationsCompleted: l + +!!d,
          maxStep: o,
          phase: u === 0 ? `test` : d ? `update` : `true`,
          step: c,
          stoppingBound: n,
          testCounter: p,
          updateMode: r,
        };
      }));
  }))();
}
var I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (c(),
      a(),
      r(),
      E(),
      l(),
      h(),
      _(),
      p(),
      S(),
      C(),
      y(),
      F(),
      (I = o()),
      (L = g([
        { value: 0, label: `Increment` },
        { value: 1, label: `Unchanged` },
      ])),
      (R = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (z = (e, t) => {
        switch (t.phase) {
          case `test`:
            return t.conditionIsTrue
              ? e.formatMessage({
                  id: `learningBlock.whileLoopBooleanCondition.testTrueHeading`,
                  defaultMessage: `Test the condition`,
                })
              : e.formatMessage({
                  id: `learningBlock.whileLoopBooleanCondition.testFalseHeading`,
                  defaultMessage: `Final test is false`,
                });
          case `true`:
            return e.formatMessage({
              id: `learningBlock.whileLoopBooleanCondition.trueHeading`,
              defaultMessage: `Enter the loop body`,
            });
          case `update`:
            return t.updateMode === `increment`
              ? e.formatMessage({
                  id: `learningBlock.whileLoopBooleanCondition.updateHeading`,
                  defaultMessage: `Update and return`,
                })
              : e.formatMessage({
                  id: `learningBlock.whileLoopBooleanCondition.unchangedHeading`,
                  defaultMessage: `No counter change`,
                });
          case `false`:
            return e.formatMessage({
              id: `learningBlock.whileLoopBooleanCondition.falseHeading`,
              defaultMessage: `Exit the loop`,
            });
          case `after`:
            return e.formatMessage({
              id: `learningBlock.whileLoopBooleanCondition.afterHeading`,
              defaultMessage: `Continue after the loop`,
            });
          case `repeat`:
            return e.formatMessage({
              id: `learningBlock.whileLoopBooleanCondition.repeatHeading`,
              defaultMessage: `The condition stays true`,
            });
        }
      }),
      (B = (e, t) => {
        let n = R(e, t.counter),
          r = R(e, t.stoppingBound),
          i = R(e, t.testCounter);
        switch (t.phase) {
          case `test`:
            return t.conditionIsTrue
              ? e.formatMessage(
                  {
                    id: `learningBlock.whileLoopBooleanCondition.testTrueSentence`,
                    defaultMessage: `{counter} < {bound} is true; enter the body.`,
                  },
                  { bound: r, counter: i },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.whileLoopBooleanCondition.testFalseSentence`,
                    defaultMessage: `{counter} < {bound} is false; skip the body.`,
                  },
                  { bound: r, counter: i },
                );
          case `true`:
            return e.formatMessage({
              id: `learningBlock.whileLoopBooleanCondition.trueSentence`,
              defaultMessage: `True runs the body once.`,
            });
          case `update`:
            return t.updateMode === `increment`
              ? e.formatMessage(
                  {
                    id: `learningBlock.whileLoopBooleanCondition.updateSentence`,
                    defaultMessage: `Counter becomes {counter}; retest.`,
                  },
                  { counter: n },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.whileLoopBooleanCondition.unchangedSentence`,
                    defaultMessage: `Counter stays {counter}; retest.`,
                  },
                  { counter: n },
                );
          case `false`:
            return e.formatMessage({
              id: `learningBlock.whileLoopBooleanCondition.falseSentence`,
              defaultMessage: `False skips the body.`,
            });
          case `after`:
            return e.formatMessage(
              {
                id: `learningBlock.whileLoopBooleanCondition.afterSentence`,
                defaultMessage: `{iterations, plural, one {# iteration} other {# iterations}}; counter is {counter}.`,
              },
              { counter: n, iterations: t.iterations ?? 0 },
            );
          case `repeat`:
            return e.formatMessage(
              {
                id: `learningBlock.whileLoopBooleanCondition.repeatSentence`,
                defaultMessage: `Counter stays {counter}; repeat.`,
              },
              { counter: n },
            );
        }
      }),
      (V = (e, t) => {
        let n = R(e, t.initialCounter),
          r = R(e, t.stoppingBound);
        return t.initialCounter >= t.stoppingBound
          ? e.formatMessage(
              {
                id: `learningBlock.whileLoopBooleanCondition.startInitiallyFalse`,
                defaultMessage: `Start at {start}; the condition is already false for bound {bound}, so the body runs zero times.`,
              },
              { bound: r, start: n },
            )
          : t.updateMode === `unchanged`
            ? e.formatMessage(
                {
                  id: `learningBlock.whileLoopBooleanCondition.startRepeats`,
                  defaultMessage: `Start at {start}; the condition stays true for bound {bound} because the counter does not change.`,
                },
                { bound: r, start: n },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.whileLoopBooleanCondition.startTerminates`,
                  defaultMessage: `Start at {start}; the loop executes {iterations, plural, one {# iteration} other {# iterations}} before the condition becomes false at {bound}.`,
                },
                { bound: r, iterations: t.iterations ?? 0, start: n },
              );
      }),
      (H = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = P(e),
          o = L.map((e) => ({
            ...e,
            label:
              e.value === 0
                ? r.formatMessage({
                    id: `learningBlock.whileLoopBooleanCondition.incrementOption`,
                    defaultMessage: `Increment`,
                  })
                : r.formatMessage({
                    id: `learningBlock.whileLoopBooleanCondition.unchangedOption`,
                    defaultMessage: `Unchanged`,
                  }),
          }));
        return (0, I.jsxs)(d, {
          screenReaderContent: (0, I.jsx)(n, {
            id: `learningBlock.whileLoopBooleanCondition.controlsDescription`,
            defaultMessage: `Choose a starting counter and body update, then advance through each condition test, branch, update, exit, or repeated true condition. Changing either choice restarts the trace.`,
          }),
          children: [
            (0, I.jsx)(v, {
              inputs: [
                {
                  ...M,
                  sliderStyle: `stepped`,
                  variable: r.formatMessage({
                    id: `learningBlock.whileLoopBooleanCondition.startControl`,
                    defaultMessage: `Start`,
                  }),
                  value: a.initialCounter,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.whileLoopBooleanCondition.startAriaLabel`,
                    defaultMessage: `Starting counter`,
                  }),
                  ariaValueText: V(r, a),
                  onChange: (e) => {
                    t(
                      (t) => ({
                        ...t,
                        initial_counter: Math.round(e),
                        step: 0,
                      }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                },
                {
                  min: 0,
                  max: 1,
                  step: 1,
                  value: a.updateMode === `increment` ? 0 : 1,
                  options: o,
                  variable: r.formatMessage({
                    id: `learningBlock.whileLoopBooleanCondition.updateControl`,
                    defaultMessage: `Update`,
                  }),
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.whileLoopBooleanCondition.updateAriaLabel`,
                    defaultMessage: `Body update`,
                  }),
                  onChange: (e) => {
                    t(
                      (t) => ({ ...t, step: 0, update_mode: Math.round(e) }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                },
              ],
            }),
            (0, I.jsxs)(T, {
              columns: 2,
              children: [
                (0, I.jsx)(D, {
                  disabled: a.step === 0,
                  onClick: () =>
                    t(
                      (e) => ({ ...e, step: 0 }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED,
                    ),
                  children: (0, I.jsx)(n, {
                    id: `learningBlock.whileLoopBooleanCondition.reset`,
                    defaultMessage: `Restart`,
                  }),
                }),
                (0, I.jsx)(D, {
                  disabled: a.step >= a.maxStep,
                  onClick: () =>
                    t((e) => {
                      let t = P(e);
                      return { ...e, step: Math.min(t.maxStep, t.step + 1) };
                    }, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED),
                  children: (0, I.jsx)(n, {
                    id: `learningBlock.whileLoopBooleanCondition.next`,
                    defaultMessage: `Next step`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (U = ({ values: e }) => {
        let t = i(),
          n = P(e);
        return (0, I.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, I.jsx)(u, { variant: `title`, children: z(t, n) }),
            (0, I.jsx)(u, { children: B(t, n) }),
          ],
        });
      }),
      (W = ({ values: e, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = P(e),
          s = r === `thumbnail`,
          c = o.phase === `test`,
          l = o.phase === `true`,
          u = o.phase === `update` || o.phase === `repeat`,
          d = o.phase === `false` || o.phase === `after`,
          f = o.phase === `after`,
          p = o.conditionIsTrue
            ? a.formatMessage({
                id: `learningBlock.whileLoopBooleanCondition.trueResult`,
                defaultMessage: `True`,
              })
            : a.formatMessage({
                id: `learningBlock.whileLoopBooleanCondition.falseResult`,
                defaultMessage: `False`,
              }),
          h =
            o.phase === `update`
              ? a.formatMessage({
                  id: `learningBlock.whileLoopBooleanCondition.lastTest`,
                  defaultMessage: `Last test`,
                })
              : a.formatMessage({
                  id: `learningBlock.whileLoopBooleanCondition.condition`,
                  defaultMessage: `Condition`,
                }),
          g = a.formatMessage(
            {
              id: `learningBlock.whileLoopBooleanCondition.visualSummary`,
              defaultMessage: `While-loop flowchart. Counter {counter}. {testLabel} compares {testedCounter} with {bound} and is {result}. {heading}. {completed, plural, one {# iteration has} other {# iterations have}} completed.`,
            },
            {
              bound: R(a, o.stoppingBound),
              completed: o.iterationsCompleted,
              counter: R(a, o.counter),
              heading: z(a, o),
              result: p,
              testedCounter: R(a, o.testCounter),
              testLabel: h,
            },
          );
        return (0, I.jsx)(`div`, {
          role: `img`,
          "aria-label": g,
          "data-learning-block-wide-width": `42rem`,
          className: t(
            `text-token-text-primary relative mx-auto w-full min-w-0`,
            s ? `max-w-[360px] p-1` : `px-6 pb-6`,
          ),
          style: { height: s ? 80 : 248 },
          children: (0, I.jsxs)(`div`, {
            className: `relative h-full w-full`,
            children: [
              (0, I.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 h-full w-full overflow-visible`,
                viewBox: `0 0 500 250`,
                preserveAspectRatio: `none`,
                children: [
                  (0, I.jsx)(b, {
                    from: { x: 210, y: 12 },
                    to: { x: 210, y: 27 },
                    variant:
                      c && o.step === 0 ? `roundedArrowAccent` : `solidNeutral`,
                    opacity: c && o.step === 0 ? 1 : 0.48,
                    vectorEffect: `non-scaling-stroke`,
                  }),
                  (0, I.jsx)(`polygon`, {
                    points: `210,27 318,80 210,133 102,80`,
                    fill: c
                      ? `var(--learning-block-accent-surface)`
                      : `var(--bg-primary)`,
                    stroke: c
                      ? `var(--learning-block-accent)`
                      : `var(--text-secondary)`,
                    strokeWidth: c ? 2 : 1.5,
                    vectorEffect: `non-scaling-stroke`,
                  }),
                  (0, I.jsx)(b, {
                    from: { x: 210, y: 133 },
                    to: { x: 210, y: 158 },
                    variant: l ? `roundedArrowAccent` : `guideDashed`,
                    opacity: l ? 1 : 0.42,
                    vectorEffect: `non-scaling-stroke`,
                  }),
                  (0, I.jsx)(`rect`, {
                    x: `114`,
                    y: `160`,
                    width: `192`,
                    height: `48`,
                    rx: `8`,
                    fill:
                      l || u
                        ? `var(--learning-block-accent-surface)`
                        : `var(--bg-primary)`,
                    stroke:
                      l || u
                        ? `var(--learning-block-accent)`
                        : `var(--text-secondary)`,
                    strokeWidth: l || u ? 2 : 1.5,
                    vectorEffect: `non-scaling-stroke`,
                  }),
                  (0, I.jsx)(w, {
                    points: [
                      { x: 114, y: 184 },
                      { x: 42, y: 184 },
                      { x: 42, y: 80 },
                      { x: 100, y: 80 },
                    ],
                    variant: u ? `roundedArrowAccent` : `guideDashed`,
                    opacity: u ? 1 : 0.42,
                    vectorEffect: `non-scaling-stroke`,
                  }),
                  (0, I.jsx)(w, {
                    points: [
                      { x: 318, y: 80 },
                      { x: 416, y: 80 },
                      { x: 416, y: 204 },
                    ],
                    variant: d ? `roundedArrowAccent` : `guideDashed`,
                    opacity: d ? 1 : 0.42,
                    vectorEffect: `non-scaling-stroke`,
                  }),
                  (0, I.jsx)(`rect`, {
                    x: `332`,
                    y: `206`,
                    width: `162`,
                    height: `38`,
                    rx: `8`,
                    fill: f
                      ? `var(--learning-block-accent-surface)`
                      : `var(--bg-primary)`,
                    stroke: f
                      ? `var(--learning-block-accent)`
                      : `var(--text-secondary)`,
                    strokeWidth: f ? 2 : 1.5,
                    vectorEffect: `non-scaling-stroke`,
                  }),
                ],
              }),
              s
                ? null
                : (0, I.jsxs)(I.Fragment, {
                    children: [
                      (0, I.jsx)(`div`, {
                        className: `text-token-text-secondary absolute top-0 -translate-x-1/2 text-xs font-semibold`,
                        style: { left: `42%` },
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.whileLoopBooleanCondition.entry`,
                          defaultMessage: `Entry`,
                        }),
                      }),
                      (0, I.jsxs)(`div`, {
                        className: `absolute flex min-w-0 flex-col items-center justify-center gap-1 text-center`,
                        style: {
                          height: `24%`,
                          left: `21%`,
                          top: `20%`,
                          width: `42%`,
                        },
                        children: [
                          (0, I.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs font-semibold`,
                            children: h,
                          }),
                          (0, I.jsxs)(`span`, {
                            className: `flex min-w-0 items-center justify-center gap-1`,
                            children: [
                              (0, I.jsx)(m, {
                                className: `text-token-text-primary text-xs font-semibold`,
                                latex: `${o.testCounter} < ${o.stoppingBound}`,
                              }),
                              (0, I.jsx)(`span`, {
                                className: t(
                                  `text-xs font-semibold`,
                                  o.conditionIsTrue
                                    ? `text-[var(--learning-block-color-primary)]`
                                    : `text-[var(--learning-block-accent)]`,
                                ),
                                children: p,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, I.jsx)(x, {
                        "aria-hidden": !0,
                        className: `absolute z-10 -translate-y-1/2`,
                        pointerSide: `bottom`,
                        pointerHeight: 0,
                        bodyHeight: 18,
                        paddingX: 4,
                        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        contentClassName: `text-xs font-semibold text-token-text-primary`,
                        style: { left: `40%`, top: `58%` },
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.whileLoopBooleanCondition.trueBranch`,
                          defaultMessage: `True`,
                        }),
                      }),
                      (0, I.jsxs)(`div`, {
                        className: `text-token-text-primary absolute flex min-w-0 flex-col items-center justify-center gap-0.5 px-1 text-center`,
                        style: {
                          height: `19.2%`,
                          left: `22.8%`,
                          top: `64%`,
                          width: `38.4%`,
                        },
                        children: [
                          (0, I.jsx)(`span`, {
                            className: `text-xs font-semibold`,
                            children: (0, I.jsx)(n, {
                              id: `learningBlock.whileLoopBooleanCondition.body`,
                              defaultMessage: `Loop body`,
                            }),
                          }),
                          (0, I.jsx)(m, {
                            className: `text-token-text-secondary text-xs`,
                            latex:
                              o.updateMode === `increment`
                                ? `c \\leftarrow c + 1`
                                : `c \\leftarrow c`,
                          }),
                        ],
                      }),
                      (0, I.jsx)(x, {
                        "aria-hidden": !0,
                        className: `absolute z-10 -translate-y-1/2`,
                        pointerSide: `bottom`,
                        pointerHeight: 0,
                        bodyHeight: 18,
                        paddingX: 4,
                        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        contentClassName: `text-xs font-semibold text-token-text-primary`,
                        style: { left: `69%`, top: `28%` },
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.whileLoopBooleanCondition.falseBranch`,
                          defaultMessage: `False`,
                        }),
                      }),
                      (0, I.jsx)(`div`, {
                        className: `text-token-text-primary absolute flex min-w-0 items-center justify-center px-2 text-center text-xs font-semibold`,
                        style: {
                          height: `15.2%`,
                          left: `66.4%`,
                          top: `82.4%`,
                          width: `32.4%`,
                        },
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.whileLoopBooleanCondition.after`,
                          defaultMessage: `After loop`,
                        }),
                      }),
                      (0, I.jsxs)(`div`, {
                        className: `border-token-border-default bg-token-bg-primary absolute top-0 right-0 inline-flex min-h-6 max-w-[45%] items-center gap-1 rounded-full border px-2 text-xs font-semibold`,
                        children: [
                          (0, I.jsx)(`span`, {
                            className: `text-token-text-secondary`,
                            children: (0, I.jsx)(n, {
                              id: `learningBlock.whileLoopBooleanCondition.counter`,
                              defaultMessage: `Counter`,
                            }),
                          }),
                          (0, I.jsx)(`span`, {
                            className: `text-token-text-primary`,
                            children: R(a, o.counter),
                          }),
                        ],
                      }),
                      f
                        ? null
                        : (0, I.jsx)(`div`, {
                            className: `text-token-text-secondary absolute bottom-0 left-0 text-xs font-semibold`,
                            children: (0, I.jsx)(n, {
                              id: `learningBlock.whileLoopBooleanCondition.progress`,
                              defaultMessage: `Completed: {completed}`,
                              values: {
                                completed: R(a, o.iterationsCompleted),
                              },
                            }),
                          }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
G();
export {
  U as WhileLoopCaption,
  H as WhileLoopControls,
  W as WhileLoopVisualization,
};
//# sourceMappingURL=visualization-fc0150fd0e47.js.map
