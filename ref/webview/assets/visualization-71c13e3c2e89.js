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
import { n as s, t as c } from "./type-8a019b8d6e07.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `prokaryotic-operon-architecture-v1-c5db3735edea.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      example: t.formatMessage(p.example),
      cap: t.formatMessage(p.cap),
      promoter: t.formatMessage(p.promoter),
      operator: t.formatMessage(p.operator),
      genes: t.formatMessage(p.genes),
      mrna: t.formatMessage(p.mrna),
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
          id: `learningBlock.prokaryoticOperonArchitecture.aria`,
          defaultMessage: `This lac-operon example aligns a CAP activator site, promoter, operator, and three structural genes that share one polycistronic mRNA.`,
        },
        cap: {
          id: `learningBlock.prokaryoticOperonArchitecture.cap`,
          defaultMessage: `CAP`,
        },
        example: {
          id: `learningBlock.prokaryoticOperonArchitecture.example`,
          defaultMessage: `Example: lac operon`,
        },
        promoter: {
          id: `learningBlock.prokaryoticOperonArchitecture.promoter`,
          defaultMessage: `Promoter`,
        },
        operator: {
          id: `learningBlock.prokaryoticOperonArchitecture.operator`,
          defaultMessage: `Operator`,
        },
        genes: {
          id: `learningBlock.prokaryoticOperonArchitecture.genes`,
          defaultMessage: `Structural genes`,
        },
        mrna: {
          id: `learningBlock.prokaryoticOperonArchitecture.mrna`,
          defaultMessage: `One mRNA`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-71c13e3c2e89.js.map
