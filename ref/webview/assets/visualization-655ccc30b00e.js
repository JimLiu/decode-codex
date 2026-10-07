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
import { n as u, t as d } from "./type-b58fa045c9d8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-echinoderm-larval-to-adult-symmetry-v1-a5e74a3b722e.json`,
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
          id: `learningBlock.animalEchinodermLarvalToAdultSymmetry.aria`,
          defaultMessage: `Why can a radial adult echinoderm belong to the bilaterian lineage: follow a bilateral echinoderm larva through metamorphosis into an adult with fivefold radial symmetry.`,
        },
        bilateralLarva: {
          id: `learningBlock.animalEchinodermLarvalToAdultSymmetry.bilateralLarva`,
          defaultMessage: `Bilateral larva`,
        },
        metamorphosis: {
          id: `learningBlock.animalEchinodermLarvalToAdultSymmetry.metamorphosis`,
          defaultMessage: `Metamorphosis`,
        },
        adultFivePlanes: {
          id: `learningBlock.animalEchinodermLarvalToAdultSymmetry.adultFivePlanes`,
          defaultMessage: `Adult: 5 planes`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            bilateralLarva: t.formatMessage(h.bilateralLarva),
            metamorphosis: t.formatMessage(h.metamorphosis),
            adultFivePlanes: t.formatMessage(h.adultFivePlanes),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalEchinodermLarvalToAdultSymmetryVisualization };
//# sourceMappingURL=visualization-655ccc30b00e.js.map
