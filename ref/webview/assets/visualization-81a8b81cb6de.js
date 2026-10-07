import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { i as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { o as h, r as g } from "./input-selector-0899bf1ff342.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { a as y, t as b } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as x, t as S } from "./learning-block-path-6cee608f096f.js";
import { n as C, t as w } from "./svg-arrow-110061980a04.js";
import { n as T, t as E } from "./escape-latex-text-77b4ee5f398b.js";
import { a as D, i as O, n as k, r as A } from "./model-aa3adbeb5d62.js";
var j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      s(),
      h(),
      _(),
      T(),
      p(),
      d(),
      y(),
      x(),
      C(),
      O(),
      (j = i()),
      (M = `var(--learning-block-accent)`),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = `var(--learning-block-color-companion)`),
      (I = (e, t) => {
        if (t === 0) return `0`;
        let n = Math.abs(t);
        if (n >= 100 || n < 0.01) {
          let [n, r] = t.toExponential(1).split(`e`),
            i = m(e, Number(n), {
              maximumFractionDigits: 1,
              minimumFractionDigits: 1,
              useGrouping: !1,
            }),
            a = m(e, Number(r), { maximumFractionDigits: 0, useGrouping: !1 });
          return `${E(i)}\\times 10^{${E(a)}}`;
        }
        return E(m(e, t, { maximumSignificantDigits: 3, useGrouping: !1 }));
      }),
      (L = ({ values: e }) => {
        let { relation: n } = k(e);
        return (0, j.jsx)(u, {
          reserveLines: 3,
          children: (0, j.jsx)(c, {
            content:
              n === `below`
                ? (0, j.jsx)(t, {
                    id: `learningBlock.qVsK.captionBelow`,
                    defaultMessage: `Products form; Q rises toward the unchanged K`,
                  })
                : n === `above`
                  ? (0, j.jsx)(t, {
                      id: `learningBlock.qVsK.captionAbove`,
                      defaultMessage: `Reactants form; Q falls toward the unchanged K`,
                    })
                  : (0, j.jsx)(t, {
                      id: `learningBlock.qVsK.captionEqual`,
                      defaultMessage: `No net change; forward and reverse reactions continue equally`,
                    }),
          }),
        });
      }),
      (R = ({ values: e, setValues: n }) => {
        let i = r(),
          o = k(e),
          s = g([
            {
              value: -1,
              label: `Q < K`,
              ariaLabel: i.formatMessage({
                id: `learningBlock.qVsK.optionBelowAriaLabel`,
                defaultMessage: `Q is less than K`,
              }),
            },
            {
              value: 0,
              label: `Q = K`,
              ariaLabel: i.formatMessage({
                id: `learningBlock.qVsK.optionEqualAriaLabel`,
                defaultMessage: `Q equals K`,
              }),
            },
            {
              value: 1,
              label: `Q > K`,
              ariaLabel: i.formatMessage({
                id: `learningBlock.qVsK.optionAboveAriaLabel`,
                defaultMessage: `Q is greater than K`,
              }),
            },
          ]);
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.qVsK.controlsDescription`,
            defaultMessage: `Select a reactant-rich, equilibrium, or product-rich mixture to compare Q with the fixed equilibrium constant and predict the net reaction direction.`,
          }),
          children: (0, j.jsx)(v, {
            inputs: [
              {
                min: -1,
                max: 1,
                step: 1,
                value: o.relation === `below` ? -1 : +(o.relation === `above`),
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.qVsK.selectorAriaLabel`,
                  defaultMessage: `Starting mixture`,
                }),
                onChange: (e) =>
                  n(
                    D(o.values, e),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (z = (e, t) => (e === t ? M : e === `above` ? P : e === `below` ? N : F)),
      (B = ({ activeRelation: e, ariaLabel: t, timeLabel: n }) => {
        let r = [`above`, `equal`, `below`].map((t) => ({
          id: t,
          kind: `polyline`,
          points: A(t),
          stroke: z(t, e),
          strokeWidth: t === e ? 3 : 2,
          strokeDasharray: t === `equal` ? `7 4` : void 0,
          opacity: t === e ? 1 : 0.78,
        }));
        return (0, j.jsx)(b, {
          ariaLabel: t,
          legend: [
            { label: `Q > K`, stroke: z(`above`, e), active: e === `above` },
            {
              label: `Q = K`,
              stroke: z(`equal`, e),
              strokeDasharray: `7 4`,
              active: e === `equal`,
            },
            { label: `Q < K`, stroke: z(`below`, e), active: e === `below` },
          ],
          series: r,
          showCoordinateTooltip: !1,
          xAxisLabel: n,
          yAxisLabel: `Q/K`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 6, yMin: 0, yMax: 2.3 },
            paddingUnits: 0,
            equalScale: !1,
          },
        });
      }),
      (V = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = k(e),
          o = n === `thumbnail`,
          s = a.relation === `equal`,
          c = a.relation === `below` ? 76 : a.relation === `above` ? 284 : 180,
          l = z(a.relation, a.relation),
          u =
            a.relation === `below`
              ? i.formatMessage({
                  id: `learningBlock.qVsK.ariaBelow`,
                  defaultMessage: `Q is less than the fixed K. The net reaction forms products and Q rises toward K.`,
                })
              : a.relation === `above`
                ? i.formatMessage({
                    id: `learningBlock.qVsK.ariaAbove`,
                    defaultMessage: `Q is greater than the fixed K. The net reaction forms reactants and Q falls toward K.`,
                  })
                : i.formatMessage({
                    id: `learningBlock.qVsK.ariaEqual`,
                    defaultMessage: `Q equals K. There is no net composition change, while forward and reverse reactions continue at equal rates.`,
                  });
        if (o) {
          let e =
              a.relation === `below` ? 19 : a.relation === `above` ? 61 : 40,
            t = [`above`, `equal`, `below`].map((e) => ({
              relation: e,
              points: A(e).map((e) => ({
                x: 12 + (e.x / 6) * 56,
                y: 73 - (e.y / 2) * 33,
              })),
            }));
          return (0, j.jsx)(`div`, {
            "aria-label": u,
            className: `h-full w-full`,
            role: `img`,
            children: (0, j.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `h-full w-full`,
              viewBox: `0 0 80 80`,
              children: [
                (0, j.jsx)(`line`, {
                  stroke: `var(--border-heavy)`,
                  strokeWidth: `1.5`,
                  x1: `10`,
                  x2: `70`,
                  y1: `20`,
                  y2: `20`,
                }),
                s
                  ? null
                  : (0, j.jsx)(w, {
                      anchor: { x: e, y: 11 },
                      color: M,
                      maxLength: 15,
                      minLength: 15,
                      size: 0.7,
                      strokeWidth: 2,
                      toward: { x: 40, y: 11 },
                    }),
                (0, j.jsx)(`circle`, { cx: 40, cy: `20`, fill: F, r: `3.5` }),
                (0, j.jsx)(`circle`, {
                  cx: e,
                  cy: `20`,
                  fill: l,
                  r: s ? 2 : 3.5,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: +!!s,
                }),
                (0, j.jsx)(`line`, {
                  stroke: `var(--border-heavy)`,
                  strokeWidth: `1`,
                  x1: `12`,
                  x2: `12`,
                  y1: `39`,
                  y2: `75`,
                }),
                (0, j.jsx)(`line`, {
                  stroke: `var(--border-heavy)`,
                  strokeWidth: `1`,
                  x1: `12`,
                  x2: `70`,
                  y1: `75`,
                  y2: `75`,
                }),
                t.map(({ relation: e, points: t }) =>
                  (0, j.jsx)(
                    S,
                    {
                      color: z(e, a.relation),
                      dashArray: e === `equal` ? `4 2` : void 0,
                      opacity: e === a.relation ? 1 : 0.78,
                      points: t,
                      strokeWidth: e === a.relation ? 2 : 1.5,
                    },
                    e,
                  ),
                ),
              ],
            }),
          });
        }
        let d = i.formatMessage({
          id: `learningBlock.qVsK.timeAxis`,
          defaultMessage: `Time (qualitative)`,
        });
        return (0, j.jsxs)(`div`, {
          "aria-label": u,
          className: `text-token-text-primary flex w-full min-w-0 flex-col gap-1`,
          role: `img`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs`,
              children: [
                (0, j.jsx)(`span`, {
                  className: `text-token-text-secondary`,
                  children: (0, j.jsx)(t, {
                    id: `learningBlock.qVsK.valueLineLabel`,
                    defaultMessage: `Relative Q–K position`,
                  }),
                }),
                (0, j.jsx)(`span`, {
                  className: `text-token-text-secondary inline-flex min-w-0 items-center gap-1`,
                  children: (0, j.jsx)(t, {
                    id: `learningBlock.qVsK.reactionDirection`,
                    defaultMessage: `Reactants {arrow} Products`,
                    values: {
                      arrow: (0, j.jsx)(f, { latex: `\\rightleftharpoons` }),
                    },
                  }),
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `relative w-full`,
              style: { height: 104 },
              children: [
                (0, j.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: `absolute inset-x-0 top-0 w-full`,
                  preserveAspectRatio: `none`,
                  style: { height: 58 },
                  viewBox: `0 0 360 58`,
                  children: [
                    (0, j.jsx)(`line`, {
                      stroke: `var(--border-heavy)`,
                      strokeWidth: `1.5`,
                      x1: `30`,
                      x2: `330`,
                      y1: `42`,
                      y2: `42`,
                    }),
                    s
                      ? null
                      : (0, j.jsx)(w, {
                          anchor: { x: c, y: 19 },
                          color: M,
                          maxLength: 94,
                          minLength: 94,
                          size: 1,
                          strokeWidth: 2.5,
                          toward: { x: 180, y: 19 },
                        }),
                    (0, j.jsx)(`circle`, {
                      cx: 180,
                      cy: `42`,
                      fill: F,
                      r: `5.5`,
                    }),
                    (0, j.jsx)(`circle`, {
                      cx: c,
                      cy: `42`,
                      fill: l,
                      r: s ? 3.5 : 5.5,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: s ? 1.5 : 0,
                    }),
                  ],
                }),
                (0, j.jsx)(`div`, {
                  className: `absolute -translate-x-1/2 text-xs font-semibold whitespace-nowrap`,
                  style: { top: 57, left: `50%`, color: F },
                  children: (0, j.jsx)(f, {
                    latex: s
                      ? `Q=K=${I(i, a.values.equilibrium_constant)}`
                      : `K=${I(i, a.values.equilibrium_constant)}`,
                  }),
                }),
                s
                  ? null
                  : (0, j.jsx)(`div`, {
                      className: `absolute -translate-x-1/2 text-xs font-semibold whitespace-nowrap`,
                      style: { top: 78, left: `${(c / 360) * 100}%`, color: M },
                      children: (0, j.jsx)(f, {
                        latex: `Q=${I(i, a.values.initial_reaction_quotient)}`,
                      }),
                    }),
              ],
            }),
            (0, j.jsx)(B, {
              activeRelation: a.relation,
              ariaLabel: u,
              timeLabel: d,
            }),
          ],
        });
      }));
  }))();
}
H();
export { L as QVsKCaption, R as QVsKControls, V as QVsKVisualization };
//# sourceMappingURL=visualization-81a8b81cb6de.js.map
