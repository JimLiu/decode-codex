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
import { n as u, t as d } from "./type-3d08c7be808d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacteriophage-lytic-replication-and-lysis-v1-66259af286e6.json`,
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
          id: `learningBlock.bacteriophageLyticReplicationAndLysis.label.copy`,
          defaultMessage: `Copy DNA`,
        }),
        assemble: t({
          id: `learningBlock.bacteriophageLyticReplicationAndLysis.label.assemble`,
          defaultMessage: `Assemble`,
        }),
        release: t({
          id: `learningBlock.bacteriophageLyticReplicationAndLysis.label.release`,
          defaultMessage: `Release`,
        }),
        aria: t({
          id: `learningBlock.bacteriophageLyticReplicationAndLysis.aria`,
          defaultMessage: `One infected bacterium contains a visible viral genome that duplicates before several complete phage icons appear and move outward through vector rupture marks.`,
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
            assemble: t.formatMessage(h.assemble),
            release: t.formatMessage(h.release),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacteriophageLyticReplicationAndLysisVisualization };
//# sourceMappingURL=visualization-c2509e096a76.js.map
