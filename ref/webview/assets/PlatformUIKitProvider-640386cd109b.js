import { n as e, t } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as n, eln as r, sfn as i } from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./PlatformUIKitContext-bcfa568f1b5b.js";
var s = t((e, t) => {
    var n = function (e) {
      return e && e.Math === Math && e;
    };
    t.exports =
      n(typeof globalThis == `object` && globalThis) ||
      n(typeof window == `object` && window) ||
      n(typeof self == `object` && self) ||
      n(typeof global == `object` && global) ||
      n(typeof e == `object` && e) ||
      (function () {
        return this;
      })() ||
      Function(`return this`)();
  }),
  c = t((e, t) => {
    t.exports = function (e) {
      try {
        return !!e();
      } catch {
        return !0;
      }
    };
  }),
  l = t((e, t) => {
    t.exports = !c()(function () {
      return (
        Object.defineProperty({}, 1, {
          get: function () {
            return 7;
          },
        })[1] !== 7
      );
    });
  }),
  u = t((e, t) => {
    t.exports = !c()(function () {
      var e = function () {}.bind();
      return typeof e != `function` || e.hasOwnProperty(`prototype`);
    });
  }),
  d = t((e, t) => {
    var n = u(),
      r = Function.prototype.call;
    t.exports = n
      ? r.bind(r)
      : function () {
          return r.apply(r, arguments);
        };
  }),
  f = t((e) => {
    var t = {}.propertyIsEnumerable,
      n = Object.getOwnPropertyDescriptor;
    e.f =
      n && !t.call({ 1: 2 }, 1)
        ? function (e) {
            var t = n(this, e);
            return !!t && t.enumerable;
          }
        : t;
  }),
  p = t((e, t) => {
    t.exports = function (e, t) {
      return {
        enumerable: !(e & 1),
        configurable: !(e & 2),
        writable: !(e & 4),
        value: t,
      };
    };
  }),
  m = t((e, t) => {
    var n = u(),
      r = Function.prototype,
      i = r.call,
      a = n && r.bind.bind(i, i);
    t.exports = n
      ? a
      : function (e) {
          return function () {
            return i.apply(e, arguments);
          };
        };
  }),
  h = t((e, t) => {
    var n = m(),
      r = n({}.toString),
      i = n(``.slice);
    t.exports = function (e) {
      return i(r(e), 8, -1);
    };
  }),
  g = t((e, t) => {
    var n = m(),
      r = c(),
      i = h(),
      a = Object,
      o = n(``.split);
    t.exports = r(function () {
      return !a(`z`).propertyIsEnumerable(0);
    })
      ? function (e) {
          return i(e) === `String` ? o(e, ``) : a(e);
        }
      : a;
  }),
  _ = t((e, t) => {
    t.exports = function (e) {
      return e == null;
    };
  }),
  v = t((e, t) => {
    var n = _(),
      r = TypeError;
    t.exports = function (e) {
      if (n(e)) throw new r(`Can't call method on ` + e);
      return e;
    };
  }),
  y = t((e, t) => {
    var n = g(),
      r = v();
    t.exports = function (e) {
      return n(r(e));
    };
  }),
  b = t((e, t) => {
    var n = typeof document == `object` && document.all;
    t.exports =
      n === void 0 && n !== void 0
        ? function (e) {
            return typeof e == `function` || e === n;
          }
        : function (e) {
            return typeof e == `function`;
          };
  }),
  x = t((e, t) => {
    var n = b();
    t.exports = function (e) {
      return typeof e == `object` ? e !== null : n(e);
    };
  }),
  S = t((e, t) => {
    var n = s(),
      r = b(),
      i = function (e) {
        return r(e) ? e : void 0;
      };
    t.exports = function (e, t) {
      return arguments.length < 2 ? i(n[e]) : n[e] && n[e][t];
    };
  }),
  C = t((e, t) => {
    t.exports = m()({}.isPrototypeOf);
  }),
  w = t((e, t) => {
    var n = s().navigator,
      r = n && n.userAgent;
    t.exports = r ? String(r) : ``;
  }),
  T = t((e, t) => {
    var n = s(),
      r = w(),
      i = n.process,
      a = n.Deno,
      o = (i && i.versions) || (a && a.version),
      c = o && o.v8,
      l,
      u;
    (c && ((l = c.split(`.`)), (u = l[0] > 0 && l[0] < 4 ? 1 : +(l[0] + l[1]))),
      !u &&
        r &&
        ((l = r.match(/Edge\/(\d+)/)),
        (!l || l[1] >= 74) &&
          ((l = r.match(/Chrome\/(\d+)/)), l && (u = +l[1]))),
      (t.exports = u));
  }),
  E = t((e, t) => {
    var n = T(),
      r = c(),
      i = s().String;
    t.exports =
      !!Object.getOwnPropertySymbols &&
      !r(function () {
        var e = Symbol(`symbol detection`);
        return (
          !i(e) ||
          !(Object(e) instanceof Symbol) ||
          (!Symbol.sham && n && n < 41)
        );
      });
  }),
  D = t((e, t) => {
    t.exports = E() && !Symbol.sham && typeof Symbol.iterator == `symbol`;
  }),
  O = t((e, t) => {
    var n = S(),
      r = b(),
      i = C(),
      a = D(),
      o = Object;
    t.exports = a
      ? function (e) {
          return typeof e == `symbol`;
        }
      : function (e) {
          var t = n(`Symbol`);
          return r(t) && i(t.prototype, o(e));
        };
  }),
  k = t((e, t) => {
    var n = String;
    t.exports = function (e) {
      try {
        return n(e);
      } catch {
        return `Object`;
      }
    };
  }),
  A = t((e, t) => {
    var n = b(),
      r = k(),
      i = TypeError;
    t.exports = function (e) {
      if (n(e)) return e;
      throw new i(r(e) + ` is not a function`);
    };
  }),
  ee = t((e, t) => {
    var n = A(),
      r = _();
    t.exports = function (e, t) {
      var i = e[t];
      return r(i) ? void 0 : n(i);
    };
  }),
  te = t((e, t) => {
    var n = d(),
      r = b(),
      i = x(),
      a = TypeError;
    t.exports = function (e, t) {
      var o, s;
      if (
        (t === `string` && r((o = e.toString)) && !i((s = n(o, e)))) ||
        (r((o = e.valueOf)) && !i((s = n(o, e)))) ||
        (t !== `string` && r((o = e.toString)) && !i((s = n(o, e))))
      )
        return s;
      throw new a(`Can't convert object to primitive value`);
    };
  }),
  ne = t((e, t) => {
    t.exports = !1;
  }),
  j = t((e, t) => {
    var n = s(),
      r = Object.defineProperty;
    t.exports = function (e, t) {
      try {
        r(n, e, { value: t, configurable: !0, writable: !0 });
      } catch {
        n[e] = t;
      }
      return t;
    };
  }),
  M = t((e, t) => {
    var n = ne(),
      r = s(),
      i = j(),
      a = `__core-js_shared__`,
      o = (t.exports = r[a] || i(a, {}));
    (o.versions ||= []).push({
      version: `3.46.0`,
      mode: n ? `pure` : `global`,
      copyright: `© 2014-2025 Denis Pushkarev (zloirock.ru), 2025 CoreJS Company (core-js.io)`,
      license: `https://github.com/zloirock/core-js/blob/v3.46.0/LICENSE`,
      source: `https://github.com/zloirock/core-js`,
    });
  }),
  N = t((e, t) => {
    var n = M();
    t.exports = function (e, t) {
      return n[e] || (n[e] = t || {});
    };
  }),
  P = t((e, t) => {
    var n = v(),
      r = Object;
    t.exports = function (e) {
      return r(n(e));
    };
  }),
  F = t((e, t) => {
    var n = m(),
      r = P(),
      i = n({}.hasOwnProperty);
    t.exports =
      Object.hasOwn ||
      function (e, t) {
        return i(r(e), t);
      };
  }),
  I = t((e, t) => {
    var n = m(),
      r = 0,
      i = Math.random(),
      a = n((1.1).toString);
    t.exports = function (e) {
      return `Symbol(` + (e === void 0 ? `` : e) + `)_` + a(++r + i, 36);
    };
  }),
  L = t((e, t) => {
    var n = s(),
      r = N(),
      i = F(),
      a = I(),
      o = E(),
      c = D(),
      l = n.Symbol,
      u = r(`wks`),
      d = c ? l.for || l : (l && l.withoutSetter) || a;
    t.exports = function (e) {
      return (i(u, e) || (u[e] = o && i(l, e) ? l[e] : d(`Symbol.` + e)), u[e]);
    };
  }),
  re = t((e, t) => {
    var n = d(),
      r = x(),
      i = O(),
      a = ee(),
      o = te(),
      s = L(),
      c = TypeError,
      l = s(`toPrimitive`);
    t.exports = function (e, t) {
      if (!r(e) || i(e)) return e;
      var s = a(e, l),
        u;
      if (s) {
        if ((t === void 0 && (t = `default`), (u = n(s, e, t)), !r(u) || i(u)))
          return u;
        throw new c(`Can't convert object to primitive value`);
      }
      return (t === void 0 && (t = `number`), o(e, t));
    };
  }),
  ie = t((e, t) => {
    var n = re(),
      r = O();
    t.exports = function (e) {
      var t = n(e, `string`);
      return r(t) ? t : t + ``;
    };
  }),
  ae = t((e, t) => {
    var n = s(),
      r = x(),
      i = n.document,
      a = r(i) && r(i.createElement);
    t.exports = function (e) {
      return a ? i.createElement(e) : {};
    };
  }),
  R = t((e, t) => {
    var n = l(),
      r = c(),
      i = ae();
    t.exports =
      !n &&
      !r(function () {
        return (
          Object.defineProperty(i(`div`), "a", {
            get: function () {
              return 7;
            },
          }).a !== 7
        );
      });
  }),
  z = t((e) => {
    var t = l(),
      n = d(),
      r = f(),
      i = p(),
      a = y(),
      o = ie(),
      s = F(),
      c = R(),
      u = Object.getOwnPropertyDescriptor;
    e.f = t
      ? u
      : function (e, t) {
          if (((e = a(e)), (t = o(t)), c))
            try {
              return u(e, t);
            } catch {}
          if (s(e, t)) return i(!n(r.f, e, t), e[t]);
        };
  }),
  B = t((e, t) => {
    var n = l(),
      r = c();
    t.exports =
      n &&
      r(function () {
        return (
          Object.defineProperty(function () {}, "prototype", {
            value: 42,
            writable: !1,
          }).prototype !== 42
        );
      });
  }),
  V = t((e, t) => {
    var n = x(),
      r = String,
      i = TypeError;
    t.exports = function (e) {
      if (n(e)) return e;
      throw new i(r(e) + ` is not an object`);
    };
  }),
  H = t((e) => {
    var t = l(),
      n = R(),
      r = B(),
      i = V(),
      a = ie(),
      o = TypeError,
      s = Object.defineProperty,
      c = Object.getOwnPropertyDescriptor,
      u = `enumerable`,
      d = `configurable`,
      f = `writable`;
    e.f = t
      ? r
        ? function (e, t, n) {
            if (
              (i(e),
              (t = a(t)),
              i(n),
              typeof e == `function` &&
                t === `prototype` &&
                `value` in n &&
                f in n &&
                !n[f])
            ) {
              var r = c(e, t);
              r &&
                r[f] &&
                ((e[t] = n.value),
                (n = {
                  configurable: d in n ? n[d] : r[d],
                  enumerable: u in n ? n[u] : r[u],
                  writable: !1,
                }));
            }
            return s(e, t, n);
          }
        : s
      : function (e, t, r) {
          if ((i(e), (t = a(t)), i(r), n))
            try {
              return s(e, t, r);
            } catch {}
          if (`get` in r || `set` in r) throw new o(`Accessors not supported`);
          return (`value` in r && (e[t] = r.value), e);
        };
  }),
  U = t((e, t) => {
    var n = l(),
      r = H(),
      i = p();
    t.exports = n
      ? function (e, t, n) {
          return r.f(e, t, i(1, n));
        }
      : function (e, t, n) {
          return ((e[t] = n), e);
        };
  }),
  oe = t((e, t) => {
    var n = l(),
      r = F(),
      i = Function.prototype,
      a = n && Object.getOwnPropertyDescriptor,
      o = r(i, `name`);
    t.exports = {
      EXISTS: o,
      PROPER: o && function () {}.name === `something`,
      CONFIGURABLE: o && (!n || (n && a(i, `name`).configurable)),
    };
  }),
  se = t((e, t) => {
    var n = m(),
      r = b(),
      i = M(),
      a = n(Function.toString);
    (r(i.inspectSource) ||
      (i.inspectSource = function (e) {
        return a(e);
      }),
      (t.exports = i.inspectSource));
  }),
  ce = t((e, t) => {
    var n = s(),
      r = b(),
      i = n.WeakMap;
    t.exports = r(i) && /native code/.test(String(i));
  }),
  W = t((e, t) => {
    var n = N(),
      r = I(),
      i = n(`keys`);
    t.exports = function (e) {
      return i[e] || (i[e] = r(e));
    };
  }),
  G = t((e, t) => {
    t.exports = {};
  }),
  le = t((e, t) => {
    var n = ce(),
      r = s(),
      i = x(),
      a = U(),
      o = F(),
      c = M(),
      l = W(),
      u = G(),
      d = `Object already initialized`,
      f = r.TypeError,
      p = r.WeakMap,
      m,
      h,
      g,
      _ = function (e) {
        return g(e) ? h(e) : m(e, {});
      },
      v = function (e) {
        return function (t) {
          var n;
          if (!i(t) || (n = h(t)).type !== e)
            throw new f(`Incompatible receiver, ` + e + ` required`);
          return n;
        };
      };
    if (n || c.state) {
      var y = (c.state ||= new p());
      ((y.get = y.get),
        (y.has = y.has),
        (y.set = y.set),
        (m = function (e, t) {
          if (y.has(e)) throw new f(d);
          return ((t.facade = e), y.set(e, t), t);
        }),
        (h = function (e) {
          return y.get(e) || {};
        }),
        (g = function (e) {
          return y.has(e);
        }));
    } else {
      var b = l(`state`);
      ((u[b] = !0),
        (m = function (e, t) {
          if (o(e, b)) throw new f(d);
          return ((t.facade = e), a(e, b, t), t);
        }),
        (h = function (e) {
          return o(e, b) ? e[b] : {};
        }),
        (g = function (e) {
          return o(e, b);
        }));
    }
    t.exports = { set: m, get: h, has: g, enforce: _, getterFor: v };
  }),
  ue = t((e, t) => {
    var n = m(),
      r = c(),
      i = b(),
      a = F(),
      o = l(),
      s = oe().CONFIGURABLE,
      u = se(),
      d = le(),
      f = d.enforce,
      p = d.get,
      h = String,
      g = Object.defineProperty,
      _ = n(``.slice),
      v = n(``.replace),
      y = n([].join),
      x =
        o &&
        !r(function () {
          return g(function () {}, `length`, { value: 8 }).length !== 8;
        }),
      S = String(String).split(`String`),
      C = (t.exports = function (e, t, n) {
        (_(h(t), 0, 7) === `Symbol(` &&
          (t = `[` + v(h(t), /^Symbol\(([^)]*)\).*$/, `$1`) + `]`),
          n && n.getter && (t = `get ` + t),
          n && n.setter && (t = `set ` + t),
          (!a(e, `name`) || (s && e.name !== t)) &&
            (o ? g(e, `name`, { value: t, configurable: !0 }) : (e.name = t)),
          x &&
            n &&
            a(n, `arity`) &&
            e.length !== n.arity &&
            g(e, `length`, { value: n.arity }));
        try {
          n && a(n, `constructor`) && n.constructor
            ? o && g(e, `prototype`, { writable: !1 })
            : (e.prototype &&= void 0);
        } catch {}
        var r = f(e);
        return (
          a(r, `source`) || (r.source = y(S, typeof t == `string` ? t : ``)),
          e
        );
      });
    Function.prototype.toString = C(function () {
      return (i(this) && p(this).source) || u(this);
    }, `toString`);
  }),
  de = t((e, t) => {
    var n = b(),
      r = H(),
      i = ue(),
      a = j();
    t.exports = function (e, t, o, s) {
      s ||= {};
      var c = s.enumerable,
        l = s.name === void 0 ? t : s.name;
      if ((n(o) && i(o, l, s), s.global)) c ? (e[t] = o) : a(t, o);
      else {
        try {
          s.unsafe ? e[t] && (c = !0) : delete e[t];
        } catch {}
        c
          ? (e[t] = o)
          : r.f(e, t, {
              value: o,
              enumerable: !1,
              configurable: !s.nonConfigurable,
              writable: !s.nonWritable,
            });
      }
      return e;
    };
  }),
  fe = t((e, t) => {
    var n = Math.ceil,
      r = Math.floor;
    t.exports =
      Math.trunc ||
      function (e) {
        var t = +e;
        return (t > 0 ? r : n)(t);
      };
  }),
  K = t((e, t) => {
    var n = fe();
    t.exports = function (e) {
      var t = +e;
      return t !== t || t === 0 ? 0 : n(t);
    };
  }),
  pe = t((e, t) => {
    var n = K(),
      r = Math.max,
      i = Math.min;
    t.exports = function (e, t) {
      var a = n(e);
      return a < 0 ? r(a + t, 0) : i(a, t);
    };
  }),
  me = t((e, t) => {
    var n = K(),
      r = Math.min;
    t.exports = function (e) {
      var t = n(e);
      return t > 0 ? r(t, 9007199254740991) : 0;
    };
  }),
  q = t((e, t) => {
    var n = me();
    t.exports = function (e) {
      return n(e.length);
    };
  }),
  he = t((e, t) => {
    var n = y(),
      r = pe(),
      i = q(),
      a = function (e) {
        return function (t, a, o) {
          var s = n(t),
            c = i(s);
          if (c === 0) return !e && -1;
          var l = r(o, c),
            u;
          if (e && a !== a) {
            for (; c > l; ) if (((u = s[l++]), u !== u)) return !0;
          } else
            for (; c > l; l++)
              if ((e || l in s) && s[l] === a) return e || l || 0;
          return !e && -1;
        };
      };
    t.exports = { includes: a(!0), indexOf: a(!1) };
  }),
  J = t((e, t) => {
    var n = m(),
      r = F(),
      i = y(),
      a = he().indexOf,
      o = G(),
      s = n([].push);
    t.exports = function (e, t) {
      var n = i(e),
        c = 0,
        l = [],
        u;
      for (u in n) !r(o, u) && r(n, u) && s(l, u);
      for (; t.length > c; ) r(n, (u = t[c++])) && (~a(l, u) || s(l, u));
      return l;
    };
  }),
  Y = t((e, t) => {
    t.exports = [
      `constructor`,
      `hasOwnProperty`,
      `isPrototypeOf`,
      `propertyIsEnumerable`,
      `toLocaleString`,
      `toString`,
      `valueOf`,
    ];
  }),
  ge = t((e) => {
    var t = J(),
      n = Y().concat(`length`, `prototype`);
    e.f =
      Object.getOwnPropertyNames ||
      function (e) {
        return t(e, n);
      };
  }),
  _e = t((e) => {
    e.f = Object.getOwnPropertySymbols;
  }),
  ve = t((e, t) => {
    var n = S(),
      r = m(),
      i = ge(),
      a = _e(),
      o = V(),
      s = r([].concat);
    t.exports =
      n(`Reflect`, `ownKeys`) ||
      function (e) {
        var t = i.f(o(e)),
          n = a.f;
        return n ? s(t, n(e)) : t;
      };
  }),
  ye = t((e, t) => {
    var n = F(),
      r = ve(),
      i = z(),
      a = H();
    t.exports = function (e, t, o) {
      for (var s = r(t), c = a.f, l = i.f, u = 0; u < s.length; u++) {
        var d = s[u];
        !n(e, d) && !(o && n(o, d)) && c(e, d, l(t, d));
      }
    };
  }),
  be = t((e, t) => {
    var n = c(),
      r = b(),
      i = /#|\.prototype\./,
      a = function (e, t) {
        var i = s[o(e)];
        return i === u ? !0 : i === l ? !1 : r(t) ? n(t) : !!t;
      },
      o = (a.normalize = function (e) {
        return String(e).replace(i, `.`).toLowerCase();
      }),
      s = (a.data = {}),
      l = (a.NATIVE = `N`),
      u = (a.POLYFILL = `P`);
    t.exports = a;
  }),
  X = t((e, t) => {
    var n = s(),
      r = z().f,
      i = U(),
      a = de(),
      o = j(),
      c = ye(),
      l = be();
    t.exports = function (e, t) {
      var s = e.target,
        u = e.global,
        d = e.stat,
        f,
        p = u ? n : d ? n[s] || o(s, {}) : n[s] && n[s].prototype,
        m,
        h,
        g,
        _;
      if (p)
        for (m in t) {
          if (
            ((g = t[m]),
            e.dontCallGetSet ? ((_ = r(p, m)), (h = _ && _.value)) : (h = p[m]),
            (f = l(u ? m : s + (d ? `.` : `#`) + m, e.forced)),
            !f && h !== void 0)
          ) {
            if (typeof g == typeof h) continue;
            c(g, h);
          }
          ((e.sham || (h && h.sham)) && i(g, `sham`, !0), a(p, m, g, e));
        }
    };
  }),
  xe = t((e, t) => {
    var n = h(),
      r = m();
    t.exports = function (e) {
      if (n(e) === `Function`) return r(e);
    };
  }),
  Se = t((e, t) => {
    var n = xe(),
      r = A(),
      i = u(),
      a = n(n.bind);
    t.exports = function (e, t) {
      return (
        r(e),
        t === void 0
          ? e
          : i
            ? a(e, t)
            : function () {
                return e.apply(t, arguments);
              }
      );
    };
  }),
  Ce = t((e, t) => {
    var n = Se(),
      r = g(),
      i = P(),
      a = q(),
      o = function (e) {
        var t = e === 1;
        return function (o, s, c) {
          for (var l = i(o), u = r(l), d = a(u), f = n(s, c), p, m; d-- > 0; )
            if (((p = u[d]), (m = f(p, d, l)), m))
              switch (e) {
                case 0:
                  return p;
                case 1:
                  return d;
              }
          return t ? -1 : void 0;
        };
      };
    t.exports = { findLast: o(0), findLastIndex: o(1) };
  }),
  we = t((e, t) => {
    var n = J(),
      r = Y();
    t.exports =
      Object.keys ||
      function (e) {
        return n(e, r);
      };
  }),
  Te = t((e) => {
    var t = l(),
      n = B(),
      r = H(),
      i = V(),
      a = y(),
      o = we();
    e.f =
      t && !n
        ? Object.defineProperties
        : function (e, t) {
            i(e);
            for (var n = a(t), s = o(t), c = s.length, l = 0, u; c > l; )
              r.f(e, (u = s[l++]), n[u]);
            return e;
          };
  }),
  Ee = t((e, t) => {
    t.exports = S()(`document`, `documentElement`);
  }),
  De = t((e, t) => {
    var n = V(),
      r = Te(),
      i = Y(),
      a = G(),
      o = Ee(),
      s = ae(),
      c = W(),
      l = `>`,
      u = `<`,
      d = `prototype`,
      f = `script`,
      p = c(`IE_PROTO`),
      m = function () {},
      h = function (e) {
        return u + f + l + e + u + `/` + f + l;
      },
      g = function (e) {
        (e.write(h(``)), e.close());
        var t = e.parentWindow.Object;
        return ((e = null), t);
      },
      _ = function () {
        var e = s(`iframe`),
          t = `java` + f + `:`,
          n;
        return (
          (e.style.display = `none`),
          o.appendChild(e),
          (e.src = String(t)),
          (n = e.contentWindow.document),
          n.open(),
          n.write(h(`document.F=Object`)),
          n.close(),
          n.F
        );
      },
      v,
      y = function () {
        try {
          v = new ActiveXObject(`htmlfile`);
        } catch {}
        y = typeof document < `u` ? (document.domain && v ? g(v) : _()) : g(v);
        for (var e = i.length; e--; ) delete y[d][i[e]];
        return y();
      };
    ((a[p] = !0),
      (t.exports =
        Object.create ||
        function (e, t) {
          var i;
          return (
            e === null
              ? (i = y())
              : ((m[d] = n(e)), (i = new m()), (m[d] = null), (i[p] = e)),
            t === void 0 ? i : r.f(i, t)
          );
        }));
  }),
  Z = t((e, t) => {
    var n = L(),
      r = De(),
      i = H().f,
      a = n(`unscopables`),
      o = Array.prototype;
    (o[a] === void 0 && i(o, a, { configurable: !0, value: r(null) }),
      (t.exports = function (e) {
        o[a][e] = !0;
      }));
  }),
  Q = t(() => {
    var e = X(),
      t = Ce().findLast,
      n = Z();
    (e(
      { target: `Array`, proto: !0 },
      {
        findLast: function (e) {
          return t(this, e, arguments.length > 1 ? arguments[1] : void 0);
        },
      },
    ),
      n(`findLast`));
  }),
  Oe = t(() => {
    Q();
  }),
  ke = t((e, t) => {
    var n = s(),
      r = m();
    t.exports = function (e, t) {
      return r(n[e].prototype[t]);
    };
  }),
  Ae = t((e, t) => {
    (Q(), (t.exports = ke()(`Array`, `findLast`)));
  }),
  je = t((e, t) => {
    t.exports = Ae();
  }),
  Me = t((e, t) => {
    (Oe(), (t.exports = je()));
  }),
  Ne = t((e, t) => {
    var n = k(),
      r = TypeError;
    t.exports = function (e, t) {
      if (!delete e[t])
        throw new r(`Cannot delete property ` + n(t) + ` of ` + n(e));
    };
  }),
  Pe = t((e, t) => {
    var n = L()(`toStringTag`),
      r = {};
    ((r[n] = `z`), (t.exports = String(r) === `[object z]`));
  }),
  Fe = t((e, t) => {
    var n = Pe(),
      r = b(),
      i = h(),
      a = L()(`toStringTag`),
      o = Object,
      s =
        i(
          (function () {
            return arguments;
          })(),
        ) === `Arguments`,
      c = function (e, t) {
        try {
          return e[t];
        } catch {}
      };
    t.exports = n
      ? i
      : function (e) {
          var t, n, l;
          return e === void 0
            ? `Undefined`
            : e === null
              ? `Null`
              : typeof (n = c((t = o(e)), a)) == `string`
                ? n
                : s
                  ? i(t)
                  : (l = i(t)) === `Object` && r(t.callee)
                    ? `Arguments`
                    : l;
        };
  }),
  Ie = t((e, t) => {
    var n = Fe(),
      r = String;
    t.exports = function (e) {
      if (n(e) === `Symbol`)
        throw TypeError(`Cannot convert a Symbol value to a string`);
      return r(e);
    };
  }),
  Le = t((e, t) => {
    t.exports = m()([].slice);
  }),
  Re = t((e, t) => {
    var n = Le(),
      r = Math.floor,
      i = function (e, t) {
        var a = e.length;
        if (a < 8)
          for (var o = 1, s, c; o < a; ) {
            for (c = o, s = e[o]; c && t(e[c - 1], s) > 0; ) e[c] = e[--c];
            c !== o++ && (e[c] = s);
          }
        else
          for (
            var l = r(a / 2),
              u = i(n(e, 0, l), t),
              d = i(n(e, l), t),
              f = u.length,
              p = d.length,
              m = 0,
              h = 0;
            m < f || h < p;

          )
            e[m + h] =
              m < f && h < p
                ? t(u[m], d[h]) <= 0
                  ? u[m++]
                  : d[h++]
                : m < f
                  ? u[m++]
                  : d[h++];
        return e;
      };
    t.exports = i;
  }),
  ze = t((e, t) => {
    var n = c();
    t.exports = function (e, t) {
      var r = [][e];
      return (
        !!r &&
        n(function () {
          r.call(
            null,
            t ||
              function () {
                return 1;
              },
            1,
          );
        })
      );
    };
  }),
  Be = t((e, t) => {
    var n = w().match(/firefox\/(\d+)/i);
    t.exports = !!n && +n[1];
  }),
  Ve = t((e, t) => {
    var n = w();
    t.exports = /MSIE|Trident/.test(n);
  }),
  He = t((e, t) => {
    var n = w().match(/AppleWebKit\/(\d+)\./);
    t.exports = !!n && +n[1];
  }),
  Ue = t(() => {
    var e = X(),
      t = m(),
      n = A(),
      r = P(),
      i = q(),
      a = Ne(),
      o = Ie(),
      s = c(),
      l = Re(),
      u = ze(),
      d = Be(),
      f = Ve(),
      p = T(),
      h = He(),
      g = [],
      _ = t(g.sort),
      v = t(g.push),
      y = s(function () {
        g.sort(void 0);
      }),
      b = s(function () {
        g.sort(null);
      }),
      x = u(`sort`),
      S = !s(function () {
        if (p) return p < 70;
        if (!(d && d > 3)) {
          if (f) return !0;
          if (h) return h < 603;
          for (var e = ``, t = 65, n, r, i; t < 76; t++) {
            switch (((n = String.fromCharCode(t)), t)) {
              case 66:
              case 69:
              case 70:
              case 72:
                r = 3;
                break;
              case 68:
              case 71:
                r = 4;
                break;
              default:
                r = 2;
            }
            for (i = 0; i < 47; i++) g.push({ k: n + i, v: r });
          }
          for (
            g.sort(function (e, t) {
              return t.v - e.v;
            }),
              i = 0;
            i < g.length;
            i++
          )
            ((n = g[i].k.charAt(0)), e.charAt(e.length - 1) !== n && (e += n));
          return e !== `DGBEFHACIJK`;
        }
      }),
      C = y || !b || !x || !S,
      w = function (e) {
        return function (t, n) {
          return n === void 0
            ? -1
            : t === void 0
              ? 1
              : e === void 0
                ? o(t) > o(n)
                  ? 1
                  : -1
                : +e(t, n) || 0;
        };
      };
    e(
      { target: `Array`, proto: !0, forced: C },
      {
        sort: function (e) {
          e !== void 0 && n(e);
          var t = r(this);
          if (S) return e === void 0 ? _(t) : _(t, e);
          for (var o = [], s = i(t), c, u = 0; u < s; u++) u in t && v(o, t[u]);
          for (l(o, w(e)), c = i(o), u = 0; u < c; ) t[u] = o[u++];
          for (; u < s; ) a(t, u++);
          return t;
        },
      },
    );
  }),
  We = t((e, t) => {
    var n = q();
    t.exports = function (e, t, r) {
      for (
        var i = 0, a = arguments.length > 2 ? r : n(t), o = new e(a);
        a > i;

      )
        o[i] = t[i++];
      return o;
    };
  }),
  Ge = t((e, t) => {
    var n = s();
    t.exports = function (e, t) {
      var r = n[e],
        i = r && r.prototype;
      return i && i[t];
    };
  }),
  Ke = t(() => {
    var e = X(),
      t = m(),
      n = A(),
      r = y(),
      i = We(),
      a = Ge(),
      o = Z(),
      s = Array,
      c = t(a(`Array`, `sort`));
    (e(
      { target: `Array`, proto: !0 },
      {
        toSorted: function (e) {
          return (e !== void 0 && n(e), c(i(s, r(this)), e));
        },
      },
    ),
      o(`toSorted`));
  }),
  qe = t((e, t) => {
    (Ue(), Ke(), (t.exports = ke()(`Array`, `toSorted`)));
  }),
  Je = t((e, t) => {
    t.exports = qe();
  }),
  Ye = t(() => {
    Ke();
  }),
  Xe = t((e, t) => {
    var n = Je();
    (Ye(), (t.exports = n));
  });
