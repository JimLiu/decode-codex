import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `SCIENTIFIC_NOTATION`),
      (n = `scientific-notation-v1`),
      (r = `a \\times 10^n`),
      (i = {
        coefficient: {
          kind: `number`,
          defaultValue: 2.12,
          min: 1,
          max: 9.99,
          multipleOf: 0.01,
        },
        exponent: { kind: `integer`, defaultValue: 5, min: -9, max: 9 },
      }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (o(),
      (s = a.parameters.coefficient),
      (c = a.parameters.exponent),
      (l = {
        min: s.min,
        max: s.max,
        defaultValue: s.defaultValue,
        maxFractionDigits: 2,
      }),
      (u = { min: c.min, max: c.max, step: 1, defaultValue: c.defaultValue }),
      (d = (e, t, n) => Math.min(Math.max(e, t), n)),
      (f = (e, t) => {
        let n = 10 ** t;
        return Math.round((e + 2 ** -52) * n) / n;
      }),
      (p = (e) => {
        if (!Number.isFinite(e)) return 2;
        let t = f(e ?? l.defaultValue, l.maxFractionDigits);
        for (let e = 0; e <= l.maxFractionDigits; e += 1)
          if (Math.abs(t - f(t, e)) < 1e-9) return e;
        return l.maxFractionDigits;
      }),
      (m = (e) => 10 ** -d(Math.round(e), 0, l.maxFractionDigits)),
      (h = (e) => {
        let t = m(e),
          n = Math.floor((l.max - l.min) / t);
        return f(l.min + n * t, l.maxFractionDigits);
      }),
      (g = (e) => {
        let t = Number.isFinite(e.coefficient)
          ? d(
              f(e.coefficient ?? l.defaultValue, l.maxFractionDigits),
              l.min,
              l.max,
            )
          : l.defaultValue;
        return {
          coefficient: t,
          exponent: Number.isFinite(e.exponent)
            ? d(Math.round(e.exponent ?? u.defaultValue), u.min, u.max)
            : u.defaultValue,
          precision: Number.isFinite(e.precision)
            ? d(
                Math.round(e.precision ?? l.maxFractionDigits),
                0,
                l.maxFractionDigits,
              )
            : p(t),
        };
      }),
      (_ = (e, t) =>
        t <= 0
          ? `0.${`0`.repeat(-t)}${e}`
          : t >= e.length
            ? `${e}${`0`.repeat(t - e.length)}`
            : `${e.slice(0, t)}.${e.slice(t)}`),
      (v = (e, t = e.precision ?? p(e.coefficient)) => {
        let n = g(e),
          r = Number.isFinite(t)
            ? d(Math.round(t), 0, l.maxFractionDigits)
            : n.precision,
          i = d(f(n.coefficient, r), l.min, h(r)),
          a = { ...n, coefficient: i },
          o = i.toFixed(r),
          s = o.indexOf(`.`),
          c = s === -1 ? o.length : s,
          u = o.replace(`.`, ``),
          m = c + n.exponent,
          v = Math.max(0, -m),
          y = Math.max(0, m - u.length),
          b = [...`0`.repeat(v), ...u, ...`0`.repeat(y)];
        return {
          safeValues: a,
          precision: r,
          coefficientText: o,
          expandedText: _(u, m),
          digits: [...u],
          paddedDigits: b,
          sourceDecimalIndex: c + v,
          destinationDecimalIndex: m + v,
          direction:
            a.exponent > 0 ? `right` : a.exponent < 0 ? `left` : `none`,
          places: Math.abs(a.exponent),
        };
      }),
      (y = (e, t = e.precision ?? p(e.coefficient)) => {
        let n = v(e, t);
        return `${n.coefficientText} \\times 10^{${n.safeValues.exponent}} = ${n.expandedText}`;
      }));
  }))();
}
export {
  h as a,
  b as c,
  a as d,
  v as i,
  g as l,
  u as n,
  p as o,
  y as r,
  m as s,
  l as t,
  o as u,
};
//# sourceMappingURL=model-d8a30bda1b33.js.map
