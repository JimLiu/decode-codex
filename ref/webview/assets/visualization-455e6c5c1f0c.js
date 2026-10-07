import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { n as d, t as f } from "./type-c3de85d12da6.js";
var p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      l(),
      f(),
      (p = i()),
      (m = d.parameters.meanPosition),
      (h = d.parameters.measurementSpread),
      (g = { min: 0, max: 1, step: 1 }),
      (_ = { min: 0, max: 1, step: 1 }),
      (v = { width: 384, height: 320 }),
      (y = { x: 192, y: 128 }),
      (b = 160),
      (x = { x: 36, y: -8 }),
      (S = { small: 10, large: 40 }),
      (C = `var(--learning-block-accent-surface)`),
      (w = `var(--white)`),
      (T = `var(--learning-block-accent)`),
      (E = [
        { radiusRatio: 1, fill: C },
        { radiusRatio: 0.8, fill: w },
        { radiusRatio: 0.6, fill: C },
        { radiusRatio: 0.4, fill: w },
        { radiusRatio: 0.2, fill: C },
      ]),
      (D = [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: -1, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: -1 },
        { x: 0.72, y: 0.72 },
        { x: -0.72, y: 0.72 },
        { x: 0.72, y: -0.72 },
        { x: -0.72, y: -0.72 },
      ]),
      (O = {
        "accurate-and-precise": t({
          id: `learningBlock.accuracyPrecision.classification.accurateAndPrecise`,
          defaultMessage: `Accurate and precise`,
        }),
        "accurate-not-precise": t({
          id: `learningBlock.accuracyPrecision.classification.accurateNotPrecise`,
          defaultMessage: `Accurate but not precise`,
        }),
        "precise-not-accurate": t({
          id: `learningBlock.accuracyPrecision.classification.preciseNotAccurate`,
          defaultMessage: `Precise but not accurate`,
        }),
        neither: t({
          id: `learningBlock.accuracyPrecision.classification.neither`,
          defaultMessage: `Neither accurate nor precise`,
        }),
      }),
      (k = (e, t) => (t.allowedValues.includes(e ?? ``) ? e : t.defaultValue)),
      (A = (e) => {
        let t = k(e.meanPosition, m),
          n = k(e.measurementSpread, h),
          r;
        return (
          (r =
            t === `centered` && n === `small`
              ? `accurate-and-precise`
              : t === `centered`
                ? `accurate-not-precise`
                : n === `small`
                  ? `precise-not-accurate`
                  : `neither`),
          { classification: r, meanPosition: t, measurementSpread: n }
        );
      }),
      (j = (e, t) => {
        let n = e === `centered` ? { x: 0, y: 0 } : x,
          r = t === `small` ? S.small : S.large;
        return D.map((e) => ({ x: n.x + e.x * r, y: n.y + e.y * r }));
      }),
      (M = (e, t) => e.formatMessage(O[t])),
      (N = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = A(e),
          o = n.formatMessage({
            id: `learningBlock.accuracyPrecision.control.centered`,
            defaultMessage: `On target`,
          }),
          s = n.formatMessage({
            id: `learningBlock.accuracyPrecision.control.offset`,
            defaultMessage: `Off target`,
          }),
          l = n.formatMessage({
            id: `learningBlock.accuracyPrecision.control.small`,
            defaultMessage: `Tight`,
          }),
          d = n.formatMessage({
            id: `learningBlock.accuracyPrecision.control.large`,
            defaultMessage: `Wide`,
          });
        return (0, p.jsx)(c, {
          children: (0, p.jsx)(u, {
            inputs: [
              {
                variable: n.formatMessage({
                  id: `learningBlock.accuracyPrecision.control.meanPosition`,
                  defaultMessage: `Average position`,
                }),
                variableFormat: `text`,
                ...g,
                value: i.meanPosition === `centered` ? 0 : 1,
                options: [
                  { value: 0, label: o },
                  { value: 1, label: s },
                ],
                ariaLabel: n.formatMessage({
                  id: `learningBlock.accuracyPrecision.control.meanPositionAria`,
                  defaultMessage: `Average position relative to the reference value`,
                }),
                onChange: (n) =>
                  t(
                    {
                      ...e,
                      meanPosition: n === 0 ? `centered` : `offset`,
                      measurementSpread: i.measurementSpread,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: n.formatMessage({
                  id: `learningBlock.accuracyPrecision.control.measurementSpread`,
                  defaultMessage: `Measurement spread`,
                }),
                variableFormat: `text`,
                ..._,
                value: i.measurementSpread === `small` ? 0 : 1,
                options: [
                  { value: 0, label: l },
                  { value: 1, label: d },
                ],
                ariaLabel: n.formatMessage({
                  id: `learningBlock.accuracyPrecision.control.measurementSpreadAria`,
                  defaultMessage: `How closely repeated measurements are grouped`,
                }),
                onChange: (n) =>
                  t(
                    {
                      ...e,
                      meanPosition: i.meanPosition,
                      measurementSpread: n === 0 ? `small` : `large`,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = A(e),
          a = t === `thumbnail`,
          o = a ? b : y.y,
          s = j(i.meanPosition, i.measurementSpread),
          c = M(n, i.classification),
          l = n.formatMessage(
            {
              id: `learningBlock.accuracyPrecision.singleTargetVisualizationDescription`,
              defaultMessage: `A bullseye target shows repeated measurements classified as {classification}. The bullseye represents the reference value. Accuracy is shown by how close the average position is to the bullseye. Precision is shown by the measurement spread.`,
            },
            { classification: c },
          );
        return (0, p.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, p.jsx)(`svg`, {
            viewBox: `0 0 ${v.width} ${v.height}`,
            width: `100%`,
            height: `100%`,
            role: `img`,
            "aria-label": l,
            className: a
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[380px] max-w-[560px]`,
            children: (0, p.jsxs)(`g`, {
              "data-accuracy-precision-target": i.classification,
              children: [
                E.map((e) =>
                  (0, p.jsx)(
                    `circle`,
                    { cx: y.x, cy: o, r: 104 * e.radiusRatio, fill: e.fill },
                    e.radiusRatio,
                  ),
                ),
                s.map((e, t) =>
                  (0, p.jsx)(
                    `circle`,
                    { cx: y.x + e.x, cy: o + e.y, r: a ? 3.5 : 4, fill: T },
                    t,
                  ),
                ),
                a
                  ? null
                  : (0, p.jsx)(`foreignObject`, {
                      x: y.x - 160,
                      y: y.y + 120,
                      width: 320,
                      height: 48,
                      children: (0, p.jsx)(`div`, {
                        "data-accuracy-precision-label": i.classification,
                        lang: n.locale,
                        className: `flex h-full w-full items-start justify-center px-1 text-center [overflow-wrap:anywhere] hyphens-auto`,
                        style: { color: `var(--learning-block-color-primary)` },
                        children: (0, p.jsx)(`span`, {
                          className: `text-xs font-semibold`,
                          children: c,
                        }),
                      }),
                    }),
              ],
            }),
          }),
        });
      }));
  }))();
}
F();
export { N as AccuracyPrecisionControls, P as AccuracyPrecisionVisualization };
//# sourceMappingURL=visualization-455e6c5c1f0c.js.map
