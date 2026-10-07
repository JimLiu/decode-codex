import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((t = [`RR`, `Rr`, `rr`]),
      (n = [`RR`, `Rr`, `rr`]),
      [...t, ...n],
      (r = { parentOne: `Rr`, parentTwo: `Rr` }),
      (i = /\b([A-Za-z]{2})\b/g),
      (a = (e, t) => {
        let n = e.toLowerCase(),
          r = t.toLowerCase();
        return n === r
          ? e === t
            ? 0
            : e === e.toUpperCase()
              ? -1
              : 1
          : n.localeCompare(r);
      }),
      (o = (e, t) => {
        let n = Math.max(e.length, t.length);
        for (let r = 0; r < n; r += 1) {
          let n = e[r],
            i = t[r];
          if (!n || !i) return e.length - t.length;
          let o = a(n, i);
          if (o !== 0) return o;
        }
        return 0;
      }),
      (s = (e) => {
        let t = e?.trim();
        if (!t || t.length !== 2) return null;
        let [n, r] = [...t];
        if (!/[A-Za-z]/.test(n) || !/[A-Za-z]/.test(r)) return null;
        let i = n.toLowerCase();
        return i !== r.toLowerCase() || i !== `r`
          ? null
          : n === n.toUpperCase() && r === r.toUpperCase()
            ? `${i.toUpperCase()}${i.toUpperCase()}`
            : n === n.toLowerCase() && r === r.toLowerCase()
              ? `${i}${i}`
              : `${i.toUpperCase()}${i}`;
      }),
      (c = (e) => ({ parentOne: l(e.parentOne), parentTwo: u(e.parentTwo) })),
      (l = (e) => {
        let n = s(e);
        return n && t.includes(n) ? n : r.parentOne;
      }),
      (u = (e) => {
        let t = s(e);
        return t && n.includes(t) ? t : r.parentTwo;
      }),
      (d = (e) => {
        let t = [];
        for (let n of e.matchAll(i)) {
          let e = s(n[1]);
          if (e && (t.push(e), t.length === 2)) break;
        }
        return c({ parentOne: t[0], parentTwo: t[1] });
      }),
      (f = (e) => {
        let t = c(e);
        return `${t.parentOne} x ${t.parentTwo}`;
      }),
      (p = (e) => [e[0], e[1]]),
      (m = (e, t) => [e, t].sort(a).join(``)),
      (h = (e) => {
        let t = c(e),
          n = p(t.parentOne),
          r = p(t.parentTwo),
          i = r.flatMap((e) =>
            n.map((t) => ({
              rowGamete: e,
              columnGamete: t,
              genotype: m(e, t),
            })),
          ),
          a = new Map();
        for (let e of i) a.set(e.genotype, (a.get(e.genotype) ?? 0) + 1);
        let s = [...a.entries()]
            .map(([e, t]) => ({
              genotype: e,
              count: t,
              probability: t / i.length,
            }))
            .sort((e, t) => o(e.genotype, t.genotype)),
          l = i.filter((e) => [...e.genotype].some((e) => e === `R`)).length,
          u = i.length - l;
        return {
          parentOneGametes: n,
          parentTwoGametes: r,
          cells: i,
          outcomes: s,
          dominantPhenotypeProbability: l / i.length,
          recessivePhenotypeProbability: u / i.length,
          isMixedGeneCross: !1,
          geneSymbol: `R`,
        };
      }),
      (g = (e) => {
        let t = e * 100;
        return Number.isInteger(t) ? `${t}%` : `${t.toFixed(1)}%`;
      }),
      (_ = (e) => {
        let t = c(e),
          n = h(t),
          r = n.cells.slice(0, 2).map((e) => e.genotype),
          i = n.cells.slice(2, 4).map((e) => e.genotype),
          a = n.outcomes
            .map((e) => `${e.genotype} ${e.count}/4 (${g(e.probability)})`)
            .join(`; `);
        return [
          `Punnett square: ${t.parentOne} x ${t.parentTwo}`,
          `Parent 1: ${t.parentOne}; gametes: ${n.parentOneGametes.join(`, `)}`,
          `Parent 2: ${t.parentTwo}; gametes: ${n.parentTwoGametes.join(`, `)}`,
          `Offspring cells:`,
          r.join(` | `),
          i.join(` | `),
          `Genotype outcomes: ${a}`,
          `Phenotype outcomes: dominant ${g(n.dominantPhenotypeProbability ?? 0)}; recessive ${g(n.recessivePhenotypeProbability ?? 0)}`,
        ].join(`
`);
      }));
  }))();
}
export { _ as a, c, f as i, n, d as o, h as r, v as s, t };
//# sourceMappingURL=model-6241f4281c6f.js.map
