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
import { n as u, t as d } from "./type-ab95f7c62d15.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacteriophage-structure-and-host-recognition-v1-287cc10eba6e.json`,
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
        capsid: t({
          id: `learningBlock.bacteriophageStructureAndHostRecognition.label.capsid`,
          defaultMessage: `Capsid`,
        }),
        dna: t({
          id: `learningBlock.bacteriophageStructureAndHostRecognition.label.dna`,
          defaultMessage: `DNA`,
        }),
        tail: t({
          id: `learningBlock.bacteriophageStructureAndHostRecognition.label.tail`,
          defaultMessage: `Tail`,
        }),
        receptor: t({
          id: `learningBlock.bacteriophageStructureAndHostRecognition.label.receptor`,
          defaultMessage: `Receptor`,
        }),
        aria: t({
          id: `learningBlock.bacteriophageStructureAndHostRecognition.aria`,
          defaultMessage: `One enlarged T4-like bacteriophage sits above a bacterial host, with a vector genome in its capsid and a receptor target aligned directly below its tail fibers.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            capsid: t.formatMessage(h.capsid),
            dna: t.formatMessage(h.dna),
            tail: t.formatMessage(h.tail),
            receptor: t.formatMessage(h.receptor),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacteriophageStructureAndHostRecognitionVisualization };
//# sourceMappingURL=visualization-172bc09df001.js.map
