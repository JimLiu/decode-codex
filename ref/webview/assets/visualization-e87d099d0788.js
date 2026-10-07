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
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  _ as v,
  a as y,
  c as b,
  d as x,
  f as S,
  g as C,
  h as w,
  i as ee,
  l as T,
  m as E,
  n as D,
  o as O,
  p as k,
  r as A,
  s as j,
  t as M,
} from "./model-84524f724fa2.js";
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = `_controlsStack_x2cgx_1`),
      (P = `_presetButton_x2cgx_8`),
      (F = { controlsStack: N, presetButton: P }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      (L = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      w(),
      I(),
      (R = a()),
      (z = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-third)`,
      ]),
      (B = `var(--learning-block-color-fourth)`),
      (V = 1e-7),
      (H = (e, t) =>
        t === `bounded`
          ? e.formatMessage({
              id: `learningBlock.linearInequalitiesFeasibleRegion.boundedRegion`,
              defaultMessage: `Bounded feasible region`,
            })
          : t === `unbounded`
            ? e.formatMessage({
                id: `learningBlock.linearInequalitiesFeasibleRegion.unboundedRegion`,
                defaultMessage: `Unbounded feasible region`,
              })
            : e.formatMessage({
                id: `learningBlock.linearInequalitiesFeasibleRegion.noCommonSolution`,
                defaultMessage: `Empty feasible region`,
              })),
      (U = (e, t) => `${t}${e}`),
      (W = ({ values: e }) => {
        "use forget";
        let n = v(e),
          r = T(E(n));
        return (0, R.jsx)(d, {
          children: (0, R.jsx)(l, {
            children:
              r === `bounded`
                ? (0, R.jsx)(t, {
                    id: `learningBlock.linearInequalitiesFeasibleRegion.boundedCaption`,
                    defaultMessage: `The common solution set is bounded.`,
                  })
                : r === `unbounded`
                  ? (0, R.jsx)(t, {
                      id: `learningBlock.linearInequalitiesFeasibleRegion.unboundedCaption`,
                      defaultMessage: `The common solution set extends without bound.`,
                    })
                  : (0, R.jsx)(t, {
                      id: `learningBlock.linearInequalitiesFeasibleRegion.emptyCaption`,
                      defaultMessage: `The inequalities have no common solution.`,
                    }),
          }),
        });
      }),
      (G = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          s = U(a.activeInequality, `slope`),
          c = U(a.activeInequality, `intercept`),
          l = U(a.activeInequality, `relation`),
          d = o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
          f = i.formatMessage({
            id: `learningBlock.linearInequalitiesFeasibleRegion.inequalities`,
            defaultMessage: `Lines`,
          }),
          m = i.formatMessage({
            id: `learningBlock.linearInequalitiesFeasibleRegion.editBoundary`,
            defaultMessage: `Edit line`,
          }),
          h = i.formatMessage({
            id: `learningBlock.linearInequalitiesFeasibleRegion.relation`,
            defaultMessage: `Symbol`,
          }),
          g = i.formatMessage({
            id: `learningBlock.linearInequalitiesFeasibleRegion.slope`,
            defaultMessage: `Slope`,
          }),
          _ = i.formatMessage({
            id: `learningBlock.linearInequalitiesFeasibleRegion.yIntercept`,
            defaultMessage: `y-intercept`,
          }),
          x = i.formatMessage({
            id: `learningBlock.linearInequalitiesFeasibleRegion.presetSelectorAriaLabel`,
            defaultMessage: `Feasible region preset`,
          }),
          S = [
            {
              value: `bounded`,
              label: i.formatMessage({
                id: `learningBlock.linearInequalitiesFeasibleRegion.boundedExample`,
                defaultMessage: `Bounded`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.linearInequalitiesFeasibleRegion.boundedExampleAriaLabel`,
                defaultMessage: `Bounded feasible region preset`,
              }),
            },
            {
              value: `unbounded`,
              label: i.formatMessage({
                id: `learningBlock.linearInequalitiesFeasibleRegion.extendingExample`,
                defaultMessage: `Unbounded`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.linearInequalitiesFeasibleRegion.unboundedExampleAriaLabel`,
                defaultMessage: `Unbounded feasible region preset`,
              }),
            },
            {
              value: `empty`,
              label: i.formatMessage({
                id: `learningBlock.linearInequalitiesFeasibleRegion.emptyExample`,
                defaultMessage: `Empty`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.linearInequalitiesFeasibleRegion.emptyExampleAriaLabel`,
                defaultMessage: `Empty feasible region preset`,
              }),
            },
          ],
          C = Array.from({ length: a.inequalityCount }, (e, t) => ({
            value: t + 1,
            label: String(t + 1),
          })),
          w = (e) => {
            n(v({ ...a, scenario: A, ...e }), d);
          };
        return (0, R.jsx)(u, {
          screenReaderContent: (0, R.jsx)(t, {
            id: `learningBlock.linearInequalitiesFeasibleRegion.controlsDescription`,
            defaultMessage: `Choose a preset or edit one inequality. The graph shades the solutions for each inequality and highlights where all of them overlap.`,
          }),
          children: (0, R.jsxs)(`div`, {
            className: F.controlsStack,
            children: [
              (0, R.jsx)(`div`, {
                role: `radiogroup`,
                "aria-label": x,
                className: `grid min-w-0 items-stretch gap-px max-sm:pb-3`,
                style: { gridTemplateColumns: `1fr 1.25fr 1fr` },
                children: S.map((e) => {
                  let t = e.value === a.scenario;
                  return (0, R.jsx)(
                    `button`,
                    {
                      type: `button`,
                      role: `radio`,
                      "aria-checked": t,
                      "aria-label": e.ariaLabel,
                      className: `${F.presetButton} border-2 ${t ? `outline outline-1 outline-offset-1` : `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}`,
                      onClick: () => n(b(e.value, a), d),
                      children: e.label,
                    },
                    e.value,
                  );
                }),
              }),
              (0, R.jsx)(`div`, {
                children: (0, R.jsx)(p, {
                  inputs: [
                    {
                      variable: f,
                      variableFormat: `text`,
                      ...D,
                      value: a.inequalityCount,
                      options: [1, 2, 3].map((e) => ({
                        value: e,
                        label: String(e),
                      })),
                      optionLabelFormat: `text`,
                      onChange: (e) =>
                        w({
                          inequalityCount: e,
                          activeInequality: Math.min(a.activeInequality, e),
                        }),
                    },
                    {
                      variable: m,
                      variableFormat: `text`,
                      ...M,
                      max: a.inequalityCount,
                      value: a.activeInequality,
                      options: C,
                      optionLabelFormat: `text`,
                      onChange: (e) => n({ ...a, activeInequality: e }, d),
                    },
                    {
                      variable: h,
                      variableFormat: `text`,
                      ...y,
                      value: y.allowedValues.indexOf(a[l]),
                      options: [`≤`, `≥`, `<`, `>`].map((e, t) => ({
                        value: t,
                        label: e,
                      })),
                      onChange: (e) =>
                        w({
                          [l]:
                            y.allowedValues[Math.round(e)] ??
                            y.allowedValues[0],
                        }),
                    },
                  ],
                }),
              }),
              (0, R.jsx)(`div`, {
                children: (0, R.jsx)(p, {
                  inputs: [
                    {
                      variable: g,
                      variableFormat: `text`,
                      ...O,
                      value: Number(a[s]),
                      onChange: (e) => w({ [s]: e }),
                    },
                    {
                      variable: _,
                      variableFormat: `text`,
                      ...ee,
                      value: Number(a[c]),
                      onChange: (e) => w({ [c]: e }),
                    },
                  ],
                }),
              }),
            ],
          }),
        });
      }),
      (K = (e) =>
        e.map((e, t) => ({ points: k([e], j), fill: z[t], opacity: 0.08 }))),
      (q = (e) =>
        Math.abs(
          e.reduce((t, n, r) => {
            let i = e[(r + 1) % e.length];
            return t + n.x * i.y - i.x * n.y;
          }, 0),
        ) / 2),
      (J = (e) =>
        e.filter((t, n) =>
          e
            .slice(0, n)
            .every((e) => Math.abs(e.x - t.x) > V || Math.abs(e.y - t.y) > V),
        )),
      (Y = (e) => {
        if (e.length < 2) return null;
        let t = [e[0], e[1]],
          n = -1;
        for (let r = 0; r < e.length; r += 1)
          for (let i = r + 1; i < e.length; i += 1) {
            let a = e[r].x - e[i].x,
              o = e[r].y - e[i].y,
              s = a * a + o * o;
            s > n && ((t = [e[r], e[i]]), (n = s));
          }
        return t;
      }),
      (X = (e, t) => {
        if (t === `empty` || e.length === 0)
          return { hasArea: !1, points: [], segments: [] };
        if (q(e) > V) return { hasArea: !0, points: [], segments: [] };
        let n = J(e);
        if (n.length === 1)
          return {
            hasArea: !1,
            points: [
              {
                ...n[0],
                appearance: {
                  fill: B,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.5,
                  radius: 5,
                },
              },
            ],
            segments: [],
          };
        let r = Y(n);
        return {
          hasArea: !1,
          points: [],
          segments: r
            ? [
                {
                  id: `feasible-line`,
                  from: r[0],
                  to: r[1],
                  stroke: B,
                  strokeWidth: 6,
                },
              ]
            : [],
        };
      }),
      (Z = (e, t) =>
        e.flatMap((e, n) => {
          let r = S(e, j);
          return r
            ? [
                {
                  id: `boundary-${n + 1}`,
                  from: r[0],
                  to: r[1],
                  stroke: z[n],
                  strokeWidth: n + 1 === t ? 3 : 2,
                  strokeDasharray: C(e.relation) ? `6 4` : void 0,
                },
              ]
            : [];
        })),
      (Q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = v(e),
          a = (0, L.useMemo)(() => E(i), [i]),
          o = (0, L.useMemo)(() => T(a), [a]),
          s = (0, L.useMemo)(() => k(a, j), [a]),
          c = (0, L.useMemo)(() => X(s, o), [s, o]),
          l = (0, L.useMemo)(
            () => [
              ...K(a),
              ...(c.hasArea ? [{ points: s, fill: B, opacity: 0.3 }] : []),
            ],
            [s, c.hasArea, a],
          ),
          u = (0, L.useMemo)(
            () => [...c.segments, ...Z(a, i.activeInequality)],
            [c.segments, a, i.activeInequality],
          ),
          d = t === `thumbnail`,
          f = H(n, o),
          p = a.map(x).join(`; `),
          m = n.formatMessage(
            {
              id: `learningBlock.linearInequalitiesFeasibleRegion.visualizationDescription`,
              defaultMessage: `Coordinate plane for the inequalities {inequalities}. Feasible-region status: {status}.`,
            },
            { inequalities: p, status: f },
          );
        return (0, R.jsx)(h, {
          ..._(t),
          viewport: {
            mode: `bounds`,
            bounds: j,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          polygons: l,
          segments: u,
          points: c.points,
          legend: d
            ? void 0
            : z.map((e, t) => ({
                label: String(t + 1),
                stroke: e,
                strokeDasharray: a[t] && C(a[t].relation) ? `6 4` : void 0,
                active: t < a.length,
              })),
          squarePlot: !0,
          showCoordinateTooltip: !d,
          xAxisLabel: `x`,
          yAxisLabel: `y`,
          ariaLabel: m,
        });
      }));
  }))();
}
$();
export {
  W as LinearInequalitiesFeasibleRegionCaption,
  G as LinearInequalitiesFeasibleRegionControls,
  Q as LinearInequalitiesFeasibleRegionVisualization,
};
//# sourceMappingURL=visualization-e87d099d0788.js.map
