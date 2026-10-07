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
import { n as y, t as b } from "./type-e177a5957273.js";
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (b(),
      (x = [
        {
          year: 1961,
          grazing: 0.08,
          forest: 0.14,
          built: 0.012,
          crops: 0.15,
          fishing: 0.022,
          carbon: 0.326,
        },
        {
          year: 1965,
          grazing: 0.082,
          forest: 0.142,
          built: 0.014,
          crops: 0.18,
          fishing: 0.026,
          carbon: 0.386,
        },
        {
          year: 1969,
          grazing: 0.084,
          forest: 0.145,
          built: 0.016,
          crops: 0.22,
          fishing: 0.031,
          carbon: 0.474,
        },
        {
          year: 1974,
          grazing: 0.086,
          forest: 0.148,
          built: 0.018,
          crops: 0.245,
          fishing: 0.036,
          carbon: 0.597,
        },
        {
          year: 1978,
          grazing: 0.087,
          forest: 0.15,
          built: 0.02,
          crops: 0.27,
          fishing: 0.04,
          carbon: 0.623,
        },
        {
          year: 1983,
          grazing: 0.088,
          forest: 0.152,
          built: 0.023,
          crops: 0.255,
          fishing: 0.042,
          carbon: 0.59,
        },
        {
          year: 1987,
          grazing: 0.09,
          forest: 0.154,
          built: 0.025,
          crops: 0.285,
          fishing: 0.045,
          carbon: 0.661,
        },
        {
          year: 1991,
          grazing: 0.092,
          forest: 0.155,
          built: 0.027,
          crops: 0.28,
          fishing: 0.048,
          carbon: 0.678,
        },
        {
          year: 1996,
          grazing: 0.092,
          forest: 0.156,
          built: 0.029,
          crops: 0.295,
          fishing: 0.05,
          carbon: 0.718,
        },
        {
          year: 2e3,
          grazing: 0.092,
          forest: 0.157,
          built: 0.031,
          crops: 0.31,
          fishing: 0.052,
          carbon: 0.758,
        },
        {
          year: 2005,
          grazing: 0.09,
          forest: 0.158,
          built: 0.035,
          crops: 0.335,
          fishing: 0.054,
          carbon: 0.948,
        },
        {
          year: 2009,
          grazing: 0.087,
          forest: 0.165,
          built: 0.038,
          crops: 0.34,
          fishing: 0.056,
          carbon: 1.014,
        },
        {
          year: 2014,
          grazing: 0.0865,
          forest: 0.166,
          built: 0.039,
          crops: 0.329,
          fishing: 0.056,
          carbon: 1.0195,
        },
      ]),
      (S = { min: 0, max: 150, step: 5, defaultValue: 100 }),
      (C = (e, t, n) => Math.min(n, Math.max(t, e))),
      (w = (e) => {
        let t = x.findIndex((t) => t.year >= e),
          n = x[t < 0 ? x.length - 1 : t],
          r = x[Math.max(0, t - 1)],
          i = n.year === r.year ? 0 : (e - r.year) / (n.year - r.year),
          a = (e) => r[e] + (n[e] - r[e]) * i;
        return {
          grazing: a(`grazing`),
          forest: a(`forest`),
          built: a(`built`),
          crops: a(`crops`),
          fishing: a(`fishing`),
          carbon: a(`carbon`),
        };
      }),
      (T = (e, t) => {
        let n = w(e),
          r = n.carbon * (t / 100);
        return {
          ...n,
          carbon: r,
          year: e,
          total: n.grazing + n.forest + n.built + n.crops + n.fishing + r,
        };
      }),
      (E = (e) => {
        if (e.length === 0) return [];
        let t = [],
          n = e[0].total >= 1 ? e[0].year : null;
        for (let r = 1; r < e.length; r += 1) {
          let i = e[r - 1],
            a = e[r],
            o = (i.total - 1) * (a.total - 1) < 0,
            s = i.year + (1 - i.total) / (a.total - i.total);
          o && a.total > 1
            ? (n = s)
            : o && a.total < 1 && n !== null
              ? (t.push({ startYear: n, endYear: s }), (n = null))
              : a.total === 1 && n !== null
                ? (t.push({ startYear: n, endYear: a.year }), (n = null))
                : i.total === 1 && a.total > 1 && (n = i.year);
        }
        return (
          n !== null && t.push({ startYear: n, endYear: e.at(-1)?.year ?? n }),
          t
        );
      }),
      (D = (e) => {
        let t = y.parameters.focus_year;
        return {
          focus_year: Number.isFinite(e.focus_year)
            ? C(Math.round(e.focus_year ?? t.defaultValue), t.min, t.max)
            : t.defaultValue,
          carbonPercent: Number.isFinite(e.carbonPercent)
            ? C(e.carbonPercent ?? S.defaultValue, S.min, S.max)
            : S.defaultValue,
        };
      }),
      (O = (e) => {
        let t = D(e),
          n = y.parameters.focus_year,
          r = Array.from({ length: n.max - n.min + 1 }, (e, r) =>
            T(n.min + r, t.carbonPercent),
          ),
          i = r[t.focus_year - n.min],
          a = E(r),
          o = a.at(-1),
          s = o?.endYear === n.max ? o.startYear : null,
          c = Math.max(0, i.total - 1),
          l =
            Math.abs(i.total - 1) < 5e-4
              ? `balance`
              : i.total > 1
                ? `overshoot`
                : `reserve`;
        return {
          focusYear: t.focus_year,
          carbonPercent: t.carbonPercent,
          points: r,
          selected: i,
          overshootIntervals: a,
          crossingYear: s,
          overshoot: c,
          status: l,
        };
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      _(),
      k(),
      b(),
      (A = i()),
      (j = {
        carbon: `var(--learning-block-color-blue)`,
        fishing: `var(--learning-block-color-companion)`,
        crops: `var(--learning-block-color-orange)`,
        built: `var(--learning-block-color-purple)`,
        forest: `var(--learning-block-color-green)`,
        grazing: `var(--learning-block-color-yellow)`,
        threshold: `var(--text-primary)`,
        selected: `var(--learning-block-accent)`,
      }),
      (M = [`grazing`, `forest`, `built`, `crops`, `fishing`, `carbon`]),
      (N = 2.5),
      (P = (e) =>
        M.map((t, n) => {
          let r = e.map((e) => ({
            x: e.year,
            y: M.slice(0, n).reduce((t, n) => t + e[n], 0),
          }));
          return {
            points: [
              ...e.map((e, n) => ({ x: e.year, y: r[n].y + e[t] })),
              ...r.toReversed(),
            ],
            fill: j[t],
            opacity: t === `carbon` ? 0.9 : 0.82,
          };
        })),
      (F = (e, t) =>
        t.map(({ startYear: t, endYear: n }) => ({
          kind: `highlight`,
          points: [
            { x: t, y: 1 },
            ...e
              .filter((e) => e.year > t && e.year < n && e.total > 1)
              .map((e) => ({ x: e.year, y: e.total })),
            { x: n, y: 1 },
          ],
          fill: j.selected,
          opacity: 0.1,
        }))),
      (I = ({ values: e }) => {
        let n = r(),
          i = O(e),
          a = Math.abs(i.selected.total - 1) < 0.01 ? 3 : 2,
          o = n.formatNumber(i.selected.total, {
            minimumFractionDigits: a,
            maximumFractionDigits: a,
          }),
          s = n.formatNumber(Math.abs(i.selected.total - 1), {
            minimumFractionDigits: a,
            maximumFractionDigits: a,
          });
        return (0, A.jsx)(u, {
          reserveLines: 2,
          children: (0, A.jsx)(c, {
            children:
              i.status === `overshoot`
                ? (0, A.jsx)(t, {
                    id: `learningBlock.ecologicalFootprint.caption.overshoot`,
                    defaultMessage: `{year}: {total} Earths — {gap} above biocapacity; stocks deplete or waste builds up`,
                    values: { year: i.focusYear, total: o, gap: s },
                  })
                : i.status === `reserve`
                  ? (0, A.jsx)(t, {
                      id: `learningBlock.ecologicalFootprint.caption.reserve`,
                      defaultMessage: `{year}: {total} Earths — {gap} below biocapacity`,
                      values: { year: i.focusYear, total: o, gap: s },
                    })
                  : (0, A.jsx)(t, {
                      id: `learningBlock.ecologicalFootprint.caption.balance`,
                      defaultMessage: `{year}: {total} Earth — in balance with biocapacity`,
                      values: { year: i.focusYear, total: o },
                    }),
          }),
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        let i = r(),
          o = O(e),
          s = f(i),
          c = i.formatMessage({
            id: `learningBlock.ecologicalFootprint.control.year`,
            defaultMessage: `Year`,
          }),
          u = i.formatMessage({
            id: `learningBlock.ecologicalFootprint.control.carbon`,
            defaultMessage: `CO₂ demand`,
          });
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.ecologicalFootprint.controls`,
            defaultMessage: `Select a year and adjust the land needed to absorb carbon emissions. The stacked bands show six competing demands; the one-Earth line stays fixed.`,
          }),
          children: (0, A.jsx)(m, {
            inputs: [
              {
                variable: c,
                variableFormat: `text`,
                ariaLabel: c,
                min: y.parameters.focus_year.min,
                max: y.parameters.focus_year.max,
                step: 1,
                value: o.focusYear,
                displayValue: o.focusYear,
                ariaValueText: `${o.focusYear}`,
                ...s,
                onChange: (e) =>
                  n(
                    { focus_year: e, carbonPercent: o.carbonPercent },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: u,
                variableFormat: `text`,
                ariaLabel: u,
                unit: `%`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.carbonPercent,
                displayValue: o.carbonPercent,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.ecologicalFootprint.control.carbonValue`,
                    defaultMessage: `{value, plural, one {# percent} other {# percent}} of the historical carbon-uptake-land demand`,
                  },
                  { value: o.carbonPercent },
                ),
                ...s,
                onChange: (e) =>
                  n(
                    { focus_year: o.focusYear, carbonPercent: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = O(e),
          a = t === `thumbnail`,
          o = {
            carbon: n.formatMessage({
              id: `learningBlock.ecologicalFootprint.legend.carbon`,
              defaultMessage: `CO₂`,
            }),
            fishing: n.formatMessage({
              id: `learningBlock.ecologicalFootprint.legend.fishing`,
              defaultMessage: `Fishing`,
            }),
            crops: n.formatMessage({
              id: `learningBlock.ecologicalFootprint.legend.crops`,
              defaultMessage: `Cropland`,
            }),
            built: n.formatMessage({
              id: `learningBlock.ecologicalFootprint.legend.built`,
              defaultMessage: `Built-up`,
            }),
            forest: n.formatMessage({
              id: `learningBlock.ecologicalFootprint.legend.forest`,
              defaultMessage: `Forest`,
            }),
            grazing: n.formatMessage({
              id: `learningBlock.ecologicalFootprint.legend.grazing`,
              defaultMessage: `Grazing`,
            }),
          },
          s = Math.abs(i.selected.total - 1) < 0.01 ? 3 : 2,
          c = n.formatNumber(i.selected.total, {
            minimumFractionDigits: s,
            maximumFractionDigits: s,
          }),
          l = n.formatMessage(
            {
              id: `learningBlock.ecologicalFootprint.point.total`,
              defaultMessage: `{total} Earths`,
            },
            { total: c },
          ),
          u = n.formatMessage(
            {
              id: `learningBlock.ecologicalFootprint.visualization`,
              defaultMessage: `Global ecological-footprint chart from 1961 to 2014. In {year}, total demand is {total} Earths. Carbon uptake is {carbon} Earths; fishing grounds, cropland, built-up land, forest products, and grazing land make up the rest. The one-Earth line is global biocapacity; the selected state is {status}.`,
            },
            {
              year: i.focusYear,
              total: c,
              carbon: n.formatNumber(i.selected.carbon, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
              status:
                i.status === `overshoot`
                  ? n.formatMessage({
                      id: `learningBlock.ecologicalFootprint.status.overshoot`,
                      defaultMessage: `in ecological overshoot`,
                    })
                  : i.status === `reserve`
                    ? n.formatMessage({
                        id: `learningBlock.ecologicalFootprint.status.reserve`,
                        defaultMessage: `within biocapacity`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.ecologicalFootprint.status.balance`,
                        defaultMessage: `in balance with biocapacity`,
                      }),
            },
          ),
          d = [
            {
              x: i.focusYear,
              y: i.selected.total,
              label: a ? void 0 : l,
              labelPosition: `above`,
              appearance: {
                fill: j.selected,
                stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                strokeWidth: a ? 1 : 1.5,
                radius: a ? 3.5 : 4.5,
              },
            },
            ...(i.crossingYear === null
              ? []
              : [
                  {
                    x: i.crossingYear,
                    y: 1,
                    appearance: {
                      fill: j.threshold,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: 1.2,
                      radius: a ? 2.8 : 3.5,
                    },
                  },
                ]),
          ],
          f = [
            {
              from: { x: y.parameters.focus_year.min, y: 1 },
              to: { x: y.parameters.focus_year.max, y: 1 },
              stroke: j.threshold,
              strokeWidth: a ? 1.5 : 1.8,
            },
            ...(a
              ? []
              : [
                  {
                    from: { x: i.focusYear, y: 0 },
                    to: { x: i.focusYear, y: i.selected.total },
                    kind: `guide`,
                    stroke: j.selected,
                    strokeWidth: 1.2,
                    strokeDasharray: `4 4`,
                  },
                ]),
          ],
          p = F(i.points, i.overshootIntervals),
          m = n.formatMessage({
            id: `learningBlock.ecologicalFootprint.legend.biocapacity`,
            defaultMessage: `Biocapacity · 1 Earth`,
          }),
          h = [`carbon`, `fishing`, `crops`, `built`, `forest`, `grazing`];
        return (0, A.jsx)(g, {
          ...v(t),
          wideLayoutWidth: a ? void 0 : `44rem`,
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: y.parameters.focus_year.min,
              xMax: y.parameters.focus_year.max,
              yMin: 0,
              yMax: N,
            },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `total-demand`,
              kind: `polyline`,
              points: i.points.map((e) => ({ x: e.year, y: e.total })),
              stroke: j.carbon,
              strokeWidth: a ? 1.6 : 2,
            },
          ],
          polygons: [...P(i.points), ...(a ? [] : p)],
          legend: a
            ? void 0
            : [
                ...h.map((e) => ({
                  kind: `area`,
                  label: o[e],
                  stroke: j[e],
                  fill: j[e],
                  fillOpacity: 0.85,
                })),
                { label: m, stroke: j.threshold },
              ],
          segments: f,
          points: d,
          ariaLabel: u,
          showCoordinateTooltip: !1,
          xAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.ecologicalFootprint.axis.year`,
                defaultMessage: `Year`,
              }),
          xAxisLabelStyle: `foreground_text`,
          yAxisLabelStyle: `foreground_text`,
          yAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.ecologicalFootprint.axis.earths`,
                defaultMessage: `Earths`,
              }),
        });
      }));
  }))();
}
z();
export {
  I as EcologicalFootprintCaption,
  L as EcologicalFootprintControls,
  R as EcologicalFootprintVisualization,
};
//# sourceMappingURL=visualization-769efa865b34.js.map
