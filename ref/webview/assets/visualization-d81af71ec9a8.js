import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-3e918a857c6f.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-female-reproductive-anatomy-v1-2a4591021084.json`,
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
            id: `learningBlock.animalFemaleReproductiveAnatomy.ariaLabel`,
            defaultMessage: `Female reproductive anatomy: The ovaries release oocytes, uterine tubes receive them and are the usual site of fertilization, the uterus contains the lining where implantation occurs, and the cervix forms the lower uterine outlet.`,
          }),
          mode: `static`,
          textReplacements: {
            ovary: t.formatMessage({
              id: `learningBlock.animalFemaleReproductiveAnatomy.ovary`,
              defaultMessage: `Ovary`,
            }),
            tube: t.formatMessage({
              id: `learningBlock.animalFemaleReproductiveAnatomy.tube`,
              defaultMessage: `Tube`,
            }),
            uterus: t.formatMessage({
              id: `learningBlock.animalFemaleReproductiveAnatomy.uterus`,
              defaultMessage: `Uterus`,
            }),
            cervix: t.formatMessage({
              id: `learningBlock.animalFemaleReproductiveAnatomy.cervix`,
              defaultMessage: `Cervix`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalFemaleReproductiveAnatomyVisualization };
//# sourceMappingURL=visualization-d81af71ec9a8.js.map
