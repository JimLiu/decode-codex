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
import { n as s, t as c } from "./type-8c8ad4f8dce7.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `x-linked-recessive-inheritance-v1-90b662ac5290.json`,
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
        mother: {
          id: `learningBlock.xLinkedRecessiveInheritance.mother`,
          defaultMessage: `Mother`,
        },
        father: {
          id: `learningBlock.xLinkedRecessiveInheritance.father`,
          defaultMessage: `Father`,
        },
        affected: {
          id: `learningBlock.xLinkedRecessiveInheritance.affected`,
          defaultMessage: `Affected son`,
        },
        aria: {
          id: `learningBlock.xLinkedRecessiveInheritance.aria`,
          defaultMessage: `A carrier XX mother and unaffected XY father have four expected outcomes: an unaffected daughter, a carrier daughter, an unaffected son, and an affected son; one half of their sons are affected.`,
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
            mother: t.formatMessage(f.mother),
            father: t.formatMessage(f.father),
            daughterOne: `XᴬXᴬ`,
            daughterTwo: `XᴬXᵃ`,
            sonOne: `XᴬY`,
            sonTwo: `XᵃY`,
            affected: t.formatMessage(f.affected),
            ratio: `1/2 sons`,
          },
        });
      }));
  }))();
}
m();
export { p as XLinkedRecessiveInheritanceVisualization };
//# sourceMappingURL=visualization-4cfa86d3e4b1.js.map
