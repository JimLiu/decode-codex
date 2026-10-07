import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = [
      `water-and-ammonia`,
      `acetic-acid-and-water`,
      `hydrogen-fluoride-and-water`,
    ]),
      (n = {
        "water-and-ammonia": {
          species: [
            { latex: `\\mathrm{H_2O}`, name: `water` },
            { latex: `\\mathrm{NH_3}`, name: `ammonia` },
            { latex: `\\mathrm{OH^-}`, name: `hydroxide` },
            { latex: `\\mathrm{NH_4^+}`, name: `ammonium` },
          ],
          pairOne: `H₂O / OH⁻`,
          pairTwo: `NH₃ / NH₄⁺`,
        },
        "acetic-acid-and-water": {
          species: [
            { latex: `\\mathrm{HC_2H_3O_2}`, name: `acetic-acid` },
            { latex: `\\mathrm{H_2O}`, name: `water` },
            { latex: `\\mathrm{C_2H_3O_2^-}`, name: `acetate` },
            { latex: `\\mathrm{H_3O^+}`, name: `hydronium` },
          ],
          pairOne: `HC₂H₃O₂ / C₂H₃O₂⁻`,
          pairTwo: `H₂O / H₃O⁺`,
        },
        "hydrogen-fluoride-and-water": {
          species: [
            { latex: `\\mathrm{HF}`, name: `hydrogen-fluoride` },
            { latex: `\\mathrm{H_2O}`, name: `water` },
            { latex: `\\mathrm{F^-}`, name: `fluoride` },
            { latex: `\\mathrm{H_3O^+}`, name: `hydronium` },
          ],
          pairOne: `HF / F⁻`,
          pairTwo: `H₂O / H₃O⁺`,
        },
      }),
      (r = (e) => typeof e == `string` && t.some((t) => t === e)),
      (i = (e) => {
        let t = r(e.example) ? e.example : `water-and-ammonia`,
          i = e.direction === `reverse` ? `reverse` : `forward`,
          a = n[t],
          o = i === `forward`;
        return {
          example: t,
          direction: i,
          species: a.species,
          pairOne: a.pairOne,
          pairTwo: a.pairTwo,
          roles: o
            ? [`acid`, `base`, `conjugate base`, `conjugate acid`]
            : [`conjugate acid`, `conjugate base`, `base`, `acid`],
          donor: a.species[o ? 0 : 3],
          acceptor: a.species[o ? 1 : 2],
          donorIndex: o ? 0 : 3,
          acceptorIndex: o ? 1 : 2,
        };
      }));
  }))();
}
export { i as n, a as r, t };
//# sourceMappingURL=model-ba96dde00fb4.js.map
