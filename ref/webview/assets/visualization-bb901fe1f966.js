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
import { a as d, i as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as ee,
  t as te,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as ne,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  n as re,
  t as g,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as _, t as ie } from "./type-9acfe2203543.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, ae, oe, j, M, N, P;
function se() {
  return (se = e(() => {
    (ie(),
      (v = { ..._.parameters.temperature_c, step: 1 }),
      (y = {
        ..._.parameters.pressure_kpa,
        step:
          (Math.log10(_.parameters.pressure_kpa.max) -
            Math.log10(_.parameters.pressure_kpa.min)) /
          400,
      }),
      (b = 0.01),
      (x = 0.611),
      (S = 22064),
      (C = 101.325),
      (w = (e, t, n) => Math.min(n, Math.max(t, e))),
      (T = (e) => ({
        temperature_c:
          typeof e.temperature_c == `number` && Number.isFinite(e.temperature_c)
            ? w(e.temperature_c, v.min, v.max)
            : v.defaultValue,
        pressure_kpa:
          typeof e.pressure_kpa == `number` && Number.isFinite(e.pressure_kpa)
            ? w(e.pressure_kpa, y.min, y.max)
            : y.defaultValue,
      })),
      (E = [
        { temperature_c: -80, pressure_kpa: 55e-6 },
        { temperature_c: -60, pressure_kpa: 0.00108 },
        { temperature_c: -40, pressure_kpa: 0.0128 },
        { temperature_c: -20, pressure_kpa: 0.103 },
        { temperature_c: b, pressure_kpa: x },
      ]),
      (D = [
        { temperature_c: b, pressure_kpa: x },
        { temperature_c: 20, pressure_kpa: 2.339 },
        { temperature_c: 50, pressure_kpa: 12.35 },
        { temperature_c: 100, pressure_kpa: C },
        { temperature_c: 150, pressure_kpa: 476 },
        { temperature_c: 200, pressure_kpa: 1555 },
        { temperature_c: 250, pressure_kpa: 3976 },
        { temperature_c: 300, pressure_kpa: 8587 },
        { temperature_c: 350, pressure_kpa: 16530 },
        { temperature_c: 374, pressure_kpa: S },
      ]),
      (O = (e, t) => {
        let n = e[0],
          r = e[e.length - 1];
        if (t <= n.temperature_c) return n.pressure_kpa;
        if (t >= r.temperature_c) return r.pressure_kpa;
        let i = e.findIndex((e) => e.temperature_c >= t),
          a = e[i - 1],
          o = e[i],
          s = (t - a.temperature_c) / (o.temperature_c - a.temperature_c);
        return (
          10 **
          (Math.log10(a.pressure_kpa) +
            s * (Math.log10(o.pressure_kpa) - Math.log10(a.pressure_kpa)))
        );
      }),
      (k = (e, t) => {
        let n = e[0],
          r = e[e.length - 1];
        if (t <= n.pressure_kpa) return n.temperature_c;
        if (t >= r.pressure_kpa) return r.temperature_c;
        let i = e.findIndex((e) => e.pressure_kpa >= t),
          a = e[i - 1],
          o = e[i],
          s =
            (Math.log10(t) - Math.log10(a.pressure_kpa)) /
            (Math.log10(o.pressure_kpa) - Math.log10(a.pressure_kpa));
        return a.temperature_c + s * (o.temperature_c - a.temperature_c);
      }),
      (A = 273.16),
      (ae = 0.611657),
      (oe = 251.165),
      (j = (e) => {
        let t = (e + 273.15) / A;
        return (
          ae *
          (1 +
            1195393.37 * (1 - t ** 3) +
            80818.3159 * (1 - t ** 25.75) +
            3338.2686 * (1 - t ** 103.75))
        );
      }),
      (M = (e) => {
        if (e <= 0.611) return b;
        let t = oe,
          n = A;
        for (let r = 0; r < 48; r += 1) {
          let r = (t + n) / 2;
          j(r - 273.15) > e ? (t = r) : (n = r);
        }
        return (t + n) / 2 - 273.15;
      }),
      (N = (e) => k(E, e)),
      (P = (e) => {
        let { temperature_c: t, pressure_kpa: n } = e,
          r = Math.log10(n),
          i = (e) => Math.abs(r - Math.log10(e)) <= 0.018;
        if (Math.abs(t - 0.01) <= 0.03 && i(0.611))
          return { ...e, phase: `triple-point`, transition: `none` };
        if (n < 0.611) {
          let r = O(E, t),
            a = i(r) ? `sublimation-boundary` : n > r ? `ice` : `vapor`;
          return {
            ...e,
            phase: a,
            transition: `sublimation`,
            transitionTemperatureC: N(n),
            transitionPressureKpa: t <= 0.01 ? r : void 0,
          };
        }
        let a = M(n),
          o = t <= 0.01 && t >= M(y.max) ? j(t) : void 0;
        if (Math.abs(t - a) <= 0.15)
          return {
            ...e,
            phase: `fusion-boundary`,
            transition: `melting`,
            transitionTemperatureC: a,
            transitionPressureKpa: o,
          };
        if (t < a)
          return {
            ...e,
            phase: `ice`,
            transition: `melting`,
            transitionTemperatureC: a,
            transitionPressureKpa: o,
          };
        if (t >= 374 && n >= 22064)
          return { ...e, phase: `supercritical`, transition: `none` };
        if (t > 374) return { ...e, phase: `vapor`, transition: `none` };
        if (n >= 22064) return { ...e, phase: `liquid`, transition: `none` };
        let s = O(D, t),
          c = i(s) ? `vaporization-boundary` : n > s ? `liquid` : `vapor`;
        return {
          ...e,
          phase: c,
          transition: `vaporization`,
          transitionTemperatureC: k(D, n),
          transitionPressureKpa: s,
        };
      }));
  }))();
}
var F, I, L, R;
function z() {
  return (z = e(() => {
    ((F = `_visualization_81vvt_1`),
      (I = `_widePlot_81vvt_5`),
      (L = `_compactPlot_81vvt_10`),
      (R = { visualization: F, widePlot: I, compactPlot: L }));
  }))();
}
var B, V, H, U, W, G, K, q, J, Y, X, ce, Z, Q, $, le, ue, de;
function fe() {
  return (fe = e(() => {
    (o(),
      n(),
      s(),
      p(),
      f(),
      ee(),
      h(),
      g(),
      se(),
      z(),
      (B = i()),
      (V = `var(--learning-block-color-primary)`),
      (H = `var(--learning-block-accent)`),
      (U = `color-mix(in srgb, var(--learning-block-color-secondary) 24%, transparent)`),
      (W = `color-mix(in srgb, var(--learning-block-color-companion) 20%, transparent)`),
      (G = `color-mix(in srgb, var(--learning-block-color-third) 15%, transparent)`),
      (K = `color-mix(in srgb, var(--learning-block-color-fourth) 18%, transparent)`),
      (q = Math.log10(y.min)),
      (J = 5.2),
      (Y = Math.log10(x)),
      (X = Math.log10(S)),
      (ce = Math.log10(C)),
      (Z = (e, t) => {
        switch (t) {
          case `ice`:
            return e.formatMessage({
              id: `learningBlock.waterPhaseDiagram.phase.ice`,
              defaultMessage: `Ice (solid)`,
            });
          case `liquid`:
            return e.formatMessage({
              id: `learningBlock.waterPhaseDiagram.phase.liquid`,
              defaultMessage: `Liquid water`,
            });
          case `vapor`:
            return e.formatMessage({
              id: `learningBlock.waterPhaseDiagram.phase.vapor`,
              defaultMessage: `Water vapor (gas)`,
            });
          case `supercritical`:
            return e.formatMessage({
              id: `learningBlock.waterPhaseDiagram.phase.supercritical`,
              defaultMessage: `Supercritical fluid`,
            });
          case `sublimation-boundary`:
            return e.formatMessage({
              id: `learningBlock.waterPhaseDiagram.phase.sublimationBoundary`,
              defaultMessage: `Ice + vapor equilibrium`,
            });
          case `fusion-boundary`:
            return e.formatMessage({
              id: `learningBlock.waterPhaseDiagram.phase.fusionBoundary`,
              defaultMessage: `Ice + liquid equilibrium`,
            });
          case `vaporization-boundary`:
            return e.formatMessage({
              id: `learningBlock.waterPhaseDiagram.phase.vaporizationBoundary`,
              defaultMessage: `Liquid + vapor equilibrium`,
            });
          case `triple-point`:
            return e.formatMessage({
              id: `learningBlock.waterPhaseDiagram.phase.triplePoint`,
              defaultMessage: `Triple point: ice + liquid + vapor`,
            });
        }
      }),
      (Q = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: t < 1 ? 3 : +(t < 100),
          minimumFractionDigits: 0,
          useGrouping: t >= 1e4,
        })),
      ($ = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
        })),
      (le = ({ values: e, setValues: n }) => {
        let i = r(),
          o = T(e);
        return (0, B.jsx)(l, {
          screenReaderContent: (0, B.jsx)(t, {
            id: `learningBlock.waterPhaseDiagram.controls.description`,
            defaultMessage: `Temperature moves the selected state horizontally. Pressure uses a logarithmic slider and moves it vertically, so low-pressure and near-critical states are both reachable.`,
          }),
          children: (0, B.jsx)(m, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.waterPhaseDiagram.controls.temperature`,
                  defaultMessage: `Temperature`,
                }),
                variableFormat: `text`,
                unit: `°C`,
                min: v.min,
                max: v.max,
                step: v.step,
                value: o.temperature_c,
                displayValue: o.temperature_c,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.waterPhaseDiagram.controls.temperature.aria`,
                  defaultMessage: `Temperature in degrees Celsius`,
                }),
                ariaValueText: `${$(i, o.temperature_c)} °C`,
                formatValueForInput: (e) => $(i, e),
                parseInputValue: (e) => d(i, e),
                normalizeCommittedValue: (e) =>
                  Math.min(v.max, Math.max(v.min, e)),
                onChange: (e, t) => {
                  n(
                    { ...o, temperature_c: e },
                    t === `input`
                      ? a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT
                      : a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.waterPhaseDiagram.controls.pressure`,
                  defaultMessage: `Pressure`,
                }),
                variableFormat: `text`,
                unit: `kPa`,
                min: q,
                max: Math.log10(y.max),
                step: y.step,
                value: Math.log10(o.pressure_kpa),
                displayValue: o.pressure_kpa,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.waterPhaseDiagram.controls.pressure.aria`,
                  defaultMessage: `Pressure in kilopascals, logarithmic scale`,
                }),
                ariaValueText: `${Q(i, o.pressure_kpa)} kPa`,
                formatValueForInput: (e) => Q(i, e < 0 ? y.max : e),
                parseInputValue: (e) => d(i, e),
                normalizeCommittedValue: (e) =>
                  Math.min(y.max, Math.max(y.min, e)),
                onChange: (e, t) => {
                  let r = t === `slider` ? 10 ** e : e;
                  n(
                    { ...o, pressure_kpa: r },
                    t === `input`
                      ? a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT
                      : a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (ue = ({ values: e }) => {
        let t = r(),
          n = P(T(e)),
          i = Z(t, n.phase),
          a =
            n.transitionTemperatureC == null
              ? void 0
              : $(t, n.transitionTemperatureC),
          o =
            n.transitionPressureKpa == null
              ? void 0
              : Q(t, n.transitionPressureKpa),
          s;
        return (
          (s =
            n.phase === `triple-point`
              ? t.formatMessage({
                  id: `learningBlock.waterPhaseDiagram.caption.triple`,
                  defaultMessage: `No liquid below this pressure`,
                })
              : n.phase === `supercritical`
                ? t.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.caption.supercritical`,
                    defaultMessage: `No liquid-vapor boundary beyond the critical point`,
                  })
                : n.phase === `sublimation-boundary`
                  ? t.formatMessage({
                      id: `learningBlock.waterPhaseDiagram.caption.sublimation.boundary`,
                      defaultMessage: `Sublimation/deposition; no liquid`,
                    })
                  : n.phase === `fusion-boundary`
                    ? t.formatMessage({
                        id: `learningBlock.waterPhaseDiagram.caption.melting.boundary`,
                        defaultMessage: `Melting/freezing; higher pressure lowers melting`,
                      })
                    : n.phase === `vaporization-boundary`
                      ? t.formatMessage({
                          id: `learningBlock.waterPhaseDiagram.caption.vaporization.boundary`,
                          defaultMessage: `Vaporization/condensation boundary`,
                        })
                      : n.transition === `sublimation`
                        ? n.phase === `ice`
                          ? t.formatMessage(
                              {
                                id: `learningBlock.waterPhaseDiagram.caption.sublimation.ice`,
                                defaultMessage: `Warm to {temperature} °C to sublime; liquid is unavailable`,
                              },
                              { temperature: a },
                            )
                          : t.formatMessage(
                              {
                                id: `learningBlock.waterPhaseDiagram.caption.sublimation.vapor`,
                                defaultMessage: `Cool to {temperature} °C to deposit; liquid is unavailable`,
                              },
                              { temperature: a },
                            )
                        : n.transition === `melting`
                          ? o == null
                            ? t.formatMessage(
                                {
                                  id: `learningBlock.waterPhaseDiagram.caption.melting`,
                                  defaultMessage: `Warm to {temperature} °C to melt`,
                                },
                                { temperature: a },
                              )
                            : t.formatMessage(
                                {
                                  id: `learningBlock.waterPhaseDiagram.caption.melting.pressure`,
                                  defaultMessage: `Warm to {temperature} °C or raise pressure above {pressure} kPa to melt`,
                                },
                                { temperature: a, pressure: o },
                              )
                          : n.transition === `vaporization`
                            ? n.phase === `vapor`
                              ? t.formatMessage(
                                  {
                                    id: `learningBlock.waterPhaseDiagram.caption.vaporization.vapor`,
                                    defaultMessage: `Cool to {temperature} °C or raise pressure above {pressure} kPa to condense`,
                                  },
                                  { temperature: a, pressure: o },
                                )
                              : t.formatMessage(
                                  {
                                    id: `learningBlock.waterPhaseDiagram.caption.vaporization.liquid`,
                                    defaultMessage: `Warm to {temperature} °C or lower pressure below {pressure} kPa to vaporize`,
                                  },
                                  { temperature: a, pressure: o },
                                )
                            : n.phase === `liquid`
                              ? t.formatMessage({
                                  id: `learningBlock.waterPhaseDiagram.caption.highPressureLiquid`,
                                  defaultMessage: `Heating reaches a supercritical fluid without boiling`,
                                })
                              : t.formatMessage({
                                  id: `learningBlock.waterPhaseDiagram.caption.hotVapor`,
                                  defaultMessage: `Pressure cannot condense vapor above critical T`,
                                })),
          (0, B.jsx)(u, {
            reserveLines: 2,
            children: (0, B.jsx)(c, {
              content: t.formatMessage(
                {
                  id: `learningBlock.waterPhaseDiagram.caption.state`,
                  defaultMessage: `{phase} — {takeaway}`,
                },
                { phase: i, takeaway: s },
              ),
            }),
          })
        );
      }),
      (de = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          { isWideLayout: a, visualizationRef: o } = re({
            disabled: i,
            minWidth: 480,
          }),
          s = P(T(e)),
          c = Math.log10(s.pressure_kpa),
          l = q + 0.03,
          u = [
            { x: N(10 ** l), y: l },
            ...E.filter((e) => e.pressure_kpa > y.min).map((e) => ({
              x: e.temperature_c,
              y: Math.log10(e.pressure_kpa),
            })),
          ],
          d = D.map((e) => ({
            x: e.temperature_c,
            y: Math.log10(e.pressure_kpa),
          })),
          f = Array.from({ length: 24 }, (e, t) => {
            let n = Y + ((J - Y) * t) / 23;
            return { x: M(10 ** n), y: n };
          }),
          p = [
            {
              points: [
                { x: v.min, y: J },
                { x: v.min, y: q },
                ...u,
                ...f.slice(1),
              ],
              fill: U,
              stroke: `transparent`,
            },
            {
              points: [
                ...f,
                { x: v.max, y: J },
                { x: 374, y: X },
                ...d.slice(0, -1).reverse(),
              ],
              fill: W,
              stroke: `transparent`,
            },
            {
              points: [
                { x: v.min, y: q },
                { x: v.max, y: q },
                { x: v.max, y: X },
                ...d.slice().reverse(),
                ...u.slice(0, -1).reverse(),
              ],
              fill: G,
              stroke: `transparent`,
            },
            {
              points: [
                { x: 374, y: X },
                { x: v.max, y: X },
                { x: v.max, y: J },
                { x: 374, y: J },
              ],
              fill: K,
              stroke: `transparent`,
            },
          ],
          m = i
            ? [
                {
                  from: { x: -62, y: 3.1 },
                  to: { x: -62, y: 3.1 },
                  stroke: `transparent`,
                  label: n.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.phase.ice.thumbnail`,
                    defaultMessage: `S`,
                  }),
                  labelStyle: `foreground_text`,
                  labelPlacement: `right`,
                },
                {
                  from: { x: 110, y: 3.45 },
                  to: { x: 110, y: 3.45 },
                  stroke: `transparent`,
                  label: n.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.phase.liquid.thumbnail`,
                    defaultMessage: `L`,
                  }),
                  labelStyle: `foreground_text`,
                  labelPlacement: `right`,
                },
                {
                  from: { x: 150, y: -1.75 },
                  to: { x: 150, y: -1.75 },
                  stroke: `transparent`,
                  label: n.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.phase.vapor.thumbnail`,
                    defaultMessage: `V`,
                  }),
                  labelStyle: `foreground_text`,
                  labelPlacement: `right`,
                },
              ]
            : [
                {
                  from: { x: -65, y: 3.22 },
                  to: { x: -65, y: 3.22 },
                  stroke: `transparent`,
                  label: n.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.phase.ice.short`,
                    defaultMessage: `Ice`,
                  }),
                  labelStyle: `foreground_text`,
                  labelPlacement: `right`,
                },
                {
                  from: { x: 92, y: 3.02 },
                  to: { x: 92, y: 3.02 },
                  stroke: `transparent`,
                  label: n.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.phase.liquid.short`,
                    defaultMessage: `Liquid`,
                  }),
                  labelStyle: `foreground_text`,
                  labelPlacement: `right`,
                },
                {
                  from: { x: 145, y: -1.7 },
                  to: { x: 145, y: -1.7 },
                  stroke: `transparent`,
                  label: n.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.phase.vapor.short`,
                    defaultMessage: `Vapor`,
                  }),
                  labelStyle: `foreground_text`,
                  labelPlacement: `right`,
                },
                {
                  from: { x: 424, y: 4.92 },
                  to: { x: 424, y: 4.92 },
                  stroke: `transparent`,
                  label: n.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.phase.supercritical.short`,
                    defaultMessage: `SCF`,
                  }),
                  labelStyle: `foreground_text`,
                  labelPlacement: `left`,
                },
                {
                  from: { x: b, y: Y },
                  to: { x: b, y: Y },
                  stroke: `transparent`,
                  label: n.formatMessage(
                    {
                      id: `learningBlock.waterPhaseDiagram.triple.label`,
                      defaultMessage: `Triple · {temperature} °C · {pressure} kPa`,
                    },
                    { temperature: $(n, b), pressure: Q(n, x) },
                  ),
                  labelStyle: `foreground_text`,
                  labelPlacement: `right`,
                  labelOffsetPx: 7,
                },
                {
                  from: { x: 374, y: X },
                  to: { x: 374, y: X },
                  stroke: `transparent`,
                  label: n.formatMessage(
                    {
                      id: `learningBlock.waterPhaseDiagram.critical.label`,
                      defaultMessage: `Critical · {temperature} °C · {pressure} MPa`,
                    },
                    {
                      temperature: $(n, 374),
                      pressure: n.formatNumber(S / 1e3, {
                        maximumFractionDigits: 1,
                      }),
                    },
                  ),
                  labelStyle: `foreground_text`,
                  labelPlacement: `left`,
                  labelOffsetPx: 7,
                },
              ],
          ee = [
            {
              from: { x: v.min, y: c },
              to: { x: s.temperature_c, y: c },
              kind: `guide`,
              stroke: H,
              strokeWidth: i ? 1 : 1.2,
              strokeDasharray: `4 4`,
            },
            {
              from: { x: s.temperature_c, y: q },
              to: { x: s.temperature_c, y: c },
              kind: `guide`,
              stroke: H,
              strokeWidth: i ? 1 : 1.2,
              strokeDasharray: `4 4`,
            },
            ...(i || a ? m : m.slice(0, 4)),
          ],
          h = [
            {
              x: s.temperature_c,
              y: c,
              appearance: {
                fill: H,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 1 : 1.5,
                radius: i ? 3.6 : 4.5,
              },
            },
            {
              x: b,
              y: Y,
              appearance: { fill: V, stroke: `var(--bg-primary)`, radius: 3.1 },
            },
            {
              x: 374,
              y: X,
              appearance: { fill: V, stroke: `var(--bg-primary)`, radius: 3.1 },
            },
          ],
          g = n.formatMessage(
            {
              id: `learningBlock.waterPhaseDiagram.visualization.aria`,
              defaultMessage: `Water phase diagram. The selected state is {phase} at {temperature} degrees Celsius and {pressure} kilopascals. The triple point is {tripleTemperature} degrees Celsius and {triplePressure} kilopascals; the liquid-vapor curve ends at the critical point, {criticalTemperature} degrees Celsius and {criticalPressure} megapascals.`,
            },
            {
              phase: Z(n, s.phase),
              temperature: $(n, s.temperature_c),
              pressure: Q(n, s.pressure_kpa),
              tripleTemperature: $(n, b),
              triplePressure: Q(n, x),
              criticalTemperature: $(n, 374),
              criticalPressure: n.formatNumber(S / 1e3, {
                maximumFractionDigits: 1,
              }),
            },
          ),
          _ = () =>
            (0, B.jsx)(te, {
              ...ne(t),
              className: i ? `h-full` : void 0,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: v.min, xMax: v.max, yMin: q, yMax: J },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              polygons: p,
              series: [
                {
                  id: `sublimation`,
                  kind: `polyline`,
                  points: u,
                  stroke: V,
                  strokeWidth: 2.1,
                },
                {
                  id: `fusion`,
                  kind: `polyline`,
                  points: f,
                  stroke: V,
                  strokeWidth: 2.1,
                },
                {
                  id: `vaporization`,
                  kind: `polyline`,
                  points: d,
                  stroke: V,
                  strokeWidth: 2.1,
                },
              ],
              segments: ee,
              points: h,
              annotations: i
                ? void 0
                : [
                    {
                      kind: `horizontalLineWithLabel`,
                      y: ce,
                      label: a
                        ? n.formatMessage(
                            {
                              id: `learningBlock.waterPhaseDiagram.atm.label`,
                              defaultMessage: `1 atm · {melting} °C / {boiling} °C`,
                            },
                            { melting: $(n, 0), boiling: $(n, 100) },
                          )
                        : ``,
                      labelStyle: `foreground_text`,
                      line: `dashed`,
                      anchor: `left`,
                      offsetPx: -12,
                    },
                  ],
              ariaLabel: g,
              showCoordinateTooltip: !1,
              seriesStrokeWidthScale: i ? 1.2 : 1,
              xAxisLabel: i
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.axis.temperature`,
                    defaultMessage: `Temperature (°C)`,
                  }),
              xAxisLabelFormat: `text`,
              xAxisLabelPlacement: `frame`,
              yAxisLabel: i
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.waterPhaseDiagram.axis.pressure`,
                    defaultMessage: `P · log₁₀(kPa)`,
                  }),
              yAxisLabelFormat: `text`,
            });
        return i
          ? _()
          : (0, B.jsx)(`div`, {
              ref: o,
              className: `${R.visualization} text-token-text-primary w-full`,
              "data-learning-block-time-loop": ``,
              children: _(),
            });
      }));
  }))();
}
fe();
export {
  ue as WaterPhaseDiagramCaption,
  le as WaterPhaseDiagramControls,
  de as WaterPhaseDiagramVisualization,
};
//# sourceMappingURL=visualization-bb901fe1f966.js.map
