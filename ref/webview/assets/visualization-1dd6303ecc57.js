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
import { n as u, t as d } from "./type-a79469a0080a.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-cell-envelope-and-accessory-structures-v1-1953ed4520bb.json`,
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
        cellWall: t({
          id: `learningBlock.bacterialCellEnvelopeAndAccessoryStructures.label.cellWall`,
          defaultMessage: `Cell wall`,
        }),
        dna: t({
          id: `learningBlock.bacterialCellEnvelopeAndAccessoryStructures.label.dna`,
          defaultMessage: `DNA`,
        }),
        plasmid: t({
          id: `learningBlock.bacterialCellEnvelopeAndAccessoryStructures.label.plasmid`,
          defaultMessage: `Plasmid`,
        }),
        flagellum: t({
          id: `learningBlock.bacterialCellEnvelopeAndAccessoryStructures.label.flagellum`,
          defaultMessage: `Flagellum`,
        }),
        aria: t({
          id: `learningBlock.bacterialCellEnvelopeAndAccessoryStructures.aria`,
          defaultMessage: `An enlarged empty-interior rod-shaped bacterial host carries an explicitly unenclosed vector chromosome, a distinct circular plasmid, free ribosomes, an envelope boundary, and its visible right-hand flagellum.`,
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
            cellWall: t.formatMessage(h.cellWall),
            dna: t.formatMessage(h.dna),
            plasmid: t.formatMessage(h.plasmid),
            flagellum: t.formatMessage(h.flagellum),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialCellEnvelopeAndAccessoryStructuresVisualization };
//# sourceMappingURL=visualization-1dd6303ecc57.js.map
