const e = require("./rolldown-runtime-CPUxUITh.js"),
  t = require("./zod-ClKgiFhi.js"),
  n = require("./_baseSlice-BXYPgFit.js");
var r = e.t((e, t) => {
    function n() {
      ((this.__data__ = []), (this.size = 0));
    }
    t.exports = n;
  }),
  i = e.t((e, t) => {
    var r = n.p();
    function i(e, t) {
      for (var n = e.length; n--; ) if (r(e[n][0], t)) return n;
      return -1;
    }
    t.exports = i;
  }),
  a = e.t((e, t) => {
    var n = i(),
      r = Array.prototype.splice;
    function a(e) {
      var t = this.__data__,
        i = n(t, e);
      return i < 0
        ? !1
        : (i == t.length - 1 ? t.pop() : r.call(t, i, 1), --this.size, !0);
    }
    t.exports = a;
  }),
  o = e.t((e, t) => {
    var n = i();
    function r(e) {
      var t = this.__data__,
        r = n(t, e);
      return r < 0 ? void 0 : t[r][1];
    }
    t.exports = r;
  }),
  s = e.t((e, t) => {
    var n = i();
    function r(e) {
      return n(this.__data__, e) > -1;
    }
    t.exports = r;
  }),
  c = e.t((e, t) => {
    var n = i();
    function r(e, t) {
      var r = this.__data__,
        i = n(r, e);
      return (i < 0 ? (++this.size, r.push([e, t])) : (r[i][1] = t), this);
    }
    t.exports = r;
  }),
  l = e.t((e, t) => {
    var n = r(),
      i = a(),
      l = o(),
      u = s(),
      d = c();
    function f(e) {
      var t = -1,
        n = e == null ? 0 : e.length;
      for (this.clear(); ++t < n; ) {
        var r = e[t];
        this.set(r[0], r[1]);
      }
    }
    ((f.prototype.clear = n),
      (f.prototype.delete = i),
      (f.prototype.get = l),
      (f.prototype.has = u),
      (f.prototype.set = d),
      (t.exports = f));
  }),
  u = e.t((e, t) => {
    var n = l();
    function r() {
      ((this.__data__ = new n()), (this.size = 0));
    }
    t.exports = r;
  }),
  d = e.t((e, t) => {
    function n(e) {
      var t = this.__data__,
        n = t.delete(e);
      return ((this.size = t.size), n);
    }
    t.exports = n;
  }),
  f = e.t((e, t) => {
    function n(e) {
      return this.__data__.get(e);
    }
    t.exports = n;
  }),
  p = e.t((e, t) => {
    function n(e) {
      return this.__data__.has(e);
    }
    t.exports = n;
  }),
  m = e.t((e, t) => {
    t.exports = n.d()[`__core-js_shared__`];
  }),
  h = e.t((e, t) => {
    var n = m(),
      r = (function () {
        var e = /[^.]+$/.exec((n && n.keys && n.keys.IE_PROTO) || ``);
        return e ? `Symbol(src)_1.` + e : ``;
      })();
    function i(e) {
      return !!r && r in e;
    }
    t.exports = i;
  }),
  g = e.t((e, t) => {
    var n = Function.prototype.toString;
    function r(e) {
      if (e != null) {
        try {
          return n.call(e);
        } catch {}
        try {
          return e + ``;
        } catch {}
      }
      return ``;
    }
    t.exports = r;
  }),
  _ = e.t((e, t) => {
    var r = n.s(),
      i = h(),
      a = n.c(),
      o = g(),
      s = /[\\^$.*+?()[\]{}|]/g,
      c = /^\[object .+?Constructor\]$/,
      l = Function.prototype,
      u = Object.prototype,
      d = l.toString,
      f = u.hasOwnProperty,
      p = RegExp(
        `^` +
          d
            .call(f)
            .replace(s, `\\$&`)
            .replace(
              /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
              `$1.*?`,
            ) +
          `$`,
      );
    function m(e) {
      return !a(e) || i(e) ? !1 : (r(e) ? p : c).test(o(e));
    }
    t.exports = m;
  }),
  v = e.t((e, t) => {
    function n(e, t) {
      return e?.[t];
    }
    t.exports = n;
  }),
  y = e.t((e, t) => {
    var n = _(),
      r = v();
    function i(e, t) {
      var i = r(e, t);
      return n(i) ? i : void 0;
    }
    t.exports = i;
  }),
  b = e.t((e, t) => {
    t.exports = y()(n.d(), `Map`);
  }),
  x = e.t((e, t) => {
    t.exports = y()(Object, `create`);
  }),
  S = e.t((e, t) => {
    var n = x();
    function r() {
      ((this.__data__ = n ? n(null) : {}), (this.size = 0));
    }
    t.exports = r;
  }),
  C = e.t((e, t) => {
    function n(e) {
      var t = this.has(e) && delete this.__data__[e];
      return ((this.size -= +!!t), t);
    }
    t.exports = n;
  }),
  w = e.t((e, t) => {
    var n = x(),
      r = `__lodash_hash_undefined__`,
      i = Object.prototype.hasOwnProperty;
    function a(e) {
      var t = this.__data__;
      if (n) {
        var a = t[e];
        return a === r ? void 0 : a;
      }
      return i.call(t, e) ? t[e] : void 0;
    }
    t.exports = a;
  }),
  T = e.t((e, t) => {
    var n = x(),
      r = Object.prototype.hasOwnProperty;
    function i(e) {
      var t = this.__data__;
      return n ? t[e] !== void 0 : r.call(t, e);
    }
    t.exports = i;
  }),
  E = e.t((e, t) => {
    var n = x(),
      r = `__lodash_hash_undefined__`;
    function i(e, t) {
      var i = this.__data__;
      return (
        (this.size += +!this.has(e)),
        (i[e] = n && t === void 0 ? r : t),
        this
      );
    }
    t.exports = i;
  }),
  D = e.t((e, t) => {
    var n = S(),
      r = C(),
      i = w(),
      a = T(),
      o = E();
    function s(e) {
      var t = -1,
        n = e == null ? 0 : e.length;
      for (this.clear(); ++t < n; ) {
        var r = e[t];
        this.set(r[0], r[1]);
      }
    }
    ((s.prototype.clear = n),
      (s.prototype.delete = r),
      (s.prototype.get = i),
      (s.prototype.has = a),
      (s.prototype.set = o),
      (t.exports = s));
  }),
  O = e.t((e, t) => {
    var n = D(),
      r = l(),
      i = b();
    function a() {
      ((this.size = 0),
        (this.__data__ = {
          hash: new n(),
          map: new (i || r)(),
          string: new n(),
        }));
    }
    t.exports = a;
  }),
  k = e.t((e, t) => {
    function n(e) {
      var t = typeof e;
      return t == `string` || t == `number` || t == `symbol` || t == `boolean`
        ? e !== `__proto__`
        : e === null;
    }
    t.exports = n;
  }),
  A = e.t((e, t) => {
    var n = k();
    function r(e, t) {
      var r = e.__data__;
      return n(t) ? r[typeof t == `string` ? `string` : `hash`] : r.map;
    }
    t.exports = r;
  }),
  j = e.t((e, t) => {
    var n = A();
    function r(e) {
      var t = n(this, e).delete(e);
      return ((this.size -= +!!t), t);
    }
    t.exports = r;
  }),
  M = e.t((e, t) => {
    var n = A();
    function r(e) {
      return n(this, e).get(e);
    }
    t.exports = r;
  }),
  ee = e.t((e, t) => {
    var n = A();
    function r(e) {
      return n(this, e).has(e);
    }
    t.exports = r;
  }),
  te = e.t((e, t) => {
    var n = A();
    function r(e, t) {
      var r = n(this, e),
        i = r.size;
      return (r.set(e, t), (this.size += r.size == i ? 0 : 1), this);
    }
    t.exports = r;
  }),
  N = e.t((e, t) => {
    var n = O(),
      r = j(),
      i = M(),
      a = ee(),
      o = te();
    function s(e) {
      var t = -1,
        n = e == null ? 0 : e.length;
      for (this.clear(); ++t < n; ) {
        var r = e[t];
        this.set(r[0], r[1]);
      }
    }
    ((s.prototype.clear = n),
      (s.prototype.delete = r),
      (s.prototype.get = i),
      (s.prototype.has = a),
      (s.prototype.set = o),
      (t.exports = s));
  }),
  P = e.t((e, t) => {
    var n = l(),
      r = b(),
      i = N(),
      a = 200;
    function o(e, t) {
      var o = this.__data__;
      if (o instanceof n) {
        var s = o.__data__;
        if (!r || s.length < a - 1)
          return (s.push([e, t]), (this.size = ++o.size), this);
        o = this.__data__ = new i(s);
      }
      return (o.set(e, t), (this.size = o.size), this);
    }
    t.exports = o;
  }),
  ne = e.t((e, t) => {
    var n = l(),
      r = u(),
      i = d(),
      a = f(),
      o = p(),
      s = P();
    function c(e) {
      var t = (this.__data__ = new n(e));
      this.size = t.size;
    }
    ((c.prototype.clear = r),
      (c.prototype.delete = i),
      (c.prototype.get = a),
      (c.prototype.has = o),
      (c.prototype.set = s),
      (t.exports = c));
  }),
  re = e.t((e, t) => {
    function n(e) {
      return (this.__data__.set(e, `__lodash_hash_undefined__`), this);
    }
    t.exports = n;
  }),
  ie = e.t((e, t) => {
    function n(e) {
      return this.__data__.has(e);
    }
    t.exports = n;
  }),
  F = e.t((e, t) => {
    var n = N(),
      r = re(),
      i = ie();
    function a(e) {
      var t = -1,
        r = e == null ? 0 : e.length;
      for (this.__data__ = new n(); ++t < r; ) this.add(e[t]);
    }
    ((a.prototype.add = a.prototype.push = r),
      (a.prototype.has = i),
      (t.exports = a));
  }),
  ae = e.t((e, t) => {
    function n(e, t) {
      for (var n = -1, r = e == null ? 0 : e.length; ++n < r; )
        if (t(e[n], n, e)) return !0;
      return !1;
    }
    t.exports = n;
  }),
  I = e.t((e, t) => {
    function n(e, t) {
      return e.has(t);
    }
    t.exports = n;
  }),
  L = e.t((e, t) => {
    var n = F(),
      r = ae(),
      i = I(),
      a = 1,
      o = 2;
    function s(e, t, s, c, l, u) {
      var d = s & a,
        f = e.length,
        p = t.length;
      if (f != p && !(d && p > f)) return !1;
      var m = u.get(e),
        h = u.get(t);
      if (m && h) return m == t && h == e;
      var g = -1,
        _ = !0,
        v = s & o ? new n() : void 0;
      for (u.set(e, t), u.set(t, e); ++g < f; ) {
        var y = e[g],
          b = t[g];
        if (c) var x = d ? c(b, y, g, t, e, u) : c(y, b, g, e, t, u);
        if (x !== void 0) {
          if (x) continue;
          _ = !1;
          break;
        }
        if (v) {
          if (
            !r(t, function (e, t) {
              if (!i(v, t) && (y === e || l(y, e, s, c, u))) return v.push(t);
            })
          ) {
            _ = !1;
            break;
          }
        } else if (!(y === b || l(y, b, s, c, u))) {
          _ = !1;
          break;
        }
      }
      return (u.delete(e), u.delete(t), _);
    }
    t.exports = s;
  }),
  oe = e.t((e, t) => {
    t.exports = n.d().Uint8Array;
  }),
  se = e.t((e, t) => {
    function n(e) {
      var t = -1,
        n = Array(e.size);
      return (
        e.forEach(function (e, r) {
          n[++t] = [r, e];
        }),
        n
      );
    }
    t.exports = n;
  }),
  ce = e.t((e, t) => {
    function n(e) {
      var t = -1,
        n = Array(e.size);
      return (
        e.forEach(function (e) {
          n[++t] = e;
        }),
        n
      );
    }
    t.exports = n;
  }),
  le = e.t((e, t) => {
    var r = n.u(),
      i = oe(),
      a = n.p(),
      o = L(),
      s = se(),
      c = ce(),
      l = 1,
      u = 2,
      d = `[object Boolean]`,
      f = `[object Date]`,
      p = `[object Error]`,
      m = `[object Map]`,
      h = `[object Number]`,
      g = `[object RegExp]`,
      _ = `[object Set]`,
      v = `[object String]`,
      y = `[object Symbol]`,
      b = `[object ArrayBuffer]`,
      x = `[object DataView]`,
      S = r ? r.prototype : void 0,
      C = S ? S.valueOf : void 0;
    function w(e, t, n, r, S, w, T) {
      switch (n) {
        case x:
          if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
            return !1;
          ((e = e.buffer), (t = t.buffer));
        case b:
          return !(e.byteLength != t.byteLength || !w(new i(e), new i(t)));
        case d:
        case f:
        case h:
          return a(+e, +t);
        case p:
          return e.name == t.name && e.message == t.message;
        case g:
        case v:
          return e == t + ``;
        case m:
          var E = s;
        case _:
          var D = r & l;
          if (((E ||= c), e.size != t.size && !D)) return !1;
          var O = T.get(e);
          if (O) return O == t;
          ((r |= u), T.set(e, t));
          var k = o(E(e), E(t), r, S, w, T);
          return (T.delete(e), k);
        case y:
          if (C) return C.call(e) == C.call(t);
      }
      return !1;
    }
    t.exports = w;
  }),
  ue = e.t((e, t) => {
    function n(e, t) {
      for (var n = -1, r = t.length, i = e.length; ++n < r; ) e[i + n] = t[n];
      return e;
    }
    t.exports = n;
  }),
  R = e.t((e, t) => {
    t.exports = Array.isArray;
  }),
  de = e.t((e, t) => {
    var n = ue(),
      r = R();
    function i(e, t, i) {
      var a = t(e);
      return r(e) ? a : n(a, i(e));
    }
    t.exports = i;
  }),
  fe = e.t((e, t) => {
    function n(e, t) {
      for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r; ) {
        var o = e[n];
        t(o, n, e) && (a[i++] = o);
      }
      return a;
    }
    t.exports = n;
  }),
  pe = e.t((e, t) => {
    function n() {
      return [];
    }
    t.exports = n;
  }),
  me = e.t((e, t) => {
    var n = fe(),
      r = pe(),
      i = Object.prototype.propertyIsEnumerable,
      a = Object.getOwnPropertySymbols;
    t.exports = a
      ? function (e) {
          return e == null
            ? []
            : ((e = Object(e)),
              n(a(e), function (t) {
                return i.call(e, t);
              }));
        }
      : r;
  }),
  he = e.t((e, t) => {
    function n(e, t) {
      for (var n = -1, r = Array(e); ++n < e; ) r[n] = t(n);
      return r;
    }
    t.exports = n;
  }),
  ge = e.t((e, t) => {
    var r = n.l(),
      i = n.o(),
      a = `[object Arguments]`;
    function o(e) {
      return i(e) && r(e) == a;
    }
    t.exports = o;
  }),
  z = e.t((e, t) => {
    var r = ge(),
      i = n.o(),
      a = Object.prototype,
      o = a.hasOwnProperty,
      s = a.propertyIsEnumerable;
    t.exports = r(
      (function () {
        return arguments;
      })(),
    )
      ? r
      : function (e) {
          return i(e) && o.call(e, `callee`) && !s.call(e, `callee`);
        };
  }),
  B = e.t((e, t) => {
    function n() {
      return !1;
    }
    t.exports = n;
  }),
  _e = e.t((e, t) => {
    var r = n.d(),
      i = B(),
      a = typeof e == `object` && e && !e.nodeType && e,
      o = a && typeof t == `object` && t && !t.nodeType && t,
      s = o && o.exports === a ? r.Buffer : void 0;
    t.exports = (s ? s.isBuffer : void 0) || i;
  }),
  ve = e.t((e, t) => {
    var r = n.l(),
      i = n.i(),
      a = n.o(),
      o = `[object Arguments]`,
      s = `[object Array]`,
      c = `[object Boolean]`,
      l = `[object Date]`,
      u = `[object Error]`,
      d = `[object Function]`,
      f = `[object Map]`,
      p = `[object Number]`,
      m = `[object Object]`,
      h = `[object RegExp]`,
      g = `[object Set]`,
      _ = `[object String]`,
      v = `[object WeakMap]`,
      y = `[object ArrayBuffer]`,
      b = `[object DataView]`,
      x = `[object Float32Array]`,
      S = `[object Float64Array]`,
      C = `[object Int8Array]`,
      w = `[object Int16Array]`,
      T = `[object Int32Array]`,
      E = `[object Uint8Array]`,
      D = `[object Uint8ClampedArray]`,
      O = `[object Uint16Array]`,
      k = `[object Uint32Array]`,
      A = {};
    ((A[x] = A[S] = A[C] = A[w] = A[T] = A[E] = A[D] = A[O] = A[k] = !0),
      (A[o] =
        A[s] =
        A[y] =
        A[c] =
        A[b] =
        A[l] =
        A[u] =
        A[d] =
        A[f] =
        A[p] =
        A[m] =
        A[h] =
        A[g] =
        A[_] =
        A[v] =
          !1));
    function j(e) {
      return a(e) && i(e.length) && !!A[r(e)];
    }
    t.exports = j;
  }),
  ye = e.t((e, t) => {
    function n(e) {
      return function (t) {
        return e(t);
      };
    }
    t.exports = n;
  }),
  be = e.t((e, t) => {
    var r = n.f(),
      i = typeof e == `object` && e && !e.nodeType && e,
      a = i && typeof t == `object` && t && !t.nodeType && t,
      o = a && a.exports === i && r.process;
    t.exports = (function () {
      try {
        return (
          (a && a.require && a.require(`util`).types) ||
          (o && o.binding && o.binding(`util`))
        );
      } catch {}
    })();
  }),
  xe = e.t((e, t) => {
    var n = ve(),
      r = ye(),
      i = be(),
      a = i && i.isTypedArray;
    t.exports = a ? r(a) : n;
  }),
  Se = e.t((e, t) => {
    var r = he(),
      i = z(),
      a = R(),
      o = _e(),
      s = n.a(),
      c = xe(),
      l = Object.prototype.hasOwnProperty;
    function u(e, t) {
      var n = a(e),
        u = !n && i(e),
        d = !n && !u && o(e),
        f = !n && !u && !d && c(e),
        p = n || u || d || f,
        m = p ? r(e.length, String) : [],
        h = m.length;
      for (var g in e)
        (t || l.call(e, g)) &&
          !(
            p &&
            (g == `length` ||
              (d && (g == `offset` || g == `parent`)) ||
              (f &&
                (g == `buffer` || g == `byteLength` || g == `byteOffset`)) ||
              s(g, h))
          ) &&
          m.push(g);
      return m;
    }
    t.exports = u;
  }),
  Ce = e.t((e, t) => {
    var n = Object.prototype;
    function r(e) {
      var t = e && e.constructor;
      return e === ((typeof t == `function` && t.prototype) || n);
    }
    t.exports = r;
  }),
  we = e.t((e, t) => {
    function n(e, t) {
      return function (n) {
        return e(t(n));
      };
    }
    t.exports = n;
  }),
  Te = e.t((e, t) => {
    t.exports = we()(Object.keys, Object);
  }),
  Ee = e.t((e, t) => {
    var n = Ce(),
      r = Te(),
      i = Object.prototype.hasOwnProperty;
    function a(e) {
      if (!n(e)) return r(e);
      var t = [];
      for (var a in Object(e)) i.call(e, a) && a != `constructor` && t.push(a);
      return t;
    }
    t.exports = a;
  }),
  De = e.t((e, t) => {
    var r = Se(),
      i = Ee(),
      a = n.r();
    function o(e) {
      return a(e) ? r(e) : i(e);
    }
    t.exports = o;
  }),
  Oe = e.t((e, t) => {
    var n = de(),
      r = me(),
      i = De();
    function a(e) {
      return n(e, i, r);
    }
    t.exports = a;
  }),
  ke = e.t((e, t) => {
    var n = Oe(),
      r = 1,
      i = Object.prototype.hasOwnProperty;
    function a(e, t, a, o, s, c) {
      var l = a & r,
        u = n(e),
        d = u.length;
      if (d != n(t).length && !l) return !1;
      for (var f = d; f--; ) {
        var p = u[f];
        if (!(l ? p in t : i.call(t, p))) return !1;
      }
      var m = c.get(e),
        h = c.get(t);
      if (m && h) return m == t && h == e;
      var g = !0;
      (c.set(e, t), c.set(t, e));
      for (var _ = l; ++f < d; ) {
        p = u[f];
        var v = e[p],
          y = t[p];
        if (o) var b = l ? o(y, v, p, t, e, c) : o(v, y, p, e, t, c);
        if (!(b === void 0 ? v === y || s(v, y, a, o, c) : b)) {
          g = !1;
          break;
        }
        _ ||= p == `constructor`;
      }
      if (g && !_) {
        var x = e.constructor,
          S = t.constructor;
        x != S &&
          `constructor` in e &&
          `constructor` in t &&
          !(
            typeof x == `function` &&
            x instanceof x &&
            typeof S == `function` &&
            S instanceof S
          ) &&
          (g = !1);
      }
      return (c.delete(e), c.delete(t), g);
    }
    t.exports = a;
  }),
  Ae = e.t((e, t) => {
    t.exports = y()(n.d(), `DataView`);
  }),
  je = e.t((e, t) => {
    t.exports = y()(n.d(), `Promise`);
  }),
  Me = e.t((e, t) => {
    t.exports = y()(n.d(), `Set`);
  }),
  Ne = e.t((e, t) => {
    t.exports = y()(n.d(), `WeakMap`);
  }),
  Pe = e.t((e, t) => {
    var r = Ae(),
      i = b(),
      a = je(),
      o = Me(),
      s = Ne(),
      c = n.l(),
      l = g(),
      u = `[object Map]`,
      d = `[object Object]`,
      f = `[object Promise]`,
      p = `[object Set]`,
      m = `[object WeakMap]`,
      h = `[object DataView]`,
      _ = l(r),
      v = l(i),
      y = l(a),
      x = l(o),
      S = l(s),
      C = c;
    (((r && C(new r(new ArrayBuffer(1))) != h) ||
      (i && C(new i()) != u) ||
      (a && C(a.resolve()) != f) ||
      (o && C(new o()) != p) ||
      (s && C(new s()) != m)) &&
      (C = function (e) {
        var t = c(e),
          n = t == d ? e.constructor : void 0,
          r = n ? l(n) : ``;
        if (r)
          switch (r) {
            case _:
              return h;
            case v:
              return u;
            case y:
              return f;
            case x:
              return p;
            case S:
              return m;
          }
        return t;
      }),
      (t.exports = C));
  }),
  Fe = e.t((e, t) => {
    var n = ne(),
      r = L(),
      i = le(),
      a = ke(),
      o = Pe(),
      s = R(),
      c = _e(),
      l = xe(),
      u = 1,
      d = `[object Arguments]`,
      f = `[object Array]`,
      p = `[object Object]`,
      m = Object.prototype.hasOwnProperty;
    function h(e, t, h, g, _, v) {
      var y = s(e),
        b = s(t),
        x = y ? f : o(e),
        S = b ? f : o(t);
      ((x = x == d ? p : x), (S = S == d ? p : S));
      var C = x == p,
        w = S == p,
        T = x == S;
      if (T && c(e)) {
        if (!c(t)) return !1;
        ((y = !0), (C = !1));
      }
      if (T && !C)
        return (
          (v ||= new n()),
          y || l(e) ? r(e, t, h, g, _, v) : i(e, t, x, h, g, _, v)
        );
      if (!(h & u)) {
        var E = C && m.call(e, `__wrapped__`),
          D = w && m.call(t, `__wrapped__`);
        if (E || D) {
          var O = E ? e.value() : e,
            k = D ? t.value() : t;
          return ((v ||= new n()), _(O, k, h, g, v));
        }
      }
      return T ? ((v ||= new n()), a(e, t, h, g, _, v)) : !1;
    }
    t.exports = h;
  }),
  Ie = e.t((e, t) => {
    var r = Fe(),
      i = n.o();
    function a(e, t, n, o, s) {
      return e === t
        ? !0
        : e == null || t == null || (!i(e) && !i(t))
          ? e !== e && t !== t
          : r(e, t, n, o, a, s);
    }
    t.exports = a;
  }),
  Le = e.t((e, t) => {
    var n = Ie();
    function r(e, t) {
      return n(e, t);
    }
    t.exports = r;
  }),
  Re = e.t((e, t) => {
    var n = y();
    t.exports = (function () {
      try {
        var e = n(Object, `defineProperty`);
        return (e({}, ``, {}), e);
      } catch {}
    })();
  }),
  ze = e.t((e, t) => {
    var n = Re();
    function r(e, t, r) {
      t == `__proto__` && n
        ? n(e, t, { configurable: !0, enumerable: !0, value: r, writable: !0 })
        : (e[t] = r);
    }
    t.exports = r;
  }),
  Be = e.t((e, t) => {
    var r = ze(),
      i = n.p(),
      a = Object.prototype.hasOwnProperty;
    function o(e, t, n) {
      var o = e[t];
      (!(a.call(e, t) && i(o, n)) || (n === void 0 && !(t in e))) && r(e, t, n);
    }
    t.exports = o;
  }),
  Ve = e.t((e, t) => {
    var r = R(),
      i = n.n(),
      a = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      o = /^\w*$/;
    function s(e, t) {
      if (r(e)) return !1;
      var n = typeof e;
      return n == `number` ||
        n == `symbol` ||
        n == `boolean` ||
        e == null ||
        i(e)
        ? !0
        : o.test(e) || !a.test(e) || (t != null && e in Object(t));
    }
    t.exports = s;
  }),
  He = e.t((e, t) => {
    var n = N(),
      r = `Expected a function`;
    function i(e, t) {
      if (typeof e != `function` || (t != null && typeof t != `function`))
        throw TypeError(r);
      var a = function () {
        var n = arguments,
          r = t ? t.apply(this, n) : n[0],
          i = a.cache;
        if (i.has(r)) return i.get(r);
        var o = e.apply(this, n);
        return ((a.cache = i.set(r, o) || i), o);
      };
      return ((a.cache = new (i.Cache || n)()), a);
    }
    ((i.Cache = n), (t.exports = i));
  }),
  Ue = e.t((e, t) => {
    var n = He(),
      r = 500;
    function i(e) {
      var t = n(e, function (e) {
          return (i.size === r && i.clear(), e);
        }),
        i = t.cache;
      return t;
    }
    t.exports = i;
  }),
  We = e.t((e, t) => {
    var n = Ue(),
      r =
        /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      i = /\\(\\)?/g;
    t.exports = n(function (e) {
      var t = [];
      return (
        e.charCodeAt(0) === 46 && t.push(``),
        e.replace(r, function (e, n, r, a) {
          t.push(r ? a.replace(i, `$1`) : n || e);
        }),
        t
      );
    });
  }),
  Ge = e.t((e, t) => {
    function n(e, t) {
      for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r; )
        i[n] = t(e[n], n, e);
      return i;
    }
    t.exports = n;
  }),
  Ke = e.t((e, t) => {
    var r = n.u(),
      i = Ge(),
      a = R(),
      o = n.n(),
      s = 1 / 0,
      c = r ? r.prototype : void 0,
      l = c ? c.toString : void 0;
    function u(e) {
      if (typeof e == `string`) return e;
      if (a(e)) return i(e, u) + ``;
      if (o(e)) return l ? l.call(e) : ``;
      var t = e + ``;
      return t == `0` && 1 / e == -s ? `-0` : t;
    }
    t.exports = u;
  }),
  qe = e.t((e, t) => {
    var n = Ke();
    function r(e) {
      return e == null ? `` : n(e);
    }
    t.exports = r;
  }),
  Je = e.t((e, t) => {
    var n = R(),
      r = Ve(),
      i = We(),
      a = qe();
    function o(e, t) {
      return n(e) ? e : r(e, t) ? [e] : i(a(e));
    }
    t.exports = o;
  }),
  Ye = e.t((e, t) => {
    var r = n.n(),
      i = 1 / 0;
    function a(e) {
      if (typeof e == `string` || r(e)) return e;
      var t = e + ``;
      return t == `0` && 1 / e == -i ? `-0` : t;
    }
    t.exports = a;
  }),
  Xe = e.t((e, t) => {
    function n(e) {
      var t = e == null ? 0 : e.length;
      return t ? e[t - 1] : void 0;
    }
    t.exports = n;
  }),
  Ze = e.t((e, t) => {
    var n = Je(),
      r = Ye();
    function i(e, t) {
      t = n(t, e);
      for (var i = 0, a = t.length; e != null && i < a; ) e = e[r(t[i++])];
      return i && i == a ? e : void 0;
    }
    t.exports = i;
  }),
  Qe = e.t((e, t) => {
    var r = Ze(),
      i = n.t();
    function a(e, t) {
      return t.length < 2 ? e : r(e, i(t, 0, -1));
    }
    t.exports = a;
  }),
  $e = e.t((e, t) => {
    var n = Je(),
      r = Xe(),
      i = Qe(),
      a = Ye(),
      o = Object.prototype.hasOwnProperty;
    function s(e, t) {
      t = n(t, e);
      var s = -1,
        c = t.length;
      if (!c) return !0;
      for (; ++s < c; ) {
        var l = a(t[s]);
        if (
          (l === `__proto__` && !o.call(e, `__proto__`)) ||
          ((l === `constructor` || l === `prototype`) && s < c - 1)
        )
          return !1;
      }
      var u = i(e, t);
      return u == null || delete u[a(r(t))];
    }
    t.exports = s;
  }),
  et = e.t((e, t) => {
    var r = n.d(),
      i = typeof e == `object` && e && !e.nodeType && e,
      a = i && typeof t == `object` && t && !t.nodeType && t,
      o = a && a.exports === i ? r.Buffer : void 0,
      s = o ? o.allocUnsafe : void 0;
    function c(e, t) {
      if (t) return e.slice();
      var n = e.length,
        r = s ? s(n) : new e.constructor(n);
      return (e.copy(r), r);
    }
    t.exports = c;
  }),
  tt = e.t((e, t) => {
    var n = oe();
    function r(e) {
      var t = new e.constructor(e.byteLength);
      return (new n(t).set(new n(e)), t);
    }
    t.exports = r;
  }),
  nt = e.t((e, t) => {
    var n = tt();
    function r(e, t) {
      var r = t ? n(e.buffer) : e.buffer;
      return new e.constructor(r, e.byteOffset, e.length);
    }
    t.exports = r;
  }),
  rt = e.t((e, t) => {
    function n(e, t) {
      var n = -1,
        r = e.length;
      for (t ||= Array(r); ++n < r; ) t[n] = e[n];
      return t;
    }
    t.exports = n;
  }),
  it = e.t((e, t) => {
    var r = n.c(),
      i = Object.create;
    t.exports = (function () {
      function e() {}
      return function (t) {
        if (!r(t)) return {};
        if (i) return i(t);
        e.prototype = t;
        var n = new e();
        return ((e.prototype = void 0), n);
      };
    })();
  }),
  at = e.t((e, t) => {
    t.exports = we()(Object.getPrototypeOf, Object);
  }),
  ot = e.t((e, t) => {
    var n = it(),
      r = at(),
      i = Ce();
    function a(e) {
      return typeof e.constructor == `function` && !i(e) ? n(r(e)) : {};
    }
    t.exports = a;
  }),
  st = e.t((e, t) => {
    var r = n.l(),
      i = at(),
      a = n.o(),
      o = `[object Object]`,
      s = Function.prototype,
      c = Object.prototype,
      l = s.toString,
      u = c.hasOwnProperty,
      d = l.call(Object);
    function f(e) {
      if (!a(e) || r(e) != o) return !1;
      var t = i(e);
      if (t === null) return !0;
      var n = u.call(t, `constructor`) && t.constructor;
      return typeof n == `function` && n instanceof n && l.call(n) == d;
    }
    t.exports = f;
  }),
  V = e.t((e, t) => {
    var n = Be(),
      r = ze();
    function i(e, t, i, a) {
      var o = !i;
      i ||= {};
      for (var s = -1, c = t.length; ++s < c; ) {
        var l = t[s],
          u = a ? a(i[l], e[l], l, i, e) : void 0;
        (u === void 0 && (u = e[l]), o ? r(i, l, u) : n(i, l, u));
      }
      return i;
    }
    t.exports = i;
  }),
  ct = e.t((e, t) => {
    function n(e) {
      var t = [];
      if (e != null) for (var n in Object(e)) t.push(n);
      return t;
    }
    t.exports = n;
  }),
  lt = e.t((e, t) => {
    var r = n.c(),
      i = Ce(),
      a = ct(),
      o = Object.prototype.hasOwnProperty;
    function s(e) {
      if (!r(e)) return a(e);
      var t = i(e),
        n = [];
      for (var s in e)
        (s != `constructor` || (!t && o.call(e, s))) && n.push(s);
      return n;
    }
    t.exports = s;
  }),
  ut = e.t((e, t) => {
    var r = Se(),
      i = lt(),
      a = n.r();
    function o(e) {
      return a(e) ? r(e, !0) : i(e);
    }
    t.exports = o;
  }),
  dt = e.t((e, t) => {
    function n(e) {
      return e;
    }
    t.exports = n;
  }),
  ft = e.t((e, t) => {
    function n(e, t, n) {
      switch (n.length) {
        case 0:
          return e.call(t);
        case 1:
          return e.call(t, n[0]);
        case 2:
          return e.call(t, n[0], n[1]);
        case 3:
          return e.call(t, n[0], n[1], n[2]);
      }
      return e.apply(t, n);
    }
    t.exports = n;
  }),
  pt = e.t((e, t) => {
    var n = ft(),
      r = Math.max;
    function i(e, t, i) {
      return (
        (t = r(t === void 0 ? e.length - 1 : t, 0)),
        function () {
          for (
            var a = arguments, o = -1, s = r(a.length - t, 0), c = Array(s);
            ++o < s;

          )
            c[o] = a[t + o];
          o = -1;
          for (var l = Array(t + 1); ++o < t; ) l[o] = a[o];
          return ((l[t] = i(c)), n(e, this, l));
        }
      );
    }
    t.exports = i;
  }),
  mt = e.t((e, t) => {
    function n(e) {
      return function () {
        return e;
      };
    }
    t.exports = n;
  }),
  ht = e.t((e, t) => {
    var n = mt(),
      r = Re(),
      i = dt();
    t.exports = r
      ? function (e, t) {
          return r(e, `toString`, {
            configurable: !0,
            enumerable: !1,
            value: n(t),
            writable: !0,
          });
        }
      : i;
  }),
  gt = e.t((e, t) => {
    var n = Date.now;
    function r(e) {
      var t = 0,
        r = 0;
      return function () {
        var i = n(),
          a = 16 - (i - r);
        if (((r = i), a > 0)) {
          if (++t >= 800) return arguments[0];
        } else t = 0;
        return e.apply(void 0, arguments);
      };
    }
    t.exports = r;
  }),
  _t = e.t((e, t) => {
    var n = ht();
    t.exports = gt()(n);
  }),
  vt = `io.modelcontextprotocol/related-task`,
  H = t.v(
    (e) => e !== null && (typeof e == `object` || typeof e == `function`),
  ),
  yt = t.I([t.N(), t.D().int()]),
  bt = t.N();
