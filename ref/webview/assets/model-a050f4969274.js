import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `LANDSLIDE_RISK_AND_MOVEMENT_TYPES`),
      (n = `landslide-risk-and-movement-types-v2`),
      (r = {
        initial_movement_type: {
          kind: `enum`,
          defaultValue: `fall`,
          allowedValues: [
            `fall`,
            `topple`,
            `rotational slide`,
            `translational slide`,
            `spread`,
            `flow`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      (o = (e) =>
        e === `fall` ||
        e === `topple` ||
        e === `rotational slide` ||
        e === `translational slide` ||
        e === `spread` ||
        e === `flow`),
      (s = i.parameters.initial_movement_type.allowedValues.filter(o)),
      (c = [
        `stable conditions`,
        `saturated ground`,
        `undercut or excavated toe`,
        `strong shaking`,
      ]),
      (l = (e) => typeof e == `string` && c.some((t) => t === e)),
      (u =
        s.find((e) => e === i.parameters.initial_movement_type.defaultValue) ??
        `fall`),
      (d = {
        fall: 476,
        topple: 442,
        "rotational slide": 494,
        "translational slide": 526,
        spread: 548,
        flow: 570,
      }),
      (f = {
        "stable conditions": 0,
        "saturated ground": 22,
        "undercut or excavated toe": 28,
        "strong shaking": 38,
      }),
      (p = (e) => ({
        initial_movement_type: o(e.initial_movement_type)
          ? e.initial_movement_type
          : u,
        slope_condition: l(e.slope_condition)
          ? e.slope_condition
          : `stable conditions`,
      })),
      (m = (e) => s.findIndex((t) => t === e)),
      (h = (e) => c.findIndex((t) => t === e)),
      (g = (e) => s[Math.max(0, Math.min(s.length - 1, Math.round(e)))] ?? u),
      (_ = (e) =>
        c[Math.max(0, Math.min(c.length - 1, Math.round(e)))] ??
        `stable conditions`),
      (v = (e) => {
        let t = p(e),
          n = t.initial_movement_type,
          r = t.slope_condition,
          i = Math.min(614, d[n] + f[r]);
        return {
          movement: n,
          condition: r,
          runoutEndX: i,
          assetExposed: n === `spread` || i >= 562,
          destabilized: r !== `stable conditions`,
        };
      }));
  }))();
}
export {
  _ as a,
  g as c,
  i as d,
  v as i,
  m as l,
  u as n,
  h as o,
  s as r,
  y as s,
  c as t,
  a as u,
};
//# sourceMappingURL=model-a050f4969274.js.map
