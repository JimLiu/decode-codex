import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s } from "./asset-urls-aa25796c05cc.js";
import { n as c, t as l } from "./type-1fc17825b632.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (o(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `ciliary-power-and-recovery-stroke-v1-6277eebd2b76.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.ciliaryPowerAndRecoveryStroke.ariaLabel`,
            defaultMessage: `Explain how a motile cilium's effective power stroke and bent recovery stroke create net movement of material over a cell surface.`,
          }),
          mode: `animated`,
          textReplacements: {
            power: t.formatMessage({
              id: `learningBlock.ciliaryPowerAndRecoveryStroke.power`,
              defaultMessage: `Power stroke`,
            }),
            recovery: t.formatMessage({
              id: `learningBlock.ciliaryPowerAndRecoveryStroke.recovery`,
              defaultMessage: `Recovery stroke`,
            }),
            particle: t.formatMessage({
              id: `learningBlock.ciliaryPowerAndRecoveryStroke.particle`,
              defaultMessage: `Particle`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-68bec7acf36b.js.map
