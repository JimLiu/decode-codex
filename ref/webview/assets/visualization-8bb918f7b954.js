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
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-88107789d63f.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`viruses-and-prokaryotes-v1-362ac3d9b9a5.json`, import.meta.url)
        .href;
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
        virus: t({
          id: `learningBlock.virusesAndProkaryotes.label.virus`,
          defaultMessage: `Virus`,
        }),
        bacterium: t({
          id: `learningBlock.virusesAndProkaryotes.label.bacterium`,
          defaultMessage: `Bacterium`,
        }),
        dna: t({
          id: `learningBlock.virusesAndProkaryotes.label.dna`,
          defaultMessage: `DNA`,
        }),
        ribosomes: t({
          id: `learningBlock.virusesAndProkaryotes.label.ribosomes`,
          defaultMessage: `Ribosomes`,
        }),
        aria: t({
          id: `learningBlock.virusesAndProkaryotes.aria`,
          defaultMessage: `A recognizable bacteriophage beside a larger bacterial host with its unenclosed chromosome and free ribosomes identifies the defining acellular-versus-cellular distinction without claiming that all viruses resemble phages.`,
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
            virus: t.formatMessage(h.virus),
            bacterium: t.formatMessage(h.bacterium),
            dna: t.formatMessage(h.dna),
            ribosomes: t.formatMessage(h.ribosomes),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as VirusesAndProkaryotesVisualization };
//# sourceMappingURL=visualization-8bb918f7b954.js.map
