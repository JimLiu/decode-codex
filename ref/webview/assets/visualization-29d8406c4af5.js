import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-be1fb62525a4.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `intracellular-receptor-hormone-binding-v1-4b5db2da749c.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.intracellularReceptorHormoneBinding.ariaLabel`,
            defaultMessage: `One lipid-soluble hormone crosses the plasma membrane, binds a receptor inside the cell, and travels with that receptor toward the nucleus.`,
          }),
          mode: `animated`,
          textReplacements: {
            hormone: t.formatMessage({
              id: `learningBlock.intracellularReceptorHormoneBinding.label.hormone`,
              defaultMessage: `Hormone`,
            }),
            receptor: t.formatMessage({
              id: `learningBlock.intracellularReceptorHormoneBinding.label.receptor`,
              defaultMessage: `Receptor`,
            }),
            nucleus: t.formatMessage({
              id: `learningBlock.intracellularReceptorHormoneBinding.label.nucleus`,
              defaultMessage: `Nucleus`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as IntracellularReceptorHormoneBindingVisualization };
//# sourceMappingURL=visualization-29d8406c4af5.js.map
