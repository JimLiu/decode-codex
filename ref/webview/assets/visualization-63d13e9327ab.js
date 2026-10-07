import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, r as l } from "./control-panel-8a714d48e044.js";
import { n as u, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, s as h } from "./build-graph-data-26a534f8bbfd.js";
import {
  a as ee,
  t as te,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as ne, n as re } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as ie,
  t as ae,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as oe, r as g } from "./tokenize-math-block-92dba400da42.js";
import { i as se, r as ce, t as le } from "./content-960bb4aa1af7.js";
var _,
  v,
  y,
  b,
  ue,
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
  W,
  de,
  G,
  K,
  q,
  J,
  Y,
  fe,
  pe,
  X,
  me,
  he,
  ge,
  _e,
  ve,
  ye,
  be,
  xe,
  Se,
  Z,
  Ce,
  we,
  Q,
  Te,
  Ee;
function $() {
  return ($ = e(() => {
    (s(),
      (_ = i()),
      n(),
      c(),
      re(),
      f(),
      oe(),
      h(),
      ee(),
      ie(),
      u(),
      le(),
      (v = a()),
      (y = { min: -3, max: 3, defaultValue: 1 }),
      (b = { min: -3, max: 3, step: 0.25, defaultValue: 1 }),
      (ue = { min: b.min, max: b.max, defaultValue: b.defaultValue }),
      (x = { baseMin: b.min, baseMax: b.max, step: b.step }),
      (S = { xMin: -4, xMax: 4, yMin: -4, yMax: 4 }),
      (C = 0.42),
      (w = `var(--text-secondary)`),
      (T = `var(--learning-block-color-blue)`),
      (E = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (D = `\\frac{dy}{dx}=\\frac{y}{x}`),
      (O = [-4, -3.2, -2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4, 3.2, 4]),
      (k = [-4, -3.2, -2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4, 3.2, 4]),
      (A = 72),
      (j = 0.04),
      (M = S.yMax * 1.6),
      (N = 36),
      (P = 0.85),
      (F = 1e-6),
      (I = new Set([
        `\\frac{dy}{dx}`,
        `\\dfrac{dy}{dx}`,
        `\\tfrac{dy}{dx}`,
        `\\frac{\\mathrm{d}y}{\\mathrm{d}x}`,
        `\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}`,
        `\\tfrac{\\mathrm{d}y}{\\mathrm{d}x}`,
        `dy/dx`,
        `y'`,
        `y^{\\prime}`,
        `y^\\prime`,
      ])),
      (L = (e, t, n) => Math.min(Math.max(e, t), n)),
      (R = (e) => ({
        initialX: L(
          typeof e.initialX == `number` && Number.isFinite(e.initialX)
            ? e.initialX
            : y.defaultValue,
          y.min,
          y.max,
        ),
        initialY: L(
          typeof e.initialY == `number` && Number.isFinite(e.initialY)
            ? e.initialY
            : b.defaultValue,
          b.min,
          b.max,
        ),
      })),
      (z = (e) => Number(e.toFixed(2)).toString()),
      (B = (e) => {
        let t = [];
        for (let n = 0; n < e.length; n += 1)
          e[n] === `=` && e[n - 1] !== `\\` && t.push(n);
        return t;
      }),
      (V = (e) =>
        e
          .trim()
          .replace(/^\\\(/, ``)
          .replace(/\\\)$/, ``)
          .replace(/^\$/, ``)
          .replace(/\$$/, ``)
          .replace(/\\(?:,|;|:|!| )/g, ``)
          .replace(/\\(?:left|right)(?![a-zA-Z])/g, ``)
          .replace(/\s+/g, ``)),
      (H = (e) => I.has(V(e))),
      (U = (e) => {
        let t = V(e);
        return (
          t === `\\frac{y}{x}` ||
          t === `\\dfrac{y}{x}` ||
          t === `\\tfrac{y}{x}` ||
          t === `y/x`
        );
      }),
      (W = (e) =>
        e
          .filter(
            (e) =>
              e.type === `identifier` &&
              e.value !== `x` &&
              e.value !== `y` &&
              e.value !== `pi` &&
              e.value !== `e`,
          )
          .map((e) => e.value)),
      (de = (e) => {
        let t = new Set(),
          n = [];
        for (let r of e)
          r.type !== `identifier` ||
            r.value === `x` ||
            r.value === `y` ||
            r.value === `pi` ||
            r.value === `e` ||
            t.has(r.value) ||
            (t.add(r.value), n.push(r.value));
        return n;
      }),
      (G = (e) => {
        let t = se(e).odeContent,
          n = t.trim() ? t : D,
          r = B(n),
          i = n;
        if (r.length > 1) return { kind: `invalid` };
        if (r.length === 1) {
          let e = r[0] ?? -1,
            t = n.slice(0, e);
          if (((i = n.slice(e + 1)), !H(t) || !i.trim()))
            return { kind: `invalid` };
        }
        let a = g(`y=${i}`);
        return !a || W(a).length > 0
          ? { kind: `invalid` }
          : { kind: `valid`, rhs: i, rpn: a, useAnalyticDyOverXSolution: U(i) };
      }),
      (K = (e, t, n) => {
        let r = m(e, t, { y: n });
        return Number.isFinite(r) ? r : null;
      }),
      (q = (e) => {
        let t = B(e);
        if (t.length !== 1) return null;
        let n = e.slice((t[0] ?? -1) + 1).trim();
        if (!n) return null;
        let r = g(`y=${n}`);
        if (!r) return null;
        let i = de(r);
        return i.length > 1
          ? null
          : { constantIdentifier: i[0] ?? null, rpn: r };
      }),
      (J = (e, t, n, r) => {
        let i = m(e, r, { [t]: n });
        return Number.isFinite(i) ? i : null;
      }),
      (Y = (e, t) => Math.abs(e - t) <= Math.max(F, Math.abs(t) * 1e-6)),
      (fe = ({
        constantIdentifier: e,
        initialX: t,
        initialY: n,
        left: r,
        right: i,
        rpn: a,
      }) => {
        let o = J(a, e, r, t),
          s = J(a, e, i, t);
        if (o == null || s == null) return null;
        if (Y(o, n)) return r;
        if (Y(s, n)) return i;
        let c = o - n,
          l = s - n;
        if (c * l > 0) return null;
        let u = r,
          d = i;
        for (let r = 0; r < 48; r += 1) {
          let r = (u + d) / 2,
            i = J(a, e, r, t);
          if (i == null) break;
          if (Y(i, n)) return r;
          let o = i - n;
          c * o <= 0 ? (d = r) : ((u = r), (c = o));
        }
        let f = (u + d) / 2,
          p = J(a, e, f, t);
        return p != null && Y(p, n) ? f : null;
      }),
      (pe = (e, t, n, r) => {
        let i = J(e, t, 0, n),
          a = J(e, t, 1, n),
          o = J(e, t, 2, n);
        if (i != null && Y(i, r)) return 0;
        if (a != null && Y(a, r)) return 1;
        if (
          i != null &&
          a != null &&
          o != null &&
          Math.abs(o - i - 2 * (a - i)) <= F
        ) {
          let o = a - i;
          if (Math.abs(o) > F) {
            let a = (r - i) / o,
              s = J(e, t, a, n);
            if (Number.isFinite(a) && s != null && Y(s, r)) return a;
          }
        }
        let s = [
          -64, -32, -16, -8, -4, -2, -1, -0.5, 0, 0.5, 1, 2, 4, 8, 16, 32, 64,
        ].flatMap((i) => {
          let a = J(e, t, i, n);
          return a == null ? [] : [{ constantValue: i, error: a - r }];
        });
        for (let e of s) if (Math.abs(e.error) <= F) return e.constantValue;
        for (let i = 1; i < s.length; i += 1) {
          let a = s[i - 1],
            o = s[i];
          if (a == null || o == null || a.error * o.error > 0) continue;
          let c = fe({
            constantIdentifier: t,
            initialX: n,
            initialY: r,
            left: a.constantValue,
            right: o.constantValue,
            rpn: e,
          });
          if (c != null) return c;
        }
        return null;
      }),
      (X = (e) => e == null || !/[a-zA-Z_]/.test(e)),
      (me = ({ constantIdentifier: e, replacement: t, solutionFormula: n }) => {
        let r = ``;
        for (let i = 0; i < n.length; i += 1) {
          let a = n[i],
            o = n[i - 1],
            s = n[i + 1],
            c = a != null && a >= `A` && a <= `Z`;
          if (a?.toLowerCase() === e && o !== `\\` && X(o) && (X(s) || c)) {
            r += t;
            continue;
          }
          r += a;
        }
        return r;
      }),
      (he = ({ constantIdentifier: e, replacement: t, solutionFormula: n }) =>
        /^[a-z]$/.test(e)
          ? me({ constantIdentifier: e, replacement: t, solutionFormula: n })
          : n),
      (ge = (e) => Number((Math.abs(e) < 1e-10 ? 0 : e).toFixed(3)).toString()),
      (_e = (e, t, n = y.defaultValue) => {
        let r = ce(e);
        if (!r) return null;
        let i = q(r);
        if (!i?.constantIdentifier) return r;
        let a = pe(i.rpn, i.constantIdentifier, n, t);
        return a == null
          ? r
          : he({
              constantIdentifier: i.constantIdentifier,
              replacement: ge(a),
              solutionFormula: r,
            });
      }),
      (ve = (e, t) =>
        O.flatMap((n) =>
          k.flatMap((r) => {
            let i = K(e, n, r);
            if (i == null) return [];
            let a = (C / Math.hypot(1, i)) * (t ? 0.82 : 1),
              o = i * a;
            return [
              {
                from: { x: n - a / 2, y: r - o / 2 },
                to: { x: n + a / 2, y: r + o / 2 },
                stroke: w,
                strokeWidth: t ? 0.8 : 1,
                opacity: t ? 0.42 : 0.5,
                endMarker: `arrow`,
              },
            ];
          }),
        )),
      (ye = (e, t) => {
        if (Math.abs(e) <= 2 ** -52) return [];
        let n = t / e,
          r = Math.abs(n),
          i = r <= 2 ** -52 ? S.xMax : Math.min(S.xMax, S.yMax / r),
          a = Math.max(S.xMin, -i),
          o = Math.min(S.xMax, i);
        return Array.from({ length: 73 }, (e, t) => {
          let r = t / A,
            i = a + (o - a) * r;
          return { x: i, y: n * i };
        });
      }),
      (be = (e, t, n, r) => {
        let i = K(e, t, n);
        if (i == null) return null;
        let a = K(e, t + r / 2, n + (r * i) / 2);
        if (a == null) return null;
        let o = K(e, t + r / 2, n + (r * a) / 2);
        if (o == null) return null;
        let s = K(e, t + r, n + r * o);
        if (s == null) return null;
        let c = n + (r / 6) * (i + 2 * a + 2 * o + s);
        return Number.isFinite(c)
          ? {
              maxAbsSlope: Math.max(
                Math.abs(i),
                Math.abs(a),
                Math.abs(o),
                Math.abs(s),
              ),
              nextY: c,
            }
          : null;
      }),
      (xe = (e, t, n) => {
        let r = (t.x + n.x) / 2,
          i = (t.y + n.y) / 2,
          a = t.y * n.y < 0,
          o = t.x * n.x < 0;
        return (a && K(e, r, 0) == null) || (o && K(e, 0, i) == null);
      }),
      (Se = (e, t) => {
        let n = t.y > S.yMax ? S.yMax : t.y < S.yMin ? S.yMin : null;
        if (n == null || Math.abs(t.y - e.y) <= 2 ** -52) return null;
        let r = (n - e.y) / (t.y - e.y);
        return r < 0 || r > 1 ? null : { x: e.x + (t.x - e.x) * r, y: n };
      }),
      (Z = (e, t, n) => {
        let r = (r) => {
            let i = [],
              a = t,
              o = n;
            for (; r === 1 ? a < S.xMax : a > S.xMin; ) {
              let t = L(a + j * r, S.xMin, S.xMax),
                n = be(e, a, o, t - a);
              if (
                n == null ||
                Math.abs(n.nextY) > M ||
                n.maxAbsSlope > N ||
                Math.abs(n.nextY - o) > P
              )
                break;
              let s = { x: t, y: n.nextY };
              if (xe(e, { x: a, y: o }, s)) break;
              if (s.y < S.yMin || s.y > S.yMax) {
                let e = Se({ x: a, y: o }, s);
                e && i.push(e);
                break;
              }
              (i.push(s), (a = t), (o = s.y));
            }
            return i;
          },
          i = { x: t, y: n },
          a = [...r(-1).reverse(), i],
          o = [i, ...r(1)];
        return [...(a.length > 1 ? [a] : []), ...(o.length > 1 ? [o] : [])];
      }),
      (Ce = (e, t, n) =>
        e.kind === `invalid`
          ? []
          : e.useAnalyticDyOverXSolution
            ? [ye(t, n)].filter((e) => e.length > 1)
            : Z(e.rpn, t, n)),
      (we = (e, t, n) => ({
        x: e,
        y: t,
        appearance: {
          fill: T,
          stroke: E,
          strokeWidth: 1.4,
          radius: n ? 3 : 4.5,
        },
      })),
      (Q = (e, t) =>
        e.formatNumber(Math.abs(t) < 1e-10 ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (Te = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = R(e),
          { inputSelectorProps: c, safeValue: u } = ne({
            allowed: ue,
            control: x,
            onChange: (e) =>
              i(
                R({ ...s, initialY: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: s.initialY,
            valuesVersion: n,
          }),
          d = Q(a, s.initialX),
          f = Q(a, u),
          m = `y(${d})`;
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.firstOrderOde.controlsDescription`,
            defaultMessage: `Change the initial value y at x equals {initialX} to choose a solution curve for the current differential equation.`,
            values: { initialX: d },
          }),
          children: (0, v.jsx)(p, {
            inputs: [
              {
                variable: m,
                variableFormat: `katex`,
                formatValueForInput: z,
                ariaLabel: a.formatMessage(
                  {
                    id: `learningBlock.firstOrderOde.initialValueControl`,
                    defaultMessage: `Initial value y at x equals {initialX}`,
                  },
                  { initialX: d },
                ),
                ariaValueText: a.formatMessage(
                  {
                    id: `learningBlock.firstOrderOde.initialValueControlValue`,
                    defaultMessage: `y at x equals {initialX} is {initialY}`,
                  },
                  { initialX: d, initialY: f },
                ),
                ...c,
              },
            ],
          }),
        });
      }),
      (Ee = ({ content: e, values: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = R(t),
          o = n === `thumbnail`,
          s = (0, _.useMemo)(() => G(e), [e]),
          c = Q(i, a.initialY),
          l = Q(i, a.initialX),
          u = i.formatMessage({
            id: `learningBlock.firstOrderOde.invalidEquation`,
            defaultMessage: `Enter a right-hand side using only x and y, for example dy/dx = y/x`,
          }),
          f = (0, _.useMemo)(
            () => (s.kind === `valid` ? ve(s.rpn, o) : []),
            [o, s],
          ),
          p = (0, _.useMemo)(
            () => Ce(s, a.initialX, a.initialY),
            [s, a.initialX, a.initialY],
          ),
          m = (0, _.useMemo)(
            () => _e(e, a.initialY, a.initialX),
            [e, a.initialX, a.initialY],
          ),
          h = (0, _.useMemo)(
            () =>
              p.map((e, t) => ({
                id: `initial-value-solution-${t}`,
                kind: `polyline`,
                points: e,
                stroke: T,
                strokeWidth: o ? 2.4 : 3,
              })),
            [o, p],
          ),
          ee = (0, _.useMemo)(
            () => we(a.initialX, a.initialY, o),
            [o, a.initialX, a.initialY],
          ),
          ne = i.formatMessage(
            {
              id: `learningBlock.firstOrderOde.visualizationDescription`,
              defaultMessage: `Slope field for the current differential equation on x and y axes. The blue solution curve satisfies y at x equals {initialX} is {initialY}.`,
            },
            { initialX: l, initialY: c },
          );
        return s.kind === `invalid`
          ? (0, v.jsx)(`div`, {
              className: `flex w-full items-center justify-center`,
              children: (0, v.jsx)(`div`, {
                role: `alert`,
                className: `text-token-text-secondary max-w-80 rounded-lg border border-[var(--border-subtle)] bg-[var(--constant-background)] px-4 py-3 text-center text-xs leading-snug`,
                children: u,
              }),
            })
          : (0, v.jsxs)(`div`, {
              className: `relative w-full`,
              children: [
                (0, v.jsx)(te, {
                  ...ae(n),
                  viewport: {
                    mode: `bounds`,
                    bounds: S,
                    equalScale: !0,
                    equalScaleMode: `preserve-bounds`,
                    paddingUnits: 0,
                    refreshOnDataChange: !1,
                  },
                  squarePlot: !0,
                  xAxisLabel: `x`,
                  xAxisLabelFormat: `katex`,
                  xAxisLabelPlacement: `axis`,
                  yAxisLabel: `y`,
                  yAxisLabelFormat: `katex`,
                  yAxisLabelPlacement: `axis`,
                  formatCoordinateValue: (e) => Q(i, e),
                  segments: f,
                  series: h,
                  points: [ee],
                  ariaLabel: ne,
                }),
                !o && m
                  ? (0, v.jsx)(`div`, {
                      className: `pointer-events-none absolute bottom-2 left-1/2 z-10 max-w-[calc(100%-1rem)] -translate-x-1/2 rounded-md bg-[var(--bg-primary)] px-2 py-1 text-center text-[13px] shadow-sm`,
                      "data-first-order-ode-solution": !0,
                      children: (0, v.jsx)(d, { latex: m }),
                    })
                  : null,
              ],
            });
      }));
  }))();
}
$();
export { Te as FirstOrderOdeControls, Ee as FirstOrderOdeVisualization };
//# sourceMappingURL=visualization-63d13e9327ab.js.map
