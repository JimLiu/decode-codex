import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `BINOMIAL_THEOREM_PASCAL_TRIANGLE`),
      (n = `binomial-theorem-pascal-triangle-v1`),
      (r = `(a+b)^n = \\sum_{k=0}^{n}\\binom{n}{k}a^{n-k}b^k`),
      (i = { n: { kind: `integer`, defaultValue: 5, min: 0, max: 6 } }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (o(),
      (s = { ...a.parameters.n, step: 1 }),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = (e) => {
        let t = Number.isFinite(e.n) ? Number(e.n) : s.defaultValue;
        return { n: c(Math.round(t), s.min, s.max) };
      }),
      (u = (e = s.max) => {
        let t = c(Math.round(e), 0, s.max),
          n = [[1]];
        for (let e = 1; e <= t; e += 1) {
          let t = n[e - 1] ?? [1];
          n.push(
            Array.from(
              { length: e + 1 },
              (e, n) => (t[n - 1] ?? 0) + (t[n] ?? 0),
            ),
          );
        }
        return n;
      }),
      (d = (e) => {
        let t = l({ n: e }).n;
        return (u(t)[t] ?? [1]).map((e, n) => ({
          k: n,
          coefficient: e,
          aPower: t - n,
          bPower: n,
        }));
      }),
      (f = (e, t) => (t === 0 ? `` : t === 1 ? e : `${e}^{${t}}`)),
      (p = ({ coefficient: e, aPower: t, bPower: n }) => {
        let r = `${f(`a`, t)}${f(`b`, n)}`;
        return r ? `${e === 1 ? `` : e}${r}` : String(e);
      }),
      (m = (e) => {
        let t = l({ n: e }).n;
        return `(a+b)^{${t}} = ${d(t).map(p).join(` + `)}`;
      }));
  }))();
}
export {
  p as a,
  o as c,
  u as i,
  a as l,
  d as n,
  h as o,
  m as r,
  l as s,
  s as t,
};
//# sourceMappingURL=model-3791234ec878.js.map