t.T({ ttl: t.D().optional(), pollInterval: t.D().optional() });
var xt = t.O({ ttl: t.D().optional() }),
  St = t.O({ taskId: t.N() }),
  Ct = t.T({ progressToken: yt.optional(), [vt]: St.optional() }),
  U = t.O({ _meta: Ct.optional() }),
  wt = U.extend({ task: xt.optional() }),
  W = t.O({ method: t.N(), params: U.loose().optional() }),
  G = t.O({ _meta: Ct.optional() }),
  K = t.O({ method: t.N(), params: G.loose().optional() }),
  q = t.T({ _meta: Ct.optional() }),
  Tt = t.I([t.N(), t.D().int()]),
  Et = t.O({ jsonrpc: t.w(`2.0`), id: Tt, ...W.shape }).strict(),
  Dt = t.O({ jsonrpc: t.w(`2.0`), ...K.shape }).strict(),
  Ot = t.O({ jsonrpc: t.w(`2.0`), id: Tt, result: q }).strict(),
  kt;
(function (e) {
  ((e[(e.ConnectionClosed = -32e3)] = `ConnectionClosed`),
    (e[(e.RequestTimeout = -32001)] = `RequestTimeout`),
    (e[(e.ParseError = -32700)] = `ParseError`),
    (e[(e.InvalidRequest = -32600)] = `InvalidRequest`),
    (e[(e.MethodNotFound = -32601)] = `MethodNotFound`),
    (e[(e.InvalidParams = -32602)] = `InvalidParams`),
    (e[(e.InternalError = -32603)] = `InternalError`),
    (e[(e.UrlElicitationRequired = -32042)] = `UrlElicitationRequired`));
})((kt ||= {}));
var At = t
  .O({
    jsonrpc: t.w(`2.0`),
    id: Tt.optional(),
    error: t.O({ code: t.D().int(), message: t.N(), data: t.L().optional() }),
  })
  .strict();
