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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
var v, y;
function b() {
  return (b = e(() => {
    ((v = [1, 2.5, 5, 10, 70, 90]),
      (y = (e) => {
        let t = Number.isFinite(e.selectedIndex)
            ? Math.min(v.length - 1, Math.max(0, Math.round(e.selectedIndex)))
            : 1,
          n = v[t];
        return n <= 2.5
          ? {
              diameter: n,
              particleClass: `pm25`,
              penetration: `deep`,
              selectedIndex: t,
            }
          : n <= 10
            ? {
                diameter: n,
                particleClass: `pm10`,
                penetration: `airways`,
                selectedIndex: t,
              }
            : {
                diameter: n,
                particleClass: `larger`,
                penetration: `upper`,
                selectedIndex: t,
              };
      }));
  }))();
}
var x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (o(),
      n(),
      s(),
      m(),
      d(),
      g(),
      b(),
      (x = i()),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-accent)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (E = f([
        { label: `1`, value: 0 },
        { label: `2.5`, value: 1 },
        { label: `5`, value: 2 },
        { label: `10`, value: 3 },
        { label: `70`, value: 4 },
        { label: `90`, value: 5 },
      ])),
      (D = (e, t) =>
        t === `pm25`
          ? e.formatMessage({
              defaultMessage: `PM2.5 + PM10`,
              id: `learningBlock.particulateMatterSize.class.both`,
            })
          : t === `pm10`
            ? e.formatMessage({
                defaultMessage: `PM10 only`,
                id: `learningBlock.particulateMatterSize.class.pm10`,
              })
            : e.formatMessage({
                defaultMessage: `Larger than PM10`,
                id: `learningBlock.particulateMatterSize.class.larger`,
              })),
      (O = ({ presentationMode: e, values: n }) => {
        let i = r(),
          a = y(n),
          o = e === `thumbnail`,
          s =
            a.particleClass === `pm25` ? C : a.particleClass === `pm10` ? S : w,
          c = D(i, a.particleClass),
          l = i.formatMessage(
            {
              defaultMessage: `A {diameter} micrometer particle is {classification}. PM2.5 is at most 2.5 micrometers, PM10 is at most 10, a human hair is about 70, and fine sand is about 90. Smaller inhalable particles can travel deeper into the lungs and, in some cases, the bloodstream.`,
              id: `learningBlock.particulateMatterSize.visual.aria`,
            },
            { classification: c, diameter: a.diameter },
          );
        return o
          ? (0, x.jsx)(`div`, {
              "aria-label": l,
              className: `h-full w-full`,
              role: `img`,
              children: (0, x.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `block h-full w-full`,
                viewBox: `0 0 80 80`,
                children: [
                  (0, x.jsx)(`path`, {
                    d: `M13 45 C25 42 38 48 50 44`,
                    fill: `none`,
                    stroke: `var(--text-tertiary)`,
                    strokeLinecap: `round`,
                    strokeWidth: `16`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M13 44 C26 41 38 46 50 43`,
                    fill: `none`,
                    opacity: `0.42`,
                    stroke: T,
                    strokeLinecap: `round`,
                    strokeWidth: `1`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M61 25 L70 22 L78 28 L79 40 L71 45 L61 41 L57 33 Z`,
                    fill: w,
                    opacity: `0.82`,
                  }),
                  (0, x.jsx)(`circle`, {
                    cx: `20`,
                    cy: `18`,
                    fill: `var(--learning-block-accent-surface)`,
                    r: `9`,
                    stroke: S,
                    strokeWidth: `1.5`,
                  }),
                  [0, 1, 2, 3].map((e) =>
                    (0, x.jsx)(
                      `circle`,
                      { cx: 13.25 + e * 4.5, cy: `18`, fill: C, r: `2.25` },
                      e,
                    ),
                  ),
                  (0, x.jsx)(`circle`, {
                    cx: `43`,
                    cy: `66`,
                    fill: s,
                    r: (a.diameter * 16) / 140,
                  }),
                ],
              }),
            })
          : (0, x.jsxs)(`div`, {
              "aria-label": l,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary mx-auto flex w-full max-w-[704px] min-w-0 flex-col px-7 pb-6 sm:px-6`,
              role: `img`,
              children: [
                (0, x.jsxs)(`div`, {
                  className: `text-token-text-secondary mb-1 flex min-h-4 items-center justify-between gap-3 text-xs sm:mb-2`,
                  children: [
                    (0, x.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, x.jsx)(t, {
                        defaultMessage: `Same physical scale`,
                        id: `learningBlock.particulateMatterSize.scale.title`,
                      }),
                    }),
                    (0, x.jsx)(`span`, {
                      className: `text-right`,
                      children: (0, x.jsx)(t, {
                        defaultMessage: `diameter in μm`,
                        id: `learningBlock.particulateMatterSize.scale.unit`,
                      }),
                    }),
                  ],
                }),
                (0, x.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `block h-[116px] w-full sm:hidden`,
                  viewBox: `0 0 400 154`,
                  children: [
                    (0, x.jsx)(`path`, {
                      d: `M39 100 C82 90 129 115 169 100`,
                      fill: `none`,
                      stroke: `var(--text-tertiary)`,
                      strokeLinecap: `round`,
                      strokeWidth: `70`,
                    }),
                    (0, x.jsx)(`path`, {
                      d: `M41 91 C84 81 131 106 167 92`,
                      fill: `none`,
                      opacity: `0.34`,
                      stroke: T,
                      strokeLinecap: `round`,
                      strokeWidth: `2`,
                    }),
                    (0, x.jsx)(`path`, {
                      d: `M44 108 C88 99 133 122 164 108`,
                      fill: `none`,
                      opacity: `0.24`,
                      stroke: T,
                      strokeLinecap: `round`,
                      strokeWidth: `1.5`,
                    }),
                    (0, x.jsx)(`path`, {
                      d: `M316 51 L350 39 L384 52 L399 86 L383 121 L346 129 L309 104 L305 74 Z`,
                      fill: w,
                      opacity: `0.76`,
                    }),
                    (0, x.jsx)(`path`, {
                      d: `M323 71 L343 59 L370 73 M316 97 L339 83 L359 103 L389 86`,
                      fill: `none`,
                      opacity: `0.8`,
                      stroke: T,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      strokeWidth: `2`,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `231`,
                      cy: `135`,
                      fill: S,
                      r: `5`,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `247`,
                      cy: `135`,
                      fill: C,
                      r: `1.25`,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `256`,
                      cy: `69`,
                      fill: s,
                      opacity: `0.9`,
                      r: a.diameter / 2,
                    }),
                    (0, x.jsx)(_, {
                      from: { x: 111, y: 64 },
                      to: { x: 111, y: 134 },
                      variant: `cappedNeutral`,
                    }),
                    (0, x.jsx)(_, {
                      from: { x: 307, y: 145 },
                      to: { x: 397, y: 145 },
                      variant: `cappedNeutral`,
                    }),
                  ],
                }),
                (0, x.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `hidden h-[158px] w-full sm:block`,
                  viewBox: `0 0 640 170`,
                  children: [
                    (0, x.jsx)(`path`, {
                      d: `M60 105 C124 91 209 120 276 102`,
                      fill: `none`,
                      stroke: `var(--text-tertiary)`,
                      strokeLinecap: `round`,
                      strokeWidth: `70`,
                    }),
                    (0, x.jsx)(`path`, {
                      d: `M63 96 C128 82 208 110 274 94`,
                      fill: `none`,
                      opacity: `0.34`,
                      stroke: T,
                      strokeLinecap: `round`,
                      strokeWidth: `2`,
                    }),
                    (0, x.jsx)(`path`, {
                      d: `M65 113 C130 101 211 127 272 110`,
                      fill: `none`,
                      opacity: `0.24`,
                      stroke: T,
                      strokeLinecap: `round`,
                      strokeWidth: `1.5`,
                    }),
                    (0, x.jsx)(`path`, {
                      d: `M529 47 L564 36 L601 51 L616 85 L600 123 L560 131 L524 106 L519 70 Z`,
                      fill: w,
                      opacity: `0.76`,
                    }),
                    (0, x.jsx)(`path`, {
                      d: `M537 71 L558 58 L584 73 M527 98 L553 82 L575 105 L607 86`,
                      fill: `none`,
                      opacity: `0.8`,
                      stroke: T,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      strokeWidth: `2`,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `352`,
                      cy: `142`,
                      fill: S,
                      r: `5`,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `374`,
                      cy: `142`,
                      fill: C,
                      r: `1.25`,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `444`,
                      cy: `77`,
                      fill: s,
                      opacity: `0.9`,
                      r: a.diameter / 2,
                    }),
                    (0, x.jsx)(_, {
                      from: { x: 168, y: 67 },
                      to: { x: 168, y: 137 },
                      variant: `cappedNeutral`,
                    }),
                    (0, x.jsx)(_, {
                      from: { x: 522, y: 151 },
                      to: { x: 612, y: 151 },
                      variant: `cappedNeutral`,
                    }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  className: `text-token-text-secondary -mt-1 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-3 text-xs sm:mt-0 sm:gap-5`,
                  children: [
                    (0, x.jsxs)(`span`, {
                      className: `min-w-0`,
                      children: [
                        (0, x.jsx)(`span`, {
                          className: `text-token-text-primary block font-semibold sm:inline`,
                          children: (0, x.jsx)(t, {
                            defaultMessage: `Human hair`,
                            id: `learningBlock.particulateMatterSize.hair`,
                          }),
                        }),
                        ` `,
                        (0, x.jsx)(`span`, {
                          className: `block whitespace-nowrap sm:inline`,
                          children: (0, x.jsx)(t, {
                            defaultMessage: `≈{diameter} μm`,
                            id: `learningBlock.particulateMatterSize.hair.size`,
                            values: { diameter: 70 },
                          }),
                        }),
                      ],
                    }),
                    (0, x.jsx)(`span`, {
                      className: `text-center font-semibold`,
                      style: { color: s },
                      children: (0, x.jsx)(t, {
                        defaultMessage: `{diameter} μm`,
                        id: `learningBlock.particulateMatterSize.selected.size`,
                        values: { diameter: a.diameter },
                      }),
                    }),
                    (0, x.jsxs)(`span`, {
                      className: `min-w-0 text-right`,
                      children: [
                        (0, x.jsx)(`span`, {
                          className: `text-token-text-primary block font-semibold sm:inline`,
                          children: (0, x.jsx)(t, {
                            defaultMessage: `Fine sand`,
                            id: `learningBlock.particulateMatterSize.sand`,
                          }),
                        }),
                        ` `,
                        (0, x.jsx)(`span`, {
                          className: `block whitespace-nowrap sm:inline`,
                          children: (0, x.jsx)(t, {
                            defaultMessage: `≈{diameter} μm`,
                            id: `learningBlock.particulateMatterSize.sand.size`,
                            values: { diameter: 90 },
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  className: `mt-3 grid min-w-0 gap-3 sm:mt-4 sm:grid-cols-2 sm:items-end sm:gap-8`,
                  children: [
                    (0, x.jsxs)(`div`, {
                      className: `flex min-w-0 items-center gap-2 sm:gap-3`,
                      children: [
                        (0, x.jsxs)(`svg`, {
                          "aria-hidden": `true`,
                          className: `h-[56px] w-[96px] flex-none sm:h-[64px] sm:w-[112px]`,
                          viewBox: `0 0 112 62`,
                          children: [
                            (0, x.jsx)(`circle`, {
                              cx: `31`,
                              cy: `31`,
                              fill: `var(--learning-block-accent-surface)`,
                              r: `26`,
                              stroke: S,
                              strokeWidth: `2`,
                            }),
                            [0, 1, 2, 3].map((e) =>
                              (0, x.jsx)(
                                `circle`,
                                {
                                  cx: 11.5 + e * 13,
                                  cy: `31`,
                                  fill: C,
                                  r: `6.5`,
                                },
                                e,
                              ),
                            ),
                            a.diameter <= 10
                              ? (0, x.jsx)(`circle`, {
                                  cx: `85`,
                                  cy: `31`,
                                  fill: s,
                                  opacity: `0.88`,
                                  r: a.diameter * 2.6,
                                })
                              : null,
                          ],
                        }),
                        (0, x.jsxs)(`div`, {
                          className: `min-w-0 text-xs`,
                          children: [
                            (0, x.jsx)(`div`, {
                              className: `text-token-text-primary font-semibold`,
                              children: (0, x.jsx)(t, {
                                defaultMessage: `Enlarged · separate scale`,
                                id: `learningBlock.particulateMatterSize.inset.title`,
                              }),
                            }),
                            (0, x.jsx)(`div`, {
                              className: `text-token-text-secondary`,
                              children: (0, x.jsx)(t, {
                                defaultMessage: `PM10 ≤{pm10} · PM2.5 ≤{pm25} μm`,
                                id: `learningBlock.particulateMatterSize.inset.cutoffs`,
                                values: { pm10: 10, pm25: 2.5 },
                              }),
                            }),
                            (0, x.jsx)(`div`, {
                              className: `text-token-text-secondary`,
                              children:
                                a.diameter <= 10
                                  ? (0, x.jsx)(t, {
                                      defaultMessage: `4× · selected {diameter} μm`,
                                      id: `learningBlock.particulateMatterSize.inset.selected`,
                                      values: { diameter: a.diameter },
                                    })
                                  : (0, x.jsx)(t, {
                                      defaultMessage: `4× · outside inset`,
                                      id: `learningBlock.particulateMatterSize.inset.outside`,
                                    }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, x.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, x.jsxs)(`div`, {
                          className: `mb-1 flex min-w-0 items-center justify-between gap-2 text-xs`,
                          children: [
                            (0, x.jsx)(`span`, {
                              className: `font-semibold`,
                              style: { color: s },
                              children: c,
                            }),
                            (0, x.jsx)(`span`, {
                              className: `text-token-text-secondary text-right`,
                              children: (0, x.jsx)(t, {
                                defaultMessage: `inhalation depth`,
                                id: `learningBlock.particulateMatterSize.path.title`,
                              }),
                            }),
                          ],
                        }),
                        (0, x.jsx)(`div`, {
                          className: `flex gap-1`,
                          children: [`nose`, `airways`, `deep`, `blood`].map(
                            (e, t) => {
                              let n =
                                a.penetration === `deep` ||
                                (a.penetration === `airways` && t < 2) ||
                                (a.penetration === `upper` && t === 0);
                              return (0, x.jsx)(
                                `span`,
                                {
                                  className: `h-2 flex-1 rounded-full`,
                                  style: {
                                    backgroundColor: n
                                      ? s
                                      : `var(--border-light)`,
                                    opacity: n && e === `blood` ? 0.55 : 0.9,
                                  },
                                },
                                e,
                              );
                            },
                          ),
                        }),
                        (0, x.jsxs)(`div`, {
                          className: `text-token-text-secondary mt-1 grid grid-cols-4 gap-1 text-xs`,
                          children: [
                            (0, x.jsx)(`span`, {
                              children: (0, x.jsx)(t, {
                                defaultMessage: `nose`,
                                id: `learningBlock.particulateMatterSize.path.nose`,
                              }),
                            }),
                            (0, x.jsx)(`span`, {
                              className: `text-center`,
                              children: (0, x.jsx)(t, {
                                defaultMessage: `airways`,
                                id: `learningBlock.particulateMatterSize.path.airways`,
                              }),
                            }),
                            (0, x.jsx)(`span`, {
                              className: `text-center`,
                              children: (0, x.jsx)(t, {
                                defaultMessage: `deep lung`,
                                id: `learningBlock.particulateMatterSize.path.deep`,
                              }),
                            }),
                            (0, x.jsx)(`span`, {
                              className: `text-right`,
                              children: (0, x.jsx)(t, {
                                defaultMessage: `blood`,
                                id: `learningBlock.particulateMatterSize.path.blood`,
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (k = ({ setValues: e, values: t }) => {
        let n = r(),
          i = y(t),
          o = D(n, i.particleClass),
          s = E.map((e) => ({
            ariaLabel: n.formatMessage(
              {
                defaultMessage: `{diameter} micrometers`,
                id: `learningBlock.particulateMatterSize.control.option.aria`,
              },
              { diameter: v[e.value] },
            ),
            label: n.formatMessage(
              {
                defaultMessage: `{diameter} μm`,
                id: `learningBlock.particulateMatterSize.control.option.label`,
              },
              { diameter: v[e.value] },
            ),
            value: e.value,
          }));
        return (0, x.jsx)(l, {
          children: (0, x.jsx)(h, {
            inputs: [
              p(
                `selectedIndex`,
                {
                  max: v.length - 1,
                  min: 0,
                  step: 1,
                  variable: n.formatMessage({
                    defaultMessage: `Particle diameter`,
                    id: `learningBlock.particulateMatterSize.control.label`,
                  }),
                },
                t,
                e,
                {
                  ariaLabel: n.formatMessage({
                    defaultMessage: `Select a representative particle diameter`,
                    id: `learningBlock.particulateMatterSize.control.aria`,
                  }),
                  ariaValueText: n.formatMessage(
                    {
                      defaultMessage: `{diameter} micrometers, {classification}`,
                      id: `learningBlock.particulateMatterSize.control.value`,
                    },
                    { classification: o, diameter: i.diameter },
                  ),
                  editType: a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  options: s,
                  optionLabelFormat: `text`,
                  value: i.selectedIndex,
                  variableFormat: `text`,
                },
              ),
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let n = y(e);
        return (0, x.jsx)(u, {
          reserveLines: 2,
          children: (0, x.jsx)(c, {
            children:
              n.particleClass === `pm25`
                ? (0, x.jsx)(t, {
                    defaultMessage: `{diameter} μm meets both cutoffs; it may reach deep lung and, sometimes, the bloodstream`,
                    id: `learningBlock.particulateMatterSize.caption.pm25`,
                    values: { diameter: n.diameter },
                  })
                : n.particleClass === `pm10`
                  ? (0, x.jsx)(t, {
                      defaultMessage: `{diameter} μm meets PM10, not PM2.5; it can enter the airways`,
                      id: `learningBlock.particulateMatterSize.caption.pm10`,
                      values: { diameter: n.diameter },
                    })
                  : (0, x.jsx)(t, {
                      defaultMessage: `{diameter} μm is larger than PM10; it is more likely to be trapped in the nose or throat`,
                      id: `learningBlock.particulateMatterSize.caption.larger`,
                      values: { diameter: n.diameter },
                    }),
          }),
        });
      }));
  }))();
}
j();
export {
  A as ParticulateMatterSizeCaption,
  k as ParticulateMatterSizeControls,
  O as ParticulateMatterSizeVisualization,
};
//# sourceMappingURL=visualization-c166b0332007.js.map
