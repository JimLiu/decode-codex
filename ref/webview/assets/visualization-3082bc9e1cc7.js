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
import { n as s, r as c, t as l } from "./asset-urls-f49ebe528760.js";
import { n as u, t as d } from "./type-473636c1b4a2.js";
var f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      l(),
      a(),
      d(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `plant-cell-tonicity-comparison-v1-cb3d1ac43ba8.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        hypotonic: {
          id: `learningBlock.plantCellTonicityComparison.label.hypotonic`,
          defaultMessage: `Hypotonic`,
        },
        isotonic: {
          id: `learningBlock.plantCellTonicityComparison.label.isotonic`,
          defaultMessage: `Isotonic`,
        },
        hypertonic: {
          id: `learningBlock.plantCellTonicityComparison.label.hypertonic`,
          defaultMessage: `Hypertonic`,
        },
        turgid: {
          id: `learningBlock.plantCellTonicityComparison.label.turgid`,
          defaultMessage: `Turgid`,
        },
        flaccid: {
          id: `learningBlock.plantCellTonicityComparison.label.flaccid`,
          defaultMessage: `Flaccid`,
        },
        plasmolyzed: {
          id: `learningBlock.plantCellTonicityComparison.label.plasmolyzed`,
          defaultMessage: `Plasmolyzed`,
        },
        fixedWall: {
          id: `learningBlock.plantCellTonicityComparison.label.fixedWall`,
          defaultMessage: `Wall stays fixed`,
        },
        solute: {
          id: `learningBlock.plantCellTonicityComparison.label.solute`,
          defaultMessage: `Solute`,
        },
        ariaLabel: {
          id: `learningBlock.plantCellTonicityComparison.ariaLabel`,
          defaultMessage: `Three recognizable plant cells with identical rigid walls compare external tonicity and solute concentration: hypotonic water entry fills the central vacuole and presses a turgid protoplast against the wall, isotonic surroundings leave the cell flaccid, and hypertonic water loss shrinks the vacuole and pulls a plasmolyzed plasma membrane away from the unchanged wall.`,
        },
      })),
      (h = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, f.jsx)(o, {
          animationUrl: p,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(m.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            hypotonic: t.formatMessage(m.hypotonic),
            isotonic: t.formatMessage(m.isotonic),
            hypertonic: t.formatMessage(m.hypertonic),
            turgid: t.formatMessage(m.turgid),
            flaccid: t.formatMessage(m.flaccid),
            plasmolyzed: t.formatMessage(m.plasmolyzed),
            fixedWall: t.formatMessage(m.fixedWall),
            solute: t.formatMessage(m.solute),
          },
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-3082bc9e1cc7.js.map
