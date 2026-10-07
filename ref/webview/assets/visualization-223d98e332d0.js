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
import { n as s, t as c } from "./type-5c06b35a88e6.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `linkage-distance-and-recombination-frequency-v1-c375ec61564a.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        recombination: {
          id: `learningBlock.linkageDistanceAndRecombinationFrequency.recombination`,
          defaultMessage: `Recombination`,
        },
        parental: {
          id: `learningBlock.linkageDistanceAndRecombinationFrequency.parental`,
          defaultMessage: `Parental`,
        },
        recombinant: {
          id: `learningBlock.linkageDistanceAndRecombinationFrequency.recombinant`,
          defaultMessage: `Recombinant`,
        },
        aria: {
          id: `learningBlock.linkageDistanceAndRecombinationFrequency.aria`,
          defaultMessage: `Three linked loci A, B, and C form a ten-centimorgan A-to-B interval with ten percent recombinant offspring and a twenty-centimorgan B-to-C interval with twenty percent recombinant offspring; the longer interval recombines twice as often.`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            recombination: t.formatMessage(f.recombination),
            locusA: `A`,
            locusB: `B`,
            locusC: `C`,
            shortDistance: `10 cM`,
            longDistance: `20 cM`,
            shortPair: `A–B`,
            longPair: `B–C`,
            shortFrequency: `10%`,
            longFrequency: `20%`,
            parental: t.formatMessage(f.parental),
            recombinant: t.formatMessage(f.recombinant),
          },
        });
      }));
  }))();
}
m();
export { p as LinkageDistanceAndRecombinationFrequencyVisualization };
//# sourceMappingURL=visualization-223d98e332d0.js.map
