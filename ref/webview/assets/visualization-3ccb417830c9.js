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
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./type-a0444b690340.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (x(),
      (S = { ...b.parameters.dose_mg, step: 0.25 }),
      (C = { ...b.parameters.elimination_half_life_hours, step: 0.25 }),
      (w = b.parameters.minimum_effective_concentration),
      (T = b.parameters.minimum_toxic_concentration),
      (E = 1.2),
      (D = 50),
      (O = 192),
      (k = (e, t, n) => Math.min(n, Math.max(t, e))),
      (A = (e, t) => (Number.isFinite(e) ? e : t)),
      (j = (e) => ({
        dose_mg: k(A(e.dose_mg, S.defaultValue), S.min, S.max),
        elimination_half_life_hours: k(
          A(e.elimination_half_life_hours, C.defaultValue),
          C.min,
          C.max,
        ),
        minimum_effective_concentration: k(
          A(e.minimum_effective_concentration, w.defaultValue),
          w.min,
          w.max,
        ),
        minimum_toxic_concentration: k(
          A(e.minimum_toxic_concentration, T.defaultValue),
          T.min,
          T.max,
        ),
      })),
      (M = (e, t, n) => {
        let r = Math.LN2 / n;
        return (
          (t / D) * (E / (E - r)) * (Math.exp(-r * e) - Math.exp(-1.2 * e))
        );
      }),
      (N = (e, t, n, r, i, a) => {
        let o = t,
          s = n;
        for (let t = 0; t < 52; t += 1) {
          let t = (o + s) / 2;
          M(t, r, i) >= e === a ? (s = t) : (o = t);
        }
        return (o + s) / 2;
      }),
      (P = (e) => {
        let t = j(e),
          n = Math.LN2 / t.elimination_half_life_hours,
          r = Math.log(E / n) / (E - n),
          i = M(r, t.dose_mg, t.elimination_half_life_hours),
          a =
            (t.dose_mg / D) *
            (E / (E - n)) *
            ((1 - Math.exp(-n * 48)) / n - (1 - Math.exp(-1.2 * 48)) / E),
          o = t.dose_mg / D / n,
          s = Array.from({ length: 193 }, (e, n) => {
            let r = (48 * n) / O;
            return { x: r, y: M(r, t.dose_mg, t.elimination_half_life_hours) };
          }),
          c,
          l;
        if (i > t.minimum_effective_concentration) {
          c = N(
            t.minimum_effective_concentration,
            0,
            r,
            t.dose_mg,
            t.elimination_half_life_hours,
            !0,
          );
          let e = r;
          for (
            ;
            M(e, t.dose_mg, t.elimination_half_life_hours) >
            t.minimum_effective_concentration;

          )
            e *= 2;
          l = N(
            t.minimum_effective_concentration,
            r,
            e,
            t.dose_mg,
            t.elimination_half_life_hours,
            !1,
          );
        }
        return {
          values: t,
          curve: s,
          cmax: i,
          tmaxHours: r,
          auc: a,
          aucTotal: o,
          onsetHours: c,
          offsetHours: l,
          timeAboveEffectiveHours: c == null || l == null ? 0 : l - c,
          peakAboveToxic: i >= t.minimum_toxic_concentration,
        };
      }));
  }))();
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = `_root_1645s_1`), (L = { root: I }));
  }))();
}
var z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (o(),
      n(),
      s(),
      m(),
      d(),
      g(),
      v(),
      F(),
      R(),
      (z = i()),
      (B = `var(--learning-block-color-primary)`),
      (V = `var(--learning-block-accent-surface)`),
      (H = `color-mix(in srgb, var(--learning-block-color-secondary) 18%, transparent)`),
      (U = `var(--text-secondary)`),
      (W = `var(--learning-block-accent)`),
      (G = ({ values: e, setValues: n }) => {
        let i = r(),
          o = j(e),
          s = p(i),
          c = i.formatMessage({
            id: `learningBlock.pharmacokineticCurve.unit.milligrams`,
            defaultMessage: `mg`,
          }),
          u = i.formatMessage({
            id: `learningBlock.pharmacokineticCurve.unit.hours`,
            defaultMessage: `h`,
          });
        return (0, z.jsx)(l, {
          screenReaderContent: (0, z.jsx)(t, {
            id: `learningBlock.pharmacokineticCurve.controlsHelp`,
            defaultMessage: `Dose and elimination half-life sliders redraw the single-dose concentration curve while the effective and toxic concentration limits stay fixed.`,
          }),
          children: (0, z.jsx)(h, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.pharmacokineticCurve.dose`,
                  defaultMessage: `Single dose`,
                }),
                unit: c,
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.dose_mg,
                ...s,
                onChange: (e) =>
                  n(
                    { ...o, dose_mg: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.pharmacokineticCurve.halfLife`,
                  defaultMessage: `Half-life`,
                }),
                unit: u,
                min: C.min,
                max: C.max,
                step: C.step,
                value: o.elimination_half_life_hours,
                ...s,
                onChange: (e) =>
                  n(
                    { ...o, elimination_half_life_hours: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        let t = r(),
          n = P(e),
          i = (e, n = 1) =>
            t.formatNumber(e, { maximumFractionDigits: n, useGrouping: !1 }),
          a = n.peakAboveToxic
            ? t.formatMessage({
                id: `learningBlock.pharmacokineticCurve.peakRisk`,
                defaultMessage: `peak ≥ toxic`,
              })
            : n.timeAboveEffectiveHours === 0
              ? t.formatMessage({
                  id: `learningBlock.pharmacokineticCurve.insufficient`,
                  defaultMessage: `peak < effective`,
                })
              : t.formatMessage({
                  id: `learningBlock.pharmacokineticCurve.withinWindow`,
                  defaultMessage: `peak within window`,
                }),
          o = t.formatMessage(
            {
              id: `learningBlock.pharmacokineticCurve.summary`,
              defaultMessage: `Cmax {cmax} mg/L · Tmax {tmax} h · AUC0–48 {auc} mg·h/L · {status}`,
            },
            {
              cmax: i(n.cmax, 2),
              tmax: i(n.tmaxHours, 1),
              auc: i(n.auc, 1),
              status: a,
            },
          );
        return (0, z.jsx)(u, {
          reserveLines: 2,
          children: (0, z.jsx)(c, { content: o }),
        });
      }),
      (q = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = n === `thumbnail`,
          o = P(e),
          {
            minimum_effective_concentration: s,
            minimum_toxic_concentration: c,
          } = o.values,
          l = i.formatMessage({
            id: `learningBlock.pharmacokineticCurve.cmax`,
            defaultMessage: `Cmax`,
          }),
          u = i.formatMessage({
            id: `learningBlock.pharmacokineticCurve.tmax`,
            defaultMessage: `Tmax`,
          }),
          d = i.formatMessage({
            id: `learningBlock.pharmacokineticCurve.aucShaded`,
            defaultMessage: `AUC`,
          }),
          p =
            o.curve.find((e) => e.x >= o.tmaxHours + 5) ??
            o.curve[o.curve.length - 1],
          m = [
            {
              from: { x: 0, y: o.cmax },
              to: { x: o.tmaxHours, y: o.cmax },
              kind: `guide`,
              stroke: U,
              strokeWidth: 1.2,
              strokeDasharray: `4 4`,
            },
            ...(a
              ? []
              : [
                  {
                    from: { x: o.tmaxHours, y: 0 },
                    to: { x: o.tmaxHours, y: 0 },
                    kind: `guide`,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: u,
                    labelStyle: `foreground_text`,
                    labelPlacement: `above`,
                    labelOffsetPx: 1,
                  },
                  {
                    from: { x: p.x, y: Math.max(0.7, p.y * 0.38) },
                    to: { x: p.x, y: Math.max(0.7, p.y * 0.38) },
                    kind: `guide`,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: d,
                    labelStyle: `foreground_text`,
                    labelPlacement: `right`,
                    labelOffsetPx: 3,
                  },
                ]),
            {
              from: { x: o.tmaxHours, y: 0 },
              to: { x: o.tmaxHours, y: o.cmax },
              kind: `guide`,
              stroke: U,
              strokeWidth: 1.2,
              strokeDasharray: `4 4`,
            },
          ];
        (a &&
          m.push(
            {
              from: { x: 0, y: c },
              to: { x: 48, y: c },
              kind: `guide`,
              stroke: U,
              strokeWidth: 3,
              strokeDasharray: `4 4`,
            },
            {
              from: { x: 0, y: s },
              to: { x: 48, y: s },
              kind: `guide`,
              stroke: U,
              strokeWidth: 3,
              strokeDasharray: `4 4`,
            },
          ),
          o.onsetHours != null &&
            o.offsetHours != null &&
            m.push({
              from: { x: o.onsetHours, y: s },
              to: { x: Math.min(o.offsetHours, 48), y: s },
              kind: `measurement`,
              stroke: W,
              strokeWidth: a ? 5 : 2.4,
            }));
        let h = i.formatMessage(
            {
              id: `learningBlock.pharmacokineticCurve.visualization`,
              defaultMessage: `Single-dose plasma concentration curve. Dose {doseCount, plural, one {{dose} milligram} other {{dose} milligrams}} and elimination half-life {halfLifeCount, plural, one {{halfLife} hour} other {{halfLife} hours}} produce Cmax {cmaxCount, plural, one {{cmax} milligram per liter} other {{cmax} milligrams per liter}} at Tmax {tmaxCount, plural, one {{tmax} hour} other {{tmax} hours}}, exposure through 48 hours {aucCount, plural, one {{auc} milligram hour per liter} other {{auc} milligram hours per liter}}, and {durationCount, plural, one {{duration} hour} other {{duration} hours}} above the minimum effective concentration. Absorption dominates the rise, the rates balance at the peak, and elimination dominates the decline. The effective guide is {effectiveCount, plural, one {{effective} milligram per liter} other {{effective} milligrams per liter}} and the toxic guide is {toxicCount, plural, one {{toxic} milligram per liter} other {{toxic} milligrams per liter}}.`,
            },
            {
              doseCount: f(o.values.dose_mg, { maximumFractionDigits: 2 }),
              cmaxCount: f(o.cmax, { maximumFractionDigits: 2 }),
              aucCount: f(o.auc, { maximumFractionDigits: 1 }),
              effectiveCount: f(s, { maximumFractionDigits: 1 }),
              toxicCount: f(c, { maximumFractionDigits: 1 }),
              dose: i.formatNumber(o.values.dose_mg, {
                maximumFractionDigits: 2,
              }),
              halfLife: i.formatNumber(o.values.elimination_half_life_hours, {
                maximumFractionDigits: 2,
              }),
              halfLifeCount: f(o.values.elimination_half_life_hours, {
                maximumFractionDigits: 2,
              }),
              cmax: i.formatNumber(o.cmax, { maximumFractionDigits: 2 }),
              tmax: i.formatNumber(o.tmaxHours, { maximumFractionDigits: 1 }),
              tmaxCount: f(o.tmaxHours, { maximumFractionDigits: 1 }),
              auc: i.formatNumber(o.auc, { maximumFractionDigits: 1 }),
              duration: i.formatNumber(o.timeAboveEffectiveHours, {
                maximumFractionDigits: 1,
              }),
              durationCount: f(o.timeAboveEffectiveHours, {
                maximumFractionDigits: 1,
              }),
              effective: i.formatNumber(s, { maximumFractionDigits: 1 }),
              toxic: i.formatNumber(c, { maximumFractionDigits: 1 }),
            },
          ),
          g = Math.min(
            48,
            Math.max(28, (o.offsetHours ?? o.tmaxHours * 8) * 1.18),
          ),
          v = Math.max(c * 1.08, o.cmax * 1.15);
        return (0, z.jsxs)(`div`, {
          className: `text-token-text-primary w-full ${L.root} ${a ? `h-full` : ``}`,
          "data-learning-block-wide-width": `full`,
          children: [
            a
              ? null
              : (0, z.jsxs)(`div`, {
                  className: `text-token-text-secondary flex items-center justify-between gap-x-2 text-xs font-semibold`,
                  children: [
                    (0, z.jsx)(`span`, {
                      className: `whitespace-nowrap`,
                      children: (0, z.jsx)(t, {
                        id: `learningBlock.pharmacokineticCurve.absorptionDominant`,
                        defaultMessage: `Absorption ↑`,
                      }),
                    }),
                    (0, z.jsx)(`span`, {
                      className: `text-center whitespace-nowrap`,
                      children: (0, z.jsx)(t, {
                        id: `learningBlock.pharmacokineticCurve.peakBalance`,
                        defaultMessage: `Rates equal`,
                      }),
                    }),
                    (0, z.jsx)(`span`, {
                      className: `text-right whitespace-nowrap`,
                      children: (0, z.jsx)(t, {
                        id: `learningBlock.pharmacokineticCurve.eliminationDominant`,
                        defaultMessage: `Elimination ↓`,
                      }),
                    }),
                  ],
                }),
            (0, z.jsx)(_, {
              ...y(n),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: a ? g : 48, yMin: 0, yMax: a ? v : 9 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: a,
              },
              series: [
                {
                  id: `plasma-concentration`,
                  kind: `polyline`,
                  points: o.curve,
                  stroke: B,
                  strokeWidth: a ? 7 : 2.7,
                },
              ],
              polygons: [
                {
                  kind: `highlight`,
                  points: [
                    { x: 0, y: s },
                    { x: a ? g : 48, y: s },
                    { x: a ? g : 48, y: c },
                    { x: 0, y: c },
                  ],
                  fill: H,
                  opacity: a ? 1 : 0.78,
                  stroke: `transparent`,
                },
                {
                  kind: `highlight`,
                  points: [{ x: 0, y: 0 }, ...o.curve, { x: 48, y: 0 }],
                  fill: V,
                  opacity: a ? 1 : 0.82,
                  stroke: `transparent`,
                },
              ],
              points: [
                {
                  x: o.tmaxHours,
                  y: o.cmax,
                  label: a ? void 0 : l,
                  labelPosition: o.cmax < 2 ? `above` : `right`,
                  labelStyle: `active_pill`,
                  appearance: {
                    fill: W,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: a ? 3 : 1.5,
                    radius: a ? 7 : 4,
                  },
                },
                ...(o.onsetHours == null || o.offsetHours == null
                  ? []
                  : [
                      {
                        x: o.onsetHours,
                        y: s,
                        appearance: {
                          fill: W,
                          stroke: `var(--bg-primary)`,
                          strokeWidth: a ? 2.5 : 1.2,
                          radius: a ? 5 : 3,
                        },
                      },
                      {
                        x: Math.min(o.offsetHours, 48),
                        y: s,
                        appearance: {
                          fill: W,
                          stroke: `var(--bg-primary)`,
                          strokeWidth: a ? 2.5 : 1.2,
                          radius: a ? 5 : 3,
                        },
                      },
                    ]),
              ],
              segments: m,
              annotations: a
                ? void 0
                : [
                    {
                      kind: `horizontalLineWithLabel`,
                      y: c,
                      label: i.formatMessage({
                        id: `learningBlock.pharmacokineticCurve.toxicGuide`,
                        defaultMessage: `Toxic`,
                      }),
                      line: `dashed`,
                    },
                    {
                      kind: `horizontalLineWithLabel`,
                      y: s,
                      label: i.formatMessage(
                        {
                          id: `learningBlock.pharmacokineticCurve.effectiveGuide`,
                          defaultMessage: `Effective · {duration} h`,
                        },
                        {
                          duration: i.formatNumber(o.timeAboveEffectiveHours, {
                            maximumFractionDigits: 1,
                            useGrouping: !1,
                          }),
                        },
                      ),
                      line: `dashed`,
                    },
                  ],
              ariaLabel: h,
              showCoordinateTooltip: !1,
              seriesStrokeWidthScale: a ? 1.25 : 1,
              xAxisLabel: a
                ? void 0
                : i.formatMessage({
                    id: `learningBlock.pharmacokineticCurve.timeAxis`,
                    defaultMessage: `Time (h)`,
                  }),
              yAxisLabel: a
                ? void 0
                : i.formatMessage({
                    id: `learningBlock.pharmacokineticCurve.concentrationAxis`,
                    defaultMessage: `Conc. (mg/L)`,
                  }),
            }),
          ],
        });
      }));
  }))();
}
J();
export {
  K as PharmacokineticCurveCaption,
  G as PharmacokineticCurveControls,
  q as PharmacokineticCurveVisualization,
};
//# sourceMappingURL=visualization-3ccb417830c9.js.map
