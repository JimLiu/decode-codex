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
import { n as te, t as ne } from "./math-block-graph-a434ba164e72.js";
import {
  a as re,
  n as ie,
  r as ae,
  t as oe,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import {
  a as v,
  c as se,
  d as ce,
  f as le,
  i as y,
  l as ue,
  n as de,
  o as fe,
  p as b,
  r as x,
  s as S,
  t as C,
  u as w,
} from "./model-5ebdef069f5d.js";
var T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  pe,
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
      (T = t(a())),
      r(),
      h(),
      d(),
      _(),
      te(),
      re(),
      ce(),
      (E = o()),
      (D = `var(--icon-tertiary)`),
      (O = `var(--icon-accent)`),
      (k = 1e-7),
      (A = 48),
      (j = 24),
      (M = 24),
      (N = (e, t) =>
        b({
          ...e,
          integrand: t.integrand,
          lowerBound: t.lowerBound,
          upperBound: t.upperBound,
        })),
      (P = (e, t) => `M ${e.x} ${e.y} L ${t.x} ${t.y}`),
      (pe = (e, t) => ({ points: [e, t] })),
      (F = (e) =>
        e.length === 0
          ? ``
          : `${e.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)} Z`),
      (I = (e) => ({ points: e, closed: !0 })),
      (L = (e, t) => {
        let n = ie(t),
          r = s()
            .domain(e.xDomain)
            .range([n.padding, n.width - n.padding]),
          i = s()
            .domain(e.yDomain)
            .range([n.height - n.padding, n.padding]);
        return { mapPoint: (e) => ({ x: r(e.x), y: i(e.y) }) };
      }),
      (R = (e, t) => {
        let n = e.points.map(t);
        return e.closed ? F(n) : P(n[0], n[1]);
      }),
      (z = (e, t, n) => {
        let { mapPoint: r } = L(t, n);
        return e.filter((e) => e.points.length >= 2).map((e) => R(e, r));
      }),
      (B = (e, t, n) => {
        let r = t,
          i = n,
          a = e(r);
        for (let t = 0; t < j; t += 1) {
          let t = (r + i) / 2,
            n = e(t);
          if (Math.abs(n) <= k) return t;
          if (a * n <= 0) {
            i = t;
            continue;
          }
          ((r = t), (a = n));
        }
        return (r + i) / 2;
      }),
      (V = (e) => {
        let t = [...e].sort((e, t) => e - t);
        return t.filter((e, n) => n === 0 || Math.abs(e - t[n - 1]) > 1e-5);
      }),
      (H = (e, t, n) => {
        let r = [],
          i = t,
          a = e(i);
        for (let o = 1; o <= A; o += 1) {
          let s = t + ((n - t) * o) / A,
            c = e(s);
          (Math.abs(c) <= k
            ? r.push(s)
            : Number.isFinite(a) &&
              Number.isFinite(c) &&
              a * c < 0 &&
              r.push(B(e, i, s)),
            (i = s),
            (a = c));
        }
        return [t, ...V(r.filter((e) => e > t + 1e-5 && e < n - 1e-5)), n];
      }),
      (U = ({ approximate: e, xStart: t, xEnd: n, samples: r }) => {
        let i = H(e, t, n),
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
          a.push(I([{ x: n, y: 0 }, ...s, { x: o, y: 0 }]));
        }
        return a;
      }),
      (W = (e) => {
        let [t, n] = S(e),
          r = (n - t) / e.subintervalCount;
        return Array.from({ length: e.subintervalCount + 1 }, (n, i) => {
          let a = t + i * r;
          return pe({ x: a, y: 0 }, { x: a, y: y(e, a) });
        });
      }),
      (G = (e, t, n) => z(W(e), t, n)),
      (K = (e, t, n, r) => {
        let i = y(e, t),
          a = y(e, n),
          o = y(e, r);
        return (e) =>
          (i * ((e - n) * (e - r))) / ((t - n) * (t - r)) +
          (a * ((e - t) * (e - r))) / ((n - t) * (n - r)) +
          (o * ((e - t) * (e - n))) / ((r - t) * (r - n));
      }),
      (q = (e) => {
        let [t, n] = S(e),
          r = (n - t) / e.subintervalCount,
          i = [];
        for (let n = 0; n < e.subintervalCount; n += 2) {
          let a = t + n * r,
            o = a + r,
            s = a + 2 * r,
            c = K(e, a, o, s);
          i.push(...U({ approximate: c, xStart: a, xEnd: s, samples: M }));
        }
        return i;
      }),
      (J = (e, t, n) => z(q(e), t, n)),
      (Y = (e) => {
        let t = b(e);
        return [
          {
            id: `approximation-overlay`,
            paths: q(t),
            fill: O,
            opacity: 0.18,
            stroke: O,
            strokeWidth: 1.1,
          },
          {
            id: `partitions`,
            paths: W(t),
            stroke: D,
            strokeWidth: 1,
            opacity: 0.45,
            strokeDasharray: `4 4`,
          },
        ];
      }),
      (X = ({ values: e, graphData: t, presentationMode: n }) => {
        let r = b(e),
          i = J(r, t, n),
          a = G(r, t, n);
        return [
          {
            id: `approximation-overlay`,
            paths: i,
            fill: O,
            opacity: 0.18,
            stroke: O,
            strokeWidth: 1.1,
          },
          {
            id: `partitions`,
            paths: a,
            stroke: D,
            strokeWidth: 1,
            opacity: 0.45,
            strokeDasharray: `4 4`,
          },
          {
            id: `curve`,
            paths: t.paths,
            rpn: w(r),
            stroke: O,
            strokeWidth: 2,
            opacity: 0.95,
          },
        ];
      }),
      (Z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = b(e),
          o = x(a),
          s = r.formatMessage(
            {
              id: `learningBlock.simpsonRule.approximationSummaryCaption`,
              defaultMessage: `Estimate ≈ {estimate} · Actual ≈ {actual} · Error ≈ {error}`,
            },
            {
              actual: v(o.exactValue),
              error: v(o.error),
              estimate: v(o.estimate),
            },
          ),
          c = (e) => {
            T.startTransition(() => {
              t(
                (t) => b({ ...t, ...e }),
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, E.jsxs)(E.Fragment, {
          children: [
            (0, E.jsx)(p, {
              screenReaderContent: (0, E.jsx)(E.Fragment, {
                children: (0, E.jsx)(n, {
                  id: `learningBlock.simpsonRule.useTheSubintervalControlAndEditableIntegrand`,
                  defaultMessage: `Use the editable integrand and subinterval control to compare Simpson's rule estimates with the signed integral.`,
                }),
              }),
              children: (0, E.jsx)(g, {
                inputs: [
                  {
                    variable: `n`,
                    min: C.min,
                    max: C.max,
                    step: C.step,
                    value: a.subintervalCount,
                    onChange: (e) => c({ subintervalCount: e }),
                  },
                ],
              }),
            }),
            (0, E.jsx)(m, { children: (0, E.jsx)(f, { content: s }) }),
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
          c = T.useDeferredValue(t),
          u = T.useMemo(() => de(e), [e]),
          d = T.useMemo(() => N(c, u), [u, c]),
          f = fe(d),
          p = T.useMemo(
            () => oe(w(d), void 0, { xDomain: [...se(d)] }, n),
            [n, d],
          ),
          m = T.useMemo(
            () =>
              n === `thumbnail` && p
                ? X({ values: d, graphData: p, presentationMode: n })
                : [],
            [p, n, d],
          ),
          h = T.useMemo(() => (n === `thumbnail` ? [] : Y(d)), [n, d]),
          g = T.useMemo(() => x(d), [d]);
        if (
          (T.useEffect(() => {
            le(e) ||
              T.startTransition(() => {
                r(f, l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
              });
          }, [f, e, r]),
          T.useEffect(() => {
            let e = b(t),
              n = N(e, u);
            (e.integrand !== n.integrand ||
              e.lowerBound !== n.lowerBound ||
              e.upperBound !== n.upperBound) &&
              T.startTransition(() => {
                a((e) => N(e, u), l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
              });
          }, [u, a, t]),
          !p)
        )
          return null;
        let _ = s.formatMessage(
          {
            id: `learningBlock.simpsonRule.visualizationAriaLabel`,
            defaultMessage: `Graph of {functionName}. Simpson estimate with {subintervalCount} subintervals. Estimate {estimate}. Exact integral {exactValue}. Error {error}.`,
          },
          {
            functionName: ue(d),
            subintervalCount: d.subintervalCount,
            estimate: v(g.estimate),
            exactValue: v(g.exactValue),
            error: v(g.error),
          },
        );
        return n === `thumbnail`
          ? (0, E.jsx)(`div`, {
              className: `h-full w-full min-w-0 overflow-hidden border-s bg-[rgba(0,0,0,0.024)] dark:bg-[rgba(255,255,255,0.04)]`,
              children: (0, E.jsx)(ne, {
                ...ae(n),
                viewport: p,
                series: m,
                points: [],
                ariaLabel: _,
                showAxisLabels: !1,
                showHoverTooltip: !1,
                seriesStrokeWidthScale: 1.6,
              }),
            })
          : (0, E.jsx)(`div`, {
              className: `h-full w-full min-w-0 overflow-hidden border-s bg-[rgba(0,0,0,0.024)] dark:bg-[rgba(255,255,255,0.04)]`,
              children: (0, E.jsx)(ee, {
                viewport: { xDomain: p.xDomain, yDomain: p.yDomain },
                series: [
                  {
                    id: `curve`,
                    rpn: w(d),
                    stroke: O,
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
export { Z as SimpsonRuleControls, Q as SimpsonRuleVisualization };
//# sourceMappingURL=visualization-853ef988dbfe.js.map
