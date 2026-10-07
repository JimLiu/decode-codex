import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    ((t = { min: 1, max: 20, step: 0.1 }),
      (n = { min: 10, max: 100, step: 1 }),
      (r = { alphaPercent: 5, sampleSize: 36 }),
      (i = 0.45),
      (a = -1.05),
      (o = 1.5),
      (s = (e, t, n) => Math.min(n, Math.max(t, e))),
      (c = (e) => ({
        alphaPercent: Number.isFinite(e.alphaPercent)
          ? s(e.alphaPercent, t.min, t.max)
          : r.alphaPercent,
        sampleSize: Number.isFinite(e.sampleSize)
          ? Math.round(s(e.sampleSize, n.min, n.max))
          : r.sampleSize,
      })),
      (l = (e) => {
        let t = e < 0 ? -1 : 1,
          n = Math.abs(e) / Math.SQRT2,
          r = 1 / (1 + 0.3275911 * n);
        return (
          (1 +
            t *
              (1 -
                ((((1.061405429 * r - 1.453152027) * r + 1.421413741) * r -
                  0.284496736) *
                  r +
                  0.254829592) *
                  r *
                  Math.exp(-n * n))) /
          2
        );
      }),
      (u = (e) => {
        let t = [
            -39.69683028665376, 220.9460984245205, -275.9285104469687,
            138.357751867269, -30.66479806614716, 2.506628277459239,
          ],
          n = [
            -54.47609879822406, 161.5858368580409, -155.6989798598866,
            66.80131188771972, -13.28068155288572,
          ],
          r = [
            -0.007784894002430293, -0.3223964580411365, -2.400758277161838,
            -2.549732539343734, 4.374664141464968, 2.938163982698783,
          ],
          i = [
            0.007784695709041462, 0.3224671290700398, 2.445134137142996,
            3.754408661907416,
          ];
        if (e < 0.02425) {
          let t = Math.sqrt(-2 * Math.log(e));
          return (
            (((((r[0] * t + r[1]) * t + r[2]) * t + r[3]) * t + r[4]) * t +
              r[5]) /
            ((((i[0] * t + i[1]) * t + i[2]) * t + i[3]) * t + 1)
          );
        }
        if (e > 0.97575) {
          let t = Math.sqrt(-2 * Math.log(1 - e));
          return -(
            (((((r[0] * t + r[1]) * t + r[2]) * t + r[3]) * t + r[4]) * t +
              r[5]) /
            ((((i[0] * t + i[1]) * t + i[2]) * t + i[3]) * t + 1)
          );
        }
        let a = e - 0.5,
          o = a * a;
        return (
          ((((((t[0] * o + t[1]) * o + t[2]) * o + t[3]) * o + t[4]) * o +
            t[5]) *
            a) /
          (((((n[0] * o + n[1]) * o + n[2]) * o + n[3]) * o + n[4]) * o + 1)
        );
      }),
      (d = (e, t, n) =>
        Math.exp(-0.5 * ((e - t) / n) ** 2) / (n * Math.sqrt(2 * Math.PI))),
      (f = (e) => {
        let t = c(e),
          n = t.alphaPercent / 100,
          r = 1 / Math.sqrt(t.sampleSize),
          a = u(1 - n),
          o = 0 + a * r,
          s = l((o - i) / r);
        return {
          ...t,
          alpha: n,
          beta: s,
          power: 1 - s,
          criticalZ: a,
          criticalValue: o,
          standardError: r,
        };
      }),
      (p = (e, t, n = a, r = o, i = 160) =>
        Array.from({ length: i + 1 }, (a, o) => {
          let s = n + ((r - n) * o) / i;
          return { x: s, y: d(s, e, t) };
        })),
      (m = (e, t, n, r) => {
        let i = s(n, a, o),
          c = s(r, a, o);
        return [{ x: i, y: 0 }, ...p(e, t, i, c, 100), { x: c, y: 0 }];
      }));
  }))();
}
export { o as a, p as c, n as i, m as l, i as n, a as o, r, f as s, t, h as u };
//# sourceMappingURL=model-7eb2f6a715c8.js.map
