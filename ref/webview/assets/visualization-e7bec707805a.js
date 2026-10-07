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
import { n as s, t as c } from "./asset-urls-f49ebe528760.js";
import { n as l, t as u } from "./type-f17429136507.js";
var d, f, p, m;
function h() {
  return (h = e(() => {
    (c(),
      n(),
      a(),
      u(),
      (d = i()),
      (f = new URL(
        `` +
          new URL(
            `plasma-membrane-cell-boundary-v1-a9f911e01660.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = t({
        outside: {
          id: `learningBlock.plasmaMembraneCellBoundary.label.outside`,
          defaultMessage: `Outside`,
        },
        membrane: {
          id: `learningBlock.plasmaMembraneCellBoundary.label.membrane`,
          defaultMessage: `Membrane`,
        },
        inside: {
          id: `learningBlock.plasmaMembraneCellBoundary.label.inside`,
          defaultMessage: `Cytoplasm`,
        },
        ariaLabel: {
          id: `learningBlock.plasmaMembraneCellBoundary.ariaLabel`,
          defaultMessage: `A recognizable animal cell has a continuous outer plasma membrane separating extracellular fluid from cytoplasm. An enlarged cross-section shows two opposing phospholipid leaflets at the same cell boundary.`,
        },
      })),
      (m = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: f,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(p.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            outside: t.formatMessage(p.outside),
            membrane: t.formatMessage(p.membrane),
            inside: t.formatMessage(p.inside),
          },
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-e7bec707805a.js.map
