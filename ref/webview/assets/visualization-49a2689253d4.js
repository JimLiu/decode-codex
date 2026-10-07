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
import { n as d, t as f } from "./type-4afe8158dd2f.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(`ribosome-a-p-e-sites-v1-bd1765654e3d.json`, import.meta.url)
        .href;
  }))();
}
function h({ presentationMode: e }) {
  let t = r(),
    n = {
      fivePrime: t.formatMessage(_.fivePrime),
      threePrime: t.formatMessage(_.threePrime),
      eCodon: t.formatMessage(_.eCodon),
      siteE: t.formatMessage(_.siteE),
      pCodon: t.formatMessage(_.pCodon),
      siteP: t.formatMessage(_.siteP),
      aCodon: t.formatMessage(_.aCodon),
      siteA: t.formatMessage(_.siteA),
      exit: t.formatMessage(_.exit),
      chain: t.formatMessage(_.chain),
      incoming: t.formatMessage(_.incoming),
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
          id: `learningBlock.ribosomeAPESites.ariaLabel`,
          defaultMessage: `Ribosome binding sites: the E site releases an empty transfer RNA, the P site holds the growing peptide, and the A site receives an incoming amino-acid-bearing transfer RNA.`,
        },
        fivePrime: {
          id: `learningBlock.ribosomeAPESites.fivePrime`,
          defaultMessage: `5′`,
        },
        threePrime: {
          id: `learningBlock.ribosomeAPESites.threePrime`,
          defaultMessage: `3′`,
        },
        eCodon: {
          id: `learningBlock.ribosomeAPESites.eCodon`,
          defaultMessage: `AUG`,
        },
        siteE: {
          id: `learningBlock.ribosomeAPESites.siteE`,
          defaultMessage: `E`,
        },
        pCodon: {
          id: `learningBlock.ribosomeAPESites.pCodon`,
          defaultMessage: `GCU`,
        },
        siteP: {
          id: `learningBlock.ribosomeAPESites.siteP`,
          defaultMessage: `P`,
        },
        aCodon: {
          id: `learningBlock.ribosomeAPESites.aCodon`,
          defaultMessage: `ACC`,
        },
        siteA: {
          id: `learningBlock.ribosomeAPESites.siteA`,
          defaultMessage: `A`,
        },
        exit: {
          id: `learningBlock.ribosomeAPESites.exit`,
          defaultMessage: `Exit`,
        },
        chain: {
          id: `learningBlock.ribosomeAPESites.chain`,
          defaultMessage: `Chain`,
        },
        incoming: {
          id: `learningBlock.ribosomeAPESites.incoming`,
          defaultMessage: `Incoming`,
        },
      })),
      (v = s.slice(0, s.lastIndexOf(`/`) + 1)));
  }))();
}
y();
export { h as RibosomeAPESitesVisualization };
//# sourceMappingURL=visualization-49a2689253d4.js.map
