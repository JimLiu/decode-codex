import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, r as l } from "./control-panel-8a714d48e044.js";
import {
  i as u,
  n as d,
  r as f,
  t as p,
} from "./sort-step-slider-b2fd2288a064.js";
import { n as m, t as h } from "./sort-bar-visualization-b28df80c0a0c.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  s as b,
  t as x,
} from "./model-9ce2e0b98e4f.js";
var S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (s(),
      (S = i()),
      n(),
      c(),
      u(),
      d(),
      m(),
      y(),
      (C = a()),
      (w = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (T = (e, t) => {
        switch (t.phase) {
          case `initial`:
            return e.formatMessage({
              id: `learningBlock.insertionSort.initialHeading`,
              defaultMessage: `Start with one sorted value`,
            });
          case `select`: {
            let n = _(t, t.keyId);
            return e.formatMessage(
              {
                id: `learningBlock.insertionSort.selectHeading`,
                defaultMessage: `Choose {key} as the next key`,
              },
              { key: w(e, n.value) },
            );
          }
          case `compare`: {
            let n = _(t, t.keyId),
              r = _(t, t.comparisonId);
            return t.comparisonOutcome === `shift`
              ? e.formatMessage(
                  {
                    id: `learningBlock.insertionSort.compareShiftHeading`,
                    defaultMessage: `{predecessor} is greater than key {key}: shift it right`,
                  },
                  { key: w(e, n.value), predecessor: w(e, r.value) },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.insertionSort.compareStopHeading`,
                    defaultMessage: `{predecessor} is not greater than key {key}: stop scanning`,
                  },
                  { key: w(e, n.value), predecessor: w(e, r.value) },
                );
          }
          case `shift`: {
            let n = _(t, t.keyId),
              r = _(t, t.comparisonId);
            return e.formatMessage(
              {
                id: `learningBlock.insertionSort.shiftHeading`,
                defaultMessage: `Shift {predecessor} right; key {key} continues left`,
              },
              { key: w(e, n.value), predecessor: w(e, r.value) },
            );
          }
          case `insert`: {
            let n = _(t, t.keyId);
            return t.insertionReason === `front`
              ? e.formatMessage(
                  {
                    id: `learningBlock.insertionSort.insertAtFrontHeading`,
                    defaultMessage: `Key {key} reached the front; place it in the open position`,
                  },
                  { key: w(e, n.value) },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.insertionSort.insertAfterPredecessorHeading`,
                    defaultMessage: `Place key {key} in the open position; the sorted prefix grows`,
                  },
                  { key: w(e, n.value) },
                );
          }
          case `complete`:
            return e.formatMessage({
              id: `learningBlock.insertionSort.completeHeading`,
              defaultMessage: `All seven values are sorted`,
            });
        }
      }),
      (E = (e, t) =>
        t.phase === `select` || t.phase === `compare` || t.phase === `shift`
          ? t.activeEnd === t.items.length - 1
            ? e.formatMessage(
                {
                  id: `learningBlock.insertionSort.finalWorkingBoundary`,
                  defaultMessage: `Sorted before pass: 1–{sortedEnd} · Working through: {activeEnd}`,
                },
                {
                  activeEnd: e.formatNumber(t.activeEnd + 1),
                  sortedEnd: e.formatNumber(t.sortedPrefixEnd + 1),
                },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.insertionSort.workingBoundary`,
                  defaultMessage: `Sorted before pass: 1–{sortedEnd} · Working through: {activeEnd} · Unprocessed starts: {unprocessedStart}`,
                },
                {
                  activeEnd: e.formatNumber(t.activeEnd + 1),
                  sortedEnd: e.formatNumber(t.sortedPrefixEnd + 1),
                  unprocessedStart: e.formatNumber(t.activeEnd + 2),
                },
              )
          : t.phase === `complete`
            ? e.formatMessage(
                {
                  id: `learningBlock.insertionSort.completeBoundary`,
                  defaultMessage: `Sorted prefix: positions 1–{sortedEnd}`,
                },
                { sortedEnd: e.formatNumber(t.sortedPrefixEnd + 1) },
              )
            : t.sortedPrefixEnd === t.items.length - 1
              ? e.formatMessage(
                  {
                    id: `learningBlock.insertionSort.fullSortedBoundary`,
                    defaultMessage: `Sorted prefix: positions 1–{sortedEnd}`,
                  },
                  { sortedEnd: e.formatNumber(t.sortedPrefixEnd + 1) },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.insertionSort.sortedBoundary`,
                    defaultMessage: `Sorted prefix: 1–{sortedEnd} · Unprocessed starts: {unprocessedStart}`,
                  },
                  {
                    sortedEnd: e.formatNumber(t.sortedPrefixEnd + 1),
                    unprocessedStart: e.formatNumber(t.sortedPrefixEnd + 2),
                  },
                )),
      (D = (e, t, n) =>
        `keyId` in e && e.keyId === t
          ? `candidate`
          : `comparisonId` in e && e.comparisonId === t
            ? `comparison`
            : n <= e.activeEnd
              ? `sorted`
              : `remaining`),
      (O = (e, t) =>
        t.items.map((n, r) => ({
          id: n.id,
          label: w(e, n.value),
          positionLabel: e.formatNumber(r + 1),
          role: D(t, n.id, r),
          value: n.value,
        }))),
      (k = (e, t) => {
        let n = t.items
          .map((t, n) =>
            e.formatMessage(
              {
                id: `learningBlock.insertionSort.itemAriaDescription`,
                defaultMessage: `{value} from starting position {originPosition}, now at position {position}`,
              },
              {
                originPosition: e.formatNumber(t.originPosition),
                position: e.formatNumber(n + 1),
                value: w(e, t.value),
              },
            ),
          )
          .join(`, `);
        return e.formatMessage(
          {
            id: `learningBlock.insertionSort.visualizationAriaLabel`,
            defaultMessage: `{heading}. {boundary}. Current order: {order}.`,
          },
          { boundary: E(e, t), heading: T(e, t), order: n },
        );
      }),
      (A = ({ frame: e, intl: n }) => {
        let r = `keyId` in e ? _(e, e.keyId) : null,
          i = `comparisonId` in e ? _(e, e.comparisonId) : null;
        return (0, C.jsxs)(`div`, {
          className: `flex flex-col items-center gap-1`,
          "data-insertion-sort-details": ``,
          children: [
            (0, C.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-center gap-x-2 gap-y-1`,
              children: [
                (0, C.jsx)(t, {
                  id: `learningBlock.insertionSort.progress.pass`,
                  defaultMessage: `Pass {pass} of {total}`,
                  values: {
                    pass: Math.max(1, e.passNumber),
                    total: e.items.length - 1,
                  },
                }),
                (0, C.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
                (0, C.jsx)(t, {
                  id: `learningBlock.insertionSort.progress.sorted`,
                  defaultMessage: `{count} sorted`,
                  values: { count: e.sortedPrefixEnd + 1 },
                }),
              ],
            }),
            (0, C.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-center gap-x-3 gap-y-1`,
              children: [
                (0, C.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1`,
                  children: [
                    (0, C.jsx)(`span`, {
                      className: `size-2 rounded-sm border border-[var(--learning-block-color-primary)]`,
                    }),
                    (0, C.jsx)(t, {
                      id: `learningBlock.insertionSort.legend.sorted`,
                      defaultMessage: `Sorted prefix`,
                    }),
                  ],
                }),
                r
                  ? (0, C.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1`,
                      children: [
                        (0, C.jsx)(`span`, {
                          className: `size-2 rounded-sm border-2 border-[var(--learning-block-color-primary)] bg-[var(--learning-block-accent-surface)]`,
                        }),
                        (0, C.jsx)(t, {
                          id: `learningBlock.insertionSort.legend.key`,
                          defaultMessage: `Key {key}`,
                          values: { key: w(n, r.value) },
                        }),
                      ],
                    })
                  : null,
                i
                  ? (0, C.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1`,
                      children: [
                        (0, C.jsx)(`span`, {
                          className: `size-2 rounded-sm border-2 border-[var(--learning-block-color-primary)]`,
                        }),
                        (0, C.jsx)(t, {
                          id: `learningBlock.insertionSort.legend.comparison`,
                          defaultMessage: `Comparing {value}`,
                          values: { value: w(n, i.value) },
                        }),
                      ],
                    })
                  : null,
              ],
            }),
          ],
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          [s, c] = (0, S.useState)(!1),
          u = a.frame.phase === `complete`,
          d = i.formatMessage({
            id: `learningBlock.insertionSort.traceControlLabel`,
            defaultMessage: `Insertion step`,
          }),
          m = i.formatMessage(
            {
              id: `learningBlock.insertionSort.traceControlValue`,
              defaultMessage: `Step {step} of {total}: {state}`,
            },
            {
              state: T(i, a.frame),
              step: a.values.step + 1,
              total: a.maxStep + 1,
            },
          ),
          h = (e, t = o.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED) => {
            n((t) => {
              let n = v(t);
              return {
                ...n.values,
                step: Math.min(Math.max(Math.round(e), 0), n.maxStep),
              };
            }, t);
          };
        return (
          (0, S.useEffect)(() => {
            if (!s || u) return;
            let e = window.setTimeout(() => {
              h(a.values.step + 1);
            }, 750);
            return () => window.clearTimeout(e);
          }, [a.values.step, u, s]),
          (0, S.useEffect)(() => {
            u && c(!1);
          }, [u]),
          (0, C.jsxs)(l, {
            screenReaderContent: (0, C.jsx)(t, {
              id: `learningBlock.insertionSort.controlsDescription`,
              defaultMessage: `Move through comparisons, shifts, and insertions, play the trace, finish the current pass, or shuffle and restart.`,
            }),
            children: [
              (0, C.jsx)(p, {
                ariaValueText: m,
                label: d,
                max: a.maxStep,
                onChange: (e) => {
                  (c(!1), h(e, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE));
                },
                onInteractionStart: () => c(!1),
                value: a.values.step,
              }),
              (0, C.jsx)(f, {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.insertionSort.actionsLabel`,
                  defaultMessage: `Insertion sort actions`,
                }),
                finishPassDisabled: u,
                isPlaying: s,
                onFinishPass: () => {
                  (c(!1), h(g(a.frames, a.values.step)));
                },
                onPlayPause: () => c((e) => !e),
                onStep: () => {
                  (c(!1), h(a.values.step + 1));
                },
                onShuffle: () => {
                  (c(!1),
                    n(b(a.values), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED));
                },
                playDisabled: u,
                stepDisabled: u,
              }),
            ],
          })
        );
      }),
      (M = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = v(e),
          a =
            t === `thumbnail`
              ? (i.frames[i.frames.length - 1] ?? i.frame)
              : i.frame;
        return (0, C.jsx)(`div`, {
          className: `text-token-text-primary h-full w-full`,
          "data-insertion-sort-phase": a.phase,
          "data-insertion-sort-step": i.values.step,
          children: (0, C.jsx)(h, {
            ariaLabel: k(n, a),
            details: (0, C.jsx)(A, { frame: a, intl: n }),
            heading: T(n, a),
            headerMinHeightPx: 104,
            items: O(n, a),
            maxValue: x,
            presentationMode: t,
            sortedColor: `primary`,
          }),
        });
      }));
  }))();
}
N();
export { j as InsertionSortControls, M as InsertionSortVisualization };
//# sourceMappingURL=visualization-7073a1d36fa5.js.map
