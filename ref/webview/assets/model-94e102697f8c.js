import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `DETERGENT_MICELLE_GREASE`),
      (n = `detergent-micelle-grease-v2`),
      (r = {
        relativeDetergentAmountPercent: {
          kind: `number`,
          defaultValue: 40,
          min: 0,
          max: 100,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = {
        min: i.parameters.relativeDetergentAmountPercent.min,
        max: i.parameters.relativeDetergentAmountPercent.max,
        step: 5,
        defaultValue: i.parameters.relativeDetergentAmountPercent.defaultValue,
      }),
      (s = (e, t, n) => Math.min(Math.max(e, t), n)),
      (c = (e, t, n) => s((e - t) / (n - t), 0, 1)),
      (l = (e) => ({
        relativeDetergentAmountPercent: s(
          Number.isFinite(e.relativeDetergentAmountPercent)
            ? Number(e.relativeDetergentAmountPercent)
            : o.defaultValue,
          o.min,
          o.max,
        ),
      })),
      (u = (e) =>
        e < 25
          ? `grease`
          : e < 55
            ? `attaching`
            : e < 80
              ? `forming`
              : `dispersed`),
      (d = (e) => {
        let { relativeDetergentAmountPercent: t } = l(e),
          n = c(t, 50, 80),
          r = c(t, 80, 100),
          i = s(Math.floor(t / 12.5), 0, 7);
        return {
          concentration: t,
          stage: u(t),
          moleculeCount: t === 0 ? 0 : t >= 80 ? 16 : 1 + i * 2,
          freeMoleculeCount: s(Math.floor(t / 25) * 2, 0, 4),
          centerY: 240 - 64 * n,
          greaseRadiusX: 56 - 16 * n,
          greaseRadiusY: 24 + 16 * n,
          liftProgress: n,
          dispersionProgress: r,
        };
      }),
      (f = (e, t) => {
        switch (e) {
          case `grease`:
            return t.formatMessage({
              id: `learningBlock.detergentMicelleGrease.stage.grease.title`,
              defaultMessage: `Grease remains on the surface`,
            });
          case `attaching`:
            return t.formatMessage({
              id: `learningBlock.detergentMicelleGrease.stage.attaching.title`,
              defaultMessage: `Hydrophobic tails enter the grease`,
            });
          case `forming`:
            return t.formatMessage({
              id: `learningBlock.detergentMicelleGrease.stage.forming.title`,
              defaultMessage: `Surfactant surrounds the grease`,
            });
          case `dispersed`:
            return t.formatMessage({
              id: `learningBlock.detergentMicelleGrease.stage.dispersed.title`,
              defaultMessage: `A grease-filled micelle is suspended`,
            });
        }
      }));
  }))();
}
export { l as a, p as i, d as n, a as o, f as r, i as s, o as t };
//# sourceMappingURL=model-94e102697f8c.js.map
