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
import { n as u, t as d } from "./type-245e5281b392.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `life-endosymbiotic-origin-of-mitochondria-v1-2f275441cf92.json`,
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
          id: `learningBlock.lifeEndosymbioticOriginOfMitochondria.aria`,
          defaultMessage: `Explain mitochondrial endosymbiosis as a lasting relationship in which an ancestral host retained a bacterial symbiont that became the ancestor of mitochondria.`,
        },
        host: {
          id: `learningBlock.lifeEndosymbioticOriginOfMitochondria.host`,
          defaultMessage: `Ancestral host`,
        },
        bacterium: {
          id: `learningBlock.lifeEndosymbioticOriginOfMitochondria.bacterium`,
          defaultMessage: `Bacterium`,
        },
        mitochondrion: {
          id: `learningBlock.lifeEndosymbioticOriginOfMitochondria.mitochondrion`,
          defaultMessage: `Mitochondrion ancestor`,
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
            bacterium: t.formatMessage(h.bacterium),
            mitochondrion: t.formatMessage(h.mitochondrion),
          },
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-9e043904c350.js.map
