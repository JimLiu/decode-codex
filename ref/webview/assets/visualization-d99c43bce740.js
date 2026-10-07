import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import {
  i as f,
  n as p,
  r as m,
  t as h,
} from "./sort-step-slider-b2fd2288a064.js";
import { n as g, t as _ } from "./sort-bar-visualization-b28df80c0a0c.js";
import { i as v, n as y, r as b } from "./model-37272c97cf25.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (s(),
      (x = i()),
      n(),
      c(),
      f(),
      p(),
      g(),
      v(),
      (S = a()),
      (C = (e, t) => e.map((e) => t.formatNumber(e)).join(`, `)),
      (w = (e, t) =>
        e.kind === `comparison`
          ? e.didSwap
            ? t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.heading.swap`,
                  defaultMessage: `Compare {left} and {right} → swap`,
                },
                {
                  left: t.formatNumber(e.leftValue),
                  right: t.formatNumber(e.rightValue),
                },
              )
            : t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.heading.keep`,
                  defaultMessage: `Compare {left} and {right} → keep order`,
                },
                {
                  left: t.formatNumber(e.leftValue),
                  right: t.formatNumber(e.rightValue),
                },
              )
          : e.kind === `sorted`
            ? t.formatMessage({
                id: `learningBlock.bubbleSort.heading.sorted`,
                defaultMessage: `Sorting complete`,
              })
            : t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.heading.passComplete`,
                  defaultMessage: `Pass {pass} complete`,
                },
                { pass: t.formatNumber(e.pass) },
              )),
      (T = (e, t) =>
        e.kind === `sorted`
          ? e.completionReason === `no-swaps`
            ? t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.details.noSwaps`,
                  defaultMessage: `Pass started {order} · no swaps: every position is sorted`,
                },
                { order: C(e.passStartValues, t) },
              )
            : t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.details.allFixed`,
                  defaultMessage: `Pass started {order} · fixed now: {value} · every position is sorted`,
                },
                {
                  order: C(e.passStartValues, t),
                  value: t.formatNumber(e.fixedValue),
                },
              )
          : e.kind === `comparison`
            ? t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.details.scan`,
                  defaultMessage: `Scan positions {leftPosition}–{rightPosition} in unsorted positions 1–{unsortedEnd} · sorted suffix: {sortedSuffix}`,
                },
                {
                  leftPosition: t.formatNumber(e.comparisonIndex + 1),
                  rightPosition: t.formatNumber(e.comparisonIndex + 2),
                  unsortedEnd: t.formatNumber(e.unsortedEnd),
                  sortedSuffix:
                    e.sortedStart >= e.values.length
                      ? t.formatMessage({
                          id: `learningBlock.bubbleSort.details.sortedSuffixEmpty`,
                          defaultMessage: `empty`,
                        })
                      : t.formatMessage(
                          {
                            id: `learningBlock.bubbleSort.details.sortedSuffixPositions`,
                            defaultMessage: `positions {start}–{end}`,
                          },
                          {
                            start: t.formatNumber(e.sortedStart + 1),
                            end: t.formatNumber(e.values.length),
                          },
                        ),
                },
              )
            : t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.details.passComplete`,
                  defaultMessage: `Pass started {order} · fixed now: {value} · sorted suffix: positions {sortedStart}–{end}`,
                },
                {
                  order: C(e.passStartValues, t),
                  value: t.formatNumber(e.fixedValue),
                  sortedStart: t.formatNumber(e.sortedStart + 1),
                  end: t.formatNumber(e.values.length),
                },
              )),
      (E = (e, t) =>
        e.didSwap
          ? t.formatMessage(
              {
                id: `learningBlock.bubbleSort.caption.swap`,
                defaultMessage: `Result: {resultLeft}, {resultRight}; {candidate} moves one place right`,
              },
              {
                candidate: t.formatNumber(e.candidateValue),
                resultLeft: t.formatNumber(
                  e.values[e.comparisonIndex] ?? e.rightValue,
                ),
                resultRight: t.formatNumber(
                  e.values[e.comparisonIndex + 1] ?? e.leftValue,
                ),
              },
            )
          : t.formatMessage(
              {
                id: `learningBlock.bubbleSort.caption.keep`,
                defaultMessage: `Result: {left}, {right}; no swap is needed`,
              },
              {
                left: t.formatNumber(e.leftValue),
                right: t.formatNumber(e.rightValue),
              },
            )),
      (D = (e, t) =>
        e.kind === `sorted` && e.completionReason === `no-swaps`
          ? t.formatMessage(
              {
                id: `learningBlock.bubbleSort.caption.sortedNoSwaps`,
                defaultMessage: `Pass {pass} made no swaps, so the complete list is already in ascending order`,
              },
              { pass: t.formatNumber(e.pass) },
            )
          : e.kind === `sorted`
            ? t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.caption.sortedAllFixed`,
                  defaultMessage: `Pass {pass} fixes {value}; every value is now in its ascending-order position`,
                },
                {
                  pass: t.formatNumber(e.pass),
                  value: t.formatNumber(e.fixedValue),
                },
              )
            : t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.caption.passComplete`,
                  defaultMessage: `Pass {pass} carries {value} to the right edge of the unsorted section, growing the sorted suffix to {count} {count, plural, one {value} other {values}}`,
                },
                {
                  pass: t.formatNumber(e.pass),
                  value: t.formatNumber(e.fixedValue),
                  count: e.values.length - e.sortedStart,
                },
              )),
      (O = (e, t) => (e.kind === `comparison` ? E(e, t) : D(e, t))),
      (k = (e, t) =>
        e.kind === `comparison`
          ? t.formatMessage(
              {
                id: `learningBlock.bubbleSort.control.stepComparison`,
                defaultMessage: `Pass {pass}: compare {left} and {right}`,
              },
              {
                pass: t.formatNumber(e.pass),
                left: t.formatNumber(e.leftValue),
                right: t.formatNumber(e.rightValue),
              },
            )
          : e.kind === `sorted`
            ? t.formatMessage({
                id: `learningBlock.bubbleSort.control.stepSorted`,
                defaultMessage: `Sorting complete`,
              })
            : t.formatMessage(
                {
                  id: `learningBlock.bubbleSort.control.stepPassComplete`,
                  defaultMessage: `Pass {pass} complete`,
                },
                { pass: t.formatNumber(e.pass) },
              )),
      (A = (e, t) =>
        t.formatMessage(
          {
            id: `learningBlock.bubbleSort.visualization.ariaLabel`,
            defaultMessage: `Bubble sort, pass {pass}. {stateDescription}. Current order: {order}. {sections}.`,
          },
          {
            pass: t.formatNumber(e.pass),
            stateDescription: O(e, t),
            order: C(e.values, t),
            sections: T(e, t),
          },
        )),
      (j = ({ state: e, step: n, timeline: r }) => {
        let i = r
            .slice(0, n + 1)
            .filter((t) => t.kind === `comparison` && t.pass === e.pass),
          a = i.filter((e) => e.didSwap).length,
          o = Math.max(1, e.values.length - e.pass);
        return (0, S.jsxs)(`div`, {
          className: `flex flex-wrap items-center justify-center gap-x-2 gap-y-1`,
          "data-bubble-sort-progress": ``,
          children: [
            (0, S.jsx)(t, {
              id: `learningBlock.bubbleSort.progress.pass`,
              defaultMessage: `Pass {pass}`,
              values: { pass: e.pass },
            }),
            (0, S.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
            (0, S.jsx)(t, {
              id: `learningBlock.bubbleSort.progress.comparisons`,
              defaultMessage: `Comparison {current} of {total}`,
              values: { current: i.length, total: o },
            }),
            (0, S.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
            (0, S.jsx)(t, {
              id: `learningBlock.bubbleSort.progress.swaps`,
              defaultMessage: `{count, plural, one {# swap} other {# swaps}}`,
              values: { count: a },
            }),
          ],
        });
      }),
      (M = (e, t) => {
        let n =
          e.kind === `comparison`
            ? new Set([e.leftValue, e.rightValue])
            : new Set();
        return e.values.map((r, i) => {
          let a = n.has(r)
            ? e.kind === `comparison` && r === e.candidateValue
              ? `candidate`
              : `comparison`
            : i >= e.sortedStart
              ? `sorted`
              : `remaining`;
          return {
            id: r,
            label: t.formatNumber(r),
            positionLabel: t.formatNumber(i + 1),
            role: a,
            value: r,
          };
        });
      }),
      (N = ({ values: e }) => {
        "use forget";
        let t = r(),
          { state: n } = y(e);
        return (0, S.jsx)(d, {
          children: (0, S.jsx)(l, { children: O(n, t) }),
        });
      }),
      (P = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { safeValues: a, state: s, timeline: c } = y(e),
          l = s.kind === `sorted`,
          [d, f] = (0, x.useState)(!1),
          p = i.formatMessage({
            id: `learningBlock.bubbleSort.control.stepLabel`,
            defaultMessage: `Sorting step`,
          }),
          g = (e) => {
            (0, x.startTransition)(() => {
              n(e, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT);
            });
          };
        return (
          (0, x.useEffect)(() => {
            if (!d || l) return;
            let e = window.setTimeout(() => {
              g({ ...a, step: Math.min(a.step + 1, c.length - 1) });
            }, 750);
            return () => window.clearTimeout(e);
          }, [l, d, a, c.length]),
          (0, x.useEffect)(() => {
            l && f(!1);
          }, [l]),
          (0, S.jsxs)(u, {
            screenReaderContent: (0, S.jsx)(t, {
              id: `learningBlock.bubbleSort.controlsDescription`,
              defaultMessage: `Move through adjacent comparisons, finish the current pass, or shuffle the values and restart.`,
            }),
            children: [
              (0, S.jsx)(h, {
                ariaValueText: k(s, i),
                label: p,
                max: c.length - 1,
                value: a.step,
                onChange: (e) => {
                  (f(!1),
                    (0, x.startTransition)(() => {
                      n(
                        { ...a, step: e },
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    }));
                },
                onInteractionStart: () => f(!1),
              }),
              (0, S.jsx)(m, {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.bubbleSort.control.actionsLabel`,
                  defaultMessage: `Bubble sort actions`,
                }),
                finishPassDisabled: l,
                isPlaying: d,
                onFinishPass: () => {
                  (f(!1), g({ ...a, step: b(c, a.step) }));
                },
                onPlayPause: () => f((e) => !e),
                onStep: () => {
                  (f(!1),
                    g({ ...a, step: Math.min(a.step + 1, c.length - 1) }));
                },
                onShuffle: () => {
                  (f(!1),
                    g({ ...a, shuffleIndex: a.shuffleIndex + 1, step: 0 }));
                },
                playDisabled: l,
                stepDisabled: l,
              }),
            ],
          })
        );
      }),
      (F = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { safeValues: i, state: a, timeline: o } = y(e),
          s = t === `thumbnail` ? o[o.length - 1] : a;
        return (0, S.jsx)(_, {
          ariaLabel: A(s, n),
          details: (0, S.jsx)(j, { state: s, step: i.step, timeline: o }),
          heading: w(s, n),
          items: M(s, n),
          maxValue: Math.max(...s.values),
          presentationMode: t,
        });
      }));
  }))();
}
I();
export {
  N as BubbleSortCaption,
  P as BubbleSortControls,
  F as BubbleSortVisualization,
};
//# sourceMappingURL=visualization-d99c43bce740.js.map
