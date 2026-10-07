import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ROLLES_THEOREM`),
      (n = `rolles-theorem-v1`),
      (r = `f(a)=f(b)\\implies\\exists\\,c\\in(a,b):f'(c)=0`),
      (i = {
        endpointY: { kind: `number`, defaultValue: -2, min: -10, max: 10 },
        vertexOffset: { kind: `number`, defaultValue: 6, min: -10, max: 10 },
      }),
      (a = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (o(),
      (s = 2),
      (c = { min: -10, max: 10 }),
      (l = 8),
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e, t) => (Number.isFinite(e) ? Number(e) : t)),
      (f = (e, t, n) => {
        if (t - e >= n) return [e, t];
        let r = (e + t) / 2;
        return [r - n / 2, r + n / 2];
      }),
      (p = {
        leftX: -4,
        rightX: 4,
        endpointY: a.parameters.endpointY.defaultValue,
        vertexOffset: a.parameters.vertexOffset.defaultValue,
      }),
      (m = (e) => {
        let t = u(d(e.leftX, p.leftX), c.min, c.max),
          n = u(d(e.rightX, p.rightX), c.min, c.max),
          r = Math.min(t, n),
          i = Math.max(t, n);
        if (i - r < s) {
          let e = (r + i) / 2;
          ((r = u(e - s / 2, c.min, c.max - s)), (i = r + s));
        }
        let o = u(
            d(e.endpointY, p.endpointY),
            a.parameters.endpointY.min,
            a.parameters.endpointY.max,
          ),
          l = u(
            d(e.vertexOffset, p.vertexOffset),
            a.parameters.vertexOffset.min,
            a.parameters.vertexOffset.max,
          );
        return { leftX: r, rightX: i, endpointY: o, vertexOffset: l };
      }),
      (h = (e) => {
        let t = m(e),
          n = (t.leftX + t.rightX) / 2,
          r = (t.rightX - t.leftX) / 2,
          i = t.endpointY + t.vertexOffset,
          a = { x: t.leftX, y: t.endpointY },
          o = { x: t.rightX, y: t.endpointY },
          s = Math.max(1.5, r * 0.35),
          c = Math.max(1.5, Math.abs(t.vertexOffset) * 0.28),
          [u, d] = f(t.leftX - s, t.rightX + s, l),
          [p, h] = f(
            Math.min(t.endpointY, i) - c,
            Math.max(t.endpointY, i) + c,
            l,
          );
        return {
          values: t,
          centerX: n,
          halfWidth: r,
          vertexY: i,
          pointA: a,
          pointB: o,
          stationaryPoint: { x: n, y: i },
          viewport: { xMin: u, xMax: d, yMin: p, yMax: h },
        };
      }));
  }))();
}
export { o as a, m as i, h as n, a as o, g as r, p as t };
//# sourceMappingURL=model-d7d56680b09d.js.map
