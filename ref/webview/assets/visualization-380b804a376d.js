import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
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
import {
  a as b,
  c as x,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
} from "./model-624ee5d1bac5.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (s(),
      r(),
      c(),
      f(),
      v(),
      m(),
      g(),
      E(),
      (O = a()),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-companion)`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = 0.25),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t) => {
        let n = Math.abs(e) < 0.005 ? 0 : e;
        return t.formatNumber(n, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
      }),
      (F = (e, t) =>
        t.formatNumber(e, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })),
      (I = (e, t) =>
        t.formatNumber(e, { maximumFractionDigits: 0, useGrouping: !1 })),
      (L = (e, t) => {
        switch (e) {
          case `negative`:
            return t.formatMessage({
              id: `learningBlock.correlation.negativePattern`,
              defaultMessage: `Negative`,
            });
          case `none`:
            return t.formatMessage({
              id: `learningBlock.correlation.noCorrelationPattern`,
              defaultMessage: `Near zero`,
            });
          case `positive`:
            return t.formatMessage({
              id: `learningBlock.correlation.positivePattern`,
              defaultMessage: `Positive`,
            });
        }
      }),
      (R = ({ children: e, instruction: t }) => {
        "use forget";
        return (0, O.jsxs)(`div`, {
          className: `relative w-full`,
          children: [
            (0, O.jsx)(`div`, {
              className: `text-token-text-secondary pointer-events-none absolute inset-x-0 top-2 z-10 text-center text-xs`,
              children: t,
            }),
            e,
          ],
        });
      }),
      (z = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = x(e),
          r = S(n.points);
        return r == null
          ? null
          : (0, O.jsx)(d, {
              children: (0, O.jsx)(l, {
                children: t.formatMessage(
                  {
                    id: `learningBlock.correlation.stateCaption`,
                    defaultMessage: `Linear correlation is {pattern, select, negative {negative} none {near zero} positive {positive} other {unknown}} (r = {correlation}).`,
                  },
                  { pattern: n.pattern, correlation: P(r, t) },
                ),
              }),
            });
      }),
      (B = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = x(e).pattern;
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(n, {
            id: `learningBlock.correlation.controlsDescription`,
            defaultMessage: `Choose a correlation direction. You can also drag points in the scatter plot; the selected direction, least-squares regression line, and Pearson correlation update together.`,
          }),
          children: (0, O.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.correlation.patternControl`,
                  defaultMessage: `Correlation direction`,
                }),
                min: 0,
                max: C.length - 1,
                step: 1,
                value: C.indexOf(a),
                options: C.map((e, t) => ({ value: t, label: L(e, r) })),
                onChange: (e) => {
                  let n = C[e] ?? T;
                  t(
                    { pattern: n, points: b(n) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (V = ({ values: e, setValues: n, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = x(e),
          s = S(o.points);
        if (s == null) return null;
        let c = r === `thumbnail`,
          l = w(o.points),
          u = o.points.map((e, t) => ({
            ...e,
            draggable: !c,
            keyboardStep: M,
            ariaLabel: c
              ? void 0
              : a.formatMessage(
                  {
                    id: `learningBlock.correlation.pointLabel`,
                    defaultMessage: `Point {pointNumber, number}, X {x}, Y {y}. Use arrow keys to move it.`,
                  },
                  { pointNumber: t + 1, x: F(e.x, a), y: F(e.y, a) },
                ),
            appearance: {
              fill: k,
              stroke: j,
              strokeWidth: c ? 1 : 1.5,
              radius: c ? 3.5 : 5.2,
            },
          })),
          d = l
            ? [
                {
                  from: l[0],
                  to: l[1],
                  stroke: A,
                  strokeWidth: c ? 2 : 2.6,
                  opacity: 0.95,
                },
              ]
            : [],
          f = y(n, (e, t, n) => (t) => {
            let r = x(t);
            if (e < 0 || e >= r.points.length) return r;
            let i = r.points.map((t, r) =>
              r === e
                ? { x: N(n.x, D.min, D.max), y: N(n.y, D.min, D.max) }
                : t,
            );
            return S(i) == null ? r : x({ ...r, points: i });
          }),
          p = a.formatMessage(
            t(
              c
                ? {
                    id: `learningBlock.correlation.thumbnailDescription`,
                    defaultMessage: `Scatter plot with {pattern, select, negative {negative} none {near-zero} positive {positive} other {unknown}} linear correlation. Pearson correlation is {correlation}.`,
                  }
                : {
                    id: `learningBlock.correlation.interactiveVisualizationDescription`,
                    defaultMessage: `Interactive scatter plot with {pattern, select, negative {negative} none {near-zero} positive {positive} other {unknown}} linear correlation. Pearson correlation is {correlation}. Drag any point, or focus it and use the arrow keys, to change the relationship.`,
                  },
            ),
            { pattern: o.pattern, correlation: P(s, a) },
          ),
          m = a.formatMessage({
            id: `learningBlock.velocityAsSlope.dragPoints`,
            defaultMessage: `Drag points`,
          }),
          g = (0, O.jsx)(h, {
            ..._(r),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: D.min, xMax: D.max, yMin: D.min, yMax: D.max },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            segments: d,
            points: u,
            onDragPoint: c ? void 0 : f,
            ariaLabel: p,
            showCoordinateTooltip: !1,
            formatCoordinateValue: (e) => I(e, a),
            xAxisLabel: c ? void 0 : `X`,
            xAxisLabelFormat: `katex`,
            yAxisLabel: c ? void 0 : `Y`,
            yAxisLabelFormat: `katex`,
          });
        return c ? g : (0, O.jsx)(R, { instruction: m, children: g });
      }));
  }))();
}
H();
export {
  z as CorrelationCaption,
  B as CorrelationControls,
  V as CorrelationVisualization,
};
//# sourceMappingURL=visualization-380b804a376d.js.map
