import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-9a2cd7c5afe7.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-phloem-source-to-sink-transport-v1-fed4b0994cc4.json`,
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
            source: t.formatMessage({
              id: `learningBlock.plantPhloemSourceToSinkTransport.source`,
              defaultMessage: `Source leaf`,
            }),
            shootSink: t.formatMessage({
              id: `learningBlock.plantPhloemSourceToSinkTransport.shootSink`,
              defaultMessage: `Shoot sink`,
            }),
            rootSink: t.formatMessage({
              id: `learningBlock.plantPhloemSourceToSinkTransport.rootSink`,
              defaultMessage: `Root sink`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantPhloemSourceToSinkTransport.ariaLabel`,
            defaultMessage: `Sugars moving from a mature source leaf through phloem toward both an upper growing shoot and a lower storage root`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-843ff9160270.js.map
