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
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
var _, v;
function y() {
  return (y = e(() => {
    ((_ = (e) =>
      Number.isFinite(e) ? Math.min(3, Math.max(0, Math.round(e))) : 0),
      (v = (e) => [`slow`, `rapid`, `two-stage`, `quenched`][_(e)]));
  }))();
}
var b, x;
function S() {
  return (S = e(() => {
    ((b = `_visualization_q2tto_1`), (x = { visualization: b }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      y(),
      S(),
      (C = i()),
      (w = `var(--learning-block-accent)`),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-secondary)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (k = `var(--learning-block-accent-surface)`),
      (A = `var(--text-secondary)`),
      (j = [
        `430,84 476,78 490,113 464,136 429,120`,
        `476,78 528,81 537,115 490,113`,
        `528,81 574,77 582,111 554,133 537,115`,
        `574,77 623,84 624,122 597,139 582,111`,
        `429,120 464,136 451,174 427,163`,
        `464,136 490,113 527,135 512,177 472,173`,
        `490,113 537,115 554,133 527,135`,
        `554,133 582,111 597,139 581,176 543,172 527,135`,
        `597,139 624,122 626,170 607,185 581,176`,
        `427,163 451,174 463,207 432,218`,
        `451,174 472,173 512,177 522,215 482,222 463,207`,
        `512,177 543,172 581,176 572,217 522,215`,
        `581,176 607,185 626,170 623,216 599,222 572,217`,
      ]),
      (M = [0, 1, 2].map((e) =>
        Array.from({ length: 15 }, (t, n) =>
          Array.from({ length: 24 }, (t, r) =>
            (n + r) % 3 === e
              ? `M ${432 + r * 8 + ((n * 3 + r) % 3)} ${83 + n * 9 + ((r * 2 + n) % 3)} l ${n % 2 == 0 ? 1.5 : -1.5} 0.8`
              : ``,
          ).join(` `),
        ).join(` `),
      )),
      (N = ({ history: e }) => {
        let t = _(e),
          n = t === 3,
          r = t === 0,
          i = [E, D, T];
        return (0, C.jsxs)(`g`, {
          children: [
            (0, C.jsx)(`path`, {
              d: `M 423 73 Q 528 61 631 75 L 632 224 Q 527 235 423 223 Z`,
              fill: n ? D : k,
              opacity: n ? 0.9 : 1,
            }),
            r &&
              j.map((e, t) =>
                (0, C.jsx)(
                  `polygon`,
                  {
                    points: e,
                    fill: i[t % i.length],
                    fillOpacity: 0.82,
                    stroke: O,
                    strokeWidth: 2.5,
                  },
                  e,
                ),
              ),
            !n &&
              !r &&
              M.map((e, t) =>
                (0, C.jsx)(
                  g,
                  { path: e, color: i[t], strokeWidth: 1.3, opacity: 0.62 },
                  t,
                ),
              ),
            t === 2 &&
              (0, C.jsxs)(`g`, {
                fill: w,
                stroke: O,
                strokeWidth: 3,
                children: [
                  (0, C.jsx)(`path`, {
                    d: `M 454 100 L 476 88 L 494 110 L 479 132 L 452 122 Z`,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 552 113 L 573 95 L 597 109 L 592 138 L 565 143 Z`,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 484 171 L 510 151 L 531 169 L 523 198 L 495 199 Z`,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 572 179 L 595 163 L 616 181 L 606 209 L 579 207 Z`,
                  }),
                ],
              }),
            n &&
              (0, C.jsxs)(`g`, {
                fill: `none`,
                stroke: O,
                strokeLinecap: `round`,
                opacity: 0.72,
                children: [
                  (0, C.jsx)(`path`, {
                    d: `M 457 108 Q 504 92 552 103`,
                    strokeWidth: 4,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 466 123 Q 497 115 527 119`,
                    strokeWidth: 2.5,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 535 192 Q 571 201 603 190`,
                    strokeWidth: 3,
                  }),
                ],
              }),
          ],
        });
      }),
      (P = ({ history: e, ariaLabel: t }) => {
        let n = _(e),
          r = n === 1 || n === 3;
        return (0, C.jsxs)(`svg`, {
          className: `h-full w-full`,
          viewBox: `0 0 100 100`,
          preserveAspectRatio: `xMidYMid meet`,
          role: `img`,
          "aria-label": t,
          children: [
            (0, C.jsx)(`path`, {
              d: `M 6 29 L 20 29 L 30 18 L 36 24 L 42 18 L 54 29 L 57 29 L 57 84 L 6 84 Z`,
              fill: k,
              stroke: A,
              strokeWidth: 2,
              strokeLinejoin: `round`,
            }),
            (0, C.jsx)(`path`, {
              d: `M 13 49 Q 31 53 51 49 M 12 67 Q 31 71 51 67`,
              fill: `none`,
              stroke: A,
              strokeLinecap: `round`,
              strokeWidth: 1.6,
              opacity: 0.72,
            }),
            (0, C.jsx)(`path`, {
              d: `M 22 79 C 15 73 18 61 30 59 C 39 55 52 62 51 73 C 49 83 34 87 22 79 Z`,
              fill: T,
              opacity: n === 0 || n === 2 ? 0.95 : 0.38,
            }),
            (0, C.jsx)(`path`, {
              d: `M 36 61 L 36 25 L 55 29`,
              fill: `none`,
              stroke: n === 3 ? D : T,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: 4,
              opacity: n === 2 || r ? 0.95 : 0.28,
            }),
            (0, C.jsx)(g, {
              path:
                n === 0
                  ? `M 51 72 C 59 69, 61 61, 66 56`
                  : r
                    ? `M 54 30 C 62 33, 63 42, 68 46`
                    : `M 39 69 L 40 38 C 49 28, 60 34, 68 46`,
              color: w,
              strokeWidth: 2.8,
              variant: `roundedArrowAccent`,
              endTangent: {
                from: { x: 62, y: n === 0 ? 61 : 41 },
                to: { x: 68, y: n === 0 ? 56 : 46 },
              },
              arrowHeadLength: 6,
              arrowHeadHalfWidth: 3,
            }),
            (0, C.jsx)(`path`, {
              d: `M 70 23 Q 83 19 96 23 L 96 79 Q 83 83 70 79 Z`,
              fill: n === 3 ? D : k,
            }),
            n === 0 &&
              (0, C.jsxs)(`g`, {
                stroke: O,
                strokeWidth: 1.3,
                children: [
                  (0, C.jsx)(`path`, {
                    d: `M 72 25 L 83 23 L 85 40 L 75 43 Z`,
                    fill: E,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 83 23 L 95 25 L 94 42 L 85 40 Z`,
                    fill: T,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 75 43 L 85 40 L 89 59 L 76 61 Z`,
                    fill: D,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 85 40 L 94 42 L 95 59 L 89 59 Z`,
                    fill: E,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 76 61 L 89 59 L 93 78 L 72 78 Z`,
                    fill: T,
                  }),
                ],
              }),
            (n === 1 || n === 2) &&
              (0, C.jsx)(g, {
                path: `M 74 29 l 1 1 M 81 27 l -1 1 M 88 29 l 1 1 M 93 33 l -1 1 M 77 37 l 1 1 M 84 35 l -1 1 M 91 41 l 1 1 M 74 46 l -1 1 M 81 44 l 1 1 M 88 48 l -1 1 M 94 51 l 1 1 M 76 55 l 1 1 M 84 53 l -1 1 M 91 59 l 1 1 M 74 65 l -1 1 M 82 62 l 1 1 M 89 68 l -1 1 M 94 71 l 1 1 M 78 74 l 1 1 M 86 76 l -1 1`,
                color: E,
                strokeWidth: 1.6,
                opacity: 0.9,
              }),
            n === 2 &&
              (0, C.jsxs)(`g`, {
                fill: w,
                stroke: O,
                strokeWidth: 1.2,
                children: [
                  (0, C.jsx)(`path`, {
                    d: `M 73 32 L 79 28 L 83 35 L 79 42 L 72 39 Z`,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 84 58 L 90 54 L 95 61 L 92 69 L 85 67 Z`,
                  }),
                ],
              }),
            n === 3 &&
              (0, C.jsxs)(`g`, {
                fill: `none`,
                stroke: O,
                strokeLinecap: `round`,
                opacity: 0.82,
                children: [
                  (0, C.jsx)(`path`, {
                    d: `M 74 38 Q 82 33 91 36`,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 75 44 Q 81 41 87 42`,
                    strokeWidth: 1.4,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M 78 68 Q 86 72 93 68`,
                    strokeWidth: 1.6,
                  }),
                ],
              }),
          ],
        });
      }),
      (F = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = _(e.history),
          a = v(i),
          o = t === `thumbnail`,
          s = {
            slow: {
              setting: n.formatMessage({
                id: `learningBlock.igneousCooling.setting.slow`,
                defaultMessage: `Deep magma · slow`,
              }),
              texture: n.formatMessage({
                id: `learningBlock.igneousCooling.texture.coarse`,
                defaultMessage: `Coarse · phaneritic`,
              }),
              aria: n.formatMessage({
                id: `learningBlock.igneousCooling.aria.slow`,
                defaultMessage: `A volcano and crust cross-section highlights magma cooling slowly underground and links it to a same-scale rock sample with large, visible, interlocking crystals: a coarse phaneritic texture.`,
              }),
            },
            rapid: {
              setting: n.formatMessage({
                id: `learningBlock.igneousCooling.setting.rapid`,
                defaultMessage: `Surface lava · rapid`,
              }),
              texture: n.formatMessage({
                id: `learningBlock.igneousCooling.texture.fine`,
                defaultMessage: `Fine · aphanitic`,
              }),
              aria: n.formatMessage({
                id: `learningBlock.igneousCooling.aria.rapid`,
                defaultMessage: `A volcano and crust cross-section highlights lava cooling rapidly at the surface and links it to a same-scale rock sample with many much smaller crystals: a fine aphanitic texture.`,
              }),
            },
            "two-stage": {
              setting: n.formatMessage({
                id: `learningBlock.igneousCooling.setting.twoStage`,
                defaultMessage: `Magma → eruption`,
              }),
              texture: n.formatMessage({
                id: `learningBlock.igneousCooling.texture.porphyritic`,
                defaultMessage: `Porphyritic · two sizes`,
              }),
              aria: n.formatMessage({
                id: `learningBlock.igneousCooling.aria.twoStage`,
                defaultMessage: `A volcano and crust cross-section traces magma from slow underground cooling to eruption. The linked same-scale rock sample preserves a few large early phenocrysts in a fine later groundmass: a porphyritic texture.`,
              }),
            },
            quenched: {
              setting: n.formatMessage({
                id: `learningBlock.igneousCooling.setting.quenched`,
                defaultMessage: `Surface lava · quenched`,
              }),
              texture: n.formatMessage({
                id: `learningBlock.igneousCooling.texture.glass`,
                defaultMessage: `Glass · no crystals`,
              }),
              aria: n.formatMessage({
                id: `learningBlock.igneousCooling.aria.quenched`,
                defaultMessage: `A volcano and crust cross-section highlights lava quenched at the surface and links it to a same-scale sample of volcanic glass with no crystalline grain pattern.`,
              }),
            },
          }[a],
          c =
            i === 0
              ? `M 268 190 C 316 188, 345 178, 405 163`
              : i === 1 || i === 3
                ? `M 271 83 C 333 78, 367 107, 407 124`
                : `M 219 191 C 212 161, 211 130, 211 97 C 275 70, 348 95, 406 128`;
        return o
          ? (0, C.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              children: (0, C.jsx)(P, { history: i, ariaLabel: s.aria }),
            })
          : (0, C.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `${x.visualization} text-token-text-primary flex max-h-[380px] w-full items-center justify-center px-6 pb-6`,
              children: (0, C.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full max-w-[680px] flex-col gap-2`,
                children: [
                  (0, C.jsxs)(`div`, {
                    className: `grid min-h-8 shrink-0 grid-cols-2 items-start gap-4 text-xs font-semibold`,
                    children: [
                      (0, C.jsx)(`span`, {
                        className: `text-token-text-secondary`,
                        children: s.setting,
                      }),
                      (0, C.jsx)(`span`, {
                        className: `text-token-text-secondary text-right`,
                        children: s.texture,
                      }),
                    ],
                  }),
                  (0, C.jsxs)(`svg`, {
                    className: `min-h-0 w-full flex-1`,
                    viewBox: `20 38 625 198`,
                    preserveAspectRatio: `xMidYMid meet`,
                    role: `img`,
                    "aria-label": s.aria,
                    children: [
                      (0, C.jsx)(`path`, {
                        d: `M 27 89 L 134 89 L 188 43 L 211 61 L 232 44 L 296 89 L 389 89 L 389 230 L 27 230 Z`,
                        fill: k,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M 27 89 L 134 89 L 188 43 L 211 61 L 232 44 L 296 89 L 389 89`,
                        fill: `none`,
                        stroke: A,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                        strokeWidth: 3,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M 44 139 Q 93 145 145 136 T 248 137 T 370 140 M 46 171 Q 100 176 154 170 T 265 170 T 366 172 M 42 202 Q 104 207 170 202 T 278 202 T 370 204`,
                        fill: `none`,
                        stroke: A,
                        strokeLinecap: `round`,
                        strokeWidth: 2.5,
                        opacity: 0.62,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M 169 205 C 148 187, 163 163, 196 160 C 215 148, 257 156, 271 177 C 278 198, 257 217, 227 220 C 203 224, 183 218, 169 205 Z`,
                        fill: T,
                        opacity: i === 0 || i === 2 ? 0.94 : 0.43,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M 211 166 C 208 135, 209 100, 211 63`,
                        fill: `none`,
                        stroke: T,
                        strokeLinecap: `round`,
                        strokeWidth: 14,
                        opacity: i === 2 ? 0.94 : 0.35,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M 211 63 C 244 66, 271 77, 297 88 L 337 88`,
                        fill: `none`,
                        stroke: i === 3 ? D : T,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                        strokeWidth: 11,
                        opacity: i === 1 || i === 2 || i === 3 ? 0.94 : 0.25,
                      }),
                      i === 2 &&
                        (0, C.jsxs)(`g`, {
                          fill: w,
                          stroke: O,
                          strokeWidth: 2,
                          children: [
                            (0, C.jsx)(`path`, {
                              d: `M 185 177 L 201 168 L 213 181 L 205 195 L 186 193 Z`,
                            }),
                            (0, C.jsx)(`path`, {
                              d: `M 229 183 L 244 171 L 257 183 L 248 200 L 231 197 Z`,
                            }),
                          ],
                        }),
                      (0, C.jsx)(g, {
                        path: c,
                        color: w,
                        strokeWidth: 4,
                        dashArray: `8 7`,
                        variant: `roundedArrowAccent`,
                        endTangent: {
                          from: { x: 386, y: i === 0 ? 168 : 122 },
                          to: { x: 407, y: i === 0 ? 163 : 126 },
                        },
                        arrowHeadLength: 12,
                        arrowHeadHalfWidth: 6,
                      }),
                      (0, C.jsx)(N, { history: i }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (I = ({ values: e, setValues: n }) => {
        let i = r(),
          o = _(e.history),
          s = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.igneousCooling.option.slow`,
                defaultMessage: `Slow`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.igneousCooling.option.slowAria`,
                defaultMessage: `Slow underground cooling`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.igneousCooling.option.rapid`,
                defaultMessage: `Fast`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.igneousCooling.option.rapidAria`,
                defaultMessage: `Rapid surface cooling`,
              }),
            },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.igneousCooling.option.twoStage`,
                defaultMessage: `2-step`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.igneousCooling.option.twoStageAria`,
                defaultMessage: `Two-stage cooling`,
              }),
            },
            {
              value: 3,
              label: i.formatMessage({
                id: `learningBlock.igneousCooling.option.quenched`,
                defaultMessage: `Glass`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.igneousCooling.option.quenchedAria`,
                defaultMessage: `Quenched cooling`,
              }),
            },
          ]);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.igneousCooling.controlsDescription`,
            defaultMessage: `Select a cooling history to compare its formation setting and rock texture.`,
          }),
          children: (0, C.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: o,
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.igneousCooling.controlLabel`,
                  defaultMessage: `Cooling history`,
                }),
                onChange: (e) =>
                  n(
                    { history: _(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let n = _(e.history),
          r = [
            (0, C.jsx)(
              t,
              {
                id: `learningBlock.igneousCooling.caption.slow`,
                defaultMessage: `Slow underground cooling gives crystals time to grow large`,
              },
              `slow`,
            ),
            (0, C.jsx)(
              t,
              {
                id: `learningBlock.igneousCooling.caption.rapid`,
                defaultMessage: `Rapid surface cooling leaves crystals too small to see without magnification`,
              },
              `rapid`,
            ),
            (0, C.jsx)(
              t,
              {
                id: `learningBlock.igneousCooling.caption.twoStage`,
                defaultMessage: `Large phenocrysts grow underground; erupted melt forms a fine groundmass`,
              },
              `two-stage`,
            ),
            (0, C.jsx)(
              t,
              {
                id: `learningBlock.igneousCooling.caption.quenched`,
                defaultMessage: `Quenching prevents crystals from forming, producing volcanic glass`,
              },
              `quenched`,
            ),
          ][n];
        return (0, C.jsx)(u, {
          reserveLines: 2,
          children: (0, C.jsx)(c, { content: r }),
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-9c5b7684c7e5.js.map
