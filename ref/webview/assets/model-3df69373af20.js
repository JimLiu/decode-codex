import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MATCHED_PAIRS_DESIGN`),
      (n = `matched-pairs-design-v1`),
      (r = {
        design_variant: {
          kind: `enum`,
          defaultValue: `separate-units`,
          allowedValues: [`separate-units`, `self-paired`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = i.parameters.design_variant),
      (s = (e) => typeof e == `string` && o.allowedValues.some((t) => t === e)),
      (c = s(o.defaultValue) ? o.defaultValue : `separate-units`),
      (l = o.allowedValues.filter(s)),
      (u = [38, 54, 71, 89]),
      (d = [-1, 1, 0, 0]),
      (f = [11, 4, 8, 6]),
      (p = 6),
      (m = [3, 5, 6, 9, 10, 12]),
      (h = (e) => {
        let t =
            e.design_variant === `self-paired`
              ? `self-paired`
              : `separate-units`,
          n = e.matchingQuality === `poor` ? `poor` : `close`,
          r = t === `self-paired` ? `close` : n,
          i = Number.isFinite(e.assignment)
            ? Math.abs(Math.round(e.assignment)) % 16
            : 5,
          a =
            t === `self-paired` && !m.some((e) => e === i)
              ? m[i % m.length]
              : i,
          o = r === `poor` ? f : d,
          s = u.map((e, n) => {
            let r = !((a >> n) & 1),
              i = t === `self-paired` ? 0 : (o[n] ?? 0),
              s = e - i / 2,
              c = e + i / 2,
              l = r ? s : c,
              u = (r ? c : s) + p;
            return {
              baseline: e,
              firstBaseline: s,
              secondBaseline: c,
              firstTreatment: r ? `A` : `B`,
              secondTreatment: r ? `B` : `A`,
              responseA: l,
              responseB: u,
              difference: u - l,
            };
          }),
          c = s.reduce((e, t) => e + t.difference, 0) / s.length,
          l = Math.sqrt(
            s.reduce((e, t) => e + (t.difference - c) ** 2, 0) / s.length,
          );
        return {
          variant: t,
          quality: r,
          assignment: a,
          effect: p,
          lanes: s,
          meanDifference: c,
          spread: l,
        };
      }));
  }))();
}
export { g as a, h as i, c as n, a as o, l as r, i as s, m as t };
//# sourceMappingURL=model-3df69373af20.js.map