(t.I([Et, Dt, Ot, At]), t.I([Ot, At]));
var jt = q.strict(),
  Mt = G.extend({ requestId: Tt.optional(), reason: t.N().optional() }),
  Nt = K.extend({ method: t.w(`notifications/cancelled`), params: Mt }),
  Pt = t.O({
    src: t.N(),
    mimeType: t.N().optional(),
    sizes: t.h(t.N()).optional(),
    theme: t.d([`light`, `dark`]).optional(),
  }),
  J = t.O({ icons: t.h(Pt).optional() }),
  Y = t.O({ name: t.N(), title: t.N().optional() }),
  Ft = Y.extend({
    ...Y.shape,
    ...J.shape,
    version: t.N(),
    websiteUrl: t.N().optional(),
    description: t.N().optional(),
  }),
  It = t.b(t.O({ applyDefaults: t._().optional() }), t.j(t.N(), t.L())),
  Lt = t.A(
    (e) =>
      e &&
      typeof e == `object` &&
      !Array.isArray(e) &&
      Object.keys(e).length === 0
        ? { form: {} }
        : e,
    t.b(
      t.O({ form: It.optional(), url: H.optional() }),
      t.j(t.N(), t.L()).optional(),
    ),
  ),
  Rt = t.T({
    list: H.optional(),
    cancel: H.optional(),
    requests: t
      .T({
        sampling: t.T({ createMessage: H.optional() }).optional(),
        elicitation: t.T({ create: H.optional() }).optional(),
      })
      .optional(),
  }),
  zt = t.T({
    list: H.optional(),
    cancel: H.optional(),
    requests: t.T({ tools: t.T({ call: H.optional() }).optional() }).optional(),
  }),
  Bt = t.O({
    experimental: t.j(t.N(), H).optional(),
    sampling: t.O({ context: H.optional(), tools: H.optional() }).optional(),
    elicitation: Lt.optional(),
    roots: t.O({ listChanged: t._().optional() }).optional(),
    tasks: Rt.optional(),
    extensions: t.j(t.N(), H).optional(),
  }),
  Vt = U.extend({ protocolVersion: t.N(), capabilities: Bt, clientInfo: Ft }),
  Ht = W.extend({ method: t.w(`initialize`), params: Vt }),
  Ut = t.O({
    experimental: t.j(t.N(), H).optional(),
    logging: H.optional(),
    completions: H.optional(),
    prompts: t.O({ listChanged: t._().optional() }).optional(),
    resources: t
      .O({ subscribe: t._().optional(), listChanged: t._().optional() })
      .optional(),
    tools: t.O({ listChanged: t._().optional() }).optional(),
    tasks: zt.optional(),
    extensions: t.j(t.N(), H).optional(),
  }),
  Wt = q.extend({
    protocolVersion: t.N(),
    capabilities: Ut,
    serverInfo: Ft,
    instructions: t.N().optional(),
  }),
  Gt = K.extend({
    method: t.w(`notifications/initialized`),
    params: G.optional(),
  }),
  Kt = W.extend({ method: t.w(`ping`), params: U.optional() }),
  qt = t.O({ progress: t.D(), total: t.k(t.D()), message: t.k(t.N()) }),
  Jt = t.O({ ...G.shape, ...qt.shape, progressToken: yt }),
  Yt = K.extend({ method: t.w(`notifications/progress`), params: Jt }),
  Xt = U.extend({ cursor: bt.optional() }),
  X = W.extend({ params: Xt.optional() }),
  Z = q.extend({ nextCursor: bt.optional() }),
  Zt = t.d([`working`, `input_required`, `completed`, `failed`, `cancelled`]),
  Q = t.O({
    taskId: t.N(),
    status: Zt,
    ttl: t.I([t.D(), t.p()]),
    createdAt: t.N(),
    lastUpdatedAt: t.N(),
    pollInterval: t.k(t.D()),
    statusMessage: t.k(t.N()),
  }),
  Qt = q.extend({ task: Q }),
  $t = G.merge(Q),
  en = K.extend({ method: t.w(`notifications/tasks/status`), params: $t }),
  tn = W.extend({
    method: t.w(`tasks/get`),
    params: U.extend({ taskId: t.N() }),
  }),
  nn = q.merge(Q),
  rn = W.extend({
    method: t.w(`tasks/result`),
    params: U.extend({ taskId: t.N() }),
  });
