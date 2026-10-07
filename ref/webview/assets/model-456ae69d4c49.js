import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CONJUGATED_DIENES_AND_DIELS_ALDER`),
      (n = `conjugated-dienes-and-diels-alder-v1`),
      (r = {
        example: {
          kind: `enum`,
          defaultValue: `butadiene-and-ethene`,
          allowedValues: [
            `butadiene-and-ethene`,
            `butadiene-and-methyl-vinyl-ketone`,
            `butadiene-and-maleic-anhydride`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = i.parameters.example.allowedValues),
      (s = i.parameters.example.defaultValue),
      (c = {
        "butadiene-and-ethene": `cyclohexene`,
        "butadiene-and-maleic-anhydride": `cyclohexene anhydride`,
        "butadiene-and-methyl-vinyl-ketone": `acetylcyclohexene`,
      }),
      (l = () => ({ conformation: `s-cis`, example: s, stage: 1 })),
      (u = (e) => {
        let t = o.includes(e.example ?? ``) ? e.example : s,
          n = e.conformation === `s-trans` ? `s-trans` : `s-cis`,
          r = Math.min(
            2,
            Math.max(0, Math.round(Number.isFinite(e.stage) ? e.stage : 1)),
          );
        return {
          conformation: n,
          example: t,
          product: c[t],
          stage: n === `s-trans` ? 0 : r,
        };
      }),
      (d = (e, t) => ({
        ...e,
        conformation: t,
        stage: t === `s-trans` ? 0 : e.stage,
      })),
      (f = (e, t) => ({
        ...e,
        conformation: t > 0 ? `s-cis` : e.conformation,
        stage: t,
      })));
  }))();
}
export { f as a, d as i, l as n, a as o, p as r, i as s, u as t };
//# sourceMappingURL=model-456ae69d4c49.js.map
