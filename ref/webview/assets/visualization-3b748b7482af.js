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
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
var y,
  b,
  x,
  S,
  C,
  w,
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
  U,
  W,
  G;
function K() {
  return (K = e(() => {
    (s(),
      (y = i()),
      n(),
      h(),
      c(),
      _(),
      f(),
      (b = a()),
      (x = { min: 0.4, max: 1.8, step: 0.1, defaultValue: 0.8 }),
      (S = { min: 0.6, max: 1.4, step: 0.1, defaultValue: 1 }),
      (C = 220),
      (w = { x: 52, y: 34, width: 176, height: 148 }),
      (T = 84),
      (E = { width: 58, height: 66, x: 111 }),
      (D = 1),
      (O = 9),
      (k = {
        tank: `var(--border-heavy)`,
        fluid: `var(--blue-200)`,
        fluidLine: `var(--blue-500)`,
        object: `var(--text-primary)`,
        buoyantForce: `var(--learning-block-accent)`,
        weightForce: `var(--text-primary)`,
        supportForce: `var(--text-secondary)`,
      }),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e, t) =>
        Number.isFinite(e) ? A(e, t.min, t.max) : t.defaultValue),
      (M = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : A((e - t) / (n - t), 0, 1)),
      (N = (e, t, n) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (P = (e, t) => N(e, t, 1)),
      (F = (e, t) => N(e, t, 2)),
      (I = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 0 })),
      (L = (e) => ({
        objectDensity: j(e.objectDensity, x),
        fluidDensity: j(e.fluidDensity, S),
      })),
      (R = (e) => (e === 1 ? `neutral` : e < 1 ? `floats` : `sinks`)),
      (z = (e) => {
        let t = L(e),
          n = t.objectDensity / t.fluidDensity,
          r = R(n),
          i = r === `floats` ? n : 1,
          a = r === `sinks` ? 1 / n : 1;
        return {
          ...t,
          state: r,
          densityRatio: n,
          displacedFraction: i,
          forceRatio: a,
        };
      }),
      (B = (e, t) => {
        let n = v(P(t, e.objectDensity)),
          r = v(P(t, e.fluidDensity)),
          i = v(
            t.formatMessage({
              id: `learningBlock.buoyancy.stateFloats`,
              defaultMessage: `floats`,
            }),
          ),
          a = v(
            t.formatMessage({
              id: `learningBlock.buoyancy.stateNeutral`,
              defaultMessage: `neutral`,
            }),
          ),
          o = v(
            t.formatMessage({
              id: `learningBlock.buoyancy.stateSinks`,
              defaultMessage: `sinks`,
            }),
          ),
          s = v(
            t.formatMessage({
              id: `learningBlock.buoyancy.submergedFormulaLabel`,
              defaultMessage: `submerged`,
            }),
          ),
          c = v(
            t.formatMessage({
              id: `learningBlock.buoyancy.supportFormulaLabel`,
              defaultMessage: `support`,
            }),
          );
        return e.state === `sinks`
          ? `\\frac{\\rho_f}{\\rho_o}=\\frac{${r}}{${n}}=${v(F(t, e.forceRatio))}\\Rightarrow F_b=${v(I(t, e.forceRatio))}W,\\quad F_{${c}}=${v(I(t, 1 - e.forceRatio))}W\\Rightarrow F_b+F_{${c}}=W\\Rightarrow${o}`
          : e.state === `neutral`
            ? `\\rho_o=\\rho_f=${n}\\Rightarrow F_b=W\\Rightarrow${a}`
            : `\\frac{\\rho_o}{\\rho_f}=\\frac{${n}}{${r}}=${v(F(t, e.densityRatio))}\\Rightarrow${v(I(t, e.displacedFraction))}\\ ${s}\\Rightarrow${i}`;
      }),
      (V = ({ values: e }) => {
        let t = r(),
          n = z(e);
        return (0, b.jsx)(d, {
          children: (0, b.jsx)(l, { content: B(n, t), format: `katex` }),
        });
      }),
      (H = (e) => {
        let t = w.y + w.height,
          n = t - T;
        return e.state === `floats`
          ? T - E.height * (1 - e.displacedFraction)
          : e.state === `neutral`
            ? T + (n - E.height) / 2
            : t - E.height;
      }),
      (U = ({
        anchor: e = `center`,
        color: t,
        direction: n,
        length: r,
        x: i,
        y: a,
      }) => {
        let o = r / 2,
          s =
            e === `tail`
              ? n === `up`
                ? a - r
                : a + r
              : n === `up`
                ? a - o
                : a + o,
          c = e === `tail` ? a : n === `up` ? a + o : a - o,
          l = A(r * 0.28, 3.5, 5),
          u = n === `up` ? s + l : s - l;
        return (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(`line`, {
              x1: i,
              y1: c,
              x2: i,
              y2: s,
              stroke: t,
              strokeWidth: 2,
              strokeLinecap: `round`,
            }),
            (0, b.jsx)(`polygon`, {
              points: `${i - l},${u} ${i + l},${u} ${i},${s}`,
              fill: t,
            }),
          ],
        });
      }),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(i),
          s = z(e);
        return (0, b.jsx)(u, {
          screenReaderContent: (0, b.jsx)(b.Fragment, {
            children: (0, b.jsx)(t, {
              id: `learningBlock.buoyancy.objectAndFluidDensitySlidersUseValues`,
              defaultMessage: `Object and fluid density sliders update the displaced volume fraction, buoyant force ratio, and whether the object floats, sinks, or is neutrally buoyant.`,
            }),
          }),
          children: (0, b.jsx)(g, {
            inputs: [
              {
                variable: `\\rho_o`,
                unit: `g/cm^3`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: s.objectDensity,
                onChange: (e) =>
                  n(
                    L({ ...s, objectDensity: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                ...a,
              },
              {
                variable: `\\rho_f`,
                unit: `g/cm^3`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: s.fluidDensity,
                onChange: (e) =>
                  n(
                    L({ ...s, fluidDensity: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                ...a,
              },
            ],
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, y.useId)().replace(/:/g, ``),
          a = t === `thumbnail`,
          o = z(e),
          s = w.y + w.height,
          c = H(o),
          l = c + E.height,
          u = c + E.height / 2,
          d = E.x + E.width / 2,
          f = o.state === `sinks`,
          p = o.state === `floats` ? T : c,
          m = l - p,
          h = p + m / 2,
          g = M(o.objectDensity, x.min, x.max),
          _ = 0.07 + g * 0.13,
          v = 24 + g * 6,
          S = v * o.forceRatio,
          A = o.state === `floats` ? h : u,
          j = f ? v - S : 0,
          N = j >= (a ? O : D),
          I = f ? d + 16 : d,
          L = o.state === `floats`,
          R = o.state === `floats` ? 0.75 : a ? 0.22 : 0.32,
          B = a ? `30 10 ${C} ${C}` : `25 20 230 180`,
          V = o.state === `floats` ? Math.min(A - S - 4, 78) : A - S - 4,
          W =
            o.state === `floats`
              ? Math.max(u + v + 9, 102)
              : Math.min(u + v + 9, s - 6),
          G = s - Math.max(j, 26) - 5,
          K =
            o.state === `floats`
              ? n.formatMessage({
                  id: `learningBlock.buoyancy.ariaStateFloats`,
                  defaultMessage: `floats`,
                })
              : o.state === `neutral`
                ? n.formatMessage({
                    id: `learningBlock.buoyancy.ariaStateNeutral`,
                    defaultMessage: `is neutrally buoyant`,
                  })
                : n.formatMessage({
                    id: `learningBlock.buoyancy.ariaStateSinks`,
                    defaultMessage: `sinks to the bottom, where support balances the remaining weight`,
                  }),
          q = n.formatMessage(
            {
              id: `learningBlock.buoyancy.buoyancyDiagramObjectDensityRelativeToWater`,
              defaultMessage: `Buoyancy diagram. Object density relative to water is {objectDensity}, fluid density relative to water is {fluidDensity}; the object {state} with displaced volume fraction {displacedFraction} and buoyant-force ratio {forceRatio}.`,
            },
            {
              objectDensity: P(n, o.objectDensity),
              fluidDensity: P(n, o.fluidDensity),
              state: K,
              displacedFraction: F(n, o.displacedFraction),
              forceRatio: F(n, o.forceRatio),
            },
          ),
          J = n.formatMessage({
            id: `learningBlock.buoyancy.buoyancyArrowLabel`,
            defaultMessage: `buoyancy`,
          }),
          Y = n.formatMessage({
            id: `learningBlock.buoyancy.weightArrowLabel`,
            defaultMessage: `weight`,
          }),
          X = n.formatMessage({
            id: `learningBlock.buoyancy.supportArrowLabel`,
            defaultMessage: `support`,
          });
        return (0, b.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${a ? `p-1` : `learning-block-wide-safe-spacing px-4 pt-4 pb-4`}`,
          children: (0, b.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: B,
            role: `img`,
            "aria-label": q,
            className: a
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[300px]`,
            children: [
              (0, b.jsx)(`defs`, {
                children: (0, b.jsx)(`clipPath`, {
                  id: i,
                  children: (0, b.jsx)(`rect`, {
                    x: E.x,
                    y: p,
                    width: E.width,
                    height: m,
                  }),
                }),
              }),
              (0, b.jsx)(`rect`, {
                x: w.x + 1,
                y: T,
                width: w.width - 2,
                height: s - T - 1,
                fill: k.fluid,
                fillOpacity: 0.28,
              }),
              (0, b.jsx)(`rect`, {
                x: E.x,
                y: c,
                width: E.width,
                height: E.height,
                rx: 5,
                fill: k.object,
                fillOpacity: _,
                stroke: k.object,
                strokeWidth: 1.2,
                strokeOpacity: 0.78,
              }),
              (0, b.jsx)(`rect`, {
                x: E.x,
                y: c,
                width: E.width,
                height: E.height,
                rx: 5,
                fill: k.fluid,
                fillOpacity: 0.22,
                clipPath: `url(#${i})`,
              }),
              L
                ? (0, b.jsx)(`rect`, {
                    x: E.x + 3,
                    y: p,
                    width: E.width - 6,
                    height: m,
                    fill: `none`,
                    stroke: k.fluidLine,
                    strokeWidth: 1,
                    strokeDasharray: `2 2`,
                    strokeOpacity: R,
                  })
                : null,
              (0, b.jsx)(`rect`, {
                x: E.x,
                y: c,
                width: E.width,
                height: E.height,
                rx: 5,
                fill: `none`,
                stroke: k.object,
                strokeWidth: 1.2,
                strokeOpacity: 0.82,
              }),
              f
                ? (0, b.jsx)(`line`, {
                    x1: E.x + 7,
                    y1: s,
                    x2: E.x + E.width - 7,
                    y2: s,
                    stroke: k.object,
                    strokeWidth: 2,
                    strokeLinecap: `round`,
                    opacity: 0.55,
                  })
                : null,
              (0, b.jsx)(`line`, {
                x1: w.x + 4,
                y1: T,
                x2: w.x + w.width - 4,
                y2: T,
                stroke: k.fluidLine,
                strokeWidth: 1.2,
                strokeLinecap: `round`,
                opacity: 0.75,
              }),
              (0, b.jsx)(U, {
                anchor: `tail`,
                color: k.buoyantForce,
                direction: `up`,
                length: S,
                x: d,
                y: A,
              }),
              (0, b.jsx)(U, {
                anchor: `tail`,
                color: k.weightForce,
                direction: `down`,
                length: v,
                x: d,
                y: u,
              }),
              f && N
                ? (0, b.jsx)(U, {
                    anchor: `tail`,
                    color: k.supportForce,
                    direction: `up`,
                    length: j,
                    x: I,
                    y: s - 1,
                  })
                : null,
              a
                ? null
                : (0, b.jsxs)(b.Fragment, {
                    children: [
                      (0, b.jsx)(`text`, {
                        x: E.x - 8,
                        y: V,
                        textAnchor: `end`,
                        fill: k.buoyantForce,
                        className: `text-[10px]`,
                        children: J,
                      }),
                      (0, b.jsx)(`text`, {
                        x: E.x + E.width + 8,
                        y: W,
                        fill: k.weightForce,
                        className: `text-[10px]`,
                        children: Y,
                      }),
                      f && N
                        ? (0, b.jsx)(`text`, {
                            x: E.x + E.width + 8,
                            y: G,
                            fill: k.supportForce,
                            className: `text-[10px]`,
                            children: X,
                          })
                        : null,
                    ],
                  }),
              (0, b.jsx)(`path`, {
                d: `M ${w.x} ${w.y} V ${s} H ${w.x + w.width} V ${w.y}`,
                fill: `none`,
                stroke: k.tank,
                strokeWidth: 1.6,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
              }),
              (0, b.jsx)(`line`, {
                x1: w.x - 4,
                y1: s,
                x2: w.x + w.width + 4,
                y2: s,
                stroke: k.tank,
                strokeWidth: 1.6,
                strokeLinecap: `round`,
                opacity: 0.75,
              }),
            ],
          }),
        });
      }));
  }))();
}
K();
export {
  V as BuoyancyCaption,
  W as BuoyancyControls,
  G as BuoyancyVisualization,
};
//# sourceMappingURL=visualization-3b748b7482af.js.map
