import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `C_ARRAY_POINTER_ARITHMETIC`),
      (n = `c-array-pointer-arithmetic-v1`),
      (r = { index: { kind: `integer`, defaultValue: 3, min: 0, max: 7 } }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (a(),
      (o = i.parameters.index),
      (s = [12, 7, -3, 40, 9, 21, 5, 16]),
      (c = (e) => `0x${e.toString(16).toUpperCase()}`),
      (l = (e) => {
        let t = e.index,
          n =
            typeof t == `number` && Number.isFinite(t)
              ? Math.round(t)
              : o.defaultValue;
        return { index: Math.min(o.max, Math.max(o.min, n)) };
      }),
      (u = (e) => {
        let t = l(e),
          n = s.map((e, n) => {
            let r = 160 + n * 4;
            return {
              address: r,
              addressLabel: c(r),
              index: n,
              isSelected: n === t.index,
              value: e,
            };
          }),
          r = n[t.index] ?? n[0];
        if (!r)
          throw Error(`The fixed C array must contain at least one element.`);
        return {
          baseAddressLabel: c(160),
          byteOffset: t.index * 4,
          cells: n,
          index: t.index,
          selectedAddressLabel: r.addressLabel,
          selectedValue: r.value,
          values: t,
        };
      }));
  }))();
}
export { a, l as i, u as n, i as o, d as r, o as t };
//# sourceMappingURL=model-d82ec1ece7ce.js.map
