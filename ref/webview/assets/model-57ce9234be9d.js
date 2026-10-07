import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `RATES_AND_BONDS`),
      (n = `rates-and-bonds-v1`),
      (r = {
        yieldChangePercentagePoints: {
          kind: `number`,
          defaultValue: 0,
          min: -3,
          max: 3,
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = i.parameters.yieldChangePercentagePoints),
      (s = {
        min: o.min,
        max: o.max,
        step: 0.25,
        defaultValue: o.defaultValue,
      }),
      (c = {
        faceValue: 1e3,
        annualCouponRate: 0.04,
        yearsRemaining: 7,
        baselineYield: 0.04,
      }),
      (l = (e, t, n) => Math.min(Math.max(e, t), n)),
      (u = (e) => ({
        yieldChangePercentagePoints: l(
          Number.isFinite(e.yieldChangePercentagePoints)
            ? (e.yieldChangePercentagePoints ?? s.defaultValue)
            : s.defaultValue,
          s.min,
          s.max,
        ),
      })),
      (d = (e) => {
        let t = c.faceValue * c.annualCouponRate,
          n = 0;
        for (let r = 1; r <= c.yearsRemaining; r += 1) n += t / (1 + e) ** r;
        return n + c.faceValue / (1 + e) ** c.yearsRemaining;
      }),
      (f = (e) => {
        let t = u(e),
          n = c.baselineYield + t.yieldChangePercentagePoints / 100,
          r = d(c.baselineYield),
          i = d(n),
          a = i - r;
        return {
          safeValues: t,
          marketYield: n,
          baselinePrice: r,
          bondPrice: i,
          priceChange: a,
          priceChangePercent: (a / r) * 100,
          direction:
            t.yieldChangePercentagePoints > 0
              ? `yieldUp`
              : t.yieldChangePercentagePoints < 0
                ? `yieldDown`
                : `unchanged`,
        };
      }));
  }))();
}
export { a, u as i, f as n, i as o, p as r, s as t };
//# sourceMappingURL=model-57ce9234be9d.js.map
