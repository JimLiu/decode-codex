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
  a as g,
  n as _,
  o as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as x,
  c as S,
  i as C,
  l as w,
  n as T,
  o as E,
  r as D,
  s as O,
  t as k,
} from "./model-5dd2c88fcae7.js";
var A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      (A = i()),
      n(),
      _(),
      c(),
      f(),
      m(),
      y(),
      S(),
      O(),
      (j = a()),
      (M = D),
      (N = w.parameters.commonDifference),
      (P = w.parameters.commonRatio),
      (F = `var(--learning-block-color-primary)`),
      (I = `var(--learning-block-color-companion)`),
      (L = (e) => e.toFixed(2).replace(/\.?0+$/, ``)),
      (R = ({ values: e }) => {
        "use forget";
        let n = x(e);
        return (0, j.jsx)(d, {
          children: (0, j.jsx)(l, {
            children: (0, j.jsx)(t, {
              id: `learningBlock.arithmeticVsGeometric.stateCaption`,
              defaultMessage: `Start {first}; add {difference} or multiply by {ratio}.`,
              values: {
                first: E(n.initialTerm),
                difference: E(n.commonDifference),
                ratio: E(n.commonRatio),
              },
            }),
          }),
        });
      }),
      (z = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          { inputSelectorProps: s } = g({
            allowed: M,
            control: C,
            onChange: (e) =>
              i(
                (t) => ({ ...t, initialTerm: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.initialTerm,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = g({
            allowed: N,
            control: k,
            onChange: (e) =>
              i(
                (t) => ({ ...t, commonDifference: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.commonDifference,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = g({
            allowed: P,
            control: T,
            onChange: (e) =>
              i(
                (t) => ({ ...t, commonRatio: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.commonRatio,
            valuesVersion: n,
          }),
          d = a.formatMessage({
            id: `learningBlock.arithmeticVsGeometric.firstTermLabel`,
            defaultMessage: `First term`,
          }),
          f = a.formatMessage({
            id: `learningBlock.arithmeticVsGeometric.commonDifferenceLabel`,
            defaultMessage: `Common difference`,
          }),
          m = a.formatMessage({
            id: `learningBlock.arithmeticVsGeometric.commonRatioLabel`,
            defaultMessage: `Common ratio`,
          }),
          h = a.formatMessage({
            id: `learningBlock.arithmeticVsGeometric.startLabel`,
            defaultMessage: `Start`,
          }),
          _ = a.formatMessage({
            id: `learningBlock.arithmeticVsGeometric.addLabel`,
            defaultMessage: `Add`,
          }),
          v = a.formatMessage({
            id: `learningBlock.arithmeticVsGeometric.multiplyLabel`,
            defaultMessage: `Multiply`,
          });
        return (0, j.jsx)(u, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.arithmeticVsGeometric.controlsDescription`,
            defaultMessage: `Use the sliders to change the first term, common difference, and common ratio.`,
          }),
          children: (0, j.jsx)(`div`, {
            children: (0, j.jsx)(p, {
              inputs: [
                { variable: h, formatValueForInput: L, ...s, ariaLabel: d },
                { variable: _, formatValueForInput: L, ...c, ariaLabel: f },
                { variable: v, formatValueForInput: L, ...l, ariaLabel: m },
              ],
            }),
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, A.useDeferredValue)(e),
          a = t === `thumbnail`,
          { safeValue: o } = v({
            allowed: M,
            control: C,
            value: i.initialTerm,
          }),
          { safeValue: s } = v({
            allowed: N,
            control: k,
            value: i.commonDifference,
          }),
          { safeValue: c } = v({
            allowed: P,
            control: T,
            value: i.commonRatio,
          }),
          l = x({ initialTerm: o, commonDifference: s, commonRatio: c }),
          u = n.formatMessage({
            id: `learningBlock.arithmeticVsGeometric.arithmeticLabel`,
            defaultMessage: `Arithmetic`,
          }),
          d = n.formatMessage({
            id: `learningBlock.arithmeticVsGeometric.geometricLabel`,
            defaultMessage: `Geometric`,
          }),
          f = n.formatMessage({
            id: `learningBlock.arithmeticVsGeometric.termValueAxis`,
            defaultMessage: `Term value`,
          }),
          p = n.formatMessage(
            {
              id: `learningBlock.arithmeticVsGeometric.visualizationDescription`,
              defaultMessage: `Graph of the first eight terms of an arithmetic sequence and a geometric sequence. Both have first term {first}. The arithmetic sequence has common difference {difference}, and its eighth term is {arithmeticFinal}. The geometric sequence has common ratio {ratio}, and its eighth term is {geometricFinal}.`,
            },
            {
              first: E(l.initialTerm),
              difference: E(l.commonDifference),
              ratio: E(l.commonRatio),
              arithmeticFinal: E(l.arithmeticFinal),
              geometricFinal: E(l.geometricFinal),
            },
          ),
          m = (e, t) =>
            e.slice(1).map((n, r) => ({
              from: {
                x: e[r]?.termNumber ?? n.termNumber,
                y: e[r]?.value ?? n.value,
              },
              to: { x: n.termNumber, y: n.value },
              ...t,
            })),
          g = [
            ...m(l.arithmeticTerms, { stroke: F, strokeWidth: 2, opacity: 1 }),
            ...m(l.geometricTerms, {
              stroke: I,
              strokeWidth: 2,
              strokeDasharray: `5 4`,
              opacity: 1,
            }),
          ],
          _ = l.arithmeticTerms.map((e) => ({
            x: e.termNumber,
            y: e.value,
            appearance: {
              fill: F,
              stroke: `var(--bg-primary)`,
              strokeWidth: 2,
              radius: 4.5,
            },
          })),
          y = l.geometricTerms.map((e) => ({
            x: e.termNumber,
            y: e.value,
            appearance: {
              fill: I,
              stroke: `var(--bg-primary)`,
              strokeWidth: 2,
              radius: 4.5,
            },
          })),
          S = l.arithmeticTerms
            .filter((e, t) => e.value === l.geometricTerms[t]?.value)
            .map((e) => ({
              x: e.termNumber,
              y: e.value,
              appearance: {
                fill: `transparent`,
                stroke: I,
                strokeWidth: 1.5,
                radius: 6.25,
              },
            }));
        return (0, j.jsx)(h, {
          ...b(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0.5, xMax: 8.5, yMin: l.yMin, yMax: l.yMax },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !0,
          },
          segments: g,
          points: [...y, ..._, ...S],
          legend: a
            ? void 0
            : [
                { label: u, stroke: F, strokeWidth: 2 },
                { label: d, stroke: I, strokeWidth: 2, strokeDasharray: `5 4` },
              ],
          ariaLabel: p,
          showCoordinateTooltip: !1,
          formatCoordinateValue: E,
          yAxisLabel: a ? void 0 : f,
        });
      }));
  }))();
}
V();
export {
  R as ArithmeticVsGeometricCaption,
  z as ArithmeticVsGeometricControls,
  B as ArithmeticVsGeometricVisualization,
};
//# sourceMappingURL=visualization-d404c42763c7.js.map
