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
import { n as s, t as c } from "./type-f1b3351f62a6.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-ph-pka-protonation-states-v1-366570b42dd4.json`,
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
          id: `learning_blocks.biological_ph_pka_protonation_states.aria`,
          defaultMessage: `For a weak acid HA ⇌ H⁺ + A⁻, Henderson-Hasselbalch gives pH = pKa + log10([A⁻]/[HA]). Below pKa the protonated form predominates, at pKa the forms are equal, and above pKa the deprotonated form predominates.`,
        },
        below: {
          id: `learning_blocks.biological_ph_pka_protonation_states.label.below`,
          defaultMessage: `Below pKa`,
        },
        above: {
          id: `learning_blocks.biological_ph_pka_protonation_states.label.above`,
          defaultMessage: `Above pKa`,
        },
        protonated: {
          id: `learning_blocks.biological_ph_pka_protonation_states.label.protonated`,
          defaultMessage: `More HA`,
        },
        balanced: {
          id: `learning_blocks.biological_ph_pka_protonation_states.label.balanced`,
          defaultMessage: `HA = A⁻`,
        },
        deprotonated: {
          id: `learning_blocks.biological_ph_pka_protonation_states.label.deprotonated`,
          defaultMessage: `More A⁻`,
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
            below: t.formatMessage(f.below),
            equal: `pH = pKa`,
            above: t.formatMessage(f.above),
            protonated: t.formatMessage(f.protonated),
            balanced: t.formatMessage(f.balanced),
            deprotonated: t.formatMessage(f.deprotonated),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-5e39da0ea3bc.js.map
