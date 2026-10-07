import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { o as t, r as n } from "./address-utils-9482ac1b51ec.js";
function r(e, t, n) {
  let r = e.get(t);
  r ? r.push(n) : e.set(t, [n]);
}
function i(e, t) {
  return (
    e.rowMin <= t.rowMax &&
    e.rowMax >= t.rowMin &&
    e.colMin <= t.colMax &&
    e.colMax >= t.colMin
  );
}
function a(e, t) {
  let n = { ...e },
    r = !0;
  for (; r; ) {
    r = !1;
    for (let e of t) {
      if (!i(n, e)) continue;
      let t = Math.min(n.rowMin, e.rowMin),
        a = Math.max(n.rowMax, e.rowMax),
        o = Math.min(n.colMin, e.colMin),
        s = Math.max(n.colMax, e.colMax);
      (t !== n.rowMin || a !== n.rowMax || o !== n.colMin || s !== n.colMax) &&
        (Object.assign(n, { rowMin: t, rowMax: a, colMin: o, colMax: s }),
        (r = !0));
    }
  }
  return n;
}
var o;
function s() {
  return (s = e(() => {
    (n(),
      (o = class {
        bounds;
        #e = new Map();
        #t = new Map();
        #n = new Map();
        constructor(e) {
          let n = [];
          for (let i of e) {
            let e = i.startAddress;
            if (!e) continue;
            let a = i.endAddress ?? e,
              o = t(`${e}:${a}`);
            if (!o) continue;
            let s = Math.min(o.bounds.startRow, o.bounds.endRow),
              c = Math.max(o.bounds.startRow, o.bounds.endRow),
              l = Math.min(o.bounds.startCol, o.bounds.endCol),
              u = Math.max(o.bounds.startCol, o.bounds.endCol),
              d = { rowMin: s, rowMax: c, colMin: l, colMax: u };
            n.push(d);
            for (let e = s; e <= c; e += 1) r(this.#e, e, d);
            for (let e = s + 1; e <= c; e += 1)
              r(this.#t, e, { colMin: l, colMax: u });
            for (let e = l + 1; e <= u; e += 1)
              r(this.#n, e, { rowMin: s, rowMax: c });
          }
          this.bounds = n;
        }
        findBoundsForCell(e, t) {
          let n = this.#e.get(e);
          if (n && n.length !== 0)
            return n.find((e) => t >= e.colMin && t <= e.colMax);
        }
        boundaryCrossesHorizontally(e, t) {
          let n = this.#t.get(e);
          if (!n || n.length === 0) return !1;
          for (let e of n) if (t >= e.colMin && t <= e.colMax) return !0;
          return !1;
        }
        boundaryCrossesVertically(e, t) {
          let n = this.#n.get(t);
          if (!n || n.length === 0) return !1;
          for (let t of n) if (e >= t.rowMin && e <= t.rowMax) return !0;
          return !1;
        }
        rangesIntersecting(e) {
          let t = [],
            n = new Set();
          for (let r = e.rowMin; r <= e.rowMax; r += 1) {
            let a = this.#e.get(r);
            if (a)
              for (let r of a) n.has(r) || (n.add(r), i(r, e) && t.push(r));
          }
          return t;
        }
      }));
  }))();
}
export { a as n, s as r, o as t };
//# sourceMappingURL=merged-range-index-40f5524b9dda.js.map
