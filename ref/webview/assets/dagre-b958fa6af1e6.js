import {
  $ as e,
  Y as t,
  a as n,
  n as r,
  o as i,
  r as a,
  s as o,
} from "./union-5a693e552c13.js";
import {
  A as s,
  C as c,
  D as l,
  E as u,
  M as d,
  O as f,
  S as p,
  T as m,
  _ as h,
  b as g,
  d as ee,
  f as _,
  g as v,
  h as y,
  k as te,
  m as ne,
  p as b,
  v as x,
  w as re,
  x as S,
  y as C,
} from "./runtime.worker-e29df688df60.js";
import { t as w } from "./graphlib-fb4d6385a887.js";
var ie = class {
  constructor() {
    var e = {};
    ((e._next = e._prev = e), (this._sentinel = e));
  }
  dequeue() {
    var e = this._sentinel,
      t = e._prev;
    if (t !== e) return (T(t), t);
  }
  enqueue(e) {
    var t = this._sentinel;
    (e._prev && e._next && T(e),
      (e._next = t._next),
      (t._next._prev = e),
      (t._next = e),
      (e._prev = t));
  }
  toString() {
    for (var e = [], t = this._sentinel, n = t._prev; n !== t; )
      (e.push(JSON.stringify(n, ae)), (n = n._prev));
    return `[` + e.join(`, `) + `]`;
  }
};
function T(e) {
  ((e._prev._next = e._next),
    (e._next._prev = e._prev),
    delete e._next,
    delete e._prev);
}
function ae(e, t) {
  if (e !== `_next` && e !== `_prev`) return t;
}
var oe = t(1);
function se(e, t) {
  if (e.nodeCount() <= 1) return [];
  var n = le(e, t || oe),
    r = ce(n.graph, n.buckets, n.zeroIdx);
  return d(
    m(r, function (t) {
      return e.outEdges(t.v, t.w);
    }),
  );
}
function ce(e, t, n) {
  for (var r = [], i = t[t.length - 1], a = t[0], o; e.nodeCount(); ) {
    for (; (o = a.dequeue()); ) E(e, t, n, o);
    for (; (o = i.dequeue()); ) E(e, t, n, o);
    if (e.nodeCount()) {
      for (var s = t.length - 2; s > 0; --s)
        if (((o = t[s].dequeue()), o)) {
          r = r.concat(E(e, t, n, o, !0));
          break;
        }
    }
  }
  return r;
}
function E(e, t, n, r, i) {
  var a = i ? [] : void 0;
  return (
    o(e.inEdges(r.v), function (r) {
      var o = e.edge(r),
        s = e.node(r.v);
      (i && a.push({ v: r.v, w: r.w }), (s.out -= o), D(t, n, s));
    }),
    o(e.outEdges(r.v), function (r) {
      var i = e.edge(r),
        a = r.w,
        o = e.node(a);
      ((o.in -= i), D(t, n, o));
    }),
    e.removeNode(r.v),
    a
  );
}
function le(e, t) {
  var n = new w(),
    r = 0,
    i = 0;
  (o(e.nodes(), function (e) {
    n.setNode(e, { v: e, in: 0, out: 0 });
  }),
    o(e.edges(), function (e) {
      var a = n.edge(e.v, e.w) || 0,
        o = t(e),
        s = a + o;
      (n.setEdge(e.v, e.w, s),
        (i = Math.max(i, (n.node(e.v).out += o))),
        (r = Math.max(r, (n.node(e.w).in += o))));
    }));
  var a = y(i + r + 3).map(function () {
      return new ie();
    }),
    s = r + 1;
  return (
    o(n.nodes(), function (e) {
      D(a, s, n.node(e));
    }),
    { graph: n, buckets: a, zeroIdx: s }
  );
}
function D(e, t, n) {
  n.out
    ? n.in
      ? e[n.out - n.in + t].enqueue(n)
      : e[e.length - 1].enqueue(n)
    : e[0].enqueue(n);
}
function ue(e) {
  var t = e.graph().acyclicer === `greedy` ? se(e, n(e)) : de(e);
  o(t, function (t) {
    var n = e.edge(t);
    (e.removeEdge(t),
      (n.forwardName = t.name),
      (n.reversed = !0),
      e.setEdge(t.w, t.v, n, _(`rev`)));
  });
  function n(e) {
    return function (t) {
      return e.edge(t).weight;
    };
  }
}
function de(e) {
  var t = [],
    n = {},
    r = {};
  function i(a) {
    Object.prototype.hasOwnProperty.call(r, a) ||
      ((r[a] = !0),
      (n[a] = !0),
      o(e.outEdges(a), function (e) {
        Object.prototype.hasOwnProperty.call(n, e.w) ? t.push(e) : i(e.w);
      }),
      delete n[a]);
  }
  return (o(e.nodes(), i), t);
}
function fe(e) {
  o(e.edges(), function (t) {
    var n = e.edge(t);
    if (n.reversed) {
      e.removeEdge(t);
      var r = n.forwardName;
      (delete n.reversed, delete n.forwardName, e.setEdge(t.w, t.v, n, r));
    }
  });
}
function O(e, t, n, r) {
  var i;
  do i = _(r);
  while (e.hasNode(i));
  return ((n.dummy = t), e.setNode(i, n), i);
}
function pe(e) {
  var t = new w().setGraph(e.graph());
  return (
    o(e.nodes(), function (n) {
      t.setNode(n, e.node(n));
    }),
    o(e.edges(), function (n) {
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
function me(e) {
  var t = new w({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return (
    o(e.nodes(), function (n) {
      e.children(n).length || t.setNode(n, e.node(n));
    }),
    o(e.edges(), function (n) {
      t.setEdge(n, e.edge(n));
    }),
    t
  );
}
function he(e, t) {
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
function k(e) {
  var t = m(y(j(e) + 1), function () {
    return [];
  });
  return (
    o(e.nodes(), function (n) {
      var r = e.node(n),
        i = r.rank;
      a(i) || (t[i][r.order] = n);
    }),
    t
  );
}
function ge(e) {
  var t = x(
    m(e.nodes(), function (t) {
      return e.node(t).rank;
    }),
  );
  o(e.nodes(), function (n) {
    var r = e.node(n);
    p(r, `rank`) && (r.rank -= t);
  });
}
function _e(e) {
  var t = x(
      m(e.nodes(), function (t) {
        return e.node(t).rank;
      }),
    ),
    n = [];
  o(e.nodes(), function (r) {
    var i = e.node(r).rank - t;
    (n[i] || (n[i] = []), n[i].push(r));
  });
  var r = 0,
    i = e.graph().nodeRankFactor;
  o(n, function (t, n) {
    a(t) && n % i !== 0
      ? --r
      : r &&
        o(t, function (t) {
          e.node(t).rank += r;
        });
  });
}
function A(e, t, n, r) {
  var i = { width: 0, height: 0 };
  return (
    arguments.length >= 4 && ((i.rank = n), (i.order = r)),
    O(e, `border`, i, t)
  );
}
function j(e) {
  return g(
    m(e.nodes(), function (t) {
      var n = e.node(t).rank;
      if (!a(n)) return n;
    }),
  );
}
function ve(e, t) {
  var n = { lhs: [], rhs: [] };
  return (
    o(e, function (e) {
      t(e) ? n.lhs.push(e) : n.rhs.push(e);
    }),
    n
  );
}
function ye(e, t) {
  var n = te();
  try {
    return t();
  } finally {
    console.log(e + ` time: ` + (te() - n) + `ms`);
  }
}
function be(e, t) {
  return t();
}
function xe(e) {
  function t(n) {
    var r = e.children(n),
      i = e.node(n);
    if (
      (r.length && o(r, t), Object.prototype.hasOwnProperty.call(i, `minRank`))
    ) {
      ((i.borderLeft = []), (i.borderRight = []));
      for (var a = i.minRank, s = i.maxRank + 1; a < s; ++a)
        (M(e, `borderLeft`, `_bl`, n, i, a),
          M(e, `borderRight`, `_br`, n, i, a));
    }
  }
  o(e.children(), t);
}
function M(e, t, n, r, i, a) {
  var o = { width: 0, height: 0, rank: a, borderType: t },
    s = i[t][a - 1],
    c = O(e, `border`, o, n);
  ((i[t][a] = c), e.setParent(c, r), s && e.setEdge(s, c, { weight: 1 }));
}
function Se(e) {
  var t = e.graph().rankdir.toLowerCase();
  (t === `lr` || t === `rl`) && N(e);
}
function Ce(e) {
  var t = e.graph().rankdir.toLowerCase();
  ((t === `bt` || t === `rl`) && Te(e),
    (t === `lr` || t === `rl`) && (Ee(e), N(e)));
}
function N(e) {
  (o(e.nodes(), function (t) {
    we(e.node(t));
  }),
    o(e.edges(), function (t) {
      we(e.edge(t));
    }));
}
function we(e) {
  var t = e.width;
  ((e.width = e.height), (e.height = t));
}
function Te(e) {
  (o(e.nodes(), function (t) {
    P(e.node(t));
  }),
    o(e.edges(), function (t) {
      var n = e.edge(t);
      (o(n.points, P), Object.prototype.hasOwnProperty.call(n, `y`) && P(n));
    }));
}
function P(e) {
  e.y = -e.y;
}
function Ee(e) {
  (o(e.nodes(), function (t) {
    F(e.node(t));
  }),
    o(e.edges(), function (t) {
      var n = e.edge(t);
      (o(n.points, F), Object.prototype.hasOwnProperty.call(n, `x`) && F(n));
    }));
}
function F(e) {
  var t = e.x;
  ((e.x = e.y), (e.y = t));
}
function De(e) {
  ((e.graph().dummyChains = []),
    o(e.edges(), function (t) {
      Oe(e, t);
    }));
}
function Oe(e, t) {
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
        (u = O(e, `edge`, l, `_d`)),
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
function ke(e) {
  o(e.graph().dummyChains, function (t) {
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
function I(e) {
  var t = {};
  function n(r) {
    var i = e.node(r);
    if (Object.prototype.hasOwnProperty.call(t, r)) return i.rank;
    t[r] = !0;
    var a = x(
      m(e.outEdges(r), function (t) {
        return n(t.w) - e.edge(t).minlen;
      }),
    );
    return ((a === 1 / 0 || a == null) && (a = 0), (i.rank = a));
  }
  o(e.sources(), n);
}
function L(e, t) {
  return e.node(t.w).rank - e.node(t.v).rank - e.edge(t).minlen;
}
function R(e) {
  var t = new w({ directed: !1 }),
    n = e.nodes()[0],
    r = e.nodeCount();
  t.setNode(n, {});
  for (var i, a; Ae(t, e) < r; )
    ((i = je(t, e)), (a = t.hasNode(i.v) ? L(e, i) : -L(e, i)), Me(t, e, a));
  return t;
}
function Ae(e, t) {
  function n(r) {
    o(t.nodeEdges(r), function (i) {
      var a = i.v,
        o = r === a ? i.w : a;
      !e.hasNode(o) &&
        !L(t, i) &&
        (e.setNode(o, {}), e.setEdge(r, o, {}), n(o));
    });
  }
  return (o(e.nodes(), n), e.nodeCount());
}
function je(e, t) {
  return h(t.edges(), function (n) {
    if (e.hasNode(n.v) !== e.hasNode(n.w)) return L(t, n);
  });
}
function Me(e, t, n) {
  o(e.nodes(), function (e) {
    t.node(e).rank += n;
  });
}
(t(1), t(1), (Ne.CycleException = z));
function Ne(e) {
  var t = {},
    n = {},
    r = [];
  function i(a) {
    if (Object.prototype.hasOwnProperty.call(n, a)) throw new z();
    Object.prototype.hasOwnProperty.call(t, a) ||
      ((n[a] = !0),
      (t[a] = !0),
      o(e.predecessors(a), i),
      delete n[a],
      r.push(a));
  }
  if ((o(e.sinks(), i), ne(t) !== e.nodeCount())) throw new z();
  return r;
}
function z() {}
z.prototype = Error();
function B(t, n, r) {
  e(n) || (n = [n]);
  var i = (t.isDirected() ? t.successors : t.neighbors).bind(t),
    a = [],
    s = {};
  return (
    o(n, function (e) {
      if (!t.hasNode(e)) throw Error(`Graph does not have node: ` + e);
      V(t, e, r === `post`, s, i, a);
    }),
    a
  );
}
function V(e, t, n, r, i, a) {
  Object.prototype.hasOwnProperty.call(r, t) ||
    ((r[t] = !0),
    n || a.push(t),
    o(i(t), function (t) {
      V(e, t, n, r, i, a);
    }),
    n && a.push(t));
}
function Pe(e, t) {
  return B(e, t, `post`);
}
function Fe(e, t) {
  return B(e, t, `pre`);
}
((H.initLowLimValues = G),
  (H.initCutValues = U),
  (H.calcCutValue = W),
  (H.leaveEdge = q),
  (H.enterEdge = J),
  (H.exchangeEdges = Y));
function H(e) {
  ((e = pe(e)), I(e));
  var t = R(e);
  (G(t), U(t, e));
  for (var n, r; (n = q(t)); ) ((r = J(t, e, n)), Y(t, e, n, r));
}
function U(e, t) {
  var n = Pe(e, e.nodes());
  ((n = n.slice(0, n.length - 1)),
    o(n, function (n) {
      Ie(e, t, n);
    }));
}
function Ie(e, t, n) {
  var r = e.node(n).parent;
  e.edge(n, r).cutvalue = W(e, t, n);
}
function W(e, t, n) {
  var r = e.node(n).parent,
    i = !0,
    a = t.edge(n, r),
    s = 0;
  return (
    (a ||= ((i = !1), t.edge(r, n))),
    (s = a.weight),
    o(t.nodeEdges(n), function (a) {
      var o = a.v === n,
        c = o ? a.w : a.v;
      if (c !== r) {
        var l = o === i,
          u = t.edge(a).weight;
        if (((s += l ? u : -u), Re(e, n, c))) {
          var d = e.edge(n, c).cutvalue;
          s += l ? -d : d;
        }
      }
    }),
    s
  );
}
function G(e, t) {
  (arguments.length < 2 && (t = e.nodes()[0]), K(e, {}, 1, t));
}
function K(e, t, n, r, i) {
  var a = n,
    s = e.node(r);
  return (
    (t[r] = !0),
    o(e.neighbors(r), function (i) {
      Object.prototype.hasOwnProperty.call(t, i) || (n = K(e, t, n, i, r));
    }),
    (s.low = a),
    (s.lim = n++),
    i ? (s.parent = i) : delete s.parent,
    n
  );
}
function q(e) {
  return u(e.edges(), function (t) {
    return e.edge(t).cutvalue < 0;
  });
}
function J(e, t, n) {
  var r = n.v,
    a = n.w;
  t.hasEdge(r, a) || ((r = n.w), (a = n.v));
  var o = e.node(r),
    s = e.node(a),
    c = o,
    l = !1;
  o.lim > s.lim && ((c = s), (l = !0));
  var u = i(t.edges(), function (t) {
    return l === X(e, e.node(t.v), c) && l !== X(e, e.node(t.w), c);
  });
  return h(u, function (e) {
    return L(t, e);
  });
}
function Y(e, t, n, r) {
  var i = n.v,
    a = n.w;
  (e.removeEdge(i, a), e.setEdge(r.v, r.w, {}), G(e), U(e, t), Le(e, t));
}
function Le(e, t) {
  var n = Fe(
    e,
    u(e.nodes(), function (e) {
      return !t.node(e).parent;
    }),
  );
  ((n = n.slice(1)),
    o(n, function (n) {
      var r = e.node(n).parent,
        i = t.edge(n, r),
        a = !1;
      (i || ((i = t.edge(r, n)), (a = !0)),
        (t.node(n).rank = t.node(r).rank + (a ? i.minlen : -i.minlen)));
    }));
}
function Re(e, t, n) {
  return e.hasEdge(t, n);
}
function X(e, t, n) {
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
var Be = I;
function Ve(e) {
  (I(e), R(e));
}
function He(e) {
  H(e);
}
function Ue(e) {
  var t = O(e, `root`, {}, `_root`),
    r = Ge(e),
    i = g(n(r)) - 1,
    a = 2 * i + 1;
  ((e.graph().nestingRoot = t),
    o(e.edges(), function (t) {
      e.edge(t).minlen *= a;
    }));
  var s = Ke(e) + 1;
  (o(e.children(), function (n) {
    We(e, t, a, s, i, r, n);
  }),
    (e.graph().nodeRankFactor = a));
}
function We(e, t, n, r, i, a, s) {
  var c = e.children(s);
  if (!c.length) {
    s !== t && e.setEdge(t, s, { weight: 0, minlen: n });
    return;
  }
  var l = A(e, `_bt`),
    u = A(e, `_bb`),
    d = e.node(s);
  (e.setParent(l, s),
    (d.borderTop = l),
    e.setParent(u, s),
    (d.borderBottom = u),
    o(c, function (o) {
      We(e, t, n, r, i, a, o);
      var c = e.node(o),
        d = c.borderTop ? c.borderTop : o,
        f = c.borderBottom ? c.borderBottom : o,
        p = c.borderTop ? r : 2 * r,
        m = d === f ? i - a[s] + 1 : 1;
      (e.setEdge(l, d, { weight: p, minlen: m, nestingEdge: !0 }),
        e.setEdge(f, u, { weight: p, minlen: m, nestingEdge: !0 }));
    }),
    e.parent(s) || e.setEdge(t, l, { weight: 0, minlen: i + a[s] }));
}
function Ge(e) {
  var t = {};
  function n(r, i) {
    var a = e.children(r);
    (a &&
      a.length &&
      o(a, function (e) {
        n(e, i + 1);
      }),
      (t[r] = i));
  }
  return (
    o(e.children(), function (e) {
      n(e, 1);
    }),
    t
  );
}
function Ke(e) {
  return r(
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
    o(e.edges(), function (t) {
      e.edge(t).nestingEdge && e.removeEdge(t);
    }));
}
function Je(e, t, n) {
  var r = {},
    i;
  o(n, function (n) {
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
    i = new w({ compound: !0 })
      .setGraph({ root: r })
      .setDefaultNodeLabel(function (t) {
        return e.node(t);
      });
  return (
    o(e.nodes(), function (s) {
      var c = e.node(s),
        l = e.parent(s);
      (c.rank === t || (c.minRank <= t && t <= c.maxRank)) &&
        (i.setNode(s),
        i.setParent(s, l || r),
        o(e[n](s), function (t) {
          var n = t.v === s ? t.w : t.v,
            r = i.edge(n, s),
            o = a(r) ? 0 : r.weight;
          i.setEdge(n, s, { weight: e.edge(t).weight + o });
        }),
        Object.prototype.hasOwnProperty.call(c, `minRank`) &&
          i.setNode(s, {
            borderLeft: c.borderLeft[t],
            borderRight: c.borderRight[t],
          }));
    }),
    i
  );
}
function Xe(e) {
  for (var t; e.hasNode((t = _(`_root`))); );
  return t;
}
function Ze(e, t) {
  for (var n = 0, r = 1; r < t.length; ++r) n += Qe(e, t[r - 1], t[r]);
  return n;
}
function Qe(e, t, n) {
  for (
    var r = ee(
        n,
        m(n, function (e, t) {
          return t;
        }),
      ),
      i = d(
        m(t, function (t) {
          return b(
            m(e.outEdges(t), function (t) {
              return { pos: r[t.w], weight: e.edge(t).weight };
            }),
            `pos`,
          );
        }),
      ),
      a = 1;
    a < n.length;

  )
    a <<= 1;
  var s = 2 * a - 1;
  --a;
  var c = m(Array(s), function () {
      return 0;
    }),
    l = 0;
  return (
    o(
      i.forEach(function (e) {
        var t = e.pos + a;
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
    n = i(e.nodes(), function (t) {
      return !e.children(t).length;
    }),
    r = g(
      m(n, function (t) {
        return e.node(t).rank;
      }),
    ),
    a = m(y(r + 1), function () {
      return [];
    });
  function s(n) {
    p(t, n) || ((t[n] = !0), a[e.node(n).rank].push(n), o(e.successors(n), s));
  }
  var c = b(n, function (t) {
    return e.node(t).rank;
  });
  return (o(c, s), a);
}
function et(e, t) {
  return m(t, function (t) {
    var n = e.inEdges(t);
    if (n.length) {
      var i = r(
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
      return { v: t, barycenter: i.sum / i.weight, weight: i.weight };
    }
    return { v: t };
  });
}
function tt(e, t) {
  var n = {};
  return (
    o(e, function (e, t) {
      var r = (n[e.v] = { indegree: 0, in: [], out: [], vs: [e.v], i: t });
      a(e.barycenter) || ((r.barycenter = e.barycenter), (r.weight = e.weight));
    }),
    o(t.edges(), function (e) {
      var t = n[e.v],
        r = n[e.w];
      !a(t) && !a(r) && (r.indegree++, t.out.push(n[e.w]));
    }),
    nt(
      i(n, function (e) {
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
        ((a(t.barycenter) || a(e.barycenter) || t.barycenter >= e.barycenter) &&
          rt(e, t));
    };
  }
  function r(t) {
    return function (n) {
      (n.in.push(t), --n.indegree === 0 && e.push(n));
    };
  }
  for (; e.length; ) {
    var s = e.pop();
    (t.push(s), o(s.in.reverse(), n(s)), o(s.out, r(s)));
  }
  return m(
    i(t, function (e) {
      return !e.merged;
    }),
    function (e) {
      return v(e, [`vs`, `i`, `barycenter`, `weight`]);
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
  var n = ve(e, function (e) {
      return Object.prototype.hasOwnProperty.call(e, `barycenter`);
    }),
    r = n.lhs,
    i = b(n.rhs, function (e) {
      return -e.i;
    }),
    a = [],
    s = 0,
    c = 0,
    l = 0;
  (r.sort(ot(!!t)),
    (l = at(a, i, l)),
    o(r, function (e) {
      ((l += e.vs.length),
        a.push(e.vs),
        (s += e.barycenter * e.weight),
        (c += e.weight),
        (l = at(a, i, l)));
    }));
  var u = { vs: d(a) };
  return (c && ((u.barycenter = s / c), (u.weight = c)), u);
}
function at(e, t, n) {
  for (var r; t.length && (r = l(t)).i <= n; ) (t.pop(), e.push(r.vs), n++);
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
    s = e.node(t),
    c = s ? s.borderLeft : void 0,
    l = s ? s.borderRight : void 0,
    u = {};
  c &&
    (a = i(a, function (e) {
      return e !== c && e !== l;
    }));
  var f = et(e, a);
  o(f, function (t) {
    if (e.children(t.v).length) {
      var i = st(e, t.v, n, r);
      ((u[t.v] = i),
        Object.prototype.hasOwnProperty.call(i, `barycenter`) && lt(t, i));
    }
  });
  var p = tt(f, n);
  ct(p, u);
  var m = it(p, r);
  if (c && ((m.vs = d([c, m.vs, l])), e.predecessors(c).length)) {
    var h = e.node(e.predecessors(c)[0]),
      g = e.node(e.predecessors(l)[0]);
    (Object.prototype.hasOwnProperty.call(m, `barycenter`) ||
      ((m.barycenter = 0), (m.weight = 0)),
      (m.barycenter =
        (m.barycenter * m.weight + h.order + g.order) / (m.weight + 2)),
      (m.weight += 2));
  }
  return m;
}
function ct(e, t) {
  o(e, function (e) {
    e.vs = d(
      e.vs.map(function (e) {
        return t[e] ? t[e].vs : e;
      }),
    );
  });
}
function lt(e, t) {
  a(e.barycenter)
    ? ((e.barycenter = t.barycenter), (e.weight = t.weight))
    : ((e.barycenter =
        (e.barycenter * e.weight + t.barycenter * t.weight) /
        (e.weight + t.weight)),
      (e.weight += t.weight));
}
function ut(e) {
  var t = j(e),
    n = dt(e, y(1, t + 1), `inEdges`),
    r = dt(e, y(t - 1, -1, -1), `outEdges`),
    i = $e(e);
  pt(e, i);
  for (var a = 1 / 0, o, c = 0, l = 0; l < 4; ++c, ++l) {
    (ft(c % 2 ? n : r, c % 4 >= 2), (i = k(e)));
    var u = Ze(e, i);
    u < a && ((l = 0), (o = s(i)), (a = u));
  }
  pt(e, o);
}
function dt(e, t, n) {
  return m(t, function (t) {
    return Ye(e, t, n);
  });
}
function ft(e, t) {
  var n = new w();
  o(e, function (e) {
    var r = e.graph().root,
      i = st(e, r, n, t);
    (o(i.vs, function (t, n) {
      e.node(t).order = n;
    }),
      Je(e, n, i.vs));
  });
}
function pt(e, t) {
  o(t, function (t) {
    o(t, function (t, n) {
      e.node(t).order = n;
    });
  });
}
function mt(e) {
  var t = gt(e);
  o(e.graph().dummyChains, function (n) {
    for (
      var r = e.node(n),
        i = r.edgeObj,
        a = ht(e, t, i.v, i.w),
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
function ht(e, t, n, r) {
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
function gt(e) {
  var t = {},
    n = 0;
  function r(i) {
    var a = n;
    (o(e.children(i), r), (t[i] = { low: a, lim: n++ }));
  }
  return (o(e.children(), r), t);
}
function _t(e, t) {
  var n = {};
  function i(t, r) {
    var i = 0,
      a = 0,
      s = t.length,
      c = l(r);
    return (
      o(r, function (t, l) {
        var u = yt(e, t),
          d = u ? e.node(u).order : s;
        (u || t === c) &&
          (o(r.slice(a, l + 1), function (t) {
            o(e.predecessors(t), function (r) {
              var a = e.node(r),
                o = a.order;
              (o < i || d < o) && !(a.dummy && e.node(t).dummy) && Z(n, r, t);
            });
          }),
          (a = l + 1),
          (i = d));
      }),
      r
    );
  }
  return (r(t, i), n);
}
function vt(e, t) {
  var n = {};
  function i(t, r, i, a, s) {
    var c;
    o(y(r, i), function (r) {
      ((c = t[r]),
        e.node(c).dummy &&
          o(e.predecessors(c), function (t) {
            var r = e.node(t);
            r.dummy && (r.order < a || r.order > s) && Z(n, t, c);
          }));
    });
  }
  function a(t, n) {
    var r = -1,
      a,
      s = 0;
    return (
      o(n, function (o, c) {
        if (e.node(o).dummy === `border`) {
          var l = e.predecessors(o);
          l.length &&
            ((a = e.node(l[0]).order), i(n, s, c, r, a), (s = c), (r = a));
        }
        i(n, s, n.length, a, t.length);
      }),
      n
    );
  }
  return (r(t, a), n);
}
function yt(e, t) {
  if (e.node(t).dummy)
    return u(e.predecessors(t), function (t) {
      return e.node(t).dummy;
    });
}
function Z(e, t, n) {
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
    s = {};
  return (
    o(t, function (e) {
      o(e, function (e, t) {
        ((i[e] = e), (a[e] = e), (s[e] = t));
      });
    }),
    o(t, function (e) {
      var t = -1;
      o(e, function (e) {
        var o = r(e);
        if (o.length) {
          o = b(o, function (e) {
            return s[e];
          });
          for (
            var c = (o.length - 1) / 2, l = Math.floor(c), u = Math.ceil(c);
            l <= u;
            ++l
          ) {
            var d = o[l];
            a[e] === e &&
              t < s[d] &&
              !bt(n, e, d) &&
              ((a[d] = e), (a[e] = i[e] = i[d]), (t = s[d]));
          }
        }
      });
    }),
    { root: i, align: a }
  );
}
function St(e, t, n, r, i) {
  var a = {},
    s = Ct(e, t, n, i),
    c = i ? `borderLeft` : `borderRight`;
  function l(e, t) {
    for (var n = s.nodes(), r = n.pop(), i = {}; r; )
      (i[r] ? e(r) : ((i[r] = !0), n.push(r), (n = n.concat(t(r)))),
        (r = n.pop()));
  }
  function u(e) {
    a[e] = s.inEdges(e).reduce(function (e, t) {
      return Math.max(e, a[t.v] + s.edge(t));
    }, 0);
  }
  function d(t) {
    var n = s.outEdges(t).reduce(function (e, t) {
        return Math.min(e, a[t.w] - s.edge(t));
      }, 1 / 0),
      r = e.node(t);
    n !== 1 / 0 && r.borderType !== c && (a[t] = Math.max(a[t], n));
  }
  return (
    l(u, s.predecessors.bind(s)),
    l(d, s.successors.bind(s)),
    o(r, function (e) {
      a[e] = a[n[e]];
    }),
    a
  );
}
function Ct(e, t, n, r) {
  var i = new w(),
    a = e.graph(),
    s = Ot(a.nodesep, a.edgesep, r);
  return (
    o(t, function (t) {
      var r;
      o(t, function (t) {
        var a = n[t];
        if ((i.setNode(a), r)) {
          var o = n[r],
            c = i.edge(o, a);
          i.setEdge(o, a, Math.max(s(e, t, r), c || 0));
        }
        r = t;
      });
    }),
    i
  );
}
function wt(e, t) {
  return h(n(t), function (t) {
    var n = -1 / 0,
      r = 1 / 0;
    return (
      re(t, function (t, i) {
        var a = kt(e, i) / 2;
        ((n = Math.max(t + a, n)), (r = Math.min(t - a, r)));
      }),
      n - r
    );
  });
}
function Tt(e, t) {
  var r = n(t),
    i = x(r),
    a = g(r);
  o([`u`, `d`], function (r) {
    o([`l`, `r`], function (o) {
      var s = r + o,
        c = e[s],
        l;
      if (c !== t) {
        var u = n(c);
        ((l = o === `l` ? i - x(u) : a - g(u)),
          l &&
            (e[s] = S(c, function (e) {
              return e + l;
            })));
      }
    });
  });
}
function Et(e, t) {
  return S(e.ul, function (n, r) {
    if (t) return e[t.toLowerCase()][r];
    var i = b(m(e, r));
    return (i[1] + i[2]) / 2;
  });
}
function Dt(e) {
  var t = k(e),
    r = C(_t(e, t), vt(e, t)),
    i = {},
    a;
  return (
    o([`u`, `d`], function (s) {
      ((a = s === `u` ? t : n(t).reverse()),
        o([`l`, `r`], function (t) {
          t === `r` &&
            (a = m(a, function (e) {
              return n(e).reverse();
            }));
          var o = (s === `u` ? e.predecessors : e.successors).bind(e),
            c = xt(e, a, r, o),
            l = St(e, a, c.root, c.align, t === `r`);
          (t === `r` &&
            (l = S(l, function (e) {
              return -e;
            })),
            (i[s + t] = l));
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
  ((e = me(e)),
    jt(e),
    c(Dt(e), function (t, n) {
      e.node(n).x = t;
    }));
}
function jt(e) {
  var t = k(e),
    n = e.graph().ranksep,
    r = 0;
  o(t, function (t) {
    var i = g(
      m(t, function (t) {
        return e.node(t).height;
      }),
    );
    (o(t, function (t) {
      e.node(t).y = r + i / 2;
    }),
      (r += i + n));
  });
}
function Mt(e, t) {
  var n = t && t.debugTiming ? ye : be;
  n(`layout`, () => {
    var t = n(`  buildLayoutGraph`, () => Ut(e));
    (n(`  runLayout`, () => Nt(t, n)), n(`  updateInputGraph`, () => Pt(e, t)));
  });
}
function Nt(e, t) {
  (t(`    makeSpaceForEdgeLabels`, () => Wt(e)),
    t(`    removeSelfEdges`, () => $t(e)),
    t(`    acyclic`, () => ue(e)),
    t(`    nestingGraph.run`, () => Ue(e)),
    t(`    rank`, () => ze(me(e))),
    t(`    injectEdgeLabelProxies`, () => Gt(e)),
    t(`    removeEmptyRanks`, () => _e(e)),
    t(`    nestingGraph.cleanup`, () => qe(e)),
    t(`    normalizeRanks`, () => ge(e)),
    t(`    assignRankMinMax`, () => Kt(e)),
    t(`    removeEdgeLabelProxies`, () => qt(e)),
    t(`    normalize.run`, () => De(e)),
    t(`    parentDummyChains`, () => mt(e)),
    t(`    addBorderSegments`, () => xe(e)),
    t(`    order`, () => ut(e)),
    t(`    insertSelfEdges`, () => en(e)),
    t(`    adjustCoordinateSystem`, () => Se(e)),
    t(`    position`, () => At(e)),
    t(`    positionSelfEdges`, () => tn(e)),
    t(`    removeBorderNodes`, () => Qt(e)),
    t(`    normalize.undo`, () => ke(e)),
    t(`    fixupEdgeLabelCoords`, () => Xt(e)),
    t(`    undoCoordinateSystem`, () => Ce(e)),
    t(`    translateGraph`, () => Jt(e)),
    t(`    assignNodeIntersects`, () => Yt(e)),
    t(`    reversePoints`, () => Zt(e)),
    t(`    acyclic.undo`, () => fe(e)));
}
function Pt(e, t) {
  (o(e.nodes(), function (n) {
    var r = e.node(n),
      i = t.node(n);
    r &&
      ((r.x = i.x),
      (r.y = i.y),
      t.children(n).length && ((r.width = i.width), (r.height = i.height)));
  }),
    o(e.edges(), function (n) {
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
  var t = new w({ multigraph: !0, compound: !0 }),
    n = $(e.graph());
  return (
    t.setGraph(C({}, It, Q(n, Ft), v(n, Lt))),
    o(e.nodes(), function (n) {
      var r = $(e.node(n));
      (t.setNode(n, f(Q(r, Rt), zt)), t.setParent(n, e.parent(n)));
    }),
    o(e.edges(), function (n) {
      var r = $(e.edge(n));
      t.setEdge(n, C({}, Vt, Q(r, Bt), v(r, Ht)));
    }),
    t
  );
}
function Wt(e) {
  var t = e.graph();
  ((t.ranksep /= 2),
    o(e.edges(), function (n) {
      var r = e.edge(n);
      ((r.minlen *= 2),
        r.labelpos.toLowerCase() !== `c` &&
          (t.rankdir === `TB` || t.rankdir === `BT`
            ? (r.width += r.labeloffset)
            : (r.height += r.labeloffset)));
    }));
}
function Gt(e) {
  o(e.edges(), function (t) {
    var n = e.edge(t);
    if (n.width && n.height) {
      var r = e.node(t.v);
      O(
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
  (o(e.nodes(), function (n) {
    var r = e.node(n);
    r.borderTop &&
      ((r.minRank = e.node(r.borderTop).rank),
      (r.maxRank = e.node(r.borderBottom).rank),
      (t = g(t, r.maxRank)));
  }),
    (e.graph().maxRank = t));
}
function qt(e) {
  o(e.nodes(), function (t) {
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
    s = a.marginx || 0,
    c = a.marginy || 0;
  function l(e) {
    var a = e.x,
      o = e.y,
      s = e.width,
      c = e.height;
    ((t = Math.min(t, a - s / 2)),
      (n = Math.max(n, a + s / 2)),
      (r = Math.min(r, o - c / 2)),
      (i = Math.max(i, o + c / 2)));
  }
  (o(e.nodes(), function (t) {
    l(e.node(t));
  }),
    o(e.edges(), function (t) {
      var n = e.edge(t);
      Object.prototype.hasOwnProperty.call(n, `x`) && l(n);
    }),
    (t -= s),
    (r -= c),
    o(e.nodes(), function (n) {
      var i = e.node(n);
      ((i.x -= t), (i.y -= r));
    }),
    o(e.edges(), function (n) {
      var i = e.edge(n);
      (o(i.points, function (e) {
        ((e.x -= t), (e.y -= r));
      }),
        Object.prototype.hasOwnProperty.call(i, `x`) && (i.x -= t),
        Object.prototype.hasOwnProperty.call(i, `y`) && (i.y -= r));
    }),
    (a.width = n - t + s),
    (a.height = i - r + c));
}
function Yt(e) {
  o(e.edges(), function (t) {
    var n = e.edge(t),
      r = e.node(t.v),
      i = e.node(t.w),
      a,
      o;
    (n.points
      ? ((a = n.points[0]), (o = n.points[n.points.length - 1]))
      : ((n.points = []), (a = i), (o = r)),
      n.points.unshift(he(r, a)),
      n.points.push(he(i, o)));
  });
}
function Xt(e) {
  o(e.edges(), function (t) {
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
  o(e.edges(), function (t) {
    var n = e.edge(t);
    n.reversed && n.points.reverse();
  });
}
function Qt(e) {
  (o(e.nodes(), function (t) {
    if (e.children(t).length) {
      var n = e.node(t),
        r = e.node(n.borderTop),
        i = e.node(n.borderBottom),
        a = e.node(l(n.borderLeft)),
        o = e.node(l(n.borderRight));
      ((n.width = Math.abs(o.x - a.x)),
        (n.height = Math.abs(i.y - r.y)),
        (n.x = a.x + n.width / 2),
        (n.y = r.y + n.height / 2));
    }
  }),
    o(e.nodes(), function (t) {
      e.node(t).dummy === `border` && e.removeNode(t);
    }));
}
function $t(e) {
  o(e.edges(), function (t) {
    if (t.v === t.w) {
      var n = e.node(t.v);
      ((n.selfEdges ||= []),
        n.selfEdges.push({ e: t, label: e.edge(t) }),
        e.removeEdge(t));
    }
  });
}
function en(e) {
  var t = k(e);
  o(t, function (t) {
    var n = 0;
    o(t, function (t, r) {
      var i = e.node(t);
      ((i.order = r + n),
        o(i.selfEdges, function (t) {
          O(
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
  o(e.nodes(), function (t) {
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
  return S(v(e, t), Number);
}
function $(e) {
  var t = {};
  return (
    o(e, function (e, n) {
      t[n.toLowerCase()] = e;
    }),
    t
  );
}
export { Mt as t };
//# sourceMappingURL=dagre-b958fa6af1e6.js.map
