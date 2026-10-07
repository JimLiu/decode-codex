import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
var v, y, b, x, S;
function C() {
  return (C = e(() => {
    ((v = {
      0: [4, 1, 7, 3, 6, 2, 5],
      1: [1, 2, 3, 4, 5, 6, 7],
      2: [7, 6, 5, 4, 3, 2, 1],
    }),
      (y = (e, t, n) => Math.min(Math.max(e, t), n)),
      (b = (e) => y(Number.isFinite(e) ? Math.round(e ?? 0) : 0, 0, 2)),
      (x = (e) => {
        let t = [...v[e]],
          n = [],
          r = new Set(),
          i = 0,
          a = 0,
          o = (e, o, s, c, l, u, d, f, p = null, m = null, h = null) => {
            n.push({
              comparisons: i,
              depth: u,
              fixed: [...r],
              high: s,
              left: c,
              low: o,
              phase: e,
              pivot: d,
              pivotIndex: f,
              right: l,
              scanIndex: p,
              scanPassed: m,
              split: h,
              swaps: a,
              values: [...t],
            });
          },
          s = (e, n, c) => {
            if (e > n) return;
            if (e === n) {
              (r.add(e), o(`singleton`, e, n, e, n, c, t[e] ?? null, e));
              return;
            }
            let l = t[e];
            if (l === void 0) return;
            let u = e + 1,
              d = n;
            for (o(`select`, e, n, u, d, c, l, e); u <= d; ) {
              for (; u <= d; ) {
                let r = t[u];
                if (r === void 0) break;
                i += 1;
                let a = r < l;
                if ((o(`compare-left`, e, n, u, d, c, l, e, u, a), !a)) break;
                u += 1;
              }
              for (; u <= d; ) {
                let r = t[d];
                if (r === void 0) break;
                i += 1;
                let a = r > l;
                if ((o(`compare-right`, e, n, u, d, c, l, e, d, a), !a)) break;
                --d;
              }
              if (u >= d) break;
              let r = t[u],
                s = t[d];
              if (r === void 0 || s === void 0) break;
              ((t[u] = s),
                (t[d] = r),
                (a += 1),
                o(`swap`, e, n, u, d, c, l, e),
                (u += 1),
                --d);
            }
            let f = d,
              p = t[f];
            p !== void 0 &&
              ((t[e] = p),
              (t[f] = l),
              f !== e && (a += 1),
              r.add(f),
              o(`partition`, e, n, f, f, c, l, f, null, null, [f - e, n - f]),
              s(e, f - 1, c + 1),
              s(f + 1, n, c + 1));
          };
        return (
          s(0, t.length - 1, 0),
          o(`complete`, 0, -1, 0, -1, 0, null, null),
          n
        );
      }),
      (S = (e) => {
        let t = b(e.arrangement),
          n = x(t),
          r = n.length - 1,
          i = y(Number.isFinite(e.step) ? Math.round(e.step ?? 0) : 0, 0, r);
        return {
          arrangement: t,
          frame: n[i] ?? n[0],
          frames: n,
          maxStep: r,
          step: i,
        };
      }));
  }))();
}
var w, T;
function E() {
  return (E = e(() => {
    ((w = `_arrayCell_17834_1`), (T = { arrayCell: w }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      g(),
      C(),
      E(),
      (D = s()),
      (O = h([
        { value: 0, label: `Mixed` },
        { value: 1, label: `Sorted` },
        { value: 2, label: `Reverse` },
      ])),
      (k = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (A = (e, n) =>
        e.formatMessage(
          t(
            n === `left`
              ? {
                  id: `learningBlock.quicksort.leftMarker`,
                  defaultMessage: `L`,
                }
              : n === `right`
                ? {
                    id: `learningBlock.quicksort.rightMarker`,
                    defaultMessage: `R`,
                  }
                : {
                    id: `learningBlock.quicksort.pivotMarker`,
                    defaultMessage: `P`,
                  },
          ),
        )),
      (j = (e, t) => {
        switch (t.phase) {
          case `select`:
            return e.formatMessage(
              {
                id: `learningBlock.quicksort.select`,
                defaultMessage: `Choose pivot {pivot, number}`,
              },
              { pivot: t.pivot },
            );
          case `compare-left`:
          case `compare-right`: {
            let n = t.scanIndex === null ? null : t.values[t.scanIndex],
              r = t.phase === `compare-left`;
            return e.formatMessage(
              {
                id: `learningBlock.quicksort.compare`,
                defaultMessage: `{side}: {value, number} {relation} pivot {pivot, number}`,
              },
              {
                pivot: t.pivot,
                relation: r
                  ? t.scanPassed
                    ? `<`
                    : `>`
                  : t.scanPassed
                    ? `>`
                    : `<`,
                side: A(e, r ? `left` : `right`),
                value: n,
              },
            );
          }
          case `swap`:
            return e.formatMessage(
              {
                id: `learningBlock.quicksort.swap`,
                defaultMessage: `Exchanged {left, number} and {right, number}`,
              },
              { left: t.values[t.left], right: t.values[t.right] },
            );
          case `partition`:
            return e.formatMessage(
              {
                id: `learningBlock.quicksort.partition`,
                defaultMessage: `Pivot {pivot, number} fixed · {left, number} | {right, number}`,
              },
              {
                left: t.split?.[0] ?? 0,
                pivot: t.pivot,
                right: t.split?.[1] ?? 0,
              },
            );
          case `singleton`:
            return e.formatMessage({
              id: `learningBlock.quicksort.singleton`,
              defaultMessage: `One value is already sorted`,
            });
          case `complete`:
            return e.formatMessage({
              id: `learningBlock.quicksort.complete`,
              defaultMessage: `All values are sorted`,
            });
        }
      }),
      (M = (e, t) => {
        switch (t.phase) {
          case `select`:
            return e.formatMessage(
              {
                id: `learningBlock.quicksort.selectCaption`,
                defaultMessage: `Scan positions {low, number}–{high, number} inward.`,
              },
              { high: t.high + 1, low: t.low + 1 },
            );
          case `compare-left`:
            return t.scanPassed
              ? e.formatMessage(
                  {
                    id: `learningBlock.quicksort.leftPassCaption`,
                    defaultMessage: `Smaller value: {left} moves right.`,
                  },
                  { left: A(e, `left`) },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.quicksort.leftStopCaption`,
                    defaultMessage: `Larger value: {left} stops.`,
                  },
                  { left: A(e, `left`) },
                );
          case `compare-right`:
            return t.scanPassed
              ? e.formatMessage(
                  {
                    id: `learningBlock.quicksort.rightPassCaption`,
                    defaultMessage: `Larger value: {right} moves left.`,
                  },
                  { right: A(e, `right`) },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.quicksort.rightStopCaption`,
                    defaultMessage: `Smaller value: {right} stops.`,
                  },
                  { right: A(e, `right`) },
                );
          case `swap`:
            return e.formatMessage({
              id: `learningBlock.quicksort.swapCaption`,
              defaultMessage: `Values now match their sides.`,
            });
          case `partition`: {
            let [n, r] = t.split ?? [0, 0];
            return n <= 1 && r <= 1
              ? e.formatMessage({
                  id: `learningBlock.quicksort.partitionBothDoneCaption`,
                  defaultMessage: `Both sides are already sorted.`,
                })
              : n <= 1
                ? e.formatMessage(
                    {
                      id: `learningBlock.quicksort.partitionLeftDoneCaption`,
                      defaultMessage: `{left, plural, =0 {Left empty} one {Left has one} other {Left done}}; partition right.`,
                    },
                    { left: n },
                  )
                : r <= 1
                  ? e.formatMessage(
                      {
                        id: `learningBlock.quicksort.partitionRightDoneCaption`,
                        defaultMessage: `{right, plural, =0 {Right empty} one {Right has one} other {Right done}}; partition left.`,
                      },
                      { right: r },
                    )
                  : e.formatMessage({
                      id: `learningBlock.quicksort.partitionBothActiveCaption`,
                      defaultMessage: `Partition both sides.`,
                    });
          }
          case `singleton`:
            return e.formatMessage({
              id: `learningBlock.quicksort.singletonCaption`,
              defaultMessage: `No comparisons or merge step are needed.`,
            });
          case `complete`:
            return e.formatMessage(
              {
                id: `learningBlock.quicksort.completeCaption`,
                defaultMessage: `{comparisons, plural, one {# comparison} other {# comparisons}} · {swaps, number} exchanges.`,
              },
              { comparisons: t.comparisons, swaps: t.swaps },
            );
        }
      }),
      (N = (e, t) => {
        if (e.fixed.includes(t)) return `fixed`;
        if (t < e.low || t > e.high) return `outside`;
        if (e.phase === `partition` && e.pivotIndex !== null)
          return t < e.pivotIndex ? `smaller` : `larger`;
        if (t === e.pivotIndex) return `pivot`;
        if (e.phase === `swap`) {
          if (t === e.left) return `smaller`;
          if (t === e.right) return `larger`;
        }
        return t > e.low && t < e.left
          ? `smaller`
          : t > e.right && t <= e.high
            ? `larger`
            : `unknown`;
      }),
      (P = ({ values: e, presentationMode: t }) => {
        let i = a(),
          o = S(e).frame,
          s = j(i, o),
          c =
            o.phase === `complete`
              ? i.formatMessage({
                  id: `learningBlock.quicksort.noActiveRange`,
                  defaultMessage: `Complete`,
                })
              : i.formatMessage(
                  {
                    id: `learningBlock.quicksort.activeRange`,
                    defaultMessage: `Active: {low, number}–{high, number}`,
                  },
                  { high: o.high + 1, low: o.low + 1 },
                ),
          l = i.formatMessage(
            {
              id: `learningBlock.quicksort.visualAria`,
              defaultMessage: `{heading}. {activeRange}. Current order: {order}. {caption}`,
            },
            {
              activeRange: c,
              caption: M(i, o),
              heading: s,
              order: i.formatList(
                o.values.map((e) => k(i, e)),
                { type: `conjunction` },
              ),
            },
          );
        if (t === `thumbnail`) {
          let e = o.pivotIndex ?? Math.floor(o.values.length / 2),
            t = new Set(
              [e - 1, e, e + 1].filter((e) => e >= 0 && e < o.values.length),
            );
          for (let e of [0, o.values.length - 1]) t.size < 3 && t.add(e);
          let r = [...t].sort((e, t) => e - t);
          return (0, D.jsx)(`div`, {
            "aria-label": l,
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-2`,
            role: `img`,
            children: (0, D.jsxs)(`div`, {
              className: `w-full max-w-[76px]`,
              children: [
                (0, D.jsx)(`div`, {
                  className: `grid grid-cols-3 gap-1`,
                  dir: `ltr`,
                  children: r.map((e) => {
                    let t = N(o, e),
                      r =
                        t === `pivot`
                          ? `var(--learning-block-accent)`
                          : t === `smaller`
                            ? `var(--learning-block-color-secondary)`
                            : t === `larger`
                              ? `var(--learning-block-color-primary)`
                              : t === `fixed`
                                ? `var(--learning-block-color-companion)`
                                : `var(--text-tertiary)`,
                      i = o.values[e] ?? 0;
                    return (0, D.jsx)(
                      `div`,
                      {
                        className: n(
                          `flex h-7 min-w-0 items-end justify-center rounded-sm border pb-1`,
                          t === `outside` &&
                            `border-token-border-light text-token-text-tertiary`,
                          t === `unknown` && `border-token-border-heavy`,
                          t === `fixed` &&
                            `border-2 border-[var(--learning-block-color-companion)]`,
                          t === `smaller` &&
                            `border-[var(--learning-block-color-secondary)]`,
                          t === `larger` &&
                            `border-[var(--learning-block-color-primary)]`,
                          t === `pivot` &&
                            `border-2 border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`,
                        ),
                        children: (0, D.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `w-1.5 rounded-sm`,
                          style: {
                            backgroundColor: r,
                            height: `${20 + (i / 7) * 65}%`,
                          },
                        }),
                      },
                      e,
                    );
                  }),
                }),
                (0, D.jsx)(`div`, {
                  className: `mt-1 grid grid-cols-3 gap-1`,
                  children: r.map((e) => {
                    let t = N(o, e);
                    return (0, D.jsx)(
                      `span`,
                      {
                        className: n(
                          `h-1 rounded-full`,
                          t === `pivot` && `bg-[var(--learning-block-accent)]`,
                          t === `smaller` &&
                            `bg-[var(--learning-block-color-secondary)]`,
                          t === `larger` &&
                            `bg-[var(--learning-block-color-primary)]`,
                          t === `fixed` &&
                            `bg-[var(--learning-block-color-companion)]`,
                        ),
                      },
                      e,
                    );
                  }),
                }),
              ],
            }),
          });
        }
        return (0, D.jsx)(`div`, {
          "aria-label": l,
          "data-learning-block-wide-width": `44rem`,
          className: n(
            `min-w-0`,
            `text-token-text-primary flex h-full w-full items-center justify-center px-6 pb-6`,
          ),
          "data-quicksort-phase": o.phase,
          role: `img`,
          children: (0, D.jsxs)(`div`, {
            className: `flex w-full max-w-[590px] flex-col items-center gap-4`,
            children: [
              (0, D.jsxs)(`div`, {
                className: `text-token-text-secondary flex min-h-6 w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs`,
                children: [
                  (0, D.jsx)(`span`, { children: c }),
                  (0, D.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
                  (0, D.jsx)(`span`, {
                    children: (0, D.jsx)(r, {
                      id: `learningBlock.quicksort.depth`,
                      defaultMessage: `Depth {depth, number}`,
                      values: { depth: o.depth },
                    }),
                  }),
                  (0, D.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
                  (0, D.jsx)(`span`, {
                    children: (0, D.jsx)(r, {
                      id: `learningBlock.quicksort.fixed`,
                      defaultMessage: `{count, number} fixed`,
                      values: { count: o.fixed.length },
                    }),
                  }),
                ],
              }),
              (0, D.jsxs)(`div`, {
                className: `w-full`,
                children: [
                  (0, D.jsx)(`div`, {
                    className: `mb-2 grid grid-cols-7 gap-1 sm:gap-2`,
                    children: o.values.map((e, t) =>
                      (0, D.jsx)(
                        `div`,
                        {
                          className: n(
                            `h-1 rounded-full`,
                            t >= o.low && t <= o.high
                              ? `bg-[var(--learning-block-accent)]`
                              : `bg-token-border-light`,
                          ),
                        },
                        t,
                      ),
                    ),
                  }),
                  (0, D.jsx)(`div`, {
                    className: `grid grid-cols-7 gap-1 sm:gap-2`,
                    dir: `ltr`,
                    children: o.values.map((e, t) => {
                      let r = N(o, t),
                        a = o.scanIndex === t,
                        s =
                          o.phase === `swap` && (o.left === t || o.right === t);
                      return (0, D.jsxs)(
                        `div`,
                        {
                          className: `flex min-w-0 flex-col items-center gap-2`,
                          children: [
                            (0, D.jsx)(`div`, {
                              className: n(
                                T.arrayCell,
                                `flex h-14 w-full items-center justify-center rounded-lg border text-lg transition-colors duration-200 motion-reduce:transition-none`,
                                r === `outside` &&
                                  `border-token-border-light text-token-text-tertiary`,
                                r === `unknown` && `border-token-border-heavy`,
                                r === `smaller` &&
                                  `border-[var(--learning-block-color-secondary)]`,
                                r === `larger` &&
                                  `border-[var(--learning-block-color-primary)]`,
                                r === `fixed` &&
                                  `border-2 border-[var(--learning-block-color-companion)] font-semibold`,
                                r === `pivot` &&
                                  `border-2 border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] font-semibold`,
                                (a || s) &&
                                  `ring-2 ring-[var(--learning-block-accent)] ring-offset-2`,
                              ),
                              children: k(i, e),
                            }),
                            (0, D.jsx)(`div`, {
                              className: `text-token-text-tertiary h-4 text-xs`,
                              children:
                                r === `pivot`
                                  ? A(i, `pivot`)
                                  : r === `fixed`
                                    ? `✓`
                                    : r === `smaller`
                                      ? `<`
                                      : r === `larger`
                                        ? `>`
                                        : k(i, t + 1),
                            }),
                          ],
                        },
                        t,
                      );
                    }),
                  }),
                  (0, D.jsx)(`div`, {
                    className: `mt-1 grid min-h-7 grid-cols-7 gap-1 text-center text-xs font-semibold sm:gap-2`,
                    children: o.values.map((e, t) => {
                      let r = o.left === t,
                        a = o.right === t;
                      return o.phase === `complete` || o.phase === `singleton`
                        ? (0, D.jsx)(`span`, {}, t)
                        : (0, D.jsx)(
                            `span`,
                            {
                              className: n(
                                r || a
                                  ? `text-[var(--learning-block-accent)]`
                                  : `text-token-text-tertiary`,
                              ),
                              children:
                                r && a
                                  ? `↑ ${A(i, `left`)}·${A(i, `right`)}`
                                  : r
                                    ? `↑ ${A(i, `left`)}`
                                    : a
                                      ? `↑ ${A(i, `right`)}`
                                      : ``,
                            },
                            t,
                          );
                    }),
                  }),
                  (0, D.jsxs)(`div`, {
                    className: `text-token-text-secondary mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs`,
                    children: [
                      (0, D.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1`,
                        children: [
                          (0, D.jsx)(`span`, {
                            className: `size-2 rounded-sm border border-[var(--learning-block-color-secondary)]`,
                          }),
                          (0, D.jsx)(r, {
                            id: `learningBlock.quicksort.smaller`,
                            defaultMessage: `Smaller`,
                          }),
                        ],
                      }),
                      (0, D.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1`,
                        children: [
                          (0, D.jsx)(`span`, {
                            className: `size-2 rounded-sm border-2 border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`,
                          }),
                          (0, D.jsx)(r, {
                            id: `learningBlock.quicksort.pivot`,
                            defaultMessage: `Pivot`,
                          }),
                        ],
                      }),
                      (0, D.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1`,
                        children: [
                          (0, D.jsx)(`span`, {
                            className: `size-2 rounded-sm border border-[var(--learning-block-color-primary)]`,
                          }),
                          (0, D.jsx)(r, {
                            id: `learningBlock.quicksort.larger`,
                            defaultMessage: `Larger`,
                          }),
                        ],
                      }),
                      (0, D.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1`,
                        children: [
                          (0, D.jsx)(`span`, {
                            "aria-hidden": `true`,
                            className: `text-xs font-semibold text-[var(--learning-block-color-companion)]`,
                            children: `✓`,
                          }),
                          (0, D.jsx)(r, {
                            id: `learningBlock.quicksort.fixedLegend`,
                            defaultMessage: `Fixed`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (F = ({ values: e }) => {
        let t = a(),
          n = S(e).frame;
        return (0, D.jsxs)(p, {
          reserveLines: 3,
          children: [
            (0, D.jsx)(d, { variant: `title`, children: j(t, n) }),
            (0, D.jsx)(d, { children: M(t, n) }),
          ],
        });
      }),
      (I = ({ values: e, setValues: t }) => {
        let n = a(),
          i = S(e),
          o = O.map((e) => ({
            ...e,
            label:
              e.value === 0
                ? n.formatMessage({
                    id: `learningBlock.quicksort.arrangement.mixed`,
                    defaultMessage: `Mixed`,
                  })
                : e.value === 1
                  ? n.formatMessage({
                      id: `learningBlock.quicksort.arrangement.sorted`,
                      defaultMessage: `Sorted`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.quicksort.arrangement.reverse`,
                      defaultMessage: `Reverse`,
                    }),
          }));
        return (0, D.jsx)(f, {
          screenReaderContent: (0, D.jsx)(r, {
            id: `learningBlock.quicksort.controlsDescription`,
            defaultMessage: `Choose a starting arrangement, then move through pivot selection, comparisons, exchanges, and recursive partitions.`,
          }),
          children: (0, D.jsx)(_, {
            inputs: [
              {
                ariaLabel: n.formatMessage({
                  id: `learningBlock.quicksort.arrangementLabel`,
                  defaultMessage: `Starting arrangement`,
                }),
                max: 2,
                min: 0,
                onChange: (e) =>
                  t(
                    { arrangement: e, step: 0 },
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                options: o,
                step: 1,
                value: i.arrangement,
                variable: n.formatMessage({
                  id: `learningBlock.quicksort.arrangementVariable`,
                  defaultMessage: `Input`,
                }),
                variableFormat: `text`,
              },
              {
                ariaLabel: n.formatMessage({
                  id: `learningBlock.quicksort.stepLabel`,
                  defaultMessage: `Quicksort trace step`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.quicksort.stepValue`,
                    defaultMessage: `Step {step, number} of {total, number}: {state}`,
                  },
                  {
                    state: j(n, i.frame),
                    step: i.step + 1,
                    total: i.maxStep + 1,
                  },
                ),
                formatValueForInput: (e) => k(n, Math.round(e)),
                max: i.maxStep,
                min: 0,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, step: Math.round(e) }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                step: 1,
                value: i.step,
                variable: n.formatMessage({
                  id: `learningBlock.quicksort.stepVariable`,
                  defaultMessage: `Trace`,
                }),
                variableFormat: `text`,
              },
            ],
          }),
        });
      }));
  }))();
}
L();
export {
  F as QuicksortCaption,
  I as QuicksortControls,
  P as QuicksortVisualization,
};
//# sourceMappingURL=visualization-50be43553119.js.map
