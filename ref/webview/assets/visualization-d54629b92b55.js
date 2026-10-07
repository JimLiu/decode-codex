import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-bbfe8c75e571.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-stem-vascular-bundle-cross-section-v1-142ea1551aff.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            epidermis: t.formatMessage({
              id: `learningBlock.plantStemVascularBundleCrossSection.epidermis`,
              defaultMessage: `Epidermis`,
            }),
            groundTissue: t.formatMessage({
              id: `learningBlock.plantStemVascularBundleCrossSection.groundTissue`,
              defaultMessage: `Ground tissue`,
            }),
            pith: t.formatMessage({
              id: `learningBlock.plantStemVascularBundleCrossSection.pith`,
              defaultMessage: `Pith`,
            }),
            xylem: t.formatMessage({
              id: `learningBlock.plantStemVascularBundleCrossSection.xylem`,
              defaultMessage: `Xylem`,
            }),
            phloem: t.formatMessage({
              id: `learningBlock.plantStemVascularBundleCrossSection.phloem`,
              defaultMessage: `Phloem`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantStemVascularBundleCrossSection.ariaLabel`,
            defaultMessage: `Flowering-plant stem cross section showing an outer epidermis, surrounding ground tissue, a central pith, and a ring of vascular bundles with xylem toward the center and phloem toward the outside`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-d54629b92b55.js.map
