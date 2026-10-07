import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as v, r as y, t as b } from "./button-a9047f567576.js";
var x, S;
function C() {
  return (C = e(() => {
    ((x = (e) =>
      typeof e == `number` && Number.isFinite(e)
        ? Math.max(0, Math.min(180, e))
        : 180),
      (S = (e) => {
        let t = x(e.orientationDegrees),
          n = t <= 60 ? `carbon` : t >= 120 ? `oxygen` : `side`,
          r = n === `carbon` ? `oxygen` : `carbon`;
        return {
          orientationDegrees: t,
          hasCollided: e.hasCollided === !0,
          contact: n,
          comparisonDegrees: r === `carbon` ? 0 : 180,
          comparisonContact: r,
        };
      }));
  }))();
}
var w, T, E, D;
function O() {
  return (O = e(() => {
    ((w = `_visualization_1czqz_1`),
      (T = `_lane_1czqz_1`),
      (E = `_laneHeading_1czqz_15`),
      (D = { visualization: w, lane: T, laneHeading: E }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      (k = i()),
      n(),
      y(),
      c(),
      f(),
      _(),
      m(),
      C(),
      O(),
      (A = a()),
      (j = t({
        drag: {
          id: `learningBlock.collisionOrientation.drag`,
          defaultMessage: `Drag CO to rotate it`,
        },
        yourCollision: {
          id: `learningBlock.collisionOrientation.yourCollision`,
          defaultMessage: `Your collision`,
        },
        comparison: {
          id: `learningBlock.collisionOrientation.comparison`,
          defaultMessage: `Compare`,
        },
        oxygenEnd: {
          id: `learningBlock.collisionOrientation.oxygenEnd`,
          defaultMessage: `O end to O2`,
        },
        carbonEnd: {
          id: `learningBlock.collisionOrientation.carbonEnd`,
          defaultMessage: `C end to O2`,
        },
        sideContact: {
          id: `learningBlock.collisionOrientation.sideContact`,
          defaultMessage: `Side-on to O2`,
        },
        noReaction: {
          id: `learningBlock.collisionOrientation.noReaction`,
          defaultMessage: `No reaction`,
        },
        formsBond: {
          id: `learningBlock.collisionOrientation.formsBond`,
          defaultMessage: `New C-O bond`,
        },
        ready: {
          id: `learningBlock.collisionOrientation.ready`,
          defaultMessage: `Ready`,
        },
        sufficient: {
          id: `learningBlock.collisionOrientation.sufficient`,
          defaultMessage: `Same sufficient energy`,
        },
        orientation: {
          id: `learningBlock.collisionOrientation.orientation`,
          defaultMessage: `CO orientation`,
        },
        rotateAria: {
          id: `learningBlock.collisionOrientation.rotateAria`,
          defaultMessage: `Rotate carbon monoxide`,
        },
        collide: {
          id: `learningBlock.collisionOrientation.collide`,
          defaultMessage: `Collide`,
        },
        reset: {
          id: `learningBlock.collisionOrientation.reset`,
          defaultMessage: `Reset collision`,
        },
        captionEffective: {
          id: `learningBlock.collisionOrientation.captionEffective`,
          defaultMessage: `C-O contact permits a new bond`,
        },
        captionIneffective: {
          id: `learningBlock.collisionOrientation.captionIneffective`,
          defaultMessage: `O-O contact leaves reactants unchanged`,
        },
        captionSide: {
          id: `learningBlock.collisionOrientation.captionSide`,
          defaultMessage: `Side-on contact leaves carbon out of line`,
        },
        captionReady: {
          id: `learningBlock.collisionOrientation.captionReady`,
          defaultMessage: `Rotate CO, then collide`,
        },
        aria: {
          id: `learningBlock.collisionOrientation.aria`,
          defaultMessage: `Two equally energetic collisions of carbon monoxide and oxygen. {selected}. The comparison is {other}.`,
        },
        selectedEffective: {
          id: `learningBlock.collisionOrientation.selectedEffective`,
          defaultMessage: `The selected carbon-end collision forms a new carbon-oxygen bond`,
        },
        selectedIneffective: {
          id: `learningBlock.collisionOrientation.selectedIneffective`,
          defaultMessage: `The selected oxygen-end collision leaves the reactants unchanged`,
        },
        selectedSide: {
          id: `learningBlock.collisionOrientation.selectedSide`,
          defaultMessage: `The selected side-on collision does not bring carbon into line to bond`,
        },
        selectedReady: {
          id: `learningBlock.collisionOrientation.selectedReady`,
          defaultMessage: `The selected collision is ready`,
        },
        otherEffective: {
          id: `learningBlock.collisionOrientation.otherEffective`,
          defaultMessage: `carbon-end contact`,
        },
        otherIneffective: {
          id: `learningBlock.collisionOrientation.otherIneffective`,
          defaultMessage: `oxygen-end contact`,
        },
        carbon: {
          id: `learningBlock.collisionOrientation.carbon`,
          defaultMessage: `C carbon`,
        },
        oxygen: {
          id: `learningBlock.collisionOrientation.oxygen`,
          defaultMessage: `O oxygen`,
        },
      })),
      (M = ({ x: e, y: t, kind: n, radius: r }) =>
        (0, A.jsx)(`circle`, {
          cx: e,
          cy: t,
          r: r ?? (n === `carbon` ? 13 : 15),
          fill:
            n === `carbon`
              ? `var(--learning-block-color-primary)`
              : `var(--learning-block-color-secondary)`,
          stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
          strokeWidth: 2,
        })),
      (N = ({ orientationDegrees: e, interactive: t, onPointerDown: n }) => {
        let r = (e * Math.PI) / 180,
          i = { x: 58 + Math.cos(r) * 19, y: 39 + Math.sin(r) * 19 },
          a = { x: 58 - Math.cos(r) * 19, y: 39 - Math.sin(r) * 19 };
        return (0, A.jsxs)(A.Fragment, {
          children: [
            (0, A.jsx)(h, {
              from: a,
              to: i,
              color: `var(--text-secondary)`,
              strokeWidth: 3,
            }),
            (0, A.jsx)(M, { x: a.x, y: a.y, kind: `oxygen` }),
            (0, A.jsx)(M, { x: i.x, y: i.y, kind: `carbon` }),
            (0, A.jsx)(h, {
              from: { x: 146, y: 39 },
              to: { x: 180, y: 39 },
              color: `var(--text-secondary)`,
              strokeWidth: 3,
            }),
            (0, A.jsx)(M, { x: 146, y: 39, kind: `oxygen` }),
            (0, A.jsx)(M, { x: 180, y: 39, kind: `oxygen` }),
            (0, A.jsx)(h, {
              from: { x: 87, y: 32 },
              to: { x: 108, y: 32 },
              variant: `roundedArrowAccent`,
            }),
            (0, A.jsx)(h, {
              from: { x: 133, y: 46 },
              to: { x: 112, y: 46 },
              variant: `roundedArrowAccent`,
            }),
            t
              ? (0, A.jsx)(`circle`, {
                  cx: 58,
                  cy: 39,
                  r: 32,
                  fill: `transparent`,
                  stroke: `var(--learning-block-accent)`,
                  strokeDasharray: `3 4`,
                  strokeWidth: 1.5,
                  className: `cursor-grab active:cursor-grabbing`,
                  onPointerDown: n,
                })
              : null,
          ],
        });
      }),
      (P = ({ orientationDegrees: e }) => {
        let t = (e * Math.PI) / 180,
          n = { x: 277 + Math.cos(t) * 19, y: 39 + Math.sin(t) * 19 },
          r = { x: 277 - Math.cos(t) * 19, y: 39 - Math.sin(t) * 19 };
        return (0, A.jsxs)(A.Fragment, {
          children: [
            (0, A.jsx)(h, {
              from: r,
              to: n,
              color: `var(--text-secondary)`,
              strokeWidth: 3,
            }),
            (0, A.jsx)(M, { x: r.x, y: r.y, kind: `oxygen` }),
            (0, A.jsx)(M, { x: n.x, y: n.y, kind: `carbon` }),
            (0, A.jsx)(h, {
              from: { x: 332, y: 39 },
              to: { x: 366, y: 39 },
              color: `var(--text-secondary)`,
              strokeWidth: 3,
            }),
            (0, A.jsx)(M, { x: 332, y: 39, kind: `oxygen` }),
            (0, A.jsx)(M, { x: 366, y: 39, kind: `oxygen` }),
            (0, A.jsx)(`circle`, {
              cx: 314,
              cy: 39,
              r: 6,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--learning-block-accent)`,
              strokeDasharray: `2 2`,
              strokeWidth: 1.5,
            }),
          ],
        });
      }),
      (F = ({ effective: e }) =>
        e
          ? (0, A.jsxs)(A.Fragment, {
              children: [
                (0, A.jsx)(h, {
                  from: { x: 263, y: 39 },
                  to: { x: 307, y: 39 },
                  color: `var(--learning-block-accent)`,
                  strokeWidth: 4,
                }),
                (0, A.jsx)(h, {
                  from: { x: 307, y: 39 },
                  to: { x: 351, y: 39 },
                  color: `var(--learning-block-accent)`,
                  strokeWidth: 4,
                }),
                (0, A.jsx)(M, { x: 263, y: 39, kind: `oxygen` }),
                (0, A.jsx)(M, { x: 307, y: 39, kind: `carbon` }),
                (0, A.jsx)(M, { x: 351, y: 39, kind: `oxygen` }),
                (0, A.jsx)(M, { x: 394, y: 39, kind: `oxygen` }),
              ],
            })
          : (0, A.jsxs)(A.Fragment, {
              children: [
                (0, A.jsx)(h, {
                  from: { x: 262, y: 39 },
                  to: { x: 298, y: 39 },
                  color: `var(--text-secondary)`,
                  strokeWidth: 3,
                }),
                (0, A.jsx)(M, { x: 262, y: 39, kind: `carbon` }),
                (0, A.jsx)(M, { x: 298, y: 39, kind: `oxygen` }),
                (0, A.jsx)(h, {
                  from: { x: 358, y: 39 },
                  to: { x: 394, y: 39 },
                  color: `var(--text-secondary)`,
                  strokeWidth: 3,
                }),
                (0, A.jsx)(M, { x: 358, y: 39, kind: `oxygen` }),
                (0, A.jsx)(M, { x: 394, y: 39, kind: `oxygen` }),
              ],
            })),
      (I = ({
        title: e,
        contactLabel: t,
        outcomeLabel: n,
        orientationDegrees: r,
        hasCollided: i,
        effective: a,
        interactive: o,
        svgRef: s,
        onPointerDown: c,
        onPointerMove: l,
        onPointerEnd: u,
      }) =>
        (0, A.jsxs)(`div`, {
          className: `min-w-0`,
          children: [
            (0, A.jsxs)(`div`, {
              className: `${D.laneHeading} mb-1 grid min-h-8 grid-cols-[minmax(0,1fr)_auto] items-end gap-x-3 text-xs`,
              children: [
                (0, A.jsxs)(`div`, {
                  className: `min-w-0`,
                  children: [
                    (0, A.jsx)(`span`, {
                      className: `font-semibold`,
                      children: e,
                    }),
                    (0, A.jsx)(`span`, {
                      className: `text-token-text-secondary ms-2 inline-block`,
                      children: t,
                    }),
                  ],
                }),
                (0, A.jsx)(`span`, {
                  className:
                    i && a
                      ? `text-token-text-primary text-right font-semibold`
                      : `text-token-text-secondary text-right font-semibold`,
                  children: n,
                }),
              ],
            }),
            (0, A.jsxs)(`svg`, {
              ref: s,
              viewBox: `0 0 420 78`,
              className: `${D.lane} block h-auto w-full touch-none`,
              "aria-hidden": `true`,
              onPointerMove: l,
              onPointerUp: u,
              onPointerCancel: u,
              children: [
                (0, A.jsx)(N, {
                  orientationDegrees: r,
                  interactive: o,
                  onPointerDown: c,
                }),
                (0, A.jsx)(h, {
                  from: { x: 208, y: 39 },
                  to: { x: 240, y: 39 },
                  variant: `roundedArrowAccent`,
                  opacity: i ? 1 : 0.72,
                }),
                (0, A.jsx)(`g`, {
                  className: `transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none`,
                  style: {
                    opacity: +!i,
                    transform: `translateX(${i ? 8 : 0}px)`,
                  },
                  children: (0, A.jsx)(P, { orientationDegrees: r }),
                }),
                (0, A.jsx)(`g`, {
                  className: `transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none`,
                  style: {
                    opacity: +!!i,
                    transform: `translateX(${i ? 0 : -8}px)`,
                  },
                  children: (0, A.jsx)(F, { effective: a }),
                }),
              ],
            }),
          ],
        })),
      (L = ({ selectedEffective: e }) =>
        (0, A.jsx)(`svg`, {
          viewBox: `0 0 180 88`,
          className: `block h-full w-full`,
          "aria-hidden": `true`,
          children: [e, !e].map((e, t) => {
            let n = t === 0 ? 25 : 63,
              r = e ? 36 : 22,
              i = e ? 22 : 36;
            return (0, A.jsxs)(
              `g`,
              {
                children: [
                  (0, A.jsx)(h, {
                    from: { x: i, y: n },
                    to: { x: r, y: n },
                    color: `var(--text-secondary)`,
                    strokeWidth: 2,
                  }),
                  (0, A.jsx)(M, { x: i, y: n, kind: `oxygen`, radius: 8 }),
                  (0, A.jsx)(M, { x: r, y: n, kind: `carbon`, radius: 7 }),
                  (0, A.jsx)(h, {
                    from: { x: 59, y: n },
                    to: { x: 74, y: n },
                    color: `var(--text-secondary)`,
                    strokeWidth: 2,
                  }),
                  (0, A.jsx)(M, { x: 59, y: n, kind: `oxygen`, radius: 8 }),
                  (0, A.jsx)(M, { x: 74, y: n, kind: `oxygen`, radius: 8 }),
                  (0, A.jsx)(h, {
                    from: { x: 88, y: n },
                    to: { x: 102, y: n },
                    variant: `roundedArrowAccent`,
                  }),
                  e
                    ? (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)(h, {
                            from: { x: 116, y: n },
                            to: { x: 152, y: n },
                            color: `var(--learning-block-accent)`,
                            strokeWidth: 2.5,
                          }),
                          (0, A.jsx)(M, {
                            x: 116,
                            y: n,
                            kind: `oxygen`,
                            radius: 8,
                          }),
                          (0, A.jsx)(M, {
                            x: 134,
                            y: n,
                            kind: `carbon`,
                            radius: 7,
                          }),
                          (0, A.jsx)(M, {
                            x: 152,
                            y: n,
                            kind: `oxygen`,
                            radius: 8,
                          }),
                          (0, A.jsx)(M, {
                            x: 172,
                            y: n,
                            kind: `oxygen`,
                            radius: 8,
                          }),
                        ],
                      })
                    : (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)(h, {
                            from: { x: 114, y: n },
                            to: { x: 130, y: n },
                            color: `var(--text-secondary)`,
                            strokeWidth: 2,
                          }),
                          (0, A.jsx)(M, {
                            x: 114,
                            y: n,
                            kind: `carbon`,
                            radius: 7,
                          }),
                          (0, A.jsx)(M, {
                            x: 130,
                            y: n,
                            kind: `oxygen`,
                            radius: 8,
                          }),
                          (0, A.jsx)(h, {
                            from: { x: 156, y: n },
                            to: { x: 172, y: n },
                            color: `var(--text-secondary)`,
                            strokeWidth: 2,
                          }),
                          (0, A.jsx)(M, {
                            x: 156,
                            y: n,
                            kind: `oxygen`,
                            radius: 8,
                          }),
                          (0, A.jsx)(M, {
                            x: 172,
                            y: n,
                            kind: `oxygen`,
                            radius: 8,
                          }),
                        ],
                      }),
                ],
              },
              t,
            );
          }),
        })),
      (R = ({ values: e, setValues: t, presentationMode: n }) => {
        let i = r(),
          a = S(e),
          s = n === `thumbnail`,
          c = a.contact === `carbon`,
          l = (0, k.useRef)(null),
          u = g({
            elementRef: l,
            disabled: s,
            shouldThrottle: () => !1,
            onDrag: ({ bounds: e, clientX: n, clientY: r }) => {
              let i = ((n - e.left) * 420) / e.width,
                a = ((r - e.top) * 78) / e.height,
                s = Math.abs((Math.atan2(a - 39, i - 58) * 180) / Math.PI);
              t(
                (e) => ({ ...e, orientationDegrees: s, hasCollided: !1 }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              );
            },
          }),
          d = (e) =>
            e === `carbon`
              ? j.carbonEnd
              : e === `oxygen`
                ? j.oxygenEnd
                : j.sideContact,
          f = a.hasCollided
            ? a.contact === `carbon`
              ? i.formatMessage(j.selectedEffective)
              : a.contact === `oxygen`
                ? i.formatMessage(j.selectedIneffective)
                : i.formatMessage(j.selectedSide)
            : i.formatMessage(j.selectedReady),
          p = i.formatMessage(
            a.comparisonContact === `carbon`
              ? j.otherEffective
              : j.otherIneffective,
          );
        return s
          ? (0, A.jsx)(`div`, {
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center p-2`,
              role: `img`,
              "aria-label": i.formatMessage(j.aria, { selected: f, other: p }),
              children: (0, A.jsx)(L, { selectedEffective: c }),
            })
          : (0, A.jsx)(`div`, {
              className: `${D.visualization} text-token-text-primary w-full px-6 pb-6 select-none`,
              role: `img`,
              "aria-label": i.formatMessage(j.aria, { selected: f, other: p }),
              children: (0, A.jsxs)(`div`, {
                className: `mx-auto flex w-full max-w-[680px] flex-col gap-2`,
                children: [
                  (0, A.jsx)(`div`, {
                    className: `text-token-text-tertiary text-center text-xs`,
                    children: i.formatMessage(j.drag),
                  }),
                  (0, A.jsx)(I, {
                    title: i.formatMessage(j.yourCollision),
                    contactLabel: i.formatMessage(d(a.contact)),
                    outcomeLabel: i.formatMessage(
                      a.hasCollided
                        ? c
                          ? j.formsBond
                          : j.noReaction
                        : j.ready,
                    ),
                    orientationDegrees: a.orientationDegrees,
                    hasCollided: a.hasCollided,
                    effective: c,
                    interactive: !0,
                    svgRef: l,
                    onPointerDown: (e) => u.startDrag(`co`, e),
                    onPointerMove: u.handlePointerMove,
                    onPointerEnd: u.handlePointerEnd,
                  }),
                  (0, A.jsx)(I, {
                    title: i.formatMessage(j.comparison),
                    contactLabel: i.formatMessage(d(a.comparisonContact)),
                    outcomeLabel: i.formatMessage(
                      a.hasCollided
                        ? a.comparisonContact === `carbon`
                          ? j.formsBond
                          : j.noReaction
                        : j.ready,
                    ),
                    orientationDegrees: a.comparisonDegrees,
                    hasCollided: a.hasCollided,
                    effective: a.comparisonContact === `carbon`,
                  }),
                  (0, A.jsxs)(`div`, {
                    className: `text-token-text-tertiary flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs`,
                    children: [
                      (0, A.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1.5`,
                        children: [
                          (0, A.jsx)(`span`, {
                            className: `inline-block size-2.5 rounded-full`,
                            style: {
                              backgroundColor: `var(--learning-block-color-primary)`,
                            },
                          }),
                          i.formatMessage(j.carbon),
                        ],
                      }),
                      (0, A.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1.5`,
                        children: [
                          (0, A.jsx)(`span`, {
                            className: `inline-block size-2.5 rounded-full`,
                            style: {
                              backgroundColor: `var(--learning-block-color-secondary)`,
                            },
                          }),
                          i.formatMessage(j.oxygen),
                        ],
                      }),
                      (0, A.jsx)(`span`, {
                        children: i.formatMessage(j.sufficient),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (z = ({ values: e, setValues: t }) => {
        let n = r(),
          i = S(e);
        return (0, A.jsxs)(u, {
          screenReaderContent: n.formatMessage(j.drag),
          children: [
            (0, A.jsx)(p, {
              inputs: [
                {
                  min: 0,
                  max: 180,
                  step: 1,
                  value: i.orientationDegrees,
                  variable: n.formatMessage(j.orientation),
                  variableFormat: `text`,
                  unit: `°`,
                  ariaLabel: n.formatMessage(j.rotateAria),
                  ariaValueText: n.formatMessage(
                    i.contact === `carbon`
                      ? j.carbonEnd
                      : i.contact === `oxygen`
                        ? j.oxygenEnd
                        : j.sideContact,
                  ),
                  onChange: (e) =>
                    t(
                      (t) => ({ ...t, orientationDegrees: e, hasCollided: !1 }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, A.jsx)(v, {
              children: (0, A.jsx)(b, {
                onClick: () =>
                  t(
                    (e) => ({ ...e, hasCollided: !e.hasCollided }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
                children: n.formatMessage(i.hasCollided ? j.reset : j.collide),
              }),
            }),
          ],
        });
      }),
      (B = ({ values: e }) => {
        let t = r(),
          n = S(e);
        return (0, A.jsx)(d, {
          reserveLines: 2,
          children: (0, A.jsx)(l, {
            children: t.formatMessage(
              n.hasCollided
                ? n.contact === `carbon`
                  ? j.captionEffective
                  : n.contact === `oxygen`
                    ? j.captionIneffective
                    : j.captionSide
                : j.captionReady,
            ),
          }),
        });
      }));
  }))();
}
V();
export {
  B as CollisionOrientationCaption,
  z as CollisionOrientationControls,
  R as CollisionOrientationVisualization,
};
//# sourceMappingURL=visualization-98868166788c.js.map
