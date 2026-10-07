import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  a as t,
  r as n,
  t as r,
} from "./production-possibilities-ac07e1edadc7.js";
var i, a, o, s;
function c() {
  return (c = e(() => {
    ((i = `PPC_OPPORTUNITY_COST`),
      (a = `ppc-opportunity-cost-v1`),
      (o = {
        extraWheat: { kind: `number`, defaultValue: 5, min: 0.5, max: 6 },
      }),
      (s = { type: i, version: 3, thumbnailAssetKey: a, parameters: o }));
  }))();
}
var l, u, d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      (l = {
        defaultValue: s.parameters.extraWheat.defaultValue,
        min: s.parameters.extraWheat.min,
        max: s.parameters.extraWheat.max,
        step: 0.1,
      }),
      (u = { x: 3, y: n(3), label: `A` }),
      (d = r),
      (f = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(l.max, Math.max(l.min, e))
          : l.defaultValue),
      (p = (e) => {
        let t = f(e.extraWheat),
          r = { x: u.x + t, y: n(u.x + t), label: `B` },
          i = r.x - u.x,
          a = u.y - r.y;
        return {
          extraGood1: t,
          start: u,
          end: r,
          gained: i,
          forgone: a,
          opportunityCostPerUnit: a / i,
        };
      }));
  }))();
}
export { f as a, m as i, d as n, c as o, p as r, s, l as t };
//# sourceMappingURL=model-7f6fce9d5547.js.map
