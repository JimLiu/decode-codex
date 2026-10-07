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
import { n as s, r as c, t as l } from "./asset-urls-26f62bef736e.js";
import { n as u, t as d } from "./type-caaa65c169e6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `transcription-termination-rna-release-v1-c04b3a22606e.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      l(),
      p(),
      (m = i()),
      (h = t({
        terminator: {
          id: `learningBlock.transcriptionTerminationRnaRelease.terminator`,
          defaultMessage: `Terminator`,
        },
        polymerase: {
          id: `learningBlock.transcriptionTerminationRnaRelease.polymerase`,
          defaultMessage: `Polymerase`,
        },
        released: {
          id: `learningBlock.transcriptionTerminationRnaRelease.released`,
          defaultMessage: `RNA released`,
        },
        aria: {
          id: `learningBlock.transcriptionTerminationRnaRelease.ariaLabel`,
          defaultMessage: `What happens when RNA polymerase reaches a transcription terminator?`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            terminator: t.formatMessage(h.terminator),
            polymerase: t.formatMessage(h.polymerase),
            released: t.formatMessage(h.released),
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-b7a313a2be0d.js.map
