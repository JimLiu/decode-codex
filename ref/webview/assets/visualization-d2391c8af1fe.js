import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as h,
  n as g,
  o as _,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import { n as S, r as C } from "./tokenize-math-block-92dba400da42.js";
import { n as w, t as T } from "./type-edfc78ae68b7.js";
var E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (T(),
      (E = 16),
      (D = 1.4),
      (O = (e, t, n) => Math.min(n, Math.max(t, e))),
      (k = (e, t) => {
        let n = O(
          typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue,
          t.min,
          t.max,
        );
        return t.multipleOf == null
          ? n
          : Number(
              (Math.round(n / t.multipleOf) * t.multipleOf).toPrecision(12),
            );
      }),
      (A = (e) => ({
        slope: k(e.slope, w.parameters.slope),
        intercept: k(e.intercept, w.parameters.intercept),
        perpendicularIntercept: k(
          e.perpendicularIntercept,
          w.parameters.perpendicularIntercept,
        ),
      })),
      (j = ({ slope: e, intercept: t, perpendicularIntercept: n }) => {
        let r = -1 / e;
        if (e === 0 || !Number.isFinite(r))
          return {
            intersection: { x: n, y: t },
            isVerticalPerpendicular: !0,
            perpendicularSlope: null,
          };
        let i = (n - t) / (e - r);
        return {
          intersection: { x: i, y: e * i + t },
          isVerticalPerpendicular: !1,
          perpendicularSlope: r,
        };
      }),
      (M = (e) => {
        let t = e.map((e) => e.x),
          n = e.map((e) => e.y),
          r = Math.min(...t),
          i = Math.max(...t),
          a = Math.min(...n),
          o = Math.max(...n),
          s = (r + i) / 2,
          c = (a + o) / 2,
          l = (Math.max(E, i - r, o - a) * D) / 2;
        return { xMin: s - l, xMax: s + l, yMin: c - l, yMax: c + l };
      }),
      (N = (e, t) => {
        let n = [
          { ...e, perpendicularIntercept: t.min },
          { ...e, perpendicularIntercept: t.max },
        ];
        return M([
          { x: 0, y: e.intercept },
          ...n.flatMap((e) => {
            let t = j(e);
            return [
              t.intersection,
              t.isVerticalPerpendicular
                ? { x: e.perpendicularIntercept, y: e.intercept }
                : { x: 0, y: e.perpendicularIntercept },
            ];
          }),
        ]);
      }),
      (P = (e, t) => {
        let n = (e.xMax - e.xMin) / 2,
          r = (e.yMax - e.yMin) / 2;
        return {
          xMin: t.intersection.x - n,
          xMax: t.intersection.x + n,
          yMin: t.intersection.y - r,
          yMax: t.intersection.y + r,
        };
      }),
      (F = ({ analysis: e, referenceSlope: t, size: n }) => {
        let r = Math.hypot(1, t),
          i = { x: 1 / r, y: t / r },
          a = e.isVerticalPerpendicular
            ? { x: 0, y: 1 }
            : {
                x: 1 / Math.hypot(1, e.perpendicularSlope ?? 0),
                y:
                  (e.perpendicularSlope ?? 0) /
                  Math.hypot(1, e.perpendicularSlope ?? 0),
              },
          o = e.intersection,
          s = { x: o.x + i.x * n, y: o.y + i.y * n },
          c = { x: o.x + a.x * n, y: o.y + a.y * n };
        return [o, s, { x: s.x + a.x * n, y: s.y + a.y * n }, c];
      }),
      (I = (e) => {
        if (e === 0) return `0`;
        let t = Math.abs(e),
          n =
            t >= 1
              ? 2
              : Math.min(8, Math.max(2, Math.ceil(-Math.log10(t)) + 2)),
          r = Number(e.toFixed(n));
        return r === 0
          ? e.toExponential(2).replace(/\.0+e/, `e`)
          : Object.is(r, -0)
            ? `0`
            : r.toString();
      }),
      (L = (e, t, n = I) => {
        if (e === 0) return `y = ${n(t)}`;
        let r = e === 1 ? `` : e === -1 ? `-` : n(e),
          i = n(Math.abs(t));
        return `y = ${r}x${Math.abs(t) < 2 ** -52 ? `` : t < 0 ? ` - ${i}` : ` + ${i}`}`;
      }));
  }))();
}
var z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (b(),
      o(),
      (z = r()),
      t(),
      g(),
      s(),
      d(),
      S(),
      p(),
      v(),
      R(),
      T(),
      (B = i()),
      (V = `var(--learning-block-color-companion)`),
      (H = `var(--learning-block-accent)`),
      (U = `var(--learning-block-accent)`),
      (W = {}),
      (G = w.parameters.perpendicularIntercept),
      (K = { baseMin: -10, baseMax: 10, step: 0.1 }),
      (q = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = A(e),
          i = j(r),
          a = (e) => t.formatNumber(e, { maximumSignificantDigits: 8 }),
          o = L(r.slope, r.intercept, (e) => x(a(e))),
          s = i.isVerticalPerpendicular
            ? `x = ${x(a(r.perpendicularIntercept))}`
            : L(i.perpendicularSlope ?? 0, r.perpendicularIntercept, (e) =>
                x(a(e)),
              ),
          l = i.isVerticalPerpendicular
            ? t.formatMessage(
                {
                  id: `learningBlock.perpendicularLine.verticalInterceptExplanation`,
                  defaultMessage: `Perpendicular line x-position {position}; vertical line and right angle stay fixed`,
                },
                { position: a(r.perpendicularIntercept) },
              )
            : t.formatMessage(
                {
                  id: `learningBlock.perpendicularLine.interceptExplanation`,
                  defaultMessage: `Perpendicular line y-intercept {intercept}; negative-reciprocal slope {slope} and right angle stay fixed`,
                },
                {
                  intercept: a(r.perpendicularIntercept),
                  slope: a(i.perpendicularSlope ?? 0),
                },
              );
        return (0, B.jsxs)(u, {
          children: [
            (0, B.jsx)(c, { content: `${o}\\;\\perp\\;${s}`, format: `katex` }),
            (0, B.jsx)(c, { content: l }),
          ],
        });
      }),
      (J = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          o = A(e),
          s = j(o),
          { inputSelectorProps: c } = h({
            allowed: G,
            control: K,
            onChange: (e) =>
              r(
                { ...o, perpendicularIntercept: e },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: o.perpendicularIntercept,
            valuesVersion: t,
          }),
          u = s.isVerticalPerpendicular
            ? i.formatMessage({
                id: `learningBlock.perpendicularLine.xPositionLabel`,
                defaultMessage: `x-position`,
              })
            : i.formatMessage({
                id: `learningBlock.perpendicularLine.interceptLabel`,
                defaultMessage: `Intercept`,
              }),
          d = s.isVerticalPerpendicular
            ? i.formatMessage({
                id: `learningBlock.perpendicularLine.verticalLinePositionControl`,
                defaultMessage: `Perpendicular line x-position`,
              })
            : i.formatMessage({
                id: `learningBlock.perpendicularLine.yInterceptControl`,
                defaultMessage: `Perpendicular line y-intercept`,
              }),
          p = s.isVerticalPerpendicular
            ? i.formatMessage({
                id: `learningBlock.perpendicularLine.verticalControlDescription`,
                defaultMessage: `Move the vertical perpendicular line left or right. It remains at a right angle to the horizontal reference line.`,
              })
            : i.formatMessage({
                id: `learningBlock.perpendicularLine.controlDescription`,
                defaultMessage: `Move the perpendicular line without changing its slope. It remains at a right angle to the reference line.`,
              });
        return (0, B.jsx)(l, {
          screenReaderContent: p,
          children: (0, B.jsx)(`div`, {
            className: `flex min-w-0 flex-col justify-center gap-4`,
            children: (0, B.jsx)(f, {
              inputs: [
                { variable: u, variableFormat: `text`, ariaLabel: d, ...c },
              ],
            }),
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = A(e),
          { bounds: a, safeValue: o } = _({
            allowed: G,
            control: K,
            value: i.perpendicularIntercept,
          }),
          s = { ...i, perpendicularIntercept: o },
          c = j(s),
          l = (e) => r.formatNumber(e, { maximumSignificantDigits: 8 }),
          u = t === `thumbnail`,
          d = N(s, a),
          f = u ? P(d, c) : d,
          p = (f.xMax - f.xMin) / (u ? 10 : 20),
          h = F({ analysis: c, referenceSlope: s.slope, size: p }),
          g = (0, z.useMemo)(
            () => C(`y = ${s.slope} * x + ${s.intercept}`),
            [s.intercept, s.slope],
          ),
          v = (0, z.useMemo)(
            () =>
              c.perpendicularSlope == null
                ? null
                : C(
                    `y = ${c.perpendicularSlope} * x + ${s.perpendicularIntercept}`,
                  ),
            [c.perpendicularSlope, s.perpendicularIntercept],
          ),
          b = c.isVerticalPerpendicular
            ? r.formatMessage(
                {
                  id: `learningBlock.perpendicularLine.verticalVisualizationDescription`,
                  defaultMessage: `Coordinate graph with a horizontal reference line and a vertical perpendicular line at x = {position}. The lines meet at a right angle.`,
                },
                { position: l(s.perpendicularIntercept) },
              )
            : r.formatMessage(
                {
                  id: `learningBlock.perpendicularLine.visualizationDescription`,
                  defaultMessage: `Coordinate graph with a reference line of slope {referenceSlope} and a perpendicular line of slope {perpendicularSlope} with y-intercept {intercept}. The lines meet at a right angle.`,
                },
                {
                  referenceSlope: l(s.slope),
                  perpendicularSlope: l(c.perpendicularSlope ?? 0),
                  intercept: l(s.perpendicularIntercept),
                },
              ),
          x = [
            {
              x: c.intersection.x,
              y: c.intersection.y,
              appearance: {
                fill: U,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1,
                radius: u ? 2 : 2.5,
              },
            },
          ],
          S = [
            {
              id: `right-angle-reference-edge`,
              from: h[0],
              to: h[1],
              stroke: U,
              strokeWidth: u ? 2.6 : 2,
            },
            {
              id: `right-angle-corner`,
              from: h[1],
              to: h[2],
              stroke: U,
              strokeWidth: u ? 2.6 : 2,
            },
            {
              id: `right-angle-perpendicular-edge`,
              from: h[2],
              to: h[3],
              stroke: U,
              strokeWidth: u ? 2.6 : 2,
            },
          ],
          w = c.isVerticalPerpendicular
            ? [
                {
                  id: `vertical-perpendicular-line`,
                  from: { x: s.perpendicularIntercept, y: f.yMin },
                  to: { x: s.perpendicularIntercept, y: f.yMax },
                  stroke: H,
                  strokeWidth: u ? 2.2 : 2,
                },
              ]
            : [];
        return !g || (!v && !c.isVerticalPerpendicular)
          ? null
          : (0, B.jsx)(m, {
              ...y(t),
              viewport: {
                mode: `bounds`,
                bounds: f,
                equalScale: !0,
                equalScaleMode: `preserve-bounds`,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              squarePlot: !0,
              series: [
                {
                  id: `reference-line`,
                  kind: `sampled-function`,
                  rpn: g,
                  constants: W,
                  stroke: V,
                  strokeWidth: u ? 2.2 : 2,
                },
                ...(v
                  ? [
                      {
                        id: `perpendicular-line`,
                        kind: `sampled-function`,
                        rpn: v,
                        constants: W,
                        stroke: H,
                        strokeWidth: u ? 2.2 : 2,
                      },
                    ]
                  : []),
              ],
              segments: [...w, ...S],
              points: x,
              ariaLabel: b,
              showCoordinateTooltip: !1,
              seriesStrokeWidthScale: u ? 1.15 : 1,
            });
      }));
  }))();
}
X();
export {
  q as PerpendicularLineCaption,
  J as PerpendicularLineControls,
  Y as PerpendicularLineVisualization,
};
//# sourceMappingURL=visualization-d2391c8af1fe.js.map
