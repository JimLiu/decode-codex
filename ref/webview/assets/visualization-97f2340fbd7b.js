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
import { n as s, t as c } from "./type-9865b84bddc0.js";
var l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (l = i()),
      (u = new URL(
        `` +
          new URL(
            `osmosis-across-selectively-permeable-membrane-v1-2d646e8d90b4.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        water: {
          id: `learningBlock.osmosisAcrossSelectivelyPermeableMembrane.label.water`,
          defaultMessage: `More water`,
        },
        solute: {
          id: `learningBlock.osmosisAcrossSelectivelyPermeableMembrane.label.solute`,
          defaultMessage: `More solute`,
        },
        osmosis: {
          id: `learningBlock.osmosisAcrossSelectivelyPermeableMembrane.label.osmosis`,
          defaultMessage: `Osmosis`,
        },
        ariaLabel: {
          id: `learningBlock.osmosisAcrossSelectivelyPermeableMembrane.ariaLabel`,
          defaultMessage: `Water moves through a membrane aquaporin from the side with less nonpenetrating solute and more available water toward the side with more nonpenetrating solute and less available water. The impermeant solute stays in place and no ATP is used.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            water: t.formatMessage(d.water),
            solute: t.formatMessage(d.solute),
            osmosis: t.formatMessage(d.osmosis),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-97f2340fbd7b.js.map
