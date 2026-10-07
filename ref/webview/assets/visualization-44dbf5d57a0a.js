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
import { n as u, t as d } from "./type-7142547afcd9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-mollusk-mantle-foot-visceral-mass-v1-ebdcdea8384b.json`,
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
          id: `learningBlock.animalMolluskMantleFootVisceralMass.aria`,
          defaultMessage: `Which three anatomical regions define the generalized mollusk body plan: locate the mantle, internal visceral mass, and ventral muscular foot on one recognizable snail.`,
        },
        mantle: {
          id: `learningBlock.animalMolluskMantleFootVisceralMass.mantle`,
          defaultMessage: `Mantle`,
        },
        visceralMass: {
          id: `learningBlock.animalMolluskMantleFootVisceralMass.visceralMass`,
          defaultMessage: `Visceral mass`,
        },
        muscularFoot: {
          id: `learningBlock.animalMolluskMantleFootVisceralMass.muscularFoot`,
          defaultMessage: `Muscular foot`,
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
            mantle: t.formatMessage(h.mantle),
            visceralMass: t.formatMessage(h.visceralMass),
            muscularFoot: t.formatMessage(h.muscularFoot),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalMolluskMantleFootVisceralMassVisualization };
//# sourceMappingURL=visualization-44dbf5d57a0a.js.map
