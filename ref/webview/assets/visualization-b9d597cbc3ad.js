import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-d224d9727c3f.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `concentration-gradient-equilibrium-v1-315774ac6efb.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.concentrationGradientEquilibrium.ariaLabel`,
            defaultMessage: `Concentration comparison: unequal particle densities create net movement down a gradient, while equal densities maintain balanced movement in both directions with no net change.`,
          }),
          i = {
            gradient: t.formatMessage({
              id: `learningBlock.concentrationGradientEquilibrium.gradient`,
              defaultMessage: `Gradient`,
            }),
            equilibrium: t.formatMessage({
              id: `learningBlock.concentrationGradientEquilibrium.equilibrium`,
              defaultMessage: `Equilibrium`,
            }),
            net: t.formatMessage({
              id: `learningBlock.concentrationGradientEquilibrium.net`,
              defaultMessage: `Net movement`,
            }),
            noNet: t.formatMessage({
              id: `learningBlock.concentrationGradientEquilibrium.noNet`,
              defaultMessage: `No net flow`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-b9d597cbc3ad.js.map
