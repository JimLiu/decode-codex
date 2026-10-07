import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (r(),
      o(),
      u(),
      p(),
      h(),
      (_ = a()),
      (v = [
        t({
          id: `learningBlock.memoryHierarchy.level.registers`,
          defaultMessage: `Registers`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.level.l1`,
          defaultMessage: `L1 cache`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.level.l2`,
          defaultMessage: `L2 cache`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.level.l3`,
          defaultMessage: `L3 cache`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.level.mainMemory`,
          defaultMessage: `Main memory (DRAM)`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.level.storage`,
          defaultMessage: `Storage (SSD/HDD)`,
        }),
      ]),
      (y = [
        t({
          id: `learningBlock.memoryHierarchy.option.registers`,
          defaultMessage: `Registers`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.option.l1`,
          defaultMessage: `L1`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.option.l2`,
          defaultMessage: `L2`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.option.l3`,
          defaultMessage: `L3`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.option.mainMemory`,
          defaultMessage: `DRAM`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.option.storage`,
          defaultMessage: `Storage`,
        }),
      ]),
      (b = [
        t({
          id: `learningBlock.memoryHierarchy.option.repeated`,
          defaultMessage: `Repeated`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.option.nearby`,
          defaultMessage: `Nearby`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.option.scattered`,
          defaultMessage: `Scattered`,
        }),
      ]),
      (x = [
        t({
          id: `learningBlock.memoryHierarchy.pattern.temporal`,
          defaultMessage: `Repeated references: temporal locality`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.pattern.spatial`,
          defaultMessage: `Nearby references: spatial locality`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.pattern.poor`,
          defaultMessage: `Scattered references: poor locality`,
        }),
      ]),
      (S = [
        t({
          id: `learningBlock.memoryHierarchy.summary.temporal`,
          defaultMessage: `Temporal: reused A stays cached · 5 L1 hits`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.summary.spatial`,
          defaultMessage: `Spatial: nearby values copied up · 4 L1 hits`,
        }),
        t({
          id: `learningBlock.memoryHierarchy.summary.poor`,
          defaultMessage: `Poor locality: scattered values · 3 DRAM reads`,
        }),
      ]),
      (C = t({
        id: `learningBlock.memoryHierarchy.level.mainMemory.tier`,
        defaultMessage: `Main memory`,
      })),
      (w = [52, 62, 70, 78, 89, 100]),
      (T = [
        { chips: [`A`, `A`, `A`, `A`, `A`, `A`], outcomes: [0, 5, 0, 0, 1, 0] },
        {
          chips: [`A₀`, `A₁`, `A₂`, `A₃`, `A₄`, `A₅`],
          outcomes: [0, 4, 1, 0, 1, 0],
        },
        {
          chips: [`A₄`, `Q₂`, `M₉`, `B₇`, `X₁`, `R₆`],
          outcomes: [0, 0, 1, 2, 3, 0],
        },
      ]),
      (E = (e) => ({
        hitLevel: Number.isFinite(e.hitLevel)
          ? Math.min(5, Math.max(0, Math.round(e.hitLevel)))
          : 2,
        pattern: Number.isFinite(e.pattern)
          ? Math.min(2, Math.max(0, Math.round(e.pattern)))
          : 1,
      })),
      (D = (e, t) => e.formatMessage(v[t])),
      (O = (e, t) => e.formatMessage(x[t])),
      (k = (e, t, n) => {
        let r = O(e, n);
        return t === 0
          ? e.formatMessage(
              {
                id: `learningBlock.memoryHierarchy.visual.register.aria`,
                defaultMessage: `Memory hierarchy. The value is already in a register, so no memory lookup occurs. {locality}.`,
              },
              { locality: r },
            )
          : t === 5
            ? e.formatMessage(
                {
                  id: `learningBlock.memoryHierarchy.visual.storage.aria`,
                  defaultMessage: `Memory hierarchy. L1, L2, and L3 miss; the value is not resident in main memory, so a page fault loads it from storage into DRAM. {locality}.`,
                },
                { locality: r },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.memoryHierarchy.visual.memory.aria`,
                  defaultMessage: `Memory hierarchy. The lookup has {misses, plural, =0 {no cache misses} one {# cache miss} other {# cache misses}} before {level} supplies the value. {locality}.`,
                },
                { misses: t - 1, level: D(e, t), locality: r },
              );
      }),
      (A = ({ values: e, presentationMode: t = `standard` }) => {
        let { hitLevel: r, pattern: a } = E(e),
          o = T[a],
          s = t === `thumbnail`,
          c = i(),
          l = k(c, r, a);
        if (s)
          return (0, _.jsxs)(`div`, {
            "aria-label": l,
            className: `text-token-text-primary mx-auto flex h-full w-full flex-col items-center justify-center gap-px p-1`,
            role: `img`,
            children: [
              (0, _.jsx)(`span`, {
                className: `mb-px text-xs font-semibold`,
                style: { color: `var(--learning-block-color-primary)` },
                children: `CPU`,
              }),
              w.map((e, t) =>
                (0, _.jsx)(
                  `span`,
                  {
                    className: `relative block h-1.5 overflow-hidden`,
                    style: {
                      width: `${e}%`,
                      maxWidth: `56px`,
                      clipPath: `polygon(4% 0, 96% 0, 100% 100%, 0 100%)`,
                      background:
                        t === r
                          ? `var(--learning-block-accent)`
                          : `var(--learning-block-color-primary)`,
                      opacity: t === r ? 1 : 0.28,
                    },
                    children:
                      o.outcomes[t] > 0
                        ? (0, _.jsx)(`span`, {
                            className: `absolute inset-y-0 left-0`,
                            style: {
                              width: `${(o.outcomes[t] / 5) * 100}%`,
                              background: `var(--learning-block-color-primary)`,
                            },
                          })
                        : null,
                  },
                  t,
                ),
              ),
            ],
          });
        let u = r === 5 ? 159 : 14 + r * 29;
        return (0, _.jsxs)(`div`, {
          "aria-label": l,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary mx-auto flex w-full max-w-[620px] flex-col px-6 pb-6`,
          role: `img`,
          children: [
            (0, _.jsxs)(`div`, {
              className: `mb-2 flex min-w-0 items-center justify-center gap-2`,
              children: [
                (0, _.jsx)(`span`, {
                  className: `shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold`,
                  style: {
                    borderColor: `var(--learning-block-color-primary)`,
                    color: `var(--learning-block-color-primary)`,
                  },
                  children: `CPU`,
                }),
                (0, _.jsx)(`span`, {
                  className: `text-token-text-secondary shrink-0 text-xs font-semibold`,
                  children: (0, _.jsx)(n, {
                    id: `learningBlock.memoryHierarchy.accesses`,
                    defaultMessage: `Next 6`,
                  }),
                }),
                (0, _.jsx)(`div`, {
                  className: `flex min-w-0 items-center gap-1`,
                  children: o.chips.map((e, t) =>
                    (0, _.jsx)(
                      `span`,
                      {
                        className: `flex h-5 min-w-5 items-center justify-center rounded px-1 text-xs font-semibold`,
                        style: {
                          background: `var(--learning-block-accent-surface)`,
                          color: `var(--learning-block-accent)`,
                        },
                        children: e,
                      },
                      `${e}-${t}`,
                    ),
                  ),
                }),
              ],
            }),
            (0, _.jsxs)(`div`, {
              className: `text-token-text-secondary mb-2 flex items-start justify-between gap-4 text-xs`,
              children: [
                (0, _.jsx)(`span`, {
                  className: `min-w-0 text-left`,
                  children: (0, _.jsx)(n, {
                    id: `learningBlock.memoryHierarchy.fast`,
                    defaultMessage: `Fast · costly / bit ↑`,
                  }),
                }),
                (0, _.jsx)(`span`, {
                  className: `min-w-0 text-right`,
                  children: (0, _.jsx)(n, {
                    id: `learningBlock.memoryHierarchy.capacity`,
                    defaultMessage: `Capacity · latency ↓`,
                  }),
                }),
              ],
            }),
            (0, _.jsxs)(`div`, {
              className: `relative grid min-w-0 grid-cols-[16px_minmax(0,1fr)] gap-x-2`,
              children: [
                r > 0
                  ? (0, _.jsx)(`svg`, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute top-0 left-0 h-[173px] w-4`,
                      viewBox: `0 0 16 173`,
                      children: (0, _.jsx)(g, {
                        from: { x: 8, y: 43 },
                        to: { x: 8, y: u },
                        variant: `roundedArrowAccent`,
                      }),
                    })
                  : null,
                (0, _.jsx)(`span`, { "aria-hidden": !0 }),
                (0, _.jsx)(`div`, {
                  className: `flex min-w-0 flex-col items-center gap-px`,
                  children: v.map((e, t) => {
                    let n = t === r,
                      i = t >= 1 && t <= 3 && t < r,
                      a = t === 4 && r === 5,
                      s = o.outcomes[t];
                    return (0, _.jsxs)(
                      `div`,
                      {
                        className: `grid h-7 min-w-0 items-center`,
                        style: {
                          width: `${w[t]}%`,
                          gridTemplateColumns: `18px minmax(0, 1fr) 40px`,
                          clipPath: `polygon(3% 0, 97% 0, 100% 100%, 0 100%)`,
                          background: n
                            ? `var(--learning-block-accent-surface)`
                            : `var(--bg-secondary)`,
                          border: `1px solid ${n ? `var(--learning-block-accent)` : `var(--border-light)`}`,
                        },
                        children: [
                          (0, _.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `justify-self-center text-xs font-semibold`,
                            style: {
                              color: n
                                ? `var(--learning-block-accent)`
                                : `var(--text-tertiary)`,
                            },
                            children: n
                              ? t === 5
                                ? `◆`
                                : `●`
                              : a
                                ? `!`
                                : i
                                  ? `×`
                                  : ``,
                          }),
                          (0, _.jsx)(`span`, {
                            className: `min-w-0 text-center text-xs font-semibold`,
                            style: {
                              color: n
                                ? `var(--learning-block-accent)`
                                : `var(--text-primary)`,
                            },
                            children: c.formatMessage(t === 4 ? C : e),
                          }),
                          (0, _.jsx)(`span`, {
                            className: `flex items-center justify-center gap-px`,
                            children: Array.from({ length: s }, (e, t) =>
                              (0, _.jsx)(
                                `span`,
                                {
                                  className: `h-1.5 w-1.5 rounded-[1px]`,
                                  style: {
                                    background: `var(--learning-block-color-primary)`,
                                  },
                                },
                                t,
                              ),
                            ),
                          }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
              ],
            }),
            (0, _.jsxs)(`div`, {
              className: `text-token-text-secondary mt-3 flex min-w-0 items-start justify-center gap-2 text-center text-xs`,
              children: [
                (0, _.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `mt-1 h-1.5 w-1.5 shrink-0 rounded-[1px]`,
                  style: { background: `var(--learning-block-color-primary)` },
                }),
                (0, _.jsx)(`span`, {
                  className: `min-w-0 whitespace-normal`,
                  children: c.formatMessage(S[a]),
                }),
              ],
            }),
          ],
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let n = i(),
          r = { ...e, ...E(e) },
          a = d(
            y.map((e, t) => ({
              value: t,
              label: n.formatMessage(e),
              ariaLabel: D(n, t),
            })),
          ),
          o = d(
            b.map((e, t) => ({
              value: t,
              label: n.formatMessage(e),
              ariaLabel: O(n, t),
            })),
          );
        return (0, _.jsx)(c, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.memoryHierarchy.controls.help`,
            defaultMessage: `Choose where the value is found, then compare repeated, nearby, and scattered accesses.`,
          }),
          children: (0, _.jsx)(m, {
            inputs: [
              f(`hitLevel`, { min: 0, max: 5, step: 1 }, r, t, {
                options: a,
                variable: n.formatMessage({
                  id: `learningBlock.memoryHierarchy.control.servedBy`,
                  defaultMessage: `Found at`,
                }),
                optionLabelFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.memoryHierarchy.control.servedBy.aria`,
                  defaultMessage: `Level where the requested value is found`,
                }),
              }),
              f(`pattern`, { min: 0, max: 2, step: 1 }, r, t, {
                options: o,
                variable: n.formatMessage({
                  id: `learningBlock.memoryHierarchy.control.pattern`,
                  defaultMessage: `Pattern`,
                }),
                optionLabelFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.memoryHierarchy.control.pattern.aria`,
                  defaultMessage: `Memory access pattern`,
                }),
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let { hitLevel: t } = E(e),
          r = i();
        return (0, _.jsx)(l, {
          reserveLines: 2,
          children: (0, _.jsx)(s, {
            children:
              t === 0
                ? (0, _.jsx)(n, {
                    id: `learningBlock.memoryHierarchy.caption.register`,
                    defaultMessage: `Register operand: already at the CPU; no memory lookup`,
                  })
                : t === 5
                  ? (0, _.jsx)(n, {
                      id: `learningBlock.memoryHierarchy.caption.storage`,
                      defaultMessage: `L1–L3 miss; a page fault loads storage data into DRAM`,
                    })
                  : (0, _.jsx)(n, {
                      id: `learningBlock.memoryHierarchy.caption.memory`,
                      defaultMessage: `{misses, plural, =0 {No cache misses} one {# cache miss} other {# cache misses}} before {level} supplies the value`,
                      values: { misses: t - 1, level: D(r, t) },
                    }),
          }),
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-33a4e8877cd3.js.map
