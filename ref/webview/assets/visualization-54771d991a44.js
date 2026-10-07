import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, r as o, t as s } from "./asset-urls-618233c75fdc.js";
import {
  n as c,
  t as l,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as u, t as d } from "./type-6d2ee197824e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `phytochrome-night-interruption-v1-fca30a7d46d8.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(l, {
    animationUrl: f,
    assetsPath: o,
    imageAssetUrls: a,
    ariaLabel: t.formatMessage(g.ariaLabel),
    mode: `static`,
    textReplacements: {
      night: t.formatMessage(g.night),
      flash: t.formatMessage(g.flash),
      flower: t.formatMessage(g.flower),
      noFlower: t.formatMessage(g.noFlower),
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      c(),
      d(),
      p(),
      (h = i()),
      (g = t({
        ariaLabel: {
          id: `learningBlock.plantHormones.phytochromeNightInterruption.ariaLabel`,
          defaultMessage: `Why can a brief red-light flash stop a short-day plant from flowering?`,
        },
        night: {
          id: `learningBlock.plantHormones.phytochromeNightInterruption.night`,
          defaultMessage: `Long night`,
        },
        flash: {
          id: `learningBlock.plantHormones.phytochromeNightInterruption.flash`,
          defaultMessage: `Red flash`,
        },
        flower: {
          id: `learningBlock.plantHormones.phytochromeNightInterruption.flower`,
          defaultMessage: `Flower`,
        },
        noFlower: {
          id: `learningBlock.plantHormones.phytochromeNightInterruption.noFlower`,
          defaultMessage: `No flower`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-54771d991a44.js.map
