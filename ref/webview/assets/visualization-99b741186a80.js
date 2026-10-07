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
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { i as ee, t as v } from "./format-currency-eb8e6670acd3.js";
import { i as te, n as y, r as b, t as x } from "./model-57ce9234be9d.js";
var S,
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
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (S = i()),
      n(),
      c(),
      m(),
      ee(),
      f(),
      g(),
      b(),
      (C = a()),
      (w = 320),
      (T = 240),
      (E = 96),
      (D = 176),
      (O = 80),
      (k = 88),
      (A = 232),
      (j = 20),
      (M = 40),
      (N = 32),
      (P = 128),
      (F = 212),
      (I = `color-mix(in srgb, var(--learning-block-color-primary) 12%, var(--learning-block-visualization-surface, var(--bg-primary)))`),
      (L = `color-mix(in srgb, var(--learning-block-color-companion) 12%, var(--learning-block-visualization-surface, var(--bg-primary)))`),
      (R = `color-mix(in srgb, var(--learning-block-color-primary) 55%, var(--learning-block-visualization-surface, var(--bg-primary)))`),
      (z = `color-mix(in srgb, var(--learning-block-color-companion) 55%, var(--learning-block-visualization-surface, var(--bg-primary)))`),
      (B = `color-mix(in srgb, var(--learning-block-color-primary) 14%, var(--learning-block-visualization-surface, var(--bg-primary)))`),
      (V = `color-mix(in srgb, var(--learning-block-color-companion) 14%, var(--learning-block-visualization-surface, var(--bg-primary)))`),
      (H = Math.max(
        Math.abs(y({ yieldChangePercentagePoints: x.min }).priceChangePercent),
        Math.abs(y({ yieldChangePercentagePoints: x.max }).priceChangePercent),
      )),
      (U = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 2 })),
      (W = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          signDisplay: `exceptZero`,
        })),
      (G = (e, t) =>
        v(e, t, { currencyDisplay: `narrowSymbol`, maximumFractionDigits: 0 })),
      (K = (e, t) =>
        v(e, t, {
          currencyDisplay: `narrowSymbol`,
          maximumFractionDigits: 0,
          signDisplay: `exceptZero`,
        })),
      (q = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: 1,
          minimumFractionDigits: 1,
          signDisplay: `exceptZero`,
        })),
      (J = (e) => D - ((e - x.min) / (x.max - x.min)) * O),
      (Y = (e) => D - ((e + H) / (H * 2)) * O),
      (X = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = U(n, i.marketYield),
          o = G(n, i.bondPrice);
        return (0, C.jsx)(d, {
          children: (0, C.jsx)(l, {
            children:
              i.direction === `yieldUp`
                ? (0, C.jsx)(t, {
                    id: `learningBlock.ratesAndBonds.yieldUpCaption`,
                    defaultMessage: `At {marketYield} yield, price falls to {bondPrice}.`,
                    values: { marketYield: a, bondPrice: o },
                  })
                : i.direction === `yieldDown`
                  ? (0, C.jsx)(t, {
                      id: `learningBlock.ratesAndBonds.yieldDownCaption`,
                      defaultMessage: `At {marketYield} yield, price rises to {bondPrice}.`,
                      values: { marketYield: a, bondPrice: o },
                    })
                  : (0, C.jsx)(t, {
                      id: `learningBlock.ratesAndBonds.baselineCaption`,
                      defaultMessage: `At {marketYield} yield, price is {bondPrice}.`,
                      values: { marketYield: a, bondPrice: o },
                    }),
          }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { safeValues: a } = y(e),
          s = p(i),
          c = i.formatMessage({
            id: `learningBlock.ratesAndBonds.marketYieldChangeLabel`,
            defaultMessage: `Yield change`,
          }),
          l = i.formatMessage({
            id: `learningBlock.ratesAndBonds.marketYieldChangeAriaLabel`,
            defaultMessage: `Market yield change in percentage points`,
          }),
          d = i.formatMessage(
            {
              id: `learningBlock.ratesAndBonds.marketYieldChangeAriaValue`,
              defaultMessage: `{yieldChangePercentagePoints} percentage points`,
            },
            {
              yieldChangePercentagePoints: W(i, a.yieldChangePercentagePoints),
            },
          ),
          f = i.formatMessage({
            id: `learningBlock.ratesAndBonds.yieldChangeUnit`,
            defaultMessage: `points`,
          });
        return (0, C.jsx)(u, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.ratesAndBonds.controlsDescription`,
            defaultMessage: `Change market yield while the hypothetical bond's promised payments and time to maturity stay fixed. The visualization shows the inverse relationship: when yield rises, estimated price falls, and when yield falls, estimated price rises.`,
          }),
          children: (0, C.jsx)(h, {
            inputs: [
              {
                variable: c,
                unit: f,
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.yieldChangePercentagePoints,
                displayValue: a.yieldChangePercentagePoints,
                ...s,
                ariaLabel: l,
                ariaValueText: d,
                onChange: (e) => {
                  (0, S.startTransition)(() => {
                    n(
                      te({ yieldChangePercentagePoints: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = (0, S.useDeferredValue)(e),
          a = y(i),
          o = t === `thumbnail`,
          s = (0, S.useId)(),
          c = J(a.safeValues.yieldChangePercentagePoints),
          l = Y(a.priceChangePercent),
          u = J(0),
          d = n.formatMessage({
            id: `learningBlock.ratesAndBonds.marketYieldLabel`,
            defaultMessage: `Market yield`,
          }),
          f = n.formatMessage({
            id: `learningBlock.ratesAndBonds.estimatedPriceLabel`,
            defaultMessage: `Estimated price`,
          }),
          p = n.formatMessage(
            {
              id: `learningBlock.ratesAndBonds.yieldChangeValue`,
              defaultMessage: `{yieldChangePercentagePoints} points`,
            },
            {
              yieldChangePercentagePoints: W(
                n,
                a.safeValues.yieldChangePercentagePoints,
              ),
            },
          ),
          m = n.formatMessage(
            {
              id: `learningBlock.ratesAndBonds.visualizationDescription`,
              defaultMessage: `Inverse relationship diagram for a hypothetical fixed-rate bond, with its promised payments and time to maturity held fixed. Market yield changes by {yieldChangePercentagePoints} percentage points to {marketYield}, while estimated price changes by {priceChange} to about {bondPrice}.`,
            },
            {
              yieldChangePercentagePoints: W(
                n,
                a.safeValues.yieldChangePercentagePoints,
              ),
              marketYield: U(n, a.marketYield),
              priceChange: K(n, a.priceChange),
              bondPrice: G(n, a.bondPrice),
            },
          );
        return (0, C.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${w} ${T}`,
          role: `img`,
          "aria-label": m,
          className: o
            ? `h-full max-h-none w-full max-w-none`
            : `mx-auto block max-h-[240px] max-w-[380px]`,
          children: [
            (0, C.jsx)(`defs`, {
              children: (0, C.jsxs)(`linearGradient`, {
                id: s,
                x1: k,
                x2: A,
                y1: 0,
                y2: 0,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, C.jsx)(`stop`, {
                    stopColor: `var(--learning-block-color-primary)`,
                  }),
                  (0, C.jsx)(`stop`, {
                    offset: `1`,
                    stopColor: `var(--learning-block-color-companion)`,
                  }),
                ],
              }),
            }),
            (0, C.jsx)(`foreignObject`, {
              x: k - P / 2,
              y: M,
              width: P,
              height: N,
              children: (0, C.jsx)(`div`, {
                "data-viz-heading": `yield`,
                className: `text-token-text-secondary flex h-full w-full items-center justify-center px-2 text-center text-xs text-balance break-words`,
                style: { overflowWrap: `anywhere` },
                children: d,
              }),
            }),
            (0, C.jsx)(`foreignObject`, {
              x: A - P / 2,
              y: M,
              width: P,
              height: N,
              children: (0, C.jsx)(`div`, {
                "data-viz-heading": `price`,
                className: `text-token-text-secondary flex h-full w-full items-center justify-center px-2 text-center text-xs text-balance break-words`,
                style: { overflowWrap: `anywhere` },
                children: f,
              }),
            }),
            [
              { x: k, trackColor: I, tickColor: R },
              { x: A, trackColor: L, tickColor: z },
            ].map(({ x: e, tickColor: t, trackColor: n }) =>
              (0, C.jsxs)(
                `g`,
                {
                  children: [
                    (0, C.jsx)(_, {
                      from: { x: e, y: E },
                      to: { x: e, y: D },
                      variant: `solidAccent`,
                      color: n,
                      strokeWidth: 8,
                    }),
                    (0, C.jsx)(_, {
                      from: { x: e - 8, y: u },
                      to: { x: e + 8, y: u },
                      variant: `solidAccent`,
                      color: t,
                      strokeWidth: 1.2,
                    }),
                  ],
                },
                e,
              ),
            ),
            (0, C.jsx)(_, {
              from: { x: 108, y: c },
              to: { x: 212, y: l },
              variant: `guideDashed`,
              color: `url(#${s})`,
              strokeWidth: 2,
              opacity: 0.55,
            }),
            (0, C.jsx)(`circle`, { cx: k, cy: c, r: j, fill: B }),
            (0, C.jsx)(`circle`, { cx: A, cy: l, r: j, fill: V }),
            (0, C.jsx)(`text`, {
              x: k,
              y: c + 4,
              textAnchor: `middle`,
              fill: `var(--text-primary)`,
              className: `text-xs font-semibold`,
              children: U(n, a.marketYield),
            }),
            (0, C.jsx)(`text`, {
              x: A,
              y: l + 4,
              textAnchor: `middle`,
              fill: `var(--text-primary)`,
              className: `text-xs font-semibold`,
              children: G(n, a.bondPrice),
            }),
            !o &&
              (0, C.jsxs)(C.Fragment, {
                children: [
                  (0, C.jsx)(`text`, {
                    x: k,
                    y: F,
                    textAnchor: `middle`,
                    fill: `var(--learning-block-color-primary)`,
                    className: `text-xs font-semibold`,
                    children: p,
                  }),
                  (0, C.jsx)(`text`, {
                    x: A,
                    y: F,
                    textAnchor: `middle`,
                    fill: `var(--learning-block-color-companion)`,
                    className: `text-xs font-semibold`,
                    children: q(n, a.priceChangePercent),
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
  X as RatesAndBondsCaption,
  Z as RatesAndBondsControls,
  Q as RatesAndBondsVisualization,
};
//# sourceMappingURL=visualization-99b741186a80.js.map
