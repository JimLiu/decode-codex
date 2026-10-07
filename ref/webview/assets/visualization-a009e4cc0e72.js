import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (t(),
      i(),
      u(),
      p(),
      c(),
      h(),
      (_ = r()),
      (v = [`dies`, `sustains`, `grows`]),
      (y = d([
        { value: 0, label: `Dies out` },
        { value: 1, label: `Sustains` },
        { value: 2, label: `Grows` },
      ])),
      (b = [152, 322, 492, 656]),
      (x = (e) => {
        let t = Number.isFinite(e.stage)
            ? Math.min(3, Math.max(0, Math.round(e.stage)))
            : 0,
          n = v.includes(e.chain) ? e.chain : `grows`,
          r = v.indexOf(n);
        return {
          stage: t,
          chain: n,
          successful: r,
          currentFissions: t === 0 ? 1 : r ** t,
          totalFissions: r === 0 ? 1 : r === 1 ? t + 1 : 2 ** (t + 1) - 1,
        };
      }),
      (S = (e) => [
        e.formatMessage({
          id: `learningBlocks.nuclearFission.stage.initial`,
          defaultMessage: `Initial fission`,
        }),
        e.formatMessage({
          id: `learningBlocks.nuclearFission.stage.first`,
          defaultMessage: `First generation`,
        }),
        e.formatMessage({
          id: `learningBlocks.nuclearFission.stage.second`,
          defaultMessage: `Second generation`,
        }),
        e.formatMessage({
          id: `learningBlocks.nuclearFission.stage.third`,
          defaultMessage: `Third generation`,
        }),
      ]),
      (C = (e) => [
        e.formatMessage({
          id: `learningBlocks.nuclearFission.option.dies`,
          defaultMessage: `Dies out`,
        }),
        e.formatMessage({
          id: `learningBlocks.nuclearFission.option.sustains`,
          defaultMessage: `Sustains`,
        }),
        e.formatMessage({
          id: `learningBlocks.nuclearFission.option.grows`,
          defaultMessage: `Grows`,
        }),
      ]),
      (w = (e, t, n, r) => {
        if (e === 0 || t <= 1) return [(n + r) / 2];
        let i = 2 ** e;
        return Array.from({ length: i }, (e, t) => n + ((r - n) * t) / (i - 1));
      }),
      (T = (e, t, n, r) =>
        Array.from({ length: 20 }, (i, a) => {
          let o = (Math.PI * a) / 10 - Math.PI / 2,
            s = a % 2 == 0 ? n : r;
          return `${e + Math.cos(o) * s},${t + Math.sin(o) * s}`;
        }).join(` `)),
      (E = ({ x: e, y: t, compact: n }) => {
        let r = n ? 7 : 13,
          i = n ? 9 : 13,
          a = n ? 7 : 10;
        return (0, _.jsxs)(`g`, {
          children: [
            (0, _.jsx)(`ellipse`, {
              cx: e,
              cy: t - r,
              rx: a,
              ry: a * 0.82,
              fill: `var(--learning-block-color-secondary)`,
            }),
            (0, _.jsx)(`ellipse`, {
              cx: e,
              cy: t + r,
              rx: i,
              ry: i * 0.82,
              fill: `var(--learning-block-color-companion)`,
            }),
          ],
        });
      }),
      (D = ({ x: e, y: t, compact: n = !1 }) => {
        let r = n ? 10 : 17;
        return (0, _.jsxs)(`g`, {
          children: [
            (0, _.jsx)(`circle`, {
              cx: e,
              cy: t,
              r,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: n ? 1.5 : 2,
            }),
            (0, _.jsx)(`circle`, {
              cx: e - r * 0.3,
              cy: t - r * 0.25,
              r: n ? 1.5 : 2.3,
              fill: `var(--learning-block-color-primary)`,
            }),
            (0, _.jsx)(`circle`, {
              cx: e + r * 0.3,
              cy: t + r * 0.25,
              r: n ? 1.5 : 2.3,
              fill: `var(--learning-block-color-primary)`,
            }),
          ],
        });
      }),
      (O = ({ stage: e, successful: t }) => {
        let n = [40, 75, 110, 142],
          r = Array.from({ length: e + 1 }, (e, r) => ({
            index: r,
            x: n[r],
            ys: w(r, t, 28, 132),
          })).filter((e) => e.index === 0 || t > 0);
        return (0, _.jsxs)(`svg`, {
          viewBox: `0 0 176 160`,
          className: `h-full w-full`,
          "aria-hidden": `true`,
          children: [
            (0, _.jsx)(g, {
              from: { x: 8, y: 80 },
              to: { x: 18, y: 80 },
              variant: `roundedArrowAccent`,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: 2,
            }),
            (0, _.jsx)(`circle`, {
              cx: 6,
              cy: 80,
              r: 2.5,
              fill: `var(--learning-block-color-primary)`,
            }),
            (0, _.jsx)(D, { x: 24, y: 80, compact: !0 }),
            (0, _.jsx)(g, {
              from: { x: 33, y: 80 },
              to: { x: 37, y: 80 },
              variant: `roundedArrowAccent`,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: 1.6,
            }),
            r.flatMap((e, n) => {
              let i = r[n + 1];
              return e.ys.flatMap((n, r) => {
                let a = i ? i.ys.slice(r * t, r * t + t) : [],
                  o = i ? 0 : t,
                  s = 3 - t;
                return [
                  (0, _.jsx)(
                    `polygon`,
                    {
                      points: T(e.x, n, 8, 4),
                      fill: `var(--learning-block-color-yellow)`,
                      fillOpacity: 0.3,
                      stroke: `var(--learning-block-color-yellow)`,
                      strokeWidth: 1.1,
                    },
                    `thumbnail-burst-${e.index}-${r}`,
                  ),
                  (0, _.jsx)(
                    E,
                    { x: e.x, y: n, compact: !0 },
                    `thumbnail-fragments-${e.index}-${r}`,
                  ),
                  ...a.map((t, a) =>
                    (0, _.jsx)(
                      g,
                      {
                        from: { x: e.x + 8, y: n },
                        to: { x: i.x - 8, y: t },
                        variant: `roundedArrowAccent`,
                        color: `var(--learning-block-color-primary)`,
                        strokeWidth: 1.5,
                      },
                      `thumbnail-branch-${e.index}-${r}-${a}`,
                    ),
                  ),
                  ...Array.from({ length: o }, (t, i) => {
                    let a = o === 2 ? (i === 0 ? -3 : 3) : 0;
                    return (0, _.jsx)(
                      g,
                      {
                        from: { x: e.x + 8, y: n + a },
                        to: { x: Math.min(170, e.x + 16), y: n + a },
                        variant: `roundedArrowAccent`,
                        color: `var(--learning-block-color-primary)`,
                        strokeWidth: 1.4,
                      },
                      `thumbnail-continues-${e.index}-${r}-${i}`,
                    );
                  }),
                  ...Array.from({ length: s }, (t, i) => {
                    let a =
                      s === 1 ? 0 : s === 2 ? (i === 0 ? -3 : 3) : (i - 1) * 3;
                    return (0, _.jsx)(
                      g,
                      {
                        from: { x: e.x + 8, y: n },
                        to: { x: Math.min(171, e.x + 15), y: n + a },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        opacity: 0.65,
                        strokeWidth: 1.1,
                      },
                      `thumbnail-failed-${e.index}-${r}-${i}`,
                    );
                  }),
                ];
              });
            }),
            t === 0
              ? Array.from({ length: e }, (e, t) => {
                  let r = n[t + 1];
                  return (0, _.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, _.jsx)(g, {
                          from: { x: r - 3, y: 77 },
                          to: { x: r + 3, y: 83 },
                          variant: `solidNeutral`,
                          color: `var(--text-secondary)`,
                          opacity: 0.8,
                          strokeWidth: 1.4,
                        }),
                        (0, _.jsx)(g, {
                          from: { x: r - 3, y: 83 },
                          to: { x: r + 3, y: 77 },
                          variant: `guideDashed`,
                          color: `var(--text-tertiary)`,
                          strokeWidth: 1.4,
                        }),
                      ],
                    },
                    `thumbnail-empty-${t}`,
                  );
                })
              : null,
          ],
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        let r = n(),
          {
            stage: i,
            successful: a,
            currentFissions: o,
            totalFissions: s,
          } = x(e),
          c = t === `thumbnail`,
          u = S(r),
          d = C(r),
          f = Array.from({ length: i + 1 }, (e, t) => ({
            index: t,
            x: b[t],
            ys: w(t, a, 38, 222),
          })).filter((e) => e.index === 0 || a > 0),
          p = i < 3 && a > 0 ? { x: b[i + 1], ys: w(i + 1, a, 38, 222) } : null,
          m = a === 0 ? b[Math.max(i, 1)] : (p?.x ?? b[i]),
          h = Math.max(0, (b[3] - m) / 2),
          v = r.formatMessage(
            {
              id: `learningBlocks.nuclearFission.visual.aria`,
              defaultMessage: `Nuclear-fission chain diagram. {stageLabel}. Chain outcome: {chainLabel}. {current, plural, =0 {No later fissions occur} one {# fission occurs in the current generation} other {# fissions occur in the current generation}}, with {total, plural, one {# fission total} other {# fissions total}}. Each split releases two unequal fragments, energy, and three neutrons; {successful, plural, =0 {none of the emitted neutrons causes another fission} one {one emitted neutron causes another fission} other {# emitted neutrons cause another fission}}.`,
            },
            {
              stageLabel: u[i],
              chainLabel: d[a],
              current: o,
              total: s,
              successful: a,
            },
          );
        return c
          ? (0, _.jsx)(`div`, {
              role: `img`,
              "aria-label": v,
              className: `text-token-text-primary mx-auto h-32 w-full`,
              children: (0, _.jsx)(O, { stage: i, successful: a }),
            })
          : (0, _.jsxs)(`div`, {
              role: `img`,
              "aria-label": v,
              className: `text-token-text-primary mx-auto flex h-[228px] w-full max-w-[820px] flex-col px-6 pb-6 sm:h-[248px]`,
              children: [
                (0, _.jsxs)(`div`, {
                  className: `text-token-text-secondary flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-semibold`,
                  children: [
                    (0, _.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: [
                        (0, _.jsx)(`span`, {
                          className: `inline-block size-2 rounded-full`,
                          style: {
                            backgroundColor: `var(--learning-block-color-primary)`,
                          },
                        }),
                        r.formatMessage({
                          id: `learningBlocks.nuclearFission.visual.incident`,
                          defaultMessage: `Incident neutron`,
                        }),
                      ],
                    }),
                    (0, _.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: [
                        (0, _.jsx)(`span`, {
                          className: `inline-block size-2 rounded-sm`,
                          style: {
                            backgroundColor: `var(--learning-block-color-yellow)`,
                          },
                        }),
                        r.formatMessage({
                          id: `learningBlocks.nuclearFission.visual.energyEach`,
                          defaultMessage: `Energy at each split`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, _.jsx)(`svg`, {
                  viewBox: `0 0 760 260`,
                  className: `min-h-0 w-full flex-1`,
                  "aria-hidden": `true`,
                  children: (0, _.jsxs)(`g`, {
                    transform: `translate(${h} 0)`,
                    children: [
                      (0, _.jsx)(`circle`, {
                        cx: 22,
                        cy: 130,
                        r: 5,
                        fill: `var(--learning-block-color-primary)`,
                      }),
                      (0, _.jsx)(g, {
                        from: { x: 30, y: 130 },
                        to: { x: 59, y: 130 },
                        variant: `roundedArrowAccent`,
                        color: `var(--learning-block-color-primary)`,
                        strokeWidth: 2.3,
                      }),
                      (0, _.jsx)(D, { x: 83, y: 130 }),
                      (0, _.jsx)(g, {
                        from: { x: 105, y: 130 },
                        to: { x: 127, y: 130 },
                        variant: `roundedArrowAccent`,
                        color: `var(--learning-block-color-primary)`,
                        strokeWidth: 2.3,
                      }),
                      f.flatMap((e, t) => {
                        let n = f[t + 1] ?? p;
                        return e.ys.flatMap((t, r) => {
                          let i = n ? n.ys.slice(r * a, r * a + a) : [],
                            o = n ? 0 : a,
                            s = 3 - a,
                            c = e.ys.length > 4,
                            l =
                              s === 1
                                ? [0]
                                : s === 2
                                  ? c
                                    ? [-6, 6]
                                    : [-12, 12]
                                  : c
                                    ? [-7, 0, 7]
                                    : [-15, 0, 15];
                          return [
                            (0, _.jsx)(
                              `polygon`,
                              {
                                points: T(e.x, t, c ? 17 : 24, c ? 9 : 13),
                                fill: `var(--learning-block-color-yellow)`,
                                fillOpacity: 0.3,
                                stroke: `var(--learning-block-color-yellow)`,
                                strokeWidth: 1.6,
                              },
                              `burst-${e.index}-${r}`,
                            ),
                            (0, _.jsx)(
                              E,
                              { x: e.x - (c ? 1 : 5), y: t, compact: c },
                              `fragments-${e.index}-${r}`,
                            ),
                            ...i.map((i, a) => {
                              let o = e.x + (c ? 17 : 24),
                                s = n.x - (n.ys.length > 4 ? 19 : 26),
                                l = o + (s - o) * 0.42,
                                u = t + (i - t) * 0.42;
                              return (0, _.jsxs)(
                                `g`,
                                {
                                  children: [
                                    (0, _.jsx)(g, {
                                      from: { x: o, y: t },
                                      to: { x: s, y: i },
                                      variant: `roundedArrowAccent`,
                                      color: `var(--learning-block-color-primary)`,
                                      strokeWidth: 2,
                                    }),
                                    (0, _.jsx)(`circle`, {
                                      cx: l,
                                      cy: u,
                                      r: 4,
                                      fill: `var(--learning-block-color-primary)`,
                                    }),
                                  ],
                                },
                                `branch-${e.index}-${r}-${a}`,
                              );
                            }),
                            ...Array.from({ length: o }, (n, i) => {
                              let a = o === 2 ? (i === 0 ? -5 : 5) : 0,
                                s = e.x + (c ? 17 : 24),
                                l = Math.min(724, s + (c ? 25 : 34));
                              return (0, _.jsxs)(
                                `g`,
                                {
                                  children: [
                                    (0, _.jsx)(g, {
                                      from: { x: s, y: t + a },
                                      to: { x: l, y: t + a },
                                      variant: `roundedArrowAccent`,
                                      color: `var(--learning-block-color-primary)`,
                                      strokeWidth: 1.9,
                                    }),
                                    (0, _.jsx)(`circle`, {
                                      cx: (s + l) / 2,
                                      cy: t + a,
                                      r: 3.4,
                                      fill: `var(--learning-block-color-primary)`,
                                    }),
                                  ],
                                },
                                `continues-${e.index}-${r}-${i}`,
                              );
                            }),
                            ...l.map((n, i) => {
                              let a = e.x + (c ? 17 : 24),
                                o = Math.min(728, a + (c ? 24 : 32));
                              return (0, _.jsxs)(
                                `g`,
                                {
                                  children: [
                                    (0, _.jsx)(g, {
                                      from: { x: a, y: t },
                                      to: { x: o, y: t + n },
                                      variant: `guideDashed`,
                                      color: `var(--text-tertiary)`,
                                      opacity: 0.68,
                                      strokeWidth: 1.5,
                                    }),
                                    (0, _.jsx)(`circle`, {
                                      cx: o + 3,
                                      cy: t + n,
                                      r: 3.2,
                                      fill: `var(--text-tertiary)`,
                                    }),
                                  ],
                                },
                                `failed-${e.index}-${r}-${i}`,
                              );
                            }),
                          ];
                        });
                      }),
                      p?.ys.map((e, t) =>
                        (0, _.jsx)(
                          D,
                          { x: p.x, y: e, compact: p.ys.length > 4 },
                          `target-${t}`,
                        ),
                      ),
                      a === 0
                        ? Array.from({ length: i }, (e, t) => {
                            let n = b[t + 1];
                            return (0, _.jsxs)(
                              `g`,
                              {
                                children: [
                                  (0, _.jsx)(`circle`, {
                                    cx: n,
                                    cy: 130,
                                    r: 18,
                                    fill: `none`,
                                    stroke: `var(--text-secondary)`,
                                    strokeDasharray: `4 5`,
                                    strokeWidth: 1.5,
                                    opacity: 0.8,
                                  }),
                                  (0, _.jsx)(g, {
                                    from: { x: n - 7, y: 123 },
                                    to: { x: n + 7, y: 137 },
                                    variant: `solidNeutral`,
                                    color: `var(--text-secondary)`,
                                    opacity: 0.8,
                                    strokeWidth: 1.7,
                                  }),
                                  (0, _.jsx)(g, {
                                    from: { x: n - 7, y: 137 },
                                    to: { x: n + 7, y: 123 },
                                    variant: `solidNeutral`,
                                    color: `var(--text-secondary)`,
                                    opacity: 0.8,
                                    strokeWidth: 1.7,
                                  }),
                                ],
                              },
                              `empty-generation-${t}`,
                            );
                          })
                        : null,
                    ],
                  }),
                }),
                (0, _.jsxs)(`div`, {
                  className: `text-token-text-secondary flex shrink-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs`,
                  children: [
                    (0, _.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: [
                        (0, _.jsx)(`span`, {
                          className: `inline-block size-3 rounded-full border`,
                          style: {
                            borderColor: `var(--learning-block-color-primary)`,
                            backgroundColor: `var(--learning-block-accent-surface)`,
                          },
                        }),
                        (0, _.jsx)(l, {
                          latex: `{}^{235}_{92}\\mathrm{U}`,
                          className: `text-xs`,
                        }),
                      ],
                    }),
                    (0, _.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: [
                        (0, _.jsxs)(`span`, {
                          className: `inline-flex items-center gap-0.5`,
                          children: [
                            (0, _.jsx)(`span`, {
                              className: `inline-block size-2 rounded-full`,
                              style: {
                                backgroundColor: `var(--learning-block-color-secondary)`,
                              },
                            }),
                            (0, _.jsx)(`span`, {
                              className: `inline-block size-2.5 rounded-full`,
                              style: {
                                backgroundColor: `var(--learning-block-color-companion)`,
                              },
                            }),
                          ],
                        }),
                        (0, _.jsx)(l, {
                          latex: `{}^{92}_{36}\\mathrm{Kr}+{}^{141}_{56}\\mathrm{Ba}`,
                          className: `text-xs`,
                        }),
                      ],
                    }),
                    a === 0 && i > 0
                      ? (0, _.jsx)(`span`, {
                          children: r.formatMessage({
                            id: `learningBlocks.nuclearFission.visual.noLater`,
                            defaultMessage: `No later fissions`,
                          }),
                        })
                      : null,
                  ],
                }),
              ],
            });
      }),
      (A = ({ values: e, setValues: t }) => {
        let r = n(),
          { stage: i, chain: a } = x(e),
          s = S(r),
          c = C(r),
          l = y.map((e, t) => ({ ...e, label: c[t] }));
        return (0, _.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlocks.nuclearFission.controls.help`,
            defaultMessage: `Choose whether the fission chain dies out, sustains, or grows, then step through its generations.`,
          }),
          children: (0, _.jsx)(m, {
            inputs: [
              f(`chain`, { min: 0, max: 2, step: 1 }, e, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlocks.nuclearFission.controls.chain`,
                  defaultMessage: `Fission-chain outcome`,
                }),
                mapValue: (e) => v[Math.round(e)] ?? `grows`,
                options: l,
                value: v.indexOf(a),
                variable: ``,
              }),
              f(`stage`, { min: 0, max: 3, step: 1 }, e, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlocks.nuclearFission.controls.stage`,
                  defaultMessage: `Fission generation`,
                }),
                ariaValueText: s[i],
                sliderStyle: `stepped`,
                value: i,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = n(),
          { stage: r, chain: i, currentFissions: o, totalFissions: c } = x(e),
          l = S(t)[r],
          u =
            r === 0
              ? t.formatMessage({
                  id: `learningBlocks.nuclearFission.caption.initial.body`,
                  defaultMessage: `One neutron splits U-235 into Ba-141, Kr-92, three neutrons, and released energy in one balanced example.`,
                })
              : i === `dies`
                ? t.formatMessage({
                    id: `learningBlocks.nuclearFission.caption.dies.body`,
                    defaultMessage: `All three emitted neutrons escape or are absorbed without fission, so no later fissions occur.`,
                  })
                : t.formatMessage(
                    {
                      id: `learningBlocks.nuclearFission.caption.active.body`,
                      defaultMessage: `{successful} of three emitted neutrons from each split {successful, plural, one {causes} other {cause}} another fission: {current, plural, one {# split releases energy} other {# splits release energy}} now ({total} total).`,
                    },
                    {
                      successful: i === `sustains` ? 1 : 2,
                      current: o,
                      total: c,
                    },
                  );
        return (0, _.jsxs)(s, {
          children: [
            (0, _.jsx)(a, { variant: `title`, children: l }),
            (0, _.jsx)(a, { children: u }),
          ],
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-a009e4cc0e72.js.map
