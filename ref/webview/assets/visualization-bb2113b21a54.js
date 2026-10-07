import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-7e1d6c4d3594.js";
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
            `actin-filament-polymerization-v1-958d26b01c37.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n();
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.actinFilamentPolymerization.ariaLabel`,
            defaultMessage: `Explain how actin monomers joining a filament's barbed end can advance the adjacent plasma membrane.`,
          }),
          mode: `animated`,
          textReplacements: {
            actin: t.formatMessage({
              id: `learningBlock.actinFilamentPolymerization.actin`,
              defaultMessage: `Actin`,
            }),
            plusEnd: t.formatMessage({
              id: `learningBlock.actinFilamentPolymerization.plusEnd`,
              defaultMessage: `+ end`,
            }),
            membrane: t.formatMessage({
              id: `learningBlock.actinFilamentPolymerization.membrane`,
              defaultMessage: `Membrane`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-bb2113b21a54.js.map
