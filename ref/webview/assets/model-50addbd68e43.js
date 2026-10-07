import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ROTATION_TRANSFORMATION_COORDINATE_PLANE`),
      (n = `rotation-transformation-coordinate-plane-v1`),
      (r = {
        angleDeg: { kind: `number`, defaultValue: 90, min: -180, max: 180 },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = i.parameters.angleDeg),
      (s = { min: o.min, max: o.max, step: 15, defaultValue: o.defaultValue }),
      (c = { x: 0, y: 0 }),
      (l = [
        { name: `A`, x: 2, y: 1 },
        { name: `B`, x: 5, y: 1 },
        { name: `C`, x: 4, y: 3 },
      ]),
      (u = 1e-10),
      (d = (e, t, n) => Math.min(n, Math.max(t, e))),
      (f = (e) => {
        if (Math.abs(e) < u) return 0;
        let t = Math.round(e);
        return Math.abs(e - t) < u ? t : e;
      }),
      (p = (e) => (e * Math.PI) / 180),
      (m = (e) => {
        let t = Number.isFinite(e.angleDeg) ? e.angleDeg : s.defaultValue;
        return { angleDeg: d(t, s.min, s.max) };
      }),
      (h = (e, t, n = c) => {
        let r = p(t),
          i = Math.cos(r),
          a = Math.sin(r),
          o = e.x - n.x,
          s = e.y - n.y;
        return { x: f(n.x + o * i - s * a), y: f(n.y + o * a + s * i) };
      }),
      (g = (e, t) => Math.hypot(t.x - e.x, t.y - e.y)),
      (_ = (e) => {
        let t = m(e),
          n = l.map((e) => ({ ...h(e, t.angleDeg), name: e.name }));
        return {
          ...t,
          center: c,
          preimageVertices: l,
          imageVertices: n,
          guideRadius: g(c, l[0]),
          isOverlap: Math.abs(t.angleDeg) < u,
        };
      }));
  }))();
}
export { i as a, a as i, _ as n, v as r, s as t };
//# sourceMappingURL=model-50addbd68e43.js.map
