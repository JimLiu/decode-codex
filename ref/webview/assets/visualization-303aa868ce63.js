import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, r as b, t as x } from "./button-a9047f567576.js";
var S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((S = (e, t, n) => Math.min(n, Math.max(t, e))),
      (C = (e) => 14 + 0.55 * e + 0.003 * e ** 2),
      (w = (e) => C(e) + 18),
      (T = (e) => ({
        crystallization_method:
          e.crystallization_method === `evaporation`
            ? `evaporation`
            : `cooling`,
        progress: Number.isFinite(e.progress)
          ? S(e.progress ?? 30, 0, 100)
          : 30,
        seeded: e.seeded === !0,
      })),
      (E = (e) => {
        let t = T(e),
          n = t.progress / 100,
          r = t.crystallization_method === `cooling`,
          i = r ? 80 - 60 * n : 55,
          a = r ? 70 : 45 + 50 * n,
          o = C(i),
          s = w(i),
          c = Math.max(0, a - o),
          l =
            a < o - 0.75
              ? `undersaturated`
              : a <= o + 0.75
                ? `saturated`
                : a < s
                  ? `metastable`
                  : `labile`,
          u = t.seeded && l === `metastable`;
        return {
          ...t,
          temperature: i,
          rawConcentration: a,
          dissolvedConcentration: u ? o : a,
          solubility: o,
          labileBoundary: s,
          excess: c,
          initialRegime: l,
          regime: u ? `saturated` : l,
          growthOccurred: u,
        };
      }));
  }))();
}
var O, k, A, j;
function M() {
  return (M = e(() => {
    ((O = `_visualization_5zbdh_1`),
      (k = `_wide_5zbdh_5`),
      (A = `_narrow_5zbdh_10`),
      (j = { visualization: O, wide: k, narrow: A }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (o(),
      n(),
      b(),
      s(),
      d(),
      p(),
      h(),
      _(),
      D(),
      M(),
      (N = i()),
      (P = t({
        cooling: {
          id: `learningBlock.supersaturation.method.cooling`,
          defaultMessage: `Cooling`,
        },
        evaporation: {
          id: `learningBlock.supersaturation.method.evaporation`,
          defaultMessage: `Evaporation`,
        },
        method: {
          id: `learningBlock.supersaturation.controls.method`,
          defaultMessage: `Method`,
        },
        temperatureControl: {
          id: `learningBlock.supersaturation.controls.temperature`,
          defaultMessage: `Temperature`,
        },
        concentrationControl: {
          id: `learningBlock.supersaturation.controls.concentration`,
          defaultMessage: `Dissolved solute`,
        },
        relativeUnit: {
          id: `learningBlock.supersaturation.controls.relativeUnit`,
          defaultMessage: `rel.`,
        },
        seed: {
          id: `learningBlock.supersaturation.controls.seed`,
          defaultMessage: `Add seed crystal`,
        },
        resetSeed: {
          id: `learningBlock.supersaturation.controls.resetSeed`,
          defaultMessage: `Reset seed`,
        },
        controlsAria: {
          id: `learningBlock.supersaturation.controls.description`,
          defaultMessage: `Choose cooling or evaporation, then change temperature or dissolved-solute concentration to cross the solubility and labile boundaries. Add a seed in the metastable zone to grow crystals and consume excess dissolved solute.`,
        },
        controlAria: {
          id: `learningBlock.supersaturation.controls.valueAria`,
          defaultMessage: `{quantity}, {value} {unit}, {regime}`,
        },
        degreesCelsius: {
          id: `learningBlock.supersaturation.controls.degreesCelsius`,
          defaultMessage: `degrees Celsius, illustrative`,
        },
        relativeUnits: {
          id: `learningBlock.supersaturation.controls.relativeUnits`,
          defaultMessage: `relative concentration units`,
        },
        stable: {
          id: `learningBlock.supersaturation.region.stable`,
          defaultMessage: `Stable`,
        },
        metastable: {
          id: `learningBlock.supersaturation.region.metastable`,
          defaultMessage: `Metastable`,
        },
        labile: {
          id: `learningBlock.supersaturation.region.labile`,
          defaultMessage: `Labile`,
        },
        solubilityCurve: {
          id: `learningBlock.supersaturation.boundary.solubility`,
          defaultMessage: `Solubility curve`,
        },
        labileBoundary: {
          id: `learningBlock.supersaturation.boundary.labile`,
          defaultMessage: `Labile boundary`,
        },
        xAxis: {
          id: `learningBlock.supersaturation.axis.temperature`,
          defaultMessage: `Temperature (°C)`,
        },
        yAxis: {
          id: `learningBlock.supersaturation.axis.concentration`,
          defaultMessage: `Relative concentration`,
        },
        undersaturated: {
          id: `learningBlock.supersaturation.regime.undersaturated`,
          defaultMessage: `undersaturated`,
        },
        saturated: {
          id: `learningBlock.supersaturation.regime.saturated`,
          defaultMessage: `saturated`,
        },
        moderatelySupersaturated: {
          id: `learningBlock.supersaturation.regime.metastable`,
          defaultMessage: `moderately supersaturated`,
        },
        stronglySupersaturated: {
          id: `learningBlock.supersaturation.regime.labile`,
          defaultMessage: `strongly supersaturated`,
        },
        captionStable: {
          id: `learningBlock.supersaturation.caption.stable`,
          defaultMessage: `{method}: below solubility, so no crystallization is driven`,
        },
        captionSaturated: {
          id: `learningBlock.supersaturation.caption.saturated`,
          defaultMessage: `At solubility: crossing the curve creates supersaturation`,
        },
        captionMetastable: {
          id: `learningBlock.supersaturation.caption.metastable`,
          defaultMessage: `{method}: metastable supersaturation; a seed enables controlled growth`,
        },
        captionGrowth: {
          id: `learningBlock.supersaturation.caption.growth`,
          defaultMessage: `Seeded growth consumes {excess} relative units; the solution returns to solubility`,
        },
        captionLabile: {
          id: `learningBlock.supersaturation.caption.labile`,
          defaultMessage: `Above the labile boundary, many nuclei form rapidly and favor small crystals`,
        },
        aria: {
          id: `learningBlock.supersaturation.visualization.aria`,
          defaultMessage: `Illustrative solubility diagram for {method}. The solution is {regime} at {temperature} degrees Celsius and {concentration} relative dissolved-solute units. {outcome}`,
        },
        outcomeStable: {
          id: `learningBlock.supersaturation.visualization.outcomeStable`,
          defaultMessage: `No crystallization is driven below the solubility curve.`,
        },
        outcomeMetastable: {
          id: `learningBlock.supersaturation.visualization.outcomeMetastable`,
          defaultMessage: `It lies between the solubility and labile boundaries, so a seed can initiate controlled growth.`,
        },
        outcomeGrowth: {
          id: `learningBlock.supersaturation.visualization.outcomeGrowth`,
          defaultMessage: `A seed has grown, consuming {excess} excess units and lowering dissolved concentration to the solubility curve.`,
        },
        outcomeLabile: {
          id: `learningBlock.supersaturation.visualization.outcomeLabile`,
          defaultMessage: `It is above the labile boundary, where many nuclei form rapidly instead of one controlled crystal population.`,
        },
      })),
      (F = f([
        { value: 0, label: `Cooling` },
        { value: 1, label: `Evaporation` },
      ])),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-secondary)`),
      (R = `var(--learning-block-accent)`),
      (z = 0),
      (B = 85),
      (V = 112),
      (H = 80),
      (U = 20),
      (W = 80),
      (G = 45),
      (K = 95),
      (q = (e) =>
        Array.from({ length: 81 }, (t, n) => {
          let r = z + (85 * n) / H;
          return { x: r, y: e(r) };
        })),
      (J = (e) =>
        e === `undersaturated`
          ? P.undersaturated
          : e === `saturated`
            ? P.saturated
            : e === `metastable`
              ? P.moderatelySupersaturated
              : P.stronglySupersaturated),
      (Y = ({ values: e, setValues: t }) => {
        let n = r(),
          i = E(e),
          o = F.map((e) => ({
            ...e,
            label: n.formatMessage(e.value === 0 ? P.cooling : P.evaporation),
          })),
          s = i.crystallization_method === `cooling`,
          c = n.formatMessage(
            s ? P.temperatureControl : P.concentrationControl,
          ),
          u = s ? i.temperature : i.rawConcentration;
        return (0, N.jsxs)(l, {
          screenReaderContent: n.formatMessage(P.controlsAria),
          children: [
            (0, N.jsx)(m, {
              inputs: [
                {
                  min: 0,
                  max: 1,
                  step: 1,
                  value: i.crystallization_method === `cooling` ? 0 : 1,
                  variable: n.formatMessage(P.method),
                  variableFormat: `text`,
                  options: o,
                  showValueInput: !1,
                  ariaLabel: n.formatMessage(P.method),
                  onChange: (e) =>
                    t(
                      (t) => ({
                        ...T(t),
                        crystallization_method:
                          e === 0 ? `cooling` : `evaporation`,
                        progress: 30,
                        seeded: !1,
                      }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
                {
                  min: s ? U : G,
                  max: s ? W : K,
                  step: 1,
                  value: u,
                  variable: c,
                  variableFormat: `text`,
                  unit: s ? `°C` : n.formatMessage(P.relativeUnit),
                  minSliderWidthPx: 160,
                  ariaLabel: c,
                  ariaValueText: n.formatMessage(P.controlAria, {
                    quantity: c,
                    value: n.formatNumber(u, { maximumFractionDigits: 1 }),
                    unit: n.formatMessage(
                      s ? P.degreesCelsius : P.relativeUnits,
                    ),
                    regime: n.formatMessage(J(i.regime)),
                  }),
                  onChange: (e) =>
                    t(
                      (t) => ({
                        ...T(t),
                        progress: s
                          ? ((W - e) / 60) * 100
                          : ((e - G) / 50) * 100,
                        seeded: !1,
                      }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, N.jsx)(y, {
              children: (0, N.jsx)(x, {
                disabled: i.initialRegime !== `metastable`,
                onClick: () =>
                  t((e) => {
                    let t = T(e),
                      n = E(t);
                    return {
                      ...t,
                      seeded: n.initialRegime === `metastable` && !t.seeded,
                    };
                  }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT),
                children: n.formatMessage(
                  i.growthOccurred ? P.resetSeed : P.seed,
                ),
              }),
            }),
          ],
        });
      }),
      (X = ({ values: e }) => {
        let t = r(),
          n = E(e),
          i = t.formatMessage(
            n.crystallization_method === `cooling` ? P.cooling : P.evaporation,
          ),
          a = n.growthOccurred
            ? P.captionGrowth
            : n.regime === `labile`
              ? P.captionLabile
              : n.regime === `metastable`
                ? P.captionMetastable
                : n.regime === `saturated`
                  ? P.captionSaturated
                  : P.captionStable;
        return (0, N.jsx)(u, {
          reserveLines: 2,
          children: (0, N.jsx)(c, {
            children: t.formatMessage(a, {
              method: i,
              excess: t.formatNumber(n.excess, { maximumFractionDigits: 1 }),
            }),
          }),
        });
      }),
      (Z = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = E(e),
          a = t === `thumbnail`,
          o = i.crystallization_method === `cooling`,
          s = o ? { x: 80, y: 70 } : { x: 55, y: 45 },
          c = { x: i.temperature, y: i.rawConcentration },
          l = { x: i.temperature, y: i.dissolvedConcentration },
          u = i.temperature >= 50 ? 34 : 68,
          d = i.temperature >= 50 ? 52 : 82,
          f = q(C),
          p = q(w),
          m =
            i.initialRegime === `labile`
              ? Array.from({ length: a ? 8 : 11 }, (e, t) => {
                  let n = o
                    ? i.temperature - 11 + (t % 4) * 6
                    : 10 + (t % 4) * 4;
                  return { x: n, y: w(n) + 5 + Math.floor(t / 4) * 5 };
                })
              : [],
          h = [
            {
              kind: `highlight`,
              points: [{ x: z, y: 0 }, { x: B, y: 0 }, ...f.toReversed()],
              fill: `var(--learning-block-color-companion)`,
              opacity: a ? 0.18 : 0.1,
            },
            {
              kind: `highlight`,
              points: [...f, ...p.toReversed()],
              fill: `var(--learning-block-accent)`,
              opacity: a ? 0.22 : 0.11,
            },
            {
              kind: `highlight`,
              points: [...p, { x: B, y: V }, { x: z, y: V }],
              fill: `var(--learning-block-color-secondary)`,
              opacity: a ? 0.2 : 0.1,
            },
            ...m.map(({ x: e, y: t }) => ({
              kind: `highlight`,
              points: [
                { x: e, y: t + (a ? 4.2 : 3.5) },
                { x: e - (a ? 2.4 : 2), y: t - 1.8 },
                { x: e + (a ? 2.4 : 2), y: t - 1.8 },
              ],
              fill: L,
              opacity: 0.95,
            })),
            ...(i.growthOccurred
              ? [
                  {
                    kind: `highlight`,
                    points: [
                      { x: i.temperature - (a ? 5 : 3.5), y: i.solubility + 1 },
                      { x: i.temperature + (a ? 5 : 3.5), y: i.solubility + 1 },
                      { x: i.temperature, y: i.solubility + (a ? 9 : 6.5) },
                    ],
                    fill: I,
                    opacity: 0.9,
                  },
                ]
              : []),
          ],
          _ = [
            ...(i.progress > 0
              ? [
                  {
                    from: s,
                    to: c,
                    kind: `guide`,
                    stroke: R,
                    strokeWidth: a ? 5 : 2.2,
                    strokeDasharray: a ? void 0 : `5 4`,
                    endMarker: `arrow`,
                  },
                ]
              : []),
            ...(i.growthOccurred
              ? [
                  {
                    from: c,
                    to: l,
                    kind: `guide`,
                    stroke: R,
                    strokeWidth: a ? 5 : 2.6,
                    endMarker: `arrow`,
                  },
                ]
              : []),
            ...(a
              ? []
              : [
                  {
                    from: { x: 68, y: 20 },
                    to: { x: 68, y: 20 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage(P.stable),
                    labelStyle: `background_text`,
                  },
                  ...(i.growthOccurred
                    ? []
                    : [
                        {
                          from: { x: 22, y: C(22) + 9 },
                          to: { x: 22, y: C(22) + 9 },
                          stroke: `transparent`,
                          strokeWidth: 0,
                          label: n.formatMessage(P.metastable),
                          labelStyle: `background_text`,
                        },
                      ]),
                  {
                    from: { x: 34, y: 91 },
                    to: { x: 34, y: 91 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage(P.labile),
                    labelStyle: `background_text`,
                  },
                  {
                    from: { x: u, y: C(u) },
                    to: { x: d, y: C(d) },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage(P.solubilityCurve),
                    labelStyle: `foreground_text`,
                    labelPlacement: `below`,
                    labelOffsetPx: 3,
                  },
                  {
                    from: { x: 55, y: w(55) },
                    to: { x: 80, y: w(80) },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage(P.labileBoundary),
                    labelStyle: `foreground_text`,
                    labelPlacement: `above`,
                    labelOffsetPx: 3,
                  },
                ]),
          ],
          y = [
            {
              ...c,
              appearance: {
                fill: R,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: a ? 9 : 4.8,
              },
            },
            ...(i.growthOccurred
              ? [
                  {
                    ...l,
                    appearance: {
                      fill: I,
                      stroke: `var(--bg-primary)`,
                      strokeWidth: 1.5,
                      radius: a ? 9.5 : 5.4,
                    },
                  },
                ]
              : []),
          ],
          b = i.growthOccurred
            ? n.formatMessage(P.outcomeGrowth, {
                excess: n.formatNumber(i.excess, { maximumFractionDigits: 1 }),
              })
            : i.regime === `labile`
              ? n.formatMessage(P.outcomeLabile)
              : i.regime === `metastable`
                ? n.formatMessage(P.outcomeMetastable)
                : n.formatMessage(P.outcomeStable),
          x = {
            viewport: {
              mode: `bounds`,
              bounds: { xMin: z, xMax: B, yMin: 0, yMax: V },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `solubility`,
                kind: `polyline`,
                points: f,
                stroke: I,
                strokeWidth: a ? 6 : 2.7,
              },
              {
                id: `labile-boundary`,
                kind: `polyline`,
                points: p,
                stroke: L,
                strokeWidth: a ? 5 : 2.3,
                strokeDasharray: a ? `8 5` : `6 4`,
              },
            ],
            polygons: h,
            segments: _,
            points: y,
            ariaLabel: n.formatMessage(P.aria, {
              method: n.formatMessage(o ? P.cooling : P.evaporation),
              regime: n.formatMessage(J(i.regime)),
              temperature: n.formatNumber(i.temperature, {
                maximumFractionDigits: 1,
              }),
              concentration: n.formatNumber(i.dissolvedConcentration, {
                maximumFractionDigits: 1,
              }),
              outcome: b,
            }),
            showCoordinateTooltip: !1,
            xAxisLabel: a ? void 0 : n.formatMessage(P.xAxis),
            yAxisLabel: a ? void 0 : n.formatMessage(P.yAxis),
          };
        return a
          ? (0, N.jsx)(g, { ...x, ...v(t) })
          : (0, N.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: j.visualization,
              children: (0, N.jsx)(g, { ...x }),
            });
      }));
  }))();
}
Q();
export {
  X as SupersaturationCaption,
  Y as SupersaturationControls,
  Z as SupersaturationVisualization,
};
//# sourceMappingURL=visualization-303aa868ce63.js.map
