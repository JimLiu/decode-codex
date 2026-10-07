import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, r as n } from "./tokenize-math-block-92dba400da42.js";
import { a as r, u as i } from "./classify-ada82896e961.js";
import {
  f as a,
  h as o,
  l as s,
  m as c,
  n as l,
  o as u,
  p as d,
  r as f,
  s as p,
  u as m,
} from "./model-f88a2dfbf407.js";
var h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (t(),
      r(),
      a(),
      (h = `\\int_{1}^{3}\\int_{0}^{x} y\\,dy\\,dx`),
      (g = /\\int(?![a-zA-Z])/g),
      (_ = /(?:^|[^a-zA-Z])[A-Z][a-zA-Z]*(?=[^a-zA-Z]|$)/),
      (v =
        /(?:\\(?:mathrm|operatorname|text)\s*\{\s*d\s*\}|d)\s*([xyz])\s*(?:\\(?:mathrm|operatorname|text)\s*\{\s*d\s*\}|d)\s*([xyz])\s*$/),
      (y = (e) => {
        if (!e?.trim() || /[∮∬∭]/.test(e)) return null;
        let t = i(e),
          r = d(e),
          a = [...r.matchAll(g)];
        if (a.length !== 2 || a[0]?.index == null) return null;
        let l = a[0].index,
          u = r.slice(0, l).trim();
        if (u && !/^[a-zA-Z][a-zA-Z0-9_]*(?:\([^)]*\))?\s*=\s*$/.test(u))
          return null;
        let f = l,
          p = [];
        for (let e = 0; e < 2; e += 1) {
          let e = o(r, f);
          if (!e || _.test(e.lower.source) || _.test(e.upper.source))
            return null;
          (p.push(e), (f = e.end));
        }
        let m = r.slice(f).trim(),
          h = m.match(v);
        if (!h || h.index == null) return null;
        let y = h.slice(1);
        if (new Set(y).size !== 2) return null;
        let b = s.find((e) => !y.includes(e));
        if (!b) return null;
        let x = m.slice(0, h.index).trim();
        if (_.test(x)) return null;
        let S = x ? n(`${b}=${x}`) : null,
          C = new Set([...y, `e`, `pi`]);
        if (!S || S.some((e) => e.type === `identifier` && !C.has(e.value)))
          return null;
        let w = [...y].reverse(),
          T = p[0],
          E = p[1],
          D = `${u}\\int_{${T.lower.source}}^{${T.upper.source}}\\int_{${E.lower.source}}^{${E.upper.source}}\\int_{0}^{${x}}1\\,d${b}\\,d${w[1]}\\,d${w[0]}`,
          O = c(D);
        return !O || O.axisOrder[2] !== b
          ? null
          : {
              axisOrder: w,
              differentialOrder: y,
              integrand: x,
              integrandTokens: S,
              prefix: u,
              solid: O,
              solidContent: D,
              source: t,
              surfaceAxis: b,
            };
      }),
      (b = (e, t, n) => {
        let r = e.axisOrder
            .map((r) => {
              let i = e.solid.bounds[r],
                a = t[r],
                o = e.solid.expressions[r];
              return `\\int_{${m(o.lower, i.lower, a.lower, n)}}^{${m(o.upper, i.upper, a.upper, n)}}`;
            })
            .join(``),
          i = e.differentialOrder.map((e) => `\\,d${e}`).join(``);
        return `${e.prefix}${r}${e.integrand}${i}`;
      }),
      (x = (e) => s.filter((t) => t !== e)));
  }))();
}
var C, w, T, E;
function D() {
  return (D = e(() => {
    (u(),
      S(),
      a(),
      (C = y(h)),
      (w = (e) => {
        let t = y(e) ?? C;
        return { ...f(t.solidContent), activeAxis: t.surfaceAxis };
      }),
      (T = (e) => {
        let t = p(e),
          n = c(t.sourceContent);
        return { ...t, activeAxis: n?.axisOrder[2] ?? C.surfaceAxis };
      }),
      (E = (e, t) =>
        l({
          ...T(t),
          sourceContent: e.solidContent,
          activeAxis: e.surfaceAxis,
        })));
  }))();
}
export { b as a, y as c, T as i, w as n, x as o, D as r, S as s, E as t };
//# sourceMappingURL=model-49c5a4b4e4b7.js.map
