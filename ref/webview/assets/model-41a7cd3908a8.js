import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ELEMENTARY_ROW_OPERATIONS`),
      (n = `elementary-row-operations-v1`),
      (r = `\\left[A\\mid\\mathbf{b}\\right]\\sim\\left[I\\mid\\mathbf{x}\\right]`),
      (i = {
        solutionX: { kind: `number`, defaultValue: 1, min: -2, max: 2 },
        solutionY: { kind: `number`, defaultValue: 2, min: -2, max: 2 },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (o(),
      (s = { xDomain: [-4.9, 4.9], yDomain: [-3, 3] }),
      (c = {
        solutionX: a.parameters.solutionX.defaultValue,
        solutionY: a.parameters.solutionY.defaultValue,
        step: 0,
      }),
      (l = (e, t, n) => Math.min(n, Math.max(t, e))),
      (u = (e) => (Object.is(e, -0) || Math.abs(e) < 1e-10 ? 0 : e)),
      (d = (e, t) =>
        Number.isFinite(e) ? l(e, t.min, t.max) : t.defaultValue),
      (f = (e) => ({
        solutionX: d(e.solutionX, a.parameters.solutionX),
        solutionY: d(e.solutionY, a.parameters.solutionY),
        step: Number.isFinite(e.step) ? l(Math.round(e.step), 0, 3) : 0,
      })),
      (p = (e) => {
        let t = f(e),
          { solutionX: n, solutionY: r, step: i } = t;
        return {
          values: t,
          rows: [
            {
              xCoefficient: 1,
              yCoefficient: i === 3 ? 0 : 2,
              constant: u(i === 3 ? n : n + 2 * r),
            },
            i === 0
              ? { xCoefficient: 3, yCoefficient: -1, constant: u(3 * n - r) }
              : i === 1
                ? { xCoefficient: 0, yCoefficient: -7, constant: u(-7 * r) }
                : { xCoefficient: 0, yCoefficient: 1, constant: u(r) },
          ],
          operation:
            i === 0
              ? null
              : i === 1
                ? `R_2\\leftarrow R_2-3R_1`
                : i === 2
                  ? `R_2\\leftarrow-\\frac{1}{7}R_2`
                  : `R_1\\leftarrow R_1-2R_2`,
          solution: { x: n, y: r },
        };
      }),
      (m = (e, t = s) => {
        let [n, r] = t.xDomain,
          [i, a] = t.yDomain,
          o = 1e-9,
          c = [],
          d = (e) => {
            e.x < n - o ||
              e.x > r + o ||
              e.y < i - o ||
              e.y > a + o ||
              c.some(
                (t) => Math.abs(t.x - e.x) < o && Math.abs(t.y - e.y) < o,
              ) ||
              c.push({ x: u(l(e.x, n, r)), y: u(l(e.y, i, a)) });
          };
        if (
          (Math.abs(e.yCoefficient) > o &&
            (d({ x: n, y: (e.constant - e.xCoefficient * n) / e.yCoefficient }),
            d({ x: r, y: (e.constant - e.xCoefficient * r) / e.yCoefficient })),
          Math.abs(e.xCoefficient) > o &&
            (d({ x: (e.constant - e.yCoefficient * i) / e.xCoefficient, y: i }),
            d({ x: (e.constant - e.yCoefficient * a) / e.xCoefficient, y: a })),
          c.length < 2)
        )
          return null;
        let f = -1,
          p = null;
        for (let e = 0; e < c.length; e++)
          for (let t = e + 1; t < c.length; t++) {
            let n = c[e],
              r = c[t],
              i = Math.hypot(n.x - r.x, n.y - r.y);
            i > f && ((f = i), (p = { from: n, to: r }));
          }
        return p;
      }));
  }))();
}
export { h as a, a as c, m as i, s as n, f as o, p as r, o as s, c as t };
//# sourceMappingURL=model-41a7cd3908a8.js.map
