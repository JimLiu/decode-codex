import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((t = { event: 0, shift_magnitude: 2 }),
      (n = { min: 0, max: 2, step: 1 }),
      (r = { defaultValue: 2, min: 0.2, max: 5.5, step: 0.1 }),
      (i = { xMin: 0, xMax: 10, yMin: 0, yMax: 10 }),
      (a = (e, t = 0) => {
        let n = Math.max(i.xMin, 1 + t),
          r = Math.min(i.xMax, 9 + t),
          a = (n) => (e === `demand` ? 10 + t - n : n - t);
        return { from: { x: n, y: a(n) }, to: { x: r, y: a(r) } };
      }),
      (o = [
        {
          curve: `demand`,
          direction: `increase`,
          outcome: `appreciates`,
          shift: 1.5,
        },
        {
          curve: `supply`,
          direction: `increase`,
          outcome: `depreciates`,
          shift: 1.5,
        },
        {
          curve: `supply`,
          direction: `decrease`,
          outcome: `appreciates`,
          shift: -1.5,
        },
      ]),
      (s = (e) => {
        let t = Number.isFinite(e.event) ? Math.round(e.event ?? 0) : 0;
        return {
          event: Math.min(n.max, Math.max(n.min, t)),
          shift_magnitude:
            typeof e.shift_magnitude == `number` &&
            Number.isFinite(e.shift_magnitude)
              ? Math.min(r.max, Math.max(r.min, e.shift_magnitude))
              : r.defaultValue,
        };
      }),
      (c = (e, t = r.defaultValue) => {
        let i = o[Math.min(n.max, Math.max(n.min, Math.round(e)))] ?? o[0];
        return { ...i, shift: Math.sign(i.shift) * t };
      }),
      (l = { quantity: 5, rate: 5 }),
      (u = (e) =>
        e.curve === `demand`
          ? { quantity: l.quantity + e.shift / 2, rate: l.rate + e.shift / 2 }
          : {
              quantity: l.quantity + e.shift / 2,
              rate: l.rate - e.shift / 2,
            }));
  }))();
}
export {
  n as a,
  u as c,
  t as i,
  d as l,
  i as n,
  a as o,
  r,
  c as s,
  l as t,
  s as u,
};
//# sourceMappingURL=model-5ff129cd0465.js.map
