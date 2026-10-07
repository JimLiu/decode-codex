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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as g,
  n as _,
  t as v,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as y, i as b, n as x, r as S } from "./model-f1afb214c3ce.js";
var C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      g(),
      y(),
      (C = i()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-companion)`),
      (E = `var(--learning-block-accent)`),
      (D = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (O = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (k = {
        kind: `highlight`,
        points: [
          ...x.map(({ x: e, y: t }) => ({ x: e, y: t + 4 })),
          ...x.toReversed().map(({ x: e, y: t }) => ({ x: e, y: t - 4 })),
        ],
        fill: `var(--learning-block-accent-surface)`,
        stroke: `transparent`,
        opacity: 0.82,
      }),
      (A = ({ values: e }) => {
        let n = r(),
          i = b(e);
        return (0, C.jsx)(u, {
          children: (0, C.jsx)(c, {
            content: (0, C.jsx)(t, {
              id: `learningBlock.seaLevelRise.caption`,
              defaultMessage: `Selected year {year}: about +{change} mm since 1993 ({elapsedCount, plural, one {{elapsed} year} other {{elapsed} years}})`,
              values: {
                year: D(n, i.values.selectedYear),
                change: D(n, i.selectedChange),
                elapsed: D(n, i.elapsedYears),
                elapsedCount: i.elapsedYears,
              },
            }),
          }),
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        let i = r(),
          o = b(e),
          s = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.seaLevelRise.earlierInterval`,
                defaultMessage: `Earlier interval`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.seaLevelRise.laterInterval`,
                defaultMessage: `Later interval`,
              }),
            },
          ]);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.seaLevelRise.controlsDescription`,
            defaultMessage: `Compare equal-duration early and late trends, then move the selected year to inspect cumulative global mean sea-level change and short-term fluctuations.`,
          }),
          children: (0, C.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: o.values.interval === `earlier` ? 0 : 1,
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.seaLevelRise.intervalAriaLabel`,
                  defaultMessage: `Observation interval`,
                }),
                onChange: (e) =>
                  n(
                    { ...o.values, interval: e === 0 ? `earlier` : `later` },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              p(`selectedYear`, S, o.values, n, {
                variable: i.formatMessage({
                  id: `learningBlock.seaLevelRise.yearLabel`,
                  defaultMessage: `Year`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.seaLevelRise.yearAriaLabel`,
                  defaultMessage: `Selected observation year`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.seaLevelRise.yearAriaValue`,
                    defaultMessage: `{year}, about {changeCount, plural, one {{change} millimeter} other {{change} millimeters}} above the 1993 baseline after {elapsedCount, plural, one {{elapsed} year} other {{elapsed} years}}`,
                  },
                  {
                    year: D(i, o.values.selectedYear),
                    change: D(i, o.selectedChange),
                    changeCount: o.selectedChange,
                    elapsed: D(i, o.elapsedYears),
                    elapsedCount: o.elapsedYears,
                  },
                ),
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = b(e),
          o = n === `thumbnail`,
          s = a.values.interval === `earlier`,
          c = s ? T : E,
          l = i.formatMessage(
            {
              id: `learningBlock.seaLevelRise.intervalSummary`,
              defaultMessage: `{start}–{end}: +{change} mm in {yearsCount, plural, one {{years} year} other {{years} years}} · {rate} mm/year`,
            },
            {
              start: D(i, a.interval.start),
              end: D(i, a.interval.end),
              change: D(i, a.intervalChange),
              years: D(i, a.intervalYears),
              yearsCount: a.intervalYears,
              rate: O(i, a.interval.rate),
            },
          ),
          u = i.formatMessage(
            {
              id: `learningBlock.seaLevelRise.visualizationAria`,
              defaultMessage: `Annualized global mean sea-level satellite record rises with short-term fluctuations. The shaded band illustrates measurement uncertainty. The {start} to {end} trend rises {intervalChangeCount, plural, one {{intervalChange} millimeter} other {{intervalChange} millimeters}} in {intervalYearsCount, plural, one {{intervalYears} year} other {{intervalYears} years}}, or {rateCount, plural, one {{rate} millimeter per year} other {{rate} millimeters per year}}. In {year}, sea level is about {changeCount, plural, one {{change} millimeter} other {{change} millimeters}} above the 1993 baseline after {elapsedCount, plural, one {{elapsed} year} other {{elapsed} years}}. This is a global mean, not a local flooding prediction.`,
            },
            {
              start: D(i, a.interval.start),
              end: D(i, a.interval.end),
              intervalChange: D(i, a.intervalChange),
              intervalChangeCount: a.intervalChange,
              intervalYears: D(i, a.intervalYears),
              intervalYearsCount: a.intervalYears,
              rate: O(i, a.interval.rate),
              rateCount: a.interval.rate,
              year: D(i, a.values.selectedYear),
              change: D(i, a.selectedChange),
              changeCount: a.selectedChange,
              elapsed: D(i, a.elapsedYears),
              elapsedCount: a.elapsedYears,
            },
          ),
          d = () =>
            (0, C.jsx)(v, {
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 1992, xMax: 2025, yMin: -12, yMax: 126 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              polygons: [k],
              series: [
                {
                  id: `observed-sea-level`,
                  kind: `polyline`,
                  points: x,
                  stroke: w,
                  strokeWidth: o ? 2.8 : 2.6,
                },
              ],
              segments: [
                {
                  id: `baseline`,
                  from: { x: S.min, y: 0 },
                  to: { x: S.max, y: 0 },
                  kind: `guide`,
                  stroke: `var(--text-tertiary)`,
                  strokeWidth: o ? 1.5 : 1.1,
                  strokeDasharray: `4 3`,
                },
                {
                  id: `early-trend`,
                  ...a.earlyGuide,
                  kind: `measurement`,
                  stroke: T,
                  strokeWidth: o ? 2.6 : s ? 3 : 1.5,
                  strokeDasharray: o || s ? void 0 : `4 3`,
                  opacity: o || s ? 1 : 0.62,
                },
                {
                  id: `late-trend`,
                  ...a.lateGuide,
                  kind: `measurement`,
                  stroke: E,
                  strokeWidth: o ? 2.6 : s ? 1.5 : 3,
                  strokeDasharray: o || !s ? void 0 : `4 3`,
                  opacity: o || !s ? 1 : 0.62,
                },
                {
                  id: `interval-run`,
                  from: { x: a.intervalStart.x, y: a.intervalStart.y },
                  to: { x: a.intervalEnd.x, y: a.intervalStart.y },
                  kind: `guide`,
                  stroke: c,
                  strokeWidth: o ? 1.8 : 1.5,
                  strokeDasharray: `4 3`,
                },
                {
                  id: `interval-rise`,
                  from: { x: a.intervalEnd.x, y: a.intervalStart.y },
                  to: a.intervalEnd,
                  kind: `guide`,
                  stroke: c,
                  strokeWidth: o ? 1.8 : 1.5,
                  strokeDasharray: `4 3`,
                },
              ],
              points: [
                {
                  x: a.values.selectedYear,
                  y: a.selectedChange,
                  appearance: {
                    fill: w,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: o ? 1.4 : 1.8,
                    radius: o ? 3.6 : 4.6,
                  },
                },
              ],
              xAxisLabel: o
                ? void 0
                : i.formatMessage({
                    id: `learningBlock.seaLevelRise.xAxisLabel`,
                    defaultMessage: `year`,
                  }),
              formatCoordinateValue: (e) => D(i, e),
              showCoordinateTooltip: !1,
              presentationMode: n,
              ariaLabel: u,
            });
        return o
          ? (0, C.jsx)(`div`, { className: `h-full w-full`, children: d() })
          : (0, C.jsxs)(`div`, {
              className: `text-token-text-primary w-full`,
              "data-learning-block-time-loop": ``,
              children: [
                (0, C.jsxs)(_, {
                  className: `mb-1.5 flex flex-col gap-0.5 text-xs`,
                  children: [
                    (0, C.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, C.jsx)(t, {
                        id: `learningBlock.seaLevelRise.chartTitle`,
                        defaultMessage: `Global mean sea-level change (mm)`,
                      }),
                    }),
                    (0, C.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: (0, C.jsx)(t, {
                        id: `learningBlock.seaLevelRise.chartKey`,
                        defaultMessage: `1993 baseline · band = uncertainty · WMO 2024`,
                      }),
                    }),
                  ],
                }),
                d(),
                (0, C.jsxs)(_, {
                  className: `mt-1 flex items-center justify-center gap-1.5 text-center text-xs font-semibold`,
                  children: [
                    (0, C.jsx)(`span`, {
                      className: `h-2 w-2 shrink-0 rounded-full`,
                      style: { backgroundColor: c },
                    }),
                    (0, C.jsx)(`span`, { children: l }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
N();
export { A as Caption, j as Controls, M as Visualization };
//# sourceMappingURL=visualization-6549b266a0ed.js.map
