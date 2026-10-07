import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-1cf5b0f2b9a6.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `crispr-dna-repair-outcomes-v1-24a71789898e.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            break: t.formatMessage({
              id: `learningBlock.crisprDnaRepairOutcomes.label.break`,
              defaultMessage: `Break`,
            }),
            nhej: `NHEJ`,
            hdr: `HDR`,
            donor: t.formatMessage({
              id: `learningBlock.crisprDnaRepairOutcomes.label.donor`,
              defaultMessage: `Donor`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.crisprDnaRepairOutcomes.aria`,
            defaultMessage: `One CRISPR-generated double-strand DNA break branches into an NHEJ product containing a small indel and an HDR product containing a clearly identifiable sequence copied from a homologous donor template.`,
          }),
          mode: `static`,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-c013546d5893.js.map
