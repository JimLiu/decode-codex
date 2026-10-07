import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { o as m, u as h } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as g, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
var v, y, b, x;
function S() {
  return (S = e(() => {
    ((v = `_diagram_iumpd_1`),
      (y = `_prokaryote_iumpd_5`),
      (b = `_eukaryote_iumpd_9`),
      (x = { diagram: v, prokaryote: y, eukaryote: b }));
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `image-icon-animal-cell-v1@3x-ca33b4989802.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(
        `image-icon-bacterium-v1@3x-17608916155c.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `image-icon-plant-cell-v1@3x-297b188f17ca.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    (w(),
      E(),
      O(),
      (k = {
        animalCell: { colorMode: `semantic`, source: C },
        bacterium: { colorMode: `semantic`, source: T },
        plantCell: { colorMode: `semantic`, source: D },
      }));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (n(),
      a(),
      l(),
      f(),
      h(),
      S(),
      g(),
      A(),
      (j = i()),
      (M = `var(--learning-block-accent)`),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = `var(--learning-block-color-companion)`),
      (I = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (L = `var(--learning-block-accent-surface)`),
      (R = (e) => ({
        eukaryotic_example:
          e.eukaryotic_example === `plant` ? `plant` : `animal`,
        featureFocus: Math.min(2, Math.max(0, Math.round(e.featureFocus || 0))),
      })),
      (z = ({ focus: e }) => {
        let t = e === 0,
          n = e === 1;
        return (0, j.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `absolute inset-0 h-full w-full`,
          viewBox: `20 45 260 160`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, j.jsx)(_, {
              asset: k.bacterium,
              x: 20,
              y: 45,
              width: 260,
              height: 160,
            }),
            t
              ? (0, j.jsx)(`rect`, {
                  x: 72,
                  y: 70,
                  width: 156,
                  height: 110,
                  rx: 55,
                  fill: `none`,
                  stroke: M,
                  strokeDasharray: `5 4`,
                  strokeWidth: 3,
                  transform: `rotate(-36 150 125)`,
                })
              : null,
            n
              ? (0, j.jsx)(`ellipse`, {
                  cx: 150,
                  cy: 124,
                  rx: 37,
                  ry: 65,
                  fill: `none`,
                  stroke: M,
                  strokeDasharray: `5 4`,
                  strokeWidth: 3.5,
                  transform: `rotate(-38 150 124)`,
                })
              : null,
          ],
        });
      }),
      (B = ({ focus: e, plant: t }) => {
        let n = e === 0,
          r = e === 1,
          i = e === 2;
        return (0, j.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `absolute inset-0 h-full w-full`,
          viewBox: `20 10 240 205`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, j.jsx)(_, {
              asset: t ? k.plantCell : k.animalCell,
              x: 20,
              y: 10,
              width: 240,
              height: 205,
            }),
            n
              ? t
                ? (0, j.jsx)(`rect`, {
                    x: 58,
                    y: 25,
                    width: 164,
                    height: 176,
                    rx: 20,
                    fill: `none`,
                    stroke: M,
                    strokeDasharray: `5 4`,
                    strokeWidth: 3,
                  })
                : (0, j.jsx)(`ellipse`, {
                    cx: 140,
                    cy: 113,
                    rx: 99,
                    ry: 92,
                    fill: `none`,
                    stroke: M,
                    strokeDasharray: `5 4`,
                    strokeWidth: 3,
                  })
              : null,
            r
              ? (0, j.jsx)(`circle`, {
                  cx: t ? 110 : 131,
                  cy: t ? 116 : 111,
                  r: t ? 28 : 36,
                  fill: `none`,
                  stroke: M,
                  strokeDasharray: `5 4`,
                  strokeWidth: 3.5,
                })
              : null,
            i
              ? (0, j.jsxs)(`g`, {
                  fill: `none`,
                  stroke: M,
                  strokeDasharray: `4 3`,
                  strokeWidth: 2.5,
                  children: [
                    (0, j.jsx)(`ellipse`, {
                      cx: t ? 150 : 194,
                      cy: t ? 123 : 68,
                      rx: t ? 50 : 23,
                      ry: t ? 69 : 15,
                    }),
                    (0, j.jsx)(`ellipse`, {
                      cx: t ? 97 : 100,
                      cy: t ? 163 : 181,
                      rx: 25,
                      ry: 15,
                    }),
                    (0, j.jsx)(`ellipse`, {
                      cx: t ? 181 : 202,
                      cy: t ? 181 : 148,
                      rx: 25,
                      ry: 15,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (V = ({ children: e }) =>
        (0, j.jsx)(m, {
          className: `max-w-full`,
          contentClassName: `text-xs font-semibold`,
          contentStyle: { color: M },
          fill: L,
          pointerSide: `bottom`,
          stroke: M,
          strokeWidth: 1,
          children: e,
        })),
      (H = ({ focus: e, plant: t }) => {
        let n = e === 0,
          r = e === 1,
          i = e === 2;
        return (0, j.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 140 84`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, j.jsx)(`rect`, {
              x: `8`,
              y: `27`,
              width: `55`,
              height: `31`,
              rx: `15.5`,
              fill: `color-mix(in srgb, var(--learning-block-color-companion) 17%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
              stroke: F,
              strokeWidth: `3`,
            }),
            (0, j.jsx)(`path`, {
              d: `M20 42 C22 35, 28 35, 29 41 C31 47, 37 48, 40 42 C43 36, 49 38, 51 44`,
              fill: `none`,
              stroke: r ? M : N,
              strokeWidth: `3.5`,
              strokeLinecap: `round`,
            }),
            n
              ? [
                  [17, 34],
                  [48, 35],
                  [18, 50],
                  [49, 51],
                ].map(([e, t]) =>
                  (0, j.jsx)(
                    `circle`,
                    { cx: e, cy: t, r: `1.3`, fill: M },
                    `${e}-${t}`,
                  ),
                )
              : null,
            t
              ? (0, j.jsx)(`rect`, {
                  x: `77`,
                  y: `13`,
                  width: `55`,
                  height: `57`,
                  rx: `11`,
                  fill: `color-mix(in srgb, var(--learning-block-color-secondary) 13%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                  stroke: F,
                  strokeWidth: `3`,
                })
              : (0, j.jsx)(`circle`, {
                  cx: `105`,
                  cy: `42`,
                  r: `29`,
                  fill: `color-mix(in srgb, var(--learning-block-color-secondary) 13%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                  stroke: P,
                  strokeWidth: `3`,
                }),
            (0, j.jsx)(`circle`, {
              cx: `101`,
              cy: `40`,
              r: `12`,
              fill: L,
              stroke: r || i ? M : N,
              strokeWidth: `3`,
            }),
            (0, j.jsx)(`path`, {
              d: `M96 40 C98 35, 104 36, 103 40 C102 44, 106 46, 109 42`,
              fill: `none`,
              stroke: r ? M : N,
              strokeWidth: `2`,
              strokeLinecap: `round`,
            }),
            (0, j.jsx)(`ellipse`, {
              cx: `119`,
              cy: `54`,
              rx: `7`,
              ry: `4`,
              fill: I,
              stroke: i ? M : P,
              strokeWidth: `1.8`,
              transform: `rotate(-18 119 54)`,
            }),
            n
              ? [
                  [88, 26],
                  [120, 29],
                  [88, 55],
                ].map(([e, t]) =>
                  (0, j.jsx)(
                    `circle`,
                    { cx: e, cy: t, r: `1.3`, fill: M },
                    `${e}-${t}`,
                  ),
                )
              : null,
          ],
        });
      }),
      (U = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = R(e),
          o = a.eukaryotic_example === `plant`,
          s = a.featureFocus === 0,
          c = a.featureFocus === 1,
          l = s
            ? o
              ? i.formatMessage({
                  id: `learningBlock.prokaryoticVsEukaryotic.aria.sharedPlant`,
                  defaultMessage: `A prokaryotic bacterium beside a plant eukaryotic cell. Both show DNA, ribosomes, cytoplasm, and a plasma membrane. The plant cell also has a cell wall. The drawings are not to scale.`,
                })
              : i.formatMessage({
                  id: `learningBlock.prokaryoticVsEukaryotic.aria.sharedAnimal`,
                  defaultMessage: `A prokaryotic bacterium beside an animal eukaryotic cell. Both show DNA, ribosomes, cytoplasm, and a plasma membrane. The drawings are not to scale.`,
                })
            : c
              ? o
                ? i.formatMessage({
                    id: `learningBlock.prokaryoticVsEukaryotic.aria.dnaPlant`,
                    defaultMessage: `A prokaryotic bacterium has DNA in an unenclosed nucleoid. The plant eukaryotic cell has DNA enclosed by a nuclear envelope. The drawings are not to scale.`,
                  })
                : i.formatMessage({
                    id: `learningBlock.prokaryoticVsEukaryotic.aria.dnaAnimal`,
                    defaultMessage: `A prokaryotic bacterium has DNA in an unenclosed nucleoid. The animal eukaryotic cell has DNA enclosed by a nuclear envelope. The drawings are not to scale.`,
                  })
              : o
                ? i.formatMessage({
                    id: `learningBlock.prokaryoticVsEukaryotic.aria.organellesPlant`,
                    defaultMessage: `A prokaryotic bacterium has no membrane-bound organelles. The plant eukaryotic cell shows a nucleus, mitochondrion, endoplasmic reticulum, Golgi apparatus, chloroplasts, and a large central vacuole; its outer boundary is a cell wall. The drawings are not to scale.`,
                  })
                : i.formatMessage({
                    id: `learningBlock.prokaryoticVsEukaryotic.aria.organellesAnimal`,
                    defaultMessage: `A prokaryotic bacterium has no membrane-bound organelles. The animal eukaryotic cell shows a nucleus, mitochondrion, endoplasmic reticulum, and Golgi apparatus. The drawings are not to scale.`,
                  });
        if (n === `thumbnail`)
          return (0, j.jsx)(`div`, {
            role: `img`,
            "aria-label": l,
            className: `h-full w-full p-1`,
            children: (0, j.jsx)(H, { focus: a.featureFocus, plant: o }),
          });
        let u = s
            ? i.formatMessage({
                id: `learningBlock.prokaryoticVsEukaryotic.callout.shared`,
                defaultMessage: `DNA`,
              })
            : c
              ? i.formatMessage({
                  id: `learningBlock.prokaryoticVsEukaryotic.callout.nucleoid`,
                  defaultMessage: `Nucleoid`,
                })
              : i.formatMessage({
                  id: `learningBlock.prokaryoticVsEukaryotic.callout.noOrganelles`,
                  defaultMessage: `None`,
                }),
          d = s
            ? i.formatMessage({
                id: `learningBlock.prokaryoticVsEukaryotic.callout.shared`,
                defaultMessage: `DNA`,
              })
            : c
              ? i.formatMessage({
                  id: `learningBlock.prokaryoticVsEukaryotic.callout.nucleus`,
                  defaultMessage: `Nucleus`,
                })
              : i.formatMessage({
                  id: `learningBlock.prokaryoticVsEukaryotic.callout.organelles`,
                  defaultMessage: `Organelles`,
                });
        return (0, j.jsxs)(`div`, {
          role: `img`,
          "aria-label": l,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary mx-auto flex w-full max-w-[760px] min-w-0 flex-col px-6 pb-5`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3 text-center sm:gap-7`,
              children: [
                (0, j.jsx)(`span`, {
                  className: `text-xs font-semibold`,
                  children: (0, j.jsx)(t, {
                    id: `learningBlock.prokaryoticVsEukaryotic.prokaryotic`,
                    defaultMessage: `Prokaryotic cell`,
                  }),
                }),
                (0, j.jsx)(`span`, {
                  className: `text-xs font-semibold`,
                  children: o
                    ? (0, j.jsx)(t, {
                        id: `learningBlock.prokaryoticVsEukaryotic.plant`,
                        defaultMessage: `Plant cell · eukaryotic`,
                      })
                    : (0, j.jsx)(t, {
                        id: `learningBlock.prokaryoticVsEukaryotic.animal`,
                        defaultMessage: `Animal cell · eukaryotic`,
                      }),
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `mt-2 grid grid-cols-2 items-start gap-3 sm:gap-7`,
              children: [
                (0, j.jsx)(`div`, {
                  className: `flex min-w-0 justify-center`,
                  children: (0, j.jsx)(V, { children: u }),
                }),
                (0, j.jsx)(`div`, {
                  className: `flex min-w-0 justify-center`,
                  children: (0, j.jsx)(V, { children: d }),
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `${x.diagram} relative grid grid-cols-2 gap-3 sm:gap-10`,
              children: [
                (0, j.jsx)(`div`, {
                  className: `${x.prokaryote} relative mx-auto h-full w-full min-w-0`,
                  children: (0, j.jsx)(z, { focus: a.featureFocus }),
                }),
                (0, j.jsx)(`div`, {
                  className: `${x.eukaryote} relative mx-auto h-full w-full min-w-0`,
                  children: (0, j.jsx)(B, { focus: a.featureFocus, plant: o }),
                }),
              ],
            }),
            (0, j.jsx)(`div`, {
              className: `text-token-text-secondary min-h-[48px] text-center text-xs`,
              children: s
                ? (0, j.jsxs)(j.Fragment, {
                    children: [
                      (0, j.jsx)(`div`, {
                        children: (0, j.jsx)(t, {
                          id: `learningBlock.prokaryoticVsEukaryotic.labels.shared`,
                          defaultMessage: `Shared: DNA · ribosomes · plasma membrane · cytoplasm`,
                        }),
                      }),
                      o
                        ? (0, j.jsx)(`div`, {
                            children: (0, j.jsx)(t, {
                              id: `learningBlock.prokaryoticVsEukaryotic.labels.cellWall`,
                              defaultMessage: `Plant outer boundary: cell wall`,
                            }),
                          })
                        : null,
                    ],
                  })
                : (0, j.jsxs)(`div`, {
                    className: `grid grid-cols-2 gap-3 sm:gap-7`,
                    children: [
                      (0, j.jsx)(`div`, {
                        className: `min-w-0 break-words`,
                        children: c
                          ? (0, j.jsx)(t, {
                              id: `learningBlock.prokaryoticVsEukaryotic.labels.noEnvelope`,
                              defaultMessage: `No nuclear envelope`,
                            })
                          : (0, j.jsx)(t, {
                              id: `learningBlock.prokaryoticVsEukaryotic.labels.noOrganelles`,
                              defaultMessage: `No membrane-bound organelles`,
                            }),
                      }),
                      (0, j.jsx)(`div`, {
                        className: `min-w-0 break-words`,
                        children: c
                          ? (0, j.jsx)(t, {
                              id: `learningBlock.prokaryoticVsEukaryotic.labels.envelope`,
                              defaultMessage: `Nuclear envelope`,
                            })
                          : (0, j.jsxs)(j.Fragment, {
                              children: [
                                (0, j.jsx)(`div`, {
                                  children: (0, j.jsx)(t, {
                                    id: `learningBlock.prokaryoticVsEukaryotic.labels.organelles`,
                                    defaultMessage: `Nucleus · ER · Golgi · mitochondrion`,
                                  }),
                                }),
                                o
                                  ? (0, j.jsx)(`div`, {
                                      children: (0, j.jsx)(t, {
                                        id: `learningBlock.prokaryoticVsEukaryotic.labels.plantOrganelles`,
                                        defaultMessage: `chloroplasts · vacuole · outer wall`,
                                      }),
                                    })
                                  : null,
                              ],
                            }),
                      }),
                    ],
                  }),
            }),
            (0, j.jsx)(`div`, {
              className: `text-token-text-tertiary text-center text-xs`,
              children: (0, j.jsx)(t, {
                id: `learningBlock.prokaryoticVsEukaryotic.scale`,
                defaultMessage: `Typical examples · not to scale`,
              }),
            }),
          ],
        });
      }),
      (W = ({ values: e, setValues: t }) => {
        let n = r(),
          i = R(e),
          a = u([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlock.prokaryoticVsEukaryotic.focus.shared`,
                defaultMessage: `Shared structures`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlock.prokaryoticVsEukaryotic.focus.dna`,
                defaultMessage: `DNA + nucleus`,
              }),
            },
            {
              value: 2,
              label: n.formatMessage({
                id: `learningBlock.prokaryoticVsEukaryotic.focus.organelles`,
                defaultMessage: `Organelles`,
              }),
            },
          ]),
          o = u([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlock.prokaryoticVsEukaryotic.option.animal`,
                defaultMessage: `Animal cell`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlock.prokaryoticVsEukaryotic.option.plant`,
                defaultMessage: `Plant cell`,
              }),
            },
          ]);
        return (0, j.jsx)(s, {
          children: (0, j.jsx)(p, {
            inputs: [
              d(`featureFocus`, { min: 0, max: 2, step: 1 }, i, t, {
                options: a,
                variable: ``,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.prokaryoticVsEukaryotic.control.focus.aria`,
                  defaultMessage: `Select a cell feature focus`,
                }),
              }),
              d(`eukaryotic_example`, { min: 0, max: 1, step: 1 }, i, t, {
                options: o,
                value: +(i.eukaryotic_example === `plant`),
                mapValue: (e) => (e === 1 ? `plant` : `animal`),
                variable: ``,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.prokaryoticVsEukaryotic.control.example.aria`,
                  defaultMessage: `Select a eukaryotic cell example`,
                }),
              }),
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        let n = R(e);
        return (0, j.jsx)(c, {
          reserveLines: 2,
          children: (0, j.jsx)(o, {
            children:
              n.featureFocus === 0
                ? (0, j.jsx)(t, {
                    id: `learningBlock.prokaryoticVsEukaryotic.caption.shared`,
                    defaultMessage: `The highlighted structures are shared by both cells`,
                  })
                : n.featureFocus === 1
                  ? (0, j.jsx)(t, {
                      id: `learningBlock.prokaryoticVsEukaryotic.caption.dna`,
                      defaultMessage: `Nucleoid DNA is unenclosed; eukaryotic DNA is enclosed in a nucleus`,
                    })
                  : (0, j.jsx)(t, {
                      id: `learningBlock.prokaryoticVsEukaryotic.caption.organelles`,
                      defaultMessage: `Eukaryotic organelles compartmentalize functions; prokaryotes lack them`,
                    }),
          }),
        });
      }));
  }))();
}
K();
export { G as Caption, W as Controls, U as Visualization };
//# sourceMappingURL=visualization-e682f84bf073.js.map
