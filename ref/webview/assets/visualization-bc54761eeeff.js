import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-6e741851241a.js";
import { n as u, t as d } from "./type-c8bee44375f5.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-virus-receptor-binding-and-host-range-v1-e57ff4284673.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        match: t({
          id: `learningBlock.animalVirusReceptorBindingAndHostRange.label.match`,
          defaultMessage: `Matching receptor`,
        }),
        noMatch: t({
          id: `learningBlock.animalVirusReceptorBindingAndHostRange.label.noMatch`,
          defaultMessage: `No match`,
        }),
        aria: t({
          id: `learningBlock.animalVirusReceptorBindingAndHostRange.aria`,
          defaultMessage: `The same enveloped animal virus encounters two nucleated host cells; a matching surface receptor permits attachment while a visibly mismatched receptor does not.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            match: t.formatMessage(h.match),
            noMatch: t.formatMessage(h.noMatch),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export {
  g as AnimalVirusReceptorBindingAndHostRangeVisualization,
  g as default,
};
//# sourceMappingURL=visualization-bc54761eeeff.js.map
