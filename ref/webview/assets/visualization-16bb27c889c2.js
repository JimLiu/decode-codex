import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { r as h, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { a as v, n as y } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as te,
  c as S,
  d as ne,
  f as re,
  p as ie,
  r as ae,
} from "./geometry-shapes-e8be07501c19.js";
import { n as C, t as oe } from "./type-33d5b92afbca.js";
var se, w, T, ce, E, D, O, k, A, le, j, M;
function N() {
  return (N = e(() => {
    (oe(),
      (se = C.parameters.inflowRateLitersPerMinute),
      (w = C.parameters.outflowRateLitersPerMinute),
      (T = 100),
      (ce = 50),
      (E = 0.1),
      (D = (e, t, n) => Math.min(Math.max(e, t), n)),
      (O = (e, t) =>
        Number.isFinite(e)
          ? D(e ?? t.defaultValue, t.min, t.max)
          : t.defaultValue),
      (k = (e) => ({
        inflowRateLitersPerMinute: O(e.inflowRateLitersPerMinute, se),
        outflowRateLitersPerMinute: O(e.outflowRateLitersPerMinute, w),
      })),
      (A = (e) => {
        let t = k(e);
        return t.inflowRateLitersPerMinute - t.outflowRateLitersPerMinute;
      }),
      (le = (e) => {
        let t = A(e);
        return t > 0 ? `rising` : t < 0 ? `falling` : `steady`;
      }),
      (j = (e, t) => {
        let n = Number.isFinite(t) ? D(t, 0, 6) : 0;
        return D(ce + A(e) * n, 0, T);
      }),
      (M = (e, t) => j(e, t) / T));
  }))();
}
var ue,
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
  de,
  fe,
  pe,
  W,
  G,
  K,
  q,
  J,
  Y,
  me,
  he,
  X,
  Z,
  Q,
  ge,
  _e,
  $,
  ve;
