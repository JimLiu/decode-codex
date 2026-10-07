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
import { n as s, r as c, t as l } from "./asset-urls-8d78b68a1514.js";
import { n as u, t as d } from "./type-5813e9552d88.js";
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
            `photosynthesis-chloroplast-organization-v1-bd6c019f2df8.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        stroma: {
          id: `learningBlock.photosynthesisChloroplastOrganization.label.stroma`,
          defaultMessage: `Stroma`,
        },
        thylakoid: {
          id: `learningBlock.photosynthesisChloroplastOrganization.label.thylakoid`,
          defaultMessage: `Thylakoid`,
        },
        granum: {
          id: `learningBlock.photosynthesisChloroplastOrganization.label.granum`,
          defaultMessage: `Granum`,
        },
        lumen: {
          id: `learningBlock.photosynthesisChloroplastOrganization.label.lumen`,
          defaultMessage: `Lumen`,
        },
        ariaLabel: {
          id: `learningBlock.photosynthesisChloroplastOrganization.ariaLabel`,
          defaultMessage: `A chloroplast cutaway shows stacked thylakoid grana inside the surrounding stroma; each thylakoid membrane encloses a separate lumen, locating light reactions at the membrane and the Calvin cycle in the stroma.`,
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
            stroma: t.formatMessage(m.stroma),
            thylakoid: t.formatMessage(m.thylakoid),
            granum: t.formatMessage(m.granum),
            lumen: t.formatMessage(m.lumen),
          },
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-d3434202dccf.js.map
