import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, t as y } from "./type-523f134bfeb2.js";
var b, x, S, C;
function w() {
  return (w = e(() => {
    (y(),
      (b = (e, t, n) => Math.min(n, Math.max(t, e))),
      (x = (e, t) =>
        Number.isFinite(e)
          ? b(e ?? t.defaultValue, t.min, t.max)
          : t.defaultValue),
      (S = (e) => ({
        initial_ultimate_bod_mg_l: x(
          e.initial_ultimate_bod_mg_l,
          v.parameters.initial_ultimate_bod_mg_l,
        ),
        initial_oxygen_deficit_mg_l: x(
          e.initial_oxygen_deficit_mg_l,
          v.parameters.initial_oxygen_deficit_mg_l,
        ),
        deoxygenation_rate_per_day: x(
          e.deoxygenation_rate_per_day,
          v.parameters.deoxygenation_rate_per_day,
        ),
        reaeration_rate_per_day: x(
          e.reaeration_rate_per_day,
          v.parameters.reaeration_rate_per_day,
        ),
      })),
      (C = (e) => {
        let t = S(e),
          n = t.initial_ultimate_bod_mg_l,
          r = t.initial_oxygen_deficit_mg_l,
          i = t.deoxygenation_rate_per_day,
          a = t.reaeration_rate_per_day,
          o = (e) => n * Math.exp(-i * e),
          s = (e) =>
            Math.abs(a - i) < 1e-9
              ? Math.exp(-i * e) * (r + i * n * e)
              : ((i * n) / (a - i)) * (Math.exp(-i * e) - Math.exp(-a * e)) +
                r * Math.exp(-a * e),
          c = (e) => 9 - s(e),
          l = 0,
          u = 12;
        for (let e = 0; e < 72; e += 1) {
          let e = l + (u - l) / 3,
            t = u - (u - l) / 3;
          s(e) < s(t) ? (l = e) : (u = t);
        }
        let d = (l + u) / 2,
          f = s(d);
        return {
          ...t,
          criticalTimeDays: d,
          criticalDeficitMgL: f,
          minimumDissolvedOxygenMgL: 9 - f,
          rateAtCriticalMgLPerDay: i * o(d),
          remainingBodAt: o,
          oxygenDeficitAt: s,
          dissolvedOxygenAt: c,
        };
      }));
  }))();
}
var T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (l(),
      n(),
      a(),
      f(),
      m(),
      g(),
      w(),
      y(),
      (T = i()),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--text-primary)`),
      (k = `var(--learning-block-accent)`),
      (A = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = C(e),
          a = t === `thumbnail`,
          o = Array.from({ length: 121 }, (e, t) => {
            let n = (t / 120) * 12;
            return {
              time: n,
              bod: i.remainingBodAt(n),
              dissolvedOxygen: i.dissolvedOxygenAt(n),
            };
          });
        return (0, T.jsx)(`div`, {
          className: `w-full`,
          "data-learning-block-time-loop": ``,
          children: (0, T.jsx)(h, {
            ..._(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 12, yMin: 0, yMax: 14 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `remaining-bod`,
                kind: `polyline`,
                points: o.map(({ time: e, bod: t }) => ({ x: e, y: t })),
                stroke: E,
                strokeWidth: a ? 2.6 : 2.5,
              },
              {
                id: `dissolved-oxygen`,
                kind: `polyline`,
                points: o.map(({ time: e, dissolvedOxygen: t }) => ({
                  x: e,
                  y: t,
                })),
                stroke: D,
                strokeWidth: a ? 3 : 3.1,
              },
              {
                id: `oxygen-reference`,
                kind: `line-segment`,
                from: { x: 0, y: 9 },
                to: { x: 12, y: 9 },
                stroke: O,
                strokeWidth: a ? 1.8 : 1.6,
                strokeDasharray: `7 5`,
              },
            ],
            points: [
              {
                x: i.criticalTimeDays,
                y: i.minimumDissolvedOxygenMgL,
                appearance: {
                  fill: k,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: 1.5,
                  radius: a ? 4.2 : 4.4,
                },
              },
            ],
            segments: [
              {
                from: { x: i.criticalTimeDays, y: 0 },
                to: { x: i.criticalTimeDays, y: i.minimumDissolvedOxygenMgL },
                kind: `guide`,
                stroke: k,
                strokeWidth: a ? 1 : 1.2,
                strokeDasharray: `4 4`,
              },
              {
                from: { x: i.criticalTimeDays, y: i.minimumDissolvedOxygenMgL },
                to: { x: i.criticalTimeDays, y: 9 },
                kind: `measurement`,
                stroke: k,
                strokeWidth: a ? 1.8 : 1.5,
              },
              ...(a
                ? []
                : [
                    {
                      from: { x: 9, y: i.remainingBodAt(9) },
                      to: { x: 9, y: i.remainingBodAt(9) },
                      label: n.formatMessage({
                        id: `learningBlock.oxygenSagCurve.remainingBod`,
                        defaultMessage: `BOD`,
                      }),
                      labelStyle: `foreground_text`,
                      labelPlacement: `above`,
                      labelOffsetPx: 12,
                      stroke: `transparent`,
                      strokeWidth: 0,
                    },
                    {
                      from: { x: 9, y: i.dissolvedOxygenAt(9) },
                      to: { x: 9, y: i.dissolvedOxygenAt(9) },
                      label: n.formatMessage({
                        id: `learningBlock.oxygenSagCurve.dissolvedOxygen`,
                        defaultMessage: `DO`,
                      }),
                      labelStyle: `foreground_text`,
                      labelPlacement: `below`,
                      labelOffsetPx: 12,
                      stroke: `transparent`,
                      strokeWidth: 0,
                    },
                    {
                      from: { x: 9, y: 9 },
                      to: { x: 9, y: 9 },
                      label: n.formatMessage({
                        id: `learningBlock.oxygenSagCurve.saturationReference`,
                        defaultMessage: `DO sat.`,
                      }),
                      labelStyle: `foreground_text`,
                      labelPlacement: `above`,
                      labelOffsetPx: 12,
                      stroke: `transparent`,
                      strokeWidth: 0,
                    },
                  ]),
            ],
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.oxygenSagCurve.visualAria`,
                defaultMessage: `Oxygen-sag plot. Remaining biochemical oxygen demand falls downstream. Dissolved oxygen falls to {minimumCount, plural, one {{minimum} milligram per liter} other {{minimum} milligrams per liter}} after {timeCount, plural, one {{time} day} other {{time} days}}, then recovers toward the {saturation} milligrams per liter saturation reference. At the critical minimum, oxygen deficit is {deficitCount, plural, one {{deficit} milligram per liter} other {{deficit} milligrams per liter}} and deoxygenation equals reaeration.`,
              },
              {
                minimumCount: u(i.minimumDissolvedOxygenMgL, {
                  maximumFractionDigits: 1,
                }),
                deficitCount: u(i.criticalDeficitMgL, {
                  maximumFractionDigits: 1,
                }),
                minimum: n.formatNumber(i.minimumDissolvedOxygenMgL, {
                  maximumFractionDigits: 1,
                }),
                time: n.formatNumber(i.criticalTimeDays, {
                  maximumFractionDigits: 1,
                }),
                timeCount: u(i.criticalTimeDays, { maximumFractionDigits: 1 }),
                saturation: n.formatNumber(9),
                deficit: n.formatNumber(i.criticalDeficitMgL, {
                  maximumFractionDigits: 1,
                }),
              },
            ),
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: a ? 1.45 : 1,
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.oxygenSagCurve.timeAxis`,
                  defaultMessage: `Downstream time (days)`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.oxygenSagCurve.concentrationUnit`,
                  defaultMessage: `mg/L`,
                }),
          }),
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        let i = r(),
          a = S(e),
          o = i.formatMessage({
            id: `learningBlock.oxygenSagCurve.concentrationUnit`,
            defaultMessage: `mg/L`,
          }),
          c = i.formatMessage({
            id: `learningBlock.oxygenSagCurve.perDayUnit`,
            defaultMessage: `/day`,
          });
        return (0, T.jsx)(s, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.oxygenSagCurve.controlsDescription`,
            defaultMessage: `Initial BOD and reaeration sliders update the oxygen-sag plot. Increasing BOD deepens the sag; increasing reaeration reduces and shortens it. The critical minimum occurs where deoxygenation and reaeration rates are equal.`,
          }),
          children: (0, T.jsx)(p, {
            inputs: [
              d(
                `initial_ultimate_bod_mg_l`,
                {
                  min: v.parameters.initial_ultimate_bod_mg_l.min,
                  max: v.parameters.initial_ultimate_bod_mg_l.max,
                  step: 0.5,
                  variable: i.formatMessage({
                    id: `learningBlock.oxygenSagCurve.initialBodControl`,
                    defaultMessage: `Initial BOD`,
                  }),
                  unit: o,
                },
                a,
                n,
              ),
              d(
                `reaeration_rate_per_day`,
                {
                  min: v.parameters.reaeration_rate_per_day.min,
                  max: v.parameters.reaeration_rate_per_day.max,
                  step: 0.05,
                  variable: i.formatMessage({
                    id: `learningBlock.oxygenSagCurve.reaerationControl`,
                    defaultMessage: `Reaeration`,
                  }),
                  unit: c,
                },
                a,
                n,
              ),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let n = r(),
          i = C(e);
        return (0, T.jsx)(c, {
          children: (0, T.jsx)(o, {
            content: (0, T.jsx)(t, {
              id: `learningBlock.oxygenSagCurve.caption`,
              defaultMessage: `Minimum DO {minimum} mg/L at {timeCount, plural, one {{time} day} other {{time} days}}; deficit {deficit} mg/L; deoxygenation = reaeration ({rate} mg/L/day)`,
              values: {
                minimum: n.formatNumber(i.minimumDissolvedOxygenMgL, {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                }),
                time: n.formatNumber(i.criticalTimeDays, {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                }),
                timeCount: u(i.criticalTimeDays, { maximumFractionDigits: 1 }),
                deficit: n.formatNumber(i.criticalDeficitMgL, {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                }),
                rate: n.formatNumber(i.rateAtCriticalMgLPerDay, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }),
              },
            }),
          }),
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-90bdfac6b17b.js.map
