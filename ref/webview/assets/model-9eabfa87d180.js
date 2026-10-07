import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ARRAY_QUEUE_FRONT_REAR`),
      (n = `array-queue-front-rear-v1`),
      (r = {
        mode: {
          kind: `enum`,
          defaultValue: `linear`,
          allowedValues: [`linear`, `circular`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (a(),
      (o = i.parameters.mode),
      (s = (e) => (o.allowedValues.includes(e) ? e : o.defaultValue)),
      (c = (e) =>
        e === `initial` || e === `enqueue` || e === `dequeue` || e === `reset`),
      (l = (e) => {
        if (typeof e != `string`) return null;
        let t = e.trim();
        return t ? t.slice(0, 4) : null;
      }),
      (u = (e, t, n) =>
        Math.min(
          Math.max(
            typeof e == `number` && Number.isFinite(e) ? Math.round(e) : t,
            t,
          ),
          n,
        )),
      (d = (e) => {
        let t = Math.max(0, Math.round(e));
        return t < 26 ? String.fromCharCode(65 + t) : `${t + 1}`;
      }),
      (f = (e = s(o.defaultValue)) => ({
        mode: e,
        slots: [`A`, `B`, `C`, null, null, null],
        front: 0,
        rear: 2,
        count: 3,
        nextItemNumber: 3,
        lastEvent: `initial`,
        lastItem: null,
        wrappedPointer: null,
      })),
      (p = (e, t) => {
        let n = Array.from({ length: 6 }, (t, n) => l(e.slots?.[n])),
          r = u(e.count, 0, 6),
          i = u(e.front, 0, 5),
          a = Array.from({ length: r }, (e, r) => {
            let a = t === `circular` ? (i + r) % 6 : i + r;
            return a < 6 ? n[a] : null;
          });
        if (a.length === r && a.every((e) => e !== null)) return a;
        let o =
          t === `circular` &&
          Number.isInteger(e.front) &&
          (e.front ?? -1) >= 0 &&
          (e.front ?? 6) < 6
            ? (e.front ?? 0)
            : 0;
        return Array.from({ length: 6 }, (e, t) => n[(o + t) % 6])
          .filter((e) => e !== null)
          .slice(0, 6);
      }),
      (m = (e) => {
        let t = s(e.mode),
          n = p(e, t),
          r = n.length,
          i = [, , , , , ,].fill(null),
          a = -1,
          o = -1;
        if (r > 0) {
          let s = u(e.front, 0, 5);
          ((a = t === `linear` ? Math.min(s, 6 - r) : s),
            n.forEach((e, n) => {
              let r = t === `circular` ? (a + n) % 6 : a + n;
              i[r] = e;
            }),
            (o = t === `circular` ? (a + r - 1) % 6 : a + r - 1));
        }
        return {
          mode: t,
          slots: i,
          front: a,
          rear: o,
          count: r,
          nextItemNumber: u(e.nextItemNumber, 0, 999),
          lastEvent: c(e.lastEvent) ? e.lastEvent : `initial`,
          lastItem: l(e.lastItem),
          wrappedPointer:
            e.wrappedPointer === `front` || e.wrappedPointer === `rear`
              ? e.wrappedPointer
              : null,
        };
      }),
      (h = (e) => {
        let t = m(e);
        return t.mode === `circular`
          ? t.count === 6
          : t.count === 6 || t.rear === 5;
      }),
      (g = (e) => {
        let t = m(e);
        return t.count === 0
          ? `empty`
          : t.count === 6
            ? `full`
            : t.mode === `linear` && t.rear === 5
              ? `rear-at-last-index`
              : `ready`;
      }),
      (_ = (e) => {
        let t = m(e);
        if (h(t)) return t;
        let n = d(t.nextItemNumber),
          r =
            t.count === 0
              ? 0
              : t.mode === `circular`
                ? (t.rear + 1) % 6
                : t.rear + 1,
          i = [...t.slots];
        return (
          (i[r] = n),
          {
            ...t,
            slots: i,
            front: t.count === 0 ? r : t.front,
            rear: r,
            count: t.count + 1,
            nextItemNumber: t.nextItemNumber + 1,
            lastEvent: `enqueue`,
            lastItem: n,
            wrappedPointer:
              t.mode === `circular` && t.count > 0 && r < t.rear
                ? `rear`
                : null,
          }
        );
      }),
      (v = (e) => {
        let t = m(e);
        if (t.count === 0) return t;
        let n = t.slots[t.front],
          r = [...t.slots];
        if (((r[t.front] = null), t.count === 1))
          return {
            ...t,
            slots: r,
            front: -1,
            rear: -1,
            count: 0,
            lastEvent: `dequeue`,
            lastItem: n,
            wrappedPointer: null,
          };
        let i = t.mode === `circular` ? (t.front + 1) % 6 : t.front + 1;
        return {
          ...t,
          slots: r,
          front: i,
          count: t.count - 1,
          lastEvent: `dequeue`,
          lastItem: n,
          wrappedPointer: t.mode === `circular` && i < t.front ? `front` : null,
        };
      }),
      (y = (e) => ({ ...f(e), lastEvent: `reset` })));
  }))();
}
export {
  d as a,
  h as c,
  s as d,
  a as f,
  _ as i,
  y as l,
  f as n,
  g as o,
  i as p,
  v as r,
  b as s,
  o as t,
  m as u,
};
//# sourceMappingURL=model-9eabfa87d180.js.map
