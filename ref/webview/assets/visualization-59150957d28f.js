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
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { o as g, u as _ } from "./learning-block-pointer-label-ef1d0378e54b.js";
var v, y;
function b() {
  return (b = e(() => {
    ((v = (e, t, n) =>
      Number.isFinite(e) ? Math.max(t, Math.min(n, Math.round(e))) : t),
      (y = (e) => {
        let t = v(e.stage, 0, 4),
          n = v(e.speed, 0, 2),
          r = [0.62, 1, 1.42][n] ?? 1,
          i = Math.max(0, t - 1) * 108 * r,
          a = Math.min(736, 232 + i);
        return {
          stage: t,
          speed: n,
          plumeStart: 194,
          plumeEnd: a,
          plumeWidth: t === 0 ? 0 : Math.min(54, 11 + t * 6 + i / 42),
          coreEnd: 194 + (a - 194) * 0.66,
          peakOpacity: t === 0 ? 0 : Math.max(0.28, 0.9 - i / 560),
          downgradientWellExposed: t > 0 && a >= 584,
        };
      }));
  }))();
}
var x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (n(),
      a(),
      l(),
      f(),
      _(),
      m(),
      b(),
      (x = i()),
      (S = t({
        source: {
          id: `learningBlock.groundwaterContaminantPlume.source`,
          defaultMessage: `Surface release`,
        },
        upgradient: {
          id: `learningBlock.groundwaterContaminantPlume.upgradientWell`,
          defaultMessage: `Upgradient well`,
        },
        downgradient: {
          id: `learningBlock.groundwaterContaminantPlume.downgradientWell`,
          defaultMessage: `Downgradient well`,
        },
        unaffected: {
          id: `learningBlock.groundwaterContaminantPlume.unaffected`,
          defaultMessage: `Both well screens are unaffected`,
        },
        exposed: {
          id: `learningBlock.groundwaterContaminantPlume.exposed`,
          defaultMessage: `The downgradient well screen is exposed`,
        },
        vadose: {
          id: `learningBlock.groundwaterContaminantPlume.vadose`,
          defaultMessage: `Unsaturated zone`,
        },
        waterTable: {
          id: `learningBlock.groundwaterContaminantPlume.waterTable`,
          defaultMessage: `Water table`,
        },
        aquifer: {
          id: `learningBlock.groundwaterContaminantPlume.aquifer`,
          defaultMessage: `Saturated aquifer`,
        },
        base: {
          id: `learningBlock.groundwaterContaminantPlume.base`,
          defaultMessage: `Lower-permeability base`,
        },
        flow: {
          id: `learningBlock.groundwaterContaminantPlume.flow`,
          defaultMessage: `Flow speed · {speed} →`,
        },
        plume: {
          id: `learningBlock.groundwaterContaminantPlume.plume`,
          defaultMessage: `Dissolved plume`,
        },
        transport: {
          id: `learningBlock.groundwaterContaminantPlume.transport`,
          defaultMessage: `Advection · dispersion`,
        },
        slow: {
          id: `learningBlock.groundwaterContaminantPlume.slow`,
          defaultMessage: `Slow`,
        },
        moderate: {
          id: `learningBlock.groundwaterContaminantPlume.moderate`,
          defaultMessage: `Moderate`,
        },
        fast: {
          id: `learningBlock.groundwaterContaminantPlume.fast`,
          defaultMessage: `Fast`,
        },
        timeAria: {
          id: `learningBlock.groundwaterContaminantPlume.timeAria`,
          defaultMessage: `Elapsed time`,
        },
        speedAria: {
          id: `learningBlock.groundwaterContaminantPlume.speedAria`,
          defaultMessage: `Groundwater flow speed`,
        },
        surfaceTitle: {
          id: `learningBlock.groundwaterContaminantPlume.surfaceTitle`,
          defaultMessage: `Time · surface release`,
        },
        surfaceBody: {
          id: `learningBlock.groundwaterContaminantPlume.surfaceBody`,
          defaultMessage: `Contaminant is above the water table; both wells are unaffected.`,
        },
        entryTitle: {
          id: `learningBlock.groundwaterContaminantPlume.entryTitle`,
          defaultMessage: `Time · aquifer entry`,
        },
        entryBody: {
          id: `learningBlock.groundwaterContaminantPlume.entryBody`,
          defaultMessage: `Contaminant enters groundwater beneath the source.`,
        },
        migrationTitle: {
          id: `learningBlock.groundwaterContaminantPlume.migrationTitle`,
          defaultMessage: `Time · plume migrating`,
        },
        migrationBody: {
          id: `learningBlock.groundwaterContaminantPlume.migrationBody`,
          defaultMessage: `The plume moves downgradient and spreads; the well is not yet exposed.`,
        },
        exposedTitle: {
          id: `learningBlock.groundwaterContaminantPlume.exposedTitle`,
          defaultMessage: `Time · well exposed`,
        },
        exposedBody: {
          id: `learningBlock.groundwaterContaminantPlume.exposedBody`,
          defaultMessage: `The plume intersects the downgradient screen; the other well is unaffected.`,
        },
        sceneAria: {
          id: `learningBlock.groundwaterContaminantPlume.sceneAria`,
          defaultMessage: `Aquifer cross-section at {stage} with {speed} groundwater flow. {status}.`,
        },
      })),
      (C = (e, t, n) => {
        let r = e + (t - e) * 0.56;
        return `M ${e} 174 C ${e + 15} ${174 - n * 0.22}, ${r} ${174 - n}, ${t} ${174 - n * 0.28} C ${t + 7} ${174 - n * 0.08}, ${t + 7} ${174 + n * 0.08}, ${t} ${174 + n * 0.3} C ${r} ${174 + n}, ${e + 15} ${174 + n * 0.22}, ${e} 174 Z`;
      }),
      (w = [
        [116, 154],
        [148, 218],
        [254, 232],
        [332, 146],
        [372, 216],
        [466, 151],
        [495, 228],
        [626, 161],
        [650, 220],
        [706, 184],
      ]),
      (T = ({ presentationMode: e = `standard`, values: t }) => {
        let n = r(),
          i = y(t),
          a = e === `thumbnail`,
          o = [
            n.formatMessage(S.surfaceTitle),
            n.formatMessage(S.entryTitle),
            n.formatMessage(S.migrationTitle),
            n.formatMessage(S.migrationTitle),
            i.downgradientWellExposed
              ? n.formatMessage(S.exposedTitle)
              : n.formatMessage(S.migrationTitle),
          ][i.stage],
          s = [
            n.formatMessage(S.slow),
            n.formatMessage(S.moderate),
            n.formatMessage(S.fast),
          ][i.speed],
          c = i.downgradientWellExposed
            ? n.formatMessage(S.exposed)
            : n.formatMessage(S.unaffected);
        if (a) {
          let e = 40 + ((i.plumeEnd - i.plumeStart) / 542) * 60,
            t = Math.max(5, i.plumeWidth * 0.28);
          return (0, x.jsx)(`div`, {
            "aria-label": n.formatMessage(S.sceneAria, {
              stage: o,
              speed: s,
              status: c,
            }),
            className: `text-token-text-primary h-full w-full`,
            role: `img`,
            children: (0, x.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              preserveAspectRatio: `xMidYMid slice`,
              viewBox: `0 0 120 100`,
              children: [
                (0, x.jsx)(`path`, {
                  d: `M 0 30 C 25 27, 39 32, 60 35 S 99 35, 120 40 L 120 100 L 0 100 Z`,
                  fill: `var(--learning-block-color-secondary)`,
                  opacity: `0.16`,
                }),
                (0, x.jsx)(`path`, {
                  d: `M 0 42 C 28 40, 41 45, 61 48 S 95 48, 120 53`,
                  fill: `none`,
                  stroke: `var(--learning-block-color-secondary)`,
                  strokeDasharray: `5 4`,
                  strokeWidth: `2`,
                }),
                (0, x.jsx)(`path`, {
                  d: `M 0 30 C 25 27, 39 32, 60 35 S 99 35, 120 40`,
                  fill: `none`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: `1.5`,
                }),
                (0, x.jsx)(`rect`, {
                  fill: `var(--learning-block-color-primary)`,
                  height: `13`,
                  rx: `2`,
                  width: `18`,
                  x: `25`,
                  y: `17`,
                }),
                (0, x.jsx)(`path`, {
                  d: `M 34 30 C 30 39, 38 42, 34 53 C 32 58, 35 60, 35 63`,
                  fill: `none`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeLinecap: `round`,
                  strokeWidth: `3`,
                }),
                i.stage > 0
                  ? (0, x.jsxs)(x.Fragment, {
                      children: [
                        (0, x.jsx)(`path`, {
                          d: `M 35 63 C 42 ${63 - t}, ${e - 8} ${63 - t}, ${e} 63 C ${e - 8} ${63 + t}, 42 ${63 + t}, 35 63 Z`,
                          fill: `var(--learning-block-color-primary)`,
                          opacity: `0.3`,
                        }),
                        (0, x.jsx)(`path`, {
                          d: `M 36 63 C 41 ${63 - t * 0.48}, ${e - 12} ${63 - t * 0.48}, ${e - 7} 63 C ${e - 12} ${63 + t * 0.48}, 41 ${63 + t * 0.48}, 36 63 Z`,
                          fill: `var(--learning-block-color-primary)`,
                          opacity: i.peakOpacity,
                        }),
                      ],
                    })
                  : null,
                (0, x.jsx)(`path`, {
                  d: `M 93 31 L 93 83`,
                  fill: `none`,
                  stroke: i.downgradientWellExposed
                    ? `var(--learning-block-accent)`
                    : `var(--text-secondary)`,
                  strokeWidth: `4`,
                }),
                [65, 71, 77, 83].map((e) =>
                  (0, x.jsx)(
                    `path`,
                    {
                      d: `M 89 ${e} L 97 ${e}`,
                      stroke: i.downgradientWellExposed
                        ? `var(--learning-block-accent)`
                        : `var(--learning-block-color-secondary)`,
                      strokeWidth: `1.5`,
                    },
                    e,
                  ),
                ),
                (0, x.jsx)(h, {
                  color: `var(--learning-block-color-secondary)`,
                  from: { x: 17, y: 89 },
                  strokeWidth: 2.5,
                  to: { x: 56, y: 89 },
                  variant: `roundedArrowAccent`,
                }),
                (0, x.jsx)(h, {
                  color: `var(--learning-block-color-secondary)`,
                  from: { x: 66, y: 89 },
                  strokeWidth: 2.5,
                  to: { x: 106, y: 89 },
                  variant: `roundedArrowAccent`,
                }),
              ],
            }),
          });
        }
        let l = 54 + i.speed * 34,
          u =
            i.stage === 1
              ? n.formatMessage(S.plume)
              : n.formatMessage(S.transport);
        return (0, x.jsx)(`div`, {
          "aria-label": n.formatMessage(S.sceneAria, {
            stage: o,
            speed: s,
            status: c,
          }),
          className: `text-token-text-primary relative w-full`,
          "data-learning-block-wide-width": `46rem`,
          "data-groundwater-contaminant-plume-visualization": !0,
          role: `img`,
          style: { height: 270 },
          children: (0, x.jsxs)(`div`, {
            className: `relative h-full w-full px-6 py-6`,
            children: [
              (0, x.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute`,
                preserveAspectRatio: `none`,
                style: {
                  height: `calc(100% - 48px)`,
                  left: 24,
                  top: 24,
                  width: `calc(100% - 48px)`,
                },
                viewBox: `0 0 760 300`,
                children: [
                  (0, x.jsx)(`path`, {
                    d: `M 0 100 C 143 96, 280 109, 416 116 S 632 114, 760 126 L 760 142 C 562 133, 303 126, 0 128 Z`,
                    fill: `var(--learning-block-accent-surface)`,
                    opacity: `0.52`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 0 128 C 145 127, 284 132, 422 140 S 644 140, 760 146 L 760 272 L 0 262 Z`,
                    fill: `var(--learning-block-color-secondary)`,
                    opacity: `0.13`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 0 262 L 760 272 L 760 300 L 0 300 Z`,
                    fill: `var(--learning-block-color-companion)`,
                    opacity: `0.18`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 0 100 C 143 96, 280 109, 416 116 S 632 114, 760 126`,
                    fill: `none`,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: `2`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 0 128 C 145 127, 284 132, 422 140 S 644 140, 760 146`,
                    fill: `none`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeDasharray: `9 7`,
                    strokeWidth: `2`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 0 262 L 760 272`,
                    fill: `none`,
                    stroke: `var(--text-tertiary)`,
                    strokeWidth: `1.5`,
                  }),
                  w.map(([e, t], n) =>
                    (0, x.jsxs)(
                      `g`,
                      {
                        opacity: `0.34`,
                        children: [
                          (0, x.jsx)(`circle`, {
                            cx: e,
                            cy: t,
                            fill: `none`,
                            r: n % 3 == 0 ? 3 : 2.2,
                            stroke: `var(--learning-block-color-secondary)`,
                            strokeWidth: `1.3`,
                          }),
                          (0, x.jsx)(`path`, {
                            d: `M ${e + 6} ${t + 2} L ${e + 11} ${t - 1}`,
                            stroke: `var(--learning-block-color-secondary)`,
                            strokeLinecap: `round`,
                            strokeWidth: `1.2`,
                          }),
                        ],
                      },
                      `${e}-${t}`,
                    ),
                  ),
                  (0, x.jsx)(`rect`, {
                    fill: `var(--learning-block-color-primary)`,
                    height: `26`,
                    opacity: `0.9`,
                    rx: `4`,
                    width: `40`,
                    x: `178`,
                    y: `70`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 184 80 L 212 80 M 184 87 L 212 87`,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: `1.6`,
                  }),
                  i.stage === 0
                    ? (0, x.jsx)(`path`, {
                        d: `M 168 100 C 184 94, 212 95, 227 101 C 215 107, 179 107, 168 100 Z`,
                        fill: `var(--learning-block-color-primary)`,
                        opacity: `0.72`,
                      })
                    : (0, x.jsxs)(x.Fragment, {
                        children: [
                          (0, x.jsx)(`path`, {
                            d: `M 199 97 C 188 111, 208 116, 198 130 C 191 140, 205 151, 198 174`,
                            fill: `none`,
                            opacity: `0.78`,
                            stroke: `var(--learning-block-color-primary)`,
                            strokeLinecap: `round`,
                            strokeWidth: `6`,
                          }),
                          (0, x.jsx)(`path`, {
                            d: C(i.plumeStart, i.plumeEnd, i.plumeWidth),
                            fill: `var(--learning-block-color-primary)`,
                            opacity: Math.max(0.16, i.peakOpacity * 0.28),
                          }),
                          (0, x.jsx)(`path`, {
                            d: C(i.plumeStart, i.coreEnd, i.plumeWidth * 0.6),
                            fill: `var(--learning-block-color-primary)`,
                            opacity: Math.max(0.22, i.peakOpacity * 0.65),
                          }),
                          (0, x.jsx)(`path`, {
                            d: C(
                              i.plumeStart,
                              i.plumeStart + (i.coreEnd - i.plumeStart) * 0.73,
                              i.plumeWidth * 0.28,
                            ),
                            fill: `var(--learning-block-color-primary)`,
                            opacity: i.peakOpacity,
                          }),
                        ],
                      }),
                  [84, 584].map((e, t) => {
                    let n = t === 1 && i.downgradientWellExposed;
                    return (0, x.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, x.jsx)(`path`, {
                            d: `M ${e - 12} 99 L ${e - 12} 80 L ${e + 12} 80 L ${e + 12} 99 Z`,
                            fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            stroke: n
                              ? `var(--learning-block-accent)`
                              : `var(--text-secondary)`,
                            strokeWidth: `2`,
                          }),
                          (0, x.jsx)(`path`, {
                            d: `M ${e} 99 L ${e} 231`,
                            fill: `none`,
                            stroke: n
                              ? `var(--learning-block-accent)`
                              : `var(--text-secondary)`,
                            strokeWidth: `8`,
                          }),
                          (0, x.jsx)(`path`, {
                            d: `M ${e} 102 L ${e} 230`,
                            fill: `none`,
                            stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            strokeWidth: `3.5`,
                          }),
                          [184, 193, 202, 211, 220].map((t) =>
                            (0, x.jsx)(
                              `path`,
                              {
                                d: `M ${e - 6} ${t} L ${e + 6} ${t}`,
                                stroke: n
                                  ? `var(--learning-block-accent)`
                                  : `var(--learning-block-color-secondary)`,
                                strokeWidth: `2`,
                              },
                              t,
                            ),
                          ),
                          n
                            ? (0, x.jsx)(`circle`, {
                                cx: e,
                                cy: `202`,
                                fill: `none`,
                                opacity: `0.72`,
                                r: `18`,
                                stroke: `var(--learning-block-accent)`,
                                strokeWidth: `3`,
                              })
                            : null,
                        ],
                      },
                      e,
                    );
                  }),
                  [46, 292, 530].map((e) =>
                    (0, x.jsx)(
                      h,
                      {
                        color: `var(--learning-block-color-secondary)`,
                        from: { x: e, y: 239 },
                        opacity: 0.92,
                        strokeWidth: 2.5,
                        to: { x: e + l, y: 240 },
                        variant: `roundedArrowAccent`,
                      },
                      e,
                    ),
                  ),
                  i.stage >= 2
                    ? (0, x.jsxs)(x.Fragment, {
                        children: [
                          (0, x.jsx)(h, {
                            color: `var(--learning-block-color-primary)`,
                            from: { x: i.plumeStart + 34, y: 170 },
                            opacity: 0.9,
                            strokeWidth: 2.2,
                            to: { x: Math.min(i.coreEnd - 10, 518), y: 170 },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, x.jsx)(h, {
                            color: `var(--learning-block-color-primary)`,
                            from: { x: i.plumeEnd - 16, y: 169 },
                            opacity: 0.84,
                            strokeWidth: 1.8,
                            to: {
                              x: i.plumeEnd - 16,
                              y: 169 - i.plumeWidth * 0.55,
                            },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, x.jsx)(h, {
                            color: `var(--learning-block-color-primary)`,
                            from: { x: i.plumeEnd - 16, y: 179 },
                            opacity: 0.84,
                            strokeWidth: 1.8,
                            to: {
                              x: i.plumeEnd - 16,
                              y: 179 + i.plumeWidth * 0.55,
                            },
                            variant: `roundedArrowAccent`,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
              (0, x.jsxs)(`div`, {
                className: `text-token-text-primary absolute inset-x-6 top-6 text-xs font-semibold`,
                children: [
                  (0, x.jsx)(`span`, {
                    className: `absolute whitespace-nowrap`,
                    style: { left: `26%`, transform: `translateX(-50%)` },
                    children: n.formatMessage(S.source),
                  }),
                  i.stage > 0
                    ? (0, x.jsx)(`span`, {
                        className: `absolute right-0 whitespace-nowrap`,
                        children: u,
                      })
                    : null,
                ],
              }),
              (0, x.jsxs)(`div`, {
                className: `text-token-text-primary absolute inset-x-6 top-11 grid grid-cols-2 gap-x-6 text-xs font-semibold`,
                children: [
                  (0, x.jsx)(`span`, {
                    className: `text-left`,
                    children: n.formatMessage(S.upgradient),
                  }),
                  (0, x.jsx)(`span`, {
                    className: `text-right`,
                    children: n.formatMessage(S.downgradient),
                  }),
                ],
              }),
              (0, x.jsx)(g, {
                bodyHeight: 22,
                className: `absolute left-6`,
                contentClassName: `text-xs text-token-text-secondary`,
                fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                paddingX: 8,
                pointerHeight: 0,
                pointerSide: `bottom`,
                style: { top: `38%` },
                children: n.formatMessage(S.vadose),
              }),
              (0, x.jsx)(g, {
                className: `absolute right-6`,
                contentClassName: `text-xs text-token-text-secondary`,
                fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                pointerSide: `bottom`,
                style: { top: `33%` },
                children: n.formatMessage(S.waterTable),
              }),
              (0, x.jsx)(g, {
                bodyHeight: 22,
                className: `absolute left-6`,
                contentClassName: `text-xs text-token-text-secondary`,
                fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                paddingX: 8,
                pointerHeight: 0,
                pointerSide: `bottom`,
                style: { top: `72%` },
                children: n.formatMessage(S.aquifer),
              }),
              (0, x.jsx)(g, {
                bodyHeight: 22,
                className: `absolute right-6 bottom-9`,
                contentClassName: `text-xs font-semibold text-token-text-secondary`,
                fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                paddingX: 8,
                pointerHeight: 0,
                pointerSide: `bottom`,
                children: n.formatMessage(S.flow, { speed: s }),
              }),
              (0, x.jsx)(`span`, {
                className: `text-token-text-secondary absolute inset-x-6 bottom-6 text-xs`,
                children: n.formatMessage(S.base),
              }),
            ],
          }),
        });
      }),
      (E = ({ setValues: e, values: t }) => {
        let n = r(),
          i = y(t),
          a = [
            n.formatMessage(S.surfaceTitle),
            n.formatMessage(S.entryTitle),
            n.formatMessage(S.migrationTitle),
            n.formatMessage(S.migrationTitle),
            i.downgradientWellExposed
              ? n.formatMessage(S.exposedTitle)
              : n.formatMessage(S.migrationTitle),
          ],
          o = u([
            { value: 0, label: n.formatMessage(S.slow) },
            { value: 1, label: n.formatMessage(S.moderate) },
            { value: 2, label: n.formatMessage(S.fast) },
          ]);
        return (0, x.jsx)(s, {
          children: (0, x.jsx)(p, {
            inputs: [
              d(`stage`, { max: 4, min: 0, step: 1 }, t, e, {
                ariaLabel: n.formatMessage(S.timeAria),
                ariaValueText: a[i.stage],
                showValueInput: !1,
                sliderStyle: `stepped`,
                value: i.stage,
                variable: ``,
              }),
              d(`speed`, { max: 2, min: 0, step: 1 }, t, e, {
                ariaLabel: n.formatMessage(S.speedAria),
                options: o,
                value: i.speed,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let t = r(),
          n = y(e),
          i =
            n.stage === 0
              ? S.surfaceTitle
              : n.stage === 1
                ? S.entryTitle
                : n.downgradientWellExposed
                  ? S.exposedTitle
                  : S.migrationTitle,
          a =
            n.stage === 0
              ? S.surfaceBody
              : n.stage === 1
                ? S.entryBody
                : n.downgradientWellExposed
                  ? S.exposedBody
                  : S.migrationBody;
        return (0, x.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, x.jsx)(o, { content: t.formatMessage(i), variant: `title` }),
            (0, x.jsx)(o, { content: t.formatMessage(a) }),
          ],
        });
      }));
  }))();
}
O();
export { D as Caption, E as Controls, T as Visualization };
//# sourceMappingURL=visualization-59150957d28f.js.map
