import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `SHADOW_PRICE`),
      (n = `shadow-price-v1`),
      (r = `P = 3x + 4y`),
      (i = {
        resourceLimit: { kind: `number`, defaultValue: 12, min: 8, max: 18 },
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
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (o(),
      (s = {
        min: a.parameters.resourceLimit.min,
        max: a.parameters.resourceLimit.max,
        step: 1,
        defaultValue: a.parameters.resourceLimit.defaultValue,
      }),
      (c = { a: 2, b: 1, c: 12 }),
      (l = { x: 3, y: 4 }),
      (u = 5 / 3),
      (d = 1e-9),
      (f = (e, t, n) => Math.min(n, Math.max(t, e))),
      (p = (e) =>
        Number.isFinite(e)
          ? f(e ?? s.defaultValue, s.min, s.max)
          : s.defaultValue),
      (m = (e) => ({ resourceLimit: p(e.resourceLimit) })),
      (h = (e, t) => {
        let n = e.a * t.b - t.a * e.b;
        return Math.abs(n) <= d
          ? null
          : { x: (e.c * t.b - t.c * e.b) / n, y: (e.a * t.c - t.a * e.c) / n };
      }),
      (g = (e, t) =>
        e.x >= -1e-9 &&
        e.y >= -1e-9 &&
        c.a * e.x + c.b * e.y <= c.c + d &&
        e.x + 2 * e.y <= t + d),
      (_ = (e) =>
        e.filter(
          (t, n) =>
            e.findIndex(
              (e) => Math.abs(e.x - t.x) <= d && Math.abs(e.y - t.y) <= d,
            ) === n,
        )),
      (v = (e) => {
        let t = [
            { a: 1, b: 0, c: 0 },
            { a: 0, b: 1, c: 0 },
            c,
            { a: 1, b: 2, c: e },
          ],
          n = [];
        t.forEach((r, i) => {
          t.slice(i + 1).forEach((t) => {
            let i = h(r, t);
            i &&
              g(i, e) &&
              n.push({
                x: Math.abs(i.x) <= d ? 0 : i.x,
                y: Math.abs(i.y) <= d ? 0 : i.y,
              });
          });
        });
        let r = _(n),
          i = r.reduce(
            (e, t) => ({ x: e.x + t.x / r.length, y: e.y + t.y / r.length }),
            { x: 0, y: 0 },
          );
        return r.sort(
          (e, t) =>
            Math.atan2(e.y - i.y, e.x - i.x) - Math.atan2(t.y - i.y, t.x - i.x),
        );
      }),
      (y = (e) => l.x * e.x + l.y * e.y),
      (b = (e) => {
        let { resourceLimit: t } = m(e),
          n = v(t),
          r = n.reduce((e, t) => (y(t) > y(e) ? t : e));
        return {
          resourceLimit: t,
          feasibleVertices: n,
          optimum: r,
          maximumProfit: y(r),
          shadowPrice: u,
        };
      }),
      (x = (e, t) => {
        let n = [];
        if (Math.abs(e.b) > d)
          for (let r of [t.xMin, t.xMax]) {
            let i = (e.c - e.a * r) / e.b;
            i >= t.yMin - d &&
              i <= t.yMax + d &&
              n.push({ x: r, y: f(i, t.yMin, t.yMax) });
          }
        if (Math.abs(e.a) > d)
          for (let r of [t.yMin, t.yMax]) {
            let i = (e.c - e.b * r) / e.a;
            i >= t.xMin - d &&
              i <= t.xMax + d &&
              n.push({ x: f(i, t.xMin, t.xMax), y: r });
          }
        let r = _(n);
        return r.length < 2 ? null : { from: r[0], to: r[1] };
      }));
  }))();
}
export {
  x as a,
  o as c,
  b as i,
  a as l,
  l as n,
  S as o,
  s as r,
  m as s,
  c as t,
};
//# sourceMappingURL=model-f675b47b1a69.js.map
