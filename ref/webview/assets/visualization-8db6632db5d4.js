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
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, t as y } from "./math-block-drag-point-7840c60eb654.js";
import { n as b, r as x } from "./tokenize-math-block-92dba400da42.js";
import { n as S, t as ee } from "./null-throws-c7a886463bcb.js";
import {
  a as C,
  c as te,
  i as w,
  l as T,
  n as E,
  o as D,
  r as O,
  s as k,
  t as A,
} from "./model-816de77e9772.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      (j = i()),
      n(),
      c(),
      f(),
      b(),
      ee(),
      m(),
      g(),
      v(),
      te(),
      (M = a()),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--border-heavy)`),
      (F = `var(--learning-block-color-companion)`),
      (I = S(x(`y = p*x^3 + q*x^2 + r*x + s`))),
      (L = 1e-6),
      (R = 0.12),
      (z = 0.4),
      (B = (e, t, n) => Math.min(n, Math.max(t, e))),
      (V = (e, t) => `(${D(e)}, ${D(t)})`),
      (H = (e) => {
        let t = D(e);
        return e < 0 ? `(${t})` : t;
      }),
      (U = ({ a: e, b: t, c: n, secantSlope: r }) =>
        `\\frac{f(${D(e)})-f(${D(t)})}{${H(e)}-${H(t)}}=${D(r)}=f'(c)\\text{ at }c\\approx${D(n)}`),
      (W = (e) => ({
        aMin: Math.max(E.min, e.b - w.max, O.min * 2 - e.b),
        aMax: Math.min(e.b - E.minGap, O.max * 2 - e.b),
        bMin: Math.max(e.a + E.minGap, O.min * 2 - e.a),
        bMax: Math.min(E.max, e.a + w.max, O.max * 2 - e.a),
      })),
      (G = (e) => {
        let t = T({
          ...e,
          intervalCenter: A.intervalCenter,
          intervalWidth: A.intervalWidth,
        });
        return k(t, C(t));
      }),
      (K = ({ a: e, b: t, c: n, fa: r, fb: i, fc: a }) => ({
        xMin: Math.min(e, t, n),
        xMax: Math.max(e, t, n),
        yMin: Math.min(r, i, a),
        yMax: Math.max(r, i, a),
      })),
      (q = (e, t) =>
        e.xMin <= t.xMin + L &&
        e.xMax >= t.xMax - L &&
        e.yMin <= t.yMin + L &&
        e.yMax >= t.yMax - L),
      (J = (e, t, n) => {
        let r = e ?? t;
        if (q(r, n)) return r;
        let i = Math.max((r.xMax - r.xMin) * R, z),
          a = Math.max((r.yMax - r.yMin) * R, z);
        return {
          xMin: Math.min(r.xMin, n.xMin - i),
          xMax: Math.max(r.xMax, n.xMax + i),
          yMin: Math.min(r.yMin, n.yMin - a),
          yMax: Math.max(r.yMax, n.yMax + a),
        };
      }),
      (Y = (e, t, n) => {
        let r = (0, j.useRef)(null);
        return n
          ? ((r.current = J(r.current, e, t)), r.current)
          : ((r.current = null), e);
      }),
      (X = ({ values: e }) => {
        "use forget";
        let t = C(T(e));
        return (0, M.jsx)(d, {
          children: (0, M.jsx)(l, { content: U(t), format: `katex` }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = T(e),
          s = C(a),
          c = W(s),
          l = i.formatMessage({
            id: `learningBlock.meanValueTheorem.endpointALabel`,
            defaultMessage: `a`,
          }),
          d = i.formatMessage({
            id: `learningBlock.meanValueTheorem.endpointBLabel`,
            defaultMessage: `b`,
          }),
          f = i.formatMessage({
            id: `learningBlock.meanValueTheorem.endpointAAriaLabel`,
            defaultMessage: `Left endpoint a`,
          }),
          m = i.formatMessage({
            id: `learningBlock.meanValueTheorem.endpointBAriaLabel`,
            defaultMessage: `Right endpoint b`,
          }),
          h = (e, t) => {
            let r = e === `a` ? B(t, c.aMin, c.aMax) : s.a,
              i = e === `b` ? B(t, c.bMin, c.bMax) : s.b;
            (0, j.startTransition)(() => {
              n(
                T({ ...a, intervalCenter: (r + i) / 2, intervalWidth: i - r }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, M.jsx)(u, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.meanValueTheorem.controlsDescription`,
            defaultMessage: `Change endpoints {leftEndpoint} and {rightEndpoint}, or drag them on the graph. The graph finds an interior x-coordinate {interiorCoordinate} where the tangent slope equals the secant slope.`,
            values: {
              leftEndpoint: `a`,
              rightEndpoint: `b`,
              interiorCoordinate: `c`,
            },
          }),
          children: (0, M.jsx)(p, {
            inputs: [
              {
                variable: l,
                min: E.min,
                max: E.max,
                step: E.step,
                value: s.a,
                onChange: (e) => h(`a`, e),
                ariaLabel: f,
              },
              {
                variable: d,
                min: E.min,
                max: E.max,
                step: E.step,
                value: s.b,
                onChange: (e) => h(`b`, e),
                ariaLabel: m,
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = T(e),
          o = C(a),
          s = n === `thumbnail`,
          c = Y(G(a), K(o), !s),
          l = s ? 1.6 : 2,
          u = (0, j.useMemo)(
            () => [
              {
                x: o.a,
                y: o.fa,
                label: `a`,
                labelPosition: `left`,
                style: `handle`,
                draggable: !0,
              },
              {
                x: o.b,
                y: o.fb,
                label: `b`,
                labelPosition: `right`,
                style: `handle`,
                draggable: !0,
              },
              {
                x: o.c,
                y: o.fc,
                label: `c`,
                labelPosition: `above`,
                labelStyle: `derived_pill`,
                labelPillColorOverride: {
                  fill: F,
                  stroke: `var(--bg-primary)`,
                },
                style: `dot`,
                appearance: {
                  fill: F,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.5,
                  radius: s ? 3.5 : 4.5,
                },
              },
            ],
            [o, s],
          ),
          d = (0, j.useMemo)(() => {
            let e = (e) => o.fc + o.tangentSlope * (e - o.c);
            return [
              {
                id: `secant`,
                from: { x: o.a, y: o.fa },
                to: { x: o.b, y: o.fb },
                stroke: P,
                strokeWidth: l,
                strokeDasharray: `5 4`,
              },
              {
                id: `tangent`,
                from: { x: c.xMin, y: e(c.xMin) },
                to: { x: c.xMax, y: e(c.xMax) },
                stroke: F,
                strokeWidth: l,
                strokeDasharray: `6 4`,
              },
            ];
          }, [o, l, c]),
          f = y(t, (e, t) => (n) => {
            let r = T(n),
              i = C(r);
            if (e === 0) {
              let e = Math.min(i.a + t.dx, i.b - E.minGap);
              return T({
                ...r,
                intervalCenter: (e + i.b) / 2,
                intervalWidth: i.b - e,
              });
            }
            if (e === 1) {
              let e = Math.max(i.b + t.dx, i.a + E.minGap);
              return T({
                ...r,
                intervalCenter: (i.a + e) / 2,
                intervalWidth: e - i.a,
              });
            }
            return null;
          }),
          p = i.formatMessage(
            {
              id: `learningBlock.meanValueTheorem.visualizationDescription`,
              defaultMessage: `Mean value theorem graph of function {functionName}. Endpoint {leftPointName} is {pointA}, and endpoint {rightPointName} is {pointB}. The secant line from {leftPointName} to {rightPointName} has slope {secantSlope}. Point {interiorPointName} is {pointC}, with x-coordinate {interiorCoordinate} approximately {c}. The tangent line at {interiorPointName} has slope {tangentSlope}, equal to the secant slope.`,
            },
            {
              functionName: `f`,
              leftPointName: `a`,
              rightPointName: `b`,
              interiorPointName: `c`,
              interiorCoordinate: `c`,
              pointA: V(o.a, o.fa),
              pointB: V(o.b, o.fb),
              pointC: V(o.c, o.fc),
              secantSlope: D(o.secantSlope),
              c: D(o.c),
              tangentSlope: D(o.tangentSlope),
            },
          );
        return (0, M.jsx)(h, {
          ..._(n),
          viewport: {
            mode: `bounds`,
            bounds: c,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !0,
          },
          series: [
            {
              id: `function`,
              kind: `sampled-function`,
              rpn: I,
              constants: {
                p: a.cubicCoefficient,
                q: a.quadraticCoefficient,
                r: a.linearCoefficient,
                s: a.constantTerm,
              },
              stroke: N,
              strokeWidth: l,
            },
          ],
          segments: d,
          points: u,
          onDragPoint: f,
          showCoordinateTooltip: !1,
          ariaLabel: p,
        });
      }));
  }))();
}
$();
export {
  X as MeanValueTheoremCaption,
  Z as MeanValueTheoremControls,
  Q as MeanValueTheoremVisualization,
};
//# sourceMappingURL=visualization-8db6632db5d4.js.map
