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
import { n as s, t as c } from "./type-fe38f4b848ea.js";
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
            `cholesterol-membrane-fluidity-v1-976c6639654c.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        cool: {
          id: `learningBlock.cholesterolMembraneFluidity.label.cool`,
          defaultMessage: `Cool`,
        },
        warm: {
          id: `learningBlock.cholesterolMembraneFluidity.label.warm`,
          defaultMessage: `Warm`,
        },
        withoutCholesterol: {
          id: `learningBlock.cholesterolMembraneFluidity.label.withoutCholesterol`,
          defaultMessage: `No cholesterol`,
        },
        cholesterol: {
          id: `learningBlock.cholesterolMembraneFluidity.label.cholesterol`,
          defaultMessage: `With cholesterol`,
        },
        polarTips: {
          id: `learningBlock.cholesterolMembraneFluidity.label.polarTips`,
          defaultMessage: `Polar –OH`,
        },
        fluidity: {
          id: `learningBlock.cholesterolMembraneFluidity.label.fluidity`,
          defaultMessage: `Fluidity buffer`,
        },
        ariaLabel: {
          id: `learningBlock.cholesterolMembraneFluidity.ariaLabel`,
          defaultMessage: `In an animal-cell phospholipid bilayer, cholesterol molecules sit between the nonpolar fatty-acid tails with their small polar hydroxyl tips near the water-facing head groups. Their rigid steroid bodies help buffer membrane fluidity, restraining excessive motion when warm and reducing tight packing when cool.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            cool: t.formatMessage(d.cool),
            warm: t.formatMessage(d.warm),
            withoutCholesterol: t.formatMessage(d.withoutCholesterol),
            cholesterol: t.formatMessage(d.cholesterol),
            polarTips: t.formatMessage(d.polarTips),
            fluidity: t.formatMessage(d.fluidity),
          },
        });
      }));
  }))();
}
p();
export { f as CholesterolMembraneFluidityVisualization };
//# sourceMappingURL=visualization-2ce029902295.js.map
