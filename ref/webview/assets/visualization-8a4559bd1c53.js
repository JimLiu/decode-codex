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
import { i as p, r as m, t as h } from "./model-f8363e95e559.js";
var g, _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((g = `_root_1qw76_1`),
      (_ = `_matrix_1qw76_16`),
      (v = `_matrixRow_1qw76_24`),
      (y = `_corner_1qw76_28`),
      (b = `_columnHeader_1qw76_29`),
      (x = `_rowHeader_1qw76_30`),
      (S = `_cell_1qw76_43`),
      (C = `_abbreviation_1qw76_61`),
      (w = `_count_1qw76_62`),
      (T = `_outcomeName_1qw76_72`),
      (E = `_thumbnailMatrix_1qw76_83`),
      (D = `_thumbnailCell_1qw76_92`),
      (O = {
        root: g,
        matrix: _,
        matrixRow: v,
        corner: y,
        columnHeader: b,
        rowHeader: x,
        cell: S,
        abbreviation: C,
        count: w,
        outcomeName: T,
        thumbnailMatrix: E,
        thumbnailCell: D,
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      k(),
      (A = i()),
      (j = { tp: `TP`, fp: `FP`, tn: `TN`, fn: `FN` }),
      (M = (e, t) =>
        t == null
          ? e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.undefinedResult`,
              defaultMessage: `undefined because the denominator is zero`,
            })
          : e.formatNumber(t, { style: `percent`, maximumFractionDigits: 1 })),
      (N = (e, t) => {
        switch (t) {
          case `accuracy`:
            return e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.metric.accuracy`,
              defaultMessage: `Accuracy`,
            });
          case `precision`:
            return e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.metric.precision`,
              defaultMessage: `Precision`,
            });
          case `recall`:
            return e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.metric.recall`,
              defaultMessage: `Recall`,
            });
          case `specificity`:
            return e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.metric.specificity`,
              defaultMessage: `Specificity`,
            });
          case `f1`:
            return e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.metric.f1`,
              defaultMessage: `F1 score`,
            });
        }
      }),
      (P = (e, t) => {
        switch (t) {
          case `tp`:
            return e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.outcome.truePositive`,
              defaultMessage: `True positive`,
            });
          case `fp`:
            return e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.outcome.falsePositive`,
              defaultMessage: `False positive`,
            });
          case `tn`:
            return e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.outcome.trueNegative`,
              defaultMessage: `True negative`,
            });
          case `fn`:
            return e.formatMessage({
              id: `learningBlock.confusionMatrixMetrics.outcome.falseNegative`,
              defaultMessage: `False negative`,
            });
        }
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = m(e);
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.confusionMatrixMetrics.controlsDescription`,
            defaultMessage: `Choose a classification metric. The matrix outlines each count used to calculate it.`,
          }),
          children: (0, A.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.confusionMatrixMetrics.metricControl`,
                  defaultMessage: `Metric`,
                }),
                variableFormat: `text`,
                min: 0,
                max: h.length - 1,
                step: 1,
                value: h.indexOf(o.metric),
                options: h.map((e, t) => ({ value: t, label: N(i, e) })),
                onChange: (e) =>
                  n(
                    {
                      truePositiveCount: o.truePositiveCount,
                      falsePositiveCount: o.falsePositiveCount,
                      trueNegativeCount: o.trueNegativeCount,
                      falseNegativeCount: o.falseNegativeCount,
                      metric: h[e] ?? h[0],
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = m(e),
          a = N(n, i.metric),
          o = M(n, i.metricAnalysis.value);
        return (0, A.jsx)(u, {
          children: (0, A.jsx)(c, {
            children: (0, A.jsx)(t, {
              id: `learningBlock.confusionMatrixMetrics.caption`,
              defaultMessage: `{metric}: ({symbolicNumerator}) ÷ ({symbolicDenominator}) = ({numerator}) ÷ ({denominator}) = {result}`,
              values: {
                metric: a,
                symbolicNumerator: i.metricAnalysis.symbolicNumerator,
                symbolicDenominator: i.metricAnalysis.symbolicDenominator,
                numerator: n.formatNumber(i.metricAnalysis.numerator),
                denominator: n.formatNumber(i.metricAnalysis.denominator),
                result: o,
              },
            }),
          }),
        });
      }),
      (L = ({ outcome: e, count: t, isUsed: n, intl: r }) => {
        let i = P(r, e);
        return (0, A.jsxs)(`div`, {
          className: O.cell,
          "data-used": n,
          role: `cell`,
          "aria-label": n
            ? r.formatMessage(
                {
                  id: `learningBlock.confusionMatrixMetrics.usedCellDescription`,
                  defaultMessage: `{outcome}: {count}. Used in the selected metric.`,
                },
                { outcome: i, count: r.formatNumber(t) },
              )
            : r.formatMessage(
                {
                  id: `learningBlock.confusionMatrixMetrics.unusedCellDescription`,
                  defaultMessage: `{outcome}: {count}. Not used in the selected metric.`,
                },
                { outcome: i, count: r.formatNumber(t) },
              ),
          children: [
            (0, A.jsx)(`span`, { className: O.abbreviation, children: j[e] }),
            (0, A.jsx)(`span`, {
              className: O.count,
              children: r.formatNumber(t),
            }),
            (0, A.jsx)(`span`, { className: O.outcomeName, children: i }),
          ],
        });
      }),
      (R = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = m(e),
          o = n === `thumbnail`,
          s = N(i, a.metric),
          c = [`tp`, `fp`, `tn`, `fn`].filter(
            (e) => a.metricAnalysis.cellRoles[e] !== `unused`,
          ),
          l = i.formatList(
            c.map((e) => j[e]),
            { type: `conjunction` },
          ),
          u = i.formatMessage(
            {
              id: `learningBlock.confusionMatrixMetrics.visualizationDescription`,
              defaultMessage: `Confusion matrix with {tp} true positives, {fp} false positives, {tn} true negatives, and {fn} false negatives. {metric} uses {usedCells} and is {result}. Each used cell is outlined.`,
            },
            {
              tp: i.formatNumber(a.counts.tp),
              fp: i.formatNumber(a.counts.fp),
              tn: i.formatNumber(a.counts.tn),
              fn: i.formatNumber(a.counts.fn),
              metric: s,
              usedCells: l,
              result: M(i, a.metricAnalysis.value),
            },
          );
        return o
          ? (0, A.jsx)(`div`, {
              className: O.root,
              "data-thumbnail": `true`,
              role: `img`,
              "aria-label": u,
              children: (0, A.jsx)(`div`, {
                className: O.thumbnailMatrix,
                children: [`tp`, `fn`, `fp`, `tn`].map((e) =>
                  (0, A.jsxs)(
                    `div`,
                    {
                      className: O.thumbnailCell,
                      "data-used": a.metricAnalysis.cellRoles[e] !== `unused`,
                      children: [
                        (0, A.jsx)(`span`, { children: j[e] }),
                        (0, A.jsx)(`span`, {
                          children: i.formatNumber(a.counts[e]),
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
            })
          : (0, A.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing ${O.root}`,
              "data-thumbnail": o,
              role: `group`,
              "aria-label": u,
              children: (0, A.jsxs)(`div`, {
                className: O.matrix,
                role: `table`,
                "aria-label": i.formatMessage({
                  id: `learningBlock.confusionMatrixMetrics.matrixLabel`,
                  defaultMessage: `Confusion matrix with actual classes in rows and predicted classes in columns`,
                }),
                children: [
                  (0, A.jsxs)(`div`, {
                    className: O.matrixRow,
                    role: `row`,
                    children: [
                      (0, A.jsx)(`div`, {
                        className: O.corner,
                        role: `columnheader`,
                        children: (0, A.jsx)(t, {
                          id: `learningBlock.confusionMatrixMetrics.axes`,
                          defaultMessage: `Actual ↓ Predicted →`,
                        }),
                      }),
                      (0, A.jsx)(`div`, {
                        className: O.columnHeader,
                        role: `columnheader`,
                        children: (0, A.jsx)(t, {
                          id: `learningBlock.confusionMatrixMetrics.predictedPositive`,
                          defaultMessage: `Predicted positive`,
                        }),
                      }),
                      (0, A.jsx)(`div`, {
                        className: O.columnHeader,
                        role: `columnheader`,
                        children: (0, A.jsx)(t, {
                          id: `learningBlock.confusionMatrixMetrics.predictedNegative`,
                          defaultMessage: `Predicted negative`,
                        }),
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`div`, {
                    className: O.matrixRow,
                    role: `row`,
                    children: [
                      (0, A.jsx)(`div`, {
                        className: O.rowHeader,
                        role: `rowheader`,
                        children: (0, A.jsx)(t, {
                          id: `learningBlock.confusionMatrixMetrics.actualPositive`,
                          defaultMessage: `Actual positive`,
                        }),
                      }),
                      (0, A.jsx)(L, {
                        outcome: `tp`,
                        count: a.counts.tp,
                        isUsed: a.metricAnalysis.cellRoles.tp !== `unused`,
                        intl: i,
                      }),
                      (0, A.jsx)(L, {
                        outcome: `fn`,
                        count: a.counts.fn,
                        isUsed: a.metricAnalysis.cellRoles.fn !== `unused`,
                        intl: i,
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`div`, {
                    className: O.matrixRow,
                    role: `row`,
                    children: [
                      (0, A.jsx)(`div`, {
                        className: O.rowHeader,
                        role: `rowheader`,
                        children: (0, A.jsx)(t, {
                          id: `learningBlock.confusionMatrixMetrics.actualNegative`,
                          defaultMessage: `Actual negative`,
                        }),
                      }),
                      (0, A.jsx)(L, {
                        outcome: `fp`,
                        count: a.counts.fp,
                        isUsed: a.metricAnalysis.cellRoles.fp !== `unused`,
                        intl: i,
                      }),
                      (0, A.jsx)(L, {
                        outcome: `tn`,
                        count: a.counts.tn,
                        isUsed: a.metricAnalysis.cellRoles.tn !== `unused`,
                        intl: i,
                      }),
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
z();
export {
  I as ConfusionMatrixMetricsCaption,
  F as ConfusionMatrixMetricsControls,
  R as ConfusionMatrixMetricsVisualization,
};
//# sourceMappingURL=visualization-8a4559bd1c53.js.map
