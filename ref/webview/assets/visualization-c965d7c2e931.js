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
import { n as S, t as C } from "./null-throws-c7a886463bcb.js";
import {
  a as w,
  c as T,
  i as E,
  l as D,
  n as O,
  o as k,
  r as A,
  s as j,
  u as M,
} from "./model-397adfbb4078.js";
var N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (s(),
      (N = i()),
      n(),
      c(),
      f(),
      b(),
      v(),
      m(),
      g(),
      C(),
      j(),
      (P = a()),
      (F = `var(--learning-block-color-primary)`),
      (I = `var(--learning-block-color-secondary)`),
      (L = `var(--learning-block-color-third)`),
      (R = (e) =>
        Array.from({ length: e.max - e.min + 1 }, (t, n) => {
          let r = e.min + n;
          return { value: r, label: String(r) };
        })),
      (z = R(O.leftRootMultiplicity)),
      (B = R(O.rightRootMultiplicity)),
      (V = ({ title: e, children: t }) =>
        (0, P.jsxs)(`section`, {
          "data-factor-section": !0,
          className: `grid max-w-full min-w-0 gap-1 sm:gap-2`,
          children: [
            (0, P.jsx)(`div`, {
              className: `hidden min-h-5 max-w-full min-w-0 items-center gap-2 sm:flex`,
              children: (0, P.jsx)(`span`, {
                className: `min-w-0 [overflow-wrap:anywhere]`,
                children: e,
              }),
            }),
            t,
          ],
        })),
      (H = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = T(e),
          a = w(i);
        return (0, P.jsx)(d, {
          children: (0, P.jsx)(l, {
            children: (0, P.jsx)(t, {
              id: `learningBlock.polynomialMultiplicityIntercepts.stateCaption`,
              defaultMessage: `At {coordinateOne}, multiplicity {multiplicityOne} {behaviorOne, select, touches {touches and turns} flatCross {crosses flatly} crosses {crosses} other {meets the axis}}; at {coordinateTwo}, multiplicity {multiplicityTwo} {behaviorTwo, select, touches {touches and turns} flatCross {crosses flatly} crosses {crosses} other {meets the axis}}.`,
              values: {
                coordinateOne: `x = ${n.formatNumber(a.leftRoot, { maximumFractionDigits: 2 })}`,
                coordinateTwo: `x = ${n.formatNumber(a.rightRoot, { maximumFractionDigits: 2 })}`,
                multiplicityOne: i.leftRootMultiplicity,
                multiplicityTwo: i.rightRootMultiplicity,
                behaviorOne: E(i.leftRootMultiplicity),
                behaviorTwo: E(i.rightRootMultiplicity),
              },
            }),
          }),
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = T(e),
          s = i.formatMessage({
            id: `learningBlock.polynomialMultiplicityIntercepts.rootCenter`,
            defaultMessage: `Center`,
          }),
          c = i.formatMessage({
            id: `learningBlock.polynomialMultiplicityIntercepts.rootSeparation`,
            defaultMessage: `Separation`,
          }),
          l = i.formatMessage({
            id: `learningBlock.polynomialMultiplicityIntercepts.firstMultiplicity`,
            defaultMessage: `Left zero`,
          }),
          d = i.formatMessage({
            id: `learningBlock.polynomialMultiplicityIntercepts.secondMultiplicity`,
            defaultMessage: `Right zero`,
          }),
          f = (e, t) => {
            n(
              T({ ...a, [e]: t }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          },
          m = (e, t) => {
            n(D(a, e, t), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, P.jsx)(u, {
          screenReaderContent: (0, P.jsx)(t, {
            id: `learningBlock.polynomialMultiplicityIntercepts.controlsDescription`,
            defaultMessage: `Set the midpoint and separation of the two zeros, or drag either colored x-intercept. Choose each multiplicity with the segmented controls.`,
          }),
          children: (0, P.jsxs)(`div`, {
            className: `grid min-w-0 gap-1 sm:gap-4`,
            children: [
              (0, P.jsx)(V, {
                title: (0, P.jsx)(t, {
                  id: `learningBlock.polynomialMultiplicityIntercepts.rootPositions`,
                  defaultMessage: `Root positions`,
                }),
                children: (0, P.jsx)(`div`, {
                  children: (0, P.jsx)(p, {
                    inputs: [
                      {
                        variable: s,
                        variableFormat: `text`,
                        min: O.rootCenter.min,
                        max: O.rootCenter.max,
                        step: O.rootCenter.step,
                        value: a.rootCenter,
                        ariaLabel: s,
                        onChange: (e) => f(`rootCenter`, e),
                      },
                      {
                        variable: c,
                        variableFormat: `text`,
                        min: O.rootSeparation.min,
                        max: O.rootSeparation.max,
                        step: O.rootSeparation.step,
                        value: a.rootSeparation,
                        ariaLabel: c,
                        onChange: (e) => f(`rootSeparation`, e),
                      },
                    ],
                  }),
                }),
              }),
              (0, P.jsx)(V, {
                title: (0, P.jsx)(t, {
                  id: `learningBlock.polynomialMultiplicityIntercepts.multiplicities`,
                  defaultMessage: `Multiplicities`,
                }),
                children: (0, P.jsx)(`div`, {
                  children: (0, P.jsx)(p, {
                    inputs: [
                      {
                        variable: l,
                        variableFormat: `text`,
                        min: O.leftRootMultiplicity.min,
                        max: O.leftRootMultiplicity.max,
                        step: O.leftRootMultiplicity.step,
                        value: a.leftRootMultiplicity,
                        options: z,
                        ariaLabel: l,
                        onChange: (e) => m(`leftRootMultiplicity`, e),
                      },
                      {
                        variable: d,
                        variableFormat: `text`,
                        min: O.rightRootMultiplicity.min,
                        max: O.rightRootMultiplicity.max,
                        step: O.rightRootMultiplicity.step,
                        value: a.rightRootMultiplicity,
                        options: B,
                        ariaLabel: d,
                        onChange: (e) => m(`rightRootMultiplicity`, e),
                      },
                    ],
                  }),
                }),
              }),
            ],
          }),
        });
      }),
      (W = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = T(e),
          o = w(a),
          s = n === `thumbnail`,
          c = (0, N.useMemo)(
            () => S(x(A(a))),
            [a.leftRootMultiplicity, a.rightRootMultiplicity],
          ),
          l = k(a),
          u = (0, N.useMemo)(
            () => ({ k: l, a: o.leftRoot, b: o.rightRoot }),
            [o.leftRoot, o.rightRoot, l],
          ),
          d = (0, N.useMemo)(
            () => [
              {
                x: o.leftRoot,
                y: 0,
                draggable: !s,
                style: `handle`,
                appearance: { fill: I, radius: s ? 3.5 : 5 },
              },
              {
                x: o.rightRoot,
                y: 0,
                draggable: !s,
                style: `handle`,
                appearance: { fill: L, radius: s ? 3.5 : 5 },
              },
            ],
            [
              s,
              o.leftRoot,
              o.rightRoot,
              a.leftRootMultiplicity,
              a.rightRootMultiplicity,
            ],
          ),
          f = y(t, (e, t, n) => {
            let r = e === 0 ? `leftRoot` : `rightRoot`,
              i = M(a, r, n.x);
            return w(i)[r] === o[r] ? null : i;
          }),
          p = i.formatMessage(
            {
              id: `learningBlock.polynomialMultiplicityIntercepts.visualizationDescription`,
              defaultMessage: `Factored polynomial graph with zeros at {coordinateOne} and {coordinateTwo}. At the left zero, multiplicity {multiplicityOne} {behaviorOne, select, touches {touches the x-axis and turns} flatCross {flattens as it crosses the x-axis} crosses {crosses the x-axis} other {meets the x-axis}}. At the right zero, multiplicity {multiplicityTwo} {behaviorTwo, select, touches {touches the x-axis and turns} flatCross {flattens as it crosses the x-axis} crosses {crosses the x-axis} other {meets the x-axis}}. Drag either x-intercept to move its zero.`,
            },
            {
              coordinateOne: `x = ${i.formatNumber(o.leftRoot, { maximumFractionDigits: 2 })}`,
              coordinateTwo: `x = ${i.formatNumber(o.rightRoot, { maximumFractionDigits: 2 })}`,
              multiplicityOne: a.leftRootMultiplicity,
              multiplicityTwo: a.rightRootMultiplicity,
              behaviorOne: E(a.leftRootMultiplicity),
              behaviorTwo: E(a.rightRootMultiplicity),
            },
          );
        return (0, P.jsx)(h, {
          ..._(n),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -5, xMax: 5, yMin: -5, yMax: 5 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `polynomial`,
              kind: `sampled-function`,
              rpn: c,
              constants: u,
              stroke: F,
              strokeWidth: s ? 2 : 2.4,
            },
          ],
          points: d,
          onDragPoint: s ? void 0 : f,
          ariaLabel: p,
          showCoordinateTooltip: !1,
          seriesStrokeWidthScale: s ? 1.15 : 1,
          xAxisLabel: s ? void 0 : `x`,
        });
      }));
  }))();
}
G();
export {
  H as PolynomialMultiplicityInterceptsCaption,
  U as PolynomialMultiplicityInterceptsControls,
  W as PolynomialMultiplicityInterceptsVisualization,
};
//# sourceMappingURL=visualization-c965d7c2e931.js.map
