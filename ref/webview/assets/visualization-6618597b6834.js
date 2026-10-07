import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import {
  n as v,
  t as y,
} from "./use-learning-block-wide-layout-e19667543b03.js";
var b, x;
function S() {
  return (S = e(() => {
    ((b = `_profile_12lbx_1`), (x = { profile: b }));
  }))();
}
var C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (a(),
      t(),
      y(),
      o(),
      u(),
      m(),
      g(),
      f(),
      S(),
      (C = r()),
      (w = (e) => (e === 1 ? 1 : e === 2 ? 2 : 0)),
      (T = (e, t) =>
        t === 1
          ? e.formatMessage({
              id: `learningBlock.thermalInversion.visual.inversion`,
              defaultMessage: `Clear-night inversion`,
            })
          : t === 2
            ? e.formatMessage({
                id: `learningBlock.thermalInversion.visual.sunrise`,
                defaultMessage: `Post-sunrise mixing`,
              })
            : e.formatMessage({
                id: `learningBlock.thermalInversion.visual.daytime`,
                defaultMessage: `Normal daytime mixing`,
              })),
      (E = {
        0: [
          { x: 78, y: 0 },
          { x: 72, y: 14 },
          { x: 64, y: 30 },
          { x: 53, y: 48 },
          { x: 42, y: 66 },
          { x: 32, y: 84 },
          { x: 24, y: 100 },
        ],
        1: [
          { x: 25, y: 0 },
          { x: 36, y: 9 },
          { x: 51, y: 19 },
          { x: 66, y: 30 },
          { x: 72, y: 36 },
          { x: 63, y: 51 },
          { x: 51, y: 68 },
          { x: 38, y: 85 },
          { x: 27, y: 100 },
        ],
        2: [
          { x: 67, y: 0 },
          { x: 65, y: 12 },
          { x: 59, y: 28 },
          { x: 51, y: 46 },
          { x: 42, y: 64 },
          { x: 33, y: 82 },
          { x: 25, y: 100 },
        ],
      }),
      (D = {
        0: [
          `M 129 211 C 125 194, 143 180, 137 163 C 132 145, 165 133, 161 115 C 157 97, 188 84, 196 67`,
          `M 133 211 C 145 196, 163 193, 166 175 C 169 158, 196 152, 206 136 C 214 121, 242 113, 252 97`,
          `M 137 211 C 157 199, 181 207, 199 192 C 216 178, 248 183, 267 168 C 284 154, 306 160, 321 147`,
        ],
        1: [
          `M 129 211 C 128 197, 145 191, 153 197 C 164 206, 179 188, 194 193 C 213 199, 226 187, 242 193 C 260 199, 273 188, 289 193 C 307 199, 322 190, 344 194`,
          `M 133 211 C 145 203, 157 207, 169 203 C 186 198, 197 209, 216 204 C 234 199, 248 209, 267 204 C 287 200, 305 209, 333 205`,
          `M 137 211 C 152 212, 168 216, 188 213 C 206 210, 222 216, 244 213 C 267 210, 287 216, 320 213`,
          `M 137 202 C 142 189, 152 185, 157 178 C 164 169, 166 161, 172 150 C 177 141, 184 136, 190 129`,
        ],
        2: [
          `M 129 211 C 125 195, 143 184, 138 168 C 133 152, 161 142, 164 124 C 167 106, 191 94, 201 79`,
          `M 133 211 C 146 199, 162 197, 168 180 C 174 163, 195 160, 208 144 C 220 131, 243 124, 255 112`,
          `M 137 211 C 157 200, 182 207, 202 195 C 221 182, 246 185, 269 174 C 288 164, 308 166, 324 155`,
        ],
      }),
      (O = ({ condition: e }) => {
        let t = e === 1;
        return (0, C.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `block h-full w-full`,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: `0 0 100 80`,
          children: [
            (0, C.jsx)(`rect`, {
              fill: `var(--learning-block-accent-surface)`,
              height: `68`,
              opacity: `0.36`,
              width: `62`,
              x: `36`,
              y: `6`,
            }),
            t
              ? (0, C.jsx)(`rect`, {
                  fill: `var(--learning-block-color-secondary)`,
                  height: `22`,
                  opacity: `0.14`,
                  width: `62`,
                  x: `36`,
                  y: `52`,
                })
              : null,
            (0, C.jsx)(_, {
              color: `var(--learning-block-color-primary)`,
              path: t
                ? `M 10 69 L 24 55 L 30 47 L 22 28 L 14 8`
                : e === 2
                  ? `M 25 69 L 23 57 L 20 45 L 16 28 L 11 8`
                  : `M 30 69 L 26 57 L 22 44 L 17 27 L 11 8`,
              strokeWidth: 3,
              variant: `solidAccent`,
            }),
            (0, C.jsx)(p, {
              color: `var(--text-tertiary)`,
              from: { x: 36, y: 73 },
              strokeWidth: 1.4,
              to: { x: 98, y: 73 },
              variant: `solidNeutral`,
            }),
            (0, C.jsx)(`rect`, {
              fill: `var(--text-secondary)`,
              height: `17`,
              rx: `1`,
              width: `6`,
              x: `47`,
              y: `56`,
            }),
            (0, C.jsx)(_, {
              color: `var(--learning-block-color-companion)`,
              opacity: 0.84,
              path: t
                ? `M 53 59 C 58 54, 61 61, 67 57 C 74 53, 77 60, 84 56 C 90 53, 93 57, 96 55`
                : `M 53 59 C 56 51, 61 49, 60 41 C 59 34, 68 31, 67 24 C 67 18, 72 17, 74 13`,
              strokeWidth: t ? 5 : 3.5,
              variant: `solidAccent`,
            }),
            (0, C.jsx)(p, {
              color: `var(--learning-block-accent)`,
              from: { x: 84, y: 68 },
              strokeWidth: 1.6,
              to: { x: 84, y: t ? 51 : 28 },
              variant: `roundedArrowAccent`,
            }),
          ],
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = w(e.condition),
          a = i === 1,
          o = T(r, i),
          { isWideLayout: s, visualizationRef: c } = v({
            disabled: t === `thumbnail`,
            minWidth: 448,
          }),
          l = a
            ? r.formatMessage({
                id: `learningBlock.thermalInversion.aria.inversion`,
                defaultMessage: `Clear-night thermal inversion. Temperature increases with height through a shallow surface layer. Cold, dense air stays below warmer air, vertical mixing is weak, and emissions accumulate near the ground below the inversion top.`,
              })
            : i === 2
              ? r.formatMessage({
                  id: `learningBlock.thermalInversion.aria.sunrise`,
                  defaultMessage: `Post-sunrise mixing. Surface heating has eroded the inversion, temperature decreases with height, rising air mixes the same emissions through a deeper layer, and near-surface buildup falls.`,
                })
              : r.formatMessage({
                  id: `learningBlock.thermalInversion.aria.daytime`,
                  defaultMessage: `Normal daytime mixing. Temperature decreases with height, warmed surface air rises, and the same ground-level emissions spread through a deep layer instead of collecting near the ground.`,
                });
        return t === `thumbnail`
          ? (0, C.jsx)(`div`, {
              "aria-label": l,
              className: `text-token-text-primary flex h-[82px] w-full items-center justify-center`,
              role: `img`,
              children: (0, C.jsx)(O, { condition: i }),
            })
          : (0, C.jsx)(`div`, {
              ref: c,
              "aria-label": l,
              "data-learning-block-wide-width": `40rem`,
              className: `text-token-text-primary flex w-full`,
              role: `img`,
              children: (0, C.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full flex-col`,
                children: [
                  (0, C.jsxs)(`div`, {
                    "aria-hidden": !0,
                    className: `mb-1 flex min-w-0 text-xs font-semibold`,
                    children: [
                      (0, C.jsx)(`div`, {
                        className: `${x.profile} text-token-text-secondary min-w-0 pe-2`,
                        children: r.formatMessage({
                          id: `learningBlock.thermalInversion.visual.profile`,
                          defaultMessage: `Profile`,
                        }),
                      }),
                      (0, C.jsx)(`div`, {
                        className: `text-token-text-primary min-w-0 flex-1 break-words`,
                        children: o,
                      }),
                    ],
                  }),
                  (0, C.jsxs)(`div`, {
                    className: `flex min-h-0 flex-1 items-stretch`,
                    children: [
                      (0, C.jsx)(`div`, {
                        "aria-hidden": !0,
                        className: `${x.profile} min-w-0 pe-2`,
                        children: (0, C.jsx)(h, {
                          canvasSize: {
                            width: s ? 178 : 96,
                            height: 240,
                            padding: 0,
                          },
                          viewport: {
                            mode: `bounds`,
                            bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
                            equalScale: !1,
                            paddingUnits: 0,
                          },
                          series: [
                            ...(a
                              ? [
                                  {
                                    id: `inversion-top`,
                                    kind: `line-segment`,
                                    from: { x: 0, y: 36 },
                                    to: { x: 100, y: 36 },
                                    stroke: `var(--learning-block-color-companion)`,
                                    strokeWidth: 1.2,
                                    opacity: 0.68,
                                    strokeDasharray: `4 4`,
                                  },
                                ]
                              : []),
                            {
                              id: `temperature-profile`,
                              kind: `polyline`,
                              points: E[i],
                              stroke: `var(--learning-block-color-primary)`,
                              strokeWidth: 2.2,
                            },
                          ],
                          annotations: [
                            {
                              kind: `frameLabel`,
                              anchor: `top-center`,
                              offsetPx: 10,
                              label: r.formatMessage({
                                id: `learningBlock.thermalInversion.visual.height`,
                                defaultMessage: `Height ↑`,
                              }),
                              labelFormat: `text`,
                              labelStyle: `background_text`,
                            },
                            {
                              kind: `frameLabel`,
                              anchor: `bottom-center`,
                              offsetPx: 10,
                              label: r.formatMessage({
                                id: `learningBlock.thermalInversion.visual.temperature`,
                                defaultMessage: `Temp. →`,
                              }),
                              labelFormat: `text`,
                              labelStyle: `background_text`,
                            },
                          ],
                          preserveAspectRatio: `none`,
                          showAxisLabels: !1,
                          showCoordinateTooltip: !1,
                          targetGridSpacingPx: 1e3,
                        }),
                      }),
                      (0, C.jsxs)(`div`, {
                        className: `relative min-w-0 flex-1`,
                        children: [
                          (0, C.jsxs)(`svg`, {
                            "aria-hidden": !0,
                            className: `absolute inset-0 h-full w-full`,
                            preserveAspectRatio: `none`,
                            viewBox: `0 0 380 230`,
                            children: [
                              (0, C.jsx)(`rect`, {
                                fill: `var(--learning-block-accent-surface)`,
                                height: `230`,
                                opacity: `0.34`,
                                width: `380`,
                              }),
                              a
                                ? (0, C.jsx)(`rect`, {
                                    fill: `var(--learning-block-color-secondary)`,
                                    height: `86`,
                                    opacity: `0.12`,
                                    width: `380`,
                                    y: `144`,
                                  })
                                : null,
                              a
                                ? (0, C.jsx)(p, {
                                    color: `var(--learning-block-color-companion)`,
                                    dashArray: `5 7`,
                                    from: { x: 0, y: 144 },
                                    opacity: 0.68,
                                    strokeWidth: 1.5,
                                    to: { x: 380, y: 144 },
                                    variant: `guideDashed`,
                                  })
                                : null,
                              (0, C.jsx)(p, {
                                color: `var(--text-tertiary)`,
                                from: { x: 0, y: 228 },
                                strokeWidth: 1.6,
                                to: { x: 380, y: 228 },
                                variant: `solidNeutral`,
                              }),
                              (0, C.jsx)(`rect`, {
                                fill: `var(--text-secondary)`,
                                height: `41`,
                                rx: `2`,
                                width: `20`,
                                x: `110`,
                                y: `187`,
                              }),
                              (0, C.jsx)(`rect`, {
                                fill: `var(--text-secondary)`,
                                height: `54`,
                                rx: `1`,
                                width: `10`,
                                x: `125`,
                                y: `174`,
                              }),
                              (0, C.jsx)(`rect`, {
                                fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                height: `7`,
                                opacity: `0.8`,
                                width: `6`,
                                x: `116`,
                                y: `204`,
                              }),
                              D[i].map((e, t) =>
                                (0, C.jsx)(
                                  _,
                                  {
                                    color: `var(--learning-block-color-companion)`,
                                    opacity: a
                                      ? t === 3
                                        ? 0.4
                                        : 0.86 - t * 0.15
                                      : 0.76 - t * 0.13,
                                    path: e,
                                    strokeWidth: a
                                      ? t === 3
                                        ? 2.5
                                        : 8 - t
                                      : 4.8 - t * 0.65,
                                    variant: `solidAccent`,
                                  },
                                  e,
                                ),
                              ),
                              (0, C.jsx)(p, {
                                color: `var(--learning-block-accent)`,
                                from: { x: 263, y: 214 },
                                opacity: a ? 0.72 : 0.92,
                                strokeWidth: a ? 1.8 : 2,
                                to: { x: 263, y: a ? 124 : 62 },
                                variant: `roundedArrowAccent`,
                              }),
                              (0, C.jsx)(p, {
                                color: `var(--learning-block-accent)`,
                                from: { x: 342, y: 214 },
                                opacity: a ? 0.56 : 0.86,
                                strokeWidth: a ? 1.6 : 2,
                                to: { x: 342, y: a ? 156 : 86 },
                                variant: `roundedArrowAccent`,
                              }),
                            ],
                          }),
                          (0, C.jsxs)(`div`, {
                            "aria-hidden": !0,
                            className: `pointer-events-none absolute inset-0 text-xs`,
                            children: [
                              (0, C.jsx)(`div`, {
                                className: `text-token-text-secondary absolute start-2 top-2 max-w-[92%] break-words`,
                                children: r.formatMessage({
                                  id: `learningBlock.thermalInversion.visual.coolerAbove`,
                                  defaultMessage: `Cooler air aloft`,
                                }),
                              }),
                              a
                                ? (0, C.jsxs)(C.Fragment, {
                                    children: [
                                      (0, C.jsx)(`div`, {
                                        className: `bg-token-main-surface-primary text-token-text-secondary absolute start-1 max-w-[78%] rounded px-1 break-words`,
                                        style: { top: `25%` },
                                        children: r.formatMessage({
                                          id: `learningBlock.thermalInversion.visual.warmerAbove`,
                                          defaultMessage: `Warmer air above`,
                                        }),
                                      }),
                                      (0, C.jsx)(`div`, {
                                        className: `bg-token-main-surface-primary text-token-text-primary absolute end-1 top-[54%] max-w-[66%] rounded px-1 font-semibold break-words`,
                                        children: r.formatMessage({
                                          id: `learningBlock.thermalInversion.visual.inversionTop`,
                                          defaultMessage: `Inversion top`,
                                        }),
                                      }),
                                    ],
                                  })
                                : null,
                              (0, C.jsx)(`div`, {
                                className: `bg-token-main-surface-primary text-token-text-secondary absolute start-1 bottom-2 max-w-[54%] rounded px-1 break-words`,
                                children: a
                                  ? r.formatMessage({
                                      id: `learningBlock.thermalInversion.visual.coldDense`,
                                      defaultMessage: `Cold, dense air`,
                                    })
                                  : r.formatMessage({
                                      id: `learningBlock.thermalInversion.visual.warmedSurface`,
                                      defaultMessage: `Surface-warmed air`,
                                    }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (A = ({ values: e, setValues: t }) => {
        let r = n(),
          a = w(e.condition);
        return (0, C.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.thermalInversion.controls.description`,
            defaultMessage: `Move the three-stage slider to compare daytime mixing, a clear-night inversion, and restored mixing after sunrise.`,
          }),
          children: (0, C.jsx)(d, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: a,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.thermalInversion.controls.aria`,
                  defaultMessage: `Atmospheric condition`,
                }),
                ariaValueText: T(r, a),
                onChange: (e) =>
                  t(
                    { condition: w(e) },
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = n(),
          r = w(e.condition),
          i =
            r === 1
              ? t.formatMessage({
                  id: `learningBlock.thermalInversion.caption.night`,
                  defaultMessage: `Cold, dense air limits vertical mixing, concentrating the same emissions near the ground`,
                })
              : r === 2
                ? t.formatMessage({
                    id: `learningBlock.thermalInversion.caption.sunrise`,
                    defaultMessage: `Sunrise erodes the inversion, so the same emissions mix upward and near-surface buildup falls`,
                  })
                : t.formatMessage({
                    id: `learningBlock.thermalInversion.caption.daytime`,
                    defaultMessage: `Warm surface air rises, spreading the same emissions through a deeper layer`,
                  });
        return (0, C.jsx)(l, {
          reserveLines: 2,
          children: (0, C.jsx)(s, { content: i }),
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization, k as default };
//# sourceMappingURL=visualization-6618597b6834.js.map
