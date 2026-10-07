import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = (e) => e === `NaCl` || e === `MgCl2`),
      (n = (e) => e === `formation` || e === `dissociation`),
      (r = {
        NaCl: {
          metal: `Na`,
          charge: `+`,
          halides: 1,
          atomization: 108,
          halogenAtomization: 121,
          ie1: 496,
          ie2: 0,
          electronAffinity: -349,
          latticeFormation: -787,
          formation: -411,
        },
        MgCl2: {
          metal: `Mg`,
          charge: `2+`,
          halides: 2,
          atomization: 148,
          halogenAtomization: 243,
          ie1: 738,
          ie2: 1451,
          electronAffinity: -698,
          latticeFormation: -2524,
          formation: -642,
        },
      }),
      (i = (e) => ({
        compound: e.compound === `MgCl2` ? `MgCl2` : `NaCl`,
        lattice_convention:
          e.lattice_convention === `dissociation`
            ? `dissociation`
            : `formation`,
        stage: Number.isFinite(e.stage)
          ? Math.max(0, Math.min(4, Math.round(e.stage)))
          : 4,
      })),
      (a = (e) => {
        let t = i(e),
          n = r[t.compound],
          a = n.halides === 2,
          o = -n.latticeFormation,
          s = t.lattice_convention === `formation` ? n.latticeFormation : o,
          c = [
            {
              key: `metal`,
              latex: `A_{\\mathrm{${n.metal}}}`,
              value: n.atomization,
              stage: 1,
            },
            {
              key: `halogen`,
              latex: a ? `D_{\\mathrm{Cl_2}}` : `\\tfrac12D_{\\mathrm{Cl_2}}`,
              value: n.halogenAtomization,
              stage: 1,
            },
            { key: `ie1`, latex: `IE_1`, value: n.ie1, stage: 2 },
            ...(a
              ? [{ key: `ie2`, latex: `IE_2`, value: n.ie2, stage: 2 }]
              : []),
            {
              key: `ea`,
              latex: a ? `2EA_{\\mathrm{Cl}}` : `EA_{\\mathrm{Cl}}`,
              value: n.electronAffinity,
              stage: 3,
            },
            {
              key: `lattice`,
              latex:
                t.lattice_convention === `formation`
                  ? `L_{\\mathrm{form}}`
                  : `L_{\\mathrm{diss}}`,
              value: s,
              stage: 4,
            },
          ],
          l = a
            ? {
                elements: `\\mathrm{Mg(s)+Cl_2(g)}`,
                metalGas: `\\mathrm{Mg(g)+Cl_2(g)}`,
                atoms: `\\mathrm{Mg(g)+2Cl(g)}`,
                firstIon: `\\mathrm{Mg^+(g)+e^-+2Cl(g)}`,
                bareIons: `\\mathrm{Mg^{2+}(g)+2e^-+2Cl(g)}`,
                ions: `\\mathrm{Mg^{2+}(g)+2Cl^-(g)}`,
                solid: `\\mathrm{MgCl_2(s)}`,
              }
            : {
                elements: `\\mathrm{Na(s)+\\tfrac12Cl_2(g)}`,
                metalGas: `\\mathrm{Na(g)+\\tfrac12Cl_2(g)}`,
                atoms: `\\mathrm{Na(g)+Cl(g)}`,
                firstIon: `\\mathrm{Na^+(g)+e^-+Cl(g)}`,
                bareIons: `\\mathrm{Na^+(g)+e^-+Cl(g)}`,
                ions: `\\mathrm{Na^+(g)+Cl^-(g)}`,
                solid: `\\mathrm{NaCl(s)}`,
              },
          u =
            n.atomization +
            n.halogenAtomization +
            n.ie1 +
            n.ie2 +
            n.electronAffinity,
          d = {
            solid: n.formation,
            elements: 0,
            metalGas: n.atomization,
            atoms: n.atomization + n.halogenAtomization,
            firstIon: n.atomization + n.halogenAtomization + n.ie1,
            bareIons: n.atomization + n.halogenAtomization + n.ie1 + n.ie2,
            ions: u,
          },
          f =
            t.stage === 0
              ? 0
              : t.stage === 1
                ? n.atomization + n.halogenAtomization
                : t.stage === 2
                  ? n.atomization + n.halogenAtomization + n.ie1 + n.ie2
                  : t.stage === 3
                    ? u
                    : n.formation,
          p = (e) => `${e < 0 ? `-` : `+`}${Math.abs(e)}`,
          m = [
            n.atomization,
            n.halogenAtomization,
            n.ie1,
            ...(a ? [n.ie2] : []),
            n.electronAffinity,
          ];
        return {
          state: t,
          data: n,
          steps: c,
          chemical: l,
          cumulative: f,
          equality:
            t.lattice_convention === `formation`
              ? `\\Delta H_f^\\circ=${m.map(p).join(``)}${p(n.latticeFormation)}=${n.formation}\\;\\mathrm{kJ\\,mol^{-1}}`
              : `\\Delta H_f^\\circ=${m.map(p).join(``)}-${o}=${n.formation}\\;\\mathrm{kJ\\,mol^{-1}}`,
          indirectBeforeLattice: u,
          latticeMagnitude: o,
          energyLevels: d,
        };
      }));
  }))();
}
export { n as i, o as n, t as r, a as t };
//# sourceMappingURL=model-6d69b6507959.js.map
