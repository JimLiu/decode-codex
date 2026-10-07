import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `QUADRATIC_INEQUALITIES`),
      (n = `quadratic-inequalities-v1`),
      (r = `ax^2 + bx + c > 0`),
      (i = {
        a: { kind: `number`, defaultValue: 1, min: 0.1, max: 10 },
        b: { kind: `number`, defaultValue: -1, min: -20, max: 20 },
        c: { kind: `number`, defaultValue: -6, min: -20, max: 20 },
        operator: {
          kind: `enum`,
          defaultValue: `>`,
          allowedValues: [`>`, `<`, `>=`, `<=`],
        },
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
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (o(),
      (s = {
        a: a.parameters.a.defaultValue,
        b: a.parameters.b.defaultValue,
        c: a.parameters.c.defaultValue,
        operator: a.parameters.operator.defaultValue,
      }),
      (c = 1e-8),
      (l = a.parameters.operator.allowedValues),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = (e, t, n, r) =>
        u(typeof e == `number` && Number.isFinite(e) ? e : t, n, r)),
      (f = (e) => (l.includes(e) ? e : s.operator)),
      (p = (e) => ({
        a: d(e.a, s.a, a.parameters.a.min, a.parameters.a.max),
        b: d(e.b, s.b, a.parameters.b.min, a.parameters.b.max),
        c: d(e.c, s.c, a.parameters.c.min, a.parameters.c.max),
        operator: f(e.operator),
      })),
      (m = (e, t) => e.a * t * t + e.b * t + e.c),
      (h = (e, t) => {
        switch (t) {
          case `>`:
            return e > c;
          case `<`:
            return e < -1e-8;
          case `>=`:
            return e >= -1e-8;
          case `<=`:
            return e <= c;
        }
      }),
      (g = (e) => (Math.abs(e) < c ? 0 : e)),
      (_ = (e, t = 3) =>
        g(e)
          .toFixed(t)
          .replace(/\.?0+$/, ``)
          .replace(/^-0$/, `0`)),
      (v = (e, t, n = _) => (e === null ? `\\infty` : n(e, t))),
      (y = (e, t, n = _) => (e === null ? `infinity` : n(e, t))),
      (b = (e, t, n = _) => {
        if (e.start !== null && e.end !== null && Math.abs(e.start - e.end) < c)
          return `\\{${n(e.start, t)}\\}`;
        let r = e.start === null ? `(` : e.startIncluded ? `[` : `(`,
          i = e.end === null ? `)` : e.endIncluded ? `]` : `)`;
        return `${r}${e.start === null ? `-${v(null, t, n)}` : v(e.start, t, n)}, ${v(e.end, t, n)}${i}`;
      }),
      (x = (e, t, n = _) => {
        if (e.start !== null && e.end !== null && Math.abs(e.start - e.end) < c)
          return `{${n(e.start, t)}}`;
        let r = e.start === null ? `(` : e.startIncluded ? `[` : `(`,
          i = e.end === null ? `)` : e.endIncluded ? `]` : `)`;
        return `${r}${e.start === null ? `-${y(null, t, n)}` : y(e.start, t, n)}, ${y(e.end, t, n)}${i}`;
      }),
      (S = (e, t, n, r = _) => {
        if (e.length === 0)
          return {
            solutionDisplay: `∅`,
            solutionLatex: `\\varnothing`,
            solutionRootLatex: `\\varnothing`,
            solutionText: `empty set`,
          };
        if (e.length === 1 && e[0].start === null && e[0].end === null)
          return {
            solutionDisplay: `ℝ`,
            solutionLatex: `\\mathbb{R}`,
            solutionRootLatex: `\\mathbb{R}`,
            solutionText: `all real numbers`,
          };
        let i = (e) => {
          let r = t.findIndex((t) => Math.abs(t - e) <= c);
          return r < 0 ? _(e, n) : t.length === 1 ? `r` : `x_${r + 1}`;
        };
        return {
          solutionDisplay: e
            .map((e) => x(e, n, r))
            .join(` ∪ `)
            .replaceAll(`infinity`, `∞`),
          solutionLatex: e.map((e) => b(e, n, r)).join(` \\cup `),
          solutionRootLatex: e
            .map((e) => {
              if (
                e.start !== null &&
                e.end !== null &&
                Math.abs(e.start - e.end) < c
              )
                return `\\{${i(e.start)}\\}`;
              let t = e.start === null ? `(` : e.startIncluded ? `[` : `(`,
                n = e.end === null ? `)` : e.endIncluded ? `]` : `)`;
              return `${t}${e.start === null ? `-\\infty` : i(e.start)}, ${e.end === null ? `\\infty` : i(e.end)}${n}`;
            })
            .join(` \\cup `),
          solutionText: e.map((e) => x(e, n, r)).join(` union `),
        };
      }),
      (C = (e, t) => S(e.intervals, e.roots, e.rootDisplayDecimals, t)),
      (w = (e) => {
        let t = 3;
        for (; t < 6 && new Set(e.map((e) => _(e, t))).size < e.length; )
          t += 1;
        return t;
      }),
      (T = (e) => {
        let t = [...e].sort((e, t) =>
            e.start === null
              ? -1
              : t.start === null
                ? 1
                : Math.abs(e.start - t.start) > c
                  ? e.start - t.start
                  : e.end === null
                    ? 1
                    : t.end === null
                      ? -1
                      : e.end - t.end,
          ),
          n = [];
        for (let e of t) {
          let t = n.at(-1);
          if (!t) {
            n.push({ ...e });
            continue;
          }
          if (
            !(
              t.end === null ||
              e.start === null ||
              t.end > e.start + c ||
              (Math.abs(t.end - e.start) <= c &&
                (t.endIncluded || e.startIncluded))
            )
          ) {
            n.push({ ...e });
            continue;
          }
          t.end !== null &&
            (e.end === null || e.end > t.end + c
              ? ((t.end = e.end), (t.endIncluded = e.endIncluded))
              : e.end !== null &&
                Math.abs(e.end - t.end) <= c &&
                (t.endIncluded = t.endIncluded || e.endIncluded));
        }
        return n;
      }),
      (E = (e, t) => {
        let n = [null, ...t, null],
          r = [],
          i = t.length === 2 ? Math.max(1, Math.abs(t[1] - t[0])) : 1;
        for (let t = 0; t < n.length - 1; t += 1) {
          let a = n[t],
            o = n[t + 1],
            s =
              a === null && o !== null
                ? o - i
                : a !== null && o === null
                  ? a + i
                  : a !== null && o !== null
                    ? (a + o) / 2
                    : 0;
          h(m(e, s), e.operator) &&
            r.push({ start: a, end: o, startIncluded: !1, endIncluded: !1 });
        }
        if (e.operator === `>=` || e.operator === `<=`)
          for (let e of t)
            r.push({ start: e, end: e, startIncluded: !0, endIncluded: !0 });
        return T(r);
      }),
      (D = (e) => {
        let t = p(e),
          n = t.b * t.b - 4 * t.a * t.c,
          r,
          i;
        if (Math.abs(t.a) < c)
          ((i = Math.abs(t.b) < c ? [] : [g(-t.c / t.b)]), (r = `degenerate`));
        else if (n > c) {
          let e = Math.sqrt(n);
          ((i = [(-t.b - e) / (2 * t.a), (-t.b + e) / (2 * t.a)].sort(
            (e, t) => e - t,
          )),
            (r = `two_roots`));
        } else
          Math.abs(n) <= c
            ? ((i = [g(-t.b / (2 * t.a))]), (r = `repeated_root`))
            : ((i = []), (r = `no_real_roots`));
        let a = E(t, i),
          o = w(i),
          s = i.some((e) => Math.abs(e - Number(_(e, o))) > c);
        return {
          values: t,
          discriminant: g(n),
          kind: r,
          roots: i,
          rootDisplayDecimals: o,
          rootsAreApproximate: s,
          intervals: a,
          ...S(a, i, o),
        };
      }),
      (O = (e) => {
        let { a: t, b: n } = e.values,
          r = Math.abs(t) < c ? 0 : -n / (2 * t),
          i = e.roots[0],
          a = e.roots.at(-1),
          o = i !== void 0 && a !== void 0 ? (i + a) / 2 : r,
          s = i !== void 0 && a !== void 0 ? Math.abs(a - i) : 0,
          l = e.roots.length === 2 ? s + 4 : 8,
          u = o - l / 2,
          d = o + l / 2,
          f = [m(e.values, u), m(e.values, d), m(e.values, r), 0],
          p = Math.min(...f),
          h = Math.max(...f),
          g = Math.max(6, h - p) * 0.16;
        return { xMin: u, xMax: d, yMin: p - g, yMax: h + g };
      }),
      (k = (e, t = _) => {
        let n = [],
          r = (e, r) => {
            if (Math.abs(e) < c) return;
            let i = Math.abs(e),
              a = `${r && Math.abs(i - 1) < c ? `` : t(i)}${r}`;
            n.length === 0
              ? n.push(e < 0 ? `-${a}` : a)
              : n.push(e < 0 ? `- ${a}` : `+ ${a}`);
          };
        return (
          r(e.a, `x^2`),
          r(e.b, `x`),
          r(e.c, ``),
          n.length > 0 ? n.join(` `) : `0`
        );
      }),
      (A = (e) => (e === `>=` ? `\\ge` : e === `<=` ? `\\le` : e)));
  }))();
}
export {
  C as a,
  j as c,
  a as d,
  k as i,
  p as l,
  D as n,
  A as o,
  m as r,
  O as s,
  s as t,
  o as u,
};
//# sourceMappingURL=model-dcf2f0fdafb4.js.map
