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
import { n as s, t as c } from "./type-7be157d7b26f.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-bicarbonate-buffer-equilibrium-v1-eac6fe46e580.json`,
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
          id: `learning_blocks.biological_bicarbonate_buffer_equilibrium.aria`,
          defaultMessage: `The bicarbonate system links dissolved carbon dioxide, carbonic acid, bicarbonate, and hydrogen ions. Added H⁺ can combine with HCO₃⁻ to form H₂CO₃ and then CO₂ plus H₂O; blood buffering is an open system influenced by ventilation and renal regulation.`,
        },
        bicarbonate: {
          id: `learning_blocks.biological_bicarbonate_buffer_equilibrium.label.bicarbonate`,
          defaultMessage: `Bicarbonate`,
        },
        added: {
          id: `learning_blocks.biological_bicarbonate_buffer_equilibrium.label.added`,
          defaultMessage: `Added H⁺`,
        },
        carbonicAcid: {
          id: `learning_blocks.biological_bicarbonate_buffer_equilibrium.label.carbonicAcid`,
          defaultMessage: `Carbonic acid`,
        },
        shifts: {
          id: `learning_blocks.biological_bicarbonate_buffer_equilibrium.label.shifts`,
          defaultMessage: `H⁺ captured`,
        },
      })),
      (p = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            bicarbonate: t.formatMessage(f.bicarbonate),
            carbonicAcid: t.formatMessage(f.carbonicAcid),
            added: t.formatMessage(f.added),
            shifts: t.formatMessage(f.shifts),
            left: `CO₂ + H₂O`,
            middle: `H₂CO₃`,
            right: `H⁺ + HCO₃⁻`,
            bicarbonateSpecies: `HCO₃⁻`,
            carbonicSpecies: `H₂CO₃`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-f59f245f4855.js.map
