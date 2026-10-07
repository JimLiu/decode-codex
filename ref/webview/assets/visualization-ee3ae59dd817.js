import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-486c524c8a25.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-spermatogenesis-versus-oogenesis-v1-497791f7634f.json`,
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
            id: `learningBlock.animalSpermatogenesisVersusOogenesis.ariaLabel`,
            defaultMessage: `Spermatogenesis versus oogenesis: Both spermatogenesis and oogenesis use meiosis to generate haploid cells. Spermatogenesis partitions cytoplasm relatively evenly among four functional sperm, whereas oogenesis retains most cytoplasm in one functional egg and partitions the remaining chromosome sets into small polar bodies; exact polar-body number can vary.`,
          }),
          mode: `static`,
          textReplacements: {
            sperm: t.formatMessage({
              id: `learningBlock.animalSpermatogenesisVersusOogenesis.sperm`,
              defaultMessage: `Sperm`,
            }),
            four: t.formatMessage({
              id: `learningBlock.animalSpermatogenesisVersusOogenesis.four`,
              defaultMessage: `4 sperm`,
            }),
            egg: t.formatMessage({
              id: `learningBlock.animalSpermatogenesisVersusOogenesis.egg`,
              defaultMessage: `1 egg`,
            }),
            polar: t.formatMessage({
              id: `learningBlock.animalSpermatogenesisVersusOogenesis.polar`,
              defaultMessage: `Polar bodies`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AnimalSpermatogenesisVersusOogenesisVisualization };
//# sourceMappingURL=visualization-ee3ae59dd817.js.map
