import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `HETEROSKEDASTICITY`),
      (n = `heteroskedasticity-v1`),
      (r = {
        initial_variance_pattern: {
          kind: `enum`,
          defaultValue: `constant`,
          allowedValues: [`constant`, `increasing`, `decreasing`, `bulge`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = [`constant`, `increasing`, `decreasing`, `bulge`]),
      (s = i.parameters.initial_variance_pattern),
      (c = s.defaultValue),
      (l = (e) => o.some((t) => t === e)),
      (u = (e) => ({
        initial_variance_pattern: l(e.initial_variance_pattern)
          ? e.initial_variance_pattern
          : c,
      })),
      (d = (e, t) => {
        let n = Math.min(1, Math.max(0, t / 10));
        switch (e) {
          case `increasing`:
            return 0.42 + 1.82 * n;
          case `decreasing`:
            return 2.24 - 1.82 * n;
          case `bulge`:
            return 0.42 + 1.82 * Math.sin(Math.PI * n);
          case `constant`:
            return 1.3;
        }
      }),
      (f = 18),
      (p = (e, t, n) => {
        let r = Math.sin((e + 1) * 127.1 + (t + 1) * 311.7 + n);
        return r - Math.floor(r);
      }),
      (m = (e) =>
        Array.from({ length: f }, (t, n) => {
          let r = 0.42 + (n * 9.16) / 17,
            i = d(e, r),
            a = Array.from({ length: 4 }, (e, t) => p(n, t, 19.3)),
            o = a.reduce((e, t) => e + t, 0) / a.length,
            s = a.map((e) => e - o),
            c = Math.sqrt(s.reduce((e, t) => e + t ** 2, 0) / s.length);
          return s
            .map((e) => (e / c) * 0.76)
            .map((e, t) => ({
              x: Number((r + (p(n, t, 73.1) - 0.5) * 0.3).toFixed(3)),
              y: e * i,
            }));
        }).flat()),
      (h = (e) =>
        Array.from({ length: 9 }, (t, n) => {
          let r = 0.5 + (n * 9) / 8,
            i = d(e, r) * (0.82 + p(n, 0, 91.7) * 0.16);
          return [
            { x: Number((r - 0.06).toFixed(3)), y: Number(-i.toFixed(3)) },
            { x: Number((r + 0.06).toFixed(3)), y: Number(i.toFixed(3)) },
          ];
        }).flat()));
  }))();
}
export { g as a, i as c, h as i, o as n, u as o, m as r, a as s, c as t };
//# sourceMappingURL=model-45fb684d19d6.js.map
