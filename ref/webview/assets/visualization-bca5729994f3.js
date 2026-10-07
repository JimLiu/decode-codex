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
import { n as s, t as c } from "./type-e70e31610f3c.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-phosphate-functional-group-charge-v1-928380288382.json`,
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
        aria: {
          id: `learning_blocks.biological_phosphate_functional_group_charge.aria`,
          defaultMessage: `A biological phosphate ester is shown as R–O–PO₃²⁻. The R group attaches through a bridging oxygen to phosphorus. One conventional phosphorus-oxygen double bond and two singly bonded O⁻ atoms are visible; the two negative oxygen charges give the group a net charge of 2−.`,
        },
        title: {
          id: `learning_blocks.biological_phosphate_functional_group_charge.label.title`,
          defaultMessage: `Phosphate group`,
        },
        attachment: {
          id: `learning_blocks.biological_phosphate_functional_group_charge.label.attachment`,
          defaultMessage: `Attached through O`,
        },
        charges: {
          id: `learning_blocks.biological_phosphate_functional_group_charge.label.charges`,
          defaultMessage: `Two O⁻ charges`,
        },
        net: {
          id: `learning_blocks.biological_phosphate_functional_group_charge.label.net`,
          defaultMessage: `Net 2−`,
        },
      })),
      (p = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            title: t.formatMessage(f.title),
            formula: `R–O–PO₃²⁻`,
            attachment: t.formatMessage(f.attachment),
            charges: t.formatMessage(f.charges),
            net: t.formatMessage(f.net),
            r: `R`,
            bridge_o: `O`,
            phosphorus: `P`,
            double_o: `O`,
            left_o: `O⁻`,
            right_o: `O⁻`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-bca5729994f3.js.map
