import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MICROBIAL_TOLERANCE_CURVE`),
      (n = `microbial-tolerance-curve-v1`),
      (r = {
        microbial_group: {
          kind: `enum`,
          defaultValue: `mesophile`,
          allowedValues: [
            `psychrophile`,
            `mesophile`,
            `thermophile`,
            `hyperthermophile`,
          ],
        },
        temperature_c: { kind: `number`, defaultValue: 37, min: -10, max: 110 },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = [`psychrophile`, `mesophile`, `thermophile`, `hyperthermophile`]),
      (s = {
        psychrophile: { minimum: -5, optimum: 10, maximum: 20 },
        mesophile: { minimum: 15, optimum: 35, maximum: 45 },
        thermophile: { minimum: 45, optimum: 65, maximum: 80 },
        hyperthermophile: { minimum: 65, optimum: 90, maximum: 105 },
      }),
      (c = i.parameters.temperature_c),
      (l = (e, t, n) => Math.min(Math.max(e, t), n)),
      (u = (e) => typeof e == `string` && o.some((t) => t === e)),
      (d = (e) => {
        let t = i.parameters.microbial_group.defaultValue;
        return {
          microbial_group: u(e.microbial_group)
            ? e.microbial_group
            : u(t)
              ? t
              : o[0],
          temperature_c: Number.isFinite(e.temperature_c)
            ? l(e.temperature_c ?? c.defaultValue, c.min, c.max)
            : c.defaultValue,
        };
      }),
      (f = (e, t) => {
        let { minimum: n, optimum: r, maximum: i } = s[e];
        if (t < n || t > i) return 0;
        let a = 0.02;
        if (t <= r) {
          let e = (t - n) / (r - n);
          return a + 0.98 * Math.sin((Math.PI / 2) * e) ** 1.15;
        }
        let o = (t - r) / (i - r);
        return a + 0.98 * Math.cos((Math.PI / 2) * o) ** 1.2;
      }),
      (p = (e, t = 96) => {
        let { minimum: n, maximum: r } = s[e];
        return Array.from({ length: t + 1 }, (i, a) => {
          let o = n + ((r - n) * a) / t;
          return { x: o, y: f(e, o) };
        });
      }),
      (m = (e) => {
        let t = d(e),
          n = s[t.microbial_group],
          r = {
            psychrophile: f(`psychrophile`, t.temperature_c),
            mesophile: f(`mesophile`, t.temperature_c),
            thermophile: f(`thermophile`, t.temperature_c),
            hyperthermophile: f(`hyperthermophile`, t.temperature_c),
          },
          i = o.reduce((e, t) => (r[t] > (e ? r[e] : 0) ? t : e), void 0),
          a = t.temperature_c,
          c =
            a < n.minimum
              ? `below-minimum`
              : a === n.minimum
                ? `minimum`
                : a > n.maximum
                  ? `above-maximum`
                  : a === n.maximum
                    ? `maximum`
                    : Math.abs(a - n.optimum) < 0.5
                      ? `optimum`
                      : a < n.optimum
                        ? `rising`
                        : `falling`;
        return {
          ...t,
          cardinal: n,
          position: c,
          relativeGrowth: r[t.microbial_group],
          growthByGroup: r,
          bestAdaptedGroup: i,
        };
      }));
  }))();
}
export { h as a, i as c, p as i, c as n, d as o, m as r, a as s, o as t };
//# sourceMappingURL=model-28116a0d525d.js.map
