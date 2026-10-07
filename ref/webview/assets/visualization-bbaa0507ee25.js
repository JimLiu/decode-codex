import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-9ee7adca7cb4.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-wet-mount-slide-preparation-v1-78b7bc1e1a57.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      i(),
      u(),
      c(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            coverslip: t.formatMessage({
              id: `learningBlock.microscopyWetMountSlidePreparation.coverslip`,
              defaultMessage: `Coverslip`,
            }),
            water: t.formatMessage({
              id: `learningBlock.microscopyWetMountSlidePreparation.water`,
              defaultMessage: `Water`,
            }),
            specimen: t.formatMessage({
              id: `learningBlock.microscopyWetMountSlidePreparation.specimen`,
              defaultMessage: `Specimen`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyWetMountSlidePreparation.ariaLabel`,
            defaultMessage: `Why is a coverslip lowered at an angle over a specimen in a water drop?`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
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
//# sourceMappingURL=visualization-bbaa0507ee25.js.map
