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
import {
  i as h,
  n as g,
  r as _,
  t as v,
} from "./format-currency-eb8e6670acd3.js";
import { n as y, t as b } from "./escape-latex-text-77b4ee5f398b.js";
var x,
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
  G,
  K,
  q,
  J,
  Y;
function X() {
  return (X = e(() => {
    (o(),
      n(),
      p(),
      s(),
      y(),
      h(),
      d(),
      (x = i()),
      (S = { min: 20, max: 80, step: 1, defaultValue: 35 }),
      (C = 100),
      (w = 50),
      (T = 5e3),
      (E = 320),
      (D = 220),
      (O = 34),
      (k = 112),
      (A = 28),
      (j = 10),
      (M = 86),
      (N = 72),
      (P = 154),
      (F = 28),
      (I = 10),
      (L = C * S.max),
      (R = { fontVariantNumeric: `tabular-nums` }),
      (z = {
        spotFill: `var(--learning-block-accent)`,
        spotStroke: `var(--learning-block-accent)`,
        gain: `var(--green-500)`,
        loss: `var(--red-500)`,
        marker: `var(--learning-block-accent)`,
        track: `var(--learning-block-accent)`,
        border: `var(--learning-block-accent)`,
        text: `var(--text-primary)`,
        textMuted: `var(--text-secondary)`,
      }),
      (B = (e, t, n) => Math.min(Math.max(e, t), n)),
      (V = (e) => ({ spotPrice: B(e.spotPrice, S.min, S.max) })),
      (H = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (U = (e, t) =>
        v(e, t, {
          currencyCode: _(e),
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        })),
      (W = (e, t) =>
        v(e, t, {
          currencyCode: _(e),
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
          signDisplay: `exceptZero`,
        })),
      (G = (e) => O + (B(e, 0, L) / L) * 252),
      (K = (e) => {
        let t = V(e),
          n = C * t.spotPrice,
          r = t.spotPrice,
          i = C * (w - r);
        return {
          safeValues: t,
          maturityFuturesPrice: r,
          spotRevenue: n,
          futuresPayoff: i,
          totalProceeds: n + i,
        };
      }),
      (q = ({ values: e }) => {
        let t = r(),
          { safeValues: n, maturityFuturesPrice: i, totalProceeds: a } = K(e);
        return (0, x.jsx)(u, {
          children: (0, x.jsx)(c, {
            content: `qS_T+q(F_0-F_T)=${H(t, C)}(${H(t, n.spotPrice)})+${H(t, C)}(${H(t, w)}-${H(t, i)})=${b(U(t, a))}`,
            format: `katex`,
          }),
        });
      }),
      (J = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { safeValues: o } = K(e),
          s = f(i);
        return (0, x.jsx)(l, {
          screenReaderContent: (0, x.jsx)(x.Fragment, {
            children: (0, x.jsx)(t, {
              id: `learningBlock.futuresHedgeLockedRevenue.finalSpotPriceSliderChangesSpotRevenueAnd`,
              defaultMessage: `For a perfect hedge at maturity, the final spot price slider also represents the final futures price. It changes spot revenue and the futures gain or loss, while hedged proceeds stay fixed.`,
            }),
          }),
          children: (0, x.jsx)(m, {
            inputs: [
              {
                variable: `F_T`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.spotPrice,
                unit: g(i, _(i)),
                ariaValueText: U(i, o.spotPrice),
                ...s,
                formatValueForInput: (e) => H(i, Math.round(e)),
                onChange: (e) =>
                  n(
                    V({ ...o, spotPrice: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = n === `thumbnail`,
          {
            safeValues: o,
            maturityFuturesPrice: s,
            spotRevenue: c,
            futuresPayoff: l,
            totalProceeds: u,
          } = K(e),
          d = G(c),
          f = G(T),
          p = d,
          m = f,
          h = Math.abs(m - p),
          g = l > 0,
          _ = l < 0,
          v = g ? z.gain : _ ? z.loss : z.marker,
          y = Math.abs(d - f) < F,
          b = B(y ? d + (d <= f ? -10 : I) : d, 52, 268),
          S = y && d <= f ? `end` : y ? `start` : `middle`,
          C = g ? B(f - 12, 52, 268) : _ ? B(f + 12, 52, 268) : f,
          w = g ? `end` : _ ? `start` : `middle`,
          L = g
            ? i.formatMessage({
                id: `learningBlock.futuresHedgeLockedRevenue.futuresGain`,
                defaultMessage: `futures gain`,
              })
            : _
              ? i.formatMessage({
                  id: `learningBlock.futuresHedgeLockedRevenue.futuresLoss`,
                  defaultMessage: `futures loss`,
                })
              : i.formatMessage({
                  id: `learningBlock.futuresHedgeLockedRevenue.noFuturesPayoff`,
                  defaultMessage: `zero futures payoff`,
                }),
          V = i.formatMessage(
            {
              id: `learningBlock.futuresHedgeLockedRevenue.shortFuturesHedgeWithFinalSpotPriceSpot`,
              defaultMessage: `Perfect short hedge at maturity with final spot price {spotPrice}, final futures price {futuresPrice}, spot revenue {spotRevenue}, futures payoff {futuresPayoff}, and hedged proceeds fixed at {totalProceeds}.`,
            },
            {
              spotPrice: U(i, o.spotPrice),
              futuresPrice: U(i, s),
              spotRevenue: U(i, c),
              futuresPayoff: W(i, l),
              totalProceeds: U(i, u),
            },
          );
        return (0, x.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${a ? `p-1` : `p-4`}`,
          children: (0, x.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${E} ${D}`,
            role: `img`,
            "aria-label": V,
            className: a
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[340px]`,
            children: [
              (0, x.jsx)(`rect`, {
                x: O,
                y: k,
                width: 252,
                height: A,
                rx: j,
                fill: z.track,
                fillOpacity: 0.28,
                stroke: z.border,
                strokeOpacity: 0.28,
                strokeWidth: 1.2,
              }),
              (0, x.jsx)(`rect`, {
                x: O,
                y: k,
                width: Math.max(0, d - O),
                height: A,
                rx: j,
                fill: z.spotFill,
                stroke: z.spotStroke,
                strokeWidth: 1,
              }),
              (0, x.jsx)(`line`, {
                x1: f,
                y1: N,
                x2: f,
                y2: P,
                stroke: z.marker,
                strokeWidth: 1.4,
                strokeDasharray: `4 3`,
              }),
              h > 0
                ? (0, x.jsxs)(x.Fragment, {
                    children: [
                      (0, x.jsx)(`line`, {
                        x1: p,
                        y1: M,
                        x2: m,
                        y2: M,
                        stroke: v,
                        strokeWidth: 2.4,
                        strokeLinecap: `round`,
                      }),
                      (0, x.jsx)(`polygon`, {
                        points:
                          m >= p
                            ? `${m},${M} ${m - 8},81 ${m - 8},91`
                            : `${m},${M} ${m + 8},81 ${m + 8},91`,
                        fill: v,
                      }),
                    ],
                  })
                : (0, x.jsx)(`circle`, { cx: f, cy: M, r: 3, fill: z.marker }),
              !a &&
                (0, x.jsxs)(x.Fragment, {
                  children: [
                    (0, x.jsx)(`text`, {
                      x: O,
                      y: 164,
                      textAnchor: `start`,
                      fill: z.textMuted,
                      className: `text-[10px]`,
                      children: (0, x.jsx)(t, {
                        id: `learningBlock.futuresHedgeLockedRevenue.spotRevenue`,
                        defaultMessage: `spot revenue`,
                      }),
                    }),
                    (0, x.jsx)(`text`, {
                      x: b,
                      y: 102,
                      textAnchor: S,
                      fill: z.text,
                      className: `text-[10px]`,
                      style: R,
                      children: U(i, c),
                    }),
                    (0, x.jsx)(`text`, {
                      x: f,
                      y: 62,
                      textAnchor: `middle`,
                      fill: z.text,
                      className: `text-[10px]`,
                      children: (0, x.jsx)(t, {
                        id: `learningBlock.futuresHedgeLockedRevenue.lockedTotal`,
                        defaultMessage: `hedged proceeds`,
                      }),
                    }),
                    (0, x.jsx)(`text`, {
                      x: f,
                      y: 172,
                      textAnchor: `middle`,
                      fill: z.text,
                      className: `text-[10px]`,
                      style: R,
                      children: U(i, u),
                    }),
                    (0, x.jsx)(`text`, {
                      x: C,
                      y: 76,
                      textAnchor: w,
                      fill: v,
                      className: `text-[10px]`,
                      children: L,
                    }),
                  ],
                }),
            ],
          }),
        });
      }));
  }))();
}
X();
export {
  q as FuturesHedgeLockedRevenueCaption,
  J as FuturesHedgeLockedRevenueControls,
  Y as FuturesHedgeLockedRevenueVisualization,
};
//# sourceMappingURL=visualization-240d0a8ebac5.js.map
