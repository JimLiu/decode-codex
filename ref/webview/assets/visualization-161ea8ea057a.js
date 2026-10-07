import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b6e1607abec3.js";
import { n as l, t as u } from "./type-719c392ffb20.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `resource-partitioning-habitat-zones-v1-98e276b31d2a.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      upperCanopy: t.formatMessage({
        id: `learningBlock.communityEcology.resourcePartitioningHabitatZones.upperCanopy`,
        defaultMessage: `Upper canopy`,
      }),
      lowerCanopy: t.formatMessage({
        id: `learningBlock.communityEcology.resourcePartitioningHabitatZones.lowerCanopy`,
        defaultMessage: `Lower canopy`,
      }),
      coexistence: t.formatMessage({
        id: `learningBlock.communityEcology.resourcePartitioningHabitatZones.coexistence`,
        defaultMessage: `Coexistence`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.resourcePartitioningHabitatZones.ariaLabel`,
      defaultMessage: `Explain how similar species can reduce competition by using distinct zones within the same habitat.`,
    });
  return (0, m.jsx)(a, {
    animationUrl: d,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: i,
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: l.thumbnailAssetKey,
    presentationMode: e,
  });
}
var m;
function h() {
  return (h = e(() => {
    (t(), i(), u(), o(), f(), (m = r()));
  }))();
}
h();
export { p as ResourcePartitioningHabitatZonesVisualization };
//# sourceMappingURL=visualization-161ea8ea057a.js.map
