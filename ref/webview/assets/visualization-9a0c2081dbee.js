import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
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
import { n as g, t as _ } from "./type-8ea75e03943c.js";
var v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K;
function q() {
  return (q = e(() => {
    (s(),
      (v = i()),
      n(),
      c(),
      f(),
      m(),
      _(),
      (y = a()),
      (b = { width: 400, height: 280 }),
      (x = 112),
      (S = 136),
      (C = { x: 24, y: -4 }),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-secondary)`),
      (E = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (D = `#f0bd91`),
      (O = `#8f563c`),
      (k = { rx: 80, ry: 20, opacity: 0.78, strokeWidth: 2.4 }),
      (A = 4),
      (j = 3),
      (M = g.parameters.currentDirection),
      (N = M.allowedValues),
      (P = M.defaultValue),
      (F = (e) =>
        typeof e.currentDirection == `string` && N.includes(e.currentDirection)
          ? e.currentDirection
          : P),
      (I = (e) => N.indexOf(e)),
      (L = (e) => N[Math.round(e)] ?? P),
      (R = (e) => (e === P ? `counterclockwise` : `clockwise`)),
      (z = (e, t) =>
        R(t) === `counterclockwise`
          ? {
              current: e.formatMessage({
                id: `learningBlock.currentToMagneticFieldDirection.currentUpward`,
                defaultMessage: `upward`,
              }),
              field: e.formatMessage({
                id: `learningBlock.currentToMagneticFieldDirection.fieldCounterclockwise`,
                defaultMessage: `counterclockwise`,
              }),
              conclusion: e.formatMessage({
                id: `learningBlock.currentToMagneticFieldDirection.upwardConclusion`,
                defaultMessage: `From the top end, upward current gives a counterclockwise magnetic field.`,
              }),
            }
          : {
              current: e.formatMessage({
                id: `learningBlock.currentToMagneticFieldDirection.currentDownward`,
                defaultMessage: `downward`,
              }),
              field: e.formatMessage({
                id: `learningBlock.currentToMagneticFieldDirection.fieldClockwise`,
                defaultMessage: `clockwise`,
              }),
              conclusion: e.formatMessage({
                id: `learningBlock.currentToMagneticFieldDirection.downwardConclusion`,
                defaultMessage: `From the top end, downward current gives a clockwise magnetic field.`,
              }),
            }),
      (B = (e, t) => z(t, F(e)).conclusion),
      (V = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, y.jsx)(d, {
          children: (0, y.jsx)(l, { children: B(e, t) }),
        });
      }),
      (H = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = F(e),
          s = z(i, a),
          c = i.formatMessage({
            id: `learningBlock.currentToMagneticFieldDirection.currentDirectionLabel`,
            defaultMessage: `Conventional current`,
          }),
          l = i.formatMessage({
            id: `learningBlock.currentToMagneticFieldDirection.upOption`,
            defaultMessage: `Up`,
          }),
          d = i.formatMessage({
            id: `learningBlock.currentToMagneticFieldDirection.downOption`,
            defaultMessage: `Down`,
          });
        return (0, y.jsxs)(u, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.currentToMagneticFieldDirection.controlsDescription`,
            defaultMessage: `Choose the direction of conventional current in a long straight wire. Point your right thumb with the conventional current; your curled fingers show the magnetic field direction. Conventional current is opposite the electron drift direction.`,
          }),
          children: [
            (0, y.jsx)(`div`, {
              className: `mb-2 min-w-0 break-words`,
              children: c,
            }),
            (0, y.jsx)(p, {
              inputs: [
                {
                  min: 0,
                  max: N.length - 1,
                  step: 1,
                  value: I(a),
                  options: [
                    {
                      value: 0,
                      label: l,
                      ariaLabel: i.formatMessage({
                        id: `learningBlock.currentToMagneticFieldDirection.upOptionAriaLabel`,
                        defaultMessage: `Conventional current upward`,
                      }),
                    },
                    {
                      value: 1,
                      label: d,
                      ariaLabel: i.formatMessage({
                        id: `learningBlock.currentToMagneticFieldDirection.downOptionAriaLabel`,
                        defaultMessage: `Conventional current downward`,
                      }),
                    },
                  ],
                  ariaLabel: c,
                  ariaValueText: s.current,
                  onChange: (e) =>
                    n(
                      { currentDirection: L(e) },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          ],
        });
      }),
      (U = ({ cx: e, cy: t, rx: n, ry: r, fromRight: i, sweep: a }) =>
        `M ${i ? e + n : e - n} ${t} A ${n} ${r} 0 0 ${a} ${i ? e - n : e + n} ${t}`),
      (W = ({ arrowId: e, cy: t, direction: n, opacity: r, rx: i, ry: a }) => {
        let o = n === P ? 0 : 1;
        return (0, y.jsxs)(`g`, {
          fill: `none`,
          stroke: w,
          strokeLinecap: `round`,
          strokeWidth: k.strokeWidth,
          opacity: r,
          children: [
            (0, y.jsx)(`path`, {
              d: U({ cx: x, cy: t, rx: i, ry: a, fromRight: !0, sweep: o }),
              markerEnd: `url(#${e})`,
            }),
            (0, y.jsx)(`path`, {
              d: U({ cx: x, cy: t, rx: i, ry: a, fromRight: !1, sweep: o }),
              markerEnd: `url(#${e})`,
            }),
          ],
        });
      }),
      (G = ({ direction: e, handArrowId: t }) =>
        (0, y.jsx)(`g`, {
          "aria-hidden": !0,
          transform: `translate(${C.x} ${C.y})`,
          children: (0, y.jsxs)(`g`, {
            transform: e === P ? void 0 : `rotate(180 258 139)`,
            children: [
              (0, y.jsx)(`path`, {
                d: `M 242 216 C 236 202 234 188 236 174 L 240 135 C 241 126 248 121 256 123 C 263 125 267 132 266 141 L 264 156 L 269 70 C 270 60 278 53 287 55 C 296 57 301 65 299 75 L 288 161 C 295 151 305 151 312 157 C 319 164 318 174 313 183 L 296 214 Z`,
                fill: D,
                stroke: O,
                strokeLinejoin: `round`,
                strokeWidth: 2,
              }),
              (0, y.jsx)(`path`, {
                d: `M 239 174 C 226 176 211 174 202 166 C 195 160 196 150 202 144 C 208 139 216 140 222 144 L 240 153`,
                fill: D,
                stroke: O,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: 14,
              }),
              (0, y.jsx)(`path`, {
                d: `M 240 154 C 226 156 209 153 201 145 C 195 139 196 129 203 124 C 210 119 218 121 224 126 L 242 136`,
                fill: `none`,
                stroke: D,
                strokeLinecap: `round`,
                strokeWidth: 14,
              }),
              (0, y.jsx)(`path`, {
                d: `M 240 154 C 226 156 209 153 201 145 C 195 139 196 129 203 124 C 210 119 218 121 224 126 L 242 136`,
                fill: `none`,
                stroke: O,
                strokeLinecap: `round`,
                strokeWidth: 2,
              }),
              (0, y.jsx)(`path`, {
                d: `M 242 135 C 229 136 214 132 207 125 C 201 118 203 109 210 105 C 217 101 225 104 230 110 L 246 122`,
                fill: `none`,
                stroke: D,
                strokeLinecap: `round`,
                strokeWidth: 14,
              }),
              (0, y.jsx)(`path`, {
                d: `M 242 135 C 229 136 214 132 207 125 C 201 118 203 109 210 105 C 217 101 225 104 230 110 L 246 122`,
                fill: `none`,
                stroke: O,
                strokeLinecap: `round`,
                strokeWidth: 2,
              }),
              (0, y.jsx)(`path`, {
                d: `M 250 121 C 239 119 226 113 222 106 C 218 98 222 90 230 87 C 238 84 245 89 249 96 L 258 112`,
                fill: `none`,
                stroke: D,
                strokeLinecap: `round`,
                strokeWidth: 13,
              }),
              (0, y.jsx)(`path`, {
                d: `M 250 121 C 239 119 226 113 222 106 C 218 98 222 90 230 87 C 238 84 245 89 249 96 L 258 112`,
                fill: `none`,
                stroke: O,
                strokeLinecap: `round`,
                strokeWidth: 2,
              }),
              (0, y.jsx)(h, {
                arrowHeadHalfWidth: 5,
                arrowHeadLength: 8,
                color: T,
                from: { x: 280, y: 130 },
                strokeWidth: j,
                to: { x: 285, y: 79 },
                variant: `roundedArrowAccent`,
              }),
              (0, y.jsx)(`path`, {
                d: `M 236 168 C 215 171 198 160 196 143`,
                fill: `none`,
                markerEnd: `url(#${t})`,
                stroke: w,
                strokeLinecap: `round`,
                strokeWidth: j,
              }),
            ],
          }),
        })),
      (K = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = (0, v.useId)().replace(/:/g, ``),
          i = F(e),
          a = z(t, i),
          o = `${n}-field-arrow`,
          s = `${n}-hand-arrow`,
          c = `${n}-wire-gradient`,
          l = i === P,
          u = t.formatMessage(
            {
              id: `learningBlock.currentToMagneticFieldDirection.visualizationAriaLabel`,
              defaultMessage: `Right-hand grip rule diagram for a long straight wire. Conventional current points {current}. The right thumb follows the conventional current, curled fingers follow the magnetic field, and the field circles {field} when viewed from the top end of the wire.`,
            },
            { current: a.current, field: a.field },
          );
        return (0, y.jsxs)(`svg`, {
          "aria-label": u,
          className: `mx-auto block h-full max-h-[288px] w-full max-w-[432px] p-2.5`,
          "data-current-direction": l ? `up` : `down`,
          height: `100%`,
          role: `img`,
          viewBox: `0 0 ${b.width} ${b.height}`,
          width: `100%`,
          children: [
            (0, y.jsxs)(`defs`, {
              children: [
                (0, y.jsxs)(`linearGradient`, {
                  id: c,
                  x1: `0%`,
                  x2: `100%`,
                  y1: `0%`,
                  y2: `0%`,
                  children: [
                    (0, y.jsx)(`stop`, { offset: `0%`, stopColor: `#74665c` }),
                    (0, y.jsx)(`stop`, { offset: `45%`, stopColor: `#c8b7a8` }),
                    (0, y.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `#65584f`,
                    }),
                  ],
                }),
                (0, y.jsx)(`marker`, {
                  id: o,
                  markerHeight: `8`,
                  markerWidth: `8`,
                  orient: `auto`,
                  refX: `7`,
                  refY: `3.5`,
                  children: (0, y.jsx)(`path`, {
                    d: `M 0 0 L 7 3.5 L 0 7`,
                    fill: `none`,
                    stroke: w,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: 1.25,
                  }),
                }),
                (0, y.jsx)(`marker`, {
                  id: s,
                  markerHeight: `8`,
                  markerWidth: `8`,
                  orient: `auto`,
                  refX: `7`,
                  refY: `3.5`,
                  children: (0, y.jsx)(`path`, {
                    d: `M 0 0 L 7 3.5 L 0 7`,
                    fill: `none`,
                    stroke: `context-stroke`,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: 1.25,
                  }),
                }),
              ],
            }),
            (0, y.jsx)(W, {
              arrowId: o,
              cy: 80,
              direction: i,
              opacity: k.opacity,
              rx: k.rx,
              ry: k.ry,
            }),
            (0, y.jsx)(W, {
              arrowId: o,
              cy: S,
              direction: i,
              opacity: k.opacity,
              rx: k.rx,
              ry: k.ry,
            }),
            (0, y.jsx)(W, {
              arrowId: o,
              cy: 192,
              direction: i,
              opacity: k.opacity,
              rx: k.rx,
              ry: k.ry,
            }),
            (0, y.jsx)(`rect`, {
              fill: `url(#${c})`,
              height: 176,
              rx: 8,
              stroke: `#51463f`,
              strokeWidth: 1.5,
              width: 16,
              x: 104,
              y: 48,
            }),
            (0, y.jsx)(h, {
              arrowHeadHalfWidth: 7,
              arrowHeadLength: 10,
              color: T,
              from: { x, y: l ? 200 : 72 },
              strokeWidth: A,
              to: { x, y: l ? 64 : 208 },
              variant: `roundedArrowAccent`,
            }),
            (0, y.jsx)(`text`, {
              className: `text-xs font-semibold`,
              fill: T,
              paintOrder: `stroke`,
              stroke: E,
              strokeWidth: 4,
              textAnchor: `middle`,
              x: 128,
              y: l ? 64 : 208,
              children: `I`,
            }),
            (0, y.jsx)(G, { direction: i, handArrowId: s }),
            (0, y.jsx)(`text`, {
              className: `text-xs font-semibold`,
              fill: w,
              paintOrder: `stroke`,
              stroke: E,
              strokeWidth: 4,
              textAnchor: `middle`,
              x: 24,
              y: 104,
              children: `B`,
            }),
          ],
        });
      }));
  }))();
}
q();
export {
  V as CurrentToMagneticFieldDirectionCaption,
  H as CurrentToMagneticFieldDirectionControls,
  K as CurrentToMagneticFieldDirectionVisualization,
};
//# sourceMappingURL=visualization-9a0c2081dbee.js.map
