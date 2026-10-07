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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { n as y, t as b } from "./type-5028a1c12442.js";
var x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (b(),
      (x = {
        min: y.parameters.netForceNewtons.min,
        max: y.parameters.netForceNewtons.max,
        step: 1,
        defaultValue: y.parameters.netForceNewtons.defaultValue,
      }),
      (S = {
        min: y.parameters.massKilograms.min,
        max: y.parameters.massKilograms.max,
        step: 0.5,
        defaultValue: y.parameters.massKilograms.defaultValue,
      }),
      (C = (e, t, n) => Math.min(Math.max(e, t), n)),
      (w = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return C(n, t.min, t.max);
      }),
      (T = (e) => ({
        netForceNewtons: w(e.netForceNewtons, x),
        massKilograms: w(e.massKilograms, S),
      })),
      (E = (e) => {
        let t = T(e);
        return {
          ...t,
          accelerationMetersPerSecondSquared:
            t.netForceNewtons / t.massKilograms,
        };
      }),
      (D = (e, t = 2) => {
        let n = 10 ** t,
          r = Math.round((e + 2 ** -52) * n) / n;
        return Object.is(r, -0) ? 0 : r;
      }),
      (O = (e) => (Math.abs(e - D(e)) > 1e-12 ? `\\approx` : `=`)),
      (k = (e) => {
        let t = E(e),
          n =
            O(t.netForceNewtons) === `\\approx` ||
            O(t.massKilograms) === `\\approx`,
          r = O(t.accelerationMetersPerSecondSquared) === `\\approx`;
        return {
          substitutionRelation: n ? `\\approx` : `=`,
          resultRelation: n || r ? `\\approx` : `=`,
        };
      }));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (o(),
      n(),
      s(),
      p(),
      _(),
      h(),
      A(),
      d(),
      (j = i()),
      (M = { width: 360, height: 220 }),
      (N = 184),
      (P = 145),
      (F = 72),
      (I = 48),
      (L = 9),
      (R = 14),
      (z = 8),
      (B = `var(--text-secondary)`),
      (V = `var(--learning-block-accent)`),
      (H = (e, t, n = 2) =>
        e.formatNumber(D(t, n), {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (U = (e) => (O(e) === `=` ? `=` : `≈`)),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = f(i),
          s = T(e),
          c = E(s),
          u = i.formatMessage({
            id: `learningBlock.newtonSecondLaw.massInputAriaLabel`,
            defaultMessage: `Mass`,
          }),
          d = i.formatMessage({
            id: `learningBlock.newtonSecondLaw.netForceInputAriaLabel`,
            defaultMessage: `Net force`,
          }),
          p = i.formatMessage(
            {
              id: `learningBlock.newtonSecondLaw.massAriaValueText`,
              defaultMessage: `{massKilogramsCount, plural, one {{massKilograms} kilogram} other {{massKilograms} kilograms}}`,
            },
            {
              massKilogramsCount: D(s.massKilograms, 2),
              massKilograms: H(i, s.massKilograms),
            },
          ),
          h = i.formatMessage(
            {
              id: `learningBlock.newtonSecondLaw.netForceAriaValueText`,
              defaultMessage: `{forceNewtonsCount, plural, one {{forceNewtons} newton} other {{forceNewtons} newtons}}`,
            },
            {
              forceNewtonsCount: D(s.netForceNewtons, 2),
              forceNewtons: H(i, s.netForceNewtons),
            },
          ),
          g = (e) => {
            n(T(e), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsxs)(j.Fragment, {
            children: [
              (0, j.jsx)(`div`, {
                children: (0, j.jsx)(t, {
                  id: `learningBlock.newtonSecondLaw.controlsDescription`,
                  defaultMessage: `The sliders change mass in kilograms and net force in newtons. Acceleration is calculated by dividing net force by mass.`,
                }),
              }),
              (0, j.jsx)(`div`, {
                children: (0, j.jsx)(t, {
                  id: `learningBlock.newtonSecondLaw.controlsResult`,
                  defaultMessage: `The resulting acceleration is {accelerationCount, plural, one {{acceleration} meter per second squared} other {{acceleration} meters per second squared}}.`,
                  values: {
                    accelerationCount: D(
                      c.accelerationMetersPerSecondSquared,
                      2,
                    ),
                    acceleration: H(i, c.accelerationMetersPerSecondSquared),
                  },
                }),
              }),
            ],
          }),
          children: (0, j.jsx)(m, {
            inputs: [
              {
                variable: `F_{\\mathrm{net}}`,
                variableFormat: `katex`,
                unit: `N`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: s.netForceNewtons,
                ariaLabel: d,
                ariaValueText: h,
                ...o,
                formatValueForInput: (e) => H(i, e),
                onChange: (e) => g({ ...s, netForceNewtons: e }),
              },
              {
                variable: `m`,
                variableFormat: `katex`,
                unit: `kg`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: s.massKilograms,
                ariaLabel: u,
                ariaValueText: p,
                ...o,
                formatValueForInput: (e) => H(i, e),
                onChange: (e) => g({ ...s, massKilograms: e }),
              },
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = E(e),
          { resultRelation: i, substitutionRelation: a } = k(n),
          o = `a=\\frac{F_{\\mathrm{net}}}{m}${a}\\frac{${v(H(t, n.netForceNewtons))}\\,\\mathrm{N}}{${v(H(t, n.massKilograms))}\\,\\mathrm{kg}}${i}${v(H(t, n.accelerationMetersPerSecondSquared))}\\,\\mathrm{m/s^2}`;
        return (0, j.jsx)(u, {
          children: (0, j.jsx)(c, { content: o, format: `katex` }),
        });
      }),
      (K = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = E(e),
          a = Math.sqrt(i.massKilograms / S.min),
          o = F * a,
          s = I * a,
          c = P - o / 2,
          l = N - s,
          u = i.netForceNewtons * L,
          d = i.accelerationMetersPerSecondSquared * R,
          f = { x: P, y: 70 },
          p = { x: c + o + z, y: N - s / 2 },
          m = t !== `thumbnail`,
          h = `m ${U(i.massKilograms)} ${H(n, i.massKilograms)} kg`,
          _ = `Fₙₑₜ ${U(i.netForceNewtons)} ${H(n, i.netForceNewtons)} N`,
          v = `a ${U(i.accelerationMetersPerSecondSquared)} ${H(n, i.accelerationMetersPerSecondSquared)} m/s²`,
          y = n.formatMessage(
            {
              id: `learningBlock.newtonSecondLaw.visualizationAriaLabelRight`,
              defaultMessage: `Newton's second law diagram. Mass is {massKilogramsCount, plural, one {{massKilograms} kilogram} other {{massKilograms} kilograms}}, net force is {forceNewtonsCount, plural, one {{forceNewtons} newton} other {{forceNewtons} newtons}}, and acceleration is {accelerationCount, plural, one {{acceleration} meter per second squared} other {{acceleration} meters per second squared}}. The net force and acceleration point right.`,
            },
            {
              massKilogramsCount: D(i.massKilograms, 2),
              forceNewtonsCount: D(i.netForceNewtons, 2),
              accelerationCount: D(i.accelerationMetersPerSecondSquared, 2),
              massKilograms: H(n, i.massKilograms),
              forceNewtons: H(n, i.netForceNewtons),
              acceleration: H(n, i.accelerationMetersPerSecondSquared),
            },
          );
        return (0, j.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, j.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${M.width} ${M.height}`,
            preserveAspectRatio: `xMidYMid meet`,
            role: `img`,
            "aria-label": y,
            className: `h-full w-full max-w-[430px]`,
            children: [
              (0, j.jsx)(`line`, {
                x1: `24`,
                x2: `336`,
                y1: N,
                y2: N,
                stroke: `var(--border-subtle)`,
                strokeLinecap: `round`,
                strokeWidth: `1.4`,
              }),
              (0, j.jsx)(`rect`, {
                "data-mass-box": !0,
                x: c,
                y: l,
                width: o,
                height: s,
                rx: `6`,
                fill: `var(--bg-elevated-primary)`,
                stroke: `var(--border-heavy)`,
                strokeWidth: `1.4`,
              }),
              m
                ? (0, j.jsx)(`text`, {
                    x: P,
                    y: N - s / 2,
                    fill: B,
                    fontSize: `10`,
                    fontWeight: `600`,
                    paintOrder: `stroke`,
                    stroke: `var(--bg-primary)`,
                    strokeLinejoin: `round`,
                    strokeWidth: `3`,
                    textAnchor: `middle`,
                    dominantBaseline: `middle`,
                    children: h,
                  })
                : null,
              (0, j.jsx)(g, {
                anchor: f,
                toward: { x: f.x + u, y: f.y },
                size: 1,
                color: V,
                label: m ? _ : void 0,
                labelColor: V,
                labelFormat: `text`,
                labelHeight: 22,
                labelOffsetPx: -18,
                labelWidth: 132,
                maxLength: u,
                minLength: u,
                strokeWidth: 2.8,
              }),
              (0, j.jsx)(g, {
                anchor: p,
                toward: { x: p.x + d, y: p.y },
                size: 1,
                color: V,
                className: `opacity-70`,
                maxLength: d,
                minLength: d,
                strokeWidth: 2.4,
              }),
              m
                ? (0, j.jsx)(`text`, {
                    "data-acceleration-label": !0,
                    x: p.x,
                    y: p.y - 16,
                    fill: V,
                    fontSize: `10`,
                    fontWeight: `600`,
                    opacity: `0.7`,
                    textAnchor: `start`,
                    children: v,
                  })
                : null,
            ],
          }),
        });
      }));
  }))();
}
q();
export {
  G as NewtonSecondLawCaption,
  W as NewtonSecondLawControls,
  K as NewtonSecondLawVisualization,
};
//# sourceMappingURL=visualization-99a8144b8925.js.map
