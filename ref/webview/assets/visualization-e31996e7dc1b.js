import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as g,
  i as _,
  o as v,
  r as y,
  t as b,
} from "./model-dbdb00b115a8.js";
var x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      v(),
      (x = i()),
      (S = (e) => ({
        "roughly symmetric": e.formatMessage({
          id: `learningBlock.histogram.symmetric`,
          defaultMessage: `Symmetric`,
        }),
        "skewed right": e.formatMessage({
          id: `learningBlock.histogram.skewedRight`,
          defaultMessage: `Right-skewed`,
        }),
        bimodal: e.formatMessage({
          id: `learningBlock.histogram.bimodal`,
          defaultMessage: `Bimodal`,
        }),
        "gap or outlier": e.formatMessage({
          id: `learningBlock.histogram.gapOrOutlier`,
          defaultMessage: `Gap/outlier`,
        }),
      })),
      (C = (e, t) => {
        let n = e.formatNumber(t.start),
          r = e.formatNumber(t.end);
        return t.end === _.max
          ? e.formatMessage(
              {
                id: `learningBlock.histogram.finalInterval`,
                defaultMessage: `{start} to {end}, inclusive`,
              },
              { start: n, end: r },
            )
          : e.formatMessage(
              {
                id: `learningBlock.histogram.interval`,
                defaultMessage: `{start} to less than {end}`,
              },
              { start: n, end: r },
            );
      }),
      (w = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = g(e),
          o = S(i),
          c = y.indexOf(a.shape),
          l = b.indexOf(a.binWidth),
          f = C(i, a.inspectedBin);
        return (0, x.jsx)(s, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.histogram.controlsDescription`,
            defaultMessage: `Choose an illustrative data set, change the equal-width bins, and inspect a value to hear the interval and its observation count.`,
          }),
          children: (0, x.jsx)(p, {
            inputs: [
              d(
                `distribution_shape`,
                { min: 0, max: y.length - 1, step: 1 },
                e,
                n,
                {
                  value: c,
                  options: u(y.map((e, t) => ({ value: t, label: o[e] }))),
                  variable: i.formatMessage({
                    id: `learningBlock.histogram.dataSet`,
                    defaultMessage: `Data set`,
                  }),
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.histogram.dataSetAria`,
                    defaultMessage: `Distribution shape`,
                  }),
                  mapValue: (e) => y[e],
                },
              ),
              d(`binWidth`, { min: 0, max: b.length - 1, step: 1 }, e, n, {
                value: l,
                options: u(
                  b.map((e, t) => ({
                    value: t,
                    label: i.formatNumber(e),
                    ariaLabel: i.formatMessage(
                      {
                        id: `learningBlock.histogram.binWidthValue`,
                        defaultMessage: `{width, plural, one {# unit} other {# units}} per bin`,
                      },
                      { width: e },
                    ),
                  })),
                ),
                variable: i.formatMessage({
                  id: `learningBlock.histogram.binWidth`,
                  defaultMessage: `Bin width`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.histogram.binWidthAria`,
                  defaultMessage: `Equal-width bin size`,
                }),
                mapValue: (e) => b[e],
              }),
              d(`inspectedValue`, { min: _.min, max: _.max, step: 1 }, e, n, {
                value: a.inspectedValue,
                formatValueForInput: (e) =>
                  i.formatNumber(e, { maximumFractionDigits: 0 }),
                variable: i.formatMessage({
                  id: `learningBlock.histogram.inspectBin`,
                  defaultMessage: `Inspect value`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.histogram.inspectBinAria`,
                  defaultMessage: `Inspect a histogram interval`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.histogram.inspectBinValue`,
                    defaultMessage: `{value}; {interval}; {count, plural, one {# observation} other {# observations}}`,
                  },
                  {
                    value: i.formatNumber(a.inspectedValue),
                    interval: f,
                    count: a.inspectedBin.count,
                  },
                ),
              }),
            ],
          }),
        });
      }),
      (T = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = g(e),
          a = {
            interval: C(n, i.inspectedBin),
            count: i.inspectedBin.count,
            total: i.totalCount,
          },
          s = {
            "roughly symmetric": (0, x.jsx)(t, {
              id: `learningBlock.histogram.captionSymmetric`,
              defaultMessage: `{interval}: {count, plural, one {# observation} other {# observations}} of {total}; the center stays near the middle`,
              values: a,
            }),
            "skewed right": (0, x.jsx)(t, {
              id: `learningBlock.histogram.captionSkewed`,
              defaultMessage: `{interval}: {count, plural, one {# observation} other {# observations}} of {total}; the long right tail remains visible`,
              values: a,
            }),
            bimodal: (0, x.jsx)(t, {
              id: `learningBlock.histogram.captionBimodal`,
              defaultMessage: `{interval}: {count, plural, one {# observation} other {# observations}} of {total}; two clusters remain separated`,
              values: a,
            }),
            "gap or outlier": (0, x.jsx)(t, {
              id: `learningBlock.histogram.captionGap`,
              defaultMessage: `{interval}: {count, plural, one {# observation} other {# observations}} of {total}; {gap, plural, one {# empty bin separates} other {# empty bins separate}} the possible outlier`,
              values: { ...a, gap: i.separatingGapBinCount },
            }),
          };
        return (0, x.jsx)(c, {
          reserveLines: 2,
          children: (0, x.jsx)(o, { children: s[i.shape] }),
        });
      }),
      (E = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = g(e),
          a = t === `thumbnail`,
          o = i.bins
            .map((e, t) => {
              let r = t === i.bins.length - 1 ? `]` : `)`;
              return `[${n.formatNumber(e.start)}, ${n.formatNumber(e.end)}${r}: ${n.formatNumber(e.count)}`;
            })
            .join(`; `),
          s = n.formatMessage(
            {
              id: `learningBlock.histogram.visualAria`,
              defaultMessage: `Frequency histogram of {shape}, with {countCount, plural, one {{count} observation} other {{count} observations}} in {width}-unit bins. Intervals include the left endpoint and exclude the right, except the last interval. Counts: {intervals}.`,
            },
            {
              shape: S(n)[i.shape],
              count: n.formatNumber(i.totalCount),
              countCount: i.totalCount,
              width: n.formatNumber(i.binWidth),
              intervals: o,
            },
          ),
          c = i.bins
            .filter((e) => e.count > 0)
            .map((e) => ({
              kind: `highlight`,
              points: [
                { x: e.start, y: 0 },
                { x: e.start, y: e.count },
                { x: e.end, y: e.count },
                { x: e.end, y: 0 },
              ],
              fill:
                !a && e.start === i.inspectedBin.start
                  ? `var(--learning-block-accent)`
                  : `var(--learning-block-color-primary)`,
              opacity: 0.86,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 1,
            })),
          l = i.binWidth === 5 ? 10 : i.binWidth === 10 ? 15 : 25;
        return (0, x.jsx)(h, {
          wideLayoutWidth: a ? void 0 : `44rem`,
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: _.min,
              xMax: _.max,
              yMin: 0,
              yMax: a ? Math.max(2, i.maximumCount * 1.25) : l,
            },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !0,
          },
          polygons: c,
          segments: a
            ? []
            : [
                {
                  kind: `guide`,
                  from: { x: i.inspectedBin.start, y: 0 },
                  to: { x: i.inspectedBin.end, y: 0 },
                  stroke: `var(--learning-block-accent)`,
                  strokeWidth: 3,
                },
              ],
          xAxisLabel: n.formatMessage({
            id: `learningBlock.histogram.xAxis`,
            defaultMessage: `Value`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.histogram.yAxis`,
            defaultMessage: `Frequency`,
          }),
          ariaLabel: s,
        });
      }));
  }))();
}
D();
export {
  T as HistogramCaption,
  w as HistogramControls,
  E as HistogramVisualization,
};
//# sourceMappingURL=visualization-e31996e7dc1b.js.map
