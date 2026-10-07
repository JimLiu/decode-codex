import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((t = [`single`, `double`, `triple`]),
      (n = {
        single: {
          depth: 0.9,
          equilibrium: 1.55,
          steepness: 1.5,
          color: `var(--learning-block-color-primary)`,
        },
        double: {
          depth: 1.35,
          equilibrium: 1.3,
          steepness: 1.8,
          color: `var(--learning-block-color-secondary)`,
        },
        triple: {
          depth: 1.8,
          equilibrium: 1.1,
          steepness: 3,
          color: `color-mix(in srgb, var(--learning-block-color-third) 84%, var(--text-primary))`,
        },
      }),
      (r = { variable: `Distance`, min: 0.8, max: 4.2, step: 0.05 }),
      (i = 0.04),
      (a = 0.06),
      (o = (e, t, n) => Math.max(t, Math.min(n, e))),
      (s = (e) => ({
        bond_order: t.includes(e.bond_order) ? e.bond_order : `single`,
        distance: Number.isFinite(e.distance)
          ? o(e.distance, r.min, r.max)
          : n.single.equilibrium,
      })),
      (c = (e, t) => {
        let { depth: r, equilibrium: i, steepness: a } = n[t];
        return r * ((1 - Math.exp(-a * (e - i))) ** 2 - 1);
      }),
      (l = (e) =>
        Array.from({ length: 181 }, (t, n) => {
          let i = r.min + (n / 180) * (r.max - r.min);
          return { x: i, y: c(i, e) };
        })),
      (u = (e) => {
        let t = s(e),
          r = n[t.bond_order],
          o = c(t.distance, t.bond_order),
          l = t.distance / r.equilibrium,
          u = Math.max(0, -o / r.depth),
          d =
            Math.abs(l - 1) <= i
              ? `equilibrium`
              : l < 1
                ? `repulsive`
                : u <= a
                  ? `separated`
                  : `attractive`;
        return { ...t, bond: r, energy: o, regime: d, residualFraction: u };
      }));
  }))();
}
export { l as a, u as i, t as n, d as o, r, s, n as t };
//# sourceMappingURL=model-65a9d8a035a9.js.map
