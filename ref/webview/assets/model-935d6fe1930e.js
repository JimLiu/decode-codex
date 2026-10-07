import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SAMPLING_DISTRIBUTION`),
      (n = `sampling-distribution-v1`),
      (r = {
        population_shape: {
          kind: `enum`,
          defaultValue: `normal`,
          allowedValues: [`normal`, `right-skewed`],
        },
        population_mean: {
          kind: `number`,
          defaultValue: 50,
          min: -1e4,
          max: 1e4,
        },
        population_standard_deviation: {
          kind: `number`,
          defaultValue: 12,
          min: 0.1,
          max: 1e3,
        },
        sample_size: { kind: `integer`, defaultValue: 10, min: 2, max: 100 },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (a(),
      (o = [`normal`, `right-skewed`]),
      (s = i.parameters),
      (c = -3.5),
      (l = 5.5),
      (u = 320),
      (d = (e) => o.find((t) => t === e) ?? o[0]),
      (f = (e, t, n) => Math.min(n, Math.max(t, e))),
      (p = (e, t) =>
        Number.isFinite(e)
          ? f(e ?? t.defaultValue, t.min, t.max)
          : t.defaultValue),
      (m = (e) =>
        Number.isFinite(e)
          ? Math.min(2 ** 53 - 1, Math.max(0, Math.round(e ?? 0)))
          : 0),
      (h = (e) => Array.from({ length: 96 }, (t, n) => m(e?.[n]))),
      (g = (e) => {
        let t = d(e.population_shape ?? s.population_shape.defaultValue),
          n = p(e.population_mean, s.population_mean),
          r = p(
            e.population_standard_deviation,
            s.population_standard_deviation,
          ),
          i = Math.round(p(e.sample_size, s.sample_size));
        return {
          population_shape: t,
          population_mean: n,
          population_standard_deviation: r,
          sample_size: i,
          histogramCounts: h(
            Array.isArray(e.histogramCounts) ? e.histogramCounts : void 0,
          ),
          latestSample: Array.isArray(e.latestSample)
            ? e.latestSample.filter(Number.isFinite).slice(0, i)
            : [],
        };
      }),
      (_ = (e) => {
        let t = g(e),
          n =
            t.latestSample.length > 0
              ? t.latestSample.reduce((e, t) => e + t, 0) /
                t.latestSample.length
              : null;
        return {
          ...t,
          latestMean: n,
          repetitions: t.histogramCounts.reduce((e, t) => e + t, 0),
          standardError:
            t.population_standard_deviation / Math.sqrt(t.sample_size),
        };
      }),
      (v = (e) => f(e(), 2 ** -52, 1 - 2 ** -52)),
      (y = (e, t, n) => {
        let r = (((e - t) / n - c) / 9) * 96;
        return Math.max(0, Math.min(95, Math.floor(r)));
      }),
      (b = (e) => {
        let t = [
            0.9999999999998099, 676.5203681218851, -1259.1392167224028,
            771.3234287776531, -176.6150291621406, 12.507343278686905,
            -0.13857109526572012, 9984369578019572e-21, 1.5056327351493116e-7,
          ],
          n = e - 1,
          r = t[0] ?? 1;
        for (let e = 1; e < t.length; e += 1) r += (t[e] ?? 0) / (n + e);
        let i = n + 7.5;
        return (
          0.5 * Math.log(2 * Math.PI) +
          (n + 0.5) * Math.log(i) -
          i +
          Math.log(r)
        );
      }),
      (x = (e, t) =>
        e === `normal`
          ? Math.exp(-0.5 * t * t)
          : t < -1
            ? 0
            : Math.exp(-(t + 1))),
      (S = (e, t, n) => {
        if (e === `normal`) return Math.exp(-0.5 * n * t * t);
        let r = t + 1;
        return r <= 0
          ? 0
          : Math.exp(n * Math.log(n) + (n - 1) * Math.log(r) - n * r - b(n));
      }),
      (C = ({
        density: e,
        populationMean: t,
        populationStandardDeviation: n,
        baseline: r,
        height: i,
      }) => {
        let a = Array.from({ length: 321 }, (t, n) => {
            let r = c + (n / u) * 9;
            return { standardizedValue: r, density: e(r) };
          }),
          o = Math.max(...a.map((e) => e.density), 2 ** -52);
        return a.map((e) => ({
          x: t + e.standardizedValue * n,
          y: r + (e.density / o) * i,
        }));
      }),
      (w = (e, t, n, r) => {
        if (e === `right-skewed`) return t + n * (-Math.log(1 - v(r)) - 1);
        let i = v(r),
          a = v(r);
        return t + n * Math.sqrt(-2 * Math.log(i)) * Math.cos(2 * Math.PI * a);
      }),
      (T = (e, t, n) => {
        let r = g(e),
          i = [...r.histogramCounts],
          a = [...r.latestSample];
        for (let e = 0; e < Math.max(0, Math.floor(t)); e += 1) {
          a = Array.from({ length: r.sample_size }, () =>
            w(
              r.population_shape,
              r.population_mean,
              r.population_standard_deviation,
              n,
            ),
          );
          let e = a.reduce((e, t) => e + t, 0) / a.length,
            t = y(e, r.population_mean, r.population_standard_deviation);
          i[t] = Math.min(2 ** 53 - 1, (i[t] ?? 0) + 1);
        }
        return { ...r, histogramCounts: i, latestSample: a };
      }),
      (E = (e) => ({
        ...g(e),
        histogramCounts: Array.from({ length: 96 }, () => 0),
        latestSample: [],
      })));
  }))();
}
export {
  C as a,
  d as c,
  a as d,
  i as f,
  _ as i,
  x as l,
  c as n,
  D as o,
  T as r,
  E as s,
  l as t,
  S as u,
};
//# sourceMappingURL=model-935d6fe1930e.js.map
