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
import { n as s, t as c } from "./type-ede2bb873d62.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mrna-codon-amino-acid-sequence-v1-9062fca2e893.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      codon1: t.formatMessage(p.codon1),
      codon2: t.formatMessage(p.codon2),
      codon3: t.formatMessage(p.codon3),
      codon4: t.formatMessage(p.codon4),
      aminoAcid1: t.formatMessage(p.aminoAcid1),
      aminoAcid2: t.formatMessage(p.aminoAcid2),
      aminoAcid3: t.formatMessage(p.aminoAcid3),
      messengerRna: t.formatMessage(p.messengerRna),
      fivePrime: t.formatMessage(p.fivePrime),
      threePrime: t.formatMessage(p.threePrime),
      stop: t.formatMessage(p.stop),
      polypeptide: t.formatMessage(p.polypeptide),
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
          id: `learningBlock.mrnaCodonAminoAcidSequence.ariaLabel`,
          defaultMessage: `Ordered mRNA-to-protein mapping: five-prime AUG GCU ACC UAA three-prime encodes the amino-acid sequence methionine, alanine, threonine, followed by a stop signal that adds no amino acid.`,
        },
        codon1: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.codon1`,
          defaultMessage: `AUG`,
        },
        codon2: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.codon2`,
          defaultMessage: `GCU`,
        },
        codon3: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.codon3`,
          defaultMessage: `ACC`,
        },
        codon4: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.codon4`,
          defaultMessage: `UAA`,
        },
        aminoAcid1: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.aminoAcid1`,
          defaultMessage: `Met`,
        },
        aminoAcid2: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.aminoAcid2`,
          defaultMessage: `Ala`,
        },
        aminoAcid3: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.aminoAcid3`,
          defaultMessage: `Thr`,
        },
        messengerRna: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.messengerRna`,
          defaultMessage: `mRNA`,
        },
        fivePrime: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.fivePrime`,
          defaultMessage: `5′`,
        },
        threePrime: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.threePrime`,
          defaultMessage: `3′`,
        },
        stop: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.stop`,
          defaultMessage: `Stop`,
        },
        polypeptide: {
          id: `learningBlock.mrnaCodonAminoAcidSequence.polypeptide`,
          defaultMessage: `Polypeptide`,
        },
      })));
  }))();
}
m();
export { d as MrnaCodonAminoAcidSequenceVisualization };
//# sourceMappingURL=visualization-8dc28624e3c9.js.map
