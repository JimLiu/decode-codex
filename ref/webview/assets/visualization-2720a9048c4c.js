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
import { n as s, t as c } from "./type-92b2050a1f27.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-carbonyl-aldehyde-versus-ketone-v1-ffe7c9c92649.json`,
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
          id: `learning_blocks.biological_carbonyl_aldehyde_versus_ketone.aria`,
          defaultMessage: `Both aldehydes and ketones contain a carbonyl carbon double-bonded to oxygen. An aldehyde carbonyl carbon is bonded to at least one hydrogen and typically occurs at the end of a carbon chain, whereas a ketone carbonyl carbon is bonded to two carbon-containing groups and lies between them. The distinction is substituent identity and position, not the presence of oxygen alone.`,
        },
        aldehyde: {
          id: `learning_blocks.biological_carbonyl_aldehyde_versus_ketone.label.aldehyde`,
          defaultMessage: `Aldehyde`,
        },
        ketone: {
          id: `learning_blocks.biological_carbonyl_aldehyde_versus_ketone.label.ketone`,
          defaultMessage: `Ketone`,
        },
        terminal: {
          id: `learning_blocks.biological_carbonyl_aldehyde_versus_ketone.label.terminal`,
          defaultMessage: `Terminal C=O`,
        },
        internal: {
          id: `learning_blocks.biological_carbonyl_aldehyde_versus_ketone.label.internal`,
          defaultMessage: `Internal C=O`,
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
            aldehyde: t.formatMessage(f.aldehyde),
            ketone: t.formatMessage(f.ketone),
            terminal: t.formatMessage(f.terminal),
            internal: t.formatMessage(f.internal),
            aldehyde_r: `R`,
            aldehyde_c: `C`,
            aldehyde_o: `O`,
            aldehyde_h: `H`,
            ketone_left_r: `R`,
            ketone_c: `C`,
            ketone_o: `O`,
            ketone_right_r: `R`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-2720a9048c4c.js.map
