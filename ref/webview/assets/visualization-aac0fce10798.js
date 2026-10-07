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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import {
  i as p,
  o as m,
  r as h,
  t as g,
} from "./format-number-input-b026fe0339b2.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { i as ee, r as y } from "./learning-block-stroke-9948196f3e51.js";
import { a as b, n as x } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as S, t as C } from "./type-9d02b768e9bf.js";
var w,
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
  V,
  H,
  te,
  ne,
  re,
  ie,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  ae,
  oe,
  se,
  Q,
  ce,
  $,
  le,
  ue,
  de;
function fe() {
  return (fe = e(() => {
    (o(),
      n(),
      s(),
      x(),
      _(),
      d(),
      ee(),
      C(),
      p(),
      (w = i()),
      (T = S.parameters.inputForceNewtons),
      (E = S.parameters.inputAreaSquareCentimeters),
      (D = S.parameters.outputAreaSquareCentimeters),
      (O = { baseMin: T.min, baseMax: T.max, step: 10 }),
      (k = { baseMin: E.min, baseMax: E.max, step: 1 }),
      (A = { baseMin: D.min, baseMax: D.max, step: 5 }),
      (j = 20),
      (M = 400),
      (N = 272),
      (P = 128),
      (F = 104),
      (I = 296),
      (L = 8),
      (R = 88),
      (z = 208),
      (B = 248),
      (V = 1.6),
      (H = 7.5),
      (te = 48),
      (ne = 352),
      (re = 20),
      (ie = 2),
      (U = 60),
      (W = `cm`),
      (G = {
        accent: `var(--learning-block-accent)`,
        chamber: `var(--text-primary)`,
        fluid: `var(--blue-200)`,
        fluidText: `var(--text-primary)`,
        piston: `var(--text-primary)`,
        textSecondary: `var(--text-secondary)`,
      }),
      (K = (e, t, n) => Math.min(Math.max(e, t), n)),
      (q = (e, t) =>
        Number.isFinite(e) ? K(e, t.min, t.max) : t.defaultValue),
      (J = (e, t, n = 1) =>
        g(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (Y = J),
      (X = (e) => {
        let t = q(e.inputForceNewtons, T),
          n = q(e.inputAreaSquareCentimeters, E),
          r = q(e.outputAreaSquareCentimeters, D),
          i = r / n;
        return {
          inputForceNewtons: t,
          inputAreaSquareCentimeters: n,
          outputAreaSquareCentimeters: r,
          areaRatio: i,
          pressureIncrease: (10 * t) / n,
          outputForce: t * i,
          inputDisplacement: j,
          outputDisplacement: j / i,
        };
      }),
      (Z = (e) => Math.sqrt(e) * H),
      (ae = T.max * (D.max / E.min)),
      (oe = (e, t = ae) => (K(e, 0, t) / t) * U),
      (se = (e) => (e === 0 ? 0 : Math.max(5, Math.min(7, e * 0.5)))),
      (Q = (e) => (e === 0 ? 0 : Math.max(3, Math.min(5, e * 0.4)))),
      (ce = ({ currentY: e, x: t }) =>
        (0, w.jsx)(`g`, {
          "aria-hidden": !0,
          children: (0, w.jsx)(y, {
            from: { x: t, y: Math.min(P, e) },
            to: { x: t, y: Math.max(P, e) },
            variant: `cappedNeutral`,
            color: G.textSecondary,
            capLength: 8,
          }),
        })),
      ($ = ({
        children: e,
        className: t = ``,
        dataLabel: n,
        style: r,
        x: i,
        y: a,
      }) =>
        (0, w.jsx)(`div`, {
          "aria-hidden": !0,
          "data-hydraulic-label": n,
          className: `pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center text-xs whitespace-nowrap ${t}`,
          style: { left: `${(i / M) * 100}%`, top: `${(a / N) * 100}%`, ...r },
          children: e,
        })),
      (le = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = X(e);
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(c, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.pascalsLawHydraulics.caption`,
              defaultMessage: `A {inputForceNewtons} N force on {inputAreaSquareCentimeters} cm² creates {pressure} kPa, producing {outputForce} N on {outputAreaSquareCentimeters} cm²; {inputDisplacement} cm of input travel becomes {outputDisplacement} cm of output travel`,
              values: {
                inputForceNewtons: Y(n, i.inputForceNewtons, 0),
                inputAreaSquareCentimeters: Y(
                  n,
                  i.inputAreaSquareCentimeters,
                  0,
                ),
                pressure: Y(n, i.pressureIncrease),
                outputForce: Y(n, i.outputForce, 0),
                outputAreaSquareCentimeters: Y(
                  n,
                  i.outputAreaSquareCentimeters,
                  0,
                ),
                inputDisplacement: Y(n, i.inputDisplacement, 0),
                outputDisplacement: Y(n, i.outputDisplacement),
              },
            }),
          }),
        });
      }),
      (ue = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = h(o),
          c = X(e),
          { inputSelectorProps: u } = b({
            allowed: T,
            control: O,
            onChange: (e) =>
              i(
                (t) => ({ ...t, inputForceNewtons: e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: c.inputForceNewtons,
            valuesVersion: n,
          }),
          { inputSelectorProps: d } = b({
            allowed: E,
            control: k,
            onChange: (e) =>
              i(
                (t) => ({ ...t, inputAreaSquareCentimeters: e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: c.inputAreaSquareCentimeters,
            valuesVersion: n,
          }),
          { inputSelectorProps: f } = b({
            allowed: D,
            control: A,
            onChange: (e) =>
              i(
                (t) => ({ ...t, outputAreaSquareCentimeters: e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: c.outputAreaSquareCentimeters,
            valuesVersion: n,
          });
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.pascalsLawHydraulics.controlsDescription`,
            defaultMessage: `Use the sliders to change the input force and piston areas in an ideal hydraulic press. The same applied pressure acts on both pistons, so a larger output piston produces more force but moves a proportionally shorter distance.`,
          }),
          children: (0, w.jsx)(`div`, {
            className: `[&_[role=slider]:focus]:outline-2 [&_[role=slider]:focus]:outline-offset-2 [&_[role=slider]:focus]:outline-[var(--learning-block-accent)]`,
            children: (0, w.jsx)(v, {
              inputs: [
                {
                  variable: `F_1`,
                  variableFormat: `katex`,
                  unit: `N`,
                  ariaLabel: o.formatMessage({
                    id: `learningBlock.pascalsLawHydraulics.inputForceControl`,
                    defaultMessage: `Input force`,
                  }),
                  ...u,
                  ...s,
                },
                {
                  variable: `A_1`,
                  variableFormat: `katex`,
                  unit: `cm²`,
                  ariaLabel: o.formatMessage({
                    id: `learningBlock.pascalsLawHydraulics.inputAreaControl`,
                    defaultMessage: `Input piston area`,
                  }),
                  ...d,
                  ...s,
                },
                {
                  variable: `A_2`,
                  variableFormat: `katex`,
                  unit: `cm²`,
                  ariaLabel: o.formatMessage({
                    id: `learningBlock.pascalsLawHydraulics.outputAreaControl`,
                    defaultMessage: `Output piston area`,
                  }),
                  ...f,
                  ...s,
                },
              ],
            }),
          }),
        });
      }),
      (de = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = X(e),
          o = n === `thumbnail`,
          s = Z(a.inputAreaSquareCentimeters),
          c = Z(a.outputAreaSquareCentimeters),
          l = F - s / 2,
          u = F + s / 2,
          d = I - c / 2,
          p = I + c / 2,
          h = P + a.inputDisplacement * V,
          g = P - a.outputDisplacement * V,
          _ = h + L,
          v = g + L,
          ee = [
            `M ${l + 3} ${_}`,
            `H ${u - 6}`,
            `Q ${u - 3} ${_} ${u - 3} ${_ + 3}`,
            `V ${z}`,
            `Q ${u - 3} 211 ${u} 211`,
            `H ${d}`,
            `Q ${d + 3} 211 ${d + 3} ${z}`,
            `V ${v + 3}`,
            `Q ${d + 3} ${v} ${d + 6} ${v}`,
            `H ${p - 3}`,
            `V 242`,
            `Q ${p - 3} 245 ${p - 6} 245`,
            `H ${l + 6}`,
            `Q ${l + 3} 245 ${l + 3} 242`,
            `Z`,
          ].join(` `),
          b = oe(a.inputForceNewtons, T.max),
          x = oe(a.outputForce),
          S = h - ie,
          C = g - ie,
          E = Y(i, a.inputForceNewtons),
          D = Y(i, a.outputForce),
          O = Y(i, a.inputAreaSquareCentimeters),
          k = Y(i, a.outputAreaSquareCentimeters),
          A = Y(i, a.inputDisplacement),
          j = Y(i, a.outputDisplacement),
          H = Y(i, a.pressureIncrease),
          U = `F_1=${E}\\,\\mathrm{N}`,
          K = `F_2=${D}\\,\\mathrm{N}`,
          q = `A_1=${O}\\,\\mathrm{cm^2}`,
          J = `A_2=${k}\\,\\mathrm{cm^2}`,
          ae = i.formatMessage(
            {
              id: `learningBlock.pascalsLawHydraulics.visualizationDescription`,
              defaultMessage: `In this ideal hydraulic press, an input force of {inputForceNewtonsCount, plural, one {{inputForceNewtons} newton} other {{inputForceNewtons} newtons}} on an area of {inputAreaSquareCentimetersCount, plural, one {{inputAreaSquareCentimeters} square centimeter} other {{inputAreaSquareCentimeters} square centimeters}} creates an applied pressure of {pressureIncreaseCount, plural, one {{pressureIncrease} kilopascal} other {{pressureIncrease} kilopascals}}. The same pressure acts on the {outputAreaSquareCentimeters}-square-centimeter output piston to produce {outputForceCount, plural, one {{outputForce} newton} other {{outputForce} newtons}}, while {inputDisplacementCount, plural, one {{inputDisplacement} centimeter of input travel gives} other {{inputDisplacement} centimeters of input travel gives}} {outputDisplacementCount, plural, one {{outputDisplacement} centimeter} other {{outputDisplacement} centimeters}} of output travel; weight, friction, leakage, and energy loss are neglected.`,
            },
            {
              inputForceNewtonsCount: m(a.inputForceNewtons, {
                maximumFractionDigits: 1,
              }),
              inputAreaSquareCentimetersCount: m(a.inputAreaSquareCentimeters, {
                maximumFractionDigits: 1,
              }),
              pressureIncreaseCount: m(a.pressureIncrease, {
                maximumFractionDigits: 1,
              }),
              outputForceCount: m(a.outputForce, { maximumFractionDigits: 1 }),
              inputDisplacementCount: m(a.inputDisplacement, {
                maximumFractionDigits: 1,
              }),
              outputDisplacementCount: m(a.outputDisplacement, {
                maximumFractionDigits: 1,
              }),
              inputForceNewtons: E,
              inputAreaSquareCentimeters: O,
              pressureIncrease: H,
              outputAreaSquareCentimeters: k,
              outputForce: D,
              inputDisplacement: A,
              outputDisplacement: j,
            },
          );
        return (0, w.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center ${o ? `p-2` : `p-6`}`,
          children: (0, w.jsxs)(`div`, {
            className: o
              ? `relative w-full max-w-none`
              : `relative w-full max-w-[440px]`,
            style: { aspectRatio: `${M} / ${N}` },
            children: [
              (0, w.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: o ? `40 82 320 180` : `0 0 ${M} ${N}`,
                role: `img`,
                "aria-label": ae,
                className: `absolute inset-0 h-full w-full`,
                children: [
                  (0, w.jsxs)(`g`, {
                    "data-hydraulic-boundary": `outer`,
                    children: [
                      (0, w.jsx)(y, {
                        from: { x: l, y: R },
                        to: { x: l, y: B },
                        variant: `solidNeutral`,
                        color: G.chamber,
                        strokeWidth: 3,
                      }),
                      (0, w.jsx)(y, {
                        from: { x: l, y: B },
                        to: { x: p, y: B },
                        variant: `solidNeutral`,
                        color: G.chamber,
                        strokeWidth: 3,
                      }),
                      (0, w.jsx)(y, {
                        from: { x: p, y: B },
                        to: { x: p, y: R },
                        variant: `solidNeutral`,
                        color: G.chamber,
                        strokeWidth: 3,
                      }),
                    ],
                  }),
                  (0, w.jsxs)(`g`, {
                    "data-hydraulic-boundary": `inner`,
                    children: [
                      (0, w.jsx)(y, {
                        from: { x: u, y: R },
                        to: { x: u, y: z },
                        variant: `solidNeutral`,
                        color: G.chamber,
                        strokeWidth: 3,
                      }),
                      (0, w.jsx)(y, {
                        from: { x: u, y: z },
                        to: { x: d, y: z },
                        variant: `solidNeutral`,
                        color: G.chamber,
                        strokeWidth: 3,
                      }),
                      (0, w.jsx)(y, {
                        from: { x: d, y: z },
                        to: { x: d, y: R },
                        variant: `solidNeutral`,
                        color: G.chamber,
                        strokeWidth: 3,
                      }),
                    ],
                  }),
                  (0, w.jsx)(`path`, {
                    "data-hydraulic-fluid": !0,
                    d: ee,
                    fill: G.fluid,
                  }),
                  (0, w.jsx)(`rect`, {
                    "data-hydraulic-piston": `input`,
                    x: l,
                    y: h,
                    width: s,
                    height: L,
                    rx: 2,
                    fill: G.piston,
                    fillOpacity: 0.88,
                  }),
                  (0, w.jsx)(`rect`, {
                    "data-hydraulic-piston": `output`,
                    x: d,
                    y: g,
                    width: c,
                    height: L,
                    rx: 2,
                    fill: G.piston,
                    fillOpacity: 0.88,
                  }),
                  (0, w.jsx)(y, {
                    className: `hydraulic-force-arrow hydraulic-force-arrow-input`,
                    from: { x: F, y: S - b },
                    to: { x: F, y: S },
                    variant: `roundedArrowAccent`,
                    color: G.accent,
                    strokeWidth: 2.5,
                    arrowHeadLength: se(b),
                    arrowHeadHalfWidth: Q(b),
                  }),
                  (0, w.jsx)(y, {
                    className: `hydraulic-force-arrow hydraulic-force-arrow-output`,
                    from: { x: I, y: C },
                    to: { x: I, y: C - x },
                    variant: `roundedArrowAccent`,
                    color: G.accent,
                    strokeWidth: 2.5,
                    arrowHeadLength: se(x),
                    arrowHeadHalfWidth: Q(x),
                  }),
                  o
                    ? null
                    : (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsx)(ce, { currentY: h, x: te }),
                          (0, w.jsx)(ce, { currentY: g, x: ne }),
                        ],
                      }),
                ],
              }),
              o
                ? null
                : (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)($, {
                        dataLabel: `input-force`,
                        x: F,
                        y: re,
                        className: `font-semibold`,
                        style: { color: G.accent },
                        children: (0, w.jsx)(f, { latex: U }),
                      }),
                      (0, w.jsx)($, {
                        dataLabel: `output-force`,
                        x: I,
                        y: re,
                        className: `font-semibold`,
                        style: { color: G.accent },
                        children: (0, w.jsx)(f, { latex: K }),
                      }),
                      (0, w.jsxs)($, {
                        dataLabel: `input-travel`,
                        x: 40,
                        y: (P + h) / 2,
                        style: {
                          color: G.textSecondary,
                          transform: `translate(-100%, -50%)`,
                        },
                        children: [A, ` `, W],
                      }),
                      (0, w.jsxs)($, {
                        dataLabel: `output-travel`,
                        x: 360,
                        y: (P + g) / 2,
                        style: {
                          color: G.textSecondary,
                          transform: `translate(0, -50%)`,
                        },
                        children: [j, ` `, W],
                      }),
                      (0, w.jsx)($, {
                        dataLabel: `input-area`,
                        x: M / 2 - 40,
                        y: h + L + 16,
                        className: `font-semibold`,
                        style: { color: G.fluidText },
                        children: (0, w.jsx)(f, { latex: q }),
                      }),
                      (0, w.jsx)($, {
                        dataLabel: `output-area`,
                        x: 240,
                        y: g + L + 16,
                        className: `font-semibold`,
                        style: { color: G.fluidText },
                        children: (0, w.jsx)(f, { latex: J }),
                      }),
                      (0, w.jsx)($, {
                        dataLabel: `pressure`,
                        x: M / 2,
                        y: 228,
                        className: `font-semibold`,
                        style: { color: G.fluidText },
                        children: (0, w.jsx)(t, {
                          id: `learningBlock.pascalsLawHydraulics.sharedPressure`,
                          defaultMessage: `same pressure: {pressure} kPa`,
                          values: { pressure: H },
                        }),
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
fe();
export {
  le as PascalsLawHydraulicsCaption,
  ue as PascalsLawHydraulicsControls,
  de as PascalsLawHydraulicsVisualization,
};
//# sourceMappingURL=visualization-aac0fce10798.js.map
