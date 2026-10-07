import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as ee, t as te } from "./input-selector-group-55b516b8b3e2.js";
import { i as ne, r as f } from "./learning-block-stroke-9948196f3e51.js";
import { a as p, n as re } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ie, t as ae } from "./type-b2f3bbb776a0.js";
var m, h, g, oe, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (ae(),
      (m = 61.5),
      (h = {
        potassium: { symbol: `K+`, inside: 140, outside: 5, charge: 1 },
        sodium: { symbol: `Na+`, inside: 15, outside: 145, charge: 1 },
        chloride: { symbol: `Cl-`, inside: 10, outside: 120, charge: -1 },
      }),
      (g = ie.parameters),
      g.sodiumToPotassiumPermeabilityRatio.defaultValue,
      g.chlorideToPotassiumPermeabilityRatio.defaultValue,
      (oe = (e, t, n) => Math.min(Math.max(e, t), n)),
      (_ = (e, t) =>
        typeof e == `number` && Number.isFinite(e)
          ? oe(e, t.min, t.max)
          : t.defaultValue),
      (v = (e) => ({
        sodiumToPotassiumPermeabilityRatio: _(
          e.sodiumToPotassiumPermeabilityRatio,
          g.sodiumToPotassiumPermeabilityRatio,
        ),
        chlorideToPotassiumPermeabilityRatio: _(
          e.chlorideToPotassiumPermeabilityRatio,
          g.chlorideToPotassiumPermeabilityRatio,
        ),
      })),
      (y = (e) => {
        let t = h[e];
        return (m / t.charge) * Math.log10(t.outside / t.inside);
      }),
      (b = {
        potassium: y(`potassium`),
        sodium: y(`sodium`),
        chloride: y(`chloride`),
      }),
      (x = (e) => {
        let t = v(e),
          n = t.sodiumToPotassiumPermeabilityRatio,
          r = t.chlorideToPotassiumPermeabilityRatio,
          i =
            1 * h.potassium.outside +
            n * h.sodium.outside +
            r * h.chloride.inside,
          a =
            1 * h.potassium.inside +
            n * h.sodium.inside +
            r * h.chloride.outside;
        return { numerator: i, denominator: a, voltage: m * Math.log10(i / a) };
      }));
  }))();
}
var C,
  w,
  T,
  E,
  D,
  O,
  k,
  se,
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
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  ce,
  $,
  le,
  ue;
