import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  t as C,
} from "./model-456e3b59f525.js";
var w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      _(),
      v(),
      (w = i()),
      (T = t({
        distributionAria: {
          id: `learningBlock.boxPlot.distributionAria`,
          defaultMessage: `Choose a distribution to compare with the reference`,
        },
        similar: {
          id: `learningBlock.boxPlot.similar`,
          defaultMessage: `Similar spread`,
        },
        wider: {
          id: `learningBlock.boxPlot.wider`,
          defaultMessage: `Wider middle spread`,
        },
        right: {
          id: `learningBlock.boxPlot.right`,
          defaultMessage: `Right-skewed`,
        },
        left: {
          id: `learningBlock.boxPlot.left`,
          defaultMessage: `Left-skewed`,
        },
        outlier: {
          id: `learningBlock.boxPlot.outlier`,
          defaultMessage: `Possible outlier`,
        },
        reference: {
          id: `learningBlock.boxPlot.reference`,
          defaultMessage: `A · Reference`,
        },
        comparison: {
          id: `learningBlock.boxPlot.comparison`,
          defaultMessage: `B · Comparison`,
        },
        median: {
          id: `learningBlock.boxPlot.median`,
          defaultMessage: `Median`,
        },
        aria: {
          id: `learningBlock.boxPlot.aria`,
          defaultMessage: `Two horizontal modified box plots share a scale from 0 to 105. Reference A has whiskers {aLow, number} to {aHigh, number}, Q1 {aQ1, number}, median {aMedian, number}, and Q3 {aQ3, number}. Comparison B has whiskers {bLow, number} to {bHigh, number}, Q1 {bQ1, number}, median {bMedian, number}, and Q3 {bQ3, number}. {outlierText}`,
        },
        ariaNoOutlier: {
          id: `learningBlock.boxPlot.ariaNoOutlier`,
          defaultMessage: `There are no marked outliers.`,
        },
        ariaOutlier: {
          id: `learningBlock.boxPlot.ariaOutlier`,
          defaultMessage: `The observation at {value, number} is a possible outlier beyond the upper fence {fence, number}; the upper whisker stops at the observed value {whisker, number}.`,
        },
        captionSimilar: {
          id: `learningBlock.boxPlot.captionSimilar`,
          defaultMessage: `B: Q1 {q1, number}, median {median, number}, Q3 {q3, number}; IQR {iqr, number}, the same middle spread as A`,
        },
        captionWider: {
          id: `learningBlock.boxPlot.captionWider`,
          defaultMessage: `B: IQR {iqr, number}; the middle 50% is more spread out, not more observations`,
        },
        captionRight: {
          id: `learningBlock.boxPlot.captionRight`,
          defaultMessage: `B: upper 25% is wider, not more data; a longer right tail suggests right skew`,
        },
        captionLeft: {
          id: `learningBlock.boxPlot.captionLeft`,
          defaultMessage: `B: lower 25% is wider, not more data; a longer left tail suggests left skew`,
        },
        captionOutlier: {
          id: `learningBlock.boxPlot.captionOutlier`,
          defaultMessage: `B: {outlier, number} is beyond the upper fence {fence, number}; the whisker ends at the observed non-outlier {whisker, number}`,
        },
      })),
      (E = u([
        { value: 0, label: `Similar spread` },
        { value: 1, label: `Wider middle spread` },
        { value: 2, label: `Right-skewed` },
        { value: 3, label: `Left-skewed` },
        { value: 4, label: `Possible outlier` },
      ])),
      (D = [T.similar, T.wider, T.right, T.left, T.outlier]),
      (O = (e, t, n) => [
        {
          kind: `polyline`,
          points: [
            { x: e.q1, y: t - 0.3 },
            { x: e.q3, y: t - 0.3 },
            { x: e.q3, y: t + 0.3 },
            { x: e.q1, y: t + 0.3 },
          ],
          closed: !0,
          fill: n,
          stroke: n,
          strokeWidth: 2,
        },
        {
          kind: `line-segment`,
          from: { x: e.low, y: t },
          to: { x: e.q1, y: t },
          stroke: n,
          strokeWidth: 2.5,
        },
        {
          kind: `line-segment`,
          from: { x: e.q3, y: t },
          to: { x: e.high, y: t },
          stroke: n,
          strokeWidth: 2.5,
        },
        {
          kind: `line-segment`,
          from: { x: e.low, y: t - 0.15 },
          to: { x: e.low, y: t + 0.15 },
          stroke: n,
          strokeWidth: 2.5,
        },
        {
          kind: `line-segment`,
          from: { x: e.high, y: t - 0.15 },
          to: { x: e.high, y: t + 0.15 },
          stroke: n,
          strokeWidth: 2.5,
        },
        {
          kind: `line-segment`,
          from: { x: e.median, y: t - 0.3 },
          to: { x: e.median, y: t + 0.3 },
          stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
          strokeWidth: 2.5,
        },
        {
          kind: `point-collection`,
          points: e.outliers.map((e) => ({ x: e, y: t })),
          fill: `var(--learning-block-accent)`,
          stroke: `var(--learning-block-accent)`,
          radius: 4,
        },
      ]),
      (k = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = x(e.initial_distribution),
          a = C[i],
          o = y(a),
          s = t === `thumbnail`,
          { isWideLayout: c, visualizationRef: l } = g({
            disabled: s,
            minWidth: 480,
          }),
          u =
            o.outliers.length === 0
              ? n.formatMessage(T.ariaNoOutlier)
              : n.formatMessage(T.ariaOutlier, {
                  value: o.outliers[0],
                  fence: o.upperFence,
                  whisker: o.high,
                });
        return (0, w.jsx)(`div`, {
          ref: l,
          className: `w-full`,
          "data-learning-block-box-plot": !0,
          "data-learning-block-wide-width": `full`,
          children: (0, w.jsx)(h, {
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 105, yMin: 0, yMax: 3.4 },
              paddingUnits: 0,
              equalScale: !1,
            },
            series: [
              ...O(S, 2.4, `var(--learning-block-color-companion)`),
              ...O(a, 1.2, `var(--learning-block-color-primary)`),
            ],
            segments: s
              ? []
              : [
                  {
                    from: { x: a.median, y: 0.9 },
                    to: { x: a.median, y: 0.82 },
                    kind: `measurement`,
                    label: n.formatMessage(T.median),
                    labelPlacement: `below`,
                    labelStyle: `foreground_text`,
                    labelOffsetPx: 5,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 1,
                  },
                  ...[
                    { value: a.q1, label: `Q1` },
                    { value: a.q3, label: `Q3` },
                  ].map(({ value: e, label: t }) => ({
                    from: { x: e, y: 1.5 },
                    to: { x: e, y: 1.6 },
                    kind: `measurement`,
                    label: t,
                    labelPlacement: `above`,
                    labelStyle: `foreground_text`,
                    labelOffsetPx: 2,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 1,
                  })),
                ],
            annotations: s
              ? []
              : [
                  {
                    kind: `horizontalLineWithLabel`,
                    y: 2.4,
                    line: `none`,
                    anchor: `left`,
                    label: c ? n.formatMessage(T.reference) : `A`,
                    labelStyle: `background_text`,
                    offsetPx: -34,
                  },
                  {
                    kind: `horizontalLineWithLabel`,
                    y: 1.2,
                    line: `none`,
                    anchor: `left`,
                    label: c ? n.formatMessage(T.comparison) : `B`,
                    labelStyle: `background_text`,
                    offsetPx: -34,
                  },
                ],
            formatTickValue: (e, t) => (t === `x` ? n.formatNumber(e) : ``),
            showCoordinateTooltip: !1,
            presentationMode: t,
            ariaLabel: n.formatMessage(T.aria, {
              aLow: S.low,
              aHigh: S.high,
              aQ1: S.q1,
              aMedian: S.median,
              aQ3: S.q3,
              bLow: a.low,
              bHigh: a.high,
              bQ1: a.q1,
              bMedian: a.median,
              bQ3: a.q3,
              outlierText: u,
            }),
          }),
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        let n = r(),
          i = x(e.initial_distribution),
          a = E.map((e, t) => ({ ...e, label: n.formatMessage(D[t]) }));
        return (0, w.jsx)(s, {
          children: (0, w.jsx)(p, {
            inputs: [
              d(`initial_distribution`, { min: 0, max: 4, step: 1 }, e, t, {
                value: b.indexOf(i),
                mapValue: (e) => b[e] ?? b[0],
                options: a,
                variable: `B`,
                ariaLabel: n.formatMessage(T.distributionAria),
              }),
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = r(),
          n = x(e.initial_distribution),
          i = y(C[n]),
          a = {
            "similar spread": T.captionSimilar,
            "wider middle spread": T.captionWider,
            "right-skewed": T.captionRight,
            "left-skewed": T.captionLeft,
            "possible outlier": T.captionOutlier,
          }[n];
        return (0, w.jsx)(c, {
          reserveLines: 2,
          children: (0, w.jsx)(o, {
            content: t.formatMessage(a, {
              median: i.median,
              iqr: i.iqr,
              q1: i.q1,
              q3: i.q3,
              outlier: i.outliers[0],
              fence: i.upperFence,
              whisker: i.high,
            }),
          }),
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-8595f930b8f7.js.map
