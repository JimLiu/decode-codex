import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((t = [1, 2, 3, 4, 5, 6]),
      (n = { defaultValue: 0, min: 0, max: 1e6 }),
      (r = [n, n, n, n, n, n]),
      (i = { defaultValue: 0, min: 0, max: 6 }),
      (a = {
        count1: n.defaultValue,
        count2: n.defaultValue,
        count3: n.defaultValue,
        count4: n.defaultValue,
        count5: n.defaultValue,
        count6: n.defaultValue,
        lastRoll: i.defaultValue,
      }),
      (o = (e, t) =>
        Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, Math.round(e ?? t.defaultValue)))
          : t.defaultValue),
      (s = (e) => Number.isInteger(e) && e >= 1 && e <= 6),
      (c = (e) => {
        if (!Number.isFinite(e)) return i.defaultValue;
        let t = Math.round(e ?? i.defaultValue);
        return t < i.min || t > i.max ? i.defaultValue : t;
      }),
      (l = (e) => {
        let t = [
            o(e.count1, r[0]),
            o(e.count2, r[1]),
            o(e.count3, r[2]),
            o(e.count4, r[3]),
            o(e.count5, r[4]),
            o(e.count6, r[5]),
          ],
          n = c(e.lastRoll),
          a = s(n) && t[n - 1] > 0 ? n : i.defaultValue;
        return {
          count1: t[0],
          count2: t[1],
          count3: t[2],
          count4: t[3],
          count5: t[4],
          count6: t[5],
          lastRoll: a,
        };
      }),
      (u = (e) => {
        let t = l(e),
          n = [t.count1, t.count2, t.count3, t.count4, t.count5, t.count6];
        return {
          counts: n,
          lastRoll: s(t.lastRoll) ? t.lastRoll : null,
          maximumCount: Math.max(0, ...n),
          totalRolls: n.reduce((e, t) => e + t, 0),
        };
      }),
      (d = (e) => {
        let t = Math.min(Math.max(e(), 0), 1 - 2 ** -52);
        return Math.floor(t * 6) + 1;
      }),
      (f = (e, t, n) => {
        let i = l(e),
          a = [i.count1, i.count2, i.count3, i.count4, i.count5, i.count6],
          o = Math.max(0, Math.floor(t)),
          s = i.lastRoll;
        for (let e = 0; e < o; e += 1) {
          let e = d(n),
            t = r[e - 1];
          ((a[e - 1] = Math.min(t.max, (a[e - 1] ?? t.defaultValue) + 1)),
            (s = e));
        }
        return {
          count1: a[0] ?? 0,
          count2: a[1] ?? 0,
          count3: a[2] ?? 0,
          count4: a[3] ?? 0,
          count5: a[4] ?? 0,
          count6: a[5] ?? 0,
          lastRoll: s,
        };
      }));
  }))();
}
export { p as a, u as i, a as n, f as r, t };
//# sourceMappingURL=model-dc14533cccec.js.map
