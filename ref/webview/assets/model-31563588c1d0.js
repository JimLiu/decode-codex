import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `HUMAN_BODY_SYSTEMS_MAP`),
      (n = `human-body-systems-map-v2`),
      (r = {
        focus_system: {
          kind: `enum`,
          defaultValue: `respiratory`,
          allowedValues: [
            `integumentary`,
            `skeletal`,
            `muscular`,
            `nervous`,
            `endocrine`,
            `cardiovascular`,
            `lymphatic-immune`,
            `respiratory`,
            `digestive`,
            `urinary-excretory`,
            `reproductive`,
          ],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = [
        `integumentary`,
        `skeletal`,
        `muscular`,
        `nervous`,
        `endocrine`,
        `cardiovascular`,
        `lymphatic-immune`,
        `respiratory`,
        `digestive`,
        `urinary-excretory`,
        `reproductive`,
      ]),
      (s = [
        `oxygen-delivery`,
        `nutrient-delivery`,
        `waste-removal`,
        `movement-response`,
      ]),
      (c = i.parameters.focus_system),
      (l = (e) => typeof e == `string` && o.some((t) => t === e)),
      (u = c.allowedValues.filter(l)),
      (d = l(c.defaultValue) ? c.defaultValue : `respiratory`),
      (f = {
        integumentary: { color: `var(--learning-block-color-orange)` },
        skeletal: {
          color: `color-mix(in srgb, var(--learning-block-color-yellow) 72%, var(--text-primary))`,
        },
        muscular: { color: `var(--learning-block-color-orange)` },
        nervous: {
          color: `color-mix(in srgb, var(--learning-block-color-purple) 72%, var(--text-primary))`,
        },
        endocrine: {
          color: `color-mix(in srgb, var(--learning-block-color-purple) 72%, var(--text-primary))`,
        },
        cardiovascular: { color: `var(--learning-block-color-primary)` },
        "lymphatic-immune": { color: `var(--learning-block-color-green)` },
        respiratory: { color: `var(--learning-block-color-orange)` },
        digestive: {
          color: `color-mix(in srgb, var(--learning-block-color-yellow) 72%, var(--text-primary))`,
        },
        "urinary-excretory": { color: `var(--learning-block-color-green)` },
        reproductive: {
          color: `color-mix(in srgb, var(--learning-block-color-purple) 72%, var(--text-primary))`,
        },
      }),
      (p = {
        "oxygen-delivery": { participants: [`respiratory`, `cardiovascular`] },
        "nutrient-delivery": {
          participants: [`digestive`, `lymphatic-immune`, `cardiovascular`],
        },
        "waste-removal": {
          participants: [
            `cardiovascular`,
            `respiratory`,
            `urinary-excretory`,
            `digestive`,
          ],
        },
        "movement-response": {
          participants: [`nervous`, `muscular`, `skeletal`],
        },
      }),
      (m = (e) => ({
        focus_system: l(e.focus_system) ? e.focus_system : d,
        bodyNeed: s.includes(e.bodyNeed) ? e.bodyNeed : `oxygen-delivery`,
      })),
      (h = (e) => {
        let t = m(e);
        return new Set([t.focus_system, ...p[t.bodyNeed].participants]);
      }));
  }))();
}
export {
  o as a,
  g as c,
  i as d,
  p as i,
  m as l,
  u as n,
  f as o,
  s as r,
  h as s,
  d as t,
  a as u,
};
//# sourceMappingURL=model-31563588c1d0.js.map
