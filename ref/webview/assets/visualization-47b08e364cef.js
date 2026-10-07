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
import {
  i as f,
  o as p,
  r as m,
  t as h,
} from "./format-number-input-b026fe0339b2.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as v,
  i as y,
  n as b,
  t as x,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ee, t as S } from "./escape-latex-text-77b4ee5f398b.js";
import {
  i as te,
  n as C,
  r as ne,
  t as re,
} from "./unselected-circle-bf00608eea50.js";
import { n as w, t as T } from "./type-fa03d5dd9600.js";
var E,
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
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (E = i()),
      n(),
      b(),
      te(),
      C(),
      g(),
      c(),
      ee(),
      f(),
      T(),
      (D = a()),
      (O = [`v1`, `t1`, `v2`, `t2`]),
      (k = { min: 5, max: 40, step: 0.5, defaultValue: 12 }),
      (A = { min: 200, max: 600, step: 1, defaultValue: 300 }),
      (j = { v1: k, t1: A, v2: k, t2: A }),
      (M = {
        v1: w.parameters.v1,
        t1: w.parameters.t1,
        v2: w.parameters.v2,
        t2: w.parameters.t2,
      }),
      (N = {
        v1: { baseMin: k.min, baseMax: k.max, step: k.step },
        t1: { baseMin: A.min, baseMax: A.max, step: A.step },
        v2: { baseMin: k.min, baseMax: k.max, step: k.step },
        t2: { baseMin: A.min, baseMax: A.max, step: A.step },
      }),
      (P = { maxFractionDigits: 8 }),
      (F = 0.25),
      (I = { v1: `V_1`, t1: `T_1`, v2: `V_2`, t2: `T_2` }),
      (L = { v1: `L`, t1: `K`, v2: `L`, t2: `K` }),
      (R = {
        minRadius: 24,
        maxRadius: 58,
        leftCenterX: 102,
        rightCenterX: 218,
        knotY: 168,
        stringBottomY: 205,
      }),
      (z = (e, t, n) => Math.min(Math.max(e, t), n)),
      (B = {
        cooler: { primary: `var(--blue-100)`, secondary: `var(--blue-500)` },
        equal: { primary: `var(--gray-100)`, secondary: `var(--gray-500)` },
        warmer: { primary: `var(--red-100)`, secondary: `var(--red-500)` },
      }),
      (V = (e, t) =>
        Math.abs(e - t) < 0.01 ? B.equal : e < t ? B.cooler : B.warmer),
      (H = (e, t) =>
        !Number.isFinite(e) || !Number.isFinite(t) || t === 0 ? NaN : e / t),
      (U = (e, t) => h(e, t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (W = (e, t) => {
        let n = z(e / t, 0, 1);
        return R.minRadius + n * (R.maxRadius - R.minRadius);
      }),
      (G = (e) => (O.includes(e) ? e : `v2`)),
      (K = (e, t) => {
        let n = j[t].defaultValue;
        return z(
          typeof e == `number` && Number.isFinite(e) ? e : n,
          M[t].min,
          M[t].max,
        );
      }),
      (q = (e, t) => {
        let { v1: n, t1: r, v2: i, t2: a } = t;
        switch (e) {
          case `v1`:
            return H(i * r, a);
          case `t1`:
            return H(n * a, i);
          case `v2`:
            return H(n * a, r);
          case `t2`:
            return H(i * r, n);
          default:
            return NaN;
        }
      }),
      (J = (e) => {
        let t = G(e.solveFor),
          n = {
            v1: K(e.v1, `v1`),
            t1: K(e.t1, `t1`),
            v2: K(e.v2, `v2`),
            t2: K(e.t2, `t2`),
          },
          r = q(t, n),
          i = M[t],
          a = Number.isFinite(r) ? r : i.defaultValue;
        return { ...n, [t]: a, solveFor: t };
      }),
      (Y = (e, t) => {
        let n = M[e],
          r = Number.isFinite(t) ? t : n.defaultValue,
          i = Math.abs(r) * F,
          a = {
            ...n,
            min: Math.min(n.min, Math.max(0, r - i)),
            max: Math.max(n.max, r + i),
          },
          o = y(r, a);
        return { allowed: a, bounds: x(o, N[e], a, P), safeValue: o };
      }),
      (X = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = G(e.solveFor),
          c = v({
            allowed: M.v1,
            control: N.v1,
            onChange: (t) =>
              i({ ...e, v1: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: K(e.v1, `v1`),
            valuesVersion: n,
          }),
          l = v({
            allowed: M.t1,
            control: N.t1,
            onChange: (t) =>
              i({ ...e, t1: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: K(e.t1, `t1`),
            valuesVersion: n,
          }),
          d = v({
            allowed: M.v2,
            control: N.v2,
            onChange: (t) =>
              i({ ...e, v2: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: K(e.v2, `v2`),
            valuesVersion: n,
          }),
          f = v({
            allowed: M.t2,
            control: N.t2,
            onChange: (t) =>
              i({ ...e, t2: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: K(e.t2, `t2`),
            valuesVersion: n,
          }),
          p = { v1: c, t1: l, v2: d, t2: f },
          h = J({
            solveFor: s,
            v1: c.inputSelectorProps.value,
            t1: l.inputSelectorProps.value,
            v2: d.inputSelectorProps.value,
            t2: f.inputSelectorProps.value,
          }),
          g = Y(h.solveFor, h[h.solveFor]),
          y = v({
            allowed: g.allowed,
            bounds: g.bounds,
            control: N[h.solveFor],
            onChange: () => {},
            options: P,
            value: g.safeValue,
            valuesVersion: n,
          });
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(D.Fragment, {
            children: (0, D.jsx)(t, {
              id: `learningBlock.charlesLaw.chooseOneVariableToSolveInCharles`,
              defaultMessage: `Choose one variable to solve in Charles's law, then adjust the other three sliders to update the computed value.`,
            }),
          }),
          children: (0, D.jsx)(_, {
            inputs: O.map((e) => ({
              before: (0, D.jsx)(`button`, {
                type: `button`,
                onClick: () => {
                  (0, E.startTransition)(() => {
                    i(
                      (t) => ({ ...t, solveFor: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
                "aria-pressed": h.solveFor === e,
                className: `cursor-pointer transition-colors ${h.solveFor === e ? `text-token-text-primary` : `text-token-text-quaternary hover:text-token-text-primary`}`,
                children:
                  h.solveFor === e
                    ? (0, D.jsx)(ne, { className: `icon-sm` })
                    : (0, D.jsx)(re, { className: `icon-sm` }),
              }),
              variable: I[e],
              unit: L[e],
              ...(h.solveFor === e
                ? y.inputSelectorProps
                : p[e].inputSelectorProps),
              ...m(a),
              disabled: h.solveFor === e,
            })),
          }),
        });
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = r(),
          { v1: n, t1: i, v2: a, t2: o } = J(e);
        return (0, D.jsx)(d, {
          children: (0, D.jsx)(l, {
            content: `\\frac{V_1}{T_1}=\\frac{${S(U(t, n))}}{${S(U(t, i))}}=\\frac{V_2}{T_2}=\\frac{${S(U(t, a))}}{${S(U(t, o))}}`,
            format: `katex`,
          }),
        });
      }),
      (Q = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = (0, E.useId)().replace(/:/g, ``),
          { v1: i, t1: a, v2: o, t2: s } = J(e),
          c = Math.max(k.max, i, o, 1),
          l = W(i, c),
          u = W(o, c),
          d = R.knotY - l + 4,
          f = R.knotY - u + 4,
          m = V(a, s),
          h = V(s, a),
          g = `${n}-charles-balloon-left`,
          _ = `${n}-charles-balloon-right`,
          v = t.formatMessage(
            {
              id: `learningBlock.charlesLaw.stateOneTemperatureAndVolume`,
              defaultMessage: `State 1: {temperature} K, {volume} L`,
            },
            { temperature: U(t, a), volume: U(t, i) },
          ),
          y = t.formatMessage(
            {
              id: `learningBlock.charlesLaw.stateTwoTemperatureAndVolume`,
              defaultMessage: `State 2: {temperature} K, {volume} L`,
            },
            { temperature: U(t, s), volume: U(t, o) },
          ),
          b = t.formatMessage(
            {
              id: `learningBlock.charlesLaw.charlesSLawBalloonVisualizationStateOne`,
              defaultMessage: `Charles's law balloon visualization. State one balloon has volume {v1Count, plural, one {{v1} liter} other {{v1} liters}} at temperature {t1Count, plural, one {{t1} kelvin} other {{t1} kelvin}}. State two balloon has temperature {t2Count, plural, one {{t2} kelvin} other {{t2} kelvin}} with solved volume {v2Count, plural, one {{v2} liter} other {{v2} liters}}.`,
            },
            {
              v1Count: p(i, { maximumFractionDigits: 2 }),
              t1Count: p(a, { maximumFractionDigits: 2 }),
              t2Count: p(s, { maximumFractionDigits: 2 }),
              v2Count: p(o, { maximumFractionDigits: 2 }),
              v1: U(t, i),
              t1: U(t, a),
              t2: U(t, s),
              v2: U(t, o),
            },
          ),
          x = ({
            centerX: e,
            centerY: t,
            radius: n,
            gradientId: r,
            outlineColor: i,
          }) => {
            let a = t + n - 2,
              o = a + 9,
              s = Math.max(4, n * 0.11);
            return (0, D.jsxs)(`g`, {
              children: [
                (0, D.jsx)(`ellipse`, {
                  cx: e,
                  cy: t,
                  rx: n,
                  ry: n * 1.08,
                  fill: `url(#${r})`,
                  stroke: i,
                  strokeOpacity: 0.72,
                  strokeWidth: 1.2,
                }),
                (0, D.jsx)(`ellipse`, {
                  cx: e - n * 0.28,
                  cy: t - n * 0.36,
                  rx: n * 0.26,
                  ry: n * 0.18,
                  fill: `var(--text-inverted-static)`,
                  fillOpacity: 0.28,
                }),
                (0, D.jsx)(`path`, {
                  d: `M ${e} ${a} L ${e - s} ${o} L ${e + s} ${o} Z`,
                  fill: i,
                  fillOpacity: 0.72,
                  stroke: i,
                  strokeOpacity: 0.85,
                  strokeWidth: 0.8,
                }),
                (0, D.jsx)(`path`, {
                  d: `M ${e} ${o} C ${e - 4} ${o + 12} ${e + 4} ${R.stringBottomY - 10} ${e} ${R.stringBottomY}`,
                  stroke: `var(--text-secondary)`,
                  strokeOpacity: 0.85,
                  strokeWidth: 1.4,
                  fill: `none`,
                  strokeLinecap: `round`,
                }),
              ],
            });
          };
        return (0, D.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, D.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 320 220`,
            role: `img`,
            "aria-label": b,
            className: `max-h-[250px] max-w-[340px]`,
            children: [
              (0, D.jsxs)(`defs`, {
                children: [
                  (0, D.jsxs)(`radialGradient`, {
                    id: g,
                    cx: `30%`,
                    cy: `25%`,
                    r: `80%`,
                    children: [
                      (0, D.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: m.primary,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: m.secondary,
                      }),
                    ],
                  }),
                  (0, D.jsxs)(`radialGradient`, {
                    id: _,
                    cx: `30%`,
                    cy: `25%`,
                    r: `80%`,
                    children: [
                      (0, D.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: h.primary,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: h.secondary,
                      }),
                    ],
                  }),
                ],
              }),
              (0, D.jsx)(`text`, {
                x: R.leftCenterX,
                y: 18,
                textAnchor: `middle`,
                fill: `var(--text-secondary)`,
                fontSize: 9,
                children: v,
              }),
              (0, D.jsx)(`text`, {
                x: R.rightCenterX,
                y: 18,
                textAnchor: `middle`,
                fill: `var(--text-secondary)`,
                fontSize: 9,
                children: y,
              }),
              x({
                centerX: R.leftCenterX,
                centerY: d,
                radius: l,
                gradientId: g,
                outlineColor: m.secondary,
              }),
              x({
                centerX: R.rightCenterX,
                centerY: f,
                radius: u,
                gradientId: _,
                outlineColor: h.secondary,
              }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  Z as CharlesLawCaption,
  X as CharlesLawControls,
  Q as CharlesLawVisualization,
};
//# sourceMappingURL=visualization-47b08e364cef.js.map
