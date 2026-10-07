import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CODON_CHART`),
      (n = `codon-chart-v1`),
      (r = {
        first_base: {
          kind: `enum`,
          defaultValue: `A`,
          allowedValues: [`U`, `C`, `A`, `G`],
        },
        second_base: {
          kind: `enum`,
          defaultValue: `U`,
          allowedValues: [`U`, `C`, `A`, `G`],
        },
        third_base: {
          kind: `enum`,
          defaultValue: `G`,
          allowedValues: [`U`, `C`, `A`, `G`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (a(),
      (o = [`U`, `C`, `A`, `G`]),
      (s = {
        UU: [`Phe`, `Phe`, `Leu`, `Leu`],
        UC: [`Ser`, `Ser`, `Ser`, `Ser`],
        UA: [`Tyr`, `Tyr`, `Stop`, `Stop`],
        UG: [`Cys`, `Cys`, `Stop`, `Trp`],
        CU: [`Leu`, `Leu`, `Leu`, `Leu`],
        CC: [`Pro`, `Pro`, `Pro`, `Pro`],
        CA: [`His`, `His`, `Gln`, `Gln`],
        CG: [`Arg`, `Arg`, `Arg`, `Arg`],
        AU: [`Ile`, `Ile`, `Ile`, `Met`],
        AC: [`Thr`, `Thr`, `Thr`, `Thr`],
        AA: [`Asn`, `Asn`, `Lys`, `Lys`],
        AG: [`Ser`, `Ser`, `Arg`, `Arg`],
        GU: [`Val`, `Val`, `Val`, `Val`],
        GC: [`Ala`, `Ala`, `Ala`, `Ala`],
        GA: [`Asp`, `Asp`, `Glu`, `Glu`],
        GG: [`Gly`, `Gly`, `Gly`, `Gly`],
      }),
      (c = (e, t) => {
        switch (e) {
          case `U`:
          case `C`:
          case `A`:
          case `G`:
            return e;
          default:
            return t;
        }
      }),
      (l = () => ({
        first_base: c(i.parameters.first_base.defaultValue, `A`),
        second_base: c(i.parameters.second_base.defaultValue, `U`),
        third_base: c(i.parameters.third_base.defaultValue, `G`),
      })),
      (u = (e) => {
        let t = l(),
          n = c(e.first_base, t.first_base),
          r = c(e.second_base, t.second_base),
          i = c(e.third_base, t.third_base),
          a = s[`${n}${r}`],
          u = a[o.indexOf(i)];
        return {
          firstBase: n,
          secondBase: r,
          thirdBase: i,
          codon: `${n}${r}${i}`,
          outcome: u,
          outcomes: a,
          isStart: n === `A` && r === `U` && i === `G`,
          isStop: u === `Stop`,
        };
      }));
  }))();
}
export { u as a, d as i, s as n, a as o, l as r, i as s, o as t };
//# sourceMappingURL=model-7fc37b4d721d.js.map
