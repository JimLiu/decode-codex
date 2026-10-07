import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = { supply_shift: -16 }),
      (n = { defaultValue: -16, min: -32, max: 32, step: 0.5 }),
      (r = 12),
      (i = 88),
      (a = 6),
      (o = 94),
      (s = (e) => ({
        supply_shift:
          typeof e.supply_shift == `number` && Number.isFinite(e.supply_shift)
            ? Math.min(n.max, Math.max(n.min, e.supply_shift))
            : n.defaultValue,
      })),
      (c = (e = 0) => {
        let t = -e,
          n = Math.max(r, a - t),
          s = Math.min(i, o - t);
        return { from: { x: n, y: n + t }, to: { x: s, y: s + t } };
      }),
      (l = (e) => {
        let { supply_shift: t } = s(e),
          n = t < 0 ? `adverse` : t > 0 ? `favorable` : `none`,
          r = { x: 52, y: 52 },
          i = r.x + t / 2;
        return {
          direction: n,
          shift: t,
          initialEquilibrium: r,
          newEquilibrium: { x: i, y: 104 - i },
        };
      }));
  }))();
}
export { u as a, c as i, n, s as o, l as r, t };
//# sourceMappingURL=model-f7ade7ae434f.js.map
