import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-image-icon-22e99e57012f.js";
var g;
function _() {
  return (_ = e(() => {
    g =
      `` +
      new URL(
        `image-icon-animal-cell-v1@3x-c980e8f9fa38.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(
        `image-icon-plant-cell-v1@3x-a1490f1eb84e.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    (_(),
      y(),
      (b = {
        animalCell: { colorMode: `semantic`, source: g },
        plantCell: { colorMode: `semantic`, source: v },
      }));
  }))();
}
var S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (n(),
      a(),
      f(),
      l(),
      m(),
      x(),
      (S = i()),
      (C = t({
        animal: {
          id: `learningBlock.plantVsAnimalCell.animal`,
          defaultMessage: `Animal cell`,
        },
        plant: {
          id: `learningBlock.plantVsAnimalCell.plant`,
          defaultMessage: `Plant cell`,
        },
        boundary: {
          id: `learningBlock.plantVsAnimalCell.boundary`,
          defaultMessage: `Cell boundary`,
        },
        nucleus: {
          id: `learningBlock.plantVsAnimalCell.nucleus`,
          defaultMessage: `Nucleus`,
        },
        mitochondria: {
          id: `learningBlock.plantVsAnimalCell.mitochondria`,
          defaultMessage: `Mitochondria`,
        },
        ribosomesEr: {
          id: `learningBlock.plantVsAnimalCell.ribosomesEr`,
          defaultMessage: `Ribosomes & ER`,
        },
        golgi: {
          id: `learningBlock.plantVsAnimalCell.golgi`,
          defaultMessage: `Golgi apparatus`,
        },
        chloroplasts: {
          id: `learningBlock.plantVsAnimalCell.chloroplasts`,
          defaultMessage: `Chloroplasts`,
        },
        vacuoles: {
          id: `learningBlock.plantVsAnimalCell.vacuoles`,
          defaultMessage: `Vacuoles`,
        },
        lysosomesCentrosome: {
          id: `learningBlock.plantVsAnimalCell.lysosomesCentrosome`,
          defaultMessage: `Lysosomes & centrosome`,
        },
        lysosomes: {
          id: `learningBlock.plantVsAnimalCell.lysosomes`,
          defaultMessage: `Lysosomes`,
        },
        centrosome: {
          id: `learningBlock.plantVsAnimalCell.centrosome`,
          defaultMessage: `Centrosome`,
        },
        membrane: {
          id: `learningBlock.plantVsAnimalCell.membrane`,
          defaultMessage: `Plasma membrane`,
        },
        wallMembrane: {
          id: `learningBlock.plantVsAnimalCell.wallMembrane`,
          defaultMessage: `Cell wall + membrane`,
        },
        cytoplasm: {
          id: `learningBlock.plantVsAnimalCell.cytoplasm`,
          defaultMessage: `Cytoplasm`,
        },
        noChloroplasts: {
          id: `learningBlock.plantVsAnimalCell.noChloroplasts`,
          defaultMessage: `No chloroplasts`,
        },
        smallVacuoles: {
          id: `learningBlock.plantVsAnimalCell.smallVacuoles`,
          defaultMessage: `Small vacuoles`,
        },
        centralVacuole: {
          id: `learningBlock.plantVsAnimalCell.centralVacuole`,
          defaultMessage: `Large central vacuole`,
        },
        uncommon: {
          id: `learningBlock.plantVsAnimalCell.uncommon`,
          defaultMessage: `Not typical here`,
        },
        selectStructure: {
          id: `learningBlock.plantVsAnimalCell.selectStructure`,
          defaultMessage: `Select a cell structure to compare`,
        },
        aria: {
          id: `learningBlock.plantVsAnimalCell.aria`,
          defaultMessage: `Animal and plant cell cutaway diagrams. Selected structure: {structure}. {detail}`,
        },
        boundaryDetail: {
          id: `learningBlock.plantVsAnimalCell.boundaryDetail`,
          defaultMessage: `Both cells have a plasma membrane and cytoplasm; only the plant cell has a supportive wall outside its membrane`,
        },
        nucleusDetail: {
          id: `learningBlock.plantVsAnimalCell.nucleusDetail`,
          defaultMessage: `Both cells store their DNA in a nucleus`,
        },
        mitochondriaDetail: {
          id: `learningBlock.plantVsAnimalCell.mitochondriaDetail`,
          defaultMessage: `Both cells have mitochondria that release energy during cellular respiration`,
        },
        ribosomesErDetail: {
          id: `learningBlock.plantVsAnimalCell.ribosomesErDetail`,
          defaultMessage: `Both cells use ribosomes and endoplasmic reticulum to make and process proteins`,
        },
        golgiDetail: {
          id: `learningBlock.plantVsAnimalCell.golgiDetail`,
          defaultMessage: `In both cells, the Golgi apparatus modifies, sorts, and packages materials`,
        },
        chloroplastsDetail: {
          id: `learningBlock.plantVsAnimalCell.chloroplastsDetail`,
          defaultMessage: `Only the plant cell has chloroplasts for photosynthesis; both cells still have mitochondria`,
        },
        vacuolesDetail: {
          id: `learningBlock.plantVsAnimalCell.vacuolesDetail`,
          defaultMessage: `The plant cell's large central vacuole stores materials and maintains turgor; animal vacuoles are smaller`,
        },
        lysosomesCentrosomeDetail: {
          id: `learningBlock.plantVsAnimalCell.lysosomesCentrosomeDetail`,
          defaultMessage: `Animal-cell lysosomes digest materials; the centrosome organizes microtubules. Neither is typical in the plant cell shown`,
        },
      })),
      (w = [
        `boundary`,
        `nucleus`,
        `mitochondria`,
        `ribosomesEr`,
        `golgi`,
        `chloroplasts`,
        `vacuoles`,
        `lysosomesCentrosome`,
      ]),
      (T = [
        `boundaryDetail`,
        `nucleusDetail`,
        `mitochondriaDetail`,
        `ribosomesErDetail`,
        `golgiDetail`,
        `chloroplastsDetail`,
        `vacuolesDetail`,
        `lysosomesCentrosomeDetail`,
      ]),
      (E = (e) => {
        let t = e.structureIndex;
        return typeof t != `number` || !Number.isFinite(t)
          ? 0
          : Math.max(0, Math.min(w.length - 1, Math.round(t)));
      }),
      (D = {
        accent: `var(--learning-block-accent)`,
        accentSurface: `var(--learning-block-accent-surface)`,
        primary: `var(--learning-block-color-primary)`,
        secondary: `var(--learning-block-color-secondary)`,
        companion: `var(--learning-block-color-companion)`,
        third: `var(--learning-block-color-third)`,
        fourth: `var(--learning-block-color-fourth)`,
        surface: `var(--learning-block-visualization-surface, var(--bg-primary))`,
      }),
      (O = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = E(e),
          a = (e) => n.formatMessage(C[e]),
          o = a(w[i]),
          s = a(T[i]),
          c = t === `thumbnail`,
          l = i === 0,
          u = i === 1,
          d = i === 2,
          f = i === 3,
          p = i === 4,
          m = i === 5,
          g = i === 6,
          _ = i === 7;
        return c
          ? (0, S.jsx)(`div`, {
              className: `text-token-text-primary mx-auto flex h-full w-full items-center justify-center`,
              role: `img`,
              "aria-label": n.formatMessage(C.aria, {
                structure: o,
                detail: s,
              }),
              children: (0, S.jsxs)(`svg`, {
                viewBox: `0 0 220 126`,
                className: `h-full w-full`,
                "aria-hidden": `true`,
                children: [
                  (0, S.jsx)(`ellipse`, {
                    cx: `57`,
                    cy: `65`,
                    rx: `47`,
                    ry: `47`,
                    fill: D.companion,
                    fillOpacity: `0.18`,
                    stroke: l ? D.accent : D.companion,
                    strokeWidth: l ? 5 : 3,
                  }),
                  (0, S.jsx)(`rect`, {
                    x: `117`,
                    y: `17`,
                    width: `93`,
                    height: `96`,
                    rx: `12`,
                    fill: D.secondary,
                    fillOpacity: `0.18`,
                    stroke: l ? D.accent : D.secondary,
                    strokeWidth: l ? 6 : 4,
                  }),
                  (0, S.jsx)(`rect`, {
                    x: `125`,
                    y: `25`,
                    width: `77`,
                    height: `80`,
                    rx: `8`,
                    fill: `none`,
                    stroke: l ? D.primary : D.secondary,
                    strokeWidth: `2.5`,
                    strokeDasharray: l ? void 0 : `5 4`,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `54`,
                    cy: `61`,
                    r: `15`,
                    fill: u ? D.accentSurface : D.fourth,
                    fillOpacity: u ? 1 : 0.3,
                    stroke: u ? D.accent : D.fourth,
                    strokeWidth: u ? 3.5 : 2.5,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: `186`,
                    cy: `46`,
                    r: `12`,
                    fill: u ? D.accentSurface : D.fourth,
                    fillOpacity: u ? 1 : 0.3,
                    stroke: u ? D.accent : D.fourth,
                    strokeWidth: u ? 3.5 : 2.5,
                  }),
                  (0, S.jsx)(`ellipse`, {
                    cx: `158`,
                    cy: `74`,
                    rx: `25`,
                    ry: `25`,
                    fill: g ? D.accentSurface : D.companion,
                    fillOpacity: g ? 1 : 0.25,
                    stroke: g ? D.accent : D.companion,
                    strokeWidth: g ? 3.5 : 2.5,
                  }),
                  (0, S.jsx)(`ellipse`, {
                    cx: `78`,
                    cy: `89`,
                    rx: `8`,
                    ry: `6`,
                    fill: g ? D.accentSurface : D.companion,
                    fillOpacity: g ? 1 : 0.3,
                    stroke: g ? D.accent : D.companion,
                    strokeWidth: g ? 3 : 2,
                  }),
                  (0, S.jsxs)(`g`, {
                    fill: `none`,
                    stroke: d ? D.accent : D.third,
                    strokeWidth: d ? 3.5 : 2.5,
                    children: [
                      (0, S.jsx)(`ellipse`, {
                        cx: `29`,
                        cy: `86`,
                        rx: `10`,
                        ry: `5.5`,
                      }),
                      (0, S.jsx)(`ellipse`, {
                        cx: `89`,
                        cy: `44`,
                        rx: `10`,
                        ry: `5.5`,
                      }),
                      (0, S.jsx)(`ellipse`, {
                        cx: `142`,
                        cy: `37`,
                        rx: `10`,
                        ry: `5.5`,
                      }),
                      (0, S.jsx)(`ellipse`, {
                        cx: `189`,
                        cy: `94`,
                        rx: `10`,
                        ry: `5.5`,
                      }),
                    ],
                  }),
                  (0, S.jsxs)(`g`, {
                    fill: m ? D.accentSurface : D.secondary,
                    fillOpacity: m ? 1 : 0.35,
                    stroke: m ? D.accent : D.secondary,
                    strokeWidth: m ? 3.5 : 2.5,
                    children: [
                      (0, S.jsx)(`ellipse`, {
                        cx: `144`,
                        cy: `99`,
                        rx: `12`,
                        ry: `5.5`,
                      }),
                      (0, S.jsx)(`ellipse`, {
                        cx: `183`,
                        cy: `24`,
                        rx: `12`,
                        ry: `5.5`,
                      }),
                    ],
                  }),
                ],
              }),
            })
          : (0, S.jsxs)(`div`, {
              className: `text-token-text-primary mx-auto w-full px-6 pb-6`,
              style: { maxWidth: 760 },
              role: `img`,
              "aria-label": n.formatMessage(C.aria, {
                structure: o,
                detail: s,
              }),
              children: [
                (0, S.jsxs)(`div`, {
                  className: `text-token-text-secondary grid grid-cols-2 gap-4 text-center text-xs font-semibold`,
                  children: [
                    (0, S.jsx)(`span`, { children: a(`animal`) }),
                    (0, S.jsx)(`span`, { children: a(`plant`) }),
                  ],
                }),
                (0, S.jsxs)(`svg`, {
                  viewBox: `54 40 676 248`,
                  className: `mx-auto mt-2 block max-h-[244px] w-full`,
                  "aria-hidden": `true`,
                  children: [
                    (0, S.jsx)(h, {
                      asset: b.animalCell,
                      x: 62,
                      y: 46,
                      width: 260,
                      height: 232,
                    }),
                    (0, S.jsx)(h, {
                      asset: b.plantCell,
                      x: 434,
                      y: 46,
                      width: 280,
                      height: 232,
                    }),
                    l
                      ? (0, S.jsxs)(`g`, {
                          fill: `none`,
                          stroke: D.accent,
                          strokeDasharray: `6 4`,
                          strokeWidth: 3,
                          children: [
                            (0, S.jsx)(`ellipse`, {
                              cx: 192,
                              cy: 161,
                              rx: 116,
                              ry: 110,
                            }),
                            (0, S.jsx)(`rect`, {
                              x: 476,
                              y: 53,
                              width: 195,
                              height: 216,
                              rx: 18,
                            }),
                          ],
                        })
                      : null,
                    u
                      ? (0, S.jsxs)(`g`, {
                          fill: `none`,
                          stroke: D.accent,
                          strokeDasharray: `5 4`,
                          strokeWidth: 3,
                          children: [
                            (0, S.jsx)(`circle`, { cx: 176, cy: 160, r: 43 }),
                            (0, S.jsx)(`circle`, { cx: 532, cy: 170, r: 34 }),
                          ],
                        })
                      : null,
                    d
                      ? (0, S.jsxs)(`g`, {
                          fill: `none`,
                          stroke: D.accent,
                          strokeDasharray: `4 3`,
                          strokeWidth: 2.5,
                          children: [
                            (0, S.jsx)(`ellipse`, {
                              cx: 127,
                              cy: 138,
                              rx: 17,
                              ry: 27,
                              transform: `rotate(14 127 138)`,
                            }),
                            (0, S.jsx)(`ellipse`, {
                              cx: 233,
                              cy: 101,
                              rx: 26,
                              ry: 16,
                              transform: `rotate(24 233 101)`,
                            }),
                            (0, S.jsx)(`ellipse`, {
                              cx: 176,
                              cy: 223,
                              rx: 29,
                              ry: 16,
                              transform: `rotate(-8 176 223)`,
                            }),
                            (0, S.jsx)(`ellipse`, {
                              cx: 655,
                              cy: 119,
                              rx: 15,
                              ry: 24,
                              transform: `rotate(-8 655 119)`,
                            }),
                          ],
                        })
                      : null,
                    f
                      ? (0, S.jsxs)(`g`, {
                          fill: `none`,
                          stroke: D.accent,
                          strokeLinecap: `round`,
                          strokeWidth: 2.4,
                          children: [
                            (0, S.jsx)(`path`, {
                              d: `M124 149q44-48 95-6M120 167q48-58 104-4M126 188q43 34 88 6`,
                            }),
                            (0, S.jsx)(`path`, {
                              d: `M495 151q35-31 69 5M490 166q41-36 79 8M496 188q37 22 72 5`,
                            }),
                          ],
                        })
                      : null,
                    p
                      ? (0, S.jsxs)(`g`, {
                          fill: `none`,
                          stroke: D.accent,
                          strokeLinecap: `round`,
                          strokeWidth: 2.5,
                          children: [
                            (0, S.jsx)(`path`, {
                              d: `M229 187q33-27 58-5M226 198q37-28 61-4M228 209q32-20 57 2`,
                            }),
                            (0, S.jsx)(`path`, {
                              d: `M499 220q27-22 51-4M497 230q31-22 53-1M501 240q27-15 49 3`,
                            }),
                          ],
                        })
                      : null,
                    m
                      ? (0, S.jsxs)(`g`, {
                          fill: `none`,
                          stroke: D.accent,
                          strokeDasharray: `4 3`,
                          strokeWidth: 2.5,
                          children: [
                            (0, S.jsx)(`ellipse`, {
                              cx: 519,
                              cy: 92,
                              rx: 30,
                              ry: 18,
                              transform: `rotate(-22 519 92)`,
                            }),
                            (0, S.jsx)(`ellipse`, {
                              cx: 568,
                              cy: 245,
                              rx: 30,
                              ry: 18,
                              transform: `rotate(7 568 245)`,
                            }),
                            (0, S.jsx)(`ellipse`, {
                              cx: 630,
                              cy: 236,
                              rx: 31,
                              ry: 18,
                              transform: `rotate(5 630 236)`,
                            }),
                          ],
                        })
                      : null,
                    g
                      ? (0, S.jsxs)(`g`, {
                          fill: `none`,
                          stroke: D.accent,
                          strokeDasharray: `5 4`,
                          strokeWidth: 2.7,
                          children: [
                            (0, S.jsx)(`ellipse`, {
                              cx: 593,
                              cy: 150,
                              rx: 48,
                              ry: 78,
                            }),
                            (0, S.jsx)(`circle`, { cx: 248, cy: 168, r: 15 }),
                          ],
                        })
                      : null,
                    _
                      ? (0, S.jsxs)(`g`, {
                          fill: `none`,
                          stroke: D.accent,
                          strokeDasharray: `4 3`,
                          strokeWidth: 2.5,
                          children: [
                            (0, S.jsx)(`ellipse`, {
                              cx: 148,
                              cy: 95,
                              rx: 25,
                              ry: 17,
                              transform: `rotate(-25 148 95)`,
                            }),
                            (0, S.jsx)(`circle`, { cx: 114, cy: 210, r: 14 }),
                            (0, S.jsx)(`circle`, { cx: 251, cy: 171, r: 13 }),
                          ],
                        })
                      : null,
                  ],
                }),
                (0, S.jsxs)(`div`, {
                  className: `mt-2 grid min-h-10 grid-cols-2 gap-4 text-center text-xs`,
                  children: [
                    (0, S.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        _
                          ? (0, S.jsxs)(`div`, {
                              className: `flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-semibold`,
                              children: [
                                (0, S.jsxs)(`span`, {
                                  className: `inline-flex items-center gap-1`,
                                  children: [
                                    (0, S.jsx)(`span`, {
                                      className: `inline-block size-2 rounded-full`,
                                      style: { backgroundColor: D.accent },
                                      "aria-hidden": `true`,
                                    }),
                                    a(`lysosomes`),
                                  ],
                                }),
                                (0, S.jsxs)(`span`, {
                                  className: `inline-flex items-center gap-1`,
                                  children: [
                                    (0, S.jsx)(`span`, {
                                      className: `inline-block h-2 w-3 border-y-2`,
                                      style: { borderColor: D.accent },
                                      "aria-hidden": `true`,
                                    }),
                                    a(`centrosome`),
                                  ],
                                }),
                              ],
                            })
                          : (0, S.jsx)(`div`, {
                              className: `font-semibold [overflow-wrap:anywhere]`,
                              children: a(
                                l
                                  ? `membrane`
                                  : m
                                    ? `noChloroplasts`
                                    : g
                                      ? `smallVacuoles`
                                      : w[i],
                              ),
                            }),
                        l &&
                          (0, S.jsx)(`div`, {
                            className: `text-token-text-secondary mt-1 [overflow-wrap:anywhere]`,
                            children: a(`cytoplasm`),
                          }),
                      ],
                    }),
                    (0, S.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, S.jsx)(`div`, {
                          className: _
                            ? `text-token-text-secondary font-semibold [overflow-wrap:anywhere]`
                            : `font-semibold [overflow-wrap:anywhere]`,
                          children: a(
                            l
                              ? `wallMembrane`
                              : m
                                ? `chloroplasts`
                                : g
                                  ? `centralVacuole`
                                  : _
                                    ? `uncommon`
                                    : w[i],
                          ),
                        }),
                        l &&
                          (0, S.jsx)(`div`, {
                            className: `text-token-text-secondary mt-1 [overflow-wrap:anywhere]`,
                            children: a(`cytoplasm`),
                          }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (k = ({ values: e, setValues: t }) => {
        let n = r(),
          i = u(w.map((e, t) => ({ value: t, label: n.formatMessage(C[e]) })));
        return (0, S.jsx)(s, {
          children: (0, S.jsx)(p, {
            inputs: [
              d(
                `structureIndex`,
                { min: 0, max: w.length - 1, step: 1 },
                e,
                t,
                {
                  value: E(e),
                  options: i,
                  variable: ``,
                  ariaLabel: n.formatMessage(C.selectStructure),
                },
              ),
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = r();
        return (0, S.jsx)(c, {
          reserveLines: 3,
          children: (0, S.jsx)(o, { content: t.formatMessage(C[T[E(e)]]) }),
        });
      }));
  }))();
}
j();
export { A as Caption, k as Controls, O as Visualization };
//# sourceMappingURL=visualization-f1d3c69724c6.js.map
