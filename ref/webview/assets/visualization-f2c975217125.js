import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
} from "./model-2470e84b6d61.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((x = r()),
      t(),
      a(),
      u(),
      m(),
      f(),
      y(),
      (S = i()),
      (C = 432),
      (w = 680),
      (T = 248),
      (E = 32),
      (D = 198),
      (O = 82),
      (k = 4.5),
      (A = 180),
      (j = {
        accent: `var(--learning-block-accent)`,
        curve: `var(--learning-block-color-primary)`,
        companion: `var(--learning-block-color-companion)`,
        axis: `var(--text-secondary)`,
      }),
      (M = (e, t) => E + ((e + k) / (2 * k)) * (t - 64)),
      (N = (e, t, n = 2) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (P = (e, t) =>
        t < 0.001
          ? e.formatMessage({
              id: `learningBlock.twoSampleTTest.pValueBelowThreshold`,
              defaultMessage: `p < 0.001`,
            })
          : e.formatMessage(
              {
                id: `learningBlock.twoSampleTTest.pValue`,
                defaultMessage: `p = {p}`,
              },
              { p: N(e, t, 3) },
            )),
      (F = (e, t) => {
        let n = g(0, e),
          r = [];
        for (let i = 0; i <= A; i += 1) {
          let a = -4.5 + (i / A) * 2 * k;
          r.push({ x: M(a, t), y: D - (g(a, e) / n) * 116 });
        }
        return { peak: n, points: r };
      }),
      (I = (e, t, n, r, i) => {
        let a = [`M ${M(e, i)} ${D}`];
        for (let o = 0; o <= 80; o += 1) {
          let s = e + (o / 80) * (t - e),
            c = D - (g(s, n) / r) * 116;
          a.push(`L ${M(s, i)} ${c}`);
        }
        return (a.push(`L ${M(t, i)} ${D} Z`), a.join(` `));
      }),
      (L = ({ values: e, setValues: t }) => {
        let r = n(),
          i = _(e);
        return (0, S.jsx)(s, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.twoSampleTTest.controlHelp`,
            defaultMessage: `Adjust the signed difference or its standard error to compare the observed result with the two-sided null distribution.`,
          }),
          children: (0, S.jsx)(d, {
            inputs: [
              l(
                `meanDifference`,
                { ...v, step: 0.05, variable: `\\bar{x}_1-\\bar{x}_2` },
                i,
                t,
                {
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.twoSampleTTest.meanDifferenceControl`,
                    defaultMessage: `Observed difference between group means`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.twoSampleTTest.meanDifferenceValue`,
                      defaultMessage: `Group 1 minus group 2 is {difference}`,
                    },
                    { difference: N(r, i.meanDifference) },
                  ),
                },
              ),
              l(`standardError`, { ...b, step: 0.05, variable: `SE` }, i, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.twoSampleTTest.standardErrorControl`,
                  defaultMessage: `Standard error of the observed difference`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.twoSampleTTest.standardErrorValue`,
                    defaultMessage: `Standard error {standardError}`,
                  },
                  { standardError: N(r, i.standardError) },
                ),
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = n(),
          r = _(e),
          i =
            r.pValue < 0.01
              ? t.formatMessage({
                  id: `learningBlock.twoSampleTTest.strongEvidence`,
                  defaultMessage: `strong evidence against equal population means`,
                })
              : r.pValue < 0.05
                ? t.formatMessage({
                    id: `learningBlock.twoSampleTTest.evidence`,
                    defaultMessage: `evidence against equal population means`,
                  })
                : t.formatMessage({
                    id: `learningBlock.twoSampleTTest.insufficientEvidence`,
                    defaultMessage: `insufficient evidence that the population means differ`,
                  });
        return (0, S.jsx)(c, {
          children: (0, S.jsx)(o, {
            content: t.formatMessage(
              {
                id: `learningBlock.twoSampleTTest.caption`,
                defaultMessage: `t = {t}, {p}: {evidence}`,
              },
              { t: N(t, r.tStatistic), p: P(t, r.pValue), evidence: i },
            ),
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = _(e),
          a = t === `thumbnail`,
          o = (0, x.useRef)(null),
          [s, c] = (0, x.useState)(!1);
        (0, x.useEffect)(() => {
          let e = o.current;
          if (a || !e) return;
          let t = () => c(e.clientWidth >= 448);
          t();
          let n = new ResizeObserver(t);
          return (n.observe(e), () => n.disconnect());
        }, [a]);
        let l = s && !a ? w : C,
          u = l - E,
          d = Math.abs(i.tStatistic),
          { peak: f, points: m } = (0, x.useMemo)(
            () => F(i.degreesOfFreedom, l),
            [i.degreesOfFreedom, l],
          ),
          y = Math.min(d, k),
          b = D - (g(y, i.degreesOfFreedom) / f) * 116,
          A = Math.min(b, 184),
          L = M(-y, l),
          R = M(y, l),
          z = M(0, l),
          B = (Math.abs(i.meanDifference) / v.max) * (s && !a ? 104 : 66),
          V = z + Math.sign(i.meanDifference || 1) * B,
          H = z - Math.sign(i.meanDifference || 1) * B,
          U = r.formatMessage(
            {
              id: `learningBlock.twoSampleTTest.visualizationDescription`,
              defaultMessage: `Two independent sample means differ by {difference}, with standard error {standardError}. The null t distribution is centered at zero. The observed t statistic is {t}; both tails beyond plus or minus {magnitude} are shaded, giving {p}.`,
            },
            {
              difference: N(r, i.meanDifference),
              standardError: N(r, i.standardError),
              t: N(r, i.tStatistic),
              magnitude: N(r, d),
              p: P(r, i.pValue),
            },
          ),
          W = N(r, d),
          G = !a && d >= 0.7,
          K = i.meanDifference === 0;
        return (0, S.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center ${a ? `p-1` : `px-4 pb-3`}`,
          "data-learning-block-wide-width": `42.5rem`,
          "data-two-sample-t-test-visualization": !0,
          children: (0, S.jsxs)(`div`, {
            ref: o,
            className: `relative h-full max-h-[270px] w-full max-w-[680px]`,
            children: [
              a
                ? null
                : (0, S.jsxs)(`div`, {
                    className: `absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-4 text-xs`,
                    children: [
                      (0, S.jsx)(`span`, {
                        className: `text-token-text-secondary`,
                        children: r.formatMessage(
                          {
                            id: `learningBlock.twoSampleTTest.rawDifference`,
                            defaultMessage: `Group 1 − Group 2: {difference}`,
                          },
                          { difference: N(r, i.meanDifference) },
                        ),
                      }),
                      (0, S.jsx)(`span`, {
                        className: `text-token-text-secondary`,
                        children: r.formatMessage(
                          {
                            id: `learningBlock.twoSampleTTest.degreesOfFreedom`,
                            defaultMessage: `Welch df {df}`,
                          },
                          { df: N(r, i.degreesOfFreedom, 1) },
                        ),
                      }),
                    ],
                  }),
              (0, S.jsxs)(`svg`, {
                viewBox: a ? `0 42 ${C} 182` : `0 0 ${l} ${T}`,
                width: `100%`,
                height: `100%`,
                preserveAspectRatio: `xMidYMid meet`,
                role: `img`,
                "aria-label": U,
                className: `block h-full w-full`,
                children: [
                  a
                    ? null
                    : (0, S.jsxs)(S.Fragment, {
                        children: [
                          (0, S.jsx)(p, {
                            from: { x: H, y: 50 },
                            to: { x: V, y: 50 },
                            variant: `cappedNeutral`,
                            color: j.companion,
                          }),
                          K
                            ? null
                            : (0, S.jsx)(`circle`, {
                                cx: H,
                                cy: 50,
                                r: 4,
                                fill: j.companion,
                              }),
                          (0, S.jsx)(`circle`, {
                            cx: V,
                            cy: 50,
                            r: 4,
                            fill: j.accent,
                          }),
                          (0, S.jsx)(p, {
                            from: { x: V, y: 48 },
                            to: { x: V, y: 52 },
                            variant: `solidAccent`,
                            color: j.accent,
                            label: K ? `x̄₁ = x̄₂` : `x̄₁`,
                            labelPlacement: `above`,
                            labelColor: `var(--text-primary)`,
                          }),
                          K
                            ? null
                            : (0, S.jsx)(p, {
                                from: { x: H, y: 48 },
                                to: { x: H, y: 52 },
                                variant: `solidAccent`,
                                color: j.companion,
                                label: `x̄₂`,
                                labelPlacement: `above`,
                                labelColor: `var(--text-primary)`,
                              }),
                        ],
                      }),
                  (0, S.jsx)(`path`, {
                    d: I(-4.5, -y, i.degreesOfFreedom, f, l),
                    fill: j.accent,
                    fillOpacity: a ? 0.58 : 0.42,
                  }),
                  (0, S.jsx)(`path`, {
                    d: I(y, k, i.degreesOfFreedom, f, l),
                    fill: j.accent,
                    fillOpacity: a ? 0.58 : 0.42,
                  }),
                  (0, S.jsx)(h, {
                    points: m,
                    variant: `solidAccent`,
                    color: j.curve,
                    strokeWidth: a ? 4 : 2.5,
                  }),
                  (0, S.jsx)(p, {
                    from: { x: E, y: D },
                    to: { x: u, y: D },
                    variant: `solidNeutral`,
                    color: j.axis,
                  }),
                  (0, S.jsx)(p, {
                    from: { x: z, y: D },
                    to: { x: z, y: O },
                    variant: `guideDashed`,
                    color: j.axis,
                    opacity: 0.58,
                  }),
                  a
                    ? null
                    : (0, S.jsxs)(S.Fragment, {
                        children: [
                          (0, S.jsx)(p, {
                            from: { x: z, y: D },
                            to: { x: z, y: 200 },
                            variant: `solidNeutral`,
                            color: j.axis,
                            label: `0`,
                            labelPlacement: `below`,
                            labelColor: `var(--text-primary)`,
                          }),
                          (0, S.jsx)(p, {
                            from: { x: u - 2, y: D },
                            to: { x: u, y: D },
                            variant: `solidNeutral`,
                            color: j.axis,
                            label: `t`,
                            labelPlacement: `right`,
                            labelColor: `var(--text-secondary)`,
                          }),
                        ],
                      }),
                  y > 0
                    ? (0, S.jsxs)(S.Fragment, {
                        children: [
                          (0, S.jsx)(p, {
                            from: { x: L, y: 202 },
                            to: { x: L, y: A },
                            variant:
                              i.tStatistic < 0 ? `solidAccent` : `guideDashed`,
                            color: j.accent,
                            opacity: i.tStatistic < 0 ? 1 : 0.72,
                            label: G ? `−${W}` : void 0,
                            labelPlacement: `below`,
                            labelColor: `var(--text-secondary)`,
                          }),
                          (0, S.jsx)(p, {
                            from: { x: R, y: 202 },
                            to: { x: R, y: A },
                            variant:
                              i.tStatistic > 0 ? `solidAccent` : `guideDashed`,
                            color: j.accent,
                            opacity: i.tStatistic > 0 ? 1 : 0.72,
                            label: G ? `+${W}` : void 0,
                            labelPlacement: `below`,
                            labelColor: `var(--text-secondary)`,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
B();
export {
  R as TwoSampleTTestCaption,
  L as TwoSampleTTestControls,
  z as TwoSampleTTestVisualization,
};
//# sourceMappingURL=visualization-f2c975217125.js.map
