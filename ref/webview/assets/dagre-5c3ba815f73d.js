import {
  A as e,
  C as t,
  D as n,
  E as r,
  I as i,
  M as a,
  N as o,
  O as s,
  P as c,
  S as l,
  T as u,
  _ as d,
  b as f,
  g as p,
  h as m,
  j as h,
  k as g,
  v as ee,
  w as _,
  x as v,
  y,
} from "./presentation-2d2953ab876c.js";
import {
  $ as te,
  Y as b,
  a as x,
  n as S,
  o as C,
  r as w,
  s as T,
} from "./union-5a693e552c13.js";
import { t as E } from "./graphlib-fb4d6385a887.js";
var ne = class {
  constructor() {
    var e = {};
    ((e._next = e._prev = e), (this._sentinel = e));
  }
  dequeue() {
    var e = this._sentinel,
      t = e._prev;
    if (t !== e) return (D(t), t);
  }
  enqueue(e) {
    var t = this._sentinel;
    (e._prev && e._next && D(e),
      (e._next = t._next),
      (t._next._prev = e),
      (t._next = e),
      (e._prev = t));
  }
  toString() {
    for (var e = [], t = this._sentinel, n = t._prev; n !== t; )
      (e.push(JSON.stringify(n, re)), (n = n._prev));
    return `[` + e.join(`, `) + `]`;
  }
};
function D(e) {
  ((e._prev._next = e._next),
    (e._next._prev = e._prev),
    delete e._next,
    delete e._prev);
}
function re(e, t) {
  if (e !== `_next` && e !== `_prev`) return t;
}
var ie = b(1);
function ae(e, t) {
  if (e.nodeCount() <= 1) return [];
  var n = se(e, t || ie),
    r = oe(n.graph, n.buckets, n.zeroIdx);
  return i(
    g(r, function (t) {
      return e.outEdges(t.v, t.w);
    }),
  );
}
function oe(e, t, n) {
  for (var r = [], i = t[t.length - 1], a = t[0], o; e.nodeCount(); ) {
    for (; (o = a.dequeue()); ) O(e, t, n, o);
    for (; (o = i.dequeue()); ) O(e, t, n, o);
    if (e.nodeCount()) {
      for (var s = t.length - 2; s > 0; --s)
        if (((o = t[s].dequeue()), o)) {
          r = r.concat(O(e, t, n, o, !0));
          break;
        }
    }
  }
  return r;
}
function O(e, t, n, r, i) {
  var a = i ? [] : void 0;
  return (
    T(e.inEdges(r.v), function (r) {
      var o = e.edge(r),
        s = e.node(r.v);
      (i && a.push({ v: r.v, w: r.w }), (s.out -= o), k(t, n, s));
    }),
    T(e.outEdges(r.v), function (r) {
      var i = e.edge(r),
        a = r.w,
        o = e.node(a);
      ((o.in -= i), k(t, n, o));
    }),
    e.removeNode(r.v),
    a
  );
}
function se(e, t) {
  var n = new E(),
    r = 0,
    i = 0;
  (T(e.nodes(), function (e) {
    n.setNode(e, { v: e, in: 0, out: 0 });
  }),
    T(e.edges(), function (e) {
      var a = n.edge(e.v, e.w) || 0,
        o = t(e),
        s = a + o;
      (n.setEdge(e.v, e.w, s),
        (i = Math.max(i, (n.node(e.v).out += o))),
        (r = Math.max(r, (n.node(e.w).in += o))));
    }));
  var a = y(i + r + 3).map(function () {
      return new ne();
    }),
    o = r + 1;
  return (
    T(n.nodes(), function (e) {
      k(a, o, n.node(e));
    }),
    { graph: n, buckets: a, zeroIdx: o }
  );
}
function k(e, t, n) {
  n.out
    ? n.in
      ? e[n.out - n.in + t].enqueue(n)
      : e[e.length - 1].enqueue(n)
    : e[0].enqueue(n);
}
function ce(e) {
  var t = e.graph().acyclicer === `greedy` ? ae(e, n(e)) : le(e);
  T(t, function (t) {
    var n = e.edge(t);
    (e.removeEdge(t),
      (n.forwardName = t.name),
      (n.reversed = !0),
      e.setEdge(t.w, t.v, n, p(`rev`)));
  });
  function n(e) {
    return function (t) {
      return e.edge(t).weight;
    };
  }
}
function le(e) {
  var t = [],
    n = {},
    r = {};
  function i(a) {
    Object.prototype.hasOwnProperty.call(r, a) ||
      ((r[a] = !0),
      (n[a] = !0),
      T(e.outEdges(a), function (e) {
        Object.prototype.hasOwnProperty.call(n, e.w) ? t.push(e) : i(e.w);
      }),
      delete n[a]);
  }
  return (T(e.nodes(), i), t);
}
function ue(e) {
  T(e.edges(), function (t) {
    var n = e.edge(t);
    if (n.reversed) {
      e.removeEdge(t);
      var r = n.forwardName;
      (delete n.reversed, delete n.forwardName, e.setEdge(t.w, t.v, n, r));
    }
  });
}
function A(e, t, n, r) {
  var i;
  do i = p(r);
  while (e.hasNode(i));
  return ((n.dummy = t), e.setNode(i, n), i);
}
function de(e) {
  var t = new E().setGraph(e.graph());
  return (
    T(e.nodes(), function (n) {
      t.setNode(n, e.node(n));
    }),
    T(e.edges(), function (n) {
      var r = t.edge(n.v, n.w) || { weight: 0, minlen: 1 },
        i = e.edge(n);
      t.setEdge(n.v, n.w, {
        weight: r.weight + i.weight,
        minlen: Math.max(r.minlen, i.minlen),
      });
    }),
    t
  );
}
function fe(e) {
  var t = new E({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return (
    T(e.nodes(), function (n) {
      e.children(n).length || t.setNode(n, e.node(n));
    }),
    T(e.edges(), function (n) {
      t.setEdge(n, e.edge(n));
    }),
    t
  );
}
function pe(e, t) {
  var n = e.x,
    r = e.y,
    i = t.x - n,
    a = t.y - r,
    o = e.width / 2,
    s = e.height / 2;
  if (!i && !a)
    throw Error(`Not possible to find intersection inside of the rectangle`);
  var c, l;
  return (
    Math.abs(a) * o > Math.abs(i) * s
      ? (a < 0 && (s = -s), (c = (s * i) / a), (l = s))
      : (i < 0 && (o = -o), (c = o), (l = (o * a) / i)),
    { x: n + c, y: r + l }
  );
}
function j(e) {
  var t = g(y(ge(e) + 1), function () {
    return [];
  });
  return (
    T(e.nodes(), function (n) {
      var r = e.node(n),
        i = r.rank;
      w(i) || (t[i][r.order] = n);
    }),
    t
  );
}
function me(e) {
  var t = l(
    g(e.nodes(), function (t) {
      return e.node(t).rank;
    }),
  );
  T(e.nodes(), function (n) {
    var i = e.node(n);
    r(i, `rank`) && (i.rank -= t);
  });
}
function he(e) {
  var t = l(
      g(e.nodes(), function (t) {
        return e.node(t).rank;
      }),
    ),
    n = [];
  T(e.nodes(), function (r) {
    var i = e.node(r).rank - t;
    (n[i] || (n[i] = []), n[i].push(r));
  });
  var r = 0,
    i = e.graph().nodeRankFactor;
  T(n, function (t, n) {
    w(t) && n % i !== 0
      ? --r
      : r &&
        T(t, function (t) {
          e.node(t).rank += r;
        });
  });
}
function M(e, t, n, r) {
  var i = { width: 0, height: 0 };
  return (
    arguments.length >= 4 && ((i.rank = n), (i.order = r)),
    A(e, `border`, i, t)
  );
}
function ge(e) {
  return _(
    g(e.nodes(), function (t) {
      var n = e.node(t).rank;
      if (!w(n)) return n;
    }),
  );
}
function _e(e, t) {
  var n = { lhs: [], rhs: [] };
  return (
    T(e, function (e) {
      t(e) ? n.lhs.push(e) : n.rhs.push(e);
    }),
    n
  );
}
function ve(e, t) {
  var n = o();
  try {
    return t();
  } finally {
    console.log(e + ` time: ` + (o() - n) + `ms`);
  }
}
function ye(e, t) {
  return t();
}
function be(e) {
  function t(n) {
    var r = e.children(n),
      i = e.node(n);
    if (
      (r.length && T(r, t), Object.prototype.hasOwnProperty.call(i, `minRank`))
    ) {
      ((i.borderLeft = []), (i.borderRight = []));
      for (var a = i.minRank, o = i.maxRank + 1; a < o; ++a)
        (xe(e, `borderLeft`, `_bl`, n, i, a),
          xe(e, `borderRight`, `_br`, n, i, a));
    }
  }
  T(e.children(), t);
}
function xe(e, t, n, r, i, a) {
  var o = { width: 0, height: 0, rank: a, borderType: t },
    s = i[t][a - 1],
    c = A(e, `border`, o, n);
  ((i[t][a] = c), e.setParent(c, r), s && e.setEdge(s, c, { weight: 1 }));
}
function Se(e) {
  var t = e.graph().rankdir.toLowerCase();
  (t === `lr` || t === `rl`) && N(e);
}
function Ce(e) {
  var t = e.graph().rankdir.toLowerCase();
  ((t === `bt` || t === `rl`) && we(e),
    (t === `lr` || t === `rl`) && (Te(e), N(e)));
}
function N(e) {
  (T(e.nodes(), function (t) {
    P(e.node(t));
  }),
    T(e.edges(), function (t) {
      P(e.edge(t));
    }));
}
function P(e) {
  var t = e.width;
  ((e.width = e.height), (e.height = t));
}
function we(e) {
  (T(e.nodes(), function (t) {
    F(e.node(t));
  }),
    T(e.edges(), function (t) {
      var n = e.edge(t);
      (T(n.points, F), Object.prototype.hasOwnProperty.call(n, `y`) && F(n));
    }));
}
function F(e) {
  e.y = -e.y;
}
function Te(e) {
  (T(e.nodes(), function (t) {
    I(e.node(t));
  }),
    T(e.edges(), function (t) {
      var n = e.edge(t);
      (T(n.points, I), Object.prototype.hasOwnProperty.call(n, `x`) && I(n));
    }));
}
function I(e) {
  var t = e.x;
  ((e.x = e.y), (e.y = t));
}
function Ee(e) {
  ((e.graph().dummyChains = []),
    T(e.edges(), function (t) {
      De(e, t);
    }));
}
function De(e, t) {
  var n = t.v,
    r = e.node(n).rank,
    i = t.w,
    a = e.node(i).rank,
    o = t.name,
    s = e.edge(t),
    c = s.labelRank;
  if (a !== r + 1) {
    e.removeEdge(t);
    var l = void 0,
      u,
      d = 0;
    for (++r; r < a; ++d, ++r)
      ((s.points = []),
        (l = { width: 0, height: 0, edgeLabel: s, edgeObj: t, rank: r }),
        (u = A(e, `edge`, l, `_d`)),
        r === c &&
          ((l.width = s.width),
          (l.height = s.height),
          (l.dummy = `edge-label`),
          (l.labelpos = s.labelpos)),
        e.setEdge(n, u, { weight: s.weight }, o),
        d === 0 && e.graph().dummyChains.push(u),
        (n = u));
    e.setEdge(n, i, { weight: s.weight }, o);
  }
}
function Oe(e) {
  T(e.graph().dummyChains, function (t) {
    var n = e.node(t),
      r = n.edgeLabel,
      i;
    for (e.setEdge(n.edgeObj, r); n.dummy; )
      ((i = e.successors(t)[0]),
        e.removeNode(t),
        r.points.push({ x: n.x, y: n.y }),
        n.dummy === `edge-label` &&
          ((r.x = n.x),
          (r.y = n.y),
          (r.width = n.width),
          (r.height = n.height)),
        (t = i),
        (n = e.node(t)));
  });
}
function L(e) {
  var t = {};
  function n(r) {
    var i = e.node(r);
    if (Object.prototype.hasOwnProperty.call(t, r)) return i.rank;
    t[r] = !0;
    var a = l(
      g(e.outEdges(r), function (t) {
        return n(t.w) - e.edge(t).minlen;
      }),
    );
    return ((a === 1 / 0 || a == null) && (a = 0), (i.rank = a));
  }
  T(e.sources(), n);
}
function R(e, t) {
  return e.node(t.w).rank - e.node(t.v).rank - e.edge(t).minlen;
}
function z(e) {
  var t = new E({ directed: !1 }),
    n = e.nodes()[0],
    r = e.nodeCount();
  t.setNode(n, {});
  for (var i, a; ke(t, e) < r; )
    ((i = Ae(t, e)), (a = t.hasNode(i.v) ? R(e, i) : -R(e, i)), je(t, e, a));
  return t;
}
function ke(e, t) {
  function n(r) {
    T(t.nodeEdges(r), function (i) {
      var a = i.v,
        o = r === a ? i.w : a;
      !e.hasNode(o) &&
        !R(t, i) &&
        (e.setNode(o, {}), e.setEdge(r, o, {}), n(o));
    });
  }
  return (T(e.nodes(), n), e.nodeCount());
}
function Ae(e, t) {
  return v(t.edges(), function (n) {
    if (e.hasNode(n.v) !== e.hasNode(n.w)) return R(t, n);
  });
}
function je(e, t, n) {
  T(e.nodes(), function (e) {
    t.node(e).rank += n;
  });
}
(b(1), b(1), (Me.CycleException = B));
function Me(e) {
  var t = {},
    n = {},
    r = [];
  function i(a) {
    if (Object.prototype.hasOwnProperty.call(n, a)) throw new B();
    Object.prototype.hasOwnProperty.call(t, a) ||
      ((n[a] = !0),
      (t[a] = !0),
      T(e.predecessors(a), i),
      delete n[a],
      r.push(a));
  }
  if ((T(e.sinks(), i), ee(t) !== e.nodeCount())) throw new B();
  return r;
}
function B() {}
B.prototype = Error();
function V(e, t, n) {
  te(t) || (t = [t]);
  var r = (e.isDirected() ? e.successors : e.neighbors).bind(e),
    i = [],
    a = {};
  return (
    T(t, function (t) {
      if (!e.hasNode(t)) throw Error(`Graph does not have node: ` + t);
      H(e, t, n === `post`, a, r, i);
    }),
    i
  );
}
function H(e, t, n, r, i, a) {
  Object.prototype.hasOwnProperty.call(r, t) ||
    ((r[t] = !0),
    n || a.push(t),
    T(i(t), function (t) {
      H(e, t, n, r, i, a);
    }),
    n && a.push(t));
}
function Ne(e, t) {
  return V(e, t, `post`);
}
function Pe(e, t) {
  return V(e, t, `pre`);
}
((U.initLowLimValues = K),
  (U.initCutValues = W),
  (U.calcCutValue = G),
  (U.leaveEdge = J),
  (U.enterEdge = Y),
  (U.exchangeEdges = X));
function U(e) {
  ((e = de(e)), L(e));
  var t = z(e);
  (K(t), W(t, e));
  for (var n, r; (n = J(t)); ) ((r = Y(t, e, n)), X(t, e, n, r));
}
function W(e, t) {
  var n = Ne(e, e.nodes());
  ((n = n.slice(0, n.length - 1)),
    T(n, function (n) {
      Fe(e, t, n);
    }));
}
function Fe(e, t, n) {
  var r = e.node(n).parent;
  e.edge(n, r).cutvalue = G(e, t, n);
}
function G(e, t, n) {
  var r = e.node(n).parent,
    i = !0,
    a = t.edge(n, r),
    o = 0;
  return (
    (a ||= ((i = !1), t.edge(r, n))),
    (o = a.weight),
    T(t.nodeEdges(n), function (a) {
      var s = a.v === n,
        c = s ? a.w : a.v;
      if (c !== r) {
        var l = s === i,
          u = t.edge(a).weight;
        if (((o += l ? u : -u), Le(e, n, c))) {
          var d = e.edge(n, c).cutvalue;
          o += l ? -d : d;
        }
      }
    }),
    o
  );
}
function K(e, t) {
  (arguments.length < 2 && (t = e.nodes()[0]), q(e, {}, 1, t));
}
function q(e, t, n, r, i) {
  var a = n,
    o = e.node(r);
  return (
    (t[r] = !0),
    T(e.neighbors(r), function (i) {
      Object.prototype.hasOwnProperty.call(t, i) || (n = q(e, t, n, i, r));
    }),
    (o.low = a),
    (o.lim = n++),
    i ? (o.parent = i) : delete o.parent,
    n
  );
}
function J(t) {
  return e(t.edges(), function (e) {
    return t.edge(e).cutvalue < 0;
  });
}
function Y(e, t, n) {
  var r = n.v,
    i = n.w;
  t.hasEdge(r, i) || ((r = n.w), (i = n.v));
  var a = e.node(r),
    o = e.node(i),
    s = a,
    c = !1;
  a.lim > o.lim && ((s = o), (c = !0));
  var l = C(t.edges(), function (t) {
    return c === Re(e, e.node(t.v), s) && c !== Re(e, e.node(t.w), s);
  });
  return v(l, function (e) {
    return R(t, e);
  });
}
function X(e, t, n, r) {
  var i = n.v,
    a = n.w;
  (e.removeEdge(i, a), e.setEdge(r.v, r.w, {}), K(e), W(e, t), Ie(e, t));
}
function Ie(t, n) {
  var r = Pe(
    t,
    e(t.nodes(), function (e) {
      return !n.node(e).parent;
    }),
  );
  ((r = r.slice(1)),
    T(r, function (e) {
      var r = t.node(e).parent,
        i = n.edge(e, r),
        a = !1;
      (i || ((i = n.edge(r, e)), (a = !0)),
        (n.node(e).rank = n.node(r).rank + (a ? i.minlen : -i.minlen)));
    }));
}
function Le(e, t, n) {
  return e.hasEdge(t, n);
}
function Re(e, t, n) {
  return n.low <= t.lim && t.lim <= n.lim;
}
function ze(e) {
  switch (e.graph().ranker) {
    case `network-simplex`:
      He(e);
      break;
    case `tight-tree`:
      Ve(e);
      break;
    case `longest-path`:
      Be(e);
      break;
    default:
      He(e);
  }
}
var Be = L;
function Ve(e) {
  (L(e), z(e));
}
function He(e) {
  U(e);
}
function Ue(e) {
  var t = A(e, `root`, {}, `_root`),
    n = Ge(e),
    r = _(x(n)) - 1,
    i = 2 * r + 1;
  ((e.graph().nestingRoot = t),
    T(e.edges(), function (t) {
      e.edge(t).minlen *= i;
    }));
  var a = Ke(e) + 1;
  (T(e.children(), function (o) {
    We(e, t, i, a, r, n, o);
  }),
    (e.graph().nodeRankFactor = i));
}
function We(e, t, n, r, i, a, o) {
  var s = e.children(o);
  if (!s.length) {
    o !== t && e.setEdge(t, o, { weight: 0, minlen: n });
    return;
  }
  var c = M(e, `_bt`),
    l = M(e, `_bb`),
    u = e.node(o);
  (e.setParent(c, o),
    (u.borderTop = c),
    e.setParent(l, o),
    (u.borderBottom = l),
    T(s, function (s) {
      We(e, t, n, r, i, a, s);
      var u = e.node(s),
        d = u.borderTop ? u.borderTop : s,
        f = u.borderBottom ? u.borderBottom : s,
        p = u.borderTop ? r : 2 * r,
        m = d === f ? i - a[o] + 1 : 1;
      (e.setEdge(c, d, { weight: p, minlen: m, nestingEdge: !0 }),
        e.setEdge(f, l, { weight: p, minlen: m, nestingEdge: !0 }));
    }),
    e.parent(o) || e.setEdge(t, c, { weight: 0, minlen: i + a[o] }));
}
function Ge(e) {
  var t = {};
  function n(r, i) {
    var a = e.children(r);
    (a &&
      a.length &&
      T(a, function (e) {
        n(e, i + 1);
      }),
      (t[r] = i));
  }
  return (
    T(e.children(), function (e) {
      n(e, 1);
    }),
    t
  );
}
function Ke(e) {
  return S(
    e.edges(),
    function (t, n) {
      return t + e.edge(n).weight;
    },
    0,
  );
}
function qe(e) {
  var t = e.graph();
  (e.removeNode(t.nestingRoot),
    delete t.nestingRoot,
    T(e.edges(), function (t) {
      e.edge(t).nestingEdge && e.removeEdge(t);
    }));
}
function Je(e, t, n) {
  var r = {},
    i;
  T(n, function (n) {
    for (var a = e.parent(n), o, s; a; ) {
      if (
        ((o = e.parent(a)),
        o ? ((s = r[o]), (r[o] = a)) : ((s = i), (i = a)),
        s && s !== a)
      ) {
        t.setEdge(s, a);
        return;
      }
      a = o;
    }
  });
}
function Ye(e, t, n) {
  var r = Xe(e),
    i = new E({ compound: !0 })
      .setGraph({ root: r })
      .setDefaultNodeLabel(function (t) {
        return e.node(t);
      });
  return (
    T(e.nodes(), function (a) {
      var o = e.node(a),
        s = e.parent(a);
      (o.rank === t || (o.minRank <= t && t <= o.maxRank)) &&
        (i.setNode(a),
        i.setParent(a, s || r),
        T(e[n](a), function (t) {
          var n = t.v === a ? t.w : t.v,
            r = i.edge(n, a),
            o = w(r) ? 0 : r.weight;
          i.setEdge(n, a, { weight: e.edge(t).weight + o });
        }),
        Object.prototype.hasOwnProperty.call(o, `minRank`) &&
          i.setNode(a, {
            borderLeft: o.borderLeft[t],
            borderRight: o.borderRight[t],
          }));
    }),
    i
  );
}
function Xe(e) {
  for (var t; e.hasNode((t = p(`_root`))); );
  return t;
}
function Ze(e, t) {
  for (var n = 0, r = 1; r < t.length; ++r) n += Qe(e, t[r - 1], t[r]);
  return n;
}
function Qe(e, t, n) {
  for (
    var r = m(
        n,
        g(n, function (e, t) {
          return t;
        }),
      ),
      a = i(
        g(t, function (t) {
          return d(
            g(e.outEdges(t), function (t) {
              return { pos: r[t.w], weight: e.edge(t).weight };
            }),
            `pos`,
          );
        }),
      ),
      o = 1;
    o < n.length;

  )
    o <<= 1;
  var s = 2 * o - 1;
  --o;
  var c = g(Array(s), function () {
      return 0;
    }),
    l = 0;
  return (
    T(
      a.forEach(function (e) {
        var t = e.pos + o;
        c[t] += e.weight;
        for (var n = 0; t > 0; )
          (t % 2 && (n += c[t + 1]), (t = (t - 1) >> 1), (c[t] += e.weight));
        l += e.weight * n;
      }),
    ),
    l
  );
}
function $e(e) {
  var t = {},
    n = C(e.nodes(), function (t) {
      return !e.children(t).length;
    }),
    i = _(
      g(n, function (t) {
        return e.node(t).rank;
      }),
    ),
    a = g(y(i + 1), function () {
      return [];
    });
  function o(n) {
    r(t, n) || ((t[n] = !0), a[e.node(n).rank].push(n), T(e.successors(n), o));
  }
  var s = d(n, function (t) {
    return e.node(t).rank;
  });
  return (T(s, o), a);
}
function et(e, t) {
  return g(t, function (t) {
    var n = e.inEdges(t);
    if (n.length) {
      var r = S(
        n,
        function (t, n) {
          var r = e.edge(n),
            i = e.node(n.v);
          return {
            sum: t.sum + r.weight * i.order,
            weight: t.weight + r.weight,
          };
        },
        { sum: 0, weight: 0 },
      );
      return { v: t, barycenter: r.sum / r.weight, weight: r.weight };
    }
    return { v: t };
  });
}
function tt(e, t) {
  var n = {};
  return (
    T(e, function (e, t) {
      var r = (n[e.v] = { indegree: 0, in: [], out: [], vs: [e.v], i: t });
      w(e.barycenter) || ((r.barycenter = e.barycenter), (r.weight = e.weight));
    }),
    T(t.edges(), function (e) {
      var t = n[e.v],
        r = n[e.w];
      !w(t) && !w(r) && (r.indegree++, t.out.push(n[e.w]));
    }),
    nt(
      C(n, function (e) {
        return !e.indegree;
      }),
    )
  );
}
function nt(e) {
  var t = [];
  function n(e) {
    return function (t) {
      t.merged ||
        ((w(t.barycenter) || w(e.barycenter) || t.barycenter >= e.barycenter) &&
          rt(e, t));
    };
  }
  function r(t) {
    return function (n) {
      (n.in.push(t), --n.indegree === 0 && e.push(n));
    };
  }
  for (; e.length; ) {
    var i = e.pop();
    (t.push(i), T(i.in.reverse(), n(i)), T(i.out, r(i)));
  }
  return g(
    C(t, function (e) {
      return !e.merged;
    }),
    function (e) {
      return f(e, [`vs`, `i`, `barycenter`, `weight`]);
    },
  );
}
function rt(e, t) {
  var n = 0,
    r = 0;
  (e.weight && ((n += e.barycenter * e.weight), (r += e.weight)),
    t.weight && ((n += t.barycenter * t.weight), (r += t.weight)),
    (e.vs = t.vs.concat(e.vs)),
    (e.barycenter = n / r),
    (e.weight = r),
    (e.i = Math.min(t.i, e.i)),
    (t.merged = !0));
}
function it(e, t) {
  var n = _e(e, function (e) {
      return Object.prototype.hasOwnProperty.call(e, `barycenter`);
    }),
    r = n.lhs,
    a = d(n.rhs, function (e) {
      return -e.i;
    }),
    o = [],
    s = 0,
    c = 0,
    l = 0;
  (r.sort(ot(!!t)),
    (l = at(o, a, l)),
    T(r, function (e) {
      ((l += e.vs.length),
        o.push(e.vs),
        (s += e.barycenter * e.weight),
        (c += e.weight),
        (l = at(o, a, l)));
    }));
  var u = { vs: i(o) };
  return (c && ((u.barycenter = s / c), (u.weight = c)), u);
}
function at(e, t, n) {
  for (var r; t.length && (r = h(t)).i <= n; ) (t.pop(), e.push(r.vs), n++);
  return n;
}
function ot(e) {
  return function (t, n) {
    return t.barycenter < n.barycenter
      ? -1
      : t.barycenter > n.barycenter
        ? 1
        : e
          ? n.i - t.i
          : t.i - n.i;
  };
}
function st(e, t, n, r) {
  var a = e.children(t),
    o = e.node(t),
    s = o ? o.borderLeft : void 0,
    c = o ? o.borderRight : void 0,
    l = {};
  s &&
    (a = C(a, function (e) {
      return e !== s && e !== c;
    }));
  var u = et(e, a);
  T(u, function (t) {
    if (e.children(t.v).length) {
      var i = st(e, t.v, n, r);
      ((l[t.v] = i),
        Object.prototype.hasOwnProperty.call(i, `barycenter`) && lt(t, i));
    }
  });
  var d = tt(u, n);
  ct(d, l);
  var f = it(d, r);
  if (s && ((f.vs = i([s, f.vs, c])), e.predecessors(s).length)) {
    var p = e.node(e.predecessors(s)[0]),
      m = e.node(e.predecessors(c)[0]);
    (Object.prototype.hasOwnProperty.call(f, `barycenter`) ||
      ((f.barycenter = 0), (f.weight = 0)),
      (f.barycenter =
        (f.barycenter * f.weight + p.order + m.order) / (f.weight + 2)),
      (f.weight += 2));
  }
  return f;
}
function ct(e, t) {
  T(e, function (e) {
    e.vs = i(
      e.vs.map(function (e) {
        return t[e] ? t[e].vs : e;
      }),
    );
  });
}
function lt(e, t) {
  w(e.barycenter)
    ? ((e.barycenter = t.barycenter), (e.weight = t.weight))
    : ((e.barycenter =
        (e.barycenter * e.weight + t.barycenter * t.weight) /
        (e.weight + t.weight)),
      (e.weight += t.weight));
}
function ut(e) {
  var t = ge(e),
    n = Z(e, y(1, t + 1), `inEdges`),
    r = Z(e, y(t - 1, -1, -1), `outEdges`),
    i = $e(e);
  ft(e, i);
  for (var a = 1 / 0, o, s = 0, l = 0; l < 4; ++s, ++l) {
    (dt(s % 2 ? n : r, s % 4 >= 2), (i = j(e)));
    var u = Ze(e, i);
    u < a && ((l = 0), (o = c(i)), (a = u));
  }
  ft(e, o);
}
function Z(e, t, n) {
  return g(t, function (t) {
    return Ye(e, t, n);
  });
}
function dt(e, t) {
  var n = new E();
  T(e, function (e) {
    var r = e.graph().root,
      i = st(e, r, n, t);
    (T(i.vs, function (t, n) {
      e.node(t).order = n;
    }),
      Je(e, n, i.vs));
  });
}
function ft(e, t) {
  T(t, function (t) {
    T(t, function (t, n) {
      e.node(t).order = n;
    });
  });
}
function pt(e) {
  var t = ht(e);
  T(e.graph().dummyChains, function (n) {
    for (
      var r = e.node(n),
        i = r.edgeObj,
        a = mt(e, t, i.v, i.w),
        o = a.path,
        s = a.lca,
        c = 0,
        l = o[c],
        u = !0;
      n !== i.w;

    ) {
      if (((r = e.node(n)), u)) {
        for (; (l = o[c]) !== s && e.node(l).maxRank < r.rank; ) c++;
        l === s && (u = !1);
      }
      if (!u) {
        for (; c < o.length - 1 && e.node((l = o[c + 1])).minRank <= r.rank; )
          c++;
        l = o[c];
      }
      (e.setParent(n, l), (n = e.successors(n)[0]));
    }
  });
}
function mt(e, t, n, r) {
  var i = [],
    a = [],
    o = Math.min(t[n].low, t[r].low),
    s = Math.max(t[n].lim, t[r].lim),
    c = n,
    l;
  do ((c = e.parent(c)), i.push(c));
  while (c && (t[c].low > o || s > t[c].lim));
  for (l = c, c = r; (c = e.parent(c)) !== l; ) a.push(c);
  return { path: i.concat(a.reverse()), lca: l };
}
function ht(e) {
  var t = {},
    n = 0;
  function r(i) {
    var a = n;
    (T(e.children(i), r), (t[i] = { low: a, lim: n++ }));
  }
  return (T(e.children(), r), t);
}
function gt(e, t) {
  var n = {};
  function r(t, r) {
    var i = 0,
      a = 0,
      o = t.length,
      s = h(r);
    return (
      T(r, function (t, c) {
        var l = vt(e, t),
          u = l ? e.node(l).order : o;
        (l || t === s) &&
          (T(r.slice(a, c + 1), function (t) {
            T(e.predecessors(t), function (r) {
              var a = e.node(r),
                o = a.order;
              (o < i || u < o) && !(a.dummy && e.node(t).dummy) && yt(n, r, t);
            });
          }),
          (a = c + 1),
          (i = u));
      }),
      r
    );
  }
  return (S(t, r), n);
}
function _t(e, t) {
  var n = {};
  function r(t, r, i, a, o) {
    var s;
    T(y(r, i), function (r) {
      ((s = t[r]),
        e.node(s).dummy &&
          T(e.predecessors(s), function (t) {
            var r = e.node(t);
            r.dummy && (r.order < a || r.order > o) && yt(n, t, s);
          }));
    });
  }
  function i(t, n) {
    var i = -1,
      a,
      o = 0;
    return (
      T(n, function (s, c) {
        if (e.node(s).dummy === `border`) {
          var l = e.predecessors(s);
          l.length &&
            ((a = e.node(l[0]).order), r(n, o, c, i, a), (o = c), (i = a));
        }
        r(n, o, n.length, a, t.length);
      }),
      n
    );
  }
  return (S(t, i), n);
}
function vt(t, n) {
  if (t.node(n).dummy)
    return e(t.predecessors(n), function (e) {
      return t.node(e).dummy;
    });
}
function yt(e, t, n) {
  if (t > n) {
    var r = t;
    ((t = n), (n = r));
  }
  Object.prototype.hasOwnProperty.call(e, t) ||
    Object.defineProperty(e, t, {
      enumerable: !0,
      configurable: !0,
      value: {},
      writable: !0,
    });
  var i = e[t];
  Object.defineProperty(i, n, {
    enumerable: !0,
    configurable: !0,
    value: !0,
    writable: !0,
  });
}
function bt(e, t, n) {
  if (t > n) {
    var r = t;
    ((t = n), (n = r));
  }
  return !!e[t] && Object.prototype.hasOwnProperty.call(e[t], n);
}
function xt(e, t, n, r) {
  var i = {},
    a = {},
    o = {};
  return (
    T(t, function (e) {
      T(e, function (e, t) {
        ((i[e] = e), (a[e] = e), (o[e] = t));
      });
    }),
    T(t, function (e) {
      var t = -1;
      T(e, function (e) {
        var s = r(e);
        if (s.length) {
          s = d(s, function (e) {
            return o[e];
          });
          for (
            var c = (s.length - 1) / 2, l = Math.floor(c), u = Math.ceil(c);
            l <= u;
            ++l
          ) {
            var f = s[l];
            a[e] === e &&
              t < o[f] &&
              !bt(n, e, f) &&
              ((a[f] = e), (a[e] = i[e] = i[f]), (t = o[f]));
          }
        }
      });
    }),
    { root: i, align: a }
  );
}
function St(e, t, n, r, i) {
  var a = {},
    o = Ct(e, t, n, i),
    s = i ? `borderLeft` : `borderRight`;
  function c(e, t) {
    for (var n = o.nodes(), r = n.pop(), i = {}; r; )
      (i[r] ? e(r) : ((i[r] = !0), n.push(r), (n = n.concat(t(r)))),
        (r = n.pop()));
  }
  function l(e) {
    a[e] = o.inEdges(e).reduce(function (e, t) {
      return Math.max(e, a[t.v] + o.edge(t));
    }, 0);
  }
  function u(t) {
    var n = o.outEdges(t).reduce(function (e, t) {
        return Math.min(e, a[t.w] - o.edge(t));
      }, 1 / 0),
      r = e.node(t);
    n !== 1 / 0 && r.borderType !== s && (a[t] = Math.max(a[t], n));
  }
  return (
    c(l, o.predecessors.bind(o)),
    c(u, o.successors.bind(o)),
    T(r, function (e) {
      a[e] = a[n[e]];
    }),
    a
  );
}
function Ct(e, t, n, r) {
  var i = new E(),
    a = e.graph(),
    o = Ot(a.nodesep, a.edgesep, r);
  return (
    T(t, function (t) {
      var r;
      T(t, function (t) {
        var a = n[t];
        if ((i.setNode(a), r)) {
          var s = n[r],
            c = i.edge(s, a);
          i.setEdge(s, a, Math.max(o(e, t, r), c || 0));
        }
        r = t;
      });
    }),
    i
  );
}
function wt(e, t) {
  return v(x(t), function (t) {
    var n = -1 / 0,
      r = 1 / 0;
    return (
      s(t, function (t, i) {
        var a = kt(e, i) / 2;
        ((n = Math.max(t + a, n)), (r = Math.min(t - a, r)));
      }),
      n - r
    );
  });
}
function Tt(e, t) {
  var n = x(t),
    r = l(n),
    i = _(n);
  T([`u`, `d`], function (n) {
    T([`l`, `r`], function (a) {
      var o = n + a,
        s = e[o],
        c;
      if (s !== t) {
        var d = x(s);
        ((c = a === `l` ? r - l(d) : i - _(d)),
          c &&
            (e[o] = u(s, function (e) {
              return e + c;
            })));
      }
    });
  });
}
function Et(e, t) {
  return u(e.ul, function (n, r) {
    if (t) return e[t.toLowerCase()][r];
    var i = d(g(e, r));
    return (i[1] + i[2]) / 2;
  });
}
function Dt(e) {
  var n = j(e),
    r = t(gt(e, n), _t(e, n)),
    i = {},
    a;
  return (
    T([`u`, `d`], function (t) {
      ((a = t === `u` ? n : x(n).reverse()),
        T([`l`, `r`], function (n) {
          n === `r` &&
            (a = g(a, function (e) {
              return x(e).reverse();
            }));
          var o = (t === `u` ? e.predecessors : e.successors).bind(e),
            s = xt(e, a, r, o),
            c = St(e, a, s.root, s.align, n === `r`);
          (n === `r` &&
            (c = u(c, function (e) {
              return -e;
            })),
            (i[t + n] = c));
        }));
    }),
    Tt(i, wt(e, i)),
    Et(i, e.graph().align)
  );
}
function Ot(e, t, n) {
  return function (r, i, a) {
    var o = r.node(i),
      s = r.node(a),
      c = 0,
      l;
    if (
      ((c += o.width / 2), Object.prototype.hasOwnProperty.call(o, `labelpos`))
    )
      switch (o.labelpos.toLowerCase()) {
        case `l`:
          l = -o.width / 2;
          break;
        case `r`:
          l = o.width / 2;
      }
    if (
      (l && (c += n ? l : -l),
      (l = 0),
      (c += (o.dummy ? t : e) / 2),
      (c += (s.dummy ? t : e) / 2),
      (c += s.width / 2),
      Object.prototype.hasOwnProperty.call(s, `labelpos`))
    )
      switch (s.labelpos.toLowerCase()) {
        case `l`:
          l = s.width / 2;
          break;
        case `r`:
          l = -s.width / 2;
      }
    return (l && (c += n ? l : -l), (l = 0), c);
  };
}
function kt(e, t) {
  return e.node(t).width;
}
function At(e) {
  ((e = fe(e)),
    jt(e),
    n(Dt(e), function (t, n) {
      e.node(n).x = t;
    }));
}
function jt(e) {
  var t = j(e),
    n = e.graph().ranksep,
    r = 0;
  T(t, function (t) {
    var i = _(
      g(t, function (t) {
        return e.node(t).height;
      }),
    );
    (T(t, function (t) {
      e.node(t).y = r + i / 2;
    }),
      (r += i + n));
  });
}
function Mt(e, t) {
  var n = t && t.debugTiming ? ve : ye;
  n(`layout`, () => {
    var t = n(`  buildLayoutGraph`, () => Ut(e));
    (n(`  runLayout`, () => Nt(t, n)), n(`  updateInputGraph`, () => Pt(e, t)));
  });
}
function Nt(e, t) {
  (t(`    makeSpaceForEdgeLabels`, () => Wt(e)),
    t(`    removeSelfEdges`, () => $t(e)),
    t(`    acyclic`, () => ce(e)),
    t(`    nestingGraph.run`, () => Ue(e)),
    t(`    rank`, () => ze(fe(e))),
    t(`    injectEdgeLabelProxies`, () => Gt(e)),
    t(`    removeEmptyRanks`, () => he(e)),
    t(`    nestingGraph.cleanup`, () => qe(e)),
    t(`    normalizeRanks`, () => me(e)),
    t(`    assignRankMinMax`, () => Kt(e)),
    t(`    removeEdgeLabelProxies`, () => qt(e)),
    t(`    normalize.run`, () => Ee(e)),
    t(`    parentDummyChains`, () => pt(e)),
    t(`    addBorderSegments`, () => be(e)),
    t(`    order`, () => ut(e)),
    t(`    insertSelfEdges`, () => en(e)),
    t(`    adjustCoordinateSystem`, () => Se(e)),
    t(`    position`, () => At(e)),
    t(`    positionSelfEdges`, () => tn(e)),
    t(`    removeBorderNodes`, () => Qt(e)),
    t(`    normalize.undo`, () => Oe(e)),
    t(`    fixupEdgeLabelCoords`, () => Xt(e)),
    t(`    undoCoordinateSystem`, () => Ce(e)),
    t(`    translateGraph`, () => Jt(e)),
    t(`    assignNodeIntersects`, () => Yt(e)),
    t(`    reversePoints`, () => Zt(e)),
    t(`    acyclic.undo`, () => ue(e)));
}
function Pt(e, t) {
  (T(e.nodes(), function (n) {
    var r = e.node(n),
      i = t.node(n);
    r &&
      ((r.x = i.x),
      (r.y = i.y),
      t.children(n).length && ((r.width = i.width), (r.height = i.height)));
  }),
    T(e.edges(), function (n) {
      var r = e.edge(n),
        i = t.edge(n);
      ((r.points = i.points),
        Object.prototype.hasOwnProperty.call(i, `x`) &&
          ((r.x = i.x), (r.y = i.y)));
    }),
    (e.graph().width = t.graph().width),
    (e.graph().height = t.graph().height));
}
var Ft = [`nodesep`, `edgesep`, `ranksep`, `marginx`, `marginy`],
  It = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: `tb` },
  Lt = [`acyclicer`, `ranker`, `rankdir`, `align`],
  Rt = [`width`, `height`],
  zt = { width: 0, height: 0 },
  Bt = [`minlen`, `weight`, `width`, `height`, `labeloffset`],
  Vt = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: `r`,
  },
  Ht = [`labelpos`];
