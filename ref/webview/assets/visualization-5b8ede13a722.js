import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as l, r as u } from "./control-panel-8a714d48e044.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { o as h, u as g } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import {
  a as y,
  i as b,
  n as x,
  r as S,
  t as C,
} from "./model-e9d1e1169b7a.js";
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (c(),
      (w = a()),
      r(),
      l(),
      d(),
      p(),
      g(),
      _(),
      b(),
      (T = o()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-accent)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--text-tertiary)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = ({
        active: e = !0,
        children: t,
        color: n,
        emphasis: r = !1,
        left: i,
        outlined: a = !1,
        top: o,
      }) =>
        (0, T.jsx)(h, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute z-10 -translate-x-1/2`,
          contentClassName: `text-xs ${r ? `font-semibold` : ``} ${e ? `text-token-text-primary` : `text-token-text-tertiary`}`,
          contentStyle: n ? { color: n } : void 0,
          fill: A,
          paddingX: a ? 8 : 4,
          pointerHeight: 0,
          pointerSide: `top`,
          pointerWidth: 0,
          radius: a ? 12 : 4,
          stroke: a ? n : void 0,
          strokeWidth: a ? 1 : void 0,
          style: { left: `${i}%`, top: `${o}px` },
          children: t,
        })),
      (M = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = y(e),
          o = f([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.fermentation.control.lactic`,
                defaultMessage: `Lactic acid`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.fermentation.control.alcohol`,
                defaultMessage: `Alcohol`,
              }),
            },
          ]);
        return (0, T.jsx)(u, {
          screenReaderContent: (0, T.jsx)(n, {
            id: `learningBlock.fermentation.controlsDescription`,
            defaultMessage: `Choose a fermentation route to trace its products and the return of NAD+.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.fermentation.selectorAriaLabel`,
                  defaultMessage: `Fermentation route`,
                }),
                min: C.min,
                max: C.max,
                step: C.step,
                value: S(a.fermentation_type),
                options: o,
                onChange: (e) => {
                  (0, w.startTransition)(() => {
                    t(
                      { fermentation_type: x(e) },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (N = ({ values: e, presentationMode: r = `standard` }) => {
        "use forget";
        let a = i(),
          { fermentation_type: o } = y(e),
          s = o === `lactic acid`,
          c = r === `thumbnail`,
          l = s ? D : k,
          u = s ? k : D,
          d = s ? 1 : 0.7,
          f = s ? 0.7 : 1,
          p = a.formatMessage(
            t(
              s
                ? {
                    id: `learningBlock.fermentation.visualizationAria.lactic`,
                    defaultMessage: `Lactic acid fermentation is emphasized. One glucose passes through glycolysis to form two pyruvate, net two ATP, and two NADH. Two NADH reduce two pyruvate to two lactate and become two NAD+, which return to glycolysis. No carbon dioxide is released.`,
                  }
                : {
                    id: `learningBlock.fermentation.visualizationAria.alcohol`,
                    defaultMessage: `Alcohol fermentation is emphasized. One glucose passes through glycolysis to form two pyruvate, net two ATP, and two NADH. Two pyruvate release two carbon dioxide to form two acetaldehyde. Two NADH reduce the acetaldehyde to two ethanol and become two NAD+, which return to glycolysis.`,
                  },
            ),
          );
        return c
          ? (0, T.jsx)(`div`, {
              className: `text-token-text-primary relative mx-auto h-full w-full`,
              role: `img`,
              "aria-label": p,
              children: (0, T.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 100 100`,
                className: `absolute inset-0 h-full w-full`,
                children: [
                  (0, T.jsx)(`polygon`, {
                    points: `50,7 58,12 58,21 50,26 42,21 42,12`,
                    fill: A,
                    stroke: E,
                    strokeWidth: 2.5,
                  }),
                  (0, T.jsx)(v, {
                    points: [
                      { x: 50, y: 28 },
                      { x: 50, y: 40 },
                    ],
                    variant: `roundedArrowAccent`,
                    color: E,
                    strokeWidth: 3,
                  }),
                  (0, T.jsx)(`circle`, { cx: 46, cy: 47, r: 3, fill: E }),
                  (0, T.jsx)(`circle`, { cx: 54, cy: 47, r: 3, fill: E }),
                  (0, T.jsx)(v, {
                    points: [
                      { x: 46, y: 54 },
                      { x: 23, y: 80 },
                    ],
                    variant: `roundedArrowAccent`,
                    color: l,
                    strokeWidth: s ? 4 : 2.8,
                    opacity: d,
                  }),
                  (0, T.jsx)(v, {
                    points: [
                      { x: 54, y: 54 },
                      { x: 78, y: 80 },
                    ],
                    variant: `roundedArrowAccent`,
                    color: u,
                    strokeWidth: s ? 2.8 : 4,
                    opacity: f,
                  }),
                  (0, T.jsx)(v, {
                    path: s
                      ? `M16 83 C4 83 4 56 14 49 L31 49`
                      : `M84 83 C96 83 96 56 86 49 L69 49`,
                    endTangent: s
                      ? { from: { x: 22, y: 49 }, to: { x: 31, y: 49 } }
                      : { from: { x: 78, y: 49 }, to: { x: 69, y: 49 } },
                    variant: `roundedArrowAccent`,
                    color: O,
                    strokeWidth: 2.5,
                  }),
                  (0, T.jsx)(`circle`, {
                    cx: 18,
                    cy: 85,
                    r: 3.5,
                    fill: l,
                    opacity: d,
                  }),
                  (0, T.jsx)(`circle`, {
                    cx: 26,
                    cy: 85,
                    r: 3.5,
                    fill: l,
                    opacity: d,
                  }),
                  (0, T.jsx)(`rect`, {
                    x: 74,
                    y: 81.5,
                    width: 7,
                    height: 7,
                    rx: 1.5,
                    fill: u,
                    opacity: f,
                  }),
                  (0, T.jsx)(`rect`, {
                    x: 84,
                    y: 81.5,
                    width: 7,
                    height: 7,
                    rx: 1.5,
                    fill: u,
                    opacity: f,
                  }),
                  (0, T.jsx)(`circle`, {
                    cx: 90,
                    cy: 61,
                    r: 2.2,
                    fill: u,
                    opacity: f,
                  }),
                  (0, T.jsx)(`circle`, {
                    cx: 95,
                    cy: 57,
                    r: 2.2,
                    fill: u,
                    opacity: f,
                  }),
                ],
              }),
            })
          : (0, T.jsx)(`div`, {
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
              "data-learning-block-wide-width": `44rem`,
              "data-fermentation-visualization": !0,
              children: (0, T.jsxs)(`div`, {
                className: `relative w-full max-w-[720px]`,
                style: { height: `286px` },
                role: `img`,
                "aria-label": p,
                children: [
                  (0, T.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    viewBox: `0 0 720 286`,
                    preserveAspectRatio: `none`,
                    className: `absolute inset-0 h-full w-full`,
                    children: [
                      (0, T.jsx)(v, {
                        points: [
                          { x: 360, y: 17 },
                          { x: 360, y: 25 },
                        ],
                        variant: `roundedArrowAccent`,
                        color: E,
                        strokeWidth: 3,
                      }),
                      (0, T.jsx)(v, {
                        points: [
                          { x: 360, y: 51 },
                          { x: 360, y: 98 },
                        ],
                        variant: `roundedArrowAccent`,
                        color: E,
                        strokeWidth: 3.5,
                      }),
                      (0, T.jsx)(v, {
                        path: `M340 118 C284 130 198 141 150 160 L150 192`,
                        endTangent: {
                          from: { x: 150, y: 180 },
                          to: { x: 150, y: 192 },
                        },
                        variant: `roundedArrowAccent`,
                        color: l,
                        strokeWidth: s ? 4.5 : 2.8,
                        opacity: d,
                      }),
                      (0, T.jsx)(v, {
                        path: `M380 118 C435 130 521 141 570 160 L570 169`,
                        endTangent: {
                          from: { x: 570, y: 159 },
                          to: { x: 570, y: 169 },
                        },
                        variant: `roundedArrowAccent`,
                        color: u,
                        strokeWidth: s ? 2.8 : 4.5,
                        opacity: f,
                      }),
                      (0, T.jsx)(v, {
                        points: [
                          { x: 592, y: 149 },
                          { x: 660, y: 149 },
                        ],
                        variant: `roundedArrowAccent`,
                        color: u,
                        strokeWidth: s ? 2.8 : 4,
                        opacity: f,
                      }),
                      (0, T.jsx)(v, {
                        points: [
                          { x: 570, y: 197 },
                          { x: 570, y: 205 },
                        ],
                        variant: `roundedArrowAccent`,
                        color: u,
                        strokeWidth: s ? 2.8 : 4.5,
                        opacity: f,
                      }),
                      (0, T.jsx)(v, {
                        points: [
                          { x: 150, y: 237 },
                          { x: 150, y: 258 },
                        ],
                        variant: `roundedArrowAccent`,
                        color: l,
                        strokeWidth: s ? 4.5 : 2.8,
                        opacity: d,
                      }),
                      (0, T.jsx)(v, {
                        points: [
                          { x: 570, y: 237 },
                          { x: 570, y: 258 },
                        ],
                        variant: `roundedArrowAccent`,
                        color: u,
                        strokeWidth: s ? 2.8 : 4.5,
                        opacity: f,
                      }),
                      (0, T.jsx)(v, {
                        path: s
                          ? `M163 84 C68 109 69 176 134 208`
                          : `M176 84 C169 148 259 180 421 186 C504 190 532 198 549 208`,
                        endTangent: s
                          ? { from: { x: 122, y: 200 }, to: { x: 134, y: 208 } }
                          : {
                              from: { x: 536, y: 201 },
                              to: { x: 549, y: 208 },
                            },
                        variant: `roundedArrowAccent`,
                        color: O,
                        strokeWidth: 3,
                      }),
                      (0, T.jsx)(v, {
                        path: s
                          ? `M130 219 C31 205 15 151 29 98 C42 49 118 33 305 37`
                          : `M590 219 C685 205 699 153 689 93 C680 44 608 30 415 37`,
                        endTangent: s
                          ? { from: { x: 285, y: 37 }, to: { x: 305, y: 37 } }
                          : { from: { x: 435, y: 37 }, to: { x: 415, y: 37 } },
                        variant: `roundedArrowAccent`,
                        color: O,
                        strokeWidth: 3,
                        dashArray: `7 6`,
                      }),
                    ],
                  }),
                  (0, T.jsx)(j, {
                    emphasis: !0,
                    left: 50,
                    top: 0,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.glucose`,
                      defaultMessage: `1 glucose`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    color: E,
                    emphasis: !0,
                    left: 50,
                    outlined: !0,
                    top: 25,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.glycolysis`,
                      defaultMessage: `Glycolysis`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    color: O,
                    left: 22,
                    outlined: !0,
                    top: 59,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.nadhMade`,
                      defaultMessage: `2 NADH`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    color: E,
                    left: 78,
                    outlined: !0,
                    top: 59,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.atp`,
                      defaultMessage: `net 2 ATP`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    emphasis: !0,
                    left: 50,
                    top: 97,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.pyruvate`,
                      defaultMessage: `2 pyruvate`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    active: !s,
                    color: s ? void 0 : D,
                    emphasis: !s,
                    left: 82,
                    top: 124,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.co2`,
                      defaultMessage: `+ 2 CO2`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    active: !s,
                    emphasis: !s,
                    left: 72,
                    top: 170,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.acetaldehyde`,
                      defaultMessage: `2 acetaldehyde`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    color: O,
                    emphasis: !0,
                    left: s ? 26 : 72,
                    top: 208,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.nadhUsed`,
                      defaultMessage: `2 NADH → 2 NAD+`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    active: s,
                    emphasis: s,
                    left: 22,
                    top: 256,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.lactate`,
                      defaultMessage: `2 lactate`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    active: !s,
                    emphasis: !s,
                    left: 78,
                    top: 256,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.ethanol`,
                      defaultMessage: `2 ethanol`,
                    }),
                  }),
                  (0, T.jsx)(j, {
                    color: O,
                    left: s ? 18 : 82,
                    top: 1,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.fermentation.visual.return`,
                      defaultMessage: `2 NAD+`,
                    }),
                  }),
                ],
              }),
            });
      }));
  }))();
}
P();
export { M as FermentationControls, N as FermentationVisualization };
//# sourceMappingURL=visualization-5b8ede13a722.js.map
