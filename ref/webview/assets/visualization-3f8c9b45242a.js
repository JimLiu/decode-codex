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
import { n as s, r as c } from "./asset-urls-46300507968d.js";
import { n as l, t as u } from "./type-550b911e2ad9.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `animated`,
    textReplacements: {
      rain: t.formatMessage(m.rain),
      storage: t.formatMessage(m.storage),
      dry: t.formatMessage(m.dry),
    },
    thumbnailAssetKey: l.thumbnailAssetKey,
    presentationMode: e,
  });
}
var f, p, m;
function h() {
  return (h = e(() => {
    (s(),
      n(),
      a(),
      u(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `biome-desert-plant-water-conservation-v1-4471a1134b49.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.biomeDesertPlantWaterConservation.ariaLabel`,
          defaultMessage: `How can a desert plant persist between infrequent rain events?`,
        },
        rain: {
          id: `learningBlock.biomeDesertPlantWaterConservation.rain`,
          defaultMessage: `Rain`,
        },
        storage: {
          id: `learningBlock.biomeDesertPlantWaterConservation.storage`,
          defaultMessage: `Stored water`,
        },
        dry: {
          id: `learningBlock.biomeDesertPlantWaterConservation.dry`,
          defaultMessage: `Dry season`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-3f8c9b45242a.js.map
