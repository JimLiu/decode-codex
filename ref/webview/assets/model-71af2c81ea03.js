import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `METAL_REACTIVITY_SERIES`),
      (n = `metal-reactivity-series-v1`),
      (r = {
        initial_solid_metal: {
          kind: `enum`,
          defaultValue: `zinc`,
          allowedValues: [`magnesium`, `zinc`, `iron`, `copper`, `silver`],
        },
        initial_aqueous_metal: {
          kind: `enum`,
          defaultValue: `copper`,
          allowedValues: [`magnesium`, `zinc`, `iron`, `copper`, `silver`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    if (
      (a(),
      (o = [`magnesium`, `zinc`, `iron`, `copper`, `silver`]),
      (s = [
        { name: `potassium`, symbol: `K` },
        { name: `sodium`, symbol: `Na` },
        { name: `calcium`, symbol: `Ca` },
        { name: `magnesium`, symbol: `Mg` },
        { name: `aluminium`, symbol: `Al` },
        { name: `carbon`, symbol: `C`, reference: !0 },
        { name: `zinc`, symbol: `Zn` },
        { name: `iron`, symbol: `Fe` },
        { name: `hydrogen`, symbol: `H`, reference: !0 },
        { name: `copper`, symbol: `Cu` },
        { name: `silver`, symbol: `Ag` },
        { name: `gold`, symbol: `Au` },
      ]),
      (c = {
        magnesium: { symbol: `Mg`, charge: 2 },
        zinc: { symbol: `Zn`, charge: 2 },
        iron: { symbol: `Fe`, charge: 2 },
        copper: { symbol: `Cu`, charge: 2 },
        silver: { symbol: `Ag`, charge: 1 },
      }),
      (l = (e) => typeof e == `string` && o.some((t) => t === e)),
      (u = i.parameters.initial_solid_metal.defaultValue),
      (d = i.parameters.initial_aqueous_metal.defaultValue),
      !l(u) || !l(d))
    )
      throw Error(`Invalid metal reactivity series manifest defaults`);
    ((f = { initial_solid_metal: u, initial_aqueous_metal: d }),
      (p = (e) => (e === 1 ? `` : `${e}`)),
      (m = (e, t, n) =>
        `${p(n)}\\mathrm{${e}}^{${t === 1 ? `+` : `${t}+`}}\\,(aq)`),
      (h = (e, t) => `${p(t)}\\mathrm{${e}}\\,(s)`),
      (g = (e, t, n) => {
        let r = c[e],
          i = c[t],
          a = r.charge === i.charge ? r.charge : 2,
          o = a / r.charge,
          s = a / i.charge,
          l = `${h(r.symbol, o)}+${m(i.symbol, i.charge, s)}`;
        return n
          ? `${l}\\rightarrow${m(r.symbol, r.charge, o)}+${h(i.symbol, s)}`
          : `${l}\\;\\nrightarrow`;
      }),
      (_ = (e) => {
        let t = l(e.initial_solid_metal)
            ? e.initial_solid_metal
            : f.initial_solid_metal,
          n = l(e.initial_aqueous_metal)
            ? e.initial_aqueous_metal
            : f.initial_aqueous_metal,
          r = s.findIndex(({ name: e }) => e === t),
          i = s.findIndex(({ name: e }) => e === n),
          a = r < i;
        return {
          initial_solid_metal: t,
          initial_aqueous_metal: n,
          solidIndex: r,
          aqueousIndex: i,
          reacts: a,
          sameMetal: r === i,
          equation: g(t, n, a),
        };
      }));
  }))();
}
export { _ as a, v as i, s as n, a as o, o as r, i as s, f as t };
//# sourceMappingURL=model-71af2c81ea03.js.map
