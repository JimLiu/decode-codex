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
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as h, n as g } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, t as b } from "./math-block-drag-point-7840c60eb654.js";
import { n as x, r as S } from "./tokenize-math-block-92dba400da42.js";
import { n as C, t as w } from "./null-throws-c7a886463bcb.js";
import { n as T, t as E } from "./type-bd43c0bf82aa.js";
var D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (E(),
      (D = T.parameters.x),
      (O = { baseMin: D.min, baseMax: D.max, step: 0.1 }),
      (k = {
        xMin: D.min / 2,
        xMax: D.max * 1.1,
        yMin: 0,
        yMax: Math.max(2 * D.max, 2 / D.min) * 1.2,
      }),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e) => A(e, D.min, D.max)),
      (M = (e) => ({ x: Number.isFinite(e.x) ? j(e.x) : D.defaultValue })),
      (N = (e) => {
        let { x: t } = M(e),
          n = 2 * t,
          r = 2 / t;
        return {
          x: t,
          directY: n,
          inverseY: r,
          directRatio: n / t,
          inverseProduct: t * r,
        };
      }));
  }))();
}
var F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (o(),
      n(),
      g(),
      d(),
      s(),
      x(),
      p(),
      _(),
      y(),
      w(),
      P(),
      (F = i()),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-companion)`),
      (R = 1e-9),
      (z = C(S(`y = 2 x`))),
      (B = C(S(`y = 2 / x`))),
      (V = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = N(e),
          a = (e) => n.formatNumber(e, { maximumFractionDigits: 2 });
        return (0, F.jsx)(u, {
          children: (0, F.jsx)(c, {
            children: (0, F.jsx)(t, {
              id: `learningBlock.directInverseProportion.stateCaption`,
              defaultMessage: `With input {x}, direct output is {directY}; output divided by input stays 2. Inverse output is {inverseY}; input times output stays 2.`,
              values: {
                x: a(i.x),
                directY: a(i.directY),
                inverseY: a(i.inverseY),
              },
            }),
          }),
        });
      }),
      (H = ({ values: e, valuesVersion: n, setValues: r }) => {
        "use forget";
        let { inputSelectorProps: i } = h({
          allowed: D,
          control: O,
          onChange: (e) =>
            r({ x: e }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
          value: M(e).x,
          valuesVersion: n,
        });
        return (0, F.jsx)(l, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.directInverseProportion.controlsDescription`,
            defaultMessage: `Use the x slider or drag either highlighted point horizontally.`,
          }),
          children: (0, F.jsx)(f, { inputs: [{ variable: `x`, ...i }] }),
        });
      }),
      (U = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = N(e),
          o = n === `thumbnail`,
          s = { maximumFractionDigits: 2 },
          c = i.formatNumber(a.x, s),
          l = i.formatNumber(a.directY, s),
          u = i.formatNumber(a.inverseY, s),
          d = Math.abs(a.directY - a.inverseY) < R,
          f = o ? 3.5 : 6,
          p = M(e),
          h = i.formatMessage({
            id: `learningBlock.directInverseProportion.directPointLabel`,
            defaultMessage: `Direct`,
          }),
          g = i.formatMessage({
            id: `learningBlock.directInverseProportion.inversePointLabel`,
            defaultMessage: `Inverse`,
          }),
          _ = i.formatMessage(
            {
              id: `learningBlock.directInverseProportion.directPointAriaLabel`,
              defaultMessage: `Direct point at x {x}, y {y}. Drag horizontally to change x.`,
            },
            { x: c, y: l },
          ),
          y = i.formatMessage(
            {
              id: `learningBlock.directInverseProportion.inversePointAriaLabel`,
              defaultMessage: `Inverse point at x {x}, y {y}. Drag horizontally to change x.`,
            },
            { x: c, y: u },
          ),
          x = d || a.directY < a.inverseY ? `above` : `below`,
          S = d || a.inverseY > a.directY ? `below` : `above`,
          C = b(t, (e, t, n) => ({ ...p, x: j(n.x) })),
          w = {
            x: a.x,
            y: a.directY,
            label: o ? void 0 : h,
            labelPosition: x,
            labelPillColorOverride: {
              fill: `var(--bg-primary)`,
              stroke: I,
              text: I,
            },
            ariaLabel: _,
            draggable: !o,
            style: o ? `dot` : `handle`,
            appearance: {
              fill: I,
              stroke: `var(--bg-primary)`,
              strokeWidth: o ? 1.5 : 2,
              radius: d ? (o ? 5.5 : 8) : f,
            },
          },
          T = {
            x: a.x,
            y: a.inverseY,
            label: o ? void 0 : g,
            labelPosition: S,
            labelPillColorOverride: {
              fill: `var(--bg-primary)`,
              stroke: L,
              text: L,
            },
            ariaLabel: y,
            draggable: !o,
            style: o ? `dot` : `handle`,
            appearance: {
              fill: L,
              stroke: `var(--bg-primary)`,
              strokeWidth: o ? 1.5 : 2,
              radius: d ? (o ? 2.5 : 4) : f,
            },
          },
          E = i.formatMessage({
            id: `learningBlock.directInverseProportion.directTitle`,
            defaultMessage: `Direct proportion`,
          }),
          D = i.formatMessage({
            id: `learningBlock.directInverseProportion.inverseTitle`,
            defaultMessage: `Inverse proportion`,
          }),
          O = i.formatMessage({
            id: `learningBlock.directInverseProportion.directLegendLabel`,
            defaultMessage: `Direct: y = 2x`,
          }),
          A = i.formatMessage({
            id: `learningBlock.directInverseProportion.inverseLegendLabel`,
            defaultMessage: `Inverse: y = 2/x`,
          }),
          P = o
            ? i.formatMessage(
                {
                  id: `learningBlock.directInverseProportion.directThumbnailDescription`,
                  defaultMessage: `Direct proportion graph y equals 2x. The highlighted point is x {x}, y {y}. The ratio y divided by x stays equal to 2.`,
                },
                { x: c, y: l },
              )
            : i.formatMessage(
                {
                  id: `learningBlock.directInverseProportion.directGraphDescription`,
                  defaultMessage: `Direct proportion graph y equals 2x. The highlighted point is x {x}, y {y}. Drag the point horizontally to change x. The ratio y divided by x stays equal to 2.`,
                },
                { x: c, y: l },
              ),
          V = o
            ? i.formatMessage(
                {
                  id: `learningBlock.directInverseProportion.inverseThumbnailDescription`,
                  defaultMessage: `Inverse proportion graph y equals 2 divided by x. The highlighted point is x {x}, y {y}. The product x times y stays equal to 2.`,
                },
                { x: c, y: u },
              )
            : i.formatMessage(
                {
                  id: `learningBlock.directInverseProportion.inverseGraphDescription`,
                  defaultMessage: `Inverse proportion graph y equals 2 divided by x. The highlighted point is x {x}, y {y}. Drag the point horizontally to change x. The product x times y stays equal to 2.`,
                },
                { x: c, y: u },
              );
        return (0, F.jsx)(m, {
          className: `mx-auto max-w-[560px]`,
          ...v(n),
          viewport: {
            mode: `bounds`,
            bounds: k,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: E,
              kind: `sampled-function`,
              rpn: z,
              stroke: I,
              strokeWidth: o ? 2.4 : 2,
            },
            {
              id: D,
              kind: `sampled-function`,
              rpn: B,
              stroke: L,
              strokeWidth: o ? 2.4 : 2,
            },
          ],
          segments: o
            ? void 0
            : [
                {
                  id: `x-guide`,
                  from: { x: a.x, y: 0 },
                  to: { x: a.x, y: Math.max(a.directY, a.inverseY) },
                  kind: `guide`,
                  stroke: `var(--text-tertiary)`,
                  strokeDasharray: `3 3`,
                },
              ],
          points: [w, T],
          legend: o
            ? void 0
            : [
                { label: O, stroke: I, strokeWidth: 2 },
                { label: A, stroke: L, strokeWidth: 2 },
              ],
          onDragPoint: o ? void 0 : C,
          xAxisLabel: ``,
          showCoordinateTooltip: !1,
          ariaLabel: `${P} ${V}`,
        });
      }));
  }))();
}
W();
export {
  V as DirectInverseProportionCaption,
  H as DirectInverseProportionControls,
  U as DirectInverseProportionVisualization,
};
//# sourceMappingURL=visualization-1bf0679cec81.js.map
