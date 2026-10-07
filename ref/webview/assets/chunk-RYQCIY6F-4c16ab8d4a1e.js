import { F as e, k as t } from "./presentation-2d2953ab876c.js";
import { n } from "./src-379c362fdf1f.js";
import { r } from "./union-5a693e552c13.js";
import { n as i } from "./chunk-Y2CYZVJY-ec17b93e265e.js";
import { t as a } from "./graphlib-fb4d6385a887.js";
var o = 4;
function s(t) {
  return e(t, o);
}
function c(e) {
  var t = {
    options: {
      directed: e.isDirected(),
      multigraph: e.isMultigraph(),
      compound: e.isCompound(),
    },
    nodes: l(e),
    edges: u(e),
  };
  return (r(e.graph()) || (t.value = s(e.graph())), t);
}
function l(e) {
  return t(e.nodes(), function (t) {
    var n = e.node(t),
      i = e.parent(t),
      a = { v: t };
    return (r(n) || (a.value = n), r(i) || (a.parent = i), a);
  });
}
function u(e) {
  return t(e.edges(), function (t) {
    var n = e.edge(t),
      i = { v: t.v, w: t.w };
    return (r(t.name) || (i.name = t.name), r(n) || (i.value = n), i);
  });
}
var d = new Map(),
  f = new Map(),
  p = new Map(),
  m = i(() => {
    (f.clear(), p.clear(), d.clear());
  }, `clear`),
  h = i((e, t) => {
    let r = f.get(t) || [];
    return (
      n.trace(`In isDescendant`, t, ` `, e, ` = `, r.includes(e)),
      r.includes(e)
    );
  }, `isDescendant`),
  g = i((e, t) => {
    let r = f.get(t) || [];
    return (
      n.info(`Descendants of `, t, ` is `, r),
      n.info(`Edge is `, e),
      e.v === t || e.w === t
        ? !1
        : r
          ? r.includes(e.v) || h(e.v, t) || h(e.w, t) || r.includes(e.w)
          : (n.debug(`Tilt, `, t, `,not in descendants`), !1)
    );
  }, `edgeInCluster`),
  _ = i((e, t, r, i) => {
    n.warn(`Copying children of `, e, `root`, i, `data`, t.node(e), i);
    let a = t.children(e) || [];
    (e !== i && a.push(e),
      n.warn(`Copying (nodes) clusterId`, e, `nodes`, a),
      a.forEach((a) => {
        if (t.children(a).length > 0) _(a, t, r, i);
        else {
          let o = t.node(a);
          (n.info(`cp `, a, ` to `, i, ` with parent `, e),
            r.setNode(a, o),
            i !== t.parent(a) &&
              (n.warn(`Setting parent`, a, t.parent(a)),
              r.setParent(a, t.parent(a))),
            e !== i && a !== e
              ? (n.debug(`Setting parent`, a, e), r.setParent(a, e))
              : (n.info(`In copy `, e, `root`, i, `data`, t.node(e), i),
                n.debug(
                  `Not Setting parent for node=`,
                  a,
                  `cluster!==rootId`,
                  e !== i,
                  `node!==clusterId`,
                  a !== e,
                )));
          let s = t.edges(a);
          (n.debug(`Copying Edges`, s),
            s.forEach((a) => {
              n.info(`Edge`, a);
              let o = t.edge(a.v, a.w, a.name);
              n.info(`Edge data`, o, i);
              try {
                if (g(a, i)) {
                  let e = f.get(i) || [],
                    s = e.includes(a.v) || h(a.v, i) || a.v === i,
                    c = e.includes(a.w) || h(a.w, i) || a.w === i;
                  if (s && c)
                    (n.info(`Copying as `, a.v, a.w, o, a.name),
                      r.setEdge(a.v, a.w, o, a.name),
                      n.info(
                        `newGraph edges `,
                        r.edges(),
                        r.edge(r.edges()[0]),
                      ));
                  else {
                    let e = s ? i : a.v,
                      r = c ? i : a.w;
                    (n.info(
                      `Rebinding cross-boundary edge as `,
                      e,
                      r,
                      o,
                      a.name,
                    ),
                      t.setEdge(e, r, o, a.name));
                  }
                } else
                  n.info(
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
                n.error(e);
              }
            }));
        }
        (n.debug(`Removing node`, a), t.removeNode(a));
      }));
  }, `copy`),
  v = i((e, t) => {
    let n = t.children(e),
      r = [...n];
    for (let i of n) (p.set(i, e), (r = [...r, ...v(i, t)]));
    return r;
  }, `extractDescendants`),
  y = i((e, t, n) => {
    let r = e.edges().filter((e) => e.v === t || e.w === t),
      i = e.edges().filter((e) => e.v === n || e.w === n),
      a = r.map((e) => ({ v: e.v === t ? n : e.v, w: e.w === t ? t : e.w })),
      o = i.map((e) => ({ v: e.v, w: e.w }));
    return a.filter((e) => o.some((t) => e.v === t.v && e.w === t.w));
  }, `findCommonEdges`),
  b = i((e, t, r) => {
    let i = t.children(e);
    if ((n.trace(`Searching children of id `, e, i), i.length < 1)) return e;
    let a;
    for (let e of i) {
      let n = b(e, t, r),
        i = y(t, r, n);
      if (n) {
        if (i.length > 0) a = n;
        else return n;
      }
    }
    return a;
  }, `findNonClusterChild`),
  x = i(
    (e) =>
      !d.has(e) || !d.get(e).externalConnections
        ? e
        : d.has(e)
          ? d.get(e).id
          : e,
    `getAnchorId`,
  ),
  S = i((e, t) => {
    if (!e || t > 10) {
      n.debug(`Opting out, no graph `);
      return;
    }
    (n.debug(`Opting in, graph `),
      e.nodes().forEach(function (t) {
        e.children(t).length > 0 &&
          (n.warn(
            `Cluster identified`,
            t,
            ` Replacement id in edges: `,
            b(t, e, t),
          ),
          f.set(t, v(t, e)),
          d.set(t, { id: b(t, e, t), clusterData: e.node(t) }));
      }),
      e.nodes().forEach(function (t) {
        let r = e.children(t),
          i = e.edges();
        r.length > 0
          ? (n.debug(`Cluster identified`, t, f),
            i.forEach((e) => {
              h(e.v, t) ^ h(e.w, t) &&
                (n.warn(`Edge: `, e, ` leaves cluster `, t),
                n.warn(`Descendants of XXX `, t, `: `, f.get(t)),
                (d.get(t).externalConnections = !0));
            }))
          : n.debug(`Not a cluster `, t, f);
      }));
    for (let t of d.keys()) {
      let n = d.get(t).id,
        r = e.parent(n);
      r !== t && d.has(r) && !d.get(r).externalConnections && (d.get(t).id = r);
      let i = e.edges().some((e) => e.v === t);
      if (n && d.get(t)?.externalConnections && i && E(e, n, t)) {
        let r = D(e, t, e.parent(n));
        r && (d.get(t).id = r);
      }
    }
    (e.edges().forEach(function (t) {
      let r = e.edge(t);
      (n.warn(`Edge ` + t.v + ` -> ` + t.w + `: ` + JSON.stringify(t)),
        n.warn(
          `Edge ` + t.v + ` -> ` + t.w + `: ` + JSON.stringify(e.edge(t)),
        ));
      let i = t.v,
        a = t.w;
      if (
        (n.warn(
          `Fix XXX`,
          d,
          `ids:`,
          t.v,
          t.w,
          `Translating: `,
          d.get(t.v),
          ` --- `,
          d.get(t.w),
        ),
        d.get(t.v) || d.get(t.w))
      ) {
        if (
          (n.warn(`Fixing and trying - removing XXX`, t.v, t.w, t.name),
          (i = x(t.v)),
          (a = x(t.w)),
          e.removeEdge(t.v, t.w, t.name),
          i !== t.v)
        ) {
          let n = e.parent(i);
          ((d.get(n).externalConnections = !0), (r.fromCluster = t.v));
        }
        if (a !== t.w) {
          let n = e.parent(a);
          ((d.get(n).externalConnections = !0), (r.toCluster = t.w));
        }
        (n.warn(`Fix Replacing with XXX`, i, a, t.name),
          e.setEdge(i, a, r, t.name));
      }
    }),
      n.warn(`Adjusted Graph`, c(e)),
      C(e, 0),
      n.trace(d));
  }, `adjustClustersAndEdges`),
  C = i((e, t) => {
    if ((n.warn(`extractor - `, t, c(e), e.children(`D`)), t > 10)) {
      n.error(`Bailing out`);
      return;
    }
    let r = e.nodes(),
      i = !1;
    for (let t of r) {
      let n = e.children(t);
      i ||= n.length > 0;
    }
    if (!i) {
      n.debug(`Done, no node has children`, e.nodes());
      return;
    }
    n.debug(`Nodes = `, r, t);
    for (let i of r)
      if (
        (n.debug(
          `Extracting node`,
          i,
          d,
          d.has(i) && !d.get(i).externalConnections,
          !e.parent(i),
          e.node(i),
          e.children(`D`),
          ` Depth `,
          t,
        ),
        !d.has(i))
      )
        n.debug(`Not a cluster`, i, t);
      else if (
        d.get(i)?.clusterData?.explicitDir &&
        e.children(i) &&
        e.children(i).length > 0
      ) {
        n.warn(
          `Cluster with explicit dir, creating subgraph for children`,
          i,
          t,
        );
        let r = d.get(i).clusterData.dir,
          o = new a({ multigraph: !0, compound: !0 })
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
        _(i, e, o, i);
        let s = e.node(i) || {};
        (e.setNode(i, {
          ...s,
          clusterNode: !0,
          id: i,
          clusterData: d.get(i).clusterData,
          label: d.get(i).label,
          graph: o,
        }),
          n.warn(`Subgraph for cluster with explicit dir created:`, i, c(o)));
      } else if (
        !d.get(i).externalConnections &&
        e.children(i) &&
        e.children(i).length > 0
      ) {
        n.warn(
          `Cluster without external connections, without a parent and with children`,
          i,
          t,
        );
        let r = e.graph().rankdir === `TB` ? `LR` : `TB`;
        d.get(i)?.clusterData?.dir &&
          ((r = d.get(i).clusterData.dir),
          n.warn(`Fixing dir`, d.get(i).clusterData.dir, r));
        let o = new a({ multigraph: !0, compound: !0 })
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
        _(i, e, o, i);
        let s = e.node(i) || {};
        (e.setNode(i, {
          ...s,
          clusterNode: !0,
          id: i,
          clusterData: d.get(i).clusterData,
          label: d.get(i).label,
          graph: o,
        }),
          n.debug(`Old graph after copy`, c(e)));
      } else
        (n.warn(
          `Cluster ** `,
          i,
          ` **not meeting the criteria !externalConnections:`,
          !d.get(i).externalConnections,
          ` no parent: `,
          !e.parent(i),
          ` children `,
          e.children(i) && e.children(i).length > 0,
          e.children(`D`),
          t,
        ),
          n.debug(d));
    ((r = e.nodes()), n.warn(`New list of nodes`, r));
    for (let i of r) {
      let r = e.node(i);
      (n.warn(` Now next level`, i, r), r?.clusterNode && C(r.graph, t + 1));
    }
  }, `extractor`),
  w = i((e, t) => {
    if (t.length === 0) return [];
    let n = Object.assign([], t);
    return (
      t.forEach((t) => {
        let r = w(e, e.children(t));
        n = [...n, ...r];
      }),
      n
    );
  }, `sorter`),
  T = i((e) => w(e, e.children()), `sortNodesByHierarchy`),
  E = i((e, t, n) => {
    let r = e.parent(t);
    for (; r && r !== n; ) {
      let t = d.get(r);
      if (t && !t.externalConnections) return !0;
      r = e.parent(r);
    }
    return !1;
  }, `isNodeInExtractableCluster`),
  D = i((e, t, n) => {
    let r = e.children(t) ?? [];
    for (let i of r) {
      if (i === n || h(i, n)) continue;
      let r = b(i, e, t);
      if (r && !E(e, r, t)) return r;
    }
    return null;
  }, `findSafeAnchorNode`);
export { T as a, b as i, m as n, c as o, d as r, S as t };
//# sourceMappingURL=chunk-RYQCIY6F-4c16ab8d4a1e.js.map
