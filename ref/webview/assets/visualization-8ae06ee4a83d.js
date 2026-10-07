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
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as ee } from "./interactive-chart-a6cd716b321f.js";
import { n as y, t as b } from "./math-block-graph-a434ba164e72.js";
import {
  a as x,
  n as S,
  r as te,
  t as ne,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import {
  a as C,
  c as re,
  d as ie,
  f as ae,
  i as w,
  l as T,
  n as oe,
  o as se,
  p as E,
  r as D,
  s as O,
  t as ce,
  u as le,
} from "./model-454c9769a9bd.js";
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (u(),
      c(),
      (k = t(a())),
      r(),
      g(),
      d(),
      v(),
      y(),
      x(),
      ie(),
      (A = o()),
      (j = `var(--icon-tertiary)`),
      (M = `var(--icon-accent)`),
      (N = (e, t) =>
        E({
          ...e,
          integrand: t.integrand,
          lowerBound: t.lowerBound,
          upperBound: t.upperBound,
        })),
      (P = [
        { value: 0, riemannVariant: `left` },
        { value: 1, riemannVariant: `middle` },
        { value: 2, riemannVariant: `right` },
      ]),
      (F = (e, t) => {
        switch (t) {
          case `left`:
            return e.formatMessage({
              id: `learningBlock.riemannSum.leftRiemannVariantOption`,
              defaultMessage: `Left`,
            });
          case `middle`:
            return e.formatMessage({
              id: `learningBlock.riemannSum.middleRiemannVariantOption`,
              defaultMessage: `Middle`,
            });
          case `right`:
            return e.formatMessage({
              id: `learningBlock.riemannSum.rightRiemannVariantOption`,
              defaultMessage: `Right`,
            });
        }
      }),
      (I = (e, t) => {
        switch (t) {
          case `left`:
            return e.formatMessage({
              id: `learningBlock.riemannSum.leftRiemannVariantSentence`,
              defaultMessage: `left`,
            });
          case `middle`:
            return e.formatMessage({
              id: `learningBlock.riemannSum.middleRiemannVariantSentence`,
              defaultMessage: `middle`,
            });
          case `right`:
            return e.formatMessage({
              id: `learningBlock.riemannSum.rightRiemannVariantSentence`,
              defaultMessage: `right`,
            });
        }
      }),
      (L = { min: 0, max: P.length - 1, step: 1 }),
      (R = (e, t) => `M ${e.x} ${e.y} L ${t.x} ${t.y}`),
      (z = (e, t) => ({ points: [e, t] })),
      (B = (e) =>
        e.length === 0
          ? ``
          : `${e.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)} Z`),
      (V = (e) => ({ points: e, closed: !0 })),
      (H = (e, t) => {
        let n = S(t),
          r = s()
            .domain(e.xDomain)
            .range([n.padding, n.width - n.padding]),
          i = s()
            .domain(e.yDomain)
            .range([n.height - n.padding, n.padding]);
        return { mapPoint: (e) => ({ x: r(e.x), y: i(e.y) }) };
      }),
      (U = (e, t) => {
        let n = e.points.map(t);
        return e.closed ? B(n) : R(n[0], n[1]);
      }),
      (W = (e, t, n) => {
        let { mapPoint: r } = H(t, n);
        return e.filter((e) => e.points.length >= 2).map((e) => U(e, r));
      }),
      (G = (e) => {
        let [t, n] = O(e),
          r = (n - t) / e.subintervalCount;
        return Array.from({ length: e.subintervalCount + 1 }, (n, i) => {
          let a = t + i * r;
          return z({ x: a, y: 0 }, { x: a, y: w(e, a) });
        });
      }),
      (K = (e, t, n) => W(G(e), t, n)),
      (q = (e) => {
        let [t, n] = O(e),
          r = (n - t) / e.subintervalCount;
        return Array.from({ length: e.subintervalCount }, (n, i) => {
          let a = t + i * r,
            o = a + r,
            s =
              e.riemannVariant === `left`
                ? a
                : e.riemannVariant === `right`
                  ? o
                  : a + r / 2,
            c = w(e, s);
          return V([
            { x: a, y: 0 },
            { x: a, y: c },
            { x: o, y: c },
            { x: o, y: 0 },
          ]);
        });
      }),
      (J = (e, t, n) => W(q(e), t, n)),
      (Y = (e) => {
        let t = E(e);
        return [
          {
            id: `approximation-overlay`,
            paths: q(t),
            fill: M,
            opacity: 0.18,
            stroke: M,
            strokeWidth: 1.1,
          },
          {
            id: `partitions`,
            paths: G(t),
            stroke: j,
            strokeWidth: 1,
            opacity: 0.45,
            strokeDasharray: `4 4`,
          },
        ];
      }),
      (X = ({ values: e, graphData: t, presentationMode: n }) => {
        let r = E(e),
          i = J(r, t, n),
          a = K(r, t, n);
        return [
          {
            id: `approximation-overlay`,
            paths: i,
            fill: M,
            opacity: 0.18,
            stroke: M,
            strokeWidth: 1.1,
          },
          {
            id: `partitions`,
            paths: a,
            stroke: j,
            strokeWidth: 1,
            opacity: 0.45,
            strokeDasharray: `4 4`,
          },
          {
            id: `curve`,
            paths: t.paths,
            rpn: T(r),
            stroke: M,
            strokeWidth: 2,
            opacity: 0.95,
          },
        ];
      }),
      (Z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = E(e),
          o = D(a),
          s = r.formatMessage(
            {
              id: `learningBlock.riemannSum.approximationSummaryCaption`,
              defaultMessage: `Estimate ≈ {estimate} · Actual ≈ {actual} · Error ≈ {error}`,
            },
            {
              actual: C(o.exactValue),
              error: C(o.error),
              estimate: C(o.estimate),
            },
          ),
          c = r.formatMessage({
            id: `learningBlock.riemannSum.sampleSelectorLabel`,
            defaultMessage: `Sample`,
          }),
          l = P.map((e) => ({ ...e, label: F(r, e.riemannVariant) })),
          u = (e, n) => {
            t(typeof e == `function` ? (t) => E(e(t)) : E(e), n);
          },
          d = P.find((e) => e.riemannVariant === a.riemannVariant)?.value ?? 1,
          g = (0, A.jsx)(_, {
            inputs: [
              h(`riemannVariant`, L, a, u, {
                variable: c,
                value: d,
                mapValue: (e) => l[e].riemannVariant,
                options: l,
              }),
              h(`subintervalCount`, ce, a, u, { variable: `n` }),
            ],
          });
        return (0, A.jsxs)(A.Fragment, {
          children: [
            (0, A.jsx)(p, {
              screenReaderContent: (0, A.jsx)(n, {
                id: `learningBlock.riemannSum.useTheRiemannVariantAndSubintervalControls`,
                defaultMessage: `Use the Riemann variant and subinterval controls to compare numerical estimates with the signed integral.`,
              }),
              children: g,
            }),
            (0, A.jsx)(m, { children: (0, A.jsx)(f, { content: s }) }),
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
          c = k.useDeferredValue(t),
          u = k.useMemo(() => oe(e), [e]),
          d = k.useMemo(() => N(c, u), [u, c]),
          f = se(d),
          p = k.useMemo(
            () => ne(T(d), void 0, { xDomain: [...le(d)] }, n),
            [n, d],
          ),
          m = k.useMemo(
            () =>
              n === `thumbnail` && p
                ? X({ values: d, graphData: p, presentationMode: n })
                : [],
            [p, n, d],
          ),
          h = k.useMemo(() => (n === `thumbnail` ? [] : Y(d)), [n, d]),
          g = k.useMemo(() => D(d), [d]),
          _ = s.formatMessage({
            id: `learningBlock.riemannSum.riemannEstimateAriaLabel`,
            defaultMessage: `Riemann estimate`,
          });
        if (
          (k.useEffect(() => {
            ae(e) ||
              k.startTransition(() => {
                r(f, l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
              });
          }, [f, e, r]),
          k.useEffect(() => {
            let e = E(t),
              n = N(e, u);
            (e.integrand !== n.integrand ||
              e.lowerBound !== n.lowerBound ||
              e.upperBound !== n.upperBound) &&
              k.startTransition(() => {
                a((e) => N(e, u), l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
              });
          }, [u, a, t]),
          !p)
        )
          return null;
        let v = s.formatMessage(
          {
            id: `learningBlock.riemannSum.visualizationAriaLabel`,
            defaultMessage: `Graph of {functionName}. {estimateType} using the {variant} variant with {subintervalCount} subintervals. Estimate {estimate}. Exact integral {exactValue}. Error {error}.`,
          },
          {
            functionName: re(d),
            estimateType: _,
            variant: I(s, d.riemannVariant),
            subintervalCount: d.subintervalCount,
            estimate: C(g.estimate),
            exactValue: C(g.exactValue),
            error: C(g.error),
          },
        );
        return n === `thumbnail`
          ? (0, A.jsx)(`div`, {
              className: `h-full w-full min-w-0 overflow-hidden border-s bg-[rgba(0,0,0,0.024)] dark:bg-[rgba(255,255,255,0.04)]`,
              children: (0, A.jsx)(b, {
                ...te(n),
                viewport: p,
                series: m,
                points: [],
                ariaLabel: v,
                showAxisLabels: !1,
                showHoverTooltip: !1,
                seriesStrokeWidthScale: 1.6,
              }),
            })
          : (0, A.jsx)(`div`, {
              className: `h-full w-full min-w-0 overflow-hidden border-s bg-[rgba(0,0,0,0.024)] dark:bg-[rgba(255,255,255,0.04)]`,
              children: (0, A.jsx)(ee, {
                viewport: { xDomain: p.xDomain, yDomain: p.yDomain },
                series: [
                  {
                    id: `curve`,
                    rpn: T(d),
                    stroke: M,
                    strokeWidth: 2,
                    opacity: 0.95,
                  },
                ],
                pathOverlays: h,
                points: [],
                ariaLabel: v,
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
//# sourceMappingURL=visualization-8ae06ee4a83d.js.map
