import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t, n, r) {
  switch (e) {
    case -2:
      return n < t;
    case -1:
      return r >= t && n < t;
    case 0:
      return n < t && r > t;
    case 1:
      return n <= t && r > t;
    case 2:
      return r > t;
    case 4:
      return !0;
  }
}
function n(e, t, n, r) {
  for (
    ;
    e.from == e.to ||
    (n < 1 ? e.from >= t : e.from > t) ||
    (n > -1 ? e.to <= t : e.to < t);

  ) {
    let t = !r && e instanceof N && e.index < 0 ? null : e.parent;
    if (!t) return e;
    e = t;
  }
  let i = r ? 0 : k.IgnoreOverlays;
  if (r)
    for (let r = e, a = r.parent; a; r = a, a = r.parent)
      r instanceof N &&
        r.index < 0 &&
        a.enter(t, n, i)?.from != r.from &&
        (e = a);
  for (;;) {
    let r = e.enter(t, n, i);
    if (!r) return e;
    e = r;
  }
}
function r(e, t, n, r) {
  let i = e.cursor(),
    a = [];
  if (!i.firstChild()) return a;
  if (n != null) {
    for (let e = !1; !e; ) if (((e = i.type.is(n)), !i.nextSibling())) return a;
  }
  for (;;) {
    if (r != null && i.type.is(r)) return a;
    if ((i.type.is(t) && a.push(i.node), !i.nextSibling()))
      return r == null ? a : [];
  }
}
function i(e, t, n = t.length - 1) {
  for (let r = e; n >= 0; r = r.parent) {
    if (!r) return !1;
    if (!r.type.isAnonymous) {
      if (t[n] && t[n] != r.name) return !1;
      n--;
    }
  }
  return !0;
}
function a(e) {
  if (!e.length) return null;
  let t = 0,
    n = e[0];
  for (let r = 1; r < e.length; r++) {
    let i = e[r];
    (i.from > n.from || i.to < n.to) && ((n = i), (t = r));
  }
  let r = n instanceof N && n.index < 0 ? null : n.parent,
    i = e.slice();
  return (r ? (i[t] = r) : i.splice(t, 1), new ne(i, n));
}
function o(e, t, r) {
  let i = e.resolveInner(t, r),
    o = null;
  for (let e = i instanceof N ? i : i.context.parent; e; e = e.parent)
    if (e.index < 0) {
      let n = e.parent;
      ((o ||= [i]).push(n.resolve(t, r)), (e = n));
    } else {
      let a = C.get(e.tree);
      if (
        a &&
        a.overlay &&
        a.overlay[0].from <= t &&
        a.overlay[a.overlay.length - 1].to >= t
      ) {
        let s = new N(a.tree, a.overlay[0].from + e.from, -1, e);
        (o ||= [i]).push(n(s, t, r, !1));
      }
    }
  return o ? a(o) : i;
}
function s(e) {
  return e.children.some((e) => e instanceof M || !e.type.isAnonymous || s(e));
}
function c(e) {
  let {
      buffer: t,
      nodeSet: n,
      maxBufferLength: r = y,
      reused: i = [],
      minRepeatType: a = n.types.length,
    } = e,
    o = Array.isArray(t) ? new j(t, t.length) : t,
    s = n.types,
    c = 0,
    l = 0;
  function d(e, t, v, y, b, x) {
    let { id: S, start: C, end: w, size: T } = o,
      E = l,
      D = c;
    if (T < 0) {
      if ((o.next(), T == -1)) {
        let t = i[S];
        (v.push(t), y.push(C - e));
        return;
      }
      if (T == -3) {
        c = S;
        return;
      }
      if (T == -4) {
        l = S;
        return;
      }
      throw RangeError(`Unrecognized record size: ${T}`);
    }
    let O = s[S],
      k,
      A,
      j = C - e;
    if (w - C <= r && (A = g(o.pos - t, b))) {
      let t = new Uint16Array(A.size - A.skip),
        r = o.pos - A.size,
        i = t.length;
      for (; o.pos > r; ) i = _(A.start, t, i);
      ((k = new M(t, w - A.start, n)), (j = A.start - e));
    } else {
      let e = o.pos - T;
      o.next();
      let t = [],
        n = [],
        i = S >= a ? S : -1,
        s = 0,
        c = w;
      for (; o.pos > e; )
        i >= 0 && o.id == i && o.size >= 0
          ? (o.end <= c - r &&
              (m(t, n, C, s, o.end, c, i, E, D), (s = t.length), (c = o.end)),
            o.next())
          : x > 2500
            ? f(C, e, t, n)
            : d(C, e, t, n, i, x + 1);
      if (
        (i >= 0 && s > 0 && s < t.length && m(t, n, C, s, C, c, i, E, D),
        t.reverse(),
        n.reverse(),
        i > -1 && s > 0)
      ) {
        let e = p(O, D);
        k = u(O, t, n, 0, t.length, 0, w - C, e, e);
      } else k = h(O, t, n, w - C, E - w, D);
    }
    (v.push(k), y.push(j));
  }
  function f(e, t, i, a) {
    let s = [],
      c = 0,
      l = -1;
    for (; o.pos > t; ) {
      let { id: e, start: t, end: n, size: i } = o;
      if (i > 4) o.next();
      else if (l > -1 && t < l) break;
      else (l < 0 && (l = n - r), s.push(e, t, n), c++, o.next());
    }
    if (c) {
      let t = new Uint16Array(c * 4),
        r = s[s.length - 2];
      for (let e = s.length - 3, n = 0; e >= 0; e -= 3)
        ((t[n++] = s[e]),
          (t[n++] = s[e + 1] - r),
          (t[n++] = s[e + 2] - r),
          (t[n++] = n));
      (i.push(new M(t, s[2] - r, n)), a.push(r - e));
    }
  }
  function p(e, t) {
    return (n, r, i) => {
      let a = 0,
        o = n.length - 1,
        s,
        c;
      if (o >= 0 && (s = n[o]) instanceof A) {
        if (!o && s.type == e && s.length == i) return s;
        (c = s.prop(S.lookAhead)) && (a = r[o] + s.length + c);
      }
      return h(e, n, r, i, a, t);
    };
  }
  function m(e, t, r, i, a, o, s, c, l) {
    let u = [],
      d = [];
    for (; e.length > i; ) (u.push(e.pop()), d.push(t.pop() + r - a));
    (e.push(h(n.types[s], u, d, o - a, c - o, l)), t.push(a - r));
  }
  function h(e, t, n, r, i, a, o) {
    if (a) {
      let e = [S.contextHash, a];
      o = o ? [e].concat(o) : [e];
    }
    if (i > 25) {
      let e = [S.lookAhead, i];
      o = o ? [e].concat(o) : [e];
    }
    return new A(e, t, n, r, o);
  }
  function g(e, t) {
    let n = o.fork(),
      i = 0,
      s = 0,
      c = 0,
      l = n.end - r,
      u = { size: 0, start: 0, skip: 0 };
    scan: for (let r = n.pos - e; n.pos > r; ) {
      let e = n.size;
      if (n.id == t && e >= 0) {
        ((u.size = i),
          (u.start = s),
          (u.skip = c),
          (c += 4),
          (i += 4),
          n.next());
        continue;
      }
      let o = n.pos - e;
      if (e < 0 || o < r || n.start < l) break;
      let d = n.id >= a ? 4 : 0,
        f = n.start;
      for (n.next(); n.pos > o; ) {
        if (n.size < 0) {
          if (n.size == -3 || n.size == -4) d += 4;
          else break scan;
        } else n.id >= a && (d += 4);
        n.next();
      }
      ((s = f), (i += e), (c += d));
    }
    return (
      (t < 0 || i == e) && ((u.size = i), (u.start = s), (u.skip = c)),
      u.size > 4 ? u : void 0
    );
  }
  function _(e, t, n) {
    let { id: r, start: i, end: s, size: u } = o;
    if ((o.next(), u >= 0 && r < a)) {
      let a = n;
      if (u > 4) {
        let r = o.pos - (u - 4);
        for (; o.pos > r; ) n = _(e, t, n);
      }
      ((t[--n] = a), (t[--n] = s - e), (t[--n] = i - e), (t[--n] = r));
    } else u == -3 ? (c = r) : u == -4 && (l = r);
    return n;
  }
  let v = [],
    b = [];
  for (; o.pos > 0; ) d(e.start || 0, e.bufferStart || 0, v, b, -1, 0);
  let x = e.length ?? (v.length ? b[0] + v[0].length : 0);
  return new A(s[e.topID], v.reverse(), b.reverse(), x);
}
function l(e, t) {
  if (!e.isAnonymous || t instanceof M || t.type != e) return 1;
  let n = re.get(t);
  if (n == null) {
    n = 1;
    for (let r of t.children) {
      if (r.type != e || !(r instanceof A)) {
        n = 1;
        break;
      }
      n += l(e, r);
    }
    re.set(t, n);
  }
  return n;
}
function u(e, t, n, r, i, a, o, s, c) {
  let d = 0;
  for (let n = r; n < i; n++) d += l(e, t[n]);
  let f = Math.ceil((d * 1.5) / 8),
    p = [],
    m = [];
  function h(t, n, r, i, o) {
    for (let s = r; s < i; ) {
      let r = s,
        d = n[s],
        g = l(e, t[s]);
      for (s++; s < i; s++) {
        let n = l(e, t[s]);
        if (g + n >= f) break;
        g += n;
      }
      if (s == r + 1) {
        if (g > f) {
          let e = t[r];
          h(e.children, e.positions, 0, e.children.length, n[r] + o);
          continue;
        }
        p.push(t[r]);
      } else {
        let i = n[s - 1] + t[s - 1].length - d;
        p.push(u(e, t, n, r, s, d, i, null, c));
      }
      m.push(d + o - a);
    }
  }
  return (h(t, n, r, i, 0), (s || c)(p, m, o));
}
function d(e) {
  return (t, n, r, i) => new le(t, e, n, r, i);
}
function f(e) {
  if (!e.length || e.some((e) => e.from >= e.to))
    throw RangeError(`Invalid inner parse ranges given: ` + JSON.stringify(e));
}
function p(e, t, n) {
  for (let r of e) {
    if (r.from >= n) break;
    if (r.to > t) return r.from <= t && r.to >= n ? 2 : 1;
  }
  return 0;
}
function m(e, t, n, r, i, a) {
  if (t < n) {
    let o = e.buffer[t + 1];
    (r.push(e.slice(t, n, o)), i.push(o - a));
  }
}
function h(e) {
  let { node: t } = e,
    n = [],
    r = t.context.buffer;
  do (n.push(e.index), e.parent());
  while (!e.tree);
  let i = e.tree,
    a = i.children.indexOf(r),
    o = i.children[a],
    s = o.buffer,
    c = [a];
  function l(e, r, i, a, u, d) {
    let f = n[d],
      p = [],
      h = [];
    m(o, e, f, p, h, a);
    let g = s[f + 1],
      _ = s[f + 2];
    c.push(p.length);
    let v = d
      ? l(f + 4, s[f + 3], o.set.types[s[f]], g, _ - g, d - 1)
      : t.toTree();
    return (
      p.push(v),
      h.push(g - a),
      m(o, s[f + 3], r, p, h, a),
      new A(i, p, h, u)
    );
  }
  i.children[a] = l(0, s.length, T.none, 0, o.length, n.length - 1);
  for (let t of c) {
    let n = e.tree.children[t],
      r = e.tree.positions[t];
    e.yield(new N(n, r + e.from, t, e._tree));
  }
}
function g(e, t) {
  let n = null,
    r = t;
  for (let i = 1, a = 0; i < e.length; i++) {
    let o = e[i - 1].to,
      s = e[i].from;
    for (; a < r.length; a++) {
      let e = r[a];
      if (e.from >= s) break;
      e.to <= o ||
        (n || (r = n = t.slice()),
        e.from < o
          ? ((n[a] = new x(e.from, o)),
            e.to > s && n.splice(a + 1, 0, new x(s, e.to)))
          : e.to > s
            ? (n[a--] = new x(s, e.to))
            : n.splice(a--, 1));
    }
  }
  return r;
}
function _(e, t, n, r) {
  let i = 0,
    a = 0,
    o = !1,
    s = !1,
    c = -1e9,
    l = [];
  for (;;) {
    let u = i == e.length ? 1e9 : o ? e[i].to : e[i].from,
      d = a == t.length ? 1e9 : s ? t[a].to : t[a].from;
    if (o != s) {
      let e = Math.max(c, n),
        t = Math.min(u, d, r);
      e < t && l.push(new x(e, t));
    }
    if (((c = Math.min(u, d)), c == 1e9)) break;
    (u == c && (o ? ((o = !1), i++) : (o = !0)),
      d == c && (s ? ((s = !1), a++) : (s = !0)));
  }
  return l;
}
function v(e, t) {
  let n = [];
  for (let { pos: r, mount: i, frag: a } of e) {
    let e = r + (i.overlay ? i.overlay[0].from : 0),
      o = e + i.tree.length,
      s = Math.max(a.from, e),
      c = Math.min(a.to, o);
    if (i.overlay) {
      let o = _(
        t,
        i.overlay.map((e) => new x(e.from + r, e.to + r)),
        s,
        c,
      );
      for (let t = 0, r = s; ; t++) {
        let s = t == o.length,
          l = s ? c : o[t].from;
        if (
          (l > r &&
            n.push(
              new I(
                r,
                l,
                i.tree,
                -e,
                a.from >= r || a.openStart,
                a.to <= l || a.openEnd,
              ),
            ),
          s)
        )
          break;
        r = o[t].to;
      }
    } else
      n.push(
        new I(
          s,
          c,
          i.tree,
          -e,
          a.from >= e || a.openStart,
          a.to <= o || a.openEnd,
        ),
      );
  }
  return n;
}
var y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  ee,
  N,
  te,
  P,
  ne,
  F,
  re,
  ie,
  I,
  ae,
  oe,
  se,
  ce,
  L,
  le,
  ue,
  de;
