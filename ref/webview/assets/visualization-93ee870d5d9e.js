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
import { n as u, t as d } from "./type-49e316e8efab.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `eukaryotic-virus-host-cell-infection-cycle-v1-974c1ab40e08.json`,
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
        attach: t({
          id: `learningBlock.eukaryoticVirusHostCellInfectionCycle.label.attach`,
          defaultMessage: `Attach`,
        }),
        enter: t({
          id: `learningBlock.eukaryoticVirusHostCellInfectionCycle.label.enter`,
          defaultMessage: `Enter`,
        }),
        copy: t({
          id: `learningBlock.eukaryoticVirusHostCellInfectionCycle.label.copy`,
          defaultMessage: `Copy`,
        }),
        assemble: t({
          id: `learningBlock.eukaryoticVirusHostCellInfectionCycle.label.assemble`,
          defaultMessage: `Assemble`,
        }),
        exit: t({
          id: `learningBlock.eukaryoticVirusHostCellInfectionCycle.label.exit`,
          defaultMessage: `Exit`,
        }),
        aria: t({
          id: `learningBlock.eukaryoticVirusHostCellInfectionCycle.aria`,
          defaultMessage: `One nucleated animal host cell anchors a connected pathway from extracellular attachment through entry and uncoating to intracellular copying, assembly, and release of new virions.`,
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
            attach: t.formatMessage(h.attach),
            enter: t.formatMessage(h.enter),
            copy: t.formatMessage(h.copy),
            assemble: t.formatMessage(h.assemble),
            exit: t.formatMessage(h.exit),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export {
  g as EukaryoticVirusHostCellInfectionCycleVisualization,
  g as default,
};
//# sourceMappingURL=visualization-93ee870d5d9e.js.map
