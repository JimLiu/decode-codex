import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `GPCR_SIGNALING`),
      (n = `gpcr-signaling-v1`),
      (r = {
        pathway: {
          kind: `enum`,
          defaultValue: `Gs`,
          allowedValues: [`Gs`, `Gi`, `Gq`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = i.parameters.pathway.allowedValues),
      (s = {
        min: 0,
        max: o.length - 1,
        step: 1,
        defaultValue: i.parameters.pathway.defaultValue,
      }),
      (c = { min: 0, max: 3, step: 1, defaultValue: 2 }),
      (l = (e) => ({
        pathway: o.includes(e.pathway ?? ``) ? e.pathway : s.defaultValue,
        stage:
          typeof e.stage == `number` && Number.isFinite(e.stage)
            ? Math.min(c.max, Math.max(0, Math.round(e.stage)))
            : c.defaultValue,
      })),
      (u = (e) =>
        o[Math.min(s.max, Math.max(0, Math.round(e)))] ?? s.defaultValue),
      (d = (e) => Math.max(0, o.indexOf(e))),
      (f = (e) => {
        let t = l(e),
          n = t.pathway === `Gq`,
          r = t.pathway === `Gi`;
        return {
          ...t,
          ligandBound: t.stage !== 0,
          exchanged: t.stage === 1 || t.stage === 2,
          separated: t.stage === 2,
          signaling: t.stage === 2,
          resetting: t.stage === 3,
          effector: n ? `plc-beta` : `adenylyl-cyclase`,
          outcome: n ? `ip3-and-dag` : r ? `camp-decreases` : `camp-increases`,
        };
      }));
  }))();
}
export {
  u as a,
  a as c,
  p as i,
  i as l,
  c as n,
  d as o,
  f as r,
  l as s,
  s as t,
};
//# sourceMappingURL=model-e7c8cc43e8df.js.map
