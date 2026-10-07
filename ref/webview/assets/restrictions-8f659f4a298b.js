import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C as t,
  S as n,
  a as r,
  m as i,
  u as a,
  x as o,
} from "./equation-bfe7e0998958.js";
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      o(),
      (s = (e) =>
        e
          .replace(/\\(?:leqslant|leq?)(?![a-zA-Z])\s*/g, `<=`)
          .replace(/\\(?:geqslant|geq?)(?![a-zA-Z])\s*/g, `>=`)
          .replace(/\\lt(?![a-zA-Z])\s*/g, `<`)
          .replace(/\\gt(?![a-zA-Z])\s*/g, `>`)
          .replaceAll(`≤`, `<=`)
          .replaceAll(`≥`, `>=`)),
      (c = (e) => {
        let t = i(e);
        if (!t || t.identifiers.length > 0) return null;
        let n = r({ constants: {}, tokens: t.tokens, x: 0 });
        return Number.isFinite(n) ? n : null;
      }),
      (l = (e) => {
        let t = s(e)
          .split(/(<=|>=|<|>)/)
          .map((e) => e.trim());
        if ((t.length !== 3 && t.length !== 5) || t.some((e) => !e))
          return null;
        let n = t.findIndex((e, t) => t % 2 == 0 && (e === `x` || e === `y`));
        if (n < 0 || (t.length === 5 && (n !== 2 || t[1][0] !== t[3][0])))
          return null;
        let r = t[n],
          i = [];
        for (let e = 0; e < t.length; e += 2) {
          if (e === n) continue;
          let a = c(t[e]);
          if (a == null) return null;
          let o = e > n,
            s = t[o ? e - 1 : e + 1];
          i.push({
            axis: r,
            inclusive: s.endsWith(`=`),
            minimum: o ? s.startsWith(`>`) : s.startsWith(`<`),
            value: a,
          });
        }
        return i;
      }),
      (u = (e) => {
        let t = 0;
        for (let n = e.length - 1; n >= 0; --n)
          if ((e[n] === `}` && (t += 1), e[n] === `{` && --t, t === 0))
            return n;
        return null;
      }),
      (d = (e) => {
        let r = n(e).trim();
        if (!r.endsWith(`}`)) return { content: r, restrictions: [] };
        let i = u(r);
        if (i == null) return null;
        let a = r.slice(i + 1, -1);
        if (!/[<>]/.test(s(a))) return { content: r, restrictions: [] };
        let o = t(a);
        if (!o || i === 0) return null;
        let c = o.map(l);
        return c.every((e) => e != null)
          ? { content: r.slice(0, i).trim(), restrictions: c.flat() }
          : null;
      }),
      (f = (e, t) =>
        e.every(({ axis: e, inclusive: n, minimum: r, value: i }) => {
          let a = t[e];
          return r ? (n ? a >= i : a > i) : n ? a <= i : a < i;
        })),
      (p = (e, t) => {
        let n = -1 / 0,
          r = 1 / 0,
          i = !0,
          a = !0;
        for (let o of e) {
          if (o.axis !== t) continue;
          let { inclusive: e, minimum: s, value: c } = o;
          s && (c > n || (c === n && !e))
            ? ((n = c), (i = e))
            : !s && (c < r || (c === r && !e)) && ((r = c), (a = e));
        }
        return Number.isFinite(n) &&
          Number.isFinite(r) &&
          n <= r &&
          (n !== r || (i && a))
          ? { max: r, maxInclusive: a, min: n, minInclusive: i }
          : null;
      }),
      (m = (e) =>
        e.map(({ axis: e, inclusive: t, value: n }) => ({
          axis: e,
          inclusive: t,
          value: n,
        }))));
  }))();
}
export { d as a, h as i, m as n, p as r, f as t };
//# sourceMappingURL=restrictions-8f659f4a298b.js.map
