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
import { i as d, o as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as b,
  t as x,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as S,
  c as C,
  i as w,
  l as T,
  n as E,
  o as D,
  r as O,
  t as k,
} from "./model-d08d16b0a6e8.js";
var A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      s(),
      m(),
      g(),
      d(),
      v(),
      b(),
      D(),
      (A = i()),
      (j = {
        sand: `var(--learning-block-color-secondary)`,
        loam: `var(--learning-block-color-primary)`,
        clay: `var(--learning-block-color-companion)`,
      }),
      (M = { sand: `6 4`, loam: void 0, clay: `2 3` }),
      (N = h([
        { value: 0, label: `Sand` },
        { value: 1, label: `Loam` },
        { value: 2, label: `Clay` },
      ])),
      (P = `color-mix(in srgb, var(--text-secondary) 68%, transparent)`),
      (F = 3.68),
      (I = 2.65),
      (L = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: 0,
        })),
      (R = ({ values: e, setValues: n }) => {
        let i = r(),
          o = C(e),
          s = E.indexOf(o.soil_texture),
          c = p(i),
          u = N.map((e, t) => ({
            ...e,
            label:
              t === 0
                ? i.formatMessage({
                    id: `learningBlock.soilTextureAndWaterRetention.texture.sand`,
                    defaultMessage: `Sand`,
                  })
                : t === 1
                  ? i.formatMessage({
                      id: `learningBlock.soilTextureAndWaterRetention.texture.loam`,
                      defaultMessage: `Loam`,
                    })
                  : i.formatMessage({
                      id: `learningBlock.soilTextureAndWaterRetention.texture.clay`,
                      defaultMessage: `Clay`,
                    }),
          }));
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.soilTextureAndWaterRetention.controls.description`,
            defaultMessage: `Select a soil texture to emphasize its retention curve, then change suction to compare how much water each texture holds as extraction becomes harder.`,
          }),
          children: (0, A.jsx)(_, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.soilTextureAndWaterRetention.controls.texture`,
                  defaultMessage: `Texture`,
                }),
                variableFormat: `text`,
                min: 0,
                max: 2,
                step: 1,
                value: s,
                options: u,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.soilTextureAndWaterRetention.controls.textureAria`,
                  defaultMessage: `Emphasized soil texture`,
                }),
                onChange: (e) => {
                  let t = E[Math.round(e)];
                  t &&
                    n(
                      { ...o, soil_texture: t },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.soilTextureAndWaterRetention.controls.suction`,
                  defaultMessage: `Suction`,
                }),
                variableFormat: `text`,
                unit: i.formatMessage({
                  id: `learningBlock.soilTextureAndWaterRetention.controls.suctionUnit`,
                  defaultMessage: `log₁₀ kPa`,
                }),
                min: O.min,
                max: O.max,
                step: O.step,
                value: o.suctionLog10,
                ...c,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.soilTextureAndWaterRetention.controls.suctionAria`,
                  defaultMessage: `Soil suction on a logarithmic scale`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.soilTextureAndWaterRetention.controls.suctionValue`,
                    defaultMessage: `{suction, plural, one {# kilopascal} other {# kilopascals}}`,
                  },
                  { suction: Math.round(10 ** o.suctionLog10) },
                ),
                onChange: (e) => {
                  n(
                    { ...o, suctionLog10: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let t = r(),
          n = S(e),
          i = Math.round(n.fieldCapacity),
          a = Math.round(n.wiltingPoint),
          o = i - a,
          s =
            n.soil_texture === `sand`
              ? t.formatMessage({
                  id: `learningBlock.soilTextureAndWaterRetention.caption.sand`,
                  defaultMessage: `Sand`,
                })
              : n.soil_texture === `loam`
                ? t.formatMessage({
                    id: `learningBlock.soilTextureAndWaterRetention.caption.loam`,
                    defaultMessage: `Loam`,
                  })
                : t.formatMessage({
                    id: `learningBlock.soilTextureAndWaterRetention.caption.clay`,
                    defaultMessage: `Clay`,
                  });
        return (0, A.jsx)(u, {
          children: (0, A.jsx)(c, {
            content: t.formatMessage(
              {
                id: `learningBlock.soilTextureAndWaterRetention.caption`,
                defaultMessage: `{texture}: {fieldCapacity} at field capacity − {wiltingPoint} at wilting = {available} available; {suction} kPa → {current} retained`,
              },
              {
                texture: s,
                fieldCapacity: L(t, i),
                wiltingPoint: L(t, a),
                available: L(t, o),
                suction: t.formatNumber(Math.round(n.suctionKpa)),
                current: L(t, Math.round(n.current)),
              },
            ),
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = i.soil_texture,
          s = j[o],
          c = (e) =>
            Array.from({ length: 81 }, (t, n) => {
              let r = n / 20;
              return { x: r, y: T(e, 10 ** r) };
            }),
          l = [
            {
              kind: `highlight`,
              points: [
                { x: 1, y: 0 },
                { x: k, y: 0 },
                { x: k, y: 54 },
                { x: 1, y: 54 },
              ],
              fill: `var(--learning-block-accent-surface)`,
              opacity: a ? 0.85 : 0.6,
              stroke: `transparent`,
            },
          ],
          u = [
            {
              from: { x: k, y: 0 },
              to: { x: k, y: 52 },
              kind: `guide`,
              stroke: P,
              strokeWidth: a ? 1.8 : 1.1,
              strokeDasharray: `4 4`,
            },
            {
              from: { x: w, y: 0 },
              to: { x: w, y: 52 },
              kind: `guide`,
              stroke: P,
              strokeWidth: a ? 1.8 : 1.1,
              strokeDasharray: `4 4`,
            },
            {
              from: { x: i.suctionLog10, y: 0 },
              to: { x: i.suctionLog10, y: 52 },
              kind: `guide`,
              stroke: s,
              strokeWidth: a ? 2.4 : 1.8,
              opacity: 0.9,
            },
            {
              from: { x: k, y: i.fieldCapacity },
              to: { x: F, y: i.fieldCapacity },
              kind: `guide`,
              stroke: s,
              strokeWidth: a ? 1.5 : 1,
              strokeDasharray: `3 3`,
              opacity: 0.82,
            },
            {
              from: { x: w, y: i.wiltingPoint },
              to: { x: F, y: i.wiltingPoint },
              kind: `guide`,
              stroke: s,
              strokeWidth: a ? 1.5 : 1,
              strokeDasharray: `3 3`,
              opacity: 0.82,
            },
            {
              from: { x: F, y: i.wiltingPoint },
              to: { x: F, y: i.fieldCapacity },
              kind: `measurement`,
              stroke: s,
              strokeWidth: a ? 3 : 2.2,
              ...(a
                ? {}
                : {
                    label: n.formatMessage({
                      id: `learningBlock.soilTextureAndWaterRetention.visual.available`,
                      defaultMessage: `PAW`,
                    }),
                    labelPlacement: `left`,
                    labelOffsetPx: 7,
                  }),
            },
          ];
        a ||
          u.push(
            {
              from: { x: k, y: 45 },
              to: { x: k, y: 45 },
              stroke: `transparent`,
              strokeWidth: 0,
              label: n.formatMessage({
                id: `learningBlock.soilTextureAndWaterRetention.visual.fieldCapacity`,
                defaultMessage: `FC`,
              }),
              labelPlacement: `left`,
              labelOffsetPx: 4,
            },
            {
              from: { x: w, y: 45 },
              to: { x: w, y: 45 },
              stroke: `transparent`,
              strokeWidth: 0,
              label: n.formatMessage({
                id: `learningBlock.soilTextureAndWaterRetention.visual.wiltingPoint`,
                defaultMessage: `PWP`,
              }),
              labelPlacement: `right`,
              labelOffsetPx: 4,
            },
          );
        let d = {
            sand: n.formatMessage({
              id: `learningBlock.soilTextureAndWaterRetention.legend.sand`,
              defaultMessage: `Sand`,
            }),
            loam: n.formatMessage({
              id: `learningBlock.soilTextureAndWaterRetention.legend.loam`,
              defaultMessage: `Loam`,
            }),
            clay: n.formatMessage({
              id: `learningBlock.soilTextureAndWaterRetention.legend.clay`,
              defaultMessage: `Clay`,
            }),
          },
          p = [
            ...u,
            ...E.map((e) => ({
              from: { x: I, y: T(e, 10 ** I) },
              to: { x: I, y: T(e, 10 ** I) },
              stroke: `transparent`,
              strokeWidth: 0,
              label: d[e],
              labelPlacement: `left`,
              labelOffsetPx: 5,
            })),
          ],
          m = (e) =>
            (0, A.jsx)(y, {
              ...x(t),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 4.12, yMin: 0, yMax: 54 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: E.map((e) => ({
                id: e,
                kind: `polyline`,
                points: c(e),
                stroke: j[e],
                strokeWidth: e === o ? 2.8 : 2,
                strokeDasharray: M[e],
                opacity: e === o ? 1 : 0.78,
              })),
              polygons: l,
              segments: e ? p : u,
              points: E.map((e) => ({
                x: i.suctionLog10,
                y: T(e, i.suctionKpa),
                appearance: {
                  fill: j[e],
                  stroke: `var(--bg-primary)`,
                  strokeWidth: e === o ? 1.5 : 1.1,
                  radius: e === o ? 4.5 : 3.5,
                },
              })),
              legend:
                a || e
                  ? void 0
                  : E.map((e) => ({
                      label: d[e],
                      stroke: j[e],
                      strokeDasharray: M[e],
                      active: e === o,
                    })),
              ariaLabel: n.formatMessage(
                {
                  id: `learningBlock.soilTextureAndWaterRetention.visual.aria`,
                  defaultMessage: `Soil-water-retention graph. At {suctionCount, plural, one {{suction} kilopascal} other {{suction} kilopascals}}, sand holds {sand}, loam holds {loam}, and clay holds {clay} water by volume. {texture} has {available} plant-available water between field capacity and permanent wilting point; water beyond the wilting point is not available to plants.`,
                },
                {
                  suctionCount: f(Math.round(i.suctionKpa), {
                    maximumFractionDigits: 3,
                  }),
                  suction: n.formatNumber(Math.round(i.suctionKpa)),
                  sand: L(n, Math.round(T(`sand`, i.suctionKpa))),
                  loam: L(n, Math.round(T(`loam`, i.suctionKpa))),
                  clay: L(n, Math.round(T(`clay`, i.suctionKpa))),
                  texture: d[o],
                  available: L(n, Math.round(i.plantAvailable)),
                },
              ),
              showCoordinateTooltip: !1,
              formatCoordinateValue: (e) =>
                n.formatNumber(e, { maximumFractionDigits: 1 }),
              seriesStrokeWidthScale: a ? 1.55 : 1,
              xAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.soilTextureAndWaterRetention.visual.xAxis`,
                    defaultMessage: `Suction (log₁₀ kPa) → harder`,
                  }),
              yAxisLabel: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.soilTextureAndWaterRetention.visual.yAxis`,
                    defaultMessage: `Vol. water (%)`,
                  }),
            });
        return a
          ? (0, A.jsxs)(`div`, {
              className: `text-token-text-primary flex h-full w-full flex-col gap-0.5`,
              children: [
                (0, A.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `text-center text-xs font-semibold`,
                  children: n.formatMessage({
                    id: `learningBlock.soilTextureAndWaterRetention.thumbnail.thresholds`,
                    defaultMessage: `FC · PWP`,
                  }),
                }),
                (0, A.jsx)(`div`, {
                  className: `min-h-0 w-full flex-1`,
                  children: m(!1),
                }),
              ],
            })
          : (0, A.jsxs)(`div`, {
              "data-learning-block-time-loop": !0,
              className: `w-full`,
              children: [
                (0, A.jsx)(`div`, {
                  className: `w-full md:hidden`,
                  children: m(!0),
                }),
                (0, A.jsx)(`div`, {
                  className: `hidden w-full md:block`,
                  children: m(!1),
                }),
              ],
            });
      }));
  }))();
}
V();
export {
  z as SoilTextureAndWaterRetentionCaption,
  R as SoilTextureAndWaterRetentionControls,
  B as SoilTextureAndWaterRetentionVisualization,
};
//# sourceMappingURL=visualization-f1e0c7a8d108.js.map
