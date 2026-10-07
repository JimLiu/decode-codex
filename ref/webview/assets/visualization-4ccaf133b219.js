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
import { n as s, t as c } from "./type-f0e22c55295b.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `epithelial-apical-basal-polarity-basement-membrane-v1-29efaa7ad578.json`,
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
      (f = t({
        ariaLabel: {
          id: `learningBlock.epithelialApicalBasalPolarityBasementMembrane.ariaLabel`,
          defaultMessage: `Polarized epithelial cells expose an apical surface to the outside or lumen and anchor their basal surface to a basement membrane over connective tissue.`,
        },
        apical: {
          id: `learningBlock.epithelialApicalBasalPolarityBasementMembrane.label.apical`,
          defaultMessage: `Apical surface`,
        },
        epithelium: {
          id: `learningBlock.epithelialApicalBasalPolarityBasementMembrane.label.epithelium`,
          defaultMessage: `Epithelium`,
        },
        basal: {
          id: `learningBlock.epithelialApicalBasalPolarityBasementMembrane.label.basal`,
          defaultMessage: `Basal surface`,
        },
        basement: {
          id: `learningBlock.epithelialApicalBasalPolarityBasementMembrane.label.basement`,
          defaultMessage: `Basement membrane`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            apical: t.formatMessage(f.apical),
            epithelium: t.formatMessage(f.epithelium),
            basal: t.formatMessage(f.basal),
            basement: t.formatMessage(f.basement),
          },
        });
      }));
  }))();
}
m();
export { p as EpithelialApicalBasalPolarityBasementMembraneVisualization };
//# sourceMappingURL=visualization-4ccaf133b219.js.map
