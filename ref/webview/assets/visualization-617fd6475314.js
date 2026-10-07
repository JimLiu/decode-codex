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
import { n as v, r as y } from "./tokenize-math-block-92dba400da42.js";
import { n as b, t as x } from "./null-throws-c7a886463bcb.js";
import {
  a as S,
  i as C,
  n as w,
  o as T,
  r as E,
} from "./model-d7d56680b09d.js";
var D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (s(),
      (D = i()),
      n(),
      c(),
      f(),
      v(),
      m(),
      g(),
      x(),
      E(),
      S(),
      (O = a()),
      (k = b(y(`y = d + v * (1 - ((x - c) / r)^2)`))),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--learning-block-color-primary)`),
      (N = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (P = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = w(e);
        return (0, O.jsx)(d, {
          children: (0, O.jsx)(l, {
            children: (0, O.jsx)(t, {
              id: `learningBlock.rollesTheorem.currentStateCaption`,
              defaultMessage: `f(a) = f(b) = {y}; at c = {c}, f′(c) = 0.`,
              values: { y: N(n, i.values.endpointY), c: N(n, i.centerX) },
            }),
          }),
        });
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = w(e),
          s = i.formatMessage({
            id: `learningBlock.rollesTheorem.curveHeightLabel`,
            defaultMessage: `Curve height`,
          }),
          c = i.formatMessage({
            id: `learningBlock.rollesTheorem.curveHeightAriaLabel`,
            defaultMessage: `Curve height relative to the endpoints`,
          }),
          l = i.formatMessage(
            {
              id: `learningBlock.rollesTheorem.curveHeightAriaValue`,
              defaultMessage: `The curve differs from its endpoints by {value}`,
            },
            { value: N(i, a.values.vertexOffset) },
          );
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.rollesTheorem.curveShapeControlsDescription`,
            defaultMessage: `Change the curve while the interval endpoints stay fixed and f(a) remains equal to f(b).`,
          }),
          children: (0, O.jsx)(p, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                min: T.parameters.vertexOffset.min,
                max: T.parameters.vertexOffset.max,
                step: 0.5,
                value: a.values.vertexOffset,
                ariaLabel: c,
                ariaValueText: l,
                onChange: (e) => {
                  n(
                    (t) => C({ ...t, vertexOffset: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = w(e),
          o = (0, D.useMemo)(
            () => ({
              d: a.values.endpointY,
              v: a.values.vertexOffset,
              c: a.centerX,
              r: a.halfWidth,
            }),
            [a.centerX, a.halfWidth, a.values.endpointY, a.values.vertexOffset],
          ),
          s = N(n, a.values.endpointY),
          c = N(n, a.pointA.x),
          l = N(n, a.pointB.x),
          u = N(n, a.centerX),
          d = Math.max(0.8, a.halfWidth * 0.32),
          f = a.centerX + d,
          p = a.viewport.yMax - a.viewport.yMin,
          m = a.viewport.yMax + p * 0.75,
          g = i ? { ...a.viewport, yMin: m - p * 2.6, yMax: m } : a.viewport,
          v = [
            {
              ...a.pointA,
              label: i ? void 0 : c,
              variableName: i ? void 0 : `a`,
              labelPosition: `below`,
              appearance: {
                fill: A,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: i ? 3.5 : 4.5,
              },
            },
            {
              ...a.pointB,
              label: i ? void 0 : l,
              variableName: i ? void 0 : `b`,
              labelPosition: `below`,
              appearance: {
                fill: A,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: i ? 3.5 : 4.5,
              },
            },
            {
              ...a.stationaryPoint,
              label: i ? void 0 : u,
              variableName: i ? void 0 : `c`,
              labelPosition: `left`,
              appearance: {
                fill: j,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: i ? 3.5 : 4.5,
              },
            },
          ],
          y = [
            {
              id: `equal-value-guide`,
              from: a.pointA,
              to: a.pointB,
              label: i ? void 0 : `f(a) = f(b) = ${s}`,
              labelStyle: `foreground_text`,
              labelPlacement: a.values.vertexOffset > 0 ? `below` : `above`,
              labelOffsetPx: 16,
              stroke: M,
              strokeWidth: 1.4,
              strokeDasharray: `5 4`,
              opacity: 0.58,
            },
            {
              id: `stationary-tangent`,
              from: { x: a.centerX - d, y: a.vertexY },
              to: { x: a.centerX + d, y: a.vertexY },
              stroke: j,
              strokeWidth: i ? 2 : 2.4,
            },
            {
              id: `stationary-tangent-label`,
              from: { x: f, y: a.vertexY },
              to: { x: f, y: a.vertexY },
              label: i ? void 0 : `f'(c) = 0`,
              labelStyle: `foreground_text`,
              labelPlacement: a.values.vertexOffset > 0 ? `above` : `below`,
              labelOffsetPx: 16,
              stroke: `transparent`,
              strokeWidth: 0,
            },
          ],
          b = n.formatMessage(
            {
              id: `learningBlock.rollesTheorem.visualizationDescription`,
              defaultMessage: `Rolle's theorem graph of a continuous, differentiable function. The interval endpoints are a equals {a} and b equals {b}, with f of a and f of b both equal to {y}. Between them, the curve has a stationary point at x-coordinate {c}, denoted by c, where the tangent is horizontal and f prime of c equals zero.`,
            },
            { a: c, b: l, c: u, y: s },
          );
        return (0, O.jsx)(h, {
          ..._(t),
          viewport: {
            mode: `bounds`,
            bounds: g,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `rolles-theorem-function`,
              kind: `sampled-function`,
              rpn: k,
              constants: o,
              stroke: A,
              strokeWidth: i ? 2 : 2.2,
            },
          ],
          points: v,
          segments: y,
          showCoordinateTooltip: !1,
          ariaLabel: b,
        });
      }));
  }))();
}
L();
export {
  P as RollesTheoremCaption,
  F as RollesTheoremControls,
  I as RollesTheoremVisualization,
};
//# sourceMappingURL=visualization-617fd6475314.js.map
