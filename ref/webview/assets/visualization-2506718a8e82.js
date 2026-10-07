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
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { s as v, u as y } from "./learning-block-pointer-label-ef1d0378e54b.js";
import {
  a as b,
  i as x,
  n as ee,
  o as S,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as C, t as w } from "./escape-latex-text-77b4ee5f398b.js";
import { n as T, t as te } from "./type-3b03c35824de.js";
var E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  ne,
  P,
  F,
  re,
  I,
  L,
  R,
  ie,
  ae,
  oe,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  se,
  J,
  Y,
  ce,
  le,
  ue,
  X,
  Z,
  Q,
  $,
  de,
  fe;
function pe() {
  return (pe = e(() => {
    (o(),
      n(),
      ee(),
      s(),
      m(),
      y(),
      g(),
      te(),
      d(),
      C(),
      (E = i()),
      (D = T.parameters.massKilograms),
      (O = T.parameters.speedMetersPerSecond),
      (k = T.parameters.radiusMeters),
      (A = { baseMin: 0.5, baseMax: 5, step: 0.5 }),
      (j = { baseMin: 1, baseMax: 8, step: 0.5 }),
      (M = { baseMin: 1, baseMax: 5, step: 0.5 }),
      (N = { maxFractionDigits: 2 }),
      (ne = { width: 384, height: 256 }),
      (P = { x: 180, y: 128 }),
      (F = { width: 128, height: 128 }),
      (re = { x: 64, y: 64 }),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-accent)`),
      (R = `var(--text-secondary)`),
      (ie = 64),
      (ae = 36),
      (oe = 8),
      (z = 0.6),
      (B = 3),
      (V = 48),
      (H = 1.1),
      (U = 10),
      (W = 0.65),
      (G = 3),
      (K = 0.18),
      (q = 8),
      (se = (e) => ({
        massKilograms: x(e.massKilograms, D),
        speedMetersPerSecond: x(e.speedMetersPerSecond, O),
        radiusMeters: x(e.radiusMeters, k),
      })),
      (J = ({ massKilograms: e, speedMetersPerSecond: t, radiusMeters: n }) =>
        (e * t * t) / n),
      (Y = (e) => Math.sqrt(Math.max(0, e) * ie)),
      (ce = (e) => Math.max(0, e) * ae),
      (le = (e) => Math.max(0, e) * oe),
      (ue = (e) => Math.max(0, e) * z),
      (X = (e, t) => {
        let n = Math.abs(t),
          r = n >= 1e6 || (n > 0 && n < 0.01);
        return e.formatNumber(t, {
          maximumSignificantDigits: 6,
          notation: r ? `scientific` : `standard`,
        });
      }),
      (Z = (e, t) => {
        let n = Object.is(t, -0) ? 0 : t,
          r = Math.abs(n);
        if (r >= 1e6 || (r > 0 && r < 0.01)) {
          let [t, r] = n.toExponential(2).split(`e`);
          return `${w(p(e, Number(t), { maximumFractionDigits: 2, useGrouping: !1 }))}\\times10^{${w(p(e, Number(r), { useGrouping: !1 }))}}`;
        }
        return w(p(e, n, { maximumSignificantDigits: 6, useGrouping: !1 }));
      }),
      (Q = ({ values: e }) => {
        "use forget";
        let t = r(),
          {
            massKilograms: n,
            speedMetersPerSecond: i,
            radiusMeters: a,
          } = se(e),
          o = J({ massKilograms: n, speedMetersPerSecond: i, radiusMeters: a }),
          s = `F_c=\\frac{(${Z(t, n)}\\,\\mathrm{kg})(${Z(t, i)}\\,\\mathrm{m/s})^2}{${Z(t, a)}\\,\\mathrm{m}}=${Z(t, o)}\\,\\mathrm{N}`;
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(c, { content: s, format: `katex` }),
        });
      }),
      ($ = ({
        latex: e,
        x: t,
        y: n,
        color: r = `var(--text-primary)`,
        width: i = 30,
      }) =>
        (0, E.jsx)(`foreignObject`, {
          x: t - i / 2,
          y: n - 13,
          width: i,
          height: 26,
          style: { overflow: `visible`, pointerEvents: `none` },
          children: (0, E.jsx)(v, {
            bodyHeight: 24,
            bodyWidth: i,
            contentClassName: `overflow-visible`,
            contentStyle: { color: r },
            contentVariant: `compact_math`,
            fill: `transparent`,
            latex: e,
            pointerHeight: 0,
            pointerSide: `bottom`,
            stroke: `transparent`,
            strokeWidth: 0,
          }),
        })),
      (de = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = f(o),
          c = o.formatMessage({
            id: `learningBlock.centripetalForceMvr.radiusControlLabel`,
            defaultMessage: `radius (r)`,
          }),
          { inputSelectorProps: u } = b({
            allowed: D,
            control: A,
            onChange: (t) =>
              i(
                { ...e, massKilograms: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            options: N,
            value: e.massKilograms,
            valuesVersion: n,
          }),
          { inputSelectorProps: d } = b({
            allowed: O,
            control: j,
            onChange: (t) =>
              i(
                { ...e, speedMetersPerSecond: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            options: N,
            value: e.speedMetersPerSecond,
            valuesVersion: n,
          }),
          { inputSelectorProps: p } = b({
            allowed: k,
            control: M,
            onChange: (t) =>
              i(
                { ...e, radiusMeters: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            options: N,
            value: e.radiusMeters,
            valuesVersion: n,
          });
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.centripetalForceMvr.controlsDescription`,
            defaultMessage: `Adjust mass, tangential speed, and radius. The inward force grows with mass, grows especially quickly with speed because speed is squared, and decreases as radius grows.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              { variable: `m`, unit: `kg`, ...u, ...s },
              { variable: `v`, unit: `m/s`, ...d, ...s },
              { variable: c, variableFormat: `text`, unit: `m`, ...p, ...s },
            ],
          }),
        });
      }),
      (fe = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = i ? F : ne,
          o = i ? re : P,
          { safeValue: s } = S({
            allowed: D,
            control: A,
            options: N,
            value: e.massKilograms,
          }),
          { safeValue: c } = S({
            allowed: O,
            control: j,
            options: N,
            value: e.speedMetersPerSecond,
          }),
          { safeValue: l } = S({
            allowed: k,
            control: M,
            options: N,
            value: e.radiusMeters,
          }),
          u = J({ massKilograms: s, speedMetersPerSecond: c, radiusMeters: l }),
          d = i ? l * U : ce(l),
          f = { x: -1, y: 0 },
          p = { x: 0, y: -1 },
          m = { x: o.x + d, y: o.y },
          h = i ? Math.max(6, Y(s) * W) : Y(s),
          g = i ? (c > 0 ? Math.max(q, c * G) : 0) : le(c),
          v = i ? (u > 0 ? Math.max(q, u * K) : 0) : ue(u),
          y = { x: m.x, y: m.y - h },
          b = { x: m.x - h, y: m.y },
          x = { x: y.x + p.x * g, y: y.y + p.y * g },
          ee = { x: b.x + f.x * v, y: b.y + f.y * v },
          C = { x: o.x + d / 2, y: o.y + 16 },
          w = { x: m.x + 16, y: x.y },
          T = { x: b.x - Math.max(v / 2, 10), y: m.y - 16 },
          te =
            c === 0
              ? n.formatMessage(
                  {
                    id: `learningBlock.centripetalForceMvr.stationaryVisualizationAriaLabel`,
                    defaultMessage: `Circular path setup. A mass of {massValue} {massKilograms, plural, one {kilogram} other {kilograms}} is stationary on a path with radius {radiusValue} {radiusMeters, plural, one {meter} other {meters}}, so the centripetal force magnitude is zero. No velocity or force vector is shown.`,
                  },
                  {
                    massKilograms: s,
                    massValue: X(n, s),
                    radiusMeters: l,
                    radiusValue: X(n, l),
                  },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.centripetalForceMvr.visualizationAriaLabel`,
                    defaultMessage: `Uniform circular motion diagram. A mass of {massValue} {massKilograms, plural, one {kilogram} other {kilograms}} moves at {speedValue} {speedMetersPerSecond, plural, one {meter per second} other {meters per second}} around a circle with radius {radiusValue} {radiusMeters, plural, one {meter} other {meters}}. The net inward centripetal force magnitude is {forceValue} {force, plural, one {newton} other {newtons}}. The velocity vector is tangent to the circular path.`,
                  },
                  {
                    massKilograms: s,
                    massValue: X(n, s),
                    speedMetersPerSecond: c,
                    speedValue: X(n, c),
                    radiusMeters: l,
                    radiusValue: X(n, l),
                    force: u,
                    forceValue: X(n, u),
                  },
                );
        return (0, E.jsx)(`div`, {
          className: i
            ? `flex h-full w-full items-center justify-center p-1`
            : `flex h-full w-full items-center justify-center p-6`,
          children: (0, E.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${a.width} ${a.height}`,
            role: `img`,
            "aria-label": te,
            className: i ? `h-full w-full` : `h-full w-full max-w-[440px]`,
            children: [
              Array.from({ length: V }, (e, t) => {
                let n = (t / V) * Math.PI * 2;
                return (0, E.jsx)(
                  `circle`,
                  {
                    cx: o.x + Math.cos(n) * d,
                    cy: o.y + Math.sin(n) * d,
                    r: i ? 1.8 : H,
                    fill: R,
                    opacity: 0.45,
                  },
                  t,
                );
              }),
              (0, E.jsx)(_, {
                from: o,
                to: m,
                variant: `solidNeutral`,
                color: R,
                strokeWidth: 1.5,
                opacity: 0.72,
              }),
              (0, E.jsx)(`circle`, {
                cx: o.x,
                cy: o.y,
                r: i ? 3.5 : 5,
                fill: `var(--text-primary)`,
              }),
              (0, E.jsx)(_, {
                from: y,
                to: x,
                variant: `roundedArrowAccent`,
                color: L,
                strokeWidth: i ? 2.5 : B,
              }),
              (0, E.jsx)(_, {
                from: b,
                to: ee,
                variant: `roundedArrowAccent`,
                color: I,
                strokeWidth: i ? 2.5 : B,
              }),
              (0, E.jsx)(`circle`, {
                cx: m.x,
                cy: m.y,
                r: h,
                fill: `var(--text-primary)`,
              }),
              i
                ? null
                : (0, E.jsxs)(E.Fragment, {
                    children: [
                      (0, E.jsx)($, { latex: `r`, x: C.x, y: C.y, color: R }),
                      c > 0
                        ? (0, E.jsx)($, {
                            latex: `v`,
                            x: w.x,
                            y: w.y,
                            color: L,
                          })
                        : null,
                      u > 0
                        ? (0, E.jsx)($, {
                            latex: `F_c`,
                            x: T.x,
                            y: T.y,
                            color: I,
                            width: 36,
                          })
                        : null,
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
pe();
export {
  Q as CentripetalForceCaption,
  de as CentripetalForceControls,
  fe as CentripetalForceVisualization,
};
//# sourceMappingURL=visualization-2506718a8e82.js.map
