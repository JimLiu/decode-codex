import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CARBON_CYCLE`),
      (n = `carbon-cycle-v3`),
      (r = {
        initial_pathway: {
          kind: `enum`,
          defaultValue: `biological cycle`,
          allowedValues: [
            `biological cycle`,
            `ocean exchange`,
            `long-term storage and combustion`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = i.parameters.initial_pathway.allowedValues),
      (s = i.parameters.initial_pathway.defaultValue),
      (c = (e) => ({
        initial_pathway: o.includes(e.initial_pathway ?? ``)
          ? e.initial_pathway
          : s,
        burning:
          e.burning === `increased fossil-fuel burning`
            ? `increased fossil-fuel burning`
            : `ordinary cycling`,
      })),
      (l = (e) => Math.max(0, o.indexOf(e))),
      (u = (e) => o[Math.min(Math.max(Math.round(e), 0), o.length - 1)] ?? s),
      (d = (e, t) =>
        t.burning === `increased fossil-fuel burning`
          ? e.formatMessage({
              id: `learningBlock.carbonCycle.caption.increasedBurning`,
              defaultMessage: `Faster combustion adds carbon dioxide faster than natural uptake can remove it`,
            })
          : t.initial_pathway === `ocean exchange`
            ? e.formatMessage({
                id: `learningBlock.carbonCycle.caption.ocean`,
                defaultMessage: `Carbon dioxide moves both into and out of the ocean`,
              })
            : t.initial_pathway === `long-term storage and combustion`
              ? e.formatMessage({
                  id: `learningBlock.carbonCycle.caption.longTerm`,
                  defaultMessage: `Slow burial stores carbon underground; combustion returns it to the atmosphere`,
                })
              : e.formatMessage({
                  id: `learningBlock.carbonCycle.caption.biological`,
                  defaultMessage: `Carbon moves from air to plants, animals, and soil, then returns to the air`,
                })),
      (f = (e, t, n) => {
        let r =
            t.initial_pathway === `ocean exchange`
              ? e.formatMessage({
                  id: `learningBlock.carbonCycle.aria.pathway.ocean`,
                  defaultMessage: `Ocean exchange`,
                })
              : t.initial_pathway === `long-term storage and combustion`
                ? e.formatMessage({
                    id: `learningBlock.carbonCycle.aria.pathway.longTerm`,
                    defaultMessage: `Long-term storage and combustion`,
                  })
                : e.formatMessage({
                    id: `learningBlock.carbonCycle.aria.pathway.biological`,
                    defaultMessage: `Biological cycle`,
                  }),
          i =
            t.burning === `increased fossil-fuel burning`
              ? e.formatMessage({
                  id: `learningBlock.carbonCycle.aria.burning.increased`,
                  defaultMessage: `Increased burning adds carbon dioxide to the atmosphere.`,
                })
              : e.formatMessage({
                  id: `learningBlock.carbonCycle.aria.burning.ordinary`,
                  defaultMessage: `Ordinary cycling is shown.`,
                }),
          a = n
            ? e.formatMessage({
                id: `learningBlock.carbonCycle.aria.thumbnail`,
                defaultMessage: `This is a static thumbnail.`,
              })
            : ``;
        return e.formatMessage(
          {
            id: `learningBlock.carbonCycle.visualizationAriaLabel`,
            defaultMessage: `Carbon-cycle landscape showing atmosphere, plants and animals, dead organic matter and soil, ocean, and fossil fuels or rock. {pathway} is emphasized. Photosynthesis takes carbon from the atmosphere; feeding and death move it through living things and soil; respiration and decomposition return it. The ocean exchanges carbon dioxide in both directions. Burial stores some carbon slowly and combustion returns it quickly. {burning} {thumbnail}`,
          },
          { pathway: r, burning: i, thumbnail: a },
        );
      }));
  }))();
}
export {
  l as a,
  a as c,
  u as i,
  i as l,
  f as n,
  p as o,
  d as r,
  c as s,
  s as t,
};
//# sourceMappingURL=model-2389f073136d.js.map
