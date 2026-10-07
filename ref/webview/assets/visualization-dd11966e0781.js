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
import { n as s, t as c } from "./type-96827e41dc93.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `epithelial-simple-versus-stratified-barriers-v1-e593f95e70af.json`,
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
        ariaLabel: {
          id: `learningBlock.epithelialSimpleVersusStratifiedBarriers.ariaLabel`,
          defaultMessage: `Simple epithelium has one cell layer suited to exchange, whereas stratified epithelium has multiple layers that better withstand abrasion.`,
        },
        simple: {
          id: `learningBlock.epithelialSimpleVersusStratifiedBarriers.label.simple`,
          defaultMessage: `Simple`,
        },
        stratified: {
          id: `learningBlock.epithelialSimpleVersusStratifiedBarriers.label.stratified`,
          defaultMessage: `Stratified`,
        },
        exchange: {
          id: `learningBlock.epithelialSimpleVersusStratifiedBarriers.label.exchange`,
          defaultMessage: `Exchange`,
        },
        protection: {
          id: `learningBlock.epithelialSimpleVersusStratifiedBarriers.label.protection`,
          defaultMessage: `Protection`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            simple: t.formatMessage(f.simple),
            stratified: t.formatMessage(f.stratified),
            exchange: t.formatMessage(f.exchange),
            protection: t.formatMessage(f.protection),
          },
        });
      }));
  }))();
}
m();
export { p as EpithelialSimpleVersusStratifiedBarriersVisualization };
//# sourceMappingURL=visualization-dd11966e0781.js.map
