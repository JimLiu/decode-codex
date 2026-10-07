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
import { n as l, t as u } from "./type-b9a15c3acd3e.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `animated`,
    textReplacements: {
      covered: t.formatMessage(m.covered),
      bare: t.formatMessage(m.bare),
      moreErosion: t.formatMessage(m.moreErosion),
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
            `ecosystem-service-vegetation-soil-erosion-prevention-v1-5ad6d7cb91a9.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.ecosystemServiceVegetationSoilErosionPrevention.ariaLabel`,
          defaultMessage: `How do plant cover and roots reduce rainfall-driven soil erosion?`,
        },
        covered: {
          id: `learningBlock.ecosystemServiceVegetationSoilErosionPrevention.covered`,
          defaultMessage: `Covered`,
        },
        bare: {
          id: `learningBlock.ecosystemServiceVegetationSoilErosionPrevention.bare`,
          defaultMessage: `Bare`,
        },
        moreErosion: {
          id: `learningBlock.ecosystemServiceVegetationSoilErosionPrevention.moreErosion`,
          defaultMessage: `More erosion`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-db972f862720.js.map
