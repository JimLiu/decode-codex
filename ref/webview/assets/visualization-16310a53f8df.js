import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, t as c } from "./type-5b4c0775832e.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-amino-acid-ph-dependent-charge-states-v1-a98398f25a3f.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learning_blocks.biological_amino_acid_ph_dependent_charge_states.aria`,
          defaultMessage: `For an amino acid with a nonionizable side chain, strongly acidic conditions favor protonated NH₃⁺ and COOH, giving net +1. As pH increases, the carboxyl group loses H⁺ first, producing NH₃⁺ and COO⁻ with net charge zero but two formal charges. At still higher pH the ammonium group loses H⁺ to become NH₂, leaving COO⁻ and net −1. Exact transition pH values depend on the relevant pKa values.`,
        },
        low: {
          id: `learning_blocks.biological_amino_acid_ph_dependent_charge_states.label.low`,
          defaultMessage: `Low pH`,
        },
        middle: {
          id: `learning_blocks.biological_amino_acid_ph_dependent_charge_states.label.middle`,
          defaultMessage: `Zwitterion`,
        },
        high: {
          id: `learning_blocks.biological_amino_acid_ph_dependent_charge_states.label.high`,
          defaultMessage: `High pH`,
        },
        rise: {
          id: `learning_blocks.biological_amino_acid_ph_dependent_charge_states.label.rise`,
          defaultMessage: `Increasing pH`,
        },
      })),
      (p = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            low: t.formatMessage(f.low),
            middle: t.formatMessage(f.middle),
            high: t.formatMessage(f.high),
            rise: t.formatMessage(f.rise),
            low_amino: `NH₃⁺`,
            low_carboxyl: `COOH`,
            middle_amino: `NH₃⁺`,
            middle_carboxyl: `COO⁻`,
            high_amino: `NH₂`,
            high_carboxyl: `COO⁻`,
            low_net: `+1`,
            middle_net: `0`,
            high_net: `−1`,
            low_carbon: `Cα`,
            middle_carbon: `Cα`,
            high_carbon: `Cα`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-16310a53f8df.js.map
