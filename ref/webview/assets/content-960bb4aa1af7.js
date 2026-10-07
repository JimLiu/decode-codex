import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((t = /\r?\n|;|\\\\(?![a-zA-Z])|\\(?:quad|qquad)(?![a-zA-Z])/),
      (n = new Set([
        `\\frac{dy}{dx}`,
        `\\dfrac{dy}{dx}`,
        `\\tfrac{dy}{dx}`,
        `\\frac{\\mathrm{d}y}{\\mathrm{d}x}`,
        `\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}`,
        `\\tfrac{\\mathrm{d}y}{\\mathrm{d}x}`,
        `dy/dx`,
        `y'`,
        `y^{\\prime}`,
        `y^\\prime`,
      ])),
      (r = (e) => {
        let t = [];
        for (let n = 0; n < e.length; n += 1)
          e[n] === `=` && e[n - 1] !== `\\` && t.push(n);
        return t;
      }),
      (i = (e) =>
        e
          .trim()
          .replace(/^\\\(/, ``)
          .replace(/\\\)$/, ``)
          .replace(/^\$/, ``)
          .replace(/\$$/, ``)
          .replace(/\\(?:,|;|:|!| )/g, ``)
          .replace(/\\(?:left|right)(?![a-zA-Z])/g, ``)
          .replace(/\s+/g, ``)),
      (a = (e) => n.has(i(e))),
      (o = (e) =>
        (e ?? ``)
          .split(t)
          .map((e) => e.trim())
          .filter(Boolean)),
      (s = (e) => {
        let t = r(e);
        if (t.length !== 1) return !1;
        let n = t[0] ?? -1;
        return a(e.slice(0, n));
      }),
      (c = (e) => {
        let t = r(e);
        if (t.length !== 1) return !1;
        let n = t[0] ?? -1,
          a = i(e.slice(0, n));
        return a === `y` || a === `y(x)`;
      }),
      (l = (e) => {
        let t = e?.trim() ?? ``,
          n = o(t),
          r = n.find(s) ?? t;
        return {
          odeContent: r,
          solutionFormula: n.find((e) => e !== r && c(e)) ?? null,
        };
      }),
      (u = ({ content: e }) => l(e).odeContent || null),
      (d = (e) => l(e).solutionFormula));
  }))();
}
export { l as i, u as n, d as r, f as t };
//# sourceMappingURL=content-960bb4aa1af7.js.map
