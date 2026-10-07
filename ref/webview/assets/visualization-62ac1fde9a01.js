import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import { a as b, i as x, n as S, r as C } from "./model-71af2c81ea03.js";
var w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      g(),
      v(),
      x(),
      (w = s()),
      (T = t({
        potassium: {
          id: `learningBlock.metalReactivitySeries.potassium`,
          defaultMessage: `Potassium`,
        },
        sodium: {
          id: `learningBlock.metalReactivitySeries.sodium`,
          defaultMessage: `Sodium`,
        },
        calcium: {
          id: `learningBlock.metalReactivitySeries.calcium`,
          defaultMessage: `Calcium`,
        },
        magnesium: {
          id: `learningBlock.metalReactivitySeries.magnesium`,
          defaultMessage: `Magnesium`,
        },
        aluminium: {
          id: `learningBlock.metalReactivitySeries.aluminium`,
          defaultMessage: `Aluminium`,
        },
        carbon: {
          id: `learningBlock.metalReactivitySeries.carbon`,
          defaultMessage: `Carbon`,
        },
        zinc: {
          id: `learningBlock.metalReactivitySeries.zinc`,
          defaultMessage: `Zinc`,
        },
        iron: {
          id: `learningBlock.metalReactivitySeries.iron`,
          defaultMessage: `Iron`,
        },
        hydrogen: {
          id: `learningBlock.metalReactivitySeries.hydrogen`,
          defaultMessage: `Hydrogen`,
        },
        copper: {
          id: `learningBlock.metalReactivitySeries.copper`,
          defaultMessage: `Copper`,
        },
        silver: {
          id: `learningBlock.metalReactivitySeries.silver`,
          defaultMessage: `Silver`,
        },
        gold: {
          id: `learningBlock.metalReactivitySeries.gold`,
          defaultMessage: `Gold`,
        },
        moreReactive: {
          id: `learningBlock.metalReactivitySeries.moreReactive`,
          defaultMessage: `More reactive`,
        },
        lessReactive: {
          id: `learningBlock.metalReactivitySeries.lessReactive`,
          defaultMessage: `Less reactive`,
        },
        solid: {
          id: `learningBlock.metalReactivitySeries.solid`,
          defaultMessage: `Solid`,
        },
        aqueousIon: {
          id: `learningBlock.metalReactivitySeries.aqueousIon`,
          defaultMessage: `Aqueous ion`,
        },
        ionLegend: {
          id: `learningBlock.metalReactivitySeries.ionLegend`,
          defaultMessage: `Ion`,
        },
        ions: {
          id: `learningBlock.metalReactivitySeries.ions`,
          defaultMessage: `{metal} ions`,
        },
        nonMetal: {
          id: `learningBlock.metalReactivitySeries.nonMetal`,
          defaultMessage: `non-metal`,
        },
        displacement: {
          id: `learningBlock.metalReactivitySeries.displacement`,
          defaultMessage: `Displacement`,
        },
        noReaction: {
          id: `learningBlock.metalReactivitySeries.noReaction`,
          defaultMessage: `No reaction`,
        },
        visualAria: {
          id: `learningBlock.metalReactivitySeries.visualAria`,
          defaultMessage: `Reactivity series from potassium, most reactive, to gold, least reactive. {solid} solid is {relation} {aqueous} ions, so the prediction is {outcome}. Carbon and hydrogen are non-metal reference points.`,
        },
        above: {
          id: `learningBlock.metalReactivitySeries.above`,
          defaultMessage: `above`,
        },
        below: {
          id: `learningBlock.metalReactivitySeries.below`,
          defaultMessage: `below`,
        },
        samePosition: {
          id: `learningBlock.metalReactivitySeries.samePosition`,
          defaultMessage: `at the same position as`,
        },
        reactsTakeaway: {
          id: `learningBlock.metalReactivitySeries.reactsTakeaway`,
          defaultMessage: `{solid} is above {aqueous}: {solid} atoms form ions and {aqueous} metal is produced`,
        },
        reverseTakeaway: {
          id: `learningBlock.metalReactivitySeries.reverseTakeaway`,
          defaultMessage: `{solid} is below {aqueous}, so it cannot displace {aqueous} ions`,
        },
        sameTakeaway: {
          id: `learningBlock.metalReactivitySeries.sameTakeaway`,
          defaultMessage: `Both selections are {metal}; there is no other metal to displace`,
        },
      })),
      (E = (e) => T[e]),
      (D = ({ kind: e }) =>
        (0, w.jsx)(`span`, {
          "aria-hidden": `true`,
          className: n(
            `inline-block size-2.5 shrink-0`,
            e === `solid`
              ? `rounded-full bg-[var(--learning-block-color-primary)]`
              : `rotate-45 rounded-[1px] border-2 border-[var(--learning-block-accent)]`,
          ),
        })),
      (O = () =>
        (0, w.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-4 shrink-0`,
          viewBox: `0 0 16 300`,
          preserveAspectRatio: `xMidYMid meet`,
          children: (0, w.jsx)(y, {
            anchor: { x: 8, y: 296 },
            toward: { x: 8, y: 4 },
            size: 1,
            maxLength: 292,
            strokeWidth: 1.5,
            color: `var(--learning-block-color-primary)`,
          }),
        })),
      (k = ({ solidIndex: e, aqueousIndex: t }) => {
        let r = (e) => `${((e + 0.5) / S.length) * 100}%`;
        return (0, w.jsxs)(`div`, {
          "aria-hidden": `true`,
          className: `flex h-full w-full gap-1.5 p-2`,
          children: [
            (0, w.jsx)(O, {}),
            (0, w.jsx)(`div`, {
              className: `relative min-w-0 flex-1`,
              children: S.map((i, a) => {
                let o = a === e,
                  s = a === t;
                return (0, w.jsx)(
                  `div`,
                  {
                    className: n(
                      `absolute inset-x-0`,
                      o || s ? `h-0.5` : `h-px bg-[var(--border-light)]`,
                      o && `bg-[var(--learning-block-color-primary)]`,
                      !o && s && `bg-[var(--learning-block-accent)]`,
                    ),
                    style: { top: r(a) },
                    children: (0, w.jsxs)(`span`, {
                      className: `absolute -top-1 right-0 flex items-center gap-1`,
                      children: [
                        o ? (0, w.jsx)(D, { kind: `solid` }) : null,
                        s ? (0, w.jsx)(D, { kind: `aqueous` }) : null,
                      ],
                    }),
                  },
                  i.name,
                );
              }),
            }),
          ],
        });
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = a(),
          i = b(e),
          o = r.formatMessage(E(i.initial_solid_metal)),
          s = r.formatMessage(E(i.initial_aqueous_metal)),
          c = r.formatMessage(i.reacts ? T.displacement : T.noReaction),
          l = r.formatMessage(T.visualAria, {
            solid: o,
            aqueous: s,
            relation: r.formatMessage(
              i.sameMetal ? T.samePosition : i.reacts ? T.above : T.below,
            ),
            outcome: c,
          });
        return t === `thumbnail`
          ? (0, w.jsx)(`div`, {
              role: `img`,
              "aria-label": l,
              className: `h-full w-full`,
              children: (0, w.jsx)(k, {
                solidIndex: i.solidIndex,
                aqueousIndex: i.aqueousIndex,
              }),
            })
          : (0, w.jsx)(`div`, {
              role: `img`,
              "aria-label": l,
              "data-learning-block-time-loop": ``,
              className: `text-token-text-primary mx-auto flex h-[280px] max-h-[380px] w-full px-6 pb-6`,
              children: (0, w.jsxs)(`div`, {
                className: `mx-auto flex h-full w-full max-w-[640px] items-stretch gap-2`,
                children: [
                  (0, w.jsx)(O, {}),
                  (0, w.jsxs)(`div`, {
                    className: `flex min-w-0 flex-1 flex-col`,
                    children: [
                      (0, w.jsxs)(`div`, {
                        className: `mb-1 flex items-center justify-between gap-2`,
                        children: [
                          (0, w.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs font-semibold`,
                            children: r.formatMessage(T.moreReactive),
                          }),
                          (0, w.jsxs)(`span`, {
                            className: `flex shrink-0 items-center gap-3 text-xs`,
                            children: [
                              (0, w.jsxs)(`span`, {
                                className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                                children: [
                                  (0, w.jsx)(D, { kind: `solid` }),
                                  r.formatMessage(T.solid),
                                ],
                              }),
                              (0, w.jsxs)(`span`, {
                                className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                                children: [
                                  (0, w.jsx)(D, { kind: `aqueous` }),
                                  r.formatMessage(T.ionLegend),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, w.jsx)(`div`, {
                        className: `flex min-h-0 flex-1 flex-col`,
                        children: S.map((e, t) => {
                          let a = t === i.solidIndex,
                            o = t === i.aqueousIndex,
                            s = a || o;
                          return (0, w.jsxs)(
                            `div`,
                            {
                              className: n(
                                `flex min-h-4 items-center gap-1.5 border-b px-1 transition-colors motion-reduce:transition-none sm:gap-2 sm:px-2`,
                                s
                                  ? `border-[var(--learning-block-visualization-surface,var(--bg-primary))] bg-[var(--learning-block-accent-surface)]`
                                  : `border-[var(--border-light)]`,
                              ),
                              children: [
                                (0, w.jsx)(`span`, {
                                  className: n(
                                    `shrink-0 text-xs font-semibold`,
                                    `w-7`,
                                    s
                                      ? `text-[var(--learning-block-color-primary)]`
                                      : `text-token-text-secondary`,
                                  ),
                                  children: e.symbol,
                                }),
                                (0, w.jsxs)(`span`, {
                                  className: n(
                                    `min-w-0 flex-1 text-xs`,
                                    e.reference
                                      ? `text-token-text-tertiary italic`
                                      : s
                                        ? `text-token-text-primary font-semibold`
                                        : `text-token-text-secondary`,
                                  ),
                                  children: [
                                    r.formatMessage(E(e.name)),
                                    e.reference
                                      ? (0, w.jsxs)(`span`, {
                                          className: `ml-1`,
                                          children: [
                                            `· `,
                                            r.formatMessage(T.nonMetal),
                                          ],
                                        })
                                      : null,
                                  ],
                                }),
                                (0, w.jsx)(`span`, {
                                  className: `flex w-4 shrink-0 justify-center`,
                                  children: a
                                    ? (0, w.jsx)(D, { kind: `solid` })
                                    : null,
                                }),
                                (0, w.jsx)(`span`, {
                                  className: `flex w-4 shrink-0 justify-center`,
                                  children: o
                                    ? (0, w.jsx)(D, { kind: `aqueous` })
                                    : null,
                                }),
                              ],
                            },
                            e.name,
                          );
                        }),
                      }),
                      (0, w.jsxs)(`div`, {
                        className: `mt-1 flex items-center justify-between gap-2`,
                        children: [
                          (0, w.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs font-semibold`,
                            children: r.formatMessage(T.lessReactive),
                          }),
                          (0, w.jsx)(`span`, {
                            className: n(
                              `text-xs font-semibold`,
                              i.reacts
                                ? `text-[var(--learning-block-accent)]`
                                : `text-token-text-secondary`,
                            ),
                            children: c,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (j = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = b(e),
          o = n.formatMessage(T.solid),
          s = n.formatMessage(T.aqueousIon),
          l = h(
            C.map((e, t) => ({
              value: t,
              label: S.find(({ name: t }) => t === e)?.symbol ?? ``,
              ariaLabel: n.formatMessage(E(e)),
            })),
          ),
          u = h(
            C.map((e, t) => ({
              value: t,
              label: S.find(({ name: t }) => t === e)?.symbol ?? ``,
              ariaLabel: n.formatMessage(T.ions, {
                metal: n.formatMessage(E(e)),
              }),
            })),
          ),
          d = (e) => {
            t(
              {
                initial_solid_metal: i.initial_solid_metal,
                initial_aqueous_metal: i.initial_aqueous_metal,
                ...e,
              },
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, w.jsx)(f, {
          screenReaderContent: (0, w.jsx)(r, {
            id: `learningBlock.metalReactivitySeries.controlsDescription`,
            defaultMessage: `Choose a solid metal and a metal present as aqueous ions. Their fixed positions in the reactivity series and the predicted displacement outcome update together.`,
          }),
          children: (0, w.jsx)(_, {
            inputs: [
              {
                min: 0,
                max: C.length - 1,
                step: 1,
                value: C.indexOf(i.initial_solid_metal),
                options: l,
                variable: o,
                variableFormat: `text`,
                ariaLabel: o,
                ariaValueText: n.formatMessage(E(i.initial_solid_metal)),
                onChange: (e) => {
                  let t = C[e];
                  t && d({ initial_solid_metal: t });
                },
              },
              {
                min: 0,
                max: C.length - 1,
                step: 1,
                value: C.indexOf(i.initial_aqueous_metal),
                options: u,
                variable: s,
                variableFormat: `text`,
                ariaLabel: s,
                ariaValueText: n.formatMessage(T.ions, {
                  metal: n.formatMessage(E(i.initial_aqueous_metal)),
                }),
                onChange: (e) => {
                  let t = C[e];
                  t && d({ initial_aqueous_metal: t });
                },
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let t = a(),
          n = b(e),
          r = t.formatMessage(E(n.initial_solid_metal)),
          i = t.formatMessage(E(n.initial_aqueous_metal));
        return (0, w.jsxs)(p, {
          children: [
            (0, w.jsx)(d, { content: n.equation, format: `katex` }),
            (0, w.jsx)(d, {
              content: t.formatMessage(
                n.sameMetal
                  ? T.sameTakeaway
                  : n.reacts
                    ? T.reactsTakeaway
                    : T.reverseTakeaway,
                n.sameMetal ? { metal: r } : { solid: r, aqueous: i },
              ),
            }),
          ],
        });
      }));
  }))();
}
N();
export {
  M as MetalReactivitySeriesCaption,
  j as MetalReactivitySeriesControls,
  A as MetalReactivitySeriesVisualization,
};
//# sourceMappingURL=visualization-62ac1fde9a01.js.map
