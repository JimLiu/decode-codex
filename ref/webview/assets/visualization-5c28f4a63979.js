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
import { n as s, t as c } from "./type-dfd608ddf1e1.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `epithelial-squamous-cuboidal-columnar-cell-shapes-v1-c26d1cc696ab.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        ariaLabel: {
          id: `learningBlock.epithelialSquamousCuboidalColumnarCellShapes.ariaLabel`,
          defaultMessage: `Squamous epithelial cells are flattened, cuboidal cells are roughly as tall as they are wide, and columnar cells are distinctly taller than they are wide.`,
        },
        squamous: {
          id: `learningBlock.epithelialSquamousCuboidalColumnarCellShapes.label.squamous`,
          defaultMessage: `Squamous`,
        },
        cuboidal: {
          id: `learningBlock.epithelialSquamousCuboidalColumnarCellShapes.label.cuboidal`,
          defaultMessage: `Cuboidal`,
        },
        columnar: {
          id: `learningBlock.epithelialSquamousCuboidalColumnarCellShapes.label.columnar`,
          defaultMessage: `Columnar`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            squamous: t.formatMessage(f.squamous),
            cuboidal: t.formatMessage(f.cuboidal),
            columnar: t.formatMessage(f.columnar),
          },
        });
      }));
  }))();
}
m();
export { p as EpithelialSquamousCuboidalColumnarCellShapesVisualization };
//# sourceMappingURL=visualization-5c28f4a63979.js.map
