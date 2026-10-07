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
import { n as s, r as c, t as l } from "./asset-urls-5fa07803599d.js";
import { n as u, t as d } from "./type-a73142cd456e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-fish-operculum-gill-ventilation-v1-ffca3ca40e77.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    textReplacements: {
      waterIn: t.formatMessage(g.waterIn),
      gills: t.formatMessage(g.gills),
      waterOut: t.formatMessage(g.waterOut),
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.vertebrateDiversity.vertebrateFishOperculumGillVentilation.aria`,
          defaultMessage: `How does water enter a bony fish's mouth, cross its gills, and leave beneath the operculum?`,
        },
        waterIn: {
          id: `learningBlock.vertebrateDiversity.vertebrateFishOperculumGillVentilation.waterIn`,
          defaultMessage: `Water in`,
        },
        gills: {
          id: `learningBlock.vertebrateDiversity.vertebrateFishOperculumGillVentilation.gills`,
          defaultMessage: `Gills`,
        },
        waterOut: {
          id: `learningBlock.vertebrateDiversity.vertebrateFishOperculumGillVentilation.waterOut`,
          defaultMessage: `Water out`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-e8b33347ae2e.js.map
