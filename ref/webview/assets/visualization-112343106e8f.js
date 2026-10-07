import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import {
  i as ee,
  r as te,
  t as l,
} from "./format-number-input-b026fe0339b2.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as ne, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as m, t as re } from "./type-34ba530d4dd9.js";
var h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  ie,
  ae,
  oe,
  se,
  ce,
  w,
  le,
  ue,
  de,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  fe,
  V,
  H,
  U,
  W,
  G,
  pe,
  K,
  me,
  he,
  q,
  J,
  Y,
  ge,
  _e,
  X,
  Z,
  Q,
  $,
  ve;
function ye() {
  return (ye = e(() => {
    (n(),
      d(),
      a(),
      ne(),
      re(),
      ee(),
      (h = i()),
      (g = {
        copper: { specificHeat: 0.385 },
        sand: { specificHeat: 0.84 },
        water: { specificHeat: 4.18 },
      }),
      (_ = m.parameters.material.allowedValues),
      (v = _.map((e) => ({ id: e, ...g[e] }))),
      (y = { min: 0, max: _.length - 1, step: 1 }),
      (b = {
        min: m.parameters.heatKj.min,
        max: m.parameters.heatKj.max,
        step: 5,
      }),
      (x = 1),
      (S = 20),
      (C = {
        material: m.parameters.material.defaultValue,
        heatKj: m.parameters.heatKj.defaultValue,
      }),
      (ie = 400),
      (ae = -9),
      (oe = -1),
      (se = 418),
      (ce = 274),
      (w = ie / 2),
      (le = 84),
      (ue = 48),
      (de = 112),
      (T = 288),
      (E = 352),
      (D = 80),
      (O = 320),
      (k = 44),
      (A = 144),
      (j = 40),
      (M = 96),
      (N = 224),
      (P = 80),
      (F = 104),
      (I = 208),
      (L = 58),
      (R = 18),
      (z = 0),
      (B = 180),
      (fe = 6),
      (V = `var(--learning-block-color-orange)`),
      (H = `var(--red-400)`),
      (U = {
        copper: `color-mix(in srgb, var(--learning-block-color-orange) 72%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
        sand: `var(--learning-block-color-yellow)`,
        water: `var(--learning-block-color-blue)`,
      }),
      (W = (e, t, n) => Math.min(Math.max(e, t), n)),
      (G = (e, t, n) => (n === t ? 0 : W((e - t) / (n - t), 0, 1))),
      (pe = (e) => G(e, b.min, b.max) * le),
      (K = (e, t, n = 1) =>
        l(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (me = (e) => (typeof e == `string` && _.includes(e) ? e : C.material)),
      (he = (e) => {
        let t = typeof e == `number` && Number.isFinite(e) ? e : C.heatKj;
        return W(t, b.min, b.max);
      }),
      (q = (e) => ({ material: me(e.material), heatKj: he(e.heatKj) })),
      (J = (e) => {
        let t = q(e),
          n = { id: t.material, ...g[t.material] },
          r = t.heatKj / (x * n.specificHeat);
        return { ...t, material: n, deltaT: r, finalTemperature: S + r };
      }),
      (Y = (e, t) => {
        switch (e.id) {
          case `copper`:
            return t.formatMessage({
              id: `learningBlock.specificHeat.materialCopper`,
              defaultMessage: `Copper`,
            });
          case `sand`:
            return t.formatMessage({
              id: `learningBlock.specificHeat.materialSand`,
              defaultMessage: `Sand`,
            });
          case `water`:
            return t.formatMessage({
              id: `learningBlock.specificHeat.materialWater`,
              defaultMessage: `Water`,
            });
        }
      }),
      (ge = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = J(e),
          a = Y(i.material, n);
        return (0, h.jsx)(c, {
          children: (0, h.jsx)(o, {
            children: (0, h.jsx)(t, {
              id: `learningBlock.specificHeat.stateCaption`,
              defaultMessage: `{material}: 20°C → {finalTemperature}°C after {heat} kJ.`,
              values: {
                heat: K(n, i.heatKj),
                material: a,
                finalTemperature: K(n, i.finalTemperature),
              },
            }),
          }),
        });
      }),
      (_e = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = te(i),
          o = q(e),
          c = J(o),
          ee = _.indexOf(c.material.id),
          l = v.map((e, t) => {
            let n = Y(e, i);
            return {
              value: t,
              label: n,
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.specificHeat.materialOptionAriaLabel`,
                  defaultMessage: `{material} sample`,
                },
                { material: n },
              ),
            };
          }),
          d = (e, t) => {
            n(typeof e == `function` ? (t) => q(e(t)) : q(e), t);
          };
        return (0, h.jsxs)(s, {
          screenReaderContent: (0, h.jsx)(t, {
            id: `learningBlock.specificHeat.controlsDescription`,
            defaultMessage: `Choose a material and the thermal energy added to a 1 kilogram sample. The block calculates and shows the temperature change.`,
          }),
          children: [
            (0, h.jsx)(f, {
              inputs: [
                u(
                  `material`,
                  {
                    ...y,
                    variable: i.formatMessage({
                      id: `learningBlock.specificHeat.materialControlLabel`,
                      defaultMessage: `Sample`,
                    }),
                    variableFormat: `text`,
                  },
                  o,
                  d,
                  {
                    options: l,
                    value: ee,
                    mapValue: (e) => _[e] ?? C.material,
                  },
                ),
              ],
            }),
            (0, h.jsx)(f, {
              inputs: [
                u(
                  `heatKj`,
                  {
                    ...b,
                    variable: i.formatMessage({
                      id: `learningBlock.specificHeat.heatControlLabel`,
                      defaultMessage: `Heat`,
                    }),
                    variableFormat: `text`,
                    unit: `kJ`,
                  },
                  o,
                  d,
                  {
                    ariaLabel: i.formatMessage({
                      id: `learningBlock.specificHeat.heatControlAriaLabel`,
                      defaultMessage: `Heat added`,
                    }),
                    ...a,
                  },
                ),
              ],
            }),
          ],
        });
      }),
      (X = ({ material: e, x: t }) => {
        let n = t - P / 2,
          r = t + P / 2,
          i = U[e.id],
          a;
        return (
          (a =
            e.id === `copper`
              ? (0, h.jsxs)(`g`, {
                  children: [
                    (0, h.jsx)(`rect`, {
                      x: t - 22,
                      y: 172,
                      width: `44`,
                      height: `44`,
                      rx: `6`,
                      fill: `var(--text-primary)`,
                    }),
                    (0, h.jsx)(`rect`, {
                      x: t - 20.5,
                      y: 173.5,
                      width: `41`,
                      height: `41`,
                      rx: `4.5`,
                      fill: i,
                    }),
                  ],
                })
              : e.id === `sand`
                ? (0, h.jsxs)(`g`, {
                    children: [
                      (0, h.jsx)(`path`, {
                        d: `M ${n + 8} 220 L ${n + 8} 172
            C ${t - 16} 160, ${t + 16} 160, ${r - 8} 172
            L ${r - 8} 212
            Q ${r - 8} 220, ${r - 16} 220
            H ${n + 16}
            Q ${n + 8} 220, ${n + 8} 212 Z`,
                        fill: i,
                      }),
                      [
                        [-20, 180],
                        [-4, 172],
                        [16, 180],
                        [-12, 196],
                        [20, 204],
                      ].map(([e, n], r) =>
                        (0, h.jsx)(
                          `circle`,
                          {
                            cx: t + e,
                            cy: n,
                            r: `1.7`,
                            fill: `var(--text-primary)`,
                            opacity: `0.25`,
                          },
                          r,
                        ),
                      ),
                    ],
                  })
                : (0, h.jsx)(`g`, {
                    children: (0, h.jsx)(`path`, {
                      d: `M ${n + 8} 164
            C ${t - 16} 160, ${t + 16} 168, ${r - 8} 164
            L ${r - 8} 212
            Q ${r - 8} 220, ${r - 16} 220
            H ${n + 16}
            Q ${n + 8} 220, ${n + 8} 212 Z`,
                      fill: i,
                      opacity: `0.9`,
                    }),
                  })),
          (0, h.jsxs)(`g`, {
            children: [
              a,
              (0, h.jsx)(p, {
                from: { x: n, y: M },
                to: { x: n + 4, y: N },
                variant: `solidNeutral`,
                strokeWidth: 1.6,
              }),
              (0, h.jsx)(p, {
                from: { x: r, y: M },
                to: { x: r - 4, y: N },
                variant: `solidNeutral`,
                strokeWidth: 1.6,
              }),
              (0, h.jsx)(p, {
                from: { x: n + 4, y: N },
                to: { x: r - 4, y: N },
                variant: `solidNeutral`,
                strokeWidth: 1.6,
              }),
              (0, h.jsx)(`ellipse`, {
                cx: t,
                cy: M,
                rx: P / 2,
                ry: `8`,
                fill: `var(--text-primary)`,
              }),
              (0, h.jsx)(`ellipse`, {
                cx: t,
                cy: M,
                rx: P / 2 - 1.6,
                ry: `6.4`,
                fill: `var(--bg-primary)`,
              }),
            ],
          })
        );
      }),
      (Z = ({ temperature: e, x: t, showDelta: n }) => {
        let i = r(),
          a = I - G(e, z, B) * 104,
          o = I - G(S, z, B) * 104,
          s = n && Math.abs(o - a) >= fe;
        return (0, h.jsxs)(`g`, {
          children: [
            (0, h.jsx)(p, {
              from: { x: t, y: F },
              to: { x: t, y: I },
              variant: `solidNeutral`,
              color: `var(--border-heavy)`,
              strokeWidth: 8,
            }),
            (0, h.jsx)(p, {
              from: { x: t, y: a },
              to: { x: t, y: I },
              variant: `solidAccent`,
              color: H,
              strokeWidth: 4,
            }),
            (0, h.jsx)(`circle`, {
              cx: t,
              cy: 216,
              r: `8.75`,
              fill: `var(--border-heavy)`,
            }),
            (0, h.jsx)(`circle`, { cx: t, cy: 216, r: `8`, fill: H }),
            s
              ? (0, h.jsx)(p, {
                  from: { x: t + 12, y: a },
                  to: { x: t + 12, y: o },
                  variant: `cappedNeutral`,
                  color: `var(--icon-accent)`,
                  strokeWidth: 1.7,
                  capLength: 8,
                })
              : null,
            (0, h.jsx)(`foreignObject`, {
              x: t - L / 2,
              y: 224,
              width: L,
              height: R,
              children: (0, h.jsxs)(`div`, {
                className: `text-token-text-primary flex h-full w-full items-center justify-center text-xs font-semibold`,
                children: [K(i, e), `°C`],
              }),
            }),
          ],
        });
      }),
      (Q = ({ heatKj: e }) => {
        let t = pe(e),
          n = t / 2;
        return t === 0
          ? null
          : (0, h.jsx)(p, {
              "data-specific-heat-element": `heat-arrow`,
              from: { x: w - n, y: 160 },
              to: { x: w + n, y: 160 },
              variant: `roundedArrowAccent`,
              color: V,
              arrowHeadLength: Math.min(8, t * 0.3),
              arrowHeadHalfWidth: Math.min(6, t * 0.25),
            });
      }),
      ($ = ({ label: e, x: t }) =>
        (0, h.jsx)(`foreignObject`, {
          x: t - A / 2,
          y: k,
          width: A,
          height: j,
          children: (0, h.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center px-1 text-center text-xs font-semibold [overflow-wrap:anywhere]`,
            children: e,
          }),
        })),
      (ve = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = J(e),
          i = Y(n.material, t),
          a = t.formatMessage({
            id: `learningBlock.specificHeat.beforeHeating`,
            defaultMessage: `Before heating`,
          }),
          o = t.formatMessage({
            id: `learningBlock.specificHeat.afterHeating`,
            defaultMessage: `After heating`,
          }),
          s = t.formatMessage(
            {
              id: `learningBlock.specificHeat.visualizationAriaLabel`,
              defaultMessage: `Specific heat comparison for a 1 kilogram sample of {material}. Adding {heat} kilojoules of thermal energy changes its temperature from 20 degrees Celsius to {finalTemperatureCount, plural, one {{finalTemperature} degree Celsius} other {{finalTemperature} degrees Celsius}}, a rise of {temperatureRiseCount, plural, one {{temperatureRise} degree Celsius} other {{temperatureRise} degrees Celsius}}.`,
            },
            {
              material: i,
              heat: K(t, n.heatKj),
              finalTemperatureCount: Number(n.finalTemperature.toFixed(1)),
              finalTemperature: K(t, n.finalTemperature),
              temperatureRiseCount: Number(n.deltaT.toFixed(1)),
              temperatureRise: K(t, n.deltaT),
            },
          );
        return (0, h.jsxs)(`svg`, {
          role: `img`,
          "aria-label": s,
          viewBox: `${ae} ${oe} ${se} ${ce}`,
          className: `h-full w-full`,
          children: [
            (0, h.jsx)($, { label: a, x: D }),
            (0, h.jsx)($, { label: o, x: O }),
            (0, h.jsx)(X, { material: n.material, x: de }),
            (0, h.jsx)(Z, { temperature: S, x: ue }),
            (0, h.jsx)(Q, { heatKj: n.heatKj }),
            (0, h.jsx)(X, { material: n.material, x: T }),
            (0, h.jsx)(Z, {
              temperature: n.finalTemperature,
              x: E,
              showDelta: n.heatKj > 0,
            }),
          ],
        });
      }));
  }))();
}
ye();
export {
  ge as SpecificHeatCaption,
  _e as SpecificHeatControls,
  ve as SpecificHeatVisualization,
};
//# sourceMappingURL=visualization-112343106e8f.js.map
