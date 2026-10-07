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
import { n as s, t as c } from "./type-1c85b0dfed0f.js";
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
            `simple-diffusion-across-membrane-v1-2eb86369e5bd.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        high: {
          id: `learningBlock.simpleDiffusionAcrossMembrane.label.high`,
          defaultMessage: `High`,
        },
        low: {
          id: `learningBlock.simpleDiffusionAcrossMembrane.label.low`,
          defaultMessage: `Low`,
        },
        direct: {
          id: `learningBlock.simpleDiffusionAcrossMembrane.label.direct`,
          defaultMessage: `Direct diffusion`,
        },
        ariaLabel: {
          id: `learningBlock.simpleDiffusionAcrossMembrane.ariaLabel`,
          defaultMessage: `A small nonpolar molecule moves continuously from a higher extracellular concentration directly through the phospholipid bilayer to a lower cytoplasmic concentration. No transport protein or ATP is involved.`,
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
            high: t.formatMessage(d.high),
            low: t.formatMessage(d.low),
            direct: t.formatMessage(d.direct),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-93675c66fc83.js.map
