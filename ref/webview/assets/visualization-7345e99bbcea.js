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
import {
  i as d,
  o as f,
  r as p,
  t as m,
} from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as _,
  n as v,
  o as y,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import { n as S, t as C } from "./type-722d579b6777.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (o(),
      n(),
      v(),
      h(),
      s(),
      C(),
      d(),
      b(),
      (w = i()),
      (T = { min: 1, max: 40, step: 0.5, defaultValue: 8 }),
      (E = { min: 1, max: 20, step: 0.1, defaultValue: 9.8 }),
      (D = 320),
      (O = 230),
      (k = 116),
      (A = 48),
      (j = 88),
      (M = 58),
      (N = {
        block: `var(--learning-block-accent)`,
        blockStroke: `var(--learning-block-accent)`,
        arrow: `var(--learning-block-accent)`,
        axis: `var(--border-heavy)`,
        label: `var(--text-primary)`,
        textMuted: `var(--text-secondary)`,
      }),
      (P = (e, t, n = 2) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (F = S.parameters.mass),
      (I = S.parameters.gravity),
      (L = { baseMin: T.min, baseMax: T.max, step: T.step }),
      (R = { baseMin: E.min, baseMax: E.max, step: E.step }),
      (z = ({ mass: e, gravity: t }) => e * t),
      (B = (e, t) => 30 + Math.min(e / Math.max(t, 1), 1) * 65),
      (V = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = y({ allowed: F, control: L, value: e.mass }),
          { safeValue: i } = y({ allowed: I, control: R, value: e.gravity }),
          a = z({ mass: n, gravity: i });
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(c, {
            content: `F_g=mg=(${x(P(t, n))})(${x(P(t, i))})=${x(P(t, a))}\\,\\text{N}`,
            format: `katex`,
          }),
        });
      }),
      (H = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = p(o),
          { inputSelectorProps: c, safeValue: u } = _({
            allowed: F,
            control: L,
            onChange: (t) =>
              i(
                { ...e, mass: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.mass,
            valuesVersion: n,
          }),
          { inputSelectorProps: d, safeValue: f } = _({
            allowed: I,
            control: R,
            onChange: (t) =>
              i(
                { ...e, gravity: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.gravity,
            valuesVersion: n,
          });
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(w.Fragment, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.weightForce.weightForceControlsAdjustMassAndGravitational`,
              defaultMessage: `Weight-force controls adjust mass and gravitational acceleration, then recompute F sub g equals m g.`,
            }),
          }),
          children: (0, w.jsx)(g, {
            inputs: [
              { variable: `m`, unit: `kg`, ...c, ...s },
              { variable: `g`, unit: `m/s^2`, ...d, ...s },
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        "use forget";
        let t = r(),
          { bounds: n, safeValue: i } = y({
            allowed: F,
            control: L,
            value: e.mass,
          }),
          { bounds: a, safeValue: o } = y({
            allowed: I,
            control: R,
            value: e.gravity,
          }),
          s = { mass: i, gravity: o },
          c = z(s),
          l = B(c, n.max * a.max),
          u = 106 + l,
          d = t.formatMessage(
            {
              id: `learningBlock.weightForce.weightForceDiagramWithMassMassGravity`,
              defaultMessage: `Weight-force diagram with mass {massCount, plural, one {{mass} kilogram} other {{mass} kilograms}}, gravity {gravityCount, plural, one {{gravity} meter per second squared} other {{gravity} meters per second squared}}, and downward force {forceCount, plural, one {{force} newton} other {{force} newtons}}.`,
            },
            {
              massCount: f(s.mass, { maximumFractionDigits: 1 }),
              gravityCount: f(s.gravity, { maximumFractionDigits: 2 }),
              forceCount: f(c, { maximumFractionDigits: 2 }),
              mass: P(t, s.mass, 1),
              gravity: P(t, s.gravity, 2),
              force: P(t, c, 2),
            },
          );
        return (0, w.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${D} ${O}`,
          role: `img`,
          "aria-label": d,
          className: `mx-auto block h-full max-h-[250px] w-full max-w-[340px] p-4`,
          children: [
            (0, w.jsx)(`line`, {
              x1: 68,
              y1: 182,
              x2: 252,
              y2: 182,
              stroke: N.axis,
              strokeWidth: 2,
              strokeLinecap: `round`,
            }),
            (0, w.jsx)(`rect`, {
              x: k,
              y: A,
              width: j,
              height: M,
              fill: N.block,
              stroke: N.blockStroke,
              strokeWidth: 1.4,
              rx: 8,
            }),
            (0, w.jsx)(`text`, {
              x: 160,
              y: 81,
              textAnchor: `middle`,
              fill: N.label,
              className: `text-[11px]`,
              children: `m=${P(t, s.mass, 1)}kg`,
            }),
            (0, w.jsx)(`line`, {
              x1: 160,
              y1: 106,
              x2: 160,
              y2: u,
              stroke: N.arrow,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            (0, w.jsx)(`polygon`, {
              points: `153,${u - 8} 167,${u - 8} 160,${u + 8}`,
              fill: N.arrow,
            }),
            (0, w.jsx)(`text`, {
              x: 174,
              y: 106 + l / 2,
              textAnchor: `start`,
              fill: N.label,
              className: `text-[11px]`,
              children: `F_g=${P(t, c, 1)}N`,
            }),
            (0, w.jsx)(`text`, {
              x: 160,
              y: 212,
              textAnchor: `middle`,
              fill: N.textMuted,
              className: `text-[10px]`,
              children: `g=${P(t, s.gravity, 2)} m/s^2`,
            }),
          ],
        });
      }));
  }))();
}
W();
export {
  V as WeightForceCaption,
  H as WeightForceControls,
  U as WeightForceVisualization,
};
//# sourceMappingURL=visualization-7345e99bbcea.js.map
