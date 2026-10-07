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
import { n as s, r as c, t as l } from "./asset-urls-bde5f648156d.js";
import { n as u, t as d } from "./type-43d87d417522.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `life-plant-animal-fungal-cell-structures-v1-122c0b228d31.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.aria`,
          defaultMessage: `Distinguish plant, fungal, and animal cells using their shared eukaryotic nucleus and their differing cell walls and chloroplasts.`,
        },
        photosynthetic: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.photosynthetic`,
          defaultMessage: `Photosynthetic`,
        },
        plantCell: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.plantCell`,
          defaultMessage: `plant cell`,
        },
        fungus: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.fungus`,
          defaultMessage: `Fungus`,
        },
        animal: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.animal`,
          defaultMessage: `Animal`,
        },
        nucleus: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.nucleus`,
          defaultMessage: `Nucleus`,
        },
        wall: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.wall`,
          defaultMessage: `Cell wall`,
        },
        chloroplasts: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.chloroplasts`,
          defaultMessage: `Chloroplasts`,
        },
        cellulose: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.cellulose`,
          defaultMessage: `Cellulose`,
        },
        chitin: {
          id: `learningBlock.lifePlantAnimalFungalCellStructures.chitin`,
          defaultMessage: `Chitin`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            photosynthetic: t.formatMessage(h.photosynthetic),
            plantCell: t.formatMessage(h.plantCell),
            fungus: t.formatMessage(h.fungus),
            animal: t.formatMessage(h.animal),
            nucleus: t.formatMessage(h.nucleus),
            wall: t.formatMessage(h.wall),
            chloroplasts: t.formatMessage(h.chloroplasts),
            cellulose: t.formatMessage(h.cellulose),
            chitin: t.formatMessage(h.chitin),
          },
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-1fa27e523d3c.js.map
