import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `WILCOXON_RANK_SUM`),
      (n = `wilcoxon-rank-sum-v1`),
      (r = {
        initial_pattern: {
          kind: `enum`,
          defaultValue: `intermingled`,
          allowedValues: [
            `intermingled`,
            `group-a-lower`,
            `group-a-higher`,
            `ties`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l;
function u() {
  return (u = e(() => {
    (a(),
      (o = {
        intermingled: { A: [2, 4, 6, 8, 10], B: [1, 3, 5, 7, 9] },
        "group-a-lower": { A: [1, 2, 3, 4, 5], B: [6, 7, 8, 9, 10] },
        "group-a-higher": { A: [6, 7, 8, 9, 10], B: [1, 2, 3, 4, 5] },
        ties: { A: [1, 3, 3, 6, 8], B: [2, 3, 5, 6, 9] },
      }),
      (s = i.parameters.initial_pattern.allowedValues),
      (c = () => ({
        initial_pattern: i.parameters.initial_pattern.defaultValue,
        stage: 3,
      })),
      (l = (e) => {
        let t = s.includes(e.initial_pattern)
            ? e.initial_pattern
            : i.parameters.initial_pattern.defaultValue,
          n = Number.isFinite(e.stage)
            ? Math.min(3, Math.max(0, Math.round(e.stage)))
            : 3,
          r = o[t],
          a = [`A`, `B`]
            .flatMap((e) =>
              r[e].map((t, n) => ({
                id: `${e}${n + 1}`,
                group: e,
                value: t,
                rank: 0,
              })),
            )
            .sort((e, t) => e.value - t.value),
          c = 0;
        for (; c < a.length; ) {
          let e = c + 1;
          for (; e < a.length && a[e]?.value === a[c]?.value; ) e += 1;
          let t = (c + 1 + e) / 2;
          for (let n = c; n < e; n += 1) {
            let e = a[n];
            e && (e.rank = t);
          }
          c = e;
        }
        let l = a.filter((e) => e.group === `A`).map((e) => e.rank),
          u = a.filter((e) => e.group === `B`).map((e) => e.rank),
          d = l.reduce((e, t) => e + t, 0),
          f = u.reduce((e, t) => e + t, 0),
          p = d - (r.A.length * (r.A.length + 1)) / 2,
          m = r.A.length * r.B.length - p;
        return {
          values: { initial_pattern: t, stage: n },
          samples: r,
          pooled: a,
          ranksA: l,
          ranksB: u,
          sumA: d,
          sumB: f,
          uA: p,
          uB: m,
        };
      }));
  }))();
}
export { i as a, a as i, c as n, u as r, l as t };
//# sourceMappingURL=model-65fc78301123.js.map
