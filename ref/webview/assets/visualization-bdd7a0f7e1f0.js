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
import { a as s, i as c, o as l, r as u } from "./asset-urls-f817e54fe1cb.js";
import { n as d, t as f } from "./type-47e4ca3ded08.js";
var p, m, h, g, _;
function v() {
  return (v = e(() => {
    (u(),
      n(),
      l(),
      a(),
      f(),
      (p = i()),
      (m = new URL(
        `` +
          new URL(
            `cellular-compartmentalization-v1-adf994af8a2f.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (h = s.slice(0, s.lastIndexOf(`/`) + 1)),
      (g = t({
        aria: {
          id: `learningBlock.cellularCompartmentalization.aria`,
          defaultMessage: `Eukaryotic cell with separate membrane-bound nucleus, rough endoplasmic reticulum, Golgi apparatus, lysosome, and mitochondrion`,
        },
        nucleus: {
          id: `learningBlock.cellularCompartmentalization.nucleus`,
          defaultMessage: `Nucleus`,
        },
        roughEr: {
          id: `learningBlock.cellularCompartmentalization.roughEr`,
          defaultMessage: `Rough ER`,
        },
        golgi: {
          id: `learningBlock.cellularCompartmentalization.golgi`,
          defaultMessage: `Golgi`,
        },
        lysosome: {
          id: `learningBlock.cellularCompartmentalization.lysosome`,
          defaultMessage: `Lysosome`,
        },
        mitochondrion: {
          id: `learningBlock.cellularCompartmentalization.mitochondrion`,
          defaultMessage: `Mitochondrion`,
        },
      })),
      (_ = ({ presentationMode: e }) => {
        let t = r();
        return (0, p.jsx)(o, {
          animationUrl: m,
          assetsPath: h,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(g.aria),
          mode: `static`,
          textReplacements: {
            nucleus: t.formatMessage(g.nucleus),
            roughEr: t.formatMessage(g.roughEr),
            golgi: t.formatMessage(g.golgi),
            lysosome: t.formatMessage(g.lysosome),
            mitochondrion: t.formatMessage(g.mitochondrion),
          },
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as Visualization };
//# sourceMappingURL=visualization-bdd7a0f7e1f0.js.map
