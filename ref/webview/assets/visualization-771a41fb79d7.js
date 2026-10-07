import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./linear-679e303fb101.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as ee } from "./interactive-chart-a6cd716b321f.js";
import { n as v, t as te } from "./math-block-graph-a434ba164e72.js";
import {
  a as ne,
  n as re,
  r as ie,
  t as ae,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import {
  a as y,
  c as oe,
  d as se,
  f as ce,
  i as b,
  l as x,
  n as le,
  o as ue,
  p as S,
  r as C,
  s as w,
  t as T,
  u as de,
} from "./model-b06437739c5d.js";
var E,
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
    (u(),
      c(),
      (E = t(a())),
      r(),
      h(),
      d(),
      _(),
      v(),
      ne(),
      se(),
      (D = o()),
      (O = `var(--icon-tertiary)`),
      (k = `var(--icon-accent)`),
      (A = 1e-7),
      (j = 48),
      (M = 24),
      (N = (e, t) =>
        S({
          ...e,
          integrand: t.integrand,
          lowerBound: t.lowerBound,
          upperBound: t.upperBound,
        })),
      (P = (e, t) => `M ${e.x} ${e.y} L ${t.x} ${t.y}`),
      (F = (e, t) => ({ points: [e, t] })),
      (I = (e) =>
        e.length === 0
          ? ``
          : `${e.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)} Z`),
      (L = (e) => ({ points: e, closed: !0 })),
      (R = (e, t) => {
        let n = re(t),
          r = s()
            .domain(e.xDomain)
            .range([n.padding, n.width - n.padding]),
          i = s()
            .domain(e.yDomain)
            .range([n.height - n.padding, n.padding]);
        return { mapPoint: (e) => ({ x: r(e.x), y: i(e.y) }) };
      }),
      (z = (e, t) => {
        let n = e.points.map(t);
        return e.closed ? I(n) : P(n[0], n[1]);
      }),
      (B = (e, t, n) => {
        let { mapPoint: r } = R(t, n);
        return e.filter((e) => e.points.length >= 2).map((e) => z(e, r));
      }),
      (V = (e, t, n) => {
        let r = t,
          i = n,
          a = e(r);
        for (let t = 0; t < M; t += 1) {
          let t = (r + i) / 2,
            n = e(t);
          if (Math.abs(n) <= A) return t;
          if (a * n <= 0) {
            i = t;
            continue;
          }
          ((r = t), (a = n));
        }
        return (r + i) / 2;
      }),
      (H = (e) => {
        let t = [...e].sort((e, t) => e - t);
        return t.filter((e, n) => n === 0 || Math.abs(e - t[n - 1]) > 1e-5);
      }),
      (U = (e, t, n) => {
        let r = [],
          i = t,
          a = e(i);
        for (let o = 1; o <= j; o += 1) {
          let s = t + ((n - t) * o) / j,
            c = e(s);
          (Math.abs(c) <= A
            ? r.push(s)
            : Number.isFinite(a) &&
              Number.isFinite(c) &&
              a * c < 0 &&
              r.push(V(e, i, s)),
            (i = s),
            (a = c));
        }
        return [t, ...H(r.filter((e) => e > t + 1e-5 && e < n - 1e-5)), n];
      }),
      (W = ({ approximate: e, xStart: t, xEnd: n, samples: r }) => {
        let i = U(e, t, n),
          a = [];
        for (let t = 0; t < i.length - 1; t += 1) {
          let n = i[t],
            o = i[t + 1];
          if (o - n <= 1e-5) continue;
          let s = [];
          for (let t = 0; t <= r; t += 1) {
            let i = n + ((o - n) * t) / r;
            s.push({ x: i, y: e(i) });
          }
          a.push(L([{ x: n, y: 0 }, ...s, { x: o, y: 0 }]));
        }
        return a;
      }),
      (G = (e) => {
        let [t, n] = w(e),
          r = (n - t) / e.subintervalCount;
        return Array.from({ length: e.subintervalCount + 1 }, (n, i) => {
          let a = t + i * r;
          return F({ x: a, y: 0 }, { x: a, y: b(e, a) });
        });
      }),
      (K = (e, t, n) => B(G(e), t, n)),
      (q = (e) => {
        let [t, n] = w(e),
          r = (n - t) / e.subintervalCount,
          i = [];
        for (let n = 0; n < e.subintervalCount; n += 1) {
          let a = t + n * r,
            o = a + r,
            s = b(e, a),
            c = b(e, o);
          i.push(
            ...W({
              approximate: (e) => s + ((c - s) * (e - a)) / (o - a),
              xStart: a,
              xEnd: o,
              samples: 1,
            }),
          );
        }
        return i;
      }),
      (J = (e, t, n) => B(q(e), t, n)),
      (Y = (e) => {
        let t = S(e);
        return [
          {
            id: `approximation-overlay`,
            paths: q(t),
            fill: k,
            opacity: 0.18,
            stroke: k,
            strokeWidth: 1.1,
          },
          {
            id: `partitions`,
            paths: G(t),
            stroke: O,
            strokeWidth: 1,
            opacity: 0.45,
            strokeDasharray: `4 4`,
          },
        ];
      }),
      (X = ({ values: e, graphData: t, presentationMode: n }) => {
        let r = S(e),
          i = J(r, t, n),
          a = K(r, t, n);
        return [
          {
            id: `approximation-overlay`,
            paths: i,
            fill: k,
            opacity: 0.18,
            stroke: k,
            strokeWidth: 1.1,
          },
          {
            id: `partitions`,
            paths: a,
            stroke: O,
            strokeWidth: 1,
            opacity: 0.45,
            strokeDasharray: `4 4`,
          },
          {
            id: `curve`,
            paths: t.paths,
            rpn: x(r),
            stroke: k,
            strokeWidth: 2,
            opacity: 0.95,
          },
        ];
      }),
      (Z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = S(e),
          o = C(a),
          s = r.formatMessage(
            {
              id: `learningBlock.trapezoidalRule.approximationSummaryCaption`,
              defaultMessage: `Estimate ≈ {estimate} · Actual ≈ {actual} · Error ≈ {error}`,
            },
            {
              actual: y(o.exactValue),
              error: y(o.error),
              estimate: y(o.estimate),
            },
          ),
          c = (e) => {
            t(
              (t) => S({ ...t, ...e }),
              l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, D.jsxs)(D.Fragment, {
          children: [
            (0, D.jsx)(p, {
              screenReaderContent: (0, D.jsx)(D.Fragment, {
                children: (0, D.jsx)(n, {
                  id: `learningBlock.trapezoidalRule.useTheFunctionAndSubintervalControlsTo`,
                  defaultMessage: `Edit the integrand in the formula and use the subinterval control to compare the trapezoidal estimate with the signed integral.`,
                }),
              }),
              children: (0, D.jsx)(g, {
                inputs: [
                  {
                    variable: `n`,
                    min: T.min,
                    max: T.max,
                    step: T.step,
                    value: a.subintervalCount,
                    onChange: (e) => c({ subintervalCount: e }),
                  },
                ],
              }),
            }),
            (0, D.jsx)(m, { children: (0, D.jsx)(f, { content: s }) }),
          ],
        });
      }),
      (Q = ({
        content: e,
        values: t,
        presentationMode: n,
        setContent: r,
        setValues: a,
        logEdit: o,
      }) => {
        "use forget";
        let s = i(),
          c = E.useDeferredValue(t),
          u = E.useMemo(() => le(e), [e]),
          d = E.useMemo(() => N(c, u), [u, c]),
          f = ue(d),
          p = E.useMemo(
            () => ae(x(d), void 0, { xDomain: [...de(d)] }, n),
            [n, d],
          ),
          m = E.useMemo(
            () =>
              n === `thumbnail` && p
                ? X({ values: d, graphData: p, presentationMode: n })
                : [],
            [p, n, d],
          ),
          h = E.useMemo(() => (n === `thumbnail` ? [] : Y(d)), [n, d]),
          g = E.useMemo(() => C(d), [d]);
        if (
          (E.useEffect(() => {
            ce(e) ||
              E.startTransition(() => {
                r(f, l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
              });
          }, [f, e, r]),
          E.useEffect(() => {
            let e = S(t),
              n = N(e, u);
            (e.integrand !== n.integrand ||
              e.lowerBound !== n.lowerBound ||
              e.upperBound !== n.upperBound) &&
              E.startTransition(() => {
                a((e) => N(e, u), l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
              });
          }, [u, a, t]),
          !p)
        )
          return null;
        let _ = s.formatMessage(
          {
            id: `learningBlock.trapezoidalRule.visualizationAriaLabel`,
            defaultMessage: `Graph of {functionName}. Trapezoidal estimate with {subintervalCount} subintervals. Estimate {estimate}. Exact integral {exactValue}. Error {error}.`,
          },
          {
            functionName: oe(d),
            subintervalCount: d.subintervalCount,
            estimate: y(g.estimate),
            exactValue: y(g.exactValue),
            error: y(g.error),
          },
        );
        return n === `thumbnail`
          ? (0, D.jsx)(`div`, {
              className: `h-full w-full min-w-0 overflow-hidden border-s bg-[rgba(0,0,0,0.024)] dark:bg-[rgba(255,255,255,0.04)]`,
              children: (0, D.jsx)(te, {
                ...ie(n),
                viewport: p,
                series: m,
                points: [],
                ariaLabel: _,
                showAxisLabels: !1,
                showHoverTooltip: !1,
                seriesStrokeWidthScale: 1.6,
              }),
            })
          : (0, D.jsx)(`div`, {
              className: `h-full w-full min-w-0 overflow-hidden border-s bg-[rgba(0,0,0,0.024)] dark:bg-[rgba(255,255,255,0.04)]`,
              children: (0, D.jsx)(ee, {
                viewport: { xDomain: p.xDomain, yDomain: p.yDomain },
                series: [
                  {
                    id: `curve`,
                    rpn: x(d),
                    stroke: k,
                    strokeWidth: 2,
                    opacity: 0.95,
                  },
                ],
                pathOverlays: h,
                points: [],
                ariaLabel: _,
                showHoverTooltip: !0,
                onViewportPan: () =>
                  o?.(l.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
                onViewportReset: () =>
                  o?.(l.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
              }),
            });
      }));
  }))();
}
$();
export {
  Z as IntegrationEstimationControls,
  Q as IntegrationEstimationVisualization,
};
//# sourceMappingURL=visualization-771a41fb79d7.js.map
