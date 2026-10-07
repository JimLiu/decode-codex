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
import { n as s, t as c } from "./type-2553d85b2745.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `epithelial-nonvascular-connective-tissue-blood-supply-v1-6397727fbc3c.json`,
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
          id: `learningBlock.epithelialNonvascularConnectiveTissueBloodSupply.ariaLabel`,
          defaultMessage: `Epithelia do not contain blood vessels; nutrients diffuse from vessels in the underlying connective tissue across the basement membrane to epithelial cells.`,
        },
        nonvascular: {
          id: `learningBlock.epithelialNonvascularConnectiveTissueBloodSupply.label.nonvascular`,
          defaultMessage: `No vessels`,
        },
        diffusion: {
          id: `learningBlock.epithelialNonvascularConnectiveTissueBloodSupply.label.diffusion`,
          defaultMessage: `Diffusion`,
        },
        blood: {
          id: `learningBlock.epithelialNonvascularConnectiveTissueBloodSupply.label.blood`,
          defaultMessage: `Blood supply`,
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
            nonvascular: t.formatMessage(f.nonvascular),
            diffusion: t.formatMessage(f.diffusion),
            blood: t.formatMessage(f.blood),
          },
        });
      }));
  }))();
}
m();
export { p as EpithelialNonvascularConnectiveTissueBloodSupplyVisualization };
//# sourceMappingURL=visualization-addaf0723020.js.map
