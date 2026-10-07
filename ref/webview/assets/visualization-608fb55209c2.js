import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, r as y, t as b } from "./button-a9047f567576.js";
import { i as x, r as S, t as C } from "./model-1a2ca3b0dc37.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (l(),
      a(),
      (w = o()),
      r(),
      y(),
      u(),
      m(),
      g(),
      S(),
      (T = s()),
      (E = (e, t) => t.map((t) => e.formatNumber(t.value)).join(`, `)),
      (D = (e, t) => t.map((t) => `[${E(e, t)}]`).join(` | `)),
      (O = (e, t) => {
        switch (t.phase) {
          case `initial`:
            return e.formatMessage({
              id: `learningBlock.mergeSort.initial`,
              defaultMessage: `Start with the original order`,
            });
          case `split`:
            return e.formatMessage(
              {
                id: `learningBlock.mergeSort.split`,
                defaultMessage: `Divide into {count, plural, one {# contiguous run} other {# contiguous runs}}`,
              },
              { count: 2 ** t.splitDepth },
            );
          case `base`:
            return e.formatMessage({
              id: `learningBlock.mergeSort.base`,
              defaultMessage: `Single values are already sorted`,
            });
          case `compare`: {
            let n = t.activeLeft[t.leftIndex],
              r = t.activeRight[t.rightIndex],
              i = t.chosenSide === `left` ? n : r;
            return e.formatMessage(
              {
                id: `learningBlock.mergeSort.compare`,
                defaultMessage: `Compare {left} and {right}; take {chosen}`,
              },
              {
                chosen: i ? e.formatNumber(i.value) : ``,
                left: n ? e.formatNumber(n.value) : ``,
                right: r ? e.formatNumber(r.value) : ``,
              },
            );
          }
          case `append`:
            return e.formatMessage({
              id: `learningBlock.mergeSort.append`,
              defaultMessage: `One run is empty; append the remainder`,
            });
          case `merged`:
            return e.formatMessage({
              id: `learningBlock.mergeSort.merged`,
              defaultMessage: `The merged run is sorted`,
            });
          case `complete`:
            return e.formatMessage({
              id: `learningBlock.mergeSort.complete`,
              defaultMessage: `All values are sorted`,
            });
        }
      }),
      (k = ({ intl: e, item: n, kind: r = `default` }) =>
        (0, T.jsx)(`span`, {
          className: t(
            `text-xs flex h-4 min-w-0 items-center justify-center rounded-sm border-2 px-0.5 font-semibold`,
            r === `candidate` &&
              `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-token-text-primary`,
            r === `completed` &&
              `border-[var(--learning-block-color-primary)] text-token-text-primary`,
            r === `consumed` &&
              `border-token-border-light text-token-text-secondary`,
            r === "default" &&
              `border-token-border-heavy text-token-text-primary`,
            r === `front` &&
              `border-[var(--learning-block-color-companion)] text-token-text-primary`,
            r === `prefix` &&
              `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-token-text-primary`,
            r === `remainder` &&
              `border-[var(--learning-block-accent)] text-token-text-primary border-dashed`,
          ),
          children: e.formatNumber(n.value),
        })),
      (A = ({ columnCount: e, intl: t, runs: n }) =>
        (0, T.jsx)(`div`, {
          className: `grid gap-1`,
          style: { gridTemplateColumns: `repeat(${e}, minmax(0, 1fr))` },
          children: n.map((e) =>
            (0, T.jsx)(
              `div`,
              {
                className: `grid gap-px`,
                style: {
                  gridColumn: `span ${e.items.length} / span ${e.items.length}`,
                  gridTemplateColumns: `repeat(${e.items.length}, minmax(0, 1fr))`,
                },
                children: e.items.map((n, r) =>
                  (0, T.jsx)(k, { intl: t, item: n, kind: e.kinds[r] }, n.id),
                ),
              },
              e.items.map((e) => e.id).join(`-`),
            ),
          ),
        })),
      (j = ({ columnCount: e, runs: t }) =>
        (0, T.jsx)(`div`, {
          "aria-hidden": `true`,
          className: `grid gap-1`,
          style: { gridTemplateColumns: `repeat(${e}, minmax(0, 1fr))` },
          children: t.map((e, t) =>
            (0, T.jsx)(
              `span`,
              {
                className: `border-token-border-light h-4 rounded-sm border border-dashed`,
                style: { gridColumn: `span ${e.length}` },
              },
              `ghost-${t}`,
            ),
          ),
        })),
      (M = ({
        activeLength: e,
        activeStart: t,
        columnCount: n,
        direction: r,
        runs: i,
      }) => {
        let a = 0,
          o = i.flatMap((i, o) => {
            let s = a;
            if (((a += i.length), i.length === 1)) return [];
            let c = Math.floor(i.length / 2),
              l = ((s + i.length / 2) / n) * 100,
              u = ((s + c / 2) / n) * 100,
              d = ((s + c + (i.length - c) / 2) / n) * 100,
              f =
                r === `split`
                  ? { child: 8, parent: 0 }
                  : { child: 0, parent: 8 },
              p = t === s && e === i.length,
              m = p
                ? `var(--learning-block-accent)`
                : `var(--learning-block-color-primary)`;
            return [
              (0, T.jsx)(
                _,
                {
                  color: m,
                  from: { x: l, y: f.parent },
                  strokeWidth: p ? 2.5 : 2,
                  to: { x: u, y: f.child },
                  variant: `solidNeutral`,
                  vectorEffect: `non-scaling-stroke`,
                },
                `${r}-${o}-left`,
              ),
              (0, T.jsx)(
                _,
                {
                  color: m,
                  from: { x: l, y: f.parent },
                  strokeWidth: p ? 2.5 : 2,
                  to: { x: d, y: f.child },
                  variant: `solidNeutral`,
                  vectorEffect: `non-scaling-stroke`,
                },
                `${r}-${o}-right`,
              ),
            ];
          });
        return (0, T.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `h-1.5 w-full shrink-0`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 100 8`,
          children: o,
        });
      }),
      (N = (e, t) => {
        let n = [
          { items: e.activeLeft, index: e.leftIndex, side: `left` },
          { items: e.activeRight, index: e.rightIndex, side: `right` },
        ].find(
          (e) =>
            e.items.length === t.length &&
            e.items.every((e) => t.some((t) => t.id === e.id)),
        );
        return n
          ? {
              items: n.items,
              kinds: n.items.map((t, r) =>
                r < n.index
                  ? `consumed`
                  : r === n.index
                    ? e.phase === `compare` && e.chosenSide === n.side
                      ? `candidate`
                      : `front`
                    : `default`,
              ),
            }
          : null;
      }),
      (P = (e, t, n) => {
        let r = N(e, t);
        if (r) return r;
        let i = e.activeLeft.length + e.activeRight.length;
        if (
          (e.phase === `compare` || e.phase === `append`) &&
          e.mergeStart === n &&
          i === t.length
        ) {
          let t = [
            ...e.activeLeft.slice(e.leftIndex),
            ...e.activeRight.slice(e.rightIndex),
          ];
          return {
            items: [...e.output, ...t],
            kinds: [...e.output.map(() => `prefix`), ...t.map(() => `default`)],
          };
        }
        let a = e.completedRuns.find(
          (e) => e.start === n && e.items.length === t.length,
        );
        return a
          ? { items: a.items, kinds: a.items.map(() => `completed`) }
          : { items: t, kinds: t.map(() => `default`) };
      }),
      (F = ({ columnCount: e, frame: t, intl: r }) => {
        if (
          t.phase !== `compare` &&
          t.phase !== `append` &&
          t.phase !== `merged`
        )
          return null;
        let i = t.activeLeft[t.leftIndex],
          a = t.activeRight[t.rightIndex],
          o =
            t.phase === `compare` ? (t.chosenSide === `left` ? i : a) : void 0,
          s =
            t.phase === `append`
              ? [
                  ...t.activeLeft.slice(t.leftIndex),
                  ...t.activeRight.slice(t.rightIndex),
                ]
              : [],
          c = t.activeLeft.length + t.activeRight.length,
          l = Math.min(e, Math.max(c, 4)),
          u = Math.min(t.mergeStart + 1, e - l + 1),
          d = (e, t, n, r) =>
            e.id === o?.id
              ? `candidate`
              : t < r
                ? `consumed`
                : e.id === n?.id
                  ? `front`
                  : `default`;
        return (0, T.jsx)(`div`, {
          className: `mt-1 grid`,
          style: { gridTemplateColumns: `repeat(${e}, minmax(0, 1fr))` },
          children: (0, T.jsxs)(`div`, {
            className: `border-l-2 border-[var(--learning-block-accent)] pl-2`,
            style: { gridColumn: `${u} / span ${l}` },
            children: [
              (0, T.jsx)(`span`, {
                className: `text-token-text-secondary text-xs font-semibold`,
                children: (0, T.jsx)(n, {
                  id: `learningBlock.mergeSort.activeRange`,
                  defaultMessage: `Merging positions {start}–{end}`,
                  values: {
                    end: r.formatNumber(t.mergeStart + c),
                    start: r.formatNumber(t.mergeStart + 1),
                  },
                }),
              }),
              (0, T.jsxs)(`div`, {
                className: `mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5`,
                children: [
                  (0, T.jsxs)(`div`, {
                    className: `flex min-w-0 items-center gap-1`,
                    children: [
                      (0, T.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: (0, T.jsx)(n, {
                          id: `learningBlock.mergeSort.left`,
                          defaultMessage: `Left`,
                        }),
                      }),
                      t.activeLeft.map((e, n) =>
                        (0, T.jsx)(
                          `div`,
                          {
                            className: `w-6 shrink-0`,
                            children: (0, T.jsx)(k, {
                              intl: r,
                              item: e,
                              kind: d(e, n, i, t.leftIndex),
                            }),
                          },
                          e.id,
                        ),
                      ),
                    ],
                  }),
                  (0, T.jsxs)(`div`, {
                    className: `flex min-w-0 items-center gap-1`,
                    children: [
                      (0, T.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: (0, T.jsx)(n, {
                          id: `learningBlock.mergeSort.right`,
                          defaultMessage: `Right`,
                        }),
                      }),
                      t.activeRight.map((e, n) =>
                        (0, T.jsx)(
                          `div`,
                          {
                            className: `w-6 shrink-0`,
                            children: (0, T.jsx)(k, {
                              intl: r,
                              item: e,
                              kind: d(e, n, a, t.rightIndex),
                            }),
                          },
                          e.id,
                        ),
                      ),
                    ],
                  }),
                  (0, T.jsxs)(`div`, {
                    className: `flex min-h-5 min-w-0 items-center gap-1`,
                    children: [
                      (0, T.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: (0, T.jsx)(n, {
                          id: `learningBlock.mergeSort.output`,
                          defaultMessage: `Output`,
                        }),
                      }),
                      t.output.map((e) =>
                        (0, T.jsx)(
                          `div`,
                          {
                            className: `w-6 shrink-0`,
                            children: (0, T.jsx)(k, {
                              intl: r,
                              item: e,
                              kind: `completed`,
                            }),
                          },
                          e.id,
                        ),
                      ),
                      o || s.length > 0
                        ? (0, T.jsx)(`span`, {
                            "aria-hidden": `true`,
                            className: `shrink-0 text-xs text-[var(--learning-block-accent)]`,
                            children: `→`,
                          })
                        : null,
                      o
                        ? (0, T.jsx)(`div`, {
                            className: `w-6 shrink-0`,
                            children: (0, T.jsx)(k, {
                              intl: r,
                              item: o,
                              kind: `candidate`,
                            }),
                          })
                        : null,
                      s.map((e) =>
                        (0, T.jsx)(
                          `div`,
                          {
                            className: `w-6 shrink-0`,
                            children: (0, T.jsx)(k, {
                              intl: r,
                              item: e,
                              kind: `remainder`,
                            }),
                          },
                          `remainder-${e.id}`,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (I = ({ columnCount: e, frame: n, splitRows: r }) => {
        let i =
            n.phase === `compare` ||
            n.phase === `append` ||
            n.phase === `merged` ||
            n.phase === `complete`,
          a = r.slice(0, 3);
        return (0, T.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center px-3 pb-3`,
          children: (0, T.jsxs)(`div`, {
            className: `flex w-full max-w-16 flex-col gap-0.5`,
            children: [
              a.map((r, i) =>
                (0, T.jsxs)(
                  w.Fragment,
                  {
                    children: [
                      (0, T.jsx)(`div`, {
                        className: `grid gap-0.5`,
                        style: {
                          gridTemplateColumns: `repeat(${e}, minmax(0, 1fr))`,
                        },
                        children: r.map((e, r) =>
                          (0, T.jsx)(
                            `span`,
                            {
                              className: t(
                                `h-1.5 rounded-sm border`,
                                i <= n.splitDepth
                                  ? `border-[var(--learning-block-color-primary)] bg-[var(--learning-block-color-primary)]`
                                  : `border-token-border-heavy`,
                              ),
                              style: { gridColumn: `span ${e.length}` },
                            },
                            `thumbnail-${i}-${r}`,
                          ),
                        ),
                      }),
                      i < a.length - 1
                        ? (0, T.jsx)(M, {
                            columnCount: e,
                            direction: `split`,
                            runs: r,
                          })
                        : null,
                    ],
                  },
                  `thumbnail-${i}`,
                ),
              ),
              i
                ? (0, T.jsxs)(T.Fragment, {
                    children: [
                      (0, T.jsx)(M, {
                        columnCount: e,
                        direction: `merge`,
                        runs: a[1] ?? [],
                      }),
                      (0, T.jsx)(`span`, {
                        className: `h-1.5 w-full rounded-sm border border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`,
                      }),
                    ],
                  })
                : null,
            ],
          }),
        });
      }),
      (L = ({ presentationMode: e, values: n }) => {
        let r = i(),
          a = C(n),
          { frame: o, splitRows: s } = a,
          c = a.values.activeCount,
          l = s[o.splitDepth] ?? s[0] ?? [],
          u = [
            ...o.activeLeft.slice(o.leftIndex),
            ...o.activeRight.slice(o.rightIndex),
          ],
          d =
            o.phase === `compare` ||
            o.phase === `append` ||
            o.phase === `merged`
              ? r.formatMessage(
                  {
                    id: `learningBlock.mergeSort.activeAria`,
                    defaultMessage: `Left run: {left}. Right run: {right}. Sorted output: {output}. Remaining: {remaining}.`,
                  },
                  {
                    left: E(r, o.activeLeft),
                    output:
                      E(r, o.output) ||
                      r.formatMessage({
                        id: `learningBlock.mergeSort.emptyOutput`,
                        defaultMessage: `empty`,
                      }),
                    remaining:
                      E(r, u) ||
                      r.formatMessage({
                        id: `learningBlock.mergeSort.noRemainder`,
                        defaultMessage: `none`,
                      }),
                    right: E(r, o.activeRight),
                  },
                )
              : ``,
          f = r.formatMessage(
            {
              id: `learningBlock.mergeSort.aria`,
              defaultMessage: `{heading}. Comparisons: {comparisons} of {totalComparisons}. Original order: {original}. Current split runs: {runs}. {active}`,
            },
            {
              active: d,
              comparisons: r.formatNumber(a.comparisonCount),
              heading: O(r, o),
              original: E(r, s[0]?.[0] ?? []),
              runs: D(r, l),
              totalComparisons: r.formatNumber(a.totalComparisonCount),
            },
          );
        if (e === `thumbnail`)
          return (0, T.jsx)(`div`, {
            "aria-label": f,
            className: `h-full w-full`,
            role: `img`,
            children: (0, T.jsx)(I, { columnCount: c, frame: o, splitRows: s }),
          });
        let p = Math.max(
            0,
            o.mergeLevel,
            ...o.completedRuns.map((e) => e.level),
          ),
          m = s.slice(0, -1).reverse().slice(0, p),
          h =
            o.phase === `compare` ||
            o.phase === `append` ||
            o.phase === `merged`,
          g = o.activeLeft.length + o.activeRight.length,
          _ =
            o.phase === `compare` || o.phase === `append` ? m.slice(0, -1) : m;
        return (0, T.jsxs)(`div`, {
          "aria-label": f,
          "data-learning-block-wide-width": `42rem`,
          className: t(
            `w-full`,
            `text-token-text-primary mx-auto flex w-full max-w-3xl flex-col px-6 pb-4`,
          ),
          role: `img`,
          children: [
            (0, T.jsxs)(`div`, {
              className: `flex flex-col`,
              children: [
                s.map((e, t) =>
                  (0, T.jsxs)(
                    w.Fragment,
                    {
                      children: [
                        h || t <= o.splitDepth
                          ? (0, T.jsx)(A, {
                              columnCount: c,
                              intl: r,
                              runs: e.map(
                                (e) =>
                                  N(o, e) ?? {
                                    items: e,
                                    kinds: e.map(() => `default`),
                                  },
                              ),
                            })
                          : (0, T.jsx)(j, { columnCount: c, runs: e }),
                        t < s.length - 1
                          ? (0, T.jsx)(M, {
                              activeLength: h ? g : void 0,
                              activeStart: h ? o.mergeStart : void 0,
                              columnCount: c,
                              direction: `split`,
                              runs: e,
                            })
                          : null,
                      ],
                    },
                    `split-${t}`,
                  ),
                ),
                _.map((e, t) => {
                  let n = 0,
                    i = e.map((e) => {
                      let t = P(o, e, n);
                      return ((n += e.length), t);
                    });
                  return (0, T.jsxs)(
                    w.Fragment,
                    {
                      children: [
                        (0, T.jsx)(M, {
                          activeLength: h ? g : void 0,
                          activeStart: h ? o.mergeStart : void 0,
                          columnCount: c,
                          direction: `merge`,
                          runs: e,
                        }),
                        (0, T.jsx)(A, { columnCount: c, intl: r, runs: i }),
                      ],
                    },
                    `merge-${t}`,
                  );
                }),
              ],
            }),
            (0, T.jsx)(F, { columnCount: c, frame: o, intl: r }),
          ],
        });
      }),
      (R = ({ setValues: e, values: t }) => {
        let r = i(),
          a = C(t),
          o = r.formatMessage({
            id: `learningBlock.mergeSort.traceLabel`,
            defaultMessage: `Merge step`,
          });
        return (0, T.jsxs)(f, {
          screenReaderContent: (0, T.jsx)(n, {
            id: `learningBlock.mergeSort.controlsHelp`,
            defaultMessage: `Move through the divide and merge trace, compare seven- and eight-value inputs, or shuffle the active values and restart.`,
          }),
          children: [
            (0, T.jsx)(h, {
              inputs: [
                {
                  ariaLabel: o,
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.mergeSort.traceValue`,
                      defaultMessage: `Step {step} of {total}: {state}`,
                    },
                    {
                      state: O(r, a.frame),
                      step: r.formatNumber(a.values.step + 1),
                      total: r.formatNumber(a.maxStep + 1),
                    },
                  ),
                  formatValueForInput: (e) => r.formatNumber(Math.round(e)),
                  min: 0,
                  max: a.maxStep,
                  onChange: (t) =>
                    e(
                      (e) => ({ ...C(e).values, step: Math.round(t) }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  step: 1,
                  value: a.values.step,
                  variable: o,
                  variableFormat: `text`,
                },
                {
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.mergeSort.inputCountLabel`,
                    defaultMessage: `Input length`,
                  }),
                  min: 7,
                  max: 8,
                  onChange: (t) =>
                    e(
                      (e) => ({ ...C(e).values, activeCount: t, step: 0 }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED,
                    ),
                  options: [
                    {
                      label: r.formatMessage({
                        id: `learningBlock.mergeSort.eightValues`,
                        defaultMessage: `8 · even`,
                      }),
                      value: 8,
                    },
                    {
                      label: r.formatMessage({
                        id: `learningBlock.mergeSort.sevenValues`,
                        defaultMessage: `7 · uneven`,
                      }),
                      value: 7,
                    },
                  ],
                  step: 1,
                  value: a.values.activeCount,
                },
              ],
            }),
            (0, T.jsx)(v, {
              children: (0, T.jsx)(b, {
                onClick: () =>
                  e(x(a.values), c.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED),
                children: (0, T.jsx)(n, {
                  id: `learningBlock.mergeSort.shuffle`,
                  defaultMessage: `Shuffle and restart`,
                }),
              }),
            }),
          ],
        });
      }),
      (z = ({ values: e }) => {
        let t = i(),
          n = C(e),
          r = n.frame,
          a =
            r.phase === `initial` || r.phase === `split` || r.phase === `base`
              ? t.formatMessage({
                  id: `learningBlock.mergeSort.divideDescriptor`,
                  defaultMessage: `Divide`,
                })
              : r.phase === `complete`
                ? t.formatMessage({
                    id: `learningBlock.mergeSort.completeDescriptor`,
                    defaultMessage: `Sorted`,
                  })
                : t.formatMessage(
                    {
                      id: `learningBlock.mergeSort.mergeDescriptor`,
                      defaultMessage: `Merge level {level}`,
                    },
                    { level: t.formatNumber(r.mergeLevel) },
                  ),
          o = t.formatMessage(
            {
              id: `learningBlock.mergeSort.comparisonDescriptor`,
              defaultMessage: `{phase} · {count, plural, one {# comparison} other {# comparisons}}`,
            },
            { count: n.comparisonCount, phase: a },
          ),
          s =
            r.phase === `initial`
              ? t.formatMessage({
                  id: `learningBlock.mergeSort.initialCaption`,
                  defaultMessage: `The values begin in their original order.`,
                })
              : r.phase === `split`
                ? t.formatMessage(
                    {
                      id: `learningBlock.mergeSort.splitCaption`,
                      defaultMessage: `{runs, plural, one {Each split keeps neighboring values together; # run is now visible.} other {Each split keeps neighboring values together; # runs are now visible.}}`,
                    },
                    { runs: n.splitRows[r.splitDepth]?.length ?? 0 },
                  )
                : r.phase === `base`
                  ? t.formatMessage({
                      id: `learningBlock.mergeSort.baseCaption`,
                      defaultMessage: `Each one-element run is sorted and ready to merge.`,
                    })
                  : r.phase === `compare`
                    ? t.formatMessage({
                        id: `learningBlock.mergeSort.compareCaption`,
                        defaultMessage: `The smaller front value joins the sorted output next.`,
                      })
                    : r.phase === `append`
                      ? t.formatMessage({
                          id: `learningBlock.mergeSort.appendCaption`,
                          defaultMessage: `Append the sorted remainder without more comparisons.`,
                        })
                      : r.phase === `merged`
                        ? t.formatMessage({
                            id: `learningBlock.mergeSort.mergedCaption`,
                            defaultMessage: `Two sorted inputs now form one larger sorted run.`,
                          })
                        : t.formatMessage(
                            {
                              id: `learningBlock.mergeSort.completeCaption`,
                              defaultMessage: `{levels, plural, one {# merge level processes all {count, plural, one {# value} other {# values}}, producing one ascending list.} other {# merge levels process all {count, plural, one {# value} other {# values}}, producing one ascending list.}}`,
                            },
                            {
                              count: n.values.activeCount,
                              levels: r.mergeLevel,
                            },
                          );
        return (0, T.jsxs)(p, {
          reserveLines: 2,
          children: [
            (0, T.jsx)(d, { variant: `title`, children: o }),
            (0, T.jsx)(d, { children: s }),
          ],
        });
      }));
  }))();
}
B();
export {
  z as MergeSortCaption,
  R as MergeSortControls,
  L as MergeSortVisualization,
};
//# sourceMappingURL=visualization-608fb55209c2.js.map
