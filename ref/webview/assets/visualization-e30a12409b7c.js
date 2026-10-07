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
import { i as s, r as c, t as l } from "./asset-urls-81f43b1f797a.js";
import { n as u, t as d } from "./type-3ddd1b7f2f89.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `evolution-biogeography-island-colonization-v1-3c03fa7d2326.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      c(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.evolutionBiogeographyIslandColonization.aria`,
          defaultMessage: `Why do nearby island species often resemble a mainland ancestor?`,
        },
        mainland: {
          id: `learningBlock.evolutionBiogeographyIslandColonization.mainland`,
          defaultMessage: `Mainland`,
        },
        island: {
          id: `learningBlock.evolutionBiogeographyIslandColonization.island`,
          defaultMessage: `Island`,
        },
        isolation: {
          id: `learningBlock.evolutionBiogeographyIslandColonization.isolation`,
          defaultMessage: `Isolation`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            mainland: t.formatMessage(h.mainland),
            island: t.formatMessage(h.island),
            isolation: t.formatMessage(h.isolation),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as EvolutionBiogeographyIslandColonizationVisualization };
//# sourceMappingURL=visualization-e30a12409b7c.js.map
