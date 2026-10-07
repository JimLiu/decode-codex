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
import { n as u, t as d } from "./type-d128dc8aaacf.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `diversity-of-life-overview-v1-fe2686c6c3f0.json`,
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
          id: `learningBlock.diversityOfLifeOverview.aria`,
          defaultMessage: `Recognize that cellular life is organized into Bacteria, Archaea, and Eukarya and that protists, fungi, plants, and animals are examples of eukaryotic diversity.`,
        },
        bacteria: {
          id: `learningBlock.diversityOfLifeOverview.bacteria`,
          defaultMessage: `Bacteria`,
        },
        archaea: {
          id: `learningBlock.diversityOfLifeOverview.archaea`,
          defaultMessage: `Archaea`,
        },
        eukarya: {
          id: `learningBlock.diversityOfLifeOverview.eukarya`,
          defaultMessage: `Eukarya`,
        },
        protists: {
          id: `learningBlock.diversityOfLifeOverview.protists`,
          defaultMessage: `Protists`,
        },
        fungi: {
          id: `learningBlock.diversityOfLifeOverview.fungi`,
          defaultMessage: `Fungi`,
        },
        plants: {
          id: `learningBlock.diversityOfLifeOverview.plants`,
          defaultMessage: `Plants`,
        },
        animals: {
          id: `learningBlock.diversityOfLifeOverview.animals`,
          defaultMessage: `Animals`,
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
            bacteria: t.formatMessage(h.bacteria),
            archaea: t.formatMessage(h.archaea),
            eukarya: t.formatMessage(h.eukarya),
            protists: t.formatMessage(h.protists),
            fungi: t.formatMessage(h.fungi),
            plants: t.formatMessage(h.plants),
            animals: t.formatMessage(h.animals),
          },
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-d6bf50ffeb7f.js.map
