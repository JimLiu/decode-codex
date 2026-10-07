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
import { n as s, r as c, t as l } from "./asset-urls-d123914bbcd6.js";
import { n as u, t as d } from "./type-6748a0cc812e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `protist-locomotion-mechanisms-v1-eef7c8f454de.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      pseudopods: t.formatMessage(g.pseudopods),
      cilia: t.formatMessage(g.cilia),
      flagellum: t.formatMessage(g.flagellum),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: n,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.protistLocomotionMechanisms.aria`,
          defaultMessage: `Compare amoeba pseudopods, coordinated paramecium cilia, and a euglena flagellum as three distinct protist locomotion mechanisms.`,
        },
        pseudopods: {
          id: `learningBlock.protistLocomotionMechanisms.pseudopods`,
          defaultMessage: `Pseudopods`,
        },
        cilia: {
          id: `learningBlock.protistLocomotionMechanisms.cilia`,
          defaultMessage: `Cilia`,
        },
        flagellum: {
          id: `learningBlock.protistLocomotionMechanisms.flagellum`,
          defaultMessage: `Flagellum`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-ad20b41a4b4d.js.map
