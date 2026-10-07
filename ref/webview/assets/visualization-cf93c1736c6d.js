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
import { n as s, t as c } from "./type-978d8b153dc0.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-water-autoionization-hydronium-hydroxide-v1-3ba917663c50.json`,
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
          id: `learning_blocks.biological_water_autoionization_hydronium_hydroxide.aria`,
          defaultMessage: `Water autoionization is a reversible proton transfer, 2 H₂O ⇌ H₃O⁺ + OH⁻. One water molecule acts as a Brønsted acid and the other acts as a base; each event forms one hydronium and one hydroxide while conserving atoms and total charge. At 25 °C, neutral pure water has equal concentrations of the ions, corresponding approximately to pH 7.`,
        },
        donor: {
          id: `learning_blocks.biological_water_autoionization_hydronium_hydroxide.label.donor`,
          defaultMessage: `Donates H⁺`,
        },
        acceptor: {
          id: `learning_blocks.biological_water_autoionization_hydronium_hydroxide.label.acceptor`,
          defaultMessage: `Accepts H⁺`,
        },
        balanced: {
          id: `learning_blocks.biological_water_autoionization_hydronium_hydroxide.label.balanced`,
          defaultMessage: `Equal ions`,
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
            donor: t.formatMessage(f.donor),
            acceptor: t.formatMessage(f.acceptor),
            balanced: t.formatMessage(f.balanced),
            left_water: `H₂O`,
            right_water: `H₂O`,
            hydroxide: `OH⁻`,
            hydronium: `H₃O⁺`,
            equation: `2 H₂O ⇌ H₃O⁺ + OH⁻`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-cf93c1736c6d.js.map
