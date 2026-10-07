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
import { o as p, u as m } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      h(),
      (_ = i()),
      (v = `var(--learning-block-accent)`),
      (y = `var(--learning-block-color-primary)`),
      (b = `var(--learning-block-color-secondary)`),
      (x = `var(--learning-block-color-companion)`),
      (S = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (C = (e) =>
        Number.isFinite(e) ? Math.min(3, Math.max(0, Math.round(e))) : 0),
      (w = (e) => {
        switch (C(e)) {
          case 1:
            return (0, _.jsx)(t, {
              id: `learningBlock.earthLayersAndConvection.stage.spread`,
              defaultMessage: `Mantle spreads`,
            });
          case 2:
            return (0, _.jsx)(t, {
              id: `learningBlock.earthLayersAndConvection.stage.sink`,
              defaultMessage: `Cool lithosphere sinks`,
            });
          case 3:
            return (0, _.jsx)(t, {
              id: `learningBlock.earthLayersAndConvection.stage.return`,
              defaultMessage: `Deep return flow`,
            });
          default:
            return (0, _.jsx)(t, {
              id: `learningBlock.earthLayersAndConvection.stage.rise`,
              defaultMessage: `Hot mantle rises`,
            });
        }
      }),
      (T = ({ path: e, tangent: t, color: n, active: r, compact: i = !1 }) =>
        (0, _.jsx)(g, {
          path: e,
          endTangent: t,
          color: r ? v : n,
          opacity: r ? 1 : 0.82,
          strokeWidth: i ? (r ? 3.5 : 2.5) : r ? 5 : 3.5,
          arrowHeadLength: i ? 7 : r ? 12 : 10,
          arrowHeadHalfWidth: i ? 4 : r ? 6 : 5,
          vectorEffect: `non-scaling-stroke`,
          variant: `roundedArrowAccent`,
        })),
      (E = ({ ariaLabel: e, stage: t }) =>
        (0, _.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-1`,
          children: (0, _.jsxs)(`svg`, {
            className: `h-full w-full`,
            viewBox: `0 0 160 110`,
            preserveAspectRatio: `xMidYMid meet`,
            role: `img`,
            "aria-label": e,
            children: [
              (0, _.jsx)(`path`, {
                d: `M8 22 L71 22 L80 14 L89 22 L127 22 L137 30 L145 21 L152 21 L152 36 L8 36 Z`,
                fill: `var(--bg-tertiary)`,
              }),
              (0, _.jsx)(`path`, {
                d: `M8 29 L70 29 L80 20 L90 29 L127 29 L137 37 L145 28 L152 28`,
                fill: `none`,
                stroke: S,
                strokeWidth: `2`,
              }),
              (0, _.jsx)(`path`, {
                d: `M8 36 L152 36 L152 91 Q80 103 8 91 Z`,
                fill: b,
                opacity: `0.2`,
              }),
              (0, _.jsx)(`path`, {
                d: `M135 30 C129 42 120 52 112 66 L106 81 L99 76 C103 65 109 56 117 45 L129 24 Z`,
                fill: `var(--bg-tertiary)`,
              }),
              (0, _.jsx)(`path`, {
                d: `M135 30 C129 42 120 52 112 66 L106 81 L99 76 C103 65 109 56 117 45 L129 24`,
                fill: `none`,
                stroke: b,
                strokeWidth: `2`,
              }),
              (0, _.jsx)(`path`, {
                d: `M8 91 Q80 103 152 91 L152 105 Q80 110 8 105 Z`,
                fill: x,
                opacity: `0.46`,
              }),
              (0, _.jsx)(`path`, {
                d: `M53 105 Q80 95 107 105 Q80 110 53 105 Z`,
                fill: `var(--learning-block-color-third)`,
                opacity: `0.78`,
              }),
              (0, _.jsx)(T, {
                path: `M80 88 C79 75 79 56 80 39`,
                tangent: { from: { x: 80, y: 47 }, to: { x: 80, y: 39 } },
                color: y,
                active: t === 0,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M75 39 C59 35 41 38 26 45`,
                tangent: { from: { x: 34, y: 41 }, to: { x: 26, y: 45 } },
                color: y,
                active: t === 1,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M85 39 C100 35 115 39 126 45`,
                tangent: { from: { x: 118, y: 40 }, to: { x: 126, y: 45 } },
                color: y,
                active: t === 1,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M22 52 C16 67 24 82 43 89`,
                tangent: { from: { x: 35, y: 85 }, to: { x: 43, y: 89 } },
                color: b,
                active: !1,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M130 50 C137 66 125 82 108 90`,
                tangent: { from: { x: 116, y: 87 }, to: { x: 108, y: 90 } },
                color: b,
                active: t === 2,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M48 93 C60 99 69 99 77 93`,
                tangent: { from: { x: 71, y: 97 }, to: { x: 77, y: 93 } },
                color: x,
                active: t === 3,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M102 93 C92 99 87 99 83 94`,
                tangent: { from: { x: 87, y: 97 }, to: { x: 83, y: 94 } },
                color: x,
                active: t === 3,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M73 10 L52 10`,
                tangent: { from: { x: 60, y: 10 }, to: { x: 52, y: 10 } },
                color: y,
                active: t < 2,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M87 10 L107 10`,
                tangent: { from: { x: 99, y: 10 }, to: { x: 107, y: 10 } },
                color: y,
                active: t < 2,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M111 10 L129 10`,
                tangent: { from: { x: 121, y: 10 }, to: { x: 129, y: 10 } },
                color: b,
                active: t === 2,
                compact: !0,
              }),
              (0, _.jsx)(T, {
                path: `M153 10 L143 10`,
                tangent: { from: { x: 149, y: 10 }, to: { x: 143, y: 10 } },
                color: b,
                active: t === 2,
                compact: !0,
              }),
            ],
          }),
        })),
      (D = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = C(e.stage),
          o = n === `thumbnail`,
          s = i.formatMessage(
            {
              id: `learningBlock.earthLayersAndConvection.visualizationAria`,
              defaultMessage: `Earth cross-section with a thin crust and rigid lithosphere over a thick, mostly solid mantle, a liquid outer core, and a solid inner core. A ridge marks diverging plates above rising mantle and a trench marks converging plates above sinking oceanic lithosphere. The highlighted part of the slow convection cycle is {stage}.`,
            },
            {
              stage: [
                i.formatMessage({
                  id: `learningBlock.earthLayersAndConvection.aria.rise`,
                  defaultMessage: `hot mantle rising`,
                }),
                i.formatMessage({
                  id: `learningBlock.earthLayersAndConvection.aria.spread`,
                  defaultMessage: `flow spreading beneath plates`,
                }),
                i.formatMessage({
                  id: `learningBlock.earthLayersAndConvection.aria.sink`,
                  defaultMessage: `cool lithosphere sinking`,
                }),
                i.formatMessage({
                  id: `learningBlock.earthLayersAndConvection.aria.return`,
                  defaultMessage: `deep return flow`,
                }),
              ][a],
            },
          );
        return o
          ? (0, _.jsx)(E, { ariaLabel: s, stage: a })
          : (0, _.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary flex h-[264px] w-full min-w-0 items-center justify-center px-6 pb-6 sm:h-[280px]`,
              children: (0, _.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full max-w-[720px] flex-col`,
                children: [
                  (0, _.jsxs)(`div`, {
                    className: `text-token-text-primary grid grid-cols-2 gap-x-3 text-center text-xs font-semibold`,
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `min-w-0 whitespace-normal`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.earthLayersAndConvection.label.ridge`,
                          defaultMessage: `Ridge · plates diverge`,
                        }),
                      }),
                      (0, _.jsx)(`span`, {
                        className: `min-w-0 whitespace-normal`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.earthLayersAndConvection.label.trench`,
                          defaultMessage: `Trench · plates converge`,
                        }),
                      }),
                    ],
                  }),
                  (0, _.jsx)(`div`, {
                    className: `text-token-text-secondary mt-0.5 text-center text-xs font-semibold whitespace-normal`,
                    children: (0, _.jsx)(t, {
                      id: `learningBlock.earthLayersAndConvection.label.lithosphere`,
                      defaultMessage: `Lithosphere = crust + rigid upper mantle`,
                    }),
                  }),
                  (0, _.jsxs)(`div`, {
                    className: `relative min-h-0 w-full flex-1`,
                    children: [
                      (0, _.jsxs)(`svg`, {
                        className: `h-full w-full`,
                        viewBox: `0 0 700 330`,
                        preserveAspectRatio: `none`,
                        role: `img`,
                        "aria-label": s,
                        children: [
                          (0, _.jsx)(`path`, {
                            d: `M24 54 L325 54 L350 35 L375 54 L568 54 L592 73 L615 53 L676 53 L676 100 L24 100 Z`,
                            fill: `var(--bg-tertiary)`,
                          }),
                          (0, _.jsx)(`path`, {
                            d: `M24 68 L321 68 L350 48 L379 68 L570 68 L592 87 L616 66 L676 66`,
                            fill: `none`,
                            stroke: S,
                            strokeWidth: `3`,
                            vectorEffect: `non-scaling-stroke`,
                          }),
                          (0, _.jsx)(`path`, {
                            d: `M24 100 L676 100 L676 260 Q350 286 24 260 Z`,
                            fill: b,
                            opacity: `0.2`,
                          }),
                          (0, _.jsx)(`path`, {
                            d: `M592 74 C578 99 558 122 537 148 C514 176 500 202 493 228 L474 218 C484 189 496 165 519 137 C541 110 558 88 575 61 Z`,
                            fill: `var(--bg-tertiary)`,
                          }),
                          (0, _.jsx)(`path`, {
                            d: `M592 74 C578 99 558 122 537 148 C514 176 500 202 493 228 L474 218 C484 189 496 165 519 137 C541 110 558 88 575 61`,
                            fill: `none`,
                            stroke: b,
                            strokeWidth: `3`,
                            vectorEffect: `non-scaling-stroke`,
                          }),
                          (0, _.jsx)(`path`, {
                            d: `M24 260 Q350 286 676 260 L676 314 Q350 329 24 314 Z`,
                            fill: x,
                            opacity: `0.4`,
                          }),
                          (0, _.jsx)(`path`, {
                            d: `M210 313 Q350 275 490 313 Q350 328 210 313 Z`,
                            fill: `var(--learning-block-color-third)`,
                            opacity: `0.76`,
                          }),
                          (0, _.jsx)(`path`, {
                            d: `M24 260 Q350 286 676 260`,
                            fill: `none`,
                            stroke: S,
                            strokeWidth: `2`,
                            vectorEffect: `non-scaling-stroke`,
                          }),
                          (0, _.jsx)(T, {
                            path: `M350 252 C346 217 346 164 350 107`,
                            tangent: {
                              from: { x: 349, y: 122 },
                              to: { x: 350, y: 107 },
                            },
                            color: y,
                            active: a === 0,
                          }),
                          (0, _.jsx)(T, {
                            path: `M336 108 C288 100 220 102 129 121`,
                            tangent: {
                              from: { x: 146, y: 117 },
                              to: { x: 129, y: 121 },
                            },
                            color: y,
                            active: a === 1,
                          }),
                          (0, _.jsx)(T, {
                            path: `M364 108 C414 100 485 101 567 119`,
                            tangent: {
                              from: { x: 549, y: 115 },
                              to: { x: 567, y: 119 },
                            },
                            color: y,
                            active: a === 1,
                          }),
                          (0, _.jsx)(T, {
                            path: `M111 139 C90 182 109 223 163 251`,
                            tangent: {
                              from: { x: 149, y: 243 },
                              to: { x: 163, y: 251 },
                            },
                            color: b,
                            active: !1,
                          }),
                          (0, _.jsx)(T, {
                            path: `M582 135 C595 182 548 222 502 252`,
                            tangent: {
                              from: { x: 516, y: 243 },
                              to: { x: 502, y: 252 },
                            },
                            color: b,
                            active: a === 2,
                          }),
                          (0, _.jsx)(T, {
                            path: `M183 260 C246 280 292 278 337 259`,
                            tangent: {
                              from: { x: 322, y: 265 },
                              to: { x: 337, y: 259 },
                            },
                            color: x,
                            active: a === 3,
                          }),
                          (0, _.jsx)(T, {
                            path: `M484 261 C435 279 397 279 363 260`,
                            tangent: {
                              from: { x: 378, y: 266 },
                              to: { x: 363, y: 260 },
                            },
                            color: x,
                            active: a === 3,
                          }),
                          (0, _.jsx)(T, {
                            path: `M326 15 L250 15`,
                            tangent: {
                              from: { x: 267, y: 15 },
                              to: { x: 250, y: 15 },
                            },
                            color: y,
                            active: a < 2,
                          }),
                          (0, _.jsx)(T, {
                            path: `M374 15 L450 15`,
                            tangent: {
                              from: { x: 433, y: 15 },
                              to: { x: 450, y: 15 },
                            },
                            color: y,
                            active: a < 2,
                          }),
                          (0, _.jsx)(T, {
                            path: `M493 15 L564 15`,
                            tangent: {
                              from: { x: 547, y: 15 },
                              to: { x: 564, y: 15 },
                            },
                            color: b,
                            active: a === 2,
                          }),
                          (0, _.jsx)(T, {
                            path: `M675 15 L616 15`,
                            tangent: {
                              from: { x: 633, y: 15 },
                              to: { x: 616, y: 15 },
                            },
                            color: b,
                            active: a === 2,
                          }),
                        ],
                      }),
                      (0, _.jsx)(p, {
                        "aria-hidden": !0,
                        bodyHeight: 40,
                        bodyWidth: 174,
                        className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2`,
                        contentClassName: `text-token-text-secondary text-xs`,
                        contentStyle: { whiteSpace: `normal` },
                        fill: S,
                        paddingX: 5,
                        pointerHeight: 0,
                        pointerSide: `top`,
                        pointerWidth: 0,
                        style: { left: `34%`, top: `54%` },
                        children: (0, _.jsxs)(`span`, {
                          className: `flex flex-col items-center text-center leading-4`,
                          children: [
                            (0, _.jsx)(`span`, {
                              className: `font-semibold`,
                              children: (0, _.jsx)(t, {
                                id: `learningBlock.earthLayersAndConvection.label.mantle`,
                                defaultMessage: `Mantle · mostly solid`,
                              }),
                            }),
                            (0, _.jsx)(`span`, {
                              children: (0, _.jsx)(t, {
                                id: `learningBlock.earthLayersAndConvection.label.slow`,
                                defaultMessage: `very slow flow`,
                              }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  (0, _.jsxs)(`div`, {
                    className: `text-token-text-secondary mt-1 grid grid-cols-2 gap-x-2 text-center text-xs font-semibold`,
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `min-w-0 whitespace-normal`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.earthLayersAndConvection.label.outerCore`,
                          defaultMessage: `Outer core · liquid`,
                        }),
                      }),
                      (0, _.jsx)(`span`, {
                        className: `min-w-0 whitespace-normal`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.earthLayersAndConvection.label.innerCore`,
                          defaultMessage: `Inner core · solid`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (O = ({ values: e, setValues: n }) => {
        let i = r(),
          o = C(e.stage),
          s = [
            i.formatMessage({
              id: `learningBlock.earthLayersAndConvection.control.rise`,
              defaultMessage: `Hot mantle rises`,
            }),
            i.formatMessage({
              id: `learningBlock.earthLayersAndConvection.control.spread`,
              defaultMessage: `Flow spreads beneath plates`,
            }),
            i.formatMessage({
              id: `learningBlock.earthLayersAndConvection.control.sink`,
              defaultMessage: `Cool lithosphere sinks`,
            }),
            i.formatMessage({
              id: `learningBlock.earthLayersAndConvection.control.return`,
              defaultMessage: `Deep return flow`,
            }),
          ];
        return (0, _.jsx)(l, {
          screenReaderContent: (0, _.jsx)(t, {
            id: `learningBlock.earthLayersAndConvection.control.instructions`,
            defaultMessage: `Move through the four stages of mantle convection.`,
          }),
          children: (0, _.jsx)(f, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: o,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.earthLayersAndConvection.control.ariaLabel`,
                  defaultMessage: `Mantle-convection stage`,
                }),
                ariaValueText: s[o],
                onChange: (e) =>
                  n(
                    { stage: C(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        let n = C(e.stage);
        return (0, _.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, _.jsx)(c, { variant: `title`, children: w(n) }),
            (0, _.jsx)(c, {
              children:
                n === 0
                  ? (0, _.jsx)(t, {
                      id: `learningBlock.earthLayersAndConvection.caption.rise`,
                      defaultMessage: `Hot, less-dense mantle rises beneath the ridge; plates part as new lithosphere forms.`,
                    })
                  : n === 1
                    ? (0, _.jsx)(t, {
                        id: `learningBlock.earthLayersAndConvection.caption.spread`,
                        defaultMessage: `Mantle spreads and cools beneath rigid plates moving away from the ridge.`,
                      })
                    : n === 2
                      ? (0, _.jsx)(t, {
                          id: `learningBlock.earthLayersAndConvection.caption.sink`,
                          defaultMessage: `Cool, dense oceanic lithosphere sinks at the trench, drawing plates together.`,
                        })
                      : (0, _.jsx)(t, {
                          id: `learningBlock.earthLayersAndConvection.caption.return`,
                          defaultMessage: `Deep mantle returns toward the upwelling in a simplified, very slow cycle.`,
                        }),
            }),
          ],
        });
      }));
  }))();
}
A();
export { k as Caption, O as Controls, D as Visualization };
//# sourceMappingURL=visualization-87d9f0cf22bd.js.map
