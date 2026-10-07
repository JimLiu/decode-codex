import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `BANK_CREDIT_MONEY_MULTIPLIER`),
      (n = `bank-credit-money-multiplier-v2`),
      (r = `m = \\frac{1}{r}`),
      (i = {
        initialDepositUsd: {
          kind: `number`,
          defaultValue: 1e3,
          min: 100,
          max: 2e3,
        },
        reserveRatioPercent: {
          kind: `number`,
          defaultValue: 10,
          min: 5,
          max: 50,
        },
      }),
      (a = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (o(),
      (s = a.parameters.initialDepositUsd),
      (c = a.parameters.reserveRatioPercent),
      (l = {
        initialDepositUsd: s.defaultValue,
        reserveRatioPercent: c.defaultValue,
      }),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = (e, t, n, r) =>
        u(typeof e == `number` && Number.isFinite(e) ? e : t, n, r)),
      (f = (e) => ({
        initialDepositUsd: d(e.initialDepositUsd, s.defaultValue, s.min, s.max),
        reserveRatioPercent: d(
          e.reserveRatioPercent,
          c.defaultValue,
          c.min,
          c.max,
        ),
      })),
      (p = (e, t = 4) => {
        let n = f(e),
          r = n.reserveRatioPercent / 100,
          i = 1 - r,
          a = [],
          o = n.initialDepositUsd;
        for (let e = 0; e < t; e += 1) {
          let e = o * r,
            t = o - e;
          (a.push({ deposit: o, loan: t, reserve: e }), (o = t));
        }
        let s = a.reduce((e, t) => e + t.deposit, 0),
          c = 1 / r,
          l = n.initialDepositUsd * c,
          u = l - n.initialDepositUsd;
        return {
          ...n,
          additionalDeposits: u,
          cumulativeDepositsShown: s,
          fullChainDepositLimit: l,
          lendingRate: i,
          nextDeposit: o,
          reserveRate: r,
          rounds: a,
          simpleDepositMultiplier: c,
          visibleProgress: s / l,
        };
      }));
  }))();
}
export { a, o as i, p as n, m as r, l as t };
//# sourceMappingURL=model-deaf0a16998f.js.map
