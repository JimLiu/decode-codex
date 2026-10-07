import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
import { n as v, t as y } from "./type-3a57bdeab4d8.js";
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (y(),
      (b = v.parameters),
      (x = 0.082057),
      (S = 0.55),
      (C =
        b.solute_concentration_molar.max *
        b.vant_hoff_factor.max *
        x *
        b.temperature_kelvin.max),
      (w = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(r, Math.max(n, e)) : t),
      (T = (e) => {
        let t = w(
            e.solute_concentration_molar,
            b.solute_concentration_molar.defaultValue,
            b.solute_concentration_molar.min,
            b.solute_concentration_molar.max,
          ),
          n = w(
            e.vant_hoff_factor,
            b.vant_hoff_factor.defaultValue,
            b.vant_hoff_factor.min,
            b.vant_hoff_factor.max,
          ),
          r = w(
            e.temperature_kelvin,
            b.temperature_kelvin.defaultValue,
            b.temperature_kelvin.min,
            b.temperature_kelvin.max,
          ),
          i = w(e.counterpressure_ratio, 0, 0, 2),
          a = t * n,
          o = a * x * r,
          s = i * o,
          c = o - s,
          l = c * S,
          u = c - l,
          d = 1 - i,
          f = Math.abs(d) < 0.001 ? `balanced` : d > 0 ? `osmosis` : `reverse`,
          p =
            (a - b.solute_concentration_molar.min * b.vant_hoff_factor.min) /
            (b.solute_concentration_molar.max * b.vant_hoff_factor.max -
              b.solute_concentration_molar.min * b.vant_hoff_factor.min);
        return {
          solute_concentration_molar: t,
          vant_hoff_factor: n,
          temperature_kelvin: r,
          counterpressure_ratio: i,
          particleConcentrationMolar: a,
          osmoticPressureAtm: o,
          appliedPressureAtm: s,
          hydrostaticPressureAtm: l,
          residualPressureAtm: u,
          flowState: f,
          flowStrength: Math.min(1, Math.abs(u) / (C * 0.44999999999999996)),
          levelDifference: Math.max(
            -0.42,
            Math.min(0.72, d * (0.22 + (o / C) * 0.5)),
          ),
          soluteCount: Math.round(7 + 17 * p),
        };
      }));
  }))();
}
var D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (l(),
      n(),
      a(),
      f(),
      m(),
      g(),
      E(),
      y(),
      (D = i()),
      (O = [
        [-23, 0.08],
        [17, 0.12],
        [-2, 0.19],
        [27, 0.25],
        [-27, 0.31],
        [7, 0.36],
        [26, 0.43],
        [-16, 0.49],
        [13, 0.55],
        [-29, 0.62],
        [27, 0.67],
        [-5, 0.74],
        [18, 0.8],
        [-23, 0.86],
        [4, 0.93],
        [29, 0.97],
      ]),
      (k = [
        [387, 253],
        [359, 263],
        [394, 283],
        [367, 292],
        [374, 306],
        [351, 316],
        [380, 332],
        [337, 341],
      ]),
      (A = [
        [-18, 0.1],
        [23, 0.18],
        [-4, 0.3],
        [-28, 0.4],
        [17, 0.52],
        [-9, 0.64],
        [26, 0.78],
        [-21, 0.9],
      ]),
      (j = [
        [141, 260],
        [168, 281],
        [191, 309],
        [226, 331],
        [293, 342],
        [332, 319],
      ]),
      (M = (e) =>
        t(
          e === `balanced`
            ? {
                id: `learningBlock.osmoticPressure.flowBalanced`,
                defaultMessage: `Solvent crosses both ways with no net flow`,
              }
            : e === `reverse`
              ? {
                  id: `learningBlock.osmoticPressure.flowReverse`,
                  defaultMessage: `Net solvent flow reverses toward the pure-solvent side`,
                }
              : {
                  id: `learningBlock.osmoticPressure.flowForward`,
                  defaultMessage: `Net solvent flow is toward the solution`,
                },
        )),
      (N = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = T(e),
          o = n === `thumbnail`,
          s = 158 + a.levelDifference * 58,
          c = 158 - a.levelDifference * 58,
          l = `M 130 ${s} L 130 238 C 130 302, 194 332, 260 332 C 326 332, 390 302, 390 238 L 390 ${c}`,
          d = [
            ...O.map(([e, t]) => [390 + e, c + 14 + (232 - c - 14) * t]),
            ...k,
          ],
          f = [
            ...A.map(([e, t]) => [130 + e, s + 12 + (232 - s - 12) * t]),
            ...j,
          ],
          p = Math.min(
            c - 50,
            28 + 46 * Math.min(1, a.counterpressure_ratio / 2),
          ),
          m = i.formatMessage(
            {
              id: `learningBlock.osmoticPressure.visualAria`,
              defaultMessage: `U-tube osmometer: pure solvent is on the left and retained solute is on the right. Dissolved-particle concentration is {particleConcentrationCount, plural, one {{particleConcentration} molar} other {{particleConcentration} molar}}, osmotic pressure is {osmoticPressureCount, plural, one {{osmoticPressure} atmosphere} other {{osmoticPressure} atmospheres}}, and applied pressure is {appliedPressureCount, plural, one {{appliedPressure} atmosphere} other {{appliedPressure} atmospheres}}. {levelState}. {flow}.`,
            },
            {
              particleConcentrationCount: u(a.particleConcentrationMolar, {
                maximumFractionDigits: 2,
              }),
              osmoticPressureCount: u(a.osmoticPressureAtm, {
                maximumFractionDigits: 1,
              }),
              appliedPressureCount: u(a.appliedPressureAtm, {
                maximumFractionDigits: 1,
              }),
              particleConcentration: i.formatNumber(
                a.particleConcentrationMolar,
                { minimumFractionDigits: 2, maximumFractionDigits: 2 },
              ),
              osmoticPressure: i.formatNumber(a.osmoticPressureAtm, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              }),
              appliedPressure: i.formatNumber(a.appliedPressureAtm, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              }),
              levelState: i.formatMessage(
                a.flowState === `balanced`
                  ? t({
                      id: `learningBlock.osmoticPressure.levelBalancedAria`,
                      defaultMessage: `The liquid levels are equal because applied pressure balances osmosis`,
                    })
                  : t({
                      id: `learningBlock.osmoticPressure.levelBuildingAria`,
                      defaultMessage: `The changing liquid levels show a hydrostatic head building toward balance`,
                    }),
              ),
              flow: i.formatMessage(M(a.flowState)),
            },
          );
        return (0, D.jsx)(`div`, {
          "aria-label": m,
          className: `text-token-text-primary mx-auto flex w-full max-w-[650px] items-center justify-center ${o ? `` : `px-6 pb-6`}`,
          role: `img`,
          style: { aspectRatio: o ? `1 / 1` : `1.3 / 1` },
          children: (0, D.jsxs)(`div`, {
            className: `relative h-full min-h-0 w-full min-w-0`,
            children: [
              (0, D.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 h-full w-full`,
                viewBox: o ? `48 64 424 340` : `0 0 520 402`,
                children: [
                  (0, D.jsx)(`path`, {
                    d: l,
                    fill: `none`,
                    stroke: `var(--border-heavy)`,
                    strokeLinecap: `butt`,
                    strokeLinejoin: `round`,
                    strokeWidth: `112`,
                  }),
                  (0, D.jsx)(`path`, {
                    d: l,
                    fill: `none`,
                    opacity: `0.2`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeLinecap: `butt`,
                    strokeLinejoin: `round`,
                    strokeWidth: `106`,
                  }),
                  (0, D.jsx)(h, {
                    color: `var(--learning-block-color-secondary)`,
                    from: { x: 78, y: s },
                    strokeWidth: 3,
                    to: { x: 182, y: s },
                    variant: `solidNeutral`,
                  }),
                  (0, D.jsx)(h, {
                    color: `var(--learning-block-color-secondary)`,
                    from: { x: 338, y: c },
                    strokeWidth: 3,
                    to: { x: 442, y: c },
                    variant: `solidNeutral`,
                  }),
                  !o && a.flowState !== `balanced`
                    ? (0, D.jsxs)(D.Fragment, {
                        children: [
                          (0, D.jsx)(h, {
                            from: { x: 187, y: s },
                            opacity: 0.55,
                            to: { x: 250, y: s },
                            variant: `guideDashed`,
                          }),
                          (0, D.jsx)(h, {
                            from: { x: 270, y: c },
                            opacity: 0.55,
                            to: { x: 333, y: c },
                            variant: `guideDashed`,
                          }),
                          (0, D.jsx)(h, {
                            color: `var(--text-tertiary)`,
                            from: { x: 260, y: c },
                            strokeWidth: 2,
                            to: { x: 260, y: s },
                            variant: `cappedNeutral`,
                          }),
                        ],
                      })
                    : null,
                  f.slice(0, o ? 9 : f.length).map(([e, t], n) =>
                    (0, D.jsx)(
                      `circle`,
                      {
                        cx: e,
                        cy: t,
                        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        r: o ? 5 : 4.5,
                        stroke: `var(--learning-block-color-companion)`,
                        strokeWidth: 2,
                      },
                      `solvent-${n}`,
                    ),
                  ),
                  d
                    .slice(0, o ? Math.min(15, a.soluteCount) : a.soluteCount)
                    .map(([e, t], n) =>
                      (0, D.jsx)(
                        `circle`,
                        {
                          cx: e,
                          cy: t,
                          fill: `var(--learning-block-color-primary)`,
                          r: o ? 8 : 7,
                        },
                        `solute-${n}`,
                      ),
                    ),
                  (0, D.jsx)(`rect`, {
                    fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    height: `72`,
                    rx: `4`,
                    stroke: `var(--text-tertiary)`,
                    strokeWidth: `2`,
                    width: `18`,
                    x: `251`,
                    y: `258`,
                  }),
                  [272, 286, 300, 314].map((e) =>
                    (0, D.jsx)(
                      h,
                      {
                        color: `var(--learning-block-color-secondary)`,
                        from: { x: 254, y: e },
                        strokeWidth: 2,
                        to: { x: 266, y: e },
                        variant: `solidNeutral`,
                      },
                      e,
                    ),
                  ),
                  o
                    ? null
                    : (0, D.jsxs)(D.Fragment, {
                        children: [
                          (0, D.jsx)(_, {
                            anchor: { x: 217, y: 300 },
                            color: `var(--learning-block-color-companion)`,
                            maxLength: 88,
                            minLength: 88,
                            size: 1,
                            strokeWidth: 2.5,
                            toward: { x: 305, y: 300 },
                          }),
                          (0, D.jsx)(_, {
                            anchor: { x: 303, y: 320 },
                            color: `var(--learning-block-color-companion)`,
                            maxLength: 86,
                            minLength: 86,
                            size: 1,
                            strokeWidth: 2.5,
                            toward: { x: 217, y: 320 },
                          }),
                        ],
                      }),
                  a.flowState === `balanced`
                    ? null
                    : (0, D.jsx)(_, {
                        anchor: {
                          x: a.flowState === `reverse` ? 328 : 192,
                          y: 278,
                        },
                        color: `var(--learning-block-accent)`,
                        maxLength: 150,
                        minLength: 76,
                        size: a.flowStrength,
                        strokeWidth: o ? 5 : 6,
                        toward: {
                          x: a.flowState === `reverse` ? 178 : 342,
                          y: 278,
                        },
                      }),
                  a.counterpressure_ratio > 0.01
                    ? (0, D.jsx)(_, {
                        anchor: { x: 390, y: c - p - 5 },
                        color: `var(--learning-block-color-third)`,
                        label: i.formatMessage({
                          id: `learningBlock.osmoticPressure.appliedPressure`,
                          defaultMessage: `Applied pressure`,
                        }),
                        labelFontSize: 12,
                        labelOffsetPx: 48,
                        labelPlacement: `left`,
                        labelWidth: 112,
                        maxLength: p,
                        minLength: p,
                        size: 1,
                        strokeWidth: 5,
                        toward: { x: 390, y: c - 5 },
                      })
                    : null,
                ],
              }),
              o
                ? null
                : (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsxs)(`div`, {
                        className: `text-token-text-secondary absolute inset-x-0 top-0 flex items-start justify-between gap-4 text-center text-xs font-semibold`,
                        children: [
                          (0, D.jsx)(`span`, {
                            className: `w-[36%]`,
                            children: i.formatMessage({
                              id: `learningBlock.osmoticPressure.pureSolvent`,
                              defaultMessage: `Pure solvent`,
                            }),
                          }),
                          (0, D.jsx)(`span`, {
                            className: `w-[36%]`,
                            children: i.formatMessage({
                              id: `learningBlock.osmoticPressure.solution`,
                              defaultMessage: `Solution + solute`,
                            }),
                          }),
                        ],
                      }),
                      a.flowState === `balanced`
                        ? null
                        : (0, D.jsx)(`div`, {
                            className: `text-token-text-secondary absolute left-1/2 w-[36%] -translate-x-1/2 text-center text-xs`,
                            style: { top: `20%` },
                            children: i.formatMessage({
                              id: `learningBlock.osmoticPressure.levelDifference`,
                              defaultMessage: `Building head`,
                            }),
                          }),
                      (0, D.jsx)(`div`, {
                        className: `text-token-text-secondary absolute inset-x-0 bottom-0 text-center text-xs`,
                        children: i.formatMessage({
                          id: `learningBlock.osmoticPressure.membrane`,
                          defaultMessage: `Semipermeable membrane`,
                        }),
                      }),
                    ],
                  }),
            ],
          }),
        });
      }),
      (P = ({ values: e, setValues: t }) => {
        let n = r(),
          i = T(e),
          a = v.parameters.solute_concentration_molar;
        return (0, D.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.osmoticPressure.controlsHelp`,
            defaultMessage: `Adjust solute concentration and applied counterpressure to compare forward osmosis, balance, and reverse osmosis.`,
          }),
          children: (0, D.jsx)(p, {
            inputs: [
              d(
                `solute_concentration_molar`,
                {
                  variable: n.formatMessage({
                    id: `learningBlock.osmoticPressure.concentrationControl`,
                    defaultMessage: `Solute`,
                  }),
                  unit: `M`,
                  min: a.min,
                  max: a.max,
                  step: 0.01,
                },
                e,
                t,
                {
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.osmoticPressure.concentrationAria`,
                    defaultMessage: `Solute concentration`,
                  }),
                  ariaValueText: n.formatMessage(
                    {
                      id: `learningBlock.osmoticPressure.concentrationValue`,
                      defaultMessage: `{solute} molar solute, {particles} molar dissolved particles`,
                    },
                    {
                      solute: n.formatNumber(i.solute_concentration_molar, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }),
                      particles: n.formatNumber(i.particleConcentrationMolar, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }),
                    },
                  ),
                },
              ),
              d(
                `counterpressure_ratio`,
                {
                  variable: n.formatMessage({
                    id: `learningBlock.osmoticPressure.pressureControl`,
                    defaultMessage: `Pressure`,
                  }),
                  unit: `× π`,
                  min: 0,
                  max: 2,
                  step: 0.05,
                },
                e,
                t,
                {
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.osmoticPressure.pressureAria`,
                    defaultMessage: `Applied counterpressure`,
                  }),
                  ariaValueText: n.formatMessage(
                    {
                      id: `learningBlock.osmoticPressure.pressureValue`,
                      defaultMessage: `{ratio} times the osmotic pressure, {pressureCount, plural, one {{pressure} atmosphere} other {{pressure} atmospheres}}`,
                    },
                    {
                      pressureCount: u(i.appliedPressureAtm, {
                        maximumFractionDigits: 1,
                      }),
                      ratio: n.formatNumber(i.counterpressure_ratio, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }),
                      pressure: n.formatNumber(i.appliedPressureAtm, {
                        minimumFractionDigits: 1,
                        maximumFractionDigits: 1,
                      }),
                    },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (F = ({ values: e }) => {
        let t = r(),
          n = T(e),
          i = t.formatNumber(n.appliedPressureAtm, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }),
          a =
            n.flowState === `balanced`
              ? t.formatMessage(
                  {
                    id: `learningBlock.osmoticPressure.captionBalanced`,
                    defaultMessage: `No net flow at {pressure} atm; solvent crosses both ways`,
                  },
                  { pressure: i },
                )
              : n.flowState === `reverse`
                ? t.formatMessage(
                    {
                      id: `learningBlock.osmoticPressure.captionReverse`,
                      defaultMessage: `{pressure} atm exceeds π; net solvent flow reverses`,
                    },
                    { pressure: i },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.osmoticPressure.captionForward`,
                      defaultMessage: `{pressure} atm is below π; solvent enters as the head builds`,
                    },
                    { pressure: i },
                  ),
          s = t.formatNumber(n.vant_hoff_factor, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }),
          l = t.formatNumber(n.solute_concentration_molar, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          u = t.formatNumber(n.temperature_kelvin, {
            maximumFractionDigits: 0,
          }),
          d = t.formatNumber(n.osmoticPressureAtm, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          });
        return (0, D.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, D.jsx)(o, {
              content: `\\pi = ${s}(${l})(0.0821)(${u}) \\approx ${d}\\,\\mathrm{atm}`,
              format: `katex`,
            }),
            (0, D.jsx)(o, { content: a }),
          ],
        });
      }));
  }))();
}
I();
export { F as Caption, P as Controls, N as Visualization };
//# sourceMappingURL=visualization-e4e2ec4bed43.js.map
