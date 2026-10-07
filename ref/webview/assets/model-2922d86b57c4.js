import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `DOUBLE_ENTRY_TRANSACTION_EFFECTS`),
      (n = `double-entry-transaction-effects-v1`),
      (r = {
        transaction_type: {
          kind: `enum`,
          defaultValue: `owner investment for cash`,
          allowedValues: [
            `owner investment for cash`,
            `equipment purchase for cash`,
            `supplies purchase on account`,
            `payment of accounts payable`,
          ],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    if (
      (a(),
      (o = 1e4),
      (s = (e) =>
        e === `owner investment for cash` ||
        e === `equipment purchase for cash` ||
        e === `supplies purchase on account` ||
        e === `payment of accounts payable`),
      (c = i.parameters.transaction_type.allowedValues.filter(s)),
      c.length !== i.parameters.transaction_type.allowedValues.length)
    )
      throw Error(`type.json contains an unsupported transaction type.`);
    ((l = () => {
      let e = i.parameters.transaction_type.defaultValue;
      if (!s(e))
        throw Error(`type.json contains an invalid default transaction type.`);
      return e;
    }),
      (u = l()),
      (d = {
        "owner investment for cash": {
          effects: [
            {
              account: `cash`,
              accountType: `asset`,
              direction: `increase`,
              entrySide: `debit`,
              amountUsd: o,
              equationCategory: `assets`,
              equationDeltaUsd: o,
            },
            {
              account: `owners-capital`,
              accountType: `equity`,
              direction: `increase`,
              entrySide: `credit`,
              amountUsd: o,
              equationCategory: `equity`,
              equationDeltaUsd: o,
            },
          ],
        },
        "equipment purchase for cash": {
          effects: [
            {
              account: `equipment`,
              accountType: `asset`,
              direction: `increase`,
              entrySide: `debit`,
              amountUsd: o,
              equationCategory: `assets`,
              equationDeltaUsd: o,
            },
            {
              account: `cash`,
              accountType: `asset`,
              direction: `decrease`,
              entrySide: `credit`,
              amountUsd: o,
              equationCategory: `assets`,
              equationDeltaUsd: -1e4,
            },
          ],
        },
        "supplies purchase on account": {
          effects: [
            {
              account: `supplies`,
              accountType: `asset`,
              direction: `increase`,
              entrySide: `debit`,
              amountUsd: o,
              equationCategory: `assets`,
              equationDeltaUsd: o,
            },
            {
              account: `accounts-payable`,
              accountType: `liability`,
              direction: `increase`,
              entrySide: `credit`,
              amountUsd: o,
              equationCategory: `liabilities`,
              equationDeltaUsd: o,
            },
          ],
        },
        "payment of accounts payable": {
          effects: [
            {
              account: `cash`,
              accountType: `asset`,
              direction: `decrease`,
              entrySide: `credit`,
              amountUsd: o,
              equationCategory: `assets`,
              equationDeltaUsd: -1e4,
            },
            {
              account: `accounts-payable`,
              accountType: `liability`,
              direction: `decrease`,
              entrySide: `debit`,
              amountUsd: o,
              equationCategory: `liabilities`,
              equationDeltaUsd: -1e4,
            },
          ],
        },
      }),
      (f = (e) => ({
        transaction_type: s(e.transaction_type) ? e.transaction_type : u,
      })),
      (p = (e) => e.reduce((e, t) => e + t, 0)),
      (m = (e) => {
        let t = f(e),
          n = d[t.transaction_type],
          r = p(
            n.effects
              .filter((e) => e.entrySide === `debit`)
              .map((e) => e.amountUsd),
          ),
          i = p(
            n.effects
              .filter((e) => e.entrySide === `credit`)
              .map((e) => e.amountUsd),
          ),
          a = { assets: [], liabilities: [], equity: [] };
        for (let e of n.effects) a[e.equationCategory].push(e.equationDeltaUsd);
        let o = {
          assets: p(a.assets),
          liabilities: p(a.liabilities),
          equity: p(a.equity),
        };
        return {
          values: t,
          definition: n,
          debitTotalUsd: r,
          creditTotalUsd: i,
          equationEffects: a,
          equationTotals: o,
          isJournalBalanced: r === i,
          isEquationBalanced: o.assets === o.liabilities + o.equity,
        };
      }));
  }))();
}
export { f as a, h as i, c as n, a as o, m as r, i as s, u as t };
//# sourceMappingURL=model-2922d86b57c4.js.map
