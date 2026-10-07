import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FLOWER_POLLINATION`),
      (n = `flower-pollination-v3`),
      (r = {
        pollination_type: {
          kind: `enum`,
          defaultValue: `cross-pollination`,
          allowedValues: [`self-pollination`, `cross-pollination`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = i.parameters.pollination_type),
      (s = o.allowedValues),
      (c = {
        min: 0,
        max: s.length - 1,
        step: 1,
        defaultValue: o.defaultValue,
      }),
      (l = { min: 0, max: 3, step: 1, defaultValue: 0 }),
      (u = (e) => ({
        pollination_type: s.includes(e.pollination_type ?? ``)
          ? e.pollination_type
          : c.defaultValue,
        stage: Number.isFinite(e.stage)
          ? Math.min(l.max, Math.max(l.min, Math.round(e.stage)))
          : l.defaultValue,
      })),
      (d = (e) => Math.max(0, s.indexOf(e))),
      (f = (e) =>
        s[Math.min(Math.max(Math.round(e), 0), s.length - 1)] ??
        c.defaultValue),
      (p = (e) => ({
        pollenOnAnther: e <= 1,
        pollenOnPollinator: e === 1,
        pollenOnStigma: e >= 2,
        pollenTube: e === 3,
      })));
  }))();
}
export {
  d as a,
  a as c,
  f as i,
  i as l,
  l as n,
  m as o,
  p as r,
  u as s,
  c as t,
};
//# sourceMappingURL=model-eed880ff8885.js.map
