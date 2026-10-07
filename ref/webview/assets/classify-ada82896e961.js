import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = (e) => {
      let t = [];
      for (let n = 0; n < e.length; n += 1)
        e[n] === `=` && e[n - 1] !== `\\` && t.push(n);
      return t;
    }),
      (n = (e) => {
        for (let t = 0; t < e.length; t += 1)
          if (e[t] === `_` && e[t - 1] !== `\\`) return !0;
        return !1;
      }),
      (r = /(\\?[a-zA-Z]+)\s*_\s*(\{[^}]+\}|[a-zA-Z0-9]+)/g),
      (i = /^\d+$/),
      (a = (e) => {
        let t = e.trim();
        return t.startsWith(`{`) && t.endsWith(`}`) ? t.slice(1, -1).trim() : t;
      }),
      (o = (e) => (e.startsWith(`\\`) ? e.slice(1) : e)),
      (s = (e) => {
        let t = new Map(),
          s = !1,
          c = Array.from(e.matchAll(r));
        for (let e of c) {
          let n = e[1],
            r = e[2],
            c = o(n).toLowerCase(),
            l = a(r);
          if (c === `log`) continue;
          if (!i.test(l)) {
            s = !0;
            continue;
          }
          let u = `${c}_${l}`;
          t.set(u, l);
        }
        let l = e.replace(r, `$1`);
        return (
          n(l) && (s = !0),
          { hasInvalidSubscript: s, numericSubscripts: t }
        );
      }));
  }))();
}
var l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (c(),
      (l =
        /(?:\\|\/)(?:displaystyle|textstyle|scriptstyle|scriptscriptstyle)\b/gi),
      (u = (e) => e.replace(l, ``)),
      (d = (e) => {
        let t = e.trim(),
          n = t;
        return (
          ((t.startsWith(`\\(`) && t.endsWith(`\\)`)) ||
            (t.startsWith(`\\[`) && t.endsWith(`\\]`))) &&
            (n = t.slice(2, -2).trim()),
          n.startsWith(`$`) && n.endsWith(`$`) && (n = n.slice(1, -1).trim()),
          u(n).trim()
        );
      }),
      (f = (e) => {
        let t = e.trim(),
          n = t.match(/^\\boxed\{(?<inner>.*)\}$/);
        return n?.groups?.inner ? u(n.groups.inner).trim() : u(t).trim();
      }),
      (p = (e) =>
        u(e)
          .replace(/\\(?:,|;|:|!|quad|qquad| )/g, ``)
          .replace(/\\left\s*/g, ``)
          .replace(/\\right\s*/g, ``)),
      (m = (e) =>
        e.replace(/\\(?:text|mathrm|operatorname)\{([^{}]+)\}/g, `$1`)),
      (h = (e) => {
        let t = e.trim();
        for (; t.startsWith(`{`) && t.endsWith(`}`); )
          t = t.slice(1, -1).trim();
        return t;
      }),
      (g = (e) => p(h(e)).replace(/\s+/g, ``)),
      (_ = /\\(?:iint|iiint|oint)(?![a-zA-Z])/),
      (v = /\\(?:begin|end)\s*\{cases\}|\\cases(?![a-zA-Z])/),
      (y = /\\(?:text|begin|end|Rightarrow|to|big|Big|bigg|Bigg)\b/),
      (b = /[a-wyzA-WYZ]\s*\^\s*\{\s*-1\s*\}\s*\(/),
      (x = (e) => v.test(p(e))),
      (S = (e) => y.test(e) || b.test(e) || e.includes(`&`)),
      (C = (e) => _.test(p(e))),
      (w =
        /\s*(?:\\(?:Rightarrow|Longrightarrow|rightarrow|to|implies|leftrightarrow)|=>|->|⇒|→|↔)\s*/g),
      (T = (e) =>
        e
          .trim()
          .replace(/(?:[.,;]|\\\.)+$/g, ``)
          .trim()),
      (E = (e) =>
        e
          .split(w)
          .flatMap((e) => e.split(/\r?\n+/))
          .map((e) => T(e))
          .filter(Boolean)),
      (D = (e) => {
        let n = t(e);
        if (n.length === 0) return [T(e)];
        let r = [],
          i = 0;
        for (let t of n) (r.push(T(e.slice(i, t))), (i = t + 1));
        return (r.push(T(e.slice(i))), r.filter(Boolean));
      }),
      (O = (e) => {
        let t = D(e),
          n = [];
        for (let e = 0; e < t.length - 1; e += 1) {
          let r = t[e],
            i = t[e + 1];
          r && i && n.push({ lhs: r, rhs: i });
        }
        return n;
      }));
  }))();
}
export {
  k as a,
  f as c,
  m as d,
  s as f,
  S as i,
  p as l,
  c as m,
  x as n,
  g as o,
  t as p,
  C as r,
  E as s,
  O as t,
  d as u,
};
//# sourceMappingURL=classify-ada82896e961.js.map
