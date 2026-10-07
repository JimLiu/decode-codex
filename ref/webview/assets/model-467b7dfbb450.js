import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `TWOS_COMPLEMENT`),
      (n = `twos-complement-v1`),
      (r = {
        bit_width: {
          kind: `enum`,
          defaultValue: `8`,
          allowedValues: [`4`, `8`, `16`],
        },
        initial_value: {
          kind: `integer`,
          defaultValue: -4,
          min: -32768,
          max: 32767,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l;
function u() {
  return (u = e(() => {
    (a(),
      (o = [`4`, `8`, `16`]),
      (s = (e, t) =>
        e.toString(2).padStart(t, `0`).slice(-t).split(``).map(Number)),
      (c = () => ({
        bit_width: i.parameters.bit_width.defaultValue,
        initial_value: i.parameters.initial_value.defaultValue,
        stage: 2,
      })),
      (l = (e) => {
        let t = o.includes(e.bit_width)
            ? e.bit_width
            : i.parameters.bit_width.defaultValue,
          n = Number(t),
          r = -(2 ** (n - 1)),
          a = 2 ** (n - 1) - 1,
          c = Number.isFinite(e.initial_value)
            ? Math.round(e.initial_value)
            : i.parameters.initial_value.defaultValue,
          l = Math.min(a, Math.max(r, c)),
          u = Number.isFinite(e.stage) ? e.stage : 2,
          d = Math.min(2, Math.max(0, Math.round(u))),
          f = l < 0 ? 2 ** n + l : l,
          p = s(f, n),
          m = p.map((e, t) => (t === 0 ? -(2 ** (n - 1)) : 2 ** (n - t - 1))),
          h = l === r,
          g = l < 0 && !h ? s(Math.abs(l), n) : null;
        return {
          width: n,
          value: l,
          stage: d,
          min: r,
          max: a,
          weights: m,
          bits: p,
          magnitudeBits: g,
          invertedBits: g?.map((e) => +(e === 0)) ?? null,
          contributions: p.map((e, t) => e * m[t]),
          isMostNegative: h,
        };
      }));
  }))();
}
export { i as a, a as i, c as n, u as r, l as t };
//# sourceMappingURL=model-467b7dfbb450.js.map
