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
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      (_ = i()),
      (v = t({
        assembly: {
          id: `learningBlocks.lipidsAndPhospholipids.assembly`,
          defaultMessage: `Phospholipid assembly`,
        },
        controlsDescription: {
          id: `learningBlocks.lipidsAndPhospholipids.controlsDescription`,
          defaultMessage: `Choose an assembly state to compare an individual phospholipid, a bilayer sheet, and a closed vesicle.`,
        },
        individual: {
          id: `learningBlocks.lipidsAndPhospholipids.individual`,
          defaultMessage: `Individual lipids`,
        },
        bilayer: {
          id: `learningBlocks.lipidsAndPhospholipids.bilayer`,
          defaultMessage: `Bilayer sheet`,
        },
        vesicle: {
          id: `learningBlocks.lipidsAndPhospholipids.vesicle`,
          defaultMessage: `Closed vesicle`,
        },
        individualOption: {
          id: `learningBlocks.lipidsAndPhospholipids.individualOption`,
          defaultMessage: `Individual`,
        },
        bilayerOption: {
          id: `learningBlocks.lipidsAndPhospholipids.bilayerOption`,
          defaultMessage: `Bilayer`,
        },
        vesicleOption: {
          id: `learningBlocks.lipidsAndPhospholipids.vesicleOption`,
          defaultMessage: `Vesicle`,
        },
        phospholipid: {
          id: `learningBlocks.lipidsAndPhospholipids.phospholipid`,
          defaultMessage: `Phospholipid`,
        },
        triglyceride: {
          id: `learningBlocks.lipidsAndPhospholipids.triglyceride`,
          defaultMessage: `Triglyceride`,
        },
        polarHead: {
          id: `learningBlocks.lipidsAndPhospholipids.polarHead`,
          defaultMessage: `Polar, hydrophilic head`,
        },
        noPolarHead: {
          id: `learningBlocks.lipidsAndPhospholipids.noPolarHead`,
          defaultMessage: `No polar head`,
        },
        twoTails: {
          id: `learningBlocks.lipidsAndPhospholipids.twoTails`,
          defaultMessage: `2 nonpolar tails`,
        },
        threeTails: {
          id: `learningBlocks.lipidsAndPhospholipids.threeTails`,
          defaultMessage: `3 nonpolar tails`,
        },
        storageLipid: {
          id: `learningBlocks.lipidsAndPhospholipids.storageLipid`,
          defaultMessage: `Storage lipid`,
        },
        waterOutside: {
          id: `learningBlocks.lipidsAndPhospholipids.waterOutside`,
          defaultMessage: `Water outside`,
        },
        waterInside: {
          id: `learningBlocks.lipidsAndPhospholipids.waterInside`,
          defaultMessage: `Water inside`,
        },
        hydrophobicCore: {
          id: `learningBlocks.lipidsAndPhospholipids.hydrophobicCore`,
          defaultMessage: `Hydrophobic core`,
        },
        outerLeaflet: {
          id: `learningBlocks.lipidsAndPhospholipids.outerLeaflet`,
          defaultMessage: `Outer leaflet`,
        },
        innerLeaflet: {
          id: `learningBlocks.lipidsAndPhospholipids.innerLeaflet`,
          defaultMessage: `Inner leaflet`,
        },
        individualCaption: {
          id: `learningBlocks.lipidsAndPhospholipids.individualCaption`,
          defaultMessage: `A phospholipid has one polar head and two tails; a triglyceride has three tails and no polar head`,
        },
        bilayerCaption: {
          id: `learningBlocks.lipidsAndPhospholipids.bilayerCaption`,
          defaultMessage: `Both rows of heads face water while the tails stay shielded in the core`,
        },
        vesicleCaption: {
          id: `learningBlocks.lipidsAndPhospholipids.vesicleCaption`,
          defaultMessage: `The bilayer seals water inside, keeps both sets of tails shielded, and leaves no exposed edge`,
        },
        individualAlt: {
          id: `learningBlocks.lipidsAndPhospholipids.individualAlt`,
          defaultMessage: `An individual phospholipid with one polar hydrophilic head and two nonpolar hydrophobic tails beside a triglyceride with three nonpolar tails and no polar head.`,
        },
        bilayerAlt: {
          id: `learningBlocks.lipidsAndPhospholipids.bilayerAlt`,
          defaultMessage: `A phospholipid bilayer sheet in water. Two opposing rows of polar heads contact water on both surfaces, while the separate two-tailed molecules remain shielded in a hydrophobic core.`,
        },
        vesicleAlt: {
          id: `learningBlocks.lipidsAndPhospholipids.vesicleAlt`,
          defaultMessage: `A closed phospholipid vesicle. Outer and inner leaflets expose polar heads to water outside and inside, while separate nonpolar tails remain between the leaflets with no free edge.`,
        },
      })),
      (y = (e) => {
        if (!Number.isFinite(e.assemblyState)) return 1;
        let t = Math.round(e.assemblyState);
        return t <= 0 ? 0 : t >= 2 ? 2 : 1;
      }),
      (b = (e, t) =>
        t === 0
          ? {
              alt: e.formatMessage(v.individualAlt),
              caption: e.formatMessage(v.individualCaption),
              title: e.formatMessage(v.individual),
            }
          : t === 2
            ? {
                alt: e.formatMessage(v.vesicleAlt),
                caption: e.formatMessage(v.vesicleCaption),
                title: e.formatMessage(v.vesicle),
              }
            : {
                alt: e.formatMessage(v.bilayerAlt),
                caption: e.formatMessage(v.bilayerCaption),
                title: e.formatMessage(v.bilayer),
              }),
      (x = `var(--learning-block-color-primary)`),
      (S = `var(--learning-block-accent)`),
      (C = `var(--learning-block-color-secondary)`),
      (w = `color-mix(in srgb, var(--learning-block-color-secondary) 16%, transparent)`),
      (T = `var(--learning-block-accent-surface)`),
      (E = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (D = ({ thumbnail: e }) => {
        let t = r();
        return e
          ? (0, _.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 112 80`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, _.jsx)(`circle`, { cx: `34`, cy: `20`, r: `13`, fill: x }),
                (0, _.jsx)(g, {
                  path: `M30 32 C26 42 33 48 29 58 C26 64 30 69 28 72 M38 32 C42 42 35 48 39 58 C42 64 38 69 40 72`,
                  color: S,
                  strokeWidth: 4.5,
                }),
                (0, _.jsx)(g, {
                  path: `M78 14 L78 31 M71 31 L85 31 M72 32 C67 43 74 50 70 60 C67 66 70 70 69 72 M78 32 L78 72 M84 32 C89 43 82 50 86 60 C89 66 86 70 87 72`,
                  color: C,
                  strokeWidth: 4.5,
                }),
              ],
            })
          : (0, _.jsxs)(`div`, {
              className: `flex h-full w-full max-w-[520px] flex-col justify-between gap-1`,
              children: [
                (0, _.jsxs)(`div`, {
                  className: `grid grid-cols-2 gap-4 text-center text-xs`,
                  children: [
                    (0, _.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, _.jsx)(`div`, {
                          className: `text-token-text-primary font-semibold`,
                          children: t.formatMessage(v.phospholipid),
                        }),
                        (0, _.jsx)(`div`, {
                          className: `text-token-text-secondary break-words`,
                          children: t.formatMessage(v.polarHead),
                        }),
                      ],
                    }),
                    (0, _.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, _.jsx)(`div`, {
                          className: `text-token-text-primary font-semibold`,
                          children: t.formatMessage(v.triglyceride),
                        }),
                        (0, _.jsxs)(`div`, {
                          className: `text-token-text-secondary break-words`,
                          children: [
                            t.formatMessage(v.storageLipid),
                            ` · `,
                            t.formatMessage(v.noPolarHead),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, _.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `min-h-0 w-full flex-1`,
                  viewBox: `0 0 360 146`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    (0, _.jsx)(`circle`, {
                      cx: `104`,
                      cy: `32`,
                      r: `25`,
                      fill: x,
                    }),
                    (0, _.jsx)(g, {
                      path: `M96 54 C88 73 101 82 93 100 C88 112 94 125 91 139 M112 54 C120 73 107 82 115 100 C120 112 114 125 117 139`,
                      color: S,
                      strokeWidth: 7,
                    }),
                    (0, _.jsx)(g, {
                      path: `M256 10 L256 48 M244 47 L268 47 M246 49 C237 68 250 83 241 101 C237 114 242 126 240 139 M256 50 L256 139 M266 49 C275 68 262 83 271 101 C275 114 270 126 272 139`,
                      color: C,
                      strokeWidth: 7,
                    }),
                  ],
                }),
                (0, _.jsxs)(`div`, {
                  className: `grid grid-cols-2 gap-4 text-center text-xs font-semibold`,
                  children: [
                    (0, _.jsx)(`div`, {
                      className: `text-token-text-primary min-w-0 break-words`,
                      children: t.formatMessage(v.twoTails),
                    }),
                    (0, _.jsx)(`div`, {
                      className: `text-token-text-primary min-w-0 break-words`,
                      children: t.formatMessage(v.threeTails),
                    }),
                  ],
                }),
              ],
            });
      }),
      (O = ({ className: e, count: t, width: n }) => {
        let r = Array.from(
          { length: t },
          (e, r) => 36 + ((n - 72) * r) / (t - 1),
        );
        return (0, _.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: e,
          viewBox: `0 0 ${n} 150`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, _.jsx)(`rect`, {
              x: `8`,
              y: `6`,
              width: n - 16,
              height: `36`,
              rx: `18`,
              fill: w,
            }),
            (0, _.jsx)(`rect`, {
              x: `18`,
              y: `40`,
              width: n - 36,
              height: `70`,
              rx: `10`,
              fill: T,
            }),
            (0, _.jsx)(`rect`, {
              x: `8`,
              y: `108`,
              width: n - 16,
              height: `36`,
              rx: `18`,
              fill: w,
            }),
            r.map((e) =>
              (0, _.jsxs)(
                `g`,
                {
                  children: [
                    (0, _.jsx)(`circle`, { cx: e, cy: `43`, r: `12`, fill: x }),
                    (0, _.jsx)(`circle`, {
                      cx: e,
                      cy: `107`,
                      r: `12`,
                      fill: x,
                    }),
                    (0, _.jsx)(g, {
                      path: `M${e - 5} 53 C${e - 9} 61 ${e - 3} 66 ${e - 7} 70 M${e + 5} 53 C${e + 9} 61 ${e + 3} 66 ${e + 7} 70 M${e - 5} 97 C${e - 9} 89 ${e - 3} 84 ${e - 7} 80 M${e + 5} 97 C${e + 9} 89 ${e + 3} 84 ${e + 7} 80`,
                      color: S,
                      strokeWidth: 4,
                    }),
                  ],
                },
                e,
              ),
            ),
          ],
        });
      }),
      (k = ({ thumbnail: e }) => {
        let t = r();
        return (0, _.jsxs)(`div`, {
          className: `flex h-full w-full max-w-[680px] flex-col justify-center gap-1`,
          children: [
            e
              ? null
              : (0, _.jsx)(`div`, {
                  className: `text-token-text-secondary text-center text-xs font-semibold`,
                  children: t.formatMessage(v.waterOutside),
                }),
            (0, _.jsxs)(`div`, {
              className: `relative min-h-0 w-full flex-1`,
              children: [
                e
                  ? (0, _.jsx)(O, {
                      className: `absolute inset-0 h-full w-full`,
                      count: 8,
                      width: 400,
                    })
                  : (0, _.jsxs)(_.Fragment, {
                      children: [
                        (0, _.jsx)(O, {
                          className: `absolute inset-0 h-full w-full sm:hidden`,
                          count: 11,
                          width: 400,
                        }),
                        (0, _.jsx)(O, {
                          className: `absolute inset-0 hidden h-full w-full sm:block`,
                          count: 18,
                          width: 640,
                        }),
                      ],
                    }),
                e
                  ? null
                  : (0, _.jsx)(`div`, {
                      className: `pointer-events-none absolute inset-0 flex items-center justify-center`,
                      children: (0, _.jsx)(`span`, {
                        className: `text-token-text-primary max-w-full rounded-full px-2 py-0.5 text-center text-xs font-semibold break-words`,
                        style: { background: E },
                        children: t.formatMessage(v.hydrophobicCore),
                      }),
                    }),
              ],
            }),
            e
              ? null
              : (0, _.jsx)(`div`, {
                  className: `text-token-text-secondary text-center text-xs font-semibold`,
                  children: t.formatMessage(v.waterInside),
                }),
          ],
        });
      }),
      (A = ({
        count: e,
        cx: t,
        cy: n,
        endRadius: r,
        headRadius: i,
        headSize: a,
      }) =>
        (0, _.jsx)(_.Fragment, {
          children: Array.from({ length: e }, (o, s) => {
            let c = (2 * Math.PI * s) / e,
              l = Math.cos(c),
              u = Math.sin(c),
              d = -u * 2.5,
              f = l * 2.5,
              p = t + l * i,
              m = n + u * i,
              h = (i + r) / 2;
            return (0, _.jsxs)(
              `g`,
              {
                children: [
                  (0, _.jsx)(`circle`, { cx: p, cy: m, r: a, fill: x }),
                  (0, _.jsx)(g, {
                    path: `M${p + d} ${m + f} Q${t + l * h + d * 1.4} ${n + u * h + f * 1.4} ${t + l * r + d} ${n + u * r + f} M${p - d} ${m - f} Q${t + l * h - d * 1.4} ${n + u * h - f * 1.4} ${t + l * r - d} ${n + u * r - f}`,
                    color: S,
                    strokeWidth: j(a),
                  }),
                ],
              },
              s,
            );
          }),
        })),
      (j = (e) => (e < 5 ? 2.5 : 3.5)),
      (M = ({ thumbnail: e }) => {
        let t = r(),
          n = e ? 56 : 160,
          i = e ? 40 : 84;
        return e
          ? (0, _.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 112 80`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, _.jsx)(`circle`, { cx: n, cy: i, r: `37`, fill: w }),
                (0, _.jsx)(`circle`, { cx: n, cy: i, r: `33`, fill: T }),
                (0, _.jsx)(`circle`, { cx: n, cy: i, r: `13`, fill: w }),
                (0, _.jsx)(A, {
                  count: 17,
                  cx: n,
                  cy: i,
                  headRadius: 32,
                  endRadius: 25,
                  headSize: 4,
                }),
                (0, _.jsx)(A, {
                  count: 11,
                  cx: n,
                  cy: i,
                  headRadius: 15,
                  endRadius: 18,
                  headSize: 4,
                }),
              ],
            })
          : (0, _.jsxs)(`div`, {
              className: `flex h-full w-full max-w-[520px] flex-col gap-1`,
              children: [
                (0, _.jsxs)(`div`, {
                  className: `grid grid-cols-2 gap-4 text-xs font-semibold`,
                  children: [
                    (0, _.jsx)(`div`, {
                      className: `text-token-text-primary min-w-0 text-left break-words`,
                      children: t.formatMessage(v.outerLeaflet),
                    }),
                    (0, _.jsx)(`div`, {
                      className: `text-token-text-secondary min-w-0 text-right break-words`,
                      children: t.formatMessage(v.waterOutside),
                    }),
                  ],
                }),
                (0, _.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `min-h-0 w-full flex-1`,
                  viewBox: `0 0 320 168`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    (0, _.jsx)(`circle`, { cx: n, cy: i, r: `82`, fill: w }),
                    (0, _.jsx)(`circle`, { cx: n, cy: i, r: `76`, fill: T }),
                    (0, _.jsx)(`circle`, { cx: n, cy: i, r: `36`, fill: w }),
                    (0, _.jsx)(g, {
                      path: `M35 8 L72 8 L98 36 M285 8 L248 8 L226 32 M35 160 L82 160 L129 109 M285 160 L242 160 L183 111`,
                      variant: `solidNeutral`,
                      color: `var(--text-tertiary)`,
                      strokeWidth: 1.5,
                      opacity: 0.85,
                    }),
                    (0, _.jsx)(A, {
                      count: 30,
                      cx: n,
                      cy: i,
                      headRadius: 74,
                      endRadius: 60,
                      headSize: 7,
                    }),
                    (0, _.jsx)(A, {
                      count: 19,
                      cx: n,
                      cy: i,
                      headRadius: 38,
                      endRadius: 49,
                      headSize: 7,
                    }),
                  ],
                }),
                (0, _.jsxs)(`div`, {
                  className: `grid grid-cols-2 gap-4 text-xs font-semibold`,
                  children: [
                    (0, _.jsx)(`div`, {
                      className: `text-token-text-primary min-w-0 text-left break-words`,
                      children: t.formatMessage(v.innerLeaflet),
                    }),
                    (0, _.jsx)(`div`, {
                      className: `text-token-text-secondary min-w-0 text-right break-words`,
                      children: t.formatMessage(v.waterInside),
                    }),
                  ],
                }),
              ],
            });
      }),
      (N = ({ presentationMode: e, values: t }) => {
        let n = r(),
          i = y(t),
          a = e === `thumbnail`;
        return (0, _.jsx)(`div`, {
          role: `img`,
          "aria-label": b(n, i).alt,
          "data-learning-block-wide-width": i === 1 ? `44rem` : void 0,
          className: a
            ? `text-token-text-primary flex h-full w-full items-center justify-center`
            : `text-token-text-primary flex h-[244px] w-full items-center justify-center px-6 pb-6`,
          children:
            i === 0
              ? (0, _.jsx)(D, { thumbnail: a })
              : i === 2
                ? (0, _.jsx)(M, { thumbnail: a })
                : (0, _.jsx)(k, { thumbnail: a }),
        });
      }),
      (P = ({ setValues: e, values: t }) => {
        let n = r(),
          i = y(t),
          o = f([
            {
              value: 0,
              label: n.formatMessage(v.individualOption),
              ariaLabel: n.formatMessage(v.individual),
            },
            {
              value: 1,
              label: n.formatMessage(v.bilayerOption),
              ariaLabel: n.formatMessage(v.bilayer),
            },
            {
              value: 2,
              label: n.formatMessage(v.vesicleOption),
              ariaLabel: n.formatMessage(v.vesicle),
            },
          ]);
        return (0, _.jsx)(l, {
          screenReaderContent: n.formatMessage(v.controlsDescription),
          children: (0, _.jsx)(m, {
            inputs: [
              {
                ariaLabel: n.formatMessage(v.assembly),
                min: 0,
                max: 2,
                step: 1,
                options: o,
                value: i,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, assemblyState: y({ assemblyState: t }) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (F = ({ values: e }) => {
        let t = r(),
          n = b(t, y(e));
        return (0, _.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, _.jsx)(c, { variant: `title`, children: n.title }),
            (0, _.jsx)(c, { children: n.caption }),
          ],
        });
      }));
  }))();
}
I();
export { F as Caption, P as Controls, N as Visualization };
//# sourceMappingURL=visualization-656394131ce4.js.map
