import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a;
function o() {
  return (o = e(() => {
    (n(),
      (r = t({
        curve: {
          id: `learningBlock.arcLength.stageCurve`,
          defaultMessage: `Choose a smooth curve`,
        },
        partition: {
          id: `learningBlock.arcLength.stagePartition`,
          defaultMessage: `Approximate with segments`,
        },
        triangle: {
          id: `learningBlock.arcLength.stageTriangle`,
          defaultMessage: `Apply the Pythagorean theorem`,
        },
        factor: {
          id: `learningBlock.arcLength.stageFactor`,
          defaultMessage: `Factor out horizontal change (Δx)`,
        },
        sum: {
          id: `learningBlock.arcLength.stageSum`,
          defaultMessage: `Add every short segment`,
        },
        derivative: {
          id: `learningBlock.arcLength.stageDerivative`,
          defaultMessage: `Replace secant slope with the derivative`,
        },
        integral: {
          id: `learningBlock.arcLength.stageIntegral`,
          defaultMessage: `Take the limit to get arc length`,
        },
      })),
      (i = t({
        curveOnly: {
          id: `learningBlock.arcLength.diagramCurveOnlyDescription`,
          defaultMessage: `Smooth curve from a to b. The current geometric proof step is {step}.`,
        },
        partitionedCurve: {
          id: `learningBlock.arcLength.diagramDescription`,
          defaultMessage: `Smooth curve from a to b, approximated by {count, plural, one {# straight segment} other {# straight segments}}. The current geometric proof step is {step}.`,
        },
      })),
      (a = [
        `curve`,
        `partition`,
        `triangle`,
        `factor`,
        `sum`,
        `derivative`,
        `integral`,
      ]));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    ((s = { min: 0, max: 6, step: 1 }),
      (c = s.max - s.min + 1),
      (l = { start: 0.5, end: 5.5 }),
      (u = [
        `y=f(x),\\quad a\\le x\\le b`,
        `L\\approx\\sum_{i=1}^{n}\\Delta s_i`,
        `\\Delta s_i=\\sqrt{(\\Delta x)^2+(\\Delta y_i)^2}`,
        `\\Delta s_i=\\sqrt{1+\\left(\\frac{\\Delta y_i}{\\Delta x}\\right)^2}\\,\\Delta x`,
        `\\sum_i\\Delta s_i=\\sum_{i=1}^{n}\\sqrt{1+\\left(\\frac{\\Delta y_i}{\\Delta x}\\right)^2}\\,\\Delta x`,
        `L\\approx\\sum_{i=1}^{n}\\sqrt{1+\\lvert f'(x_i)\\rvert^2}\\,\\Delta x`,
        `L=\\int_a^b\\sqrt{1+\\lvert f'(x)\\rvert^2}\\,dx`,
      ]),
      (d = [0, 4, 4, 4, 8, 16, 24]),
      (f = (e) => {
        let t = typeof e == `number` ? e : NaN;
        return Number.isFinite(t)
          ? Math.min(s.max, Math.max(s.min, Math.round(t)))
          : s.min;
      }),
      (p = (e) => ({ stage: e.stage === void 0 ? s.min : f(e.stage) })),
      (m = (e, t) => ({
        stage: t.presentationMode === `thumbnail` ? s.max : s.min,
      })),
      (h = (e) => ({
        x: e,
        y: 0.95 + 0.28 * e + 0.7 * Math.sin(0.95 * e - 0.45),
      })),
      (g = (e = 96) =>
        Array.from({ length: e + 1 }, (t, n) =>
          h(l.start + ((l.end - l.start) * n) / e),
        )),
      (_ = (e) => {
        if (!Number.isFinite(e) || e < 1) return [];
        let t = Math.round(e),
          n = (l.end - l.start) / t;
        return Array.from({ length: t }, (e, t) => {
          let r = h(l.start + n * t),
            i = h(l.start + n * (t + 1)),
            a = i.y - r.y;
          return {
            deltaX: n,
            deltaY: a,
            end: i,
            length: Math.hypot(n, a),
            start: r,
          };
        });
      }),
      (v = (e) => {
        let t = f(e),
          n = _(d[t]);
        return n[Math.floor(n.length / 2)] ?? null;
      }));
  }))();
}
export {
  s as a,
  _ as c,
  f as d,
  p as f,
  o as g,
  a as h,
  c as i,
  v as l,
  r as m,
  u as n,
  m as o,
  i as p,
  d as r,
  g as s,
  l as t,
  y as u,
};
//# sourceMappingURL=model-3521525f02fc.js.map
