import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `DISTILLATION`),
      (n = `distillation-v2`),
      (r = {
        mixture_example: {
          kind: `enum`,
          defaultValue: `salt water`,
          allowedValues: [
            `salt water`,
            `colored solution`,
            `widely separated liquids`,
          ],
        },
      }),
      (i = { type: t, version: 5, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = i.parameters.mixture_example),
      (s = o.allowedValues),
      (c = {
        stage: { min: 0, max: 3, step: 1, defaultValue: 0 },
        mixture: {
          min: 0,
          max: s.length - 1,
          step: 1,
          defaultValue: o.defaultValue,
        },
      }),
      (l = (e) => ({
        mixture_example: s.includes(e.mixture_example ?? ``)
          ? e.mixture_example
          : c.mixture.defaultValue,
        stage: Number.isFinite(e.stage)
          ? Math.min(
              c.stage.max,
              Math.max(c.stage.min, Math.round(e.stage ?? 0)),
            )
          : c.stage.defaultValue,
      })),
      (u = (e) => Math.max(0, s.indexOf(e))),
      (d = (e) =>
        s[Math.min(Math.max(Math.round(e), c.mixture.min), c.mixture.max)] ??
        c.mixture.defaultValue),
      (f = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.distillation.stage.starting`,
            defaultMessage: `Starting mixture`,
          }),
          e.formatMessage({
            id: `learningBlock.distillation.stage.vaporizing`,
            defaultMessage: `Vaporizing`,
          }),
          e.formatMessage({
            id: `learningBlock.distillation.stage.condensing`,
            defaultMessage: `Condensing`,
          }),
          e.formatMessage({
            id: `learningBlock.distillation.stage.collected`,
            defaultMessage: `Collected distillate`,
          }),
        ][t] ?? ``),
      (p = (e, t) =>
        t === `salt water`
          ? e.formatMessage({
              id: `learningBlock.distillation.mixture.saltWater`,
              defaultMessage: `Salt water`,
            })
          : t === `colored solution`
            ? e.formatMessage({
                id: `learningBlock.distillation.mixture.coloredSolution`,
                defaultMessage: `Colored solution`,
              })
            : e.formatMessage({
                id: `learningBlock.distillation.mixture.widelySeparated`,
                defaultMessage: `Widely separated liquids`,
              })),
      (m = (e, t) =>
        t === `widely separated liquids`
          ? e.formatMessage({
              id: `learningBlock.distillation.mixture.twoLiquids`,
              defaultMessage: `Two liquids`,
            })
          : p(e, t)),
      (h = (e, t) =>
        t === `salt water`
          ? e.formatMessage({
              id: `learningBlock.distillation.mixture.saltCompact`,
              defaultMessage: `Salt`,
            })
          : t === `colored solution`
            ? e.formatMessage({
                id: `learningBlock.distillation.mixture.dyeCompact`,
                defaultMessage: `Dye`,
              })
            : m(e, t)),
      (g = (e, t, n) => {
        let r = t === `widely separated liquids`;
        return n === 0
          ? r
            ? e.formatMessage({
                id: `learningBlock.distillation.caption.startingLiquids`,
                defaultMessage: `The mixed liquids have widely different boiling points; the lower-boiling one is more volatile.`,
              })
            : e.formatMessage({
                id: `learningBlock.distillation.caption.startingSolution`,
                defaultMessage: `The volatile solvent and dissolved, nonvolatile solute begin together in the boiling flask.`,
              })
          : n === 1
            ? r
              ? e.formatMessage({
                  id: `learningBlock.distillation.caption.vaporizingLiquids`,
                  defaultMessage: `Heat sends vapor enriched in the lower-boiling liquid past the thermometer.`,
                })
              : e.formatMessage({
                  id: `learningBlock.distillation.caption.vaporizingSolution`,
                  defaultMessage: `Heat vaporizes the solvent; the dissolved solute stays in the boiling flask.`,
                })
            : n === 2
              ? e.formatMessage({
                  id: `learningBlock.distillation.caption.condensing`,
                  defaultMessage: `Vapor cools and condenses in the inner tube; jacket water never mixes with it.`,
                })
              : r
                ? e.formatMessage({
                    id: `learningBlock.distillation.caption.collectedLiquids`,
                    defaultMessage: `Lower-boiling-rich distillate collects; one simple-distillation step enriches, not purifies.`,
                  })
                : e.formatMessage({
                    id: `learningBlock.distillation.caption.collectedSolution`,
                    defaultMessage: `Condensed solvent collects as distillate; nonvolatile solute remains as residue.`,
                  });
      }));
  }))();
}
export {
  u as a,
  f as c,
  a as d,
  i as f,
  d as i,
  _ as l,
  g as n,
  p as o,
  m as r,
  h as s,
  c as t,
  l as u,
};
//# sourceMappingURL=model-a11bd7ff405e.js.map
