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
import { i as s, n as c, r as l, t as u } from "./asset-urls-3d4ada4acbd1.js";
import { n as d, t as f } from "./type-7d1063d05668.js";
var p;
function m() {
  return (m = e(() => {
    p = `` + new URL(`translation-v1-f41ae48a749d.json`, import.meta.url).href;
  }))();
}
function h({ presentationMode: e }) {
  let t = r(),
    n = {
      fivePrime: t.formatMessage(_.fivePrime),
      threePrime: t.formatMessage(_.threePrime),
      startCodon: t.formatMessage(_.startCodon),
      nextCodon: t.formatMessage(_.nextCodon),
      polypeptide: t.formatMessage(_.polypeptide),
      transferRna: t.formatMessage(_.transferRna),
      messengerRna: t.formatMessage(_.messengerRna),
      ribosome: t.formatMessage(_.ribosome),
    };
  return (0, g.jsx)(o, {
    animationUrl: p,
    assetsPath: v,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(_.ariaLabel),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: d.thumbnailAssetKey,
    presentationMode: e,
  });
}
var g, _, v;
function y() {
  return (y = e(() => {
    (u(),
      n(),
      a(),
      f(),
      l(),
      m(),
      (g = i()),
      (_ = t({
        ariaLabel: {
          id: `learningBlock.translation.ariaLabel`,
          defaultMessage: `Translation overview: a ribosome reads messenger RNA five prime to three prime while matching transfer RNAs deliver amino acids into an ordered growing polypeptide.`,
        },
        fivePrime: {
          id: `learningBlock.translation.fivePrime`,
          defaultMessage: `5′`,
        },
        threePrime: {
          id: `learningBlock.translation.threePrime`,
          defaultMessage: `3′`,
        },
        startCodon: {
          id: `learningBlock.translation.startCodon`,
          defaultMessage: `AUG`,
        },
        nextCodon: {
          id: `learningBlock.translation.nextCodon`,
          defaultMessage: `GCU`,
        },
        polypeptide: {
          id: `learningBlock.translation.polypeptide`,
          defaultMessage: `Polypeptide`,
        },
        transferRna: {
          id: `learningBlock.translation.transferRna`,
          defaultMessage: `tRNA`,
        },
        messengerRna: {
          id: `learningBlock.translation.messengerRna`,
          defaultMessage: `mRNA`,
        },
        ribosome: {
          id: `learningBlock.translation.ribosome`,
          defaultMessage: `Ribosome`,
        },
      })),
      (v = s.slice(0, s.lastIndexOf(`/`) + 1)));
  }))();
}
y();
export { h as TranslationVisualization };
//# sourceMappingURL=visualization-49f6f35768ab.js.map
