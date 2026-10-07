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
import { n as s, t as c } from "./asset-urls-b706ca73507e.js";
import { n as l, t as u } from "./type-eb93226f8795.js";
import { n as d, t as f } from "./heart-organ-v1@3x-352baf6b8ece.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `multicellular-cell-tissue-organ-hierarchy-v1-f65edb3bd471.json`,
        import.meta.url,
      ).href;
  }))();
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    (c(),
      n(),
      a(),
      u(),
      d(),
      m(),
      (h = i()),
      (g = t({
        cell: {
          id: `learningBlock.multicellularCellTissueOrganHierarchy.cell`,
          defaultMessage: `Cell`,
        },
        tissue: {
          id: `learningBlock.multicellularCellTissueOrganHierarchy.tissue`,
          defaultMessage: `Tissue`,
        },
        organ: {
          id: `learningBlock.multicellularCellTissueOrganHierarchy.organ`,
          defaultMessage: `Organ`,
        },
        system: {
          id: `learningBlock.multicellularCellTissueOrganHierarchy.system`,
          defaultMessage: `System`,
        },
        organism: {
          id: `learningBlock.multicellularCellTissueOrganHierarchy.organism`,
          defaultMessage: `Organism`,
        },
        ariaLabel: {
          id: `learningBlock.multicellularCellTissueOrganHierarchy.ariaLabel`,
          defaultMessage: `Five ordered levels of organization: a cardiac cell forms cardiac muscle tissue; multiple tissues form the heart; the heart and blood vessels form a cardiovascular system; interacting systems support the whole human organism.`,
        },
      })),
      (_ = f.slice(0, f.lastIndexOf(`/`) + 1)),
      (v = ({ presentationMode: e }) => {
        let t = r();
        return (0, h.jsx)(o, {
          animationUrl: p,
          assetsPath: _,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(g.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            cell: t.formatMessage(g.cell),
            tissue: t.formatMessage(g.tissue),
            organ: t.formatMessage(g.organ),
            system: t.formatMessage(g.system),
            organism: t.formatMessage(g.organism),
          },
        });
      }));
  }))();
}
y();
export { v as Visualization };
//# sourceMappingURL=visualization-9c263b5a174e.js.map
