import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BINARY_SEARCH_TREE_INSERTION`),
      (n = `binary-search-tree-insertion-v1`),
      (r = {
        insertionSequence: {
          kind: `enum`,
          defaultValue: `mixed`,
          allowedValues: [`mixed`, `balanced`, `ascending`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = [`mixed`, `balanced`, `ascending`]),
      (s = {
        mixed: [30, 10, 40, 20],
        balanced: [20, 10, 30, 40],
        ascending: [10, 20, 30, 40],
      }),
      (c = [104, 52, 44]),
      (l = (e, t) => {
        let n = c[e.depth] ?? c.at(-1) ?? 44;
        return e.x + (t === `left` ? -n : n);
      }),
      (u = (e) => typeof e == `string` && o.some((t) => t === e)),
      (d = (e) => e.map((e) => ({ ...e }))),
      (f = () => ({
        insertionSequence: u(i.parameters.insertionSequence.defaultValue)
          ? i.parameters.insertionSequence.defaultValue
          : `mixed`,
        step: 5,
      })),
      (p = (e) => {
        let t = e[0];
        if (t === void 0) return [];
        let n = Math.min(...e),
          r = Math.max(...e),
          i = [
            {
              depth: 0,
              key: t,
              parent: null,
              side: null,
              x: t === n ? 112 : t === r ? 328 : 220,
            },
          ],
          a = [
            {
              child: null,
              current: null,
              direction: null,
              incoming: e[1] ?? null,
              nodes: d(i),
              path: [],
              phase: `initial`,
            },
          ];
        for (let t of e.slice(1)) {
          let e = 0,
            n = [];
          for (;;) {
            let r = i[e];
            if (!r)
              throw Error(`Binary search tree insertion is missing a node.`);
            let o = t < r.key ? `left` : `right`,
              s = i.findIndex((t) => t.parent === e && t.side === o);
            if (
              (n.push(e),
              a.push({
                child: s >= 0 ? s : null,
                current: e,
                direction: o,
                incoming: t,
                nodes: d(i),
                path: [...n],
                phase: `compare`,
              }),
              s >= 0)
            ) {
              e = s;
              continue;
            }
            let c = i.length;
            (i.push({
              depth: r.depth + 1,
              key: t,
              parent: e,
              side: o,
              x: l(r, o),
            }),
              a.push({
                child: null,
                current: c,
                direction: o,
                incoming: t,
                nodes: d(i),
                path: [...n, c],
                phase: `attach`,
              }));
            break;
          }
        }
        return a;
      }),
      (m = (e) => {
        let t = f(),
          n = u(e.insertionSequence)
            ? e.insertionSequence
            : t.insertionSequence,
          r = s[n],
          i = p(r),
          a = i.length - 1,
          o = Number.isFinite(e.step)
            ? Math.min(Math.max(Math.round(e.step ?? 0), 0), a)
            : t.step,
          c = i[o];
        if (!c)
          throw Error(
            `Binary search tree insertion is missing its active frame.`,
          );
        return {
          frame: c,
          frames: i,
          maxStep: a,
          sequence: r,
          values: { insertionSequence: n, step: o },
        };
      }));
  }))();
}
export { h as a, l as i, m as n, a as o, f as r, i as s, o as t };
//# sourceMappingURL=model-5abcde22832d.js.map
