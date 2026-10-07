import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { i as d, t as f } from "./format-number-input-b026fe0339b2.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = (e) =>
      Number.isFinite(e) ? Math.max(0, Math.min(2, Math.round(e))) : 2),
      (x = (e) => {
        let t =
            e.reactionExample === `precipitate-forming`
              ? `precipitate-forming`
              : `gas-forming`,
          n = b(e.stage),
          r = +(e.vessel >= 0.5),
          i = t === `gas-forming` && r === 1 ? n : 0;
        return {
          reactionExample: t,
          stage: n,
          vessel: r,
          initialMass: 300,
          measuredMass: 300 - i,
          escapedMass: i,
        };
      }),
      (S = (e) =>
        e === `gas-forming`
          ? { H: 8, O: 8 }
          : { Ca: 1, Cl: 2, Na: 2, S: 1, O: 4 }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (n(),
      a(),
      p(),
      g(),
      d(),
      l(),
      v(),
      C(),
      (w = i()),
      (T = t({
        before: {
          id: `learningBlock.conservationOfMass.before`,
          defaultMessage: `Before`,
        },
        mixing: {
          id: `learningBlock.conservationOfMass.mixing`,
          defaultMessage: `Mixing`,
        },
        after: {
          id: `learningBlock.conservationOfMass.after`,
          defaultMessage: `After`,
        },
        sealed: {
          id: `learningBlock.conservationOfMass.sealed`,
          defaultMessage: `Sealed vessel`,
        },
        open: {
          id: `learningBlock.conservationOfMass.open`,
          defaultMessage: `Open vessel`,
        },
        stageAria: {
          id: `learningBlock.conservationOfMass.stageAria`,
          defaultMessage: `Reaction stage`,
        },
        vesselAria: {
          id: `learningBlock.conservationOfMass.vesselAria`,
          defaultMessage: `Vessel boundary`,
        },
        particles: {
          id: `learningBlock.conservationOfMass.particles`,
          defaultMessage: `Atoms rearrange`,
        },
        reactants: {
          id: `learningBlock.conservationOfMass.reactants`,
          defaultMessage: `Reactants`,
        },
        products: {
          id: `learningBlock.conservationOfMass.products`,
          defaultMessage: `Products`,
        },
        escapedMass: {
          id: `learningBlock.conservationOfMass.escapedMass`,
          defaultMessage: `+ {mass} g escaped`,
        },
        atomCount: {
          id: `learningBlock.conservationOfMass.atomCount`,
          defaultMessage: `Same atoms: {counts}`,
        },
        sealedCaption: {
          id: `learningBlock.conservationOfMass.sealedCaption`,
          defaultMessage: `All products stay sealed; the balance still reads {mass} g.`,
        },
        openGasCaption: {
          id: `learningBlock.conservationOfMass.openGasCaption`,
          defaultMessage: `{escaped} g of gas escaped: {mass} g remains on the balance; {total} g total.`,
        },
        openPrecipitateCaption: {
          id: `learningBlock.conservationOfMass.openPrecipitateCaption`,
          defaultMessage: `The solid stays in the vessel; the balance still reads {mass} g.`,
        },
        beforeCaption: {
          id: `learningBlock.conservationOfMass.beforeCaption`,
          defaultMessage: `Separated reactants and vessel: {mass} g.`,
        },
        aria: {
          id: `learningBlock.conservationOfMass.aria`,
          defaultMessage: `{stage}, {vessel}. The initial balance reads {initialCount, plural, one {{initial} gram} other {{initial} grams}} and the current balance reads {currentCount, plural, one {{current} gram} other {{current} grams}}. {detail} {atoms}.`,
        },
        ariaGas: {
          id: `learningBlock.conservationOfMass.ariaGas`,
          defaultMessage: `Gas particles are leaving the measured system.`,
        },
        ariaClosed: {
          id: `learningBlock.conservationOfMass.ariaClosed`,
          defaultMessage: `All particles remain in the measured system.`,
        },
      })),
      (E = {
        H: `var(--learning-block-color-primary)`,
        O: `var(--learning-block-color-secondary)`,
        Ca: `var(--learning-block-color-companion)`,
        Cl: `var(--learning-block-color-third)`,
        Na: `var(--learning-block-color-primary)`,
        S: `var(--learning-block-color-fourth)`,
      }),
      (D = (e, t) =>
        f(e, t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (O = (e, t) =>
        e.formatMessage(t === 0 ? T.before : t === 1 ? T.mixing : T.after)),
      (k = ({ latex: e }) =>
        (0, w.jsx)(`span`, {
          className: `text-token-text-secondary text-xs`,
          children: (0, w.jsx)(u, { latex: e }),
        })),
      (A = ({ atoms: e }) =>
        (0, w.jsx)(`span`, {
          className: `inline-flex items-center`,
          "aria-hidden": `true`,
          children: e.map((e, t) =>
            (0, w.jsxs)(
              `span`,
              {
                className: `inline-flex items-center`,
                children: [
                  t > 0
                    ? (0, w.jsx)(`span`, {
                        className: `bg-token-text-tertiary/60 h-px w-1.5`,
                      })
                    : null,
                  (0, w.jsx)(`span`, {
                    className: `text-token-text-primary inline-flex size-3.5 items-center justify-center rounded-full text-[8px] leading-none font-semibold ring-1 ring-black/10 ring-inset dark:ring-white/15`,
                    style: { backgroundColor: E[e] },
                    children: e,
                  }),
                ],
              },
              `${e}-${t}`,
            ),
          ),
        })),
      (j = ({ reactionExample: e, side: t }) => {
        let n = e === `gas-forming`;
        return (0, w.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col items-center gap-1`,
          children: [
            (0, w.jsx)(k, {
              latex: n
                ? t === `reactants`
                  ? `4\\,\\mathrm{H_2O_2}`
                  : `4\\,\\mathrm{H_2O}+2\\,\\mathrm{O_2}`
                : t === `reactants`
                  ? `\\mathrm{CaCl_2}+\\mathrm{Na_2SO_4}`
                  : `\\mathrm{CaSO_4}+2\\,\\mathrm{NaCl}`,
            }),
            (0, w.jsx)(`div`, {
              className: `flex min-h-8 flex-wrap items-center justify-center gap-x-2 gap-y-1`,
              children: (n
                ? t === `reactants`
                  ? [
                      [`H`, `O`, `O`, `H`],
                      [`H`, `O`, `O`, `H`],
                      [`H`, `O`, `O`, `H`],
                      [`H`, `O`, `O`, `H`],
                    ]
                  : [
                      [`H`, `O`, `H`],
                      [`H`, `O`, `H`],
                      [`H`, `O`, `H`],
                      [`H`, `O`, `H`],
                      [`O`, `O`],
                      [`O`, `O`],
                    ]
                : t === `reactants`
                  ? [
                      [`Ca`, `Cl`, `Cl`],
                      [`Na`, `Na`, `S`, `O`, `O`, `O`, `O`],
                    ]
                  : [
                      [`Ca`, `S`, `O`, `O`, `O`, `O`],
                      [`Na`, `Cl`],
                      [`Na`, `Cl`],
                    ]
              ).map((e, n) => (0, w.jsx)(A, { atoms: e }, `${t}-${n}`)),
            }),
          ],
        });
      }),
      (M = ({ current: e, open: t, stage: n, gas: r, thumbnail: i = !1 }) => {
        let a = e && n > 0,
          o = e && r && n > 0,
          s = e && !r && n > 0;
        return (0, w.jsx)(`div`, {
          className: i ? `relative h-12 w-16` : `relative h-[104px] w-[108px]`,
          "data-conservation-flask": !0,
          children: (0, w.jsxs)(`svg`, {
            className: `absolute inset-0 size-full`,
            viewBox: `0 0 148 132`,
            preserveAspectRatio: `xMidYMid meet`,
            "aria-hidden": `true`,
            children: [
              (0, w.jsx)(`path`, {
                d: `M58 11 L58 39 L25 106 Q22 118 35 118 L113 118 Q126 118 123 106 L90 39 L90 11 Z`,
                fill: `var(--bg-primary)`,
                opacity: `0.72`,
              }),
              (0, w.jsx)(`path`, {
                d: `M31 82 Q51 85 74 81 Q95 77 117 82 L123 107 Q125 118 112 118 L36 118 Q23 118 25 107 Z`,
                fill: `var(--learning-block-color-secondary)`,
                opacity: a ? 0.32 : 0.2,
              }),
              !e || n === 0
                ? (0, w.jsxs)(`g`, {
                    children: [
                      (0, w.jsx)(`path`, {
                        d: `M69 24 L76 24 L76 93 Q76 101 70 102 Q64 103 64 95 L64 28 Q64 24 69 24 Z`,
                        fill: `var(--learning-block-color-primary)`,
                        opacity: `0.42`,
                      }),
                      (0, w.jsx)(y, {
                        path: `M64 26 L64 95 Q64 103 70 102 Q76 101 76 93 L76 26`,
                        variant: `solidNeutral`,
                      }),
                    ],
                  })
                : null,
              o
                ? Array.from({ length: n === 1 ? 6 : 9 }, (e, t) =>
                    (0, w.jsx)(
                      `circle`,
                      {
                        cx: 46 + ((t * 19) % 54),
                        cy: 59 + ((t * 13) % 37),
                        r: 2.4 + (t % 2) * 1.2,
                        fill: `none`,
                        stroke: `var(--learning-block-color-primary)`,
                        strokeWidth: `1.5`,
                      },
                      t,
                    ),
                  )
                : null,
              s
                ? (0, w.jsx)(`g`, {
                    children: Array.from({ length: n === 1 ? 7 : 13 }, (e, t) =>
                      (0, w.jsx)(
                        `circle`,
                        {
                          cx: 38 + ((t * 13) % 73),
                          cy: 108 + (t % 3) * 2.5,
                          r: `2.2`,
                          fill: `var(--learning-block-color-companion)`,
                        },
                        t,
                      ),
                    ),
                  })
                : null,
              (0, w.jsx)(y, {
                path: `M58 11 L58 39 L25 106 Q22 118 35 118 L113 118 Q126 118 123 106 L90 39 L90 11`,
                variant: `solidNeutral`,
                strokeWidth: 1.8,
              }),
              t
                ? (0, w.jsx)(y, {
                    path: `M56 11 L92 11`,
                    variant: `guideDashed`,
                  })
                : (0, w.jsx)(`rect`, {
                    x: `55`,
                    y: `5`,
                    width: `38`,
                    height: `11`,
                    rx: `3`,
                    fill: `var(--learning-block-color-companion)`,
                  }),
              t && o
                ? (0, w.jsxs)(`g`, {
                    children: [
                      (0, w.jsx)(y, {
                        path: `M74 30 C77 19 80 11 86 2`,
                        variant: `roundedArrowAccent`,
                        endTangent: {
                          from: { x: 80, y: 11 },
                          to: { x: 86, y: 2 },
                        },
                      }),
                      (0, w.jsx)(`circle`, {
                        cx: `70`,
                        cy: `4`,
                        r: `3`,
                        fill: `none`,
                        stroke: `var(--learning-block-accent)`,
                        strokeWidth: `1.5`,
                      }),
                      (0, w.jsx)(`circle`, {
                        cx: `98`,
                        cy: `17`,
                        r: `2.3`,
                        fill: `none`,
                        stroke: `var(--learning-block-accent)`,
                        strokeWidth: `1.5`,
                      }),
                    ],
                  })
                : null,
            ],
          }),
        });
      }),
      (N = ({ mass: e, thumbnail: t = !1 }) => {
        let n = r();
        return (0, w.jsx)(`div`, {
          className: t
            ? `border-token-border-default bg-token-bg-secondary relative flex h-5 w-16 items-center justify-center rounded-b-md border`
            : `border-token-border-default bg-token-bg-secondary relative -mt-0.5 flex h-8 w-[116px] items-center justify-center rounded-t-md rounded-b-xl border`,
          "data-conservation-balance": !0,
          children: (0, w.jsxs)(`span`, {
            className: t
              ? `border-token-border-default bg-token-bg-primary text-token-text-primary rounded border px-1 font-mono text-xs font-semibold tabular-nums`
              : `border-token-border-default bg-token-bg-primary text-token-text-primary rounded border px-3 py-0.5 font-mono text-xs font-semibold tabular-nums`,
            children: [D(n, e), ` g`],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = x(e),
          a = t === `thumbnail`,
          o = i.reactionExample === `gas-forming`,
          s = i.vessel === 1,
          c = Object.entries(S(i.reactionExample))
            .map(([e, t]) => `${e} ${t}`)
            .join(` · `),
          l = O(n, i.stage),
          u = n.formatMessage(s ? T.open : T.sealed),
          d = n.formatMessage(T.atomCount, { counts: c }),
          f = n.formatMessage(T.aria, {
            stage: l,
            vessel: u,
            initial: D(n, i.initialMass),
            initialCount: i.initialMass,
            current: D(n, i.measuredMass),
            currentCount: i.measuredMass,
            detail: n.formatMessage(
              o && s && i.stage > 0 ? T.ariaGas : T.ariaClosed,
            ),
            atoms: d,
          });
        return a
          ? (0, w.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full flex-col items-center justify-center`,
              "data-learning-block-wide-width": `44rem`,
              "data-conservation-of-mass-visualization": !0,
              role: `img`,
              "aria-label": f,
              children: [
                (0, w.jsx)(M, {
                  current: !0,
                  open: s,
                  stage: i.stage,
                  gas: o,
                  thumbnail: !0,
                }),
                (0, w.jsx)(N, { mass: i.measuredMass, thumbnail: !0 }),
              ],
            })
          : (0, w.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full flex-col items-center gap-1 px-6 pb-6 sm:gap-2`,
              "data-learning-block-wide-width": `44rem`,
              "data-conservation-of-mass-visualization": !0,
              role: `img`,
              "aria-label": f,
              children: [
                (0, w.jsxs)(`div`, {
                  className: `flex w-full max-w-[680px] items-start justify-center gap-1 sm:gap-8`,
                  children: [
                    (0, w.jsxs)(`div`, {
                      className: `flex min-w-0 flex-1 flex-col items-center`,
                      children: [
                        (0, w.jsx)(`span`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: n.formatMessage(T.before),
                        }),
                        (0, w.jsx)(M, {
                          current: !1,
                          open: s,
                          stage: 0,
                          gas: o,
                        }),
                        (0, w.jsx)(N, { mass: i.initialMass }),
                      ],
                    }),
                    (0, w.jsx)(`div`, {
                      className: `mt-14 flex w-5 shrink-0 items-center justify-center sm:w-12`,
                      "data-conservation-reaction-arrow": !0,
                      children: (0, w.jsx)(`svg`, {
                        width: `34`,
                        height: `18`,
                        viewBox: `0 0 34 18`,
                        "aria-hidden": `true`,
                        children: (0, w.jsx)(y, {
                          path: `M2 9 L30 9`,
                          variant: `roundedArrowAccent`,
                          endTangent: {
                            from: { x: 2, y: 9 },
                            to: { x: 30, y: 9 },
                          },
                          arrowHeadLength: 6,
                          arrowHeadHalfWidth: 4,
                        }),
                      }),
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `relative flex min-w-0 flex-1 flex-col items-center`,
                      children: [
                        (0, w.jsx)(`span`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: l,
                        }),
                        (0, w.jsx)(M, {
                          current: !0,
                          open: s,
                          stage: i.stage,
                          gas: o,
                        }),
                        (0, w.jsx)(N, { mass: i.measuredMass }),
                      ],
                    }),
                  ],
                }),
                i.escapedMass > 0
                  ? (0, w.jsx)(`span`, {
                      className: `text-token-text-secondary -mt-1 text-xs font-semibold`,
                      children: n.formatMessage(T.escapedMass, {
                        mass: D(n, i.escapedMass),
                      }),
                    })
                  : null,
                (0, w.jsxs)(`div`, {
                  className: `border-token-border-default flex w-full max-w-[680px] flex-col items-center gap-1 border-t pt-1 sm:pt-2`,
                  children: [
                    (0, w.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: n.formatMessage(T.particles),
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `flex w-full items-center gap-2`,
                      children: [
                        (0, w.jsx)(j, {
                          reactionExample: i.reactionExample,
                          side: `reactants`,
                        }),
                        (0, w.jsx)(`svg`, {
                          width: `28`,
                          height: `16`,
                          viewBox: `0 0 28 16`,
                          "aria-hidden": `true`,
                          children: (0, w.jsx)(y, {
                            path: `M2 8 L25 8`,
                            variant: `roundedArrowAccent`,
                            endTangent: {
                              from: { x: 2, y: 8 },
                              to: { x: 25, y: 8 },
                            },
                            arrowHeadLength: 5,
                            arrowHeadHalfWidth: 3.5,
                          }),
                        }),
                        (0, w.jsx)(j, {
                          reactionExample: i.reactionExample,
                          side: `products`,
                        }),
                      ],
                    }),
                    (0, w.jsx)(`span`, {
                      className: `text-token-text-tertiary text-xs`,
                      children: d,
                    }),
                  ],
                }),
              ],
            });
      }),
      (F = ({ values: e, setValues: t }) => {
        let n = r(),
          i = x(e),
          a = m([
            { value: 0, label: n.formatMessage(T.sealed) },
            { value: 1, label: n.formatMessage(T.open) },
          ]);
        return (0, w.jsx)(s, {
          children: (0, w.jsx)(_, {
            inputs: [
              h(`stage`, { min: 0, max: 2, step: 1 }, e, t, {
                sliderStyle: `stepped`,
                showValueInput: !1,
                variable: ``,
                ariaLabel: n.formatMessage(T.stageAria),
                ariaValueText: O(n, i.stage),
              }),
              h(`vessel`, { min: 0, max: 1, step: 1 }, e, t, {
                options: a,
                optionLabelFormat: `text`,
                variable: ``,
                ariaLabel: n.formatMessage(T.vesselAria),
              }),
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        let t = r(),
          n = x(e),
          i = O(t, n.stage),
          a =
            n.stage === 0
              ? t.formatMessage(T.beforeCaption, { mass: D(t, n.initialMass) })
              : n.vessel === 0
                ? t.formatMessage(T.sealedCaption, {
                    mass: D(t, n.measuredMass),
                  })
                : n.reactionExample === `gas-forming`
                  ? t.formatMessage(T.openGasCaption, {
                      mass: D(t, n.measuredMass),
                      escaped: D(t, n.escapedMass),
                      total: D(t, n.initialMass),
                    })
                  : t.formatMessage(T.openPrecipitateCaption, {
                      mass: D(t, n.measuredMass),
                    });
        return (0, w.jsxs)(c, {
          children: [
            (0, w.jsx)(o, { variant: `title`, children: i }),
            (0, w.jsx)(o, { children: a }),
          ],
        });
      }));
  }))();
}
L();
export { I as Caption, F as Controls, P as Visualization };
//# sourceMappingURL=visualization-b08f409df35f.js.map
