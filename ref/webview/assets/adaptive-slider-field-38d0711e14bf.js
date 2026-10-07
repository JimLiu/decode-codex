import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t } from "./app-shared-122c56612a72.js";
import {
  d as n,
  f as r,
  h as i,
  l as a,
  m as o,
  p as s,
  u as c,
} from "./format-number-input-b026fe0339b2.js";
var l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((l = t()),
      n(),
      (u = (e, t) => e >= t.min && e <= t.max),
      (d = (e, t) => e.min === t.min && e.max === t.max && e.step === t.step),
      (f = (e, t) =>
        o(e, t.allowed, { maxFractionDigits: t.maxFractionDigits })),
      (p = (e, t, n, r = a(e, t)) => ({
        bounds: r,
        config: t,
        pendingValues: [],
        propValue: e,
        propVersion: n,
        value: e,
      })),
      (m = (e, t) => {
        for (let n = e.length - 1; n >= 0; --n) if (e[n] === t) return n;
        return -1;
      }),
      (h = (e, t, n, r, i) => {
        let o =
            i ??
            (s(e.config, n)
              ? g({
                  config: n,
                  current: e.bounds,
                  source: `external`,
                  value: t,
                })
              : a(t, n)),
          c = (e) => (!i || d(e.bounds, i) ? e : { ...e, bounds: i });
        if (!s(e.config, n)) return p(t, n, r, o);
        if (r == null || e.propVersion == null) {
          if (t === e.value)
            return t === e.propValue && e.pendingValues.length === 0
              ? c(e)
              : c({ ...e, pendingValues: [], propValue: t, propVersion: r });
          if (t === e.propValue) return e;
        } else if (r === e.propVersion) return e;
        if (t === e.value)
          return c({ ...e, pendingValues: [], propValue: t, propVersion: r });
        let l = m(e.pendingValues, t);
        return l >= 0
          ? {
              ...e,
              pendingValues: e.pendingValues.slice(l + 1),
              propValue: t,
              propVersion: r,
            }
          : p(t, n, r, o);
      }),
      (g = ({ config: e, current: t, source: n, value: r }) => {
        let o = f(r, e);
        if (n === `slider` || (n === `external` && u(o, t))) return t;
        if (n === `input` && u(o, t)) {
          let n = i(o, t, {
              maxFractionDigits: e.maxFractionDigits,
              maxPreciseWindowStepCount: e.maxPreciseWindowStepCount,
              targetLocalStepCount: e.targetLocalStepCount,
            }),
            r = e.maxAlignedWindowStepCount ?? 5e3;
          return (t.max - t.min) / n > r + 2 ** -52
            ? a(o, e)
            : { ...t, step: n };
        }
        return a(o, e);
      }),
      (_ = ({
        bounds: e,
        config: t,
        onChange: n,
        valuesVersion: r = 0,
        value: i,
      }) => {
        let a = f(i, t),
          [o, s] = (0, l.useState)(() => p(a, t, r, e)),
          c = h(o, a, t, r, e),
          u = c.bounds;
        return (
          (0, l.useEffect)(() => {
            c !== o && s(c);
          }, [c, o]),
          {
            bounds: u,
            inputSelectorProps: {
              max: u.max,
              min: u.min,
              normalizeCommittedValue: (e) => f(e, t),
              onChange: (e, r) => {
                let i = f(e, t),
                  a = g({ config: t, current: u, source: r, value: i }),
                  o =
                    c.pendingValues[c.pendingValues.length - 1] === i
                      ? c.pendingValues
                      : [...c.pendingValues, i];
                (s({
                  bounds: a,
                  config: t,
                  pendingValues: o,
                  propValue: c.propValue,
                  propVersion: c.propVersion,
                  value: i,
                }),
                  n(i, r, a));
              },
              step: u.step,
              value: c.value,
            },
          }
        );
      }));
  }))();
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    ((y = t()),
      n(),
      v(),
      (b = { maxFractionDigits: 2 }),
      (x = (e) => ({ min: e.baseMin, max: e.baseMax, step: e.step })),
      (S = (e, t, n) => ({ allowed: t, base: x(e), ...b, ...n })),
      (C = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return Math.min(Math.max(n, t.min), t.max);
      }),
      (w = (e, t, n, r) => a(e, S(t, n, r))),
      (T = (e, t) => e >= t.min && e <= t.max),
      (E = (e, t, n) => {
        if (
          e == null ||
          !Number.isFinite(e.min) ||
          !Number.isFinite(e.max) ||
          !Number.isFinite(e.step) ||
          e.min >= e.max ||
          e.step <= 0 ||
          e.min < n.allowed.min ||
          e.max > n.allowed.max ||
          t < e.min ||
          t > e.max
        )
          return !1;
        let i = n.maxFractionDigits ?? 2;
        if (c(e.step) > i) return !1;
        let a = (e.max - e.min) / e.step,
          o = n.maxAlignedWindowStepCount ?? 5e3;
        return (
          Number.isFinite(a) &&
          a >= 1 &&
          a <= o + 2 ** -52 &&
          r(e.max, e.min, e.step) &&
          r(t, e.min, e.step)
        );
      }),
      (D = ({ config: e, current: t, value: n }) => {
        let r = o(n, e.allowed, { maxFractionDigits: e.maxFractionDigits });
        return T(r, t) ? t : a(r, e);
      }),
      (O = ({ allowed: e, bounds: t, control: n, options: r, value: i }) => {
        let o = S(n, e, r),
          s = C(i, e);
        return E(t, s, o) ? D({ config: o, current: t, value: s }) : a(s, o);
      }),
      (k = (e, t) => ({ bounds: a(e, t), config: t })),
      (A = (e, t, n) => {
        if (!s(e.config, n)) return k(t, n);
        let r = D({ config: n, current: e.bounds, value: t });
        return r.min === e.bounds.min &&
          r.max === e.bounds.max &&
          r.step === e.bounds.step
          ? e
          : { bounds: r, config: n };
      }),
      (j = ({
        allowed: e,
        bounds: t,
        control: n,
        onChange: r,
        options: i,
        value: a,
        valuesVersion: o,
      }) => {
        let s = S(n, e, i),
          c = C(a, e),
          l = _({
            bounds: t,
            config: s,
            onChange: r,
            value: c,
            valuesVersion: o,
          });
        return {
          bounds: l.bounds,
          inputSelectorProps: l.inputSelectorProps,
          safeValue: c,
        };
      }),
      (M = ({ allowed: e, control: t, options: n, value: r }) => {
        let i = S(t, e, n),
          a = C(r, e),
          [o, s] = (0, y.useState)(() => k(a, i)),
          c = A(o, a, i);
        return (
          (0, y.useEffect)(() => {
            c !== o && s(c);
          }, [c, o]),
          { bounds: c.bounds, safeValue: a }
        );
      }));
  }))();
}
export { j as a, C as i, N as n, M as o, O as r, w as t };
//# sourceMappingURL=adaptive-slider-field-38d0711e14bf.js.map