function fe() {
  return (fe = e(() => {
    ((y = 1024),
      (b = 0),
      (x = class {
        constructor(e, t) {
          ((this.from = e), (this.to = t));
        }
      }),
      (S = class {
        constructor(e = {}) {
          ((this.id = b++),
            (this.perNode = !!e.perNode),
            (this.deserialize =
              e.deserialize ||
              (() => {
                throw Error(
                  `This node type doesn't define a deserialize function`,
                );
              })),
            (this.combine = e.combine || null));
        }
        add(e) {
          if (this.perNode)
            throw RangeError(`Can't add per-node props to node types`);
          return (
            typeof e != `function` && (e = T.match(e)),
            (t) => {
              let n = e(t);
              return n === void 0 ? null : [this, n];
            }
          );
        }
      }),
      (S.closedBy = new S({ deserialize: (e) => e.split(` `) })),
      (S.openedBy = new S({ deserialize: (e) => e.split(` `) })),
      (S.group = new S({ deserialize: (e) => e.split(` `) })),
      (S.isolate = new S({
        deserialize: (e) => {
          if (e && e != `rtl` && e != `ltr` && e != `auto`)
            throw RangeError(`Invalid value for isolate: ` + e);
          return e || `auto`;
        },
      })),
      (S.contextHash = new S({ perNode: !0 })),
      (S.lookAhead = new S({ perNode: !0 })),
      (S.mounted = new S({ perNode: !0 })),
      (C = class {
        constructor(e, t, n, r = !1) {
          ((this.tree = e),
            (this.overlay = t),
            (this.parser = n),
            (this.bracketed = r));
        }
        static get(e) {
          return e && e.props && e.props[S.mounted.id];
        }
      }),
      (w = Object.create(null)),
      (T = class e {
        constructor(e, t, n, r = 0) {
          ((this.name = e), (this.props = t), (this.id = n), (this.flags = r));
        }
        static define(t) {
          let n = t.props && t.props.length ? Object.create(null) : w,
            r =
              +!!t.top |
              (t.skipped ? 2 : 0) |
              (t.error ? 4 : 0) |
              (t.name == null ? 8 : 0),
            i = new e(t.name || ``, n, t.id, r);
          if (t.props) {
            for (let e of t.props)
              if ((Array.isArray(e) || (e = e(i)), e)) {
                if (e[0].perNode)
                  throw RangeError(
                    `Can't store a per-node prop on a node type`,
                  );
                n[e[0].id] = e[1];
              }
          }
          return i;
        }
        prop(e) {
          return this.props[e.id];
        }
        get isTop() {
          return (this.flags & 1) > 0;
        }
        get isSkipped() {
          return (this.flags & 2) > 0;
        }
        get isError() {
          return (this.flags & 4) > 0;
        }
        get isAnonymous() {
          return (this.flags & 8) > 0;
        }
        is(e) {
          if (typeof e == `string`) {
            if (this.name == e) return !0;
            let t = this.prop(S.group);
            return t ? t.indexOf(e) > -1 : !1;
          }
          return this.id == e;
        }
        static match(e) {
          let t = Object.create(null);
          for (let n in e) for (let r of n.split(` `)) t[r] = e[n];
          return (e) => {
            for (let n = e.prop(S.group), r = -1; r < (n ? n.length : 0); r++) {
              let i = t[r < 0 ? e.name : n[r]];
              if (i) return i;
            }
          };
        }
      }),
      (T.none = new T(``, Object.create(null), 0, 8)),
      (E = class e {
        constructor(e) {
          this.types = e;
          for (let t = 0; t < e.length; t++)
            if (e[t].id != t)
              throw RangeError(
                `Node type ids should correspond to array positions when creating a node set`,
              );
        }
        extend(...t) {
          let n = [];
          for (let e of this.types) {
            let r = null;
            for (let n of t) {
              let t = n(e);
              if (t) {
                r ||= Object.assign({}, e.props);
                let n = t[1],
                  i = t[0];
                (i.combine && i.id in r && (n = i.combine(r[i.id], n)),
                  (r[i.id] = n));
              }
            }
            n.push(r ? new T(e.name, r, e.id, e.flags) : e);
          }
          return new e(n);
        }
      }),
      (D = new WeakMap()),
      (O = new WeakMap()),
      (function (e) {
        ((e[(e.ExcludeBuffers = 1)] = `ExcludeBuffers`),
          (e[(e.IncludeAnonymous = 2)] = `IncludeAnonymous`),
          (e[(e.IgnoreMounts = 4)] = `IgnoreMounts`),
          (e[(e.IgnoreOverlays = 8)] = `IgnoreOverlays`),
          (e[(e.EnterBracketed = 16)] = `EnterBracketed`));
      })((k ||= {})),
      (A = class e {
        constructor(e, t, n, r, i) {
          if (
            ((this.type = e),
            (this.children = t),
            (this.positions = n),
            (this.length = r),
            (this.props = null),
            i && i.length)
          ) {
            this.props = Object.create(null);
            for (let [e, t] of i)
              this.props[typeof e == `number` ? e : e.id] = t;
          }
        }
        toString() {
          let e = C.get(this);
          if (e && !e.overlay) return e.tree.toString();
          let t = ``;
          for (let e of this.children) {
            let n = e.toString();
            n && (t && (t += `,`), (t += n));
          }
          return this.type.name
            ? (/\W/.test(this.type.name) && !this.type.isError
                ? JSON.stringify(this.type.name)
                : this.type.name) + (t.length ? `(` + t + `)` : ``)
            : t;
        }
        cursor(e = 0) {
          return new F(this.topNode, e);
        }
        cursorAt(e, t = 0, n = 0) {
          let r = D.get(this) || this.topNode,
            i = new F(r);
          return (i.moveTo(e, t), D.set(this, i._tree), i);
        }
        get topNode() {
          return new N(this, 0, 0, null);
        }
        resolve(e, t = 0) {
          let r = n(D.get(this) || this.topNode, e, t, !1);
          return (D.set(this, r), r);
        }
        resolveInner(e, t = 0) {
          let r = n(O.get(this) || this.topNode, e, t, !0);
          return (O.set(this, r), r);
        }
        resolveStack(e, t = 0) {
          return o(this, e, t);
        }
        iterate(e) {
          let { enter: t, leave: n, from: r = 0, to: i = this.length } = e,
            a = e.mode || 0,
            o = (a & k.IncludeAnonymous) > 0;
          for (let e = this.cursor(a | k.IncludeAnonymous); ; ) {
            let a = !1;
            if (
              e.from <= i &&
              e.to >= r &&
              ((!o && e.type.isAnonymous) || t(e) !== !1)
            ) {
              if (e.firstChild()) continue;
              a = !0;
            }
            for (
              ;
              a && n && (o || !e.type.isAnonymous) && n(e), !e.nextSibling();

            ) {
              if (!e.parent()) return;
              a = !0;
            }
          }
        }
        prop(e) {
          return e.perNode
            ? this.props
              ? this.props[e.id]
              : void 0
            : this.type.prop(e);
        }
        get propValues() {
          let e = [];
          if (this.props) for (let t in this.props) e.push([+t, this.props[t]]);
          return e;
        }
        balance(t = {}) {
          return this.children.length <= 8
            ? this
            : u(
                T.none,
                this.children,
                this.positions,
                0,
                this.children.length,
                0,
                this.length,
                (t, n, r) => new e(this.type, t, n, r, this.propValues),
                t.makeTree || ((t, n, r) => new e(T.none, t, n, r)),
              );
        }
        static build(e) {
          return c(e);
        }
      }),
      (A.empty = new A(T.none, [], [], 0)),
      (j = class e {
        constructor(e, t) {
          ((this.buffer = e), (this.index = t));
        }
        get id() {
          return this.buffer[this.index - 4];
        }
        get start() {
          return this.buffer[this.index - 3];
        }
        get end() {
          return this.buffer[this.index - 2];
        }
        get size() {
          return this.buffer[this.index - 1];
        }
        get pos() {
          return this.index;
        }
        next() {
          this.index -= 4;
        }
        fork() {
          return new e(this.buffer, this.index);
        }
      }),
      (M = class e {
        constructor(e, t, n) {
          ((this.buffer = e), (this.length = t), (this.set = n));
        }
        get type() {
          return T.none;
        }
        toString() {
          let e = [];
          for (let t = 0; t < this.buffer.length; )
            (e.push(this.childString(t)), (t = this.buffer[t + 3]));
          return e.join(`,`);
        }
        childString(e) {
          let t = this.buffer[e],
            n = this.buffer[e + 3],
            r = this.set.types[t],
            i = r.name;
          if (
            (/\W/.test(i) && !r.isError && (i = JSON.stringify(i)),
            (e += 4),
            n == e)
          )
            return i;
          let a = [];
          for (; e < n; )
            (a.push(this.childString(e)), (e = this.buffer[e + 3]));
          return i + `(` + a.join(`,`) + `)`;
        }
        findChild(e, n, r, i, a) {
          let { buffer: o } = this,
            s = -1;
          for (
            let c = e;
            c != n && !(t(a, i, o[c + 1], o[c + 2]) && ((s = c), r > 0));
            c = o[c + 3]
          );
          return s;
        }
        slice(t, n, r) {
          let i = this.buffer,
            a = new Uint16Array(n - t),
            o = 0;
          for (let e = t, s = 0; e < n; ) {
            ((a[s++] = i[e++]), (a[s++] = i[e++] - r));
            let n = (a[s++] = i[e++] - r);
            ((a[s++] = i[e++] - t), (o = Math.max(o, n)));
          }
          return new e(a, o, this.set);
        }
      }),
      (ee = class {
        cursor(e = 0) {
          return new F(this, e);
        }
        getChild(e, t = null, n = null) {
          let i = r(this, e, t, n);
          return i.length ? i[0] : null;
        }
        getChildren(e, t = null, n = null) {
          return r(this, e, t, n);
        }
        resolve(e, t = 0) {
          return n(this, e, t, !1);
        }
        resolveInner(e, t = 0) {
          return n(this, e, t, !0);
        }
        matchContext(e) {
          return i(this.parent, e);
        }
        enterUnfinishedNodesBefore(e) {
          let t = this.childBefore(e),
            n = this;
          for (; t; ) {
            let e = t.lastChild;
            if (!e || e.to != t.to) break;
            e.type.isError && e.from == e.to
              ? ((n = t), (t = e.prevSibling))
              : (t = e);
          }
          return n;
        }
        get node() {
          return this;
        }
        get next() {
          return this.parent;
        }
      }),
      (N = class e extends ee {
        constructor(e, t, n, r) {
          (super(),
            (this._tree = e),
            (this.from = t),
            (this.index = n),
            (this._parent = r));
        }
        get type() {
          return this._tree.type;
        }
        get name() {
          return this._tree.type.name;
        }
        get to() {
          return this.from + this._tree.length;
        }
        nextChild(n, r, i, a, o = 0) {
          for (let c = this; ; ) {
            for (
              let { children: l, positions: u } = c._tree,
                d = r > 0 ? l.length : -1;
              n != d;
              n += r
            ) {
              let d = l[n],
                f = u[n] + c.from,
                p;
              if (
                (o & k.EnterBracketed &&
                  d instanceof A &&
                  (p = C.get(d)) &&
                  !p.overlay &&
                  p.bracketed &&
                  i >= f &&
                  i <= f + d.length) ||
                t(a, i, f, f + d.length)
              ) {
                if (d instanceof M) {
                  if (o & k.ExcludeBuffers) continue;
                  let e = d.findChild(0, d.buffer.length, r, i - f, a);
                  if (e > -1) return new P(new te(c, d, n, f), null, e);
                } else if (
                  o & k.IncludeAnonymous ||
                  !d.type.isAnonymous ||
                  s(d)
                ) {
                  let t;
                  if (!(o & k.IgnoreMounts) && (t = C.get(d)) && !t.overlay)
                    return new e(t.tree, f, n, c);
                  let s = new e(d, f, n, c);
                  return o & k.IncludeAnonymous || !s.type.isAnonymous
                    ? s
                    : s.nextChild(
                        r < 0 ? d.children.length - 1 : 0,
                        r,
                        i,
                        a,
                        o,
                      );
                }
              }
            }
            if (
              o & k.IncludeAnonymous ||
              !c.type.isAnonymous ||
              ((n =
                c.index >= 0
                  ? c.index + r
                  : r < 0
                    ? -1
                    : c._parent._tree.children.length),
              (c = c._parent),
              !c)
            )
              return null;
          }
        }
        get firstChild() {
          return this.nextChild(0, 1, 0, 4);
        }
        get lastChild() {
          return this.nextChild(this._tree.children.length - 1, -1, 0, 4);
        }
        childAfter(e) {
          return this.nextChild(0, 1, e, 2);
        }
        childBefore(e) {
          return this.nextChild(this._tree.children.length - 1, -1, e, -2);
        }
        prop(e) {
          return this._tree.prop(e);
        }
        enter(t, n, r = 0) {
          let i;
          if (!(r & k.IgnoreOverlays) && (i = C.get(this._tree)) && i.overlay) {
            let a = t - this.from,
              o = r & k.EnterBracketed && i.bracketed;
            for (let { from: t, to: r } of i.overlay)
              if (
                (n > 0 || o ? t <= a : t < a) &&
                (n < 0 || o ? r >= a : r > a)
              )
                return new e(i.tree, i.overlay[0].from + this.from, -1, this);
          }
          return this.nextChild(0, 1, t, n, r);
        }
        nextSignificantParent() {
          let e = this;
          for (; e.type.isAnonymous && e._parent; ) e = e._parent;
          return e;
        }
        get parent() {
          return this._parent ? this._parent.nextSignificantParent() : null;
        }
        get nextSibling() {
          return this._parent && this.index >= 0
            ? this._parent.nextChild(this.index + 1, 1, 0, 4)
            : null;
        }
        get prevSibling() {
          return this._parent && this.index >= 0
            ? this._parent.nextChild(this.index - 1, -1, 0, 4)
            : null;
        }
        get tree() {
          return this._tree;
        }
        toTree() {
          return this._tree;
        }
        toString() {
          return this._tree.toString();
        }
      }),
      (te = class {
        constructor(e, t, n, r) {
          ((this.parent = e),
            (this.buffer = t),
            (this.index = n),
            (this.start = r));
        }
      }),
      (P = class e extends ee {
        get name() {
          return this.type.name;
        }
        get from() {
          return (
            this.context.start + this.context.buffer.buffer[this.index + 1]
          );
        }
        get to() {
          return (
            this.context.start + this.context.buffer.buffer[this.index + 2]
          );
        }
        constructor(e, t, n) {
          (super(),
            (this.context = e),
            (this._parent = t),
            (this.index = n),
            (this.type = e.buffer.set.types[e.buffer.buffer[n]]));
        }
        child(t, n, r) {
          let { buffer: i } = this.context,
            a = i.findChild(
              this.index + 4,
              i.buffer[this.index + 3],
              t,
              n - this.context.start,
              r,
            );
          return a < 0 ? null : new e(this.context, this, a);
        }
        get firstChild() {
          return this.child(1, 0, 4);
        }
        get lastChild() {
          return this.child(-1, 0, 4);
        }
        childAfter(e) {
          return this.child(1, e, 2);
        }
        childBefore(e) {
          return this.child(-1, e, -2);
        }
        prop(e) {
          return this.type.prop(e);
        }
        enter(t, n, r = 0) {
          if (r & k.ExcludeBuffers) return null;
          let { buffer: i } = this.context,
            a = i.findChild(
              this.index + 4,
              i.buffer[this.index + 3],
              n > 0 ? 1 : -1,
              t - this.context.start,
              n,
            );
          return a < 0 ? null : new e(this.context, this, a);
        }
        get parent() {
          return this._parent || this.context.parent.nextSignificantParent();
        }
        externalSibling(e) {
          return this._parent
            ? null
            : this.context.parent.nextChild(this.context.index + e, e, 0, 4);
        }
        get nextSibling() {
          let { buffer: t } = this.context,
            n = t.buffer[this.index + 3];
          return n <
            (this._parent ? t.buffer[this._parent.index + 3] : t.buffer.length)
            ? new e(this.context, this._parent, n)
            : this.externalSibling(1);
        }
        get prevSibling() {
          let { buffer: t } = this.context,
            n = this._parent ? this._parent.index + 4 : 0;
          return this.index == n
            ? this.externalSibling(-1)
            : new e(
                this.context,
                this._parent,
                t.findChild(n, this.index, -1, 0, 4),
              );
        }
        get tree() {
          return null;
        }
        toTree() {
          let e = [],
            t = [],
            { buffer: n } = this.context,
            r = this.index + 4,
            i = n.buffer[this.index + 3];
          if (i > r) {
            let a = n.buffer[this.index + 1];
            (e.push(n.slice(r, i, a)), t.push(0));
          }
          return new A(this.type, e, t, this.to - this.from);
        }
        toString() {
          return this.context.buffer.childString(this.index);
        }
      }),
      (ne = class {
        constructor(e, t) {
          ((this.heads = e), (this.node = t));
        }
        get next() {
          return a(this.heads);
        }
      }),
      (F = class {
        get name() {
          return this.type.name;
        }
        constructor(e, t = 0) {
          if (
            ((this.buffer = null),
            (this.stack = []),
            (this.index = 0),
            (this.bufferNode = null),
            (this.mode = t & ~k.EnterBracketed),
            e instanceof N)
          )
            this.yieldNode(e);
          else {
            ((this._tree = e.context.parent), (this.buffer = e.context));
            for (let t = e._parent; t; t = t._parent)
              this.stack.unshift(t.index);
            ((this.bufferNode = e), this.yieldBuf(e.index));
          }
        }
        yieldNode(e) {
          return e
            ? ((this._tree = e),
              (this.type = e.type),
              (this.from = e.from),
              (this.to = e.to),
              !0)
            : !1;
        }
        yieldBuf(e, t) {
          this.index = e;
          let { start: n, buffer: r } = this.buffer;
          return (
            (this.type = t || r.set.types[r.buffer[e]]),
            (this.from = n + r.buffer[e + 1]),
            (this.to = n + r.buffer[e + 2]),
            !0
          );
        }
        yield(e) {
          return e
            ? e instanceof N
              ? ((this.buffer = null), this.yieldNode(e))
              : ((this.buffer = e.context), this.yieldBuf(e.index, e.type))
            : !1;
        }
        toString() {
          return this.buffer
            ? this.buffer.buffer.childString(this.index)
            : this._tree.toString();
        }
        enterChild(e, t, n) {
          if (!this.buffer)
            return this.yield(
              this._tree.nextChild(
                e < 0 ? this._tree._tree.children.length - 1 : 0,
                e,
                t,
                n,
                this.mode,
              ),
            );
          let { buffer: r } = this.buffer,
            i = r.findChild(
              this.index + 4,
              r.buffer[this.index + 3],
              e,
              t - this.buffer.start,
              n,
            );
          return i < 0 ? !1 : (this.stack.push(this.index), this.yieldBuf(i));
        }
        firstChild() {
          return this.enterChild(1, 0, 4);
        }
        lastChild() {
          return this.enterChild(-1, 0, 4);
        }
        childAfter(e) {
          return this.enterChild(1, e, 2);
        }
        childBefore(e) {
          return this.enterChild(-1, e, -2);
        }
        enter(e, t, n = this.mode) {
          return this.buffer
            ? n & k.ExcludeBuffers
              ? !1
              : this.enterChild(1, e, t)
            : this.yield(this._tree.enter(e, t, n));
        }
        parent() {
          if (!this.buffer)
            return this.yieldNode(
              this.mode & k.IncludeAnonymous
                ? this._tree._parent
                : this._tree.parent,
            );
          if (this.stack.length) return this.yieldBuf(this.stack.pop());
          let e =
            this.mode & k.IncludeAnonymous
              ? this.buffer.parent
              : this.buffer.parent.nextSignificantParent();
          return ((this.buffer = null), this.yieldNode(e));
        }
        sibling(e) {
          if (!this.buffer)
            return this._tree._parent
              ? this.yield(
                  this._tree.index < 0
                    ? null
                    : this._tree._parent.nextChild(
                        this._tree.index + e,
                        e,
                        0,
                        4,
                        this.mode,
                      ),
                )
              : !1;
          let { buffer: t } = this.buffer,
            n = this.stack.length - 1;
          if (e < 0) {
            let e = n < 0 ? 0 : this.stack[n] + 4;
            if (this.index != e)
              return this.yieldBuf(t.findChild(e, this.index, -1, 0, 4));
          } else {
            let e = t.buffer[this.index + 3];
            if (e < (n < 0 ? t.buffer.length : t.buffer[this.stack[n] + 3]))
              return this.yieldBuf(e);
          }
          return (
            n < 0 &&
            this.yield(
              this.buffer.parent.nextChild(
                this.buffer.index + e,
                e,
                0,
                4,
                this.mode,
              ),
            )
          );
        }
        nextSibling() {
          return this.sibling(1);
        }
        prevSibling() {
          return this.sibling(-1);
        }
        atLastNode(e) {
          let t,
            n,
            { buffer: r } = this;
          if (r) {
            if (e > 0) {
              if (this.index < r.buffer.buffer.length) return !1;
            } else
              for (let e = 0; e < this.index; e++)
                if (r.buffer.buffer[e + 3] < this.index) return !1;
            ({ index: t, parent: n } = r);
          } else ({ index: t, _parent: n } = this._tree);
          for (; n; { index: t, _parent: n } = n)
            if (t > -1)
              for (
                let r = t + e, i = e < 0 ? -1 : n._tree.children.length;
                r != i;
                r += e
              ) {
                let e = n._tree.children[r];
                if (
                  this.mode & k.IncludeAnonymous ||
                  e instanceof M ||
                  !e.type.isAnonymous ||
                  s(e)
                )
                  return !1;
              }
          return !0;
        }
        move(e, t) {
          if (t && this.enterChild(e, 0, 4)) return !0;
          for (;;) {
            if (this.sibling(e)) return !0;
            if (this.atLastNode(e) || !this.parent()) return !1;
          }
        }
        next(e = !0) {
          return this.move(1, e);
        }
        prev(e = !0) {
          return this.move(-1, e);
        }
        moveTo(e, t = 0) {
          for (
            ;
            (this.from == this.to ||
              (t < 1 ? this.from >= e : this.from > e) ||
              (t > -1 ? this.to <= e : this.to < e)) &&
            this.parent();

          );
          for (; this.enterChild(1, e, t); );
          return this;
        }
        get node() {
          if (!this.buffer) return this._tree;
          let e = this.bufferNode,
            t = null,
            n = 0;
          if (e && e.context == this.buffer)
            scan: for (let r = this.index, i = this.stack.length; i >= 0; ) {
              for (let a = e; a; a = a._parent)
                if (a.index == r) {
                  if (r == this.index) return a;
                  ((t = a), (n = i + 1));
                  break scan;
                }
              r = this.stack[--i];
            }
          for (let e = n; e < this.stack.length; e++)
            t = new P(this.buffer, t, this.stack[e]);
          return (this.bufferNode = new P(this.buffer, t, this.index));
        }
        get tree() {
          return this.buffer ? null : this._tree._tree;
        }
        iterate(e, t) {
          for (let n = 0; ; ) {
            let r = !1;
            if (this.type.isAnonymous || e(this) !== !1) {
              if (this.firstChild()) {
                n++;
                continue;
              }
              this.type.isAnonymous || (r = !0);
            }
            for (;;) {
              if ((r && t && t(this), (r = this.type.isAnonymous), !n)) return;
              if (this.nextSibling()) break;
              (this.parent(), n--, (r = !0));
            }
          }
        }
        matchContext(e) {
          if (!this.buffer) return i(this.node.parent, e);
          let { buffer: t } = this.buffer,
            { types: n } = t.set;
          for (let r = e.length - 1, a = this.stack.length - 1; r >= 0; a--) {
            if (a < 0) return i(this._tree, e, r);
            let o = n[t.buffer[this.stack[a]]];
            if (!o.isAnonymous) {
              if (e[r] && e[r] != o.name) return !1;
              r--;
            }
          }
          return !0;
        }
      }),
      (re = new WeakMap()),
      (ie = class {
        constructor() {
          this.map = new WeakMap();
        }
        setBuffer(e, t, n) {
          let r = this.map.get(e);
          (r || this.map.set(e, (r = new Map())), r.set(t, n));
        }
        getBuffer(e, t) {
          let n = this.map.get(e);
          return n && n.get(t);
        }
        set(e, t) {
          e instanceof P
            ? this.setBuffer(e.context.buffer, e.index, t)
            : e instanceof N && this.map.set(e.tree, t);
        }
        get(e) {
          return e instanceof P
            ? this.getBuffer(e.context.buffer, e.index)
            : e instanceof N
              ? this.map.get(e.tree)
              : void 0;
        }
        cursorSet(e, t) {
          e.buffer
            ? this.setBuffer(e.buffer.buffer, e.index, t)
            : this.map.set(e.tree, t);
        }
        cursorGet(e) {
          return e.buffer
            ? this.getBuffer(e.buffer.buffer, e.index)
            : this.map.get(e.tree);
        }
      }),
      (I = class e {
        constructor(e, t, n, r, i = !1, a = !1) {
          ((this.from = e),
            (this.to = t),
            (this.tree = n),
            (this.offset = r),
            (this.open = !!i | (a ? 2 : 0)));
        }
        get openStart() {
          return (this.open & 1) > 0;
        }
        get openEnd() {
          return (this.open & 2) > 0;
        }
        static addTree(t, n = [], r = !1) {
          let i = [new e(0, t.length, t, 0, !1, r)];
          for (let e of n) e.to > t.length && i.push(e);
          return i;
        }
        static applyChanges(t, n, r = 128) {
          if (!n.length) return t;
          let i = [],
            a = 1,
            o = t.length ? t[0] : null;
          for (let s = 0, c = 0, l = 0; ; s++) {
            let u = s < n.length ? n[s] : null,
              d = u ? u.fromA : 1e9;
            if (d - c >= r)
              for (; o && o.from < d; ) {
                let n = o;
                if (c >= n.from || d <= n.to || l) {
                  let t = Math.max(n.from, c) - l,
                    r = Math.min(n.to, d) - l;
                  n =
                    t >= r
                      ? null
                      : new e(t, r, n.tree, n.offset + l, s > 0, !!u);
                }
                if ((n && i.push(n), o.to > d)) break;
                o = a < t.length ? t[a++] : null;
              }
            if (!u) break;
            ((c = u.toA), (l = u.toA - u.toB));
          }
          return i;
        }
      }),
      (ae = class {
        startParse(e, t, n) {
          return (
            typeof e == `string` && (e = new oe(e)),
            (n = n
              ? n.length
                ? n.map((e) => new x(e.from, e.to))
                : [new x(0, 0)]
              : [new x(0, e.length)]),
            this.createParse(e, t || [], n)
          );
        }
        parse(e, t, n) {
          let r = this.startParse(e, t, n);
          for (;;) {
            let e = r.advance();
            if (e) return e;
          }
        }
      }),
      (oe = class {
        constructor(e) {
          this.string = e;
        }
        get length() {
          return this.string.length;
        }
        chunk(e) {
          return this.string.slice(e);
        }
        get lineChunks() {
          return !1;
        }
        read(e, t) {
          return this.string.slice(e, t);
        }
      }),
      (se = class {
        constructor(e, t, n, r, i, a) {
          ((this.parser = e),
            (this.parse = t),
            (this.overlay = n),
            (this.bracketed = r),
            (this.target = i),
            (this.from = a));
        }
      }),
      (ce = class {
        constructor(e, t, n, r, i, a, o, s) {
          ((this.parser = e),
            (this.predicate = t),
            (this.mounts = n),
            (this.index = r),
            (this.start = i),
            (this.bracketed = a),
            (this.target = o),
            (this.prev = s),
            (this.depth = 0),
            (this.ranges = []));
        }
      }),
      (L = new S({ perNode: !0 })),
      (le = class {
        constructor(e, t, n, r, i) {
          ((this.nest = t),
            (this.input = n),
            (this.fragments = r),
            (this.ranges = i),
            (this.inner = []),
            (this.innerDone = 0),
            (this.baseTree = null),
            (this.stoppedAt = null),
            (this.baseParse = e));
        }
        advance() {
          if (this.baseParse) {
            let e = this.baseParse.advance();
            if (!e) return null;
            if (
              ((this.baseParse = null),
              (this.baseTree = e),
              this.startInner(),
              this.stoppedAt != null)
            )
              for (let e of this.inner) e.parse.stopAt(this.stoppedAt);
          }
          if (this.innerDone == this.inner.length) {
            let e = this.baseTree;
            return (
              this.stoppedAt != null &&
                (e = new A(
                  e.type,
                  e.children,
                  e.positions,
                  e.length,
                  e.propValues.concat([[L, this.stoppedAt]]),
                )),
              e
            );
          }
          let e = this.inner[this.innerDone],
            t = e.parse.advance();
          if (t) {
            this.innerDone++;
            let n = Object.assign(Object.create(null), e.target.props);
            ((n[S.mounted.id] = new C(t, e.overlay, e.parser, e.bracketed)),
              (e.target.props = n));
          }
          return null;
        }
        get parsedPos() {
          if (this.baseParse) return 0;
          let e = this.input.length;
          for (let t = this.innerDone; t < this.inner.length; t++)
            this.inner[t].from < e &&
              (e = Math.min(e, this.inner[t].parse.parsedPos));
          return e;
        }
        stopAt(e) {
          if (((this.stoppedAt = e), this.baseParse)) this.baseParse.stopAt(e);
          else
            for (let t = this.innerDone; t < this.inner.length; t++)
              this.inner[t].parse.stopAt(e);
        }
        startInner() {
          let e = new de(this.fragments),
            t = null,
            n = null,
            r = new F(
              new N(this.baseTree, this.ranges[0].from, 0, null),
              k.IncludeAnonymous | k.IgnoreMounts,
            );
          scan: for (let i, a; ; ) {
            let o = !0,
              s;
            if (this.stoppedAt != null && r.from >= this.stoppedAt) o = !1;
            else if (e.hasNode(r)) {
              if (t) {
                let e = t.mounts.find(
                  (e) =>
                    e.frag.from <= r.from &&
                    e.frag.to >= r.to &&
                    e.mount.overlay,
                );
                if (e)
                  for (let n of e.mount.overlay) {
                    let i = n.from + e.pos,
                      a = n.to + e.pos;
                    i >= r.from &&
                      a <= r.to &&
                      !t.ranges.some((e) => e.from < a && e.to > i) &&
                      t.ranges.push({ from: i, to: a });
                  }
              }
              o = !1;
            } else if (n && (a = p(n.ranges, r.from, r.to))) o = a != 2;
            else if (
              !r.type.isAnonymous &&
              (i = this.nest(r, this.input)) &&
              (r.from < r.to || !i.overlay)
            ) {
              r.tree || (h(r), t && t.depth++, n && n.depth++);
              let a = e.findMounts(r.from, i.parser);
              if (typeof i.overlay == `function`)
                t = new ce(
                  i.parser,
                  i.overlay,
                  a,
                  this.inner.length,
                  r.from,
                  !!i.bracketed,
                  r.tree,
                  t,
                );
              else {
                let e = g(
                  this.ranges,
                  i.overlay || (r.from < r.to ? [new x(r.from, r.to)] : []),
                );
                (e.length && f(e),
                  (e.length || !i.overlay) &&
                    this.inner.push(
                      new se(
                        i.parser,
                        e.length
                          ? i.parser.startParse(this.input, v(a, e), e)
                          : i.parser.startParse(``),
                        i.overlay
                          ? i.overlay.map(
                              (e) => new x(e.from - r.from, e.to - r.from),
                            )
                          : null,
                        !!i.bracketed,
                        r.tree,
                        e.length ? e[0].from : r.from,
                      ),
                    ),
                  i.overlay
                    ? e.length && (n = { ranges: e, depth: 0, prev: n })
                    : (o = !1));
              }
            } else if (
              t &&
              (s = t.predicate(r)) &&
              (s === !0 && (s = new x(r.from, r.to)), s.from < s.to)
            ) {
              let e = t.ranges.length - 1;
              e >= 0 && t.ranges[e].to == s.from
                ? (t.ranges[e] = { from: t.ranges[e].from, to: s.to })
                : t.ranges.push(s);
            }
            if (o && r.firstChild()) (t && t.depth++, n && n.depth++);
            else
              for (; !r.nextSibling(); ) {
                if (!r.parent()) break scan;
                if (t && !--t.depth) {
                  let e = g(this.ranges, t.ranges);
                  (e.length &&
                    (f(e),
                    this.inner.splice(
                      t.index,
                      0,
                      new se(
                        t.parser,
                        t.parser.startParse(this.input, v(t.mounts, e), e),
                        t.ranges.map(
                          (e) => new x(e.from - t.start, e.to - t.start),
                        ),
                        t.bracketed,
                        t.target,
                        e[0].from,
                      ),
                    )),
                    (t = t.prev));
                }
                n && !--n.depth && (n = n.prev);
              }
          }
        }
      }),
      (ue = class {
        constructor(e, t) {
          ((this.offset = t),
            (this.done = !1),
            (this.cursor = e.cursor(k.IncludeAnonymous | k.IgnoreMounts)));
        }
        moveTo(e) {
          let { cursor: t } = this,
            n = e - this.offset;
          for (; !this.done && t.from < n; )
            if (
              !(t.to >= e && t.enter(n, 1, k.IgnoreOverlays | k.ExcludeBuffers))
            ) {
              if (t.to <= e) t.next(!1) || (this.done = !0);
              else break;
            }
        }
        hasNode(e) {
          if (
            (this.moveTo(e.from),
            !this.done &&
              this.cursor.from + this.offset == e.from &&
              this.cursor.tree)
          )
            for (let t = this.cursor.tree; ; ) {
              if (t == e.tree) return !0;
              if (
                t.children.length &&
                t.positions[0] == 0 &&
                t.children[0] instanceof A
              )
                t = t.children[0];
              else break;
            }
          return !1;
        }
      }),
      (de = class {
        constructor(e) {
          if (
            ((this.fragments = e), (this.curTo = 0), (this.fragI = 0), e.length)
          ) {
            let t = (this.curFrag = e[0]);
            ((this.curTo = t.tree.prop(L) ?? t.to),
              (this.inner = new ue(t.tree, -t.offset)));
          } else this.curFrag = this.inner = null;
        }
        hasNode(e) {
          for (; this.curFrag && e.from >= this.curTo; ) this.nextFrag();
          return (
            this.curFrag &&
            this.curFrag.from <= e.from &&
            this.curTo >= e.to &&
            this.inner.hasNode(e)
          );
        }
        nextFrag() {
          if ((this.fragI++, this.fragI == this.fragments.length))
            this.curFrag = this.inner = null;
          else {
            let e = (this.curFrag = this.fragments[this.fragI]);
            ((this.curTo = e.tree.prop(L) ?? e.to),
              (this.inner = new ue(e.tree, -e.offset)));
          }
        }
        findMounts(e, t) {
          let n = [];
          if (this.inner) {
            this.inner.cursor.moveTo(e, 1);
            for (let e = this.inner.cursor.node; e; e = e.parent) {
              let r = e.tree?.prop(S.mounted);
              if (r && r.parser == t)
                for (let t = this.fragI; t < this.fragments.length; t++) {
                  let i = this.fragments[t];
                  if (i.from >= e.to) break;
                  i.tree == this.curFrag.tree &&
                    n.push({ frag: i, pos: e.from - i.offset, mount: r });
                }
            }
          }
          return n;
        }
      }));
  }))();
}
function pe(e, t) {
  return e.length == t.length && e.every((e, n) => e == t[n]);
}
function me(e) {
  let t = [[]];
  for (let n = 0; n < e.length; n++)
    for (let r = 0, i = t.length; r < i; r++) t.push(t[r].concat(e[n]));
  return t.sort((e, t) => t.length - e.length);
}
function he(e) {
  let t = Object.create(null);
  for (let n in e) {
    let r = e[n];
    Array.isArray(r) || (r = [r]);
    for (let e of n.split(` `))
      if (e) {
        let n = [],
          i = 2,
          a = e;
        for (let t = 0; ; ) {
          if (a == `...` && t > 0 && t + 3 == e.length) {
            i = 1;
            break;
          }
          let r = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(a);
          if (!r) throw RangeError(`Invalid path: ` + e);
          if (
            (n.push(
              r[0] == `*` ? `` : r[0][0] == `"` ? JSON.parse(r[0]) : r[0],
            ),
            (t += r[0].length),
            t == e.length)
          )
            break;
          let o = e[t++];
          if (t == e.length && o == `!`) {
            i = 0;
            break;
          }
          if (o != `/`) throw RangeError(`Invalid path: ` + e);
          a = e.slice(t);
        }
        let o = n.length - 1,
          s = n[o];
        if (!s) throw RangeError(`Invalid path: ` + e);
        t[s] = new z(r, i, o > 0 ? n.slice(0, o) : null).sort(t[s]);
      }
  }
  return Ce.add(t);
}
function ge(e, t) {
  let n = Object.create(null);
  for (let t of e)
    if (!Array.isArray(t.tag)) n[t.tag.id] = t.class;
    else for (let e of t.tag) n[e.id] = t.class;
  let { scope: r, all: i = null } = t || {};
  return {
    style: (e) => {
      let t = i;
      for (let r of e)
        for (let e of r.set) {
          let r = n[e.id];
          if (r) {
            t = t ? t + ` ` + r : r;
            break;
          }
        }
      return t;
    },
    scope: r,
  };
}
function _e(e, t) {
  let n = null;
  for (let r of e) {
    let e = r.style(t);
    e && (n = n ? n + ` ` + e : e);
  }
  return n;
}
function ve(e, t, n, r = 0, i = e.length) {
  let a = new we(r, Array.isArray(t) ? t : [t], n);
  (a.highlightRange(e.cursor(), r, i, ``, a.highlighters), a.flush(i));
}
function ye(e) {
  let t = e.type.prop(Ce);
  for (; t && t.context && !e.matchContext(t.context); ) t = t.next;
  return t || null;
}
var be, R, xe, Se, Ce, z, we, B, V, H, Te, Ee, U, W, G, K, q, J, Y, X, Z, Q, $;
function De() {
  return (De = e(() => {
    (fe(),
      (be = 0),
      (R = class e {
        constructor(e, t, n, r) {
          ((this.name = e),
            (this.set = t),
            (this.base = n),
            (this.modified = r),
            (this.id = be++));
        }
        toString() {
          let { name: e } = this;
          for (let t of this.modified) t.name && (e = `${t.name}(${e})`);
          return e;
        }
        static define(t, n) {
          let r = typeof t == `string` ? t : `?`;
          if ((t instanceof e && (n = t), n?.base))
            throw Error(`Can not derive from a modified tag`);
          let i = new e(r, [], null, []);
          if ((i.set.push(i), n)) for (let e of n.set) i.set.push(e);
          return i;
        }
        static defineModifier(e) {
          let t = new Se(e);
          return (e) =>
            e.modified.indexOf(t) > -1
              ? e
              : Se.get(
                  e.base || e,
                  e.modified.concat(t).sort((e, t) => e.id - t.id),
                );
        }
      }),
      (xe = 0),
      (Se = class e {
        constructor(e) {
          ((this.name = e), (this.instances = []), (this.id = xe++));
        }
        static get(t, n) {
          if (!n.length) return t;
          let r = n[0].instances.find((e) => e.base == t && pe(n, e.modified));
          if (r) return r;
          let i = [],
            a = new R(t.name, i, t, n);
          for (let e of n) e.instances.push(a);
          let o = me(n);
          for (let n of t.set)
            if (!n.modified.length) for (let t of o) i.push(e.get(n, t));
          return a;
        }
      }),
      (Ce = new S({
        combine(e, t) {
          let n, r, i;
          for (; e || t; ) {
            if (
              (!e || (t && e.depth >= t.depth)
                ? ((i = t), (t = t.next))
                : ((i = e), (e = e.next)),
              n && n.mode == i.mode && !i.context && !n.context)
            )
              continue;
            let a = new z(i.tags, i.mode, i.context);
            (n ? (n.next = a) : (r = a), (n = a));
          }
          return r;
        },
      })),
      (z = class {
        constructor(e, t, n, r) {
          ((this.tags = e),
            (this.mode = t),
            (this.context = n),
            (this.next = r));
        }
        get opaque() {
          return this.mode == 0;
        }
        get inherit() {
          return this.mode == 1;
        }
        sort(e) {
          return !e || e.depth < this.depth
            ? ((this.next = e), this)
            : ((e.next = this.sort(e.next)), e);
        }
        get depth() {
          return this.context ? this.context.length : 0;
        }
      }),
      (z.empty = new z([], 2, null)),
      (we = class {
        constructor(e, t, n) {
          ((this.at = e),
            (this.highlighters = t),
            (this.span = n),
            (this.class = ``));
        }
        startSpan(e, t) {
          t != this.class &&
            (this.flush(e), e > this.at && (this.at = e), (this.class = t));
        }
        flush(e) {
          e > this.at && this.class && this.span(this.at, e, this.class);
        }
        highlightRange(e, t, n, r, i) {
          let { type: a, from: o, to: s } = e;
          if (o >= n || s <= t) return;
          a.isTop &&
            (i = this.highlighters.filter((e) => !e.scope || e.scope(a)));
          let c = r,
            l = ye(e) || z.empty,
            u = _e(i, l.tags);
          if (
            (u &&
              (c && (c += ` `),
              (c += u),
              l.mode == 1 && (r += (r ? ` ` : ``) + u)),
            this.startSpan(Math.max(t, o), c),
            l.opaque)
          )
            return;
          let d = e.tree && e.tree.prop(S.mounted);
          if (d && d.overlay) {
            let a = e.node.enter(d.overlay[0].from + o, 1),
              l = this.highlighters.filter(
                (e) => !e.scope || e.scope(d.tree.type),
              ),
              u = e.firstChild();
            for (let f = 0, p = o; ; f++) {
              let m = f < d.overlay.length ? d.overlay[f] : null,
                h = m ? m.from + o : s,
                g = Math.max(t, p),
                _ = Math.min(n, h);
              if (g < _ && u)
                for (
                  ;
                  e.from < _ &&
                  (this.highlightRange(e, g, _, r, i),
                  this.startSpan(Math.min(_, e.to), c),
                  !(e.to >= h || !e.nextSibling()));

                );
              if (!m || h > n) break;
              ((p = m.to + o),
                p > t &&
                  (this.highlightRange(
                    a.cursor(),
                    Math.max(t, m.from + o),
                    Math.min(n, p),
                    ``,
                    l,
                  ),
                  this.startSpan(Math.min(n, p), c)));
            }
            u && e.parent();
          } else if (e.firstChild()) {
            d && (r = ``);
            do
              if (!(e.to <= t)) {
                if (e.from >= n) break;
                (this.highlightRange(e, t, n, r, i),
                  this.startSpan(Math.min(n, e.to), c));
              }
            while (e.nextSibling());
            e.parent();
          }
        }
      }),
      (B = R.define),
      (V = B()),
      (H = B()),
      (Te = B(H)),
      (Ee = B(H)),
      (U = B()),
      (W = B(U)),
      (G = B(U)),
      (K = B()),
      (q = B(K)),
      (J = B()),
      (Y = B()),
      (X = B()),
      (Z = B(X)),
      (Q = B()),
      ($ = {
        comment: V,
        lineComment: B(V),
        blockComment: B(V),
        docComment: B(V),
        name: H,
        variableName: B(H),
        typeName: Te,
        tagName: B(Te),
        propertyName: Ee,
        attributeName: B(Ee),
        className: B(H),
        labelName: B(H),
        namespace: B(H),
        macroName: B(H),
        literal: U,
        string: W,
        docString: B(W),
        character: B(W),
        attributeValue: B(W),
        number: G,
        integer: B(G),
        float: B(G),
        bool: B(U),
        regexp: B(U),
        escape: B(U),
        color: B(U),
        url: B(U),
        keyword: J,
        self: B(J),
        null: B(J),
        atom: B(J),
        unit: B(J),
        modifier: B(J),
        operatorKeyword: B(J),
        controlKeyword: B(J),
        definitionKeyword: B(J),
        moduleKeyword: B(J),
        operator: Y,
        derefOperator: B(Y),
        arithmeticOperator: B(Y),
        logicOperator: B(Y),
        bitwiseOperator: B(Y),
        compareOperator: B(Y),
        updateOperator: B(Y),
        definitionOperator: B(Y),
        typeOperator: B(Y),
        controlOperator: B(Y),
        punctuation: X,
        separator: B(X),
        bracket: Z,
        angleBracket: B(Z),
        squareBracket: B(Z),
        paren: B(Z),
        brace: B(Z),
        content: K,
        heading: q,
        heading1: B(q),
        heading2: B(q),
        heading3: B(q),
        heading4: B(q),
        heading5: B(q),
        heading6: B(q),
        contentSeparator: B(K),
        list: B(K),
        quote: B(K),
        emphasis: B(K),
        strong: B(K),
        link: B(K),
        monospace: B(K),
        strikethrough: B(K),
        inserted: B(),
        deleted: B(),
        changed: B(),
        invalid: B(),
        meta: Q,
        documentMeta: B(Q),
        annotation: B(Q),
        processingInstruction: B(Q),
        definition: R.defineModifier(`definition`),
        constant: R.defineModifier(`constant`),
        function: R.defineModifier(`function`),
        standard: R.defineModifier(`standard`),
        local: R.defineModifier(`local`),
        special: R.defineModifier(`special`),
      }));
    for (let e in $) {
      let t = $[e];
      t instanceof R && (t.name = e);
    }
    ge([
      { tag: $.link, class: `tok-link` },
      { tag: $.heading, class: `tok-heading` },
      { tag: $.emphasis, class: `tok-emphasis` },
      { tag: $.strong, class: `tok-strong` },
      { tag: $.keyword, class: `tok-keyword` },
      { tag: $.atom, class: `tok-atom` },
      { tag: $.bool, class: `tok-bool` },
      { tag: $.url, class: `tok-url` },
      { tag: $.labelName, class: `tok-labelName` },
      { tag: $.inserted, class: `tok-inserted` },
      { tag: $.deleted, class: `tok-deleted` },
      { tag: $.literal, class: `tok-literal` },
      { tag: $.string, class: `tok-string` },
      { tag: $.number, class: `tok-number` },
      { tag: [$.regexp, $.escape, $.special($.string)], class: `tok-string2` },
      { tag: $.variableName, class: `tok-variableName` },
      { tag: $.local($.variableName), class: `tok-variableName tok-local` },
      {
        tag: $.definition($.variableName),
        class: `tok-variableName tok-definition`,
      },
      { tag: $.special($.variableName), class: `tok-variableName2` },
      {
        tag: $.definition($.propertyName),
        class: `tok-propertyName tok-definition`,
      },
      { tag: $.typeName, class: `tok-typeName` },
      { tag: $.namespace, class: `tok-namespace` },
      { tag: $.className, class: `tok-className` },
      { tag: $.macroName, class: `tok-macroName` },
      { tag: $.propertyName, class: `tok-propertyName` },
      { tag: $.operator, class: `tok-operator` },
      { tag: $.comment, class: `tok-comment` },
      { tag: $.meta, class: `tok-meta` },
      { tag: $.invalid, class: `tok-invalid` },
      { tag: $.punctuation, class: `tok-punctuation` },
    ]);
  }))();
}
export {
  d as _,
  ge as a,
  k as c,
  T as d,
  ie as f,
  fe as g,
  I as h,
  he as i,
  S as l,
  A as m,
  ve as n,
  $ as o,
  ae as p,
  De as r,
  y as s,
  R as t,
  E as u,
};
//# sourceMappingURL=dist-c49309ceeb35.js.map
