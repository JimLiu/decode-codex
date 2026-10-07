import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = [`ethene`, `propene`, `chloroethene`, `tetrafluoroethene`]),
      (n = [1, 2, 3, 4, 6]),
      (r = (e) => t.some((t) => t === e)),
      (i = (e) => {
        let t = r(e.monomer) ? e.monomer : `ethene`,
          i = Number.isFinite(e.unitStage)
            ? Math.min(n.length - 1, Math.max(0, Math.round(e.unitStage)))
            : 2,
          [a, o, s, c] = {
            ethene: [`H`, `H`, `H`, `H`],
            propene: [`H`, `H`, `CH₃`, `H`],
            chloroethene: [`H`, `H`, `Cl`, `H`],
            tetrafluoroethene: [`F`, `F`, `F`, `F`],
          }[t];
        return {
          monomer: t,
          unitStage: i,
          units: n[i] ?? 3,
          leftTop: a,
          leftBottom: o,
          rightTop: s,
          rightBottom: c,
        };
      }));
  }))();
}
export { a as i, n, i as r, t };
//# sourceMappingURL=model-38ab54fedb73.js.map
