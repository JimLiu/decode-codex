import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./src-f675cd36b3cb.js";
import { n, o as r, t as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as a } from "./line-5171f1d885cc.js";
import { m as o } from "./step-cc59eba019a7.js";
import { _ as s, d as c } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { n as l, r as u } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  O as d,
  c as f,
  j as p,
  s as m,
  x as h,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as g } from "./chunk-HOUHSVGY-299a8dc88297.js";
import { r as _ } from "./chunk-Q4XR5HBZ-83f39cb6da41.js";
import { r as v } from "./chunk-7BUUIJ7U-e96b99f62157.js";
import { r as y } from "./chunk-OGEWGWER-f5d2871a29ec.js";
import { n as b, t as x } from "./graphlib-29dd066428e4.js";
import { l as S } from "./chunk-32BRIVSS-be4eb8b7135a.js";
import { n as C } from "./chunk-XXDRQBXY-1e484dfc6bf9.js";
import { t as ee } from "./chunk-VR4S4FIN-34143c589935.js";
import { n as te } from "./chunk-C7G6YPKG-7a25e25c572e.js";
import { i as w } from "./chunk-ZGVPDNZ5-e86d85444116.js";
import { r as T } from "./chunk-52WLFC77-7a6e21d81a94.js";
import { n as E } from "./chunk-FWX5IMBZ-af4a7bd5fb20.js";
import { r as D, t as O } from "./dagre-6e57af0b5cc9.js";
import {
  a as k,
  n as A,
  r as j,
  t as M,
} from "./chunk-EX3LRPZG-cd14cac871eb.js";
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (A(),
      C(),
      ee(),
      E(),
      S(),
      T(),
      w(),
      te(),
      v(),
      y(),
      _(),
      g(),
      c(),
      p(),
      i(),
      u(),
      t(),
      O(),
      x(),
      (N = l(
        (e) =>
          e
            .append(`circle`)
            .attr(`class`, `start-state`)
            .attr(`r`, h().state.sizeUnit)
            .attr(`cx`, h().state.padding + h().state.sizeUnit)
            .attr(`cy`, h().state.padding + h().state.sizeUnit),
        `drawStartState`,
      )),
      (P = l(
        (e) =>
          e
            .append(`line`)
            .style(`stroke`, `grey`)
            .style(`stroke-dasharray`, `3`)
            .attr(`x1`, h().state.textHeight)
            .attr(`class`, `divider`)
            .attr(`x2`, h().state.textHeight * 2)
            .attr(`y1`, 0)
            .attr(`y2`, 0),
        `drawDivider`,
      )),
      (F = l((e, t) => {
        let n = e
            .append(`text`)
            .attr(`x`, 2 * h().state.padding)
            .attr(`y`, h().state.textHeight + 2 * h().state.padding)
            .attr(`font-size`, h().state.fontSize)
            .attr(`class`, `state-title`)
            .text(t.id),
          r = n.node().getBBox();
        return (
          e
            .insert(`rect`, `:first-child`)
            .attr(`x`, h().state.padding)
            .attr(`y`, h().state.padding)
            .attr(`width`, r.width + 2 * h().state.padding)
            .attr(`height`, r.height + 2 * h().state.padding)
            .attr(`rx`, h().state.radius),
          n
        );
      }, `drawSimpleState`)),
      (I = l((e, t) => {
        let n = l(function (e, t, n) {
            let r = e
              .append(`tspan`)
              .attr(`x`, 2 * h().state.padding)
              .text(t);
            n || r.attr(`dy`, h().state.textHeight);
          }, `addTspan`),
          r = e
            .append(`text`)
            .attr(`x`, 2 * h().state.padding)
            .attr(`y`, h().state.textHeight + 1.3 * h().state.padding)
            .attr(`font-size`, h().state.fontSize)
            .attr(`class`, `state-title`)
            .text(t.descriptions[0])
            .node()
            .getBBox(),
          i = r.height,
          a = e
            .append(`text`)
            .attr(`x`, h().state.padding)
            .attr(
              `y`,
              i +
                h().state.padding * 0.4 +
                h().state.dividerMargin +
                h().state.textHeight,
            )
            .attr(`class`, `state-description`),
          o = !0,
          s = !0;
        t.descriptions.forEach(function (e) {
          (o || (n(a, e, s), (s = !1)), (o = !1));
        });
        let c = e
            .append(`line`)
            .attr(`x1`, h().state.padding)
            .attr(`y1`, h().state.padding + i + h().state.dividerMargin / 2)
            .attr(`y2`, h().state.padding + i + h().state.dividerMargin / 2)
            .attr(`class`, `descr-divider`),
          u = a.node().getBBox(),
          d = Math.max(u.width, r.width);
        return (
          c.attr(`x2`, d + 3 * h().state.padding),
          e
            .insert(`rect`, `:first-child`)
            .attr(`x`, h().state.padding)
            .attr(`y`, h().state.padding)
            .attr(`width`, d + 2 * h().state.padding)
            .attr(`height`, u.height + i + 2 * h().state.padding)
            .attr(`rx`, h().state.radius),
          e
        );
      }, `drawDescrState`)),
      (L = l((e, t, n) => {
        let r = h().state.padding,
          i = 2 * h().state.padding,
          a = e.node().getBBox(),
          o = a.width,
          s = a.x,
          c = e
            .append(`text`)
            .attr(`x`, 0)
            .attr(`y`, h().state.titleShift)
            .attr(`font-size`, h().state.fontSize)
            .attr(`class`, `state-title`)
            .text(t.id),
          l = c.node().getBBox().width + i,
          u = Math.max(l, o);
        u === o && (u += i);
        let d,
          f = e.node().getBBox();
        (t.doc,
          (d = s - r),
          l > o && (d = (o - u) / 2 + r),
          Math.abs(s - f.x) < r && l > o && (d = s - (l - o) / 2));
        let p = 1 - h().state.textHeight;
        return (
          e
            .insert(`rect`, `:first-child`)
            .attr(`x`, d)
            .attr(`y`, p)
            .attr(`class`, n ? `alt-composit` : `composit`)
            .attr(`width`, u)
            .attr(
              `height`,
              f.height + h().state.textHeight + h().state.titleShift + 1,
            )
            .attr(`rx`, `0`),
          c.attr(`x`, d + r),
          l <= o && c.attr(`x`, s + (u - i) / 2 - l / 2 + r),
          e
            .insert(`rect`, `:first-child`)
            .attr(`x`, d)
            .attr(
              `y`,
              h().state.titleShift - h().state.textHeight - h().state.padding,
            )
            .attr(`width`, u)
            .attr(`height`, h().state.textHeight * 3)
            .attr(`rx`, h().state.radius),
          e
            .insert(`rect`, `:first-child`)
            .attr(`x`, d)
            .attr(
              `y`,
              h().state.titleShift - h().state.textHeight - h().state.padding,
            )
            .attr(`width`, u)
            .attr(`height`, f.height + 3 + 2 * h().state.textHeight)
            .attr(`rx`, h().state.radius),
          e
        );
      }, `addTitleAndBox`)),
      (R = l(
        (e) => (
          e
            .append(`circle`)
            .attr(`class`, `end-state-outer`)
            .attr(`r`, h().state.sizeUnit + h().state.miniPadding)
            .attr(
              `cx`,
              h().state.padding + h().state.sizeUnit + h().state.miniPadding,
            )
            .attr(
              `cy`,
              h().state.padding + h().state.sizeUnit + h().state.miniPadding,
            ),
          e
            .append(`circle`)
            .attr(`class`, `end-state-inner`)
            .attr(`r`, h().state.sizeUnit)
            .attr(`cx`, h().state.padding + h().state.sizeUnit + 2)
            .attr(`cy`, h().state.padding + h().state.sizeUnit + 2)
        ),
        `drawEndState`,
      )),
      (z = l((e, t) => {
        let n = h().state.forkWidth,
          r = h().state.forkHeight;
        if (t.parentId) {
          let e = n;
          ((n = r), (r = e));
        }
        return e
          .append(`rect`)
          .style(`stroke`, `black`)
          .style(`fill`, `black`)
          .attr(`width`, n)
          .attr(`height`, r)
          .attr(`x`, h().state.padding)
          .attr(`y`, h().state.padding);
      }, `drawForkJoinState`)),
      (B = l((e, t, n, r) => {
        let i = 0,
          a = r.append(`text`);
        (a.style(`text-anchor`, `start`), a.attr(`class`, `noteText`));
        let o = e.replace(/\r\n/g, `<br/>`);
        o = o.replace(/\n/g, `<br/>`);
        let s = o.split(m.lineBreakRegex),
          c = 1.25 * h().state.noteMargin;
        for (let e of s) {
          let r = e.trim();
          if (r.length > 0) {
            let e = a.append(`tspan`);
            if ((e.text(r), c === 0)) {
              let t = e.node().getBBox();
              c += t.height;
            }
            ((i += c),
              e.attr(`x`, t + h().state.noteMargin),
              e.attr(`y`, n + i + 1.25 * h().state.noteMargin));
          }
        }
        return { textWidth: a.node().getBBox().width, textHeight: i };
      }, `_drawLongText`)),
      (V = l((e, t) => {
        t.attr(`class`, `state-note`);
        let n = t.append(`rect`).attr(`x`, 0).attr(`y`, h().state.padding),
          { textWidth: r, textHeight: i } = B(e, 0, 0, t.append(`g`));
        return (
          n.attr(`height`, i + 2 * h().state.noteMargin),
          n.attr(`width`, r + h().state.noteMargin * 2),
          n
        );
      }, `drawNote`)),
      (H = l(function (e, t) {
        let n = t.id,
          r = { id: n, label: t.id, width: 0, height: 0 },
          i = e.append(`g`).attr(`id`, n).attr(`class`, `stateGroup`);
        (t.type === `start` && N(i),
          t.type === `end` && R(i),
          (t.type === `fork` || t.type === `join`) && z(i, t),
          t.type === `note` && V(t.note.text, i),
          t.type === `divider` && P(i),
          t.type === "default" && t.descriptions.length === 0 && F(i, t),
          t.type === "default" && t.descriptions.length > 0 && I(i, t));
        let a = i.node().getBBox();
        return (
          (r.width = a.width + 2 * h().state.padding),
          (r.height = a.height + 2 * h().state.padding),
          r
        );
      }, `drawState`)),
      (U = 0),
      (W = l(function (e, t, r) {
        let i = l(function (e) {
          switch (e) {
            case M.relationType.AGGREGATION:
              return `aggregation`;
            case M.relationType.EXTENSION:
              return `extension`;
            case M.relationType.COMPOSITION:
              return `composition`;
            case M.relationType.DEPENDENCY:
              return `dependency`;
          }
        }, `getRelationType`);
        t.points = t.points.filter((e) => !Number.isNaN(e.y));
        let c = t.points,
          u = a()
            .x(function (e) {
              return e.x;
            })
            .y(function (e) {
              return e.y;
            })
            .curve(o),
          f = e
            .append(`path`)
            .attr(`d`, u(c))
            .attr(`id`, `edge` + U)
            .attr(`class`, `transition`),
          p = ``;
        if (
          (h().state.arrowMarkerAbsolute && (p = d(!0)),
          f.attr(
            `marker-end`,
            `url(` + p + `#` + i(M.relationType.DEPENDENCY) + `End)`,
          ),
          r.title !== void 0)
        ) {
          let i = e.append(`g`).attr(`class`, `stateLabel`),
            { x: a, y: o } = s.calcLabelPosition(t.points),
            c = m.getRows(r.title),
            l = 0,
            u = [],
            d = 0,
            f = 0;
          for (let e = 0; e <= c.length; e++) {
            let t = i
                .append(`text`)
                .attr(`text-anchor`, `middle`)
                .text(c[e])
                .attr(`x`, a)
                .attr(`y`, o + l),
              r = t.node().getBBox();
            ((d = Math.max(d, r.width)),
              (f = Math.min(f, r.x)),
              n.info(r.x, a, o + l),
              l === 0 &&
                ((l = t.node().getBBox().height), n.info(`Title height`, l, o)),
              u.push(t));
          }
          let p = l * c.length;
          if (c.length > 1) {
            let e = (c.length - 1) * l * 0.5;
            (u.forEach((t, n) => t.attr(`y`, o + n * l - e)),
              (p = l * c.length));
          }
          let g = i.node().getBBox();
          (i
            .insert(`rect`, `:first-child`)
            .attr(`class`, `box`)
            .attr(`x`, a - d / 2 - h().state.padding / 2)
            .attr(`y`, o - p / 2 - h().state.padding / 2 - 3.5)
            .attr(`width`, d + h().state.padding)
            .attr(`height`, p + h().state.padding),
            n.info(g));
        }
        U++;
      }, `drawEdge`)),
      (K = {}),
      (q = l(function () {}, `setConf`)),
      (J = l(function (e) {
        e.append(`defs`)
          .append(`marker`)
          .attr(`id`, `dependencyEnd`)
          .attr(`refX`, 19)
          .attr(`refY`, 7)
          .attr(`markerWidth`, 20)
          .attr(`markerHeight`, 28)
          .attr(`orient`, `auto`)
          .append(`path`)
          .attr(`d`, `M 19,7 L9,13 L14,7 L9,1 Z`);
      }, `insertMarkers`)),
      (Y = l(function (e, t, i, a) {
        G = h().state;
        let o = h().securityLevel,
          s;
        o === `sandbox` && (s = r(`#i` + t));
        let c = r(o === `sandbox` ? s.nodes()[0].contentDocument.body : `body`),
          l = o === `sandbox` ? s.nodes()[0].contentDocument : document;
        n.debug(`Rendering diagram ` + e);
        let u = c.select(`[id='${t}']`);
        (J(u),
          Z(
            a.db.getRootDoc(),
            u.append(`g`).attr(`id`, t + `-root`),
            void 0,
            !1,
            c,
            l,
            a,
          ));
        let d = G.padding,
          p = u.node().getBBox(),
          m = p.width + d * 2,
          g = p.height + d * 2,
          _ = m * 1.75;
        (f(u, g, _, G.useMaxWidth),
          u.attr(
            `viewBox`,
            `${p.x - G.padding}  ${p.y - G.padding} ` + m + ` ` + g,
          ));
      }, `draw`)),
      (X = l((e) => (e ? e.length * G.fontSizeFactor : 1), `getLabelWidth`)),
      (Z = l((e, t, r, i, a, o, s) => {
        let c = new b({ compound: !0, multigraph: !0 }),
          l,
          u = !0;
        for (l = 0; l < e.length; l++)
          if (e[l].stmt === `relation`) {
            u = !1;
            break;
          }
        (r
          ? c.setGraph({
              rankdir: `LR`,
              multigraph: !0,
              compound: !0,
              ranker: `tight-tree`,
              ranksep: u ? 1 : G.edgeLengthFactor,
              nodeSep: u ? 1 : 50,
              isMultiGraph: !0,
            })
          : c.setGraph({
              rankdir: `TB`,
              multigraph: !0,
              compound: !0,
              ranksep: u ? 1 : G.edgeLengthFactor,
              nodeSep: u ? 1 : 50,
              ranker: `tight-tree`,
              isMultiGraph: !0,
            }),
          c.setDefaultEdgeLabel(function () {
            return {};
          }));
        let d = s.db.getStates(),
          f = s.db.getRelations(),
          p = Object.keys(d);
        for (let e of p) {
          let n = d[e];
          r && (n.parentId = r);
          let l;
          if (n.doc) {
            let e = t.append(`g`).attr(`id`, n.id).attr(`class`, `stateGroup`);
            l = Z(n.doc, e, n.id, !i, a, o, s);
            {
              e = L(e, n, i);
              let t = e.node().getBBox();
              ((l.width = t.width),
                (l.height = t.height + G.padding / 2),
                (K[n.id] = { y: G.compositTitleSize }));
            }
          } else l = H(t, n, c);
          if (n.note) {
            let e = H(
              t,
              {
                descriptions: [],
                id: n.id + `-note`,
                note: n.note,
                type: `note`,
              },
              c,
            );
            (n.note.position === `left of`
              ? (c.setNode(l.id + `-note`, e), c.setNode(l.id, l))
              : (c.setNode(l.id, l), c.setNode(l.id + `-note`, e)),
              c.setParent(l.id, l.id + `-group`),
              c.setParent(l.id + `-note`, l.id + `-group`));
          } else c.setNode(l.id, l);
        }
        n.debug(`Count=`, c.nodeCount(), c);
        let h = 0;
        (f.forEach(function (e) {
          (h++,
            n.debug(`Setting edge`, e),
            c.setEdge(
              e.id1,
              e.id2,
              {
                relation: e,
                width: X(e.title),
                height: G.labelHeight * m.getRows(e.title).length,
                labelpos: `c`,
              },
              `id` + h,
            ));
        }),
          D(c),
          n.debug(`Graph after layout`, c.nodes()));
        let g = t.node();
        c.nodes().forEach(function (e) {
          e !== void 0 && c.node(e) !== void 0
            ? (n.warn(`Node ` + e + `: ` + JSON.stringify(c.node(e))),
              a
                .select(`#` + g.id + ` #` + e)
                .attr(
                  `transform`,
                  `translate(` +
                    (c.node(e).x - c.node(e).width / 2) +
                    `,` +
                    (c.node(e).y + (K[e] ? K[e].y : 0) - c.node(e).height / 2) +
                    ` )`,
                ),
              a
                .select(`#` + g.id + ` #` + e)
                .attr(`data-x-shift`, c.node(e).x - c.node(e).width / 2),
              o
                .querySelectorAll(`#` + g.id + ` #` + e + ` .divider`)
                .forEach((e) => {
                  let t = e.parentElement,
                    n = 0,
                    r = 0;
                  (t &&
                    (t.parentElement && (n = t.parentElement.getBBox().width),
                    (r = parseInt(t.getAttribute(`data-x-shift`), 10)),
                    Number.isNaN(r) && (r = 0)),
                    e.setAttribute(`x1`, 0 - r + 8),
                    e.setAttribute(`x2`, n - r - 8));
                }))
            : n.debug(`No Node ` + e + `: ` + JSON.stringify(c.node(e)));
        });
        let _ = g.getBBox();
        (c.edges().forEach(function (e) {
          e !== void 0 &&
            c.edge(e) !== void 0 &&
            (n.debug(
              `Edge ` + e.v + ` -> ` + e.w + `: ` + JSON.stringify(c.edge(e)),
            ),
            W(t, c.edge(e), c.edge(e).relation));
        }),
          (_ = g.getBBox()));
        let v = { id: r || `root`, label: r || `root`, width: 0, height: 0 };
        return (
          (v.width = _.width + 2 * G.padding),
          (v.height = _.height + 2 * G.padding),
          n.debug(`Doc rendered`, v, c),
          v
        );
      }, `renderDoc`)),
      (Q = {
        parser: j,
        get db() {
          return new M(1);
        },
        renderer: { setConf: q, draw: Y },
        styles: k,
        init: l((e) => {
          ((e.state ||= {}),
            (e.state.arrowMarkerAbsolute = e.arrowMarkerAbsolute));
        }, `init`),
      }));
  }))();
}
$();
export { Q as diagram };
//# sourceMappingURL=stateDiagram-2N3HPSRC-e570fd12f1c5.js.map
