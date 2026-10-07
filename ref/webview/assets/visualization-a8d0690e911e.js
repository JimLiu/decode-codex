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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, t as b } from "./type-c65766b09e91.js";
var x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (b(),
      (x = { ...y.parameters.auroc, step: 0.01 }),
      (S = { ...y.parameters.threshold, step: 0.01 }),
      (C = (e, t, n) => Math.min(n, Math.max(t, e))),
      (w = (e) => ({
        auroc: Number.isFinite(e.auroc)
          ? C(e.auroc, x.min, x.max)
          : x.defaultValue,
        threshold: Number.isFinite(e.threshold)
          ? C(e.threshold, S.min, S.max)
          : S.defaultValue,
      })),
      (T = (e) => e / (1 - e)),
      (E = (e, t) => 1 - (1 - C(e, 0, 1)) ** T(t)),
      (D = (e, t) => {
        let n = 1 - t;
        return { x: n, y: E(n, e) };
      }),
      (O = (e, t, n = 160) => {
        let r = D(e, t),
          i = new Set([r.x]);
        for (let e = 0; e <= n; e += 1) i.add(e / n);
        return [...i].sort((e, t) => e - t).map((t) => ({ x: t, y: E(t, e) }));
      }),
      (k = (e) => {
        let t = w(e);
        return {
          ...t,
          exponent: T(t.auroc),
          operatingPoint: D(t.auroc, t.threshold),
          curvePoints: O(t.auroc, t.threshold),
        };
      }));
  }))();
}
var j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      _(),
      A(),
      (j = i()),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--text-tertiary)`),
      (P = `var(--learning-block-accent)`),
      (F = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (I = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 1 })),
      (L = (e, t) =>
        t === 0.5
          ? e.formatMessage({
              id: `learningBlock.rocCurve.quality.chance`,
              defaultMessage: `chance-level`,
            })
          : t < 0.7
            ? e.formatMessage({
                id: `learningBlock.rocCurve.quality.limited`,
                defaultMessage: `limited`,
              })
            : t < 0.85
              ? e.formatMessage({
                  id: `learningBlock.rocCurve.quality.useful`,
                  defaultMessage: `useful`,
                })
              : t < 0.93
                ? e.formatMessage({
                    id: `learningBlock.rocCurve.quality.strong`,
                    defaultMessage: `strong`,
                  })
                : e.formatMessage({
                    id: `learningBlock.rocCurve.quality.excellent`,
                    defaultMessage: `excellent`,
                  })),
      (R = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = k(e),
          s = f(i);
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.rocCurve.controlsDescription`,
            defaultMessage: `Change AUROC to reshape the curve. Change the classification threshold to move the operating point along that curve.`,
          }),
          children: (0, j.jsx)(m, {
            inputs: [
              {
                variable: `AUROC`,
                variableFormat: `text`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: o.auroc,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.rocCurve.aurocControl`,
                  defaultMessage: `Area under the ROC curve`,
                }),
                ariaValueText: F(i, o.auroc),
                ...s,
                onChange: (e) =>
                  n(
                    { auroc: e, threshold: o.threshold },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.rocCurve.thresholdControl`,
                  defaultMessage: `Threshold`,
                }),
                variableFormat: `text`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.threshold,
                ariaValueText: F(i, o.threshold),
                ...s,
                onChange: (e) =>
                  n(
                    { auroc: o.auroc, threshold: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = k(e);
        return (0, j.jsx)(u, {
          children: (0, j.jsx)(c, {
            children: (0, j.jsx)(t, {
              id: `learningBlock.rocCurve.caption`,
              defaultMessage: `At threshold {threshold}, the true-positive rate is {truePositiveRate} and the false-positive rate is {falsePositiveRate}; AUROC {auroc} indicates {quality} separation`,
              values: {
                threshold: F(n, i.threshold),
                truePositiveRate: I(n, i.operatingPoint.y),
                falsePositiveRate: I(n, i.operatingPoint.x),
                auroc: F(n, i.auroc),
                quality: L(n, i.auroc),
              },
            }),
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = k(e),
          a = t === `thumbnail`,
          o = n.formatMessage({
            id: `learningBlock.rocCurve.rocLegend`,
            defaultMessage: `ROC`,
          }),
          s = n.formatMessage({
            id: `learningBlock.rocCurve.noSkillLegend`,
            defaultMessage: `No skill`,
          }),
          c = n.formatMessage(
            {
              id: `learningBlock.rocCurve.visualizationDescription`,
              defaultMessage: `ROC curve with AUROC {auroc}. At threshold {threshold}, the operating point has false-positive rate {falsePositiveRate} and true-positive rate {truePositiveRate}. A dashed diagonal shows no-skill performance.`,
            },
            {
              auroc: F(n, i.auroc),
              threshold: F(n, i.threshold),
              falsePositiveRate: I(n, i.operatingPoint.x),
              truePositiveRate: I(n, i.operatingPoint.y),
            },
          ),
          l = n.formatMessage(
            {
              id: `learningBlock.rocCurve.operatingPointDescription`,
              defaultMessage: `Threshold {threshold}: false-positive rate {falsePositiveRate}, true-positive rate {truePositiveRate}`,
            },
            {
              threshold: F(n, i.threshold),
              falsePositiveRate: I(n, i.operatingPoint.x),
              truePositiveRate: I(n, i.operatingPoint.y),
            },
          );
        return (0, j.jsx)(g, {
          ...v(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `no-skill`,
              kind: `line-segment`,
              from: { x: 0, y: 0 },
              to: { x: 1, y: 1 },
              stroke: N,
              strokeWidth: 1.5,
              strokeDasharray: `5 4`,
            },
            {
              id: `roc`,
              kind: `polyline`,
              points: i.curvePoints,
              stroke: M,
              strokeWidth: 2.5,
            },
          ],
          segments: a
            ? []
            : [
                {
                  from: { x: i.operatingPoint.x, y: 0 },
                  to: i.operatingPoint,
                  kind: `guide`,
                  stroke: P,
                  strokeWidth: 1.5,
                  strokeDasharray: `3 3`,
                },
                {
                  from: { x: 0, y: i.operatingPoint.y },
                  to: i.operatingPoint,
                  kind: `guide`,
                  stroke: P,
                  strokeWidth: 1.5,
                  strokeDasharray: `3 3`,
                },
              ],
          points: [
            {
              ...i.operatingPoint,
              label: a ? void 0 : F(n, i.threshold),
              variableName: a ? void 0 : `t`,
              labelStyle: `active_pill`,
              active: !0,
              ariaLabel: l,
            },
          ],
          legend: a
            ? void 0
            : [
                { label: o, stroke: M, strokeWidth: 2.5 },
                {
                  label: s,
                  stroke: N,
                  strokeWidth: 1.5,
                  strokeDasharray: `5 4`,
                },
              ],
          ariaLabel: c,
          formatCoordinateValue: (e) =>
            n.formatNumber(e, { maximumFractionDigits: 1 }),
          showCoordinateTooltip: !1,
          xAxisLabel: a ? void 0 : `FPR`,
          xAxisLabelFormat: `text`,
          yAxisLabel: a ? void 0 : `TPR`,
          yAxisLabelFormat: `text`,
        });
      }));
  }))();
}
V();
export {
  z as RocCurveCaption,
  R as RocCurveControls,
  B as RocCurveVisualization,
};
//# sourceMappingURL=visualization-a8d0690e911e.js.map