q.loose();
var an = X.extend({ method: t.w(`tasks/list`) }),
  on = Z.extend({ tasks: t.h(Q) }),
  sn = W.extend({
    method: t.w(`tasks/cancel`),
    params: U.extend({ taskId: t.N() }),
  });
q.merge(Q);
var cn = t.O({
    uri: t.N(),
    mimeType: t.k(t.N()),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  ln = cn.extend({ text: t.N() }),
  un = t.N().refine(
    (e) => {
      try {
        return (atob(e), !0);
      } catch {
        return !1;
      }
    },
    { message: `Invalid Base64 string` },
  ),
  dn = cn.extend({ blob: un }),
  fn = t.d([`user`, `assistant`]),
  $ = t.O({
    audience: t.h(fn).optional(),
    priority: t.D().min(0).max(1).optional(),
    lastModified: t.H({ offset: !0 }).optional(),
  }),
  pn = t.O({
    ...Y.shape,
    ...J.shape,
    uri: t.N(),
    description: t.k(t.N()),
    mimeType: t.k(t.N()),
    size: t.k(t.D()),
    annotations: $.optional(),
    _meta: t.k(t.T({})),
  }),
  mn = t.O({
    ...Y.shape,
    ...J.shape,
    uriTemplate: t.N(),
    description: t.k(t.N()),
    mimeType: t.k(t.N()),
    annotations: $.optional(),
    _meta: t.k(t.T({})),
  }),
  hn = X.extend({ method: t.w(`resources/list`) }),
  gn = Z.extend({ resources: t.h(pn) }),
  _n = X.extend({ method: t.w(`resources/templates/list`) }),
  vn = Z.extend({ resourceTemplates: t.h(mn) }),
  yn = U.extend({ uri: t.N() }),
  bn = yn,
  xn = W.extend({ method: t.w(`resources/read`), params: bn }),
  Sn = q.extend({ contents: t.h(t.I([ln, dn])) }),
  Cn = K.extend({
    method: t.w(`notifications/resources/list_changed`),
    params: G.optional(),
  }),
  wn = yn,
  Tn = W.extend({ method: t.w(`resources/subscribe`), params: wn }),
  En = yn,
  Dn = W.extend({ method: t.w(`resources/unsubscribe`), params: En }),
  On = G.extend({ uri: t.N() }),
  kn = K.extend({ method: t.w(`notifications/resources/updated`), params: On }),
  An = t.O({ name: t.N(), description: t.k(t.N()), required: t.k(t._()) }),
  jn = t.O({
    ...Y.shape,
    ...J.shape,
    description: t.k(t.N()),
    arguments: t.k(t.h(An)),
    _meta: t.k(t.T({})),
  }),
  Mn = X.extend({ method: t.w(`prompts/list`) }),
  Nn = Z.extend({ prompts: t.h(jn) }),
  Pn = U.extend({ name: t.N(), arguments: t.j(t.N(), t.N()).optional() }),
  Fn = W.extend({ method: t.w(`prompts/get`), params: Pn }),
  In = t.O({
    type: t.w(`text`),
    text: t.N(),
    annotations: $.optional(),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  Ln = t.O({
    type: t.w(`image`),
    data: un,
    mimeType: t.N(),
    annotations: $.optional(),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  Rn = t.O({
    type: t.w(`audio`),
    data: un,
    mimeType: t.N(),
    annotations: $.optional(),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  zn = t.O({
    type: t.w(`tool_use`),
    name: t.N(),
    id: t.N(),
    input: t.j(t.N(), t.L()),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  Bn = t.O({
    type: t.w(`resource`),
    resource: t.I([ln, dn]),
    annotations: $.optional(),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  Vn = pn.extend({ type: t.w(`resource_link`) }),
  Hn = t.I([In, Ln, Rn, Vn, Bn]),
  Un = t.O({ role: fn, content: Hn }),
  Wn = q.extend({ description: t.N().optional(), messages: t.h(Un) }),
  Gn = K.extend({
    method: t.w(`notifications/prompts/list_changed`),
    params: G.optional(),
  }),
  Kn = t.O({
    title: t.N().optional(),
    readOnlyHint: t._().optional(),
    destructiveHint: t._().optional(),
    idempotentHint: t._().optional(),
    openWorldHint: t._().optional(),
  }),
  qn = t.O({
    taskSupport: t.d([`required`, `optional`, `forbidden`]).optional(),
  }),
  Jn = t.O({
    ...Y.shape,
    ...J.shape,
    description: t.N().optional(),
    inputSchema: t
      .O({
        type: t.w(`object`),
        properties: t.j(t.N(), H).optional(),
        required: t.h(t.N()).optional(),
      })
      .catchall(t.L()),
    outputSchema: t
      .O({
        type: t.w(`object`),
        properties: t.j(t.N(), H).optional(),
        required: t.h(t.N()).optional(),
      })
      .catchall(t.L())
      .optional(),
    annotations: Kn.optional(),
    execution: qn.optional(),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  Yn = X.extend({ method: t.w(`tools/list`) }),
  Xn = Z.extend({ tools: t.h(Jn) }),
  Zn = q.extend({
    content: t.h(Hn).default([]),
    structuredContent: t.j(t.N(), t.L()).optional(),
    isError: t._().optional(),
  });
Zn.or(q.extend({ toolResult: t.L() }));
var Qn = wt.extend({ name: t.N(), arguments: t.j(t.N(), t.L()).optional() }),
  $n = W.extend({ method: t.w(`tools/call`), params: Qn }),
  er = K.extend({
    method: t.w(`notifications/tools/list_changed`),
    params: G.optional(),
  });
t.O({
  autoRefresh: t._().default(!0),
  debounceMs: t.D().int().nonnegative().default(300),
});
var tr = t.d([
    `debug`,
    `info`,
    `notice`,
    `warning`,
    `error`,
    `critical`,
    `alert`,
    `emergency`,
  ]),
  nr = U.extend({ level: tr }),
  rr = W.extend({ method: t.w(`logging/setLevel`), params: nr }),
  ir = G.extend({ level: tr, logger: t.N().optional(), data: t.L() }),
  ar = K.extend({ method: t.w(`notifications/message`), params: ir }),
  or = t.O({ name: t.N().optional() }),
  sr = t.O({
    hints: t.h(or).optional(),
    costPriority: t.D().min(0).max(1).optional(),
    speedPriority: t.D().min(0).max(1).optional(),
    intelligencePriority: t.D().min(0).max(1).optional(),
  }),
  cr = t.O({ mode: t.d([`auto`, `required`, `none`]).optional() }),
  lr = t.O({
    type: t.w(`tool_result`),
    toolUseId: t
      .N()
      .describe(`The unique identifier for the corresponding tool call.`),
    content: t.h(Hn).default([]),
    structuredContent: t.O({}).loose().optional(),
    isError: t._().optional(),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  ur = t.y(`type`, [In, Ln, Rn]),
  dr = t.y(`type`, [In, Ln, Rn, zn, lr]),
  fr = t.O({
    role: fn,
    content: t.I([dr, t.h(dr)]),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  pr = wt.extend({
    messages: t.h(fr),
    modelPreferences: sr.optional(),
    systemPrompt: t.N().optional(),
    includeContext: t.d([`none`, `thisServer`, `allServers`]).optional(),
    temperature: t.D().optional(),
    maxTokens: t.D().int(),
    stopSequences: t.h(t.N()).optional(),
    metadata: H.optional(),
    tools: t.h(Jn).optional(),
    toolChoice: cr.optional(),
  }),
  mr = W.extend({ method: t.w(`sampling/createMessage`), params: pr }),
  hr = q.extend({
    model: t.N(),
    stopReason: t.k(t.d([`endTurn`, `stopSequence`, `maxTokens`]).or(t.N())),
    role: fn,
    content: ur,
  }),
  gr = q.extend({
    model: t.N(),
    stopReason: t.k(
      t.d([`endTurn`, `stopSequence`, `maxTokens`, `toolUse`]).or(t.N()),
    ),
    role: fn,
    content: t.I([dr, t.h(dr)]),
  }),
  _r = t.O({
    type: t.w(`boolean`),
    title: t.N().optional(),
    description: t.N().optional(),
    default: t._().optional(),
  }),
  vr = t.O({
    type: t.w(`string`),
    title: t.N().optional(),
    description: t.N().optional(),
    minLength: t.D().optional(),
    maxLength: t.D().optional(),
    format: t.d([`email`, `uri`, `date`, `date-time`]).optional(),
    default: t.N().optional(),
  }),
  yr = t.O({
    type: t.d([`number`, `integer`]),
    title: t.N().optional(),
    description: t.N().optional(),
    minimum: t.D().optional(),
    maximum: t.D().optional(),
    default: t.D().optional(),
  }),
  br = t.O({
    type: t.w(`string`),
    title: t.N().optional(),
    description: t.N().optional(),
    enum: t.h(t.N()),
    default: t.N().optional(),
  }),
  xr = t.O({
    type: t.w(`string`),
    title: t.N().optional(),
    description: t.N().optional(),
    oneOf: t.h(t.O({ const: t.N(), title: t.N() })),
    default: t.N().optional(),
  }),
  Sr = t.O({
    type: t.w(`string`),
    title: t.N().optional(),
    description: t.N().optional(),
    enum: t.h(t.N()),
    enumNames: t.h(t.N()).optional(),
    default: t.N().optional(),
  }),
  Cr = t.I([br, xr]),
  wr = t.O({
    type: t.w(`array`),
    title: t.N().optional(),
    description: t.N().optional(),
    minItems: t.D().optional(),
    maxItems: t.D().optional(),
    items: t.O({ type: t.w(`string`), enum: t.h(t.N()) }),
    default: t.h(t.N()).optional(),
  }),
  Tr = t.O({
    type: t.w(`array`),
    title: t.N().optional(),
    description: t.N().optional(),
    minItems: t.D().optional(),
    maxItems: t.D().optional(),
    items: t.O({ anyOf: t.h(t.O({ const: t.N(), title: t.N() })) }),
    default: t.h(t.N()).optional(),
  }),
  Er = t.I([wr, Tr]),
  Dr = t.I([Sr, Cr, Er]),
  Or = t.I([Dr, _r, vr, yr]),
  kr = wt.extend({
    mode: t.w(`form`).optional(),
    message: t.N(),
    requestedSchema: t.O({
      type: t.w(`object`),
      properties: t.j(t.N(), Or),
      required: t.h(t.N()).optional(),
    }),
  }),
  Ar = wt.extend({
    mode: t.w(`url`),
    message: t.N(),
    elicitationId: t.N(),
    url: t.N().url(),
  }),
  jr = t.I([kr, Ar]),
  Mr = W.extend({ method: t.w(`elicitation/create`), params: jr }),
  Nr = G.extend({ elicitationId: t.N() }),
  Pr = K.extend({
    method: t.w(`notifications/elicitation/complete`),
    params: Nr,
  }),
  Fr = q.extend({
    action: t.d([`accept`, `decline`, `cancel`]),
    content: t.A(
      (e) => (e === null ? void 0 : e),
      t.j(t.N(), t.I([t.N(), t.D(), t._(), t.h(t.N())])).optional(),
    ),
  }),
  Ir = t.O({ type: t.w(`ref/resource`), uri: t.N() }),
  Lr = t.O({ type: t.w(`ref/prompt`), name: t.N() }),
  Rr = U.extend({
    ref: t.I([Lr, Ir]),
    argument: t.O({ name: t.N(), value: t.N() }),
    context: t.O({ arguments: t.j(t.N(), t.N()).optional() }).optional(),
  }),
  zr = W.extend({ method: t.w(`completion/complete`), params: Rr }),
  Br = q.extend({
    completion: t.T({
      values: t.h(t.N()).max(100),
      total: t.k(t.D().int()),
      hasMore: t.k(t._()),
    }),
  }),
  Vr = t.O({
    uri: t.N().startsWith(`file://`),
    name: t.N().optional(),
    _meta: t.j(t.N(), t.L()).optional(),
  }),
  Hr = W.extend({ method: t.w(`roots/list`), params: U.optional() }),
  Ur = q.extend({ roots: t.h(Vr) }),
  Wr = K.extend({
    method: t.w(`notifications/roots/list_changed`),
    params: G.optional(),
  });
(t.I([Kt, Ht, zr, rr, Fn, Mn, hn, _n, xn, Tn, Dn, $n, Yn, tn, rn, an, sn]),
  t.I([Nt, Yt, Gt, Wr, en]),
  t.I([jt, hr, gr, Fr, Ur, nn, on, Qt]),
  t.I([Kt, mr, Mr, Hr, tn, rn, an, sn]),
  t.I([Nt, Yt, ar, kn, Cn, er, Gn, en, Pr]),
  t.I([jt, Wt, Br, Wn, Nn, gn, vn, Sn, Zn, Xn, nn, on, Qt]));
var Gr = e.t((e, t) => {
    function n(e, t) {
      for (
        var n = -1, r = e == null ? 0 : e.length;
        ++n < r && t(e[n], n, e) !== !1;

      );
      return e;
    }
    t.exports = n;
  }),
  Kr = e.t((e, t) => {
    var n = V(),
      r = De();
    function i(e, t) {
      return e && n(t, r(t), e);
    }
    t.exports = i;
  }),
  qr = e.t((e, t) => {
    var n = V(),
      r = ut();
    function i(e, t) {
      return e && n(t, r(t), e);
    }
    t.exports = i;
  }),
  Jr = e.t((e, t) => {
    var n = V(),
      r = me();
    function i(e, t) {
      return n(e, r(e), t);
    }
    t.exports = i;
  }),
  Yr = e.t((e, t) => {
    var n = ue(),
      r = at(),
      i = me(),
      a = pe();
    t.exports = Object.getOwnPropertySymbols
      ? function (e) {
          for (var t = []; e; ) (n(t, i(e)), (e = r(e)));
          return t;
        }
      : a;
  }),
  Xr = e.t((e, t) => {
    var n = V(),
      r = Yr();
    function i(e, t) {
      return n(e, r(e), t);
    }
    t.exports = i;
  }),
  Zr = e.t((e, t) => {
    var n = de(),
      r = Yr(),
      i = ut();
    function a(e) {
      return n(e, i, r);
    }
    t.exports = a;
  }),
  Qr = e.t((e, t) => {
    var n = Object.prototype.hasOwnProperty;
    function r(e) {
      var t = e.length,
        r = new e.constructor(t);
      return (
        t &&
          typeof e[0] == `string` &&
          n.call(e, `index`) &&
          ((r.index = e.index), (r.input = e.input)),
        r
      );
    }
    t.exports = r;
  }),
  $r = e.t((e, t) => {
    var n = tt();
    function r(e, t) {
      var r = t ? n(e.buffer) : e.buffer;
      return new e.constructor(r, e.byteOffset, e.byteLength);
    }
    t.exports = r;
  }),
  ei = e.t((e, t) => {
    var n = /\w*$/;
    function r(e) {
      var t = new e.constructor(e.source, n.exec(e));
      return ((t.lastIndex = e.lastIndex), t);
    }
    t.exports = r;
  }),
  ti = e.t((e, t) => {
    var r = n.u(),
      i = r ? r.prototype : void 0,
      a = i ? i.valueOf : void 0;
    function o(e) {
      return a ? Object(a.call(e)) : {};
    }
    t.exports = o;
  }),
  ni = e.t((e, t) => {
    var n = tt(),
      r = $r(),
      i = ei(),
      a = ti(),
      o = nt(),
      s = `[object Boolean]`,
      c = `[object Date]`,
      l = `[object Map]`,
      u = `[object Number]`,
      d = `[object RegExp]`,
      f = `[object Set]`,
      p = `[object String]`,
      m = `[object Symbol]`,
      h = `[object ArrayBuffer]`,
      g = `[object DataView]`,
      _ = `[object Float32Array]`,
      v = `[object Float64Array]`,
      y = `[object Int8Array]`,
      b = `[object Int16Array]`,
      x = `[object Int32Array]`,
      S = `[object Uint8Array]`,
      C = `[object Uint8ClampedArray]`,
      w = `[object Uint16Array]`,
      T = `[object Uint32Array]`;
    function E(e, t, E) {
      var D = e.constructor;
      switch (t) {
        case h:
          return n(e);
        case s:
        case c:
          return new D(+e);
        case g:
          return r(e, E);
        case _:
        case v:
        case y:
        case b:
        case x:
        case S:
        case C:
        case w:
        case T:
          return o(e, E);
        case l:
          return new D();
        case u:
        case p:
          return new D(e);
        case d:
          return i(e);
        case f:
          return new D();
        case m:
          return a(e);
      }
    }
    t.exports = E;
  }),
  ri = e.t((e, t) => {
    var r = Pe(),
      i = n.o(),
      a = `[object Map]`;
    function o(e) {
      return i(e) && r(e) == a;
    }
    t.exports = o;
  }),
  ii = e.t((e, t) => {
    var n = ri(),
      r = ye(),
      i = be(),
      a = i && i.isMap;
    t.exports = a ? r(a) : n;
  }),
  ai = e.t((e, t) => {
    var r = Pe(),
      i = n.o(),
      a = `[object Set]`;
    function o(e) {
      return i(e) && r(e) == a;
    }
    t.exports = o;
  }),
  oi = e.t((e, t) => {
    var n = ai(),
      r = ye(),
      i = be(),
      a = i && i.isSet;
    t.exports = a ? r(a) : n;
  }),
  si = e.t((e, t) => {
    var r = ne(),
      i = Gr(),
      a = Be(),
      o = Kr(),
      s = qr(),
      c = et(),
      l = rt(),
      u = Jr(),
      d = Xr(),
      f = Oe(),
      p = Zr(),
      m = Pe(),
      h = Qr(),
      g = ni(),
      _ = ot(),
      v = R(),
      y = _e(),
      b = ii(),
      x = n.c(),
      S = oi(),
      C = De(),
      w = ut(),
      T = 1,
      E = 2,
      D = 4,
      O = `[object Arguments]`,
      k = `[object Array]`,
      A = `[object Boolean]`,
      j = `[object Date]`,
      M = `[object Error]`,
      ee = `[object Function]`,
      te = `[object GeneratorFunction]`,
      N = `[object Map]`,
      P = `[object Number]`,
      re = `[object Object]`,
      ie = `[object RegExp]`,
      F = `[object Set]`,
      ae = `[object String]`,
      I = `[object Symbol]`,
      L = `[object WeakMap]`,
      oe = `[object ArrayBuffer]`,
      se = `[object DataView]`,
      ce = `[object Float32Array]`,
      le = `[object Float64Array]`,
      ue = `[object Int8Array]`,
      de = `[object Int16Array]`,
      fe = `[object Int32Array]`,
      pe = `[object Uint8Array]`,
      me = `[object Uint8ClampedArray]`,
      he = `[object Uint16Array]`,
      ge = `[object Uint32Array]`,
      z = {};
    ((z[O] =
      z[k] =
      z[oe] =
      z[se] =
      z[A] =
      z[j] =
      z[ce] =
      z[le] =
      z[ue] =
      z[de] =
      z[fe] =
      z[N] =
      z[P] =
      z[re] =
      z[ie] =
      z[F] =
      z[ae] =
      z[I] =
      z[pe] =
      z[me] =
      z[he] =
      z[ge] =
        !0),
      (z[M] = z[ee] = z[L] = !1));
    function B(e, t, n, k, A, j) {
      var M,
        N = t & T,
        P = t & E,
        ne = t & D;
      if ((n && (M = A ? n(e, k, A, j) : n(e)), M !== void 0)) return M;
      if (!x(e)) return e;
      var ie = v(e);
      if (ie) {
        if (((M = h(e)), !N)) return l(e, M);
      } else {
        var F = m(e),
          ae = F == ee || F == te;
        if (y(e)) return c(e, N);
        if (F == re || F == O || (ae && !A)) {
          if (((M = P || ae ? {} : _(e)), !N))
            return P ? d(e, s(M, e)) : u(e, o(M, e));
        } else {
          if (!z[F]) return A ? e : {};
          M = g(e, F, N);
        }
      }
      j ||= new r();
      var I = j.get(e);
      if (I) return I;
      (j.set(e, M),
        S(e)
          ? e.forEach(function (r) {
              M.add(B(r, t, n, r, e, j));
            })
          : b(e) &&
            e.forEach(function (r, i) {
              M.set(i, B(r, t, n, i, e, j));
            }));
      var L = ie ? void 0 : (ne ? (P ? p : f) : P ? w : C)(e);
      return (
        i(L || e, function (r, i) {
          (L && ((i = r), (r = e[i])), a(M, i, B(r, t, n, i, e, j)));
        }),
        M
      );
    }
    t.exports = B;
  }),
  ci = e.t((e, t) => {
    var n = st();
    function r(e) {
      return n(e) ? void 0 : e;
    }
    t.exports = r;
  }),
  li = e.t((e, t) => {
    var r = n.u(),
      i = z(),
      a = R(),
      o = r ? r.isConcatSpreadable : void 0;
    function s(e) {
      return a(e) || i(e) || !!(o && e && e[o]);
    }
    t.exports = s;
  }),
  ui = e.t((e, t) => {
    var n = ue(),
      r = li();
    function i(e, t, a, o, s) {
      var c = -1,
        l = e.length;
      for (a ||= r, s ||= []; ++c < l; ) {
        var u = e[c];
        t > 0 && a(u)
          ? t > 1
            ? i(u, t - 1, a, o, s)
            : n(s, u)
          : o || (s[s.length] = u);
      }
      return s;
    }
    t.exports = i;
  }),
  di = e.t((e, t) => {
    var n = ui();
    function r(e) {
      return e != null && e.length ? n(e, 1) : [];
    }
    t.exports = r;
  }),
  fi = e.t((e, t) => {
    var n = di(),
      r = pt(),
      i = _t();
    function a(e) {
      return i(r(e, void 0, n), e + ``);
    }
    t.exports = a;
  }),
  pi = e.t((e, t) => {
    var n = Ge(),
      r = si(),
      i = $e(),
      a = Je(),
      o = V(),
      s = ci(),
      c = fi(),
      l = Zr(),
      u = 1,
      d = 2,
      f = 4;
    t.exports = c(function (e, t) {
      var c = {};
      if (e == null) return c;
      var p = !1;
      ((t = n(t, function (t) {
        return ((t = a(t, e)), (p ||= t.length > 1), t);
      })),
        o(e, l(e), c),
        p && (c = r(c, u | d | f, s)));
      for (var m = t.length; m--; ) i(c, t[m]);
      return c;
    });
  });
(Le(), pi());
var mi = t.y(`type`, [In, Ln, Vn, Bn]),
  hi = [`card`, `pill`];
function gi(e, t) {
  let n = [],
    r = [];
  for (let i of e ?? [])
    (i.untrusted || (t && i.kind !== `message`) ? r : n).push(i);
  return { user: n, untrusted: r };
}
function _i(e) {
  if (e.content == null) return e.text;
  let t = e.content
    .flatMap((e) => {
      switch (e.type) {
        case `text`:
          return [e.text];
        case `resource_link`:
          return [JSON.stringify({ ...e, _meta: void 0 })];
        case `resource`:
          return [
            JSON.stringify({
              ...e,
              _meta: void 0,
              resource: { ...e.resource, _meta: void 0 },
            }),
          ];
        case `image`:
          return [];
      }
    })
    .join(
      `

`,
    )
    .trim();
  return t.length > 0 ? t : null;
}
function vi(e) {
  return e.content == null
    ? e.imageAttachments.map(({ src: e }) => e)
    : e.content.flatMap((e) =>
        e.type === `image` ? [`data:${e.mimeType};base64,${e.data}`] : [],
      );
}
(Object.defineProperty(exports, "A", {
  enumerable: !0,
  get: function () {
    return ze;
  },
}),
  Object.defineProperty(exports, "B", {
    enumerable: !0,
    get: function () {
      return ce;
    },
  }),
  Object.defineProperty(exports, "C", {
    enumerable: !0,
    get: function () {
      return Xe;
    },
  }),
  Object.defineProperty(exports, "D", {
    enumerable: !0,
    get: function () {
      return Ge;
    },
  }),
  Object.defineProperty(exports, "E", {
    enumerable: !0,
    get: function () {
      return qe;
    },
  }),
  Object.defineProperty(exports, "F", {
    enumerable: !0,
    get: function () {
      return xe;
    },
  }),
  Object.defineProperty(exports, "H", {
    enumerable: !0,
    get: function () {
      return F;
    },
  }),
  Object.defineProperty(exports, "I", {
    enumerable: !0,
    get: function () {
      return ye;
    },
  }),
  Object.defineProperty(exports, "L", {
    enumerable: !0,
    get: function () {
      return _e;
    },
  }),
  Object.defineProperty(exports, "M", {
    enumerable: !0,
    get: function () {
      return Ie;
    },
  }),
  Object.defineProperty(exports, "N", {
    enumerable: !0,
    get: function () {
      return Me;
    },
  }),
  Object.defineProperty(exports, "O", {
    enumerable: !0,
    get: function () {
      return Ve;
    },
  }),
  Object.defineProperty(exports, "P", {
    enumerable: !0,
    get: function () {
      return De;
    },
  }),
  Object.defineProperty(exports, "R", {
    enumerable: !0,
    get: function () {
      return z;
    },
  }),
  Object.defineProperty(exports, "S", {
    enumerable: !0,
    get: function () {
      return Ze;
    },
  }),
  Object.defineProperty(exports, "T", {
    enumerable: !0,
    get: function () {
      return Je;
    },
  }),
  Object.defineProperty(exports, "U", {
    enumerable: !0,
    get: function () {
      return ne;
    },
  }),
  Object.defineProperty(exports, "V", {
    enumerable: !0,
    get: function () {
      return I;
    },
  }),
  Object.defineProperty(exports, "_", {
    enumerable: !0,
    get: function () {
      return ot;
    },
  }),
  Object.defineProperty(exports, "a", {
    enumerable: !0,
    get: function () {
      return gi;
    },
  }),
  Object.defineProperty(exports, "b", {
    enumerable: !0,
    get: function () {
      return et;
    },
  }),
  Object.defineProperty(exports, "c", {
    enumerable: !0,
    get: function () {
      return ui;
    },
  }),
  Object.defineProperty(exports, "d", {
    enumerable: !0,
    get: function () {
      return _t;
    },
  }),
  Object.defineProperty(exports, "f", {
    enumerable: !0,
    get: function () {
      return pt;
    },
  }),
  Object.defineProperty(exports, "g", {
    enumerable: !0,
    get: function () {
      return st;
    },
  }),
  Object.defineProperty(exports, "h", {
    enumerable: !0,
    get: function () {
      return V;
    },
  }),
  Object.defineProperty(exports, "i", {
    enumerable: !0,
    get: function () {
      return mi;
    },
  }),
  Object.defineProperty(exports, "j", {
    enumerable: !0,
    get: function () {
      return Le;
    },
  }),
  Object.defineProperty(exports, "k", {
    enumerable: !0,
    get: function () {
      return Be;
    },
  }),
  Object.defineProperty(exports, "l", {
    enumerable: !0,
    get: function () {
      return si;
    },
  }),
  Object.defineProperty(exports, "m", {
    enumerable: !0,
    get: function () {
      return ut;
    },
  }),
  Object.defineProperty(exports, "n", {
    enumerable: !0,
    get: function () {
      return vi;
    },
  }),
  Object.defineProperty(exports, "o", {
    enumerable: !0,
    get: function () {
      return pi;
    },
  }),
  Object.defineProperty(exports, "p", {
    enumerable: !0,
    get: function () {
      return dt;
    },
  }),
  Object.defineProperty(exports, "r", {
    enumerable: !0,
    get: function () {
      return _i;
    },
  }),
  Object.defineProperty(exports, "s", {
    enumerable: !0,
    get: function () {
      return fi;
    },
  }),
  Object.defineProperty(exports, "t", {
    enumerable: !0,
    get: function () {
      return hi;
    },
  }),
  Object.defineProperty(exports, "u", {
    enumerable: !0,
    get: function () {
      return Zr;
    },
  }),
  Object.defineProperty(exports, "v", {
    enumerable: !0,
    get: function () {
      return rt;
    },
  }),
  Object.defineProperty(exports, "w", {
    enumerable: !0,
    get: function () {
      return Ye;
    },
  }),
  Object.defineProperty(exports, "x", {
    enumerable: !0,
    get: function () {
      return $e;
    },
  }),
  Object.defineProperty(exports, "y", {
    enumerable: !0,
    get: function () {
      return nt;
    },
  }),
  Object.defineProperty(exports, "z", {
    enumerable: !0,
    get: function () {
      return R;
    },
  }));
//# sourceMappingURL=mcp-app-attachment-FKHSY4wH.js.map
