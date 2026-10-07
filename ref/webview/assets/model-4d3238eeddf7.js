import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `EVEN_ODD_FUNCTION_SYMMETRY`),
      (n = `even-odd-function-symmetry-v1`),
      (r = {
        symmetryType: {
          kind: `enum`,
          defaultValue: `even`,
          allowedValues: [`even`, `odd`, `neither`],
        },
        x: { kind: `number`, defaultValue: 3, min: 1.25, max: 4.5 },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = { ...i.parameters.x, step: 0.25 }),
      (s = i.parameters.symmetryType.allowedValues.map((e, t) => ({
        value: t,
        symmetryType: e,
      }))),
      (c = {
        even: `y = 0.2x^2 - 2`,
        odd: `y = 0.025x^3 + 0.2x`,
        neither: `y = 0.12(x - 1)^2 - 3`,
      }),
      (l = (e, t, n) => Math.min(Math.max(e, t), n)),
      (u = (e) => l(e, o.min, o.max)),
      (d = (e) => {
        let t = u(e),
          n = o.min + Math.round((t - o.min) / o.step) * o.step;
        return Number(u(n).toFixed(2));
      }),
      (f = (e) => i.parameters.symmetryType.allowedValues.includes(e)),
      (p = (e) => ({
        symmetryType: f(e.symmetryType)
          ? e.symmetryType
          : i.parameters.symmetryType.defaultValue,
        x: u(Number.isFinite(e.x) ? e.x : o.defaultValue),
      })),
      (m = (e, t) =>
        e === `even`
          ? 0.2 * t * t - 2
          : e === `odd`
            ? 0.025 * t * t * t + 0.2 * t
            : 0.12 * (t - 1) * (t - 1) - 3),
      (h = (e) => {
        let t = p(e),
          n = m(t.symmetryType, t.x);
        return {
          point: { x: t.x, y: n },
          evenCandidate: { x: -t.x, y: n },
          oddCandidate: { x: -t.x, y: -n },
          actualOppositeX: { x: -t.x, y: m(t.symmetryType, -t.x) },
        };
      }),
      (g = (e) => s.find((t) => t.symmetryType === e)?.value ?? 0));
  }))();
}
export {
  _ as a,
  a as c,
  g as i,
  i as l,
  s as n,
  p as o,
  h as r,
  d as s,
  c as t,
};
//# sourceMappingURL=model-4d3238eeddf7.js.map
