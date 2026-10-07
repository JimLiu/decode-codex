import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
var S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    ((S = { min: 0, max: 800, step: 10, defaultValue: 300 }),
      (C = { min: -120, max: 120, defaultValue: 60 }),
      (w = { min: -240, max: 240, defaultValue: 150 }),
      (T = 2e5),
      (E = (e, t, n) => Math.min(n, Math.max(t, e))),
      (D = (e, t, n, r) => (Number.isFinite(e) ? E(e ?? t, n, r) : t)),
      (O = (e, t) => (e < 0 ? (t < 0 ? 3 : 0) : t < 0 ? 1 : 2)),
      (k = (e, t) => {
        let n = e === 0 || t === 0 ? null : (1e3 * Math.abs(e)) / Math.abs(t),
          r = Math.min(T, Math.max(S.max, (n ?? 0) * 1.25)),
          i = S.step;
        return { min: S.min, max: Math.min(T, Math.ceil(r / i) * i), step: i };
      }),
      (A = (e) => {
        let t = D(e.delta_h_kj_per_mol, C.defaultValue, C.min, C.max),
          n = D(e.delta_s_j_per_mol_k, w.defaultValue, w.min, w.max),
          r = k(t, n),
          i =
            e.signCase === 0 ||
            e.signCase === 1 ||
            e.signCase === 2 ||
            e.signCase === 3
              ? e.signCase
              : O(t, n),
          a =
            t === 0 && n === 0
              ? 2
              : t === 0
                ? i === 0 || i === 2
                  ? 2
                  : 1
                : n === 0
                  ? i === 0 || i === 3
                    ? 0
                    : 2
                  : i;
        return {
          delta_h_kj_per_mol: t,
          delta_s_j_per_mol_k: n,
          temperature: D(e.temperature, S.defaultValue, r.min, r.max),
          signCase: a,
        };
      }),
      (j = [
        { h: -1, s: 1 },
        { h: 1, s: -1 },
        { h: 1, s: 1 },
        { h: -1, s: -1 },
      ]),
      (M = (e) => {
        let t = A(e),
          n = Math.abs(t.delta_h_kj_per_mol),
          r = Math.abs(t.delta_s_j_per_mol_k),
          i = k(t.delta_h_kj_per_mol, t.delta_s_j_per_mol_k),
          a = j.map((e, a) => {
            let o = e.h * n,
              s = e.s * r,
              c = (e) => o - (e * s) / 1e3,
              l = s === 0 ? null : (1e3 * o) / s;
            return {
              signCase: a,
              deltaH: o,
              deltaS: s,
              atZero: c(0),
              atMaximum: c(i.max),
              atTemperature: c(t.temperature),
              crossover: l !== null && l > 0 ? l : null,
            };
          }),
          o = a[t.signCase],
          s = 2 ** -52 * Math.max(1, Math.abs(o.deltaH)) * 8,
          c =
            Math.abs(o.atTemperature) <= s
              ? `equilibrium`
              : o.atTemperature < 0
                ? `favorable`
                : `unfavorable`,
          l =
            r === 0
              ? `constant`
              : n === 0
                ? o.deltaS > 0
                  ? `always`
                  : `never`
                : t.signCase === 0
                  ? `always`
                  : t.signCase === 1
                    ? `never`
                    : t.signCase === 2
                      ? `high`
                      : `low`;
        return {
          ...t,
          temperatureMaximum: i.max,
          temperatureStep: i.step,
          lines: a,
          selected: o,
          favorability: c,
          classification: l,
        };
      }));
  }))();
}
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (l(),
      n(),
      a(),
      d(),
      m(),
      b(),
      g(),
      v(),
      N(),
      (P = i()),
      (F = [
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-third)`,
        `var(--learning-block-accent)`,
        `var(--learning-block-color-companion)`,
      ]),
      (I = f([
        { value: 0, label: `(-,+)` },
        { value: 1, label: `(+,-)` },
        { value: 2, label: `(+,+)` },
        { value: 3, label: `(-,-)` },
      ])),
      (L = f([
        { value: 2, label: `(0,+)` },
        { value: 1, label: `(0,-)` },
      ])),
      (R = f([
        { value: 0, label: `(-,0)` },
        { value: 2, label: `(+,0)` },
      ])),
      (z = f([{ value: 2, label: `(0,0)` }])),
      (B = [
        { label: `(−,+)`, colorIndex: 0 },
        { label: `(+,−)`, colorIndex: 1 },
        { label: `(+,+)`, colorIndex: 2 },
        { label: `(−,−)`, colorIndex: 3 },
        { label: `(0,+)`, colorIndex: 2 },
        { label: `(0,−)`, colorIndex: 1 },
        { label: `(−,0)`, colorIndex: 0 },
        { label: `(+,0)`, colorIndex: 2 },
        { label: `(0,0)`, colorIndex: 2 },
      ]),
      (V = (e) => {
        let t = Math.abs(e);
        return t !== 0 && (t < 0.001 || t >= 1e6) ? 3 : 4;
      }),
      (H = (e) => u(e, { maximumSignificantDigits: V(e) })),
      (U = (e, t) => {
        if (t === 0) return e.formatNumber(0);
        let n = V(t);
        return e.formatNumber(t, {
          notation: n === 3 ? `scientific` : `standard`,
          maximumSignificantDigits: n,
          useGrouping: !1,
        });
      }),
      (W = (e, t) => U(e, t / 1e3)),
      (G = (e) => (e < 0 ? `−` : e > 0 ? `+` : `0`)),
      (K = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.deltaGVsTemperature.case.label`,
            defaultMessage: `ΔH {enthalpySign}, ΔS {entropySign}`,
          },
          { enthalpySign: G(t.deltaH), entropySign: G(t.deltaS) },
        )),
      (q = (e) => `(${G(e.deltaH)},${G(e.deltaS)})`),
      (J = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = M(e),
          o = F[a.signCase],
          s = a.selected.crossover,
          c = s !== null && s <= a.temperatureMaximum,
          l =
            a.delta_h_kj_per_mol === 0 && a.delta_s_j_per_mol_k === 0
              ? [a.lines[2]]
              : a.delta_h_kj_per_mol === 0
                ? [a.lines[2], a.lines[1]]
                : a.delta_s_j_per_mol_k === 0
                  ? [a.lines[0], a.lines[2]]
                  : a.lines,
          u =
            Math.ceil(
              (Math.max(...l.map((e) => Math.abs(e.atMaximum)), 160) * 1.15) /
                20,
            ) * 20,
          d = u * 0.82,
          f =
            a.favorability === `favorable`
              ? n.formatMessage({
                  id: `learningBlock.deltaGVsTemperature.status.favorable`,
                  defaultMessage: `favorable`,
                })
              : a.favorability === `unfavorable`
                ? n.formatMessage({
                    id: `learningBlock.deltaGVsTemperature.status.unfavorable`,
                    defaultMessage: `unfavorable`,
                  })
                : n.formatMessage({
                    id: `learningBlock.deltaGVsTemperature.status.equilibrium`,
                    defaultMessage: `equilibrium`,
                  });
        return (0, P.jsx)(_, {
          ...y(t),
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: S.min,
              xMax: a.temperatureMaximum,
              yMin: -u,
              yMax: u,
            },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          polygons: [
            {
              points: [
                { x: 0, y: 0 },
                { x: a.temperatureMaximum, y: 0 },
                { x: a.temperatureMaximum, y: u },
                { x: 0, y: u },
              ],
              fill: `color-mix(in srgb, var(--learning-block-color-third) 12%, transparent)`,
              stroke: `transparent`,
            },
            {
              points: [
                { x: 0, y: -u },
                { x: a.temperatureMaximum, y: -u },
                { x: a.temperatureMaximum, y: 0 },
                { x: 0, y: 0 },
              ],
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 11%, transparent)`,
              stroke: `transparent`,
            },
          ],
          series: (i ? [a.selected] : l).map((e) => ({
            id: `delta-g-${e.signCase}`,
            kind: `line-segment`,
            from: { x: 0, y: e.atZero },
            to: { x: a.temperatureMaximum, y: e.atMaximum },
            stroke: F[e.signCase],
            strokeWidth: i ? 4 : e.signCase === a.signCase ? 3 : 2,
            opacity: 1,
          })),
          segments: [
            {
              from: { x: a.temperature, y: -u },
              to: { x: a.temperature, y: u },
              kind: `guide`,
              stroke: `var(--text-secondary)`,
              strokeWidth: i ? 1.5 : 1.1,
              strokeDasharray: `4 4`,
              opacity: 0.8,
            },
            ...(c && !i
              ? [
                  {
                    from: { x: s, y: -u },
                    to: { x: s, y: u },
                    kind: `guide`,
                    stroke: o,
                    strokeWidth: 1,
                    strokeDasharray: `2 5`,
                    opacity: 0.7,
                  },
                ]
              : []),
          ],
          points: [
            {
              x: a.temperature,
              y: a.selected.atTemperature,
              appearance: {
                fill: o,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 1 : 1.5,
                radius: i ? 3.2 : 4.3,
              },
            },
            ...(c
              ? [
                  {
                    x: s,
                    y: 0,
                    label: i
                      ? void 0
                      : n.formatMessage(
                          {
                            id: `learningBlock.deltaGVsTemperature.crossover`,
                            defaultMessage: `T* = {temperature} K`,
                          },
                          { temperature: U(n, s) },
                        ),
                    labelPosition: `below`,
                    appearance: {
                      fill: `var(--bg-primary)`,
                      stroke: o,
                      strokeWidth: i ? 1 : 1.5,
                      radius: i ? 2.6 : 3.5,
                    },
                  },
                ]
              : []),
            ...(s !== null && !c && !i
              ? [
                  {
                    x: a.temperatureMaximum * 0.72,
                    y: 0,
                    label: n.formatMessage(
                      {
                        id: `learningBlock.deltaGVsTemperature.crossoverBeyondRange`,
                        defaultMessage: `T* > {temperature} K`,
                      },
                      { temperature: U(n, a.temperatureMaximum) },
                    ),
                    labelPosition: `above`,
                    appearance: {
                      fill: `transparent`,
                      stroke: `transparent`,
                      strokeWidth: 0,
                      radius: 0,
                    },
                  },
                ]
              : []),
          ],
          annotations: i
            ? []
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: d,
                  label: n.formatMessage({
                    id: `learningBlock.deltaGVsTemperature.region.unfavorable`,
                    defaultMessage: `Unfavorable · ΔG > 0`,
                  }),
                  labelStyle: `background_text`,
                  anchor: `center`,
                  line: `none`,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: -d,
                  label: n.formatMessage({
                    id: `learningBlock.deltaGVsTemperature.region.favorable`,
                    defaultMessage: `Favorable · ΔG < 0`,
                  }),
                  labelStyle: `background_text`,
                  anchor: `center`,
                  line: `none`,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: 0,
                  label: `\\Delta G=0`,
                  labelFormat: `katex`,
                  labelStyle: `background_text`,
                  anchor: `left`,
                  line: `dashed`,
                  offsetPx: 2,
                },
              ],
          legend: i
            ? void 0
            : B.map(({ label: e, colorIndex: t }) => ({
                label: e,
                stroke: F[t],
                active: l.some((t) => q(t) === e),
              })),
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.deltaGVsTemperature.axis.temperature`,
                defaultMessage: `Temperature (K)`,
              }),
          xAxisLabelFormat: `text`,
          xAxisLabelStyle: `foreground_text`,
          yAxisLabel: i ? void 0 : `ΔG`,
          yAxisLabelFormat: `text`,
          yAxisLabelStyle: `foreground_text`,
          yAxisLabelRotation: -90,
          showCoordinateTooltip: !1,
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.deltaGVsTemperature.visualization`,
              defaultMessage: `Gibbs free energy versus temperature plot. The selected {signCase} case at {temperatureCount, plural, one {{temperature} kelvin} other {{temperature} kelvin}} has ΔG {deltaGCount, plural, one {{deltaG} kilojoule per mole} other {{deltaG} kilojoules per mole}} and is {status}. {crossover}`,
            },
            {
              temperatureCount: H(a.temperature),
              deltaGCount: H(a.selected.atTemperature),
              signCase: K(n, a.selected),
              temperature: U(n, a.temperature),
              deltaG: U(n, a.selected.atTemperature),
              status: f,
              crossover:
                s === null
                  ? n.formatMessage({
                      id: `learningBlock.deltaGVsTemperature.aria.noCrossover`,
                      defaultMessage: `There is no positive-temperature crossover.`,
                    })
                  : n.formatMessage(
                      {
                        id: `learningBlock.deltaGVsTemperature.aria.crossover`,
                        defaultMessage: `The zero crossing is at {temperatureCount, plural, one {{temperature} kelvin} other {{temperature} kelvin}}.`,
                      },
                      { temperatureCount: H(s), temperature: U(n, s) },
                    ),
            },
          ),
        });
      }),
      (Y = ({ values: e, setValues: t }) => {
        let n = r(),
          i = M(e),
          a =
            i.delta_h_kj_per_mol === 0 && i.delta_s_j_per_mol_k === 0
              ? z
              : i.delta_h_kj_per_mol === 0
                ? L
                : i.delta_s_j_per_mol_k === 0
                  ? R
                  : I;
        return (0, P.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.deltaGVsTemperature.controls.help`,
            defaultMessage: `Choose an enthalpy and entropy sign case, then change absolute temperature to follow the selected Gibbs free-energy line.`,
          }),
          children: (0, P.jsx)(h, {
            inputs: [
              p(`signCase`, { min: 0, max: 3, step: 1 }, i, t, {
                options: a,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.deltaGVsTemperature.controls.signCase`,
                  defaultMessage: `Enthalpy and entropy signs`,
                }),
                variable: `\\Delta H/\\Delta S`,
                variableFormat: `katex`,
              }),
              p(
                `temperature`,
                { ...S, max: i.temperatureMaximum, step: i.temperatureStep },
                i,
                t,
                {
                  variable: `T`,
                  variableFormat: `katex`,
                  unit: `K`,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.deltaGVsTemperature.controls.temperature`,
                    defaultMessage: `Absolute temperature`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (X = ({ values: e }) => {
        let n = r(),
          i = M(e),
          a =
            i.favorability === `favorable`
              ? n.formatMessage({
                  id: `learningBlock.deltaGVsTemperature.caption.favorable`,
                  defaultMessage: `favorable`,
                })
              : i.favorability === `unfavorable`
                ? n.formatMessage({
                    id: `learningBlock.deltaGVsTemperature.caption.unfavorable`,
                    defaultMessage: `unfavorable`,
                  })
                : n.formatMessage({
                    id: `learningBlock.deltaGVsTemperature.caption.equilibrium`,
                    defaultMessage: `at equilibrium`,
                  }),
          s =
            i.classification === `always`
              ? (0, P.jsx)(t, {
                  id: `learningBlock.deltaGVsTemperature.caption.alwaysCompact`,
                  defaultMessage: `{status}; ΔS + lowers ΔG · favorable for T > 0`,
                  values: { status: a },
                })
              : i.classification === `never`
                ? (0, P.jsx)(t, {
                    id: `learningBlock.deltaGVsTemperature.caption.neverCompact`,
                    defaultMessage: `{status}; ΔS − raises ΔG · unfavorable for T > 0`,
                    values: { status: a },
                  })
                : i.classification === `high`
                  ? (0, P.jsx)(t, {
                      id: `learningBlock.deltaGVsTemperature.caption.highCompact`,
                      defaultMessage: `{status}; ΔS + lowers ΔG · favorable above {temperature} K`,
                      values: {
                        status: a,
                        temperature: U(n, i.selected.crossover ?? 0),
                      },
                    })
                  : i.classification === `low`
                    ? (0, P.jsx)(t, {
                        id: `learningBlock.deltaGVsTemperature.caption.lowCompact`,
                        defaultMessage: `{status}; ΔS − raises ΔG · favorable below {temperature} K`,
                        values: {
                          status: a,
                          temperature: U(n, i.selected.crossover ?? 0),
                        },
                      })
                    : (0, P.jsx)(t, {
                        id: `learningBlock.deltaGVsTemperature.caption.constantCompact`,
                        defaultMessage: `{status}; ΔS = 0 keeps ΔG constant as T changes`,
                        values: { status: a },
                      });
        return (0, P.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, P.jsx)(o, {
              content: `\\Delta G=${x(U(n, i.selected.deltaH))}-${x(U(n, i.temperature))}\\left(${x(W(n, i.selected.deltaS))}\\right)=${x(U(n, i.selected.atTemperature))}\\;\\text{kJ/mol}`,
              format: `katex`,
            }),
            (0, P.jsx)(o, { content: s }),
          ],
        });
      }));
  }))();
}
Z();
export { X as Caption, Y as Controls, J as Visualization };
//# sourceMappingURL=visualization-d4f50a77c591.js.map
