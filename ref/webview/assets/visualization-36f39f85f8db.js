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
import { n as s, t as c } from "./type-6b03cb5fae86.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `chromosome-sister-chromatid-structure-v1-7d955cd64406.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      oneChromatid: t.formatMessage(p.oneChromatid),
      sPhase: t.formatMessage(p.sPhase),
      sisters: t.formatMessage(p.sisters),
      centromere: t.formatMessage(p.centromere),
      oneChromosome: t.formatMessage(p.oneChromosome),
    };
  return (0, f.jsx)(o, {
    animationUrl: l,
    ariaLabel: t.formatMessage(p.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
  });
}
var f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (f = i()),
      (p = t({
        aria: {
          id: `learningBlock.chromosomeSisterChromatidStructure.aria`,
          defaultMessage: `Chromosome structure before and after S phase: one unreplicated chromosome has one chromatid; after DNA replication, the same single chromosome has two sister chromatids joined at one centromere.`,
        },
        oneChromatid: {
          id: `learningBlock.chromosomeSisterChromatidStructure.oneChromatid`,
          defaultMessage: `1 chromatid`,
        },
        sPhase: {
          id: `learningBlock.chromosomeSisterChromatidStructure.sPhase`,
          defaultMessage: `S phase`,
        },
        sisters: {
          id: `learningBlock.chromosomeSisterChromatidStructure.sisters`,
          defaultMessage: `Sisters`,
        },
        centromere: {
          id: `learningBlock.chromosomeSisterChromatidStructure.centromere`,
          defaultMessage: `Centromere`,
        },
        oneChromosome: {
          id: `learningBlock.chromosomeSisterChromatidStructure.oneChromosome`,
          defaultMessage: `1 chromosome`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-36f39f85f8db.js.map
