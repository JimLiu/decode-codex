import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((t = [`single-hill`, `two-hills-and-saddle`, `valley-and-ridge`]),
      (n = Array.from({ length: 10 }, (e, t) => 80 + t * 20)),
      (r = (e, t, n) => Math.min(n, Math.max(t, e))),
      (i = (e, t) => (Number.isFinite(e) ? e : t)),
      (a = (e, t, n, r, i, a) =>
        Math.exp(-(((e - n) / i) ** 2 + ((t - r) / a) ** 2))),
      (o = (e) => ({
        terrain_example: t.includes(e.terrain_example)
          ? e.terrain_example
          : `two-hills-and-saddle`,
        ax: r(i(e.ax, 8), 4, 96),
        ay: r(i(e.ay, 30), 4, 56),
        bx: r(i(e.bx, 92), 4, 96),
        by: r(i(e.by, 30), 4, 56),
      })),
      (s = (e, t, n) => {
        if (e === `single-hill`)
          return 72 + 180 * a(t, n, 54, 31, 28, 21) + 0.15 * (60 - n);
        if (e === `two-hills-and-saddle`)
          return (
            72 +
            154 * a(t, n, 31, 32, 20, 19) +
            138 * a(t, n, 72, 28, 18, 17) +
            14 * a(t, n, 52, 30, 34, 11)
          );
        let r = 31 + 0.1 * (n - 30),
          i = Math.sqrt((t - r) ** 2 + 16) - 4;
        return 56 + 1.45 * (60 - n) + 1.55 * i + 78 * a(t, n, 76, 30, 18, 25);
      }),
      (c = (e, t, n, r) => {
        let i = n === r ? 0.5 : n / (n - r);
        return { x: e.x + (t.x - e.x) * i, y: e.y + (t.y - e.y) * i };
      }),
      (l = (e) => `${Math.round(e.x * 1e4)}:${Math.round(e.y * 1e4)}`),
      (u = (e) => {
        let t = Array.from({ length: 39 }, (t, n) =>
            Array.from({ length: 65 }, (t, r) =>
              s(e, (r / 64) * 100, (n / 38) * 60),
            ),
          ),
          r = [];
        for (let e of n) {
          let n = [];
          for (let r = 0; r < 38; r += 1)
            for (let i = 0; i < 64; i += 1) {
              let a = (i / 64) * 100,
                o = ((i + 1) / 64) * 100,
                s = (r / 38) * 60,
                l = ((r + 1) / 38) * 60,
                u = [
                  { x: a, y: s },
                  { x: o, y: s },
                  { x: o, y: l },
                  { x: a, y: l },
                ],
                d = [
                  t[r][i] - e,
                  t[r][i + 1] - e,
                  t[r + 1][i + 1] - e,
                  t[r + 1][i] - e,
                ],
                f = [];
              for (let e = 0; e < 4; e += 1) {
                let t = (e + 1) % 4;
                d[e] >= 0 != d[t] >= 0 && f.push(c(u[e], u[t], d[e], d[t]));
              }
              f.length === 2
                ? n.push([f[0], f[1]])
                : f.length === 4 && n.push([f[0], f[1]], [f[2], f[3]]);
            }
          let i = new Map();
          n.forEach(([e, t], n) => {
            for (let r of [e, t]) {
              let e = i.get(l(r)) ?? [];
              (e.push(n), i.set(l(r), e));
            }
          });
          let a = new Set();
          for (let t = 0; t < n.length; t += 1) {
            if (a.has(t)) continue;
            a.add(t);
            let o = [...n[t]];
            for (let e of [`end`, `start`])
              for (;;) {
                let t = e === `end` ? o.at(-1) : o[0],
                  r = (i.get(l(t)) ?? []).find((e) => !a.has(e));
                if (r == null) break;
                a.add(r);
                let [s, c] = n[r],
                  u = l(s) === l(t) ? c : s;
                e === `end` ? o.push(u) : o.unshift(u);
              }
            o.length > 1 && r.push({ level: e, points: o });
          }
        }
        return r;
      }),
      (d = (e) => {
        let t = o(e),
          r = Array.from({ length: 181 }, (e, n) => {
            let r = n / 180,
              i = { x: t.ax + (t.bx - t.ax) * r, y: t.ay + (t.by - t.ay) * r };
            return {
              distance: r,
              point: i,
              elevation: s(t.terrain_example, i.x, i.y),
            };
          }),
          i = [];
        for (let e of n)
          for (let t = 1; t < r.length; t += 1) {
            let n = r[t - 1],
              a = r[t],
              o = n.elevation - e,
              s = a.elevation - e;
            if (o >= 0 == s >= 0) continue;
            let l = c(n.point, a.point, o, s),
              u = o / (o - s);
            i.push({
              distance: n.distance + (a.distance - n.distance) * u,
              elevation: e,
              point: l,
            });
          }
        return (
          i.sort((e, t) => e.distance - t.distance),
          {
            state: t,
            samples: r,
            crossings: i,
            minimum: Math.min(...r.map((e) => e.elevation)),
            maximum: Math.max(...r.map((e) => e.elevation)),
          }
        );
      }));
  }))();
}
export { o as a, f as i, d as n, u as r, t };
//# sourceMappingURL=model-adb41ae5837c.js.map
