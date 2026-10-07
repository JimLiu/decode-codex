import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { i as s, r as c, t as l } from "./asset-urls-bc284ac40d1b.js";
import { n as u, t as d } from "./type-1b2e670dbd36.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-cell-structure-and-function-v1-15ff88b8f43a.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      nucleus: t.formatMessage(g.nucleus),
      roughEr: t.formatMessage(g.roughEr),
      golgi: t.formatMessage(g.golgi),
      lysosome: t.formatMessage(g.lysosome),
      mitochondrion: t.formatMessage(g.mitochondrion),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      c(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.animalCellStructureAndFunction.aria`,
          defaultMessage: `How do the major organelles fit together inside a typical animal cell: Nucleus, Rough ER, Golgi, Lysosome, Mitochondrion.`,
        },
        nucleus: {
          id: `learningBlock.animalCellStructureAndFunction.nucleus`,
          defaultMessage: `Nucleus`,
        },
        roughEr: {
          id: `learningBlock.animalCellStructureAndFunction.roughEr`,
          defaultMessage: `Rough ER`,
        },
        golgi: {
          id: `learningBlock.animalCellStructureAndFunction.golgi`,
          defaultMessage: `Golgi`,
        },
        lysosome: {
          id: `learningBlock.animalCellStructureAndFunction.lysosome`,
          defaultMessage: `Lysosome`,
        },
        mitochondrion: {
          id: `learningBlock.animalCellStructureAndFunction.mitochondrion`,
          defaultMessage: `Mitochondrion`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-5583467e3e14.js.map
