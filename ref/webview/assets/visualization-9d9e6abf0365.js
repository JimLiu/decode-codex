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
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  n as y,
  t as b,
} from "./use-learning-block-wide-layout-e19667543b03.js";
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((x = [`normal`, `surfactant-deficient`, `saline`]),
      (S = {
        saline: {
          inflation: [
            { x: 0, y: 22 },
            { x: 0.6, y: 44 },
            { x: 1.1, y: 72 },
            { x: 1.7, y: 111 },
            { x: 2.3, y: 151 },
            { x: 3.1, y: 182 },
            { x: 4.2, y: 201 },
            { x: 5.6, y: 210 },
          ],
          deflation: [
            { x: 0, y: 30 },
            { x: 0.4, y: 53 },
            { x: 0.9, y: 86 },
            { x: 1.45, y: 129 },
            { x: 2, y: 167 },
            { x: 2.8, y: 192 },
            { x: 4, y: 205 },
            { x: 5.6, y: 211 },
          ],
        },
        normal: {
          inflation: [
            { x: 0, y: 20 },
            { x: 2, y: 21 },
            { x: 4, y: 23 },
            { x: 6, y: 26 },
            { x: 8, y: 33 },
            { x: 9.5, y: 66 },
            { x: 11, y: 105 },
            { x: 13, y: 150 },
            { x: 16, y: 188 },
            { x: 20, y: 210 },
          ],
          deflation: [
            { x: 0, y: 42 },
            { x: 2, y: 62 },
            { x: 4, y: 82 },
            { x: 6, y: 118 },
            { x: 8, y: 148 },
            { x: 10, y: 168 },
            { x: 13, y: 189 },
            { x: 16, y: 204 },
            { x: 20, y: 211 },
          ],
        },
        "surfactant-deficient": {
          inflation: [
            { x: 0, y: 18 },
            { x: 3, y: 18 },
            { x: 6, y: 19 },
            { x: 9, y: 21 },
            { x: 12, y: 24 },
            { x: 14, y: 38 },
            { x: 16, y: 65 },
            { x: 18, y: 91 },
            { x: 21, y: 123 },
            { x: 24, y: 141 },
          ],
          deflation: [
            { x: 0, y: 18 },
            { x: 2, y: 34 },
            { x: 4, y: 57 },
            { x: 6, y: 88 },
            { x: 8, y: 117 },
            { x: 10, y: 126 },
            { x: 13, y: 133 },
            { x: 17, y: 138 },
            { x: 21, y: 141 },
            { x: 24, y: 142 },
          ],
        },
      }),
      (C = { saline: 0, normal: 8, "surfactant-deficient": 12 }),
      (w = (e) => e === `normal` || e === `surfactant-deficient`),
      (T = (e, t) =>
        typeof e == `number` && Number.isFinite(e) ? Math.round(e) : t),
      (E = (e) => ({
        clinical_context: w(e.clinical_context) ? e.clinical_context : `normal`,
        selectedCondition: Math.min(
          2,
          Math.max(-1, T(e.selectedCondition, -1)),
        ),
        phase: Math.min(1, Math.max(0, T(e.phase, 0))),
      })),
      (D = (e) => {
        let t = E(e),
          n =
            t.selectedCondition === -1
              ? t.clinical_context
              : x[t.selectedCondition],
          r = t.phase === 0 ? `inflation` : `deflation`;
        return {
          values: t,
          condition: n,
          phase: r,
          openingPressure: C[n],
          airLiquidInterface: n !== `saline`,
          selectedCurve: S[n][r],
        };
      }),
      (O = (e, t) => {
        if (t <= e[0].x) return e[0].y;
        if (t >= e[e.length - 1].x) return e[e.length - 1].y;
        let n = e.findIndex((e) => e.x >= t),
          r = e[n - 1],
          i = e[n];
        return r.y + ((i.y - r.y) * (t - r.x)) / (i.x - r.x);
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      b(),
      k(),
      (A = i()),
      (j = {
        saline: `var(--learning-block-color-secondary)`,
        normal: `color-mix(in srgb, var(--learning-block-color-third) 72%, var(--text-primary))`,
        "surfactant-deficient": `color-mix(in srgb, var(--learning-block-color-fourth) 68%, var(--text-primary))`,
      }),
      (M = `var(--learning-block-accent)`),
      (N = `color-mix(in srgb, var(--text-secondary) 70%, transparent)`),
      (P = f([
        { value: 0, label: `Normal air` },
        { value: 1, label: `Deficient air` },
        { value: 2, label: `Saline-filled` },
      ])),
      (F = f([
        { value: 0, label: `Inflation` },
        { value: 1, label: `Deflation` },
      ])),
      (I = (e, t, n) => {
        let r = S[e][t],
          i = t === `inflation` ? 4 : 3;
        return {
          from: r[t === `inflation` ? i - 1 : i + 1],
          to: r[i],
          endMarker: `arrow`,
          stroke: n,
          strokeWidth: 2.6,
        };
      }),
      (L = ({ values: e, setValues: n }) => {
        let i = r(),
          o = D(e),
          s = x.indexOf(o.condition),
          c = P.map((e) => ({
            ...e,
            label:
              e.value === 0
                ? i.formatMessage({
                    id: `learningBlock.pulmonarySurfactant.condition.normal`,
                    defaultMessage: `Normal air`,
                  })
                : e.value === 1
                  ? i.formatMessage({
                      id: `learningBlock.pulmonarySurfactant.condition.deficient`,
                      defaultMessage: `Deficient air`,
                    })
                  : i.formatMessage({
                      id: `learningBlock.pulmonarySurfactant.condition.saline`,
                      defaultMessage: `Saline-filled`,
                    }),
          })),
          u = F.map((e) => ({
            ...e,
            label:
              e.value === 0
                ? i.formatMessage({
                    id: `learningBlock.pulmonarySurfactant.phase.inflation`,
                    defaultMessage: `Inflation`,
                  })
                : i.formatMessage({
                    id: `learningBlock.pulmonarySurfactant.phase.deflation`,
                    defaultMessage: `Deflation`,
                  }),
          }));
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.pulmonarySurfactant.controlsHelp`,
            defaultMessage: `Select a lung condition and an inflation or deflation path. The pressure-volume plot keeps all three comparisons visible and highlights the selected branch.`,
          }),
          children: (0, A.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: s,
                options: c,
                variable: i.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.controls.condition`,
                  defaultMessage: `Lung`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.controls.conditionAria`,
                  defaultMessage: `Lung condition`,
                }),
                onChange: (e) =>
                  n(
                    { ...o.values, selectedCondition: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: o.values.phase,
                options: u,
                variable: i.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.controls.phase`,
                  defaultMessage: `Path`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.controls.phaseAria`,
                  defaultMessage: `Pressure-volume path`,
                }),
                onChange: (e) =>
                  n(
                    { ...o.values, phase: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = r(),
          { condition: n, phase: i, openingPressure: a } = D(e),
          o =
            n === `saline` && i === `inflation`
              ? t.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.caption.salineInflation`,
                  defaultMessage: `No air-liquid interface: saline inflation rises easily with little hysteresis`,
                })
              : n === `saline`
                ? t.formatMessage({
                    id: `learningBlock.pulmonarySurfactant.caption.salineDeflation`,
                    defaultMessage: `No air-liquid interface: saline deflation nearly retraces inflation`,
                  })
                : n === `surfactant-deficient` && i === `inflation`
                  ? t.formatMessage(
                      {
                        id: `learningBlock.pulmonarySurfactant.caption.deficientInflation`,
                        defaultMessage: `Opens near {pressure} cm H₂O; deficiency makes inflation stiff and work greater`,
                      },
                      { pressure: a },
                    )
                  : n === `surfactant-deficient`
                    ? t.formatMessage({
                        id: `learningBlock.pulmonarySurfactant.caption.deficientDeflation`,
                        defaultMessage: `With little low-volume stabilization, the deficient lung approaches MV and collapse`,
                      })
                    : i === `inflation`
                      ? t.formatMessage(
                          {
                            id: `learningBlock.pulmonarySurfactant.caption.normalInflation`,
                            defaultMessage: `Opens near {pressure} cm H₂O; normal surfactant makes inflation more compliant`,
                          },
                          { pressure: a },
                        )
                      : t.formatMessage({
                          id: `learningBlock.pulmonarySurfactant.caption.normalDeflation`,
                          defaultMessage: `Surfactant stabilizes small alveoli; deflation stays above inflation near MV`,
                        });
        return (0, A.jsx)(u, { children: (0, A.jsx)(c, { content: o }) });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        let n = r(),
          {
            condition: i,
            phase: a,
            openingPressure: o,
            selectedCurve: s,
          } = D(e),
          c = t === `thumbnail`,
          { isWideLayout: l, visualizationRef: u } = y({
            disabled: c,
            minWidth: 520,
          }),
          d = !l,
          f = [
            ...x.flatMap((e) =>
              [`inflation`, `deflation`]
                .filter((t) => !c || e === i || t === `inflation`)
                .map((t) => ({
                  id: `${e}-${t}`,
                  kind: `polyline`,
                  points: S[e][t],
                  stroke: j[e],
                  strokeWidth: c ? 2 : 1.8,
                  strokeDasharray: t === `deflation` ? `5 3` : void 0,
                  opacity: c ? 0.96 : 0.9,
                })),
            ),
            {
              id: `${i}-${a}-active`,
              kind: `polyline`,
              points: s,
              stroke: M,
              strokeWidth: c ? 2.5 : 2.8,
              strokeDasharray: a === `deflation` ? `5 3` : void 0,
              opacity: 1,
            },
          ],
          p = O(s, 5),
          m = [
            {
              from: { x: 0, y: 18 },
              to: { x: 24, y: 18 },
              kind: `guide`,
              stroke: N,
              strokeWidth: 1,
              strokeDasharray: `3 4`,
            },
            {
              from: { x: 24, y: 18 },
              to: { x: 24, y: 18 },
              stroke: `transparent`,
              strokeWidth: 0,
              label: c
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.pulmonarySurfactant.guide.minimalVolume`,
                    defaultMessage: `MV`,
                  }),
              labelPlacement: `left`,
              labelOffsetPx: 5,
            },
            {
              from: { x: 5, y: 18 },
              to: { x: 5, y: 215 },
              kind: `guide`,
              stroke: N,
              strokeWidth: 1,
              strokeDasharray: `3 4`,
            },
            {
              from: { x: 0, y: 100 },
              to: { x: 24, y: 100 },
              kind: `guide`,
              stroke: N,
              strokeWidth: 1,
              strokeDasharray: `2 5`,
            },
            ...(c || d
              ? []
              : [
                  {
                    from: { x: 5, y: 190 },
                    to: { x: 5, y: 190 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage(
                      {
                        id: `learningBlock.pulmonarySurfactant.guide.commonPressure`,
                        defaultMessage: `{pressure} cm H₂O`,
                      },
                      { pressure: 5 },
                    ),
                    labelPlacement: `right`,
                    labelOffsetPx: 6,
                  },
                  {
                    from: { x: 24, y: 100 },
                    to: { x: 24, y: 100 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage(
                      {
                        id: `learningBlock.pulmonarySurfactant.guide.commonVolume`,
                        defaultMessage: `{volume} mL`,
                      },
                      { volume: 100 },
                    ),
                    labelPlacement: `left`,
                    labelOffsetPx: 6,
                  },
                ]),
            ...(o === 0
              ? []
              : [
                  {
                    from: { x: o, y: 0 },
                    to: { x: o, y: 31 },
                    kind: `guide`,
                    stroke: M,
                    strokeWidth: 1.4,
                    strokeDasharray: `4 3`,
                    label: c
                      ? void 0
                      : n.formatMessage(
                          {
                            id: `learningBlock.pulmonarySurfactant.guide.openingPressure`,
                            defaultMessage: `Opens {pressure}`,
                          },
                          { pressure: o },
                        ),
                    labelPlacement: `right`,
                    labelOffsetPx: 5,
                  },
                ]),
            ...(c ? [] : [I(i, a, M)]),
          ],
          h =
            i === `normal`
              ? n.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.legend.normal`,
                  defaultMessage: `Normal`,
                })
              : i === `saline`
                ? n.formatMessage({
                    id: `learningBlock.pulmonarySurfactant.legend.saline`,
                    defaultMessage: `Saline`,
                  })
                : n.formatMessage({
                    id: `learningBlock.pulmonarySurfactant.legend.deficient`,
                    defaultMessage: `Deficient`,
                  }),
          _ =
            a === `inflation`
              ? n.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.phase.inflation`,
                  defaultMessage: `Inflation`,
                })
              : n.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.phase.deflation`,
                  defaultMessage: `Deflation`,
                }),
          b = n.formatMessage(
            {
              id: `learningBlock.pulmonarySurfactant.visualizationAria`,
              defaultMessage: `Lung pressure-volume plot showing saline, normal air-filled, and surfactant-deficient comparisons. The highlighted {condition} {phase} path reaches about {volume, plural, one {# milliliter} other {# milliliters}} at {pressure, plural, one {# centimeter of water} other {# centimeters of water}}. Solid paths are inflation and dashed paths are deflation; deflation stays above inflation at the same pressure.`,
            },
            { condition: h, phase: _, volume: Math.round(p), pressure: 5 },
          ),
          C = (0, A.jsx)(g, {
            ...v(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 24, yMin: 0, yMax: 220 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: f,
            segments: m,
            points: [
              {
                x: 5,
                y: p,
                appearance: {
                  fill: M,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.3,
                  radius: c ? 3.2 : 4,
                },
              },
            ],
            legend: c
              ? void 0
              : [
                  {
                    label: n.formatMessage({
                      id: `learningBlock.pulmonarySurfactant.legend.saline`,
                      defaultMessage: `Saline`,
                    }),
                    stroke: j.saline,
                  },
                  {
                    label: n.formatMessage({
                      id: `learningBlock.pulmonarySurfactant.legend.normal`,
                      defaultMessage: `Normal`,
                    }),
                    stroke: j.normal,
                  },
                  {
                    label: n.formatMessage({
                      id: `learningBlock.pulmonarySurfactant.legend.deficient`,
                      defaultMessage: `Deficient`,
                    }),
                    stroke: j[`surfactant-deficient`],
                  },
                ],
            ariaLabel: b,
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: c ? 1.35 : 1,
            formatCoordinateValue: (e) =>
              n.formatNumber(e, { maximumFractionDigits: 0 }),
            xAxisLabel: c
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.axis.pressure`,
                  defaultMessage: `Airway pressure (cm H₂O)`,
                }),
            yAxisLabel: c
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.pulmonarySurfactant.axis.volume`,
                  defaultMessage: `Lung volume (mL)`,
                }),
          });
        return c
          ? C
          : (0, A.jsx)(`div`, {
              ref: u,
              "data-learning-block-wide-width": `full`,
              className: `w-full`,
              children: C,
            });
      }));
  }))();
}
B();
export { R as Caption, L as Controls, z as Visualization };
//# sourceMappingURL=visualization-9d9e6abf0365.js.map
