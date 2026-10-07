import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as m,
  t as h,
} from "./use-learning-block-wide-layout-e19667543b03.js";
var g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((g = [
      { altitudeKm: 0, temperatureC: 15 },
      { altitudeKm: 12, temperatureC: -56 },
      { altitudeKm: 50, temperatureC: -2 },
      { altitudeKm: 85, temperatureC: -92 },
      { altitudeKm: 120, temperatureC: 50 },
      { altitudeKm: 150, temperatureC: 150 },
    ]),
      (_ = [
        { name: `tropopause`, altitudeKm: 12 },
        { name: `stratopause`, altitudeKm: 50 },
        { name: `mesopause`, altitudeKm: 85 },
      ]),
      (v = (e) => (Number.isFinite(e) ? Math.min(150, Math.max(0, e)) : 32)),
      (y = (e) => {
        let t = v(e),
          n = g.findIndex((e) => e.altitudeKm >= t);
        if (n <= 0) return g[0].temperatureC;
        let r = g[n - 1],
          i = g[n],
          a = (t - r.altitudeKm) / (i.altitudeKm - r.altitudeKm),
          o = a * a * (3 - 2 * a);
        return r.temperatureC + o * (i.temperatureC - r.temperatureC);
      }),
      (b = Array.from({ length: 151 }, (e, t) => ({
        altitudeKm: t,
        temperatureC: y(t),
      }))),
      (x = (e) => {
        let t = v(e.altitudeKm),
          n =
            t < 12
              ? `troposphere`
              : t < 50
                ? `stratosphere`
                : t < 85
                  ? `mesosphere`
                  : `thermosphere`,
          r = _.reduce((e, n) =>
            Math.abs(n.altitudeKm - t) < Math.abs(e.altitudeKm - t) ? n : e,
          );
        return {
          altitudeKm: t,
          layer: n,
          temperatureC: y(t),
          trend:
            n === `troposphere` || n === `mesosphere`
              ? `decreases`
              : `increases`,
          nearestBoundary: r.name,
          nearestBoundaryKm: r.altitudeKm,
          distanceToBoundaryKm: Math.abs(r.altitudeKm - t),
        };
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (n(),
      a(),
      u(),
      f(),
      h(),
      S(),
      (C = i()),
      (w = -112),
      (T = 168),
      (E = t({
        troposphere: {
          id: `learningBlock.atmosphericLayers.layerTroposphere`,
          defaultMessage: `Troposphere`,
        },
        stratosphere: {
          id: `learningBlock.atmosphericLayers.layerStratosphere`,
          defaultMessage: `Stratosphere`,
        },
        mesosphere: {
          id: `learningBlock.atmosphericLayers.layerMesosphere`,
          defaultMessage: `Mesosphere`,
        },
        thermosphere: {
          id: `learningBlock.atmosphericLayers.layerThermosphere`,
          defaultMessage: `Thermosphere`,
        },
      })),
      (D = t({
        tropopause: {
          id: `learningBlock.atmosphericLayers.boundaryTropopause`,
          defaultMessage: `Tropopause`,
        },
        stratopause: {
          id: `learningBlock.atmosphericLayers.boundaryStratopause`,
          defaultMessage: `Stratopause`,
        },
        mesopause: {
          id: `learningBlock.atmosphericLayers.boundaryMesopause`,
          defaultMessage: `Mesopause`,
        },
      })),
      (O = t({
        increases: {
          id: `learningBlock.atmosphericLayers.trendIncreases`,
          defaultMessage: `increases`,
        },
        decreases: {
          id: `learningBlock.atmosphericLayers.trendDecreases`,
          defaultMessage: `decreases`,
        },
      })),
      (k = b.map((e) => ({ x: e.temperatureC, y: e.altitudeKm }))),
      (A = (e, t, n, r) => ({
        kind: `highlight`,
        points: [
          { x: w, y: e },
          { x: T, y: e },
          { x: T, y: t },
          { x: w, y: t },
        ],
        fill: n,
        opacity: r,
        stroke: `none`,
      })),
      (j = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = x(e),
          a = t === `thumbnail`,
          { isWideLayout: o, visualizationRef: s } = m({ disabled: a }),
          c = n.formatMessage(E[i.layer]),
          l = n.formatMessage(D[i.nearestBoundary]),
          u = n.formatMessage(O[i.trend]),
          d =
            i.layer === `troposphere`
              ? [0, 12]
              : i.layer === `stratosphere`
                ? [12, 50]
                : i.layer === `mesosphere`
                  ? [50, 85]
                  : [85, 150],
          f = Math.max(d[0], Math.min(i.altitudeKm, d[1] - 14)),
          h = Math.min(d[1], f + 14),
          g = {
            presentationMode: t,
            canvasSize:
              !a && !o ? { width: 320, height: 305, padding: 0 } : void 0,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: w, xMax: T, yMin: 0, yMax: 150 },
              paddingUnits: 0,
              equalScale: !1,
            },
            xAxisLabel: n.formatMessage({
              id: `learningBlock.atmosphericLayers.temperatureAxis`,
              defaultMessage: `Temperature (°C)`,
            }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.atmosphericLayers.altitudeAxis`,
                  defaultMessage: `Altitude (km) ↑`,
                }),
            yAxisLabelFormat: `text`,
            showCoordinateTooltip: !1,
            formatCoordinateValue: (e) =>
              n.formatNumber(e, { maximumFractionDigits: 0 }),
            polygons: [
              A(0, 12, `var(--learning-block-color-secondary)`, 0.1),
              A(12, 50, `var(--learning-block-color-companion)`, 0.1),
              A(50, 85, `var(--learning-block-color-third)`, 0.1),
              A(85, 150, `var(--learning-block-color-fourth)`, 0.08),
              A(d[0], d[1], `var(--learning-block-accent-surface)`, 0.34),
            ],
            series: [
              {
                kind: `polyline`,
                points: k,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: a ? 5 : 3.2,
              },
            ],
            segments: a
              ? []
              : [
                  {
                    from: { x: y(f), y: f },
                    to: { x: y(h), y: h },
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 3,
                    endMarker: `arrow`,
                  },
                ],
            points: [
              {
                x: i.temperatureC,
                y: i.altitudeKm,
                active: !0,
                appearance: {
                  fill: `var(--learning-block-accent)`,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 2,
                  radius: a ? 7 : 5,
                },
              },
            ],
            annotations: [
              {
                kind: `horizontalLineWithLabel`,
                y: 12,
                line: `dashed`,
                label: a
                  ? ``
                  : n.formatMessage({
                      id: `learningBlock.atmosphericLayers.tropopauseLabel`,
                      defaultMessage: `Tropopause ≈12`,
                    }),
                offsetPx: -9,
                labelStyle: `background_text`,
              },
              {
                kind: `horizontalLineWithLabel`,
                y: 50,
                line: `dashed`,
                label: a
                  ? ``
                  : n.formatMessage({
                      id: `learningBlock.atmosphericLayers.stratopauseLabel`,
                      defaultMessage: `Stratopause ≈50`,
                    }),
                offsetPx: -9,
                labelStyle: `background_text`,
              },
              {
                kind: `horizontalLineWithLabel`,
                y: 85,
                line: `dashed`,
                label: a
                  ? ``
                  : n.formatMessage({
                      id: `learningBlock.atmosphericLayers.mesopauseLabel`,
                      defaultMessage: `Mesopause ≈85 · coldest`,
                    }),
                offsetPx: -9,
                labelStyle: `background_text`,
              },
              ...(a
                ? []
                : [
                    {
                      kind: `horizontalLineWithLabel`,
                      y: 4,
                      line: `none`,
                      label: n.formatMessage({
                        id: `learningBlock.atmosphericLayers.troposphereLabel`,
                        defaultMessage: `Troposphere`,
                      }),
                      offsetPx: 2,
                      labelStyle: `foreground_text`,
                    },
                    {
                      kind: `horizontalLineWithLabel`,
                      y: 29,
                      line: `none`,
                      label: n.formatMessage({
                        id: `learningBlock.atmosphericLayers.stratosphereLabel`,
                        defaultMessage: `Stratosphere`,
                      }),
                      offsetPx: 0,
                      labelStyle: `foreground_text`,
                    },
                    {
                      kind: `horizontalLineWithLabel`,
                      y: 67,
                      line: `none`,
                      label: n.formatMessage({
                        id: `learningBlock.atmosphericLayers.mesosphereLabel`,
                        defaultMessage: `Mesosphere`,
                      }),
                      offsetPx: 0,
                      labelStyle: `foreground_text`,
                    },
                    {
                      kind: `horizontalLineWithLabel`,
                      y: 120,
                      line: `none`,
                      label: n.formatMessage({
                        id: `learningBlock.atmosphericLayers.thermosphereLabel`,
                        defaultMessage: `Thermosphere`,
                      }),
                      anchor: `left`,
                      offsetPx: 0,
                      labelStyle: `foreground_text`,
                    },
                  ]),
            ],
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.atmosphericLayers.visualAria`,
                defaultMessage: `Atmospheric temperature profile. At {altitudeCount, plural, one {{altitude} kilometer} other {{altitude} kilometers}}, the selected point is in the {layer}; temperature generally {trend} with further ascent. The nearest boundary is the {boundary} near {boundaryAltitudeCount, plural, one {{boundaryAltitude} kilometer} other {{boundaryAltitude} kilometers}}.`,
              },
              {
                altitude: n.formatNumber(i.altitudeKm),
                altitudeCount: i.altitudeKm,
                layer: c,
                trend: u,
                boundary: l,
                boundaryAltitude: n.formatNumber(i.nearestBoundaryKm),
                boundaryAltitudeCount: i.nearestBoundaryKm,
              },
            ),
          };
        return a
          ? (0, C.jsxs)(`div`, {
              className: `text-token-text-primary relative h-full w-full`,
              children: [
                (0, C.jsx)(p, { ...g }),
                (0, C.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `pointer-events-none absolute top-1 left-1 text-lg leading-none`,
                  children: `🌍`,
                }),
              ],
            })
          : (0, C.jsx)(`div`, {
              ref: s,
              className: `text-token-text-primary w-full`,
              "data-learning-block-wide-width": `full`,
              children: (0, C.jsx)(p, { ...g }),
            });
      }),
      (M = ({ values: e, setValues: t }) => {
        let n = r(),
          i = x(e),
          a = n.formatMessage(E[i.layer]),
          o = n.formatMessage(O[i.trend]);
        return (0, C.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.atmosphericLayers.controlHelp`,
            defaultMessage: `Change altitude to identify the atmospheric layer, nearest transition boundary, and whether temperature generally rises or falls with further ascent.`,
          }),
          children: (0, C.jsx)(d, {
            inputs: [
              l(
                `altitudeKm`,
                {
                  variable: n.formatMessage({
                    id: `learningBlock.atmosphericLayers.altitudeControl`,
                    defaultMessage: `Altitude`,
                  }),
                  unit: `km`,
                  min: 0,
                  max: 150,
                  step: 1,
                },
                e,
                t,
                {
                  value: i.altitudeKm,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.atmosphericLayers.altitudeAria`,
                    defaultMessage: `Selected altitude in kilometers`,
                  }),
                  ariaValueText: n.formatMessage(
                    {
                      id: `learningBlock.atmosphericLayers.altitudeValueAria`,
                      defaultMessage: `{altitudeCount, plural, one {{altitude} kilometer} other {{altitude} kilometers}}, {layer}, temperature {trend} upward`,
                    },
                    {
                      altitude: n.formatNumber(i.altitudeKm),
                      altitudeCount: i.altitudeKm,
                      layer: a,
                      trend: o,
                    },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = r(),
          n = x(e),
          i = {
            troposphere: t.formatMessage({
              id: `learningBlock.atmosphericLayers.captionTroposphere`,
              defaultMessage: `Troposphere: weather and most clouds`,
            }),
            stratosphere: t.formatMessage({
              id: `learningBlock.atmosphericLayers.captionStratosphere`,
              defaultMessage: `Stratosphere: ozone absorbs ultraviolet light`,
            }),
            mesosphere: t.formatMessage({
              id: `learningBlock.atmosphericLayers.captionMesosphere`,
              defaultMessage: `Mesosphere: most meteors burn up`,
            }),
            thermosphere: t.formatMessage({
              id: `learningBlock.atmosphericLayers.captionThermosphere`,
              defaultMessage: `Thermosphere: solar radiation absorbed; auroras, thin air`,
            }),
          }[n.layer],
          a =
            n.trend === `increases`
              ? t.formatMessage({
                  id: `learningBlock.atmosphericLayers.captionRises`,
                  defaultMessage: `rises`,
                })
              : t.formatMessage({
                  id: `learningBlock.atmosphericLayers.captionFalls`,
                  defaultMessage: `falls`,
                }),
          s = t.formatMessage(D[n.nearestBoundary]);
        return (0, C.jsxs)(c, {
          children: [
            (0, C.jsx)(o, { variant: `title`, children: i }),
            (0, C.jsx)(o, {
              children: t.formatMessage(
                {
                  id: `learningBlock.atmosphericLayers.captionDetail`,
                  defaultMessage: `At {altitude} km, temperature {direction} with ascent; nearest: {boundary} ≈{boundaryAltitude} km`,
                },
                {
                  altitude: t.formatNumber(n.altitudeKm),
                  direction: a,
                  boundary: s,
                  boundaryAltitude: t.formatNumber(n.nearestBoundaryKm),
                },
              ),
            }),
          ],
        });
      }));
  }))();
}
P();
export {
  N as AtmosphericLayersCaption,
  M as AtmosphericLayersControls,
  j as AtmosphericLayersVisualization,
};
//# sourceMappingURL=visualization-812ba41256fe.js.map
