import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((t = { min: 1, max: 2, step: 1, defaultValue: 1 }),
      (n = { min: 1, max: 2, step: 1, defaultValue: 1 }),
      (r = [
        [2, 1, 3],
        [4, 0, 2],
      ]),
      (i = [
        [5, 2],
        [1, 4],
        [3, 7],
      ]),
      (a = (e, t, n) =>
        Math.min(
          Math.max(
            typeof e == `number` && Number.isFinite(e) ? Math.round(e) : t,
            t,
          ),
          n,
        )),
      (o = (e) => ({
        selectedRow: a(e.selectedRow ?? t.defaultValue, t.min, t.max),
        selectedColumn: a(e.selectedColumn ?? n.defaultValue, n.min, n.max),
      })),
      (s = () =>
        r.map((e) =>
          i[0].map((t, n) => e.reduce((e, t, r) => e + t * i[r][n], 0)),
        )),
      (c = (e) => {
        let t = o(e),
          n = t.selectedRow - 1,
          a = t.selectedColumn - 1,
          c = r[n],
          l = i.map((e) => e[a]),
          u = c.map((e, t) => {
            let n = l[t];
            return { left: e, right: n, product: e * n };
          }),
          d = u.reduce((e, t) => e + t.product, 0);
        return {
          ...t,
          rowIndex: n,
          columnIndex: a,
          selectedRowValues: c,
          selectedColumnValues: l,
          terms: u,
          result: d,
          productMatrix: s(),
        };
      }));
  }))();
}
export { c as a, t as i, i as n, l as o, n as r, o as s, r as t };
//# sourceMappingURL=model-f6e5e84f2aaf.js.map
