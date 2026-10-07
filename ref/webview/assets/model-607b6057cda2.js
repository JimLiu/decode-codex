import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((t = { width: 384, height: 288 }),
      (n = { x: 112, y: 144, width: 160, height: 40 }),
      (r = { x: n.x, y: n.y + n.height / 2 }),
      (i = { x: n.x + n.width, y: n.y + n.height / 2 }),
      (a = { minX: 48, maxX: 336, minY: 88, maxY: 240 }),
      (o = { probeX: 312, probeY: 112 }),
      (s = [
        { apexOffset: 32, endpointOffset: 4, controlReach: 36 },
        { apexOffset: 56, endpointOffset: 12, controlReach: 48 },
        { apexOffset: 80, endpointOffset: 20, controlReach: 60 },
      ]),
      (c = n.y + n.height / 2),
      (l = 12),
      (u = (e, t, r) => {
        let i = e === `above` ? -1 : 1,
          a = c + i * t.endpointOffset,
          o = c + i * t.apexOffset,
          s = n.x + n.width / 2;
        return {
          id: `${e}-${r}`,
          side: e,
          northEndpoint: { x: n.x, y: a },
          northOuterControl: { x: n.x - t.controlReach, y: a },
          northApexControl: { x: n.x - t.controlReach, y: o },
          arrowFrom: { x: s - l, y: o },
          arrowTo: { x: s + l, y: o },
          southApexControl: { x: n.x + n.width + t.controlReach, y: o },
          southOuterControl: { x: n.x + n.width + t.controlReach, y: a },
          southEndpoint: { x: n.x + n.width, y: a },
        };
      }),
      (d = [
        ...s.map((e, t) => u(`above`, e, t)),
        ...s.map((e, t) => u(`below`, e, t)),
      ]),
      (f = 32),
      (p = 67e-5),
      (m = (e, t, n) => Math.min(Math.max(e, t), n)),
      (h = (e, t) => (Number.isFinite(e) ? e : t)),
      (g = (e, t) => Math.abs(e.x - t)),
      (_ = (e, t) => Math.abs(e.y - t)),
      (v = (e) => {
        let t = {
            x: m(h(e.x, o.probeX), a.minX, a.maxX),
            y: m(h(e.y, o.probeY), a.minY, a.maxY),
          },
          r = {
            left: n.x - f,
            right: n.x + n.width + f,
            top: n.y - f,
            bottom: n.y + n.height + f,
          };
        if (!(t.x > r.left && t.x < r.right && t.y > r.top && t.y < r.bottom))
          return t;
        let i = [
          { distance: g(t, r.left), point: { x: r.left, y: t.y } },
          { distance: g(t, r.right), point: { x: r.right, y: t.y } },
          { distance: _(t, r.top), point: { x: t.x, y: r.top } },
          { distance: _(t, r.bottom), point: { x: t.x, y: r.bottom } },
        ];
        return (i.sort((e, t) => e.distance - t.distance), i[0]?.point ?? t);
      }),
      (y = (e) => {
        let t = v({
          x: h(e.probeX ?? NaN, o.probeX),
          y: h(e.probeY ?? NaN, o.probeY),
        });
        return { probeX: t.x, probeY: t.y };
      }),
      (b = (e, t, n) => {
        let r = e.x - t.x,
          i = e.y - t.y,
          a = (r * r + i * i + 256) ** 1.5;
        return { x: (n * r) / a, y: (n * i) / a };
      }),
      (x = (e) => {
        let t = b(e, r, 1),
          n = b(e, i, -1),
          a = t.x + n.x,
          o = t.y + n.y;
        return {
          x: a,
          y: o,
          magnitude: Math.hypot(a, o),
          angleDegrees: (Math.atan2(o, a) * 180) / Math.PI,
        };
      }),
      (S = (e) => (!Number.isFinite(e) || e <= 0 ? 0 : m(e / p, 0, 1))),
      (C = (e) => (e >= 0.67 ? `strong` : e >= 0.25 ? `medium` : `weak`)));
  }))();
}
export {
  v as a,
  S as c,
  t as i,
  w as l,
  d as n,
  C as o,
  n as r,
  x as s,
  o as t,
  y as u,
};
//# sourceMappingURL=model-607b6057cda2.js.map
