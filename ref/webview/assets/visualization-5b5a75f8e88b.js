import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, r as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  c as g,
  i as _,
  n as v,
  o as y,
  r as b,
  s as x,
  t as S,
  u as C,
} from "./model-7b21f981f07c.js";
var w, T;
function E() {
  return (E = e(() => {
    ((w = `_root_2t9mg_1`), (T = { root: w }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (n(),
      a(),
      f(),
      l(),
      m(),
      g(),
      E(),
      (D = i()),
      (O = 3.45),
      (k = 1.55),
      (A = 0.42),
      (j = 0.26),
      (M = {
        reference: `var(--learning-block-color-primary)`,
        comparison: `var(--learning-block-color-companion)`,
      }),
      (N = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (P = (e, t, n, r, i) => [
        {
          kind: `line-segment`,
          from: { x: e.minimum, y: t },
          to: { x: e.q1, y: t },
          stroke: n,
          strokeWidth: 2,
        },
        {
          kind: `line-segment`,
          from: { x: e.q3, y: t },
          to: { x: e.maximum, y: t },
          stroke: n,
          strokeWidth: 2,
        },
        {
          kind: `line-segment`,
          from: { x: e.minimum, y: t - i },
          to: { x: e.minimum, y: t + i },
          stroke: n,
          strokeWidth: 2,
        },
        {
          kind: `line-segment`,
          from: { x: e.maximum, y: t - i },
          to: { x: e.maximum, y: t + i },
          stroke: n,
          strokeWidth: 2,
        },
        {
          kind: `line-segment`,
          from: { x: e.median, y: t - r },
          to: { x: e.median, y: t + r },
          stroke: n,
          strokeWidth: 3,
        },
      ]),
      (F = (e, t, n, r) => {
        let i = [
          { x: e.q1, y: t - r },
          { x: e.q3, y: t - r },
          { x: e.q3, y: t + r },
          { x: e.q1, y: t + r },
        ];
        return [
          { kind: `highlight`, points: i, fill: n, opacity: 0.18 },
          {
            kind: `outline`,
            points: i,
            fill: `transparent`,
            stroke: n,
            strokeWidth: 2,
          },
        ];
      }),
      (I = ({ values: e, setValues: n }) => {
        let i = r(),
          a = C(e),
          o = u(i);
        return (0, D.jsx)(s, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.sideBySideBoxPlots.controlsDescription`,
            defaultMessage: `Move the comparison median to shift its entire box plot, or change the comparison IQR to widen or narrow the middle 50 percent while the median and full range stay fixed.`,
          }),
          children: (0, D.jsx)(p, {
            inputs: [
              d(`comparisonMedian`, v, a, n, {
                ...o,
                displayValue: a.comparisonMedian,
                variable: i.formatMessage({
                  id: `learningBlock.sideBySideBoxPlots.medianControl`,
                  defaultMessage: `Median`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.sideBySideBoxPlots.medianAriaLabel`,
                  defaultMessage: `Comparison-group median`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.sideBySideBoxPlots.medianAriaValue`,
                    defaultMessage: `Comparison-group median {value}`,
                  },
                  { value: N(i, a.comparisonMedian) },
                ),
              }),
              d(`comparisonIqr`, S, a, n, {
                ...o,
                displayValue: a.comparisonIqr,
                variable: i.formatMessage({
                  id: `learningBlock.sideBySideBoxPlots.iqrControl`,
                  defaultMessage: `IQR`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.sideBySideBoxPlots.iqrAriaLabel`,
                  defaultMessage: `Comparison-group interquartile range`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.sideBySideBoxPlots.iqrAriaValue`,
                    defaultMessage: `Comparison-group interquartile range {value}`,
                  },
                  { value: N(i, a.comparisonIqr) },
                ),
              }),
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let n = r(),
          i = _(e),
          a = y(b),
          s = y(i);
        return (0, D.jsx)(c, {
          children: (0, D.jsx)(o, {
            children: (0, D.jsx)(t, {
              id: `learningBlock.sideBySideBoxPlots.currentComparison`,
              defaultMessage: `Min–max: reference {referenceMin}–{referenceMax}, comparison {comparisonMin}–{comparisonMax}; median {referenceMedian} vs {comparisonMedian}; IQR {referenceIqr} vs {comparisonIqr}`,
              values: {
                referenceMedian: N(n, b.median),
                referenceIqr: N(n, a),
                referenceMin: N(n, b.minimum),
                referenceMax: N(n, b.maximum),
                comparisonMedian: N(n, i.median),
                comparisonIqr: N(n, s),
                comparisonMin: N(n, i.minimum),
                comparisonMax: N(n, i.maximum),
              },
            }),
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = _(e),
          a = y(b),
          o = y(i),
          s = t === `thumbnail`,
          c = n.formatMessage({
            id: `learningBlock.sideBySideBoxPlots.referenceName`,
            defaultMessage: `Reference`,
          }),
          l = n.formatMessage({
            id: `learningBlock.sideBySideBoxPlots.comparisonName`,
            defaultMessage: `Comparison`,
          }),
          u = n.formatMessage(
            {
              id: `learningBlock.sideBySideBoxPlots.visualizationAriaLabel`,
              defaultMessage: `Two box-and-whisker plots on a shared scale from 0 to 100. Reference has minimum {referenceMin}, first quartile {referenceQ1}, median {referenceMedian}, third quartile {referenceQ3}, maximum {referenceMax}, IQR {referenceIqr}, and range {referenceRange}. Comparison has minimum {comparisonMin}, first quartile {comparisonQ1}, median {comparisonMedian}, third quartile {comparisonQ3}, maximum {comparisonMax}, IQR {comparisonIqr}, and range {comparisonRange}.`,
            },
            {
              referenceMin: N(n, b.minimum),
              referenceQ1: N(n, b.q1),
              referenceMedian: N(n, b.median),
              referenceQ3: N(n, b.q3),
              referenceMax: N(n, b.maximum),
              referenceIqr: N(n, a),
              referenceRange: N(n, x(b)),
              comparisonMin: N(n, i.minimum),
              comparisonQ1: N(n, i.q1),
              comparisonMedian: N(n, i.median),
              comparisonQ3: N(n, i.q3),
              comparisonMax: N(n, i.maximum),
              comparisonIqr: N(n, o),
              comparisonRange: N(n, x(i)),
            },
          ),
          d = s ? 0.64 : A,
          f = s ? 0.4 : j,
          p = [...F(b, O, M.reference, d), ...F(i, k, M.comparison, d)],
          m = [...P(b, O, M.reference, d, f), ...P(i, k, M.comparison, d, f)],
          g = (0, D.jsx)(h, {
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 5.1 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            polygons: p,
            series: m,
            seriesStrokeWidthScale: s ? 1.45 : 1,
            annotations: s
              ? []
              : [
                  {
                    kind: `horizontalLineWithLabel`,
                    y: 4.53,
                    line: `none`,
                    anchor: `left`,
                    offsetPx: 9,
                    label: c,
                  },
                  {
                    kind: `horizontalLineWithLabel`,
                    y: 2.63,
                    line: `none`,
                    anchor: `left`,
                    offsetPx: 9,
                    label: l,
                  },
                ],
            showCoordinateTooltip: !1,
            xAxisLabel: s
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.sideBySideBoxPlots.axisLabel`,
                  defaultMessage: `Value`,
                }),
            xAxisLabelFormat: `text`,
            formatCoordinateValue: (e) => N(n, e),
            ariaLabel: u,
          });
        return s
          ? g
          : (0, D.jsx)(`div`, {
              className: `text-token-text-primary w-full ${T.root}`,
              children: g,
            });
      }));
  }))();
}
z();
export {
  L as SideBySideBoxPlotsCaption,
  I as SideBySideBoxPlotsControls,
  R as SideBySideBoxPlotsVisualization,
};
//# sourceMappingURL=visualization-5b5a75f8e88b.js.map
