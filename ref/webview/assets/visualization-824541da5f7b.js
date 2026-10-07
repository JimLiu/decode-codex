import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-878dfade23e3.js";
import { n as l, t as u } from "./type-bc6a88a45b34.js";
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
            `producer-to-consumer-energy-transfer-v1-33ac3b29d1b5.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.producerToConsumerEnergyTransfer.ariaLabel`,
            defaultMessage: `A continuous energy marker enters a plant from sunlight, moves from the plant to the rabbit that eats it, and continues from the rabbit to a hawk; every feeding arrow points from the organism eaten to its eater.`,
          }),
          i = {
            sunlight: t.formatMessage({
              id: `learningBlock.producerToConsumerEnergyTransfer.sunlight`,
              defaultMessage: `Sunlight`,
            }),
            producer: t.formatMessage({
              id: `learningBlock.producerToConsumerEnergyTransfer.producer`,
              defaultMessage: `Producer`,
            }),
            consumer: t.formatMessage({
              id: `learningBlock.producerToConsumerEnergyTransfer.consumer`,
              defaultMessage: `Food → eater`,
            }),
            energy: t.formatMessage({
              id: `learningBlock.producerToConsumerEnergyTransfer.energy`,
              defaultMessage: `Energy moves →`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-824541da5f7b.js.map