function Ze() {
  return (Ze = e(() => {
    (Me(), Xe());
  }))();
}
function Qe(e) {
  let t = (0, $e.c)(8),
    {
      children: n,
      linkComponent: r,
      allowedWidgetTypes: i,
      radixPortalContainer: a,
      hydrationSafe: s,
    } = e,
    c = r === void 0 ? `a` : r,
    l = i === void 0 ? `GA` : i,
    u = s !== void 0 && s,
    d;
  t[0] !== l || t[1] !== u || t[2] !== c || t[3] !== a
    ? ((d = {
        linkComponent: c,
        allowedWidgetTypes: l,
        radixPortalContainer: a,
        hydrationSafe: u,
      }),
      (t[0] = l),
      (t[1] = u),
      (t[2] = c),
      (t[3] = a),
      (t[4] = d))
    : (d = t[4]);
  let f;
  return (
    t[5] !== n || t[6] !== d
      ? ((f = (0, et.jsx)(o.Provider, { value: d, children: n })),
        (t[5] = n),
        (t[6] = d),
        (t[7] = f))
      : (f = t[7]),
    f
  );
}
var $e, et;
function $() {
  return ($ = e(() => {
    (($e = i()), n(), a(), (et = r()));
  }))();
}
function tt() {
  return (tt = e(() => {
    (Ze(), $());
  }))();
}
function nt() {
  return (nt = e(() => {
    tt();
  }))();
}
export { Qe as n, $ as r, nt as t };
//# sourceMappingURL=PlatformUIKitProvider-640386cd109b.js.map
