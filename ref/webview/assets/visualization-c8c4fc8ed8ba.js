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
import { i as s, n as c, r as l } from "./asset-urls-bc284ac40d1b.js";
import { i as u, n as d, r as f } from "./asset-urls-f817e54fe1cb.js";
import { n as p, t as m } from "./type-678887ccf7d8.js";
var h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (n(),
      f(),
      l(),
      a(),
      m(),
      (h = i()),
      (g = new URL(
        `` +
          new URL(
            `autophagy-lysosome-recycling-v1-5f2838b0f7cb.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (_ = [d.lysosome, c.mitochondrion]),
      (v = _[0].slice(0, _[0].lastIndexOf(`/`) + 1)),
      (y = t({
        aria: {
          id: `learningBlock.autophagyLysosomeRecycling.aria`,
          defaultMessage: `Autophagy recycling: a damaged mitochondrion is enclosed by a double-membrane autophagosome, delivered to a lysosome for enclosed digestion, and recycled building blocks return to the cytosol.`,
        },
        damagedOrganelle: {
          id: `learningBlock.autophagyLysosomeRecycling.damagedOrganelle`,
          defaultMessage: `Damaged organelle`,
        },
        autophagosome: {
          id: `learningBlock.autophagyLysosomeRecycling.autophagosome`,
          defaultMessage: `Autophagosome`,
        },
        lysosome: {
          id: `learningBlock.autophagyLysosomeRecycling.lysosome`,
          defaultMessage: `Lysosome`,
        },
        recycledParts: {
          id: `learningBlock.autophagyLysosomeRecycling.recycledParts`,
          defaultMessage: `Recycled parts`,
        },
      })),
      (b = ({ presentationMode: e }) => {
        let t = r();
        return (0, h.jsx)(o, {
          animationUrl: g,
          assetsPath: v,
          imageAssetUrls: { ...u, ...s },
          ariaLabel: t.formatMessage(y.aria),
          mode: `animated`,
          thumbnailAssetKey: p.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            damagedOrganelle: t.formatMessage(y.damagedOrganelle),
            autophagosome: t.formatMessage(y.autophagosome),
            lysosome: t.formatMessage(y.lysosome),
            recycledParts: t.formatMessage(y.recycledParts),
          },
        });
      }));
  }))();
}
x();
export { b as Visualization };
//# sourceMappingURL=visualization-c8c4fc8ed8ba.js.map
