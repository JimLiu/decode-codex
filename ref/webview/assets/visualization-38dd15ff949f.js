import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as m, i as h, o as g, r as _ } from "./model-23ef77a43b60.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (n(),
      a(),
      u(),
      f(),
      h(),
      (v = i()),
      (y = `var(--learning-block-color-primary)`),
      (b = `var(--learning-block-color-companion)`),
      (x = `var(--learning-block-accent)`),
      (S = 8),
      (C = 4.2),
      (w = 200),
      (T = 80),
      (E = 0.075),
      (D = 0.042),
      (O = (e, t, n) =>
        Array.from({ length: 201 }, (r, i) => {
          let a = t + (i / w) * (n - t);
          return { x: a, y: e(a) };
        })),
      (k = O(m, -8, S)),
      (A = new Map()),
      (j = (e, t) => {
        if (t !== S) return O((t) => g(t, e), -t, t);
        let n = A.get(e);
        if (n) return n;
        let r = O((t) => g(t, e), -t, t);
        return (A.set(e, r), r);
      }),
      (M = (e, t, n) => ({
        kind: `highlight`,
        points: [
          { x: e, y: 0 },
          ...Array.from({ length: 81 }, (r, i) => {
            let a = e + (i / T) * (t - e);
            return { x: a, y: g(a, n) };
          }),
          { x: t, y: 0 },
        ],
        fill: `var(--learning-block-accent-surface)`,
        opacity: 0.95,
      })),
      (N = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = _(e),
          a = t === `thumbnail`,
          o = a ? Math.max(C, i.tCritical + 1.25) : S,
          s = j(i.degrees_of_freedom, o),
          c = a ? O(m, -o, o) : k,
          l = Math.max(E, g(i.tCritical, i.degrees_of_freedom)),
          u = [
            {
              id: `standard-normal`,
              kind: `polyline`,
              points: c,
              stroke: b,
              strokeWidth: a ? 2.8 : 2.5,
              strokeDasharray: a ? `5 3` : `7 4`,
            },
            {
              id: `student-t`,
              kind: `polyline`,
              points: s,
              stroke: y,
              strokeWidth: a ? 3.4 : 3.25,
            },
          ],
          d = [
            M(-o, -i.tCritical, i.degrees_of_freedom),
            M(i.tCritical, o, i.degrees_of_freedom),
          ],
          f = n.formatNumber(i.central_probability, {
            style: `percent`,
            maximumFractionDigits: 1,
          }),
          h = n.formatNumber(i.tailProbability, {
            style: `percent`,
            maximumFractionDigits: 2,
          }),
          w = n.formatNumber(i.tCritical, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          T = [
            {
              id: `left-critical`,
              from: { x: -i.tCritical, y: 0 },
              to: { x: -i.tCritical, y: l },
              kind: `guide`,
              stroke: x,
              strokeWidth: a ? 2.2 : 2,
            },
            {
              id: `right-critical`,
              from: { x: i.tCritical, y: 0 },
              to: { x: i.tCritical, y: l },
              kind: `guide`,
              stroke: x,
              strokeWidth: a ? 2.2 : 2,
            },
            {
              id: `left-tail-continuation`,
              from: { x: -i.tCritical, y: D },
              to: { x: -o + 0.35, y: D },
              kind: `guide`,
              label: a ? void 0 : h,
              labelPlacement: `above`,
              labelStyle: `foreground_text`,
              stroke: x,
              strokeWidth: a ? 2.4 : 1.75,
              endMarker: `arrow`,
            },
            {
              id: `right-tail-continuation`,
              from: { x: i.tCritical, y: D },
              to: { x: o - 0.35, y: D },
              kind: `guide`,
              label: a ? void 0 : h,
              labelPlacement: `above`,
              labelStyle: `foreground_text`,
              stroke: x,
              strokeWidth: a ? 2.4 : 1.75,
              endMarker: `arrow`,
            },
          ],
          A = a
            ? void 0
            : [
                {
                  label: n.formatMessage({
                    id: `learningBlock.tDistribution.legend.studentT`,
                    defaultMessage: `Student’s t`,
                  }),
                  stroke: y,
                  strokeWidth: 3,
                },
                {
                  label: `N(0, 1)`,
                  stroke: b,
                  strokeWidth: 2.5,
                  strokeDasharray: `7 4`,
                },
              ],
          N = n.formatMessage(
            {
              id: `learningBlock.tDistribution.visualAria`,
              defaultMessage: `Student's t-density with {df, plural, one {# degree of freedom} other {# degrees of freedom}} compared with the standard normal. The central {central} lies between minus {critical} and plus {critical}; each shaded tail continues beyond the plot edge and is {tail}. The t curve is symmetric and has heavier tails.`,
            },
            { central: f, critical: w, df: i.degrees_of_freedom, tail: h },
          );
        return (0, v.jsx)(`div`, {
          className: `text-token-text-primary h-full w-full`,
          children: (0, v.jsx)(p, {
            viewport: {
              mode: `bounds`,
              bounds: { xMin: -o, xMax: o, yMin: 0, yMax: 0.45 },
              equalScale: !1,
              paddingUnits: 0,
            },
            polygons: d,
            series: u,
            segments: T,
            legend: A,
            annotations: a
              ? void 0
              : [
                  {
                    kind: `frameLabel`,
                    anchor: `left-center`,
                    rotation: -90,
                    offsetPx: 12,
                    labelStyle: `foreground_text`,
                    label: n.formatMessage({
                      id: `learningBlock.tDistribution.yAxis`,
                      defaultMessage: `Density`,
                    }),
                  },
                ],
            xAxisLabel: n.formatMessage({
              id: `learningBlock.tDistribution.xAxis`,
              defaultMessage: `t-score`,
            }),
            showCoordinateTooltip: !1,
            formatCoordinateValue: (e) =>
              n.formatNumber(e, { maximumFractionDigits: 1 }),
            presentationMode: t,
            ariaLabel: N,
          }),
        });
      }),
      (P = ({ values: e, setValues: n }) => {
        let i = r(),
          a = _(e);
        return (0, v.jsx)(s, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.tDistribution.controlHelp`,
            defaultMessage: `Adjust degrees of freedom and choose a two-sided central probability to compare the critical interval and equal tail areas.`,
          }),
          children: (0, v.jsx)(d, {
            inputs: [
              l(
                `degrees_of_freedom`,
                {
                  variable: i.formatMessage({
                    id: `learningBlock.tDistribution.dfControl`,
                    defaultMessage: `df`,
                  }),
                  min: 3,
                  max: 60,
                  step: 1,
                },
                e,
                n,
                {
                  value: a.degrees_of_freedom,
                  formatValueForInput: (e) => String(Math.round(e)),
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.tDistribution.dfAria`,
                    defaultMessage: `Degrees of freedom`,
                  }),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.tDistribution.dfValue`,
                      defaultMessage: `{df, plural, one {# degree of freedom} other {# degrees of freedom}}, sample size {n}`,
                    },
                    { df: a.degrees_of_freedom, n: a.sampleSize },
                  ),
                },
              ),
              l(
                `central_probability`,
                {
                  variable: i.formatMessage({
                    id: `learningBlock.tDistribution.centralControl`,
                    defaultMessage: `Central`,
                  }),
                  min: 0.9,
                  max: 0.99,
                  step: 0.001,
                },
                e,
                n,
                {
                  value: a.central_probability,
                  unit: `%`,
                  formatValueForInput: (e) =>
                    i.formatNumber(e * 100, {
                      maximumFractionDigits: 1,
                      useGrouping: !1,
                    }),
                  parseInputValue: (e) =>
                    Number.parseFloat(e.replace(`,`, `.`)) / 100,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.tDistribution.centralAria`,
                    defaultMessage: `Two-sided central probability`,
                  }),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.tDistribution.centralValue`,
                      defaultMessage: `Central probability {central}`,
                    },
                    {
                      central: i.formatNumber(a.central_probability, {
                        style: `percent`,
                        maximumFractionDigits: 1,
                      }),
                    },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (F = ({ values: e }) => {
        let n = r(),
          i = _(e),
          a = n.formatNumber(i.central_probability, {
            style: `percent`,
            maximumFractionDigits: 1,
          }),
          s = n.formatNumber(i.tailProbability, {
            style: `percent`,
            maximumFractionDigits: 2,
          }),
          l = n.formatNumber(i.tCritical, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          u = `\\nu=n-1=${i.degrees_of_freedom},\\qquad -${l}\\le T\\le ${l}`;
        return (0, v.jsxs)(c, {
          children: [
            (0, v.jsx)(o, { content: u, format: `katex` }),
            (0, v.jsx)(o, {
              children:
                i.degrees_of_freedom <= 12
                  ? (0, v.jsx)(t, {
                      id: `learningBlock.tDistribution.smallSampleCaption`,
                      defaultMessage: `Central {central}; {tail} in each tail. With only {n, plural, one {# observation} other {# observations}}, the spread estimate is less stable, so t has heavier tails and a wider cutoff than normal`,
                      values: { central: a, n: i.sampleSize, tail: s },
                    })
                  : (0, v.jsx)(t, {
                      id: `learningBlock.tDistribution.largeSampleCaption`,
                      defaultMessage: `Central {central}; {tail} in each tail. With {n, plural, one {# observation} other {# observations}}, the spread estimate is steadier, so t is close to normal`,
                      values: { central: a, n: i.sampleSize, tail: s },
                    }),
            }),
          ],
        });
      }));
  }))();
}
I();
export { F as Caption, P as Controls, N as Visualization };
//# sourceMappingURL=visualization-38dd15ff949f.js.map
