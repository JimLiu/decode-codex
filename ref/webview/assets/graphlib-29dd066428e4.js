import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Gt as t,
  Kt as n,
  Ut as r,
  Wt as i,
  a,
  at as o,
  c as s,
  d as c,
  f as l,
  i as u,
  l as d,
  m as f,
  n as p,
  o as m,
  ot as h,
  p as g,
  r as _,
  s as v,
  t as y,
  u as b,
} from "./union-2f12e2dfc01f.js";
function x(e, t) {
  e[t] ? e[t]++ : (e[t] = 1);
}
function S(e, t) {
  --e[t] || delete e[t];
}
function C(e, t, n, r) {
  var i = `` + t,
    a = `` + n;
  if (!e && i > a) {
    var o = i;
    ((i = a), (a = o));
  }
  return i + O + a + O + (m(r) ? E : r);
}
function w(e, t, n, r) {
  var i = `` + t,
    a = `` + n;
  if (!e && i > a) {
    var o = i;
    ((i = a), (a = o));
  }
  var s = { v: i, w: a };
  return (r && (s.name = r), s);
}
function T(e, t) {
  return C(e, t.v, t.w, t.name);
}
var E, D, O, k;
function A() {
  return (A = e(() => {
    (i(),
      t(),
      o(),
      l(),
      v(),
      f(),
      a(),
      y(),
      d(),
      _(),
      (E = `\0`),
      (D = `\0`),
      (O = ``),
      (k = class {
        constructor(e = {}) {
          ((this._isDirected =
            !Object.prototype.hasOwnProperty.call(e, `directed`) || e.directed),
            (this._isMultigraph = Object.prototype.hasOwnProperty.call(
              e,
              `multigraph`,
            )
              ? e.multigraph
              : !1),
            (this._isCompound = Object.prototype.hasOwnProperty.call(
              e,
              `compound`,
            )
              ? e.compound
              : !1),
            (this._label = void 0),
            (this._defaultNodeLabelFn = r(void 0)),
            (this._defaultEdgeLabelFn = r(void 0)),
            (this._nodes = {}),
            this._isCompound &&
              ((this._parent = {}),
              (this._children = {}),
              (this._children[D] = {})),
            (this._in = {}),
            (this._preds = {}),
            (this._out = {}),
            (this._sucs = {}),
            (this._edgeObjs = {}),
            (this._edgeLabels = {}));
        }
        isDirected() {
          return this._isDirected;
        }
        isMultigraph() {
          return this._isMultigraph;
        }
        isCompound() {
          return this._isCompound;
        }
        setGraph(e) {
          return ((this._label = e), this);
        }
        graph() {
          return this._label;
        }
        setDefaultNodeLabel(e) {
          return (n(e) || (e = r(e)), (this._defaultNodeLabelFn = e), this);
        }
        nodeCount() {
          return this._nodeCount;
        }
        nodes() {
          return h(this._nodes);
        }
        sources() {
          var e = this;
          return c(this.nodes(), function (t) {
            return s(e._in[t]);
          });
        }
        sinks() {
          var e = this;
          return c(this.nodes(), function (t) {
            return s(e._out[t]);
          });
        }
        setNodes(e, t) {
          var n = arguments,
            r = this;
          return (
            g(e, function (e) {
              n.length > 1 ? r.setNode(e, t) : r.setNode(e);
            }),
            this
          );
        }
        setNode(e, t) {
          return Object.prototype.hasOwnProperty.call(this._nodes, e)
            ? (arguments.length > 1 && (this._nodes[e] = t), this)
            : ((this._nodes[e] =
                arguments.length > 1 ? t : this._defaultNodeLabelFn(e)),
              this._isCompound &&
                ((this._parent[e] = D),
                (this._children[e] = {}),
                (this._children[D][e] = !0)),
              (this._in[e] = {}),
              (this._preds[e] = {}),
              (this._out[e] = {}),
              (this._sucs[e] = {}),
              ++this._nodeCount,
              this);
        }
        node(e) {
          return this._nodes[e];
        }
        hasNode(e) {
          return Object.prototype.hasOwnProperty.call(this._nodes, e);
        }
        removeNode(e) {
          if (Object.prototype.hasOwnProperty.call(this._nodes, e)) {
            var t = (e) => this.removeEdge(this._edgeObjs[e]);
            (delete this._nodes[e],
              this._isCompound &&
                (this._removeFromParentsChildList(e),
                delete this._parent[e],
                g(this.children(e), (e) => {
                  this.setParent(e);
                }),
                delete this._children[e]),
              g(h(this._in[e]), t),
              delete this._in[e],
              delete this._preds[e],
              g(h(this._out[e]), t),
              delete this._out[e],
              delete this._sucs[e],
              --this._nodeCount);
          }
          return this;
        }
        setParent(e, t) {
          if (!this._isCompound)
            throw Error(`Cannot set parent in a non-compound graph`);
          if (m(t)) t = D;
          else {
            t += ``;
            for (var n = t; !m(n); n = this.parent(n))
              if (n === e)
                throw Error(
                  `Setting ` +
                    t +
                    ` as parent of ` +
                    e +
                    ` would create a cycle`,
                );
            this.setNode(t);
          }
          return (
            this.setNode(e),
            this._removeFromParentsChildList(e),
            (this._parent[e] = t),
            (this._children[t][e] = !0),
            this
          );
        }
        _removeFromParentsChildList(e) {
          delete this._children[this._parent[e]][e];
        }
        parent(e) {
          if (this._isCompound) {
            var t = this._parent[e];
            if (t !== D) return t;
          }
        }
        children(e) {
          if ((m(e) && (e = D), this._isCompound)) {
            var t = this._children[e];
            if (t) return h(t);
          } else if (e === D) return this.nodes();
          else if (this.hasNode(e)) return [];
        }
        predecessors(e) {
          var t = this._preds[e];
          if (t) return h(t);
        }
        successors(e) {
          var t = this._sucs[e];
          if (t) return h(t);
        }
        neighbors(e) {
          var t = this.predecessors(e);
          if (t) return p(t, this.successors(e));
        }
        isLeaf(e) {
          return (
            (this.isDirected() ? this.successors(e) : this.neighbors(e))
              .length === 0
          );
        }
        filterNodes(e) {
          var t = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound,
          });
          t.setGraph(this.graph());
          var n = this;
          (g(this._nodes, function (n, r) {
            e(r) && t.setNode(r, n);
          }),
            g(this._edgeObjs, function (e) {
              t.hasNode(e.v) && t.hasNode(e.w) && t.setEdge(e, n.edge(e));
            }));
          var r = {};
          function i(e) {
            var a = n.parent(e);
            return a === void 0 || t.hasNode(a)
              ? ((r[e] = a), a)
              : a in r
                ? r[a]
                : i(a);
          }
          return (
            this._isCompound &&
              g(t.nodes(), function (e) {
                t.setParent(e, i(e));
              }),
            t
          );
        }
        setDefaultEdgeLabel(e) {
          return (n(e) || (e = r(e)), (this._defaultEdgeLabelFn = e), this);
        }
        edgeCount() {
          return this._edgeCount;
        }
        edges() {
          return b(this._edgeObjs);
        }
        setPath(e, t) {
          var n = this,
            r = arguments;
          return (
            u(e, function (e, i) {
              return (r.length > 1 ? n.setEdge(e, i, t) : n.setEdge(e, i), i);
            }),
            this
          );
        }
        setEdge() {
          var e,
            t,
            n,
            r,
            i = !1,
            a = arguments[0];
          (typeof a == `object` && a && `v` in a
            ? ((e = a.v),
              (t = a.w),
              (n = a.name),
              arguments.length === 2 && ((r = arguments[1]), (i = !0)))
            : ((e = a),
              (t = arguments[1]),
              (n = arguments[3]),
              arguments.length > 2 && ((r = arguments[2]), (i = !0))),
            (e = `` + e),
            (t = `` + t),
            m(n) || (n = `` + n));
          var o = C(this._isDirected, e, t, n);
          if (Object.prototype.hasOwnProperty.call(this._edgeLabels, o))
            return (i && (this._edgeLabels[o] = r), this);
          if (!m(n) && !this._isMultigraph)
            throw Error(`Cannot set a named edge when isMultigraph = false`);
          (this.setNode(e),
            this.setNode(t),
            (this._edgeLabels[o] = i ? r : this._defaultEdgeLabelFn(e, t, n)));
          var s = w(this._isDirected, e, t, n);
          return (
            (e = s.v),
            (t = s.w),
            Object.freeze(s),
            (this._edgeObjs[o] = s),
            x(this._preds[t], e),
            x(this._sucs[e], t),
            (this._in[t][o] = s),
            (this._out[e][o] = s),
            this._edgeCount++,
            this
          );
        }
        edge(e, t, n) {
          var r =
            arguments.length === 1
              ? T(this._isDirected, arguments[0])
              : C(this._isDirected, e, t, n);
          return this._edgeLabels[r];
        }
        hasEdge(e, t, n) {
          var r =
            arguments.length === 1
              ? T(this._isDirected, arguments[0])
              : C(this._isDirected, e, t, n);
          return Object.prototype.hasOwnProperty.call(this._edgeLabels, r);
        }
        removeEdge(e, t, n) {
          var r =
              arguments.length === 1
                ? T(this._isDirected, arguments[0])
                : C(this._isDirected, e, t, n),
            i = this._edgeObjs[r];
          return (
            i &&
              ((e = i.v),
              (t = i.w),
              delete this._edgeLabels[r],
              delete this._edgeObjs[r],
              S(this._preds[t], e),
              S(this._sucs[e], t),
              delete this._in[t][r],
              delete this._out[e][r],
              this._edgeCount--),
            this
          );
        }
        inEdges(e, t) {
          var n = this._in[e];
          if (n) {
            var r = b(n);
            return t
              ? c(r, function (e) {
                  return e.v === t;
                })
              : r;
          }
        }
        outEdges(e, t) {
          var n = this._out[e];
          if (n) {
            var r = b(n);
            return t
              ? c(r, function (e) {
                  return e.w === t;
                })
              : r;
          }
        }
        nodeEdges(e, t) {
          var n = this.inEdges(e, t);
          if (n) return n.concat(this.outEdges(e, t));
        }
      }),
      (k.prototype._nodeCount = 0),
      (k.prototype._edgeCount = 0));
  }))();
}
function j() {
  return (j = e(() => {
    A();
  }))();
}
export { k as n, A as r, j as t };
//# sourceMappingURL=graphlib-29dd066428e4.js.map
