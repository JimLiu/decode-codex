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
import { n as s, r as c, t as l } from "./asset-urls-e424889de0f5.js";
import { n as u, t as d } from "./type-1a0aea7b3410.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-lophotrochozoan-versus-ecdysozoan-lineages-v1-f0234f8cf31d.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.animalLophotrochozoanVersusEcdysozoanLineages.aria`,
          defaultMessage: `How do the two major protostome branches group familiar animals: separate mollusks and annelids from molting nematodes and arthropods on two sibling protostome branches.`,
        },
        lophotrochozoa: {
          id: `learningBlock.animalLophotrochozoanVersusEcdysozoanLineages.lophotrochozoa`,
          defaultMessage: `Lophotrochozoa`,
        },
        ecdysozoa: {
          id: `learningBlock.animalLophotrochozoanVersusEcdysozoanLineages.ecdysozoa`,
          defaultMessage: `Ecdysozoa`,
        },
        molting: {
          id: `learningBlock.animalLophotrochozoanVersusEcdysozoanLineages.molting`,
          defaultMessage: `Molting`,
        },
        protostomes: {
          id: `learningBlock.animalLophotrochozoanVersusEcdysozoanLineages.protostomes`,
          defaultMessage: `Protostomes`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            lophotrochozoa: t.formatMessage(h.lophotrochozoa),
            ecdysozoa: t.formatMessage(h.ecdysozoa),
            molting: t.formatMessage(h.molting),
            protostomes: t.formatMessage(h.protostomes),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalLophotrochozoanVersusEcdysozoanLineagesVisualization };
//# sourceMappingURL=visualization-e41418d2f9be.js.map
