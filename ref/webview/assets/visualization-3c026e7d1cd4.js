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
import { o as f, t as p } from "./input-selector-0899bf1ff342.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, r as _, t as v } from "./button-a9047f567576.js";
import { a as y, i as b, n as x, r as S } from "./model-34404a0ff6b5.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (s(),
      (C = i()),
      n(),
      c(),
      _(),
      f(),
      m(),
      b(),
      (w = a()),
      (T = 320),
      (E = 152),
      (D = 24),
      (O = 296),
      (k = 120),
      (A = 100),
      (j = 16),
      (M = 16),
      (N = 0),
      (P = 100),
      (F = [0, 25, 50, 75, 100]),
      (I = {
        axis: `var(--text-secondary)`,
        dot: `var(--text-primary)`,
        mean: `var(--learning-block-color-primary)`,
        median: `var(--learning-block-color-companion)`,
        outlier: `var(--learning-block-color-orange)`,
      }),
      (L = (e) => D + ((e - N) / 100) * 272),
      (R = (e) => {
        let t = [];
        return e
          .map((e, t) => ({ value: e, index: t, x: L(e) }))
          .sort((e, t) => e.x - t.x)
          .map((e) => {
            let n = t.findIndex((t) => t.every((t) => Math.abs(t - e.x) >= M));
            return (
              n === -1 && ((n = t.length), t.push([])),
              t[n].push(e.x),
              { ...e, y: A - Math.min(n, 3) * j }
            );
          });
      }),
      (z = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = y(e),
          i = x(n),
          a = (e) => t.formatNumber(e, { maximumFractionDigits: 1 });
        return (0, w.jsx)(d, {
          reserveLines: 2,
          children: (0, w.jsx)(l, {
            children:
              n.outlierMode === `with`
                ? t.formatMessage(
                    {
                      id: `learningBlock.meanVsMedian.captionWithOutlier`,
                      defaultMessage: `Outlier: mean moves {withoutMean} → {withMean}; median stays {median}`,
                    },
                    {
                      withoutMean: a(i.withoutOutlier.mean),
                      withMean: a(i.withOutlier.mean),
                      median: a(i.withOutlier.median),
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.meanVsMedian.captionWithoutOutlier`,
                      defaultMessage: `No outlier: mean is {mean}; median is {median}`,
                    },
                    {
                      mean: a(i.withoutOutlier.mean),
                      median: a(i.withoutOutlier.median),
                    },
                  ),
          }),
        });
      }),
      (B = ({ values: e, setValues: n }) => {
        "use forget";
        let i = y(e),
          a = i.outlierMode === `with`,
          s = r(),
          c = s.formatMessage({
            id: `learningBlock.meanVsMedian.outlierSetting`,
            defaultMessage: `Outlier setting`,
          }),
          l = s.formatMessage({
            id: `learningBlock.meanVsMedian.withoutOutlier`,
            defaultMessage: `No outlier`,
          }),
          d = s.formatMessage({
            id: `learningBlock.meanVsMedian.withOutlier`,
            defaultMessage: `High outlier`,
          }),
          f = (e) => {
            (0, C.startTransition)(() => {
              n(y(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
            });
          };
        return (0, w.jsxs)(u, {
          children: [
            (0, w.jsx)(p, {
              ariaLabel: c,
              min: 0,
              max: 1,
              step: 1,
              value: +!!a,
              options: [
                { value: 0, label: l },
                { value: 1, label: d },
              ],
              onChange: (e) =>
                f({ ...i, outlierMode: e === 1 ? `with` : `without` }),
            }),
            (0, w.jsx)(g, {
              children: (0, w.jsx)(v, {
                onClick: () => {
                  (0, C.startTransition)(() => {
                    n((e) => {
                      let t = y(e);
                      return y({ ...t, sampleSeed: S(t.sampleSeed) });
                    }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
                  });
                },
                children: (0, w.jsx)(t, {
                  id: `learningBlock.meanVsMedian.newData`,
                  defaultMessage: `New data set`,
                }),
              }),
            }),
          ],
        });
      }),
      (V = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = (0, C.useMemo)(() => x(i), [i.outlierMode, i.sampleSeed]),
          o = t === `thumbnail`,
          s = i.outlierMode === `with`,
          c = R(a.current.values),
          l = L(a.current.mean),
          u = L(a.current.median),
          d = (e) => n.formatNumber(e, { maximumFractionDigits: 1 }),
          f = n.formatList(
            a.current.values.map((e) => n.formatNumber(e)),
            { type: `conjunction` },
          ),
          p = n.formatMessage({
            id: `learningBlock.meanVsMedian.meanLegend`,
            defaultMessage: `Mean`,
          }),
          m = n.formatMessage({
            id: `learningBlock.meanVsMedian.medianLegend`,
            defaultMessage: `Median`,
          }),
          g = s
            ? n.formatMessage(
                {
                  id: `learningBlock.meanVsMedian.visualizationWithOutlierDescription`,
                  defaultMessage: `Number line showing 11 observations with one high outlier: {observations}. The arithmetic mean is {mean}, and the median is {median}.`,
                },
                {
                  mean: d(a.current.mean),
                  median: d(a.current.median),
                  observations: f,
                },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.meanVsMedian.visualizationWithoutOutlierDescription`,
                  defaultMessage: `Number line showing 11 observations without an outlier: {observations}. The arithmetic mean is {mean}, and the median is {median}.`,
                },
                {
                  mean: d(a.current.mean),
                  median: d(a.current.median),
                  observations: f,
                },
              );
        return (0, w.jsxs)(`div`, {
          className: [
            `text-token-text-primary mx-auto flex h-full w-full max-w-[352px] flex-col items-center justify-center`,
            o
              ? `px-6 py-6`
              : `gap-[8px] px-6 py-6 learning-block-wide-safe-spacing`,
          ].join(` `),
          children: [
            o
              ? null
              : (0, w.jsxs)(`div`, {
                  className: `flex min-h-12 w-full max-w-[320px] shrink-0 flex-wrap items-center justify-center gap-x-6 gap-y-1 py-1`,
                  "aria-hidden": `true`,
                  children: [
                    (0, w.jsxs)(`div`, {
                      className: `flex max-w-full items-center justify-center gap-2`,
                      children: [
                        (0, w.jsx)(`svg`, {
                          width: 16,
                          height: 4,
                          viewBox: `0 0 16 4`,
                          "aria-hidden": `true`,
                          className: `h-1 w-4 shrink-0 overflow-visible`,
                          children: (0, w.jsx)(h, {
                            from: { x: 0, y: 2 },
                            to: { x: 16, y: 2 },
                            variant: `solidAccent`,
                            color: I.mean,
                          }),
                        }),
                        (0, w.jsx)(`span`, {
                          className: `text-token-text-secondary min-w-0 text-xs break-words`,
                          children: p,
                        }),
                        (0, w.jsx)(`span`, {
                          className: `text-xs font-semibold tabular-nums`,
                          children: d(a.current.mean),
                        }),
                      ],
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `flex max-w-full items-center justify-center gap-2`,
                      children: [
                        (0, w.jsx)(`svg`, {
                          width: 16,
                          height: 4,
                          viewBox: `0 0 16 4`,
                          "aria-hidden": `true`,
                          className: `h-1 w-4 shrink-0 overflow-visible`,
                          children: (0, w.jsx)(h, {
                            from: { x: 0, y: 2 },
                            to: { x: 16, y: 2 },
                            variant: `guideDashed`,
                            color: I.median,
                            strokeWidth: 2,
                            opacity: 1,
                            dashArray: `4 3`,
                          }),
                        }),
                        (0, w.jsx)(`span`, {
                          className: `text-token-text-secondary min-w-0 text-xs break-words`,
                          children: m,
                        }),
                        (0, w.jsx)(`span`, {
                          className: `text-xs font-semibold tabular-nums`,
                          children: d(a.current.median),
                        }),
                      ],
                    }),
                  ],
                }),
            (0, w.jsxs)(`svg`, {
              width: `100%`,
              height: E,
              viewBox: `0 0 ${T} ${E}`,
              role: `img`,
              "aria-label": g,
              className: [
                `mx-auto block w-full max-w-[320px] overflow-visible`,
                o
                  ? `h-full min-h-0 max-h-[128px] flex-1`
                  : `h-[152px] min-h-[120px] max-h-[152px] flex-1`,
              ].join(` `),
              children: [
                (0, w.jsx)(h, {
                  from: { x: l, y: 16 },
                  to: { x: l, y: k },
                  variant: `solidAccent`,
                  color: I.mean,
                }),
                (0, w.jsx)(h, {
                  from: { x: u, y: 16 },
                  to: { x: u, y: k },
                  variant: `guideDashed`,
                  color: I.median,
                  strokeWidth: 2,
                  opacity: 1,
                  dashArray: `4 3`,
                }),
                c.map((e) => {
                  let t = e.index === a.comparisonIndex,
                    n = s && t;
                  return (0, w.jsx)(
                    `g`,
                    {
                      children: (0, w.jsx)(`circle`, {
                        cx: e.x,
                        cy: e.y,
                        r: n ? 7 : 5,
                        fill: n ? I.outlier : I.dot,
                        "data-observation-value": e.value,
                        "data-observation-role": t ? `comparison` : `ordinary`,
                        className: `transition-[cx,cy,r,fill] duration-300 motion-reduce:transition-none`,
                      }),
                    },
                    e.index,
                  );
                }),
                (0, w.jsx)(h, {
                  from: { x: D, y: k },
                  to: { x: O, y: k },
                  variant: `cappedNeutral`,
                  color: I.axis,
                  strokeWidth: 1.5,
                  capLength: 9,
                }),
                F.map((e) => {
                  let t = L(e);
                  return (0, w.jsxs)(
                    `g`,
                    {
                      children: [
                        e !== N && e !== P
                          ? (0, w.jsx)(h, {
                              from: { x: t, y: 116 },
                              to: { x: t, y: 125 },
                              variant: `solidNeutral`,
                              color: I.axis,
                            })
                          : null,
                        o
                          ? null
                          : (0, w.jsx)(`foreignObject`, {
                              x: t - 20,
                              y: 128,
                              width: 40,
                              height: 20,
                              children: (0, w.jsx)(`div`, {
                                className: `text-token-text-secondary flex h-full w-full items-center justify-center text-center text-xs tabular-nums`,
                                children: n.formatNumber(e),
                              }),
                            }),
                      ],
                    },
                    e,
                  );
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
H();
export {
  z as MeanVsMedianCaption,
  B as MeanVsMedianControls,
  V as MeanVsMedianVisualization,
};
//# sourceMappingURL=visualization-3c026e7d1cd4.js.map
