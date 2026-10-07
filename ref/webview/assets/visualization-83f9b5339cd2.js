import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-7d3d7e57affb.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `gel-electrophoresis-size-separation-v1-203ef1e7b234.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            wells: t.formatMessage({
              id: `learningBlock.gelElectrophoresisSizeSeparation.label.wells`,
              defaultMessage: `Wells −`,
            }),
            largeSize: `900`,
            mediumSize: `500`,
            smallSize: `200`,
            dna: `DNA (bp)`,
            positive: `+`,
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.gelElectrophoresisSizeSeparation.aria`,
            defaultMessage: `DNA fragments labeled 900, 500, and 200 base pairs start at the same negative-electrode wells; the 200-base-pair fragment travels farthest toward the positive electrode while the 900-base-pair fragment travels least.`,
          }),
          mode: `animated`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-83f9b5339cd2.js.map
