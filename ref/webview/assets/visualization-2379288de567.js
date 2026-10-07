import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { i as u, r as d, t as f } from "./format-number-input-b026fe0339b2.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, n as ee } from "./math-block-plane-d8cc6fa3a926.js";
import { a as _, t as te } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import { n as S, t as C } from "./math-block-drag-point-7840c60eb654.js";
import { n as w, r as T } from "./tokenize-math-block-92dba400da42.js";
import { n as E, t as ne } from "./null-throws-c7a886463bcb.js";
import { i as re, n as D, r as O, t as k } from "./template-4672df526383.js";
var A,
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
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  ie,
  ae;
function oe() {
  return (oe = e(() => {
    ((A = i()),
      n(),
      m(),
      w(),
      o(),
      b(),
      u(),
      _(),
      v(),
      S(),
      g(),
      ne(),
      re(),
      (j = a()),
      (M = 1),
      (N = 1.2),
      (P = 1.4),
      (F = {
        arcsin: {
          rpn: E(T(`y = arcsin(x)`)),
          bounds: { xMin: -1, xMax: 1, yMin: -Math.PI / 2, yMax: Math.PI / 2 },
          equalScale: !0,
        },
        arccos: {
          rpn: E(T(`y = arccos(x)`)),
          bounds: { xMin: -1, xMax: 1, yMin: 0, yMax: Math.PI },
          equalScale: !0,
        },
        arctan: {
          rpn: E(T(`y = arctan(x)`)),
          bounds: {
            xMin: -30,
            xMax: 30,
            yMin: -Math.PI / 2,
            yMax: Math.PI / 2,
          },
          equalScale: !1,
        },
      }),
      (I = (e, t, n) => Math.min(Math.max(e, t), n)),
      (L = (e) => (e * 180) / Math.PI),
      (R = (e, t, n) =>
        f(e, t, {
          minimumFractionDigits: n,
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (z = (e, t) => R(e, Math.abs(t) < 0.005 ? 0 : t, 2)),
      (B = (e, t) => `${x(z(e, t))}\\text{ rad}`),
      (V = (e, t) => `${z(e, t)} rad`),
      (H = (e, t) => R(e, Math.abs(t) < 0.005 ? 0 : t, 2)),
      (U = (e, t) => R(e, Math.abs(t) < 0.05 ? 0 : t, 1)),
      (W = (e, t, n) => (t === `arctan` ? U(e, n) : H(e, n))),
      (G = (e, { min: t, max: n, step: r }) => {
        let i = Math.round((I(e, t, n) - t) / r);
        return I(Number((t + i * r).toFixed(6)), t, n);
      }),
      (K = (e, t, n) => {
        let r = x(W(e, t, n));
        switch (t) {
          case `arccos`:
            return `\\arccos(${r})`;
          case `arctan`:
            return `\\arctan(${r})`;
          default:
            return `\\arcsin(${r})`;
        }
      }),
      (q = (e) => {
        switch (e) {
          case `arccos`:
            return (0, j.jsx)(t, {
              id: `learningBlock.trigInverse.arccosInputCaption`,
              defaultMessage: `The input to arccos(x) is the x coordinate from the point on the unit circle.`,
            });
          case `arctan`:
            return (0, j.jsx)(t, {
              id: `learningBlock.trigInverse.arctanInputCaption`,
              defaultMessage: `The input to arctan(y/x) is the ratio of y and x coordinates from the point on the unit circle.`,
            });
          default:
            return (0, j.jsx)(t, {
              id: `learningBlock.trigInverse.arcsinInputCaption`,
              defaultMessage: `The input to arcsin(y) is the y coordinate from the point on the unit circle.`,
            });
        }
      }),
      (J = (e) => ({ x: Math.cos(e), y: Math.sin(e) })),
      (Y = (e, t) => {
        let n = O(t.functionName),
          r = I(t.value, n.min, n.max),
          i = k(t.functionName, r);
        return `\\theta=${K(e, t.functionName, r)}=${B(e, i)}\\approx ${x(R(e, L(i), 1))}^\\circ`;
      }),
      (X = ({ values: e }) => {
        let t = r();
        return (0, j.jsxs)(l, {
          children: [
            (0, j.jsx)(s, { content: Y(t, e), format: `katex` }),
            (0, j.jsx)(s, { children: q(e.functionName) }),
          ],
        });
      }),
      (Z = (e, t, n) => `${D(t)} = ${W(e, t, n)}`),
      (Q = (e, t) =>
        e === `arcsin`
          ? [{ kind: `guide`, from: { x: 0, y: t.y }, to: t }]
          : e === `arccos`
            ? [{ kind: `guide`, from: { x: t.x, y: 0 }, to: t }]
            : [
                { kind: `guide`, from: { x: t.x, y: 0 }, to: t },
                { kind: `guide`, from: { x: 0, y: t.y }, to: t },
              ]),
      ($ = (e, t, n, r, i = !1) =>
        t === `arcsin`
          ? [
              {
                x: 0,
                y: r.y,
                label: Z(e, t, n),
                labelPosition: `left`,
                labelStyle: `interactive_pill`,
                draggable: !0,
                active: i,
              },
            ]
          : t === `arccos`
            ? [
                {
                  x: r.x,
                  y: 0,
                  label: Z(e, t, n),
                  labelPosition: `below`,
                  labelStyle: `interactive_pill`,
                  draggable: !0,
                  active: i,
                },
              ]
            : [
                {
                  x: r.x,
                  y: 0,
                  label: `x = ${H(e, r.x)}`,
                  labelPosition: r.y >= 0 ? `below` : `above`,
                  labelStyle: `interactive_pill`,
                },
                {
                  x: 0,
                  y: r.y,
                  label: `y = ${H(e, r.y)}`,
                  labelPosition: `left`,
                  labelStyle: `interactive_pill`,
                },
              ]),
      (ie = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = O(e.functionName),
          o = I(e.value, a.min, a.max);
        return (0, j.jsx)(c, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.trigInverse.theInputSliderUpdatesTheUnitCircle`,
            defaultMessage: `The input slider updates the unit-circle point and the inverse trigonometric angle.`,
          }),
          children: (0, j.jsx)(h, {
            inputs: [
              p(`value`, a, e, n, {
                variable: D(e.functionName),
                variableFormat: `katex`,
                value: o,
                ...d(i),
              }),
            ],
          }),
        });
      }),
      (ae = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          [a, o] = (0, A.useState)(!1),
          s = (0, A.useRef)(null),
          c = O(e.functionName),
          l = I(e.value, c.min, c.max),
          u = k(e.functionName, l),
          d = L(u),
          f = J(u),
          p = F[e.functionName];
        (0, A.useEffect)(() => {
          if (s.current == null) {
            s.current = l;
            return;
          }
          if (s.current === l) return;
          ((s.current = l), o(!0));
          let e = window.setTimeout(() => {
            o(!1);
          }, 120);
          return () => {
            window.clearTimeout(e);
          };
        }, [l]);
        let m = $(i, e.functionName, l, f, a),
          h = [{ center: { x: 0, y: 0 }, radius: M, kind: `outline` }],
          g = [
            {
              id: `positive-x-axis`,
              kind: `axis`,
              from: { x: 0, y: 0 },
              to: { x: N, y: 0 },
            },
            { kind: `axis`, from: { x: 0, y: 0 }, to: { x: -1.2, y: 0 } },
            { kind: `axis`, from: { x: 0, y: -1.2 }, to: { x: 0, y: N } },
            ...Q(e.functionName, f),
            { id: `radius`, from: { x: 0, y: 0 }, to: f },
          ],
          _ =
            e.functionName === `arctan`
              ? [...m, { ...f, draggable: !0, active: a }]
              : [
                  ...m,
                  {
                    ...f,
                    style: `dot`,
                    appearance: { stroke: `var(--text-primary)` },
                  },
                ],
          v = u < 0 ? `clockwise` : `counterclockwise`,
          b = [
            {
              segmentIds: [`positive-x-axis`, `radius`],
              label: `θ = ${V(i, u)}`,
              direction: v,
            },
          ],
          x = C(t, (t, n, r) => {
            let i =
                e.functionName === `arcsin`
                  ? r.y
                  : e.functionName === `arccos`
                    ? r.x
                    : Math.tan(
                        I(
                          Math.atan2(r.y, r.x),
                          Math.atan(c.min),
                          Math.atan(c.max),
                        ),
                      ),
              a = G(i, c);
            return a === l ? null : { ...e, value: a };
          }),
          S = C(t, (t, n, r) => {
            let i = G(r.x, c);
            return i === l ? null : { ...e, value: i };
          }),
          w = i.formatMessage(
            {
              id: `learningBlock.trigInverse.inverseTrigonometryUnitCircleVisualizationTheInput`,
              defaultMessage: `Inverse trigonometry unit-circle visualization. The input {inputLabel} is {inputValue}, so theta is {angleRadiansCount, plural, one {{angleRadians} radian} other {{angleRadians} radians}}, about {angleDegreesCount, plural, one {{angleDegrees} degree} other {{angleDegrees} degrees}}.`,
            },
            {
              inputLabel: D(e.functionName),
              inputValue: W(i, e.functionName, l),
              angleRadiansCount: Number(u.toFixed(2)),
              angleRadians: R(i, u, 2),
              angleDegreesCount: Number(d.toFixed(1)),
              angleDegrees: R(i, d, 1),
            },
          ),
          T = (0, j.jsx)(ee, {
            ...y(n),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: -1.4, xMax: P, yMin: -1.4, yMax: P },
              paddingUnits: 0.2,
            },
            grid: { xStep: 0.2, yStep: 0.2 },
            circles: h,
            segments: g,
            points: _,
            angles: b,
            onDragPoint: x,
            ariaLabel: w,
          }),
          E = (0, j.jsx)(te, {
            ...y(n),
            viewport: {
              mode: `bounds`,
              bounds: p.bounds,
              paddingFraction: 0.15,
              equalScale: p.equalScale,
              refreshOnDataChange: !1,
            },
            xAxisLabel: D(e.functionName),
            xAxisLabelFormat: `text`,
            yAxisLabel: `θ`,
            yAxisLabelFormat: `text`,
            series: [
              { id: e.functionName, kind: `sampled-function`, rpn: p.rpn },
            ],
            points: [{ x: l, y: u, draggable: !0, active: a }],
            onDragPoint: S,
            showCoordinateTooltip: !1,
            ariaLabel: i.formatMessage(
              {
                id: `learningBlock.trigInverse.graphOfTheInverseTrigonometricFunctionThe`,
                defaultMessage: `Graph of the inverse trigonometric function. The highlighted point has input {inputValue} and theta {angleRadiansCount, plural, one {{angleRadians} radian} other {{angleRadians} radians}}, about {angleDegreesCount, plural, one {{angleDegrees} degree} other {{angleDegrees} degrees}}.`,
              },
              {
                inputValue: W(i, e.functionName, l),
                angleRadiansCount: Number(u.toFixed(2)),
                angleRadians: R(i, u, 2),
                angleDegreesCount: Number(d.toFixed(1)),
                angleDegrees: R(i, d, 1),
              },
            ),
          });
        return (0, j.jsxs)(`div`, {
          className: `flex h-full w-full items-center gap-2`,
          children: [
            (0, j.jsx)(`div`, { className: `min-w-0 flex-1`, children: T }),
            (0, j.jsx)(`div`, { className: `min-w-0 flex-1`, children: E }),
          ],
        });
      }));
  }))();
}
oe();
export {
  X as TrigInverseCaption,
  ie as TrigInverseControls,
  ae as TrigInverseVisualization,
};
//# sourceMappingURL=visualization-2379288de567.js.map
