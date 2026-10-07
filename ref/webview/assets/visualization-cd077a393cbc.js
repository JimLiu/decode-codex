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
import { n as u, t as d } from "./type-3ccbde9870dd.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-whale-mammal-not-fish-v1-ac4982066c62.json`,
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
    mode: `static`,
    textReplacements: {
      whaleMammal: t.formatMessage(g.whaleMammal),
      airLungs: t.formatMessage(g.airLungs),
      sharkFish: t.formatMessage(g.sharkFish),
      gills: t.formatMessage(g.gills),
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
          id: `learningBlock.vertebrateDiversity.vertebrateWhaleMammalNotFish.aria`,
          defaultMessage: `Why is a whale a mammal even though its streamlined aquatic shape resembles a fish?`,
        },
        whaleMammal: {
          id: `learningBlock.vertebrateDiversity.vertebrateWhaleMammalNotFish.whaleMammal`,
          defaultMessage: `Whale = mammal`,
        },
        airLungs: {
          id: `learningBlock.vertebrateDiversity.vertebrateWhaleMammalNotFish.airLungs`,
          defaultMessage: `Air + lungs`,
        },
        sharkFish: {
          id: `learningBlock.vertebrateDiversity.vertebrateWhaleMammalNotFish.sharkFish`,
          defaultMessage: `Shark = fish`,
        },
        gills: {
          id: `learningBlock.vertebrateDiversity.vertebrateWhaleMammalNotFish.gills`,
          defaultMessage: `Gills`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-cd077a393cbc.js.map
