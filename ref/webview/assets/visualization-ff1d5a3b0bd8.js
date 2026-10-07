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
import { n as s, t as c } from "./type-51b2e3398223.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `dna-replication-antiparallel-template-polarity-v1-e4393912954f.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: l,
    ariaLabel: t.formatMessage(p.aria),
    mode: `static`,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      template: t.formatMessage(p.template),
      daughter: t.formatMessage(p.daughter),
      read: t.formatMessage(p.read),
      build: t.formatMessage(p.build),
      templateThree: `3′`,
      templateFive: `5′`,
      daughterFive: `5′`,
      daughterThree: `3′`,
    },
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
        template: {
          id: `learningBlock.dnaReplicationAntiparallelTemplatePolarity.template`,
          defaultMessage: `Template`,
        },
        daughter: {
          id: `learningBlock.dnaReplicationAntiparallelTemplatePolarity.daughter`,
          defaultMessage: `New DNA`,
        },
        read: {
          id: `learningBlock.dnaReplicationAntiparallelTemplatePolarity.read`,
          defaultMessage: `Read 3′ → 5′`,
        },
        build: {
          id: `learningBlock.dnaReplicationAntiparallelTemplatePolarity.build`,
          defaultMessage: `Build 5′ → 3′`,
        },
        aria: {
          id: `learningBlock.dnaReplicationAntiparallelTemplatePolarity.aria`,
          defaultMessage: `Antiparallel DNA copying: the original parental template runs three-prime to five-prime while the complementary new daughter runs five-prime to three-prime; DNA polymerase reads the template toward its five-prime end and adds DNA only at the daughter's three-prime end.`,
        },
      })));
  }))();
}
m();
export { d as DnaReplicationAntiparallelTemplatePolarityVisualization };
//# sourceMappingURL=visualization-ff1d5a3b0bd8.js.map
