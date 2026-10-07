import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-6e741851241a.js";
import { n as u, t as d } from "./type-6780214dbd77.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-virus-genome-replication-and-capsid-assembly-v1-db19e058704f.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        copy: t({
          id: `learningBlock.animalVirusGenomeReplicationAndCapsidAssembly.label.copy`,
          defaultMessage: `Copy genome`,
        }),
        proteins: t({
          id: `learningBlock.animalVirusGenomeReplicationAndCapsidAssembly.label.proteins`,
          defaultMessage: `Make proteins`,
        }),
        assemble: t({
          id: `learningBlock.animalVirusGenomeReplicationAndCapsidAssembly.label.assemble`,
          defaultMessage: `Assemble`,
        }),
        aria: t({
          id: `learningBlock.animalVirusGenomeReplicationAndCapsidAssembly.aria`,
          defaultMessage: `Within one nucleated host cell, the entering viral genome is copied into multiple continuous strands, host-made capsid components appear, and each new assembled particle packages a copied genome.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            copy: t.formatMessage(h.copy),
            proteins: t.formatMessage(h.proteins),
            assemble: t.formatMessage(h.assemble),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export {
  g as AnimalVirusGenomeReplicationAndCapsidAssemblyVisualization,
  g as default,
};
//# sourceMappingURL=visualization-f714413db623.js.map
