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
import { n as s, t as c } from "./type-9769188bb6a1.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`codon-anticodon-pairing-v1-efe5cf1f5af6.json`, import.meta.url)
        .href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      fivePrime: t.formatMessage(p.fivePrime),
      threePrime: t.formatMessage(p.threePrime),
      anticodonBase1: t.formatMessage(p.anticodonBase1),
      codonBase1: t.formatMessage(p.codonBase1),
      anticodonBase2: t.formatMessage(p.anticodonBase2),
      codonBase2: t.formatMessage(p.codonBase2),
      anticodonBase3: t.formatMessage(p.anticodonBase3),
      codonBase3: t.formatMessage(p.codonBase3),
      methionine: t.formatMessage(p.methionine),
      transferRna: t.formatMessage(p.transferRna),
      anticodon: t.formatMessage(p.anticodon),
      codon: t.formatMessage(p.codon),
      messengerRna: t.formatMessage(p.messengerRna),
      anticodonThreePrime: t.formatMessage(p.anticodonThreePrime),
      anticodonFivePrime: t.formatMessage(p.anticodonFivePrime),
    };
  return (0, f.jsx)(o, {
    animationUrl: l,
    ariaLabel: t.formatMessage(p.ariaLabel),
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
        ariaLabel: {
          id: `learningBlock.codonAnticodonPairing.ariaLabel`,
          defaultMessage: `Complementary antiparallel codon pairing: the five-prime AUG three-prime messenger-RNA codon pairs with a three-prime UAC five-prime transfer-RNA anticodon carrying methionine.`,
        },
        fivePrime: {
          id: `learningBlock.codonAnticodonPairing.fivePrime`,
          defaultMessage: `5′`,
        },
        threePrime: {
          id: `learningBlock.codonAnticodonPairing.threePrime`,
          defaultMessage: `3′`,
        },
        anticodonBase1: {
          id: `learningBlock.codonAnticodonPairing.anticodonBase1`,
          defaultMessage: `U`,
        },
        codonBase1: {
          id: `learningBlock.codonAnticodonPairing.codonBase1`,
          defaultMessage: `A`,
        },
        anticodonBase2: {
          id: `learningBlock.codonAnticodonPairing.anticodonBase2`,
          defaultMessage: `A`,
        },
        codonBase2: {
          id: `learningBlock.codonAnticodonPairing.codonBase2`,
          defaultMessage: `U`,
        },
        anticodonBase3: {
          id: `learningBlock.codonAnticodonPairing.anticodonBase3`,
          defaultMessage: `C`,
        },
        codonBase3: {
          id: `learningBlock.codonAnticodonPairing.codonBase3`,
          defaultMessage: `G`,
        },
        methionine: {
          id: `learningBlock.codonAnticodonPairing.methionine`,
          defaultMessage: `Met`,
        },
        transferRna: {
          id: `learningBlock.codonAnticodonPairing.transferRna`,
          defaultMessage: `tRNA`,
        },
        anticodon: {
          id: `learningBlock.codonAnticodonPairing.anticodon`,
          defaultMessage: `Anticodon`,
        },
        codon: {
          id: `learningBlock.codonAnticodonPairing.codon`,
          defaultMessage: `Codon`,
        },
        messengerRna: {
          id: `learningBlock.codonAnticodonPairing.messengerRna`,
          defaultMessage: `mRNA`,
        },
        anticodonThreePrime: {
          id: `learningBlock.codonAnticodonPairing.anticodonThreePrime`,
          defaultMessage: `3′`,
        },
        anticodonFivePrime: {
          id: `learningBlock.codonAnticodonPairing.anticodonFivePrime`,
          defaultMessage: `5′`,
        },
      })));
  }))();
}
m();
export { d as CodonAnticodonPairingVisualization };
//# sourceMappingURL=visualization-5c339f7c7843.js.map
