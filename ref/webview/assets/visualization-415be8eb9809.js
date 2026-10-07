import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
import { n as _, t as v } from "./type-5d4a85edaa4f.js";
var y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (v(),
      (y = [`atomic radius`, `first ionization energy`, `electronegativity`]),
      (b = [`across a period`, `down a group`]),
      (x = _.parameters.initial_trend.defaultValue),
      (S = {
        "atomic radius": [186, 160, 143, 118, 110, 104, 99, null],
        "first ionization energy": [496, 738, 578, 787, 1012, 1e3, 1251, 1521],
        electronegativity: [0.93, 1.31, 1.61, 1.9, 2.19, 2.58, 3.16, null],
      }),
      (C = {
        "atomic radius": [64, 99, 114, 133],
        "first ionization energy": [1681, 1251, 1140, 1008],
        electronegativity: [3.98, 3.16, 2.96, 2.66],
      }),
      (w = (e, t) => {
        let n = e[t];
        if (n == null) return null;
        let r = e.filter((e) => e !== null),
          i = Math.min(...r),
          a = Math.max(...r);
        return (n - i) / (a - i);
      }),
      (T = (e) => ({
        initial_trend: y.includes(e.initial_trend) ? e.initial_trend : x,
        comparison: b.includes(e.comparison) ? e.comparison : `across a period`,
      })),
      (E = (e, t, n) =>
        e.comparison === `across a period`
          ? t === 2
            ? w(S[e.initial_trend], n)
            : null
          : n === 6 && t >= 1 && t <= 4
            ? w(C[e.initial_trend], t - 1)
            : null));
  }))();
}
var O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      D(),
      (O = i()),
      (k = t({
        radius: {
          id: `learningBlock.periodicTrends.radius`,
          defaultMessage: `Atomic radius`,
        },
        ionization: {
          id: `learningBlock.periodicTrends.ionization`,
          defaultMessage: `1st ionization energy`,
        },
        electronegativity: {
          id: `learningBlock.periodicTrends.electronegativity`,
          defaultMessage: `Electronegativity`,
        },
        across: {
          id: `learningBlock.periodicTrends.across`,
          defaultMessage: `Across period 3`,
        },
        down: {
          id: `learningBlock.periodicTrends.down`,
          defaultMessage: `Down group 17`,
        },
        property: {
          id: `learningBlock.periodicTrends.property`,
          defaultMessage: `Property`,
        },
        comparison: {
          id: `learningBlock.periodicTrends.comparison`,
          defaultMessage: `Comparison`,
        },
        trendHeading: {
          id: `learningBlock.periodicTrends.trendHeading`,
          defaultMessage: `{property} increases`,
        },
        groups: {
          id: `learningBlock.periodicTrends.groups`,
          defaultMessage: `Groups`,
        },
        periods: {
          id: `learningBlock.periodicTrends.periods`,
          defaultMessage: `Periods`,
        },
        relative: {
          id: `learningBlock.periodicTrends.relative`,
          defaultMessage: `General trend · relative circle size`,
        },
        visualAria: {
          id: `learningBlock.periodicTrends.visualAria`,
          defaultMessage: `Main-group periodic table. {property} generally increases {horizontal} and {vertical}. {comparison} is highlighted; circle size shows the relative trend.`,
        },
        thumbnailAria: {
          id: `learningBlock.periodicTrends.thumbnailAria`,
          defaultMessage: `Main-group periodic-table thumbnail. {property} generally increases {horizontal} and {vertical}. {comparison} is highlighted.`,
        },
        left: {
          id: `learningBlock.periodicTrends.left`,
          defaultMessage: `to the left`,
        },
        right: {
          id: `learningBlock.periodicTrends.right`,
          defaultMessage: `to the right`,
        },
        upward: {
          id: `learningBlock.periodicTrends.upward`,
          defaultMessage: `upward`,
        },
        downward: {
          id: `learningBlock.periodicTrends.downward`,
          defaultMessage: `downward`,
        },
        acrossRadius: {
          id: `learningBlock.periodicTrends.acrossRadius`,
          defaultMessage: `Period 3: same shell, stronger attraction, smaller atoms`,
        },
        acrossIonization: {
          id: `learningBlock.periodicTrends.acrossIonization`,
          defaultMessage: `Period 3: same shell, stronger attraction, harder to remove an electron`,
        },
        acrossElectronegativity: {
          id: `learningBlock.periodicTrends.acrossElectronegativity`,
          defaultMessage: `Period 3: same shell, stronger attraction for bonding electrons`,
        },
        downRadius: {
          id: `learningBlock.periodicTrends.downRadius`,
          defaultMessage: `Group 17: added shells and shielding outweigh added protons; atoms grow`,
        },
        downIonization: {
          id: `learningBlock.periodicTrends.downIonization`,
          defaultMessage: `Group 17: added shells and shielding outweigh added protons; electrons are easier to remove`,
        },
        downElectronegativity: {
          id: `learningBlock.periodicTrends.downElectronegativity`,
          defaultMessage: `Group 17: added shells and shielding outweigh added protons; bonding attraction weakens`,
        },
      })),
      (A = [1, 2, 13, 14, 15, 16, 17, 18]),
      (j = [
        [`H`, null, null, null, null, null, null, `He`],
        [`Li`, `Be`, `B`, `C`, `N`, `O`, `F`, `Ne`],
        [`Na`, `Mg`, `Al`, `Si`, `P`, `S`, `Cl`, `Ar`],
        [`K`, `Ca`, `Ga`, `Ge`, `As`, `Se`, `Br`, `Kr`],
        [`Rb`, `Sr`, `In`, `Sn`, `Sb`, `Te`, `I`, `Xe`],
        [`Cs`, `Ba`, `Tl`, `Pb`, `Bi`, `Po`, `At`, `Rn`],
        [`Fr`, `Ra`, `Nh`, `Fl`, `Mc`, `Lv`, `Ts`, `Og`],
      ]),
      (M = (e, t) =>
        e.formatMessage(
          t === `atomic radius`
            ? k.radius
            : t === `first ionization energy`
              ? k.ionization
              : k.electronegativity,
        )),
      (N = ({ initial_trend: e, comparison: t }) =>
        t === `across a period`
          ? e === `atomic radius`
            ? k.acrossRadius
            : e === `first ionization energy`
              ? k.acrossIonization
              : k.acrossElectronegativity
          : e === `atomic radius`
            ? k.downRadius
            : e === `first ionization energy`
              ? k.downIonization
              : k.downElectronegativity),
      (P = ({ trend: e }) =>
        e === `atomic radius`
          ? (0, O.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `h-5 w-9 flex-none`,
              viewBox: `0 0 36 20`,
              children: [
                (0, O.jsx)(`circle`, {
                  cx: 18,
                  cy: 10,
                  r: 7,
                  fill: `var(--learning-block-accent-surface)`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeWidth: 1.5,
                }),
                (0, O.jsx)(`circle`, {
                  cx: 18,
                  cy: 10,
                  r: 2,
                  fill: `var(--learning-block-accent)`,
                }),
              ],
            })
          : e === `first ionization energy`
            ? (0, O.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `h-5 w-9 flex-none`,
                viewBox: `0 0 36 20`,
                children: [
                  (0, O.jsx)(`circle`, {
                    cx: 9,
                    cy: 10,
                    r: 6,
                    fill: `var(--learning-block-accent-surface)`,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 1.5,
                  }),
                  (0, O.jsx)(g, {
                    anchor: { x: 18, y: 10 },
                    toward: { x: 34, y: 10 },
                    size: 1,
                    minLength: 12,
                    maxLength: 12,
                    strokeWidth: 1.5,
                    color: `var(--learning-block-color-primary)`,
                  }),
                  (0, O.jsx)(`circle`, {
                    cx: 19,
                    cy: 10,
                    r: 2,
                    fill: `var(--learning-block-accent)`,
                  }),
                ],
              })
            : (0, O.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `h-5 w-9 flex-none`,
                viewBox: `0 0 36 20`,
                children: [
                  (0, O.jsx)(`circle`, {
                    cx: 11,
                    cy: 10,
                    r: 6,
                    fill: `var(--learning-block-accent-surface)`,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 1.5,
                  }),
                  (0, O.jsx)(`circle`, {
                    cx: 25,
                    cy: 10,
                    r: 6,
                    fill: `var(--learning-block-accent-surface)`,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 1.5,
                  }),
                  (0, O.jsx)(`circle`, {
                    cx: 18,
                    cy: 10,
                    r: 2.5,
                    fill: `var(--learning-block-accent)`,
                  }),
                ],
              })),
      (F = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = T(e),
          a = i.initial_trend === `atomic radius`,
          o = i.comparison === `across a period`,
          s = t === `thumbnail`,
          c = M(n, i.initial_trend),
          l = {
            property: c,
            comparison: n.formatMessage(o ? k.across : k.down),
            horizontal: n.formatMessage(a ? k.left : k.right),
            vertical: n.formatMessage(a ? k.downward : k.upward),
          },
          u = n.formatMessage(s ? k.thumbnailAria : k.visualAria, l);
        return s
          ? (0, O.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `text-token-text-primary h-full min-h-[72px] w-full min-w-0 p-1`,
              children: (0, O.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `h-[72px] w-full`,
                viewBox: `0 0 76 76`,
                preserveAspectRatio: `xMidYMid meet`,
                children: [
                  (0, O.jsx)(g, {
                    anchor: { x: a ? 74 : 10, y: 4 },
                    toward: { x: a ? 8 : 76, y: 4 },
                    size: 1,
                    minLength: 64,
                    maxLength: 64,
                    strokeWidth: 1.5,
                    color: `var(--learning-block-color-primary)`,
                  }),
                  (0, O.jsx)(g, {
                    anchor: { x: 4, y: a ? 12 : 74 },
                    toward: { x: 4, y: a ? 76 : 10 },
                    size: 1,
                    minLength: 62,
                    maxLength: 62,
                    strokeWidth: 1.5,
                    color: `var(--learning-block-color-primary)`,
                  }),
                  j.flatMap((e, t) =>
                    e.map((e, n) => {
                      if (!e) return null;
                      let r = E(i, t, n) !== null;
                      return (0, O.jsx)(
                        `rect`,
                        {
                          x: 11 + n * 7 + (n > 1 ? 4 : 0),
                          y: 12 + t * 9,
                          width: 6,
                          height: 7.5,
                          rx: 1,
                          fill: r
                            ? `var(--learning-block-accent)`
                            : `var(--bg-secondary)`,
                          stroke: r
                            ? `var(--learning-block-accent)`
                            : `var(--border-light)`,
                          strokeWidth: 0.7,
                        },
                        `thumbnail-${e}`,
                      );
                    }),
                  ),
                ],
              }),
            })
          : (0, O.jsxs)(`div`, {
              role: `img`,
              "aria-label": u,
              "data-learning-block-wide-width": `full`,
              "data-periodic-trends-visualization": !0,
              className: `text-token-text-primary mx-auto flex w-full max-w-[720px] flex-col px-6 pb-5`,
              children: [
                (0, O.jsxs)(`div`, {
                  className: `mb-1 flex min-w-0 flex-col gap-0.5 ps-8`,
                  children: [
                    (0, O.jsxs)(`div`, {
                      className: `flex min-w-0 items-center justify-between gap-2`,
                      children: [
                        (0, O.jsx)(`span`, {
                          className: `text-token-text-secondary min-w-0 text-xs font-semibold`,
                          children: n.formatMessage(k.trendHeading, {
                            property: c,
                          }),
                        }),
                        (0, O.jsx)(P, { trend: i.initial_trend }),
                      ],
                    }),
                    (0, O.jsx)(`svg`, {
                      "aria-hidden": !0,
                      className: `h-4 w-full`,
                      viewBox: `0 0 720 20`,
                      preserveAspectRatio: `xMidYMid meet`,
                      children: (0, O.jsx)(g, {
                        anchor: { x: a ? 712 : 8, y: 10 },
                        toward: { x: a ? 8 : 712, y: 10 },
                        size: 1,
                        minLength: 704,
                        maxLength: 704,
                        strokeWidth: 2.5,
                        color: `var(--learning-block-color-primary)`,
                      }),
                    }),
                  ],
                }),
                (0, O.jsxs)(`div`, {
                  className: `grid min-w-0 grid-cols-[24px_minmax(0,1fr)] gap-x-2`,
                  children: [
                    (0, O.jsx)(`div`, {
                      className: `relative row-span-2 flex min-h-0 items-stretch`,
                      children: (0, O.jsx)(`svg`, {
                        "aria-hidden": !0,
                        className: `h-full w-6`,
                        viewBox: `0 0 24 228`,
                        preserveAspectRatio: `none`,
                        children: (0, O.jsx)(g, {
                          anchor: { x: 12, y: a ? 8 : 220 },
                          toward: { x: 12, y: a ? 228 : 0 },
                          size: 1,
                          minLength: 208,
                          maxLength: 208,
                          strokeWidth: 2.5,
                          color: `var(--learning-block-color-primary)`,
                        }),
                      }),
                    }),
                    (0, O.jsx)(`div`, {
                      className: `mb-0.5 grid min-w-0 grid-cols-[repeat(2,minmax(0,1fr))_0.52fr_repeat(6,minmax(0,1fr))] gap-x-[1px]`,
                      children: A.map((e, t) =>
                        (0, O.jsx)(
                          `span`,
                          {
                            className: `text-token-text-secondary text-center text-xs`,
                            style: { gridColumn: t < 2 ? t + 1 : t + 2 },
                            children: e,
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, O.jsxs)(`div`, {
                      "data-periodic-trends-grid": !0,
                      className: `relative grid min-w-0 grid-cols-[repeat(2,minmax(0,1fr))_0.52fr_repeat(6,minmax(0,1fr))] gap-[2px]`,
                      children: [
                        j.flatMap((e, t) =>
                          e.map((e, n) => {
                            if (!e) return null;
                            let r = E(i, t, n),
                              a = r !== null,
                              o = a ? 8 + r * 13 : 0;
                            return (0, O.jsxs)(
                              `div`,
                              {
                                "data-periodic-trends-cell": !0,
                                className: `relative flex h-[22px] min-w-0 items-center justify-center rounded-sm`,
                                style: {
                                  gridColumn: n < 2 ? n + 1 : n + 2,
                                  gridRow: t + 1,
                                  backgroundColor: a
                                    ? `var(--learning-block-accent-surface)`
                                    : `var(--bg-secondary)`,
                                  outline: a
                                    ? `1px solid var(--learning-block-accent)`
                                    : `1px solid var(--border-light)`,
                                  outlineOffset: `-1px`,
                                },
                                children: [
                                  a
                                    ? (0, O.jsx)(`span`, {
                                        "aria-hidden": !0,
                                        className: `absolute rounded-full`,
                                        style: {
                                          width: `${o}px`,
                                          height: `${o}px`,
                                          backgroundColor: `var(--learning-block-color-primary)`,
                                          opacity: 0.36,
                                        },
                                      })
                                    : null,
                                  (0, O.jsx)(`span`, {
                                    className: `relative text-xs ${a ? `font-semibold` : `text-token-text-secondary`}`,
                                    children: e,
                                  }),
                                ],
                              },
                              e,
                            );
                          }),
                        ),
                        [4, 5, 6, 7].map((e) =>
                          (0, O.jsx)(
                            `span`,
                            {
                              "aria-hidden": !0,
                              className: `text-token-text-tertiary flex items-center justify-center text-xs`,
                              style: { gridColumn: 3, gridRow: e },
                              children: `···`,
                            },
                            `gap-${e}`,
                          ),
                        ),
                        s
                          ? null
                          : (0, O.jsx)(`div`, {
                              className: `text-token-text-secondary pointer-events-none absolute -start-8 top-0 flex h-full flex-col justify-around text-xs`,
                              "aria-hidden": !0,
                              children: j.map((e, t) =>
                                (0, O.jsx)(
                                  `span`,
                                  { children: t + 1 },
                                  `period-${t + 1}`,
                                ),
                              ),
                            }),
                      ],
                    }),
                  ],
                }),
                s
                  ? null
                  : (0, O.jsxs)(`div`, {
                      className: `mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 ps-8`,
                      children: [
                        (0, O.jsxs)(`span`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: [
                            n.formatMessage(k.periods),
                            ` → ·`,
                            ` `,
                            n.formatMessage(k.groups),
                            ` ↓`,
                          ],
                        }),
                        (0, O.jsxs)(`span`, {
                          className: `text-token-text-secondary flex items-center gap-1.5 text-xs`,
                          children: [
                            (0, O.jsx)(`span`, {
                              "aria-hidden": !0,
                              className: `inline-block h-3 w-3 rounded-full`,
                              style: {
                                backgroundColor: `var(--learning-block-color-primary)`,
                                opacity: 0.42,
                              },
                            }),
                            n.formatMessage(k.relative),
                          ],
                        }),
                      ],
                    }),
              ],
            });
      }),
      (I = ({ values: e, setValues: t }) => {
        let n = r(),
          i = T(e),
          o = f([
            { value: 0, label: n.formatMessage(k.radius) },
            { value: 1, label: n.formatMessage(k.ionization) },
            { value: 2, label: n.formatMessage(k.electronegativity) },
          ]),
          s = f([
            { value: 0, label: n.formatMessage(k.across) },
            { value: 1, label: n.formatMessage(k.down) },
          ]);
        return (0, O.jsx)(l, {
          children: (0, O.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: y.indexOf(i.initial_trend),
                options: o,
                ariaLabel: n.formatMessage(k.property),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, initial_trend: y[e] ?? `atomic radius` }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: b.indexOf(i.comparison),
                options: s,
                ariaLabel: n.formatMessage(k.comparison),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, comparison: b[e] ?? `across a period` }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let t = r();
        return (0, O.jsx)(u, {
          reserveLines: 1,
          children: (0, O.jsx)(c, { content: t.formatMessage(N(T(e))) }),
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-415be8eb9809.js.map
