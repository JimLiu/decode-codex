import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SQL_JOIN`),
      (n = `sql-join-v1`),
      (r = {
        joinType: {
          kind: `enum`,
          defaultValue: `inner`,
          allowedValues: [`inner`, `left`, `right`, `full`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = i.parameters.joinType),
      (s = o.allowedValues),
      (c = o.defaultValue),
      (l = { joinType: c }),
      (u = [
        { rowRef: `L1`, customerId: 1, customer: `Ava` },
        { rowRef: `L2`, customerId: 2, customer: `Bo` },
        { rowRef: `L3`, customerId: 4, customer: `Dee` },
      ]),
      (d = [
        { rowRef: `R1`, customerId: 1, level: `Gold` },
        { rowRef: `R2`, customerId: 3, level: `Silver` },
        { rowRef: `R3`, customerId: 4, level: `Bronze` },
      ]),
      (f = (e) => s.some((t) => t === e)),
      (p = (e) => ({ joinType: f(e.joinType) ? e.joinType : c })),
      (m = (e, t, n) =>
        t && n
          ? !0
          : t
            ? e === `left` || e === `full`
            : e === `right` || e === `full`),
      (h = (e, t, n) => {
        let r = new Map(e.map((e) => [e.customerId, e])),
          i = new Map(t.map((e) => [e.customerId, e]));
        return [...new Set([...r.keys(), ...i.keys()])]
          .sort((e, t) => e - t)
          .flatMap((e) => {
            let t = r.get(e),
              a = i.get(e);
            return m(n, t, a)
              ? [
                  {
                    key: e,
                    left: t ?? null,
                    right: a ?? null,
                    kind: t && a ? `matched` : t ? `left-only` : `right-only`,
                  },
                ]
              : [];
          });
      }));
  }))();
}
export {
  s as a,
  p as c,
  d as i,
  a as l,
  c as n,
  g as o,
  u as r,
  h as s,
  l as t,
  i as u,
};
//# sourceMappingURL=model-f4de27b0379a.js.map
