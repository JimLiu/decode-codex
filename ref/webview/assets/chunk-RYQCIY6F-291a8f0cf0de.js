import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { a as r, o as i } from "./union-2f12e2dfc01f.js";
import { a, n as o, o as s, t as c } from "./map-3ea4bc6d7205.js";
import { n as l, r as u } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import { n as d, r as f, t as p } from "./graphlib-29dd066428e4.js";
function m(e) {
  return a(e, h);
}
var h;
function g() {
  return (g = e(() => {
    (s(), (h = 4));
  }))();
}
function _(e) {
  var t = {
    options: {
      directed: e.isDirected(),
      multigraph: e.isMultigraph(),
      compound: e.isCompound(),
    },
    nodes: v(e),
    edges: y(e),
  };
  return (i(e.graph()) || (t.value = m(e.graph())), t);
}
function v(e) {
  return o(e.nodes(), function (t) {
    var n = e.node(t),
      r = e.parent(t),
      a = { v: t };
    return (i(n) || (a.value = n), i(r) || (a.parent = r), a);
  });
}
function y(e) {
  return o(e.edges(), function (t) {
    var n = e.edge(t),
      r = { v: t.v, w: t.w };
    return (i(t.name) || (r.name = t.name), i(n) || (r.value = n), r);
  });
}
function b() {
  return (b = e(() => {
    (r(), g(), c(), f());
  }))();
}
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (n(),
      u(),
      p(),
      b(),
      (x = new Map()),
      (S = new Map()),
      (C = new Map()),
      (w = l(() => {
        (S.clear(), C.clear(), x.clear());
      }, `clear`)),
      (T = l((e, n) => {
        let r = S.get(n) || [];
        return (
          t.trace(`In isDescendant`, n, ` `, e, ` = `, r.includes(e)),
          r.includes(e)
        );
      }, `isDescendant`)),
      (E = l((e, n) => {
        let r = S.get(n) || [];
        return (
          t.info(`Descendants of `, n, ` is `, r),
          t.info(`Edge is `, e),
          e.v === n || e.w === n
            ? !1
            : r
              ? r.includes(e.v) || T(e.v, n) || T(e.w, n) || r.includes(e.w)
              : (t.debug(`Tilt, `, n, `,not in descendants`), !1)
        );
      }, `edgeInCluster`)),
      (D = l((e, n, r, i) => {
        t.warn(`Copying children of `, e, `root`, i, `data`, n.node(e), i);
        let a = n.children(e) || [];
        (e !== i && a.push(e),
          t.warn(`Copying (nodes) clusterId`, e, `nodes`, a),
          a.forEach((a) => {
            if (n.children(a).length > 0) D(a, n, r, i);
            else {
              let o = n.node(a);
              (t.info(`cp `, a, ` to `, i, ` with parent `, e),
                r.setNode(a, o),
                i !== n.parent(a) &&
                  (t.warn(`Setting parent`, a, n.parent(a)),
                  r.setParent(a, n.parent(a))),
                e !== i && a !== e
                  ? (t.debug(`Setting parent`, a, e), r.setParent(a, e))
                  : (t.info(`In copy `, e, `root`, i, `data`, n.node(e), i),
                    t.debug(
                      `Not Setting parent for node=`,
                      a,
                      `cluster!==rootId`,
                      e !== i,
                      `node!==clusterId`,
                      a !== e,
                    )));
              let s = n.edges(a);
              (t.debug(`Copying Edges`, s),
                s.forEach((a) => {
                  t.info(`Edge`, a);
                  let o = n.edge(a.v, a.w, a.name);
                  t.info(`Edge data`, o, i);
                  try {
                    if (E(a, i)) {
                      let e = S.get(i) || [],
                        s = e.includes(a.v) || T(a.v, i) || a.v === i,
                        c = e.includes(a.w) || T(a.w, i) || a.w === i;
                      if (s && c)
                        (t.info(`Copying as `, a.v, a.w, o, a.name),
                          r.setEdge(a.v, a.w, o, a.name),
                          t.info(
                            `newGraph edges `,
                            r.edges(),
                            r.edge(r.edges()[0]),
                          ));
                      else {
                        let e = s ? i : a.v,
                          r = c ? i : a.w;
                        (t.info(
                          `Rebinding cross-boundary edge as `,
                          e,
                          r,
                          o,
                          a.name,
                        ),
                          n.setEdge(e, r, o, a.name));
                      }
                    } else
                      t.info(
                        `Skipping copy of edge `,
                        a.v,
                        `-->`,
                        a.w,
                        ` rootId: `,
                        i,
                        ` clusterId:`,
                        e,
                      );
                  } catch (e) {
                    t.error(e);
                  }
                }));
            }
            (t.debug(`Removing node`, a), n.removeNode(a));
          }));
      }, `copy`)),
      (O = l((e, t) => {
        let n = t.children(e),
          r = [...n];
        for (let i of n) (C.set(i, e), (r = [...r, ...O(i, t)]));
        return r;
      }, `extractDescendants`)),
      (k = l((e, t, n) => {
        let r = e.edges().filter((e) => e.v === t || e.w === t),
          i = e.edges().filter((e) => e.v === n || e.w === n),
          a = r.map((e) => ({
            v: e.v === t ? n : e.v,
            w: e.w === t ? t : e.w,
          })),
          o = i.map((e) => ({ v: e.v, w: e.w }));
        return a.filter((e) => o.some((t) => e.v === t.v && e.w === t.w));
      }, `findCommonEdges`)),
      (A = l((e, n, r) => {
        let i = n.children(e);
        if ((t.trace(`Searching children of id `, e, i), i.length < 1))
          return e;
        let a;
        for (let e of i) {
          let t = A(e, n, r),
            i = k(n, r, t);
          if (t) {
            if (i.length > 0) a = t;
            else return t;
          }
        }
        return a;
      }, `findNonClusterChild`)),
      (j = l(
        (e) =>
          !x.has(e) || !x.get(e).externalConnections
            ? e
            : x.has(e)
              ? x.get(e).id
              : e,
        `getAnchorId`,
      )),
      (M = l((e, n) => {
        if (!e || n > 10) {
          t.debug(`Opting out, no graph `);
          return;
        }
        (t.debug(`Opting in, graph `),
          e.nodes().forEach(function (n) {
            e.children(n).length > 0 &&
              (t.warn(
                `Cluster identified`,
                n,
                ` Replacement id in edges: `,
                A(n, e, n),
              ),
              S.set(n, O(n, e)),
              x.set(n, { id: A(n, e, n), clusterData: e.node(n) }));
          }),
          e.nodes().forEach(function (n) {
            let r = e.children(n),
              i = e.edges();
            r.length > 0
              ? (t.debug(`Cluster identified`, n, S),
                i.forEach((e) => {
                  T(e.v, n) ^ T(e.w, n) &&
                    (t.warn(`Edge: `, e, ` leaves cluster `, n),
                    t.warn(`Descendants of XXX `, n, `: `, S.get(n)),
                    (x.get(n).externalConnections = !0));
                }))
              : t.debug(`Not a cluster `, n, S);
          }));
        for (let t of x.keys()) {
          let n = x.get(t).id,
            r = e.parent(n);
          r !== t &&
            x.has(r) &&
            !x.get(r).externalConnections &&
            (x.get(t).id = r);
          let i = e.edges().some((e) => e.v === t);
          if (n && x.get(t)?.externalConnections && i && I(e, n, t)) {
            let r = L(e, t, e.parent(n));
            r && (x.get(t).id = r);
          }
        }
        (e.edges().forEach(function (n) {
          let r = e.edge(n);
          (t.warn(`Edge ` + n.v + ` -> ` + n.w + `: ` + JSON.stringify(n)),
            t.warn(
              `Edge ` + n.v + ` -> ` + n.w + `: ` + JSON.stringify(e.edge(n)),
            ));
          let i = n.v,
            a = n.w;
          if (
            (t.warn(
              `Fix XXX`,
              x,
              `ids:`,
              n.v,
              n.w,
              `Translating: `,
              x.get(n.v),
              ` --- `,
              x.get(n.w),
            ),
            x.get(n.v) || x.get(n.w))
          ) {
            if (
              (t.warn(`Fixing and trying - removing XXX`, n.v, n.w, n.name),
              (i = j(n.v)),
              (a = j(n.w)),
              e.removeEdge(n.v, n.w, n.name),
              i !== n.v)
            ) {
              let t = e.parent(i);
              ((x.get(t).externalConnections = !0), (r.fromCluster = n.v));
            }
            if (a !== n.w) {
              let t = e.parent(a);
              ((x.get(t).externalConnections = !0), (r.toCluster = n.w));
            }
            (t.warn(`Fix Replacing with XXX`, i, a, n.name),
              e.setEdge(i, a, r, n.name));
          }
        }),
          t.warn(`Adjusted Graph`, _(e)),
          N(e, 0),
          t.trace(x));
      }, `adjustClustersAndEdges`)),
      (N = l((e, n) => {
        if ((t.warn(`extractor - `, n, _(e), e.children(`D`)), n > 10)) {
          t.error(`Bailing out`);
          return;
        }
        let r = e.nodes(),
          i = !1;
        for (let t of r) {
          let n = e.children(t);
          i ||= n.length > 0;
        }
        if (!i) {
          t.debug(`Done, no node has children`, e.nodes());
          return;
        }
        t.debug(`Nodes = `, r, n);
        for (let i of r)
          if (
            (t.debug(
              `Extracting node`,
              i,
              x,
              x.has(i) && !x.get(i).externalConnections,
              !e.parent(i),
              e.node(i),
              e.children(`D`),
              ` Depth `,
              n,
            ),
            !x.has(i))
          )
            t.debug(`Not a cluster`, i, n);
          else if (
            x.get(i)?.clusterData?.explicitDir &&
            e.children(i) &&
            e.children(i).length > 0
          ) {
            t.warn(
              `Cluster with explicit dir, creating subgraph for children`,
              i,
              n,
            );
            let r = x.get(i).clusterData.dir,
              a = new d({ multigraph: !0, compound: !0 })
                .setGraph({
                  rankdir: r,
                  nodesep: 50,
                  ranksep: 50,
                  marginx: 8,
                  marginy: 8,
                })
                .setDefaultEdgeLabel(function () {
                  return {};
                });
            D(i, e, a, i);
            let o = e.node(i) || {};
            (e.setNode(i, {
              ...o,
              clusterNode: !0,
              id: i,
              clusterData: x.get(i).clusterData,
              label: x.get(i).label,
              graph: a,
            }),
              t.warn(
                `Subgraph for cluster with explicit dir created:`,
                i,
                _(a),
              ));
          } else if (
            !x.get(i).externalConnections &&
            e.children(i) &&
            e.children(i).length > 0
          ) {
            t.warn(
              `Cluster without external connections, without a parent and with children`,
              i,
              n,
            );
            let r = e.graph().rankdir === `TB` ? `LR` : `TB`;
            x.get(i)?.clusterData?.dir &&
              ((r = x.get(i).clusterData.dir),
              t.warn(`Fixing dir`, x.get(i).clusterData.dir, r));
            let a = new d({ multigraph: !0, compound: !0 })
              .setGraph({
                rankdir: r,
                nodesep: 50,
                ranksep: 50,
                marginx: 8,
                marginy: 8,
              })
              .setDefaultEdgeLabel(function () {
                return {};
              });
            D(i, e, a, i);
            let o = e.node(i) || {};
            (e.setNode(i, {
              ...o,
              clusterNode: !0,
              id: i,
              clusterData: x.get(i).clusterData,
              label: x.get(i).label,
              graph: a,
            }),
              t.debug(`Old graph after copy`, _(e)));
          } else
            (t.warn(
              `Cluster ** `,
              i,
              ` **not meeting the criteria !externalConnections:`,
              !x.get(i).externalConnections,
              ` no parent: `,
              !e.parent(i),
              ` children `,
              e.children(i) && e.children(i).length > 0,
              e.children(`D`),
              n,
            ),
              t.debug(x));
        ((r = e.nodes()), t.warn(`New list of nodes`, r));
        for (let i of r) {
          let r = e.node(i);
          (t.warn(` Now next level`, i, r),
            r?.clusterNode && N(r.graph, n + 1));
        }
      }, `extractor`)),
      (P = l((e, t) => {
        if (t.length === 0) return [];
        let n = Object.assign([], t);
        return (
          t.forEach((t) => {
            let r = P(e, e.children(t));
            n = [...n, ...r];
          }),
          n
        );
      }, `sorter`)),
      (F = l((e) => P(e, e.children()), `sortNodesByHierarchy`)),
      (I = l((e, t, n) => {
        let r = e.parent(t);
        for (; r && r !== n; ) {
          let t = x.get(r);
          if (t && !t.externalConnections) return !0;
          r = e.parent(r);
        }
        return !1;
      }, `isNodeInExtractableCluster`)),
      (L = l((e, t, n) => {
        let r = e.children(t) ?? [];
        for (let i of r) {
          if (i === n || T(i, n)) continue;
          let r = A(i, e, t);
          if (r && !I(e, r, t)) return r;
        }
        return null;
      }, `findSafeAnchorNode`)));
  }))();
}
export { R as a, _ as c, A as i, w as n, F as o, x as r, b as s, M as t };
//# sourceMappingURL=chunk-RYQCIY6F-291a8f0cf0de.js.map
