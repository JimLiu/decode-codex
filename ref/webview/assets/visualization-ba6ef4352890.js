import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as ee } from "./learning-block-stroke-9948196f3e51.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as y,
  i as b,
  n as x,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as te,
  t as ne,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as re, t as ie } from "./escape-latex-text-77b4ee5f398b.js";
import { n as ae, t as oe } from "./math-block-drag-point-7840c60eb654.js";
import { n as se, r as S } from "./tokenize-math-block-92dba400da42.js";
import { n as C, t as ce } from "./null-throws-c7a886463bcb.js";
import { n as w, t as le } from "./type-9e1fda92abdc.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, ue;
function B() {
  return (B = e(() => {
    (x(),
      le(),
      (T = w.parameters.a),
      (E = w.parameters.b),
      (D = w.parameters.c),
      (O = 1e-7),
      (k = (e) => (Math.abs(e) < 1e-10 ? 0 : e)),
      (A = (e, t = 2) => {
        let n = k(e),
          r = Math.abs(n);
        return r !== 0 && (r >= 1e4 || r < 0.01)
          ? n.toExponential(2).replace(/\.?0+e/, `e`)
          : n.toFixed(t).replace(/\.?0+$/, ``);
      }),
      (j = (e, t = 2) => {
        let n = A(e, t),
          r = n.match(/^(-?[\d.]+)e([+-]?\d+)$/);
        return r ? `${r[1]}\\times 10^{${Number(r[2])}}` : n;
      }),
      (M = (e) => ({ a: b(e.a, T), b: b(e.b, E), c: b(e.c, D) })),
      (N = (e) => {
        let { a: t, b: n, c: r } = M(e),
          i = n * n - 4 * t * r,
          a = Math.max(1, Math.abs(n * n), Math.abs(4 * t * r)),
          o = O * a;
        if (Math.abs(i) <= o)
          return { kind: `repeated-real`, root: k(-n / (2 * t)) };
        if (i > 0) {
          let e = Math.sqrt(i),
            a = -0.5 * (n + (n < 0 ? -e : e)),
            o = [a / t, r / a].sort((e, t) => e - t);
          return { kind: `distinct-real`, roots: [k(o[0]), k(o[1])] };
        }
        return {
          kind: `complex`,
          alpha: k(-n / (2 * t)),
          beta: Math.sqrt(-i) / (2 * t),
        };
      }),
      (P = (e, t) => {
        let n = b(e, T);
        if (t.kind === `distinct-real`) {
          let [e, r] = t.roots;
          return M({ a: n, b: -n * (e + r), c: n * e * r });
        }
        return t.kind === `repeated-real`
          ? M({ a: n, b: -2 * n * t.root, c: n * t.root * t.root })
          : M({
              a: n,
              b: -2 * n * t.alpha,
              c: n * (t.alpha * t.alpha + t.beta * t.beta),
            });
      }),
      (F = (e, t) => {
        if (e.kind === `distinct-real`) {
          let [n, r] = e.roots,
            i = n - r;
          return (-r * Math.exp(n * t) + n * Math.exp(r * t)) / i;
        }
        return e.kind === `repeated-real`
          ? (1 - e.root * t) * Math.exp(e.root * t)
          : Math.exp(e.alpha * t) *
              (Math.cos(e.beta * t) -
                (e.alpha / e.beta) * Math.sin(e.beta * t));
      }),
      (I = (e) => {
        let t =
            e.kind === `distinct-real`
              ? e.roots
              : e.kind === `repeated-real`
                ? [e.root]
                : [e.alpha],
          n = t.filter((e) => e > 0.05),
          r = t.filter((e) => e < -0.05).map(Math.abs),
          i =
            n.length > 0
              ? 3 / Math.max(...n)
              : r.length > 0
                ? 5 / Math.min(...r)
                : 8,
          a =
            e.kind === `complex` && e.beta > 0.05 ? (Math.PI * 6) / e.beta : 8,
          o = Math.max(2 ** -52, Math.min(8, i, a)),
          s = 1;
        for (let t = 0; t <= 160; t += 1) {
          let n = (o * t) / 160,
            r = F(e, n);
          Number.isFinite(r) && (s = Math.max(s, Math.min(Math.abs(r), 20)));
        }
        let c = Math.min(20, Math.max(1.4, s * 1.16));
        return { tMax: o, yDomain: [-c, c] };
      }),
      (L = (e) => {
        let t =
            e.kind === `distinct-real`
              ? e.roots.map((e) => ({ x: e, y: 0 }))
              : e.kind === `repeated-real`
                ? [{ x: e.root, y: 0 }]
                : [
                    { x: e.alpha, y: e.beta },
                    { x: e.alpha, y: -e.beta },
                  ],
          n = Math.max(0, ...t.flatMap((e) => [Math.abs(e.x), Math.abs(e.y)])),
          r = Math.max(4, n * 1.18),
          i = 10 ** Math.floor(Math.log10(r));
        return Math.ceil(r / i) * i;
      }),
      (R = (e) => {
        if (e.kind === `distinct-real`) {
          let [t, n] = e.roots;
          return { p: -n / (t - n), q: t / (t - n), u: t, v: n };
        }
        return e.kind === `repeated-real`
          ? { r: e.root }
          : { alpha: e.alpha, beta: e.beta };
      }),
      (z = (e, t = j) => {
        let { a: n, b: r, c: i } = M(e);
        return `${Math.abs(n - 1) < 1e-10 ? `r^2` : `${t(n)}r^2`}${Math.abs(r) < 1e-10 ? `` : `${r < 0 ? `-` : `+`}${Math.abs(Math.abs(r) - 1) < 1e-10 ? `` : t(Math.abs(r))}r`}${Math.abs(i) < 1e-10 ? `` : `${i < 0 ? `-` : `+`}${t(Math.abs(i))}`}=0`;
      }),
      (ue = (e, t = j) =>
        e.kind === `distinct-real`
          ? `r_1=${t(e.roots[0])},\\;r_2=${t(e.roots[1])}`
          : e.kind === `repeated-real`
            ? `r_1=r_2=${t(e.root)}`
            : `r=${t(e.alpha)}\\pm ${t(e.beta)}i`));
  }))();
}
var V, H, U, W, G, K, q, J, Y, X, Z, de, Q, fe, pe, me, he, ge;
function $() {
  return ($ = e(() => {
    (re(),
      l(),
      a(),
      (V = o()),
      r(),
      x(),
      m(),
      u(),
      se(),
      _(),
      te(),
      ae(),
      ce(),
      g(),
      B(),
      (H = s()),
      (U = { baseMin: 0.5, baseMax: 3, step: 0.1 }),
      (W = { baseMin: -10, baseMax: 10, step: 0.25 }),
      (G = { baseMin: -10, baseMax: 15, step: 0.25 }),
      (K = C(S(`y = p*exp(u*x) + q*exp(v*x)`))),
      (q = C(S(`y = (1-r*x)*exp(r*x)`))),
      (J = C(S(`y = exp(alpha*x)*(cos(beta*x)-(alpha/beta)*sin(beta*x))`))),
      (Y = 0.1),
      (X = 0.12),
      (Z = `var(--learning-block-color-primary)`),
      (de = `var(--learning-block-color-companion)`),
      (Q = (e) => Number((Math.round(e / Y) * Y).toFixed(6))),
      (fe = (e) =>
        e.kind === `distinct-real`
          ? e.roots.map((e) => ({ x: e, y: 0 }))
          : e.kind === `repeated-real`
            ? [{ x: e.root, y: 0 }]
            : [
                { x: e.alpha, y: e.beta },
                { x: e.alpha, y: -e.beta },
              ]),
      (pe = (e) =>
        e.kind === `distinct-real` ? K : e.kind === `repeated-real` ? q : J),
      (me = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = (e) => {
            let n = Math.abs(e);
            if (n !== 0 && (n >= 1e4 || n < 0.01)) {
              let [n, r] = e.toExponential(2).split(`e`);
              return (
                ie(t.formatNumber(Number(n), { maximumFractionDigits: 2 })) +
                `\\times 10^{` +
                Number(r) +
                `}`
              );
            }
            return ie(
              t.formatNumber(e, { maximumFractionDigits: 2, useGrouping: !1 }),
            );
          },
          r = M(e),
          a = N(r);
        return (0, H.jsx)(p, {
          children: (0, H.jsx)(d, {
            content: `${z(r, n)}\\;\\Longrightarrow\\;${ue(a, n)}`,
            format: `katex`,
          }),
        });
      }),
      (he = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let a = M(e),
          o = i(),
          s = (e) => (t) => {
            (0, V.startTransition)(() => {
              r(
                (n) => M({ ...n, [e]: t }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          { inputSelectorProps: l } = y({
            allowed: T,
            control: U,
            onChange: s(`a`),
            value: a.a,
            valuesVersion: t,
          }),
          { inputSelectorProps: u } = y({
            allowed: E,
            control: W,
            onChange: s(`b`),
            value: a.b,
            valuesVersion: t,
          }),
          { inputSelectorProps: d } = y({
            allowed: D,
            control: G,
            onChange: s(`c`),
            value: a.c,
            valuesVersion: t,
          });
        return (0, H.jsx)(f, {
          screenReaderContent: (0, H.jsx)(n, {
            id: `learningBlock.homogeneousOdeRoots.controlsDescription`,
            defaultMessage: `Adjust {a}, {b}, and {c} in the second-order homogeneous differential equation. You can also drag roots in the complex plane. Nonreal roots move as a conjugate pair because the coefficients are real.`,
            values: { a: `a`, b: `b`, c: `c` },
          }),
          children: (0, H.jsx)(`div`, {
            "data-ode-controls": !0,
            className: `flex min-w-0 flex-col`,
            children: (0, H.jsx)(h, {
              inputs: [
                {
                  variable: `a`,
                  variableFormat: `katex`,
                  ariaLabel: o.formatMessage(
                    {
                      id: `learningBlock.homogeneousOdeRoots.aCoefficient`,
                      defaultMessage: `Coefficient {coefficient} for {dependentVariable} double prime`,
                    },
                    { coefficient: `a`, dependentVariable: `y` },
                  ),
                  ...l,
                },
                {
                  variable: `b`,
                  variableFormat: `katex`,
                  ariaLabel: o.formatMessage(
                    {
                      id: `learningBlock.homogeneousOdeRoots.bCoefficient`,
                      defaultMessage: `Coefficient {coefficient} for {dependentVariable} prime`,
                    },
                    { coefficient: `b`, dependentVariable: `y` },
                  ),
                  ...u,
                },
                {
                  variable: `c`,
                  variableFormat: `katex`,
                  ariaLabel: o.formatMessage(
                    {
                      id: `learningBlock.homogeneousOdeRoots.cCoefficient`,
                      defaultMessage: `Coefficient {coefficient} for {dependentVariable}`,
                    },
                    { coefficient: `c`, dependentVariable: `y` },
                  ),
                  ...d,
                },
              ],
            }),
          }),
        });
      }),
      (ge = ({ values: e, setValues: r, presentationMode: a }) => {
        "use forget";
        let o = i(),
          s = a === `thumbnail`,
          c = M(e),
          l = N(c),
          u = (e) => {
            let t = Math.abs(e) < 1e-10 ? 0 : e,
              n = Math.abs(t);
            return o.formatNumber(t, {
              maximumFractionDigits: 2,
              maximumSignificantDigits:
                n !== 0 && (n >= 1e4 || n < 0.01) ? 3 : void 0,
              notation:
                n !== 0 && (n >= 1e4 || n < 0.01) ? `scientific` : `standard`,
              useGrouping: !1,
            });
          },
          d = L(l),
          f = I(l),
          p = pe(l),
          m = (0, V.useMemo)(() => R(l), [l]),
          h = ne(a),
          g = oe(r, (e, t, n) => {
            let r = Q(Math.min(d, Math.max(-d, n.x))),
              i = Q(Math.min(d, Math.max(-d, n.y))),
              a;
            if (l.kind === `complex`) {
              let e = Math.abs(i);
              a =
                e <= X
                  ? { kind: `repeated-real`, root: r }
                  : { kind: `complex`, alpha: r, beta: e };
            } else if (l.kind === `repeated-real`) {
              let e = Math.abs(i);
              a =
                e <= X
                  ? { kind: `repeated-real`, root: r }
                  : { kind: `complex`, alpha: r, beta: e };
            } else {
              let t = [...l.roots];
              ((t[e] = r),
                t.sort((e, t) => e - t),
                (a =
                  Math.abs(t[1] - t[0]) <= X
                    ? { kind: `repeated-real`, root: (t[0] + t[1]) / 2 }
                    : { kind: `distinct-real`, roots: t }));
            }
            return P(c.a, a);
          }),
          _ = fe(l).map((e, t) => ({
            ...e,
            draggable: !s,
            variableName:
              l.kind === `repeated-real` ? `r₁ = r₂` : t === 0 ? `r₁` : `r₂`,
            label:
              l.kind === `complex`
                ? `${u(e.x)}${e.y < 0 ? ` - ` : ` + `}${u(Math.abs(e.y))}i`
                : u(e.x),
            labelPosition:
              l.kind === `complex`
                ? e.y > 0
                  ? `left`
                  : `below`
                : t === 0
                  ? `above`
                  : `below`,
            labelStyle: s ? void 0 : `interactive_pill`,
            appearance: {
              fill: Z,
              stroke: `var(--bg-primary)`,
              strokeWidth: 1.5,
              radius: s ? 3.5 : 4.5,
            },
          })),
          y =
            l.kind === `complex`
              ? [
                  {
                    from: { x: l.alpha, y: -l.beta },
                    to: { x: l.alpha, y: l.beta },
                    kind: `guide`,
                    stroke: de,
                    strokeWidth: 1.4,
                    strokeDasharray: `4 3`,
                    opacity: 0.75,
                  },
                ]
              : [],
          b = o.formatMessage(
            {
              id: `learningBlock.homogeneousOdeRoots.rootPlaneDescription`,
              defaultMessage: `Characteristic roots for a equals {a}, b equals {b}, and c equals {c}. {roots}.`,
            },
            {
              a: u(c.a),
              b: u(c.b),
              c: u(c.c),
              roots:
                l.kind === `distinct-real`
                  ? o.formatMessage(
                      {
                        id: `learningBlock.homogeneousOdeRoots.distinctRealRootsDescription`,
                        defaultMessage: `The roots are {firstRoot} and {secondRoot}`,
                      },
                      { firstRoot: u(l.roots[0]), secondRoot: u(l.roots[1]) },
                    )
                  : l.kind === `repeated-real`
                    ? o.formatMessage(
                        {
                          id: `learningBlock.homogeneousOdeRoots.repeatedRootDescription`,
                          defaultMessage: `There is a repeated root at {root}`,
                        },
                        { root: u(l.root) },
                      )
                    : o.formatMessage(
                        {
                          id: `learningBlock.homogeneousOdeRoots.complexRootsDescription`,
                          defaultMessage: `The roots are {realPart} plus or minus {imaginaryPart} i`,
                        },
                        { realPart: u(l.alpha), imaginaryPart: u(l.beta) },
                      ),
            },
          ),
          x = o.formatMessage(
            {
              id: `learningBlock.homogeneousOdeRoots.responseGraphDescription`,
              defaultMessage: `Representative solution for the current characteristic roots, using {firstCondition} and {secondCondition}.`,
            },
            { firstCondition: `y(0) = 1`, secondCondition: `y′(0) = 0` },
          );
        return (0, H.jsxs)(`div`, {
          className: t(
            `grid w-full min-w-0 items-stretch`,
            s ? `h-full grid-cols-2 gap-1` : `grid-rows-[auto_20px_auto]`,
          ),
          children: [
            (0, H.jsxs)(`section`, {
              "data-ode-stage": `roots`,
              className: `flex min-h-0 min-w-0 flex-col overflow-hidden`,
              children: [
                s
                  ? null
                  : (0, H.jsx)(`div`, {
                      "data-ode-stage-title": !0,
                      className: `text-token-text-secondary flex h-4 w-full shrink-0 items-center justify-center overflow-hidden text-center text-xs whitespace-nowrap`,
                      children: (0, H.jsx)(`span`, {
                        "data-ode-stage-title-text": !0,
                        children: (0, H.jsx)(n, {
                          id: `learningBlock.homogeneousOdeRoots.characteristicRootsTitle`,
                          defaultMessage: `1. Drag the roots`,
                        }),
                      }),
                    }),
                (0, H.jsx)(`div`, {
                  className: `min-h-0 flex-1`,
                  children: (0, H.jsx)(v, {
                    ...h,
                    canvasSize: s
                      ? void 0
                      : { width: 360, height: 155, padding: 0 },
                    viewport: {
                      mode: `bounds`,
                      bounds: { xMin: -d, xMax: d, yMin: -d, yMax: d },
                      equalScale: !0,
                      equalScaleMode: `preserve-bounds`,
                      paddingUnits: 0.25,
                      refreshOnDataChange: !0,
                    },
                    xAxisLabel: s ? void 0 : `Re`,
                    yAxisLabel: s ? void 0 : `Im`,
                    axisLabelPlacement: `axis`,
                    squarePlot: !0,
                    showCoordinateTooltip: !1,
                    formatCoordinateValue: u,
                    points: _,
                    segments: y,
                    onDragPoint: s ? void 0 : g,
                    ariaLabel: b,
                  }),
                }),
              ],
            }),
            s
              ? null
              : (0, H.jsx)(`div`, {
                  "data-ode-flow-connector": !0,
                  className: `flex h-5 w-full items-center justify-center`,
                  "aria-hidden": !0,
                  children: (0, H.jsx)(`svg`, {
                    "data-ode-flow-arrow": !0,
                    width: `16`,
                    height: `24`,
                    viewBox: `0 0 16 24`,
                    className: `overflow-visible`,
                    children: (0, H.jsx)(ee, {
                      "data-ode-flow-arrow-stroke": !0,
                      from: { x: 8, y: 3 },
                      to: { x: 8, y: 21 },
                      variant: `roundedArrowAccent`,
                      color: Z,
                    }),
                  }),
                }),
            (0, H.jsxs)(`section`, {
              "data-ode-stage": `response`,
              className: `flex min-h-0 min-w-0 flex-col overflow-hidden`,
              children: [
                s
                  ? null
                  : (0, H.jsx)(`div`, {
                      "data-ode-stage-title": !0,
                      className: `text-token-text-secondary flex h-4 w-full shrink-0 items-center justify-center overflow-hidden text-center text-xs whitespace-nowrap`,
                      children: (0, H.jsx)(`span`, {
                        "data-ode-stage-title-text": !0,
                        children: (0, H.jsx)(n, {
                          id: `learningBlock.homogeneousOdeRoots.responseTitle`,
                          defaultMessage: `2. Solution for {firstCondition}, {secondCondition}`,
                          values: {
                            firstCondition: `y(0) = 1`,
                            secondCondition: `y′(0) = 0`,
                          },
                        }),
                      }),
                    }),
                (0, H.jsx)(`div`, {
                  className: `min-h-0 flex-1`,
                  children: (0, H.jsx)(v, {
                    ...h,
                    canvasSize: s
                      ? void 0
                      : { width: 360, height: 155, padding: 0 },
                    viewport: {
                      mode: `bounds`,
                      bounds: {
                        xMin: 0,
                        xMax: f.tMax,
                        yMin: f.yDomain[0],
                        yMax: f.yDomain[1],
                      },
                      equalScale: !1,
                      paddingUnits: 0,
                      refreshOnDataChange: !0,
                    },
                    xAxisLabel: s ? void 0 : `t`,
                    yAxisLabel: s ? void 0 : `y(t)`,
                    xAxisLabelPlacement: `axis`,
                    yAxisLabelPlacement: `axis`,
                    formatCoordinateValue: u,
                    series: [
                      {
                        id: `representative-solution`,
                        stroke: Z,
                        strokeWidth: 2.4,
                        kind: `sampled-function`,
                        rpn: p,
                        constants: m,
                      },
                    ],
                    points: [
                      {
                        x: 0,
                        y: 1,
                        appearance: {
                          fill: Z,
                          stroke: `var(--bg-primary)`,
                          strokeWidth: 1.25,
                          radius: s ? 2.5 : 3.5,
                        },
                      },
                    ],
                    ariaLabel: x,
                  }),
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
  me as HomogeneousOdeRootsCaption,
  he as HomogeneousOdeRootsControls,
  ge as HomogeneousOdeRootsVisualization,
};
//# sourceMappingURL=visualization-ba6ef4352890.js.map
