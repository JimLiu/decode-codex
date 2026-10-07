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
import { n as l, t as u } from "./type-79754ddd4084.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `animated`,
    textReplacements: {
      moistAir: t.formatMessage(m.moistAir),
      windwardRain: t.formatMessage(m.windwardRain),
      dryLeeward: t.formatMessage(m.dryLeeward),
      rainShadow: t.formatMessage(m.rainShadow),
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
            `biome-orographic-rain-shadow-v1-4df354a02334.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.biomeOrographicRainShadow.ariaLabel`,
          defaultMessage: `Why is a mountain's windward slope often wetter than its leeward rain shadow?`,
        },
        moistAir: {
          id: `learningBlock.biomeOrographicRainShadow.moistAir`,
          defaultMessage: `Moist air`,
        },
        windwardRain: {
          id: `learningBlock.biomeOrographicRainShadow.windwardRain`,
          defaultMessage: `Windward rain`,
        },
        dryLeeward: {
          id: `learningBlock.biomeOrographicRainShadow.dryLeeward`,
          defaultMessage: `Dry leeward`,
        },
        rainShadow: {
          id: `learningBlock.biomeOrographicRainShadow.rainShadow`,
          defaultMessage: `Rain shadow`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-784ce7ec2fde.js.map
