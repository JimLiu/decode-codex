import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = {
      protons: { min: 1, max: 10, step: 1, defaultValue: 6 },
      neutrons: { min: 0, max: 12, step: 1, defaultValue: 6 },
      electrons: { min: 0, max: 10, step: 1, defaultValue: 6 },
    }),
      (n = {
        protons: t.protons.defaultValue,
        neutrons: t.neutrons.defaultValue,
        electrons: t.electrons.defaultValue,
      }),
      (r = [
        { atomicNumber: 1, name: `Hydrogen`, symbol: `H` },
        { atomicNumber: 2, name: `Helium`, symbol: `He` },
        { atomicNumber: 3, name: `Lithium`, symbol: `Li` },
        { atomicNumber: 4, name: `Beryllium`, symbol: `Be` },
        { atomicNumber: 5, name: `Boron`, symbol: `B` },
        { atomicNumber: 6, name: `Carbon`, symbol: `C` },
        { atomicNumber: 7, name: `Nitrogen`, symbol: `N` },
        { atomicNumber: 8, name: `Oxygen`, symbol: `O` },
        { atomicNumber: 9, name: `Fluorine`, symbol: `F` },
        { atomicNumber: 10, name: `Neon`, symbol: `Ne` },
      ]),
      (i = (e, t) =>
        Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, Math.round(e ?? 0)))
          : t.defaultValue),
      (a = (e) => ({
        protons: i(e.protons, t.protons),
        neutrons: i(e.neutrons, t.neutrons),
        electrons: i(e.electrons, t.electrons),
      })),
      (o = (e, n, r) => {
        let o = a(e);
        return n === `protons`
          ? { ...o, protons: i(r, t.protons) }
          : n === `electrons`
            ? { ...o, electrons: i(r, t.electrons) }
            : { ...o, neutrons: i(r, t.neutrons) };
      }),
      (s = (e) => (e > 0 ? `+${e}` : `${e}`)),
      (c = (e) => {
        let n = i(e, t.electrons);
        return [Math.min(2, n), Math.max(0, n - 2)];
      }),
      (l = (e) => {
        let t = a(e),
          i = t.protons - t.electrons;
        return {
          values: t,
          element: r[t.protons - 1] ?? r[n.protons - 1],
          massNumber: t.protons + t.neutrons,
          netCharge: i,
          chargeKind: i === 0 ? `neutral` : i > 0 ? `positive` : `negative`,
          chargeValue: s(i),
        };
      }));
  }))();
}
export { u as a, c as i, t as n, a as o, l as r, o as s, n as t };
//# sourceMappingURL=model-24e333a9c181.js.map
