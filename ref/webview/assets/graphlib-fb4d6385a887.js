import {
  A as e,
  X as t,
  Y as n,
  a as r,
  i,
  n as a,
  o,
  r as s,
  s as c,
  t as l,
} from "./union-5a693e552c13.js";
var u = `\0`,
  d = `\0`,
  f = ``,
  p = class {
    constructor(e = {}) {
      ((this._isDirected =
        !Object.prototype.hasOwnProperty.call(e, `directed`) || e.directed),
        (this._isMultigraph = Object.prototype.hasOwnProperty.call(
          e,
          `multigraph`,
        )
          ? e.multigraph
          : !1),
        (this._isCompound = Object.prototype.hasOwnProperty.call(e, `compound`)
          ? e.compound
          : !1),
        (this._label = void 0),
        (this._defaultNodeLabelFn = n(void 0)),
        (this._defaultEdgeLabelFn = n(void 0)),
        (this._nodes = {}),
        this._isCompound &&
          ((this._parent = {}),
          (this._children = {}),
          (this._children[d] = {})),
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
      return (t(e) || (e = n(e)), (this._defaultNodeLabelFn = e), this);
    }
    nodeCount() {
      return this._nodeCount;
    }
    nodes() {
      return e(this._nodes);
    }
    sources() {
      var e = this;
      return o(this.nodes(), function (t) {
        return i(e._in[t]);
      });
    }
    sinks() {
      var e = this;
      return o(this.nodes(), function (t) {
        return i(e._out[t]);
      });
    }
    setNodes(e, t) {
      var n = arguments,
        r = this;
      return (
        c(e, function (e) {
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
            ((this._parent[e] = d),
            (this._children[e] = {}),
            (this._children[d][e] = !0)),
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
    removeNode(t) {
      if (Object.prototype.hasOwnProperty.call(this._nodes, t)) {
        var n = (e) => this.removeEdge(this._edgeObjs[e]);
        (delete this._nodes[t],
          this._isCompound &&
            (this._removeFromParentsChildList(t),
            delete this._parent[t],
            c(this.children(t), (e) => {
              this.setParent(e);
            }),
            delete this._children[t]),
          c(e(this._in[t]), n),
          delete this._in[t],
          delete this._preds[t],
          c(e(this._out[t]), n),
          delete this._out[t],
          delete this._sucs[t],
          --this._nodeCount);
      }
      return this;
    }
    setParent(e, t) {
      if (!this._isCompound)
        throw Error(`Cannot set parent in a non-compound graph`);
      if (s(t)) t = d;
      else {
        t += ``;
        for (var n = t; !s(n); n = this.parent(n))
          if (n === e)
            throw Error(
              `Setting ` + t + ` as parent of ` + e + ` would create a cycle`,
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
        if (t !== d) return t;
      }
    }
    children(t) {
      if ((s(t) && (t = d), this._isCompound)) {
        var n = this._children[t];
        if (n) return e(n);
      } else if (t === d) return this.nodes();
      else if (this.hasNode(t)) return [];
    }
    predecessors(t) {
      var n = this._preds[t];
      if (n) return e(n);
    }
    successors(t) {
      var n = this._sucs[t];
      if (n) return e(n);
    }
    neighbors(e) {
      var t = this.predecessors(e);
      if (t) return l(t, this.successors(e));
    }
    isLeaf(e) {
      return (
        (this.isDirected() ? this.successors(e) : this.neighbors(e)).length ===
        0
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
      (c(this._nodes, function (n, r) {
        e(r) && t.setNode(r, n);
      }),
        c(this._edgeObjs, function (e) {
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
          c(t.nodes(), function (e) {
            t.setParent(e, i(e));
          }),
        t
      );
    }
    setDefaultEdgeLabel(e) {
      return (t(e) || (e = n(e)), (this._defaultEdgeLabelFn = e), this);
    }
    edgeCount() {
      return this._edgeCount;
    }
    edges() {
      return r(this._edgeObjs);
    }
    setPath(e, t) {
      var n = this,
        r = arguments;
      return (
        a(e, function (e, i) {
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
        s(n) || (n = `` + n));
      var o = g(this._isDirected, e, t, n);
      if (Object.prototype.hasOwnProperty.call(this._edgeLabels, o))
        return (i && (this._edgeLabels[o] = r), this);
      if (!s(n) && !this._isMultigraph)
        throw Error(`Cannot set a named edge when isMultigraph = false`);
      (this.setNode(e),
        this.setNode(t),
        (this._edgeLabels[o] = i ? r : this._defaultEdgeLabelFn(e, t, n)));
      var c = _(this._isDirected, e, t, n);
      return (
        (e = c.v),
        (t = c.w),
        Object.freeze(c),
        (this._edgeObjs[o] = c),
        m(this._preds[t], e),
        m(this._sucs[e], t),
        (this._in[t][o] = c),
        (this._out[e][o] = c),
        this._edgeCount++,
        this
      );
    }
    edge(e, t, n) {
      var r =
        arguments.length === 1
          ? v(this._isDirected, arguments[0])
          : g(this._isDirected, e, t, n);
      return this._edgeLabels[r];
    }
    hasEdge(e, t, n) {
      var r =
        arguments.length === 1
          ? v(this._isDirected, arguments[0])
          : g(this._isDirected, e, t, n);
      return Object.prototype.hasOwnProperty.call(this._edgeLabels, r);
    }
    removeEdge(e, t, n) {
      var r =
          arguments.length === 1
            ? v(this._isDirected, arguments[0])
            : g(this._isDirected, e, t, n),
        i = this._edgeObjs[r];
      return (
        i &&
          ((e = i.v),
          (t = i.w),
          delete this._edgeLabels[r],
          delete this._edgeObjs[r],
          h(this._preds[t], e),
          h(this._sucs[e], t),
          delete this._in[t][r],
          delete this._out[e][r],
          this._edgeCount--),
        this
      );
    }
    inEdges(e, t) {
      var n = this._in[e];
      if (n) {
        var i = r(n);
        return t
          ? o(i, function (e) {
              return e.v === t;
            })
          : i;
      }
    }
    outEdges(e, t) {
      var n = this._out[e];
      if (n) {
        var i = r(n);
        return t
          ? o(i, function (e) {
              return e.w === t;
            })
          : i;
      }
    }
    nodeEdges(e, t) {
      var n = this.inEdges(e, t);
      if (n) return n.concat(this.outEdges(e, t));
    }
  };
((p.prototype._nodeCount = 0), (p.prototype._edgeCount = 0));
function m(e, t) {
  e[t] ? e[t]++ : (e[t] = 1);
}
function h(e, t) {
  --e[t] || delete e[t];
}
function g(e, t, n, r) {
  var i = `` + t,
    a = `` + n;
  if (!e && i > a) {
    var o = i;
    ((i = a), (a = o));
  }
  return i + f + a + f + (s(r) ? u : r);
}
function _(e, t, n, r) {
  var i = `` + t,
    a = `` + n;
  if (!e && i > a) {
    var o = i;
    ((i = a), (a = o));
  }
  var s = { v: i, w: a };
  return (r && (s.name = r), s);
}
function v(e, t) {
  return g(e, t.v, t.w, t.name);
}
export { p as t };
//# sourceMappingURL=graphlib-fb4d6385a887.js.map
