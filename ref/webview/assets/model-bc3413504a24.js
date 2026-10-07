import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ONE_SAMPLE_T_TEST`),
      (n = `one-sample-t-test-v1`),
      (r = `t = \\frac{\\bar{x}-\\mu_0}{s/\\sqrt{n}}`),
      (i = {
        hypothesized_mean: {
          kind: `number`,
          defaultValue: 50,
          min: 0,
          max: 100,
        },
        sample_mean: { kind: `number`, defaultValue: 54, min: 0, max: 100 },
        sample_standard_deviation: {
          kind: `number`,
          defaultValue: 10,
          min: 0.1,
          max: 100,
        },
        sample_size: { kind: `integer`, defaultValue: 16, min: 3, max: 100 },
        alternative: {
          kind: `enum`,
          defaultValue: `two-sided`,
          allowedValues: [`two-sided`, `greater`, `less`],
        },
        significance_level: {
          kind: `number`,
          defaultValue: 0.05,
          min: 0.001,
          max: 0.2,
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
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (o(),
      (s = a.parameters),
      (c = {
        defaultValue: s.sample_mean.defaultValue,
        min: s.sample_mean.min,
        max: s.sample_mean.max,
        step: 1,
      }),
      (l = {
        defaultValue: s.sample_size.defaultValue,
        min: s.sample_size.min,
        max: s.sample_size.max,
        step: 1,
      }),
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e, t) =>
        u(
          Number.isFinite(e) ? (e ?? t.defaultValue) : t.defaultValue,
          t.min,
          t.max,
        )),
      (f = (e) =>
        e === `two-sided` || e === `greater` || e === `less` ? e : `two-sided`),
      (p = (e) => ({
        hypothesized_mean: d(e.hypothesized_mean, s.hypothesized_mean),
        sample_mean: d(e.sample_mean, s.sample_mean),
        sample_standard_deviation: d(
          e.sample_standard_deviation,
          s.sample_standard_deviation,
        ),
        sample_size: Math.round(d(e.sample_size, s.sample_size)),
        alternative: f(e.alternative ?? s.alternative.defaultValue),
        significance_level: d(e.significance_level, s.significance_level),
      })),
      (m = (e) => {
        let t = [
            676.5203681218851, -1259.1392167224028, 771.3234287776531,
            -176.6150291621406, 12.507343278686905, -0.13857109526572012,
            9984369578019572e-21, 1.5056327351493116e-7,
          ],
          n = 0.9999999999998099,
          r = e - 1;
        t.forEach((e, t) => {
          n += e / (r + t + 1);
        });
        let i = r + t.length - 0.5;
        return (
          0.5 * Math.log(2 * Math.PI) +
          (r + 0.5) * Math.log(i) -
          i +
          Math.log(n)
        );
      }),
      (h = (e, t, n) => {
        let r = 1e-30,
          i = 1,
          a = 1 - ((t + n) * e) / (t + 1);
        ((a = Math.abs(a) < r ? r : a), (a = 1 / a));
        let o = a;
        for (let s = 1; s <= 150; s += 1) {
          let c = 2 * s,
            l = (s * (n - s) * e) / ((t + c - 1) * (t + c));
          ((a = 1 + l * a),
            (a = Math.abs(a) < r ? r : a),
            (i = 1 + l / i),
            (i = Math.abs(i) < r ? r : i),
            (a = 1 / a),
            (o *= a * i),
            (l = -((t + s) * (t + n + s) * e) / ((t + c) * (t + c + 1))),
            (a = 1 + l * a),
            (a = Math.abs(a) < r ? r : a),
            (i = 1 + l / i),
            (i = Math.abs(i) < r ? r : i),
            (a = 1 / a));
          let u = a * i;
          if (((o *= u), Math.abs(u - 1) < 1e-12)) break;
        }
        return o;
      }),
      (g = (e, t, n) => {
        if (e <= 0) return 0;
        if (e >= 1) return 1;
        let r = Math.exp(
          m(t + n) - m(t) - m(n) + t * Math.log(e) + n * Math.log1p(-e),
        );
        return e < (t + 1) / (t + n + 2)
          ? (r * h(e, t, n)) / t
          : 1 - (r * h(1 - e, n, t)) / n;
      }),
      (_ = (e, t) => {
        if (e === 0) return 0.5;
        let n = v(Math.abs(e), t);
        return e < 0 ? n : 1 - n;
      }),
      (v = (e, t) => 0.5 * g(t / (t + e * e), t / 2, 0.5)),
      (y = (e, t) => {
        let n = -80,
          r = 80;
        for (let i = 0; i < 100; i += 1) {
          let i = (n + r) / 2;
          _(i, t) < e ? (n = i) : (r = i);
        }
        return (n + r) / 2;
      }),
      (b = (e, t) => (1 + (e * e) / t) ** (-(t + 1) / 2)),
      (x = (e) => {
        let t = p(e),
          n = t.sample_size - 1,
          r = t.sample_standard_deviation / Math.sqrt(t.sample_size),
          i = (t.sample_mean - t.hypothesized_mean) / r,
          a = v(Math.abs(i), n),
          o =
            t.alternative === `greater`
              ? i >= 0
                ? a
                : 1 - a
              : t.alternative === `less`
                ? i <= 0
                  ? a
                  : 1 - a
                : 2 * a,
          s =
            t.alternative === `two-sided`
              ? 1 - t.significance_level / 2
              : 1 - t.significance_level,
          c = y(s, n);
        return {
          values: t,
          degreesOfFreedom: n,
          standardError: r,
          tStatistic: i,
          pValue: u(o, 0, 1),
          criticalMagnitude: c,
          reject: o <= t.significance_level,
        };
      }));
  }))();
}
export { p as a, a as c, S as i, l as n, b as o, x as r, o as s, c as t };
//# sourceMappingURL=model-bc3413504a24.js.map
