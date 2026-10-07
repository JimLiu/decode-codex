import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SQL_GROUP_BY`),
      (n = `sql-group-by-v1`),
      (r = {
        groupBy: {
          kind: `enum`,
          defaultValue: `country`,
          allowedValues: [`country`, `age`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = [
        { customerId: 1, name: `Betty`, age: 22, country: `UAE` },
        { customerId: 2, name: `David`, age: 22, country: `UK` },
        { customerId: 3, name: `Maria`, age: 25, country: `UK` },
        { customerId: 4, name: `Robert`, age: 28, country: `USA` },
        { customerId: 5, name: `John`, age: 31, country: `USA` },
      ]),
      (s = i.parameters.groupBy),
      (c = s.allowedValues),
      (l = s.defaultValue),
      (u = (e) => c.some((t) => t === e)),
      (d = (e) => ({ groupBy: u(e.groupBy) ? e.groupBy : l })),
      (f = (e, t) => String(e[t])),
      (p = (e, t) => {
        let n = new Map();
        return (
          e.forEach((e, r) => {
            let i = f(e, t),
              a = n.get(i);
            if (a) {
              ((a.count += 1), a.rowIndexes.push(r));
              return;
            }
            n.set(i, { key: i, count: 1, rowIndexes: [r] });
          }),
          [...n.values()]
        );
      }),
      (m = (e) =>
        `SELECT ${e}, COUNT(*) AS customer_count\nFROM customers\nGROUP BY ${e};`));
  }))();
}
export {
  f as a,
  d as c,
  m as i,
  a as l,
  l as n,
  p as o,
  c as r,
  h as s,
  o as t,
  i as u,
};
//# sourceMappingURL=model-a061927447b9.js.map
