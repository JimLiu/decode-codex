import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, r as n } from "./tokenize-math-block-92dba400da42.js";
import { i as r, n as i, r as a, t as o } from "./x-like-435c693d8722.js";
import {
  a as s,
  c,
  l,
  m as u,
  o as d,
  p as f,
  u as p,
} from "./classify-ada82896e961.js";
var m, h, g, _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (u(),
      t(),
      a(),
      s(),
      (m = /\\begin\{cases\}(?<body>[\s\S]*?)\\end\{cases\}/i),
      (h = /\\begin\{aligned\}(?<body>[\s\S]*?)\\end\{aligned\}/i),
      (g = /\\begin\{array\}\{[^}]*\}(?<body>[\s\S]*?)\\end\{array\}/i),
      (_ = /\\(?:displaystyle|textstyle|scriptstyle|scriptscriptstyle)\b/gi),
      (v =
        /\\left\s*\\\{|\\right\s*\\\}|\\left\s*\\\.|\\right\s*\\\.|\\\{|\\\}/g),
      (y = /[;,]\s*$/),
      (b = /\\text\b|\\(?:le|ge|lt|gt)\b|<=|>=|<|>|\\in\b|\\mid\b/i),
      (x = /^[a-z][a-z0-9_]*\(x\)$/i),
      (S = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/),
      (C =
        /\\\\|\r?\n|\\n(?=\s*(?:y|[a-z][a-z0-9_]*\s*\(\s*x\s*\))\s*=)|\\(?=\s*(?:y|[a-z][a-z0-9_]*\s*\(\s*x\s*\))\s*=)/giu),
      (w = 2),
      (T = (e) => {
        let t = e.match(m);
        if (t?.groups?.body) return t.groups.body;
        let n = e.match(h);
        if (n?.groups?.body) return n.groups.body;
        let r = e.match(g);
        return r?.groups?.body ? r.groups.body : e;
      }),
      (E = (e) => {
        let t = e.replace(_, ``).replace(/&/g, ``).replace(v, ``),
          n = l(t).replace(/\s+/g, ` `).replace(y, ``).trim();
        return !n || b.test(n) || f(n).length !== 1 ? null : n;
      }),
      (D = (e) => {
        let t = f(e);
        if (t.length !== 1) return null;
        let a = t[0],
          s = e.slice(0, a).trim(),
          c = e.slice(a + 1).trim();
        if (!s || !c) return null;
        let l = d(s).toLowerCase();
        if (l !== `y` && !x.test(l)) return null;
        let u = n(`y=${c}`);
        if (!u) return null;
        let p = r(u);
        if (i(p) || p.some((e) => e.type === `identifier` && e.value === `y`))
          return null;
        let m = o(p);
        return m.size === 1
          ? `x-dependent`
          : m.size !== 0 || !S.test(c) || !Number.isFinite(Number(c)) || !n(e)
            ? null
            : `horizontal`;
      }),
      (O = (e) => {
        let t = c(p(e)),
          n = T(t)
            .split(C)
            .map((e) => e.trim())
            .filter(Boolean);
        if (n.length < w) return null;
        let r = [],
          i = !1;
        for (let e of n) {
          let t = E(e);
          if (!t) return null;
          let n = D(t);
          if (!n) return null;
          ((i ||= n === `x-dependent`), r.push(t));
        }
        return r.length >= w && i ? r : null;
      }));
  }))();
}
export { k as n, O as t };
//# sourceMappingURL=system-of-equations-d1ddfd8d6710.js.map
