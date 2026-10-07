import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((t = (e, t) =>
      e.allowed.min === t.allowed.min &&
      e.allowed.max === t.allowed.max &&
      e.base.min === t.base.min &&
      e.base.max === t.base.max &&
      e.base.step === t.base.step &&
      e.localWindowRatio === t.localWindowRatio &&
      e.maxAlignedWindowStepCount === t.maxAlignedWindowStepCount &&
      e.maxFractionDigits === t.maxFractionDigits &&
      e.maxPreciseWindowStepCount === t.maxPreciseWindowStepCount &&
      e.minWindowStepHeadroom === t.minWindowStepHeadroom &&
      e.targetLocalStepCount === t.targetLocalStepCount),
      (n = 1e-9),
      (r = 0.2),
      (i = 5e3),
      (a = (e, t, n) => Math.min(Math.max(e, t), n)),
      (o = (e) => {
        let t = e.toString();
        if (t.includes(`e-`)) {
          let [, e] = t.split(`e-`);
          return Number(e);
        }
        let [, n] = t.split(`.`);
        return n?.length ?? 0;
      }),
      (s = (e, t) => {
        let n = 10 ** t;
        return Math.round((e + 2 ** -52) * n) / n;
      }),
      (c = (e, t, r) => {
        let i = (e - t) / r;
        return Math.abs(i - Math.round(i)) < n;
      }),
      (l = (e, t = 2) => {
        let r = s(e, t);
        for (let e = 0; e <= t; e += 1) if (Math.abs(r - s(r, e)) < n) return e;
        return t;
      }),
      (u = (e, t) => {
        let r = 10 ** -t,
          i = Math.max(e, r),
          a = Math.floor(Math.log10(i)),
          o = [1, 2, 5],
          s = [a - 1, a, a + 1],
          c = r,
          l = 1 / 0;
        for (let e of s)
          for (let t of o) {
            let a = t * 10 ** e;
            if (a < r - n) continue;
            let o = Math.abs(a - i);
            o < l - n && ((c = a), (l = o));
          }
        return c;
      }),
      (d = (e, t) => {
        let r = 10 ** -t,
          i = Math.max(e, r),
          a = Math.ceil(Math.log10(i)),
          o = new Set([i, r]);
        for (let e = -t; e <= a; e += 1)
          for (let t of [1, 2, 5]) {
            let a = t * 10 ** e;
            a < r - n || a > i + n || o.add(a);
          }
        return [...o].sort((e, t) => t - e);
      }),
      (f = (e, t, { maxFractionDigits: n = 2 } = {}) =>
        Number.isFinite(e) ? a(s(e, n), t.min, t.max) : t.min),
      (p = (
        e,
        t,
        {
          maxFractionDigits: r = 2,
          maxPreciseWindowStepCount: i = 500,
          targetLocalStepCount: a = 40,
        },
      ) => {
        let o = l(e, r);
        if (o > 0) {
          let e = 10 ** -o;
          if (t / e <= i + n) return e;
        }
        return u(t / a, r);
      }),
      (m = (
        e,
        {
          localWindowRatio: t = r,
          maxFractionDigits: n = 2,
          maxPreciseWindowStepCount: i = 500,
          targetLocalStepCount: a = 40,
        },
      ) =>
        p(e, Math.abs(e) * t * 2, {
          maxFractionDigits: n,
          maxPreciseWindowStepCount: i,
          targetLocalStepCount: a,
        })),
      (h = (
        e,
        t,
        {
          maxFractionDigits: n = 2,
          maxPreciseWindowStepCount: r = 500,
          targetLocalStepCount: i = 40,
        } = {},
      ) =>
        p(e, t.max - t.min, {
          maxFractionDigits: n,
          maxPreciseWindowStepCount: r,
          targetLocalStepCount: i,
        })),
      (g = (
        e,
        t,
        {
          maxFractionDigits: n = 2,
          maxPreciseWindowStepCount: r = 500,
          targetLocalStepCount: i = 40,
        } = {},
      ) => {
        let a = h(e, t, {
          maxFractionDigits: n,
          maxPreciseWindowStepCount: r,
          targetLocalStepCount: i,
        });
        for (let r of d(a, n)) if (c(e, t.min, r)) return r;
        return 10 ** -n;
      }),
      (_ = (e, t) => {
        let {
            allowed: i,
            base: a,
            localWindowRatio: u = r,
            minWindowStepHeadroom: d = 4,
            maxFractionDigits: p = 2,
            maxPreciseWindowStepCount: h = 500,
            targetLocalStepCount: g = 40,
          } = t,
          _ = f(e, i, { maxFractionDigits: p });
        if (_ >= a.min - n && _ <= a.max + n && c(_, a.min, a.step))
          return { min: a.min, max: a.max, step: a.step };
        let v = m(_, {
            localWindowRatio: u,
            maxFractionDigits: p,
            maxPreciseWindowStepCount: h,
            targetLocalStepCount: g,
          }),
          y = o(v),
          b = l(_, p),
          x = Math.max(y, b),
          S = Math.max(d, Math.ceil((Math.abs(_) * u) / v - n)),
          C = S * 2,
          w = Math.max(0, Math.floor((_ - i.min) / v + n)),
          T = Math.max(0, Math.floor((i.max - _) / v + n)),
          E = Math.min(S, w),
          D = Math.min(S, T);
        return (
          E < S && (D += Math.min(C - E - D, T - D)),
          D < S && (E += Math.min(C - E - D, w - E)),
          { min: s(_ - E * v, x), max: s(_ + D * v, x), step: v }
        );
      }));
  }))();
}
var y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (v(),
      (y = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g),
      (b = new Map()),
      (x = (
        e,
        { maximumFractionDigits: t = 3, maximumSignificantDigits: n } = {},
      ) => {
        if (!Number.isFinite(e)) return e;
        let r = `${t}:${n ?? ``}`,
          i = b.get(r);
        return (
          i ||
            ((i = new Intl.NumberFormat(`en-US`, {
              maximumFractionDigits: t,
              maximumSignificantDigits: n,
              useGrouping: !1,
            })),
            b.set(r, i)),
          Number(i.format(e))
        );
      }),
      (S = (e, t, n = {}) => (Number.isFinite(t) ? e.formatNumber(t, n) : ``)),
      (C = (e, t, n) => {
        let r = o(n);
        return S(e, t, {
          minimumFractionDigits: r,
          maximumFractionDigits: Math.max(r, 15),
          useGrouping: !1,
        });
      }),
      (w = (e, t) => {
        let n = Array.from({ length: 10 }, (t, n) =>
            e.formatNumber(n, { useGrouping: !1 }),
          ),
          r = e.formatNumberToParts(-12345.6),
          i = r.find((e) => e.type === `decimal`)?.value,
          a = r.find((e) => e.type === `group`)?.value,
          o = r.find((e) => e.type === `minusSign`)?.value,
          s = t.trim().replace(y, ``);
        return (
          n.forEach((e, t) => {
            s = s.replaceAll(e, String(t));
          }),
          a && (s = s.replaceAll(a, ``)),
          i && i !== `.` && (s = s.replaceAll(i, `.`)),
          o && o !== `-` && (s = s.replaceAll(o, `-`)),
          /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s)
            ? Number(s)
            : NaN
        );
      }),
      (T = (e) => ({
        formatValueForInput: (t, n) => C(e, t, n),
        parseInputValue: (t) => w(e, t),
      })));
  }))();
}
export {
  w as a,
  l as c,
  v as d,
  c as f,
  s as g,
  g as h,
  E as i,
  _ as l,
  f as m,
  C as n,
  x as o,
  t as p,
  T as r,
  i as s,
  S as t,
  o as u,
};
//# sourceMappingURL=format-number-input-b026fe0339b2.js.map
