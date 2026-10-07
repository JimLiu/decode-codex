import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-ce928739d071.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-blastocyst-implantation-cell-lineages-v1-9afd00f6932f.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.animalBlastocystImplantationCellLineages.ariaLabel`,
            defaultMessage: `Blastocyst implantation and cell lineages: A mammalian blastocyst contains an outer trophoblast, a fluid-filled cavity, and an inner cell mass. During implantation the trophoblast contacts and invades the endometrium and contributes to the fetal component of the placenta, while the inner cell mass develops into the embryo.`,
          }),
          mode: `static`,
          textReplacements: {
            mass: t.formatMessage({
              id: `learningBlock.animalBlastocystImplantationCellLineages.mass`,
              defaultMessage: `Embryo cells`,
            }),
            trophoblast: t.formatMessage({
              id: `learningBlock.animalBlastocystImplantationCellLineages.trophoblast`,
              defaultMessage: `Trophoblast`,
            }),
            uterus: t.formatMessage({
              id: `learningBlock.animalBlastocystImplantationCellLineages.uterus`,
              defaultMessage: `Uterine lining`,
            }),
            cavity: t.formatMessage({
              id: `learningBlock.animalBlastocystImplantationCellLineages.cavity`,
              defaultMessage: `Cavity`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AnimalBlastocystImplantationCellLineagesVisualization };
//# sourceMappingURL=visualization-3ec4e3c4c3ab.js.map