function de() {
  return (de = e(() => {
    (s(),
      (C = i()),
      n(),
      re(),
      c(),
      ee(),
      ne(),
      S(),
      (w = a()),
      (T = 416),
      (E = 288),
      (D = 144),
      (O = 16),
      (k = 256),
      (se = 120),
      (A = 328),
      (j = 48),
      (M = 256),
      (N = 70),
      (P = -100),
      (F = 18),
      (I = {
        potassium: `var(--learning-block-color-primary)`,
        sodium: `var(--learning-block-color-companion)`,
        chloride: `var(--learning-block-color-third)`,
      }),
      (L = g.sodiumToPotassiumPermeabilityRatio),
      (R = g.chlorideToPotassiumPermeabilityRatio),
      (z = { baseMin: 0, baseMax: 1, step: 0.01 }),
      (B = [
        { key: `potassium`, x: 64 },
        { key: `sodium`, x: 144 },
        { key: `chloride`, x: 224 },
      ]),
      (V = {
        2: [
          [-8, 0],
          [8, 0],
        ],
        5: [
          [0, -8],
          [-16, 4],
          [16, 4],
          [-8, 16],
          [8, 16],
        ],
      }),
      (H = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
          signDisplay: `always`,
        })),
      (U = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (W = (e) => `${e >= 0 ? `+` : ``}${e.toFixed(1)}`),
      (G = (e) => j + ((N - Math.min(Math.max(e, P), N)) / 170) * 208),
      (K = (e) => e * F),
      (q = (e, t) => {
        switch (t) {
          case `potassium`:
            return 1;
          case `sodium`:
            return e.sodiumToPotassiumPermeabilityRatio;
          case `chloride`:
            return e.chlorideToPotassiumPermeabilityRatio;
        }
      }),
      (J = ({ values: e }) => {
        "use forget";
        let t = v(e),
          n = x(t);
        return (0, w.jsx)(d, {
          reserveLines: 2,
          children: (0, w.jsx)(l, {
            content: String.raw`V_m=${W(n.voltage)}\,\mathrm{mV}`,
            format: `katex`,
          }),
        });
      }),
      (Y = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          { inputSelectorProps: s } = p({
            allowed: L,
            control: z,
            onChange: (e) => {
              (0, C.startTransition)(() => {
                i(
                  (t) => ({ ...t, sodiumToPotassiumPermeabilityRatio: e }),
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: e.sodiumToPotassiumPermeabilityRatio,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = p({
            allowed: R,
            control: z,
            onChange: (e) => {
              (0, C.startTransition)(() => {
                i(
                  (t) => ({ ...t, chlorideToPotassiumPermeabilityRatio: e }),
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: e.chlorideToPotassiumPermeabilityRatio,
            valuesVersion: n,
          });
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.ghkMembranePotential.controlsDescription`,
            defaultMessage: `Adjust sodium and chloride permeability relative to a fixed potassium permeability of 1 while concentration gradients stay fixed at {temperature} degrees Celsius. Increasing one ion's relative permeability shifts membrane potential toward that ion's equilibrium potential; particle counts indicate concentration gradients qualitatively, while channel width is proportional to relative permeability.`,
            values: { temperature: 37 },
          }),
          children: (0, w.jsx)(te, {
            inputs: [
              {
                variable: `P_{Na}/P_K`,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.ghkMembranePotential.control.sodium`,
                  defaultMessage: `Sodium-to-potassium permeability ratio`,
                }),
                ...s,
              },
              {
                variable: `P_{Cl}/P_K`,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.ghkMembranePotential.control.chloride`,
                  defaultMessage: `Chloride-to-potassium permeability ratio`,
                }),
                ...c,
              },
            ],
          }),
        });
      }),
      (X = ({
        children: e,
        x: t,
        y: n,
        fill: r = `var(--text-primary)`,
        emphasized: i = !1,
        anchor: a = `start`,
      }) =>
        (0, w.jsx)(`text`, {
          x: t,
          y: n,
          fill: r,
          className: i ? `text-xs font-semibold` : `text-xs`,
          textAnchor: a,
          children: e,
        })),
      (Z = ({
        text: e,
        x: t,
        y: n,
        maxWidth: r,
        fill: i = `var(--text-primary)`,
        dataLabel: a,
      }) => {
        let o = (0, C.useRef)(null),
          [s, c] = (0, C.useState)(!1);
        return (
          (0, C.useLayoutEffect)(() => {
            let e = o.current?.getComputedTextLength() ?? 0;
            c(e > r);
          }, [r, e]),
          (0, w.jsxs)(`g`, {
            "data-ghk-label": a,
            children: [
              (0, w.jsx)(`text`, {
                ref: o,
                x: t,
                y: n,
                className: `text-xs font-semibold`,
                textAnchor: `middle`,
                visibility: `hidden`,
                "aria-hidden": `true`,
                children: e,
              }),
              (0, w.jsx)(`text`, {
                x: t,
                y: n,
                fill: i,
                className: `text-xs font-semibold`,
                textAnchor: `middle`,
                textLength: s ? r : void 0,
                lengthAdjust: s ? `spacingAndGlyphs` : void 0,
                children: e,
              }),
            ],
          })
        );
      }),
      (Q = ({ x: e, top: t, count: n, color: r }) => {
        let i = t ? 88 : 184;
        return (0, w.jsx)(w.Fragment, {
          children: V[n].map(([n, a], o) =>
            (0, w.jsx)(
              `circle`,
              {
                cx: e + n,
                cy: i + (t ? a : -a),
                r: 4,
                fill: r,
                fillOpacity: 0.78,
              },
              `${t ? `outside` : `inside`}-${o}`,
            ),
          ),
        });
      }),
      (ce = ({ intl: e, ion: t, value: n, x: r, y: i, color: a }) =>
        (0, w.jsxs)(`text`, {
          x: r,
          y: i,
          fill: a,
          className: `text-xs font-semibold`,
          children: [
            (0, w.jsx)(`tspan`, { children: `E` }),
            (0, w.jsx)(`tspan`, {
              baselineShift: `sub`,
              children: t === `potassium` ? `K` : t === `sodium` ? `Na` : `Cl`,
            }),
            (0, w.jsx)(`tspan`, { children: ` ${H(e, n)}` }),
          ],
        })),
      ($ = ({ ion: e, x: t, y: n, color: r }) =>
        (0, w.jsxs)(`text`, {
          x: t,
          y: n,
          fill: r,
          className: `text-xs font-semibold`,
          textAnchor: `middle`,
          children: [
            e === `potassium` ? `K` : e === `sodium` ? `Na` : `Cl`,
            e === `chloride` ? `⁻` : `⁺`,
          ],
        })),
      (le = ({ intl: e, x: t, y: n, value: r }) =>
        (0, w.jsxs)(`text`, {
          x: t,
          y: n,
          fill: `var(--text-primary)`,
          className: `text-xs font-semibold`,
          textAnchor: `end`,
          children: [
            (0, w.jsx)(`tspan`, { children: `V` }),
            (0, w.jsx)(`tspan`, { baselineShift: `sub`, children: `m` }),
            (0, w.jsx)(`tspan`, { children: ` ${H(e, r)}` }),
          ],
        })),
      (ue = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, C.useDeferredValue)(e),
          a = v(i),
          o = x(a),
          s = t === `thumbnail`,
          c = n.formatMessage({
            id: `learningBlock.ghkMembranePotential.label.extracellularFluid`,
            defaultMessage: `Extracellular fluid`,
          }),
          l = n.formatMessage({
            id: `learningBlock.ghkMembranePotential.label.intracellularFluid`,
            defaultMessage: `Intracellular fluid`,
          }),
          u = n.formatMessage(
            {
              id: `learningBlock.ghkMembranePotential.visualizationDescription.defined`,
              defaultMessage: `Membrane diagram at {temperature} degrees Celsius with fixed outside concentrations of potassium 5, sodium 145, and chloride 120 millimolar, and fixed inside concentrations of potassium 140, sodium 15, and chloride 10 millimolar. Potassium permeability is the reference value 1; sodium-to-potassium permeability is {pNa}, and chloride-to-potassium permeability is {pCl}, giving a Goldman-Hodgkin-Katz membrane potential of {voltage} millivolts.`,
            },
            {
              pNa: U(n, a.sodiumToPotassiumPermeabilityRatio),
              pCl: U(n, a.chlorideToPotassiumPermeabilityRatio),
              voltage: H(n, o.voltage),
              temperature: 37,
            },
          ),
          d = G(o.voltage);
        return (0, w.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${s ? `p-2` : `p-6`}`,
          children: (0, w.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: s ? `0 48 384 208` : `0 0 ${T} ${E}`,
            role: `img`,
            "aria-label": u,
            preserveAspectRatio: `xMidYMid meet`,
            className: s
              ? `h-full max-h-none w-full max-w-none`
              : `h-auto w-full max-w-[480px]`,
            style: { aspectRatio: s ? `384 / 208` : `${T} / ${E}` },
            children: [
              s
                ? null
                : (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(Z, {
                        text: c,
                        x: D,
                        y: 16,
                        maxWidth: 240,
                        dataLabel: `extracellular-fluid`,
                      }),
                      (0, w.jsx)(Z, {
                        text: l,
                        x: D,
                        y: 216,
                        maxWidth: 240,
                        dataLabel: `intracellular-fluid`,
                      }),
                    ],
                  }),
              B.map(({ key: e, x: t }) => {
                let n = h[e],
                  r = I[e];
                q(a, e);
                let i = e === `potassium` ? 2 : 5,
                  o = e === `potassium` ? 5 : 2;
                return (0, w.jsxs)(
                  `g`,
                  {
                    children: [
                      s
                        ? null
                        : (0, w.jsxs)(w.Fragment, {
                            children: [
                              (0, w.jsx)($, { ion: e, x: t, y: 48, color: r }),
                              (0, w.jsxs)(X, {
                                x: t,
                                y: 64,
                                fill: `var(--text-secondary)`,
                                anchor: `middle`,
                                children: [n.outside, ` mM`],
                              }),
                            ],
                          }),
                      (0, w.jsx)(Q, { x: t, top: !0, count: i, color: r }),
                      (0, w.jsx)(Q, { x: t, top: !1, count: o, color: r }),
                      s
                        ? null
                        : (0, w.jsxs)(w.Fragment, {
                            children: [
                              (0, w.jsx)($, { ion: e, x: t, y: 240, color: r }),
                              (0, w.jsxs)(X, {
                                x: t,
                                y: 256,
                                fill: `var(--text-secondary)`,
                                anchor: `middle`,
                                children: [n.inside, ` mM`],
                              }),
                            ],
                          }),
                    ],
                  },
                  e,
                );
              }),
              (0, w.jsx)(`rect`, {
                x: O,
                y: se,
                width: k,
                height: 32,
                rx: 8,
                fill: `var(--text-secondary)`,
                fillOpacity: 0.1,
              }),
              B.map(({ key: e, x: t }) => {
                let n = I[e],
                  r = q(a, e),
                  i = K(r);
                return (0, w.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, w.jsx)(`rect`, {
                        x: t - 16,
                        y: 112,
                        width: 32,
                        height: 48,
                        rx: 12,
                        fill: n,
                        fillOpacity: 0.82,
                      }),
                      i > 0
                        ? (0, w.jsx)(`rect`, {
                            x: t - i / 2,
                            y: 116,
                            width: i,
                            height: 40,
                            rx: i / 2,
                            fill: `var(--bg-primary)`,
                          })
                        : (0, w.jsx)(f, {
                            from: { x: t, y: 118 },
                            to: { x: t, y: 154 },
                            variant: `solidNeutral`,
                            color: `var(--bg-primary)`,
                            strokeWidth: 2,
                          }),
                    ],
                  },
                  `channel-overlay-${e}`,
                );
              }),
              (0, w.jsx)(X, {
                x: A,
                y: 24,
                emphasized: !0,
                anchor: `middle`,
                children: `mV`,
              }),
              (0, w.jsx)(f, {
                from: { x: A, y: j },
                to: { x: A, y: M },
                variant: `solidNeutral`,
                color: `var(--text-secondary)`,
                strokeWidth: 1.5,
              }),
              B.map(({ key: e }) => {
                let t = G(b[e]),
                  r = I[e];
                return (0, w.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, w.jsx)(f, {
                        from: { x: 323, y: t },
                        to: { x: 333, y: t },
                        variant: `solidAccent`,
                        color: r,
                        strokeWidth: 2.4,
                      }),
                      s
                        ? (0, w.jsx)($, { ion: e, x: 340, y: t + 4, color: r })
                        : (0, w.jsx)(ce, {
                            intl: n,
                            ion: e,
                            value: b[e],
                            x: 340,
                            y: t + 4,
                            color: r,
                          }),
                    ],
                  },
                  `equilibrium-${e}`,
                );
              }),
              (0, w.jsxs)(`g`, {
                children: [
                  (0, w.jsx)(f, {
                    from: { x: 320, y: d },
                    to: { x: 329, y: d },
                    variant: `solidNeutral`,
                    color: `var(--text-primary)`,
                    strokeWidth: 2.5,
                  }),
                  (0, w.jsx)(`circle`, {
                    cx: A,
                    cy: d,
                    r: 4.8,
                    fill: `var(--text-primary)`,
                  }),
                  (0, w.jsx)(le, {
                    intl: n,
                    x: 316,
                    y: d + 4,
                    value: o.voltage,
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
de();
export {
  J as GhkMembranePotentialCaption,
  Y as GhkMembranePotentialControls,
  ue as GhkMembranePotentialVisualization,
};
//# sourceMappingURL=visualization-caf9622faa85.js.map
