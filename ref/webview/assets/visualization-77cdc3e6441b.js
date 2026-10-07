import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-aa25796c05cc.js";
import { n as l, t as u } from "./type-018087453a82.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `eukaryotic-flagellum-propulsion-v1-dc90b3eaec91.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n();
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.eukaryoticFlagellumPropulsion.ariaLabel`,
            defaultMessage: `Connect a traveling bend along one eukaryotic flagellum with propulsion of its attached cell in the opposite direction.`,
          }),
          mode: `animated`,
          textReplacements: {
            wave: t.formatMessage({
              id: `learningBlock.eukaryoticFlagellumPropulsion.wave`,
              defaultMessage: `Wave`,
            }),
            flagellum: t.formatMessage({
              id: `learningBlock.eukaryoticFlagellumPropulsion.flagellum`,
              defaultMessage: `Flagellum`,
            }),
            movement: t.formatMessage({
              id: `learningBlock.eukaryoticFlagellumPropulsion.movement`,
              defaultMessage: `Cell movement`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-77cdc3e6441b.js.map
