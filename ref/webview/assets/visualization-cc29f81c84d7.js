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
import { n as s, t as c } from "./type-57068f32547f.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `cell-size-shape-exchange-surface-v1-7edbce16cff4.json`,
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
          id: `learningBlock.cellSizeShapeExchangeSurface.ariaLabel`,
          defaultMessage: `A compact two-by-two-by-two cell model and a flattened four-by-two-by-one model both enclose 8 cubic units; the compact model exposes 24 square units while the flattened model exposes 28.`,
        },
        compactDimensions: {
          id: `learningBlock.cellSizeShapeExchangeSurface.compactDimensions`,
          defaultMessage: `2 × 2 × 2`,
        },
        flatDimensions: {
          id: `learningBlock.cellSizeShapeExchangeSurface.flatDimensions`,
          defaultMessage: `4 × 2 × 1`,
        },
        compactVolume: {
          id: `learningBlock.cellSizeShapeExchangeSurface.compactVolume`,
          defaultMessage: `V = 8`,
        },
        flatVolume: {
          id: `learningBlock.cellSizeShapeExchangeSurface.flatVolume`,
          defaultMessage: `V = 8`,
        },
        compactSurface: {
          id: `learningBlock.cellSizeShapeExchangeSurface.compactSurface`,
          defaultMessage: `SA = 24`,
        },
        flatSurface: {
          id: `learningBlock.cellSizeShapeExchangeSurface.flatSurface`,
          defaultMessage: `SA = 28`,
        },
        sameVolumeMoreSurface: {
          id: `learningBlock.cellSizeShapeExchangeSurface.sameVolumeMoreSurface`,
          defaultMessage: `Same volume · more surface`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            compactDimensions: t.formatMessage(f.compactDimensions),
            flatDimensions: t.formatMessage(f.flatDimensions),
            compactVolume: t.formatMessage(f.compactVolume),
            flatVolume: t.formatMessage(f.flatVolume),
            compactSurface: t.formatMessage(f.compactSurface),
            flatSurface: t.formatMessage(f.flatSurface),
            sameVolumeMoreSurface: t.formatMessage(f.sameVolumeMoreSurface),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `static`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as CellSizeShapeExchangeSurfaceVisualization };
//# sourceMappingURL=visualization-cc29f81c84d7.js.map
