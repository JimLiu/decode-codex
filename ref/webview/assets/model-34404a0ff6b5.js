import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MEAN_VS_MEDIAN`),
      (n = `mean-vs-median-v1`),
      (r = {
        outlierMode: {
          kind: `enum`,
          defaultValue: `without`,
          allowedValues: [`without`, `with`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (a(),
      (o = { defaultValue: 314, min: 0, max: 1e6 }),
      (s = i.parameters.outlierMode),
      (c = 32),
      (l = 20),
      (u = 99),
      (d = (e, t, n) => Math.min(Math.max(e, t), n)),
      (f = (e) => {
        let t = e >>> 0;
        return () => {
          t += 1831565813;
          let e = t;
          return (
            (e = Math.imul(e ^ (e >>> 15), e | 1)),
            (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
            ((e ^ (e >>> 14)) >>> 0) / 4294967296
          );
        };
      }),
      (p = (e) => e.reduce((e, t) => e + t, 0)),
      (m = (e, t, n) => {
        let r = Array.from({ length: e }, () => 3 + n() * (t - 3));
        return ((r[Math.floor(n() * e)] = t - n() * 3), r);
      }),
      (h = (e, t) => {
        let n = t / p(e),
          r = e.map((e) => e * n),
          i = r.map((e) => Math.max(1, Math.floor(e))),
          a = t - p(i),
          o = r
            .map((e, t) => ({ index: t, remainder: e - Math.floor(e) }))
            .sort((e, t) => t.remainder - e.remainder)
            .map(({ index: e }) => e);
        for (let e = 0; a > 0; e += 1) {
          let t = o[e % o.length];
          if (t === void 0) break;
          ((i[t] = (i[t] ?? 0) + 1), --a);
        }
        return i;
      }),
      (g = (e) => {
        let t = [...e].sort((e, t) => e - t),
          n = Math.floor(t.length / 2),
          r = t.length % 2 == 0 ? (t[n - 1] + t[n]) / 2 : t[n];
        return {
          values: e,
          mean: e.reduce((e, t) => e + t, 0) / e.length,
          median: r,
        };
      }),
      (_ = (e) => {
        let t =
            typeof e.sampleSeed == `number` && Number.isFinite(e.sampleSeed)
              ? Math.round(e.sampleSeed)
              : o.defaultValue,
          n =
            typeof e.outlierMode == `string` &&
            s.allowedValues.includes(e.outlierMode)
              ? e.outlierMode
              : s.defaultValue;
        return { sampleSeed: d(t, o.min, o.max), outlierMode: n };
      }),
      (v = (e) => {
        let t = _({ sampleSeed: e }).sampleSeed,
          n = o.max - o.min + 1,
          r = ((Math.imul(t + 1, 48271) % n) + n) % n,
          i = o.min + r;
        return i === t ? o.min + ((r + 1) % n) : i;
      }),
      (y = (e) => {
        let t = _(e),
          n = f(t.sampleSeed),
          r = c + Math.floor(n() * 17),
          i = l + Math.floor(n() * 9),
          a = m(5, i, n),
          o = m(4, i, n),
          s = Math.floor(Math.min(p(a), p(o))),
          d = h(a, s),
          v = h(o, s),
          y = [...d.map((e) => r - e), r, ...v.map((e) => r + e)],
          b = y.length,
          x = r,
          S = u + Math.floor(n() * 2),
          C = [...y, x],
          w = [...y, S],
          T = g(C),
          E = g(w);
        return {
          current: t.outlierMode === `with` ? E : T,
          withoutOutlier: T,
          withOutlier: E,
          comparisonIndex: b,
        };
      }));
  }))();
}
export { _ as a, b as i, y as n, a as o, v as r, i as s, o as t };
//# sourceMappingURL=model-34404a0ff6b5.js.map
