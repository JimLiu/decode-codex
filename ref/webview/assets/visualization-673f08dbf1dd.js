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
import { n as p, t as m } from "./interactive-chart-a6cd716b321f.js";
import { n as h, t as g } from "./math-block-graph-a434ba164e72.js";
import {
  a as _,
  r as v,
  t as y,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as b, r as x } from "./tokenize-math-block-92dba400da42.js";
import { n as S, t as C } from "./type-46bd62c7daa0.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      (w = r()),
      t(),
      d(),
      s(),
      b(),
      h(),
      _(),
      p(),
      C(),
      (T = i()),
      (E = [`a`, `b`, `c`]),
      (D = {
        a: { ...S.parameters.a, step: 0.5 },
        b: { ...S.parameters.b, step: 0.5 },
        c: { ...S.parameters.c, step: 0.5 },
      }),
      (O = 1e-6),
      (k = { xDomain: [-12.5, 12.5], yDomain: [-25, 41] }),
      (A = (e) => (Math.abs(e) <= O ? 0 : e)),
      (j = (e, t) => {
        let { min: n, max: r, defaultValue: i } = D[t];
        return Number.isFinite(e)
          ? Math.round(Math.min(r, Math.max(n, e)) / D[t].step) * D[t].step
          : i;
      }),
      (M = (e) => {
        let t = Object.fromEntries(E.map((t) => [t, j(e[t], t)])),
          { a: n, b: r, c: i } = t,
          a = r * r - 4 * n * i;
        if (!Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i))
          return { vars: t, discriminant: 0, roots: [], kind: `not-quadratic` };
        if (Math.abs(n) <= O)
          return { vars: t, discriminant: a, roots: [], kind: `not-quadratic` };
        if (a < -1e-6)
          return { vars: t, discriminant: a, roots: [], kind: `negative` };
        if (Math.abs(a) <= O)
          return {
            vars: t,
            discriminant: 0,
            roots: [A(-r / (2 * n))],
            kind: `zero`,
          };
        let o = Math.sqrt(a);
        return {
          vars: t,
          discriminant: a,
          roots: [A((-r - o) / (2 * n)), A((-r + o) / (2 * n))],
          kind: `positive`,
        };
      }),
      (N = (e, t) =>
        e.formatNumber(Math.abs(t) <= O ? 0 : t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (P = ({ values: e }) => {
        let t = n(),
          r = M(e),
          { a: i } = r.vars,
          a = N(t, r.discriminant),
          o =
            r.kind === `not-quadratic`
              ? `a=${N(t, i)}`
              : r.kind === `zero`
                ? `b^2-4ac=0`
                : `b^2-4ac=${a}${r.kind === `positive` ? `>` : `<`}0`,
          s =
            r.roots.length === 0
              ? null
              : r.roots.length === 1
                ? `x=${N(t, r.roots[0])}`
                : `x_1=${N(t, r.roots[0])},\\quad x_2=${N(t, r.roots[1])}`,
          l =
            r.kind === `not-quadratic`
              ? t.formatMessage({
                  id: `learningBlock.quadraticFormula.notQuadratic`,
                  defaultMessage: `This is not a quadratic`,
                })
              : r.kind === `negative`
                ? t.formatMessage({
                    id: `learningBlock.quadraticFormula.negativeDiscriminant`,
                    defaultMessage: `Negative discriminant: no real roots`,
                  })
                : r.kind === `zero`
                  ? t.formatMessage(
                      {
                        id: `learningBlock.quadraticFormula.zeroDiscriminant`,
                        defaultMessage: `Zero discriminant: {count, plural, one {# real root} other {# real roots}}`,
                      },
                      { count: r.roots.length },
                    )
                  : t.formatMessage(
                      {
                        id: `learningBlock.quadraticFormula.positiveDiscriminant`,
                        defaultMessage: `Positive discriminant: {count, plural, one {# real root} other {# real roots}}`,
                      },
                      { count: r.roots.length },
                    );
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: o, format: `katex` }),
            s ? (0, T.jsx)(c, { content: s, format: `katex` }) : null,
            (0, T.jsx)(c, { content: l }),
          ],
        });
      }),
      (F = ({ values: e, setValues: t }) => {
        "use forget";
        let n = M(e);
        return (0, T.jsx)(l, {
          children: (0, T.jsx)(f, {
            inputs: E.map((e) => ({
              variable: e,
              min: D[e].min,
              max: D[e].max,
              step: D[e].step,
              value: n.vars[e],
              onChange: (n) => {
                t(
                  (t) => ({ ...t, [e]: n }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              },
            })),
          }),
        });
      }),
      (I = ({ values: e, presentationMode: t, logEdit: r }) => {
        "use forget";
        let i = n(),
          o = M(e),
          s = (0, w.useMemo)(() => x(`y = ax^2 + bx + c`), []),
          c = (0, w.useMemo)(
            () => (s ? y(s, o.vars, k, t) : null),
            [t, s, o.vars],
          ),
          l = (0, w.useMemo)(() => {
            if (!c) return [];
            let [e, t] = c.xDomain;
            return o.roots
              .filter((n) => n >= e && n <= t)
              .map((e) => ({ x: e, y: 0, label: N(i, e) }));
          }, [o.roots, c, i]);
        if (!c || !s) return null;
        let u =
          o.kind === `not-quadratic`
            ? i.formatMessage({
                id: `learningBlock.quadraticFormula.graphNotQuadratic`,
                defaultMessage: `Graph of a non-quadratic function because a is zero.`,
              })
            : i.formatMessage(
                {
                  id: `learningBlock.quadraticFormula.graphSummary`,
                  defaultMessage: `Graph of a quadratic with {count, plural, one {# real root} other {# real roots}}.`,
                },
                { count: o.roots.length },
              );
        return t === `thumbnail`
          ? (0, T.jsx)(g, {
              ...v(t),
              viewport: c,
              series: [{ paths: c.paths, rpn: s }],
              points: l,
              showPointLabels: !0,
              showHoverTooltip: !1,
              constants: o.vars,
              ariaLabel: u,
            })
          : (0, T.jsx)(m, {
              viewport: { xDomain: c.xDomain, yDomain: c.yDomain },
              rpn: s,
              constants: o.vars,
              points: l,
              showPointLabels: !0,
              ariaLabel: u,
              onViewportPan: () =>
                r?.(a.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
              onViewportReset: () =>
                r?.(a.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
            });
      }));
  }))();
}
L();
export {
  P as QuadraticFormulaCaption,
  F as QuadraticFormulaControls,
  I as QuadraticFormulaVisualization,
};
//# sourceMappingURL=visualization-673f08dbf1dd.js.map
