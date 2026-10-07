import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `RAAS_AND_ADH`),
      (n = `raas-and-adh-v2`),
      (r = {
        initial_condition: {
          kind: `enum`,
          defaultValue: `volume loss`,
          allowedValues: [`normal`, `volume loss`, `increased osmolality`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = i.parameters.initial_condition),
      (s = o.allowedValues),
      (c = {
        min: 0,
        max: s.length - 1,
        step: 1,
        defaultValue: o.defaultValue,
      }),
      (l = { min: 0, max: 3, step: 1, defaultValue: 0 }),
      (u = (e) => Math.max(0, s.indexOf(e))),
      (d = (e) =>
        s[Math.min(Math.max(Math.round(e), 0), s.length - 1)] ??
        c.defaultValue),
      (f = (e) => ({
        initial_condition: s.includes(e.initial_condition ?? ``)
          ? e.initial_condition
          : c.defaultValue,
        stage: Number.isFinite(e.stage)
          ? Math.min(Math.max(Math.round(e.stage ?? l.defaultValue), 0), 3)
          : l.defaultValue,
      })),
      (p = (e) => {
        let t = f(e),
          n = t.initial_condition === `volume loss`,
          r = t.initial_condition === `increased osmolality`,
          i = n && t.stage >= 1,
          a = t.stage >= 2,
          o = t.stage >= 3;
        return {
          ...t,
          volumeLoss: n,
          osmotic: r,
          cascade: i,
          constriction: i && a,
          aldosterone: i && a,
          adh: (n || r) && a,
          pressure: n && o,
          volume: n && o,
          waterBalance: r && o,
          feedback: (n || r) && o,
        };
      }));
  }))();
}
export {
  u as a,
  a as c,
  d as i,
  i as l,
  l as n,
  m as o,
  p as r,
  f as s,
  c as t,
};
//# sourceMappingURL=model-f92e3f01a456.js.map
