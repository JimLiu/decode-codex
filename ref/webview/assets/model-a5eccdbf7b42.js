import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((t = [
      { index: 0, label: `Corresponding`, outcome: `equal` },
      { index: 1, label: `Alternate interior`, outcome: `equal` },
      { index: 2, label: `Alternate exterior`, outcome: `equal` },
      { index: 3, label: `Same-side interior`, outcome: `supplementary` },
    ]),
      (n = { min: 25, max: 155, step: 1, defaultValue: 62 }),
      (r = { min: 0, max: t.length - 1, step: 1, defaultValue: 0 }),
      (i = (e, t, n) => Math.min(n, Math.max(t, e))),
      (a = (e) => (typeof e == `number` && Number.isFinite(e) ? e : void 0)),
      (o = (e) => {
        let t = typeof e == `number` && Number.isFinite(e) ? e : n.defaultValue;
        return i(Math.round(t / n.step) * n.step, n.min, n.max);
      }),
      (s = (e) => {
        let t =
          typeof e == `number` && Number.isFinite(e)
            ? Math.round(e)
            : r.defaultValue;
        return i(t, r.min, r.max);
      }),
      (c = (e) => ({
        angleDeg: o(e.angleDeg),
        handleX: a(e.handleX),
        handleY: a(e.handleY),
        relationshipIndex: s(e.relationshipIndex),
      })),
      (l = (e) => t[e]),
      (u = (e) => {
        let t = c(e),
          n = l(t.relationshipIndex),
          r = t.angleDeg,
          i = 180 - r;
        if (n.outcome === `supplementary`)
          return {
            ...t,
            relationship: n,
            pair: [i, r],
            equation: `${i}° + ${r}° = 180°`,
          };
        let a = n.index === 0 ? r : i;
        return {
          ...t,
          relationship: n,
          pair: [a, a],
          equation: `${a}° = ${a}°`,
        };
      }));
  }))();
}
export { o as a, u as c, d as i, r as n, s as o, t as r, c as s, n as t };
//# sourceMappingURL=model-a5eccdbf7b42.js.map
