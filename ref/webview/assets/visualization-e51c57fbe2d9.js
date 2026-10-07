import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { i as a, n as o } from "./visualization-animations-af8398eaaec2.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as l, i as u, r as d } from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./type-72e940cb9aa1.js";
var v, y, b, x, S, C, w, T, E, ee, te, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (_(),
      (v = [
        { name: `Rivera 2018`, shortName: `Rivera '18` },
        { name: `Chen 2019`, shortName: `Chen '19` },
        { name: `Okafor 2020`, shortName: `Okafor '20` },
        { name: `Patel 2022`, shortName: `Patel '22` },
        { name: `Nguyen 2024`, shortName: `Nguyen '24` },
      ]),
      (y = {
        min: g.parameters.effect1.min,
        max: g.parameters.effect1.max,
        step: 0.02,
      }),
      (b = {
        min: g.parameters.weight1.min,
        max: g.parameters.weight1.max,
        step: 1,
      }),
      (x = { min: -2.25, max: 2.25 }),
      (S = 1.96),
      (C = 8),
      (w = {
        selectedStudy: 3,
        effect1: g.parameters.effect1.defaultValue,
        effect2: g.parameters.effect2.defaultValue,
        effect3: g.parameters.effect3.defaultValue,
        effect4: g.parameters.effect4.defaultValue,
        effect5: g.parameters.effect5.defaultValue,
        weight1: g.parameters.weight1.defaultValue,
        weight2: g.parameters.weight2.defaultValue,
        weight3: g.parameters.weight3.defaultValue,
        weight4: g.parameters.weight4.defaultValue,
        weight5: g.parameters.weight5.defaultValue,
      }),
      (T = (e, t, n) => Math.min(Math.max(e, t), n)),
      (E = (e, t, n, r) => T(Number.isFinite(e) ? e : t, n, r)),
      (ee = [`effect1`, `effect2`, `effect3`, `effect4`, `effect5`]),
      (te = [`weight1`, `weight2`, `weight3`, `weight4`, `weight5`]),
      (D = (e) => T(Math.round(e), 0, 4)),
      (O = (e) => ee[D(e)]),
      (k = (e) => te[D(e)]),
      (A = (e) => {
        let t = w;
        return {
          selectedStudy: Math.round(E(e.selectedStudy, t.selectedStudy, 0, 4)),
          effect1: E(
            e.effect1,
            t.effect1,
            g.parameters.effect1.min,
            g.parameters.effect1.max,
          ),
          effect2: E(
            e.effect2,
            t.effect2,
            g.parameters.effect2.min,
            g.parameters.effect2.max,
          ),
          effect3: E(
            e.effect3,
            t.effect3,
            g.parameters.effect3.min,
            g.parameters.effect3.max,
          ),
          effect4: E(
            e.effect4,
            t.effect4,
            g.parameters.effect4.min,
            g.parameters.effect4.max,
          ),
          effect5: E(
            e.effect5,
            t.effect5,
            g.parameters.effect5.min,
            g.parameters.effect5.max,
          ),
          weight1: E(
            e.weight1,
            t.weight1,
            g.parameters.weight1.min,
            g.parameters.weight1.max,
          ),
          weight2: E(
            e.weight2,
            t.weight2,
            g.parameters.weight2.min,
            g.parameters.weight2.max,
          ),
          weight3: E(
            e.weight3,
            t.weight3,
            g.parameters.weight3.min,
            g.parameters.weight3.max,
          ),
          weight4: E(
            e.weight4,
            t.weight4,
            g.parameters.weight4.min,
            g.parameters.weight4.max,
          ),
          weight5: E(
            e.weight5,
            t.weight5,
            g.parameters.weight5.min,
            g.parameters.weight5.max,
          ),
        };
      }),
      (j = (e) => S / Math.sqrt(e)),
      (M = (e) => {
        let t = A(e),
          n = Array.from({ length: 5 }, (e, n) => t[k(n)]),
          r = Array.from({ length: 5 }, (e, n) => t[O(n)]),
          i = n.reduce((e, t) => e + t, 0),
          a = r.reduce((e, t, r) => e + t * n[r], 0) / i,
          o = j(i);
        return {
          values: t,
          studies: v.map((e, t) => {
            let a = r[t],
              o = n[t],
              s = j(o);
            return {
              ...e,
              index: t,
              effect: a,
              weight: o,
              weightPercent: (o / i) * 100,
              ciLow: a - s,
              ciHigh: a + s,
            };
          }),
          totalWeight: i,
          pooledEffect: a,
          pooledCiLow: a - o,
          pooledCiHigh: a + o,
        };
      }),
      (N = (e) => Math.sqrt(e * C)));
  }))();
}
var F, I, L, R, z, B, V, H, U, ne, W, G, K, re, q, J, Y, X, Z, Q, $, ie, ae;
function oe() {
  return (oe = e(() => {
    (c(),
      (F = r()),
      t(),
      l(),
      f(),
      m(),
      o(),
      P(),
      (I = i()),
      (L = 480),
      (R = 432),
      (z = 36),
      (B = 112),
      (V = 400),
      (H = 256),
      (U = 112),
      (ne = 40),
      (W = 304),
      (G = 340),
      (K = 444),
      (re = [-2, -1, 0, 1, 2]),
      (q = 24),
      (J = 272),
      (Y = 192),
      (X = {
        primary: `var(--learning-block-accent)`,
        companion: `var(--learning-block-color-companion)`,
        text: `var(--text-primary)`,
        borderHeavy: `var(--border-heavy)`,
      }),
      (Z = (e) => B + ((e - x.min) / (x.max - x.min)) * 288),
      (Q = (e) => Math.min(Math.max(e, x.min), x.max)),
      ($ = ({
        x: e,
        y: t,
        width: n,
        height: r,
        children: i,
        align: a = `start`,
        className: o,
        color: s = X.text,
      }) =>
        (0, I.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          children: (0, I.jsx)(`div`, {
            className: `flex h-full min-w-0 items-center [overflow-wrap:anywhere] break-words`,
            style: {
              color: s,
              justifyContent:
                a === `center`
                  ? `center`
                  : a === `end`
                    ? `flex-end`
                    : `flex-start`,
              textAlign: a,
            },
            children: (0, I.jsx)(`span`, { className: o, children: i }),
          }),
        })),
      (ie = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = M(e),
          a = i.values,
          o = a.selectedStudy,
          c = i.studies[o],
          l = O(o),
          f = k(o),
          m = (e) => {
            (0, F.startTransition)(() => {
              t(
                (t) => A({ ...t, ...e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          h = r.formatMessage({
            id: `learningBlock.metaAnalysisForestWeights.studyControl`,
            defaultMessage: `Study`,
          }),
          g = r.formatMessage({
            id: `learningBlock.metaAnalysisForestWeights.effectControl`,
            defaultMessage: `Effect estimate`,
          }),
          _ = r.formatMessage({
            id: `learningBlock.metaAnalysisForestWeights.weightControl`,
            defaultMessage: `Study weight`,
          }),
          v = r.formatMessage(
            {
              id: `learningBlock.metaAnalysisForestWeights.studyControlAriaLabel`,
              defaultMessage: `{controlLabel}: {studyName}`,
            },
            { controlLabel: h, studyName: c.name },
          ),
          x = r.formatMessage(
            {
              id: `learningBlock.metaAnalysisForestWeights.effectControlAriaLabel`,
              defaultMessage: `Effect estimate: {studyName}`,
            },
            { studyName: c.name },
          ),
          S = r.formatMessage(
            {
              id: `learningBlock.metaAnalysisForestWeights.weightControlAriaLabel`,
              defaultMessage: `Study weight: {studyName}`,
            },
            { studyName: c.name },
          );
        return (0, I.jsxs)(d, {
          children: [
            (0, I.jsx)(`div`, {
              className: `grid gap-1`,
              children: (0, I.jsx)(p, {
                inputs: [
                  {
                    variable: h,
                    variableFormat: `text`,
                    min: 0,
                    max: 4,
                    step: 1,
                    value: o,
                    options: Array.from({ length: 5 }, (e, t) => ({
                      value: t,
                      label: String(t + 1),
                    })),
                    ariaLabel: v,
                    ariaValueText: c.name,
                    onChange: (e) => m({ selectedStudy: Math.round(e) }),
                  },
                ],
              }),
            }),
            (0, I.jsx)(u, {}),
            (0, I.jsx)(p, {
              inputs: [
                {
                  variable: g,
                  variableFormat: `text`,
                  min: y.min,
                  max: y.max,
                  step: y.step,
                  value: a[l],
                  ariaLabel: x,
                  onChange: (e) => m({ [l]: e }),
                },
                {
                  variable: _,
                  variableFormat: `text`,
                  min: b.min,
                  max: b.max,
                  step: b.step,
                  value: a[f],
                  ariaLabel: S,
                  onChange: (e) => m({ [f]: e }),
                },
              ],
            }),
          ],
        });
      }),
      (ae = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, F.useDeferredValue)(e),
          o = M(i),
          s = a(),
          c = t === `thumbnail`,
          l = o.values.selectedStudy,
          u = s ? { transition: `all 180ms ease-out` } : {},
          d = r.formatNumber(0.95, {
            style: `percent`,
            maximumFractionDigits: 0,
          }),
          f = (e) =>
            r.formatNumber(Math.abs(e) < 0.005 ? 0 : e, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            }),
          p = (e) =>
            r.formatNumber(e / 100, {
              style: `percent`,
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            }),
          m = o.studies
            .map((e) =>
              r.formatMessage(
                {
                  id: `learningBlock.metaAnalysisForestWeights.studyDescription`,
                  defaultMessage: `{studyName}: effect estimate {effect}, {confidenceLevel} confidence interval {low} to {high}, weight {weight}.`,
                },
                {
                  studyName: e.name,
                  effect: f(e.effect),
                  confidenceLevel: d,
                  low: f(e.ciLow),
                  high: f(e.ciHigh),
                  weight: p(e.weightPercent),
                },
              ),
            )
            .join(` `),
          g = r.formatMessage({
            id: `learningBlock.metaAnalysisForestWeights.studyColumn`,
            defaultMessage: `Study`,
          }),
          _ = r.formatMessage(
            {
              id: `learningBlock.metaAnalysisForestWeights.standardizedEffectColumn`,
              defaultMessage: `Effect estimate ({confidenceLevel} confidence interval)`,
            },
            { confidenceLevel: d },
          ),
          v = r.formatMessage({
            id: `learningBlock.metaAnalysisForestWeights.weightColumn`,
            defaultMessage: `Weight`,
          }),
          y = r.formatMessage({
            id: `learningBlock.metaAnalysisForestWeights.noEffect`,
            defaultMessage: `No effect`,
          }),
          b = r.formatMessage({
            id: `learningBlock.metaAnalysisForestWeights.pooledEffect`,
            defaultMessage: `Combined result`,
          }),
          S = r.formatMessage({
            id: `learningBlock.metaAnalysisForestWeights.favorsA`,
            defaultMessage: `Lower effect`,
          }),
          C = r.formatMessage({
            id: `learningBlock.metaAnalysisForestWeights.favorsB`,
            defaultMessage: `Higher effect`,
          }),
          w = r.formatMessage(
            {
              id: `learningBlock.metaAnalysisForestWeights.visualizationDescription`,
              defaultMessage: `Forest plot using a fixed-effect model. {studies}. The combined effect estimate is {pooled}, with {confidenceLevel} confidence interval {low} to {high}. The vertical line at zero represents no effect.`,
            },
            {
              studies: m,
              pooled: f(o.pooledEffect),
              confidenceLevel: d,
              low: f(o.pooledCiLow),
              high: f(o.pooledCiHigh),
            },
          );
        return c
          ? (0, I.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 320 224`,
              role: `img`,
              "aria-label": w,
              className: `mx-auto block h-auto max-h-[224px] w-full max-w-[320px]`,
              children: [
                (0, I.jsx)(h, {
                  from: { x: 160, y: 24 },
                  to: { x: 160, y: 200 },
                  variant: `guideDashed`,
                  color: X.borderHeavy,
                  opacity: 0.65,
                }),
                o.studies.map((e, t) => {
                  let n = 32 + t * 32,
                    r = (e) => q + ((Q(e) - x.min) / (x.max - x.min)) * J,
                    i = N(e.weightPercent) * 0.78;
                  return (0, I.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, I.jsx)(h, {
                          from: { x: r(e.ciLow), y: n },
                          to: { x: r(e.ciHigh), y: n },
                          variant: `cappedNeutral`,
                          color: X.primary,
                          strokeWidth: 2,
                          capLength: 6,
                        }),
                        (0, I.jsx)(`rect`, {
                          x: r(e.effect) - i / 2,
                          y: n - i / 2,
                          width: i,
                          height: i,
                          rx: 1,
                          fill: X.primary,
                        }),
                      ],
                    },
                    e.name,
                  );
                }),
                (0, I.jsx)(`polygon`, {
                  points: [
                    `${q + ((Q(o.pooledCiLow) - x.min) / (x.max - x.min)) * J},${Y}`,
                    `${q + ((Q(o.pooledEffect) - x.min) / (x.max - x.min)) * J},184`,
                    `${q + ((Q(o.pooledCiHigh) - x.min) / (x.max - x.min)) * J},${Y}`,
                    `${q + ((Q(o.pooledEffect) - x.min) / (x.max - x.min)) * J},200`,
                  ].join(` `),
                  fill: X.companion,
                }),
              ],
            })
          : (0, I.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 ${L} ${R}`,
              role: `img`,
              "aria-label": w,
              className: `mx-auto block h-auto max-h-[432px] w-full max-w-[480px]`,
              children: [
                (0, I.jsx)($, {
                  x: B,
                  y: 24,
                  width: 288,
                  height: 40,
                  align: `center`,
                  className: `text-xs font-semibold`,
                  children: _,
                }),
                (0, I.jsx)($, {
                  x: z,
                  y: 64,
                  width: 68,
                  height: 40,
                  className: `text-xs font-semibold`,
                  children: g,
                }),
                (0, I.jsx)($, {
                  x: 384,
                  y: 64,
                  width: 60,
                  height: 40,
                  align: `end`,
                  className: `text-xs font-semibold`,
                  children: v,
                }),
                (0, I.jsx)(h, {
                  from: { x: H, y: 108 },
                  to: { x: H, y: G },
                  variant: `guideDashed`,
                  color: X.borderHeavy,
                  strokeWidth: 1.25,
                  opacity: 0.72,
                }),
                (0, I.jsx)($, {
                  x: 208,
                  y: 64,
                  width: 96,
                  height: 40,
                  align: `center`,
                  className: `text-xs`,
                  children: y,
                }),
                o.studies.map((e, t) => {
                  let n = U + t * ne,
                    r = t === l,
                    i = Z(e.effect),
                    a = Z(Q(e.ciLow)),
                    o = Z(Q(e.ciHigh)),
                    s = N(e.weightPercent);
                  return (0, I.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, I.jsx)(`text`, {
                          x: z,
                          y: n + 4,
                          fill: X.text,
                          className: `text-xs`,
                          children: e.name,
                        }),
                        (0, I.jsx)(h, {
                          from: { x: a, y: n },
                          to: { x: o, y: n },
                          variant: `cappedNeutral`,
                          color: X.primary,
                          strokeWidth: 2,
                          capLength: 8,
                          style: u,
                        }),
                        (0, I.jsx)(`rect`, {
                          x: i - s / 2,
                          y: n - s / 2,
                          width: s,
                          height: s,
                          rx: 1.5,
                          fill: X.primary,
                          opacity: r ? 1 : 0.72,
                          style: u,
                        }),
                        (0, I.jsx)(`text`, {
                          x: K,
                          y: n + 4,
                          textAnchor: `end`,
                          fill: X.text,
                          className: `text-xs`,
                          children: p(e.weightPercent),
                        }),
                      ],
                    },
                    e.name,
                  );
                }),
                (0, I.jsx)($, {
                  x: z,
                  y: 284,
                  width: 68,
                  height: 40,
                  className: `text-xs font-semibold`,
                  color: X.text,
                  children: b,
                }),
                (0, I.jsx)(`polygon`, {
                  points: [
                    `${Z(Q(o.pooledCiLow))},${W}`,
                    `${Z(Q(o.pooledEffect))},296`,
                    `${Z(Q(o.pooledCiHigh))},${W}`,
                    `${Z(Q(o.pooledEffect))},312`,
                  ].join(` `),
                  fill: X.companion,
                  style: u,
                }),
                (0, I.jsx)(`text`, {
                  x: K,
                  y: 308,
                  textAnchor: `end`,
                  fill: X.text,
                  className: `text-xs font-semibold`,
                  children: r.formatNumber(1, {
                    style: `percent`,
                    maximumFractionDigits: 0,
                  }),
                }),
                (0, I.jsx)(h, {
                  from: { x: B, y: G },
                  to: { x: V, y: G },
                  variant: `solidNeutral`,
                  color: X.borderHeavy,
                }),
                re.map((e) => {
                  let t = Z(e);
                  return (0, I.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, I.jsx)(h, {
                          from: { x: t, y: G },
                          to: { x: t, y: 348 },
                          variant: `solidNeutral`,
                          color: X.borderHeavy,
                        }),
                        (0, I.jsx)(`text`, {
                          x: t,
                          y: 364,
                          textAnchor: `middle`,
                          fill: X.text,
                          className: `text-xs`,
                          children: r.formatNumber(e, {
                            maximumFractionDigits: 0,
                          }),
                        }),
                      ],
                    },
                    `tick-${e}`,
                  );
                }),
                (0, I.jsx)($, {
                  x: B,
                  y: 368,
                  width: 136,
                  height: 32,
                  className: `text-xs`,
                  children: S,
                }),
                (0, I.jsx)($, {
                  x: 264,
                  y: 368,
                  width: 136,
                  height: 32,
                  align: `end`,
                  className: `text-xs`,
                  children: C,
                }),
              ],
            });
      }));
  }))();
}
oe();
export {
  ie as MetaAnalysisForestWeightsControls,
  ae as MetaAnalysisForestWeightsVisualization,
};
//# sourceMappingURL=visualization-e51c57fbe2d9.js.map
