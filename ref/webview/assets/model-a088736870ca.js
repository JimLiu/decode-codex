import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = [`H2 + Cl2 -> 2 HCl`, `2 HCl -> H2 + Cl2`]),
      (n = {
        "H2 + Cl2 -> 2 HCl": {
          reactants: [
            { count: 1, left: `H`, right: `H`, order: 1 },
            { count: 1, left: `Cl`, right: `Cl`, order: 1 },
          ],
          products: [{ count: 2, left: `H`, right: `Cl`, order: 1 }],
          broken: [
            { bond: `H-H`, count: 1, enthalpy: 436 },
            { bond: `Cl-Cl`, count: 1, enthalpy: 243 },
          ],
          formed: [{ bond: `H-Cl`, count: 2, enthalpy: 431 }],
          atoms: [`H`, `H`, `Cl`, `Cl`],
        },
        "2 HCl -> H2 + Cl2": {
          reactants: [{ count: 2, left: `H`, right: `Cl`, order: 1 }],
          products: [
            { count: 1, left: `H`, right: `H`, order: 1 },
            { count: 1, left: `Cl`, right: `Cl`, order: 1 },
          ],
          broken: [{ bond: `H-Cl`, count: 2, enthalpy: 431 }],
          formed: [
            { bond: `H-H`, count: 1, enthalpy: 436 },
            { bond: `Cl-Cl`, count: 1, enthalpy: 243 },
          ],
          atoms: [`H`, `H`, `Cl`, `Cl`],
        },
      }),
      (r = (e) => typeof e == `string` && t.some((t) => t === e)),
      (i = (e) => ({
        initialReaction: r(e.initialReaction) ? e.initialReaction : t[0],
        stage: Number.isFinite(e.stage)
          ? Math.max(0, Math.min(2, Math.round(e.stage)))
          : 0,
      })),
      (a = (e) => e.reduce((e, { count: t, enthalpy: n }) => e + t * n, 0)),
      (o = Math.max(
        ...Object.values(n).flatMap(({ broken: e, formed: t }) => [a(e), a(t)]),
      )),
      (s = (e) => {
        let t = i(e),
          r = n[t.initialReaction],
          o = a(r.broken),
          s = a(r.formed),
          c = o - s;
        return {
          ...t,
          ...r,
          breakingTotal: o,
          formingTotal: s,
          deltaH: c,
          isExothermic: c < 0,
        };
      }));
  }))();
}
export { c as i, t as n, s as r, o as t };
//# sourceMappingURL=model-a088736870ca.js.map
