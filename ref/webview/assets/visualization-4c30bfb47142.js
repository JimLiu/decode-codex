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
import { n as u, t as d } from "./type-94f29a3fe0fe.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `life-chloroplast-endosymbiotic-origin-v1-80ecebff6315.json`,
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
          id: `learningBlock.lifeChloroplastEndosymbioticOrigin.aria`,
          defaultMessage: `Explain chloroplast endosymbiosis as the retention of a photosynthetic bacterial symbiont within an ancestral eukaryotic host lineage.`,
        },
        host: {
          id: `learningBlock.lifeChloroplastEndosymbioticOrigin.host`,
          defaultMessage: `Eukaryotic host`,
        },
        cyanobacterium: {
          id: `learningBlock.lifeChloroplastEndosymbioticOrigin.cyanobacterium`,
          defaultMessage: `Cyanobacterium`,
        },
        chloroplast: {
          id: `learningBlock.lifeChloroplastEndosymbioticOrigin.chloroplast`,
          defaultMessage: `Chloroplast ancestor`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            host: t.formatMessage(h.host),
            cyanobacterium: t.formatMessage(h.cyanobacterium),
            chloroplast: t.formatMessage(h.chloroplast),
          },
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-4c30bfb47142.js.map
