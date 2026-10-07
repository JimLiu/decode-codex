import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { i as u, r as d } from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as y,
  i as b,
  n as x,
  o as S,
  r as C,
} from "./model-847c5c846d7a.js";
var w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (r(),
      o(),
      p(),
      u(),
      h(),
      _(),
      S(),
      (w = a()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = (e, n) =>
        n.formatMessage(
          {
            lag: t({
              id: `learningBlock.bacterialGrowthCurve.lag`,
              defaultMessage: `Lag`,
            }),
            log: t({
              id: `learningBlock.bacterialGrowthCurve.log`,
              defaultMessage: `Log`,
            }),
            stationary: t({
              id: `learningBlock.bacterialGrowthCurve.stationary`,
              defaultMessage: `Stationary`,
            }),
            death: t({
              id: `learningBlock.bacterialGrowthCurve.death`,
              defaultMessage: `Death`,
            }),
          }[e],
        )),
      (k = (e, n, r) =>
        r.formatMessage(
          {
            lag: t({
              id: `learningBlock.bacterialGrowthCurve.lagDescription`,
              defaultMessage: `Cells adapt and remain metabolically active; division and death produce little net change`,
            }),
            log: t({
              id: `learningBlock.bacterialGrowthCurve.logDescription`,
              defaultMessage: `Division exceeds death; viable cells double about every {generationTime} min, so the straight rise is exponential`,
            }),
            stationary: t({
              id: `learningBlock.bacterialGrowthCurve.stationaryDescription`,
              defaultMessage: `Nutrients or oxygen run low and waste accumulates; division and death are approximately balanced`,
            }),
            death: t({
              id: `learningBlock.bacterialGrowthCurve.deathDescription`,
              defaultMessage: `Death exceeds division; viable cells decline exponentially as starvation and inhibitory waste persist`,
            }),
          }[e],
          { generationTime: n },
        )),
      (A = ({ values: e }) => {
        let t = i(),
          n = b(e),
          r = t.formatNumber(n.values.selectedTimeHours, {
            maximumFractionDigits: 2,
          }),
          a = t.formatNumber(n.values.generation_time_minutes, {
            maximumFractionDigits: 1,
          });
        return (0, w.jsxs)(l, {
          children: [
            (0, w.jsx)(s, {
              variant: `title`,
              content: t.formatMessage(
                {
                  id: `learningBlock.bacterialGrowthCurve.captionTitle`,
                  defaultMessage: `{phase} phase · {time} h`,
                },
                { phase: O(n.phase, t), time: r },
              ),
            }),
            (0, w.jsx)(s, { content: k(n.phase, a, t) }),
          ],
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let r = i(),
          a = b(e),
          o = O(a.phase, r);
        return (0, w.jsx)(c, {
          screenReaderContent: (0, w.jsx)(n, {
            id: `learningBlock.bacterialGrowthCurve.controlsDescription`,
            defaultMessage: `Move through elapsed culture time to examine the lag, exponential, stationary, and death phases and compare the local change in viable cells.`,
          }),
          children: (0, w.jsx)(m, {
            inputs: [
              f(
                `selectedTimeHours`,
                { min: 0, max: a.boundaries.end, step: C },
                a.values,
                t,
                {
                  ...d(r),
                  variable: r.formatMessage({
                    id: `learningBlock.bacterialGrowthCurve.timeLabel`,
                    defaultMessage: `Elapsed time`,
                  }),
                  unit: `h`,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.bacterialGrowthCurve.timeAriaLabel`,
                    defaultMessage: `Elapsed culture time`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.bacterialGrowthCurve.timeAriaValue`,
                      defaultMessage: `{timeCount, plural, one {{time} hour} other {{time} hours}}, {phase} phase`,
                    },
                    {
                      time: r.formatNumber(a.values.selectedTimeHours, {
                        maximumFractionDigits: 2,
                      }),
                      timeCount: a.values.selectedTimeHours,
                      phase: o,
                    },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = b(e),
          a = t === `thumbnail`,
          o = [
            { phase: `lag`, from: 0, to: r.boundaries.lagEnd },
            {
              phase: `log`,
              from: r.boundaries.lagEnd,
              to: r.boundaries.logEnd,
            },
            {
              phase: `stationary`,
              from: r.boundaries.logEnd,
              to: r.boundaries.stationaryEnd,
            },
            {
              phase: `death`,
              from: r.boundaries.stationaryEnd,
              to: r.boundaries.end,
            },
          ],
          s = [
            ...o.map(({ phase: e, from: t, to: n }) => ({
              id: `phase-${e}`,
              from: { x: t, y: 10.2 },
              to: { x: n, y: 10.2 },
              kind: `guide`,
              stroke: e === r.phase ? E : D,
              strokeWidth: e === r.phase ? 2.5 : 1.2,
              opacity: e === r.phase ? 1 : 0.8,
            })),
            ...[
              r.boundaries.lagEnd,
              r.boundaries.logEnd,
              r.boundaries.stationaryEnd,
            ].map((e, t) => ({
              id: `boundary-${t}`,
              from: { x: e, y: x.min },
              to: { x: e, y: 9.65 },
              kind: `guide`,
              stroke: D,
              strokeWidth: a ? 1.4 : 1.2,
              strokeDasharray: `3 4`,
              opacity: 0.8,
            })),
            {
              id: `selected-time`,
              from: { x: r.values.selectedTimeHours, y: x.min },
              to: { x: r.values.selectedTimeHours, y: r.logViableCount },
              kind: `guide`,
              stroke: E,
              strokeWidth: a ? 2 : 1.5,
              strokeDasharray: `4 3`,
            },
            {
              id: `local-slope`,
              from: r.tangentStart,
              to: r.tangentEnd,
              kind: `measurement`,
              stroke: E,
              strokeWidth: a ? 3.5 : 5.5,
            },
          ],
          c = n.formatNumber(r.values.selectedTimeHours, {
            maximumFractionDigits: 2,
          }),
          l = n.formatNumber(r.values.generation_time_minutes, {
            maximumFractionDigits: 1,
          }),
          u = n.formatMessage(
            {
              id: `learningBlock.bacterialGrowthCurve.visualizationAria`,
              defaultMessage: `Semilog bacterial growth curve in a closed culture. At {timeCount, plural, one {{time} hour} other {{time} hours}} the culture is in the {phase} phase at log ten viable cells per milliliter {count}. {description}`,
            },
            {
              time: c,
              timeCount: r.values.selectedTimeHours,
              phase: O(r.phase, n),
              count: n.formatNumber(r.logViableCount, {
                maximumFractionDigits: 2,
              }),
              description: k(r.phase, l, n),
            },
          ),
          d = {
            viewport: {
              mode: `bounds`,
              bounds: {
                xMin: 0,
                xMax: r.boundaries.end,
                yMin: x.min,
                yMax: x.max,
              },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `viable-cell-growth`,
                kind: `polyline`,
                points: y(r.values.generation_time_minutes),
                stroke: T,
                strokeWidth: a ? 5 : 3.4,
              },
            ],
            legend: a
              ? void 0
              : o.map(({ phase: e }, t) => ({
                  label: `${n.formatNumber(t + 1)} ${O(e, n)}`,
                  stroke: E,
                  active: e === r.phase,
                })),
            segments: s,
            points: [
              {
                x: r.values.selectedTimeHours,
                y: r.logViableCount,
                appearance: {
                  fill: E,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: a ? 1.6 : 1.4,
                  radius: a ? 5.5 : 4.8,
                },
              },
            ],
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.bacterialGrowthCurve.xAxis`,
                  defaultMessage: `elapsed time / h`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.bacterialGrowthCurve.yAxis`,
                  defaultMessage: `log₁₀ viable cells (CFU/mL)`,
                }),
            xAxisLabelStyle: `foreground_text`,
            yAxisLabelStyle: `foreground_text`,
            showCoordinateTooltip: !1,
            presentationMode: t,
            ariaLabel: u,
          };
        return (0, w.jsx)(g, { ...v(t), ...d });
      }));
  }))();
}
N();
export { A as Caption, j as Controls, M as Visualization };
//# sourceMappingURL=visualization-62e58ccbd0af.js.map
