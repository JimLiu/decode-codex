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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      s(),
      d(),
      h(),
      p(),
      (_ = i()),
      (v = [`Ala`, `Gly`, `Ser`, `Val`, `…`, `Leu`, `Lys`, `Pro`, `Tyr`]),
      (y = (e) => {
        let t = Number.isFinite(e.levelIndex) ? e.levelIndex : 0;
        return Math.max(0, Math.min(3, Math.round(t ?? 0)));
      }),
      (b = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.proteinStructureLevels.primary`,
            defaultMessage: `Primary`,
          }),
          e.formatMessage({
            id: `learningBlock.proteinStructureLevels.secondary`,
            defaultMessage: `Secondary`,
          }),
          e.formatMessage({
            id: `learningBlock.proteinStructureLevels.tertiary`,
            defaultMessage: `Tertiary`,
          }),
          e.formatMessage({
            id: `learningBlock.proteinStructureLevels.quaternary`,
            defaultMessage: `Quaternary`,
          }),
        ][t]),
      (x = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.proteinStructureLevels.primarySummary`,
            defaultMessage: `Peptide bonds join an ordered amino-acid sequence.`,
          }),
          e.formatMessage({
            id: `learningBlock.proteinStructureLevels.secondarySummary`,
            defaultMessage: `Backbone hydrogen bonds stabilize a local alpha helix and beta sheet in one chain.`,
          }),
          e.formatMessage({
            id: `learningBlock.proteinStructureLevels.tertiarySummary`,
            defaultMessage: `Residue interactions pack connected helices, sheets, and loops into one fold.`,
          }),
          e.formatMessage({
            id: `learningBlock.proteinStructureLevels.quaternarySummary`,
            defaultMessage: `Folded subunits associate; single-chain proteins can lack this level.`,
          }),
        ][t]),
      (S = ({ children: e, className: t = `` }) =>
        (0, _.jsx)(`span`, {
          className: `text-token-text-secondary text-xs font-semibold ${t}`,
          children: e,
        })),
      (C = ({ children: e, color: t }) =>
        (0, _.jsxs)(`div`, {
          className: `text-token-text-secondary flex min-w-0 items-center justify-center gap-2 text-xs`,
          children: [
            (0, _.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `h-2 w-8 shrink-0`,
              viewBox: `0 0 32 8`,
              children: (0, _.jsx)(m, {
                color: t,
                dashArray: `4 4`,
                from: { x: 1, y: 4 },
                opacity: 1,
                strokeWidth: 2,
                to: { x: 31, y: 4 },
                variant: `guideDashed`,
              }),
            }),
            (0, _.jsx)(`span`, {
              className: `min-w-0 text-center`,
              children: e,
            }),
          ],
        })),
      (w = () =>
        (0, _.jsxs)(`div`, {
          className: `flex h-full w-full flex-col items-center justify-center gap-5`,
          children: [
            (0, _.jsx)(S, {
              className: `text-center`,
              children: (0, _.jsx)(t, {
                id: `learningBlock.proteinStructureLevels.sequenceExcerpt`,
                defaultMessage: `Amino-acid sequence · short excerpt`,
              }),
            }),
            (0, _.jsxs)(`div`, {
              className: `relative w-full max-w-[560px]`,
              children: [
                (0, _.jsx)(`div`, {
                  className: `absolute inset-x-2 top-1/2 h-2 -translate-y-1/2`,
                  children: (0, _.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    className: `h-full w-full`,
                    preserveAspectRatio: `none`,
                    viewBox: `0 0 300 8`,
                    children: (0, _.jsx)(m, {
                      color: `var(--learning-block-color-primary)`,
                      from: { x: 0, y: 4 },
                      strokeWidth: 3,
                      to: { x: 300, y: 4 },
                    }),
                  }),
                }),
                (0, _.jsx)(`div`, {
                  className: `relative flex w-full items-center justify-between gap-0.5`,
                  children: v.map((e, t) =>
                    (0, _.jsx)(
                      `span`,
                      {
                        className: `bg-token-main-surface-primary text-token-text-primary flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-[var(--learning-block-color-primary)] text-xs font-semibold sm:size-9`,
                        children: e,
                      },
                      `${e}-${t}`,
                    ),
                  ),
                }),
              ],
            }),
            (0, _.jsxs)(`div`, {
              className: `text-token-text-tertiary flex w-full max-w-[560px] items-center justify-between gap-2 text-xs`,
              children: [
                (0, _.jsx)(`span`, {
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.proteinStructureLevels.nTerminus`,
                    defaultMessage: `N-terminus`,
                  }),
                }),
                (0, _.jsx)(`span`, {
                  className: `text-center`,
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.proteinStructureLevels.peptideBonds`,
                    defaultMessage: `Peptide bonds`,
                  }),
                }),
                (0, _.jsx)(`span`, {
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.proteinStructureLevels.cTerminus`,
                    defaultMessage: `C-terminus`,
                  }),
                }),
              ],
            }),
          ],
        })),
      (T = () =>
        (0, _.jsxs)(`div`, {
          className: `flex h-full w-full flex-col justify-center gap-1`,
          children: [
            (0, _.jsxs)(`div`, {
              className: `flex items-center justify-between gap-4 px-2 sm:px-8`,
              children: [
                (0, _.jsx)(S, {
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.proteinStructureLevels.alphaHelix`,
                    defaultMessage: `α-helix`,
                  }),
                }),
                (0, _.jsx)(S, {
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.proteinStructureLevels.betaSheet`,
                    defaultMessage: `β-sheet`,
                  }),
                }),
              ],
            }),
            (0, _.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-[146px] w-full`,
              viewBox: `0 0 680 174`,
              children: [
                (0, _.jsx)(g, {
                  color: `var(--learning-block-color-primary)`,
                  fill: `none`,
                  path: `M 20 99 C 39 99, 43 42, 70 42 C 99 42, 98 132, 126 132 C 154 132, 151 42, 181 42 C 211 42, 207 132, 237 132 C 267 132, 262 42, 293 42 C 321 42, 317 111, 345 111 C 365 111, 370 72, 396 72`,
                  strokeLinecap: `round`,
                  strokeWidth: 13,
                }),
                [
                  { from: { x: 96, y: 81 }, to: { x: 158, y: 81 } },
                  { from: { x: 111, y: 108 }, to: { x: 142, y: 108 } },
                  { from: { x: 207, y: 81 }, to: { x: 269, y: 81 } },
                  { from: { x: 222, y: 108 }, to: { x: 253, y: 108 } },
                ].map(({ from: e, to: t }) =>
                  (0, _.jsx)(
                    m,
                    {
                      color: `var(--learning-block-color-companion)`,
                      dashArray: `4 5`,
                      from: e,
                      opacity: 1,
                      strokeWidth: 2.5,
                      to: t,
                      variant: `guideDashed`,
                    },
                    `${e.x}-${t.x}`,
                  ),
                ),
                (0, _.jsx)(g, {
                  arrowHeadHalfWidth: 12,
                  arrowHeadLength: 14,
                  color: `var(--learning-block-color-primary)`,
                  endTangent: {
                    from: { x: 594, y: 58 },
                    to: { x: 614, y: 58 },
                  },
                  fill: `none`,
                  path: `M 396 72 C 404 72, 407 58, 424 58 L 614 58`,
                  strokeLinecap: `round`,
                  strokeWidth: 12,
                  variant: `roundedArrowAccent`,
                }),
                (0, _.jsx)(g, {
                  color: `var(--learning-block-color-primary)`,
                  fill: `none`,
                  path: `M 614 58 C 647 58, 647 130, 614 130`,
                  strokeLinecap: `round`,
                  strokeWidth: 12,
                }),
                (0, _.jsx)(g, {
                  arrowHeadHalfWidth: 12,
                  arrowHeadLength: 14,
                  color: `var(--learning-block-color-primary)`,
                  endTangent: {
                    from: { x: 440, y: 130 },
                    to: { x: 420, y: 130 },
                  },
                  fill: `none`,
                  path: `M 614 130 L 420 130`,
                  strokeLinecap: `round`,
                  strokeWidth: 12,
                  variant: `roundedArrowAccent`,
                }),
                [458, 498, 538, 578].map((e) =>
                  (0, _.jsx)(
                    m,
                    {
                      color: `var(--learning-block-color-companion)`,
                      dashArray: `4 5`,
                      from: { x: e, y: 72 },
                      opacity: 1,
                      strokeWidth: 2.5,
                      to: { x: e, y: 116 },
                      variant: `guideDashed`,
                    },
                    e,
                  ),
                ),
              ],
            }),
            (0, _.jsx)(C, {
              color: `var(--learning-block-color-companion)`,
              children: (0, _.jsx)(t, {
                id: `learningBlock.proteinStructureLevels.backboneBonds`,
                defaultMessage: `Backbone hydrogen bonds`,
              }),
            }),
          ],
        })),
      (E = ({ color: e, companion: t, showInteractions: n = !1 }) =>
        (0, _.jsxs)(_.Fragment, {
          children: [
            (0, _.jsx)(`ellipse`, {
              cx: `150`,
              cy: `104`,
              fill: `var(--learning-block-color-secondary)`,
              opacity: `0.1`,
              rx: `133`,
              ry: `83`,
            }),
            (0, _.jsx)(g, {
              color: e,
              fill: `none`,
              path: `M 27 115 C 40 88, 51 61, 80 63 C 106 65, 101 99, 77 98 C 53 97, 58 54, 97 48 C 136 42, 155 65, 179 81 C 200 95, 221 91, 250 72 C 273 57, 280 78, 267 101 C 258 116, 245 119, 232 120 L 128 120 C 96 120, 96 157, 127 157 L 217 157 C 245 157, 243 178, 215 183 C 180 190, 143 174, 120 160 C 94 144, 48 152, 28 126`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: 12,
            }),
            (0, _.jsx)(g, {
              color: t,
              fill: `none`,
              path: `M 99 63 C 110 42, 135 43, 147 61 C 158 80, 139 92, 125 80 C 109 66, 127 45, 146 52 C 167 61, 164 91, 145 96 M 186 81 C 204 92, 222 88, 244 76`,
              strokeLinecap: `round`,
              strokeWidth: 7,
            }),
            (0, _.jsx)(m, {
              arrowHeadHalfWidth: 10,
              arrowHeadLength: 13,
              color: e,
              from: { x: 232, y: 120 },
              strokeWidth: 12,
              to: { x: 128, y: 120 },
              variant: `roundedArrowAccent`,
            }),
            (0, _.jsx)(m, {
              arrowHeadHalfWidth: 10,
              arrowHeadLength: 13,
              color: e,
              from: { x: 128, y: 157 },
              strokeWidth: 12,
              to: { x: 217, y: 157 },
              variant: `roundedArrowAccent`,
            }),
            n &&
              [
                { from: { x: 93, y: 82 }, to: { x: 152, y: 141 } },
                { from: { x: 77, y: 121 }, to: { x: 133, y: 160 } },
                { from: { x: 176, y: 74 }, to: { x: 227, y: 139 } },
              ].map(({ from: e, to: t }) =>
                (0, _.jsx)(
                  m,
                  {
                    color: `var(--learning-block-color-fourth)`,
                    dashArray: `4 4`,
                    from: e,
                    opacity: 1,
                    strokeWidth: 2.5,
                    to: t,
                    variant: `guideDashed`,
                  },
                  `${e.x}-${t.x}`,
                ),
              ),
          ],
        })),
      (D = () =>
        (0, _.jsxs)(`div`, {
          className: `flex h-full w-full flex-col items-center justify-center gap-1`,
          children: [
            (0, _.jsx)(S, {
              className: `text-center`,
              children: (0, _.jsx)(t, {
                id: `learningBlock.proteinStructureLevels.oneFoldedChain`,
                defaultMessage: `One folded polypeptide`,
              }),
            }),
            (0, _.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `h-[176px] w-full max-w-[300px]`,
              viewBox: `0 0 300 205`,
              children: (0, _.jsx)(E, {
                color: `var(--learning-block-color-primary)`,
                companion: `var(--learning-block-color-companion)`,
                showInteractions: !0,
              }),
            }),
            (0, _.jsx)(C, {
              color: `var(--learning-block-color-fourth)`,
              children: (0, _.jsx)(t, {
                id: `learningBlock.proteinStructureLevels.residueInteractions`,
                defaultMessage: `Residue interactions`,
              }),
            }),
          ],
        })),
      (O = () =>
        (0, _.jsxs)(`div`, {
          className: `flex h-full w-full flex-col items-center justify-center gap-1`,
          children: [
            (0, _.jsxs)(`div`, {
              className: `flex w-full max-w-[500px] items-center justify-between gap-4 px-5 sm:px-10`,
              children: [
                (0, _.jsx)(S, {
                  className: `text-center`,
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.proteinStructureLevels.subunitA`,
                    defaultMessage: `Subunit A`,
                  }),
                }),
                (0, _.jsx)(S, {
                  className: `text-center`,
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.proteinStructureLevels.subunitB`,
                    defaultMessage: `Subunit B`,
                  }),
                }),
              ],
            }),
            (0, _.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-[166px] w-full max-w-[520px]`,
              viewBox: `0 0 520 200`,
              children: [
                (0, _.jsx)(`g`, {
                  transform: `translate(8 3) scale(0.92)`,
                  children: (0, _.jsx)(E, {
                    color: `var(--learning-block-color-primary)`,
                    companion: `var(--learning-block-color-companion)`,
                  }),
                }),
                (0, _.jsx)(`g`, {
                  transform: `translate(512 3) scale(-0.92 0.92)`,
                  children: (0, _.jsx)(E, {
                    color: `var(--learning-block-color-secondary)`,
                    companion: `var(--learning-block-color-fourth)`,
                  }),
                }),
                [
                  { from: { x: 247, y: 73 }, to: { x: 273, y: 87 } },
                  { from: { x: 246, y: 104 }, to: { x: 274, y: 104 } },
                  { from: { x: 247, y: 136 }, to: { x: 273, y: 122 } },
                ].map(({ from: e, to: t }) =>
                  (0, _.jsx)(
                    m,
                    {
                      color: `var(--learning-block-color-fourth)`,
                      dashArray: `4 4`,
                      from: e,
                      opacity: 1,
                      strokeWidth: 2.5,
                      to: t,
                      variant: `guideDashed`,
                    },
                    `${e.y}-${t.y}`,
                  ),
                ),
              ],
            }),
            (0, _.jsx)(C, {
              color: `var(--learning-block-color-fourth)`,
              children: (0, _.jsx)(t, {
                id: `learningBlock.proteinStructureLevels.subunitInterface`,
                defaultMessage: `Subunit interface`,
              }),
            }),
          ],
        })),
      (k = ({ level: e }) =>
        (0, _.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          children: (0, _.jsx)(`svg`, {
            "aria-hidden": `true`,
            className: `size-[76px]`,
            viewBox: `0 0 90 70`,
            children:
              e === 0
                ? (0, _.jsxs)(_.Fragment, {
                    children: [
                      (0, _.jsx)(m, {
                        color: `var(--learning-block-color-primary)`,
                        from: { x: 8, y: 35 },
                        strokeWidth: 3,
                        to: { x: 82, y: 35 },
                      }),
                      [
                        { x: 12, color: `var(--learning-block-color-primary)` },
                        {
                          x: 27,
                          color: `var(--learning-block-color-companion)`,
                        },
                        { x: 42, color: `var(--learning-block-color-fourth)` },
                        { x: 57, color: `var(--learning-block-color-primary)` },
                        {
                          x: 72,
                          color: `var(--learning-block-color-secondary)`,
                        },
                      ].map(({ x: e, color: t }) =>
                        (0, _.jsx)(
                          `circle`,
                          {
                            cx: e,
                            cy: `35`,
                            fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            r: `6`,
                            stroke: t,
                            strokeWidth: `2.5`,
                          },
                          e,
                        ),
                      ),
                      (0, _.jsx)(`circle`, {
                        cx: `81`,
                        cy: `35`,
                        fill: `var(--learning-block-color-companion)`,
                        r: `2.5`,
                      }),
                    ],
                  })
                : e === 1
                  ? (0, _.jsxs)(_.Fragment, {
                      children: [
                        (0, _.jsx)(g, {
                          color: `var(--learning-block-color-primary)`,
                          path: `M 7 35 C 12 35, 13 19, 19 19 C 26 19, 25 51, 33 51 C 40 51, 38 19, 46 19 C 52 19, 51 35, 56 35`,
                          strokeWidth: 5,
                        }),
                        (0, _.jsx)(g, {
                          color: `var(--learning-block-color-primary)`,
                          endTangent: {
                            from: { x: 76, y: 29 },
                            to: { x: 83, y: 29 },
                          },
                          path: `M 56 35 C 59 35, 58 29, 64 29 L 83 29`,
                          strokeWidth: 5,
                          variant: `roundedArrowAccent`,
                        }),
                        (0, _.jsx)(g, {
                          color: `var(--learning-block-color-primary)`,
                          endTangent: {
                            from: { x: 64, y: 48 },
                            to: { x: 58, y: 48 },
                          },
                          path: `M 83 29 C 89 29, 89 48, 83 48 L 58 48`,
                          strokeWidth: 5,
                          variant: `roundedArrowAccent`,
                        }),
                      ],
                    })
                  : (0, _.jsxs)(_.Fragment, {
                      children: [
                        (0, _.jsx)(g, {
                          color: `var(--learning-block-color-primary)`,
                          path:
                            e === 2
                              ? `M 11 39 C 18 13, 45 13, 52 31 C 57 45, 35 49, 26 39 C 17 28, 40 21, 61 30 C 82 39, 74 58, 49 58 C 28 58, 18 53, 12 46`
                              : `M 6 36 C 11 16, 34 14, 39 29 C 43 42, 22 44, 16 34 C 11 26, 31 21, 42 34 C 48 42, 38 52, 22 51 C 13 50, 8 44, 6 40`,
                          strokeWidth: 5,
                        }),
                        e === 3 &&
                          (0, _.jsx)(g, {
                            color: `var(--learning-block-color-secondary)`,
                            path: `M 84 34 C 79 54, 56 56, 51 41 C 47 28, 68 26, 74 36 C 79 44, 59 49, 48 36 C 42 28, 52 18, 68 19 C 77 20, 82 26, 84 30`,
                            strokeWidth: 5,
                          }),
                      ],
                    }),
          }),
        })),
      (A = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = y(e),
          a = b(n, i),
          o = x(n, i),
          s = t === `thumbnail`;
        return (0, _.jsx)(`div`, {
          "aria-label": n.formatMessage(
            {
              id: `learningBlock.proteinStructureLevels.visualizationAria`,
              defaultMessage: `Protein structure, {level}: {summary}`,
            },
            { level: a, summary: o },
          ),
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex w-full flex-col ${s ? `h-full` : `h-[270px] px-6 pb-5`}`,
          role: `img`,
          children: s
            ? (0, _.jsx)(k, { level: i })
            : (0, _.jsxs)(_.Fragment, {
                children: [
                  (0, _.jsx)(`div`, {
                    className: `grid w-full grid-cols-2 gap-x-4 gap-y-1 sm:flex sm:items-center sm:justify-center sm:gap-2`,
                    children: [0, 1, 2, 3].map((e, t) =>
                      (0, _.jsxs)(
                        `div`,
                        {
                          className: `flex min-w-0 items-center gap-2`,
                          children: [
                            (0, _.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `size-1.5 shrink-0 rounded-full ${e === i ? `bg-[var(--learning-block-accent)]` : e < i ? `bg-[var(--learning-block-color-companion)]` : `bg-token-border-default`}`,
                            }),
                            (0, _.jsx)(`span`, {
                              className:
                                e === i
                                  ? `text-token-text-primary min-w-0 text-xs font-semibold`
                                  : e < i
                                    ? `text-token-text-secondary min-w-0 text-xs`
                                    : `text-token-text-tertiary min-w-0 text-xs`,
                              children: b(n, e),
                            }),
                            t < 3 &&
                              (0, _.jsx)(`span`, {
                                "aria-hidden": `true`,
                                className: `text-token-text-tertiary hidden sm:inline`,
                                children: `›`,
                              }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, _.jsxs)(`div`, {
                    className: `min-h-0 flex-1`,
                    children: [
                      i === 0 && (0, _.jsx)(w, {}),
                      i === 1 && (0, _.jsx)(T, {}),
                      i === 2 && (0, _.jsx)(D, {}),
                      i === 3 && (0, _.jsx)(O, {}),
                    ],
                  }),
                ],
              }),
        });
      }),
      (j = ({ values: e }) => {
        let t = r(),
          n = y(e);
        return (0, _.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, _.jsx)(c, { content: b(t, n), variant: `title` }),
            (0, _.jsx)(c, { content: x(t, n) }),
          ],
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        let i = r(),
          o = y(e);
        return (0, _.jsx)(l, {
          screenReaderContent: (0, _.jsx)(t, {
            id: `learningBlock.proteinStructureLevels.controlsDescription`,
            defaultMessage: `Move the structural-level slider to compare primary, secondary, tertiary, and quaternary protein structure.`,
          }),
          children: (0, _.jsx)(f, {
            inputs: [
              {
                min: 1,
                max: 4,
                step: 1,
                value: o + 1,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.proteinStructureLevels.selectorLabel`,
                  defaultMessage: `Protein structure level`,
                }),
                ariaValueText: b(i, o),
                onChange: (e) =>
                  n(
                    { levelIndex: y({ levelIndex: e - 1 }) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
N();
export {
  j as ProteinStructureCaption,
  M as ProteinStructureControls,
  A as ProteinStructureVisualization,
};
//# sourceMappingURL=visualization-507ac98b199a.js.map
