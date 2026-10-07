import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = [`simple cubic`, `body-centered cubic`, `face-centered cubic`]),
      (n = [`lattice-point cell`, `space-filling cutaway`, `repeated cells`]),
      (r = (e, t) => typeof t == `string` && e.some((e) => e === t)),
      (i = (e) => {
        let i = r(t, e.cell_type) ? e.cell_type : `simple cubic`,
          a = r(n, e.representation) ? e.representation : `lattice-point cell`;
        return i === `body-centered cubic`
          ? {
              cellType: i,
              representation: a,
              corners: 8,
              faces: 0,
              bodies: 1,
              netAtoms: 2,
              atomRadiusOverEdge: Math.sqrt(3) / 4,
            }
          : i === `face-centered cubic`
            ? {
                cellType: i,
                representation: a,
                corners: 8,
                faces: 6,
                bodies: 0,
                netAtoms: 4,
                atomRadiusOverEdge: Math.SQRT2 / 4,
              }
            : {
                cellType: i,
                representation: a,
                corners: 8,
                faces: 0,
                bodies: 0,
                netAtoms: 1,
                atomRadiusOverEdge: 0.5,
              };
      }));
  }))();
}
export { a as i, n, i as r, t };
//# sourceMappingURL=model-f07b2dfecde5.js.map
