import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SYNTHETIC_DIVISION`),
      (n = `synthetic-division-v1`),
      (r = {
        dividendCoefficient3: {
          kind: `integer`,
          defaultValue: 4,
          min: -20,
          max: 20,
        },
        dividendCoefficient2: {
          kind: `integer`,
          defaultValue: 7,
          min: -20,
          max: 20,
        },
        dividendCoefficient1: {
          kind: `integer`,
          defaultValue: -13,
          min: -20,
          max: 20,
        },
        dividendCoefficient0: {
          kind: `integer`,
          defaultValue: 6,
          min: -20,
          max: 20,
        },
        divisorConstant: { kind: `integer`, defaultValue: 3, min: -5, max: 5 },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      (o = i.parameters),
      (s = {
        dividendDegree: 3,
        dividendCoefficient5: 0,
        dividendCoefficient4: 0,
        dividendCoefficient3: o.dividendCoefficient3.defaultValue,
        dividendCoefficient2: o.dividendCoefficient2.defaultValue,
        dividendCoefficient1: o.dividendCoefficient1.defaultValue,
        dividendCoefficient0: o.dividendCoefficient0.defaultValue,
        divisorConstant: o.divisorConstant.defaultValue,
        step: 1,
      }),
      (c = (e, t, n) => Math.min(n, Math.max(t, e))),
      (l = (e, t) => (Number.isFinite(e) ? Number(e) : t)),
      (u = (e) => (Math.abs(e) < 1e-9 ? 0 : Number(e.toPrecision(12)))),
      (d = (e, t) => {
        let n = c(l(e, t.defaultValue), t.min, t.max),
          r = t.min + Math.round(n - t.min);
        return u(c(r, t.min, t.max));
      }),
      (f = [
        `dividendCoefficient0`,
        `dividendCoefficient1`,
        `dividendCoefficient2`,
        `dividendCoefficient3`,
        `dividendCoefficient4`,
        `dividendCoefficient5`,
      ]),
      (p = (e) => 2 * e + 3),
      (m = (e) => {
        let t = c(Math.round(l(e.dividendDegree, s.dividendDegree)), 2, 5),
          n = p(t);
        return {
          dividendDegree: t,
          dividendCoefficient5: d(e.dividendCoefficient5, {
            ...o.dividendCoefficient3,
            defaultValue: 0,
          }),
          dividendCoefficient4: d(e.dividendCoefficient4, {
            ...o.dividendCoefficient3,
            defaultValue: 0,
          }),
          dividendCoefficient3: d(
            e.dividendCoefficient3,
            o.dividendCoefficient3,
          ),
          dividendCoefficient2: d(
            e.dividendCoefficient2,
            o.dividendCoefficient2,
          ),
          dividendCoefficient1: d(
            e.dividendCoefficient1,
            o.dividendCoefficient1,
          ),
          dividendCoefficient0: d(
            e.dividendCoefficient0,
            o.dividendCoefficient0,
          ),
          divisorConstant: d(e.divisorConstant, o.divisorConstant),
          step: c(Math.round(l(e.step, s.step)), 1, n),
        };
      }),
      (h = (e) => {
        let t = u(e),
          n = Math.abs(t);
        return n >= 1e5 || (n > 0 && n < 0.001)
          ? t.toExponential(2).replace(`+`, ``)
          : new Intl.NumberFormat(`en-US`, {
              maximumFractionDigits: 2,
              useGrouping: !1,
            }).format(t);
      }),
      (g = (e) => {
        let t = e.length - 1,
          n = [];
        return (
          e.forEach((e, r) => {
            let i = u(e);
            if (i === 0) return;
            let a = t - r,
              o = Math.abs(i),
              s = `${a > 0 && Math.abs(o - 1) < 1e-9 ? `` : h(o)}${a === 0 ? `` : a === 1 ? `x` : `x^${a}`}`;
            n.length === 0
              ? n.push(i < 0 ? `-${s}` : s)
              : n.push(`${i < 0 ? `-` : `+`} ${s}`);
          }),
          n.join(` `) || `0`
        );
      }),
      (_ = (e, t, n, r) => {
        let i = [
          { kind: `setup`, column: null },
          { kind: `bringDown`, column: 0, value: r[0] },
        ];
        for (let a = 1; a < e.length; a += 1) {
          let o = n[a] ?? 0;
          (i.push({
            kind: `multiply`,
            column: a,
            left: r[a - 1],
            syntheticValue: t,
            product: o,
          }),
            i.push({
              kind: `add`,
              column: a,
              coefficient: e[a],
              product: o,
              sum: r[a],
            }));
        }
        return (i.push({ kind: `result`, column: e.length - 1 }), i);
      }),
      (v = (e) => {
        let t = m(e),
          n = Array.from({ length: t.dividendDegree + 1 }, (e, n) => {
            let r = t.dividendDegree - n;
            return t[f[r]];
          }),
          r = [1, t.divisorConstant],
          i = u(-t.divisorConstant),
          a = [null],
          o = [n[0]];
        for (let e = 1; e < n.length; e += 1) {
          let t = u(o[e - 1] * i);
          (a.push(t), o.push(u(n[e] + t)));
        }
        let s = o.slice(0, -1),
          l = u(o.at(-1) ?? 0),
          d = _(n, i, a, o),
          p = c(t.step, 1, d.length);
        return {
          safeValues: { ...t, step: p },
          dividendCoefficients: n,
          divisorCoefficients: r,
          syntheticValue: i,
          products: a,
          syntheticBottom: o,
          quotientCoefficients: s,
          remainder: l,
          timeline: d,
          currentStep: d[p - 1],
          currentStepNumber: p,
          totalSteps: d.length,
          dividendLabel: g(n),
          divisorLabel: g(r),
          quotientLabel: g(s),
        };
      }));
  }))();
}
export { m as a, y as i, v as n, a as o, h as r, i as s, s as t };
//# sourceMappingURL=model-dabd83a67c23.js.map
