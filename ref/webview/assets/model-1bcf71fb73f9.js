import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FX_NET_EXPORTS_AD`),
      (n = `fx-net-exports-ad-v1`),
      (r = {
        currency_value: { kind: `number`, defaultValue: 1, min: -2, max: 2 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (a(),
      ({ currency_value: o } = i.parameters),
      (s = { min: o.min, max: o.max, defaultValue: o.defaultValue, step: 1 }),
      (c = (e, t, n) => Math.min(n, Math.max(t, e))),
      (l = (e) =>
        Number.isFinite(e)
          ? c(Math.round(e ?? s.defaultValue), s.min, s.max)
          : s.defaultValue),
      (u = (e) => {
        let t = l(e.currency_value),
          n = t > 0 ? `appreciation` : t < 0 ? `depreciation` : `unchanged`;
        return {
          domesticCurrencyValue: t,
          direction: n,
          magnitude: Math.abs(t),
          fxDemandShift: t * 1.6,
          adShift: -t * 1.5,
          exportsDirection:
            n === `appreciation`
              ? `down`
              : n === `depreciation`
                ? `up`
                : `unchanged`,
          importsDirection:
            n === `appreciation`
              ? `up`
              : n === `depreciation`
                ? `down`
                : `unchanged`,
          netExportsDirection:
            n === `appreciation`
              ? `down`
              : n === `depreciation`
                ? `up`
                : `unchanged`,
          adDirection:
            n === `appreciation`
              ? `left`
              : n === `depreciation`
                ? `right`
                : `unchanged`,
        };
      }));
  }))();
}
export { i as a, a as i, u as n, d as r, s as t };
//# sourceMappingURL=model-1bcf71fb73f9.js.map