function Ut(e) {
  var n = new E({ multigraph: !0, compound: !0 }),
    r = $(e.graph());
  return (
    n.setGraph(t({}, It, Q(r, Ft), f(r, Lt))),
    T(e.nodes(), function (t) {
      var r = $(e.node(t));
      (n.setNode(t, a(Q(r, Rt), zt)), n.setParent(t, e.parent(t)));
    }),
    T(e.edges(), function (r) {
      var i = $(e.edge(r));
      n.setEdge(r, t({}, Vt, Q(i, Bt), f(i, Ht)));
    }),
    n
  );
}
function Wt(e) {
  var t = e.graph();
  ((t.ranksep /= 2),
    T(e.edges(), function (n) {
      var r = e.edge(n);
      ((r.minlen *= 2),
        r.labelpos.toLowerCase() !== `c` &&
          (t.rankdir === `TB` || t.rankdir === `BT`
            ? (r.width += r.labeloffset)
            : (r.height += r.labeloffset)));
    }));
}
function Gt(e) {
  T(e.edges(), function (t) {
    var n = e.edge(t);
    if (n.width && n.height) {
      var r = e.node(t.v);
      A(
        e,
        `edge-proxy`,
        { rank: (e.node(t.w).rank - r.rank) / 2 + r.rank, e: t },
        `_ep`,
      );
    }
  });
}
function Kt(e) {
  var t = 0;
  (T(e.nodes(), function (n) {
    var r = e.node(n);
    r.borderTop &&
      ((r.minRank = e.node(r.borderTop).rank),
      (r.maxRank = e.node(r.borderBottom).rank),
      (t = _(t, r.maxRank)));
  }),
    (e.graph().maxRank = t));
}
function qt(e) {
  T(e.nodes(), function (t) {
    var n = e.node(t);
    n.dummy === `edge-proxy` &&
      ((e.edge(n.e).labelRank = n.rank), e.removeNode(t));
  });
}
function Jt(e) {
  var t = 1 / 0,
    n = 0,
    r = 1 / 0,
    i = 0,
    a = e.graph(),
    o = a.marginx || 0,
    s = a.marginy || 0;
  function c(e) {
    var a = e.x,
      o = e.y,
      s = e.width,
      c = e.height;
    ((t = Math.min(t, a - s / 2)),
      (n = Math.max(n, a + s / 2)),
      (r = Math.min(r, o - c / 2)),
      (i = Math.max(i, o + c / 2)));
  }
  (T(e.nodes(), function (t) {
    c(e.node(t));
  }),
    T(e.edges(), function (t) {
      var n = e.edge(t);
      Object.prototype.hasOwnProperty.call(n, `x`) && c(n);
    }),
    (t -= o),
    (r -= s),
    T(e.nodes(), function (n) {
      var i = e.node(n);
      ((i.x -= t), (i.y -= r));
    }),
    T(e.edges(), function (n) {
      var i = e.edge(n);
      (T(i.points, function (e) {
        ((e.x -= t), (e.y -= r));
      }),
        Object.prototype.hasOwnProperty.call(i, `x`) && (i.x -= t),
        Object.prototype.hasOwnProperty.call(i, `y`) && (i.y -= r));
    }),
    (a.width = n - t + o),
    (a.height = i - r + s));
}
function Yt(e) {
  T(e.edges(), function (t) {
    var n = e.edge(t),
      r = e.node(t.v),
      i = e.node(t.w),
      a,
      o;
    (n.points
      ? ((a = n.points[0]), (o = n.points[n.points.length - 1]))
      : ((n.points = []), (a = i), (o = r)),
      n.points.unshift(pe(r, a)),
      n.points.push(pe(i, o)));
  });
}
function Xt(e) {
  T(e.edges(), function (t) {
    var n = e.edge(t);
    if (Object.prototype.hasOwnProperty.call(n, `x`))
      switch (
        ((n.labelpos === `l` || n.labelpos === `r`) &&
          (n.width -= n.labeloffset),
        n.labelpos)
      ) {
        case `l`:
          n.x -= n.width / 2 + n.labeloffset;
          break;
        case `r`:
          n.x += n.width / 2 + n.labeloffset;
      }
  });
}
function Zt(e) {
  T(e.edges(), function (t) {
    var n = e.edge(t);
    n.reversed && n.points.reverse();
  });
}
function Qt(e) {
  (T(e.nodes(), function (t) {
    if (e.children(t).length) {
      var n = e.node(t),
        r = e.node(n.borderTop),
        i = e.node(n.borderBottom),
        a = e.node(h(n.borderLeft)),
        o = e.node(h(n.borderRight));
      ((n.width = Math.abs(o.x - a.x)),
        (n.height = Math.abs(i.y - r.y)),
        (n.x = a.x + n.width / 2),
        (n.y = r.y + n.height / 2));
    }
  }),
    T(e.nodes(), function (t) {
      e.node(t).dummy === `border` && e.removeNode(t);
    }));
}
function $t(e) {
  T(e.edges(), function (t) {
    if (t.v === t.w) {
      var n = e.node(t.v);
      ((n.selfEdges ||= []),
        n.selfEdges.push({ e: t, label: e.edge(t) }),
        e.removeEdge(t));
    }
  });
}
function en(e) {
  var t = j(e);
  T(t, function (t) {
    var n = 0;
    T(t, function (t, r) {
      var i = e.node(t);
      ((i.order = r + n),
        T(i.selfEdges, function (t) {
          A(
            e,
            `selfedge`,
            {
              width: t.label.width,
              height: t.label.height,
              rank: i.rank,
              order: r + ++n,
              e: t.e,
              label: t.label,
            },
            `_se`,
          );
        }),
        delete i.selfEdges);
    });
  });
}
function tn(e) {
  T(e.nodes(), function (t) {
    var n = e.node(t);
    if (n.dummy === `selfedge`) {
      var r = e.node(n.e.v),
        i = r.x + r.width / 2,
        a = r.y,
        o = n.x - i,
        s = r.height / 2;
      (e.setEdge(n.e, n.label),
        e.removeNode(t),
        (n.label.points = [
          { x: i + (2 * o) / 3, y: a - s },
          { x: i + (5 * o) / 6, y: a - s },
          { x: i + o, y: a },
          { x: i + (5 * o) / 6, y: a + s },
          { x: i + (2 * o) / 3, y: a + s },
        ]),
        (n.label.x = n.x),
        (n.label.y = n.y));
    }
  });
}
function Q(e, t) {
  return u(f(e, t), Number);
}
function $(e) {
  var t = {};
  return (
    T(e, function (e, n) {
      t[n.toLowerCase()] = e;
    }),
    t
  );
}
export { Mt as t };
//# sourceMappingURL=dagre-5c3ba815f73d.js.map
