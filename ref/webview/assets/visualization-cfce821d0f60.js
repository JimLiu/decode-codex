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
import { i as g, r as _, t as v } from "./format-currency-eb8e6670acd3.js";
import { n as y, t as b } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as x,
  i as S,
  o as C,
  r as w,
  t as T,
} from "./model-b1ec25402bfa.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (s(),
      (E = i()),
      n(),
      c(),
      m(),
      y(),
      g(),
      f(),
      x(),
      (D = a()),
      (O = { width: 320, height: 220 }),
      (k = { centerX: 160, baseGap: 152, gapPerYear: 8, y: 174 }),
      (A = { width: 48, maxHeight: 90, baselineY: 150 }),
      (j = 13),
      (M = 14),
      (N = 12),
      (P = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (F = (e, t) =>
        e.formatNumber(t / 100, { maximumFractionDigits: 3, useGrouping: !1 })),
      (I = (e, t) => v(e, t, { currencyCode: _(e), useGrouping: !1 })),
      (L = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (R = (e) => (e / 100) * A.maxHeight),
      (z = ({ values: e }) => {
        let n = r(),
          i = S(C(e)),
          a = `PV=\\frac{${b(I(n, 100))}}{(1+${F(n, i.discountRate)})^{${L(n, i.years)}}}=${b(I(n, i.presentValue))}`;
        return (0, D.jsxs)(d, {
          children: [
            (0, D.jsx)(l, { content: a, format: `katex` }),
            i.discountRate === 0 &&
              (0, D.jsx)(l, {
                children: (0, D.jsx)(t, {
                  id: `learningBlock.presentValueDiscounting.controls.zeroRate.helpText`,
                  defaultMessage: `At {zeroRate}, waiting does not reduce today's value.`,
                  values: { zeroRate: P(n, 0) },
                }),
              }),
          ],
        });
      }),
      (B = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = C(e),
          s = p(i);
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.presentValueDiscounting.controls.description.localizedUsd`,
            defaultMessage: `Discount rate and years until a fixed future cash flow of {futureValue} update its present value. At a zero discount rate, waiting does not reduce today's equivalent value. At positive rates, higher rates and longer waits make that value smaller.`,
            values: { futureValue: I(i, 100) },
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              {
                variable: `r`,
                variableFormat: `katex`,
                unit: `%`,
                min: T.min,
                max: T.max,
                step: T.step,
                value: a.discountRate,
                displayValue: a.discountRate,
                ...s,
                onChange: (e) => {
                  (0, E.startTransition)(() => {
                    n(
                      (t) => ({ ...t, discountRate: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
              {
                variable: `n`,
                variableFormat: `katex`,
                unit: `yr`,
                min: w.min,
                max: w.max,
                step: w.step,
                value: a.years,
                displayValue: a.years,
                ...s,
                onChange: (e) => {
                  (0, E.startTransition)(() => {
                    n(
                      (t) => ({ ...t, years: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = S(e),
          o = R(a.presentValue),
          s = A.maxHeight,
          c = Math.max(0, Math.min(a.years - 1, 9)),
          l = Array.from({ length: c }, (e, t) => t),
          u = I(n, a.presentValue),
          d = I(n, 100),
          f = n.formatMessage(
            {
              id: `learningBlock.presentValueDiscounting.timeframeLabel`,
              defaultMessage: `{years, plural, one {1 year later} other {# years later}}`,
            },
            { years: a.years },
          ),
          p = n.formatMessage({
            id: `learningBlock.presentValueDiscounting.todayLabel`,
            defaultMessage: `Today`,
          }),
          m = n.formatMessage({
            id: `learningBlock.presentValueDiscounting.presentValueAxisLabel`,
            defaultMessage: `PV (present value)`,
          }),
          h = n.formatMessage({
            id: `learningBlock.presentValueDiscounting.futureValueAxisLabel`,
            defaultMessage: `FV (future value)`,
          }),
          g = n.formatMessage(
            {
              id: `learningBlock.presentValueDiscounting.discountRateLabel`,
              defaultMessage: `{discountRate} discount rate`,
            },
            { discountRate: P(n, a.discountRate) },
          ),
          _ = k.baseGap + k.gapPerYear * a.years,
          v = k.centerX - _ / 2,
          y = k.centerX + _ / 2,
          b = n.formatMessage(
            {
              id: `learningBlock.presentValueDiscounting.visualization`,
              defaultMessage: `A fixed future cash flow of {futureValue} arrives {timeframe}. At a {discountRate} discount rate, its present value today is {presentValue}.`,
            },
            {
              discountRate: P(n, a.discountRate),
              futureValue: d,
              presentValue: u,
              timeframe: f,
            },
          );
        return (0, D.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${O.width} ${O.height}`,
          role: `img`,
          "aria-label": b,
          className: i
            ? `h-full max-h-none w-full max-w-none`
            : `mx-auto block max-h-[232px] max-w-[360px]`,
          children: [
            (0, D.jsx)(`line`, {
              x1: v,
              x2: y,
              y1: k.y,
              y2: k.y,
              stroke: `var(--border-heavy)`,
              strokeWidth: 1.25,
            }),
            l.map((e) => {
              let t = (e + 1) / (c + 1),
                n = v + t * (y - v);
              return (0, D.jsx)(
                `circle`,
                {
                  cx: n,
                  cy: k.y,
                  r: 1.7,
                  fill: `var(--learning-block-accent)`,
                  opacity: 0.36,
                },
                e,
              );
            }),
            (0, D.jsx)(`circle`, {
              cx: v,
              cy: k.y,
              r: 4,
              fill: `var(--learning-block-accent)`,
            }),
            (0, D.jsx)(`circle`, {
              cx: y,
              cy: k.y,
              r: 4,
              fill: `var(--learning-block-accent)`,
            }),
            (0, D.jsx)(`rect`, {
              x: v - A.width / 2,
              y: A.baselineY - o,
              width: A.width,
              height: o,
              rx: 6,
              fill: `var(--learning-block-accent)`,
              fillOpacity: 0.78,
            }),
            (0, D.jsx)(`rect`, {
              x: y - A.width / 2,
              y: A.baselineY - s,
              width: A.width,
              height: s,
              rx: 6,
              fill: `var(--learning-block-accent)`,
              fillOpacity: 0.18,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: 1.25,
            }),
            !i &&
              (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)(`text`, {
                    x: v,
                    y: 34,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: j,
                    fontWeight: 600,
                    children: p,
                  }),
                  (0, D.jsx)(`text`, {
                    x: y,
                    y: 34,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: j,
                    fontWeight: 600,
                    children: f,
                  }),
                  (0, D.jsx)(`text`, {
                    x: v,
                    y: A.baselineY - o - 10,
                    textAnchor: `middle`,
                    fill: `var(--text-primary)`,
                    fontSize: M,
                    fontWeight: 600,
                    children: u,
                  }),
                  (0, D.jsx)(`text`, {
                    x: y,
                    y: A.baselineY - s - 10,
                    textAnchor: `middle`,
                    fill: `var(--text-primary)`,
                    fontSize: M,
                    fontWeight: 600,
                    children: d,
                  }),
                  (0, D.jsx)(`text`, {
                    x: v,
                    y: 196,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: N,
                    fontWeight: 600,
                    children: m,
                  }),
                  (0, D.jsx)(`text`, {
                    x: y,
                    y: 196,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: N,
                    fontWeight: 600,
                    children: h,
                  }),
                  (0, D.jsx)(`text`, {
                    x: O.width / 2,
                    y: 158,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: N,
                    fontWeight: 600,
                    children: g,
                  }),
                ],
              }),
            i &&
              (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)(`text`, {
                    x: v,
                    y: A.baselineY - o - 10,
                    textAnchor: `middle`,
                    fill: `var(--text-primary)`,
                    className: `text-[22px] font-medium`,
                    children: `PV`,
                  }),
                  (0, D.jsx)(`text`, {
                    x: y,
                    y: A.baselineY - s - 10,
                    textAnchor: `middle`,
                    fill: `var(--text-primary)`,
                    className: `text-[22px] font-medium`,
                    children: `FV`,
                  }),
                ],
              }),
          ],
        });
      }));
  }))();
}
H();
export {
  z as PresentValueDiscountingCaption,
  B as PresentValueDiscountingControls,
  V as PresentValueDiscountingVisualization,
};
//# sourceMappingURL=visualization-cfce821d0f60.js.map
