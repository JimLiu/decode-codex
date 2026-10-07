import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `RESTRICTION_ENZYME_MAP`),
      (n = `restriction-enzyme-map-v1`),
      (r = {
        molecule_topology: {
          kind: `enum`,
          defaultValue: `circular plasmid`,
          allowedValues: [`circular plasmid`, `linear DNA`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = 6e3),
      (s = [
        { enzyme: `A`, position: 1e3 },
        { enzyme: `B`, position: 2500 },
        { enzyme: `A`, position: 4e3 },
      ]),
      (c = i.parameters.molecule_topology),
      (l = (e) => typeof e == `string` && c.allowedValues.some((t) => t === e)),
      (u = c.allowedValues.filter(l)),
      (d = l(c.defaultValue) ? c.defaultValue : `circular plasmid`),
      (f = (e) => ({
        molecule_topology: l(e.molecule_topology) ? e.molecule_topology : d,
        digest:
          e.digest === 0 || e.digest === 1 || e.digest === 2 ? e.digest : 2,
      })),
      (p = (e, t) => t === 2 || (t === 0 ? e === `A` : e === `B`)),
      (m = (e, t) => {
        let n = s
          .filter(({ enzyme: e }) => p(e, t))
          .map(({ position: e }) => e)
          .sort((e, t) => e - t);
        return e === `linear DNA`
          ? [0, ...n, o].slice(1).map((e, t) => e - [0, ...n][t])
          : n.length <= 1
            ? [o]
            : n.map((e, t) => {
                let r = n[(t + 1) % n.length];
                return r > e ? r - e : o - e + r;
              });
      }),
      (h = (e) =>
        Array.from(new Set(e))
          .sort((e, t) => t - e)
          .map((t) => ({ size: t, count: e.filter((e) => e === t).length }))),
      (g = (e) => {
        let t = o;
        return Math.log(t / e) / Math.log(t / 1e3);
      }),
      (_ = (e) => {
        let t = f(e),
          n = [0, 1, 2].map((e) => {
            let n = m(t.molecule_topology, e);
            return { digest: e, fragments: n, bands: h(n) };
          });
        return {
          safeValues: t,
          lanes: n,
          selectedLane: n[t.digest],
          activeSites: s.filter(({ enzyme: e }) => p(e, t.digest)),
        };
      }));
  }))();
}
export {
  _ as a,
  g as c,
  o as i,
  a as l,
  d as n,
  v as o,
  u as r,
  p as s,
  s as t,
  i as u,
};
//# sourceMappingURL=model-6e039b1d844f.js.map
