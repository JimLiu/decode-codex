import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-19d92ba3f9ff.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `gel-electrophoresis-apparatus-v1-43a16edc9b62.json`,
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
              id: `learningBlock.gelElectrophoresisApparatus.label.wells`,
              defaultMessage: `Wells −`,
            }),
            ladder: t.formatMessage({
              id: `learningBlock.gelElectrophoresisApparatus.label.ladder`,
              defaultMessage: `Ladder`,
            }),
            sample: t.formatMessage({
              id: `learningBlock.gelElectrophoresisApparatus.label.sample`,
              defaultMessage: `Sample`,
            }),
            positive: `+`,
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.gelElectrophoresisApparatus.aria`,
            defaultMessage: `A recognizable top-down electrophoresis chamber frames an agarose gel with aligned wells at the negative end, a size-standard ladder, a sample lane, and the positive electrode beyond the migration path.`,
          }),
          mode: `static`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-d36f942f4a5e.js.map
