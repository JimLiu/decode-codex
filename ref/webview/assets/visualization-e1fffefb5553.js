import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-7fc66abbad67.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-ovulation-fertilization-implantation-v1-4b86ea827245.json`,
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
            id: `learningBlock.animalOvulationFertilizationImplantation.ariaLabel`,
            defaultMessage: `Ovulation, fertilization, and implantation: An ovary releases an oocyte, fertilization usually occurs after it enters a uterine tube, and the developing embryo subsequently travels to and implants in the uterine lining.`,
          }),
          mode: `animated`,
          textReplacements: {
            ovulation: t.formatMessage({
              id: `learningBlock.animalOvulationFertilizationImplantation.ovulation`,
              defaultMessage: `Ovulation`,
            }),
            fertilization: t.formatMessage({
              id: `learningBlock.animalOvulationFertilizationImplantation.fertilization`,
              defaultMessage: `Fertilization`,
            }),
            implantation: t.formatMessage({
              id: `learningBlock.animalOvulationFertilizationImplantation.implantation`,
              defaultMessage: `Implantation`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalOvulationFertilizationImplantationVisualization };
//# sourceMappingURL=visualization-e1fffefb5553.js.map
