import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PRIMES`),
      (n = `primes-v1`),
      (r = {
        number: { kind: `integer`, defaultValue: 100, min: 2, max: 1e3 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (a(),
      (o = i.parameters.number),
      (s = { defaultValue: o.defaultValue, min: o.min, max: o.max }),
      (c = { baseMin: 2, baseMax: 200, step: 1 }),
      (l = 32),
      (u = 24),
      (d = 48),
      (f = 56),
      (p = (e, t, n) => Math.min(Math.max(e, t), n)),
      (m = (e) => {
        let t = typeof e == `number` && Number.isFinite(e) ? e : s.defaultValue;
        return p(Math.round(t), s.min, s.max);
      }),
      (h = (e) => ({ number: m(e.number) })),
      (g = (e) => {
        let t = [],
          n = m(e);
        for (let e = 2; e * e <= n; e += 1)
          for (; n % e === 0; ) (t.push(e), (n /= e));
        return (n > 1 && t.push(n), t);
      }),
      (_ = (e) => e.reduce((e, t) => e * t, 1)),
      (v = (e, t, n, r) => {
        let i = _(e);
        if (e.length === 1)
          return {
            id: r,
            value: i,
            prime: !0,
            depth: t,
            leafStart: n,
            leafEnd: n,
          };
        let a = Math.floor(e.length / 2),
          o = e.slice(0, a),
          s = e.slice(a),
          c = v(o, t + 1, n, `${r}-l`),
          l = v(s, t + 1, n + o.length, `${r}-r`);
        return {
          id: r,
          value: i,
          prime: !1,
          depth: t,
          leafStart: n,
          leafEnd: n + e.length - 1,
          left: c,
          right: l,
        };
      }),
      (y = (e) => {
        let { number: t } = h(e);
        return v(g(t), 0, 0, `root`);
      }),
      (b = (e) => (e.prime ? e.depth : Math.max(b(e.left), b(e.right)))),
      (x = (e) => {
        let t = y(e),
          n = t.leafEnd - t.leafStart + 1,
          r = b(t),
          i = 64 + (n - 1) * d,
          a = 56 + r * f,
          o = [],
          s = [],
          c = (e) => (n === 1 ? i / 2 : l + e * d),
          p = (e) => {
            let t = {
              ...e,
              x: (c(e.leafStart) + c(e.leafEnd)) / 2,
              y: u + e.depth * f,
            };
            o.push(t);
            for (let n of [e.left, e.right])
              if (n) {
                let e = p(n);
                s.push({ from: t, to: e });
              }
            return t;
          };
        return (p(t), { edges: s, height: a, maxDepth: r, nodes: o, width: i });
      }));
  }))();
}
export { x as a, i as c, S as i, c as n, h as o, g as r, a as s, s as t };
//# sourceMappingURL=model-24b2fb9cdc75.js.map
