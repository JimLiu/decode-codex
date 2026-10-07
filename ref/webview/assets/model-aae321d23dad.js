import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BIOMAGNIFICATION`),
      (n = `biomagnification-v3`),
      (r = {
        contaminant: {
          kind: `enum`,
          defaultValue: `DDT`,
          allowedValues: [`DDT`, `methylmercury`, `PCBs`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = [
        { key: `water`, concentrationPpm: 3e-6 },
        { key: `plankton`, concentrationPpm: 0.04 },
        { key: `smallFish`, concentrationPpm: 0.5 },
        { key: `largeFish`, concentrationPpm: 2 },
        { key: `apex`, concentrationPpm: 25 },
      ]),
      (s = i.parameters.contaminant),
      (c = {
        defaultContaminant: s.defaultValue,
        contaminantOptions: s.allowedValues,
        minStage: 0,
        maxStage: o.length - 1,
        step: 1,
      }),
      (l = (e) => ({
        contaminant: c.contaminantOptions.includes(e.contaminant ?? ``)
          ? e.contaminant
          : c.defaultContaminant,
        stage: Number.isFinite(e.stage)
          ? Math.max(c.minStage, Math.min(c.maxStage, Math.round(e.stage ?? 0)))
          : c.maxStage,
      })),
      (u = (e) =>
        e.key === `water`
          ? { value: e.concentrationPpm * 1e3, unit: `ppb` }
          : { value: e.concentrationPpm, unit: `ppm` }),
      (d = (e) => {
        let t = o[0].concentrationPpm,
          n = o[o.length - 1].concentrationPpm,
          r = Math.log10(n) - Math.log10(t);
        return Math.min(
          100,
          Math.max(0, ((Math.log10(e) - Math.log10(t)) / r) * 100),
        );
      }),
      (f = () =>
        Math.round(o[o.length - 1].concentrationPpm / o[0].concentrationPpm)));
  }))();
}
export {
  u as a,
  a as c,
  d as i,
  i as l,
  o as n,
  p as o,
  f as r,
  l as s,
  c as t,
};
//# sourceMappingURL=model-aae321d23dad.js.map
