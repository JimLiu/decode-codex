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
import { n as s, t as c } from "./asset-urls-b706ca73507e.js";
import { n as l, t as u } from "./heart-organ-v1@3x-352baf6b8ece.js";
import { n as d, t as f } from "./type-ef89c323f7bf.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `multicellular-tissues-build-organs-v1-b109d7832eb4.json`,
        import.meta.url,
      ).href;
  }))();
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    (c(),
      n(),
      a(),
      f(),
      l(),
      m(),
      (h = i()),
      (g = t({
        muscle: {
          id: `learningBlock.multicellularTissuesBuildOrgans.muscle`,
          defaultMessage: `Muscle`,
        },
        lining: {
          id: `learningBlock.multicellularTissuesBuildOrgans.lining`,
          defaultMessage: `Lining`,
        },
        support: {
          id: `learningBlock.multicellularTissuesBuildOrgans.support`,
          defaultMessage: `Support`,
        },
        nerves: {
          id: `learningBlock.multicellularTissuesBuildOrgans.nerves`,
          defaultMessage: `Nerves`,
        },
        ariaLabel: {
          id: `learningBlock.multicellularTissuesBuildOrgans.ariaLabel`,
          defaultMessage: `A heart organ contains cooperating tissue types: cardiac muscle generates force, an epithelial lining covers internal surfaces, connective tissue supplies support, and nerves regulate activity.`,
        },
      })),
      (_ = u.slice(0, u.lastIndexOf(`/`) + 1)),
      (v = ({ presentationMode: e }) => {
        let t = r();
        return (0, h.jsx)(o, {
          animationUrl: p,
          assetsPath: _,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(g.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            muscle: t.formatMessage(g.muscle),
            lining: t.formatMessage(g.lining),
            support: t.formatMessage(g.support),
            nerves: t.formatMessage(g.nerves),
          },
        });
      }));
  }))();
}
y();
export { v as Visualization };
//# sourceMappingURL=visualization-9fafe1c8ba11.js.map
