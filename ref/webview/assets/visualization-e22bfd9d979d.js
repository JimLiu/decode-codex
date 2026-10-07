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
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { r as y, t as b } from "./model-775baaf06261.js";
var x, S;
function C() {
  return (C = e(() => {
    ((x = `_heapTree_prkl2_1`), (S = { heapTree: x }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (c(),
      a(),
      r(),
      l(),
      p(),
      h(),
      _(),
      y(),
      C(),
      (w = o()),
      (T = m([
        { value: 0, label: `Insert` },
        { value: 1, label: `Remove root` },
      ])),
      (E = [
        { x: 50, y: 2 },
        { x: 25, y: 23 },
        { x: 75, y: 23 },
        { x: 12.5, y: 44 },
        { x: 37.5, y: 44 },
        { x: 62.5, y: 44 },
        { x: 87.5, y: 44 },
        { x: 6.25, y: 66 },
      ]),
      (D = (e, t) => e.formatNumber(t, { useGrouping: !1 })),
      (O = (e, t) =>
        t === `min-heap`
          ? e.formatMessage({
              id: `learningBlock.binaryHeapOperations.kind.min`,
              defaultMessage: `Min-heap`,
            })
          : e.formatMessage({
              id: `learningBlock.binaryHeapOperations.kind.max`,
              defaultMessage: `Max-heap`,
            })),
      (k = (e, t) => {
        switch (t.phase) {
          case `initial`:
            return e.formatMessage({
              id: `learningBlock.binaryHeapOperations.phase.initial`,
              defaultMessage: `Complete tree, ready`,
            });
          case `append`:
            return e.formatMessage({
              id: `learningBlock.binaryHeapOperations.phase.append`,
              defaultMessage: `Append at the next leaf`,
            });
          case `replace`:
            return e.formatMessage({
              id: `learningBlock.binaryHeapOperations.phase.replace`,
              defaultMessage: `Replace the root`,
            });
          case `compare`:
            return t.shouldSwap
              ? e.formatMessage({
                  id: `learningBlock.binaryHeapOperations.phase.compareSwap`,
                  defaultMessage: `Swap required`,
                })
              : e.formatMessage({
                  id: `learningBlock.binaryHeapOperations.phase.compareStop`,
                  defaultMessage: `Order is valid`,
                });
          case `swap`:
            return t.direction === `up`
              ? e.formatMessage({
                  id: `learningBlock.binaryHeapOperations.phase.swapUp`,
                  defaultMessage: `Sift one level up`,
                })
              : e.formatMessage({
                  id: `learningBlock.binaryHeapOperations.phase.swapDown`,
                  defaultMessage: `Sift one level down`,
                });
          case `complete`:
            return e.formatMessage({
              id: `learningBlock.binaryHeapOperations.phase.complete`,
              defaultMessage: `Heap order restored`,
            });
        }
      }),
      (A = (e, t, n, r) => {
        let i = t.activeIndex === null ? null : t.heap[t.activeIndex],
          a = t.comparisonIndices
            .map((e) => t.heap[e])
            .filter((e) => e !== void 0),
          o =
            n === `min-heap`
              ? e.formatMessage({
                  id: `learningBlock.binaryHeapOperations.priority.smaller`,
                  defaultMessage: `smaller`,
                })
              : e.formatMessage({
                  id: `learningBlock.binaryHeapOperations.priority.larger`,
                  defaultMessage: `larger`,
                });
        if (t.phase === `initial`)
          return r === `insert`
            ? e.formatMessage(
                {
                  id: `learningBlock.binaryHeapOperations.caption.initialInsert`,
                  defaultMessage: `Next leaf {position} keeps the tree complete.`,
                },
                { position: D(e, t.heap.length + 1) },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.binaryHeapOperations.caption.initialRemove`,
                  defaultMessage: `Root {root} leaves; last-leaf key {leaf} will replace it.`,
                },
                {
                  leaf: D(e, t.heap[t.heap.length - 1] ?? 0),
                  root: D(e, t.removedKey ?? 0),
                },
              );
        if (t.phase === `append`)
          return e.formatMessage(
            {
              id: `learningBlock.binaryHeapOperations.caption.append`,
              defaultMessage: `Key {key} enters position {position}; sift upward.`,
            },
            { key: D(e, i ?? 0), position: D(e, (t.activeIndex ?? 0) + 1) },
          );
        if (t.phase === `replace`)
          return e.formatMessage(
            {
              id: `learningBlock.binaryHeapOperations.caption.replace`,
              defaultMessage: `Root {removed} is out; key {key} moves to position 1.`,
            },
            { key: D(e, i ?? 0), removed: D(e, t.removedKey ?? 0) },
          );
        if (t.phase === `compare` && t.direction === `up`)
          return t.shouldSwap
            ? e.formatMessage(
                {
                  id: `learningBlock.binaryHeapOperations.caption.compareUpSwap`,
                  defaultMessage: `Key {key} outranks parent {parent}; swap them.`,
                },
                { key: D(e, i ?? 0), parent: D(e, a[0] ?? 0) },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.binaryHeapOperations.caption.compareUpStop`,
                  defaultMessage: `Key {key} equals parent {parent}; equality is valid, so stop.`,
                },
                { key: D(e, i ?? 0), parent: D(e, a[0] ?? 0) },
              );
        if (t.phase === `compare`) {
          let t =
            a.length === 2
              ? n === `min-heap`
                ? Math.min(...a)
                : Math.max(...a)
              : a[0];
          return e.formatMessage(
            {
              id: `learningBlock.binaryHeapOperations.caption.compareDown`,
              defaultMessage: `Compare {key} with {children}; choose the {priority} child, {child}.`,
            },
            {
              child: D(e, t ?? 0),
              children: e.formatList(
                a.map((t) => D(e, t)),
                { type: `conjunction` },
              ),
              key: D(e, i ?? 0),
              priority: o,
            },
          );
        }
        return t.phase === `swap`
          ? e.formatMessage(
              {
                id: `learningBlock.binaryHeapOperations.caption.swap`,
                defaultMessage: `Only the highlighted parent-child pair changes.`,
              },
              {},
            )
          : e.formatMessage(
              {
                id: `learningBlock.binaryHeapOperations.caption.complete`,
                defaultMessage: `{count, plural, one {# swap} other {# swaps}}; one {direction, select, up {upward} down {downward} other {heap}} path; root access is constant-time.`,
              },
              { count: t.swapCount, direction: r === `insert` ? `up` : `down` },
            );
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = b(e);
        return (0, w.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(u, { variant: `title`, children: k(t, n.frame) }),
            (0, w.jsx)(u, {
              children: A(
                t,
                n.frame,
                n.values.heap_kind,
                n.values.initial_operation,
              ),
            }),
          ],
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = b(e),
          o = T.map((e) => ({
            ...e,
            label:
              e.value === 0
                ? r.formatMessage({
                    id: `learningBlock.binaryHeapOperations.operation.insert`,
                    defaultMessage: `Insert`,
                  })
                : r.formatMessage({
                    id: `learningBlock.binaryHeapOperations.operation.remove`,
                    defaultMessage: `Remove root`,
                  }),
          }));
        return (0, w.jsx)(d, {
          screenReaderContent: (0, w.jsx)(n, {
            id: `learningBlock.binaryHeapOperations.controlsDescription`,
            defaultMessage: `Choose insertion or root removal, then move through each comparison and swap.`,
          }),
          children: (0, w.jsx)(g, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.binaryHeapOperations.operationAria`,
                  defaultMessage: `Heap operation`,
                }),
                max: 1,
                min: 0,
                onChange: (e) => {
                  t(
                    (t) => ({
                      ...t,
                      initial_operation: e === 0 ? `insert` : `remove-root`,
                      step: 0,
                    }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
                options: o,
                step: 1,
                value: a.values.initial_operation === `insert` ? 0 : 1,
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.binaryHeapOperations.stepAria`,
                  defaultMessage: `Heap operation step`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.binaryHeapOperations.stepValue`,
                    defaultMessage: `Step {step} of {total}: {state}`,
                  },
                  {
                    state: k(r, a.frame),
                    step: a.values.step + 1,
                    total: a.maxStep + 1,
                  },
                ),
                max: a.maxStep,
                min: 0,
                onChange: (e) => {
                  t(
                    (t) => ({ ...t, step: Math.round(e) }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
                showValueInput: !1,
                sliderStyle: `stepped`,
                step: 1,
                value: a.values.step,
              },
            ],
          }),
        });
      }),
      (N = (e, t, n) =>
        e.activeIndex === t
          ? `active`
          : e.chosenIndex === t ||
              (e.phase === `initial` &&
                n === `remove-root` &&
                t === e.heap.length - 1)
            ? `priority`
            : e.comparisonIndices.includes(t)
              ? `comparison`
              : `stable`),
      (P = ({ frame: e, intl: n, operation: r }) => {
        let i = e.phase === `initial` && r === `insert`,
          a = e.heap.length + +!!i;
        return (0, w.jsxs)(`div`, {
          className: t(S.heapTree, `relative w-full shrink-0`),
          children: [
            (0, w.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 100 100`,
              children: E.slice(1, a).map((t, n) => {
                let r = n + 1,
                  i = Math.floor((r - 1) / 2),
                  a = E[i];
                if (!a) return null;
                let o =
                    e.activeIndex !== null &&
                    ((e.activeIndex === r && e.comparisonIndices.includes(i)) ||
                      (e.activeIndex === i && e.comparisonIndices.includes(r))),
                  s = o && (e.chosenIndex === r || e.chosenIndex === i);
                return (0, w.jsx)(
                  v,
                  {
                    color: s
                      ? `var(--learning-block-color-companion)`
                      : o
                        ? `var(--learning-block-accent)`
                        : `var(--text-tertiary)`,
                    from: { x: a.x, y: a.y + 10 },
                    opacity: o ? 1 : 0.45,
                    strokeWidth: o ? 1.1 : 0.7,
                    to: { x: t.x, y: t.y + 7 },
                    variant: o ? `solidAccent` : `solidNeutral`,
                  },
                  `edge-${r}`,
                );
              }),
            }),
            E.slice(0, a).map((a, o) => {
              let s = i && o === e.heap.length,
                c = s ? `ghost` : N(e, o, r);
              return (0, w.jsxs)(
                `div`,
                {
                  className: `absolute flex -translate-x-1/2 flex-col items-center`,
                  style: { left: `${a.x}%`, top: `${a.y}%` },
                  children: [
                    (0, w.jsx)(`div`, {
                      className: t(
                        `flex size-8 items-center justify-center rounded-full border-2 text-xs font-semibold sm:size-9`,
                        c === `active` &&
                          `border-[var(--learning-block-accent)] bg-token-bg-primary text-token-text-primary`,
                        c === `priority` &&
                          `border-[var(--learning-block-color-companion)] bg-token-bg-primary text-token-text-primary`,
                        c === `comparison` &&
                          `border-token-border-heavy text-token-text-primary border-dashed bg-token-bg-primary`,
                        c === `stable` &&
                          `border-[var(--learning-block-color-primary)] bg-token-bg-primary text-token-text-primary`,
                        c === `ghost` &&
                          `border-token-border-heavy text-token-text-tertiary border-dashed bg-transparent`,
                      ),
                      children: s ? `+` : D(n, e.heap[o] ?? 0),
                    }),
                    s
                      ? null
                      : (0, w.jsxs)(`span`, {
                          className: `text-token-text-tertiary bg-token-bg-primary relative z-10 px-0.5 text-xs`,
                          children: [`#`, D(n, o + 1)],
                        }),
                  ],
                },
                `node-${o}`,
              );
            }),
          ],
        });
      }),
      (F = ({ frame: e, operation: n }) => {
        let r = e.phase === `initial` && n === `insert`,
          i = e.heap.length + +!!r;
        return (0, w.jsxs)(`div`, {
          className: `relative h-full w-full p-2`,
          children: [
            (0, w.jsxs)(`div`, {
              className: `relative h-[72%] w-full`,
              children: [
                (0, w.jsx)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-0 h-full w-full`,
                  preserveAspectRatio: `none`,
                  viewBox: `0 0 100 100`,
                  children: E.slice(1, i).map((t, n) => {
                    let r = n + 1,
                      i = Math.floor((r - 1) / 2),
                      a = E[i];
                    if (!a) return null;
                    let o =
                      e.activeIndex !== null &&
                      ((e.activeIndex === r &&
                        e.comparisonIndices.includes(i)) ||
                        (e.activeIndex === i &&
                          e.comparisonIndices.includes(r)));
                    return (0, w.jsx)(
                      v,
                      {
                        color: o
                          ? `var(--learning-block-accent)`
                          : `var(--text-tertiary)`,
                        from: { x: a.x, y: a.y + 11 },
                        opacity: o ? 1 : 0.6,
                        strokeWidth: o ? 2 : 1.25,
                        to: { x: t.x, y: t.y + 7 },
                        variant: o ? `solidAccent` : `solidNeutral`,
                      },
                      `thumbnail-edge-${r}`,
                    );
                  }),
                }),
                E.slice(0, i).map((i, a) => {
                  let o = r && a === e.heap.length ? `ghost` : N(e, a, n);
                  return (0, w.jsx)(
                    `span`,
                    {
                      "aria-hidden": `true`,
                      className: t(
                        `absolute size-3 -translate-x-1/2 rounded-full border bg-token-bg-primary`,
                        o === `active` &&
                          `border-[var(--learning-block-accent)] border-2`,
                        o === `priority` &&
                          `border-[var(--learning-block-color-companion)] border-2`,
                        o === `comparison` &&
                          `border-token-border-heavy border-dashed`,
                        o === `stable` &&
                          `border-[var(--learning-block-color-primary)]`,
                        o === `ghost` &&
                          `border-token-border-heavy border-dashed`,
                      ),
                      style: { left: `${i.x}%`, top: `${i.y}%` },
                    },
                    `thumbnail-node-${a}`,
                  );
                }),
              ],
            }),
            (0, w.jsx)(`div`, {
              className: `absolute right-2 bottom-2 left-2 grid grid-cols-8 gap-px`,
              children: Array.from({ length: 8 }, (i, a) => {
                let o = r && a === e.heap.length ? `ghost` : N(e, a, n),
                  s = e.heap[a] !== void 0;
                return (0, w.jsx)(
                  `span`,
                  {
                    "aria-hidden": `true`,
                    className: t(
                      `h-2 rounded-[1px] border bg-token-bg-primary`,
                      o === `active` &&
                        `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`,
                      o === `priority` &&
                        `border-[var(--learning-block-color-companion)]`,
                      o === `comparison` &&
                        `border-token-border-heavy border-dashed`,
                      o === `stable` && s && `border-token-border-heavy`,
                      (!s || o === `ghost`) &&
                        `border-token-border-heavy border-dashed`,
                    ),
                  },
                  `thumbnail-cell-${a}`,
                );
              }),
            }),
          ],
        });
      }),
      (I = ({ values: e, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = b(e),
          s = o.frame,
          c = r === `thumbnail`,
          l = s.heap[0],
          u = o.values.initial_operation,
          d = s.phase === `initial` && u === `insert`,
          f =
            s.phase === `initial` && u === `remove-root`
              ? a.formatMessage(
                  {
                    id: `learningBlock.binaryHeapOperations.status.lastLeaf`,
                    defaultMessage: `last leaf #{position, number}`,
                  },
                  { position: s.heap.length },
                )
              : d
                ? a.formatMessage(
                    {
                      id: `learningBlock.binaryHeapOperations.status.nextLeaf`,
                      defaultMessage: `next leaf #{position, number}`,
                    },
                    { position: s.heap.length + 1 },
                  )
                : s.phase === `complete`
                  ? a.formatMessage({
                      id: `learningBlock.binaryHeapOperations.status.restored`,
                      defaultMessage: `complete + ordered`,
                    })
                  : s.direction === `up`
                    ? a.formatMessage({
                        id: `learningBlock.binaryHeapOperations.status.siftUp`,
                        defaultMessage: `sift up ↑`,
                      })
                    : a.formatMessage({
                        id: `learningBlock.binaryHeapOperations.status.siftDown`,
                        defaultMessage: `sift down ↓`,
                      }),
          p = a.formatMessage(
            {
              id: `learningBlock.binaryHeapOperations.visualizationAria`,
              defaultMessage: `{kind}. {state}. Root {root}. Level-order array: {array}. {status}.`,
            },
            {
              array: a.formatList(
                s.heap.map((e) => D(a, e)),
                { type: `unit` },
              ),
              kind: O(a, o.values.heap_kind),
              root: D(a, l ?? 0),
              state: k(a, s),
              status: f,
            },
          ),
          m =
            o.values.heap_kind === `min-heap`
              ? a.formatMessage({
                  id: `learningBlock.binaryHeapOperations.invariant.min`,
                  defaultMessage: `Min-heap · parent ≤ child`,
                })
              : a.formatMessage({
                  id: `learningBlock.binaryHeapOperations.invariant.max`,
                  defaultMessage: `Max-heap · parent ≥ child`,
                });
        return c
          ? (0, w.jsx)(`div`, {
              "aria-label": p,
              className: `text-token-text-primary h-full w-full`,
              role: `img`,
              children: (0, w.jsx)(F, { frame: s, operation: u }),
            })
          : (0, w.jsxs)(`div`, {
              "aria-label": p,
              "data-learning-block-wide-width": `42rem`,
              className: t(
                `w-full`,
                `text-token-text-primary flex h-full min-w-0 flex-col gap-1 px-6  pb-5`,
              ),
              role: `img`,
              children: [
                (0, w.jsxs)(`div`, {
                  className: `flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs`,
                  children: [
                    (0, w.jsx)(`span`, {
                      className: `text-token-text-secondary font-semibold`,
                      children: m,
                    }),
                    (0, w.jsx)(`span`, {
                      className: `text-token-text-tertiary`,
                      children: (0, w.jsx)(n, {
                        id: `learningBlock.binaryHeapOperations.rootLabel`,
                        defaultMessage: `root {root} · {status}`,
                        values: { root: D(a, l ?? 0), status: f },
                      }),
                    }),
                  ],
                }),
                (0, w.jsx)(P, { frame: s, intl: a, operation: u }),
                (0, w.jsxs)(`div`, {
                  className: `mx-auto flex w-full max-w-[640px] min-w-0 flex-col gap-1`,
                  children: [
                    (0, w.jsxs)(`div`, {
                      className: `text-token-text-secondary flex items-center justify-between text-xs`,
                      children: [
                        (0, w.jsx)(`span`, {
                          className: `font-semibold`,
                          children: (0, w.jsx)(n, {
                            id: `learningBlock.binaryHeapOperations.arrayLabel`,
                            defaultMessage: `Level-order array`,
                          }),
                        }),
                        (0, w.jsx)(`span`, {
                          className: `text-token-text-tertiary`,
                          children: (0, w.jsx)(n, {
                            id: `learningBlock.binaryHeapOperations.positionsLabel`,
                            defaultMessage: `positions {first, number}–{last, number}`,
                            values: { first: 1, last: 8 },
                          }),
                        }),
                      ],
                    }),
                    (0, w.jsx)(`div`, {
                      className: `grid w-full grid-cols-8 gap-1`,
                      children: Array.from({ length: 8 }, (e, n) => {
                        let r = s.heap[n],
                          i = d && n === s.heap.length,
                          o = i ? `ghost` : N(s, n, u);
                        return (0, w.jsxs)(
                          `div`,
                          {
                            className: `flex min-w-0 flex-col items-center`,
                            children: [
                              (0, w.jsx)(`div`, {
                                className: t(
                                  `flex h-8 w-full items-center justify-center rounded-md border text-xs font-semibold sm:h-9`,
                                  o === `active` &&
                                    `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-token-text-primary border-2`,
                                  o === `comparison` &&
                                    `border-token-border-heavy text-token-text-primary border-dashed bg-token-bg-primary`,
                                  o === `priority` &&
                                    `border-[var(--learning-block-color-companion)] bg-token-bg-primary text-token-text-primary border-2`,
                                  o === `stable` &&
                                    `border-token-border-default bg-token-bg-primary text-token-text-primary`,
                                  o === `ghost` &&
                                    `border-token-border-heavy text-token-text-tertiary border-dashed bg-transparent`,
                                ),
                                children: i
                                  ? `+`
                                  : r === void 0
                                    ? `–`
                                    : D(a, r),
                              }),
                              (0, w.jsx)(`span`, {
                                className: `text-token-text-tertiary text-xs`,
                                children: D(a, n + 1),
                              }),
                            ],
                          },
                          `cell-${n}`,
                        );
                      }),
                    }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
L();
export {
  j as BinaryHeapOperationsCaption,
  M as BinaryHeapOperationsControls,
  I as BinaryHeapOperationsVisualization,
};
//# sourceMappingURL=visualization-e22bfd9d979d.js.map
