import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SQL_TRANSACTION_COMMIT_ROLLBACK`),
      (n = `sql-transaction-commit-rollback-v1`),
      (r = {
        transfer_amount: {
          kind: `number`,
          defaultValue: 150,
          min: 25,
          max: 500,
          multipleOf: 1,
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (a(),
      (o = i.parameters.transfer_amount),
      (s = [800, 200]),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = () => ({ ending: 0, step: 2, transfer_amount: o.defaultValue })),
      (u = (e) => {
        let t = Number.isFinite(e.transfer_amount)
            ? (e.transfer_amount ?? o.defaultValue)
            : o.defaultValue,
          n = c(Math.round(t / o.multipleOf) * o.multipleOf, o.min, o.max),
          r = Number.isFinite(e.step) ? (e.step ?? 2) : 2,
          i = c(Math.round(r), 0, 3),
          a = +(e.ending === 1),
          l = [s[0] - (i >= 1 ? n : 0), s[1] + (i >= 2 ? n : 0)],
          u = a === 0 ? [s[0] - n, s[1] + n] : s;
        return {
          amount: n,
          current: i === 3 ? u : l,
          ending: a,
          final: u,
          start: s,
          step: i,
          transactionActive: i < 3,
        };
      }));
  }))();
}
export { i as a, a as i, l as n, d as r, u as t };
//# sourceMappingURL=model-b26f29efe99c.js.map
