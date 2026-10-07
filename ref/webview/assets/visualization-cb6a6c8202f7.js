import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
var h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((h = [
      `clearcut`,
      `seed-tree`,
      `shelterwood`,
      `single-tree selection`,
      `group selection`,
    ]),
      (g = [12, 28, 44, 60, 76, 92, 108, 124]),
      (_ = [
        { x: 20, height: 28 },
        { x: 38, height: 38 },
        { x: 70, height: 31 },
        { x: 87, height: 41 },
        { x: 116, height: 26 },
      ]),
      (v = [
        { x: 7, height: 11 },
        { x: 51, height: 14 },
        { x: 99, height: 10 },
      ]),
      (y = (e) => {
        let t = h.find((t) => t === e.initial_method),
          n = e.stageIndex,
          r = typeof n == `number` && Number.isFinite(n) ? Math.round(n) : 0;
        return {
          initial_method: t ?? `clearcut`,
          stageIndex: r <= 0 ? 0 : r >= 2 ? 2 : 1,
        };
      }),
      (b = (e, t) =>
        t === 0
          ? v
          : e === `single-tree selection`
            ? [
                { x: 27, height: t === 1 ? 10 : 22 },
                { x: 30, height: t === 1 ? 7 : 13 },
                { x: 91, height: t === 1 ? 8 : 18 },
                { x: 95, height: t === 1 ? 6 : 12 },
              ]
            : e === `group selection`
              ? [
                  { x: 49, height: t === 1 ? 8 : 15 },
                  { x: 55, height: t === 1 ? 10 : 25 },
                  { x: 61, height: t === 1 ? 7 : 18 },
                  { x: 67, height: t === 1 ? 9 : 28 },
                  { x: 73, height: t === 1 ? 7 : 13 },
                ]
              : [18, 36, 54, 72, 90, 108, 122].map((e, n) => ({
                  x: e,
                  height: t === 1 ? 7 + (n % 2) * 2 : 24 + (n % 2) * 4,
                }))),
      (x = (e, t) => {
        if (t === 0)
          return {
            mature: g,
            intermediate: _,
            stumps: [],
            regeneration: v,
            ageStructure: `uneven-aged`,
          };
        let n =
            (t === 2 && (e === `seed-tree` || e === `shelterwood`)) ||
            e === `clearcut`
              ? []
              : e === `seed-tree`
                ? [28, 108]
                : e === `shelterwood`
                  ? [12, 44, 76, 108]
                  : e === `single-tree selection`
                    ? [12, 44, 60, 76, 108, 124]
                    : [12, 28, 92, 108, 124],
          r = g.filter((e) => !n.includes(e));
        return {
          mature: n,
          intermediate:
            e === `single-tree selection`
              ? [
                  { x: 19, height: 37 },
                  { x: 49, height: 27 },
                  { x: 70, height: 43 },
                  { x: 83, height: 31 },
                  { x: 116, height: 35 },
                ]
              : e === `group selection`
                ? [
                    { x: 20, height: 36 },
                    { x: 37, height: 27 },
                    { x: 98, height: 41 },
                    { x: 116, height: 30 },
                  ]
                : [],
          stumps: r,
          regeneration: b(e, t),
          ageStructure: e.includes(`selection`) ? `uneven-aged` : `even-aged`,
        };
      }));
  }))();
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = `_strip_lmq56_1`), (w = `_row_lmq56_5`), (T = { strip: C, row: w }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (a(),
      t(),
      o(),
      u(),
      p(),
      S(),
      E(),
      (D = r()),
      (O = (e, t) => {
        switch (t) {
          case `clearcut`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.method.clearcut`,
              defaultMessage: `Clearcut`,
            });
          case `seed-tree`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.method.seedTree`,
              defaultMessage: `Seed-tree`,
            });
          case `shelterwood`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.method.shelterwood`,
              defaultMessage: `Shelterwood`,
            });
          case `single-tree selection`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.method.singleTree`,
              defaultMessage: `Single-tree`,
            });
          case `group selection`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.method.group`,
              defaultMessage: `Group`,
            });
        }
      }),
      (k = (e, t) =>
        t === `single-tree selection`
          ? e.formatMessage({
              id: `learningBlocks.forestryMethods.option.singleTree`,
              defaultMessage: `Single-tree selection`,
            })
          : t === `group selection`
            ? e.formatMessage({
                id: `learningBlocks.forestryMethods.option.group`,
                defaultMessage: `Group selection`,
              })
            : O(e, t)),
      (A = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.stage.before`,
              defaultMessage: `Before harvest`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.stage.after`,
              defaultMessage: `After harvest`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.stage.established`,
              defaultMessage: `Regeneration established`,
            });
        }
      }),
      (j = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.visual.commonStart`,
              defaultMessage: `Common starting stand`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.visual.openings`,
              defaultMessage: `Openings differ by method`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.visual.cohorts`,
              defaultMessage: `One cohort or several`,
            });
        }
      }),
      (M = (e, t) =>
        t === 2
          ? e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.establishedShort`,
              defaultMessage: `Established`,
            })
          : A(e, t)),
      (N = (e, t) =>
        t === `even-aged`
          ? e.formatMessage({
              id: `learningBlocks.forestryMethods.visual.even`,
              defaultMessage: `Even-aged`,
            })
          : e.formatMessage({
              id: `learningBlocks.forestryMethods.visual.uneven`,
              defaultMessage: `Uneven-aged`,
            })),
      (P = (e, t, n) => {
        if (n === 0)
          return e.formatMessage({
            id: `learningBlocks.forestryMethods.caption.before`,
            defaultMessage: `The same stand is shown before each regeneration method.`,
          });
        switch (`${t}:${n}`) {
          case `clearcut:1`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.clearcutAfter`,
              defaultMessage: `One entry removes the canopy, leaving an exposed opening.`,
            });
          case `clearcut:2`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.clearcutEstablished`,
              defaultMessage: `One new age class regenerates the site; it stays forested.`,
            });
          case `seed-tree:1`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.seedAfter`,
              defaultMessage: `A few widely spaced trees supply seed to the exposed opening.`,
            });
          case `seed-tree:2`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.seedEstablished`,
              defaultMessage: `Seed trees are removed; one new age class remains.`,
            });
          case `shelterwood:1`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.shelterAfter`,
              defaultMessage: `A partial overstory supplies seed and shelters establishing seedlings.`,
            });
          case `shelterwood:2`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.shelterEstablished`,
              defaultMessage: `The shelter is removed; one new age class remains.`,
            });
          case `single-tree selection:1`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.singleAfter`,
              defaultMessage: `Scattered small gaps admit light while surrounding canopy remains.`,
            });
          case `single-tree selection:2`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.singleEstablished`,
              defaultMessage: `New trees fill small gaps beside two older cohorts.`,
            });
          case `group selection:1`:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.groupAfter`,
              defaultMessage: `A group opening is larger and brighter than a single-tree gap.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.caption.groupEstablished`,
              defaultMessage: `New trees fill the group gap beside two older cohorts.`,
            });
        }
      }),
      (F = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.visual.summaryBefore`,
              defaultMessage: `All five methods show the same starting stand with mature, intermediate, and young trees.`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.visual.summaryAfter`,
              defaultMessage: `Clearcut has no mature canopy; seed-tree retains a few seed sources; shelterwood retains partial cover; single-tree selection makes scattered small gaps; group selection makes a larger local gap.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlocks.forestryMethods.visual.summaryEstablished`,
              defaultMessage: `Clearcut, seed-tree, and shelterwood show one new even-aged cohort after temporary overstory removal. Single-tree and group selection retain mature and intermediate trees with new regeneration, maintaining an uneven-aged stand.`,
            });
        }
      }),
      (I = ({ profile: e, emphasized: t, thumbnail: n }) => {
        let r = n ? 126 : 73,
          i = n ? 69 : 53;
        return (0, D.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: n ? `block h-full w-full` : `block w-full ${T.strip}`,
          viewBox: n ? `0 0 136 144` : `0 0 136 84`,
          preserveAspectRatio: `none`,
          children: [
            t && !n
              ? (0, D.jsx)(`rect`, {
                  x: `1`,
                  y: `2`,
                  width: `134`,
                  height: `80`,
                  rx: `7`,
                  fill: `var(--learning-block-color-secondary)`,
                  fillOpacity: `0.11`,
                })
              : null,
            (0, D.jsx)(`path`, {
              d: `M 3 ${r} Q 34 ${r - 1.5} 68 ${r} T 133 ${r}`,
              fill: `none`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: `1.8`,
              strokeLinecap: `round`,
            }),
            e.stumps.map((e) => {
              let t = n ? 3.5 : 2.4,
                i = n ? 2.8 : 2,
                a = n ? 7 : 11,
                o = r - a * 0.72;
              return (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(`path`, {
                      d: `M ${e - t} ${r} L ${e - i} ${o} Q ${e} ${r - a} ${e + i} ${o} L ${e + t} ${r} Z`,
                      fill: `var(--learning-block-color-fourth)`,
                      fillOpacity: `0.82`,
                    }),
                    (0, D.jsx)(`path`, {
                      d: `M ${e - i} ${o} Q ${e} ${o + 1.5} ${e + i} ${o}`,
                      fill: `none`,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: `1`,
                    }),
                  ],
                },
                `stump-${e}`,
              );
            }),
            e.mature.map((e, t) => {
              let a = i + (t % 3) * (n ? 5 : 2.5),
                o = r - a,
                s = n ? 14 : 8.6;
              return (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(`path`, {
                      d: `M ${e} ${r} L ${e} ${o + (n ? 23 : 17)}`,
                      stroke: `var(--learning-block-color-fourth)`,
                      strokeWidth: n ? 2.7 : 2.1,
                      strokeLinecap: `round`,
                    }),
                    (0, D.jsx)(`path`, {
                      d: `M ${e} ${o} L ${e - s * 0.88} ${o + a * 0.4} L ${e - s * 0.43} ${o + a * 0.36} L ${e - s} ${o + a * 0.59} L ${e + s} ${o + a * 0.59} L ${e + s * 0.43} ${o + a * 0.36} L ${e + s * 0.88} ${o + a * 0.4} Z`,
                      fill: `var(--learning-block-color-secondary)`,
                      fillOpacity: `0.94`,
                    }),
                  ],
                },
                `mature-${e}`,
              );
            }),
            e.intermediate.map(({ x: e, height: t }) => {
              let i = n ? t * 1.13 : t * 0.82,
                a = r - i,
                o = i * 0.19;
              return (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(`path`, {
                      d: `M ${e} ${r} L ${e} ${a + i * 0.3}`,
                      stroke: `var(--learning-block-color-fourth)`,
                      strokeWidth: n ? 1.7 : 1.4,
                      strokeLinecap: `round`,
                    }),
                    (0, D.jsx)(`path`, {
                      d: `M ${e} ${a} L ${e - o} ${r - 5} L ${e + o} ${r - 5} Z`,
                      fill: `var(--learning-block-color-companion)`,
                      fillOpacity: `0.9`,
                    }),
                  ],
                },
                `intermediate-${e}`,
              );
            }),
            e.regeneration.map(({ x: e, height: t }) => {
              let i = n ? t * 1.1 : t * 0.83,
                a = r - i,
                o = Math.max(1.8, i * 0.19);
              return (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(`path`, {
                      d: `M ${e} ${r} L ${e} ${a + 3}`,
                      stroke: `var(--learning-block-color-fourth)`,
                      strokeWidth: n ? 1.4 : 1.15,
                      strokeLinecap: `round`,
                    }),
                    (0, D.jsx)(`path`, {
                      d: `M ${e} ${a} L ${e - o} ${r - 3.5} L ${e + o} ${r - 3.5} Z`,
                      fill: `var(--learning-block-accent)`,
                      fillOpacity: `0.9`,
                    }),
                  ],
                },
                `regen-${e}`,
              );
            }),
          ],
        });
      }),
      (L = ({ presentationMode: e, values: t }) => {
        let r = n(),
          i = y(t),
          a = e === `thumbnail`,
          o = x(i.initial_method, i.stageIndex),
          s = a
            ? r.formatMessage(
                {
                  id: `learningBlocks.forestryMethods.visual.thumbnailAria`,
                  defaultMessage: `{method}, {stage}. {summary}`,
                },
                {
                  method: k(r, i.initial_method),
                  stage: A(r, i.stageIndex),
                  summary: P(r, i.initial_method, i.stageIndex),
                },
              )
            : r.formatMessage(
                {
                  id: `learningBlocks.forestryMethods.visual.aria`,
                  defaultMessage: `Forest stand comparison, {stage}. {summary} {method} is emphasized.`,
                },
                {
                  stage: A(r, i.stageIndex),
                  summary: F(r, i.stageIndex),
                  method: k(r, i.initial_method),
                },
              );
        return a
          ? (0, D.jsx)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `h-full w-full p-1`,
              children: (0, D.jsx)(I, {
                profile: o,
                emphasized: !0,
                thumbnail: !0,
              }),
            })
          : (0, D.jsxs)(`div`, {
              role: `img`,
              "aria-label": s,
              "data-learning-block-wide-width": `42rem`,
              className: `text-token-text-primary mx-auto flex w-full max-w-[760px] flex-col px-6 pb-6`,
              children: [
                (0, D.jsxs)(`div`, {
                  className: `mb-2 flex min-h-[28px] items-start justify-between gap-3 text-xs leading-tight`,
                  children: [
                    (0, D.jsx)(`span`, {
                      className: `text-token-text-secondary font-semibold`,
                      children: A(r, i.stageIndex),
                    }),
                    (0, D.jsx)(`span`, {
                      className: `text-token-text-tertiary text-right`,
                      children: j(r, i.stageIndex),
                    }),
                  ],
                }),
                (0, D.jsx)(`div`, {
                  className: `flex min-w-0 flex-col gap-1`,
                  children: h.map((e) => {
                    let t = x(e, i.stageIndex),
                      n = e === i.initial_method;
                    return (0, D.jsxs)(
                      `div`,
                      {
                        className: `grid min-w-0 items-center gap-2 ${T.row}`,
                        style: {
                          gridTemplateColumns: `minmax(0, 124px) minmax(0, 1fr)`,
                        },
                        children: [
                          (0, D.jsxs)(`div`, {
                            className: `min-w-0 text-xs leading-tight`,
                            children: [
                              (0, D.jsx)(`div`, {
                                className: `font-semibold break-words`,
                                style: {
                                  color: n
                                    ? `var(--learning-block-accent)`
                                    : `var(--text-secondary)`,
                                },
                                children: O(r, e),
                              }),
                              i.stageIndex === 2
                                ? (0, D.jsx)(`div`, {
                                    className: `text-token-text-tertiary mt-0.5 break-words`,
                                    children: N(r, t.ageStructure),
                                  })
                                : null,
                            ],
                          }),
                          (0, D.jsx)(I, {
                            profile: t,
                            emphasized: n,
                            thumbnail: !1,
                          }),
                        ],
                      },
                      e,
                    );
                  }),
                }),
              ],
            });
      }),
      (R = ({ setValues: e, values: t }) => {
        let r = n(),
          a = y(t),
          o = d(
            h.map((e, t) => ({ value: t, label: O(r, e), ariaLabel: k(r, e) })),
          );
        return (0, D.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlocks.forestryMethods.controls.help`,
            defaultMessage: `Choose a regeneration method and move through the three harvest stages.`,
          }),
          children: (0, D.jsx)(m, {
            inputs: [
              f(
                `initial_method`,
                { min: 0, max: o.length - 1, step: 1 },
                t,
                e,
                {
                  ariaLabel: r.formatMessage({
                    id: `learningBlocks.forestryMethods.controls.methodAria`,
                    defaultMessage: `Regeneration method`,
                  }),
                  mapValue: (e) => h[Math.round(e)],
                  options: o,
                  value: h.indexOf(a.initial_method),
                  variable: ``,
                  variableFormat: `text`,
                },
              ),
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlocks.forestryMethods.controls.stageAria`,
                  defaultMessage: `Forest regeneration stage`,
                }),
                ariaValueText: A(r, a.stageIndex),
                min: 0,
                max: 2,
                step: 1,
                sliderStyle: `stepped`,
                showValueInput: !1,
                value: a.stageIndex,
                onChange: (t) =>
                  e(
                    (e) => y({ ...e, stageIndex: t }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let t = n(),
          r = y(e);
        return (0, D.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, D.jsx)(s, {
              variant: `title`,
              children: `${O(t, r.initial_method)} · ${M(t, r.stageIndex)}`,
            }),
            (0, D.jsx)(s, { children: P(t, r.initial_method, r.stageIndex) }),
          ],
        });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-cb6a6c8202f7.js.map
