import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Qt as t,
  Ut as n,
  Wt as r,
  Zt as i,
  a,
  d as o,
  f as s,
  i as c,
  l,
  m as u,
  o as d,
  p as f,
  r as p,
  u as m,
} from "./union-2f12e2dfc01f.js";
import {
  A as h,
  B as g,
  C as ee,
  D as te,
  E as ne,
  F as re,
  I as ie,
  L as ae,
  M as _,
  N as oe,
  O as se,
  P as ce,
  R as le,
  S as v,
  T as ue,
  _ as de,
  a as y,
  b,
  d as fe,
  f as x,
  g as S,
  h as C,
  i as w,
  j as pe,
  k as me,
  l as T,
  m as E,
  n as he,
  o as D,
  p as O,
  r as k,
  s as ge,
  t as _e,
  u as A,
  v as j,
  w as ve,
  x as ye,
  y as M,
  z as N,
} from "./zipObject-b39425e8947b.js";
import { n as P, t as F } from "./map-3ea4bc6d7205.js";
import { n as I, r as be, t as L } from "./graphlib-29dd066428e4.js";
function xe(e) {
  ((e._prev._next = e._next),
    (e._next._prev = e._prev),
    delete e._next,
    delete e._prev);
}
function Se(e, t) {
  if (e !== `_next` && e !== `_prev`) return t;
}
var Ce;
function we() {
  return (we = e(() => {
    Ce = class {
      constructor() {
        var e = {};
        ((e._next = e._prev = e), (this._sentinel = e));
      }
      dequeue() {
        var e = this._sentinel,
          t = e._prev;
        if (t !== e) return (xe(t), t);
      }
      enqueue(e) {
        var t = this._sentinel;
        (e._prev && e._next && xe(e),
          (e._next = t._next),
          (t._next._prev = e),
          (t._next = e),
          (e._prev = t));
      }
      toString() {
        for (var e = [], t = this._sentinel, n = t._prev; n !== t; )
          (e.push(JSON.stringify(n, Se)), (n = n._prev));
        return `[` + e.join(`, `) + `]`;
      }
    };
  }))();
}
function Te(e, t) {
  if (e.nodeCount() <= 1) return [];
  var n = De(e, t || Oe),
    r = Ee(n.graph, n.buckets, n.zeroIdx);
  return N(
    P(r, function (t) {
      return e.outEdges(t.v, t.w);
    }),
  );
}
function Ee(e, t, n) {
  for (var r = [], i = t[t.length - 1], a = t[0], o; e.nodeCount(); ) {
    for (; (o = a.dequeue()); ) R(e, t, n, o);
    for (; (o = i.dequeue()); ) R(e, t, n, o);
    if (e.nodeCount()) {
      for (var s = t.length - 2; s > 0; --s)
        if (((o = t[s].dequeue()), o)) {
          r = r.concat(R(e, t, n, o, !0));
          break;
        }
    }
  }
  return r;
}
function R(e, t, n, r, i) {
  var a = i ? [] : void 0;
  return (
    f(e.inEdges(r.v), function (r) {
      var o = e.edge(r),
        s = e.node(r.v);
      (i && a.push({ v: r.v, w: r.w }), (s.out -= o), z(t, n, s));
    }),
    f(e.outEdges(r.v), function (r) {
      var i = e.edge(r),
        a = r.w,
        o = e.node(a);
      ((o.in -= i), z(t, n, o));
    }),
    e.removeNode(r.v),
    a
  );
}
function De(e, t) {
  var n = new I(),
    r = 0,
    i = 0;
  (f(e.nodes(), function (e) {
    n.setNode(e, { v: e, in: 0, out: 0 });
  }),
    f(e.edges(), function (e) {
      var a = n.edge(e.v, e.w) || 0,
        o = t(e),
        s = a + o;
      (n.setEdge(e.v, e.w, s),
        (i = Math.max(i, (n.node(e.v).out += o))),
        (r = Math.max(r, (n.node(e.w).in += o))));
    }));
  var a = A(i + r + 3).map(function () {
      return new Ce();
    }),
    o = r + 1;
  return (
    f(n.nodes(), function (e) {
      z(a, o, n.node(e));
    }),
    { graph: n, buckets: a, zeroIdx: o }
  );
}
function z(e, t, n) {
  n.out
    ? n.in
      ? e[n.out - n.in + t].enqueue(n)
      : e[e.length - 1].enqueue(n)
    : e[0].enqueue(n);
}
var Oe;
function ke() {
  return (ke = e(() => {
    (r(), g(), F(), u(), T(), L(), we(), (Oe = n(1)));
  }))();
}
function Ae(e) {
  var t = e.graph().acyclicer === `greedy` ? Te(e, n(e)) : je(e);
  f(t, function (t) {
    var n = e.edge(t);
    (e.removeEdge(t),
      (n.forwardName = t.name),
      (n.reversed = !0),
      e.setEdge(t.w, t.v, n, w(`rev`)));
  });
  function n(e) {
    return function (t) {
      return e.edge(t).weight;
    };
  }
}
function je(e) {
  var t = [],
    n = {},
    r = {};
  function i(a) {
    Object.prototype.hasOwnProperty.call(r, a) ||
      ((r[a] = !0),
      (n[a] = !0),
      f(e.outEdges(a), function (e) {
        Object.prototype.hasOwnProperty.call(n, e.w) ? t.push(e) : i(e.w);
      }),
      delete n[a]);
  }
  return (f(e.nodes(), i), t);
}
function Me(e) {
  f(e.edges(), function (t) {
    var n = e.edge(t);
    if (n.reversed) {
      e.removeEdge(t);
      var r = n.forwardName;
      (delete n.reversed, delete n.forwardName, e.setEdge(t.w, t.v, n, r));
    }
  });
}
function B() {
  return (B = e(() => {
    (u(), k(), ke());
  }))();
}
function V(e, t, n, r) {
  var i;
  do i = w(r);
  while (e.hasNode(i));
  return ((n.dummy = t), e.setNode(i, n), i);
}
function Ne(e) {
  var t = new I().setGraph(e.graph());
  return (
    f(e.nodes(), function (n) {
      t.setNode(n, e.node(n));
    }),
    f(e.edges(), function (n) {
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
function Pe(e) {
  var t = new I({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return (
    f(e.nodes(), function (n) {
      e.children(n).length || t.setNode(n, e.node(n));
    }),
    f(e.edges(), function (n) {
      t.setEdge(n, e.edge(n));
    }),
    t
  );
}
function Fe(e, t) {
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
function H(e) {
  var t = P(A(ze(e) + 1), function () {
    return [];
  });
  return (
    f(e.nodes(), function (n) {
      var r = e.node(n),
        i = r.rank;
      d(i) || (t[i][r.order] = n);
    }),
    t
  );
}
function Ie(e) {
  var t = S(
    P(e.nodes(), function (t) {
      return e.node(t).rank;
    }),
  );
  f(e.nodes(), function (n) {
    var r = e.node(n);
    ee(r, `rank`) && (r.rank -= t);
  });
}
function Le(e) {
  var t = S(
      P(e.nodes(), function (t) {
        return e.node(t).rank;
      }),
    ),
    n = [];
  f(e.nodes(), function (r) {
    var i = e.node(r).rank - t;
    (n[i] || (n[i] = []), n[i].push(r));
  });
  var r = 0,
    i = e.graph().nodeRankFactor;
  f(n, function (t, n) {
    d(t) && n % i !== 0
      ? --r
      : r &&
        f(t, function (t) {
          e.node(t).rank += r;
        });
  });
}
function Re(e, t, n, r) {
  var i = { width: 0, height: 0 };
  return (
    arguments.length >= 4 && ((i.rank = n), (i.order = r)),
    V(e, `border`, i, t)
  );
}
function ze(e) {
  return b(
    P(e.nodes(), function (t) {
      var n = e.node(t).rank;
      if (!d(n)) return n;
    }),
  );
}
function Be(e, t) {
  var n = { lhs: [], rhs: [] };
  return (
    f(e, function (e) {
      t(e) ? n.lhs.push(e) : n.rhs.push(e);
    }),
    n
  );
}
function Ve(e, t) {
  var n = ie();
  try {
    return t();
  } finally {
    console.log(e + ` time: ` + (ie() - n) + `ms`);
  }
}
function He(e, t) {
  return t();
}
function U() {
  return (U = e(() => {
    (k(), u(), F(), T(), a(), C(), ve(), M(), re(), L());
  }))();
}
function Ue(e) {
  function t(n) {
    var r = e.children(n),
      i = e.node(n);
    if (
      (r.length && f(r, t), Object.prototype.hasOwnProperty.call(i, `minRank`))
    ) {
      ((i.borderLeft = []), (i.borderRight = []));
      for (var a = i.minRank, o = i.maxRank + 1; a < o; ++a)
        (We(e, `borderLeft`, `_bl`, n, i, a),
          We(e, `borderRight`, `_br`, n, i, a));
    }
  }
  f(e.children(), t);
}
function We(e, t, n, r, i, a) {
  var o = { width: 0, height: 0, rank: a, borderType: t },
    s = i[t][a - 1],
    c = V(e, `border`, o, n);
  ((i[t][a] = c), e.setParent(c, r), s && e.setEdge(s, c, { weight: 1 }));
}
function Ge() {
  return (Ge = e(() => {
    (u(), U());
  }))();
}
function Ke(e) {
  var t = e.graph().rankdir.toLowerCase();
  (t === `lr` || t === `rl`) && Je(e);
}
function qe(e) {
  var t = e.graph().rankdir.toLowerCase();
  ((t === `bt` || t === `rl`) && Xe(e),
    (t === `lr` || t === `rl`) && (Ze(e), Je(e)));
}
function Je(e) {
  (f(e.nodes(), function (t) {
    Ye(e.node(t));
  }),
    f(e.edges(), function (t) {
      Ye(e.edge(t));
    }));
}
function Ye(e) {
  var t = e.width;
  ((e.width = e.height), (e.height = t));
}
function Xe(e) {
  (f(e.nodes(), function (t) {
    W(e.node(t));
  }),
    f(e.edges(), function (t) {
      var n = e.edge(t);
      (f(n.points, W), Object.prototype.hasOwnProperty.call(n, `y`) && W(n));
    }));
}
function W(e) {
  e.y = -e.y;
}
function Ze(e) {
  (f(e.nodes(), function (t) {
    G(e.node(t));
  }),
    f(e.edges(), function (t) {
      var n = e.edge(t);
      (f(n.points, G), Object.prototype.hasOwnProperty.call(n, `x`) && G(n));
    }));
}
function G(e) {
  var t = e.x;
  ((e.x = e.y), (e.y = t));
}
function Qe() {
  return (Qe = e(() => {
    u();
  }))();
}
function $e(e) {
  ((e.graph().dummyChains = []),
    f(e.edges(), function (t) {
      et(e, t);
    }));
}
function et(e, t) {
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
        (u = V(e, `edge`, l, `_d`)),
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
function tt(e) {
  f(e.graph().dummyChains, function (t) {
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
function K() {
  return (K = e(() => {
    (u(), U());
  }))();
}
function q(e) {
  var t = {};
  function n(r) {
    var i = e.node(r);
    if (Object.prototype.hasOwnProperty.call(t, r)) return i.rank;
    t[r] = !0;
    var a = S(
      P(e.outEdges(r), function (t) {
        return n(t.w) - e.edge(t).minlen;
      }),
    );
    return ((a === 1 / 0 || a == null) && (a = 0), (i.rank = a));
  }
  f(e.sources(), n);
}
function J(e, t) {
  return e.node(t.w).rank - e.node(t.v).rank - e.edge(t).minlen;
}
function Y() {
  return (Y = e(() => {
    (C(), F(), u());
  }))();
}
function nt(e) {
  var t = new I({ directed: !1 }),
    n = e.nodes()[0],
    r = e.nodeCount();
  t.setNode(n, {});
  for (var i, a; rt(t, e) < r; )
    ((i = it(t, e)), (a = t.hasNode(i.v) ? J(e, i) : -J(e, i)), at(t, e, a));
  return t;
}
function rt(e, t) {
  function n(r) {
    f(t.nodeEdges(r), function (i) {
      var a = i.v,
        o = r === a ? i.w : a;
      !e.hasNode(o) &&
        !J(t, i) &&
        (e.setNode(o, {}), e.setEdge(r, o, {}), n(o));
    });
  }
  return (f(e.nodes(), n), e.nodeCount());
}
function it(e, t) {
  return E(t.edges(), function (n) {
    if (e.hasNode(n.v) !== e.hasNode(n.w)) return J(t, n);
  });
}
function at(e, t, n) {
  f(e.nodes(), function (e) {
    t.node(e).rank += n;
  });
}
function X() {
  return (X = e(() => {
    (u(), O(), L(), Y());
  }))();
}
function Z() {
  return (Z = e(() => {
    (r(), n(1));
  }))();
}
function ot() {
  return (ot = e(() => {
    Z();
  }))();
}
function st() {
  return (st = e(() => {
    (r(), n(1));
  }))();
}
function Q() {
  return (Q = e(() => {
    (u(), ge());
  }))();
}
function ct() {
  return (ct = e(() => {
    Q();
  }))();
}
function lt(e, n, r) {
  t(n) || (n = [n]);
  var i = (e.isDirected() ? e.successors : e.neighbors).bind(e),
    a = [],
    o = {};
  return (
    f(n, function (t) {
      if (!e.hasNode(t)) throw Error(`Graph does not have node: ` + t);
      ut(e, t, r === `post`, o, i, a);
    }),
    a
  );
}
function ut(e, t, n, r, i, a) {
  Object.prototype.hasOwnProperty.call(r, t) ||
    ((r[t] = !0),
    n || a.push(t),
    f(i(t), function (t) {
      ut(e, t, n, r, i, a);
    }),
    n && a.push(t));
}
function dt() {
  return (dt = e(() => {
    (i(), u());
  }))();
}
function ft(e, t) {
  return lt(e, t, `post`);
}
function pt() {
  return (pt = e(() => {
    dt();
  }))();
}
function mt(e, t) {
  return lt(e, t, `pre`);
}
function ht() {
  return (ht = e(() => {
    dt();
  }))();
}
function gt() {
  return (gt = e(() => {
    be();
  }))();
}
function _t() {
  return (_t = e(() => {
    (Z(), ot(), st(), ct(), pt(), ht(), gt(), Q());
  }))();
}
function $(e) {
  ((e = Ne(e)), q(e));
  var t = nt(e);
  (xt(t), vt(t, e));
  for (var n, r; (n = Ct(t)); ) ((r = wt(t, e, n)), Tt(t, e, n, r));
}
function vt(e, t) {
  var n = ft(e, e.nodes());
  ((n = n.slice(0, n.length - 1)),
    f(n, function (n) {
      yt(e, t, n);
    }));
}
function yt(e, t, n) {
  var r = e.node(n).parent;
  e.edge(n, r).cutvalue = bt(e, t, n);
}
function bt(e, t, n) {
  var r = e.node(n).parent,
    i = !0,
    a = t.edge(n, r),
    o = 0;
  return (
    (a ||= ((i = !1), t.edge(r, n))),
    (o = a.weight),
    f(t.nodeEdges(n), function (a) {
      var s = a.v === n,
        c = s ? a.w : a.v;
      if (c !== r) {
        var l = s === i,
          u = t.edge(a).weight;
        if (((o += l ? u : -u), Dt(e, n, c))) {
          var d = e.edge(n, c).cutvalue;
          o += l ? -d : d;
        }
      }
    }),
    o
  );
}
function xt(e, t) {
  (arguments.length < 2 && (t = e.nodes()[0]), St(e, {}, 1, t));
}
function St(e, t, n, r, i) {
  var a = n,
    o = e.node(r);
  return (
    (t[r] = !0),
    f(e.neighbors(r), function (i) {
      Object.prototype.hasOwnProperty.call(t, i) || (n = St(e, t, n, i, r));
    }),
    (o.low = a),
    (o.lim = n++),
    i ? (o.parent = i) : delete o.parent,
    n
  );
}
function Ct(e) {
  return me(e.edges(), function (t) {
    return e.edge(t).cutvalue < 0;
  });
}
function wt(e, t, n) {
  var r = n.v,
    i = n.w;
  t.hasEdge(r, i) || ((r = n.w), (i = n.v));
  var a = e.node(r),
    s = e.node(i),
    c = a,
    l = !1;
  a.lim > s.lim && ((c = s), (l = !0));
  var u = o(t.edges(), function (t) {
    return l === Ot(e, e.node(t.v), c) && l !== Ot(e, e.node(t.w), c);
  });
  return E(u, function (e) {
    return J(t, e);
  });
}
function Tt(e, t, n, r) {
  var i = n.v,
    a = n.w;
  (e.removeEdge(i, a), e.setEdge(r.v, r.w, {}), xt(e), vt(e, t), Et(e, t));
}
function Et(e, t) {
  var n = mt(
    e,
    me(e.nodes(), function (e) {
      return !t.node(e).parent;
    }),
  );
  ((n = n.slice(1)),
    f(n, function (n) {
      var r = e.node(n).parent,
        i = t.edge(n, r),
        a = !1;
      (i || ((i = t.edge(r, n)), (a = !0)),
        (t.node(n).rank = t.node(r).rank + (a ? i.minlen : -i.minlen)));
    }));
}
function Dt(e, t, n) {
  return e.hasEdge(t, n);
}
function Ot(e, t, n) {
  return n.low <= t.lim && t.lim <= n.lim;
}
function kt() {
  return (kt = e(() => {
    (u(),
      h(),
      s(),
      O(),
      _t(),
      U(),
      X(),
      Y(),
      ($.initLowLimValues = xt),
      ($.initCutValues = vt),
      ($.calcCutValue = bt),
      ($.leaveEdge = Ct),
      ($.enterEdge = wt),
      ($.exchangeEdges = Tt));
  }))();
}
function At(e) {
  switch (e.graph().ranker) {
    case `network-simplex`:
      Mt(e);
      break;
    case `tight-tree`:
      jt(e);
      break;
    case `longest-path`:
      Nt(e);
      break;
    default:
      Mt(e);
  }
}
function jt(e) {
  (q(e), nt(e));
}
function Mt(e) {
  $(e);
}
var Nt;
function Pt() {
  return (Pt = e(() => {
    (X(), kt(), Y(), (Nt = q));
  }))();
}
function Ft(e) {
  var t = V(e, `root`, {}, `_root`),
    n = Lt(e),
    r = b(m(n)) - 1,
    i = 2 * r + 1;
  ((e.graph().nestingRoot = t),
    f(e.edges(), function (t) {
      e.edge(t).minlen *= i;
    }));
  var a = Rt(e) + 1;
  (f(e.children(), function (o) {
    It(e, t, i, a, r, n, o);
  }),
    (e.graph().nodeRankFactor = i));
}
function It(e, t, n, r, i, a, o) {
  var s = e.children(o);
  if (!s.length) {
    o !== t && e.setEdge(t, o, { weight: 0, minlen: n });
    return;
  }
  var c = Re(e, `_bt`),
    l = Re(e, `_bb`),
    u = e.node(o);
  (e.setParent(c, o),
    (u.borderTop = c),
    e.setParent(l, o),
    (u.borderBottom = l),
    f(s, function (s) {
      It(e, t, n, r, i, a, s);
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
function Lt(e) {
  var t = {};
  function n(r, i) {
    var a = e.children(r);
    (a &&
      a.length &&
      f(a, function (e) {
        n(e, i + 1);
      }),
      (t[r] = i));
  }
  return (
    f(e.children(), function (e) {
      n(e, 1);
    }),
    t
  );
}
function Rt(e) {
  return c(
    e.edges(),
    function (t, n) {
      return t + e.edge(n).weight;
    },
    0,
  );
}
function zt(e) {
  var t = e.graph();
  (e.removeNode(t.nestingRoot),
    delete t.nestingRoot,
    f(e.edges(), function (t) {
      e.edge(t).nestingEdge && e.removeEdge(t);
    }));
}
function Bt() {
  return (Bt = e(() => {
    (M(), l(), u(), p(), U());
  }))();
}
function Vt(e, t, n) {
  var r = {},
    i;
  f(n, function (n) {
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
function Ht() {
  return (Ht = e(() => {
    u();
  }))();
}
function Ut(e, t, n) {
  var r = Wt(e),
    i = new I({ compound: !0 })
      .setGraph({ root: r })
      .setDefaultNodeLabel(function (t) {
        return e.node(t);
      });
  return (
    f(e.nodes(), function (a) {
      var o = e.node(a),
        s = e.parent(a);
      (o.rank === t || (o.minRank <= t && t <= o.maxRank)) &&
        (i.setNode(a),
        i.setParent(a, s || r),
        f(e[n](a), function (t) {
          var n = t.v === a ? t.w : t.v,
            r = i.edge(n, a),
            o = d(r) ? 0 : r.weight;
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
function Wt(e) {
  for (var t; e.hasNode((t = w(`_root`))); );
  return t;
}
function Gt() {
  return (Gt = e(() => {
    (u(), a(), k(), L());
  }))();
}
function Kt(e, t) {
  for (var n = 0, r = 1; r < t.length; ++r) n += qt(e, t[r - 1], t[r]);
  return n;
}
function qt(e, t, n) {
  for (
    var r = he(
        n,
        P(n, function (e, t) {
          return t;
        }),
      ),
      i = N(
        P(t, function (t) {
          return D(
            P(e.outEdges(t), function (t) {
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
  var o = 2 * a - 1;
  --a;
  var s = P(Array(o), function () {
      return 0;
    }),
    c = 0;
  return (
    f(
      i.forEach(function (e) {
        var t = e.pos + a;
        s[t] += e.weight;
        for (var n = 0; t > 0; )
          (t % 2 && (n += s[t + 1]), (t = (t - 1) >> 1), (s[t] += e.weight));
        c += e.weight * n;
      }),
    ),
    c
  );
}
function Jt() {
  return (Jt = e(() => {
    (_e(), F(), g(), y(), u());
  }))();
}
function Yt(e) {
  var t = {},
    n = o(e.nodes(), function (t) {
      return !e.children(t).length;
    }),
    r = b(
      P(n, function (t) {
        return e.node(t).rank;
      }),
    ),
    i = P(A(r + 1), function () {
      return [];
    });
  function a(n) {
    ee(t, n) || ((t[n] = !0), i[e.node(n).rank].push(n), f(e.successors(n), a));
  }
  var s = D(n, function (t) {
    return e.node(t).rank;
  });
  return (f(s, a), i);
}
function Xt() {
  return (Xt = e(() => {
    (s(), M(), F(), T(), ve(), u(), y());
  }))();
}
function Zt(e, t) {
  return P(t, function (t) {
    var n = e.inEdges(t);
    if (n.length) {
      var r = c(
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
function Qt() {
  return (Qt = e(() => {
    (F(), p());
  }))();
}
function $t(e, t) {
  var n = {};
  return (
    f(e, function (e, t) {
      var r = (n[e.v] = { indegree: 0, in: [], out: [], vs: [e.v], i: t });
      d(e.barycenter) || ((r.barycenter = e.barycenter), (r.weight = e.weight));
    }),
    f(t.edges(), function (e) {
      var t = n[e.v],
        r = n[e.w];
      !d(t) && !d(r) && (r.indegree++, t.out.push(n[e.w]));
    }),
    en(
      o(n, function (e) {
        return !e.indegree;
      }),
    )
  );
}
function en(e) {
  var t = [];
  function n(e) {
    return function (t) {
      t.merged ||
        ((d(t.barycenter) || d(e.barycenter) || t.barycenter >= e.barycenter) &&
          tn(e, t));
    };
  }
  function r(t) {
    return function (n) {
      (n.in.push(t), --n.indegree === 0 && e.push(n));
    };
  }
  for (; e.length; ) {
    var i = e.pop();
    (t.push(i), f(i.in.reverse(), n(i)), f(i.out, r(i)));
  }
  return P(
    o(t, function (e) {
      return !e.merged;
    }),
    function (e) {
      return x(e, [`vs`, `i`, `barycenter`, `weight`]);
    },
  );
}
function tn(e, t) {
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
function nn() {
  return (nn = e(() => {
    (u(), a(), s(), F(), fe());
  }))();
}
function rn(e, t) {
  var n = Be(e, function (e) {
      return Object.prototype.hasOwnProperty.call(e, `barycenter`);
    }),
    r = n.lhs,
    i = D(n.rhs, function (e) {
      return -e.i;
    }),
    a = [],
    o = 0,
    s = 0,
    c = 0;
  (r.sort(on(!!t)),
    (c = an(a, i, c)),
    f(r, function (e) {
      ((c += e.vs.length),
        a.push(e.vs),
        (o += e.barycenter * e.weight),
        (s += e.weight),
        (c = an(a, i, c)));
    }));
  var l = { vs: N(a) };
  return (s && ((l.barycenter = o / s), (l.weight = s)), l);
}
function an(e, t, n) {
  for (var r; t.length && (r = _(t)).i <= n; ) (t.pop(), e.push(r.vs), n++);
  return n;
}
function on(e) {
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
function sn() {
  return (sn = e(() => {
    (y(), u(), g(), pe(), U());
  }))();
}
function cn(e, t, n, r) {
  var i = e.children(t),
    a = e.node(t),
    s = a ? a.borderLeft : void 0,
    c = a ? a.borderRight : void 0,
    l = {};
  s &&
    (i = o(i, function (e) {
      return e !== s && e !== c;
    }));
  var u = Zt(e, i);
  f(u, function (t) {
    if (e.children(t.v).length) {
      var i = cn(e, t.v, n, r);
      ((l[t.v] = i),
        Object.prototype.hasOwnProperty.call(i, `barycenter`) && un(t, i));
    }
  });
  var d = $t(u, n);
  ln(d, l);
  var p = rn(d, r);
  if (s && ((p.vs = N([s, p.vs, c])), e.predecessors(s).length)) {
    var m = e.node(e.predecessors(s)[0]),
      h = e.node(e.predecessors(c)[0]);
    (Object.prototype.hasOwnProperty.call(p, `barycenter`) ||
      ((p.barycenter = 0), (p.weight = 0)),
      (p.barycenter =
        (p.barycenter * p.weight + m.order + h.order) / (p.weight + 2)),
      (p.weight += 2));
  }
  return p;
}
function ln(e, t) {
  f(e, function (e) {
    e.vs = N(
      e.vs.map(function (e) {
        return t[e] ? t[e].vs : e;
      }),
    );
  });
}
function un(e, t) {
  d(e.barycenter)
    ? ((e.barycenter = t.barycenter), (e.weight = t.weight))
    : ((e.barycenter =
        (e.barycenter * e.weight + t.barycenter * t.weight) /
        (e.weight + t.weight)),
      (e.weight += t.weight));
}
function dn() {
  return (dn = e(() => {
    (s(), u(), g(), a(), Qt(), nn(), sn());
  }))();
}
function fn(e) {
  var t = ze(e),
    n = pn(e, A(1, t + 1), `inEdges`),
    r = pn(e, A(t - 1, -1, -1), `outEdges`),
    i = Yt(e);
  hn(e, i);
  for (var a = 1 / 0, o, s = 0, c = 0; c < 4; ++s, ++c) {
    (mn(s % 2 ? n : r, s % 4 >= 2), (i = H(e)));
    var l = Kt(e, i);
    l < a && ((c = 0), (o = ae(i)), (a = l));
  }
  hn(e, o);
}
function pn(e, t, n) {
  return P(t, function (t) {
    return Ut(e, t, n);
  });
}
function mn(e, t) {
  var n = new I();
  f(e, function (e) {
    var r = e.graph().root,
      i = cn(e, r, n, t);
    (f(i.vs, function (t, n) {
      e.node(t).order = n;
    }),
      Vt(e, n, i.vs));
  });
}
function hn(e, t) {
  f(t, function (t) {
    f(t, function (t, n) {
      e.node(t).order = n;
    });
  });
}
function gn() {
  return (gn = e(() => {
    (T(), le(), F(), u(), L(), U(), Ht(), Gt(), Jt(), Xt(), dn());
  }))();
}
function _n(e) {
  var t = yn(e);
  f(e.graph().dummyChains, function (n) {
    for (
      var r = e.node(n),
        i = r.edgeObj,
        a = vn(e, t, i.v, i.w),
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
function vn(e, t, n, r) {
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
function yn(e) {
  var t = {},
    n = 0;
  function r(i) {
    var a = n;
    (f(e.children(i), r), (t[i] = { low: a, lim: n++ }));
  }
  return (f(e.children(), r), t);
}
function bn() {
  return (bn = e(() => {
    u();
  }))();
}
function xn(e, t) {
  var n = {};
  function r(t, r) {
    var i = 0,
      a = 0,
      o = t.length,
      s = _(r);
    return (
      f(r, function (t, c) {
        var l = Cn(e, t),
          u = l ? e.node(l).order : o;
        (l || t === s) &&
          (f(r.slice(a, c + 1), function (t) {
            f(e.predecessors(t), function (r) {
              var a = e.node(r),
                o = a.order;
              (o < i || u < o) && !(a.dummy && e.node(t).dummy) && wn(n, r, t);
            });
          }),
          (a = c + 1),
          (i = u));
      }),
      r
    );
  }
  return (c(t, r), n);
}
function Sn(e, t) {
  var n = {};
  function r(t, r, i, a, o) {
    var s;
    f(A(r, i), function (r) {
      ((s = t[r]),
        e.node(s).dummy &&
          f(e.predecessors(s), function (t) {
            var r = e.node(t);
            r.dummy && (r.order < a || r.order > o) && wn(n, t, s);
          }));
    });
  }
  function i(t, n) {
    var i = -1,
      a,
      o = 0;
    return (
      f(n, function (s, c) {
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
  return (c(t, i), n);
}
function Cn(e, t) {
  if (e.node(t).dummy)
    return me(e.predecessors(t), function (t) {
      return e.node(t).dummy;
    });
}
function wn(e, t, n) {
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
function Tn(e, t, n) {
  if (t > n) {
    var r = t;
    ((t = n), (n = r));
  }
  return !!e[t] && Object.prototype.hasOwnProperty.call(e[t], n);
}
function En(e, t, n, r) {
  var i = {},
    a = {},
    o = {};
  return (
    f(t, function (e) {
      f(e, function (e, t) {
        ((i[e] = e), (a[e] = e), (o[e] = t));
      });
    }),
    f(t, function (e) {
      var t = -1;
      f(e, function (e) {
        var s = r(e);
        if (s.length) {
          s = D(s, function (e) {
            return o[e];
          });
          for (
            var c = (s.length - 1) / 2, l = Math.floor(c), u = Math.ceil(c);
            l <= u;
            ++l
          ) {
            var d = s[l];
            a[e] === e &&
              t < o[d] &&
              !Tn(n, e, d) &&
              ((a[d] = e), (a[e] = i[e] = i[d]), (t = o[d]));
          }
        }
      });
    }),
    { root: i, align: a }
  );
}
function Dn(e, t, n, r, i) {
  var a = {},
    o = On(e, t, n, i),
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
    f(r, function (e) {
      a[e] = a[n[e]];
    }),
    a
  );
}
function On(e, t, n, r) {
  var i = new I(),
    a = e.graph(),
    o = Nn(a.nodesep, a.edgesep, r);
  return (
    f(t, function (t) {
      var r;
      f(t, function (t) {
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
function kn(e, t) {
  return E(m(t), function (t) {
    var n = -1 / 0,
      r = 1 / 0;
    return (
      te(t, function (t, i) {
        var a = Pn(e, i) / 2;
        ((n = Math.max(t + a, n)), (r = Math.min(t - a, r)));
      }),
      n - r
    );
  });
}
function An(e, t) {
  var n = m(t),
    r = S(n),
    i = b(n);
  f([`u`, `d`], function (n) {
    f([`l`, `r`], function (a) {
      var o = n + a,
        s = e[o],
        c;
      if (s !== t) {
        var l = m(s);
        ((c = a === `l` ? r - S(l) : i - b(l)),
          c &&
            (e[o] = v(s, function (e) {
              return e + c;
            })));
      }
    });
  });
}
function jn(e, t) {
  return v(e.ul, function (n, r) {
    if (t) return e[t.toLowerCase()][r];
    var i = D(P(e, r));
    return (i[1] + i[2]) / 2;
  });
}
function Mn(e) {
  var t = H(e),
    n = j(xn(e, t), Sn(e, t)),
    r = {},
    i;
  return (
    f([`u`, `d`], function (a) {
      ((i = a === `u` ? t : m(t).reverse()),
        f([`l`, `r`], function (t) {
          t === `r` &&
            (i = P(i, function (e) {
              return m(e).reverse();
            }));
          var o = (a === `u` ? e.predecessors : e.successors).bind(e),
            s = En(e, i, n, o),
            c = Dn(e, i, s.root, s.align, t === `r`);
          (t === `r` &&
            (c = v(c, function (e) {
              return -e;
            })),
            (r[a + t] = c));
        }));
    }),
    An(r, kn(e, r)),
    jn(r, e.graph().align)
  );
}
function Nn(e, t, n) {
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
function Pn(e, t) {
  return e.node(t).width;
}
function Fn() {
  return (Fn = e(() => {
    (pe(),
      u(),
      p(),
      T(),
      h(),
      y(),
      O(),
      l(),
      se(),
      C(),
      M(),
      ye(),
      F(),
      de(),
      L(),
      U());
  }))();
}
function In(e) {
  ((e = Pe(e)),
    Ln(e),
    ue(Mn(e), function (t, n) {
      e.node(n).x = t;
    }));
}
function Ln(e) {
  var t = H(e),
    n = e.graph().ranksep,
    r = 0;
  f(t, function (t) {
    var i = b(
      P(t, function (t) {
        return e.node(t).height;
      }),
    );
    (f(t, function (t) {
      e.node(t).y = r + i / 2;
    }),
      (r += i + n));
  });
}
function Rn() {
  return (Rn = e(() => {
    (ne(), u(), M(), F(), U(), Fn());
  }))();
}
function zn(e, t) {
  var n = t && t.debugTiming ? Ve : He;
  n(`layout`, () => {
    var t = n(`  buildLayoutGraph`, () => Hn(e));
    (n(`  runLayout`, () => Bn(t, n)), n(`  updateInputGraph`, () => Vn(e, t)));
  });
}
function Bn(e, t) {
  (t(`    makeSpaceForEdgeLabels`, () => Un(e)),
    t(`    removeSelfEdges`, () => Qn(e)),
    t(`    acyclic`, () => Ae(e)),
    t(`    nestingGraph.run`, () => Ft(e)),
    t(`    rank`, () => At(Pe(e))),
    t(`    injectEdgeLabelProxies`, () => Wn(e)),
    t(`    removeEmptyRanks`, () => Le(e)),
    t(`    nestingGraph.cleanup`, () => zt(e)),
    t(`    normalizeRanks`, () => Ie(e)),
    t(`    assignRankMinMax`, () => Gn(e)),
    t(`    removeEdgeLabelProxies`, () => Kn(e)),
    t(`    normalize.run`, () => $e(e)),
    t(`    parentDummyChains`, () => _n(e)),
    t(`    addBorderSegments`, () => Ue(e)),
    t(`    order`, () => fn(e)),
    t(`    insertSelfEdges`, () => $n(e)),
    t(`    adjustCoordinateSystem`, () => Ke(e)),
    t(`    position`, () => In(e)),
    t(`    positionSelfEdges`, () => er(e)),
    t(`    removeBorderNodes`, () => Zn(e)),
    t(`    normalize.undo`, () => tt(e)),
    t(`    fixupEdgeLabelCoords`, () => Yn(e)),
    t(`    undoCoordinateSystem`, () => qe(e)),
    t(`    translateGraph`, () => qn(e)),
    t(`    assignNodeIntersects`, () => Jn(e)),
    t(`    reversePoints`, () => Xn(e)),
    t(`    acyclic.undo`, () => Me(e)));
}
function Vn(e, t) {
  (f(e.nodes(), function (n) {
    var r = e.node(n),
      i = t.node(n);
    r &&
      ((r.x = i.x),
      (r.y = i.y),
      t.children(n).length && ((r.width = i.width), (r.height = i.height)));
  }),
    f(e.edges(), function (n) {
      var r = e.edge(n),
        i = t.edge(n);
      ((r.points = i.points),
        Object.prototype.hasOwnProperty.call(i, `x`) &&
          ((r.x = i.x), (r.y = i.y)));
    }),
    (e.graph().width = t.graph().width),
    (e.graph().height = t.graph().height));
}
function Hn(e) {
  var t = new I({ multigraph: !0, compound: !0 }),
    n = nr(e.graph());
  return (
    t.setGraph(j({}, ir, tr(n, rr), x(n, ar))),
    f(e.nodes(), function (n) {
      var r = nr(e.node(n));
      (t.setNode(n, oe(tr(r, or), sr)), t.setParent(n, e.parent(n)));
    }),
    f(e.edges(), function (n) {
      var r = nr(e.edge(n));
      t.setEdge(n, j({}, lr, tr(r, cr), x(r, ur)));
    }),
    t
  );
}
function Un(e) {
  var t = e.graph();
  ((t.ranksep /= 2),
    f(e.edges(), function (n) {
      var r = e.edge(n);
      ((r.minlen *= 2),
        r.labelpos.toLowerCase() !== `c` &&
          (t.rankdir === `TB` || t.rankdir === `BT`
            ? (r.width += r.labeloffset)
            : (r.height += r.labeloffset)));
    }));
}
function Wn(e) {
  f(e.edges(), function (t) {
    var n = e.edge(t);
    if (n.width && n.height) {
      var r = e.node(t.v);
      V(
        e,
        `edge-proxy`,
        { rank: (e.node(t.w).rank - r.rank) / 2 + r.rank, e: t },
        `_ep`,
      );
    }
  });
}
function Gn(e) {
  var t = 0;
  (f(e.nodes(), function (n) {
    var r = e.node(n);
    r.borderTop &&
      ((r.minRank = e.node(r.borderTop).rank),
      (r.maxRank = e.node(r.borderBottom).rank),
      (t = b(t, r.maxRank)));
  }),
    (e.graph().maxRank = t));
}
function Kn(e) {
  f(e.nodes(), function (t) {
    var n = e.node(t);
    n.dummy === `edge-proxy` &&
      ((e.edge(n.e).labelRank = n.rank), e.removeNode(t));
  });
}
function qn(e) {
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
  (f(e.nodes(), function (t) {
    c(e.node(t));
  }),
    f(e.edges(), function (t) {
      var n = e.edge(t);
      Object.prototype.hasOwnProperty.call(n, `x`) && c(n);
    }),
    (t -= o),
    (r -= s),
    f(e.nodes(), function (n) {
      var i = e.node(n);
      ((i.x -= t), (i.y -= r));
    }),
    f(e.edges(), function (n) {
      var i = e.edge(n);
      (f(i.points, function (e) {
        ((e.x -= t), (e.y -= r));
      }),
        Object.prototype.hasOwnProperty.call(i, `x`) && (i.x -= t),
        Object.prototype.hasOwnProperty.call(i, `y`) && (i.y -= r));
    }),
    (a.width = n - t + o),
    (a.height = i - r + s));
}
function Jn(e) {
  f(e.edges(), function (t) {
    var n = e.edge(t),
      r = e.node(t.v),
      i = e.node(t.w),
      a,
      o;
    (n.points
      ? ((a = n.points[0]), (o = n.points[n.points.length - 1]))
      : ((n.points = []), (a = i), (o = r)),
      n.points.unshift(Fe(r, a)),
      n.points.push(Fe(i, o)));
  });
}
function Yn(e) {
  f(e.edges(), function (t) {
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
function Xn(e) {
  f(e.edges(), function (t) {
    var n = e.edge(t);
    n.reversed && n.points.reverse();
  });
}
function Zn(e) {
  (f(e.nodes(), function (t) {
    if (e.children(t).length) {
      var n = e.node(t),
        r = e.node(n.borderTop),
        i = e.node(n.borderBottom),
        a = e.node(_(n.borderLeft)),
        o = e.node(_(n.borderRight));
      ((n.width = Math.abs(o.x - a.x)),
        (n.height = Math.abs(i.y - r.y)),
        (n.x = a.x + n.width / 2),
        (n.y = r.y + n.height / 2));
    }
  }),
    f(e.nodes(), function (t) {
      e.node(t).dummy === `border` && e.removeNode(t);
    }));
}
function Qn(e) {
  f(e.edges(), function (t) {
    if (t.v === t.w) {
      var n = e.node(t.v);
      ((n.selfEdges ||= []),
        n.selfEdges.push({ e: t, label: e.edge(t) }),
        e.removeEdge(t));
    }
  });
}
function $n(e) {
  var t = H(e);
  f(t, function (t) {
    var n = 0;
    f(t, function (t, r) {
      var i = e.node(t);
      ((i.order = r + n),
        f(i.selfEdges, function (t) {
          V(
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
function er(e) {
  f(e.nodes(), function (t) {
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
function tr(e, t) {
  return v(x(e, t), Number);
}
function nr(e) {
  var t = {};
  return (
    f(e, function (e, n) {
      t[n.toLowerCase()] = e;
    }),
    t
  );
}
var rr, ir, ar, or, sr, cr, lr, ur;
function dr() {
  return (dr = e(() => {
    (u(),
      de(),
      fe(),
      ce(),
      M(),
      pe(),
      ye(),
      L(),
      Ge(),
      Qe(),
      B(),
      K(),
      Pt(),
      Bt(),
      gn(),
      bn(),
      Rn(),
      U(),
      (rr = [`nodesep`, `edgesep`, `ranksep`, `marginx`, `marginy`]),
      (ir = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: `tb` }),
      (ar = [`acyclicer`, `ranker`, `rankdir`, `align`]),
      (or = [`width`, `height`]),
      (sr = { width: 0, height: 0 }),
      (cr = [`minlen`, `weight`, `width`, `height`, `labeloffset`]),
      (lr = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: `r`,
      }),
      (ur = [`labelpos`]));
  }))();
}
function fr() {
  return (fr = e(() => {
    (B(), dr(), K(), Pt());
  }))();
}
export { dr as n, zn as r, fr as t };
//# sourceMappingURL=dagre-6e57af0b5cc9.js.map
