import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { a as h, i as g, n as _, t as v } from "./model-8a1ce53f2bd0.js";
var y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      (y = i()),
      (b = (e, t) => e.formatNumber(t, { useGrouping: !1 })),
      (x = (e, t) => t.map((t) => b(e, t)).join(` → `)),
      (S = (e, t) =>
        t === `separate chaining`
          ? e.formatMessage({
              id: `learningBlock.hashTableCollisions.strategy.chaining`,
              defaultMessage: `Separate chaining`,
            })
          : e.formatMessage({
              id: `learningBlock.hashTableCollisions.strategy.probing`,
              defaultMessage: `Linear probing`,
            })),
      (C = (e, t) => {
        let n = t.activeKey;
        switch (t.values.step) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.hashTableCollisions.heading.mapping`,
              defaultMessage: `Distinct keys share home index 6`,
            });
          case 1:
          case 2:
          case 3:
            return e.formatMessage(
              {
                id: `learningBlock.hashTableCollisions.heading.insert`,
                defaultMessage: `Place key {key, number} at home index {home, number}`,
              },
              { home: t.homeIndex, key: n },
            );
          case 4:
          case 6:
            return e.formatMessage(
              {
                id: `learningBlock.hashTableCollisions.heading.collision`,
                defaultMessage: `Collision: key {key, number} also hashes to 6`,
              },
              { key: n },
            );
          case 5:
            return e.formatMessage({
              id: `learningBlock.hashTableCollisions.heading.place20`,
              defaultMessage: `Keep key 20; resolve from its home index`,
            });
          case 7:
            return t.values.resolution_strategy === `separate chaining`
              ? e.formatMessage({
                  id: `learningBlock.hashTableCollisions.heading.traceChain27`,
                  defaultMessage: `Follow the chain at bucket 6 for key 27`,
                })
              : e.formatMessage({
                  id: `learningBlock.hashTableCollisions.heading.trace27`,
                  defaultMessage: `Trace the occupied run for key 27`,
                });
          case 8:
            return e.formatMessage({
              id: `learningBlock.hashTableCollisions.heading.place27`,
              defaultMessage: `All keys are preserved`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.hashTableCollisions.heading.lookup`,
              defaultMessage: `Lookup follows the same path for key 27`,
            });
        }
      }),
      (w = (e, t) =>
        t.values.step === 0
          ? e.formatMessage({
              id: `learningBlock.hashTableCollisions.caption.mapping`,
              defaultMessage: `Keys 13, 20, and 27 are unequal, but each leaves remainder 6.`,
            })
          : t.values.resolution_strategy === `separate chaining`
            ? t.values.step === 8
              ? e.formatMessage(
                  {
                    id: `learningBlock.hashTableCollisions.caption.chainResolved`,
                    defaultMessage: `Bucket 6 links {path}.`,
                  },
                  { path: x(e, t.chains[6] ?? []) },
                )
              : t.values.step === 9
                ? e.formatMessage(
                    {
                      id: `learningBlock.hashTableCollisions.caption.chainLookup`,
                      defaultMessage: `Lookup at bucket 6 checks {path}: {count, number} linked entries.`,
                    },
                    { count: t.comparisons, path: x(e, t.chainPath) },
                  )
                : t.values.step === 7
                  ? e.formatMessage(
                      {
                        id: `learningBlock.hashTableCollisions.caption.chainTrace`,
                        defaultMessage: `Bucket 6 already links {path}; key 27 extends that same chain.`,
                      },
                      { path: x(e, t.chainPath) },
                    )
                  : e.formatMessage(
                      {
                        id: `learningBlock.hashTableCollisions.caption.chain`,
                        defaultMessage: `Bucket {home, number} retains {count, number} {count, plural, one {entry} other {entries}}; colliding keys stay together.`,
                      },
                      {
                        count:
                          t.homeIndex === null
                            ? 0
                            : (t.chains[t.homeIndex]?.length ?? 0),
                        home: t.homeIndex,
                      },
                    )
            : t.values.step === 9
              ? e.formatMessage(
                  {
                    id: `learningBlock.hashTableCollisions.caption.probeLookup`,
                    defaultMessage: `Lookup checks {path}: {count, plural, one {# slot} other {# slots}}, starting from home index 6.`,
                  },
                  { count: t.comparisons, path: x(e, t.probePath) },
                )
              : e.formatMessage(
                  {
                    id: `learningBlock.hashTableCollisions.caption.probe`,
                    defaultMessage: `Starting at index {home, number}, probing checks {path} in order and wraps from 6 to 0 when needed.`,
                  },
                  {
                    home: t.homeIndex,
                    path:
                      x(e, t.probePath) ||
                      (t.homeIndex === null ? `` : b(e, t.homeIndex)),
                  },
                )),
      (T = ({ values: e }) => {
        let t = r(),
          n = _(e);
        return (0, y.jsxs)(u, {
          children: [
            (0, y.jsx)(c, { variant: `title`, children: C(t, n) }),
            (0, y.jsx)(c, { children: w(t, n) }),
          ],
        });
      }),
      (E = ({ values: e, setValues: n }) => {
        let i = r(),
          o = _(e),
          s = i.formatMessage({
            id: `learningBlock.hashTableCollisions.strategy.chainingOption`,
            defaultMessage: `Chaining`,
          });
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.hashTableCollisions.controlsDescription`,
            defaultMessage: `Choose a collision-resolution strategy and move through the fixed insertion and lookup trace.`,
          }),
          children: (0, y.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.hashTableCollisions.strategyControl`,
                  defaultMessage: `Collision-resolution strategy`,
                }),
                max: 1,
                min: 0,
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      resolution_strategy:
                        e === 0 ? `separate chaining` : `linear probing`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                options: [
                  { label: s, value: 0 },
                  { label: S(i, `linear probing`), value: 1 },
                ],
                step: 1,
                value:
                  o.values.resolution_strategy === `separate chaining` ? 0 : 1,
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.hashTableCollisions.stepControl`,
                  defaultMessage: `Insertion and lookup step`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.hashTableCollisions.stepValue`,
                    defaultMessage: `Step {step, number} of 10: {heading}`,
                  },
                  { heading: C(i, o), step: o.values.step + 1 },
                ),
                max: 9,
                min: 0,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, step: Math.round(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                showValueInput: !1,
                sliderStyle: `stepped`,
                step: 1,
                value: o.values.step,
              },
            ],
          }),
        });
      }),
      (D = (e) => (640 / 7) * (e + 0.5)),
      (O = (e) => (640 / v.length) * (e + 0.5)),
      (k = ({ state: e }) => {
        let t = e.values.resolution_strategy === `separate chaining`,
          n = new Set(e.probePath),
          r = e.chains[6] ?? [];
        return (0, y.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          preserveAspectRatio: `xMidYMin meet`,
          viewBox: `0 0 80 80`,
          children: [
            v.map((t, n) => {
              let r = 8 + n * 16,
                i = e.activeKey === t,
                a = n < e.insertedCount;
              return (0, y.jsxs)(
                `g`,
                {
                  children: [
                    (0, y.jsx)(`rect`, {
                      fill: i
                        ? `var(--learning-block-accent-surface)`
                        : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      height: `9`,
                      rx: `3`,
                      stroke: i
                        ? `var(--learning-block-accent)`
                        : a
                          ? `var(--learning-block-color-primary)`
                          : `var(--border-heavy)`,
                      strokeWidth: i ? 1.5 : 1,
                      width: `12`,
                      x: r - 6,
                      y: `4`,
                    }),
                    (0, y.jsx)(m, {
                      color: i
                        ? `var(--learning-block-accent)`
                        : `var(--text-secondary)`,
                      from: { x: r, y: 15 },
                      opacity: i ? 1 : 0.7,
                      strokeWidth: i ? 1.4 : 1,
                      to: { x: 5 + g(t) * 11.5, y: 28 },
                      variant: `roundedArrowAccent`,
                    }),
                  ],
                },
                t,
              );
            }),
            Array.from({ length: 7 }, (r, i) => {
              let a = t ? (e.chains[i]?.length ?? 0) > 0 : e.slots[i] !== null,
                o = e.homeIndex === i || n.has(i);
              return (0, y.jsx)(
                `rect`,
                {
                  fill: o
                    ? `var(--learning-block-accent-surface)`
                    : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  height: `12`,
                  rx: `2`,
                  stroke: o
                    ? `var(--learning-block-accent)`
                    : a
                      ? `var(--learning-block-color-primary)`
                      : `var(--border-heavy)`,
                  strokeWidth: o ? 1.5 : 1,
                  width: `9`,
                  x: 1 + i * 11.5,
                  y: `30`,
                },
                i,
              );
            }),
            t
              ? r.map((t, n) => {
                  let r = 58 - n * 18,
                    i = e.chainPath.includes(t);
                  return (0, y.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, y.jsx)(m, {
                          color: i
                            ? `var(--learning-block-accent)`
                            : `var(--text-secondary)`,
                          from:
                            n === 0 ? { x: 74, y: 44 } : { x: r + 11, y: 62 },
                          arrowHeadHalfWidth: 2,
                          arrowHeadLength: 3,
                          strokeWidth: 1.2,
                          to: n === 0 ? { x: r, y: 56 } : { x: r + 7, y: 62 },
                          variant: `roundedArrowAccent`,
                        }),
                        (0, y.jsx)(`rect`, {
                          fill: i
                            ? `var(--learning-block-accent-surface)`
                            : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          height: `10`,
                          rx: `2`,
                          stroke: i
                            ? `var(--learning-block-accent)`
                            : `var(--border-heavy)`,
                          strokeWidth: i ? 1.5 : 1,
                          width: `14`,
                          x: r - 7,
                          y: `57`,
                        }),
                      ],
                    },
                    t,
                  );
                })
              : e.probePath.length > 1
                ? (0, y.jsxs)(`g`, {
                    children: [
                      (0, y.jsx)(m, {
                        color: `var(--learning-block-accent)`,
                        from: { x: 74, y: 50 },
                        strokeWidth: 1.4,
                        to: { x: 5, y: 50 },
                        variant: `roundedArrowAccent`,
                      }),
                      e.probePath.slice(1, -1).map((e) =>
                        (0, y.jsx)(
                          `circle`,
                          {
                            cx: 5 + e * 11.5,
                            cy: `61`,
                            fill: `var(--learning-block-accent)`,
                            r: `1.5`,
                          },
                          e,
                        ),
                      ),
                    ],
                  })
                : null,
          ],
        });
      }),
      (A = ({ presentationMode: e, values: t }) => {
        let n = r(),
          i = _(t),
          a = i.values.resolution_strategy === `separate chaining`,
          o = a
            ? i.chains.map((e) => e.length > 0)
            : i.slots.map((e) => e !== null),
          s = new Set(i.probePath),
          c = new Set(i.chainPath),
          l = n.formatMessage(
            {
              id: `learningBlock.hashTableCollisions.visualAria`,
              defaultMessage: `{strategy}. {heading}. Hash mappings: 7 to 0, 8 to 1, and 13, 20, and 27 to 6. {sentence}`,
            },
            {
              heading: C(n, i),
              sentence: w(n, i),
              strategy: S(n, i.values.resolution_strategy),
            },
          );
        if (e === `thumbnail`)
          return (0, y.jsx)(`div`, {
            "aria-label": l,
            className: `text-token-text-primary h-full w-full`,
            role: `img`,
            children: (0, y.jsx)(k, { state: i }),
          });
        let u = i.probePath.includes(6) && i.probePath.includes(0),
          d = u ? i.probePath.slice(i.probePath.indexOf(0)) : i.probePath;
        return (0, y.jsx)(`div`, {
          "aria-label": l,
          className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 pb-6`,
          role: `img`,
          style: { minHeight: 290 },
          children: (0, y.jsxs)(`div`, {
            className: `relative w-full max-w-[760px]`,
            style: { height: 242 },
            children: [
              (0, y.jsx)(`div`, {
                className: `absolute inset-x-0 top-0 grid grid-cols-5 gap-1`,
                children: v.map((e, t) => {
                  let r = i.activeKey === e,
                    a = t < i.insertedCount,
                    o = g(e) === 6;
                  return (0, y.jsxs)(
                    `div`,
                    {
                      className: `flex flex-col items-center gap-0.5`,
                      children: [
                        (0, y.jsx)(`span`, {
                          className: `inline-flex min-w-11 items-center justify-center rounded-full border px-2.5 py-1.5 text-xs font-semibold ${r ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]` : a ? `border-[var(--learning-block-color-primary)]` : `border-token-border-light`}`,
                          children: b(n, e),
                        }),
                        (0, y.jsx)(`span`, {
                          className: `text-xs ${o ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                          children: b(n, g(e)),
                        }),
                      ],
                    },
                    e,
                  );
                }),
              }),
              (0, y.jsx)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute left-0 w-full`,
                preserveAspectRatio: `none`,
                style: { height: 58, top: 48 },
                viewBox: `0 0 640 58`,
                children: v.map((e, t) => {
                  let n = i.activeKey === e;
                  return (0, y.jsx)(
                    m,
                    {
                      color: n
                        ? `var(--learning-block-accent)`
                        : `var(--text-secondary)`,
                      from: { x: O(t), y: 2 },
                      opacity: n ? 1 : 0.72,
                      strokeWidth: n ? 2 : 1.4,
                      to: { x: D(g(e)), y: 56 },
                      variant: `roundedArrowAccent`,
                    },
                    e,
                  );
                }),
              }),
              (0, y.jsx)(`div`, {
                className: `absolute inset-x-0 grid grid-cols-7 gap-1`,
                style: { top: 108 },
                children: Array.from({ length: 7 }, (e, t) => {
                  let r = s.has(t),
                    l = i.homeIndex === t,
                    u = i.chains[t] ?? [],
                    d = i.slots[t];
                  return (0, y.jsxs)(
                    `div`,
                    {
                      className: `flex min-w-0 flex-col items-center gap-0.5`,
                      children: [
                        (0, y.jsx)(`span`, {
                          className: `text-xs ${l ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                          children: b(n, t),
                        }),
                        (0, y.jsx)(`div`, {
                          className: `flex h-11 w-full min-w-0 items-center justify-center rounded-md border px-0.5 text-xs font-semibold ${l || r ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]` : o[t] ? `border-[var(--learning-block-color-primary)]` : `border-token-border-light`}`,
                          children: a
                            ? u.length > 0
                              ? b(n, u.length)
                              : `·`
                            : d === null
                              ? `·`
                              : b(n, d),
                        }),
                        a && u.length > 0
                          ? (0, y.jsxs)(`div`, {
                              className: `flex w-full flex-col items-center gap-0.5`,
                              children: [
                                (0, y.jsx)(`svg`, {
                                  "aria-hidden": `true`,
                                  className: `h-2 w-full`,
                                  viewBox: `0 0 32 8`,
                                  children: (0, y.jsx)(m, {
                                    color: l
                                      ? `var(--learning-block-accent)`
                                      : `var(--text-secondary)`,
                                    from: { x: 16, y: 0 },
                                    strokeWidth: 1.4,
                                    to: { x: 16, y: 7 },
                                    variant: `roundedArrowAccent`,
                                  }),
                                }),
                                u.map((e, t) => {
                                  let r = c.has(e),
                                    a = i.activeKey === e;
                                  return (0, y.jsxs)(
                                    `div`,
                                    {
                                      className: `flex w-full min-w-0 flex-col items-center gap-0.5`,
                                      children: [
                                        (0, y.jsx)(`span`, {
                                          className: `inline-flex h-5 w-full min-w-0 items-center justify-center rounded-sm border px-0.5 text-xs ${a ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] font-semibold` : r ? `border-[var(--learning-block-accent)] font-semibold` : `border-token-border-light text-token-text-secondary`}`,
                                          children: b(n, e),
                                        }),
                                        t < u.length - 1
                                          ? (0, y.jsx)(`svg`, {
                                              "aria-hidden": `true`,
                                              className: `h-1.5 w-full`,
                                              viewBox: `0 0 32 6`,
                                              children: (0, y.jsx)(m, {
                                                color: r
                                                  ? `var(--learning-block-accent)`
                                                  : `var(--text-secondary)`,
                                                from: { x: 16, y: 0 },
                                                strokeWidth: 1.2,
                                                to: { x: 16, y: 5 },
                                                variant: `roundedArrowAccent`,
                                              }),
                                            })
                                          : null,
                                      ],
                                    },
                                    e,
                                  );
                                }),
                              ],
                            })
                          : null,
                      ],
                    },
                    t,
                  );
                }),
              }),
              !a && i.probePath.length > 1
                ? (0, y.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute left-0 w-full`,
                    preserveAspectRatio: `none`,
                    style: { height: 38, top: 178 },
                    viewBox: `0 0 640 38`,
                    children: [
                      u
                        ? (0, y.jsx)(m, {
                            color: `var(--learning-block-accent)`,
                            from: { x: D(6), y: 8 },
                            strokeWidth: 2,
                            to: { x: D(0), y: 8 },
                            variant: `roundedArrowAccent`,
                          })
                        : null,
                      d.slice(0, -1).map((e, t) => {
                        let n = d[t + 1];
                        return n === void 0
                          ? null
                          : (0, y.jsx)(
                              m,
                              {
                                color: `var(--learning-block-accent)`,
                                from: { x: D(e), y: 26 },
                                strokeWidth: 2,
                                to: { x: D(n), y: 26 },
                                variant: `roundedArrowAccent`,
                              },
                              `${e}-${n}`,
                            );
                      }),
                    ],
                  })
                : null,
            ],
          }),
        });
      }));
  }))();
}
j();
export {
  T as HashTableCollisionsCaption,
  E as HashTableCollisionsControls,
  A as HashTableCollisionsVisualization,
};
//# sourceMappingURL=visualization-1b34e260795e.js.map
