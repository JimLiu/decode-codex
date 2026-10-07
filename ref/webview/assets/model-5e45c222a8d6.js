import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `NEWMAN_PROJECTIONS`),
      (n = `newman-projections-v1`),
      (r = {
        molecule: {
          kind: `enum`,
          defaultValue: `butane`,
          allowedValues: [`ethane`, `butane`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (a(),
      (o = (e) =>
        e === `ethane` || e === `butane`
          ? e
          : i.parameters.molecule.defaultValue === `ethane`
            ? `ethane`
            : `butane`),
      (s = (e) => (Number.isFinite(e) ? ((Math.round(e) % 6) + 6) % 6 : 3)),
      (c = (e) => (Number.isFinite(e) ? s(Math.round(e / 60)) : 3)),
      (l = (e) => {
        let t = o(e.molecule),
          n = s(e.rotationStep),
          r = n * 60;
        if (t === `ethane`) {
          let e = n % 2 == 1;
          return {
            molecule: t,
            rotationStep: n,
            rotationDegrees: r,
            methylDihedralDegrees: null,
            kind: e ? `staggered` : `eclipsed`,
            stabilityRank: e ? 1 : 4,
          };
        }
        let i = n === 0 ? 0 : n === 3 ? 180 : n === 1 || n === 5 ? 60 : 120;
        return i === 180
          ? {
              molecule: t,
              rotationStep: n,
              rotationDegrees: r,
              methylDihedralDegrees: i,
              kind: `anti-staggered`,
              stabilityRank: 1,
            }
          : i === 60
            ? {
                molecule: t,
                rotationStep: n,
                rotationDegrees: r,
                methylDihedralDegrees: i,
                kind: `gauche-staggered`,
                stabilityRank: 2,
              }
            : i === 120
              ? {
                  molecule: t,
                  rotationStep: n,
                  rotationDegrees: r,
                  methylDihedralDegrees: i,
                  kind: `partially-eclipsed`,
                  stabilityRank: 3,
                }
              : {
                  molecule: t,
                  rotationStep: n,
                  rotationDegrees: r,
                  methylDihedralDegrees: i,
                  kind: `fully-eclipsed`,
                  stabilityRank: 4,
                };
      }),
      (u = {
        molecule: o(i.parameters.molecule.defaultValue),
        rotationStep: 3,
      }));
  }))();
}
export { a, c as i, l as n, i as o, d as r, u as t };
//# sourceMappingURL=model-5e45c222a8d6.js.map