function ye() {
  return (ye = e(() => {
    (b(),
      u(),
      (ue = a()),
      r(),
      y(),
      d(),
      h(),
      ie(),
      te(),
      g(),
      s(),
      N(),
      oe(),
      (P = o()),
      (F = 360),
      (I = 240),
      (L = 144),
      (R = ne(L)),
      (z = 116),
      (B = 16),
      (V = 128),
      (H = V / S.viewBoxWidth),
      (U = R.viewBoxHeight * H),
      (de = B + (S.topCenterY + L + S.capRadiusY) * H),
      (fe = L * H),
      (pe = re(L)),
      (W = F / 2),
      (G = 56),
      (K = 160),
      (q = 1),
      (J = C.parameters.inflowRateLitersPerMinute),
      (Y = C.parameters.outflowRateLitersPerMinute),
      (me = { baseMin: J.min, baseMax: J.max, step: 1 }),
      (he = { baseMin: Y.min, baseMax: Y.max, step: 1 }),
      (X = (e, t, n = 1) => e.formatNumber(t, { maximumFractionDigits: n })),
      (Z = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          signDisplay: t > 0 ? `always` : `auto`,
        })),
      (Q = (e, t) => 14 * (1 - ((e * t * 0.15) % 1))),
      (ge = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = (e, n = 1) => x(X(t, e, n)),
          r = (e) => x(Z(t, e)),
          a = k(e),
          o = A(a),
          s = `r_{\\mathrm{net}}=${n(a.inflowRateLitersPerMinute, 2)}\\,\\mathrm{L/min}-${n(a.outflowRateLitersPerMinute, 2)}\\,\\mathrm{L/min}=${r(o)}\\,\\mathrm{L/min}`;
        return (0, P.jsx)(m, {
          children: (0, P.jsx)(f, { content: s, format: `katex` }),
        });
      }),
      (_e = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let a = i(),
          o = k(e),
          { inputSelectorProps: s, safeValue: c } = v({
            allowed: J,
            control: me,
            onChange: (e) =>
              r(
                { ...o, inflowRateLitersPerMinute: e },
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.inflowRateLitersPerMinute,
            valuesVersion: t,
          }),
          { inputSelectorProps: u, safeValue: d } = v({
            allowed: Y,
            control: he,
            onChange: (e) =>
              r(
                { ...o, outflowRateLitersPerMinute: e },
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.outflowRateLitersPerMinute,
            valuesVersion: t,
          }),
          f = a.formatMessage({
            id: `learningBlock.fillingRates.inflowRateAriaLabel`,
            defaultMessage: `Inflow rate`,
          }),
          m = a.formatMessage({
            id: `learningBlock.fillingRates.outflowRateAriaLabel`,
            defaultMessage: `Outflow rate`,
          }),
          h = a.formatMessage(
            {
              id: `learningBlock.fillingRates.inflowRateAriaValue`,
              defaultMessage: `{rate, plural, one {# liter per minute} other {# liters per minute}}`,
            },
            { rate: c },
          ),
          g = a.formatMessage(
            {
              id: `learningBlock.fillingRates.outflowRateAriaValue`,
              defaultMessage: `{rate, plural, one {# liter per minute} other {# liters per minute}}`,
            },
            { rate: d },
          );
        return (0, P.jsx)(p, {
          screenReaderContent: (0, P.jsx)(n, {
            id: `learningBlock.fillingRates.controlsDescription`,
            defaultMessage: `Adjust inflow and outflow independently. Net change per minute equals inflow rate minus outflow rate. A positive result raises the water level, zero keeps it constant, and a negative result lowers it.`,
          }),
          children: (0, P.jsx)(ee, {
            inputs: [
              {
                variable: `r_{\\mathrm{in}}`,
                variableFormat: `katex`,
                unit: `L/min`,
                ...s,
                ariaLabel: f,
                ariaValueText: h,
              },
              {
                variable: `r_{\\mathrm{out}}`,
                variableFormat: `katex`,
                unit: `L/min`,
                ...u,
                ariaLabel: m,
                ariaValueText: g,
              },
            ],
          }),
        });
      }),
      ($ = ({ values: e, elapsedMinutes: n, isThumbnail: r }) => {
        let a = i(),
          o = (0, ue.useId)().replace(/:/g, ``),
          s = j(e, n),
          c = M(e, n),
          l = A(e),
          u = le(e),
          d = c * fe,
          f = de - d,
          p = Math.max(f, G),
          m = a.formatMessage({
            id: `learningBlock.fillingRates.inflowLabel`,
            defaultMessage: `Inflow`,
          }),
          h = a.formatMessage({
            id: `learningBlock.fillingRates.outflowLabel`,
            defaultMessage: `Outflow`,
          }),
          ee = a.formatMessage(
            {
              id: `learningBlock.fillingRates.amountLabel`,
              defaultMessage: `{amount} {unit}`,
            },
            { amount: X(a, s), unit: `L` },
          ),
          g = a.formatMessage(
            t(
              u === `rising`
                ? {
                    id: `learningBlock.fillingRates.risingRateStatus`,
                    defaultMessage: `Rising · {rate} {unit}`,
                  }
                : u === `falling`
                  ? {
                      id: `learningBlock.fillingRates.fallingRateStatus`,
                      defaultMessage: `Falling · {rate} {unit}`,
                    }
                  : {
                      id: `learningBlock.fillingRates.constantRateStatus`,
                      defaultMessage: `Constant · {rate} {unit}`,
                    },
            ),
            { rate: Z(a, l), unit: `L/min` },
          ),
          v = a.formatMessage(
            {
              id: `learningBlock.fillingRates.visualizationDescription`,
              defaultMessage: `Tank filling-rate visualization. Inflow is {inflow, plural, one {# liter per minute} other {# liters per minute}} and outflow is {outflow, plural, one {# liter per minute} other {# liters per minute}}, so net change is {net, plural, one {# liter per minute} other {# liters per minute}}. After {time, plural, one {# minute} other {# minutes}}, the tank contains {amount, plural, one {# liter} other {# liters}}, and the water level is {state, select, rising {rising} falling {falling} other {constant}}.`,
            },
            {
              inflow: e.inflowRateLitersPerMinute,
              outflow: e.outflowRateLitersPerMinute,
              net: l,
              time: Number(n.toFixed(1)),
              amount: Number(s.toFixed(1)),
              state: u,
            },
          ),
          y = Q(n, e.inflowRateLitersPerMinute),
          b = Q(n, e.outflowRateLitersPerMinute);
        return (0, P.jsxs)(`div`, {
          role: `img`,
          "aria-label": v,
          className: r
            ? `relative mx-auto h-full max-w-full`
            : `relative mx-auto w-full max-w-[360px]`,
          style: { aspectRatio: F / I, width: r ? `auto` : void 0 },
          children: [
            (0, P.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 ${F} ${I}`,
              className: `absolute inset-0 h-full w-full`,
              children: [
                (0, P.jsx)(`defs`, {
                  children: (0, P.jsx)(`clipPath`, {
                    id: `${o}-tank-clip`,
                    children: (0, P.jsx)(`path`, {
                      d: pe,
                      transform: `translate(${z} ${B}) scale(${H})`,
                    }),
                  }),
                }),
                (0, P.jsx)(ae, {
                  x: z,
                  y: B,
                  width: V,
                  height: U,
                  cylinderBodyHeight: L,
                }),
                (0, P.jsxs)(`g`, {
                  clipPath: `url(#${o}-tank-clip)`,
                  children: [
                    (0, P.jsx)(`rect`, {
                      x: z,
                      y: f,
                      width: V,
                      height: d + 8,
                      fill: `var(--learning-block-accent)`,
                      fillOpacity: 0.5,
                    }),
                    (0, P.jsx)(`ellipse`, {
                      cx: 180,
                      cy: f,
                      rx: V / 2 - 1,
                      ry: 7,
                      fill: `var(--learning-block-accent)`,
                      fillOpacity: 0.62,
                    }),
                  ],
                }),
                (0, P.jsx)(ae, {
                  x: z,
                  y: B,
                  width: V,
                  height: U,
                  cylinderBodyHeight: L,
                  shellFillOpacity: 0,
                }),
                (0, P.jsx)(_, {
                  from: { x: 32, y: G },
                  to: { x: z, y: G },
                  variant: `solidNeutral`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 8,
                }),
                e.inflowRateLitersPerMinute > 0
                  ? (0, P.jsxs)(P.Fragment, {
                      children: [
                        (0, P.jsx)(_, {
                          from: { x: W, y: G },
                          to: { x: W, y: p },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 2,
                          arrowHeadLength: 7,
                          arrowHeadHalfWidth: 5,
                        }),
                        (0, P.jsx)(_, {
                          from: { x: 36, y: G },
                          to: { x: W, y: G },
                          variant: `guideDashed`,
                          color: `var(--learning-block-accent)`,
                          strokeWidth: e.inflowRateLitersPerMinute,
                          dashArray: `7 7`,
                          strokeDashoffset: y,
                          opacity: 1,
                        }),
                        (0, P.jsx)(_, {
                          from: { x: W, y: G },
                          to: { x: W, y: p },
                          variant: `guideDashed`,
                          color: `var(--learning-block-accent)`,
                          strokeWidth: e.inflowRateLitersPerMinute,
                          dashArray: `7 7`,
                          strokeDashoffset: y + 144,
                          opacity: 1,
                        }),
                      ],
                    })
                  : null,
                (0, P.jsx)(_, {
                  from: { x: 244, y: K },
                  to: { x: 328, y: K },
                  variant: `solidNeutral`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 8,
                }),
                e.outflowRateLitersPerMinute > 0
                  ? (0, P.jsx)(_, {
                      from: { x: 244, y: K },
                      to: { x: 332, y: K },
                      variant: `guideDashed`,
                      color: `var(--learning-block-accent)`,
                      strokeWidth: e.outflowRateLitersPerMinute,
                      dashArray: `7 7`,
                      strokeDashoffset: b,
                      opacity: 1,
                    })
                  : null,
              ],
            }),
            r
              ? null
              : (0, P.jsxs)(P.Fragment, {
                  children: [
                    (0, P.jsxs)(`div`, {
                      className: `text-token-text-primary absolute top-0 flex h-12 items-start justify-center px-1 pt-1 text-center text-xs [overflow-wrap:anywhere]`,
                      style: { left: `4.44%`, width: `27.78%` },
                      children: [
                        m,
                        ` ·`,
                        ` `,
                        X(a, e.inflowRateLitersPerMinute, 2),
                        ` `,
                        `L/min`,
                      ],
                    }),
                    (0, P.jsxs)(`div`, {
                      className: `text-token-text-primary absolute top-0 flex h-12 items-start justify-center px-1 pt-1 text-center text-xs [overflow-wrap:anywhere]`,
                      style: { right: `4.44%`, width: `27.78%` },
                      children: [
                        h,
                        ` ·`,
                        ` `,
                        X(a, e.outflowRateLitersPerMinute, 2),
                        ` `,
                        `L/min`,
                      ],
                    }),
                    (0, P.jsx)(`div`, {
                      className: `text-token-text-primary absolute left-1/2 flex h-6 w-32 -translate-x-1/2 items-start justify-center text-center text-xs font-semibold tabular-nums`,
                      style: { top: `74.17%` },
                      children: ee,
                    }),
                    (0, P.jsx)(`div`, {
                      className: `text-token-text-secondary absolute left-1/2 flex h-9 -translate-x-1/2 items-start justify-center px-2 text-center text-xs font-semibold [overflow-wrap:anywhere]`,
                      style: { top: `81%`, width: `55.56%` },
                      children: g,
                    }),
                  ],
                }),
          ],
        });
      }),
      (ve = ({ values: e, presentationMode: t }) => {
        "use no forget";
        let n = i(),
          r = k(e);
        if (t === `thumbnail`)
          return (0, P.jsx)(`div`, {
            className: `grid h-full w-full place-items-center p-6`,
            children: (0, P.jsx)($, {
              values: r,
              elapsedMinutes: 3,
              isThumbnail: !0,
            }),
          });
        let a = n.formatMessage({
            id: `learningBlock.fillingRates.timelineAriaLabel`,
            defaultMessage: `Filling-rate time controls`,
          }),
          o = 6 * q,
          s = E * q,
          l = `${r.inflowRateLitersPerMinute}-${r.outflowRateLitersPerMinute}`;
        return (0, P.jsx)(`div`, {
          className: `h-full w-full p-6`,
          style: { maxHeight: 330, minHeight: 270 },
          children: (0, P.jsx)(
            c,
            {
              ariaLabel: a,
              durationSeconds: o,
              timeStepSeconds: s,
              endPauseSeconds: 0.8,
              children: ({ time: e }) =>
                (0, P.jsx)($, {
                  values: r,
                  elapsedMinutes: e / q,
                  isThumbnail: !1,
                }),
            },
            l,
          ),
        });
      }));
  }))();
}
ye();
export {
  ge as FillingRatesCaption,
  _e as FillingRatesControls,
  ve as FillingRatesVisualization,
};
//# sourceMappingURL=visualization-16bb27c889c2.js.map
