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
import { n as s, t as c } from "./type-0d5a93fdaa3f.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `gene-coding-template-strand-orientation-v1-75215a6fc86e.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learningBlock.geneCodingTemplateStrandOrientation.aria`,
          defaultMessage: `The coding DNA strand runs five prime to three prime, while its paired template strand runs three prime to five prime. RNA polymerase reads the template strand in the three-prime-to-five-prime direction.`,
        },
        coding: {
          id: `learningBlock.geneCodingTemplateStrandOrientation.coding`,
          defaultMessage: `Coding`,
        },
        template: {
          id: `learningBlock.geneCodingTemplateStrandOrientation.template`,
          defaultMessage: `Template`,
        },
        readingDirection: {
          id: `learningBlock.geneCodingTemplateStrandOrientation.readingDirection`,
          defaultMessage: `Read template 3′ → 5′`,
        },
      })),
      (p = (e) => ({
        coding: e.formatMessage(f.coding),
        template: e.formatMessage(f.template),
        readingDirection: e.formatMessage(f.readingDirection),
      })),
      (m = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          textReplacements: p(t),
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as GeneCodingTemplateStrandOrientationVisualization };
//# sourceMappingURL=visualization-9e64c4ec6592.js.map
