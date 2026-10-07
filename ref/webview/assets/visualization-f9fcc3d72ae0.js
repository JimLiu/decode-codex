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
import {
  i as s,
  n as c,
  r as l,
  t as u,
} from "./hair-follicle-v1@3x-9335c0f8868a.js";
import { n as d, t as f } from "./type-9b37492c65f2.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `integument-skin-layers-and-accessory-structures-v1-7285d6f381dc.json`,
        import.meta.url,
      ).href;
  }))();
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    (l(),
      n(),
      a(),
      f(),
      c(),
      m(),
      (h = i()),
      (g = `${u}?lottieAsset=`),
      (_ = t({
        ariaLabel: {
          id: `learningBlock.integumentSkinLayersAndAccessoryStructures.ariaLabel`,
          defaultMessage: `The epithelial epidermis overlies vascular connective dermis containing hair follicles, sweat glands, vessels, and sensory nerves; the adipose-rich hypodermis lies beneath the skin.`,
        },
        hair: {
          id: `learningBlock.integumentSkinLayersAndAccessoryStructures.label.hair`,
          defaultMessage: `Hair`,
        },
        oilGland: {
          id: `learningBlock.integumentSkinLayersAndAccessoryStructures.label.oilGland`,
          defaultMessage: `Oil gland`,
        },
        epidermis: {
          id: `learningBlock.integumentSkinLayersAndAccessoryStructures.label.epidermis`,
          defaultMessage: `Epidermis`,
        },
        dermis: {
          id: `learningBlock.integumentSkinLayersAndAccessoryStructures.label.dermis`,
          defaultMessage: `Dermis`,
        },
        gland: {
          id: `learningBlock.integumentSkinLayersAndAccessoryStructures.label.gland`,
          defaultMessage: `Sweat gland`,
        },
        nerve: {
          id: `learningBlock.integumentSkinLayersAndAccessoryStructures.label.nerve`,
          defaultMessage: `Nerve`,
        },
        vessel: {
          id: `learningBlock.integumentSkinLayersAndAccessoryStructures.label.vessel`,
          defaultMessage: `Blood vessel`,
        },
        fat: {
          id: `learningBlock.integumentSkinLayersAndAccessoryStructures.label.fat`,
          defaultMessage: `Fat`,
        },
      })),
      (v = ({ presentationMode: e }) => {
        let t = r();
        return (0, h.jsx)(o, {
          animationUrl: p,
          assetsPath: g,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(_.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            hair: t.formatMessage(_.hair),
            oilGland: t.formatMessage(_.oilGland),
            epidermis: t.formatMessage(_.epidermis),
            dermis: t.formatMessage(_.dermis),
            gland: t.formatMessage(_.gland),
            nerve: t.formatMessage(_.nerve),
            vessel: t.formatMessage(_.vessel),
            fat: t.formatMessage(_.fat),
          },
        });
      }));
  }))();
}
y();
export { v as IntegumentSkinLayersAndAccessoryStructuresVisualization };
//# sourceMappingURL=visualization-f9fcc3d72ae0.js.map
