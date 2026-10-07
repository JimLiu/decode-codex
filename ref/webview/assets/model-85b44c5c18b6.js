import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((t = { min: 0, max: 3, step: 1, defaultValue: 0 }),
      (n = { min: 0, max: 2, step: 1, defaultValue: 0 }),
      (r = [`x2`, `x`, `unit`]),
      (i = [
        {
          shortLabel: `4x + 2 - x`,
          terms: [
            { family: `x`, coefficient: 4 },
            { family: `unit`, coefficient: 2 },
            { family: `x`, coefficient: -1 },
          ],
        },
        {
          shortLabel: `3x + 2 - 5x + 4`,
          terms: [
            { family: `x`, coefficient: 3 },
            { family: `unit`, coefficient: 2 },
            { family: `x`, coefficient: -5 },
            { family: `unit`, coefficient: 4 },
          ],
        },
        {
          shortLabel: `2x² + 3x + 1 - x² + x - 3`,
          terms: [
            { family: `x2`, coefficient: 2 },
            { family: `x`, coefficient: 3 },
            { family: `unit`, coefficient: 1 },
            { family: `x2`, coefficient: -1 },
            { family: `x`, coefficient: 1 },
            { family: `unit`, coefficient: -3 },
          ],
        },
        {
          shortLabel: `-2x² + x + 3 + 4x² - 3x - 1`,
          terms: [
            { family: `x2`, coefficient: -2 },
            { family: `x`, coefficient: 1 },
            { family: `unit`, coefficient: 3 },
            { family: `x2`, coefficient: 4 },
            { family: `x`, coefficient: -3 },
            { family: `unit`, coefficient: -1 },
          ],
        },
      ]),
      (a = (e, t) => {
        let n =
          typeof e == `number` && Number.isFinite(e)
            ? Math.round(e)
            : t.defaultValue;
        return Math.min(Math.max(n, t.min), t.max);
      }),
      (o = (e) => ({
        exampleIndex: a(e.exampleIndex, t),
        stepIndex: a(e.stepIndex, n),
      })),
      (s = (e, t) => {
        switch (e) {
          case `x2`:
            return t ? `x^2` : `x²`;
          case `x`:
            return `x`;
          case `unit`:
            return ``;
        }
      }),
      (c = (e, t) => {
        let n = e.filter((e) => e.coefficient !== 0);
        return n.length === 0
          ? `0`
          : n
              .map((e, n) => {
                let r = Math.abs(e.coefficient),
                  i = s(e.family, t),
                  a =
                    e.family === `unit` ? String(r) : `${r === 1 ? `` : r}${i}`;
                return n === 0
                  ? e.coefficient < 0
                    ? `-${a}`
                    : a
                  : e.coefficient < 0
                    ? ` - ${a}`
                    : ` + ${a}`;
              })
              .join(``);
      }),
      (l = (e, t = !1) =>
        c(
          r.map((t) => ({ family: t, coefficient: e[t] })),
          t,
        )),
      (u = (e, t) => {
        let n = e.filter((e) => e.family === t).map((e) => e.coefficient),
          r = n.filter((e) => e > 0).reduce((e, t) => e + t, 0),
          i = n.filter((e) => e < 0).reduce((e, t) => e + Math.abs(t), 0),
          a = Math.min(r, i),
          o = r - i;
        return {
          coefficients: n,
          positiveCount: r,
          negativeCount: i,
          zeroPairs: a,
          total: o,
          remainingPositive: Math.max(o, 0),
          remainingNegative: Math.max(-o, 0),
        };
      }),
      (d = (e) => {
        if (e.length === 0) return `0 = 0`;
        let t = (e) => (e < 0 ? `−${Math.abs(e)}` : String(e)),
          n = e.reduce((e, t) => e + t, 0);
        return `${e.map((e, n) => (n === 0 ? t(e) : e < 0 ? ` − ${Math.abs(e)}` : ` + ${e}`)).join(``)} = ${t(n)}`;
      }),
      (f = (e) => {
        let t = o(e),
          n = i[t.exampleIndex],
          r = {
            x2: u(n.terms, `x2`),
            x: u(n.terms, `x`),
            unit: u(n.terms, `unit`),
          },
          a = { x2: r.x2.total, x: r.x.total, unit: r.unit.total };
        return {
          ...t,
          example: n,
          families: r,
          totals: a,
          originalPlain: c(n.terms, !1),
          originalLatex: c(n.terms, !0),
          simplifiedPlain: l(a),
          simplifiedLatex: l(a, !0),
          coefficientSums: {
            x2: d(r.x2.coefficients),
            x: d(r.x.coefficients),
            unit: d(r.unit.coefficients),
          },
        };
      }));
  }))();
}
export { f as a, r as i, n, p as o, i as r, o as s, t };
//# sourceMappingURL=model-85b44c5c18b6.js.map
