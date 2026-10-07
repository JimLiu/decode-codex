import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BUBBLE_SORT`),
      (n = `bubble-sort-v1`),
      (r = {
        initialOrder: {
          kind: `enum`,
          defaultValue: `mixed`,
          allowedValues: [`mixed`, `reversed`, `nearly_sorted`, `few_swaps`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    if (
      (a(),
      (o = (e) =>
        e === `mixed` ||
        e === `reversed` ||
        e === `nearly_sorted` ||
        e === `few_swaps`),
      (s = i.parameters.initialOrder.allowedValues),
      !s.every(o))
    )
      throw Error(`Bubble sort manifest contains an unsupported initial order`);
    if (((c = i.parameters.initialOrder.defaultValue), !o(c)))
      throw Error(`Bubble sort manifest contains an invalid default order`);
    ((l = { allowedValues: s, defaultValue: c }),
      (u = { initialOrder: l.defaultValue, shuffleIndex: 0, step: 0 }),
      (d = {
        mixed: [5, 2, 7, 1, 6, 3, 4],
        reversed: [7, 6, 5, 4, 3, 2, 1],
        nearly_sorted: [1, 2, 3, 5, 4, 6, 7],
        few_swaps: [1, 3, 2, 4, 6, 5, 7],
      }),
      (f = (e, t, n) =>
        Number.isFinite(e) ? Math.min(Math.max(Math.round(e), t), n) : t),
      (p = (e) => (o(e) && l.allowedValues.includes(e) ? e : u.initialOrder)),
      (m = (e) => ({
        initialOrder: p(e.initialOrder),
        shuffleIndex: f(e.shuffleIndex ?? u.shuffleIndex, 0, 2 ** 53 - 1),
        step: f(e.step ?? u.step, 0, 2 ** 53 - 1),
      })),
      (h = (e) => (Math.imul(e, 1664525) + 1013904223) >>> 0),
      (g = (e) => {
        let t = [...d.mixed].sort((e, t) => e - t),
          n = (e ^ 2654435769) >>> 0;
        for (let e = t.length - 1; e > 0; --e) {
          n = h(n);
          let r = n % (e + 1);
          [t[e], t[r]] = [t[r], t[e]];
        }
        return t;
      }),
      (_ = (e) => {
        let t = m(e);
        if (t.shuffleIndex === 0) return [...d[t.initialOrder]];
        let n = g(t.shuffleIndex),
          r = t.shuffleIndex === 1 ? d[t.initialOrder] : g(t.shuffleIndex - 1);
        return n.every((e, t) => e === r[t]) ? [...n.slice(1), n[0]] : n;
      }),
      (v = (e) => {
        if (e.length < 2) return [];
        let t = [...e],
          n = [],
          r = t.length,
          i = 1;
        for (; r > 1; ) {
          let e = [...t],
            a = !1;
          for (let o = 0; o < r - 1; o += 1) {
            let s = t[o],
              c = t[o + 1],
              l = s > c,
              u = Math.max(s, c);
            (l && ((t[o] = c), (t[o + 1] = s), (a = !0)),
              n.push({
                candidateValue: u,
                comparisonIndex: o,
                didSwap: l,
                kind: `comparison`,
                leftValue: s,
                pass: i,
                passStartValues: e,
                rightValue: c,
                sortedStart: r,
                unsortedEnd: r,
                values: [...t],
              }));
          }
          --r;
          let o = !a,
            s = r <= 1,
            c = o || s;
          if (
            (n.push({
              completionReason: o ? `no-swaps` : s ? `all-fixed` : null,
              fixedValue: t[r],
              kind: c ? `sorted` : `pass-complete`,
              pass: i,
              passHadSwaps: a,
              passStartValues: e,
              sortedStart: c ? 0 : r,
              values: [...t],
            }),
            c)
          )
            break;
          i += 1;
        }
        return n;
      }),
      (y = (e) => {
        let t = m(e),
          n = v(_(t)),
          r = f(t.step, 0, Math.max(0, n.length - 1));
        return { safeValues: { ...t, step: r }, state: n[r], timeline: n };
      }),
      (b = (e, t) => {
        let n = f(t, 0, Math.max(0, e.length - 1)),
          r = e[n]?.kind === `comparison` ? n : n + 1;
        for (let t = r; t < e.length; t += 1)
          if (e[t].kind !== `comparison`) return t;
        return n;
      }));
  }))();
}
export { a, x as i, y as n, i as o, b as r, u as t };
//# sourceMappingURL=model-37272c97cf25.js.map
