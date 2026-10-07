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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { a as g, n as _ } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  a as v,
  c as y,
  d as b,
  f as ee,
  i as x,
  l as S,
  m as C,
  o as te,
  p as w,
  r as T,
  s as E,
  t as D,
} from "./model-a45393aa052e.js";
var O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  ne,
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
      (O = i()),
      n(),
      _(),
      c(),
      f(),
      m(),
      b(),
      (k = a()),
      (A = 320),
      (j = 184),
      (M = 32),
      (N = 288),
      (P = 24),
      (F = 142),
      (I = 133),
      (ne = 12),
      (L = 5),
      (R = 12),
      (z = 16),
      (B = 24),
      (V = 16),
      (H = 158),
      (U = 0.1),
      (W = 0.5),
      (G = { baseMin: x, baseMax: T, step: v }),
      (K = D),
      (q = {
        axis: `color-mix(in srgb, var(--text-primary) 30%, transparent)`,
        mean: `var(--text-primary)`,
        point: `var(--learning-block-accent)`,
        sigma: `var(--learning-block-accent)`,
        text: `var(--text-primary)`,
        secondaryText: `var(--text-secondary)`,
      }),
      (J = (e) => M + ((e - 0) / 10) * 256),
      (Y = (e, t) => {
        if (!t) return null;
        let n = t.getBoundingClientRect();
        if (n.width <= 0) return null;
        let r = (((e.clientX - n.left) / n.width) * A - M) / 256;
        return E(0 + r * 10, 0, 10);
      }),
      (X = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = C(e.points, e.sigma),
          a = y(i),
          o = S(i),
          s = (e) =>
            n.formatNumber(e, {
              maximumFractionDigits: 2,
              minimumFractionDigits: 0,
              useGrouping: !1,
            });
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(l, {
            children: (0, k.jsx)(t, {
              id: `learningBlock.standardDeviation.currentState`,
              defaultMessage: `The points have mean μ = {mean} and σ = {sigma}.`,
              values: { mean: s(a), sigma: s(o) },
            }),
          }),
        });
      }),
      (Z = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = C(e.points, e.sigma),
          c = S(s),
          l = (e) =>
            a.formatNumber(e, {
              maximumFractionDigits: 2,
              minimumFractionDigits: 0,
              useGrouping: !1,
            }),
          d = (e) => {
            i((t) => {
              let n = C(t.points, t.sigma),
                r = w(n, e);
              return { ...t, points: r, sigma: S(r) };
            }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          },
          { inputSelectorProps: f } = g({
            allowed: K,
            control: G,
            onChange: d,
            value: c,
            valuesVersion: n,
          });
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.standardDeviation.controlsDescription`,
            defaultMessage: `Adjust the population standard deviation to spread the points out or pull them toward the mean. You can also drag each point in the graph.`,
          }),
          children: (0, k.jsx)(`div`, {
            className: `pt-2`,
            children: (0, k.jsx)(p, {
              inputs: [
                {
                  variable: `\\sigma`,
                  ...f,
                  ariaLabel: a.formatMessage({
                    id: `learningBlock.standardDeviation.sigmaSliderLabel`,
                    defaultMessage: `Population standard deviation`,
                  }),
                  ariaValueText: a.formatMessage(
                    {
                      id: `learningBlock.standardDeviation.sigmaSliderValue`,
                      defaultMessage: `Population standard deviation {sigma}`,
                    },
                    { sigma: l(c) },
                  ),
                  onChange: d,
                },
              ],
            }),
          }),
        });
      }),
      (Q = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, O.useRef)(null),
          s = (0, O.useRef)(null),
          [c, l] = (0, O.useState)(null),
          [u, d] = (0, O.useState)(null),
          f = C(e.points, e.sigma),
          p = y(f),
          m = S(f),
          g = (e) =>
            i.formatNumber(e, {
              maximumFractionDigits: 2,
              minimumFractionDigits: 0,
              useGrouping: !1,
            }),
          _ = te(f),
          b = n === `thumbnail`,
          x = J(p),
          w = p - m,
          T = p + m,
          D = w >= 0,
          G = T <= 10,
          K = J(E(w, 0, 10)),
          X = J(E(T, 0, 10)),
          Z = !b && m >= 1,
          Q = m >= v / 2,
          $ = (e, n) => {
            t((t) => {
              let r = C(t.points, t.sigma),
                i = ee(r, e, n);
              return { ...t, points: i, sigma: S(i) };
            }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          re = (e) => (t) => {
            b ||
              (t.currentTarget.setPointerCapture(t.pointerId),
              (s.current = e),
              l(e),
              t.preventDefault(),
              t.stopPropagation());
          },
          ie = (e) => {
            if (s.current === null) return;
            let t = Y(e, a.current);
            t !== null && ($(s.current, t), e.preventDefault());
          },
          ae = (e) => {
            if (s.current === null) return;
            let t = e.target;
            if (t instanceof Element && `releasePointerCapture` in t)
              try {
                t.releasePointerCapture(e.pointerId);
              } catch {}
            ((s.current = null), l(null));
          },
          oe = (e) => (t) => {
            let n = t.key === `ArrowLeft` ? -1 : +(t.key === `ArrowRight`);
            if (n === 0) return;
            let r = t.shiftKey ? W : U;
            ($(e, f[e] + n * r), t.preventDefault());
          },
          se = i.formatMessage(
            {
              id: `learningBlock.standardDeviation.visualizationDescription`,
              defaultMessage: `Dot plot with {count} values. The mean is {mean}, and the population standard deviation is {sigma}.`,
            },
            {
              count: i.formatNumber(f.length, { useGrouping: !1 }),
              mean: g(p),
              sigma: g(m),
            },
          );
        return (0, k.jsxs)(`div`, {
          className: `flex h-full w-full flex-col items-center justify-center`,
          children: [
            b
              ? null
              : (0, k.jsx)(`div`, {
                  className: `text-token-text-secondary flex min-h-6 w-full max-w-[320px] shrink-0 items-center justify-center px-4 pt-6 text-center break-words`,
                  children: (0, k.jsx)(`span`, {
                    className: `text-xs`,
                    children: i.formatMessage({
                      id: `learningBlock.standardDeviation.dragInstruction`,
                      defaultMessage: `Drag points`,
                    }),
                  }),
                }),
            (0, k.jsxs)(`svg`, {
              ref: a,
              viewBox: `0 0 ${A} ${j}`,
              role: b ? `img` : `group`,
              "aria-label": se,
              className: `mx-auto block min-h-0 w-full max-w-[420px] flex-1 touch-none select-none`,
              onPointerMove: ie,
              onPointerUp: ae,
              onPointerCancel: ae,
              children: [
                Q
                  ? (0, k.jsxs)(k.Fragment, {
                      children: [
                        (0, k.jsx)(h, {
                          from: { x: K, y: B },
                          to: { x: X, y: B },
                          variant: `solidAccent`,
                          color: q.sigma,
                          strokeWidth: 1.5,
                          opacity: 0.75,
                        }),
                        D
                          ? null
                          : (0, k.jsxs)(k.Fragment, {
                              children: [
                                (0, k.jsx)(h, {
                                  from: { x: K + 5, y: 21 },
                                  to: { x: K, y: B },
                                  variant: `solidAccent`,
                                  color: q.sigma,
                                  strokeWidth: 1.5,
                                  opacity: 0.75,
                                }),
                                (0, k.jsx)(h, {
                                  from: { x: K, y: B },
                                  to: { x: K + 5, y: 27 },
                                  variant: `solidAccent`,
                                  color: q.sigma,
                                  strokeWidth: 1.5,
                                  opacity: 0.75,
                                }),
                              ],
                            }),
                        G
                          ? null
                          : (0, k.jsxs)(k.Fragment, {
                              children: [
                                (0, k.jsx)(h, {
                                  from: { x: X - 5, y: 21 },
                                  to: { x: X, y: B },
                                  variant: `solidAccent`,
                                  color: q.sigma,
                                  strokeWidth: 1.5,
                                  opacity: 0.75,
                                }),
                                (0, k.jsx)(h, {
                                  from: { x: X, y: B },
                                  to: { x: X - 5, y: 27 },
                                  variant: `solidAccent`,
                                  color: q.sigma,
                                  strokeWidth: 1.5,
                                  opacity: 0.75,
                                }),
                              ],
                            }),
                        D
                          ? (0, k.jsx)(h, {
                              from: { x: K, y: B },
                              to: { x: K, y: F },
                              variant: `guideDashed`,
                              color: q.sigma,
                              strokeWidth: 1,
                              dashArray: `3 3`,
                              opacity: 0.65,
                            })
                          : null,
                        G
                          ? (0, k.jsx)(h, {
                              from: { x: X, y: B },
                              to: { x: X, y: F },
                              variant: `guideDashed`,
                              color: q.sigma,
                              strokeWidth: 1,
                              dashArray: `3 3`,
                              opacity: 0.65,
                            })
                          : null,
                      ],
                    })
                  : null,
                (0, k.jsx)(h, {
                  from: { x, y: P },
                  to: { x, y: F },
                  variant: `guideDashed`,
                  color: q.mean,
                  strokeWidth: 1.4,
                  dashArray: `4 3`,
                  opacity: 0.8,
                }),
                Z
                  ? (0, k.jsxs)(k.Fragment, {
                      children: [
                        D
                          ? (0, k.jsx)(`text`, {
                              x: K,
                              y: z,
                              textAnchor: `middle`,
                              fill: q.secondaryText,
                              className: `text-xs`,
                              children: `μ − σ`,
                            })
                          : null,
                        G
                          ? (0, k.jsx)(`text`, {
                              x: X,
                              y: z,
                              textAnchor: `middle`,
                              fill: q.secondaryText,
                              className: `text-xs`,
                              children: `μ + σ`,
                            })
                          : null,
                      ],
                    })
                  : null,
                b
                  ? null
                  : (0, k.jsx)(`text`, {
                      x: Z ? x : x + 7,
                      y: Z ? V : z,
                      textAnchor: Z ? `middle` : `start`,
                      fill: q.text,
                      className: `text-xs font-semibold`,
                      children: `μ`,
                    }),
                (0, k.jsx)(h, {
                  from: { x: M, y: F },
                  to: { x: N, y: F },
                  variant: `solidNeutral`,
                  color: q.axis,
                  strokeWidth: 1.4,
                }),
                Array.from({ length: 11 }, (e, t) => {
                  let n = J(t),
                    r = b ? t % 5 == 0 : t % 2 == 0;
                  return (0, k.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, k.jsx)(h, {
                          from: { x: n, y: 139 },
                          to: { x: n, y: 146 },
                          variant: `solidNeutral`,
                          color: q.axis,
                          strokeWidth: 1,
                        }),
                        r
                          ? (0, k.jsx)(`text`, {
                              x: n,
                              y: H,
                              textAnchor: `middle`,
                              fill: q.secondaryText,
                              className: `text-xs`,
                              children: i.formatNumber(t, { useGrouping: !1 }),
                            })
                          : null,
                      ],
                    },
                    t,
                  );
                }),
                _.map(({ index: e, value: t, lane: n }) => {
                  let r = J(t),
                    a = I - n * ne,
                    o = i.formatMessage(
                      {
                        id: `learningBlock.standardDeviation.pointLabel`,
                        defaultMessage: `Point {number}, value {value}. Use left and right arrow keys to move it.`,
                      },
                      {
                        number: i.formatNumber(e + 1, { useGrouping: !1 }),
                        value: g(t),
                      },
                    );
                  return (0, k.jsxs)(
                    `g`,
                    {
                      role: b ? void 0 : `slider`,
                      tabIndex: b ? void 0 : 0,
                      "aria-label": b ? void 0 : o,
                      "aria-valuemin": b ? void 0 : 0,
                      "aria-valuemax": b ? void 0 : 10,
                      "aria-valuenow": b ? void 0 : Number(t.toFixed(2)),
                      onKeyDown: b ? void 0 : oe(e),
                      onFocus: b ? void 0 : () => d(e),
                      onBlur: b ? void 0 : () => d(null),
                      className: `group focus:outline-none`,
                      children: [
                        (0, k.jsx)(`circle`, {
                          cx: r,
                          cy: a,
                          r: R,
                          fill: q.point,
                          opacity: !b && (c === e || u === e) ? 0.2 : 0,
                          className: b
                            ? void 0
                            : c === e
                              ? `cursor-grabbing`
                              : `cursor-grab group-hover:opacity-10`,
                          onPointerDown: b ? void 0 : re(e),
                        }),
                        (0, k.jsx)(`circle`, {
                          cx: r,
                          cy: a,
                          r: L,
                          fill: q.point,
                          pointerEvents: `none`,
                        }),
                      ],
                    },
                    e,
                  );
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
  X as StandardDeviationCaption,
  Z as StandardDeviationControls,
  Q as StandardDeviationVisualization,
};
//# sourceMappingURL=visualization-bf7ab178bda0.js.map
