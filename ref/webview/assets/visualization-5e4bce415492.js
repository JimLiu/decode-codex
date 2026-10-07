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
  t as ee,
} from "./control-panel-8a714d48e044.js";
import { i as u, r as te } from "./format-number-input-b026fe0339b2.js";
import { r as ne, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { n as f, t as p } from "./escape-latex-text-77b4ee5f398b.js";
import {
  n as m,
  t as h,
} from "./binary-classification-metrics-da785bf83580.js";
import { n as re, t as ie } from "./type-dca95d451915.js";
var g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (m(),
      ie(),
      (g = { ...re.parameters.threshold, step: 0.05 }),
      (_ = [
        { id: `P1`, actualPositive: !0, score: 0.92 },
        { id: `P2`, actualPositive: !0, score: 0.78 },
        { id: `P3`, actualPositive: !0, score: 0.64 },
        { id: `P4`, actualPositive: !0, score: 0.47 },
        { id: `P5`, actualPositive: !0, score: 0.26 },
        { id: `N1`, actualPositive: !1, score: 0.83 },
        { id: `N2`, actualPositive: !1, score: 0.68 },
        { id: `N3`, actualPositive: !1, score: 0.54 },
        { id: `N4`, actualPositive: !1, score: 0.31 },
        { id: `N5`, actualPositive: !1, score: 0.12 },
      ]),
      (v = (e, t, n) => Math.min(n, Math.max(t, e))),
      (y = (e) => ({
        threshold: Number.isFinite(e.threshold)
          ? v(e.threshold, g.min, g.max)
          : g.defaultValue,
      })),
      (b = (e, t) => {
        let n = e.score >= t,
          r = e.actualPositive ? (n ? `tp` : `fn`) : n ? `fp` : `tn`;
        return { ...e, predictedPositive: n, outcome: r };
      }),
      (x = (e) => {
        let t = y(e),
          n = _.map((e) => b(e, t.threshold)),
          r = { tp: 0, fp: 0, tn: 0, fn: 0 };
        for (let e of n) r[e.outcome] += 1;
        return {
          ...t,
          cases: n,
          counts: r,
          precision: h(`precision`, r),
          recall: h(`recall`, r),
        };
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    ((C = `_root_bkhp7_1`),
      (w = `_content_bkhp7_13`),
      (T = `_scorePanel_bkhp7_22`),
      (E = `_thresholdTitle_bkhp7_27`),
      (D = `_predictionRegions_bkhp7_34`),
      (O = `_predictionLabels_bkhp7_42`),
      (k = `_predictionScale_bkhp7_54`),
      (A = `_predictionRegion_bkhp7_34`),
      (j = `_predictionBoundary_bkhp7_77`),
      (M = `_laneRow_bkhp7_87`),
      (N = `_laneLabel_bkhp7_95`),
      (P = `_lane_bkhp7_87`),
      (F = `_thresholdLine_bkhp7_109`),
      (I = `_caseMarker_bkhp7_120`),
      (L = `_scoreAxis_bkhp7_145`),
      (R = `_summaryTable_bkhp7_153`),
      (z = `_thumbnailRoot_bkhp7_193`),
      (B = `_thumbnailThreshold_bkhp7_220`),
      (V = `_thumbnailCase_bkhp7_231`),
      (H = {
        root: C,
        content: w,
        scorePanel: T,
        thresholdTitle: E,
        predictionRegions: D,
        predictionLabels: O,
        predictionScale: k,
        predictionRegion: A,
        predictionBoundary: j,
        laneRow: M,
        laneLabel: N,
        lane: P,
        thresholdLine: F,
        caseMarker: I,
        scoreAxis: L,
        summaryTable: R,
        thumbnailRoot: z,
        thumbnailThreshold: B,
        thumbnailCase: V,
      }));
  }))();
}
var W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      s(),
      ne(),
      f(),
      u(),
      S(),
      U(),
      (W = i()),
      (G = [`tp`, `fp`, `tn`, `fn`]),
      (K = { tp: `TP`, fp: `FP`, tn: `TN`, fn: `FN` }),
      (q = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (J = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 1 })),
      (Y = (e, t) => {
        switch (t) {
          case `tp`:
            return e.formatMessage({
              id: `learningBlock.classificationThreshold.outcome.truePositive`,
              defaultMessage: `True positive`,
            });
          case `fp`:
            return e.formatMessage({
              id: `learningBlock.classificationThreshold.outcome.falsePositive`,
              defaultMessage: `False positive`,
            });
          case `tn`:
            return e.formatMessage({
              id: `learningBlock.classificationThreshold.outcome.trueNegative`,
              defaultMessage: `True negative`,
            });
          case `fn`:
            return e.formatMessage({
              id: `learningBlock.classificationThreshold.outcome.falseNegative`,
              defaultMessage: `False negative`,
            });
        }
      }),
      (X = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = x(e),
          s = te(i);
        return (0, W.jsx)(l, {
          screenReaderContent: (0, W.jsx)(t, {
            id: `learningBlock.classificationThreshold.controlsDescription`,
            defaultMessage: `Move the classification threshold. Cases at or above it are predicted positive, and cases below it are predicted negative.`,
          }),
          children: (0, W.jsx)(d, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.classificationThreshold.thresholdControl`,
                  defaultMessage: `Threshold`,
                }),
                variableFormat: `text`,
                min: g.min,
                max: g.max,
                step: g.step,
                value: o.threshold,
                ariaValueText: q(i, o.threshold),
                ...s,
                onChange: (e) =>
                  n(
                    { threshold: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = x(e),
          a = n.formatMessage({
            id: `learningBlock.classificationThreshold.precisionLabel`,
            defaultMessage: `Precision`,
          }),
          o = n.formatMessage({
            id: `learningBlock.classificationThreshold.recallLabel`,
            defaultMessage: `Recall`,
          }),
          s = n.formatMessage({
            id: `learningBlock.classificationThreshold.undefinedResult`,
            defaultMessage: `undefined`,
          }),
          l =
            i.precision.value == null
              ? p(s)
              : J(n, i.precision.value).replace(`%`, `\\%`),
          u = J(n, i.recall.value ?? 0).replace(`%`, `\\%`);
        return (0, W.jsxs)(ee, {
          screenReaderContent: (0, W.jsx)(t, {
            id: `learningBlock.classificationThreshold.captionThreshold`,
            defaultMessage: `At threshold {threshold}:`,
            values: { threshold: q(n, i.threshold) },
          }),
          children: [
            (0, W.jsx)(c, {
              className: `text-base`,
              content: `${p(a)}=\\frac{TP}{TP+FP}=\\frac{${i.counts.tp}}{${i.counts.tp}+${i.counts.fp}}=${l}`,
              format: `katex`,
            }),
            (0, W.jsx)(c, {
              className: `text-base`,
              content: `${p(o)}=\\frac{TP}{TP+FN}=\\frac{${i.counts.tp}}{${i.counts.tp}+${i.counts.fn}}=${u}`,
              format: `katex`,
            }),
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = x(e),
          o = n === `thumbnail`,
          s = i.formatMessage(
            {
              id: `learningBlock.classificationThreshold.visualizationDescription`,
              defaultMessage: `At threshold {threshold}, the stable set of ten cases produces {tp} true positives, {fp} false positives, {tn} true negatives, and {fn} false negatives. Secondary-color dots are actual positives, third-color dots are actual negatives, and the blue threshold separates predicted negatives from predicted positives.`,
            },
            {
              threshold: q(i, a.threshold),
              tp: i.formatNumber(a.counts.tp),
              fp: i.formatNumber(a.counts.fp),
              tn: i.formatNumber(a.counts.tn),
              fn: i.formatNumber(a.counts.fn),
            },
          );
        return o
          ? (0, W.jsxs)(`div`, {
              className: H.thumbnailRoot,
              role: `img`,
              "aria-label": s,
              children: [
                (0, W.jsx)(`div`, {
                  className: H.thumbnailThreshold,
                  style: { left: `${a.threshold * 100}%` },
                }),
                a.cases.map((e) =>
                  (0, W.jsx)(
                    `span`,
                    {
                      className: H.thumbnailCase,
                      "data-actual": e.actualPositive ? `positive` : `negative`,
                      "data-predicted": e.predictedPositive
                        ? `positive`
                        : `negative`,
                      style: {
                        left: `${e.score * 100}%`,
                        top: e.actualPositive ? `24%` : `68%`,
                      },
                    },
                    e.id,
                  ),
                ),
              ],
            })
          : (0, W.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing ${H.root}`,
              "data-thumbnail": o,
              role: `group`,
              "aria-label": s,
              children: (0, W.jsxs)(`div`, {
                className: H.content,
                children: [
                  (0, W.jsxs)(`section`, {
                    className: H.scorePanel,
                    children: [
                      (0, W.jsx)(`div`, {
                        className: H.thresholdTitle,
                        children: (0, W.jsx)(t, {
                          id: `learningBlock.classificationThreshold.thresholdValue`,
                          defaultMessage: `Threshold {threshold}`,
                          values: { threshold: q(i, a.threshold) },
                        }),
                      }),
                      (0, W.jsxs)(`div`, {
                        className: H.predictionRegions,
                        "aria-hidden": !0,
                        children: [
                          (0, W.jsxs)(`div`, {
                            className: H.predictionLabels,
                            style: {
                              gridTemplateColumns: [
                                a.threshold,
                                `fr `,
                                1 - a.threshold,
                                `fr`,
                              ].join(``),
                            },
                            children: [
                              a.threshold > 0.08
                                ? (0, W.jsx)(`span`, {
                                    children: (0, W.jsx)(t, {
                                      id: `learningBlock.classificationThreshold.predictedNegativeRegion`,
                                      defaultMessage: `Predicted negative`,
                                    }),
                                  })
                                : null,
                              a.threshold < 0.92
                                ? (0, W.jsx)(`span`, {
                                    children: (0, W.jsx)(t, {
                                      id: `learningBlock.classificationThreshold.predictedPositiveRegion`,
                                      defaultMessage: `Predicted positive`,
                                    }),
                                  })
                                : null,
                            ],
                          }),
                          (0, W.jsxs)(`div`, {
                            className: H.predictionScale,
                            children: [
                              (0, W.jsx)(`div`, {
                                className: H.predictionRegion,
                                "data-predicted": `negative`,
                                style: { width: `${a.threshold * 100}%` },
                              }),
                              (0, W.jsx)(`div`, {
                                className: H.predictionRegion,
                                "data-predicted": `positive`,
                                style: {
                                  left: `${a.threshold * 100}%`,
                                  width: `${(1 - a.threshold) * 100}%`,
                                },
                              }),
                              (0, W.jsx)(`div`, {
                                className: H.predictionBoundary,
                                style: { left: `${a.threshold * 100}%` },
                              }),
                            ],
                          }),
                        ],
                      }),
                      [
                        {
                          actualPositive: !0,
                          label: i.formatMessage({
                            id: `learningBlock.classificationThreshold.actualPositive`,
                            defaultMessage: `Actual Positive`,
                          }),
                        },
                        {
                          actualPositive: !1,
                          label: i.formatMessage({
                            id: `learningBlock.classificationThreshold.actualNegative`,
                            defaultMessage: `Actual Negative`,
                          }),
                        },
                      ].map((e) =>
                        (0, W.jsxs)(
                          `div`,
                          {
                            className: H.laneRow,
                            children: [
                              (0, W.jsx)(`div`, {
                                className: H.laneLabel,
                                children: e.label,
                              }),
                              (0, W.jsxs)(`div`, {
                                className: H.lane,
                                children: [
                                  (0, W.jsx)(`div`, {
                                    className: H.thresholdLine,
                                    style: { left: `${a.threshold * 100}%` },
                                  }),
                                  a.cases
                                    .filter(
                                      (t) =>
                                        t.actualPositive === e.actualPositive,
                                    )
                                    .map((e) =>
                                      (0, W.jsx)(
                                        `div`,
                                        {
                                          className: H.caseMarker,
                                          "data-actual": e.actualPositive
                                            ? `positive`
                                            : `negative`,
                                          "data-predicted": e.predictedPositive
                                            ? `positive`
                                            : `negative`,
                                          role: `img`,
                                          "aria-label": i.formatMessage(
                                            {
                                              id: `learningBlock.classificationThreshold.caseDescription`,
                                              defaultMessage: `Case {id}, score {score}, actual {actualClass}, predicted {predictedClass}, outcome {outcome}.`,
                                            },
                                            {
                                              id: e.id,
                                              score: q(i, e.score),
                                              actualClass: e.actualPositive
                                                ? i.formatMessage({
                                                    id: `learningBlock.classificationThreshold.positiveClass`,
                                                    defaultMessage: `positive`,
                                                  })
                                                : i.formatMessage({
                                                    id: `learningBlock.classificationThreshold.negativeClass`,
                                                    defaultMessage: `negative`,
                                                  }),
                                              predictedClass:
                                                e.predictedPositive
                                                  ? i.formatMessage({
                                                      id: `learningBlock.classificationThreshold.predictedPositiveClass`,
                                                      defaultMessage: `positive`,
                                                    })
                                                  : i.formatMessage({
                                                      id: `learningBlock.classificationThreshold.predictedNegativeClass`,
                                                      defaultMessage: `negative`,
                                                    }),
                                              outcome: Y(i, e.outcome),
                                            },
                                          ),
                                          style: { left: `${e.score * 100}%` },
                                        },
                                        e.id,
                                      ),
                                    ),
                                ],
                              }),
                            ],
                          },
                          e.label,
                        ),
                      ),
                      (0, W.jsxs)(`div`, {
                        className: H.scoreAxis,
                        "aria-hidden": !0,
                        children: [
                          (0, W.jsx)(`span`, { children: i.formatNumber(0) }),
                          (0, W.jsx)(`span`, {
                            children: (0, W.jsx)(t, {
                              id: `learningBlock.classificationThreshold.scoreAxis`,
                              defaultMessage: `Model score`,
                            }),
                          }),
                          (0, W.jsx)(`span`, { children: i.formatNumber(1) }),
                        ],
                      }),
                    ],
                  }),
                  (0, W.jsx)(`table`, {
                    className: H.summaryTable,
                    "aria-label": i.formatMessage({
                      id: `learningBlock.classificationThreshold.summaryTableLabel`,
                      defaultMessage: `Current TP, FP, TN, and FN counts`,
                    }),
                    children: (0, W.jsx)(`tbody`, {
                      children: G.map((e) =>
                        (0, W.jsxs)(
                          `tr`,
                          {
                            children: [
                              (0, W.jsxs)(`th`, {
                                scope: `row`,
                                children: [
                                  (0, W.jsx)(`span`, { children: K[e] }),
                                  (0, W.jsx)(`span`, { children: Y(i, e) }),
                                ],
                              }),
                              (0, W.jsx)(`td`, {
                                children: i.formatNumber(a.counts[e]),
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                    }),
                  }),
                ],
              }),
            });
      }));
  }))();
}
$();
export {
  Z as ClassificationThresholdCaption,
  X as ClassificationThresholdControls,
  Q as ClassificationThresholdVisualization,
};
//# sourceMappingURL=visualization-5e4bce415492.js.map
