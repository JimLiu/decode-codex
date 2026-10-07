import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((t = 2),
      (n = [2, 3, 4, 5]),
      (r = 0.05),
      (i = new Map()),
      (a = (e) => {
        if (e == null) return t;
        let n = Math.abs(e[1] - e[0]);
        return !Number.isFinite(n) || n <= 0
          ? t
          : n <= 2
            ? 4
            : n <= 30
              ? 3
              : n <= 200
                ? 2
                : +(n <= 1e3);
      }),
      (o = (e, n = t) => {
        let r = Number(e.toFixed(n));
        return r === 0 ? 0 : r;
      }),
      (s = (e, n = t, r = `en-US`) => {
        let a = `${r}:${n}`,
          s = i.get(a);
        return (
          s ||
            ((s = new Intl.NumberFormat(r, {
              maximumFractionDigits: n,
              useGrouping: !1,
            })),
            i.set(a, s)),
          s.format(o(e, n))
        );
      }),
      (c = ({
        value: e,
        displayPrecision: t,
        valuePixel: i,
        getPixelForValue: a,
      }) => {
        let s = null,
          c = 1 / 0;
        for (let l = t - 2; l >= 0; --l) {
          let u = t - l - 2,
            d = n[Math.min(u, n.length - 1)],
            f = o(e, l),
            p = a(f);
          if (!Number.isFinite(p)) continue;
          let m = a(f + 10 ** -l),
            h = Number.isFinite(m) ? Math.abs(m - p) * r : d,
            g = Math.min(d, h),
            _ = Math.abs(p - i);
          _ <= g && _ < c - 1e-6 && ((s = f), (c = _));
        }
        return s ?? o(e, t);
      }));
  }))();
}
export { c as a, o as i, a as n, l as r, s as t };
//# sourceMappingURL=format-coordinate-75e277cc4ffc.js.map
