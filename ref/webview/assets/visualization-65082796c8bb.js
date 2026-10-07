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
import { n as u, t as d } from "./type-888603d16da6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `aba-versus-gibberellin-seed-dormancy-v1-5f885da3181e.json`,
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
      aba: t.formatMessage(g.aba),
      dormant: t.formatMessage(g.dormant),
      ga: t.formatMessage(g.ga),
      germinates: t.formatMessage(g.germinates),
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
          id: `learningBlock.plantHormones.abaVersusGibberellinSeedDormancy.ariaLabel`,
          defaultMessage: `Why does one seed remain dormant while another begins germinating?`,
        },
        aba: {
          id: `learningBlock.plantHormones.abaVersusGibberellinSeedDormancy.aba`,
          defaultMessage: `ABA`,
        },
        dormant: {
          id: `learningBlock.plantHormones.abaVersusGibberellinSeedDormancy.dormant`,
          defaultMessage: `Dormant`,
        },
        ga: {
          id: `learningBlock.plantHormones.abaVersusGibberellinSeedDormancy.ga`,
          defaultMessage: `GA`,
        },
        germinates: {
          id: `learningBlock.plantHormones.abaVersusGibberellinSeedDormancy.germinates`,
          defaultMessage: `Germinates`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-65082796c8bb.js.map
