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
import { n as s, t as c } from "./type-d0a4b5e77aed.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `meiotic-chromosome-chromatid-accounting-v1-bd4236fd0656.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      g1: t.formatMessage(p.g1),
      s: t.formatMessage(p.s),
      divisionOne: t.formatMessage(p.divisionOne),
      divisionTwo: t.formatMessage(p.divisionTwo),
      diploidBefore: t.formatMessage(p.diploidBefore),
      diploidAfter: t.formatMessage(p.diploidAfter),
      haploidOne: t.formatMessage(p.haploidOne),
      haploidTwo: t.formatMessage(p.haploidTwo),
      dnaBefore: t.formatMessage(p.dnaBefore),
      dnaAfter: t.formatMessage(p.dnaAfter),
      dnaOne: t.formatMessage(p.dnaOne),
      dnaTwo: t.formatMessage(p.dnaTwo),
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
          id: `learningBlock.meioticChromosomeChromatidAccounting.aria`,
          defaultMessage: `Across G1, post-S phase, meiosis I, and meiosis II, chromosome-set number changes 2n, 2n, n, n while relative DNA content changes 2C, 4C, 2C, C.`,
        },
        g1: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.g1`,
          defaultMessage: `G1`,
        },
        s: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.s`,
          defaultMessage: `S`,
        },
        divisionOne: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.divisionOne`,
          defaultMessage: `I`,
        },
        divisionTwo: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.divisionTwo`,
          defaultMessage: `II`,
        },
        diploidBefore: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.diploidBefore`,
          defaultMessage: `2n`,
        },
        diploidAfter: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.diploidAfter`,
          defaultMessage: `2n`,
        },
        haploidOne: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.haploidOne`,
          defaultMessage: `n`,
        },
        haploidTwo: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.haploidTwo`,
          defaultMessage: `n`,
        },
        dnaBefore: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.dnaBefore`,
          defaultMessage: `2C`,
        },
        dnaAfter: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.dnaAfter`,
          defaultMessage: `4C`,
        },
        dnaOne: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.dnaOne`,
          defaultMessage: `2C`,
        },
        dnaTwo: {
          id: `learningBlock.meioticChromosomeChromatidAccounting.dnaTwo`,
          defaultMessage: `C`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-5a47962e377e.js.map
