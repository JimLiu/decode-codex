import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./proxy-c521b200fc0e.js";
import { n as s, t as c } from "./use-reduced-motion-dfb22ebb9e17.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  t as E,
} from "./model-9682fef07cbf.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (u(),
      o(),
      c(),
      n(),
      d(),
      h(),
      y(),
      _(),
      x(),
      (D = i()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-secondary)`),
      (A = `var(--learning-block-color-third)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--text-secondary)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = `M 430 116 C 448 88, 470 144, 488 116 S 528 88, 548 116 S 585 142, 606 116`),
      (F = 1.35),
      (I = (e, t) => (e === 0 ? 0.5 : e === t ? 1 : t < e ? 0.62 : 0.22)),
      (L = (e) => (e ? 12 : 2)),
      (R = ({ active: e, color: t, open: n, x: r, y: i }) => {
        let a = L(n);
        return (0, D.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            e
              ? (0, D.jsx)(`circle`, {
                  cx: r,
                  cy: i,
                  r: `31`,
                  fill: t,
                  opacity: `0.12`,
                })
              : null,
            (0, D.jsx)(`rect`, {
              x: r - 9,
              y: i - 29,
              width: `18`,
              height: 29 - a,
              rx: `7`,
              fill: t,
            }),
            (0, D.jsx)(`rect`, {
              x: r - 9,
              y: i + a,
              width: `18`,
              height: 29 - a,
              rx: `7`,
              fill: t,
            }),
            n
              ? null
              : (0, D.jsx)(v, {
                  from: { x: r - 8, y: i },
                  to: { x: r + 8, y: i },
                  variant: `solidAccent`,
                  color: t,
                  strokeWidth: 4,
                }),
          ],
        });
      }),
      (z = ({ isThumbnail: e, stage: n }) => {
        let i = r(),
          o = s() === !0,
          c = C({ stage: n }),
          l = I(n, 1),
          u = I(n, 2),
          d = I(n, 3),
          f = I(n, 4),
          p = I(n, 5),
          m = I(n, 6),
          h = n >= 1 ? 210 : 88,
          g = n >= 2 ? 239 : 275,
          _ = n >= 3 ? 245 : 197,
          y = n >= 4 ? 1 : 0.38,
          x = +(n >= 5),
          S = { duration: F, ease: `easeInOut` },
          w = T(c.activeStage, i),
          E = i.formatMessage(
            {
              id: `learningBlock.synapticTransmission.visualization.ariaLabel`,
              defaultMessage: `Chemical synapse at {stage}. The complete route runs from the presynaptic action potential through calcium entry and neurotransmitter release to postsynaptic receptor channels and a local membrane-potential change.`,
            },
            { stage: w },
          );
        return (0, D.jsxs)(`div`, {
          className: `bg-token-bg-primary text-token-text-primary flex h-full min-h-0 w-full flex-col`,
          role: `img`,
          "aria-label": E,
          children: [
            e
              ? null
              : (0, D.jsxs)(`div`, {
                  className: `grid shrink-0 items-center px-3 text-center text-xs leading-tight font-semibold`,
                  style: {
                    columnGap: 12,
                    gridTemplateColumns: `minmax(0, 36fr) minmax(80px, 24fr) minmax(0, 40fr)`,
                    minHeight: 36,
                  },
                  children: [
                    (0, D.jsx)(`span`, {
                      children: (0, D.jsx)(t, {
                        id: `learningBlock.synapticTransmission.region.presynaptic`,
                        defaultMessage: `Presynaptic terminal`,
                      }),
                    }),
                    (0, D.jsx)(`span`, {
                      children: (0, D.jsx)(t, {
                        id: `learningBlock.synapticTransmission.region.cleft`,
                        defaultMessage: `Synaptic cleft`,
                      }),
                    }),
                    (0, D.jsx)(`span`, {
                      children: (0, D.jsx)(t, {
                        id: `learningBlock.synapticTransmission.region.postsynaptic`,
                        defaultMessage: `Postsynaptic cell`,
                      }),
                    }),
                  ],
                }),
            (0, D.jsxs)(`svg`, {
              className: `min-h-0 w-full flex-1`,
              viewBox: `0 0 640 230`,
              preserveAspectRatio: `xMidYMid meet`,
              "aria-hidden": `true`,
              children: [
                (0, D.jsx)(`path`, {
                  d: `M 22 54 H 93 C 120 54 132 37 165 37 H 250 V 218 H 22 Z`,
                  fill: k,
                  fillOpacity: `0.08`,
                  stroke: M,
                  strokeOpacity: `0.34`,
                  strokeWidth: `2`,
                }),
                (0, D.jsx)(`path`, {
                  d: `M 390 37 H 618 V 218 H 390 Z`,
                  fill: A,
                  fillOpacity: `0.08`,
                  stroke: M,
                  strokeOpacity: `0.34`,
                  strokeWidth: `2`,
                }),
                (0, D.jsx)(v, {
                  from: { x: 250, y: 37 },
                  to: { x: 250, y: 218 },
                  variant: `solidNeutral`,
                  color: M,
                  strokeWidth: 4,
                }),
                (0, D.jsx)(v, {
                  from: { x: 390, y: 37 },
                  to: { x: 390, y: 218 },
                  variant: `solidNeutral`,
                  color: M,
                  strokeWidth: 4,
                }),
                (0, D.jsxs)(`g`, {
                  opacity: l,
                  children: [
                    (0, D.jsx)(v, {
                      from: { x: 47, y: 84 },
                      to: { x: 220, y: 84 },
                      variant: `roundedArrowAccent`,
                      color: O,
                      strokeWidth: n === 1 ? 5 : 3,
                      arrowHeadLength: 9,
                      arrowHeadHalfWidth: 6,
                    }),
                    (0, D.jsxs)(a.g, {
                      initial: n === 1 && !o && { x: -156 },
                      animate: { x: 0 },
                      transition: S,
                      children: [
                        (0, D.jsx)(`circle`, {
                          cx: h,
                          cy: `84`,
                          r: n === 1 ? 11 : 7,
                          fill: O,
                        }),
                        n === 1
                          ? (0, D.jsxs)(D.Fragment, {
                              children: [
                                (0, D.jsx)(`circle`, {
                                  cx: h - 16,
                                  cy: `84`,
                                  r: `6`,
                                  fill: O,
                                  opacity: `0.62`,
                                }),
                                (0, D.jsx)(`circle`, {
                                  cx: h - 28,
                                  cy: `84`,
                                  r: `3.5`,
                                  fill: O,
                                  opacity: `0.34`,
                                }),
                              ],
                            })
                          : null,
                      ],
                    }),
                  ],
                }),
                (0, D.jsxs)(`g`, {
                  opacity: u,
                  children: [
                    (0, D.jsx)(R, {
                      x: 250,
                      y: 98,
                      open: n >= 1,
                      active: n === 1 || n === 2,
                      color: k,
                    }),
                    (0, D.jsx)(v, {
                      from: { x: 292, y: 98 },
                      to: { x: 226, y: 98 },
                      variant: `roundedArrowAccent`,
                      color: k,
                      strokeWidth: n === 2 ? 5 : 3,
                      arrowHeadLength: 9,
                      arrowHeadHalfWidth: 6,
                    }),
                    (0, D.jsx)(a.g, {
                      initial: n === 2 && !o && { x: 43 },
                      animate: { x: 0 },
                      transition: S,
                      children: [0, 1, 2].map((e) =>
                        (0, D.jsx)(
                          `circle`,
                          {
                            cx: g + e * 13,
                            cy: 82 + e * 16,
                            r: `6`,
                            fill: k,
                            stroke: N,
                            strokeWidth: `2`,
                          },
                          e,
                        ),
                      ),
                    }),
                    [0, 1, 2, 3].map((e) =>
                      (0, D.jsx)(
                        `circle`,
                        {
                          cx: 299 + (e % 2) * 20,
                          cy: 61 + Math.floor(e / 2) * 42,
                          r: `4`,
                          fill: k,
                          opacity: `0.72`,
                        },
                        `reserve-${e}`,
                      ),
                    ),
                  ],
                }),
                (0, D.jsxs)(`g`, {
                  opacity: d,
                  children: [
                    n === 3
                      ? (0, D.jsx)(`circle`, {
                          cx: 245,
                          cy: `165`,
                          r: `31`,
                          fill: A,
                          opacity: `0.12`,
                        })
                      : null,
                    (0, D.jsxs)(a.g, {
                      initial: n === 3 && !o && { x: -48 },
                      animate: { x: 0 },
                      transition: S,
                      children: [
                        (0, D.jsx)(`circle`, {
                          cx: _,
                          cy: `165`,
                          r: `18`,
                          fill: N,
                          stroke: A,
                          strokeWidth: n === 3 ? 5 : 3,
                        }),
                        [0, 1, 2, 3, 4].map((e) =>
                          (0, D.jsx)(
                            `circle`,
                            {
                              cx: _ - 8 + (e % 3) * 8,
                              cy: 158 + Math.floor(e / 3) * 11,
                              r: `3`,
                              fill: A,
                            },
                            e,
                          ),
                        ),
                      ],
                    }),
                    (0, D.jsx)(`circle`, {
                      cx: `150`,
                      cy: `194`,
                      r: `15`,
                      fill: N,
                      stroke: A,
                      strokeWidth: `3`,
                      opacity: `0.7`,
                    }),
                  ],
                }),
                (0, D.jsxs)(`g`, {
                  opacity: f,
                  children: [
                    (0, D.jsx)(v, {
                      from: { x: 274, y: 165 },
                      to: { x: 374, y: 165 },
                      variant: `roundedArrowAccent`,
                      color: A,
                      strokeWidth: n === 4 ? 5 : 3,
                      arrowHeadLength: 9,
                      arrowHeadHalfWidth: 6,
                    }),
                    [
                      { y: 142, distance: 101 },
                      { y: 163, distance: 88 },
                      { y: 184, distance: 99 },
                    ].map((e, t) =>
                      (0, D.jsx)(
                        a.circle,
                        {
                          cx: 274 + e.distance * y,
                          cy: e.y,
                          r: n === 4 ? 7 : 5,
                          fill: A,
                          stroke: N,
                          strokeWidth: `2`,
                          opacity: 1 - t * 0.12,
                          initial: n === 4 && !o && { cx: 274 },
                          animate: { cx: 274 + e.distance * y },
                          transition: { ...S, delay: t * 0.08 },
                        },
                        e.y,
                      ),
                    ),
                  ],
                }),
                (0, D.jsxs)(`g`, {
                  opacity: p,
                  children: [
                    (0, D.jsx)(R, {
                      x: 390,
                      y: 165,
                      open: n >= 5,
                      active: n === 5 || n === 6,
                      color: A,
                    }),
                    n >= 5
                      ? (0, D.jsx)(a.circle, {
                          cx: 371 + x * 11,
                          cy: `139`,
                          r: `7`,
                          fill: A,
                          stroke: N,
                          strokeWidth: `2`,
                          initial: n === 5 && !o && { cx: 360 },
                          animate: { cx: 371 + x * 11 },
                          transition: S,
                        })
                      : null,
                  ],
                }),
                (0, D.jsxs)(`g`, {
                  opacity: m,
                  children: [
                    (0, D.jsx)(b, {
                      path: P,
                      variant: `solidAccent`,
                      color: j,
                      strokeWidth: n === 6 ? 6 : 3,
                      opacity: n === 6 ? 1 : 0.55,
                    }),
                    n === 6
                      ? (0, D.jsx)(`circle`, {
                          cx: o ? 606 : 0,
                          cy: o ? 116 : 0,
                          r: `8`,
                          fill: j,
                          stroke: N,
                          strokeWidth: `2.5`,
                          "data-postsynaptic-signal": ``,
                          children: o
                            ? null
                            : (0, D.jsx)(`animateMotion`, {
                                path: P,
                                dur: `${F}s`,
                                calcMode: `spline`,
                                keyTimes: `0;1`,
                                keySplines: `0.42 0 0.58 1`,
                                fill: `freeze`,
                              }),
                        })
                      : null,
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          { activeStage: n } = C(e);
        return (0, D.jsxs)(m, {
          children: [
            (0, D.jsx)(f, { variant: `title`, children: T(n, t) }),
            (0, D.jsx)(f, { children: S(n, t) }),
          ],
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = C(e),
          o = i.formatMessage({
            id: `learningBlock.synapticTransmission.control.label`,
            defaultMessage: `Synaptic transmission stage`,
          }),
          s = T(a.activeStage, i),
          c = i.formatMessage(
            {
              id: `learningBlock.synapticTransmission.control.valueText`,
              defaultMessage: `{stage}: {label}`,
            },
            { stage: a.safeValues.stage + 1, label: s },
          );
        return (0, D.jsx)(p, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.synapticTransmission.control.description`,
            defaultMessage: `Move through the stages to trace how an electrical signal becomes a chemical signal and then a local electrical response.`,
          }),
          children: (0, D.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, D.jsx)(g, {
              inputs: [
                {
                  ariaLabel: o,
                  ariaValueText: c,
                  min: E.min,
                  max: E.max,
                  step: E.step,
                  sliderStyle: `stepped`,
                  value: a.safeValues.stage,
                  onChange: (e) =>
                    n(
                      w({ stage: e }),
                      l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = C(e),
          r = t === `thumbnail`;
        return (0, D.jsx)(`div`, {
          className: r
            ? `h-full w-full`
            : `learning-block-wide-safe-bottom h-[330px] w-full`,
          children: (0, D.jsx)(
            z,
            { stage: n.safeValues.stage, isThumbnail: r },
            n.safeValues.stage,
          ),
        });
      }));
  }))();
}
U();
export {
  B as SynapticTransmissionCaption,
  V as SynapticTransmissionControls,
  H as SynapticTransmissionVisualization,
};
//# sourceMappingURL=visualization-5518f76d843f.js.map
