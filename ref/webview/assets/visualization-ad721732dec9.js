import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((y = 1.5),
      (b = 0.6),
      (x = 0.4),
      (S = x / 1),
      (C = (e, t, n) => Math.min(n, Math.max(t, e))),
      (w = (e) => {
        let t = +(e.startingMixture >= 0.5),
          n = Number.isFinite(e.time) ? C(e.time, 0, 10) : 0,
          r = t === 0 ? 0.9 : 0.1,
          i = Math.exp(-1 * n),
          a = S + (r - S) * i,
          o = 1 - a;
        return {
          atEquilibrium: n >= 6,
          forwardRate: b * y * a,
          productFraction: o,
          reactantFraction: a,
          reverseRate: x * y * o,
          startingMixture: t,
          time: n,
        };
      }),
      (T = (e, t) =>
        Array.from({ length: 81 }, (n, r) => {
          let i = (10 * r) / 80,
            a = w({ startingMixture: e, time: i });
          return { x: i, y: t === `forward` ? a.forwardRate : a.reverseRate };
        })));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (t(),
      i(),
      u(),
      p(),
      c(),
      h(),
      _(),
      E(),
      (D = r()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-accent)`),
      (j = 1.05),
      (M = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 0 })),
      (N = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })),
      (P = (e, t, n) =>
        e.formatNumber(t, {
          minimumFractionDigits: n ? 2 : 3,
          maximumFractionDigits: n ? 2 : 4,
        })),
      (F = (e) => ({
        forward: e.formatMessage({
          id: `learningBlock.dynamicEquilibrium.forward`,
          defaultMessage: `Forward`,
        }),
        reverse: e.formatMessage({
          id: `learningBlock.dynamicEquilibrium.reverse`,
          defaultMessage: `Reverse`,
        }),
        equilibrium: e.formatMessage({
          id: `learningBlock.dynamicEquilibrium.equilibrium`,
          defaultMessage: `Equilibrium`,
        }),
        reactants: e.formatMessage({
          id: `learningBlock.dynamicEquilibrium.reactants`,
          defaultMessage: `Reactants`,
        }),
        products: e.formatMessage({
          id: `learningBlock.dynamicEquilibrium.products`,
          defaultMessage: `Products`,
        }),
      })),
      (I = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = w(e),
          a = F(r),
          o = t === `thumbnail`,
          s = w({ startingMixture: i.startingMixture, time: 0 }),
          c = [
            {
              kind: `polyline`,
              points: T(i.startingMixture, `forward`),
              stroke: O,
              strokeWidth: 2.5,
            },
            {
              kind: `polyline`,
              points: T(i.startingMixture, `reverse`),
              stroke: k,
              strokeWidth: 2.5,
              strokeDasharray: `7 3`,
            },
          ],
          u = r.formatMessage(
            {
              id: `learningBlock.dynamicEquilibrium.visualAria`,
              defaultMessage: `Reaction-rate graph at time {time}. Forward rate {forward}; reverse rate {reverse}. {status}. The mixture is {reactants} reactants and {products} products.`,
            },
            {
              time: N(r, i.time),
              forward: P(r, i.forwardRate, i.atEquilibrium),
              reverse: P(r, i.reverseRate, i.atEquilibrium),
              status: i.atEquilibrium
                ? r.formatMessage({
                    id: `learningBlock.dynamicEquilibrium.ariaEquilibrium`,
                    defaultMessage: `The continuing rates are effectively equal`,
                  })
                : i.forwardRate > i.reverseRate
                  ? r.formatMessage({
                      id: `learningBlock.dynamicEquilibrium.ariaForward`,
                      defaultMessage: `Forward is faster`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.dynamicEquilibrium.ariaReverse`,
                      defaultMessage: `Reverse is faster`,
                    }),
              reactants: M(r, i.reactantFraction),
              products: M(r, i.productFraction),
            },
          );
        return o
          ? (0, D.jsxs)(`div`, {
              className: `text-token-text-primary relative h-[76px] w-full`,
              children: [
                (0, D.jsx)(g, {
                  ...v(t),
                  className: `h-full`,
                  viewport: {
                    mode: `bounds`,
                    bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: j },
                    equalScale: !1,
                    paddingUnits: 0,
                  },
                  series: c,
                  segments: [
                    {
                      from: { x: 6, y: 0 },
                      to: { x: 6, y: j },
                      kind: `guide`,
                      stroke: `var(--text-tertiary)`,
                      strokeWidth: 2,
                      strokeDasharray: `4 4`,
                    },
                  ],
                  points: [
                    {
                      x: 0,
                      y: s.forwardRate,
                      appearance: { fill: O, radius: 6 },
                    },
                    {
                      x: 0,
                      y: s.reverseRate,
                      appearance: { fill: k, radius: 6 },
                    },
                  ],
                  showAxisLabels: !1,
                  seriesStrokeWidthScale: 3,
                  showCoordinateTooltip: !1,
                  ariaLabel: u,
                }),
                (0, D.jsx)(l, {
                  "aria-hidden": !0,
                  className: `text-token-text-primary absolute top-1 right-1 z-10 text-lg`,
                  latex: `\\\\rightleftharpoons`,
                }),
                (0, D.jsxs)(`div`, {
                  className: `absolute right-1 bottom-1 left-1 flex h-1 overflow-hidden rounded-full`,
                  children: [
                    (0, D.jsx)(`span`, {
                      style: {
                        width: `${i.reactantFraction * 100}%`,
                        backgroundColor: O,
                      },
                    }),
                    (0, D.jsx)(`span`, {
                      style: {
                        width: `${i.productFraction * 100}%`,
                        backgroundColor: k,
                      },
                    }),
                  ],
                }),
              ],
            })
          : (0, D.jsxs)(`div`, {
              "data-learning-block-time-loop": ``,
              className: `text-token-text-primary flex w-full min-w-0 flex-col gap-2`,
              children: [
                (0, D.jsx)(g, {
                  viewport: {
                    mode: `bounds`,
                    bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: j },
                    equalScale: !1,
                    paddingUnits: 0,
                  },
                  series: c,
                  segments: [
                    {
                      from: { x: 6, y: 0.1 },
                      to: { x: 6, y: 0.86 },
                      kind: `guide`,
                      stroke: `var(--text-tertiary)`,
                      strokeWidth: 1,
                      strokeDasharray: `3 3`,
                    },
                    {
                      from: { x: i.time, y: 0.1 },
                      to: { x: i.time, y: 0.86 },
                      kind: `guide`,
                      stroke: A,
                      strokeWidth: 1.5,
                      opacity: 0.8,
                    },
                  ],
                  points: [
                    {
                      x: 0,
                      y: s.forwardRate,
                      label: a.forward,
                      labelPosition: `right`,
                      labelStyle: `background_text`,
                      labelPillColorOverride: {
                        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        stroke: O,
                        text: `var(--text-primary)`,
                      },
                      appearance: { fill: O, radius: 3 },
                    },
                    {
                      x: 0,
                      y: s.reverseRate,
                      label: a.reverse,
                      labelPosition: `right`,
                      labelStyle: `background_text`,
                      labelPillColorOverride: {
                        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        stroke: k,
                        text: `var(--text-primary)`,
                      },
                      appearance: { fill: k, radius: 3 },
                    },
                    {
                      x: 6,
                      y: 0.86,
                      label: a.equilibrium,
                      labelPosition: `below`,
                      labelStyle: `background_text`,
                      labelPillColorOverride: {
                        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        stroke: `var(--border-heavy)`,
                        text: `var(--text-primary)`,
                      },
                      appearance: { fill: `transparent`, radius: 0 },
                    },
                    {
                      x: i.time,
                      y: i.forwardRate,
                      appearance: {
                        fill: O,
                        stroke: `var(--bg-primary)`,
                        strokeWidth: 1.5,
                        radius: 4,
                      },
                    },
                    {
                      x: i.time,
                      y: i.reverseRate,
                      appearance: {
                        fill: k,
                        stroke: `var(--bg-primary)`,
                        strokeWidth: 1.5,
                        radius: 4,
                      },
                    },
                  ],
                  xAxisLabel: r.formatMessage({
                    id: `learningBlock.dynamicEquilibrium.timeAxis`,
                    defaultMessage: `Time`,
                  }),
                  xAxisLabelStyle: `foreground_text`,
                  yAxisLabel: r.formatMessage({
                    id: `learningBlock.dynamicEquilibrium.rateAxis`,
                    defaultMessage: `Rate`,
                  }),
                  yAxisLabelStyle: `foreground_text`,
                  formatCoordinateValue: (e) =>
                    r.formatNumber(e, {
                      maximumFractionDigits: +(Math.abs(e) < 1),
                    }),
                  showCoordinateTooltip: !1,
                  ariaLabel: u,
                }),
                (0, D.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col gap-1`,
                  children: [
                    (0, D.jsxs)(`div`, {
                      className: `text-token-text-secondary flex items-center justify-between gap-2 text-xs`,
                      children: [
                        (0, D.jsx)(`span`, {
                          children: r.formatMessage(
                            {
                              id: `learningBlock.dynamicEquilibrium.reactantShare`,
                              defaultMessage: `{label} {share}`,
                            },
                            {
                              label: a.reactants,
                              share: M(r, i.reactantFraction),
                            },
                          ),
                        }),
                        (0, D.jsx)(`span`, {
                          children: r.formatMessage(
                            {
                              id: `learningBlock.dynamicEquilibrium.productShare`,
                              defaultMessage: `{label} {share}`,
                            },
                            {
                              label: a.products,
                              share: M(r, i.productFraction),
                            },
                          ),
                        }),
                      ],
                    }),
                    (0, D.jsxs)(`div`, {
                      className: `bg-token-bg-tertiary flex h-2 w-full overflow-hidden rounded-full`,
                      children: [
                        (0, D.jsx)(`span`, {
                          style: {
                            width: `${i.reactantFraction * 100}%`,
                            backgroundColor: O,
                          },
                        }),
                        (0, D.jsx)(`span`, {
                          style: {
                            width: `${i.productFraction * 100}%`,
                            backgroundColor: k,
                          },
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (L = ({ values: e, setValues: t }) => {
        let r = n(),
          i = w(e),
          a = d([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.dynamicEquilibrium.reactantRich`,
                defaultMessage: `R-rich`,
              }),
              ariaLabel: r.formatMessage({
                id: `learningBlock.dynamicEquilibrium.reactantRichAria`,
                defaultMessage: `Reactant-rich start`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.dynamicEquilibrium.productRich`,
                defaultMessage: `P-rich`,
              }),
              ariaLabel: r.formatMessage({
                id: `learningBlock.dynamicEquilibrium.productRichAria`,
                defaultMessage: `Product-rich start`,
              }),
            },
          ]);
        return (0, D.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.dynamicEquilibrium.controlHelp`,
            defaultMessage: `Choose a reactant-rich or product-rich start and move through time to compare the opposing rates.`,
          }),
          children: (0, D.jsx)(m, {
            inputs: [
              f(`startingMixture`, { min: 0, max: 1, step: 1 }, e, t, {
                options: a,
                value: i.startingMixture,
                variable: ``,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.dynamicEquilibrium.startAria`,
                  defaultMessage: `Starting mixture`,
                }),
              }),
              f(`time`, { min: 0, max: 10, step: 0.1 }, e, t, {
                value: i.time,
                variable: `t`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.dynamicEquilibrium.timeAria`,
                  defaultMessage: `Reaction time`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.dynamicEquilibrium.timeValue`,
                    defaultMessage: `{time}, {state}`,
                  },
                  {
                    time: N(r, i.time),
                    state: i.atEquilibrium
                      ? r.formatMessage({
                          id: `learningBlock.dynamicEquilibrium.timeAtEquilibrium`,
                          defaultMessage: `at equilibrium`,
                        })
                      : r.formatMessage({
                          id: `learningBlock.dynamicEquilibrium.timeBeforeEquilibrium`,
                          defaultMessage: `approaching equilibrium`,
                        }),
                  },
                ),
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = n(),
          r = w(e),
          i = r.atEquilibrium
            ? t.formatMessage({
                id: `learningBlock.dynamicEquilibrium.captionEquilibrium`,
                defaultMessage: `Equal, nonzero rates; amounts stay constant`,
              })
            : r.forwardRate > r.reverseRate
              ? t.formatMessage({
                  id: `learningBlock.dynamicEquilibrium.captionForward`,
                  defaultMessage: `Forward faster: products increase`,
                })
              : t.formatMessage({
                  id: `learningBlock.dynamicEquilibrium.captionReverse`,
                  defaultMessage: `Reverse faster: reactants increase`,
                });
        return (0, D.jsx)(s, {
          reserveLines: 1,
          children: (0, D.jsx)(a, { content: i }),
        });
      }));
  }))();
}
z();
export { R as Caption, L as Controls, I as Visualization };
//# sourceMappingURL=visualization-ad721732dec9.js.map
