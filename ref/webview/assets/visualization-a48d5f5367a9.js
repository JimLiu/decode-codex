import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as o, r as s } from "./control-panel-8a714d48e044.js";
import { r as c, t as l } from "./input-selector-group-55b516b8b3e2.js";
import { i as u, r as d } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as f,
  i as p,
  n as m,
  o as ee,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { i as te, r as ne } from "./color-roles-cd6b3c2b72e9.js";
import { n as re, t as h } from "./type-3f3e34153e7c.js";
var g, _, v, ie;
function y() {
  return (y = e(() => {
    (m(),
      h(),
      (g = { x: 2, fAtX: 3, gAtX: 2, fPrimeAtX: 1, gPrimeAtX: 0.75 }),
      (_ = re.parameters.deltaX),
      (v = { baseMin: 0.05, baseMax: _.max, step: 0.05 }),
      (ie = (e) => {
        let t = p(e.deltaX, _),
          n = g.fPrimeAtX * t,
          r = g.gPrimeAtX * t,
          i = g.gAtX * n,
          a = g.fAtX * r,
          o = n * r;
        return {
          deltaX: t,
          deltaF: n,
          deltaG: r,
          originalArea: g.fAtX * g.gAtX,
          rightStripArea: i,
          topStripArea: a,
          cornerArea: o,
          totalAreaChange: i + a + o,
          cornerRateContribution: o / t,
        };
      }));
  }))();
}
var b,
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
  ae,
  M,
  N,
  P,
  F,
  I,
  oe,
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
  se,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (a(),
      t(),
      m(),
      o(),
      c(),
      te(),
      u(),
      y(),
      (b = r()),
      (x = 336),
      (S = 224),
      (C = 50),
      (w = g.fAtX * C),
      (T = g.gAtX * C),
      (E = 8),
      (D = 16),
      (O = 22),
      (k = g.fPrimeAtX * _.max * C),
      (A = g.gPrimeAtX * _.max * C),
      (j = x - w - k - 4),
      (ae = (S - T - A - E - D) / 2 + A),
      (M = `var(--text-primary)`),
      (N = `var(--text-secondary)`),
      (P = 1.2),
      (F = `text-[11px]`),
      (I = 500),
      (oe = `color-mix(in srgb, var(--learning-block-color-primary) 58%, transparent)`),
      (L = `var(--learning-block-accent)`),
      (R = M),
      (z = `var(--learning-block-accent-surface)`),
      (B = `color-mix(in srgb, var(--learning-block-accent) 70%, var(--text-primary))`),
      (V = `color-mix(in srgb, var(--learning-block-accent) 72%, var(--text-primary))`),
      (H = `color-mix(in srgb, var(--learning-block-accent) 64%, transparent)`),
      (U = `product-rule-corner-hatch`),
      (W = `f × g`),
      (G = `f × Δg`),
      (K = `g × Δf`),
      (q = `Δf × Δg`),
      (se = `
.learning-block-color-scope:has([data-derivative-product-rule-visualization]) .katex {
  direction: ltr;
  unicode-bidi: isolate;
}
`),
      (J = { direction: `ltr`, style: { unicodeBidi: `isolate` } }),
      (Y = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 3, useGrouping: !1 })),
      (X = ({
        id: e,
        x1: t,
        x2: n,
        y1: r,
        y2: i,
        label: a,
        labelX: o,
        labelY: s,
        labelTextAnchor: c = `middle`,
        vertical: l = !1,
      }) =>
        (0, b.jsxs)(`g`, {
          "aria-hidden": `true`,
          "data-product-rule-dimension": e,
          children: [
            (0, b.jsx)(d, {
              "data-product-rule-dimension-line": !0,
              from: { x: t, y: r },
              to: { x: n, y: i },
              variant: `cappedNeutral`,
              color: N,
              strokeWidth: P,
              capLength: 8,
            }),
            l
              ? (0, b.jsxs)(b.Fragment, {
                  children: [
                    (0, b.jsx)(d, {
                      "data-product-rule-witness": !0,
                      from: { x: t, y: r },
                      to: { x: t + E - 2, y: r },
                      variant: `solidNeutral`,
                      color: N,
                      strokeWidth: P,
                    }),
                    (0, b.jsx)(d, {
                      "data-product-rule-witness": !0,
                      from: { x: n, y: i },
                      to: { x: n + E - 2, y: i },
                      variant: `solidNeutral`,
                      color: N,
                      strokeWidth: P,
                    }),
                  ],
                })
              : (0, b.jsxs)(b.Fragment, {
                  children: [
                    (0, b.jsx)(d, {
                      "data-product-rule-witness": !0,
                      from: { x: t, y: r },
                      to: { x: t, y: r - E + 2 },
                      variant: `solidNeutral`,
                      color: N,
                      strokeWidth: P,
                    }),
                    (0, b.jsx)(d, {
                      "data-product-rule-witness": !0,
                      from: { x: n, y: i },
                      to: { x: n, y: i - E + 2 },
                      variant: `solidNeutral`,
                      color: N,
                      strokeWidth: P,
                    }),
                  ],
                }),
            (0, b.jsx)(`text`, {
              x: o,
              y: s,
              textAnchor: c,
              fill: M,
              className: F,
              fontWeight: I,
              ...J,
              children: a,
            }),
          ],
        })),
      (Z = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let a = n(),
          { inputSelectorProps: o, safeValue: c } = f({
            allowed: _,
            control: v,
            onChange: (t) =>
              r(
                { ...e, deltaX: t },
                i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.deltaX,
            valuesVersion: t,
          }),
          u = a.formatMessage({
            id: `learningBlock.derivativeProductRule.changeInXSliderLabel`,
            defaultMessage: `Change in x`,
          }),
          d = a.formatMessage(
            {
              id: `learningBlock.derivativeProductRule.changeInXSliderValue`,
              defaultMessage: `Delta x is {value}`,
            },
            { value: Y(a, c) },
          );
        return (0, b.jsx)(s, {
          children: (0, b.jsx)(l, {
            inputs: [
              {
                variable: `\\Delta x`,
                variableFormat: `katex`,
                ariaLabel: u,
                ariaValueText: d,
                ...o,
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          { safeValue: i } = ee({ allowed: _, control: v, value: e.deltaX }),
          a = ie({ deltaX: i }),
          o = t === `thumbnail`,
          s = a.deltaF * C,
          c = a.deltaG * C,
          l = j,
          u = ae,
          d = u - c,
          f = l + w,
          p = u + T,
          m = c >= 17 && !o,
          te = s >= 24 && !o,
          re = s >= 48 && c >= 18 && !o,
          h = f + s,
          y = Math.max(16, d - 8),
          k = Y(r, g.x),
          A = Y(r, g.fAtX),
          N = Y(r, g.gAtX),
          P = Y(r, g.fPrimeAtX),
          Z = Y(r, g.gPrimeAtX),
          Q = Y(r, a.deltaX),
          $ = Y(r, a.deltaF),
          ce = Y(r, a.deltaG),
          le = Y(r, a.cornerArea),
          ue = r.formatMessage(
            {
              id: `learningBlock.derivativeProductRule.visualizationDescription`,
              defaultMessage: `Product rule area model at x equals {x}. The original rectangle has width f of x equal to {fAtX} and height g of x equal to {gAtX}. In this linear example, f prime of x is {fPrimeAtX} and g prime of x is {gPrimeAtX}. When x increases by {deltaX}, the width increases by delta f equal to {deltaF}, and the height increases by delta g equal to {deltaG}. The exact added area is the sum of the right strip, the top strip, and the second-order corner of area {cornerArea}. After dividing by delta x and taking the limit as delta x approaches zero, the corner term vanishes and the two strip terms give the product rule.`,
            },
            {
              x: k,
              fAtX: A,
              gAtX: N,
              fPrimeAtX: P,
              gPrimeAtX: Z,
              deltaX: Q,
              deltaF: $,
              deltaG: ce,
              cornerArea: le,
            },
          );
        return (0, b.jsxs)(`div`, {
          "data-derivative-product-rule-visualization": !0,
          className: `${ne} text-token-text-primary flex h-full w-full items-center justify-center p-6`,
          children: [
            (0, b.jsx)(`style`, { children: se }),
            (0, b.jsxs)(`svg`, {
              width: `100%`,
              viewBox: `0 0 ${x} ${S}`,
              role: `img`,
              "aria-label": ue,
              className: `h-full min-h-0 w-full max-w-[520px]`,
              children: [
                (0, b.jsx)(`defs`, {
                  children: (0, b.jsx)(`pattern`, {
                    id: U,
                    patternUnits: `userSpaceOnUse`,
                    width: `9`,
                    height: `9`,
                    patternTransform: `rotate(32)`,
                    children: (0, b.jsx)(`line`, {
                      x1: `0`,
                      y1: `0`,
                      x2: `0`,
                      y2: `9`,
                      stroke: H,
                      strokeWidth: 1.2,
                    }),
                  }),
                }),
                (0, b.jsx)(`rect`, {
                  "data-product-rule-region": `base`,
                  x: l,
                  y: u,
                  width: w,
                  height: T,
                  fill: oe,
                }),
                (0, b.jsx)(`rect`, {
                  "data-product-rule-region": `right-strip`,
                  x: f,
                  y: u,
                  width: s,
                  height: T,
                  fill: L,
                  fillOpacity: 0.78,
                }),
                (0, b.jsx)(`rect`, {
                  "data-product-rule-region": `top-strip`,
                  x: l,
                  y: d,
                  width: w,
                  height: c,
                  fill: L,
                  fillOpacity: 0.78,
                }),
                (0, b.jsx)(`rect`, {
                  "data-product-rule-region": `corner`,
                  x: f,
                  y: d,
                  width: s,
                  height: c,
                  fill: z,
                  fillOpacity: 0.88,
                  stroke: `var(--learning-block-accent)`,
                  strokeWidth: 1,
                }),
                (0, b.jsx)(`rect`, {
                  "data-product-rule-region": `corner-hatch`,
                  x: f,
                  y: d,
                  width: s,
                  height: c,
                  fill: `url(#${U})`,
                }),
                (0, b.jsx)(`text`, {
                  x: l + w / 2,
                  y: u + T / 2 + 4,
                  textAnchor: `middle`,
                  fill: M,
                  className: F,
                  fontWeight: I,
                  ...J,
                  children: W,
                }),
                m
                  ? (0, b.jsx)(`text`, {
                      x: l + w / 2,
                      y: d + c / 2 + 4,
                      textAnchor: `middle`,
                      fill: R,
                      className: F,
                      fontWeight: I,
                      ...J,
                      children: G,
                    })
                  : null,
                te
                  ? (0, b.jsx)(`text`, {
                      x: f + s / 2,
                      y: u + T / 2,
                      textAnchor: `middle`,
                      fill: R,
                      className: F,
                      fontWeight: I,
                      ...J,
                      transform: `rotate(90 ${f + s / 2} ${u + T / 2})`,
                      children: K,
                    })
                  : null,
                re
                  ? (0, b.jsx)(`text`, {
                      x: f + s / 2,
                      y: d + c / 2 + 4,
                      textAnchor: `middle`,
                      fill: B,
                      className: F,
                      fontWeight: I,
                      ...J,
                      children: q,
                    })
                  : o
                    ? null
                    : (0, b.jsx)(`g`, {
                        "aria-hidden": `true`,
                        "data-product-rule-corner-callout": !0,
                        children: (0, b.jsx)(`text`, {
                          "data-product-rule-corner-label": !0,
                          x: h,
                          y,
                          textAnchor: `end`,
                          fill: V,
                          className: F,
                          fontWeight: I,
                          ...J,
                          children: q,
                        }),
                      }),
                o
                  ? null
                  : (0, b.jsxs)(b.Fragment, {
                      children: [
                        (0, b.jsx)(X, {
                          id: `base-width`,
                          x1: l,
                          x2: f,
                          y1: p + E,
                          y2: p + E,
                          label: `f(x)`,
                          labelX: l + w / 2,
                          labelY: p + D + E,
                        }),
                        (0, b.jsx)(X, {
                          id: `delta-width`,
                          x1: f,
                          x2: f + s,
                          y1: p + E,
                          y2: p + E,
                          label: `Δf`,
                          labelX: f + s / 2,
                          labelY: p + D + E,
                        }),
                        (0, b.jsx)(X, {
                          id: `base-height`,
                          x1: l - E,
                          x2: l - E,
                          y1: u,
                          y2: p,
                          label: `g(x)`,
                          labelX: l - O,
                          labelY: u + T / 2 + 4,
                          labelTextAnchor: `end`,
                          vertical: !0,
                        }),
                        (0, b.jsx)(X, {
                          id: `delta-height`,
                          x1: l - E,
                          x2: l - E,
                          y1: d,
                          y2: u,
                          label: `Δg`,
                          labelX: l - O,
                          labelY: d + c / 2 + 4,
                          labelTextAnchor: `end`,
                          vertical: !0,
                        }),
                      ],
                    }),
              ],
            }),
          ],
        });
      }));
  }))();
}
$();
export {
  Z as DerivativeProductRuleControls,
  Q as DerivativeProductRuleVisualization,
};
//# sourceMappingURL=visualization-a48d5f5367a9.js.map
