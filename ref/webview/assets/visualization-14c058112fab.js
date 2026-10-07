import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-4e19347528d4.js";
import { n as c, t as l } from "./type-c20397973282.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `cellular-environment-interactions-overview-v1-50af7da8e144.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellularEnvironmentInteractionsOverview.ariaLabel`,
            defaultMessage: `Plant cell supported by an exterior cellulose wall and animal cell attached to an exterior extracellular matrix; both have a plasma membrane.`,
          }),
          mode: `static`,
          textReplacements: {
            plant: t.formatMessage({
              id: `learningBlock.cellularEnvironmentInteractionsOverview.label.plant`,
              defaultMessage: `Plant cell`,
            }),
            animal: t.formatMessage({
              id: `learningBlock.cellularEnvironmentInteractionsOverview.label.animal`,
              defaultMessage: `Animal cell`,
            }),
            wall: t.formatMessage({
              id: `learningBlock.cellularEnvironmentInteractionsOverview.label.wall`,
              defaultMessage: `Cell wall`,
            }),
            matrix: t.formatMessage({
              id: `learningBlock.cellularEnvironmentInteractionsOverview.label.matrix`,
              defaultMessage: `ECM`,
            }),
            membrane: t.formatMessage({
              id: `learningBlock.cellularEnvironmentInteractionsOverview.label.membrane`,
              defaultMessage: `Membrane`,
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
//# sourceMappingURL=visualization-14c058112fab.js.map
