import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = [`revenue`, `expense`]),
      (n = [`samePeriod`, `followingPeriod`]),
      (r = { transactionKind: `revenue`, cashTiming: `followingPeriod` }),
      (i = (e) => typeof e == `string` && t.some((t) => t === e)),
      (a = (e) => typeof e == `string` && n.some((t) => t === e)),
      (o = (e) => ({
        transactionKind: i(e.transactionKind)
          ? e.transactionKind
          : r.transactionKind,
        cashTiming: a(e.cashTiming) ? e.cashTiming : r.cashTiming,
      })),
      (s = (e) => {
        let t = o(e),
          n = t.transactionKind === `revenue` ? 1200 : 600;
        return {
          values: t,
          amount: n,
          cashBasis: t.cashTiming === `samePeriod` ? [n, 0] : [0, n],
          accrualBasis: [n, 0],
        };
      }));
  }))();
}
export { o as i, s as n, c as r, r as t };
//# sourceMappingURL=model-f1935756f5ec.js.map
