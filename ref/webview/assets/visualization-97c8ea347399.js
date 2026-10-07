import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { n as d, t as f } from "./learning-block-path-6cee608f096f.js";
import { n as p, t as m } from "./svg-arrow-110061980a04.js";
var h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (t(),
      i(),
      l(),
      d(),
      p(),
      (h = r()),
      (g = (e) =>
        Math.max(0, Math.min(2, Math.round(Number.isFinite(e) ? e : 0)))),
      (_ = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.nuclearFusion.stage.separated`,
              defaultMessage: `Separated reactants`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.nuclearFusion.stage.approach`,
              defaultMessage: `Close approach`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.nuclearFusion.stage.products`,
              defaultMessage: `Fusion products`,
            });
        }
      }),
      (v = ({ kind: e, x: t, y: r, compact: i = !1 }) => {
        let a = n(),
          o =
            e === `deuterium`
              ? [`p`, `n`]
              : e === `tritium`
                ? [`p`, `n`, `n`]
                : e === `helium`
                  ? [`p`, `n`, `n`, `p`]
                  : [`n`],
          s =
            o.length === 1
              ? [[0, 0]]
              : o.length === 2
                ? [
                    [-14, 0],
                    [14, 0],
                  ]
                : o.length === 3
                  ? [
                      [-14, 9],
                      [14, 9],
                      [0, -15],
                    ]
                  : [
                      [-14, -13],
                      [14, -13],
                      [-14, 13],
                      [14, 13],
                    ],
          c =
            e === `deuterium`
              ? a.formatMessage({
                  id: `learningBlock.nuclearFusion.nucleus.deuterium`,
                  defaultMessage: `Deuterium`,
                })
              : e === `tritium`
                ? a.formatMessage({
                    id: `learningBlock.nuclearFusion.nucleus.tritium`,
                    defaultMessage: `Tritium`,
                  })
                : e === `helium`
                  ? a.formatMessage({
                      id: `learningBlock.nuclearFusion.nucleus.helium`,
                      defaultMessage: `Helium-4`,
                    })
                  : a.formatMessage({
                      id: `learningBlock.nuclearFusion.nucleus.neutron`,
                      defaultMessage: `Neutron`,
                    }),
          l =
            e === `deuterium`
              ? `1 p + 1 n`
              : e === `tritium`
                ? `1 p + 2 n`
                : e === `helium`
                  ? `2 p + 2 n`
                  : `1 n`;
        return (0, h.jsxs)(`div`, {
          className: `absolute -translate-x-1/2 -translate-y-1/2`,
          style: { left: t, top: r },
          children: [
            (0, h.jsx)(`div`, {
              className: i
                ? `relative h-12 w-12 shrink-0`
                : `relative h-16 w-16 shrink-0`,
              children: o.map((e, t) =>
                (0, h.jsx)(
                  `div`,
                  {
                    className: i
                      ? `absolute flex h-5 w-5 items-center justify-center rounded-full text-xs font-semibold`
                      : `absolute flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold`,
                    style: {
                      left: `calc(50% + ${s[t][0] * (i ? 0.72 : 1)}px)`,
                      top: `calc(50% + ${s[t][1] * (i ? 0.72 : 1)}px)`,
                      transform: `translate(-50%, -50%)`,
                      color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      background:
                        e === `p`
                          ? `var(--learning-block-color-secondary)`
                          : `var(--learning-block-color-primary)`,
                    },
                    children: e,
                  },
                  `${e}-${t}`,
                ),
              ),
            }),
            !i &&
              (0, h.jsxs)(`div`, {
                className: `absolute top-full left-1/2 flex w-[104px] -translate-x-1/2 flex-col items-center text-center whitespace-normal`,
                children: [
                  (0, h.jsx)(`span`, {
                    className: `text-token-text-primary text-xs font-semibold`,
                    children: c,
                  }),
                  (0, h.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs`,
                    children: l,
                  }),
                ],
              }),
          ],
        });
      }),
      (y = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = g(e.stage),
          a = t === `thumbnail`,
          o = r.formatNumber(17.6, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }),
          s =
            i === 0
              ? r.formatMessage({
                  id: `learningBlock.nuclearFusion.aria.separated`,
                  defaultMessage: `Separated deuterium and tritium nuclei approach one another. Deuterium has one proton and one neutron; tritium has one proton and two neutrons. The two positive nuclei repel.`,
                })
              : i === 1
                ? r.formatMessage({
                    id: `learningBlock.nuclearFusion.aria.approach`,
                    defaultMessage: `Deuterium and tritium make an energetic close approach despite electrostatic repulsion. The two nuclei remain distinguishable and still contain two protons and three neutrons in total.`,
                  })
                : r.formatMessage(
                    {
                      id: `learningBlock.nuclearFusion.aria.products`,
                      defaultMessage: `Fusion products are a helium-4 nucleus with two protons and two neutrons, a separate neutron, and about {energy} megaelectronvolts of released energy. Two protons and three neutrons are conserved.`,
                    },
                    { energy: o },
                  );
        return (0, h.jsx)(`div`, {
          role: `img`,
          "aria-label": s,
          className: a
            ? `text-token-text-primary relative h-full w-full`
            : `text-token-text-primary mx-auto flex h-[244px] w-full max-w-[720px] items-center justify-center px-6 pb-8 sm:h-[264px]`,
          children: (0, h.jsxs)(`div`, {
            className: `relative h-full min-h-0 w-full`,
            children: [
              (0, h.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 h-full w-full`,
                viewBox: a ? `0 0 80 80` : `0 0 360 220`,
                preserveAspectRatio: a ? `xMidYMid meet` : `none`,
                children: [
                  i === 0 &&
                    (a
                      ? (0, h.jsxs)(h.Fragment, {
                          children: [
                            (0, h.jsx)(m, {
                              anchor: { x: 40, y: 22 },
                              toward: { x: 72, y: 36 },
                              size: 1,
                              strokeWidth: 2,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(m, {
                              anchor: { x: 40, y: 60 },
                              toward: { x: 72, y: 44 },
                              size: 1,
                              strokeWidth: 2,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(f, {
                              path: `M 69 29 Q 63 40 69 51 M 75 29 Q 81 40 75 51`,
                              strokeWidth: 2,
                            }),
                          ],
                        })
                      : (0, h.jsxs)(h.Fragment, {
                          children: [
                            (0, h.jsx)(m, {
                              anchor: { x: 122, y: 51 },
                              toward: { x: 252, y: 106 },
                              size: 1,
                              strokeWidth: 2.5,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(m, {
                              anchor: { x: 122, y: 161 },
                              toward: { x: 252, y: 116 },
                              size: 1,
                              strokeWidth: 2.5,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(f, {
                              path: `M 254 69 Q 240 110 254 151 M 267 69 Q 281 110 267 151`,
                              strokeWidth: 3,
                            }),
                          ],
                        })),
                  i === 1 &&
                    (a
                      ? (0, h.jsxs)(h.Fragment, {
                          children: [
                            (0, h.jsx)(m, {
                              anchor: { x: 20, y: 15 },
                              toward: { x: 55, y: 34 },
                              size: 1,
                              strokeWidth: 2,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(m, {
                              anchor: { x: 20, y: 65 },
                              toward: { x: 55, y: 46 },
                              size: 1,
                              strokeWidth: 2,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(`circle`, {
                              cx: `60`,
                              cy: `40`,
                              r: `14`,
                              fill: `var(--learning-block-accent-surface)`,
                            }),
                            (0, h.jsx)(f, {
                              path: `M 58 31 Q 53 40 58 49 M 63 31 Q 68 40 63 49`,
                              strokeWidth: 2,
                            }),
                          ],
                        })
                      : (0, h.jsxs)(h.Fragment, {
                          children: [
                            (0, h.jsx)(m, {
                              anchor: { x: 171, y: 53 },
                              toward: { x: 254, y: 106 },
                              size: 1,
                              strokeWidth: 2.5,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(m, {
                              anchor: { x: 171, y: 163 },
                              toward: { x: 254, y: 116 },
                              size: 1,
                              strokeWidth: 2.5,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(`circle`, {
                              cx: `270`,
                              cy: `110`,
                              r: `52`,
                              fill: `var(--learning-block-accent-surface)`,
                            }),
                            (0, h.jsx)(f, {
                              path: `M 261 72 Q 247 110 261 148 M 274 72 Q 288 110 274 148`,
                              strokeWidth: 3,
                            }),
                          ],
                        })),
                  i === 2 &&
                    (a
                      ? (0, h.jsxs)(h.Fragment, {
                          children: [
                            (0, h.jsx)(`circle`, {
                              cx: `36`,
                              cy: `40`,
                              r: `22`,
                              fill: `var(--learning-block-accent-surface)`,
                            }),
                            (0, h.jsx)(m, {
                              anchor: { x: 47, y: 32 },
                              toward: { x: 76, y: 15 },
                              size: 1,
                              strokeWidth: 2,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(m, {
                              anchor: { x: 48, y: 51 },
                              toward: { x: 75, y: 67 },
                              size: 1,
                              strokeWidth: 2,
                              color: `var(--learning-block-accent)`,
                            }),
                            Array.from({ length: 8 }, (e, t) => {
                              let n = (Math.PI * 2 * t) / 8;
                              return (0, h.jsx)(
                                f,
                                {
                                  path: `M ${69 + Math.cos(n) * 7} ${68 + Math.sin(n) * 7} L ${69 + Math.cos(n) * 11} ${68 + Math.sin(n) * 11}`,
                                  strokeWidth: 2,
                                },
                                t,
                              );
                            }),
                          ],
                        })
                      : (0, h.jsxs)(h.Fragment, {
                          children: [
                            (0, h.jsx)(`circle`, {
                              cx: `141`,
                              cy: `110`,
                              r: `58`,
                              fill: `var(--learning-block-accent-surface)`,
                            }),
                            (0, h.jsx)(m, {
                              anchor: { x: 181, y: 92 },
                              toward: { x: 305, y: 52 },
                              size: 1,
                              strokeWidth: 2.5,
                              color: `var(--text-secondary)`,
                            }),
                            (0, h.jsx)(m, {
                              anchor: { x: 180, y: 136 },
                              toward: { x: 272, y: 165 },
                              size: 1,
                              strokeWidth: 2.5,
                              color: `var(--learning-block-accent)`,
                            }),
                            Array.from({ length: 10 }, (e, t) => {
                              let n = (Math.PI * 2 * t) / 10;
                              return (0, h.jsx)(
                                f,
                                {
                                  path: `M ${284 + Math.cos(n) * 16} ${164 + Math.sin(n) * 14} L ${284 + Math.cos(n) * 26} ${164 + Math.sin(n) * 23}`,
                                  strokeWidth: 2.5,
                                },
                                t,
                              );
                            }),
                          ],
                        })),
                ],
              }),
              i === 0 &&
                (0, h.jsxs)(h.Fragment, {
                  children: [
                    (0, h.jsx)(v, {
                      kind: `deuterium`,
                      x: a ? `29%` : `21%`,
                      y: a ? `25%` : `17%`,
                      compact: a,
                    }),
                    (0, h.jsx)(v, {
                      kind: `tritium`,
                      x: a ? `29%` : `21%`,
                      y: a ? `74%` : `67%`,
                      compact: a,
                    }),
                    !a &&
                      (0, h.jsx)(`span`, {
                        className: `text-token-text-secondary absolute top-0 right-0 w-[46%] text-center text-xs font-semibold whitespace-normal`,
                        children: r.formatMessage({
                          id: `learningBlock.nuclearFusion.label.repulsion`,
                          defaultMessage: `electrostatic repulsion`,
                        }),
                      }),
                  ],
                }),
              i === 1 &&
                (0, h.jsxs)(h.Fragment, {
                  children: [
                    (0, h.jsx)(v, {
                      kind: `deuterium`,
                      x: a ? `36%` : `34%`,
                      y: a ? `30%` : `17%`,
                      compact: a,
                    }),
                    (0, h.jsx)(v, {
                      kind: `tritium`,
                      x: a ? `36%` : `34%`,
                      y: a ? `70%` : `67%`,
                      compact: a,
                    }),
                    !a &&
                      (0, h.jsx)(`span`, {
                        className: `text-token-text-secondary absolute top-0 right-0 w-[46%] text-center text-xs font-semibold whitespace-normal`,
                        children: r.formatMessage({
                          id: `learningBlock.nuclearFusion.label.energeticApproach`,
                          defaultMessage: `energetic close approach`,
                        }),
                      }),
                  ],
                }),
              i === 2 &&
                (0, h.jsxs)(h.Fragment, {
                  children: [
                    (0, h.jsx)(v, {
                      kind: `helium`,
                      x: a ? `43%` : `39%`,
                      y: a ? `48%` : `46%`,
                      compact: a,
                    }),
                    (0, h.jsx)(v, {
                      kind: `neutron`,
                      x: a ? `80%` : `85%`,
                      y: a ? `14%` : `19%`,
                      compact: a,
                    }),
                    !a &&
                      (0, h.jsxs)(`div`, {
                        className: `absolute right-0 bottom-0 flex w-[44%] flex-col items-center text-center whitespace-normal`,
                        children: [
                          (0, h.jsx)(`span`, {
                            className: `text-token-text-primary text-xs font-semibold`,
                            children: r.formatMessage({
                              id: `learningBlock.nuclearFusion.label.energy`,
                              defaultMessage: `Energy released`,
                            }),
                          }),
                          (0, h.jsxs)(`span`, {
                            className: `text-token-text-secondary text-xs`,
                            children: [o, ` MeV`],
                          }),
                        ],
                      }),
                  ],
                }),
            ],
          }),
        });
      }),
      (b = ({ values: e, setValues: t }) => {
        let r = n(),
          i = g(e.stage);
        return (0, h.jsx)(o, {
          children: (0, h.jsx)(u, {
            inputs: [
              c(`stage`, { min: 0, max: 2, step: 1 }, e, t, {
                value: i,
                variable: ``,
                showValueInput: !1,
                sliderStyle: `stepped`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.nuclearFusion.control.stage`,
                  defaultMessage: `Fusion reaction stage`,
                }),
                ariaValueText: _(r, i),
              }),
            ],
          }),
        });
      }),
      (x = ({ values: e }) => {
        let t = n(),
          r = g(e.stage),
          i = t.formatNumber(17.6, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }),
          o =
            r === 0
              ? t.formatMessage({
                  id: `learningBlock.nuclearFusion.caption.separated`,
                  defaultMessage: `Deuterium and tritium approach against electrostatic repulsion.`,
                })
              : r === 1
                ? t.formatMessage({
                    id: `learningBlock.nuclearFusion.caption.approach`,
                    defaultMessage: `Close enough, the strong nuclear interaction can bind the nuclei.`,
                  })
                : t.formatMessage(
                    {
                      id: `learningBlock.nuclearFusion.caption.products`,
                      defaultMessage: `Tighter binding releases {energy} MeV from a small mass difference.`,
                    },
                    { energy: i },
                  );
        return (0, h.jsxs)(s, {
          reserveLines: 3,
          children: [
            (0, h.jsx)(a, { variant: `title`, content: _(t, r) }),
            (0, h.jsx)(a, { content: o }),
          ],
        });
      }));
  }))();
}
S();
export { x as Caption, b as Controls, y as Visualization };
//# sourceMappingURL=visualization-97c8ea347399.js.map
