import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { a as d, t as f } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as p,
  t as m,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var h, g, _, v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((h = 200),
      (g = 7.5),
      (_ = 50),
      (v = (e, t, n) => {
        let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
        return r * r * (3 - 2 * r);
      }),
      (y = (e) => {
        let t = e < 1 ? 1.4 * Math.sin(e * 22) + 0.7 * Math.sin(e * 39) : 0,
          n = e >= 3.2 ? 0.35 * Math.sin(e * 27) : 0;
        return 38 - 25 * v(1.98, 2.65, e) - 4.4 * v(4, 5, e) + t + n;
      }),
      (b = (e) => {
        let t = e < 1 ? 1.1 * Math.cos(e * 19) - 0.7 * Math.sin(e * 31) : 0;
        return 37 - 24 * v(1, 1.65, e) - 1 * v(2, 3.2, e) + t;
      }),
      (x = (e) => {
        let t = Math.max(1, Math.ceil(e * 120)),
          n = e / t,
          r = 0;
        for (let e = 0; e < t; e += 1) {
          let t = (e + 0.5) * n;
          r += (y(t) - b(t)) * n;
        }
        return g * Math.exp((r * _) / 1e3);
      }),
      (S = (e) =>
        Array.from({ length: 201 }, (t, n) => {
          let r = (n / h) * 5;
          return { x: r, y: e(r) };
        })),
      (C = S(y)),
      (w = S(b)),
      (T = S(x)),
      (E = (e) =>
        Number.isFinite(e) ? Math.min(4, Math.max(0, Math.round(e ?? 1))) : 1),
      (D = (e) => {
        let t = E(e.stage),
          n = t + 0.5,
          r = y(n),
          i = b(n);
        return {
          stage: t,
          guideX: n,
          birthRate: r,
          deathRate: i,
          naturalChange: r - i,
          population: x(n),
        };
      }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (t(),
      i(),
      l(),
      d(),
      p(),
      O(),
      (k = r()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-secondary)`),
      (M = `color-mix(in srgb, var(--learning-block-color-third) 78%, var(--text-primary))`),
      (N = `var(--learning-block-accent)`),
      (P = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (F = (e, t) =>
        t === 4
          ? e.formatMessage({
              id: `learningBlock.demographicTransitionModel.stage.proposedFive`,
              defaultMessage: `Proposed stage 5`,
            })
          : e.formatMessage(
              {
                id: `learningBlock.demographicTransitionModel.stage.number`,
                defaultMessage: `Stage {number}`,
              },
              { number: e.formatNumber(t + 1) },
            )),
      (I = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (L = ({ values: e, setValues: t }) => {
        let r = n(),
          i = D(e);
        return (0, k.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.demographicTransitionModel.controlsDescription`,
            defaultMessage: `Move through the demographic-transition stages to compare birth and death rates, their natural-change gap, and the corresponding population trend.`,
          }),
          children: (0, k.jsx)(u, {
            inputs: [
              c(`stage`, { min: 0, max: 4, step: 1 }, e, t, {
                value: i.stage,
                variable: ``,
                showValueInput: !1,
                sliderStyle: `stepped`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.demographicTransitionModel.stageSelectorAria`,
                  defaultMessage: `Select a demographic-transition stage`,
                }),
                ariaValueText: F(r, i.stage),
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = n(),
          r = D(e),
          i = I(t, Math.abs(r.naturalChange)),
          o = I(t, r.birthRate),
          c = I(t, r.deathRate),
          l = [
            {
              title: t.formatMessage({
                id: `learningBlock.demographicTransitionModel.caption.stageOneTitle`,
                defaultMessage: `High stationary`,
              }),
              sentence: t.formatMessage(
                {
                  id: `learningBlock.demographicTransitionModel.caption.stageOne`,
                  defaultMessage: `Births {birth}, deaths {death} per 1,000: the small gap keeps population nearly level.`,
                },
                { birth: o, death: c },
              ),
            },
            {
              title: t.formatMessage({
                id: `learningBlock.demographicTransitionModel.caption.stageTwoTitle`,
                defaultMessage: `Rapid growth`,
              }),
              sentence: t.formatMessage(
                {
                  id: `learningBlock.demographicTransitionModel.caption.stageTwo`,
                  defaultMessage: `Births {birth} exceed deaths {death} per 1,000; the wide {change} gap makes population rise fastest.`,
                },
                { birth: o, death: c, change: i },
              ),
            },
            {
              title: t.formatMessage({
                id: `learningBlock.demographicTransitionModel.caption.stageThreeTitle`,
                defaultMessage: `Growth slows`,
              }),
              sentence: t.formatMessage(
                {
                  id: `learningBlock.demographicTransitionModel.caption.stageThree`,
                  defaultMessage: `Births {birth} still exceed deaths {death} per 1,000; the gap narrows to {change}, so growth slows.`,
                },
                { birth: o, death: c, change: i },
              ),
            },
            {
              title: t.formatMessage({
                id: `learningBlock.demographicTransitionModel.caption.stageFourTitle`,
                defaultMessage: `Low stationary`,
              }),
              sentence: t.formatMessage(
                {
                  id: `learningBlock.demographicTransitionModel.caption.stageFour`,
                  defaultMessage: `Births {birth} and deaths {death} per 1,000 nearly meet; population is almost stable.`,
                },
                { birth: o, death: c },
              ),
            },
            {
              title: t.formatMessage({
                id: `learningBlock.demographicTransitionModel.caption.stageFiveTitle`,
                defaultMessage: `Proposed decrease`,
              }),
              sentence: t.formatMessage(
                {
                  id: `learningBlock.demographicTransitionModel.caption.stageFive`,
                  defaultMessage: `Births {birth} fall below deaths {death} per 1,000; population can decline. Stage 5 is proposed.`,
                },
                { birth: o, death: c },
              ),
            },
          ][r.stage];
        return (0, k.jsxs)(s, {
          reserveLines: 3,
          children: [
            (0, k.jsx)(a, { content: l.title, variant: `title` }),
            (0, k.jsx)(a, { content: l.sentence }),
          ],
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = D(e),
          a = t === `thumbnail`,
          o = Array.from({ length: 5 }, (e, t) => ({
            kind: `highlight`,
            points: [
              { x: t, y: 0 },
              { x: t + 1, y: 0 },
              { x: t + 1, y: 45 },
              { x: t, y: 45 },
            ],
            fill:
              t === i.stage
                ? `var(--learning-block-accent-surface)`
                : t % 2 == 0
                  ? `var(--bg-secondary)`
                  : `transparent`,
            opacity: t === i.stage ? 1 : a ? 0.28 : 0.4,
            stroke: `transparent`,
          })),
          s =
            i.stage === 0
              ? r.formatMessage({
                  id: `learningBlock.demographicTransitionModel.trend.nearlyLevel`,
                  defaultMessage: `is nearly level`,
                })
              : i.stage === 1
                ? r.formatMessage({
                    id: `learningBlock.demographicTransitionModel.trend.risesFastest`,
                    defaultMessage: `rises fastest`,
                  })
                : i.stage === 2
                  ? r.formatMessage({
                      id: `learningBlock.demographicTransitionModel.trend.risesMoreSlowly`,
                      defaultMessage: `keeps rising more slowly`,
                    })
                  : i.stage === 3
                    ? r.formatMessage({
                        id: `learningBlock.demographicTransitionModel.trend.levels`,
                        defaultMessage: `levels off`,
                      })
                    : r.formatMessage({
                        id: `learningBlock.demographicTransitionModel.trend.falls`,
                        defaultMessage: `can turn downward`,
                      }),
          c = r.formatMessage(
            {
              id: `learningBlock.demographicTransitionModel.visualizationAria`,
              defaultMessage: `Demographic-transition graph, {stage}. Birth rate is {birth} and death rate is {death} per 1,000 people. Natural change is {direction} {change} per 1,000. The separately scaled relative-population curve {trend}; its slope shows growth.`,
            },
            {
              stage: F(r, i.stage),
              birth: I(r, i.birthRate),
              death: I(r, i.deathRate),
              direction:
                i.naturalChange < 0
                  ? r.formatMessage({
                      id: `learningBlock.demographicTransitionModel.decrease`,
                      defaultMessage: `a decrease of`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.demographicTransitionModel.increase`,
                      defaultMessage: `an increase of`,
                    }),
              change: I(r, Math.abs(i.naturalChange)),
              trend: s,
            },
          );
        return (0, k.jsxs)(`div`, {
          "data-learning-block-wide-width": `46rem`,
          className: `text-token-text-primary w-full`,
          children: [
            !a &&
              (0, k.jsxs)(k.Fragment, {
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `text-token-text-secondary mb-1 flex items-center justify-between gap-2 text-xs`,
                    children: [
                      (0, k.jsx)(`span`, {
                        children: r.formatMessage({
                          id: `learningBlock.demographicTransitionModel.axis.stages`,
                          defaultMessage: `Rates · per 1,000`,
                        }),
                      }),
                      (0, k.jsx)(`span`, {
                        style: { color: M },
                        children: r.formatMessage({
                          id: `learningBlock.demographicTransitionModel.axis.populationRelative`,
                          defaultMessage: `Population · relative`,
                        }),
                      }),
                    ],
                  }),
                  (0, k.jsx)(`div`, {
                    className: `text-token-text-secondary mb-1 grid grid-cols-5 gap-1 text-center text-xs`,
                    children: Array.from({ length: 5 }, (e, t) =>
                      (0, k.jsx)(
                        `span`,
                        {
                          className:
                            t === i.stage
                              ? `text-token-text-primary font-semibold`
                              : void 0,
                          children:
                            t === 4
                              ? r.formatMessage({
                                  id: `learningBlock.demographicTransitionModel.bandFive`,
                                  defaultMessage: `5?`,
                                })
                              : r.formatNumber(t + 1),
                        },
                        t,
                      ),
                    ),
                  }),
                ],
              }),
            (0, k.jsx)(f, {
              ...m(t),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 5, yMin: 0, yMax: 45 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              polygons: o,
              series: [
                {
                  id: `birth-rate`,
                  kind: `polyline`,
                  points: C,
                  stroke: A,
                  strokeWidth: a ? 3.4 : 2.8,
                },
                {
                  id: `death-rate`,
                  kind: `polyline`,
                  points: w,
                  stroke: j,
                  strokeWidth: a ? 3.4 : 2.8,
                },
                {
                  id: `population`,
                  kind: `polyline`,
                  points: T,
                  stroke: M,
                  strokeWidth: a ? 3.6 : 3,
                },
              ],
              segments: [
                ...Array.from({ length: 4 }, (e, t) => ({
                  from: { x: t + 1, y: 0 },
                  to: { x: t + 1, y: 45 },
                  kind: `guide`,
                  stroke: P,
                  strokeWidth: a ? 1 : 1.4,
                })),
                {
                  from: { x: i.guideX, y: 0 },
                  to: { x: i.guideX, y: 45 },
                  kind: `guide`,
                  stroke: N,
                  strokeWidth: a ? 1.2 : 1.4,
                  strokeDasharray: `4 4`,
                },
                {
                  from: { x: i.guideX, y: i.deathRate },
                  to: { x: i.guideX, y: i.birthRate },
                  kind: `measurement`,
                  stroke: N,
                  strokeWidth: a ? 3.4 : 3,
                },
              ],
              points: [
                ...(a
                  ? []
                  : [
                      {
                        x: 1.22,
                        y: y(1.22),
                        label: r.formatMessage({
                          id: `learningBlock.demographicTransitionModel.legend.birth`,
                          defaultMessage: `Birth rate`,
                        }),
                        labelPosition: `above`,
                        labelPillColorOverride: {
                          fill: P,
                          stroke: `transparent`,
                          text: A,
                        },
                        appearance: { fill: A, radius: 0 },
                      },
                      {
                        x: 2.9,
                        y: b(2.9),
                        label: r.formatMessage({
                          id: `learningBlock.demographicTransitionModel.legend.death`,
                          defaultMessage: `Death rate`,
                        }),
                        labelPosition: `below`,
                        labelPillColorOverride: {
                          fill: P,
                          stroke: `transparent`,
                          text: j,
                        },
                        appearance: { fill: j, radius: 0 },
                      },
                      {
                        x: 4.18,
                        y: x(4.18),
                        label: r.formatMessage({
                          id: `learningBlock.demographicTransitionModel.legend.population`,
                          defaultMessage: `Total population`,
                        }),
                        labelPosition: `above`,
                        labelPillColorOverride: {
                          fill: P,
                          stroke: `transparent`,
                          text: M,
                        },
                        appearance: { fill: M, radius: 0 },
                      },
                    ]),
                {
                  x: i.guideX,
                  y: i.birthRate,
                  appearance: {
                    fill: A,
                    stroke: P,
                    strokeWidth: a ? 1.2 : 1.5,
                    radius: a ? 3.5 : 4,
                  },
                },
                {
                  x: i.guideX,
                  y: i.deathRate,
                  appearance: {
                    fill: j,
                    stroke: P,
                    strokeWidth: a ? 1.2 : 1.5,
                    radius: a ? 3.5 : 4,
                  },
                },
                {
                  x: i.guideX,
                  y: i.population,
                  appearance: {
                    fill: M,
                    stroke: P,
                    strokeWidth: a ? 1.2 : 1.5,
                    radius: a ? 3.5 : 4,
                  },
                },
              ],
              ariaLabel: c,
              showCoordinateTooltip: !1,
              xAxisLabel: a
                ? void 0
                : r.formatMessage({
                    id: `learningBlock.demographicTransitionModel.axis.time`,
                    defaultMessage: `Time / development`,
                  }),
            }),
          ],
        });
      }));
  }))();
}
B();
export { R as Caption, L as Controls, z as Visualization };
//# sourceMappingURL=visualization-76fcd76aada1.js.map
