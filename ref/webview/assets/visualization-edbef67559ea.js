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
import { n as l, t as u } from "./type-3c3d4ddf8eae.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `static`,
    textReplacements: {
      wet: t.formatMessage(m.wet),
      dry: t.formatMessage(m.dry),
      cold: t.formatMessage(m.cold),
      warm: t.formatMessage(m.warm),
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
            `biome-temperature-precipitation-vegetation-v1-494d20d7d9f8.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.biomeTemperaturePrecipitationVegetation.ariaLabel`,
          defaultMessage: `How do temperature and precipitation together constrain biome vegetation?`,
        },
        wet: {
          id: `learningBlock.biomeTemperaturePrecipitationVegetation.wet`,
          defaultMessage: `Wet`,
        },
        dry: {
          id: `learningBlock.biomeTemperaturePrecipitationVegetation.dry`,
          defaultMessage: `Dry`,
        },
        cold: {
          id: `learningBlock.biomeTemperaturePrecipitationVegetation.cold`,
          defaultMessage: `Cold`,
        },
        warm: {
          id: `learningBlock.biomeTemperaturePrecipitationVegetation.warm`,
          defaultMessage: `Warm`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-edbef67559ea.js.map
