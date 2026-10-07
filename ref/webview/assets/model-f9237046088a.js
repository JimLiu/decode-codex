import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ZERO_BASED_ARRAY_INDEXING`),
      (n = `zero-based-array-indexing-v1`),
      (r = {
        initial_length: { kind: `integer`, defaultValue: 6, min: 1, max: 8 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = i.parameters.initial_length),
      (s = [42, 7, 19, 3, 58, 12, 31, 6]),
      (c = (e, t, n, r) =>
        Number.isFinite(e) ? Math.max(n, Math.min(r, Math.round(e))) : t),
      (l = (e) => {
        let t = c(e.initial_length, o.defaultValue, o.min, o.max);
        return {
          initial_length: t,
          selected_index: c(e.selected_index, 2, -1, t),
        };
      }),
      (u = (e) => {
        let t = l(e),
          n = t.selected_index >= 0 && t.selected_index < t.initial_length;
        return {
          safeValues: t,
          isValid: n,
          lastValidIndex: t.initial_length - 1,
          selectedColumn:
            t.selected_index < 0
              ? 0
              : t.selected_index >= t.initial_length
                ? t.initial_length + 1
                : t.selected_index + 1,
          selectedValue: n ? s[t.selected_index] : null,
          values: s.slice(0, t.initial_length),
        };
      }),
      (d = { initial_length: o.defaultValue, selected_index: 2 }));
  }))();
}
export { a, f as i, d as n, i as o, u as r, o as t };
//# sourceMappingURL=model-f9237046088a.js.map
