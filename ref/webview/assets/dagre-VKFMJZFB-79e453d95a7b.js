import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { d as r } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import {
  a as i,
  c as a,
  i as o,
  n as s,
  o as c,
  r as l,
  s as u,
  t as d,
} from "./chunk-RYQCIY6F-291a8f0cf0de.js";
import { n as f, r as p } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import { j as m, x as h } from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as g } from "./chunk-HOUHSVGY-299a8dc88297.js";
import { r as _ } from "./chunk-Q4XR5HBZ-83f39cb6da41.js";
import { r as v } from "./chunk-7BUUIJ7U-e96b99f62157.js";
import { n as y, r as b } from "./chunk-OGEWGWER-f5d2871a29ec.js";
import { n as x, t as S } from "./graphlib-29dd066428e4.js";
import { n as C } from "./chunk-C7G6YPKG-7a25e25c572e.js";
import {
  a as w,
  d as T,
  i as E,
  l as D,
  n as O,
  o as k,
  t as A,
  u as j,
} from "./chunk-ZGVPDNZ5-e86d85444116.js";
import {
  a as M,
  i as N,
  o as P,
  r as F,
  s as I,
  t as L,
} from "./chunk-52WLFC77-7a6e21d81a94.js";
import { r as R, t as z } from "./dagre-6e57af0b5cc9.js";
var B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (i(),
      F(),
      E(),
      C(),
      v(),
      b(),
      _(),
      g(),
      r(),
      m(),
      n(),
      p(),
      z(),
      u(),
      S(),
      (B = f((e, t, n) => Math.max(t, Math.min(n, e)), `clamp`)),
      (V = f((e = `TB`) => {
        switch (e) {
          case `BT`:
            return `bottom`;
          case `LR`:
            return `right`;
          case `RL`:
            return `left`;
          default:
            return `top`;
        }
      }, `getDefaultSelfLoopSide`)),
      (H = f(
        (e) =>
          e === `flowchart` || e === `flowchart-v2` || e === `stateDiagram`,
        `shouldMergeSelfLoopSegments`,
      )),
      (U = f((e, t, n, r, i) => {
        let a = [],
          o = new Set();
        if (
          (n.forEach(({ start: e, end: t }) => {
            (e !== r && o.add(e), t !== r && o.add(t));
          }),
          o.forEach((t) => {
            let n = e.node(t);
            typeof n?.x == `number` && typeof n?.y == `number` && a.push(n);
          }),
          a.length === 0 &&
            n.forEach(({ edge: e }) => {
              (e.points ?? []).forEach((e) => {
                typeof e?.x == `number` && typeof e?.y == `number` && a.push(e);
              });
            }),
          a.length === 0)
        )
          return V(i);
        let s = a.reduce(
            (e, t) => ({ x: e.x + t.x / a.length, y: e.y + t.y / a.length }),
            { x: 0, y: 0 },
          ),
          c = s.x - t.x,
          l = s.y - t.y;
        return Math.abs(c) > Math.abs(l)
          ? c > 0
            ? `right`
            : `left`
          : Math.abs(l) > 0
            ? l > 0
              ? `bottom`
              : `top`
            : V(i);
      }, `getSelfLoopSide`)),
      (W = f((e, t = `top`, n = 0, r = 0) => {
        let i = e.x,
          a = e.y - n,
          o = e.width / 2,
          s = e.height / 2,
          c = Math.max(36, Math.min(100, e.width * 0.8)),
          l = B(Math.max(r, e.width * 0.35), 36, c),
          u = B(Math.min(e.width, e.height) * 0.45, 24, 48);
        switch (t) {
          case `bottom`: {
            let e = a + s;
            return [
              { x: i - l / 2, y: e },
              { x: i - l / 2, y: e + u },
              { x: i + l / 2, y: e + u },
              { x: i + l / 2, y: e },
            ];
          }
          case `right`: {
            let e = i + o;
            return [
              { x: e, y: a - l / 2 },
              { x: e + u, y: a - l / 2 },
              { x: e + u, y: a + l / 2 },
              { x: e, y: a + l / 2 },
            ];
          }
          case `left`: {
            let e = i - o;
            return [
              { x: e, y: a - l / 2 },
              { x: e - u, y: a - l / 2 },
              { x: e - u, y: a + l / 2 },
              { x: e, y: a + l / 2 },
            ];
          }
          default: {
            let e = a - s;
            return [
              { x: i - l / 2, y: e },
              { x: i - l / 2, y: e - u },
              { x: i + l / 2, y: e - u },
              { x: i + l / 2, y: e },
            ];
          }
        }
      }, `getSelfLoopPoints`)),
      (G = f((e, t, n = `top`, r = 0, i = {}) => {
        let a = e.x,
          o = e.y - r,
          s = i.width ?? 0,
          c = i.height ?? 0;
        switch (n) {
          case `bottom`:
            return { x: a, y: Math.max(...t.map((e) => e.y)) + c / 2 + 4 };
          case `right`:
            return { x: Math.max(...t.map((e) => e.x)) + s / 2 + 4, y: o };
          case `left`:
            return { x: Math.min(...t.map((e) => e.x)) - s / 2 - 4, y: o };
          default:
            return { x: a, y: Math.min(...t.map((e) => e.y)) - c / 2 - 4 };
        }
      }, `getSelfLoopLabelPosition`)),
      (K = f((e, t = 0, { mergeSelfLoops: n = !0 } = {}) => {
        let r = new Map(),
          i = [],
          a = e.graph()?.rankdir;
        return (
          e.edges().forEach((t) => {
            let a = e.edge(t);
            if (n && a.selfLoop) {
              let e = a.selfLoop.id;
              (r.has(e) || r.set(e, []),
                r.get(e).push({ edge: a, start: t.v, end: t.w }));
            } else i.push({ edge: a, start: t.v, end: t.w });
          }),
          r.forEach((n) => {
            if (n.length !== 3) {
              n.forEach((e) => i.push(e));
              return;
            }
            n.sort((e, t) => e.edge.selfLoop.order - t.edge.selfLoop.order);
            let [r, o, s] = n,
              c =
                r.edge.originalEdge ??
                o.edge.originalEdge ??
                s.edge.originalEdge ??
                o.edge,
              l = e.node(c.start);
            if (!l) {
              n.forEach((e) => i.push(e));
              return;
            }
            let u = { width: o.edge.width, height: o.edge.height },
              d = U(e, l, n, c.start, a),
              f = W(l, d, t, u.width ?? 0),
              p = G(l, f, d, t, u),
              m = {
                ...o.edge,
                ...c,
                id: c.id,
                points: f,
                start: c.start,
                end: c.end,
                x: p.x,
                y: p.y,
                width: u.width,
                height: u.height,
                labelStyle: o.edge.labelStyle,
                fromCluster:
                  r.edge.fromCluster ??
                  o.edge.fromCluster ??
                  s.edge.fromCluster,
                toCluster:
                  r.edge.toCluster ?? o.edge.toCluster ?? s.edge.toCluster,
              };
            (delete m.selfLoop,
              delete m.originalEdge,
              i.push({ edge: m, start: m.start, end: m.end }));
          }),
          i
        );
      }, `getEdgesToRender`)),
      (q = f(async (e, n, r, i, s, u) => {
        t.warn(`Graph in recursive render:XAX`, a(n), s);
        let d = n.graph().rankdir;
        t.trace(`Dir in recursive render - dir:`, d);
        let p = e.insert(`g`).attr(`class`, `root`);
        (n.nodes()
          ? t.info(`Recursive render XXX`, n.nodes())
          : t.info(`No nodes found for`, n),
          n.edges().length > 0 &&
            t.info(`Recursive edges`, n.edge(n.edges()[0])));
        let m = p.insert(`g`).attr(`class`, `clusters`),
          h = p.insert(`g`).attr(`class`, `edgePaths`),
          g = p.insert(`g`).attr(`class`, `edgeLabels`),
          _ = p.insert(`g`).attr(`class`, `nodes`),
          v = H(r);
        (await Promise.all(
          n.nodes().map(async function (e) {
            let a = n.node(e);
            if (s !== void 0) {
              let r = JSON.parse(JSON.stringify(s.clusterData));
              (t.trace(
                `Setting data for parent cluster XXX
 Node.id = `,
                e,
                `
 data=`,
                r.height,
                `
Parent cluster`,
                s.height,
              ),
                n.setNode(s.id, r),
                n.parent(e) ||
                  (t.trace(`Setting parent`, e, s.id),
                  n.setParent(e, s.id, r)));
            }
            if (
              (t.info(
                `(Insert) Node XXX` + e + `: ` + JSON.stringify(n.node(e)),
              ),
              a?.clusterNode)
            ) {
              t.info(`Cluster identified XBX`, e, a.width, n.node(e));
              let { ranksep: o, nodesep: s } = n.graph();
              a.graph.setGraph({
                ...a.graph.graph(),
                ranksep: o + 25,
                nodesep: s,
              });
              let c = await q(_, a.graph, r, i, n.node(e), u),
                l = c.elem;
              (T(a, l),
                (a.diff = c.diff || 0),
                t.info(
                  `New compound node after recursive render XAX`,
                  e,
                  `width`,
                  a.width,
                  `height`,
                  a.height,
                ),
                j(l, a));
            } else
              n.children(e).length > 0
                ? (t.trace(
                    `Cluster - the non recursive path XBX`,
                    e,
                    a.id,
                    a,
                    a.width,
                    `Graph:`,
                    n,
                  ),
                  t.trace(o(a.id, n)),
                  l.set(a.id, { id: o(a.id, n), node: a }))
                : (t.trace(
                    `Node - the non recursive path XAX`,
                    e,
                    _,
                    n.node(e),
                    d,
                  ),
                  await k(_, n.node(e), { config: u, dir: d }));
          }),
        ),
          await f(async () => {
            let e = n.edges().map(async function (e) {
              let r = n.edge(e.v, e.w, e.name);
              if (
                (t.info(
                  `Edge ` + e.v + ` -> ` + e.w + `: ` + JSON.stringify(e),
                ),
                t.info(
                  `Edge ` + e.v + ` -> ` + e.w + `: `,
                  e,
                  ` `,
                  JSON.stringify(n.edge(e)),
                ),
                t.info(
                  `Fix`,
                  l,
                  `ids:`,
                  e.v,
                  e.w,
                  `Translating: `,
                  l.get(e.v),
                  l.get(e.w),
                ),
                v && r.selfLoop)
              ) {
                if (r.selfLoop.order !== 1) return;
                let e = r.id;
                ((r.id = r.selfLoop.id), await M(g, r), (r.id = e));
                return;
              }
              await M(g, r);
            });
            await Promise.all(e);
          }, `processEdges`)(),
          t.info(`Graph before layout:`, JSON.stringify(a(n))),
          t.info(`############################################# XXX`),
          t.info(`###                Layout                 ### XXX`),
          t.info(`############################################# XXX`),
          R(n),
          t.info(`Graph after layout:`, JSON.stringify(a(n))));
        let b = 0,
          { subGraphTitleTotalMargin: x } = y(u);
        await Promise.all(
          c(n).map(async function (e) {
            let r = n.node(e);
            if (
              (t.info(
                `Position XBX => ` + e + `: (` + r.x,
                `,` + r.y,
                `) width: `,
                r.width,
                ` height: `,
                r.height,
              ),
              r?.clusterNode)
            )
              ((r.y += x),
                t.info(
                  `A tainted cluster node XBX1`,
                  e,
                  r.id,
                  r.width,
                  r.height,
                  r.x,
                  r.y,
                  n.parent(e),
                ),
                (l.get(r.id).node = r),
                D(r));
            else if (n.children(e).length > 0) {
              (t.info(
                `A pure cluster node XBX1`,
                e,
                r.id,
                r.x,
                r.y,
                r.width,
                r.height,
                n.parent(e),
              ),
                (r.height += x),
                n.node(r.parentId));
              let i = r?.padding / 2 || 0,
                a = r?.labelBBox?.height || 0,
                o = a - i || 0;
              (t.debug(`OffsetY`, o, `labelHeight`, a, `halfPadding`, i),
                await w(m, r),
                (l.get(r.id).node = r));
            } else {
              let e = n.node(r.parentId);
              ((r.y += x / 2),
                t.info(
                  `A regular node XBX1 - using the padding`,
                  r.id,
                  `parent`,
                  r.parentId,
                  r.width,
                  r.height,
                  r.x,
                  r.y,
                  `offsetY`,
                  r.offsetY,
                  `parent`,
                  e,
                  e?.offsetY,
                  r,
                ),
                D(r));
            }
          }),
        );
        let S = x / 2;
        return (
          K(n, S, { mergeSelfLoops: v }).forEach(function ({
            edge: e,
            start: a,
            end: o,
          }) {
            (t.info(`Edge ` + a + ` -> ` + o + `: ` + JSON.stringify(e), e),
              e.points.forEach((e) => (e.y += S)));
            let s = n.node(a),
              c = n.node(o),
              u = N(h, e, l, r, s, c, i);
            I(e, u);
          }),
          n.nodes().forEach(function (e) {
            let r = n.node(e);
            (t.info(e, r.type, r.diff), r.isGroup && (b = r.diff));
          }),
          t.warn(`Returning from recursive render XAX`, p, b),
          { elem: p, diff: b }
        );
      }, `recursiveRender`)),
      (J = f(async (e, n) => {
        let r = new x({ multigraph: !0, compound: !0 })
            .setGraph({
              rankdir: e.direction,
              nodesep:
                e.config?.nodeSpacing ||
                e.config?.flowchart?.nodeSpacing ||
                e.nodeSpacing,
              ranksep:
                e.config?.rankSpacing ||
                e.config?.flowchart?.rankSpacing ||
                e.rankSpacing,
              marginx: 8,
              marginy: 8,
            })
            .setDefaultEdgeLabel(function () {
              return {};
            }),
          i = n.select(`g`);
        (P(i, e.markers, e.type, e.diagramId),
          O(),
          L(),
          A(),
          s(),
          e.nodes.forEach((e) => {
            (r.setNode(e.id, { ...e }),
              e.parentId && r.setParent(e.id, e.parentId));
          }),
          t.debug(`Edges:`, e.edges),
          e.edges.forEach((e) => {
            if (e.start === e.end) {
              let t = e.start,
                n = t + `---` + t + `---1`,
                i = t + `---` + t + `---2`,
                a = r.node(t);
              (r.setNode(n, {
                domId: n,
                id: n,
                parentId: a.parentId,
                labelStyle: ``,
                label: ``,
                padding: 0,
                shape: `labelRect`,
                style: ``,
                width: 10,
                height: 10,
              }),
                r.setParent(n, a.parentId),
                r.setNode(i, {
                  domId: i,
                  id: i,
                  parentId: a.parentId,
                  labelStyle: ``,
                  padding: 0,
                  shape: `labelRect`,
                  label: ``,
                  style: ``,
                  width: 10,
                  height: 10,
                }),
                r.setParent(i, a.parentId));
              let o = structuredClone(e),
                s = structuredClone(e),
                c = structuredClone(e),
                l = structuredClone(e);
              ((s.originalEdge = o),
                (s.selfLoop = { id: o.id, order: 0 }),
                (c.originalEdge = o),
                (c.selfLoop = { id: o.id, order: 1 }),
                (l.originalEdge = o),
                (l.selfLoop = { id: o.id, order: 2 }),
                (s.label = ``),
                (s.arrowTypeEnd = `none`),
                (s.endLabelLeft = ``),
                (s.endLabelRight = ``),
                (s.startLabelLeft = ``),
                (s.id = t + `-cyclic-special-1`),
                (c.startLabelRight = ``),
                (c.startLabelLeft = ``),
                (c.endLabelLeft = ``),
                (c.endLabelRight = ``),
                (c.arrowTypeStart = `none`),
                (c.arrowTypeEnd = `none`),
                (c.id = t + `-cyclic-special-mid`),
                (l.label = ``),
                (l.startLabelRight = ``),
                (l.startLabelLeft = ``),
                (l.arrowTypeStart = `none`),
                a.isGroup && ((s.fromCluster = t), (l.toCluster = t)),
                (l.id = t + `-cyclic-special-2`),
                (l.arrowTypeStart = `none`),
                r.setEdge(t, n, s, t + `-cyclic-special-0`),
                r.setEdge(n, i, c, t + `-cyclic-special-1`),
                r.setEdge(i, t, l, t + `-cyclic-special-2`));
            } else r.setEdge(e.start, e.end, { ...e }, e.id);
          }),
          t.warn(`Graph at first:`, JSON.stringify(a(r))),
          d(r),
          t.warn(`Graph after XAX:`, JSON.stringify(a(r))));
        let o = h();
        await q(i, r, e.type, e.diagramId, void 0, o);
      }, `render`)));
  }))();
}
Y();
export { K as getEdgesToRender, J as render };
//# sourceMappingURL=dagre-VKFMJZFB-79e453d95a7b.js.map
