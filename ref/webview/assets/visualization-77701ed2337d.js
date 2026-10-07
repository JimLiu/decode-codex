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
import { n as h, t as g } from "./escape-latex-text-77b4ee5f398b.js";
var _,
  v,
  y,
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
  H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      p(),
      s(),
      h(),
      d(),
      (_ = i()),
      (v = { min: 0, max: 1, step: 0.01, defaultValue: 0.75 }),
      (y = 2),
      (b = 8),
      (x = 300),
      (S = 220),
      (C = 24),
      (w = 276),
      (T = 178),
      (E = 106),
      (D = 1),
      (O = 42),
      (k = 18),
      (A = 50),
      (j = { fontVariantNumeric: `tabular-nums` }),
      (M = {
        axis: `var(--border-heavy)`,
        beam: `var(--text-secondary)`,
        weight: `var(--icon-accent)`,
        fulcrum: `var(--text-primary)`,
        guide: `var(--text-secondary)`,
      }),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })),
      (F = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (I = (e) => ({
        pRight: Number.isFinite(e.pRight)
          ? N(e.pRight, v.min, v.max)
          : v.defaultValue,
      })),
      (L = (e) => {
        let t = I(e),
          n = t.pRight,
          r = 1 - n;
        return {
          safeValues: t,
          pLeft: r,
          pRight: n,
          expectedValue: y * r + b * n,
        };
      }),
      (R = (e) => C + ((e - D) / 8) * 252),
      (z = (e) => N(e, v.min, v.max) * O),
      (B = ({ values: e }) => {
        let t = r(),
          { pLeft: n, pRight: i, expectedValue: a } = L(e);
        return (0, _.jsx)(u, {
          children: (0, _.jsx)(c, {
            content: `\\mathbb{E}[X]=${y}(${g(P(t, n))})+${b}(${g(P(t, i))})=${g(F(t, a))}`,
            format: `katex`,
          }),
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { safeValues: o } = L(e),
          s = f(i),
          c = i.formatMessage({
            id: `learningBlock.expectedValueWeightedAverage.probabilityOfOutcomeEightLabel`,
            defaultMessage: `Chance of outcome 8, P(X=8)`,
          });
        return (0, _.jsx)(l, {
          screenReaderContent: (0, _.jsx)(_.Fragment, {
            children: (0, _.jsx)(t, {
              id: `learningBlock.expectedValueWeightedAverage.probabilitySliderChangesOutcomeWeights`,
              defaultMessage: `The probability of outcome 8 slider changes the outcome weights and recomputes the expected value.`,
            }),
          }),
          children: (0, _.jsx)(m, {
            inputs: [
              {
                variable: c,
                min: v.min,
                max: v.max,
                step: v.step,
                value: o.pRight,
                ...s,
                onChange: (e) =>
                  n(
                    I({ pRight: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (H = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { pLeft: a, pRight: o, expectedValue: s } = L(e),
          c = R(y),
          l = R(b),
          u = R(s),
          d = z(a),
          f = z(o),
          p = !i,
          m = n.formatMessage(
            {
              id: `learningBlock.expectedValueWeightedAverage.weightedAverageBalanceLineWithOutcome`,
              defaultMessage: `Weighted average balance line with outcome 2 at probability {pLeft}, outcome 8 at probability {pRight}, and expected value {expectedValue}.`,
            },
            { pLeft: P(n, a), pRight: P(n, o), expectedValue: F(n, s) },
          );
        return (0, _.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-1` : `p-4`}`,
          children: (0, _.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: i ? `44 54 212 148` : `0 0 ${x} ${S}`,
            role: `img`,
            "aria-label": m,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[260px] max-w-[360px]`,
            children: [
              (0, _.jsx)(`line`, {
                x1: C,
                y1: T,
                x2: w,
                y2: T,
                stroke: M.axis,
                strokeWidth: 1.1,
                opacity: 0.72,
              }),
              (0, _.jsx)(`line`, {
                x1: c,
                y1: E,
                x2: l,
                y2: E,
                stroke: M.beam,
                strokeWidth: 2.2,
                strokeLinecap: `round`,
              }),
              [y, b].map((e) => {
                let t = R(e);
                return (0, _.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, _.jsx)(`line`, {
                        x1: t,
                        y1: 173,
                        x2: t,
                        y2: 183,
                        stroke: M.axis,
                        strokeWidth: 1,
                      }),
                      (0, _.jsx)(`text`, {
                        x: t,
                        y: 198,
                        textAnchor: `middle`,
                        fill: `var(--text-primary)`,
                        className: `text-[11px]`,
                        children: e,
                      }),
                    ],
                  },
                  e,
                );
              }),
              (0, _.jsx)(`rect`, {
                x: c - k / 2,
                y: E - d,
                width: k,
                height: d,
                fill: M.weight,
                fillOpacity: 0.18,
                stroke: M.weight,
                strokeWidth: 1.2,
              }),
              (0, _.jsx)(`rect`, {
                x: l - k / 2,
                y: E - f,
                width: k,
                height: f,
                fill: M.weight,
                fillOpacity: 0.18,
                stroke: M.weight,
                strokeWidth: 1.2,
              }),
              (0, _.jsx)(`line`, {
                x1: u,
                y1: 108,
                x2: u,
                y2: T,
                stroke: M.guide,
                strokeWidth: 1,
                strokeDasharray: `3 3`,
              }),
              (0, _.jsx)(`path`, {
                d: `M ${u} 108 L ${u - 13} 136 L ${u + 13} 136 Z`,
                fill: M.fulcrum,
                fillOpacity: 0.12,
                stroke: M.fulcrum,
                strokeWidth: 1.1,
              }),
              p &&
                (0, _.jsxs)(_.Fragment, {
                  children: [
                    (0, _.jsx)(`text`, {
                      x: c,
                      y: A,
                      textAnchor: `middle`,
                      fill: `var(--text-secondary)`,
                      className: `text-[10px]`,
                      style: j,
                      children: `P=${P(n, a)}`,
                    }),
                    (0, _.jsx)(`text`, {
                      x: l,
                      y: A,
                      textAnchor: `middle`,
                      fill: `var(--text-secondary)`,
                      className: `text-[10px]`,
                      style: j,
                      children: `P=${P(n, o)}`,
                    }),
                    (0, _.jsx)(`text`, {
                      x: u,
                      y: 153,
                      textAnchor: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-[11px]`,
                      children: `E[X]`,
                    }),
                  ],
                }),
            ],
          }),
        });
      }));
  }))();
}
U();
export {
  B as ExpectedValueWeightedAverageCaption,
  V as ExpectedValueWeightedAverageControls,
  H as ExpectedValueWeightedAverageVisualization,
};
//# sourceMappingURL=visualization-77701ed2337d.js.map
