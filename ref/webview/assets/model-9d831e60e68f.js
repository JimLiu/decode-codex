import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `KNN_NEIGHBOR_VOTING`),
      (n = `knn-neighbor-voting-v1`),
      (r = {
        k: { kind: `integer`, defaultValue: 5, min: 1, max: 9 },
        queryX: { kind: `number`, defaultValue: 5.2, min: 0, max: 10 },
        queryY: { kind: `number`, defaultValue: 3.3, min: 0, max: 10 },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = {
        xMin: i.parameters.queryX.min,
        xMax: i.parameters.queryX.max,
        yMin: i.parameters.queryY.min,
        yMax: i.parameters.queryY.max,
      }),
      (s = { min: i.parameters.k.min, max: i.parameters.k.max, step: 1 }),
      (c = [
        { id: `a1`, x: 1.4, y: 2, className: `a` },
        { id: `a2`, x: 2.5, y: 3.1, className: `a` },
        { id: `a3`, x: 1.9, y: 5.1, className: `a` },
        { id: `a4`, x: 3.6, y: 4.3, className: `a` },
        { id: `a5`, x: 4.2, y: 6, className: `a` },
        { id: `a6`, x: 3.1, y: 7.7, className: `a` },
        { id: `a7`, x: 5, y: 5.2, className: `a` },
        { id: `a8`, x: 4.6, y: 2.3, className: `a` },
        { id: `b1`, x: 8.4, y: 2, className: `b` },
        { id: `b2`, x: 7.2, y: 3.1, className: `b` },
        { id: `b3`, x: 8.1, y: 4.9, className: `b` },
        { id: `b4`, x: 6.5, y: 5, className: `b` },
        { id: `b5`, x: 6.1, y: 6.8, className: `b` },
        { id: `b6`, x: 7.5, y: 7.6, className: `b` },
        { id: `b7`, x: 5.4, y: 4.5, className: `b` },
        { id: `b8`, x: 6.2, y: 2, className: `b` },
      ]),
      (l = (e, t, n) => Math.min(Math.max(e, t), n)),
      (u = (e, t, n, r) => l(Number.isFinite(e) ? e : t, n, r)),
      (d = {
        k: i.parameters.k.defaultValue,
        queryX: i.parameters.queryX.defaultValue,
        queryY: i.parameters.queryY.defaultValue,
      }),
      (f = { ...d }),
      (p = (e) => ({
        k: Math.round(u(e.k, d.k, i.parameters.k.min, i.parameters.k.max)),
        queryX: u(e.queryX, d.queryX, o.xMin, o.xMax),
        queryY: u(e.queryY, d.queryY, o.yMin, o.yMax),
      })),
      (m = (e, t, n = c) => {
        let r = l(Math.round(t), 1, n.length),
          i = n
            .map((t) => ({
              ...t,
              distanceSquared: (t.x - e.x) ** 2 + (t.y - e.y) ** 2,
            }))
            .sort(
              (e, t) =>
                e.distanceSquared - t.distanceSquared ||
                e.id.localeCompare(t.id),
            )
            .slice(0, r),
          a = i.reduce((e, t) => ((e[t.className] += 1), e), { a: 0, b: 0 });
        return {
          neighbors: i,
          votes: a,
          winner: a.a === a.b ? `tie` : a.a > a.b ? `a` : `b`,
          radius: Math.sqrt(i.at(-1)?.distanceSquared ?? 0),
        };
      }));
  }))();
}
export {
  m as a,
  a as c,
  c as i,
  i as l,
  o as n,
  h as o,
  s as r,
  p as s,
  f as t,
};
//# sourceMappingURL=model-9d831e60e68f.js.map
