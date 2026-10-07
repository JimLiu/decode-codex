import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as r } from "./app-shared-122c56612a72.js";
import {
  avt as i,
  nvt as a,
  ovt as o,
  rvt as s,
} from "./app-initial-69cd8dbddec5.js";
var c;
function l() {
  return (l = e(() => {
    c = {};
  }))();
}
var u = n((e, t) => {
    function n() {
      ((this.__data__ = []), (this.size = 0));
    }
    t.exports = n;
  }),
  d = n((e, t) => {
    function n(e, t) {
      return e === t || (e !== e && t !== t);
    }
    t.exports = n;
  }),
  f = n((e, t) => {
    var n = d();
    function r(e, t) {
      for (var r = e.length; r--; ) if (n(e[r][0], t)) return r;
      return -1;
    }
    t.exports = r;
  }),
  p = n((e, t) => {
    var n = f(),
      r = Array.prototype.splice;
    function i(e) {
      var t = this.__data__,
        i = n(t, e);
      return i < 0
        ? !1
        : (i == t.length - 1 ? t.pop() : r.call(t, i, 1), --this.size, !0);
    }
    t.exports = i;
  }),
  m = n((e, t) => {
    var n = f();
    function r(e) {
      var t = this.__data__,
        r = n(t, e);
      return r < 0 ? void 0 : t[r][1];
    }
    t.exports = r;
  }),
  h = n((e, t) => {
    var n = f();
    function r(e) {
      return n(this.__data__, e) > -1;
    }
    t.exports = r;
  }),
  g = n((e, t) => {
    var n = f();
    function r(e, t) {
      var r = this.__data__,
        i = n(r, e);
      return (i < 0 ? (++this.size, r.push([e, t])) : (r[i][1] = t), this);
    }
    t.exports = r;
  }),
  _ = n((e, t) => {
    var n = u(),
      r = p(),
      i = m(),
      a = h(),
      o = g();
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
  v = n((e, t) => {
    var n = _();
    function r() {
      ((this.__data__ = new n()), (this.size = 0));
    }
    t.exports = r;
  }),
  y = n((e, t) => {
    function n(e) {
      var t = this.__data__,
        n = t.delete(e);
      return ((this.size = t.size), n);
    }
    t.exports = n;
  }),
  b = n((e, t) => {
    function n(e) {
      return this.__data__.get(e);
    }
    t.exports = n;
  }),
  x = n((e, t) => {
    function n(e) {
      return this.__data__.has(e);
    }
    t.exports = n;
  }),
  S = n((e, t) => {
    t.exports =
      typeof global == `object` && global && global.Object === Object && global;
  }),
  C = n((e, t) => {
    var n = S(),
      r = typeof self == `object` && self && self.Object === Object && self;
    t.exports = n || r || Function(`return this`)();
  }),
  w = n((e, t) => {
    t.exports = C().Symbol;
  }),
  T = n((e, t) => {
    var n = w(),
      r = Object.prototype,
      i = r.hasOwnProperty,
      a = r.toString,
      o = n ? n.toStringTag : void 0;
    function s(e) {
      var t = i.call(e, o),
        n = e[o];
      try {
        e[o] = void 0;
        var r = !0;
      } catch {}
      var s = a.call(e);
      return (r && (t ? (e[o] = n) : delete e[o]), s);
    }
    t.exports = s;
  }),
  E = n((e, t) => {
    var n = Object.prototype.toString;
    function r(e) {
      return n.call(e);
    }
    t.exports = r;
  }),
  D = n((e, t) => {
    var n = w(),
      r = T(),
      i = E(),
      a = `[object Null]`,
      o = `[object Undefined]`,
      s = n ? n.toStringTag : void 0;
    function c(e) {
      return e == null
        ? e === void 0
          ? o
          : a
        : s && s in Object(e)
          ? r(e)
          : i(e);
    }
    t.exports = c;
  }),
  O = n((e, t) => {
    function n(e) {
      var t = typeof e;
      return e != null && (t == `object` || t == `function`);
    }
    t.exports = n;
  }),
  k = n((e, t) => {
    var n = D(),
      r = O(),
      i = `[object AsyncFunction]`,
      a = `[object Function]`,
      o = `[object GeneratorFunction]`,
      s = `[object Proxy]`;
    function c(e) {
      if (!r(e)) return !1;
      var t = n(e);
      return t == a || t == o || t == i || t == s;
    }
    t.exports = c;
  }),
  A = n((e, t) => {
    t.exports = C()[`__core-js_shared__`];
  }),
  ee = n((e, t) => {
    var n = A(),
      r = (function () {
        var e = /[^.]+$/.exec((n && n.keys && n.keys.IE_PROTO) || ``);
        return e ? `Symbol(src)_1.` + e : ``;
      })();
    function i(e) {
      return !!r && r in e;
    }
    t.exports = i;
  }),
  te = n((e, t) => {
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
  ne = n((e, t) => {
    var n = k(),
      r = ee(),
      i = O(),
      a = te(),
      o = /[\\^$.*+?()[\]{}|]/g,
      s = /^\[object .+?Constructor\]$/,
      c = Function.prototype,
      l = Object.prototype,
      u = c.toString,
      d = l.hasOwnProperty,
      f = RegExp(
        `^` +
          u
            .call(d)
            .replace(o, `\\$&`)
            .replace(
              /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
              `$1.*?`,
            ) +
          `$`,
      );
    function p(e) {
      return !i(e) || r(e) ? !1 : (n(e) ? f : s).test(a(e));
    }
    t.exports = p;
  }),
  re = n((e, t) => {
    function n(e, t) {
      return e?.[t];
    }
    t.exports = n;
  }),
  j = n((e, t) => {
    var n = ne(),
      r = re();
    function i(e, t) {
      var i = r(e, t);
      return n(i) ? i : void 0;
    }
    t.exports = i;
  }),
  M = n((e, t) => {
    t.exports = j()(C(), `Map`);
  }),
  N = n((e, t) => {
    t.exports = j()(Object, `create`);
  }),
  ie = n((e, t) => {
    var n = N();
    function r() {
      ((this.__data__ = n ? n(null) : {}), (this.size = 0));
    }
    t.exports = r;
  }),
  ae = n((e, t) => {
    function n(e) {
      var t = this.has(e) && delete this.__data__[e];
      return ((this.size -= +!!t), t);
    }
    t.exports = n;
  }),
  oe = n((e, t) => {
    var n = N(),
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
  se = n((e, t) => {
    var n = N(),
      r = Object.prototype.hasOwnProperty;
    function i(e) {
      var t = this.__data__;
      return n ? t[e] !== void 0 : r.call(t, e);
    }
    t.exports = i;
  }),
  ce = n((e, t) => {
    var n = N(),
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
  le = n((e, t) => {
    var n = ie(),
      r = ae(),
      i = oe(),
      a = se(),
      o = ce();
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
  ue = n((e, t) => {
    var n = le(),
      r = _(),
      i = M();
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
  de = n((e, t) => {
    function n(e) {
      var t = typeof e;
      return t == `string` || t == `number` || t == `symbol` || t == `boolean`
        ? e !== `__proto__`
        : e === null;
    }
    t.exports = n;
  }),
  P = n((e, t) => {
    var n = de();
    function r(e, t) {
      var r = e.__data__;
      return n(t) ? r[typeof t == `string` ? `string` : `hash`] : r.map;
    }
    t.exports = r;
  }),
  fe = n((e, t) => {
    var n = P();
    function r(e) {
      var t = n(this, e).delete(e);
      return ((this.size -= +!!t), t);
    }
    t.exports = r;
  }),
  pe = n((e, t) => {
    var n = P();
    function r(e) {
      return n(this, e).get(e);
    }
    t.exports = r;
  }),
  me = n((e, t) => {
    var n = P();
    function r(e) {
      return n(this, e).has(e);
    }
    t.exports = r;
  }),
  he = n((e, t) => {
    var n = P();
    function r(e, t) {
      var r = n(this, e),
        i = r.size;
      return (r.set(e, t), (this.size += r.size == i ? 0 : 1), this);
    }
    t.exports = r;
  }),
  ge = n((e, t) => {
    var n = ue(),
      r = fe(),
      i = pe(),
      a = me(),
      o = he();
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
  _e = n((e, t) => {
    var n = _(),
      r = M(),
      i = ge(),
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
  F = n((e, t) => {
    var n = _(),
      r = v(),
      i = y(),
      a = b(),
      o = x(),
      s = _e();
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
  I = n((e, t) => {
    var n = j();
    t.exports = (function () {
      try {
        var e = n(Object, `defineProperty`);
        return (e({}, ``, {}), e);
      } catch {}
    })();
  }),
  L = n((e, t) => {
    var n = I();
    function r(e, t, r) {
      t == `__proto__` && n
        ? n(e, t, { configurable: !0, enumerable: !0, value: r, writable: !0 })
        : (e[t] = r);
    }
    t.exports = r;
  }),
  ve = n((e, t) => {
    var n = L(),
      r = d();
    function i(e, t, i) {
      ((i !== void 0 && !r(e[t], i)) || (i === void 0 && !(t in e))) &&
        n(e, t, i);
    }
    t.exports = i;
  }),
  ye = n((e, t) => {
    function n(e) {
      return function (t, n, r) {
        for (var i = -1, a = Object(t), o = r(t), s = o.length; s--; ) {
          var c = o[e ? s : ++i];
          if (n(a[c], c, a) === !1) break;
        }
        return t;
      };
    }
    t.exports = n;
  }),
  be = n((e, t) => {
    t.exports = ye()();
  }),
  xe = n((e, t) => {
    var n = C(),
      r = typeof e == `object` && e && !e.nodeType && e,
      i = r && typeof t == `object` && t && !t.nodeType && t,
      a = i && i.exports === r ? n.Buffer : void 0,
      o = a ? a.allocUnsafe : void 0;
    function s(e, t) {
      if (t) return e.slice();
      var n = e.length,
        r = o ? o(n) : new e.constructor(n);
      return (e.copy(r), r);
    }
    t.exports = s;
  }),
  R = n((e, t) => {
    t.exports = C().Uint8Array;
  }),
  Se = n((e, t) => {
    var n = R();
    function r(e) {
      var t = new e.constructor(e.byteLength);
      return (new n(t).set(new n(e)), t);
    }
    t.exports = r;
  }),
  Ce = n((e, t) => {
    var n = Se();
    function r(e, t) {
      var r = t ? n(e.buffer) : e.buffer;
      return new e.constructor(r, e.byteOffset, e.length);
    }
    t.exports = r;
  }),
  we = n((e, t) => {
    function n(e, t) {
      var n = -1,
        r = e.length;
      for (t ||= Array(r); ++n < r; ) t[n] = e[n];
      return t;
    }
    t.exports = n;
  }),
  Te = n((e, t) => {
    var n = O(),
      r = Object.create;
    t.exports = (function () {
      function e() {}
      return function (t) {
        if (!n(t)) return {};
        if (r) return r(t);
        e.prototype = t;
        var i = new e();
        return ((e.prototype = void 0), i);
      };
    })();
  }),
  Ee = n((e, t) => {
    function n(e, t) {
      return function (n) {
        return e(t(n));
      };
    }
    t.exports = n;
  }),
  z = n((e, t) => {
    t.exports = Ee()(Object.getPrototypeOf, Object);
  }),
  B = n((e, t) => {
    var n = Object.prototype;
    function r(e) {
      var t = e && e.constructor;
      return e === ((typeof t == `function` && t.prototype) || n);
    }
    t.exports = r;
  }),
  De = n((e, t) => {
    var n = Te(),
      r = z(),
      i = B();
    function a(e) {
      return typeof e.constructor == `function` && !i(e) ? n(r(e)) : {};
    }
    t.exports = a;
  }),
  V = n((e, t) => {
    function n(e) {
      return typeof e == `object` && !!e;
    }
    t.exports = n;
  }),
  Oe = n((e, t) => {
    var n = D(),
      r = V(),
      i = `[object Arguments]`;
    function a(e) {
      return r(e) && n(e) == i;
    }
    t.exports = a;
  }),
  H = n((e, t) => {
    var n = Oe(),
      r = V(),
      i = Object.prototype,
      a = i.hasOwnProperty,
      o = i.propertyIsEnumerable;
    t.exports = n(
      (function () {
        return arguments;
      })(),
    )
      ? n
      : function (e) {
          return r(e) && a.call(e, `callee`) && !o.call(e, `callee`);
        };
  }),
  U = n((e, t) => {
    t.exports = Array.isArray;
  }),
  W = n((e, t) => {
    function n(e) {
      return (
        typeof e == `number` && e > -1 && e % 1 == 0 && e <= 9007199254740991
      );
    }
    t.exports = n;
  }),
  G = n((e, t) => {
    var n = k(),
      r = W();
    function i(e) {
      return e != null && r(e.length) && !n(e);
    }
    t.exports = i;
  }),
  ke = n((e, t) => {
    var n = G(),
      r = V();
    function i(e) {
      return r(e) && n(e);
    }
    t.exports = i;
  }),
  Ae = n((e, t) => {
    function n() {
      return !1;
    }
    t.exports = n;
  }),
  K = n((e, t) => {
    var n = C(),
      r = Ae(),
      i = typeof e == `object` && e && !e.nodeType && e,
      a = i && typeof t == `object` && t && !t.nodeType && t,
      o = a && a.exports === i ? n.Buffer : void 0;
    t.exports = (o ? o.isBuffer : void 0) || r;
  }),
  je = n((e, t) => {
    var n = D(),
      r = z(),
      i = V(),
      a = `[object Object]`,
      o = Function.prototype,
      s = Object.prototype,
      c = o.toString,
      l = s.hasOwnProperty,
      u = c.call(Object);
    function d(e) {
      if (!i(e) || n(e) != a) return !1;
      var t = r(e);
      if (t === null) return !0;
      var o = l.call(t, `constructor`) && t.constructor;
      return typeof o == `function` && o instanceof o && c.call(o) == u;
    }
    t.exports = d;
  }),
  Me = n((e, t) => {
    var n = D(),
      r = W(),
      i = V(),
      a = `[object Arguments]`,
      o = `[object Array]`,
      s = `[object Boolean]`,
      c = `[object Date]`,
      l = `[object Error]`,
      u = `[object Function]`,
      d = `[object Map]`,
      f = `[object Number]`,
      p = `[object Object]`,
      m = `[object RegExp]`,
      h = `[object Set]`,
      g = `[object String]`,
      _ = `[object WeakMap]`,
      v = `[object ArrayBuffer]`,
      y = `[object DataView]`,
      b = `[object Float32Array]`,
      x = `[object Float64Array]`,
      S = `[object Int8Array]`,
      C = `[object Int16Array]`,
      w = `[object Int32Array]`,
      T = `[object Uint8Array]`,
      E = `[object Uint8ClampedArray]`,
      O = `[object Uint16Array]`,
      k = `[object Uint32Array]`,
      A = {};
    ((A[b] = A[x] = A[S] = A[C] = A[w] = A[T] = A[E] = A[O] = A[k] = !0),
      (A[a] =
        A[o] =
        A[v] =
        A[s] =
        A[y] =
        A[c] =
        A[l] =
        A[u] =
        A[d] =
        A[f] =
        A[p] =
        A[m] =
        A[h] =
        A[g] =
        A[_] =
          !1));
    function ee(e) {
      return i(e) && r(e.length) && !!A[n(e)];
    }
    t.exports = ee;
  }),
  Ne = n((e, t) => {
    function n(e) {
      return function (t) {
        return e(t);
      };
    }
    t.exports = n;
  }),
  Pe = n((e, t) => {
    var n = S(),
      r = typeof e == `object` && e && !e.nodeType && e,
      i = r && typeof t == `object` && t && !t.nodeType && t,
      a = i && i.exports === r && n.process;
    t.exports = (function () {
      try {
        return (
          (i && i.require && i.require(`util`).types) ||
          (a && a.binding && a.binding(`util`))
        );
      } catch {}
    })();
  }),
  q = n((e, t) => {
    var n = Me(),
      r = Ne(),
      i = Pe(),
      a = i && i.isTypedArray;
    t.exports = a ? r(a) : n;
  }),
  Fe = n((e, t) => {
    function n(e, t) {
      if (
        (t !== `constructor` || typeof e[t] != `function`) &&
        t != `__proto__`
      )
        return e[t];
    }
    t.exports = n;
  }),
  Ie = n((e, t) => {
    var n = L(),
      r = d(),
      i = Object.prototype.hasOwnProperty;
    function a(e, t, a) {
      var o = e[t];
      (!(i.call(e, t) && r(o, a)) || (a === void 0 && !(t in e))) && n(e, t, a);
    }
    t.exports = a;
  }),
  Le = n((e, t) => {
    var n = Ie(),
      r = L();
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
  Re = n((e, t) => {
    function n(e, t) {
      for (var n = -1, r = Array(e); ++n < e; ) r[n] = t(n);
      return r;
    }
    t.exports = n;
  }),
  J = n((e, t) => {
    var n = /^(?:0|[1-9]\d*)$/;
    function r(e, t) {
      var r = typeof e;
      return (
        (t ??= 9007199254740991),
        !!t &&
          (r == `number` || (r != `symbol` && n.test(e))) &&
          e > -1 &&
          e % 1 == 0 &&
          e < t
      );
    }
    t.exports = r;
  }),
  ze = n((e, t) => {
    var n = Re(),
      r = H(),
      i = U(),
      a = K(),
      o = J(),
      s = q(),
      c = Object.prototype.hasOwnProperty;
    function l(e, t) {
      var l = i(e),
        u = !l && r(e),
        d = !l && !u && a(e),
        f = !l && !u && !d && s(e),
        p = l || u || d || f,
        m = p ? n(e.length, String) : [],
        h = m.length;
      for (var g in e)
        (t || c.call(e, g)) &&
          !(
            p &&
            (g == `length` ||
              (d && (g == `offset` || g == `parent`)) ||
              (f &&
                (g == `buffer` || g == `byteLength` || g == `byteOffset`)) ||
              o(g, h))
          ) &&
          m.push(g);
      return m;
    }
    t.exports = l;
  }),
  Be = n((e, t) => {
    function n(e) {
      var t = [];
      if (e != null) for (var n in Object(e)) t.push(n);
      return t;
    }
    t.exports = n;
  }),
  Ve = n((e, t) => {
    var n = O(),
      r = B(),
      i = Be(),
      a = Object.prototype.hasOwnProperty;
    function o(e) {
      if (!n(e)) return i(e);
      var t = r(e),
        o = [];
      for (var s in e)
        (s != `constructor` || (!t && a.call(e, s))) && o.push(s);
      return o;
    }
    t.exports = o;
  }),
  Y = n((e, t) => {
    var n = ze(),
      r = Ve(),
      i = G();
    function a(e) {
      return i(e) ? n(e, !0) : r(e);
    }
    t.exports = a;
  }),
  He = n((e, t) => {
    var n = Le(),
      r = Y();
    function i(e) {
      return n(e, r(e));
    }
    t.exports = i;
  }),
  Ue = n((e, t) => {
    var n = ve(),
      r = xe(),
      i = Ce(),
      a = we(),
      o = De(),
      s = H(),
      c = U(),
      l = ke(),
      u = K(),
      d = k(),
      f = O(),
      p = je(),
      m = q(),
      h = Fe(),
      g = He();
    function _(e, t, _, v, y, b, x) {
      var S = h(e, _),
        C = h(t, _),
        w = x.get(C);
      if (w) {
        n(e, _, w);
        return;
      }
      var T = b ? b(S, C, _ + ``, e, t, x) : void 0,
        E = T === void 0;
      if (E) {
        var D = c(C),
          O = !D && u(C),
          k = !D && !O && m(C);
        ((T = C),
          D || O || k
            ? c(S)
              ? (T = S)
              : l(S)
                ? (T = a(S))
                : O
                  ? ((E = !1), (T = r(C, !0)))
                  : k
                    ? ((E = !1), (T = i(C, !0)))
                    : (T = [])
            : p(C) || s(C)
              ? ((T = S), s(S) ? (T = g(S)) : (!f(S) || d(S)) && (T = o(C)))
              : (E = !1));
      }
      (E && (x.set(C, T), y(T, C, v, b, x), x.delete(C)), n(e, _, T));
    }
    t.exports = _;
  }),
  We = n((e, t) => {
    var n = F(),
      r = ve(),
      i = be(),
      a = Ue(),
      o = O(),
      s = Y(),
      c = Fe();
    function l(e, t, u, d, f) {
      e !== t &&
        i(
          t,
          function (i, s) {
            if (((f ||= new n()), o(i))) a(e, t, s, u, l, d, f);
            else {
              var p = d ? d(c(e, s), i, s + ``, e, t, f) : void 0;
              (p === void 0 && (p = i), r(e, s, p));
            }
          },
          s,
        );
    }
    t.exports = l;
  }),
  X = n((e, t) => {
    function n(e) {
      return e;
    }
    t.exports = n;
  }),
  Ge = n((e, t) => {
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
  Ke = n((e, t) => {
    var n = Ge(),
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
  qe = n((e, t) => {
    function n(e) {
      return function () {
        return e;
      };
    }
    t.exports = n;
  }),
  Je = n((e, t) => {
    var n = qe(),
      r = I(),
      i = X();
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
  Ye = n((e, t) => {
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
  Xe = n((e, t) => {
    var n = Je();
    t.exports = Ye()(n);
  }),
  Ze = n((e, t) => {
    var n = X(),
      r = Ke(),
      i = Xe();
    function a(e, t) {
      return i(r(e, t, n), e + ``);
    }
    t.exports = a;
  }),
  Qe = n((e, t) => {
    var n = d(),
      r = G(),
      i = J(),
      a = O();
    function o(e, t, o) {
      if (!a(o)) return !1;
      var s = typeof t;
      return (s == `number` ? r(o) && i(t, o.length) : s == `string` && t in o)
        ? n(o[t], e)
        : !1;
    }
    t.exports = o;
  }),
  $e = n((e, t) => {
    var n = Ze(),
      r = Qe();
    function i(e) {
      return n(function (t, n) {
        var i = -1,
          a = n.length,
          o = a > 1 ? n[a - 1] : void 0,
          s = a > 2 ? n[2] : void 0;
        for (
          o = e.length > 3 && typeof o == `function` ? (a--, o) : void 0,
            s && r(n[0], n[1], s) && ((o = a < 3 ? void 0 : o), (a = 1)),
            t = Object(t);
          ++i < a;

        ) {
          var c = n[i];
          c && e(t, c, i, o);
        }
        return t;
      });
    }
    t.exports = i;
  }),
  et = n((e, t) => {
    var n = We();
    t.exports = $e()(function (e, t, r) {
      n(e, t, r);
    });
  }),
  tt,
  nt,
  Z;
function Q() {
  return (Q = e(() => {
    (l(),
      (tt = t(et())),
      (nt = {
        backdropStyle: `dim`,
        iconNextVariant: `light`,
        pill: !1,
        pressableScaleMultiplier: 1,
      }),
      (Z = (0, tt.default)(nt, c)));
  }))();
}
function rt(e, t, n = (e) => e) {
  let r = [],
    i = new Map();
  for (let a of e) {
    let e = n(a[t], a),
      o = i.get(e);
    if (o !== void 0) {
      r[o].items.push(a);
      continue;
    }
    let s = { [t]: e, items: [a] };
    (i.set(e, r.length), r.push(s));
  }
  return r;
}
function it(e) {
  let t = new URL(e);
  return t.protocol !== `http:` && t.protocol !== `https:` ? gt : t.origin;
}
function at(e, t) {
  if (!e) return null;
  try {
    return `https://www.google.com/s2/favicons?domain=${it(e)}&sz=${t}`;
  } catch {
    return null;
  }
}
var ot, st, ct, lt, $, ut, dt, ft, pt, mt, ht, gt;
function _t() {
  return (_t = e(() => {
    (r(),
      Q(),
      o(),
      (ot = () =>
        !i || typeof window.matchMedia != `function`
          ? !1
          : window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),
      (st = (e) => {
        let t = e.currentTarget;
        if (!a || !(t instanceof HTMLElement)) return;
        let n = t.offsetWidth,
          r = 0.985;
        (n <= 80
          ? (r = 0.96)
          : n <= 150
            ? (r = 0.97)
            : n <= 220
              ? (r = 0.98)
              : n > 600 && (r = 0.995),
          t.style.setProperty(
            `--scale`,
            (1 + (r - 1) * Z.pressableScaleMultiplier).toString(),
          ));
      }),
      (ct = (e, t) => {
        let n = () => {
          let t = setTimeout(e);
          return () => {
            clearTimeout(t);
          };
        };
        if (
          !a ||
          typeof window.requestAnimationFrame != `function` ||
          (s && document.visibilityState === `hidden`)
        )
          return n();
        let r = t?.frames ?? 2,
          i = window.requestAnimationFrame(function t() {
            (--r, r === 0 ? e() : (i = window.requestAnimationFrame(t)));
          });
        return () => {
          typeof window.cancelAnimationFrame == `function` &&
            window.cancelAnimationFrame(i);
        };
      }),
      (lt = (e) =>
        Object.keys(e).reduce((t, n) => {
          let r = e[n];
          if (r || r === 0) {
            let e = n.startsWith(`--`) ? `` : `--`,
              i = typeof r == `number` ? `${r}px` : r;
            t[`${e}${n}`] = i;
          }
          return t;
        }, {})),
      ($ = (e) => (typeof e == `number` ? `${e}deg` : e)),
      (ut = (e) => String(e)),
      (dt = (e) => `${e}ms`),
      (ft = ({
        x: e,
        y: t,
        scale: n,
        rotate: r,
        rotateY: i,
        perspective: a,
        skewX: o,
        skewY: s,
      } = {}) => {
        let c = [
          a == null ? null : `perspective(${a}px)`,
          e == null ? null : `translateX(${e}px)`,
          t == null ? null : `translateY(${t}px)`,
          n == null ? null : `scale(${n})`,
          r == null ? null : `rotate(${$(r)})`,
          i == null ? null : `rotateY(${$(i)})`,
          o == null ? null : `skewX(${$(o)})`,
          s == null ? null : `skewY(${$(s)})`,
        ].filter(Boolean);
        return c.length ? c.join(` `) : `none`;
      }),
      (pt = ({ blur: e } = {}) => {
        let t = [e == null ? null : `blur(${e}px)`].filter(Boolean);
        return t.length ? t.join(` `) : `none`;
      }),
      (mt = (e) => {
        e.preventDefault();
      }),
      (ht = (e) =>
        e.querySelectorAll(
          `a[href], input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex^="-"]), [contenteditable]`,
        )),
      (gt = `http://files.openai.com`));
  }))();
}
export {
  B as A,
  D as B,
  q as C,
  U as D,
  W as E,
  ge as F,
  C as H,
  M as I,
  j as L,
  Ee as M,
  R as N,
  H as O,
  F as P,
  te as R,
  Ie as S,
  G as T,
  d as U,
  w as V,
  Ke as _,
  _t as a,
  ze as b,
  lt as c,
  ut as d,
  ft as f,
  Xe as g,
  Q as h,
  st as i,
  z as j,
  V as k,
  pt as l,
  Z as m,
  at as n,
  ot as o,
  ct as p,
  rt as r,
  mt as s,
  ht as t,
  dt as u,
  X as v,
  K as w,
  J as x,
  Y as y,
  O as z,
};
//# sourceMappingURL=helpers-ee511de65035.js.map
