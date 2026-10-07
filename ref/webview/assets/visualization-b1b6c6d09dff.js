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
import { n as s, t as c } from "./type-d88acbd7550a.js";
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
            `plasma-membrane-fluid-mosaic-architecture-v1-0c7aae003629.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        outside: {
          id: `learningBlock.plasmaMembraneFluidMosaicArchitecture.label.outside`,
          defaultMessage: `Outside`,
        },
        protein: {
          id: `learningBlock.plasmaMembraneFluidMosaicArchitecture.label.protein`,
          defaultMessage: `Protein`,
        },
        sugars: {
          id: `learningBlock.plasmaMembraneFluidMosaicArchitecture.label.sugars`,
          defaultMessage: `Sugars`,
        },
        inside: {
          id: `learningBlock.plasmaMembraneFluidMosaicArchitecture.label.inside`,
          defaultMessage: `Cytoplasm`,
        },
        ariaLabel: {
          id: `learningBlock.plasmaMembraneFluidMosaicArchitecture.ariaLabel`,
          defaultMessage: `A fluid-mosaic animal-cell plasma membrane contains two opposed phospholipid leaflets, an integral transmembrane channel, a peripheral cytoplasmic protein, cholesterol between hydrophobic tails, and carbohydrate chains only on the extracellular face.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            outside: t.formatMessage(d.outside),
            protein: t.formatMessage(d.protein),
            sugars: t.formatMessage(d.sugars),
            inside: t.formatMessage(d.inside),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-b1b6c6d09dff.js.map
