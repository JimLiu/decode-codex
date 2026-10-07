import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-13d19f969c7a.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-embryonic-cleavage-blastula-v1-18bb6595a27b.json`,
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
            id: `learningBlock.animalEmbryonicCleavageBlastula.ariaLabel`,
            defaultMessage: `Embryonic cleavage and blastula formation: Early cleavage is a rapid series of mitotic divisions that increases cell number without enlarging the whole embryo; subsequent organization produces a blastula containing a fluid-filled blastocoel.`,
          }),
          mode: `animated`,
          textReplacements: {
            zygote: t.formatMessage({
              id: `learningBlock.animalEmbryonicCleavageBlastula.zygote`,
              defaultMessage: `Zygote`,
            }),
            cleavage: t.formatMessage({
              id: `learningBlock.animalEmbryonicCleavageBlastula.cleavage`,
              defaultMessage: `Cleavage`,
            }),
            blastula: t.formatMessage({
              id: `learningBlock.animalEmbryonicCleavageBlastula.blastula`,
              defaultMessage: `Blastula`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AnimalEmbryonicCleavageBlastulaVisualization };
//# sourceMappingURL=visualization-8373b2e27f37.js.map
