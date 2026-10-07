import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-3c830228c3fc.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-illumination-to-eyepiece-path-v1-e729f431bcb6.json`,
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
            light: t.formatMessage({
              id: `learningBlock.microscopyIlluminationToEyepiecePath.light`,
              defaultMessage: `Light`,
            }),
            specimen: t.formatMessage({
              id: `learningBlock.microscopyIlluminationToEyepiecePath.specimen`,
              defaultMessage: `Specimen`,
            }),
            image: t.formatMessage({
              id: `learningBlock.microscopyIlluminationToEyepiecePath.image`,
              defaultMessage: `Image`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyIlluminationToEyepiecePath.ariaLabel`,
            defaultMessage: `How does light travel from the illuminator through a specimen to the eyepiece?`,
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
//# sourceMappingURL=visualization-bafbb69cfd13.js.map
