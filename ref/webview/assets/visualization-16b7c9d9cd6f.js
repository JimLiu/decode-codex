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
import { n as s, r as c, t as l } from "./asset-urls-b74085468ad7.js";
import { n as u, t as d } from "./type-ec4662dd36a9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-replication-versus-transcription-products-v1-6a50ca34c6da.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g, _;
function v() {
  return (v = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.dnaReplicationVersusTranscriptionProducts.aria`,
          defaultMessage: `One double-stranded DNA gene supplies two different copying processes. DNA replication produces two paired DNA duplexes, while transcription produces one complementary RNA strand containing uracil.`,
        },
        replication: {
          id: `learningBlock.dnaReplicationVersusTranscriptionProducts.replication`,
          defaultMessage: `Replication`,
        },
        transcription: {
          id: `learningBlock.dnaReplicationVersusTranscriptionProducts.transcription`,
          defaultMessage: `Transcription`,
        },
        dnaProducts: {
          id: `learningBlock.dnaReplicationVersusTranscriptionProducts.dnaProducts`,
          defaultMessage: `2 DNA duplexes`,
        },
        rnaProduct: {
          id: `learningBlock.dnaReplicationVersusTranscriptionProducts.rnaProduct`,
          defaultMessage: `1 RNA strand`,
        },
      })),
      (g = (e) => ({
        replication: e.formatMessage(h.replication),
        transcription: e.formatMessage(h.transcription),
        dnaProducts: e.formatMessage(h.dnaProducts),
        rnaProduct: e.formatMessage(h.rnaProduct),
      })),
      (_ = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: g(t),
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as DnaReplicationVersusTranscriptionProductsVisualization };
//# sourceMappingURL=visualization-16b7c9d9cd6f.js.map
