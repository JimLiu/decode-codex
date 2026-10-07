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
import { n as s, t as c } from "./type-dd0c1b24d29b.js";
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
            `phospholipid-bilayer-self-assembly-v1-4d6502640b23.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        water: {
          id: `learningBlock.phospholipidBilayerSelfAssembly.label.water`,
          defaultMessage: `Water`,
        },
        tailsCluster: {
          id: `learningBlock.phospholipidBilayerSelfAssembly.label.tailsCluster`,
          defaultMessage: `Tails cluster`,
        },
        bilayer: {
          id: `learningBlock.phospholipidBilayerSelfAssembly.label.bilayer`,
          defaultMessage: `Bilayer`,
        },
        ariaLabel: {
          id: `learningBlock.phospholipidBilayerSelfAssembly.ariaLabel`,
          defaultMessage: `Individual phospholipids rotate and gather in water until two opposing leaflets form; polar heads face aqueous regions on both sides while paired nonpolar tails cluster in the protected membrane core.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r(),
          n = {
            water: t.formatMessage(d.water),
            tailsCluster: t.formatMessage(d.tailsCluster),
            bilayer: t.formatMessage(d.bilayer),
          };
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
p();
export { f as PhospholipidBilayerSelfAssemblyVisualization };
//# sourceMappingURL=visualization-2526d16d91e7.js.map
