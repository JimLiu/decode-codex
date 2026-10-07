import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((t = { width: 720, height: 340 }),
      (n = { x: 270, y: 155 }),
      (r = 52.25),
      (i = { neighborX: 535, neighborY: 165, neighborAngle: -127.75 }),
      (a = {
        x: { min: 470, max: 620 },
        y: { min: 105, max: 190 },
        angle: { min: -180, max: 180 },
      }),
      (o = (e, t, n) => Math.min(n, Math.max(t, e))),
      (s = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (c = (e) => (e * Math.PI) / 180),
      (l = (e) => ({
        neighborX: o(s(e.neighborX, i.neighborX), a.x.min, a.x.max),
        neighborY: o(s(e.neighborY, i.neighborY), a.y.min, a.y.max),
        neighborAngle: o(
          s(e.neighborAngle, i.neighborAngle),
          a.angle.min,
          a.angle.max,
        ),
      })),
      (u = (e, n) => ({
        x: o(e.x + Math.cos(c(n)) * 56, 16, t.width - 16),
        y: o(e.y + Math.sin(c(n)) * 56, 16, t.height - 16),
      })),
      (d = (e, t, n = 90) => {
        let i = c(t - r),
          a = c(t + r);
        return {
          oxygen: e,
          hydrogens: [
            { x: e.x + Math.cos(i) * n, y: e.y + Math.sin(i) * n },
            { x: e.x + Math.cos(a) * n, y: e.y + Math.sin(a) * n },
          ],
        };
      }),
      (f = (e, t) => {
        let n = e.hydrogens.map((n) => {
          let r = n.x - e.oxygen.x,
            i = n.y - e.oxygen.y,
            a = t.oxygen.x - n.x,
            o = t.oxygen.y - n.y,
            s = Math.hypot(a, o),
            c = (r * a + i * o) / Math.max(2 ** -52, Math.hypot(r, i) * s);
          return { hydrogen: n, oxygen: t.oxygen, distance: s, alignment: c };
        });
        return n[0].distance <= n[1].distance ? n[0] : n[1];
      }),
      (p = (e) => {
        let { neighborX: t, neighborY: r, neighborAngle: i } = l(e),
          a = d(n, 90),
          o = d({ x: t, y: r }, i),
          s = [f(o, a), f(a, o)],
          c = s[0].distance <= s[1].distance ? s[0] : s[1],
          u = Math.hypot(o.oxygen.x - a.oxygen.x, o.oxygen.y - a.oxygen.y),
          p = u >= 165 && u <= 285,
          m = c.alignment >= 0.86,
          h = p && m;
        return {
          neighborX: t,
          neighborY: r,
          neighborAngle: i,
          central: a,
          neighbor: o,
          hydrogenBond: h ? { hydrogen: c.hydrogen, oxygen: c.oxygen } : null,
          alignment: h ? `bonded` : p ? `misaligned` : `too-far`,
        };
      }));
  }))();
}
export { a, m as c, r as i, d as l, n, p as o, i as r, u as s, t, l as u };
//# sourceMappingURL=model-7501d5f703e7.js.map
