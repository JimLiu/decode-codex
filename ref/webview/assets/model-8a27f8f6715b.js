import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, r as n } from "./tokenize-math-block-92dba400da42.js";
import { a as r, c as i, u as a } from "./classify-ada82896e961.js";
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (t(),
      r(),
      (o = { min: 0, max: 6, step: 1, defaultValue: 3 }),
      (s = (() => {
        let e = [1];
        for (let t = 1; t < 14; t += 1) e.push(t * e[t - 1]);
        return e;
      })()),
      (c = {
        exp: {
          canonicalContent: `e^x`,
          canonicalLatex: `e^x`,
          actualExpression: `e^x`,
          graphDomain: { xDomain: [-2, 2], yDomain: [-1, 8] },
          buildTerm: (e) => ({ sign: 1, power: e, denominator: s[e] ?? 1 }),
        },
        sin: {
          canonicalContent: `\\sin(x)`,
          canonicalLatex: `\\sin(x)`,
          actualExpression: `\\sin(x)`,
          graphDomain: { xDomain: [-3, 3], yDomain: [-2, 2] },
          buildTerm: (e) => {
            let t = 2 * e + 1;
            return {
              sign: e % 2 == 0 ? 1 : -1,
              power: t,
              denominator: s[t] ?? 1,
            };
          },
        },
        cos: {
          canonicalContent: `\\cos(x)`,
          canonicalLatex: `\\cos(x)`,
          actualExpression: `\\cos(x)`,
          graphDomain: { xDomain: [-3, 3], yDomain: [-2, 2] },
          buildTerm: (e) => {
            let t = 2 * e;
            return {
              sign: e % 2 == 0 ? 1 : -1,
              power: t,
              denominator: s[t] ?? 1,
            };
          },
        },
        arctan: {
          canonicalContent: `\\arctan(x)`,
          canonicalLatex: `\\arctan(x)`,
          actualExpression: `\\arctan(x)`,
          graphDomain: { xDomain: [-1.2, 1.2], yDomain: [-1.2, 1.2] },
          buildTerm: (e) => ({
            sign: e % 2 == 0 ? 1 : -1,
            power: 2 * e + 1,
            denominator: 2 * e + 1,
          }),
        },
      }),
      (l = (e, t, n) => Math.min(Math.max(Math.round(e), t), n)),
      (u = (e) => (e === 0 ? `1` : e === 1 ? `x` : `x^${e}`)),
      (d = ({ power: e, denominator: t }) => {
        let n = e === 1 ? `x` : e === 0 ? `1` : `x^{${e}}`;
        return t === 1 ? n : `\\frac{${n}}{${t}}`;
      }),
      (f = ({ power: e, denominator: t }) => {
        let n = u(e);
        return t === 1 ? n : `${n}/${t}`;
      }),
      (p = (e, t) =>
        Array.from({ length: t + 1 }, (t, n) => c[e].buildTerm(n))),
      (m = (e, t) =>
        e.length === 0
          ? `0`
          : e
              .map(
                (e, n) =>
                  `${n === 0 ? (e.sign < 0 ? `-` : ``) : e.sign < 0 ? ` - ` : ` + `}${t(e)}`,
              )
              .join(``)),
      (h = (e, t) => m(p(e, t), d)),
      (g = (e, t) => m(p(e, t), f)),
      (_ = (e) =>
        i(a(e))
          .trim()
          .toLowerCase()
          .replace(/\\(?:left|right)/g, ``)
          .replace(/[{}\s]/g, ``)
          .replace(/\\sin/g, `sin`)
          .replace(/\\cos/g, `cos`)
          .replace(/\\arctan/g, `arctan`)
          .replace(/\\exp/g, `exp`)),
      (v = /\\(?:approx|simeq)(?![a-zA-Z])|≈|=/g),
      (y = /\s*(?:[+-]\s*)?(?:\\(?:cdots|ldots)(?![a-zA-Z])|\.{3}|…)[.,]?\s*$/),
      (b = (e) => {
        let t = _(e).replace(/\\/g, ``);
        return t === `arctan(x)` || t === `tan^-1(x)`
          ? `arctan`
          : t === `sin(x)` || t === `sinx`
            ? `sin`
            : t === `cos(x)` || t === `cosx`
              ? `cos`
              : t === `e^x` || t === `exp(x)`
                ? `exp`
                : null;
      }),
      (x = (e) =>
        e.replace(/(\d+)\s*!/g, (e, t) => {
          let n = Number(t);
          return Number.isInteger(n) && n >= 0 && n < s.length
            ? String(s[n])
            : e;
        })),
      (S = (e, t) =>
        !e || !t || e.length !== t.length
          ? !1
          : e.every(
              (e, n) => e.type === t[n]?.type && e.value === t[n]?.value,
            )),
      (C = (e) => {
        let t = i(a(e));
        v.lastIndex = 0;
        let r = Array.from(t.matchAll(v));
        if (r.length !== 1) return null;
        let s = r[0],
          c = s.index;
        if (c == null) return null;
        let l = b(t.slice(0, c)),
          u = t
            .slice(c + s[0].length)
            .replace(y, ``)
            .trim();
        if (!l || !u) return null;
        let d = n(`y=${x(u)}`);
        for (let e = o.min; e <= o.max; e += 1) {
          let t = n(`y=${g(l, e)}`);
          if (S(d, t)) return { functionKey: l, n: e };
        }
        return null;
      }),
      (w = (e) => {
        let t = _(e);
        return t.includes(`arctan(x)`) || t.includes(`tan^-1(x)`)
          ? `arctan`
          : t.includes(`sin(x)`) || t === `sinx`
            ? `sin`
            : t.includes(`cos(x)`) || t === `cosx`
              ? `cos`
              : (t.includes(`e^x`) || t.includes(`exp(x)`), `exp`);
      }),
      (T = (e, t) => `${c[e].canonicalLatex} \\approx ${h(e, t)}`),
      (E = (e, t) => T(e, t)),
      (D = (e, t) => {
        let n = C(e);
        if (n?.functionKey === t) return n.n;
        let r = _(e);
        for (let e = o.max; e >= o.min; --e) if (r === _(E(t, e))) return e;
        return o.defaultValue;
      }),
      (O = (e) => ({
        functionKey: e.functionKey in c ? e.functionKey : `exp`,
        n: l(e.n ?? o.defaultValue, o.min, o.max),
      })),
      (k = (e) => {
        let t = C(e);
        if (t) return t;
        let n = w(e);
        return { functionKey: n, n: D(e, n) };
      }));
  }))();
}
export {
  E as a,
  _ as c,
  O as d,
  h as i,
  C as l,
  c as n,
  k as o,
  g as r,
  A as s,
  o as t,
  w as u,
};
//# sourceMappingURL=model-8a27f8f6715b.js.map
