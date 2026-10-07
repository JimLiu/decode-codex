import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MOLECULAR_ORBITAL_DIAGRAM`),
      (n = `molecular-orbital-diagram-v1`),
      (r = {
        initial_molecule: {
          kind: `enum`,
          defaultValue: `O2`,
          allowedValues: [
            `H2`,
            `He2`,
            `Li2`,
            `Be2`,
            `B2`,
            `C2`,
            `N2`,
            `O2`,
            `F2`,
            `Ne2`,
          ],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = [`H2`, `He2`, `Li2`, `Be2`, `B2`, `C2`, `N2`, `O2`, `F2`, `Ne2`]),
      (s = {
        H2: 1,
        He2: 2,
        Li2: 1,
        Be2: 2,
        B2: 3,
        C2: 4,
        N2: 5,
        O2: 6,
        F2: 7,
        Ne2: 8,
      }),
      (c = (e, t) =>
        Array.from({ length: t }, (n, r) => ({ up: r < e, down: r < e - t }))),
      (l = (e) => o.some((t) => t === e)),
      (u = (e) => {
        let t = i.parameters.initial_molecule.defaultValue;
        return l(e) ? e : l(t) ? t : `O2`;
      }),
      (d = (e) => {
        let t = u(e.initial_molecule),
          n = s[t],
          r = t === `H2` || t === `He2`,
          i =
            t === `Li2` ||
            t === `Be2` ||
            t === `B2` ||
            t === `C2` ||
            t === `N2`,
          a = r ? `first-period` : i ? `early-2p` : `late-2p`,
          o = r
            ? [
                { id: `sigma-s`, kind: `bonding`, orbitalCount: 1 },
                { id: `sigma-s-star`, kind: `antibonding`, orbitalCount: 1 },
              ]
            : [
                { id: `sigma-s`, kind: `bonding`, orbitalCount: 1 },
                { id: `sigma-s-star`, kind: `antibonding`, orbitalCount: 1 },
                ...(i
                  ? [
                      { id: `pi-p`, kind: `bonding`, orbitalCount: 2 },
                      { id: `sigma-p`, kind: `bonding`, orbitalCount: 1 },
                    ]
                  : [
                      { id: `sigma-p`, kind: `bonding`, orbitalCount: 1 },
                      { id: `pi-p`, kind: `bonding`, orbitalCount: 2 },
                    ]),
                { id: `pi-p-star`, kind: `antibonding`, orbitalCount: 2 },
                { id: `sigma-p-star`, kind: `antibonding`, orbitalCount: 1 },
              ],
          l = n * 2,
          d = o.map((e) => {
            let t = Math.min(l, e.orbitalCount * 2);
            return (
              (l -= t),
              { ...e, electrons: t, orbitals: c(t, e.orbitalCount) }
            );
          }),
          f = d
            .filter((e) => e.kind === `bonding`)
            .reduce((e, t) => e + t.electrons, 0),
          p = d
            .filter((e) => e.kind === `antibonding`)
            .reduce((e, t) => e + t.electrons, 0);
        return {
          molecule: t,
          atom: t.slice(0, -1),
          shell: r ? `1` : `2`,
          valenceElectronsPerAtom: n,
          valenceElectrons: n * 2,
          ordering: a,
          atomicS: c(Math.min(n, 2), 1),
          atomicP: r ? [] : c(Math.max(n - 2, 0), 3),
          levels: d,
          bondingElectrons: f,
          antibondingElectrons: p,
          bondOrder: (f - p) / 2,
          unpairedElectrons: d.reduce(
            (e, t) => e + t.orbitals.filter((e) => e.up !== e.down).length,
            0,
          ),
        };
      }));
  }))();
}
export { a, u as i, d as n, i as o, f as r, o as t };
//# sourceMappingURL=model-18b993ce5be7.js.map
