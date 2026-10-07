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
  o as ee,
  r as p,
  t as m,
} from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as te } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as v,
  n as y,
  o as b,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as x,
  t as ne,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import { n as w, t as T } from "./type-3941c7525dca.js";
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
  Q,
  $,
  re,
  ie;
function ae() {
  return (ae = e(() => {
    (s(),
      (E = i()),
      n(),
      y(),
      h(),
      c(),
      S(),
      f(),
      _(),
      x(),
      T(),
      (D = a()),
      (O = {
        min: -4,
        max: 4,
        step: 0.1,
        defaultValue: w.parameters.x.defaultValue,
      }),
      (k = {
        min: -1.5,
        max: 1.5,
        step: 0.1,
        defaultValue: w.parameters.mu.defaultValue,
      }),
      (A = {
        min: 0.4,
        max: 1.8,
        step: 0.1,
        defaultValue: w.parameters.sigma.defaultValue,
      }),
      (j = w.parameters.x),
      (M = w.parameters.mu),
      (N = w.parameters.sigma),
      (P = { baseMin: O.min, baseMax: O.max, step: O.step }),
      (F = { baseMin: k.min, baseMax: k.max, step: k.step }),
      (I = { baseMin: A.min, baseMax: A.max, step: A.step }),
      (L = -8),
      (R = 8),
      (z = 180),
      (B = 90),
      (V = 1.12),
      (H = { min: L, max: R }),
      (U = {
        curve: `var(--learning-block-color-primary)`,
        shade: `var(--learning-block-accent-surface)`,
        muLine: `var(--text-secondary)`,
        xLine: `var(--learning-block-accent)`,
      }),
      (W = (e, t, n) => Math.min(Math.max(e, t), n)),
      (G = (e, t, n = 2) =>
        m(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (K = (e, t) => {
        let n = e.formatNumberToParts(t, {
            style: `percent`,
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
            useGrouping: !1,
          }),
          r = ``,
          i = ``,
          a = () => {
            i &&= ((r += C(i)), ``);
          };
        return (
          n.forEach((e) => {
            if (e.type === `literal` && /\s/u.test(e.value)) {
              (a(), (r += e.value.replace(/\s+/gu, `~`)));
              return;
            }
            i += e.value;
          }),
          a(),
          r
        );
      }),
      (q = ({ x: e, mu: t, sigma: n }) => (e - t) / n),
      (J = (e, t, n) =>
        Math.exp(-0.5 * ((e - t) / n) ** 2) / (n * Math.sqrt(2 * Math.PI))),
      (Y = (e, t, n, r = z) =>
        Array.from({ length: r + 1 }, (i, a) => {
          let o = n.min + (a / r) * (n.max - n.min);
          return { x: o, y: J(o, e, t) };
        })),
      (X = (e, t, n, r) => {
        let i = W(n, r.min, r.max);
        return i <= r.min
          ? []
          : [
              {
                kind: `highlight`,
                points: [
                  { x: r.min, y: 0 },
                  ...Y(e, t, { min: r.min, max: i }, B),
                  { x: i, y: 0 },
                ],
                fill: U.shade,
                opacity: 1,
              },
            ];
      }),
      (Z = (e) => {
        let t = e < 0 ? -1 : 1,
          n = Math.abs(e),
          r = 1 / (1 + 0.3275911 * n);
        return (
          t *
          (1 -
            ((((1.061405429 * r - 1.453152027) * r + 1.421413741) * r -
              0.284496736) *
              r +
              0.254829592) *
              r *
              Math.exp(-n * n))
        );
      }),
      (Q = (e) => 0.5 * (1 + Z(e / Math.sqrt(2)))),
      ($ = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = b({ allowed: j, control: P, value: e.x }),
          { safeValue: i } = b({ allowed: M, control: F, value: e.mu }),
          { safeValue: a } = b({ allowed: N, control: I, value: e.sigma }),
          o = q({ x: n, mu: i, sigma: a }),
          s = Q(o);
        return (0, D.jsxs)(d, {
          children: [
            (0, D.jsx)(l, {
              content: `z=\\frac{(${C(G(t, n))})-(${C(G(t, i))})}{${C(G(t, a))}}=${C(G(t, o, 3))}`,
              format: `katex`,
            }),
            (0, D.jsx)(l, {
              content: `\\Phi(z)\\approx ${K(t, s)}`,
              format: `katex`,
            }),
          ],
        });
      }),
      (re = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = p(a),
          { inputSelectorProps: c } = v({
            allowed: j,
            control: P,
            onChange: (t) =>
              i({ ...e, x: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.x,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = v({
            allowed: M,
            control: F,
            onChange: (t) =>
              i({ ...e, mu: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.mu,
            valuesVersion: n,
          }),
          { inputSelectorProps: d } = v({
            allowed: N,
            control: I,
            onChange: (t) =>
              i(
                { ...e, sigma: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.sigma,
            valuesVersion: n,
          });
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(D.Fragment, {
            children: (0, D.jsx)(t, {
              id: `learningBlock.standardScoreZ.standardScoreControlsAdjustXMuAnd`,
              defaultMessage: `Standard score controls adjust x, mu, and sigma, then recompute z and the percentile.`,
            }),
          }),
          children: (0, D.jsx)(g, {
            inputs: [
              { variable: `x`, ...c, ...s },
              { variable: `\\mu`, ...l, ...s },
              { variable: `\\sigma`, ...d, ...s },
            ],
          }),
        });
      }),
      (ie = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { bounds: i, safeValue: a } = b({
            allowed: j,
            control: P,
            value: e.x,
          }),
          { bounds: o, safeValue: s } = b({
            allowed: M,
            control: F,
            value: e.mu,
          }),
          { bounds: c, safeValue: l } = b({
            allowed: N,
            control: I,
            value: e.sigma,
          }),
          u = { x: a, mu: s, sigma: l },
          d = q(u),
          f = Q(d),
          p = Math.round(f * 1e3) / 10,
          m = t === `thumbnail`,
          h = (0, E.useMemo)(() => {
            if (
              i.min === O.min &&
              i.max === O.max &&
              o.min === k.min &&
              o.max === k.max &&
              c.min === A.min &&
              c.max === A.max
            )
              return H;
            let e = Math.min(s - 4 * l, a),
              t = Math.max(s + 4 * l, a),
              n = Math.max((t - e) * 0.04, l * 0.2);
            return { min: e - n, max: t + n };
          }, [s, o, l, c, a, i]),
          g = (0, E.useMemo)(() => Y(u.mu, u.sigma, h), [h, u.mu, u.sigma]),
          _ = (0, E.useMemo)(
            () => X(u.mu, u.sigma, u.x, h),
            [h, u.mu, u.sigma, u.x],
          ),
          v = J(u.mu, u.mu, u.sigma),
          y = J(u.x, u.mu, u.sigma),
          x = [
            {
              id: `normal-distribution`,
              kind: `polyline`,
              points: g,
              stroke: U.curve,
              strokeWidth: m ? 3 : 2.6,
            },
          ],
          S = [
            {
              id: `mean`,
              from: { x: u.mu, y: 0 },
              to: { x: u.mu, y: v },
              kind: `guide`,
              stroke: U.muLine,
              strokeDasharray: `4 4`,
            },
            {
              id: `selected-x`,
              from: { x: u.x, y: 0 },
              to: { x: u.x, y },
              stroke: U.xLine,
              strokeWidth: 2,
            },
          ],
          C = {
            fill: `transparent`,
            radius: 0,
            stroke: `transparent`,
            strokeWidth: 0,
          },
          w = [
            {
              x: u.mu,
              y: v,
              label: `μ`,
              labelPosition: `above`,
              labelStyle: `background_text`,
              appearance: C,
            },
            {
              x: u.x,
              y,
              label: `x`,
              labelPosition: Math.abs(d) < 0.35 ? `right` : `above`,
              labelStyle: `active_pill`,
              appearance: C,
            },
          ];
        f >= 0.01 &&
          w.push({
            x: h.min + (u.x - h.min) / 2,
            y: 0.1,
            label: `Φ(z)`,
            labelPosition: `above`,
            labelStyle: `derived_pill`,
            appearance: C,
          });
        let T = n.formatMessage(
          {
            id: `learningBlock.standardScoreZ.bellCurveWithMeanMuXValue`,
            defaultMessage: `Bell curve with mean {mu}, x value {x}, sigma {sigma}, z score {z}, and percentile {percentileCount, plural, one {{percentile} percent} other {{percentile} percent}}.`,
          },
          {
            percentileCount: ee(p, { maximumFractionDigits: 1 }),
            mu: G(n, u.mu),
            x: G(n, u.x),
            sigma: G(n, u.sigma),
            z: G(n, d, 3),
            percentile: G(n, p, 1),
          },
        );
        return (0, D.jsx)(`div`, {
          className: `text-token-text-primary bg-token-bg-primary flex h-full max-h-[260px] w-full items-center justify-center overflow-hidden px-3 py-2`,
          children: (0, D.jsx)(`div`, {
            className: `h-full w-full`,
            children: (0, D.jsx)(te, {
              ...ne(t),
              canvasSize: m ? void 0 : { width: 520, height: 240, padding: 0 },
              viewport: {
                mode: `bounds`,
                bounds: { xMin: h.min, xMax: h.max, yMin: 0, yMax: V },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: x,
              polygons: _,
              segments: S,
              points: w,
              ariaLabel: T,
              showAxisLabels: !1,
              showCoordinateTooltip: !1,
              plotInsetPx: m ? 8 : 24,
              targetGridSpacingPx: 48,
            }),
          }),
        });
      }));
  }))();
}
ae();
export {
  $ as StandardScoreZCaption,
  re as StandardScoreZControls,
  ie as StandardScoreZVisualization,
};
//# sourceMappingURL=visualization-4114a6209a9f.js.map
