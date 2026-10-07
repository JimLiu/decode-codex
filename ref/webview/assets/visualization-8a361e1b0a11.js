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
import { n as s, r as c, t as l } from "./asset-urls-e424889de0f5.js";
import { n as u, t as d } from "./type-5d401172ede9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-cnidarian-nematocyst-discharge-v1-7b9bdb0fda23.json`,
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
          id: `learningBlock.animalCnidarianNematocystDischarge.aria`,
          defaultMessage: `How does a cnidarian stinging cell capture prey: follow prey contact, the discharge of a cnidocyte's coiled nematocyst thread, and attachment to the target.`,
        },
        trigger: {
          id: `learningBlock.animalCnidarianNematocystDischarge.trigger`,
          defaultMessage: `Trigger`,
        },
        stingingCell: {
          id: `learningBlock.animalCnidarianNematocystDischarge.stingingCell`,
          defaultMessage: `Stinging cell`,
        },
        threadFired: {
          id: `learningBlock.animalCnidarianNematocystDischarge.threadFired`,
          defaultMessage: `Thread fired`,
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
          textReplacements: {
            trigger: t.formatMessage(h.trigger),
            stingingCell: t.formatMessage(h.stingingCell),
            threadFired: t.formatMessage(h.threadFired),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalCnidarianNematocystDischargeVisualization };
//# sourceMappingURL=visualization-8a361e1b0a11.js.map
