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
import { n as _, t as v } from "./interactive-chart-a6cd716b321f.js";
import { n as y, t as ee } from "./math-block-graph-a434ba164e72.js";
import {
  a as te,
  n as ne,
  r as re,
  t as ie,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import {
  a as b,
  c as ae,
  d as oe,
  f as se,
  i as x,
  l as S,
  n as ce,
  o as le,
  p as C,
  r as w,
  s as T,
  t as E,
  u as ue,
} from "./model-259fb49d2aba.js";
var D,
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
  de,
  K,
  fe,
  pe,
  me,
  q,
  J,
  he,
  Y,
  ge,
  X,
  _e,
  ve,
  Z,
  ye,
  be,
  xe,
  Q,
  Se,
  Ce;
function $() {
  return ($ = e(() => {
    (u(),
      c(),
      (D = t(a())),
      r(),
      h(),
      d(),
      _(),
      y(),
      te(),
      oe(),
      (O = o()),
      (k = `var(--icon-tertiary)`),
      (A = `var(--icon-accent)`),
      (j = 1e-7),
      (M = 48),
      (N = 24),
      (P = 24),
      (F = [
        { value: `riemann` },
        { value: `trapezoidal` },
        { value: `simpson` },
      ]),
      (I = (e, t) =>
        C({
          ...e,
          integrand: t.integrand,
          lowerBound: t.lowerBound,
          upperBound: t.upperBound,
        })),
      (L = [{ value: `left` }, { value: `middle` }, { value: `right` }]),
      (R = (e, t) => {
        switch (t) {
          case `riemann`:
            return e.formatMessage({
              id: `learningBlock.integrationEstimation.riemannMethodOption`,
              defaultMessage: `Riemann`,
            });
          case `trapezoidal`:
            return e.formatMessage({
              id: `learningBlock.integrationEstimation.trapezoidalMethodOption`,
              defaultMessage: `Trapezoidal`,
            });
          case `simpson`:
            return e.formatMessage({
              id: `learningBlock.integrationEstimation.simpsonMethodOption`,
              defaultMessage: `Simpson`,
            });
        }
      }),
      (z = (e, t) => {
        switch (t) {
          case `left`:
            return e.formatMessage({
              id: `learningBlock.integrationEstimation.leftRiemannVariantOption`,
              defaultMessage: `Left`,
            });
          case `middle`:
            return e.formatMessage({
              id: `learningBlock.integrationEstimation.middleRiemannVariantOption`,
              defaultMessage: `Middle`,
            });
          case `right`:
            return e.formatMessage({
              id: `learningBlock.integrationEstimation.rightRiemannVariantOption`,
              defaultMessage: `Right`,
            });
        }
      }),
      (B = (e, t) => {
        switch (t) {
          case `left`:
            return e.formatMessage({
              id: `learningBlock.integrationEstimation.leftRiemannVariantSentence`,
              defaultMessage: `left`,
            });
          case `middle`:
            return e.formatMessage({
              id: `learningBlock.integrationEstimation.middleRiemannVariantSentence`,
              defaultMessage: `middle`,
            });
          case `right`:
            return e.formatMessage({
              id: `learningBlock.integrationEstimation.rightRiemannVariantSentence`,
              defaultMessage: `right`,
            });
        }
      }),
      (V = (e, t) => `M ${e.x} ${e.y} L ${t.x} ${t.y}`),
      (H = (e, t) => ({ points: [e, t] })),
      (U = (e) =>
        e.length === 0
          ? ``
          : `${e.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)} Z`),
      (W = (e) => ({ points: e, closed: !0 })),
      (G = (e, t) => {
        let n = ne(t),
          r = s()
            .domain(e.xDomain)
            .range([n.padding, n.width - n.padding]),
          i = s()
            .domain(e.yDomain)
            .range([n.height - n.padding, n.padding]);
        return { mapPoint: (e) => ({ x: r(e.x), y: i(e.y) }) };
      }),
      (de = (e, t) => {
        let n = e.points.map(t);
        return e.closed ? U(n) : V(n[0], n[1]);
      }),
      (K = (e, t, n) => {
        let { mapPoint: r } = G(t, n);
        return e.filter((e) => e.points.length >= 2).map((e) => de(e, r));
      }),
      (fe = (e, t, n) => {
        let r = t,
          i = n,
          a = e(r);
        for (let t = 0; t < N; t += 1) {
          let t = (r + i) / 2,
            n = e(t);
          if (Math.abs(n) <= j) return t;
          if (a * n <= 0) {
            i = t;
            continue;
          }
          ((r = t), (a = n));
        }
        return (r + i) / 2;
      }),
      (pe = (e) => {
        let t = [...e].sort((e, t) => e - t);
        return t.filter((e, n) => n === 0 || Math.abs(e - t[n - 1]) > 1e-5);
      }),
      (me = (e, t, n) => {
        let r = [],
          i = t,
          a = e(i);
        for (let o = 1; o <= M; o += 1) {
          let s = t + ((n - t) * o) / M,
            c = e(s);
          (Math.abs(c) <= j
            ? r.push(s)
            : Number.isFinite(a) &&
              Number.isFinite(c) &&
              a * c < 0 &&
              r.push(fe(e, i, s)),
            (i = s),
            (a = c));
        }
        return [t, ...pe(r.filter((e) => e > t + 1e-5 && e < n - 1e-5)), n];
      }),
      (q = ({ approximate: e, xStart: t, xEnd: n, samples: r }) => {
        let i = me(e, t, n),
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
          a.push(W([{ x: n, y: 0 }, ...s, { x: o, y: 0 }]));
        }
        return a;
      }),
      (J = (e) => {
        let [t, n] = T(e),
          r = (n - t) / e.subintervalCount;
        return Array.from({ length: e.subintervalCount + 1 }, (n, i) => {
          let a = t + i * r;
          return H({ x: a, y: 0 }, { x: a, y: x(e, a) });
        });
      }),
      (he = (e, t, n) => K(J(e), t, n)),
      (Y = (e) => {
        let [t, n] = T(e),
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
            c = x(e, s);
          return W([
            { x: a, y: 0 },
            { x: a, y: c },
            { x: o, y: c },
            { x: o, y: 0 },
          ]);
        });
      }),
      (ge = (e, t, n) => K(Y(e), t, n)),
      (X = (e) => {
        let [t, n] = T(e),
          r = (n - t) / e.subintervalCount,
          i = [];
        for (let n = 0; n < e.subintervalCount; n += 1) {
          let a = t + n * r,
            o = a + r,
            s = x(e, a),
            c = x(e, o);
          i.push(
            ...q({
              approximate: (e) => s + ((c - s) * (e - a)) / (o - a),
              xStart: a,
              xEnd: o,
              samples: 1,
            }),
          );
        }
        return i;
      }),
      (_e = (e, t, n) => K(X(e), t, n)),
      (ve = (e, t, n, r) => {
        let i = x(e, t),
          a = x(e, n),
          o = x(e, r);
        return (e) =>
          (i * ((e - n) * (e - r))) / ((t - n) * (t - r)) +
          (a * ((e - t) * (e - r))) / ((n - t) * (n - r)) +
          (o * ((e - t) * (e - n))) / ((r - t) * (r - n));
      }),
      (Z = (e) => {
        let [t, n] = T(e),
          r = (n - t) / e.subintervalCount,
          i = [];
        for (let n = 0; n < e.subintervalCount; n += 2) {
          let a = t + n * r,
            o = a + r,
            s = a + 2 * r,
            c = ve(e, a, o, s);
          i.push(...q({ approximate: c, xStart: a, xEnd: s, samples: P }));
        }
        return i;
      }),
      (ye = (e, t, n) => K(Z(e), t, n)),
      (be = (e) => {
        let t = C(e),
          n =
            t.method === `riemann`
              ? Y(t)
              : t.method === `trapezoidal`
                ? X(t)
                : Z(t),
          r = J(t);
        return [
          {
            id: `approximation-overlay`,
            paths: n,
            fill: A,
            opacity: 0.18,
            stroke: A,
            strokeWidth: 1.1,
          },
          {
            id: `partitions`,
            paths: r,
            stroke: k,
            strokeWidth: 1,
            opacity: 0.45,
            strokeDasharray: `4 4`,
          },
        ];
      }),
      (xe = ({ values: e, graphData: t, presentationMode: n }) => {
        let r = C(e),
          i =
            r.method === `riemann`
              ? ge(r, t, n)
              : r.method === `trapezoidal`
                ? _e(r, t, n)
                : ye(r, t, n),
          a = he(r, t, n);
        return [
          {
            id: `approximation-overlay`,
            paths: i,
            fill: A,
            opacity: 0.18,
            stroke: A,
            strokeWidth: 1.1,
          },
          {
            id: `partitions`,
            paths: a,
            stroke: k,
            strokeWidth: 1,
            opacity: 0.45,
            strokeDasharray: `4 4`,
          },
          {
            id: `curve`,
            paths: t.paths,
            rpn: S(r),
            stroke: A,
            strokeWidth: 2,
            opacity: 0.95,
          },
        ];
      }),
      (Q = ({
        title: e,
        variable: t,
        value: n,
        options: r,
        getLabel: i = (e) => e.label ?? e.value,
        onSelect: a,
      }) => ({
        ariaLabel: e,
        variable: t,
        min: 0,
        max: r.length - 1,
        step: 1,
        value: Math.max(
          0,
          r.findIndex((e) => e.value === n),
        ),
        optionLabelFormat: r.some((e) => e.labelLatex) ? `katex` : `text`,
        options: r.map((e, t) => ({ value: t, label: e.labelLatex ?? i(e) })),
        onChange: (e) => {
          let t = r[Math.round(e)];
          t && a(t.value);
        },
      })),
      (Se = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          o = w(a),
          s = r.formatMessage(
            {
              id: `learningBlock.integrationEstimation.approximationSummaryCaption`,
              defaultMessage: `Estimate ≈ {estimate} · Actual ≈ {actual} · Error ≈ {error}`,
            },
            {
              actual: b(o.exactValue),
              error: b(o.error),
              estimate: b(o.estimate),
            },
          ),
          c = r.formatMessage({
            id: `learningBlock.integrationEstimation.methodSelectorTitle`,
            defaultMessage: `Method`,
          }),
          u = r.formatMessage({
            id: `learningBlock.integrationEstimation.riemannVariantSelectorTitle`,
            defaultMessage: `Riemann Variant`,
          }),
          d = r.formatMessage({
            id: `learningBlock.integrationEstimation.riemannVariantSelectorVisibleTitle`,
            defaultMessage: `Variant`,
          }),
          h = D.useCallback((e) => R(r, e.value), [r]),
          _ = D.useCallback((e) => z(r, e.value), [r]),
          v = a.method === `riemann`,
          y = (e) => {
            D.startTransition(() => {
              t(
                (t) => C({ ...t, ...e }),
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(p, {
              screenReaderContent: (0, O.jsx)(O.Fragment, {
                children: (0, O.jsx)(n, {
                  id: `learningBlock.integrationEstimation.useTheEditableIntegrandMethodAndSubintervalControls`,
                  defaultMessage: `Use the editable integrand, method, and subinterval controls to compare numerical estimates with the exact signed integral.`,
                }),
              }),
              children: (0, O.jsx)(g, {
                inputs: [
                  {
                    ...Q({
                      title: u,
                      variable: d,
                      value: a.riemannVariant,
                      options: L,
                      getLabel: _,
                      onSelect: (e) => y({ riemannVariant: e }),
                    }),
                    disabled: !v,
                  },
                  Q({
                    title: c,
                    variable: c,
                    value: a.method,
                    options: F,
                    getLabel: h,
                    onSelect: (e) => y({ method: e }),
                  }),
                  {
                    variable: `n`,
                    min: E.min,
                    max: E.max,
                    step: E.step,
                    value: a.subintervalCount,
                    onChange: (e) => y({ subintervalCount: e }),
                  },
                ],
              }),
            }),
            (0, O.jsx)(m, { children: (0, O.jsx)(f, { content: s }) }),
          ],
        });
      }),
      (Ce = ({
        content: e,
        values: t,
        presentationMode: n,
        setContent: r,
        setValues: a,
        logEdit: o,
      }) => {
        "use forget";
        let s = i(),
          c = D.useDeferredValue(t),
          u = D.useMemo(() => ce(e), [e]),
          d = D.useMemo(() => I(c, u), [u, c]),
          f = le(d),
          p = D.useMemo(
            () => ie(S(d), void 0, { xDomain: [...ue(d)] }, n),
            [n, d],
          ),
          m = D.useMemo(
            () =>
              n === `thumbnail` && p
                ? xe({ values: d, graphData: p, presentationMode: n })
                : [],
            [p, n, d],
          ),
          h = D.useMemo(() => (n === `thumbnail` ? [] : be(d)), [n, d]),
          g = D.useMemo(() => w(d), [d]);
        if (
          (D.useEffect(() => {
            se(e) ||
              D.startTransition(() => {
                r(f, l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
              });
          }, [f, e, r]),
          D.useEffect(() => {
            let e = C(t),
              n = I(e, u);
            (e.integrand !== n.integrand ||
              e.lowerBound !== n.lowerBound ||
              e.upperBound !== n.upperBound) &&
              D.startTransition(() => {
                a((e) => I(e, u), l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
              });
          }, [u, a, t]),
          !p)
        )
          return null;
        let _ = {
            functionName: ae(d),
            method: R(s, d.method),
            subintervalCount: d.subintervalCount,
            estimate: b(g.estimate),
            exactValue: b(g.exactValue),
            error: b(g.error),
          },
          y =
            d.method === `riemann`
              ? s.formatMessage(
                  {
                    id: `learningBlock.integrationEstimation.riemannVisualizationAriaLabel`,
                    defaultMessage: `Graph of {functionName}. {method} estimate using the {variant} variant with {subintervalCount} subintervals. Estimate {estimate}. Exact integral {exactValue}. Error {error}.`,
                  },
                  { ..._, variant: B(s, d.riemannVariant) },
                )
              : s.formatMessage(
                  {
                    id: `learningBlock.integrationEstimation.visualizationAriaLabel`,
                    defaultMessage: `Graph of {functionName}. {method} estimate with {subintervalCount} subintervals. Estimate {estimate}. Exact integral {exactValue}. Error {error}.`,
                  },
                  _,
                );
        return n === `thumbnail`
          ? (0, O.jsx)(`div`, {
              className: `h-full w-full min-w-0 overflow-hidden border-s bg-[rgba(0,0,0,0.024)] dark:bg-[rgba(255,255,255,0.04)]`,
              children: (0, O.jsx)(ee, {
                ...re(n),
                viewport: p,
                series: m,
                points: [],
                ariaLabel: y,
                showAxisLabels: !1,
                showHoverTooltip: !1,
                seriesStrokeWidthScale: 1.6,
              }),
            })
          : (0, O.jsx)(`div`, {
              className: `h-full w-full min-w-0 overflow-hidden border-s bg-[rgba(0,0,0,0.024)] dark:bg-[rgba(255,255,255,0.04)]`,
              children: (0, O.jsx)(v, {
                viewport: { xDomain: p.xDomain, yDomain: p.yDomain },
                series: [
                  {
                    id: `curve`,
                    rpn: S(d),
                    stroke: A,
                    strokeWidth: 2,
                    opacity: 0.95,
                  },
                ],
                pathOverlays: h,
                points: [],
                ariaLabel: y,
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
  Se as IntegrationEstimationControls,
  Ce as IntegrationEstimationVisualization,
};
//# sourceMappingURL=visualization-6fe158070f79.js.map
