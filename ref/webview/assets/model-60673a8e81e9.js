import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CORRELATION_MATRIX`),
      (n = `correlation-matrix-v1`),
      (r = {
        exampleContext: {
          kind: `enum`,
          defaultValue: `body-measurements`,
          allowedValues: [
            `body-measurements`,
            `vehicle-features`,
            `student-survey`,
          ],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = [`body-measurements`, `vehicle-features`, `student-survey`]),
      (s =
        o.find((e) => e === i.parameters.exampleContext.defaultValue) ?? o[0]),
      (c = [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 2],
        [1, 3],
        [2, 3],
      ]),
      (l = {
        "body-measurements": {
          variableKeys: [`height`, `weight`, `arm-span`, `pulse`],
          observations: [
            [151, 49, 150, 77],
            [155, 54, 157, 65],
            [158, 53, 157, 84],
            [161, 58, 162, 70],
            [164, 57, 163, 81],
            [167, 63, 169, 68],
            [170, 65, 169, 86],
            [173, 68, 174, 73],
            [176, 70, 178, 79],
            [179, 76, 178, 66],
            [182, 77, 184, 83],
            [186, 84, 185, 72],
          ],
        },
        "vehicle-features": {
          variableKeys: [`weight`, `power`, `economy`, `zero-to-sixty-time`],
          observations: [
            [2200, 105, 39, 10.7],
            [2400, 132, 36, 9.6],
            [2600, 120, 35, 10.1],
            [2800, 166, 33, 8.7],
            [3e3, 158, 31, 9.1],
            [3200, 197, 29, 7.8],
            [3400, 184, 28, 8.2],
            [3600, 228, 25, 7.1],
            [3800, 214, 24, 7.5],
            [4e3, 256, 21, 6.7],
            [4200, 245, 20, 7],
            [4400, 289, 18, 6.1],
          ],
        },
        "student-survey": {
          variableKeys: [`study-time`, `score`, `sleep`, `screen-time`],
          observations: [
            [1, 54, 8.5, 7.5],
            [2, 62, 7.2, 6.8],
            [3, 59, 8, 6.4],
            [4, 69, 6.5, 5.9],
            [5, 66, 7.8, 5.6],
            [6, 75, 7, 5.2],
            [7, 73, 8.3, 4.9],
            [8, 82, 6.8, 4.5],
            [9, 79, 7.5, 4],
            [10, 88, 6.3, 3.6],
            [11, 85, 8.1, 3.2],
            [12, 93, 7.3, 2.8],
          ],
        },
      }),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = (e, t, n) => {
        let r = e.reduce((e, n) => e + n[t], 0) / e.length,
          i = e.reduce((e, t) => e + t[n], 0) / e.length,
          a = 0,
          o = 0,
          s = 0;
        return (
          e.forEach((e) => {
            let c = e[t] - r,
              l = e[n] - i;
            ((a += c * l), (o += c ** 2), (s += l ** 2));
          }),
          u(a / Math.sqrt(o * s), -1, 1)
        );
      }),
      (f = (e, t) => {
        let n = e.map((e) => e[t]),
          r = Math.min(...n),
          i = Math.max(...n);
        return n.map((e) => ((e - r) / (i - r)) * 10);
      }),
      (p = (e) => {
        let t = o.includes(e.exampleContext) ? e.exampleContext : s,
          n = Number.isFinite(e.selectedPair)
            ? u(Math.round(e.selectedPair ?? 0), 0, c.length - 1)
            : 0,
          r = c[n] ?? c[0],
          i = l[t],
          a = i.variableKeys.map((e, t) =>
            i.variableKeys.map((e, n) =>
              t === n ? 1 : d(i.observations, t, n),
            ),
          ),
          p = f(i.observations, r[0]),
          m = f(i.observations, r[1]);
        return {
          exampleContext: t,
          variableKeys: i.variableKeys,
          matrix: a,
          pair: r,
          pairIndex: n,
          points: p.map((e, t) => ({ x: e, y: m[t] })),
          correlation: a[r[0]][r[1]],
        };
      }));
  }))();
}
export { m as a, p as i, o as n, a as o, c as r, i as s, s as t };
//# sourceMappingURL=model-60673a8e81e9.js.map
