import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { n as y, t as b } from "./type-894614f7a446.js";
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (b(),
      (x = [
        {
          region: `tundra`,
          points: [
            { x: -15, y: 8 },
            { x: -14, y: 20 },
            { x: -12, y: 36 },
            { x: -10, y: 62 },
            { x: -7, y: 105 },
            { x: -6, y: 116 },
            { x: -6, y: 18 },
            { x: -9, y: 6 },
          ],
        },
        {
          region: `boreal-forest`,
          points: [
            { x: -6, y: 22 },
            { x: -6, y: 118 },
            { x: -4, y: 148 },
            { x: -1, y: 182 },
            { x: 4, y: 215 },
            { x: 4, y: 72 },
            { x: 2, y: 48 },
            { x: -2, y: 32 },
          ],
        },
        {
          region: `temperate-grassland-desert`,
          points: [
            { x: -7, y: 3 },
            { x: -4, y: 5 },
            { x: 2, y: 12 },
            { x: 8, y: 26 },
            { x: 14, y: 42 },
            { x: 18, y: 52 },
            { x: 17, y: 8 },
            { x: 15, y: 2 },
          ],
        },
        {
          region: `woodland-shrubland`,
          points: [
            { x: -5, y: 16 },
            { x: -2, y: 28 },
            { x: 4, y: 48 },
            { x: 9, y: 72 },
            { x: 14, y: 96 },
            { x: 18, y: 118 },
            { x: 18, y: 54 },
            { x: 12, y: 42 },
            { x: 4, y: 25 },
          ],
        },
        {
          region: `temperate-seasonal-forest`,
          points: [
            { x: 1, y: 38 },
            { x: 4, y: 74 },
            { x: 4, y: 215 },
            { x: 8, y: 238 },
            { x: 13, y: 260 },
            { x: 18, y: 270 },
            { x: 18, y: 120 },
            { x: 12, y: 92 },
            { x: 6, y: 58 },
          ],
        },
        {
          region: `temperate-rainforest`,
          points: [
            { x: 4, y: 214 },
            { x: 6, y: 235 },
            { x: 10, y: 270 },
            { x: 14, y: 305 },
            { x: 18, y: 345 },
            { x: 18, y: 270 },
            { x: 13, y: 260 },
            { x: 8, y: 238 },
          ],
        },
        {
          region: `subtropical-desert`,
          points: [
            { x: 15, y: 0 },
            { x: 17, y: 12 },
            { x: 18, y: 52 },
            { x: 23, y: 64 },
            { x: 27, y: 82 },
            { x: 30, y: 100 },
            { x: 30, y: 0 },
          ],
        },
        {
          region: `tropical-seasonal-forest-savanna`,
          points: [
            { x: 18, y: 52 },
            { x: 18, y: 270 },
            { x: 21, y: 265 },
            { x: 25, y: 278 },
            { x: 29, y: 305 },
            { x: 30, y: 100 },
            { x: 27, y: 82 },
            { x: 23, y: 64 },
          ],
        },
        {
          region: `tropical-rainforest`,
          points: [
            { x: 18, y: 270 },
            { x: 18.5, y: 345 },
            { x: 20, y: 405 },
            { x: 22, y: 446 },
            { x: 24, y: 430 },
            { x: 26, y: 370 },
            { x: 28.5, y: 310 },
            { x: 25, y: 278 },
            { x: 21, y: 265 },
          ],
        },
      ]),
      (S = y.parameters.mean_annual_temperature_c),
      (C = y.parameters.annual_precipitation_cm),
      (w = {
        temperature: { min: S.min, max: S.max, step: 0.5 },
        precipitation: { min: C.min, max: C.max, step: 5 },
      }),
      (T = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e ?? t)) : r),
      (E = (e) => ({
        mean_annual_temperature_c: T(
          e.mean_annual_temperature_c,
          S.min,
          S.max,
          S.defaultValue,
        ),
        annual_precipitation_cm: T(
          e.annual_precipitation_cm,
          C.min,
          C.max,
          C.defaultValue,
        ),
      })),
      (D = (e, t) => {
        let n = !1;
        for (let r = 0, i = t.length - 1; r < t.length; ) {
          let a = t[r],
            o = t[i],
            s = (e.y - a.y) * (o.x - a.x) - (e.x - a.x) * (o.y - a.y);
          if (
            Math.abs(s) < 1e-7 &&
            e.x >= Math.min(a.x, o.x) &&
            e.x <= Math.max(a.x, o.x) &&
            e.y >= Math.min(a.y, o.y) &&
            e.y <= Math.max(a.y, o.y)
          )
            return !0;
          (a.y > e.y != o.y > e.y &&
            e.x < ((o.x - a.x) * (e.y - a.y)) / (o.y - a.y) + a.x &&
            (n = !n),
            (i = r),
            (r += 1));
        }
        return n;
      }),
      (O = (e) => {
        let t = E(e),
          n = { x: t.mean_annual_temperature_c, y: t.annual_precipitation_cm };
        for (let e = x.length - 1; e >= 0; --e) {
          let t = x[e];
          if (D(n, t.points)) return t.region;
        }
        return `outside-envelope`;
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      _(),
      k(),
      (A = i()),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = `var(--learning-block-accent)`),
      (N = {
        tundra: `var(--learning-block-color-companion)`,
        "boreal-forest": `var(--learning-block-color-secondary)`,
        "temperate-grassland-desert": `var(--learning-block-color-fourth)`,
        "woodland-shrubland": `var(--learning-block-color-third)`,
        "temperate-seasonal-forest": `var(--learning-block-color-secondary)`,
        "temperate-rainforest": `var(--learning-block-color-companion)`,
        "subtropical-desert": `var(--learning-block-color-fourth)`,
        "tropical-seasonal-forest-savanna": `var(--learning-block-color-third)`,
        "tropical-rainforest": `var(--learning-block-color-secondary)`,
      }),
      (P = {
        tundra: t({
          id: `learningBlock.biomeClimatograph.region.tundra`,
          defaultMessage: `Tundra`,
        }),
        "boreal-forest": t({
          id: `learningBlock.biomeClimatograph.region.boreal`,
          defaultMessage: `Boreal forest`,
        }),
        "temperate-grassland-desert": t({
          id: `learningBlock.biomeClimatograph.region.grassland`,
          defaultMessage: `Temperate grassland/desert`,
        }),
        "woodland-shrubland": t({
          id: `learningBlock.biomeClimatograph.region.woodland`,
          defaultMessage: `Woodland/shrubland`,
        }),
        "temperate-seasonal-forest": t({
          id: `learningBlock.biomeClimatograph.region.temperateSeasonal`,
          defaultMessage: `Temperate seasonal forest`,
        }),
        "temperate-rainforest": t({
          id: `learningBlock.biomeClimatograph.region.temperateRain`,
          defaultMessage: `Temperate rainforest`,
        }),
        "subtropical-desert": t({
          id: `learningBlock.biomeClimatograph.region.desert`,
          defaultMessage: `Subtropical desert`,
        }),
        "tropical-seasonal-forest-savanna": t({
          id: `learningBlock.biomeClimatograph.region.savanna`,
          defaultMessage: `Tropical seasonal forest/savanna`,
        }),
        "tropical-rainforest": t({
          id: `learningBlock.biomeClimatograph.region.tropicalRain`,
          defaultMessage: `Tropical rainforest`,
        }),
        "outside-envelope": t({
          id: `learningBlock.biomeClimatograph.region.outside`,
          defaultMessage: `outside the shown climate envelopes`,
        }),
      }),
      (F = {
        tundra: P.tundra,
        "boreal-forest": t({
          id: `learningBlock.biomeClimatograph.short.boreal`,
          defaultMessage: `Boreal`,
        }),
        "temperate-grassland-desert": t({
          id: `learningBlock.biomeClimatograph.short.grassland`,
          defaultMessage: `Grass./desert`,
        }),
        "woodland-shrubland": t({
          id: `learningBlock.biomeClimatograph.short.woodland`,
          defaultMessage: `Wood./shrub.`,
        }),
        "temperate-seasonal-forest": t({
          id: `learningBlock.biomeClimatograph.short.temperateSeasonal`,
          defaultMessage: `Temp. forest`,
        }),
        "temperate-rainforest": t({
          id: `learningBlock.biomeClimatograph.short.temperateRain`,
          defaultMessage: `Temp. rain`,
        }),
        "subtropical-desert": t({
          id: `learningBlock.biomeClimatograph.short.desert`,
          defaultMessage: `Subtrop. des.`,
        }),
        "tropical-seasonal-forest-savanna": t({
          id: `learningBlock.biomeClimatograph.short.savanna`,
          defaultMessage: `Trop. seas./sav.`,
        }),
        "tropical-rainforest": t({
          id: `learningBlock.biomeClimatograph.short.tropicalRain`,
          defaultMessage: `Trop. rain`,
        }),
      }),
      (I = (e, t) => e.formatMessage(P[t])),
      (L = [
        { region: `tundra`, x: -10, y: 45 },
        { region: `boreal-forest`, x: -1, y: 105 },
        { region: `temperate-grassland-desert`, x: 9, y: 18 },
        { region: `woodland-shrubland`, x: 13, y: 76 },
        { region: `temperate-seasonal-forest`, x: 11, y: 160 },
        { region: `temperate-rainforest`, x: 13, y: 285 },
        { region: `subtropical-desert`, x: 27, y: 42 },
        { region: `tropical-seasonal-forest-savanna`, x: 25, y: 185 },
        { region: `tropical-rainforest`, x: 23, y: 355 },
      ]),
      (R = (e, t, n) => ({
        from: { x: e - 0.05, y: t },
        to: { x: e + 0.05, y: t },
        kind: `guide`,
        label: n,
        labelStyle: `foreground_text`,
        labelPlacement: `above`,
        labelOffsetPx: 0,
        stroke: `transparent`,
        strokeWidth: 0,
      })),
      (z = ({ values: e }) => {
        let t = r(),
          n = E(e),
          i = O(n),
          a = t.formatNumber(n.mean_annual_temperature_c, {
            maximumFractionDigits: 1,
          }),
          o = t.formatNumber(n.annual_precipitation_cm, {
            maximumFractionDigits: 1,
          });
        return (0, A.jsx)(u, {
          reserveLines: 2,
          children: (0, A.jsx)(c, {
            content:
              i === `outside-envelope`
                ? t.formatMessage(
                    {
                      id: `learningBlock.biomeClimatograph.caption.outside`,
                      defaultMessage: `Outside the shown envelopes at {temperature} °C and {precipitation} cm/year`,
                    },
                    { temperature: a, precipitation: o },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.biomeClimatograph.caption`,
                      defaultMessage: `Likely {biome} at {temperature} °C and {precipitation} cm/year`,
                    },
                    { biome: I(t, i), temperature: a, precipitation: o },
                  ),
          }),
        });
      }),
      (B = ({ values: e, setValues: t }) => {
        let n = r(),
          i = E(e),
          o = f(n),
          s = (e) =>
            t(
              (t) => E({ ...t, ...e }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, A.jsx)(l, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.biomeClimatograph.controls.description`,
            defaultMessage: `Change mean annual temperature or annual precipitation to move the climate point across the biome envelopes.`,
          }),
          children: (0, A.jsx)(m, {
            inputs: [
              {
                variable: n.formatMessage({
                  id: `learningBlock.biomeClimatograph.control.temperature`,
                  defaultMessage: `Mean annual temp.`,
                }),
                unit: `°C`,
                min: w.temperature.min,
                max: w.temperature.max,
                step: w.temperature.step,
                value: i.mean_annual_temperature_c,
                ...o,
                onChange: (e) => s({ mean_annual_temperature_c: e }),
              },
              {
                variable: n.formatMessage({
                  id: `learningBlock.biomeClimatograph.control.precipitation`,
                  defaultMessage: `Annual precipitation`,
                }),
                unit: `cm`,
                min: w.precipitation.min,
                max: w.precipitation.max,
                step: w.precipitation.step,
                value: i.annual_precipitation_cm,
                ...o,
                onChange: (e) => s({ annual_precipitation_cm: e }),
              },
            ],
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = E(e),
          a = t === `thumbnail`,
          o = O(i);
        return (0, A.jsx)(g, {
          ...v(t),
          wideLayoutWidth: `580px`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -17, xMax: 32, yMin: 0, yMax: 500 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          polygons: x.map(({ region: e, points: t }) => ({
            points: t,
            fill: N[e],
            opacity: o === e ? 0.58 : 0.34,
            stroke: j,
            strokeWidth: 2,
          })),
          legend: !a,
          legendAreas: a
            ? void 0
            : x.map(({ region: e }, t) => ({
                label: `${n.formatNumber(t + 1)} ${n.formatMessage(F[e])}`,
                stroke: N[e],
                fill: N[e],
                fillOpacity: 0.58,
                active: o === e,
              })),
          segments: [
            ...(a
              ? []
              : L.map(({ x: e, y: t }, r) =>
                  R(e, t, n.formatNumber(r + 1, { maximumFractionDigits: 0 })),
                )),
            {
              from: { x: -15, y: i.annual_precipitation_cm },
              to: {
                x: i.mean_annual_temperature_c,
                y: i.annual_precipitation_cm,
              },
              kind: `guide`,
              stroke: M,
              strokeWidth: a ? 1.3 : 1.6,
              strokeDasharray: `4 4`,
              opacity: 0.9,
            },
            {
              from: { x: i.mean_annual_temperature_c, y: 0 },
              to: {
                x: i.mean_annual_temperature_c,
                y: i.annual_precipitation_cm,
              },
              kind: `guide`,
              stroke: M,
              strokeWidth: a ? 1.3 : 1.6,
              strokeDasharray: `4 4`,
              opacity: 0.9,
            },
          ],
          points: [
            {
              x: i.mean_annual_temperature_c,
              y: i.annual_precipitation_cm,
              appearance: {
                fill: M,
                stroke: j,
                strokeWidth: 2,
                radius: a ? 4 : 5,
              },
            },
          ],
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.biomeClimatograph.visualization.description`,
              defaultMessage: `Biome climatograph with mean annual temperature on the horizontal axis and annual precipitation on the vertical axis. The selected climate is {temperature} degrees Celsius and {precipitation} centimeters per year, {biome}.`,
            },
            {
              temperature: n.formatNumber(i.mean_annual_temperature_c, {
                maximumFractionDigits: 1,
              }),
              precipitation: n.formatNumber(i.annual_precipitation_cm, {
                maximumFractionDigits: 1,
              }),
              biome:
                o === `outside-envelope`
                  ? I(n, o)
                  : n.formatMessage(
                      {
                        id: `learningBlock.biomeClimatograph.visualization.inBiome`,
                        defaultMessage: `in the broad {biome} envelope`,
                      },
                      { biome: I(n, o) },
                    ),
            },
          ),
          xAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.biomeClimatograph.axis.temperature`,
                defaultMessage: `Mean temp. (°C)`,
              }),
          annotations: a
            ? void 0
            : [
                {
                  kind: `frameLabel`,
                  anchor: `left-center`,
                  offsetPx: 14,
                  rotation: -90,
                  label: n.formatMessage({
                    id: `learningBlock.biomeClimatograph.axis.precipitation`,
                    defaultMessage: `Precip. (cm/yr)`,
                  }),
                },
              ],
          showCoordinateTooltip: !1,
          presentationMode: t,
        });
      }));
  }))();
}
H();
export {
  z as BiomeClimatographCaption,
  B as BiomeClimatographControls,
  V as BiomeClimatographVisualization,
};
//# sourceMappingURL=visualization-49e84d1faa00.js.map
