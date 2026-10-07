import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `DECISION_TREE_CLASSIFICATION_PATH`),
      (n = `decision-tree-classification-path-v1`),
      (r = {
        x1: { kind: `number`, defaultValue: 5.5, min: 0, max: 10 },
        x2: { kind: `number`, defaultValue: 3.5, min: 0, max: 10 },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = i.parameters.x1),
      (s = i.parameters.x2),
      (c = {
        x1: { min: o.min, max: o.max, step: 0.1, defaultValue: o.defaultValue },
        x2: { min: s.min, max: s.max, step: 0.1, defaultValue: s.defaultValue },
      }),
      (l = { lowX1: 4, highX2: 6, highX1: 7 }),
      (u = { x1: c.x1.defaultValue, x2: c.x2.defaultValue }),
      (d = (e, t, n) => Math.min(Math.max(e, t), n)),
      (f = (e, t) => {
        let n = Number.isFinite(e) ? e : t.defaultValue;
        return d(n, t.min, t.max);
      }),
      (p = (e) => ({ x1: f(e.x1, c.x1), x2: f(e.x2, c.x2) })),
      (m = (e, t, n, r) => ({
        record: e,
        classLabel: t,
        leafId: n,
        regionId: n,
        steps: r,
        visitedNodeIds: r.map((e) => e.nodeId),
      })),
      (h = (e) => {
        let t = p(e),
          n = { nodeId: `x1-low`, test: `x1 < 4`, outcome: t.x1 < l.lowX1 };
        if (n.outcome) return m(t, `A`, `left-a`, [n]);
        let r = { nodeId: `x2-high`, test: `x2 > 6`, outcome: t.x2 > l.highX2 };
        if (r.outcome) return m(t, `A`, `upper-a`, [n, r]);
        let i = { nodeId: `x1-high`, test: `x1 > 7`, outcome: t.x1 > l.highX1 };
        return i.outcome
          ? m(t, `A`, `right-a`, [n, r, i])
          : m(t, `B`, `center-b`, [n, r, i]);
      }));
  }))();
}
export { g as a, i as c, h as i, c as n, p as o, l as r, a as s, u as t };
//# sourceMappingURL=model-23fec778784f.js.map
