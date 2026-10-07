import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
import { n as b, t as x } from "./svg-arrow-110061980a04.js";
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = `_scene_zt5lx_1`),
      (C = `_standardVisualization_zt5lx_9`),
      (w = { scene: S, standardVisualization: C }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      (E = r()),
      t(),
      s(),
      d(),
      m(),
      _(),
      v(),
      b(),
      T(),
      (D = i()),
      (O = [
        `divergent`,
        `convergent-subduction`,
        `convergent-collision`,
        `transform`,
      ]),
      (k = (e) => (Number.isFinite(e) ? Math.min(100, Math.max(0, e)) : 56)),
      (A = (e) => ({
        boundaryType: O.includes(e.boundary_type)
          ? e.boundary_type
          : `divergent`,
        movement: k(e.movement),
      })),
      (j = (e, t) => {
        switch (t) {
          case `convergent-subduction`:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.subduction`,
              defaultMessage: `Subduction`,
            });
          case `convergent-collision`:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.collision`,
              defaultMessage: `Collision`,
            });
          case `transform`:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.transform`,
              defaultMessage: `Transform`,
            });
          default:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.divergent`,
              defaultMessage: `Divergent`,
            });
        }
      }),
      (M = (e, t) => {
        switch (t) {
          case `convergent-subduction`:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.subduction-result`,
              defaultMessage: `Plates converge: oceanic lithosphere sinks at the trench, causing earthquakes and a volcanic arc`,
            });
          case `convergent-collision`:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.collision-result`,
              defaultMessage: `Continents converge: crust shortens into mountains, with earthquakes but no volcanic arc`,
            });
          case `transform`:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.transform-result`,
              defaultMessage: `Plates slide past: the fault offsets the surface and causes earthquakes while crust is conserved`,
            });
          default:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.divergent-result`,
              defaultMessage: `Plates move apart: new crust forms at the ridge, where shallow earthquakes can occur`,
            });
        }
      }),
      (N = (e, t) => {
        switch (t) {
          case `transform`:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.drag-transform`,
              defaultMessage: `Drag plates past each other`,
            });
          case `convergent-subduction`:
          case `convergent-collision`:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.drag-convergent`,
              defaultMessage: `Drag plates together`,
            });
          default:
            return e.formatMessage({
              id: `learning-blocks.plate-boundaries.drag-divergent`,
              defaultMessage: `Drag plates apart`,
            });
        }
      }),
      (P = ({ children: e, primary: t = !1, style: n }) =>
        (0, D.jsx)(`span`, {
          className: `pointer-events-none absolute text-center text-xs leading-tight font-semibold break-words ${t ? `text-token-text-primary` : `text-token-text-secondary`}`,
          style: n,
          children: e,
        })),
      (F = ({ type: e, amount: t }) =>
        (0, D.jsx)(y, {
          points:
            e === `convergent-subduction`
              ? [
                  { x: 231, y: 153 },
                  { x: 238, y: 148 },
                  { x: 244, y: 155 },
                  { x: 251, y: 149 },
                ]
              : e === `transform`
                ? [
                    { x: 211, y: 156 },
                    { x: 217, y: 161 },
                    { x: 211, y: 166 },
                    { x: 217, y: 171 },
                  ]
                : [
                    { x: 194, y: 157 },
                    { x: 201, y: 151 },
                    { x: 207, y: 158 },
                    { x: 214, y: 152 },
                    { x: 220, y: 158 },
                  ],
          variant: `solidAccent`,
          opacity: 0.5 + t * 0.5,
          strokeWidth: 3,
        })),
      (I = ({ type: e, movement: t, thumbnail: n, intl: r }) => {
        let i = t / 100,
          a = 0.2 + i * 0.8,
          o = 0.4 + i * 0.6,
          s = 12 + 48 * i,
          c = 10 + 18 * i,
          l = 18 + 38 * i,
          u = 31 + 34 * i,
          d = 12 + 46 * i,
          f = `var(--learning-block-color-secondary)`,
          p = `var(--learning-block-color-companion)`,
          m = `var(--learning-block-accent)`,
          h = `var(--learning-block-visualization-surface, var(--bg-primary))`,
          g =
            e === `convergent-subduction`
              ? r.formatMessage({
                  id: `learning-blocks.plate-boundaries.oceanic-plate`,
                  defaultMessage: `Oceanic`,
                })
              : r.formatMessage({
                  id: `learning-blocks.plate-boundaries.left-plate`,
                  defaultMessage: `Left plate`,
                }),
          _ =
            e === `convergent-subduction`
              ? r.formatMessage({
                  id: `learning-blocks.plate-boundaries.overriding-plate`,
                  defaultMessage: `Overriding`,
                })
              : r.formatMessage({
                  id: `learning-blocks.plate-boundaries.right-plate`,
                  defaultMessage: `Right plate`,
                });
        return (0, D.jsxs)(`div`, {
          className: w.scene,
          children: [
            (0, D.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 420 224`,
              preserveAspectRatio: `xMidYMid meet`,
              className: `h-full w-full`,
              children: [
                (0, D.jsx)(`path`, {
                  d: `M 18 154 Q 110 161 210 154 Q 312 147 402 154 L 402 214 L 18 214 Z`,
                  fill: `var(--bg-secondary)`,
                }),
                e === `divergent`
                  ? (0, D.jsxs)(D.Fragment, {
                      children: [
                        (0, D.jsx)(`path`, {
                          d: `M 28 98 L ${210 - s / 2 - 24} 98 Q ${210 - s / 2 - 7} ${98 - c} ${210 - s / 2} 115 L ${210 - s / 2} 158 L 28 158 Z`,
                          fill: f,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M ${210 + s / 2} 115 Q ${210 + s / 2 + 7} ${98 - c} ${210 + s / 2 + 24} 98 L 392 98 L 392 158 L ${210 + s / 2} 158 Z`,
                          fill: p,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M ${210 - s / 2} 158 L ${210 - s / 2} 115 Q 210 ${126 - c} ${210 + s / 2} 115 L ${210 + s / 2} 158 Z`,
                          fill: `var(--learning-block-color-third)`,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M ${210 - s / 2 + 5} 133 L ${210 - s / 2 + 5} 155 M ${210 + s / 2 - 5} 133 L ${210 + s / 2 - 5} 155`,
                          fill: `none`,
                          stroke: h,
                          strokeWidth: `3`,
                        }),
                        (0, D.jsxs)(`g`, {
                          opacity: o,
                          children: [
                            (0, D.jsx)(x, {
                              anchor: { x: 175, y: 70 },
                              toward: { x: 88, y: 70 },
                              size: a,
                              color: m,
                            }),
                            (0, D.jsx)(x, {
                              anchor: { x: 245, y: 70 },
                              toward: { x: 332, y: 70 },
                              size: a,
                              color: m,
                            }),
                            (0, D.jsx)(x, {
                              anchor: { x: 210, y: 200 },
                              toward: { x: 210, y: 166 },
                              size: a,
                              minLength: 8,
                              color: m,
                            }),
                          ],
                        }),
                      ],
                    })
                  : null,
                e === `convergent-subduction`
                  ? (0, D.jsxs)(D.Fragment, {
                      children: [
                        (0, D.jsx)(`path`, {
                          d: `M 28 98 L 176 98 Q ${192 + 6 * i} 99 ${204 + 9 * i} 117 Q ${242 + 14 * i} 145 ${282 + 18 * i} ${151 + u} L ${256 + 16 * i} ${161 + u} Q ${216 + 7 * i} 183 173 153 L 28 153 Z`,
                          fill: f,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 203 99 Q 215 115 227 103 L 266 103 L ${288 - 4 * i} ${103 - (16 + 22 * i)} L ${310 + 6 * i} 103 L 392 103 L 392 157 L 203 157 Z`,
                          fill: p,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M ${286 - 4 * i} ${101 - (16 + 22 * i)} L ${293 - 3 * i} ${111 - (16 + 22 * i)} L ${300 - 2 * i} ${101 - (16 + 22 * i)}`,
                          fill: `none`,
                          stroke: m,
                          strokeWidth: `4`,
                          strokeLinecap: `round`,
                          strokeLinejoin: `round`,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 190 98 Q 201 115 211 99`,
                          fill: `none`,
                          stroke: h,
                          strokeWidth: `4`,
                        }),
                        (0, D.jsxs)(`g`, {
                          opacity: o,
                          children: [
                            (0, D.jsx)(x, {
                              anchor: { x: 80, y: 65 },
                              toward: { x: 171, y: 65 },
                              size: a,
                              color: m,
                            }),
                            (0, D.jsx)(x, {
                              anchor: { x: 355, y: 49 },
                              toward: { x: 258, y: 49 },
                              size: a,
                              color: m,
                            }),
                            (0, D.jsx)(x, {
                              anchor: { x: 224, y: 128 },
                              toward: { x: 258 + 8 * i, y: 164 + 17 * i },
                              size: a,
                              color: m,
                            }),
                          ],
                        }),
                      ],
                    })
                  : null,
                e === `convergent-collision`
                  ? (0, D.jsxs)(D.Fragment, {
                      children: [
                        (0, D.jsx)(`path`, {
                          d: `M 28 103 L ${182 - 5 * i} 103 L ${195 - 8 * i} ${103 - l * 0.5} L ${207 - 4 * i} ${103 - l} L 216 ${103 - l * 0.45} L 220 158 L 28 158 Z`,
                          fill: f,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 201 158 L 206 ${103 - l * 0.43} L ${214 + 4 * i} ${103 - l * 0.82} L ${226 + 8 * i} ${103 - l * 0.55} L ${242 + 5 * i} 103 L 392 103 L 392 158 Z`,
                          fill: p,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M ${194 - 6 * i} ${102 - l * 0.46} L ${207 - 4 * i} ${104 - l} L 215 ${101 - l * 0.43} L ${224 + 8 * i} ${104 - l * 0.75} L ${240 + 6 * i} 103`,
                          fill: `none`,
                          stroke: h,
                          strokeWidth: `3`,
                          strokeLinejoin: `round`,
                        }),
                        (0, D.jsxs)(`g`, {
                          opacity: o,
                          children: [
                            (0, D.jsx)(x, {
                              anchor: { x: 77, y: 64 },
                              toward: { x: 167, y: 64 },
                              size: a,
                              color: m,
                            }),
                            (0, D.jsx)(x, {
                              anchor: { x: 343, y: 64 },
                              toward: { x: 253, y: 64 },
                              size: a,
                              color: m,
                            }),
                          ],
                        }),
                      ],
                    })
                  : null,
                e === `transform`
                  ? (0, D.jsxs)(D.Fragment, {
                      children: [
                        (0, D.jsx)(`path`, {
                          d: `M 28 85 L 207 85 L 207 164 L 28 164 Z`,
                          fill: f,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 213 85 L 392 85 L 392 164 L 213 164 Z`,
                          fill: p,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 63 ${125 - d / 2} L 207 ${125 - d / 2} M 213 ${125 + d / 2} L 357 ${125 + d / 2}`,
                          fill: `none`,
                          stroke: h,
                          strokeWidth: `5`,
                          strokeLinecap: `round`,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 210 84 L 205 95 L 214 105 L 206 116 L 214 127 L 206 139 L 214 150 L 210 165`,
                          fill: `none`,
                          stroke: m,
                          strokeWidth: `3`,
                          strokeLinejoin: `round`,
                        }),
                        (0, D.jsxs)(`g`, {
                          opacity: o,
                          children: [
                            (0, D.jsx)(x, {
                              anchor: { x: 47, y: 149 },
                              toward: { x: 47, y: 90 },
                              size: a,
                              minLength: 12,
                              color: m,
                            }),
                            (0, D.jsx)(x, {
                              anchor: { x: 373, y: 99 },
                              toward: { x: 373, y: 158 },
                              size: a,
                              minLength: 12,
                              color: m,
                            }),
                          ],
                        }),
                      ],
                    })
                  : null,
                (0, D.jsx)(F, { type: e, amount: i }),
              ],
            }),
            n
              ? null
              : (0, D.jsxs)(D.Fragment, {
                  children: [
                    (0, D.jsx)(P, {
                      primary: !0,
                      style: {
                        left: e === `transform` ? `15%` : `8%`,
                        top: e === `transform` ? `57%` : `47%`,
                        maxWidth: e === `transform` ? `32%` : `40%`,
                      },
                      children: g,
                    }),
                    (0, D.jsx)(P, {
                      primary: !0,
                      style: {
                        right: e === `transform` ? `15%` : `8%`,
                        top: e === `transform` ? `40%` : `47%`,
                        maxWidth: e === `transform` ? `32%` : `40%`,
                      },
                      children: _,
                    }),
                    e === `convergent-subduction`
                      ? (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsx)(P, {
                              primary: !0,
                              style: {
                                left: `28%`,
                                top: `19%`,
                                maxWidth: `22%`,
                              },
                              children: r.formatMessage({
                                id: `learning-blocks.plate-boundaries.trench`,
                                defaultMessage: `Trench`,
                              }),
                            }),
                            (0, D.jsx)(P, {
                              primary: !0,
                              style: {
                                right: `11%`,
                                top: `10%`,
                                maxWidth: `33%`,
                              },
                              children: r.formatMessage({
                                id: `learning-blocks.plate-boundaries.arc`,
                                defaultMessage: `Volcanic arc`,
                              }),
                            }),
                            (0, D.jsx)(P, {
                              style: {
                                left: `24%`,
                                bottom: `4%`,
                                maxWidth: `53%`,
                              },
                              children: r.formatMessage({
                                id: `learning-blocks.plate-boundaries.slab`,
                                defaultMessage: `Subducting slab`,
                              }),
                            }),
                          ],
                        })
                      : (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsx)(P, {
                              primary: !0,
                              style: {
                                left: `50%`,
                                top:
                                  e === `convergent-collision` ? `11%` : `20%`,
                                transform: `translateX(-50%)`,
                                maxWidth: `54%`,
                              },
                              children:
                                e === `divergent`
                                  ? r.formatMessage({
                                      id: `learning-blocks.plate-boundaries.ridge`,
                                      defaultMessage: `Ridge · new crust`,
                                    })
                                  : e === `convergent-collision`
                                    ? r.formatMessage({
                                        id: `learning-blocks.plate-boundaries.mountains`,
                                        defaultMessage: `Collision mountains`,
                                      })
                                    : r.formatMessage({
                                        id: `learning-blocks.plate-boundaries.fault`,
                                        defaultMessage: `Fault · offset`,
                                      }),
                            }),
                            (0, D.jsx)(P, {
                              style: {
                                left: `3%`,
                                bottom: `4%`,
                                maxWidth: `51%`,
                              },
                              children: r.formatMessage({
                                id: `learning-blocks.plate-boundaries.asthenosphere`,
                                defaultMessage: `Asthenosphere`,
                              }),
                            }),
                          ],
                        }),
                    (0, D.jsx)(P, {
                      primary: !0,
                      style: { right: `3%`, bottom: `4%`, maxWidth: `28%` },
                      children: r.formatMessage({
                        id: `learning-blocks.plate-boundaries.earthquakes`,
                        defaultMessage: `Quakes`,
                      }),
                    }),
                  ],
                }),
          ],
        });
      }),
      (L = ({ values: e, setValues: t, presentationMode: r }) => {
        let i = n(),
          { boundaryType: o, movement: s } = A(e),
          c = r === `thumbnail`,
          l = (0, E.useRef)(null),
          u = (0, E.useRef)({ x: 0, y: 0, movement: s }),
          d = g({
            elementRef: l,
            disabled: c,
            shouldThrottle: () => !1,
            onDrag: ({ clientX: e, clientY: n, bounds: r }) => {
              let i = o === `transform` ? n - u.current.y : e - u.current.x,
                s = o === `divergent` ? i : -i,
                c = o === `transform` ? r.height : r.width;
              t(
                (e) => ({
                  ...e,
                  movement: k(u.current.movement + (s / c) * 150),
                }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              );
            },
          }),
          f = i.formatMessage(
            {
              id: `learning-blocks.plate-boundaries.diagram-aria`,
              defaultMessage: `{boundary}. Motion progress {movement, plural, one {# percent} other {# percent}}. {result}`,
            },
            { boundary: j(i, o), movement: Math.round(s), result: M(i, o) },
          );
        return (0, D.jsxs)(`div`, {
          className: `text-token-text-primary relative w-full`,
          children: [
            c
              ? null
              : (0, D.jsx)(`div`, {
                  className: `text-token-text-tertiary pointer-events-none absolute top-3 left-6 z-10 max-w-[70%] text-xs leading-tight break-words`,
                  children: N(i, o),
                }),
            (0, D.jsx)(`div`, {
              ref: l,
              role: `img`,
              "aria-label": f,
              "data-learning-block-wide-width": `42rem`,
              className: `mx-auto w-full touch-none ${c ? `h-[150px]` : `${w.standardVisualization} h-[250px] cursor-grab px-4 pb-3 active:cursor-grabbing`}`,
              onPointerDown: (e) => {
                ((u.current = { x: e.clientX, y: e.clientY, movement: s }),
                  d.startDrag(`plates`, e));
              },
              onPointerMove: d.handlePointerMove,
              onPointerUp: (e) => {
                (d.handlePointerEnd(e),
                  (u.current = { x: 0, y: 0, movement: s }));
              },
              onPointerCancel: (e) => {
                (d.handlePointerEnd(e),
                  (u.current = { x: 0, y: 0, movement: s }));
              },
              children: (0, D.jsx)(I, {
                type: o,
                movement: s,
                thumbnail: c,
                intl: i,
              }),
            }),
          ],
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        let r = n(),
          { boundaryType: i, movement: o } = A(e),
          s = f(O.map((e, t) => ({ value: t, label: j(r, e) })));
        return (0, D.jsx)(l, {
          screenReaderContent: r.formatMessage({
            id: `learning-blocks.plate-boundaries.controls-help`,
            defaultMessage: `Choose a boundary type, then use Motion progress to move the plates through that boundary's direction of motion.`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: O.indexOf(i),
                options: s,
                variable: r.formatMessage({
                  id: `learning-blocks.plate-boundaries.boundary`,
                  defaultMessage: `Boundary`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learning-blocks.plate-boundaries.boundary-aria`,
                  defaultMessage: `Plate boundary type`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      boundary_type: O[Math.round(e)] ?? `divergent`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              p(
                `movement`,
                { min: 0, max: 100, step: 1 },
                { ...e, movement: o },
                t,
                {
                  variable: r.formatMessage({
                    id: `learning-blocks.plate-boundaries.movement`,
                    defaultMessage: `Motion progress`,
                  }),
                  variableFormat: `text`,
                  unit: `%`,
                  ariaLabel: r.formatMessage({
                    id: `learning-blocks.plate-boundaries.movement-aria`,
                    defaultMessage: `Plate-motion progress`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let t = n(),
          { boundaryType: r } = A(e);
        return (0, D.jsx)(u, {
          reserveLines: 1,
          children: (0, D.jsx)(c, { children: M(t, r) }),
        });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-a9cf22ecd23f.js.map
