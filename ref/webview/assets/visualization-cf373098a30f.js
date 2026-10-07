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
import { n as s, t as c } from "./type-53c5621a933e.js";
var l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (l = i()),
      (u = new URL(
        `` +
          new URL(
            `sodium-potassium-active-transport-v1-647375e17b8b.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        sodium: {
          id: `learningBlock.sodiumPotassiumActiveTransport.label.sodium`,
          defaultMessage: `3 Na⁺ out`,
        },
        potassium: {
          id: `learningBlock.sodiumPotassiumActiveTransport.label.potassium`,
          defaultMessage: `2 K⁺ in`,
        },
        atp: {
          id: `learningBlock.sodiumPotassiumActiveTransport.label.atp`,
          defaultMessage: `ATP`,
        },
        ariaLabel: {
          id: `learningBlock.sodiumPotassiumActiveTransport.ariaLabel`,
          defaultMessage: `A sodium-potassium ATPase uses ATP to export exactly three sodium ions from the cytoplasm to the extracellular side, then imports exactly two potassium ions from outside to the cytoplasm. Both ion species move against their gradients.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            sodium: t.formatMessage(d.sodium),
            potassium: t.formatMessage(d.potassium),
            atp: t.formatMessage(d.atp),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-cf373098a30f.js.map
