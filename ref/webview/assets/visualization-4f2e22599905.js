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
var h, g;
function _() {
  return (_ = e(() => {
    ((h = `_scene_5mk3c_1`), (g = { scene: h }));
  }))();
}
var v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      _(),
      (v = i()),
      (y = (e) =>
        Math.min(3, Math.max(0, Number.isFinite(e) ? Math.round(e) : 0))),
      (b = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.speciation.stage.ancestral.title`,
                defaultMessage: `Ancestral population`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.speciation.stage.ancestral.summary`,
                defaultMessage: `One interbreeding population shares genes across a continuous habitat.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.speciation.stage.geographic.title`,
                defaultMessage: `Geographic isolation`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.speciation.stage.geographic.summary`,
                defaultMessage: `A river stops gene flow; the separated populations are still the same species.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.speciation.stage.divergence.title`,
                defaultMessage: `Divergence`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.speciation.stage.divergence.summary`,
                defaultMessage: `Mutation, drift, and selection shift each population's allele frequencies over time.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.speciation.stage.reproductive.title`,
                defaultMessage: `Reproductive isolation`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.speciation.stage.reproductive.summary`,
                defaultMessage: `Contact returns; the populations cannot produce viable, fertile offspring.`,
              }),
            };
        }
      }),
      (x = [
        [104, 102],
        [182, 86],
        [260, 111],
        [120, 191],
        [204, 214],
        [278, 181],
        [382, 109],
        [460, 85],
        [538, 108],
        [368, 185],
        [448, 213],
        [531, 191],
      ]),
      (S = [
        [120, 87],
        [213, 102],
        [268, 149],
        [91, 186],
        [174, 220],
        [251, 202],
        [381, 151],
        [430, 94],
        [516, 85],
        [395, 212],
        [474, 222],
        [550, 183],
      ]),
      (C = [
        `left`,
        `left`,
        `ancestral`,
        `left`,
        `ancestral`,
        `left`,
        `right`,
        `ancestral`,
        `right`,
        `right`,
        `right`,
        `ancestral`,
      ]),
      (w = ({ x: e, y: t, variant: n, index: r, scale: i = 1 }) => {
        let a =
            n === `right`
              ? `var(--learning-block-color-companion)`
              : `var(--learning-block-color-primary)`,
          o = n === `right` ? 20 : n === `left` ? 17 : 18,
          s = n === `left` ? 13 : n === `right` ? 10 : 11,
          c = [-12, 8, -5, 12, 3, -9][r % 6],
          l = `var(--learning-block-visualization-surface, var(--bg-primary))`;
        return (0, v.jsxs)(`g`, {
          transform: `translate(${e} ${t}) rotate(${c}) scale(${i})`,
          children: [
            (0, v.jsx)(`path`, {
              d: `M -11 -7 L -20 -17 M -1 -10 L -2 -21 M 9 -7 L 18 -17 M -11 7 L -20 17 M -1 10 L -2 21 M 9 7 L 18 17`,
              fill: `none`,
              stroke: a,
              strokeLinecap: `round`,
              strokeWidth: `2.5`,
            }),
            (0, v.jsx)(`ellipse`, { cx: `0`, cy: `0`, fill: a, rx: o, ry: s }),
            (0, v.jsx)(`circle`, { cx: o - 1, cy: `0`, fill: a, r: `8` }),
            (0, v.jsx)(`path`, {
              d: `M ${o + 1} -5 L ${o + 8} -11 M ${o + 2} 4 L ${o + 9} 10`,
              fill: `none`,
              stroke: a,
              strokeLinecap: `round`,
              strokeWidth: `2`,
            }),
            (0, v.jsx)(`path`, {
              d:
                n === `left`
                  ? `M -4 -9 L -4 9 M -12 0 L 6 0`
                  : n === `right`
                    ? `M -12 -4 L 6 -4 M -12 4 L 6 4`
                    : r % 2 == 0
                      ? `M -7 -5 L 2 5`
                      : `M -7 5 L 2 -5`,
              fill: `none`,
              stroke: l,
              strokeLinecap: `round`,
              strokeWidth: `2`,
            }),
            (0, v.jsx)(`circle`, { cx: o + 1, cy: `-2`, fill: l, r: `2` }),
          ],
        });
      }),
      (T = ({ stage: e }) => {
        let t = e === 1 || e === 2,
          n = e >= 2;
        return (0, v.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: `0 0 180 116`,
          children: [
            (0, v.jsx)(`path`, {
              d: `M 12 25 C 54 15, 132 16, 169 27 L 166 94 C 116 104, 70 101, 13 93 Z`,
              fill: `var(--learning-block-accent-surface)`,
            }),
            t
              ? (0, v.jsx)(`path`, {
                  d: `M 91 18 C 80 31, 102 40, 90 54 C 80 65, 100 79, 89 101`,
                  fill: `none`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeLinecap: `round`,
                  strokeWidth: `13`,
                })
              : null,
            (0, v.jsx)(w, {
              index: 0,
              scale: 0.75,
              variant: n ? `left` : `ancestral`,
              x: 43,
              y: 42,
            }),
            (0, v.jsx)(w, {
              index: 1,
              scale: 0.75,
              variant: `ancestral`,
              x: 43,
              y: 77,
            }),
            (0, v.jsx)(w, {
              index: 2,
              scale: 0.75,
              variant: n ? `right` : `ancestral`,
              x: 137,
              y: 42,
            }),
            (0, v.jsx)(w, {
              index: 3,
              scale: 0.75,
              variant: n ? `right` : `ancestral`,
              x: 137,
              y: 77,
            }),
            e === 0
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(m, {
                      arrowHeadHalfWidth: 4,
                      arrowHeadLength: 6,
                      from: { x: 76, y: 58 },
                      strokeWidth: 3,
                      to: { x: 104, y: 58 },
                      variant: `roundedArrowAccent`,
                    }),
                    (0, v.jsx)(m, {
                      arrowHeadHalfWidth: 4,
                      arrowHeadLength: 6,
                      from: { x: 104, y: 67 },
                      strokeWidth: 3,
                      to: { x: 76, y: 67 },
                      variant: `roundedArrowAccent`,
                    }),
                  ],
                })
              : null,
            e === 3
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(`circle`, {
                      cx: `90`,
                      cy: `61`,
                      fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      r: `13`,
                      stroke: `var(--learning-block-accent)`,
                      strokeWidth: `2.5`,
                    }),
                    (0, v.jsx)(`path`, {
                      d: `M 85 56 L 95 66 M 95 56 L 85 66`,
                      fill: `none`,
                      stroke: `var(--learning-block-accent)`,
                      strokeLinecap: `round`,
                      strokeWidth: `3`,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (E = ({ stage: e, thumbnail: t }) => {
        let n = e === 1 || e === 2,
          r = e >= 2,
          i = r ? S : x;
        return t
          ? (0, v.jsx)(T, { stage: e })
          : (0, v.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              preserveAspectRatio: `xMidYMid meet`,
              viewBox: `0 0 640 336`,
              children: (0, v.jsxs)(`g`, {
                transform: `translate(0 -8) scale(1 1.25)`,
                children: [
                  (0, v.jsx)(`path`, {
                    d: `M 28 58 C 120 35, 232 43, 320 55 C 410 38, 532 40, 612 61 L 616 251 C 494 270, 386 252, 321 248 C 230 269, 113 262, 23 246 Z`,
                    fill: `var(--learning-block-accent-surface)`,
                  }),
                  r
                    ? (0, v.jsxs)(v.Fragment, {
                        children: [
                          (0, v.jsx)(`path`, {
                            d: `M 25 236 C 125 249, 223 257, 312 240 L 309 219 C 220 238, 131 229, 27 217 Z`,
                            fill: `color-mix(in srgb, var(--learning-block-color-secondary) 25%, transparent)`,
                          }),
                          (0, v.jsx)(`circle`, {
                            cx: `566`,
                            cy: `56`,
                            fill: `none`,
                            r: `15`,
                            stroke: `var(--learning-block-color-companion)`,
                            strokeWidth: `4`,
                          }),
                          [0, 45, 90, 135].map((e) =>
                            (0, v.jsx)(
                              `path`,
                              {
                                d: `M 566 34 L 566 28 M 566 84 L 566 78`,
                                stroke: `var(--learning-block-color-companion)`,
                                strokeLinecap: `round`,
                                strokeWidth: `3`,
                                transform: `rotate(${e} 566 56)`,
                              },
                              e,
                            ),
                          ),
                        ],
                      })
                    : null,
                  n
                    ? (0, v.jsx)(`path`, {
                        d: `M 321 26 C 295 54, 345 75, 318 106 C 294 133, 345 156, 316 188 C 295 212, 338 233, 318 258`,
                        fill: `none`,
                        stroke: `var(--learning-block-color-primary)`,
                        strokeLinecap: `round`,
                        strokeWidth: `25`,
                      })
                    : null,
                  i.map(([e, t], n) =>
                    (0, v.jsx)(
                      w,
                      {
                        index: n,
                        scale: 1.1,
                        variant: r ? C[n] : `ancestral`,
                        x: e,
                        y: t,
                      },
                      `${e}-${t}`,
                    ),
                  ),
                  e === 0
                    ? (0, v.jsxs)(v.Fragment, {
                        children: [
                          (0, v.jsx)(m, {
                            arrowHeadHalfWidth: 6,
                            arrowHeadLength: 9,
                            from: { x: 281, y: 137 },
                            strokeWidth: 4,
                            to: { x: 359, y: 137 },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, v.jsx)(m, {
                            arrowHeadHalfWidth: 6,
                            arrowHeadLength: 9,
                            from: { x: 359, y: 158 },
                            strokeWidth: 4,
                            to: { x: 281, y: 158 },
                            variant: `roundedArrowAccent`,
                          }),
                        ],
                      })
                    : null,
                  e === 3
                    ? (0, v.jsxs)(v.Fragment, {
                        children: [
                          (0, v.jsx)(m, {
                            arrowHeadHalfWidth: 4,
                            arrowHeadLength: 6,
                            from: { x: 278, y: 139 },
                            strokeWidth: 3,
                            to: { x: 303, y: 153 },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, v.jsx)(m, {
                            arrowHeadHalfWidth: 4,
                            arrowHeadLength: 6,
                            from: { x: 362, y: 139 },
                            strokeWidth: 3,
                            to: { x: 337, y: 153 },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, v.jsx)(`circle`, {
                            cx: `320`,
                            cy: `168`,
                            fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            r: `20`,
                            stroke: `var(--learning-block-accent)`,
                            strokeWidth: `3`,
                          }),
                          (0, v.jsx)(`path`, {
                            d: `M 313 161 L 327 175 M 327 161 L 313 175`,
                            stroke: `var(--learning-block-accent)`,
                            strokeLinecap: `round`,
                            strokeWidth: `4`,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
            });
      }),
      (D = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = y(e.stageIndex),
          { title: a, summary: o } = b(n, i),
          s = t === `thumbnail`,
          c =
            i === 0
              ? n.formatMessage({
                  id: `learningBlock.speciation.lineage.oneGenePool`,
                  defaultMessage: `One connected population`,
                })
              : n.formatMessage({
                  id: `learningBlock.speciation.lineage.sharedAncestry`,
                  defaultMessage: `Shared ancestry`,
                });
        return (0, v.jsxs)(`div`, {
          "aria-label": n.formatMessage(
            {
              id: `learningBlock.speciation.visualization.aria`,
              defaultMessage: `Allopatric speciation: {title}. {summary}`,
            },
            { title: a, summary: o },
          ),
          "data-learning-block-wide-width": `720px`,
          className: s
            ? `text-token-text-primary mx-auto flex h-full w-full items-center justify-center`
            : `text-token-text-primary mx-auto flex w-full min-w-0 flex-col px-6 pb-3`,
          role: `img`,
          children: [
            s
              ? null
              : (0, v.jsx)(`div`, {
                  className: `text-token-text-secondary flex min-h-6 items-center justify-center text-center text-xs font-semibold`,
                  children: c,
                }),
            (0, v.jsx)(`div`, {
              className: s ? `h-full w-full` : g.scene,
              children: (0, v.jsx)(E, { stage: i, thumbnail: s }),
            }),
          ],
        });
      }),
      (O = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, summary: i } = b(t, y(e.stageIndex));
        return (0, v.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, v.jsx)(c, { content: n, variant: `title` }),
            (0, v.jsx)(c, { content: i }),
          ],
        });
      }),
      (k = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = y(e.stageIndex),
          { title: s } = b(i, o);
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.speciation.controls.description`,
            defaultMessage: `Move the stage slider to follow one population through geographic isolation, divergence, and reproductive isolation.`,
          }),
          children: (0, v.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, v.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.speciation.controls.stage`,
                    defaultMessage: `Speciation stage`,
                  }),
                  ariaValueText: s,
                  min: 0,
                  max: 3,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o,
                  onChange: (e) =>
                    n(
                      { stageIndex: y(e) },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }));
  }))();
}
A();
export {
  O as SpeciationCaption,
  k as SpeciationControls,
  D as SpeciationVisualization,
};
//# sourceMappingURL=visualization-4f2e22599905.js.map
