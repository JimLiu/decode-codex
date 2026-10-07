import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-daa2567423cb.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-fluorescence-excitation-emission-v1-4a99a550ec03.json`,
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
            excitation: t.formatMessage({
              id: `learningBlock.microscopyFluorescenceExcitationEmission.excitation`,
              defaultMessage: `488 nm in`,
            }),
            emission: t.formatMessage({
              id: `learningBlock.microscopyFluorescenceExcitationEmission.emission`,
              defaultMessage: `520 nm out`,
            }),
            target: t.formatMessage({
              id: `learningBlock.microscopyFluorescenceExcitationEmission.target`,
              defaultMessage: `Labeled target`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyFluorescenceExcitationEmission.ariaLabel`,
            defaultMessage: `How does 488-nanometer excitation make a labeled cell structure emit longer-wavelength 520-nanometer light?`,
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
//# sourceMappingURL=visualization-d2a11da544dd.js.map
