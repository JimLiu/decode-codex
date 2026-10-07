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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  t as v,
} from "./model-bc3894cd0f1f.js";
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
  W;
function G() {
  return (G = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      (y = i()),
      (b = ({ values: e }) =>
        (0, y.jsx)(u, {
          children: (0, y.jsx)(c, { content: _(e), format: `katex` }),
        })),
      (x = 360),
      (S = 268),
      (C = 100),
      (w = 24),
      (T = 8),
      (E = 22),
      (D = 7),
      (O = 180),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-companion)`),
      (j = `KaTeX_Math, KaTeX_Main, ui-serif, serif`),
      (M = (e) => String(Math.round(e))),
      (N = (e, t, n) => e * t + Math.max(0, e - 1) * n),
      (P = (e, t, n, r) => e - N(t, n, r) / 2),
      (F = (e, t, n) => {
        let r = N(t, w, T) / 2;
        return n === `left` ? Math.min(e, 154 - r) : Math.max(e, 206 + r);
      }),
      (I = (e) => {
        if (e.length <= 5) return e;
        let t = e.filter((e) => e.source === `left`),
          n = e.filter((e) => e.source === `right`),
          r = Math.max(1, Math.min(4, Math.round((t.length / e.length) * 5))),
          i = Math.min(r, t.length),
          a = Math.min(5 - i, n.length),
          o = [...t.slice(0, i), ...n.slice(0, a)];
        return o.length === 5
          ? o
          : [...o, ...t.slice(i), ...n.slice(a)].slice(0, 5);
      }),
      (L = (e, t) =>
        t.formatMessage(
          {
            id: `learningBlock.exponentLawsRepeatedMultiplication.factorCount`,
            defaultMessage: `{count, plural, one {# factor} other {# factors}}`,
          },
          { count: e },
        )),
      (R = ({ x: e, y: t, size: n, color: r, compact: i = !1 }) =>
        (0, y.jsxs)(`g`, {
          children: [
            (0, y.jsx)(`rect`, {
              x: e,
              y: t,
              width: n,
              height: n,
              rx: i ? 5 : 6,
              fill: r,
              fillOpacity: 0.12,
              stroke: r,
              strokeOpacity: 0.82,
              strokeWidth: i ? 1.3 : 1.5,
            }),
            (0, y.jsx)(`text`, {
              x: e + n / 2,
              y: t + n / 2 + (i ? 4 : 5),
              textAnchor: `middle`,
              fill: `var(--text-primary)`,
              fontFamily: j,
              fontSize: i ? 15 : 17,
              fontWeight: 600,
              children: `x`,
            }),
          ],
        })),
      (z = ({ x: e, y: t, compact: n = !1 }) =>
        (0, y.jsx)(`circle`, {
          cx: e,
          cy: t,
          r: n ? 1.6 : 2,
          fill: `var(--text-primary)`,
          fillOpacity: 0.72,
        })),
      (B = ({ x: e, y: t, exponent: n, compact: r = !1 }) =>
        (0, y.jsxs)(`text`, {
          x: e,
          y: t,
          textAnchor: `middle`,
          fill: `var(--text-primary)`,
          fontFamily: j,
          fontSize: r ? 18 : 23,
          fontWeight: 600,
          "aria-hidden": !0,
          children: [
            (0, y.jsx)(`tspan`, { children: `x` }),
            (0, y.jsx)(`tspan`, {
              baselineShift: `super`,
              fontSize: r ? 10 : 12,
              fontWeight: 650,
              dx: 1,
              children: n,
            }),
          ],
        })),
      (V = ({ x: e, y: t, children: n, fontSize: r = 18 }) =>
        (0, y.jsx)(`text`, {
          x: e,
          y: t,
          textAnchor: `middle`,
          fill: `var(--text-primary)`,
          fontSize: r,
          fontWeight: 550,
          children: n,
        })),
      (H = ({ centerX: e, exponent: t, label: n, color: r }) => {
        let i = P(e, t, w, T),
          a = i - 2,
          o = i + N(t, w, T) + 2;
        return (0, y.jsxs)(`g`, {
          children: [
            (0, y.jsx)(B, { x: e, y: 30, exponent: t }),
            Array.from({ length: t }).map((n, a) => {
              let o = i + a * 32,
                s = o + w + T / 2;
              return (0, y.jsxs)(
                `g`,
                {
                  children: [
                    (0, y.jsx)(R, { x: o, y: 62, size: w, color: r }),
                    a < t - 1 ? (0, y.jsx)(z, { x: s, y: 74 }) : null,
                  ],
                },
                `source-${e}-${a}`,
              );
            }),
            (0, y.jsx)(`path`, {
              d: `M ${a} 100 C ${a} 105 ${a + 4} 108 ${a + 9} 108 H ${o - 9} C ${o - 4} 108 ${o} 105 ${o} 100`,
              fill: `none`,
              stroke: r,
              strokeOpacity: 0.84,
              strokeWidth: 1.5,
              strokeLinecap: `round`,
            }),
            (0, y.jsx)(`text`, {
              x: e,
              y: 124,
              textAnchor: `middle`,
              fill: r,
              fontSize: 11,
              fontWeight: 650,
              children: n,
            }),
          ],
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { safeValues: o } = m(e),
          { leftExponent: s, rightExponent: c } = o,
          u = i.formatMessage({
            id: `learningBlock.exponentLawsRepeatedMultiplication.firstExponentControl`,
            defaultMessage: `First exponent`,
          }),
          d = i.formatMessage({
            id: `learningBlock.exponentLawsRepeatedMultiplication.secondExponentControl`,
            defaultMessage: `Second exponent`,
          });
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.exponentLawsRepeatedMultiplication.controlsDescription`,
            defaultMessage: `The first exponent and second exponent sliders change the two same-base powers. Their repeated x factors merge into one multiplication chain, so the final exponent is the sum of the two exponents.`,
          }),
          children: (0, y.jsx)(f, {
            inputs: [
              {
                variable: u,
                min: v.min,
                max: v.max,
                step: v.step,
                value: s,
                formatValueForInput: M,
                onChange: (e) => {
                  n(
                    g({ ...o, leftExponent: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: d,
                min: h.min,
                max: h.max,
                step: h.step,
                value: c,
                formatValueForInput: M,
                onChange: (e) => {
                  n(
                    g({ ...o, rightExponent: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = m(e),
          { leftExponent: a, rightExponent: o } = i.safeValues,
          s = t === `thumbnail`,
          c = n.formatMessage(
            {
              id: `learningBlock.exponentLawsRepeatedMultiplication.visualizationLabel`,
              defaultMessage: `Multiplying x to the {leftExponent} power by x to the {rightExponent} power creates {totalExponent} repeated x factors, so the exponents add.`,
            },
            {
              leftExponent: a,
              rightExponent: o,
              totalExponent: i.totalExponent,
            },
          );
        if (s) {
          let e = I(i.mergedFactors);
          return (0, y.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center p-1`,
            children: (0, y.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 ${C} ${C}`,
              role: `img`,
              "aria-label": c,
              className: `h-full max-h-none w-full max-w-none`,
              children: [
                (0, y.jsx)(B, { x: 28, y: 24, exponent: a, compact: !0 }),
                (0, y.jsx)(V, { x: 50, y: 24, fontSize: 13, children: `·` }),
                (0, y.jsx)(B, { x: 72, y: 24, exponent: o, compact: !0 }),
                (0, y.jsx)(V, { x: 50, y: 52, fontSize: 16, children: `=` }),
                e.map((e, t) =>
                  (0, y.jsx)(
                    R,
                    {
                      x: 10 + t * 16,
                      y: 61,
                      size: 13,
                      color: e.source === `left` ? k : A,
                      compact: !0,
                    },
                    `thumbnail-${e.key}`,
                  ),
                ),
                (0, y.jsx)(`text`, {
                  x: 50,
                  y: 92,
                  textAnchor: `middle`,
                  fill: `var(--text-secondary)`,
                  fontSize: 10,
                  fontWeight: 650,
                  children: a + o,
                }),
              ],
            }),
          });
        }
        let l = P(x / 2, i.totalExponent, E, D);
        return (0, y.jsx)(`div`, {
          className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-3`,
          children: (0, y.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${x} ${S}`,
            role: `img`,
            "aria-label": c,
            className: `max-h-[290px] max-w-[390px]`,
            children: [
              (0, y.jsx)(H, {
                centerX: F(94, a, `left`),
                exponent: a,
                label: L(a, n),
                color: k,
              }),
              (0, y.jsx)(V, { x: O, y: 83, fontSize: 24, children: `×` }),
              (0, y.jsx)(H, {
                centerX: F(266, o, `right`),
                exponent: o,
                label: L(o, n),
                color: A,
              }),
              (0, y.jsx)(V, { x: O, y: 164, fontSize: 28, children: `=` }),
              i.mergedFactors.map((e, t) => {
                let n = l + t * 29,
                  r = n + E + D / 2;
                return (0, y.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, y.jsx)(R, {
                        x: n,
                        y: 186,
                        size: E,
                        color: e.source === `left` ? k : A,
                        compact: !0,
                      }),
                      t < i.mergedFactors.length - 1
                        ? (0, y.jsx)(z, { x: r, y: 197, compact: !0 })
                        : null,
                    ],
                  },
                  `merged-${e.key}`,
                );
              }),
              (0, y.jsxs)(`text`, {
                x: 180,
                y: 232,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                fontSize: 12,
                fontWeight: 650,
                children: [a, ` + `, o, ` = `, i.totalExponent],
              }),
              (0, y.jsx)(B, {
                x: 180,
                y: 258,
                exponent: i.totalExponent,
                compact: !0,
              }),
            ],
          }),
        });
      }));
  }))();
}
G();
export {
  b as ExponentLawsRepeatedMultiplicationCaption,
  U as ExponentLawsRepeatedMultiplicationControls,
  W as ExponentLawsRepeatedMultiplicationVisualization,
};
//# sourceMappingURL=visualization-1f63a21c4e5a.js.map
