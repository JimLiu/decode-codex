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
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
import { n as g, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-cfc-aerosol-source-v1@3x-8df99125c84a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-cloud-v1@3x-09d36ce44846.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(
        `image-icon-planet-earth-v1@3x-43f2c0e8113d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(`image-icon-sun-v1@3x-bfa85d5b80ee.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    (x(),
      C(),
      T(),
      D(),
      (O = {
        cfcAerosolSource: { colorMode: `semantic`, source: b },
        cloud: { colorMode: `semantic`, source: S },
        earth: { colorMode: `semantic`, source: w },
        sun: { colorMode: `semantic`, source: E },
      }));
  }))();
}
var A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((A = `_visualizationHeader_26suq_1`),
      (j = `_sun_26suq_5`),
      (M = `_source_26suq_14`),
      (N = `_surfaceLabel_26suq_23`),
      (P = { visualizationHeader: A, sun: j, source: M, surfaceLabel: N }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (n(),
      a(),
      l(),
      f(),
      g(),
      m(),
      v(),
      k(),
      F(),
      (I = i()),
      (L = `M 0 199 Q 320 174 640 199 L 640 247 H 0 Z`),
      (R = t({
        returningSun: {
          id: `learningBlock.stratosphericOzone.returningSun`,
          defaultMessage: `Returning sunlight · UV-B`,
        },
        incomingUv: {
          id: `learningBlock.stratosphericOzone.incomingUv`,
          defaultMessage: `Incoming UV-B`,
        },
        polarCycleTop: {
          id: `learningBlock.stratosphericOzone.polarCycleTop`,
          defaultMessage: `ClO pairs in sunlight`,
        },
        cycleTop: {
          id: `learningBlock.stratosphericOzone.cycleTop`,
          defaultMessage: `Ozone → oxygen`,
        },
      })),
      (z = (e, t, n, r) =>
        Math.max(n, Math.min(r, Math.round(Number.isFinite(e) ? e : t)))),
      (B = (e) => ({
        stage: z(e.stage, 0, 0, 3),
        antarctic: z(e.condition, 0, 0, 1) === 1,
      })),
      (V = ({ x: e, y: t }) =>
        (0, I.jsx)(_, {
          asset: O.cloud,
          height: 28,
          width: 42,
          x: e - 21,
          y: t - 14,
        })),
      (H = ({ stage: e, antarctic: t }) => {
        let n = e >= 2,
          r = e === 3,
          i = n ? (t ? 7 : 11) : 17,
          a = 45 + (17 - i) / 2,
          o = [49, 70, 91],
          s = r ? (t ? o : o.slice(1)) : [];
        return (0, I.jsxs)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 140 120`,
          preserveAspectRatio: `xMidYMid meet`,
          className: `h-full w-full`,
          children: [
            (0, I.jsx)(`rect`, {
              x: 5,
              y: 7,
              width: 130,
              height: 100,
              rx: 17,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--bg-primary))`,
            }),
            o.map((e) =>
              (0, I.jsx)(
                y,
                {
                  anchor: { x: e + 8, y: 14 },
                  toward: { x: e, y: 43 },
                  size: 1,
                  minLength: 28,
                  maxLength: 28,
                  strokeWidth: 2.5,
                  color: `var(--learning-block-accent)`,
                },
                `thumbnail-in-${e}`,
              ),
            ),
            (0, I.jsx)(`rect`, {
              x: 17,
              y: a,
              width: 106,
              height: i,
              rx: i / 2,
              fill: `var(--learning-block-color-primary)`,
              opacity: n ? (t ? 0.62 : 0.78) : 0.92,
            }),
            s.map((e) =>
              (0, I.jsx)(
                y,
                {
                  anchor: { x: e, y: 66 },
                  toward: { x: e, y: 99 },
                  size: 1,
                  minLength: 33,
                  maxLength: 33,
                  strokeWidth: 2.8,
                  color: `var(--learning-block-accent)`,
                },
                `thumbnail-out-${e}`,
              ),
            ),
            (0, I.jsx)(`path`, {
              d: `M 7 108 Q 70 97 133 108`,
              fill: `none`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 4,
              strokeLinecap: `round`,
            }),
          ],
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        let n = r(),
          { stage: i, antarctic: a } = B(e),
          o = t === `thumbnail`,
          s = i >= 2,
          c = i === 3,
          l = s ? (a ? 9 : 16) : 28,
          u = 78 + (28 - l) / 2,
          d = [455, 503, 551, 599],
          f = c ? (a ? d : d.slice(1)) : [],
          p = [
            n.formatMessage({
              id: `learningBlock.stratosphericOzone.stepEmissionAria`,
              defaultMessage: `emission and upward transport`,
            }),
            n.formatMessage({
              id: `learningBlock.stratosphericOzone.stepActivationAria`,
              defaultMessage: `UV activation`,
            }),
            n.formatMessage({
              id: `learningBlock.stratosphericOzone.stepDestructionAria`,
              defaultMessage: `catalytic destruction`,
            }),
            n.formatMessage({
              id: `learningBlock.stratosphericOzone.stepUvAria`,
              defaultMessage: `increased surface UV-B`,
            }),
          ][i],
          m = n.formatMessage(
            {
              id: `learningBlock.stratosphericOzone.visualAria`,
              defaultMessage: `Atmospheric cross-section showing {condition}. Current step: {step}. The ozone layer is {layer}, and {uv} UV-B reaches the surface.`,
            },
            {
              condition: a
                ? n.formatMessage({
                    id: `learningBlock.stratosphericOzone.conditionAntarcticAria`,
                    defaultMessage: `cold, isolated Antarctic spring air with polar stratospheric clouds`,
                  })
                : n.formatMessage({
                    id: `learningBlock.stratosphericOzone.conditionTypicalAria`,
                    defaultMessage: `typical stratospheric conditions`,
                  }),
              step: p,
              layer: s
                ? n.formatMessage({
                    id: `learningBlock.stratosphericOzone.layerThinnedAria`,
                    defaultMessage: `thinned, not missing`,
                  })
                : n.formatMessage({
                    id: `learningBlock.stratosphericOzone.layerProtectiveAria`,
                    defaultMessage: `protective and comparatively thick`,
                  }),
              uv: c
                ? n.formatMessage({
                    id: `learningBlock.stratosphericOzone.uvMoreAria`,
                    defaultMessage: `more`,
                  })
                : n.formatMessage({
                    id: `learningBlock.stratosphericOzone.uvLittleAria`,
                    defaultMessage: `little`,
                  }),
            },
          );
        return o
          ? (0, I.jsx)(`div`, {
              role: `img`,
              "aria-label": m,
              className: `text-token-text-primary mx-auto h-full w-full`,
              children: (0, I.jsx)(H, { stage: i, antarctic: a }),
            })
          : (0, I.jsx)(`div`, {
              role: `img`,
              "aria-label": m,
              "data-learning-block-wide-width": `46rem`,
              className: `text-token-text-primary flex min-h-0 w-full min-w-0 items-center justify-center px-6 pb-6`,
              style: { height: 246 },
              children: (0, I.jsxs)(`div`, {
                className: `relative h-full min-h-0 w-full max-w-[760px]`,
                children: [
                  (0, I.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    viewBox: `0 0 640 247`,
                    preserveAspectRatio: `none`,
                    className: `absolute inset-0 h-full w-full`,
                    children: [
                      (0, I.jsx)(`defs`, {
                        children: (0, I.jsx)(`clipPath`, {
                          id: `stratospheric-ozone-depletion-earth-surface`,
                          children: (0, I.jsx)(`path`, { d: L }),
                        }),
                      }),
                      (0, I.jsx)(`rect`, {
                        x: 0,
                        y: 15,
                        width: 640,
                        height: 197,
                        rx: 18,
                        fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--bg-primary))`,
                      }),
                      (0, I.jsx)(`path`, {
                        d: `M 0 157 C 155 153, 448 160, 640 155`,
                        fill: `none`,
                        stroke: `var(--learning-block-color-secondary)`,
                        strokeWidth: 1.25,
                        strokeDasharray: `5 6`,
                        opacity: 0.36,
                      }),
                      a
                        ? (0, I.jsxs)(I.Fragment, {
                            children: [
                              (0, I.jsx)(`path`, {
                                d: `M 27 34 C 13 62, 12 129, 29 147 M 382 34 C 398 62, 398 130, 380 147`,
                                fill: `none`,
                                stroke: `var(--learning-block-color-companion)`,
                                strokeWidth: 2,
                                strokeDasharray: `6 5`,
                              }),
                              (0, I.jsx)(V, { x: 104, y: 51 }),
                              (0, I.jsx)(V, { x: 171, y: 45 }),
                              (0, I.jsx)(V, { x: 339, y: 49 }),
                            ],
                          })
                        : null,
                      d.map((e) =>
                        (0, I.jsx)(
                          y,
                          {
                            anchor: { x: e + 19, y: 35 },
                            toward: { x: e, y: 77 },
                            size: 1,
                            minLength: 45,
                            maxLength: 45,
                            strokeWidth: 2.4,
                            color: `var(--learning-block-accent)`,
                          },
                          `incident-${e}`,
                        ),
                      ),
                      (0, I.jsx)(`rect`, {
                        x: 28,
                        y: u,
                        width: 584,
                        height: l,
                        rx: l / 2,
                        fill: `var(--learning-block-color-primary)`,
                        opacity: s ? (a ? 0.6 : 0.78) : 0.92,
                      }),
                      s
                        ? (0, I.jsx)(`g`, {
                            fill: `var(--learning-block-color-primary)`,
                            children: [70, 121, 175, 230, 285, 340, 395].map(
                              (e, t) =>
                                (0, I.jsx)(
                                  `circle`,
                                  {
                                    cx: e,
                                    cy: 92 + (t % 2 == 0 ? -3 : 4),
                                    r: a ? 1.8 : 2.5,
                                    opacity: a ? 0.56 : 0.75,
                                  },
                                  e,
                                ),
                            ),
                          })
                        : null,
                      f.map((e) =>
                        (0, I.jsx)(
                          y,
                          {
                            anchor: { x: e, y: 111 },
                            toward: { x: e, y: 201 },
                            size: 1,
                            minLength: 90,
                            maxLength: 90,
                            strokeWidth: 2.8,
                            color: `var(--learning-block-accent)`,
                          },
                          `transmitted-${e}`,
                        ),
                      ),
                      (0, I.jsx)(`path`, {
                        d: L,
                        fill: `color-mix(in srgb, var(--learning-block-color-companion) 14%, var(--bg-primary))`,
                      }),
                      (0, I.jsx)(`g`, {
                        clipPath: `url(#stratospheric-ozone-depletion-earth-surface)`,
                        children: (0, I.jsx)(_, {
                          asset: O.earth,
                          height: 960,
                          width: 960,
                          x: -160,
                          y: -390,
                        }),
                      }),
                      (0, I.jsx)(`path`, {
                        d: L,
                        fill: `none`,
                        stroke: `var(--learning-block-color-companion)`,
                        strokeWidth: 1.5,
                      }),
                      (0, I.jsx)(h, {
                        path: `M 79 158 C 83 151, 95 156, 103 149 C 113 142, 111 137, 123 129`,
                        endTangent: {
                          from: { x: 112, y: 140 },
                          to: { x: 123, y: 129 },
                        },
                        variant: `roundedArrowAccent`,
                        color: `var(--learning-block-color-secondary)`,
                        strokeWidth: i === 0 ? 3.5 : 2.2,
                        opacity: i === 0 ? 1 : 0.64,
                        dashArray: i === 0 ? void 0 : `5 5`,
                      }),
                      (0, I.jsx)(`circle`, {
                        cx: 130,
                        cy: 136,
                        r: 10,
                        fill: `color-mix(in srgb, var(--learning-block-color-secondary) 18%, var(--bg-primary))`,
                        stroke: `var(--learning-block-color-secondary)`,
                        strokeWidth: 2,
                      }),
                      (0, I.jsx)(`circle`, {
                        cx: 142,
                        cy: 130,
                        r: 5,
                        fill: `var(--learning-block-color-secondary)`,
                      }),
                      i === 1
                        ? (0, I.jsxs)(I.Fragment, {
                            children: [
                              (0, I.jsx)(y, {
                                anchor: { x: 201, y: 108 },
                                toward: { x: 157, y: 132 },
                                size: 1,
                                minLength: 47,
                                maxLength: 47,
                                strokeWidth: 3,
                                color: `var(--learning-block-accent)`,
                              }),
                              (0, I.jsx)(`circle`, {
                                cx: 169,
                                cy: 143,
                                r: 9,
                                fill: `var(--learning-block-accent-surface)`,
                                stroke: `var(--learning-block-accent)`,
                                strokeWidth: 2,
                              }),
                            ],
                          })
                        : null,
                      s
                        ? (0, I.jsxs)(I.Fragment, {
                            children: [
                              (0, I.jsx)(h, {
                                path: `M 353 138 C 363 167, 354 194, 319 195`,
                                endTangent: {
                                  from: { x: 336, y: 195 },
                                  to: { x: 319, y: 195 },
                                },
                                variant: `roundedArrowAccent`,
                                color: `var(--learning-block-accent)`,
                                strokeWidth: 2.6,
                              }),
                              (0, I.jsx)(h, {
                                path: `M 182 194 C 151 192, 145 166, 161 138`,
                                endTangent: {
                                  from: { x: 153, y: 154 },
                                  to: { x: 161, y: 138 },
                                },
                                variant: `roundedArrowAccent`,
                                color: `var(--learning-block-accent)`,
                                strokeWidth: 2.6,
                              }),
                              [0, 1, 2].map((e) =>
                                (0, I.jsx)(
                                  `circle`,
                                  {
                                    cx: 173 + e * 8,
                                    cy: 132 + (e % 2) * 6,
                                    r: 4,
                                    fill: `var(--learning-block-color-primary)`,
                                  },
                                  `ozone-${e}`,
                                ),
                              ),
                              [0, 1].map((e) =>
                                (0, I.jsx)(
                                  `circle`,
                                  {
                                    cx: 327 + e * 9,
                                    cy: 133 + (e % 2) * 6,
                                    r: 4,
                                    fill: `var(--learning-block-color-companion)`,
                                  },
                                  `oxygen-${e}`,
                                ),
                              ),
                            ],
                          })
                        : null,
                    ],
                  }),
                  (0, I.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    className: P.sun,
                    preserveAspectRatio: `xMidYMid meet`,
                    viewBox: `0 0 46 46`,
                    children: (0, I.jsx)(_, {
                      asset: O.sun,
                      height: 46,
                      width: 46,
                    }),
                  }),
                  (0, I.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    className: P.source,
                    preserveAspectRatio: `xMidYMid meet`,
                    viewBox: `0 0 42 52`,
                    children: (0, I.jsx)(_, {
                      asset: O.cfcAerosolSource,
                      height: 52,
                      width: 42,
                    }),
                  }),
                  (0, I.jsxs)(`div`, {
                    className: `${P.visualizationHeader} pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 text-xs leading-tight`,
                    children: [
                      (0, I.jsx)(`span`, {
                        className: `text-token-text-secondary min-w-0`,
                        children: n.formatMessage({
                          id: `learningBlock.stratosphericOzone.stratosphere`,
                          defaultMessage: `Stratosphere`,
                        }),
                      }),
                      (0, I.jsx)(`span`, {
                        className: `text-right font-semibold`,
                        style: { maxWidth: `55%` },
                        children: n.formatMessage(
                          a ? R.returningSun : R.incomingUv,
                        ),
                      }),
                    ],
                  }),
                  a
                    ? (0, I.jsx)(`span`, {
                        className: `text-token-text-secondary pointer-events-none absolute text-center text-xs leading-tight`,
                        style: { left: `18%`, top: `17%`, maxWidth: `48%` },
                        children: n.formatMessage({
                          id: `learningBlock.stratosphericOzone.polar`,
                          defaultMessage: `Cold vortex + PSCs`,
                        }),
                      })
                    : null,
                  (0, I.jsx)(`span`, {
                    className: `pointer-events-none absolute text-xs leading-tight font-semibold`,
                    style: { left: `5%`, top: `29%`, maxWidth: `59%` },
                    children: s
                      ? n.formatMessage({
                          id: `learningBlock.stratosphericOzone.thinnedLayer`,
                          defaultMessage: `Thinned ozone layer`,
                        })
                      : n.formatMessage({
                          id: `learningBlock.stratosphericOzone.ozoneLayer`,
                          defaultMessage: `Ozone layer`,
                        }),
                  }),
                  i === 0
                    ? (0, I.jsx)(`span`, {
                        className: `text-token-text-secondary pointer-events-none absolute text-xs leading-tight`,
                        style: { left: `3%`, top: `68%`, maxWidth: `28%` },
                        children: n.formatMessage({
                          id: `learningBlock.stratosphericOzone.troposphere`,
                          defaultMessage: `Troposphere`,
                        }),
                      })
                    : null,
                  i === 1
                    ? (0, I.jsx)(`span`, {
                        className: `pointer-events-none absolute text-xs leading-tight font-semibold`,
                        style: { left: `28%`, top: `53%`, maxWidth: `42%` },
                        children: n.formatMessage({
                          id: `learningBlock.stratosphericOzone.reactive`,
                          defaultMessage: `UV releases Cl / Br`,
                        }),
                      })
                    : null,
                  s
                    ? (0, I.jsxs)(`div`, {
                        className: `pointer-events-none absolute flex flex-col items-center gap-1 text-center text-xs leading-tight font-semibold`,
                        style: { left: `25%`, top: `58%`, width: `38%` },
                        children: [
                          (0, I.jsx)(`span`, {
                            children: n.formatMessage(
                              a ? R.polarCycleTop : R.cycleTop,
                            ),
                          }),
                          (0, I.jsx)(`span`, {
                            children: n.formatMessage({
                              id: `learningBlock.stratosphericOzone.cycleBottom`,
                              defaultMessage: `Cl returns`,
                            }),
                          }),
                        ],
                      })
                    : null,
                  (0, I.jsxs)(`div`, {
                    className: `pointer-events-none absolute bottom-2 flex items-end justify-between gap-2 text-xs leading-tight`,
                    style: { left: `4%`, right: `4%` },
                    children: [
                      (0, I.jsx)(`span`, {
                        className: `${P.surfaceLabel} font-semibold`,
                        style: { maxWidth: `44%` },
                        children: n.formatMessage({
                          id: `learningBlock.stratosphericOzone.source`,
                          defaultMessage: `CFCs / halons`,
                        }),
                      }),
                      (0, I.jsx)(`span`, {
                        className: `${P.surfaceLabel} text-right`,
                        style: { maxWidth: `52%` },
                        children: n.formatMessage({
                          id: `learningBlock.stratosphericOzone.surface`,
                          defaultMessage: `Earth's surface`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (W = ({ values: e, setValues: t }) => {
        let n = r(),
          { stage: i, antarctic: a } = B(e),
          o = u([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlock.stratosphericOzone.typicalShort`,
                defaultMessage: `Typical`,
              }),
              ariaLabel: n.formatMessage({
                id: `learningBlock.stratosphericOzone.typical`,
                defaultMessage: `Typical stratosphere`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlock.stratosphericOzone.antarctic`,
                defaultMessage: `Antarctic spring`,
              }),
            },
          ]),
          c = [
            n.formatMessage({
              id: `learningBlock.stratosphericOzone.stepEmission`,
              defaultMessage: `Emission and transport`,
            }),
            n.formatMessage({
              id: `learningBlock.stratosphericOzone.stepActivation`,
              defaultMessage: `UV activation`,
            }),
            n.formatMessage({
              id: `learningBlock.stratosphericOzone.stepDestruction`,
              defaultMessage: `Catalytic destruction`,
            }),
            n.formatMessage({
              id: `learningBlock.stratosphericOzone.stepUv`,
              defaultMessage: `Increased UV-B`,
            }),
          ];
        return (0, I.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.stratosphericOzone.controlHelp`,
            defaultMessage: `Use the process slider to follow ozone depletion and the condition selector to compare typical and Antarctic spring conditions.`,
          }),
          children: (0, I.jsx)(`div`, {
            children: (0, I.jsx)(p, {
              inputs: [
                d(`stage`, { min: 0, max: 3, step: 1 }, e, t, {
                  value: i,
                  variable: ``,
                  showValueInput: !1,
                  sliderStyle: `stepped`,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.stratosphericOzone.processAria`,
                    defaultMessage: `Ozone-depletion process`,
                  }),
                  ariaValueText: c[i],
                }),
                d(`condition`, { min: 0, max: 1, step: 1 }, e, t, {
                  value: +!!a,
                  variable: ``,
                  options: o,
                  optionLabelFormat: `text`,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.stratosphericOzone.conditionAria`,
                    defaultMessage: `Stratospheric conditions`,
                  }),
                }),
              ],
            }),
          }),
        });
      }),
      (G = ({ values: e }) => {
        let t = r(),
          { stage: n, antarctic: i } = B(e),
          a = [
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionEmissionTitle`,
              defaultMessage: `Emission and transport`,
            }),
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionActivationTitle`,
              defaultMessage: `UV activation`,
            }),
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionDestructionTitle`,
              defaultMessage: `Catalytic destruction`,
            }),
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionUvTitle`,
              defaultMessage: `Increased UV-B`,
            }),
          ],
          s = [
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionEmissionTypical`,
              defaultMessage: `Long-lived CFCs and halons rise through the lower atmosphere toward protective ozone.`,
            }),
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionActivationTypical`,
              defaultMessage: `UV breaks stable source gases, releasing reactive chlorine or bromine near ozone.`,
            }),
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionDestructionTypical`,
              defaultMessage: `Chlorine converts ozone, returns, and repeats the cycle.`,
            }),
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionUvTypical`,
              defaultMessage: `The thinner layer absorbs less UV-B, so more reaches Earth's surface.`,
            }),
          ],
          l = [
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionEmissionPolar`,
              defaultMessage: `Globally mixed source gases reach cold, isolated Antarctic air.`,
            }),
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionActivationPolar`,
              defaultMessage: `Polar clouds activate stored chlorine; returning sunlight releases reactive halogens.`,
            }),
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionDestructionPolar`,
              defaultMessage: `Sunlit ClO pairs regenerate chlorine and rapidly thin Antarctic ozone.`,
            }),
            t.formatMessage({
              id: `learningBlock.stratosphericOzone.captionUvPolar`,
              defaultMessage: `Severe seasonal thinning lets far more UV-B reach Earth's surface; the layer is not missing.`,
            }),
          ],
          u = i
            ? String.raw`\begin{aligned}2(\mathrm{Cl+O_3}&\rightarrow\mathrm{ClO+O_2})\\[-2pt]\mathrm{2ClO}+h\nu&\rightarrow\mathrm{2Cl+O_2}\end{aligned}`
            : String.raw`\begin{aligned}\mathrm{Cl+O_3}&\rightarrow\mathrm{ClO+O_2}\\[-2pt]\mathrm{ClO+O}&\rightarrow\mathrm{Cl+O_2}\end{aligned}`;
        return (0, I.jsxs)(c, {
          reserveLines: 3,
          children: [
            n === 2 ? (0, I.jsx)(o, { format: `katex`, children: u }) : null,
            (0, I.jsx)(o, { variant: `title`, children: a[n] }),
            (0, I.jsx)(o, { children: (i ? l : s)[n] }),
          ],
        });
      }));
  }))();
}
K();
export { G as Caption, W as Controls, U as Visualization };
//# sourceMappingURL=visualization-4ba0967e3b8b.js.map
