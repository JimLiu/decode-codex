import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ENDOMEMBRANE_PATHWAY`),
      (n = `endomembrane-pathway-v2`),
      (r = {
        cargo_destination: {
          kind: `enum`,
          defaultValue: `secretion`,
          allowedValues: [`secretion`, `plasma membrane`, `lysosome`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = i.parameters.cargo_destination.allowedValues),
      (s = {
        destinationMin: 0,
        destinationMax: o.length - 1,
        stageMin: 0,
        stageMax: 4,
        step: 1,
        defaultDestination: i.parameters.cargo_destination.defaultValue,
        defaultStage: 0,
      }),
      (c = (e) => ({
        cargo_destination: o.includes(e.cargo_destination ?? ``)
          ? e.cargo_destination
          : s.defaultDestination,
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(
              s.stageMax,
              Math.max(s.stageMin, Math.round(e.stageIndex ?? 0)),
            )
          : s.defaultStage,
      })),
      (l = (e) => Math.max(0, o.indexOf(e))),
      (u = (e) =>
        o[
          Math.min(s.destinationMax, Math.max(s.destinationMin, Math.round(e)))
        ] ?? s.defaultDestination),
      (d = ({ cargo_destination: e, stageIndex: t }) =>
        t === 0
          ? e === `plasma membrane`
            ? `roughErMembrane`
            : `roughErSoluble`
          : t === 1
            ? e === `plasma membrane`
              ? `cisMembrane`
              : `cisSoluble`
            : t === 2
              ? `golgi`
              : t === 3
                ? e === `lysosome`
                  ? `outgoingLysosome`
                  : e === `plasma membrane`
                    ? `outgoingMembrane`
                    : `outgoingSecretion`
                : e === `lysosome`
                  ? `deliveryLysosome`
                  : e === `plasma membrane`
                    ? `deliveryMembrane`
                    : `deliverySecretion`));
  }))();
}
export { f as a, i as c, d as i, u as n, c as o, l as r, a as s, s as t };
//# sourceMappingURL=model-6d0fe1644e34.js.map
