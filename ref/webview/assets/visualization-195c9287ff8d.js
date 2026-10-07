import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-a215e928bcb4.js";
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
            `membrane-channel-carrier-specificity-v1-1db898374e2e.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.membraneChannelCarrierSpecificity.ariaLabel`,
            defaultMessage: `Membrane protein comparison: an open water-selective channel differs from a carrier with a binding pocket shaped for a glucose molecule.`,
          }),
          i = {
            channel: t.formatMessage({
              id: `learningBlock.membraneChannelCarrierSpecificity.channel`,
              defaultMessage: `Channel`,
            }),
            carrier: t.formatMessage({
              id: `learningBlock.membraneChannelCarrierSpecificity.carrier`,
              defaultMessage: `Carrier`,
            }),
            water: t.formatMessage({
              id: `learningBlock.membraneChannelCarrierSpecificity.water`,
              defaultMessage: `Water`,
            }),
            glucose: t.formatMessage({
              id: `learningBlock.membraneChannelCarrierSpecificity.glucose`,
              defaultMessage: `Glucose`,
            }),
            specific: t.formatMessage({
              id: `learningBlock.membraneChannelCarrierSpecificity.specific`,
              defaultMessage: `Specific fit`,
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
//# sourceMappingURL=visualization-195c9287ff8d.js.map
