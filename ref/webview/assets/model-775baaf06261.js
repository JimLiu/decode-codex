import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BINARY_HEAP_OPERATIONS`),
      (n = `binary-heap-operations-v1`),
      (r = {
        heap_kind: {
          kind: `enum`,
          defaultValue: `min-heap`,
          allowedValues: [`min-heap`, `max-heap`],
        },
        initial_operation: {
          kind: `enum`,
          defaultValue: `insert`,
          allowedValues: [`insert`, `remove-root`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (a(),
      (o = i.parameters.heap_kind),
      (s = i.parameters.initial_operation),
      (c = (e, t) =>
        Math.min(
          Math.max(Math.round(Number.isFinite(e) ? (e ?? 0) : 0), 0),
          t,
        )),
      (l = (e) => (e === `max-heap` ? `max-heap` : `min-heap`)),
      (u = (e) => (e === `remove-root` ? `remove-root` : `insert`)),
      (d = () => ({
        heap_kind: l(o.defaultValue),
        initial_operation: u(s.defaultValue),
        step: 0,
      })),
      (f = (e) =>
        e === `min-heap`
          ? [4, 7, 6, 10, 15, 12, 13]
          : [16, 13, 14, 10, 5, 8, 7]),
      (p = (e) => (e === `min-heap` ? 4 : 16)),
      (m = (e, t, n) => (e === `min-heap` ? t < n : t > n)),
      (h = (
        e,
        t,
        {
          activeIndex: n = null,
          chosenIndex: r = null,
          comparisonIndices: i = [],
          direction: a = null,
          removedKey: o = null,
          shouldSwap: s = null,
          swapCount: c = 0,
        } = {},
      ) => ({
        activeIndex: n,
        chosenIndex: r,
        comparisonIndices: i,
        direction: a,
        heap: [...e],
        phase: t,
        removedKey: o,
        shouldSwap: s,
        swapCount: c,
      })),
      (g = (e) => {
        let t = f(e),
          n = [h(t, `initial`)];
        t.push(p(e));
        let r = t.length - 1,
          i = 0;
        for (
          n.push(h(t, `append`, { activeIndex: r, direction: `up` }));
          r > 0;

        ) {
          let a = Math.floor((r - 1) / 2),
            o = t[r],
            s = t[a];
          if (o === void 0 || s === void 0)
            throw Error(`Binary heap insertion comparison is missing a key.`);
          let c = m(e, o, s);
          if (
            (n.push(
              h(t, `compare`, {
                activeIndex: r,
                comparisonIndices: [a],
                direction: `up`,
                shouldSwap: c,
                swapCount: i,
              }),
            ),
            !c)
          )
            break;
          ((t[r] = s),
            (t[a] = o),
            (r = a),
            (i += 1),
            n.push(
              h(t, `swap`, {
                activeIndex: r,
                comparisonIndices: [r * 2 + 1],
                direction: `up`,
                swapCount: i,
              }),
            ));
        }
        return (n.push(h(t, `complete`, { activeIndex: r, swapCount: i })), n);
      }),
      (_ = (e) => {
        let t = f(e),
          n = t[0],
          r = t.pop();
        if (n === void 0 || r === void 0)
          throw Error(`Binary heap removal requires a root and a last leaf.`);
        let i = [h(f(e), `initial`, { removedKey: n })];
        t[0] = r;
        let a = 0,
          o = 0;
        for (
          i.push(
            h(t, `replace`, {
              activeIndex: a,
              direction: `down`,
              removedKey: n,
            }),
          );
          ;

        ) {
          let r = a * 2 + 1,
            s = r + 1,
            c = t[r],
            l = t[s],
            u = t[a];
          if (c === void 0 || u === void 0) break;
          let d = l !== void 0 && m(e, l, c) ? s : r,
            f = t[d];
          if (f === void 0)
            throw Error(`Binary heap removal is missing the chosen child.`);
          let p = m(e, f, u);
          if (
            (i.push(
              h(t, `compare`, {
                activeIndex: a,
                chosenIndex: d,
                comparisonIndices: l === void 0 ? [r] : [r, s],
                direction: `down`,
                removedKey: n,
                shouldSwap: p,
                swapCount: o,
              }),
            ),
            !p)
          )
            break;
          ((t[a] = f),
            (t[d] = u),
            (a = d),
            (o += 1),
            i.push(
              h(t, `swap`, {
                activeIndex: a,
                comparisonIndices: [Math.floor((a - 1) / 2)],
                direction: `down`,
                removedKey: n,
                swapCount: o,
              }),
            ));
        }
        return (
          i.push(
            h(t, `complete`, { activeIndex: a, removedKey: n, swapCount: o }),
          ),
          i
        );
      }),
      (v = (e, t) => {
        let n = t === `insert` ? g(e) : _(e),
          r = n[0];
        if (!r)
          throw Error(`Binary heap trace did not create an initial frame.`);
        return [r, ...n.slice(1)];
      }),
      (y = (e) => {
        let t = l(e.heap_kind),
          n = u(e.initial_operation),
          r = v(t, n),
          i = r.length - 1,
          a = c(e.step, i);
        return {
          frame: r[a] ?? r[0],
          frames: r,
          maxStep: i,
          values: { heap_kind: t, initial_operation: n, step: a },
        };
      }));
  }))();
}
export { i as a, a as i, d as n, b as r, y as t };
//# sourceMappingURL=model-775baaf06261.js.map
