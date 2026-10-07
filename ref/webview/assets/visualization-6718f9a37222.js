import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-2264e623055f.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-sperm-versus-egg-specialization-v1-fdd9b4da128a.json`,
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
            id: `learningBlock.animalSpermVersusEggSpecialization.ariaLabel`,
            defaultMessage: `Sperm versus egg specialization: Animal sperm and eggs are both haploid gametes but differ in structure and role: sperm have a compact genetic head, energy-supporting midpiece, and motile flagellum, while the larger oocyte supplies a haploid nucleus, abundant cytoplasm, and resources for early development.`,
          }),
          mode: `static`,
          textReplacements: {
            sperm: t.formatMessage({
              id: `learningBlock.animalSpermVersusEggSpecialization.sperm`,
              defaultMessage: `Sperm (n)`,
            }),
            egg: t.formatMessage({
              id: `learningBlock.animalSpermVersusEggSpecialization.egg`,
              defaultMessage: `Egg (n)`,
            }),
            tail: t.formatMessage({
              id: `learningBlock.animalSpermVersusEggSpecialization.tail`,
              defaultMessage: `Flagellum`,
            }),
            cytoplasm: t.formatMessage({
              id: `learningBlock.animalSpermVersusEggSpecialization.cytoplasm`,
              defaultMessage: `Cytoplasm`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AnimalSpermVersusEggSpecializationVisualization };
//# sourceMappingURL=visualization-6718f9a37222.js.map
