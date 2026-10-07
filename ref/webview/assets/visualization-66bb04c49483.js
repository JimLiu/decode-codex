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
import { n as u, t as d } from "./type-f3dba7d97d54.js";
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
            `animal-cell-tonicity-comparison-v1-ec774cc404cb.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        hypotonic: {
          id: `learningBlock.animalCellTonicityComparison.label.hypotonic`,
          defaultMessage: `Hypotonic`,
        },
        isotonic: {
          id: `learningBlock.animalCellTonicityComparison.label.isotonic`,
          defaultMessage: `Isotonic`,
        },
        hypertonic: {
          id: `learningBlock.animalCellTonicityComparison.label.hypertonic`,
          defaultMessage: `Hypertonic`,
        },
        swells: {
          id: `learningBlock.animalCellTonicityComparison.label.swells`,
          defaultMessage: `Swells`,
        },
        stable: {
          id: `learningBlock.animalCellTonicityComparison.label.stable`,
          defaultMessage: `Stable`,
        },
        shrinks: {
          id: `learningBlock.animalCellTonicityComparison.label.shrinks`,
          defaultMessage: `Shrinks`,
        },
        waterMovement: {
          id: `learningBlock.animalCellTonicityComparison.label.waterMovement`,
          defaultMessage: `Water movement`,
        },
        solute: {
          id: `learningBlock.animalCellTonicityComparison.label.solute`,
          defaultMessage: `Solute`,
        },
        ariaLabel: {
          id: `learningBlock.animalCellTonicityComparison.ariaLabel`,
          defaultMessage: `Three recognizable animal cells compare external tonicity and solute concentration: a hypotonic solution causes net water entry and swelling, an isotonic solution balances inward and outward water movement with no net volume change, and a hypertonic solution causes net water exit and shrinking. Animal cells have flexible plasma membranes and no rigid cell wall.`,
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
            swells: t.formatMessage(m.swells),
            stable: t.formatMessage(m.stable),
            shrinks: t.formatMessage(m.shrinks),
            waterMovement: t.formatMessage(m.waterMovement),
            solute: t.formatMessage(m.solute),
          },
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-66bb04c49483.js.map
