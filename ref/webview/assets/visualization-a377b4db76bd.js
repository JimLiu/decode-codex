import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, n as l, t as u } from "./control-panel-8a714d48e044.js";
import { i as d, r as f } from "./learning-block-stroke-9948196f3e51.js";
import { n as p, t as m } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
import {
  a as _,
  c as v,
  i as y,
  l as b,
  n as ee,
  o as x,
  r as S,
  s as C,
  u as w,
} from "./model-607b6057cda2.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (s(),
      (T = i()),
      n(),
      c(),
      m(),
      h(),
      d(),
      b(),
      (E = a()),
      (D = 15),
      (O = 25),
      (k = 6),
      (A = 16),
      (j = 48),
      (M = `var(--learning-block-color-pink)`),
      (N = `var(--learning-block-color-blue)`),
      (P = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (F = 304),
      (I = { x: 24, y: 20, width: 336, height: 248 }),
      (L = (e, t, n, r) =>
        `M ${e.x} ${e.y} C ${t.x} ${t.y} ${n.x} ${n.y} ${r.x} ${r.y}`),
      (R = (e, t) => {
        let n = ((e % 360) + 360) % 360,
          r = Math.round(n / 45) % 8,
          i = [
            t.formatMessage({
              id: `learningBlock.barMagnetFieldStrength.directionRight`,
              defaultMessage: `right`,
            }),
            t.formatMessage({
              id: `learningBlock.barMagnetFieldStrength.directionDownAndRight`,
              defaultMessage: `down and right`,
            }),
            t.formatMessage({
              id: `learningBlock.barMagnetFieldStrength.directionDown`,
              defaultMessage: `down`,
            }),
            t.formatMessage({
              id: `learningBlock.barMagnetFieldStrength.directionDownAndLeft`,
              defaultMessage: `down and left`,
            }),
            t.formatMessage({
              id: `learningBlock.barMagnetFieldStrength.directionLeft`,
              defaultMessage: `left`,
            }),
            t.formatMessage({
              id: `learningBlock.barMagnetFieldStrength.directionUpAndLeft`,
              defaultMessage: `up and left`,
            }),
            t.formatMessage({
              id: `learningBlock.barMagnetFieldStrength.directionUp`,
              defaultMessage: `up`,
            }),
            t.formatMessage({
              id: `learningBlock.barMagnetFieldStrength.directionUpAndRight`,
              defaultMessage: `up and right`,
            }),
          ];
        return i[r] ?? i[0];
      }),
      (z = (e, t) =>
        e === `strong`
          ? t.formatMessage({
              id: `learningBlock.barMagnetFieldStrength.strong`,
              defaultMessage: `strong`,
            })
          : e === `medium`
            ? t.formatMessage({
                id: `learningBlock.barMagnetFieldStrength.medium`,
                defaultMessage: `medium`,
              })
            : t.formatMessage({
                id: `learningBlock.barMagnetFieldStrength.weak`,
                defaultMessage: `weak`,
              })),
      (B = (e, t) =>
        Math.abs(e.probeX - t.x) < 0.01 && Math.abs(e.probeY - t.y) < 0.01),
      (V = (e) => Math.min(Math.max(e, 0), 1) * j),
      (H = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = w(e),
          a = C({ x: i.probeX, y: i.probeY }),
          o = z(x(v(a.magnitude)), n),
          s = R(a.angleDegrees, n);
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(l, {
            children: (0, E.jsx)(t, {
              id: `learningBlock.barMagnetFieldStrength.currentState`,
              defaultMessage: `The field is {strength}; the red compass end points {direction}`,
              values: { direction: s, strength: o },
            }),
          }),
        });
      }),
      (U = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          s = (0, T.useRef)(null),
          [c, l] = (0, T.useState)(!1),
          u = i === `thumbnail`,
          d = w(e),
          m = { x: d.probeX, y: d.probeY },
          h = C(m),
          b = v(h.magnitude),
          H = x(b),
          U = V(b),
          W = z(H, a),
          G = R(h.angleDegrees, a),
          K = u ? { x: 0, y: 0, width: y.width, height: y.height } : I,
          q = a.formatMessage({
            id: `learningBlock.barMagnetFieldStrength.dragCompass`,
            defaultMessage: `Drag compass`,
          }),
          J = a.formatMessage(
            {
              id: `learningBlock.barMagnetFieldStrength.barMagnetWithFieldLinesFrom`,
              defaultMessage: `Bar magnet with external field lines from the north pole to the south pole. At the compass, magnetic field strength: {strength}; the red compass end points {direction}. Drag the compass or use the arrow keys.`,
            },
            { direction: G, strength: W },
          ),
          Y = a.formatMessage(
            {
              id: `learningBlock.barMagnetFieldStrength.thumbnailState`,
              defaultMessage: `Bar magnet with external field lines from the north pole to the south pole. At the compass, magnetic field strength: {strength}; the red compass end points {direction}.`,
            },
            { direction: G, strength: W },
          ),
          X = a.formatMessage(
            {
              id: `learningBlock.barMagnetFieldStrength.compassProbeFieldIsStrengthAnd`,
              defaultMessage: `Compass. Magnetic field strength: {strength}; the red end points {direction}. Use arrow keys to move; hold Shift for larger steps.`,
            },
            { direction: G, strength: W },
          ),
          Z = (e) => {
            let t = _(e);
            n((e) => {
              let n = w(e);
              return B(n, t) ? e : { ...e, probeX: t.x, probeY: t.y };
            }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          Q = p({
            elementRef: s,
            disabled: u,
            shouldThrottle: () => !1,
            onDrag: ({ bounds: e, clientX: t, clientY: n }) => {
              Z({
                x: K.x + ((t - e.left) / e.width) * K.width,
                y: K.y + ((n - e.top) / e.height) * K.height,
              });
            },
          }),
          $ = Q.activeTarget === `probe`;
        return (0, E.jsxs)(`svg`, {
          ref: s,
          width: `100%`,
          height: `100%`,
          viewBox: `${K.x} ${K.y} ${K.width} ${K.height}`,
          preserveAspectRatio: `xMidYMid meet`,
          role: u ? `img` : `group`,
          "aria-label": u ? Y : J,
          className: `h-auto max-h-full w-full ${u ? `` : `learning-block-wide-safe-bottom`}`,
          style: {
            aspectRatio: `${K.width} / ${K.height}`,
            touchAction: u ? void 0 : `none`,
          },
          onPointerMove: Q.handlePointerMove,
          onPointerUp: Q.handlePointerEnd,
          onPointerCancel: Q.handlePointerEnd,
          children: [
            (0, E.jsx)(`g`, {
              "data-testid": `bar-magnet-field-lines`,
              children: ee.map((e) =>
                (0, E.jsxs)(
                  `g`,
                  {
                    "data-field-line-id": e.id,
                    "data-field-line-side": e.side,
                    children: [
                      (0, E.jsx)(g, {
                        path: L(
                          e.northEndpoint,
                          e.northOuterControl,
                          e.northApexControl,
                          e.arrowFrom,
                        ),
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 2,
                        opacity: 0.68,
                      }),
                      (0, E.jsx)(f, {
                        "data-testid": `bar-magnet-field-arrow`,
                        from: e.arrowFrom,
                        to: e.arrowTo,
                        variant: `roundedArrowAccent`,
                        color: `var(--learning-block-accent)`,
                        strokeWidth: 2.4,
                        opacity: 0.95,
                      }),
                      (0, E.jsx)(g, {
                        path: L(
                          e.arrowTo,
                          e.southApexControl,
                          e.southOuterControl,
                          e.southEndpoint,
                        ),
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 2,
                        opacity: 0.68,
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
            u
              ? null
              : (0, E.jsxs)(`g`, {
                  "data-testid": `bar-magnet-interaction-hint`,
                  children: [
                    (0, E.jsxs)(`g`, {
                      "data-testid": `bar-magnet-strength-meter`,
                      transform: `translate(168 52)`,
                      children: [
                        (0, E.jsx)(`rect`, {
                          width: j,
                          height: 4,
                          rx: 2,
                          fill: `var(--text-secondary)`,
                          opacity: 0.28,
                        }),
                        (0, E.jsx)(`rect`, {
                          "data-testid": `bar-magnet-strength-meter-fill`,
                          width: U,
                          height: 4,
                          rx: Math.min(2, U / 2),
                          fill: `var(--learning-block-accent)`,
                          opacity: 0.9,
                        }),
                      ],
                    }),
                    (0, E.jsx)(`foreignObject`, {
                      x: (y.width - F) / 2,
                      y: 24,
                      width: F,
                      height: 20,
                      pointerEvents: `none`,
                      children: (0, E.jsx)(`div`, {
                        "data-testid": `bar-magnet-drag-instruction`,
                        className: `text-xs font-semibold`,
                        dir: `auto`,
                        lang: a.locale,
                        style: {
                          alignItems: `center`,
                          color: `var(--text-secondary)`,
                          display: `flex`,
                          height: `100%`,
                          justifyContent: `center`,
                          lineHeight: 1.15,
                          overflowWrap: `anywhere`,
                          textAlign: `center`,
                        },
                        children: q,
                      }),
                    }),
                  ],
                }),
            (0, E.jsxs)(`g`, {
              "aria-hidden": `true`,
              "data-testid": `bar-magnet-body`,
              children: [
                (0, E.jsx)(`path`, {
                  d: `M ${S.x + S.width / 2} ${S.y} H ${S.x + 7} Q ${S.x} ${S.y} ${S.x} ${S.y + 7} V ${S.y + S.height - 7} Q ${S.x} ${S.y + S.height} ${S.x + 7} ${S.y + S.height} H ${S.x + S.width / 2} Z`,
                  fill: M,
                }),
                (0, E.jsx)(`path`, {
                  d: `M ${S.x + S.width / 2} ${S.y} H ${S.x + S.width - 7} Q ${S.x + S.width} ${S.y} ${S.x + S.width} ${S.y + 7} V ${S.y + S.height - 7} Q ${S.x + S.width} ${S.y + S.height} ${S.x + S.width - 7} ${S.y + S.height} H ${S.x + S.width / 2} Z`,
                  fill: N,
                }),
                (0, E.jsx)(`rect`, {
                  x: S.x,
                  y: S.y,
                  width: S.width,
                  height: S.height,
                  rx: 7,
                  fill: `none`,
                  stroke: `var(--text-primary)`,
                  strokeOpacity: 0.68,
                  strokeWidth: 1.5,
                }),
                (0, E.jsx)(f, {
                  "data-testid": `bar-magnet-pole-divider`,
                  from: { x: S.x + S.width / 2, y: S.y + 3 },
                  to: { x: S.x + S.width / 2, y: S.y + S.height - 3 },
                  variant: `solidNeutral`,
                  color: P,
                  opacity: 0.72,
                  strokeWidth: 1,
                }),
                (0, E.jsx)(`foreignObject`, {
                  x: S.x,
                  y: S.y,
                  width: S.width,
                  height: S.height,
                  pointerEvents: `none`,
                  children: (0, E.jsxs)(`div`, {
                    className: `text-token-text-primary text-xs font-semibold`,
                    style: {
                      alignItems: `center`,
                      display: `grid`,
                      gridTemplateColumns: `1fr 1fr`,
                      height: `100%`,
                      textAlign: `center`,
                      width: `100%`,
                    },
                    children: [
                      (0, E.jsx)(`span`, {
                        children: (0, E.jsx)(t, {
                          id: `learningBlock.barMagnetFieldStrength.northPoleInitial`,
                          defaultMessage: `N`,
                        }),
                      }),
                      (0, E.jsx)(`span`, {
                        children: (0, E.jsx)(t, {
                          id: `learningBlock.barMagnetFieldStrength.southPoleInitial`,
                          defaultMessage: `S`,
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (0, E.jsxs)(`g`, {
              transform: `translate(${m.x} ${m.y})`,
              role: u ? void 0 : `button`,
              tabIndex: u ? void 0 : 0,
              "aria-label": u ? void 0 : X,
              "data-testid": `bar-magnet-compass-probe`,
              onPointerDown: (e) => {
                Q.startDrag(`probe`, e);
              },
              onKeyDown: (e) => {
                if (u) return;
                let t = e.shiftKey ? A : k,
                  n = {
                    ArrowDown: { x: 0, y: t },
                    ArrowLeft: { x: -t, y: 0 },
                    ArrowRight: { x: t, y: 0 },
                    ArrowUp: { x: 0, y: -t },
                  }[e.key];
                n &&
                  (Z({ x: m.x + n.x, y: m.y + n.y }),
                  e.preventDefault(),
                  e.stopPropagation());
              },
              onFocus: () => l(!0),
              onBlur: () => l(!1),
              style: {
                cursor: u ? `default` : $ ? `grabbing` : `grab`,
                outline: `none`,
              },
              children: [
                u
                  ? null
                  : (0, E.jsx)(`circle`, {
                      r: D + (c ? 10 : 7),
                      fill: `none`,
                      stroke: `var(--learning-block-accent)`,
                      strokeWidth: 1.5,
                      strokeDasharray: c ? void 0 : `3 3`,
                      opacity: $ || c ? 1 : 0.72,
                      pointerEvents: `none`,
                    }),
                (0, E.jsx)(`circle`, {
                  r: D,
                  fill: `var(--bg-primary)`,
                  stroke: `var(--text-primary)`,
                  strokeWidth: 1.4,
                  pointerEvents: `none`,
                }),
                (0, E.jsxs)(`g`, {
                  transform: `rotate(${h.angleDegrees})`,
                  pointerEvents: `none`,
                  children: [
                    (0, E.jsx)(`path`, { d: `M 2 -4 L 12 0 L 2 4 Z`, fill: M }),
                    (0, E.jsx)(`path`, {
                      d: `M -2 -4 L -12 0 L -2 4 Z`,
                      fill: N,
                    }),
                    (0, E.jsx)(`circle`, {
                      r: 2.2,
                      fill: `var(--text-primary)`,
                    }),
                  ],
                }),
                (0, E.jsx)(`circle`, {
                  r: O,
                  fill: `none`,
                  pointerEvents: `all`,
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
W();
export {
  H as BarMagnetFieldStrengthCaption,
  U as BarMagnetFieldStrengthVisualization,
};
//# sourceMappingURL=visualization-a377b4db76bd.js.map
