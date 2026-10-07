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
import { n as s, r as c, t as l } from "./asset-urls-e424889de0f5.js";
import { n as u, t as d } from "./type-1df450b5a80b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-mollusk-foot-modifications-v1-545a03433d94.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.animalMolluskFootModifications.aria`,
          defaultMessage: `How can a crawling snail and an octopus share the same molluscan body plan: compare a gastropod's broad crawling foot with the modified arms of a cephalopod while retaining their shared mantle.`,
        },
        gastropod: {
          id: `learningBlock.animalMolluskFootModifications.gastropod`,
          defaultMessage: `Gastropod`,
        },
        cephalopod: {
          id: `learningBlock.animalMolluskFootModifications.cephalopod`,
          defaultMessage: `Cephalopod`,
        },
        sharedMantle: {
          id: `learningBlock.animalMolluskFootModifications.sharedMantle`,
          defaultMessage: `Shared mantle`,
        },
        crawlingFoot: {
          id: `learningBlock.animalMolluskFootModifications.crawlingFoot`,
          defaultMessage: `Crawling foot`,
        },
        graspingArms: {
          id: `learningBlock.animalMolluskFootModifications.graspingArms`,
          defaultMessage: `Grasping arms`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            gastropod: t.formatMessage(h.gastropod),
            cephalopod: t.formatMessage(h.cephalopod),
            sharedMantle: t.formatMessage(h.sharedMantle),
            crawlingFoot: t.formatMessage(h.crawlingFoot),
            graspingArms: t.formatMessage(h.graspingArms),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalMolluskFootModificationsVisualization };
//# sourceMappingURL=visualization-7e7f05eaf0ca.js.map
