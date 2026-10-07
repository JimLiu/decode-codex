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
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-42af29e28dc1.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-transformation-free-dna-uptake-v1-4835b16a3f5a.json`,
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
        freeDna: t({
          id: `learningBlock.bacterialTransformationFreeDnaUptake.label.freeDna`,
          defaultMessage: `Free DNA`,
        }),
        uptake: t({
          id: `learningBlock.bacterialTransformationFreeDnaUptake.label.uptake`,
          defaultMessage: `Uptake`,
        }),
        newGene: t({
          id: `learningBlock.bacterialTransformationFreeDnaUptake.label.newGene`,
          defaultMessage: `New gene`,
        }),
        aria: t({
          id: `learningBlock.bacterialTransformationFreeDnaUptake.aria`,
          defaultMessage: `One amber extracellular DNA segment moves from outside a single stable bacterium, crosses its envelope, and becomes an identifiable segment of its blue chromosome.`,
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
            freeDna: t.formatMessage(h.freeDna),
            uptake: t.formatMessage(h.uptake),
            newGene: t.formatMessage(h.newGene),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialTransformationFreeDnaUptakeVisualization };
//# sourceMappingURL=visualization-abe19ad8ecde.js.map
