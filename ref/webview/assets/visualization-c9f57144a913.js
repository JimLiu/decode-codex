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
import { n as s, t as c } from "./type-ba757dc9e400.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `bacterial-cell-shapes-and-arrangements-v1-621a3164743a.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = {
        cocci: t({
          id: `learningBlock.bacterialCellShapesAndArrangements.label.cocci`,
          defaultMessage: `Cocci`,
        }),
        bacilli: t({
          id: `learningBlock.bacterialCellShapesAndArrangements.label.bacilli`,
          defaultMessage: `Bacilli`,
        }),
        spirilla: t({
          id: `learningBlock.bacterialCellShapesAndArrangements.label.spirilla`,
          defaultMessage: `Spirilla`,
        }),
        pairs: t({
          id: `learningBlock.bacterialCellShapesAndArrangements.label.pairs`,
          defaultMessage: `Pairs`,
        }),
        chains: t({
          id: `learningBlock.bacterialCellShapesAndArrangements.label.chains`,
          defaultMessage: `Chains`,
        }),
        clusters: t({
          id: `learningBlock.bacterialCellShapesAndArrangements.label.clusters`,
          defaultMessage: `Clusters`,
        }),
        aria: t({
          id: `learningBlock.bacterialCellShapesAndArrangements.aria`,
          defaultMessage: `Compare spherical cocci, rod-shaped bacilli, and helical spirilla above distinct pairs, chains, and clusters; exact cell outlines and grouping remain directly countable.`,
        }),
      }),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          textReplacements: {
            cocci: t.formatMessage(f.cocci),
            bacilli: t.formatMessage(f.bacilli),
            spirilla: t.formatMessage(f.spirilla),
            pairs: t.formatMessage(f.pairs),
            chains: t.formatMessage(f.chains),
            clusters: t.formatMessage(f.clusters),
          },
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as BacterialCellShapesAndArrangementsVisualization };
//# sourceMappingURL=visualization-c9f57144a913.js.map
