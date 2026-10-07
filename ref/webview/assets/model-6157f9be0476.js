import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `TWO_DIMENSIONAL_ARRAY_INDEXING`),
      (n = `two-dimensional-array-indexing-v1`),
      (r = {
        rows: { kind: `integer`, defaultValue: 3, min: 2, max: 5 },
        columns: { kind: `integer`, defaultValue: 5, min: 2, max: 6 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      ({ rows: o, columns: s } = i.parameters),
      (c = (e, t, n, r) =>
        Math.min(n, Math.max(t, Number.isFinite(e) ? Math.round(e ?? r) : r))),
      (l = () => ({
        rows: o.defaultValue,
        columns: s.defaultValue,
        rowIndex: 1,
        columnIndex: 2,
      })),
      (u = (e) => {
        let t = c(e.rows, o.min, o.max, o.defaultValue),
          n = c(e.columns, s.min, s.max, s.defaultValue);
        return {
          rows: t,
          columns: n,
          rowIndex: c(e.rowIndex, 0, t - 1, 0),
          columnIndex: c(e.columnIndex, 0, n - 1, 0),
        };
      }),
      (d = (e, t) => (e + 1) * 10 + t + 1),
      (f = (e) => {
        let t = u(e);
        return { ...t, selectedValue: d(t.rowIndex, t.columnIndex) };
      }));
  }))();
}
export { d as a, u as i, f as n, a as o, p as r, i as s, l as t };
//# sourceMappingURL=model-6157f9be0476.js.map
