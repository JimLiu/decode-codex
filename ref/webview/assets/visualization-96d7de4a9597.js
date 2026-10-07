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
import { n as l, t as u } from "./type-308d0e89eeab.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `static`,
    textReplacements: {
      sunlight: t.formatMessage(m.sunlight),
      photic: t.formatMessage(m.photic),
      aphotic: t.formatMessage(m.aphotic),
      lessLight: t.formatMessage(m.lessLight),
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
            `biome-aquatic-photic-and-aphotic-zones-v1-4e8ff047bdc5.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.biomeAquaticPhoticAndAphoticZones.ariaLabel`,
          defaultMessage: `How does declining light with depth separate photic and aphotic aquatic zones?`,
        },
        sunlight: {
          id: `learningBlock.biomeAquaticPhoticAndAphoticZones.sunlight`,
          defaultMessage: `Sunlight`,
        },
        photic: {
          id: `learningBlock.biomeAquaticPhoticAndAphoticZones.photic`,
          defaultMessage: `Photic`,
        },
        aphotic: {
          id: `learningBlock.biomeAquaticPhoticAndAphoticZones.aphotic`,
          defaultMessage: `Aphotic`,
        },
        lessLight: {
          id: `learningBlock.biomeAquaticPhoticAndAphoticZones.lessLight`,
          defaultMessage: `Less light`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-96d7de4a9597.js.map
