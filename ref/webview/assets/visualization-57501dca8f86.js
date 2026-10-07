import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-7a5959e73df1.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-sexual-versus-asexual-reproduction-v1-d008bece428c.json`,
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
        let t = n();
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.animalSexualVersusAsexualReproduction.ariaLabel`,
            defaultMessage: `Sexual versus asexual animal reproduction: Some animals such as hydra reproduce asexually by budding from one parent, whereas sexual reproduction forms a zygote through the fusion of two gametes carrying distinguishable parental contributions.`,
          }),
          mode: `static`,
          textReplacements: {
            asexual: t.formatMessage({
              id: `learningBlock.animalSexualVersusAsexualReproduction.asexual`,
              defaultMessage: `Asexual`,
            }),
            sexual: t.formatMessage({
              id: `learningBlock.animalSexualVersusAsexualReproduction.sexual`,
              defaultMessage: `Sexual`,
            }),
            oneParent: t.formatMessage({
              id: `learningBlock.animalSexualVersusAsexualReproduction.oneParent`,
              defaultMessage: `One parent`,
            }),
            twoGametes: t.formatMessage({
              id: `learningBlock.animalSexualVersusAsexualReproduction.twoGametes`,
              defaultMessage: `Two gametes`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalSexualVersusAsexualReproductionVisualization };
//# sourceMappingURL=visualization-57501dca8f86.js.map
