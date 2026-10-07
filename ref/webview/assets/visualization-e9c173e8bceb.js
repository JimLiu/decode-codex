import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-1b82a77caf7f.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-root-cross-section-tissue-systems-v1-7a3a5c2b6b9c.json`,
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
              id: `learningBlock.plantRootCrossSectionTissueSystems.epidermis`,
              defaultMessage: `Epidermis`,
            }),
            cortex: t.formatMessage({
              id: `learningBlock.plantRootCrossSectionTissueSystems.cortex`,
              defaultMessage: `Cortex`,
            }),
            endodermis: t.formatMessage({
              id: `learningBlock.plantRootCrossSectionTissueSystems.endodermis`,
              defaultMessage: `Endodermis`,
            }),
            xylem: t.formatMessage({
              id: `learningBlock.plantRootCrossSectionTissueSystems.xylem`,
              defaultMessage: `Xylem`,
            }),
            phloem: t.formatMessage({
              id: `learningBlock.plantRootCrossSectionTissueSystems.phloem`,
              defaultMessage: `Phloem`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantRootCrossSectionTissueSystems.ariaLabel`,
            defaultMessage: `Flowering-plant root cross section showing root hairs and epidermis around the cortex, an endodermis surrounding central xylem, and phloem between the xylem arms`,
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
//# sourceMappingURL=visualization-e9c173e8bceb.js.map
