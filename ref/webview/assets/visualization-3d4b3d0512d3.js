import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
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
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  t as C,
} from "./model-caf19a86c5d2.js";
var w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      y(),
      (w = a()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-accent)`),
      (D = `var(--text-tertiary)`),
      (O = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (k = 4.8),
      (A = 96),
      (j = Array.from({ length: 97 }, (e, t) => {
        let n = (t / A) * k;
        return { x: n, y: v(n) };
      })),
      (M = (e, n) => {
        let r = [
          t({
            id: `learningBlock.halfLifeRelation.fraction.one`,
            defaultMessage: `one`,
          }),
          t({
            id: `learningBlock.halfLifeRelation.fraction.oneHalf`,
            defaultMessage: `one half`,
          }),
          t({
            id: `learningBlock.halfLifeRelation.fraction.oneFourth`,
            defaultMessage: `one fourth`,
          }),
          t({
            id: `learningBlock.halfLifeRelation.fraction.oneEighth`,
            defaultMessage: `one eighth`,
          }),
          t({
            id: `learningBlock.halfLifeRelation.fraction.oneSixteenth`,
            defaultMessage: `one sixteenth`,
          }),
        ];
        return e.formatMessage(r[n] ?? r[C.defaultValue]);
      }),
      (N = ({ values: e }) => {
        let t = i(),
          n = S(e),
          r = `n=${n.elapsedHalfLives}\\qquad \\frac{N}{N_0}=\\left(\\frac{1}{2}\\right)^{${n.elapsedHalfLives}}=${n.fractionLatex}`,
          a = t.formatMessage(
            {
              id: `learningBlock.halfLifeRelation.caption`,
              defaultMessage: `After {halfLives, plural, one {# half-life} other {# half-lives}}, the expected remaining fraction of a large population is {fraction}`,
            },
            { halfLives: n.elapsedHalfLives, fraction: n.fractionLabel },
          );
        return (0, w.jsxs)(d, {
          children: [
            (0, w.jsx)(l, { content: r, format: `katex` }),
            (0, w.jsx)(l, { content: a }),
          ],
        });
      }),
      (P = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = S(e),
          s = r.formatMessage({
            id: `learningBlock.halfLifeRelation.controlLabel`,
            defaultMessage: `Elapsed half-lives`,
          }),
          c = r.formatMessage(
            {
              id: `learningBlock.halfLifeRelation.controlValue`,
              defaultMessage: `{halfLives, plural, one {# elapsed half-life} other {# elapsed half-lives}}; {fraction} remains`,
            },
            {
              halfLives: a.elapsedHalfLives,
              fraction: M(r, a.elapsedHalfLives),
            },
          );
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(n, {
            id: `learningBlock.halfLifeRelation.controlsDescription`,
            defaultMessage: `Choose a whole number of elapsed half-lives. The highlighted point and its axis guides show the expected remaining fraction of a large population.`,
          }),
          children: (0, w.jsx)(p, {
            inputs: [
              {
                variable: `n`,
                variableFormat: `katex`,
                min: C.min,
                max: C.max,
                step: C.step,
                value: a.elapsedHalfLives,
                sliderStyle: `stepped`,
                ariaLabel: s,
                ariaValueText: c,
                onChange: (e) =>
                  t(
                    x({ elapsedHalfLives: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = S(e),
          a = t === `thumbnail`,
          o = b.map((e) => {
            let t = e.elapsedHalfLives === r.elapsedHalfLives;
            return {
              x: e.elapsedHalfLives,
              y: e.remainingFraction,
              label:
                a || e.elapsedHalfLives === C.max ? void 0 : e.fractionLabel,
              labelPosition: `right`,
              labelStyle: t ? `active_pill` : `derived_pill`,
              active: t,
              appearance: {
                fill: t ? E : T,
                stroke: O,
                strokeWidth: t ? 2 : 1.4,
                radius: a ? (t ? 4.2 : 2.8) : t ? 5.2 : 3.8,
              },
            };
          }),
          s = b.map((e) => {
            let t = e.elapsedHalfLives === r.elapsedHalfLives;
            return {
              from: { x: e.elapsedHalfLives, y: 0 },
              to: { x: e.elapsedHalfLives, y: e.remainingFraction },
              kind: `guide`,
              stroke: t ? E : D,
              strokeWidth: t ? 1.6 : 1,
              strokeDasharray: t ? `5 4` : `3 5`,
              opacity: t ? 0.9 : 0.38,
            };
          }),
          c = {
            from: { x: 0, y: r.remainingFraction },
            to: { x: r.elapsedHalfLives, y: r.remainingFraction },
            kind: `guide`,
            stroke: E,
            strokeWidth: 1.6,
            strokeDasharray: `5 4`,
            opacity: 0.9,
          },
          l = n.formatMessage({
            id: `learningBlock.halfLifeRelation.xAxisLabel`,
            defaultMessage: `Elapsed half-lives (n)`,
          }),
          u = n.formatMessage({
            id: `learningBlock.halfLifeRelation.yAxisLabel`,
            defaultMessage: `Remaining fraction (N/N0)`,
          }),
          d = n.formatMessage(
            {
              id: `learningBlock.halfLifeRelation.visualization`,
              defaultMessage: `Expected decay curve for a large population. At {halfLives, plural, one {# elapsed half-life} other {# elapsed half-lives}}, the highlighted point is at remaining fraction {fraction}. Dashed guides connect the point to both axes. Whole-half-life points are labeled from 1 through 1/16.`,
            },
            {
              halfLives: r.elapsedHalfLives,
              fraction: M(n, r.elapsedHalfLives),
            },
          );
        return (0, w.jsx)(h, {
          ..._(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 4.6, yMin: 0, yMax: a ? 1.14 : 1.28 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `half-life-decay`,
              kind: `polyline`,
              points: j,
              stroke: T,
              strokeWidth: 2.6,
            },
          ],
          segments: [...s, c],
          points: o,
          ariaLabel: d,
          showCoordinateTooltip: !1,
          seriesStrokeWidthScale: a ? 1.2 : 1,
          xAxisLabel: a ? void 0 : l,
          yAxisLabel: a ? void 0 : u,
        });
      }));
  }))();
}
I();
export {
  N as HalfLifeRelationCaption,
  P as HalfLifeRelationControls,
  F as HalfLifeRelationVisualization,
};
//# sourceMappingURL=visualization-3d4b3d0512d3.js.map
