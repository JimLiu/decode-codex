import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ELECTRON_ORBITAL_FILLING`),
      (n = `electron-orbital-filling-v1`),
      (r = {
        atomicNumber: { kind: `integer`, defaultValue: 10, min: 1, max: 36 },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (a(),
      (o = { ...i.parameters.atomicNumber, step: 1 }),
      (s = [
        { id: `1s`, shell: 1, letter: `s`, orbitalCount: 1, capacity: 2 },
        { id: `2s`, shell: 2, letter: `s`, orbitalCount: 1, capacity: 2 },
        { id: `2p`, shell: 2, letter: `p`, orbitalCount: 3, capacity: 6 },
        { id: `3s`, shell: 3, letter: `s`, orbitalCount: 1, capacity: 2 },
        { id: `3p`, shell: 3, letter: `p`, orbitalCount: 3, capacity: 6 },
        { id: `4s`, shell: 4, letter: `s`, orbitalCount: 1, capacity: 2 },
        { id: `3d`, shell: 3, letter: `d`, orbitalCount: 5, capacity: 10 },
        { id: `4p`, shell: 4, letter: `p`, orbitalCount: 3, capacity: 6 },
      ]),
      (c = [`1s`, `2s`, `2p`, `3s`, `3p`, `3d`, `4s`, `4p`]),
      (l = [
        { symbol: `H`, name: `Hydrogen` },
        { symbol: `He`, name: `Helium` },
        { symbol: `Li`, name: `Lithium` },
        { symbol: `Be`, name: `Beryllium` },
        { symbol: `B`, name: `Boron` },
        { symbol: `C`, name: `Carbon` },
        { symbol: `N`, name: `Nitrogen` },
        { symbol: `O`, name: `Oxygen` },
        { symbol: `F`, name: `Fluorine` },
        { symbol: `Ne`, name: `Neon` },
        { symbol: `Na`, name: `Sodium` },
        { symbol: `Mg`, name: `Magnesium` },
        { symbol: `Al`, name: `Aluminum` },
        { symbol: `Si`, name: `Silicon` },
        { symbol: `P`, name: `Phosphorus` },
        { symbol: `S`, name: `Sulfur` },
        { symbol: `Cl`, name: `Chlorine` },
        { symbol: `Ar`, name: `Argon` },
        { symbol: `K`, name: `Potassium` },
        { symbol: `Ca`, name: `Calcium` },
        { symbol: `Sc`, name: `Scandium` },
        { symbol: `Ti`, name: `Titanium` },
        { symbol: `V`, name: `Vanadium` },
        { symbol: `Cr`, name: `Chromium` },
        { symbol: `Mn`, name: `Manganese` },
        { symbol: `Fe`, name: `Iron` },
        { symbol: `Co`, name: `Cobalt` },
        { symbol: `Ni`, name: `Nickel` },
        { symbol: `Cu`, name: `Copper` },
        { symbol: `Zn`, name: `Zinc` },
        { symbol: `Ga`, name: `Gallium` },
        { symbol: `Ge`, name: `Germanium` },
        { symbol: `As`, name: `Arsenic` },
        { symbol: `Se`, name: `Selenium` },
        { symbol: `Br`, name: `Bromine` },
        { symbol: `Kr`, name: `Krypton` },
      ]),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = (e) => {
        let t = o.defaultValue;
        return u(Math.round(Number.isFinite(e) ? (e ?? t) : t), o.min, o.max);
      }),
      (f = (e) => {
        let t = d(e),
          n = l[t - 1];
        return { atomicNumber: t, symbol: n.symbol, name: n.name };
      }),
      (p = (e, t) =>
        Array.from({ length: t }, (n, r) => ({ up: r < e, down: r < e - t }))),
      (m = (e) => {
        let t = d(e),
          n = t,
          r = new Map();
        for (let e of s) {
          let t = Math.min(n, e.capacity);
          (r.set(e.id, t), (n -= t));
        }
        return (
          t === 24
            ? (r.set(`4s`, 1), r.set(`3d`, 5))
            : t === 29 && (r.set(`4s`, 1), r.set(`3d`, 10)),
          s.map((e) => {
            let t = r.get(e.id) ?? 0;
            return { ...e, electrons: t, orbitals: p(t, e.orbitalCount) };
          })
        );
      }),
      (h = (e) => {
        let t = m(e);
        return c.map((e) => t.find((t) => t.id === e));
      }),
      (g = {
        0: `⁰`,
        1: `¹`,
        2: `²`,
        3: `³`,
        4: `⁴`,
        5: `⁵`,
        6: `⁶`,
        7: `⁷`,
        8: `⁸`,
        9: `⁹`,
      }),
      (_ = (e) =>
        String(e)
          .split(``)
          .map((e) => g[e])
          .join(``)),
      (v = (e) =>
        h(e)
          .filter((e) => e.electrons > 0)
          .map((e) => `${e.id}${_(e.electrons)}`)
          .join(` `)),
      (y = (e) =>
        h(e)
          .filter((e) => e.electrons > 0)
          .map((e) => `${e.id}^{${e.electrons}}`)
          .join(`\\,`)),
      (b = (e) => {
        let t = d(e);
        if (t === o.min) return `1s`;
        let n = m(t),
          r = m(t - 1);
        return (
          n
            .map((e, t) => ({ id: e.id, gain: e.electrons - r[t].electrons }))
            .filter(({ gain: e }) => e > 0)
            .sort((e, t) => t.gain - e.gain)[0]?.id ?? `1s`
        );
      }));
  }))();
}
export {
  h as a,
  d as c,
  b as i,
  a as l,
  v as n,
  f as o,
  y as r,
  x as s,
  o as t,
  i as u,
};
//# sourceMappingURL=model-b586e91ccccc.js.map
