import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as m,
  n as h,
  t as g,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((y = {
      "permeable-vegetated": { peakHour: 54, stormflow: 25, shape: 2.8 },
      saturated: { peakHour: 42, stormflow: 40, shape: 2.5 },
      "urban-impermeable": { peakHour: 34, stormflow: 54, shape: 2.2 },
    }),
      (b = {
        light: { rainfallPeak: 38, runoffFactor: 0.58 },
        moderate: { rainfallPeak: 62, runoffFactor: 1 },
        intense: { rainfallPeak: 90, runoffFactor: 1.4 },
      }),
      (x = (e) =>
        e === `permeable-vegetated` ||
        e === `saturated` ||
        e === `urban-impermeable`),
      (S = (e) => e === `light` || e === `moderate` || e === `intense`),
      (C = (e) => ({
        catchment_condition: x(e.catchment_condition)
          ? e.catchment_condition
          : `saturated`,
        storm_intensity: S(e.storm_intensity) ? e.storm_intensity : `moderate`,
      })),
      (w = (e) => {
        let t = C(e),
          n = y[t.catchment_condition],
          r = b[t.storm_intensity],
          i = 12 + n.stormflow * r.runoffFactor,
          a = n.peakHour - 8,
          o = (e) => {
            if (e <= 8) return 12;
            let t = (e - 8) / a,
              i = t ** n.shape * Math.exp(n.shape * (1 - t));
            return 12 + n.stormflow * r.runoffFactor * i;
          };
        return {
          ...t,
          rainfallPeak: r.rainfallPeak,
          peakDischarge: i,
          peakHour: n.peakHour,
          lagHours: n.peakHour - 18,
          exceedsBankfull: i > 62,
          dischargeAt: o,
        };
      }));
  }))();
}
var E, D;
function O() {
  return (O = e(() => {
    ((E = `_visualization_1wu4d_2`), (D = { visualization: E }));
  }))();
}
var k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    ((k = r()),
      t(),
      a(),
      l(),
      f(),
      m(),
      _(),
      T(),
      O(),
      (A = i()),
      (j = [`permeable-vegetated`, `saturated`, `urban-impermeable`]),
      (M = [`light`, `moderate`, `intense`]),
      (N = [0.18, 0.38, 0.72, 1, 0.58, 0.2]),
      (P = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (F = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = w(e),
          a = t === `thumbnail`,
          o = (0, k.useRef)(null),
          [s, c] = (0, k.useState)(360);
        (0, k.useLayoutEffect)(() => {
          let e = o.current;
          if (a || !e || typeof ResizeObserver > `u`) return;
          let t = (e) => {
            let t = Math.max(280, Math.round(e));
            c((e) => (e === t ? e : t));
          };
          t(e.getBoundingClientRect().width);
          let n = new ResizeObserver(([e]) => {
            e && t(e.contentRect.width);
          });
          return (n.observe(e), () => n.disconnect());
        }, [a]);
        let l = Array.from({ length: 97 }, (e, t) => ({
            x: t,
            y: i.dischargeAt(t),
          })),
          u = {
            points: [...l, { x: 96, y: 12 }, { x: 0, y: 12 }],
            fill: `var(--learning-block-accent-surface)`,
            opacity: 1,
          },
          d = N.map((e, t) => {
            let n = t * 6;
            return {
              points: [
                { x: n - 2.2, y: 0 },
                { x: n + 2.2, y: 0 },
                { x: n + 2.2, y: i.rainfallPeak * e },
                { x: n - 2.2, y: i.rainfallPeak * e },
              ],
              fill: `var(--learning-block-color-companion)`,
              opacity: 0.58,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 1,
            };
          }),
          f = r.formatMessage(
            {
              id: `learningBlock.stormHydrograph.visualAria`,
              defaultMessage: `Storm hydrograph. Peak rainfall is at {rainHour, plural, one {# hour} other {# hours}}. Peak discharge is at {peakHour, plural, one {# hour} other {# hours}}, giving a lag of {lag, plural, one {# hour} other {# hours}}. Peak discharge is {peak} on the relative scale and is {bankfull} bankfull capacity.`,
            },
            {
              rainHour: 18,
              peakHour: i.peakHour,
              lag: i.lagHours,
              peak: Math.round(i.peakDischarge),
              bankfull: i.exceedsBankfull
                ? r.formatMessage({
                    id: `learningBlock.stormHydrograph.above`,
                    defaultMessage: `above`,
                  })
                : r.formatMessage({
                    id: `learningBlock.stormHydrograph.below`,
                    defaultMessage: `below`,
                  }),
            },
          );
        if (a) {
          let e = N.map((e, t) => {
            let n = t * 6;
            return {
              points: [
                { x: n - 2.4, y: 108 },
                { x: n + 2.4, y: 108 },
                { x: n + 2.4, y: 108 + i.rainfallPeak * e * 0.34 },
                { x: n - 2.4, y: 108 + i.rainfallPeak * e * 0.34 },
              ],
              fill: `var(--learning-block-color-companion)`,
              opacity: 0.8,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 1.4,
            };
          });
          return (0, A.jsx)(g, {
            ...v(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: -4, xMax: 100, yMin: 0, yMax: 142 },
              equalScale: !1,
              paddingUnits: 0,
            },
            polygons: [...e, u],
            series: [
              {
                kind: `line-segment`,
                from: { x: 0, y: 12 },
                to: { x: 96, y: 12 },
                stroke: `var(--learning-block-color-secondary)`,
                strokeWidth: 1.5,
                strokeDasharray: `4 3`,
              },
              {
                kind: `line-segment`,
                from: { x: 0, y: 62 },
                to: { x: 96, y: 62 },
                stroke: `var(--text-tertiary)`,
                strokeWidth: 1.5,
                strokeDasharray: `4 3`,
              },
              {
                kind: `polyline`,
                points: l,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: 3.4,
              },
            ],
            segments: [
              {
                from: { x: 18, y: 107 },
                to: { x: 18, y: 99 },
                kind: `guide`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.5,
                strokeDasharray: `3 3`,
              },
              {
                from: { x: i.peakHour, y: i.peakDischarge + 2 },
                to: { x: i.peakHour, y: 99 },
                kind: `guide`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.5,
                strokeDasharray: `3 3`,
              },
              {
                from: { x: 18, y: 99 },
                to: { x: i.peakHour, y: 99 },
                kind: `guide`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.8,
              },
            ],
            points: [
              {
                x: 18,
                y: 108 + i.rainfallPeak * 0.34,
                appearance: {
                  fill: `var(--learning-block-color-companion)`,
                  stroke: P,
                  strokeWidth: 1.2,
                  radius: 3.4,
                },
              },
              {
                x: i.peakHour,
                y: i.peakDischarge,
                appearance: {
                  fill: `var(--learning-block-color-primary)`,
                  stroke: P,
                  strokeWidth: 1.4,
                  radius: 3.8,
                },
              },
            ],
            ariaLabel: f,
            showAxisLabels: !1,
            showCoordinateTooltip: !1,
            targetGridSpacingPx: 90,
          });
        }
        let p = 8 + (i.peakHour - 8) * 0.5,
          m = i.dischargeAt(p),
          _ = i.peakHour + (96 - i.peakHour) * 0.68;
        return (0, A.jsx)(`div`, {
          className: `${D.visualization} text-token-text-primary w-full`,
          children: (0, A.jsxs)(`div`, {
            ref: o,
            className: `flex h-full min-h-0 w-full flex-col gap-1`,
            children: [
              (0, A.jsx)(h, {
                className: `text-token-text-secondary text-xs font-semibold`,
                children: r.formatMessage(
                  {
                    id: `learningBlock.stormHydrograph.rainHeading`,
                    defaultMessage: `Rainfall intensity · peak at {hour} h`,
                  },
                  { hour: 18 },
                ),
              }),
              (0, A.jsx)(g, {
                canvasSize: { width: s, height: 46, padding: 0 },
                viewport: {
                  mode: `bounds`,
                  bounds: { xMin: -4, xMax: 100, yMin: 0, yMax: 104 },
                  equalScale: !1,
                  paddingUnits: 0,
                },
                polygons: d,
                segments: [
                  {
                    from: { x: 18, y: i.rainfallPeak + 3 },
                    to: { x: 18, y: 2 },
                    kind: `guide`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 1.2,
                    strokeDasharray: `3 3`,
                  },
                ],
                points: [
                  {
                    x: 18,
                    y: i.rainfallPeak,
                    appearance: {
                      fill: `var(--learning-block-color-companion)`,
                      stroke: P,
                      strokeWidth: 1.5,
                      radius: 3.5,
                    },
                  },
                ],
                ariaLabel: r.formatMessage(
                  {
                    id: `learningBlock.stormHydrograph.rainAria`,
                    defaultMessage: `Rainfall-intensity plot. Peak rainfall occurs at {hour, plural, one {# hour} other {# hours}}; the rainfall event is separate from river discharge and bankfull capacity.`,
                  },
                  { hour: 18 },
                ),
                showAxisLabels: !1,
                showCoordinateTooltip: !1,
              }),
              (0, A.jsx)(h, {
                className: `text-token-text-secondary text-xs font-semibold`,
                children: r.formatMessage(
                  {
                    id: `learningBlock.stormHydrograph.dischargeHeading`,
                    defaultMessage: `Discharge (relative) · peak {hour} h`,
                  },
                  { hour: i.peakHour },
                ),
              }),
              (0, A.jsx)(g, {
                canvasSize: { width: s, height: 148, padding: 0 },
                viewport: {
                  mode: `bounds`,
                  bounds: { xMin: -4, xMax: 100, yMin: 0, yMax: 118 },
                  equalScale: !1,
                  paddingUnits: 0,
                },
                polygons: [u],
                series: [
                  {
                    kind: `line-segment`,
                    from: { x: 0, y: 12 },
                    to: { x: 96, y: 12 },
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeWidth: 1.6,
                    strokeDasharray: `5 4`,
                  },
                  {
                    kind: `polyline`,
                    points: l,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 3,
                  },
                ],
                segments: [
                  {
                    from: { x: 18, y: 116 },
                    to: { x: 18, y: 96 },
                    kind: `guide`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 1.2,
                    strokeDasharray: `3 3`,
                  },
                  {
                    from: { x: i.peakHour, y: i.peakDischarge + 2 },
                    to: { x: i.peakHour, y: 96 },
                    kind: `guide`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 1.2,
                    strokeDasharray: `3 3`,
                  },
                  {
                    from: { x: 18, y: 99 },
                    to: { x: i.peakHour, y: 99 },
                    kind: `measurement`,
                    label: r.formatMessage(
                      {
                        id: `learningBlock.stormHydrograph.lagLabel`,
                        defaultMessage: `Lag {hours} h`,
                      },
                      { hours: i.lagHours },
                    ),
                    labelPlacement: `above`,
                    stroke: `var(--learning-block-accent)`,
                  },
                  {
                    from: { x: p - 5, y: m },
                    to: { x: p + 5, y: m },
                    kind: `guide`,
                    label: r.formatMessage({
                      id: `learningBlock.stormHydrograph.risingLimb`,
                      defaultMessage: `Rising limb`,
                    }),
                    labelPlacement: m > 42 && m < 74 ? `below` : `above`,
                    stroke: `transparent`,
                  },
                  {
                    from: { x: _ - 6, y: i.dischargeAt(_) },
                    to: { x: _ + 6, y: i.dischargeAt(_) },
                    kind: `guide`,
                    label: r.formatMessage({
                      id: `learningBlock.stormHydrograph.fallingLimb`,
                      defaultMessage: `Falling limb`,
                    }),
                    labelPlacement: `above`,
                    stroke: `transparent`,
                  },
                ],
                points: [
                  {
                    x: i.peakHour,
                    y: i.peakDischarge,
                    appearance: {
                      fill: `var(--learning-block-color-primary)`,
                      stroke: P,
                      strokeWidth: 1.6,
                      radius: 4,
                    },
                  },
                ],
                annotations: [
                  {
                    kind: `horizontalLineWithLabel`,
                    y: 62,
                    label: r.formatMessage({
                      id: `learningBlock.stormHydrograph.bankfull`,
                      defaultMessage: `Bankfull`,
                    }),
                    anchor: `left`,
                    line: `dashed`,
                    offsetPx: -7,
                  },
                  {
                    kind: `horizontalLineWithLabel`,
                    y: 12,
                    label: r.formatMessage({
                      id: `learningBlock.stormHydrograph.baseflow`,
                      defaultMessage: `Baseflow`,
                    }),
                    anchor: `center`,
                    line: `none`,
                    offsetPx: -9,
                  },
                ],
                ariaLabel: f,
                showCoordinateTooltip: !1,
              }),
              (0, A.jsx)(`div`, {
                className: `text-token-text-tertiary text-center text-xs`,
                children: r.formatMessage({
                  id: `learningBlock.stormHydrograph.timeAxis`,
                  defaultMessage: `Time (hours)`,
                }),
              }),
            ],
          }),
        });
      }),
      (I = ({ values: e, setValues: t }) => {
        let r = n(),
          i = C(e),
          a = u([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.stormHydrograph.permeable`,
                defaultMessage: `Permeable`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.stormHydrograph.saturated`,
                defaultMessage: `Saturated`,
              }),
            },
            {
              value: 2,
              label: r.formatMessage({
                id: `learningBlock.stormHydrograph.urban`,
                defaultMessage: `Urban`,
              }),
            },
          ]),
          o = u([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.stormHydrograph.light`,
                defaultMessage: `Light`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.stormHydrograph.moderate`,
                defaultMessage: `Moderate`,
              }),
            },
            {
              value: 2,
              label: r.formatMessage({
                id: `learningBlock.stormHydrograph.intense`,
                defaultMessage: `Intense`,
              }),
            },
          ]);
        return (0, A.jsx)(s, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.stormHydrograph.controlHelp`,
            defaultMessage: `Choose a catchment and rainfall intensity to compare the height, steepness, and timing of the discharge response.`,
          }),
          children: (0, A.jsx)(p, {
            inputs: [
              d(`catchment_condition`, { min: 0, max: 2, step: 1 }, i, t, {
                value: j.indexOf(i.catchment_condition),
                mapValue: (e) => j[Math.round(e)],
                variable: r.formatMessage({
                  id: `learningBlock.stormHydrograph.catchmentControl`,
                  defaultMessage: `Catchment`,
                }),
                variableFormat: `text`,
                options: a,
              }),
              d(`storm_intensity`, { min: 0, max: 2, step: 1 }, i, t, {
                value: M.indexOf(i.storm_intensity),
                mapValue: (e) => M[Math.round(e)],
                variable: r.formatMessage({
                  id: `learningBlock.stormHydrograph.intensityControl`,
                  defaultMessage: `Rainfall`,
                }),
                variableFormat: `text`,
                options: o,
              }),
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let t = n(),
          r = w(e),
          i =
            r.catchment_condition === `permeable-vegetated`
              ? t.formatMessage({
                  id: `learningBlock.stormHydrograph.permeableTakeaway`,
                  defaultMessage: `Infiltration and storage spread runoff`,
                })
              : r.catchment_condition === `saturated`
                ? t.formatMessage({
                    id: `learningBlock.stormHydrograph.saturatedTakeaway`,
                    defaultMessage: `Limited storage speeds runoff`,
                  })
                : t.formatMessage({
                    id: `learningBlock.stormHydrograph.urbanTakeaway`,
                    defaultMessage: `Impermeable surfaces speed runoff`,
                  });
        return (0, A.jsx)(c, {
          reserveLines: 1,
          children: (0, A.jsx)(o, {
            content: t.formatMessage(
              {
                id: `learningBlock.stormHydrograph.caption`,
                defaultMessage: `{catchment}: {lag} h lag, relative peak {peak}; {capacity} bankfull`,
              },
              {
                catchment: i,
                lag: r.lagHours,
                peak: Math.round(r.peakDischarge),
                capacity: r.exceedsBankfull
                  ? t.formatMessage({
                      id: `learningBlock.stormHydrograph.exceeding`,
                      defaultMessage: `exceeds`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.stormHydrograph.within`,
                      defaultMessage: `within`,
                    }),
              },
            ),
          }),
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-b434cc6ba22f.js.map
