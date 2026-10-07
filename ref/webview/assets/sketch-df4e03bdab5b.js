import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as r,
  Ucn as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { YFn as s } from "./app-initial-69cd8dbddec5.js";
function c(e) {
  let t = e.getSnapshot(),
    n = t;
  return () => {
    let r = e.getSnapshot();
    return r === t ? n : ((t = r), u(n, r) || (n = r), n);
  };
}
function l(e, t) {
  if (e === t || e.objects === t.objects) return !1;
  let n = (e) =>
      e.kind !== `text` && e.kind !== `comment` && e.kind !== `eraser`,
    r = e.objects.filter(n),
    i = t.objects.filter(n);
  return r.length !== i.length || r.some((e, t) => e !== i[t]);
}
function u(e, t) {
  if (
    !e.hasActiveGesture ||
    !t.hasActiveGesture ||
    e.preview == null ||
    t.preview == null ||
    e.preview.object.kind !== t.preview.object.kind ||
    e.preview.replaceObjectId != null ||
    t.preview.replaceObjectId != null ||
    e.snapGuides.length !== 0 ||
    t.snapGuides.length !== 0
  )
    return !1;
  let n = t.preview.object.kind,
    r;
  switch (n) {
    case `stroke`:
    case `eraser`:
      r = [`points`];
      break;
    case `line`:
    case `arrow`:
      r = [`from`, `to`];
      break;
    case `rectangle`:
    case `ellipse`:
    case `triangle`:
    case `diamond`:
    case `star`:
    case `heart`:
      r = [`bounds`];
      break;
    case `comment`:
    case `text`:
    case `ink`:
      return !1;
  }
  if (n === `eraser`) {
    let n = e.erasurePreview ?? e.document,
      r = t.erasurePreview ?? t.document;
    if (!f(n, r, `objects`)) return !1;
    let i = d(n),
      a = d(r);
    if (i.length !== a.length || i.some((e, t) => e !== a[t])) return !1;
  }
  return (
    f(
      e,
      t,
      `preview`,
      `snapGuides`,
      ...(n === `eraser` ? [`erasurePreview`] : []),
    ) &&
    f(e.preview, t.preview, `object`) &&
    f(e.preview.object, t.preview.object, ...r)
  );
}
function d(e) {
  let t = p.get(e);
  return (
    t ??
      ((t = e.objects.filter((e) => e.kind === `text` || e.kind === `comment`)),
      p.set(e, t)),
    t
  );
}
function f(e, t, ...n) {
  let r = Object.keys(e);
  return (
    r.length === Object.keys(t).length &&
    r.every(
      (r) =>
        Object.prototype.hasOwnProperty.call(t, r) &&
        (n.includes(r) || Object.is(e[r], t[r])),
    )
  );
}
var p;
function m() {
  return (m = e(() => {
    p = new WeakMap();
  }))();
}
function h(e, t) {
  let n = C.get(e),
    r = e.at(-1);
  if (n?.width === t && n.pointCount === e.length && n.lastPoint === r)
    return n.points;
  let i = [];
  for (let n = 0; n < e.length; n += 1) i.push(...g(e, n, t));
  return (
    C.set(e, { width: t, pointCount: e.length, lastPoint: r, points: i }),
    i
  );
}
function g(e, t, n) {
  let r = _(e, t, n);
  if (r == null) return [];
  let i = r.breakBefore === !0 ? void 0 : _(e, t - 1, n),
    a = _(e, t + 1, n),
    o = a?.breakBefore === !0 ? void 0 : a;
  if (i == null && o == null) return [r];
  let s = i == null ? r : v(i, r),
    c = o == null ? r : v(r, o),
    l = s.pressure != null || r.pressure != null || c.pressure != null,
    u = s.pressure ?? 1,
    d = r.pressure ?? 1,
    f = c.pressure ?? 1,
    p = Math.hypot(s.x - 2 * r.x + c.x, s.y - 2 * r.y + c.y),
    m = Math.abs(u - 2 * d + f),
    h = y(s, r, c)
      ? 1
      : Math.min(
          S,
          Math.max(1, Math.ceil(Math.sqrt(Math.max(p / (4 * b), m / (4 * x))))),
        ),
    g = i == null ? [r] : [];
  for (let e = 1; e < h; e += 1) {
    let t = e / h,
      n = (1 - t) ** 2,
      i = 2 * (1 - t) * t,
      a = t ** 2;
    g.push({
      x: n * s.x + i * r.x + a * c.x,
      y: n * s.y + i * r.y + a * c.y,
      ...(l ? { pressure: n * u + i * d + a * f } : {}),
    });
  }
  return (g.push(c), g);
}
function _(e, t, n) {
  let r = e[t],
    i = e[t - 1],
    a = e[t + 1];
  if (
    r == null ||
    r.breakBefore === !0 ||
    i == null ||
    a == null ||
    a.breakBefore === !0
  )
    return r;
  let o = (i.x - 2 * r.x + a.x) / 4,
    s = (i.y - 2 * r.y + a.y) / 4,
    c = Math.hypot(o, s),
    l = c > n / 2 ? n / 2 / c : 1;
  return { ...r, x: r.x + o * l, y: r.y + s * l };
}
function v(e, t) {
  return {
    x: (e.x + t.x) / 2,
    y: (e.y + t.y) / 2,
    ...(e.pressure != null || t.pressure != null
      ? { pressure: ((e.pressure ?? 1) + (t.pressure ?? 1)) / 2 }
      : {}),
  };
}
function y(e, t, n) {
  let r = n.x - e.x,
    i = n.y - e.y,
    a = (n.pressure ?? 1) - (e.pressure ?? 1),
    o = t.x - e.x,
    s = t.y - e.y,
    c = (t.pressure ?? 1) - (e.pressure ?? 1),
    l = Math.max(Math.abs(r), Math.abs(i), Math.abs(a));
  if (l === 0) return o === 0 && s === 0 && c === 0;
  let u = l === Math.abs(r) ? o / r : l === Math.abs(i) ? s / i : c / a,
    d = 2 ** -52 * 16;
  return (
    u >= 0 &&
    u <= 1 &&
    Math.abs(o - u * r) <= d * Math.max(1, Math.abs(r)) &&
    Math.abs(s - u * i) <= d * Math.max(1, Math.abs(i)) &&
    Math.abs(c - u * a) <= d
  );
}
var b, x, S, C;
function w() {
  return (w = e(() => {
    ((b = 0.025), (x = 0.01), (S = 512), (C = new WeakMap()));
  }))();
}
var T = n((e, t) => {
  (function (e, n) {
    e ||= s();
    var r = e.window,
      i = e.document,
      a = new (function () {
        var e = /^(statics|enumerable|beans|preserve)$/,
          t = [],
          r = t.slice,
          i = Object.create,
          a = Object.getOwnPropertyDescriptor,
          o = Object.defineProperty,
          s =
            t.forEach ||
            function (e, t) {
              for (var n = 0, r = this.length; n < r; n++)
                e.call(t, this[n], n, this);
            },
          c = function (e, t) {
            for (var n in this)
              this.hasOwnProperty(n) && e.call(t, this[n], n, this);
          },
          l =
            Object.assign ||
            function (e) {
              for (var t = 1, n = arguments.length; t < n; t++) {
                var r = arguments[t];
                for (var i in r) r.hasOwnProperty(i) && (e[i] = r[i]);
              }
              return e;
            },
          u = function (e, t, n) {
            if (e) {
              var r = a(e, `length`);
              (r && typeof r.value == `number` ? s : c).call(e, t, (n ||= e));
            }
            return n;
          };
        function d(t, n, r, i, s) {
          var c = {};
          function l(e, l) {
            ((l ||= (l = a(n, e)) && (l.get ? l : l.value)),
              typeof l == `string` &&
                l[0] === `#` &&
                (l = t[l.substring(1)] || l));
            var u = typeof l == `function`,
              d = l,
              p = s || (u && !l.base) ? (l && l.get ? e in t : t[e]) : null,
              m;
            (!s || !p) &&
              (u && p && (l.base = p),
              u &&
                i !== !1 &&
                (m = e.match(/^([gs]et|is)(([A-Z])(.*))$/)) &&
                (c[m[3].toLowerCase() + m[4]] = m[2]),
              (!d ||
                u ||
                !d.get ||
                typeof d.get != `function` ||
                !f.isPlainObject(d)) &&
                (d = { value: d, writable: !0 }),
              (a(t, e) || { configurable: !0 }).configurable &&
                ((d.configurable = !0), (d.enumerable = r ?? !m)),
              o(t, e, d));
          }
          if (n) {
            for (var u in n) n.hasOwnProperty(u) && !e.test(u) && l(u);
            for (var u in c) {
              var d = c[u],
                p = t[`set` + d],
                m = t[`get` + d] || (p && t[`is` + d]);
              m && (i === !0 || m.length === 0) && l(u, { get: m, set: p });
            }
          }
          return t;
        }
        function f() {
          for (var e = 0, t = arguments.length; e < t; e++) {
            var n = arguments[e];
            n && l(this, n);
          }
          return this;
        }
        return d(f, {
          inject: function (e) {
            if (e) {
              var t = e.statics === !0 ? e : e.statics,
                n = e.beans,
                r = e.preserve;
              (t !== e && d(this.prototype, e, e.enumerable, n, r),
                d(this, t, null, n, r));
            }
            for (var i = 1, a = arguments.length; i < a; i++)
              this.inject(arguments[i]);
            return this;
          },
          extend: function () {
            for (
              var e = this, t, n, r = 0, a, s = arguments.length;
              r < s && !(t && n);
              r++
            )
              ((a = arguments[r]), (t ||= a.initialize), (n ||= a.prototype));
            return (
              (t ||= function () {
                e.apply(this, arguments);
              }),
              (n = t.prototype = n || i(this.prototype)),
              o(n, `constructor`, { value: t, writable: !0, configurable: !0 }),
              d(t, this),
              arguments.length && this.inject.apply(t, arguments),
              (t.base = e),
              t
            );
          },
        }).inject({
          enumerable: !1,
          initialize: f,
          set: f,
          inject: function () {
            for (var e = 0, t = arguments.length; e < t; e++) {
              var n = arguments[e];
              n && d(this, n, n.enumerable, n.beans, n.preserve);
            }
            return this;
          },
          extend: function () {
            var e = i(this);
            return e.inject.apply(e, arguments);
          },
          each: function (e, t) {
            return u(this, e, t);
          },
          clone: function () {
            return new this.constructor(this);
          },
          statics: {
            set: l,
            each: u,
            create: i,
            define: o,
            describe: a,
            clone: function (e) {
              return l(new e.constructor(), e);
            },
            isPlainObject: function (e) {
              var t = e != null && e.constructor;
              return t && (t === Object || t === f || t.name === `Object`);
            },
            pick: function (e, t) {
              return e === n ? t : e;
            },
            slice: function (e, t, n) {
              return r.call(e, t, n);
            },
          },
        });
      })();
    (t !== void 0 && (t.exports = a),
      a.inject(
        {
          enumerable: !1,
          toString: function () {
            return this._id == null
              ? `{ ` +
                  a
                    .each(
                      this,
                      function (e, t) {
                        if (!/^_/.test(t)) {
                          var n = typeof e;
                          this.push(
                            t +
                              `: ` +
                              (n === `number`
                                ? d.instance.number(e)
                                : n === `string`
                                  ? `'` + e + `'`
                                  : e),
                          );
                        }
                      },
                      [],
                    )
                    .join(`, `) +
                  ` }`
              : (this._class || `Object`) +
                  (this._name ? ` '` + this._name + `'` : ` @` + this._id);
          },
          getClassName: function () {
            return this._class || ``;
          },
          importJSON: function (e) {
            return a.importJSON(e, this);
          },
          exportJSON: function (e) {
            return a.exportJSON(this, e);
          },
          toJSON: function () {
            return a.serialize(this);
          },
          set: function (e, t) {
            return (e && a.filter(this, e, t, this._prioritize), this);
          },
        },
        {
          beans: !1,
          statics: {
            exports: {},
            extend: function e() {
              var t = e.base.apply(this, arguments),
                n = t.prototype._class;
              return (n && !a.exports[n] && (a.exports[n] = t), t);
            },
            equals: function (e, t) {
              if (e === t) return !0;
              if (e && e.equals) return e.equals(t);
              if (t && t.equals) return t.equals(e);
              if (e && t && typeof e == `object` && typeof t == `object`) {
                if (Array.isArray(e) && Array.isArray(t)) {
                  var n = e.length;
                  if (n !== t.length) return !1;
                  for (; n--; ) if (!a.equals(e[n], t[n])) return !1;
                } else {
                  var r = Object.keys(e),
                    n = r.length;
                  if (n !== Object.keys(t).length) return !1;
                  for (; n--; ) {
                    var i = r[n];
                    if (!(t.hasOwnProperty(i) && a.equals(e[i], t[i])))
                      return !1;
                  }
                }
                return !0;
              }
              return !1;
            },
            read: function (e, t, r, i) {
              if (this === a) {
                var o = this.peek(e, t);
                return (e.__index++, o);
              }
              var s = this.prototype,
                c = s._readIndex,
                l = t || (c && e.__index) || 0,
                u = e.length,
                d = e[l];
              if (
                ((i ||= u - l),
                d instanceof this || (r && r.readNull && d == null && i <= 1))
              )
                return (
                  c && (e.__index = l + 1),
                  d && r && r.clone ? d.clone() : d
                );
              if (
                ((d = a.create(s)),
                c && (d.__read = !0),
                (d =
                  d.initialize.apply(
                    d,
                    l > 0 || l + i < u ? a.slice(e, l, l + i) : e,
                  ) || d),
                c)
              ) {
                e.__index = l + d.__read;
                var f = d.__filtered;
                (f && ((e.__filtered = f), (d.__filtered = n)), (d.__read = n));
              }
              return d;
            },
            peek: function (e, t) {
              return e[(e.__index = t || e.__index || 0)];
            },
            remain: function (e) {
              return e.length - (e.__index || 0);
            },
            readList: function (e, t, n, r) {
              for (
                var i = [], a, o = t || 0, s = r ? o + r : e.length, c = o;
                c < s;
                c++
              )
                i.push(
                  Array.isArray((a = e[c]))
                    ? this.read(a, 0, n)
                    : this.read(e, c, n, 1),
                );
              return i;
            },
            readNamed: function (e, t, r, i, o) {
              var s = this.getNamed(e, t),
                c = s !== n;
              if (c) {
                var l = e.__filtered;
                if (!l) {
                  var u = this.getSource(e);
                  ((l = e.__filtered = a.create(u)), (l.__unfiltered = u));
                }
                l[t] = n;
              }
              return this.read(c ? [s] : e, r, i, o);
            },
            readSupported: function (e, t) {
              var r = this.getSource(e),
                i = this,
                a = !1;
              return (
                r &&
                  Object.keys(r).forEach(function (r) {
                    if (r in t) {
                      var o = i.readNamed(e, r);
                      (o !== n && (t[r] = o), (a = !0));
                    }
                  }),
                a
              );
            },
            getSource: function (e) {
              var t = e.__source;
              if (t === n) {
                var r = e.length === 1 && e[0];
                t = e.__source = r && a.isPlainObject(r) ? r : null;
              }
              return t;
            },
            getNamed: function (e, t) {
              var n = this.getSource(e);
              if (n) return t ? n[t] : e.__filtered || n;
            },
            hasNamed: function (e, t) {
              return !!this.getNamed(e, t);
            },
            filter: function (e, t, r, i) {
              var a;
              function o(i) {
                if (!(r && i in r) && !(a && i in a)) {
                  var o = t[i];
                  o !== n && (e[i] = o);
                }
              }
              if (i) {
                for (var s = {}, c = 0, l, u = i.length; c < u; c++)
                  (l = i[c]) in t && (o(l), (s[l] = !0));
                a = s;
              }
              return (Object.keys(t.__unfiltered || t).forEach(o), e);
            },
            isPlainValue: function (e, t) {
              return (
                a.isPlainObject(e) ||
                Array.isArray(e) ||
                (t && typeof e == `string`)
              );
            },
            serialize: function (e, t, n, r) {
              t ||= {};
              var i = !r,
                o;
              if (
                (i &&
                  ((t.formatter = new d(t.precision)),
                  (r = {
                    length: 0,
                    definitions: {},
                    references: {},
                    add: function (e, t) {
                      var n = `#` + e._id,
                        r = this.references[n];
                      if (!r) {
                        this.length++;
                        var i = t.call(e),
                          a = e._class;
                        (a && i[0] !== a && i.unshift(a),
                          (this.definitions[n] = i),
                          (r = this.references[n] = [n]));
                      }
                      return r;
                    },
                  })),
                e && e._serialize)
              ) {
                o = e._serialize(t, r);
                var s = e._class;
                s &&
                  !e._compactSerialize &&
                  (i || !n) &&
                  o[0] !== s &&
                  o.unshift(s);
              } else if (Array.isArray(e)) {
                o = [];
                for (var c = 0, l = e.length; c < l; c++)
                  o[c] = a.serialize(e[c], t, n, r);
              } else if (a.isPlainObject(e)) {
                o = {};
                for (var u = Object.keys(e), c = 0, l = u.length; c < l; c++) {
                  var f = u[c];
                  o[f] = a.serialize(e[f], t, n, r);
                }
              } else
                o =
                  typeof e == `number` ? t.formatter.number(e, t.precision) : e;
              return i && r.length > 0 ? [[`dictionary`, r.definitions], o] : o;
            },
            deserialize: function (e, t, n, r, i) {
              var o = e,
                s = !n,
                c = s && e && e.length && e[0][0] === `dictionary`;
              if (((n ||= {}), Array.isArray(e))) {
                var l = e[0],
                  u = l === `dictionary`;
                if (e.length == 1 && /^#/.test(l)) return n.dictionary[l];
                ((l = a.exports[l]), (o = []));
                for (var d = +!!l, f = e.length; d < f; d++)
                  o.push(a.deserialize(e[d], t, n, u, c));
                if (l) {
                  var p = o;
                  o = t ? t(l, p, s || i) : new l(p);
                }
              } else if (a.isPlainObject(e))
                for (var m in ((o = {}), r && (n.dictionary = o), e))
                  o[m] = a.deserialize(e[m], t, n);
              return c ? o[1] : o;
            },
            exportJSON: function (e, t) {
              var n = a.serialize(e, t);
              return t && t.asString == 0 ? n : JSON.stringify(n);
            },
            importJSON: function (e, t) {
              return a.deserialize(
                typeof e == `string` ? JSON.parse(e) : e,
                function (e, n, r) {
                  var i = r && t && t.constructor === e,
                    o = i ? t : a.create(e.prototype);
                  if (
                    n.length === 1 &&
                    o instanceof C &&
                    (i || !(o instanceof T))
                  ) {
                    var s = n[0];
                    a.isPlainObject(s) &&
                      ((s.insert = !1), i && (n = n.concat([C.INSERT])));
                  }
                  return ((i ? o.set : e).apply(o, n), i && (t = null), o);
                },
              );
            },
            push: function (e, t) {
              var n = t.length;
              if (n < 4096) e.push.apply(e, t);
              else {
                var r = e.length;
                e.length += n;
                for (var i = 0; i < n; i++) e[r + i] = t[i];
              }
              return e;
            },
            splice: function (e, t, r, i) {
              var o = t && t.length,
                s = r === n;
              ((r = s ? e.length : r), r > e.length && (r = e.length));
              for (var c = 0; c < o; c++) t[c]._index = r + c;
              if (s) return (a.push(e, t), []);
              var l = [r, i];
              t && a.push(l, t);
              for (
                var u = e.splice.apply(e, l), c = 0, d = u.length;
                c < d;
                c++
              )
                u[c]._index = n;
              for (var c = r + o, d = e.length; c < d; c++) e[c]._index = c;
              return u;
            },
            capitalize: function (e) {
              return e.replace(/\b[a-z]/g, function (e) {
                return e.toUpperCase();
              });
            },
            camelize: function (e) {
              return e.replace(/-(.)/g, function (e, t) {
                return t.toUpperCase();
              });
            },
            hyphenate: function (e) {
              return e.replace(/([a-z])([A-Z])/g, `$1-$2`).toLowerCase();
            },
          },
        },
      ));
    var o = {
        on: function (e, t) {
          if (typeof e != `string`)
            a.each(
              e,
              function (e, t) {
                this.on(t, e);
              },
              this,
            );
          else {
            var n = this._eventTypes,
              r = n && n[e],
              i = (this._callbacks = this._callbacks || {});
            ((i = i[e] = i[e] || []),
              i.indexOf(t) === -1 &&
                (i.push(t),
                r && r.install && i.length === 1 && r.install.call(this, e)));
          }
          return this;
        },
        off: function (e, t) {
          if (typeof e != `string`) {
            a.each(
              e,
              function (e, t) {
                this.off(t, e);
              },
              this,
            );
            return;
          }
          var n = this._eventTypes,
            r = n && n[e],
            i = this._callbacks && this._callbacks[e],
            o;
          return (
            i &&
              (!t || ((o = i.indexOf(t)) !== -1 && i.length === 1)
                ? (r && r.uninstall && r.uninstall.call(this, e),
                  delete this._callbacks[e])
                : o !== -1 && i.splice(o, 1)),
            this
          );
        },
        once: function (e, t) {
          return this.on(e, function n() {
            (t.apply(this, arguments), this.off(e, n));
          });
        },
        emit: function (e, t) {
          var n = this._callbacks && this._callbacks[e];
          if (!n) return !1;
          var r = a.slice(arguments, 1),
            i = t && t.target && !t.currentTarget;
          ((n = n.slice()), i && (t.currentTarget = this));
          for (var o = 0, s = n.length; o < s; o++)
            if (n[o].apply(this, r) == 0) {
              t && t.stop && t.stop();
              break;
            }
          return (i && delete t.currentTarget, !0);
        },
        responds: function (e) {
          return !!(this._callbacks && this._callbacks[e]);
        },
        attach: `#on`,
        detach: `#off`,
        fire: `#emit`,
        _installEvents: function (e) {
          var t = this._eventTypes,
            n = this._callbacks,
            r = e ? `install` : `uninstall`;
          if (t) {
            for (var i in n)
              if (n[i].length > 0) {
                var a = t[i],
                  o = a && a[r];
                o && o.call(this, i);
              }
          }
        },
        statics: {
          inject: function e(t) {
            var n = t._events;
            if (n) {
              var r = {};
              (a.each(n, function (e, n) {
                var i = typeof e == `string`,
                  o = i ? e : n,
                  s = a.capitalize(o),
                  c = o.substring(2).toLowerCase();
                ((r[c] = i ? {} : e),
                  (o = `_` + o),
                  (t[`get` + s] = function () {
                    return this[o];
                  }),
                  (t[`set` + s] = function (e) {
                    var t = this[o];
                    (t && this.off(c, t), e && this.on(c, e), (this[o] = e));
                  }));
              }),
                (t._eventTypes = r));
            }
            return e.base.apply(this, arguments);
          },
        },
      },
      c = a.extend({
        _class: `PaperScope`,
        initialize: function t() {
          ((Q = this),
            (this.settings = new a({
              applyMatrix: !0,
              insertItems: !0,
              handleSize: 4,
              hitTolerance: 0,
            })),
            (this.project = null),
            (this.projects = []),
            (this.tools = []),
            (this._id = t._id++),
            (t._scopes[this._id] = this));
          var n = t.prototype;
          if (!this.support) {
            var r = X.getContext(1, 1) || {};
            ((n.support = {
              nativeDash: `setLineDash` in r || `mozDash` in r,
              nativeBlendModes: se.nativeModes,
            }),
              X.release(r));
          }
          if (!this.agent) {
            var i = e.navigator.userAgent.toLowerCase(),
              o = (/(darwin|win|mac|linux|freebsd|sunos)/.exec(i) || [])[0],
              s = o === `darwin` ? `mac` : o,
              c = (n.agent = n.browser = { platform: s });
            (s && (c[s] = !0),
              i.replace(
                /(opera|chrome|safari|webkit|firefox|msie|trident|atom|node|jsdom)\/?\s*([.\d]+)(?:.*version\/([.\d]+))?(?:.*rv\:v?([.\d]+))?/g,
                function (e, t, n, r, i) {
                  if (!c.chrome) {
                    var a =
                      t === `opera` ? r : /^(node|trident)$/.test(t) ? i : n;
                    ((c.version = a),
                      (c.versionNumber = parseFloat(a)),
                      (t = { trident: `msie`, jsdom: `node` }[t] || t),
                      (c.name = t),
                      (c[t] = !0));
                  }
                },
              ),
              c.chrome && delete c.webkit,
              c.atom && delete c.chrome);
          }
        },
        version: `0.12.18`,
        getView: function () {
          var e = this.project;
          return e && e._view;
        },
        getPaper: function () {
          return this;
        },
        execute: function (e, t) {},
        install: function (e) {
          var t = this;
          for (var n in (a.each([`project`, `view`, `tool`], function (n) {
            a.define(e, n, {
              configurable: !0,
              get: function () {
                return t[n];
              },
            });
          }),
          this))
            !/^_/.test(n) && this[n] && (e[n] = this[n]);
        },
        setup: function (e) {
          return ((Q = this), (this.project = new S(e)), this);
        },
        createCanvas: function (e, t) {
          return X.getCanvas(e, t);
        },
        activate: function () {
          Q = this;
        },
        clear: function () {
          for (
            var e = this.projects, t = this.tools, n = e.length - 1;
            n >= 0;
            n--
          )
            e[n].remove();
          for (var n = t.length - 1; n >= 0; n--) t[n].remove();
        },
        remove: function () {
          (this.clear(), delete c._scopes[this._id]);
        },
        statics: new (function () {
          function e(e) {
            return (
              (e += `Attribute`),
              function (t, n) {
                return t[e](n) || t[e](`data-paper-` + n);
              }
            );
          }
          return {
            _scopes: {},
            _id: 0,
            get: function (e) {
              return this._scopes[e] || null;
            },
            getAttribute: e(`get`),
            hasAttribute: e(`has`),
          };
        })(),
      }),
      l = a.extend(o, {
        initialize: function (e) {
          ((this._scope = Q),
            (this._index = this._scope[this._list].push(this) - 1),
            (e || !this._scope[this._reference]) && this.activate());
        },
        activate: function () {
          if (!this._scope) return !1;
          var e = this._scope[this._reference];
          return (
            e && e !== this && e.emit(`deactivate`),
            (this._scope[this._reference] = this),
            this.emit(`activate`, e),
            !0
          );
        },
        isActive: function () {
          return this._scope[this._reference] === this;
        },
        remove: function () {
          return (
            this._index != null &&
            (a.splice(this._scope[this._list], null, this._index, 1),
            this._scope[this._reference] == this &&
              (this._scope[this._reference] = null),
            (this._scope = null),
            !0)
          );
        },
        getView: function () {
          return this._scope.getView();
        },
      }),
      u = {
        findItemBoundsCollisions: function (e, t, n) {
          function r(e) {
            for (var t = Array(e.length), n = 0; n < e.length; n++) {
              var r = e[n].getBounds();
              t[n] = [r.left, r.top, r.right, r.bottom];
            }
            return t;
          }
          var i = r(e),
            a = !t || t === e ? i : r(t);
          return this.findBoundsCollisions(i, a, n || 0);
        },
        findCurveBoundsCollisions: function (e, t, n, r) {
          function i(e) {
            for (
              var t = Math.min, n = Math.max, r = Array(e.length), i = 0;
              i < e.length;
              i++
            ) {
              var a = e[i];
              r[i] = [
                t(a[0], a[2], a[4], a[6]),
                t(a[1], a[3], a[5], a[7]),
                n(a[0], a[2], a[4], a[6]),
                n(a[1], a[3], a[5], a[7]),
              ];
            }
            return r;
          }
          var a = i(e),
            o = !t || t === e ? a : i(t);
          if (r) {
            for (
              var s = this.findBoundsCollisions(a, o, n || 0, !1, !0),
                c = this.findBoundsCollisions(a, o, n || 0, !0, !0),
                l = [],
                u = 0,
                d = s.length;
              u < d;
              u++
            )
              l[u] = { hor: s[u], ver: c[u] };
            return l;
          }
          return this.findBoundsCollisions(a, o, n || 0);
        },
        findBoundsCollisions: function (e, t, n, r, i) {
          var a = !t || e === t,
            o = a ? e : e.concat(t),
            s = e.length,
            c = o.length;
          function l(e, t, n) {
            for (var r = 0, i = e.length; r < i; ) {
              var a = (i + r) >>> 1;
              o[e[a]][t] < n ? (r = a + 1) : (i = a);
            }
            return r - 1;
          }
          for (
            var u = +!!r, d = u + 2, f = +!r, p = f + 2, m = Array(c), h = 0;
            h < c;
            h++
          )
            m[h] = h;
          m.sort(function (e, t) {
            return o[e][u] - o[t][u];
          });
          for (var g = [], _ = Array(s), h = 0; h < c; h++) {
            var v = m[h],
              y = o[v],
              b = a ? v : v - s,
              x = v < s,
              S = a || !x,
              C = x ? [] : null;
            if (g.length) {
              var w = l(g, d, y[u] - n) + 1;
              if ((g.splice(0, w), a && i)) {
                C = C.concat(g);
                for (var T = 0; T < g.length; T++) {
                  var E = g[T];
                  _[E].push(b);
                }
              } else
                for (var D = y[p], O = y[f], T = 0; T < g.length; T++) {
                  var E = g[T],
                    k = o[E],
                    A = E < s,
                    j = a || E >= s;
                  (i ||
                    (((x && j) || (S && A)) &&
                      D >= k[f] - n &&
                      O <= k[p] + n)) &&
                    (x && j && C.push(a ? E : E - s), S && A && _[E].push(b));
                }
            }
            if ((x && (e === t && C.push(v), (_[v] = C)), g.length)) {
              var M = y[d],
                N = l(g, d, M);
              g.splice(N + 1, 0, v);
            } else g.push(v);
          }
          for (var h = 0; h < _.length; h++) {
            var P = _[h];
            P &&
              P.sort(function (e, t) {
                return e - t;
              });
          }
          return _;
        },
      },
      d = a.extend({
        initialize: function (e) {
          ((this.precision = a.pick(e, 5)),
            (this.multiplier = 10 ** this.precision));
        },
        number: function (e) {
          return this.precision < 16
            ? Math.round(e * this.multiplier) / this.multiplier
            : e;
        },
        pair: function (e, t, n) {
          return this.number(e) + (n || `,`) + this.number(t);
        },
        point: function (e, t) {
          return this.number(e.x) + (t || `,`) + this.number(e.y);
        },
        size: function (e, t) {
          return this.number(e.width) + (t || `,`) + this.number(e.height);
        },
        rectangle: function (e, t) {
          return this.point(e, t) + (t || `,`) + this.size(e, t);
        },
      });
    d.instance = new d();
    var f = new (function () {
        var e = [
            [0.5773502691896257],
            [0, 0.7745966692414834],
            [0.33998104358485626, 0.8611363115940526],
            [0, 0.5384693101056831, 0.906179845938664],
            [0.2386191860831969, 0.6612093864662645, 0.932469514203152],
            [0, 0.4058451513773972, 0.7415311855993945, 0.9491079123427585],
            [
              0.1834346424956498, 0.525532409916329, 0.7966664774136267,
              0.9602898564975363,
            ],
            [
              0, 0.3242534234038089, 0.6133714327005904, 0.8360311073266358,
              0.9681602395076261,
            ],
            [
              0.14887433898163122, 0.4333953941292472, 0.6794095682990244,
              0.8650633666889845, 0.9739065285171717,
            ],
            [
              0, 0.26954315595234496, 0.5190961292068118, 0.7301520055740494,
              0.8870625997680953, 0.978228658146057,
            ],
            [
              0.1252334085114689, 0.3678314989981802, 0.5873179542866175,
              0.7699026741943047, 0.9041172563704749, 0.9815606342467192,
            ],
            [
              0, 0.2304583159551348, 0.44849275103644687, 0.6423493394403402,
              0.8015780907333099, 0.9175983992229779, 0.9841830547185881,
            ],
            [
              0.10805494870734367, 0.31911236892788974, 0.5152486363581541,
              0.6872929048116855, 0.827201315069765, 0.9284348836635735,
              0.9862838086968123,
            ],
            [
              0, 0.20119409399743451, 0.3941513470775634, 0.5709721726085388,
              0.7244177313601701, 0.8482065834104272, 0.937273392400706,
              0.9879925180204854,
            ],
            [
              0.09501250983763744, 0.2816035507792589, 0.45801677765722737,
              0.6178762444026438, 0.755404408355003, 0.8656312023878318,
              0.9445750230732326, 0.9894009349916499,
            ],
          ],
          t = [
            [1],
            [0.8888888888888888, 0.5555555555555556],
            [0.6521451548625461, 0.34785484513745385],
            [0.5688888888888889, 0.47862867049936647, 0.23692688505618908],
            [0.46791393457269104, 0.3607615730481386, 0.17132449237917036],
            [
              0.4179591836734694, 0.3818300505051189, 0.27970539148927664,
              0.1294849661688697,
            ],
            [
              0.362683783378362, 0.31370664587788727, 0.22238103445337448,
              0.10122853629037626,
            ],
            [
              0.3302393550012598, 0.31234707704000286, 0.26061069640293544,
              0.1806481606948574, 0.08127438836157441,
            ],
            [
              0.29552422471475287, 0.26926671930999635, 0.21908636251598204,
              0.1494513491505806, 0.06667134430868814,
            ],
            [
              0.2729250867779006, 0.26280454451024665, 0.23319376459199048,
              0.18629021092773426, 0.1255803694649046, 0.05566856711617366,
            ],
            [
              0.24914704581340277, 0.2334925365383548, 0.20316742672306592,
              0.16007832854334622, 0.10693932599531843, 0.04717533638651183,
            ],
            [
              0.2325515532308739, 0.22628318026289723, 0.2078160475368885,
              0.17814598076194574, 0.13887351021978725, 0.09212149983772845,
              0.04048400476531588,
            ],
            [
              0.2152638534631578, 0.2051984637212956, 0.18553839747793782,
              0.15720316715819355, 0.12151857068790319, 0.08015808715976021,
              0.03511946033175186,
            ],
            [
              0.2025782419255613, 0.19843148532711158, 0.1861610000155622,
              0.16626920581699392, 0.13957067792615432, 0.10715922046717194,
              0.07036604748810812, 0.03075324199611727,
            ],
            [
              0.1894506104550685, 0.18260341504492358, 0.16915651939500254,
              0.14959598881657674, 0.12462897125553388, 0.09515851168249279,
              0.062253523938647894, 0.027152459411754096,
            ],
          ],
          n = Math.abs,
          r = Math.sqrt,
          i = Math.pow,
          a =
            Math.log2 ||
            function (e) {
              return Math.log(e) * Math.LOG2E;
            },
          o = 1e-12,
          s = 112e-18;
        function c(e, t, n) {
          return e < t ? t : e > n ? n : e;
        }
        function l(e, t, r) {
          function i(e) {
            var t = e * 134217729,
              n = e - t + t;
            return [n, e - n];
          }
          var a = t * t - e * r,
            o = t * t + e * r;
          if (n(a) * 3 < o) {
            var s = i(e),
              c = i(t),
              l = i(r),
              u = t * t,
              d = c[0] * c[0] - u + 2 * c[0] * c[1] + c[1] * c[1],
              f = e * r,
              p = s[0] * l[0] - f + s[0] * l[1] + s[1] * l[0] + s[1] * l[1];
            a = u - f + (d - p);
          }
          return a;
        }
        function u() {
          var e = Math.max.apply(Math, arguments);
          return e && (e < 1e-8 || e > 1e8) ? i(2, -Math.round(a(e))) : 0;
        }
        return {
          EPSILON: o,
          MACHINE_EPSILON: s,
          CURVETIME_EPSILON: 1e-8,
          GEOMETRIC_EPSILON: 1e-7,
          TRIGONOMETRIC_EPSILON: 1e-8,
          ANGULAR_EPSILON: 1e-5,
          KAPPA: (4 * (r(2) - 1)) / 3,
          isZero: function (e) {
            return e >= -o && e <= o;
          },
          isMachineZero: function (e) {
            return e >= -s && e <= s;
          },
          clamp: c,
          integrate: function (n, r, i, a) {
            for (
              var o = e[a - 2],
                s = t[a - 2],
                c = (i - r) * 0.5,
                l = c + r,
                u = 0,
                d = (a + 1) >> 1,
                f = a & 1 ? s[u++] * n(l) : 0;
              u < d;

            ) {
              var p = c * o[u];
              f += s[u++] * (n(l + p) + n(l - p));
            }
            return c * f;
          },
          findRoot: function (e, t, r, i, a, o, s) {
            for (var l = 0; l < o; l++) {
              var u = e(r),
                d = u / t(r),
                f = r - d;
              if (n(d) < s) {
                r = f;
                break;
              }
              u > 0
                ? ((a = r), (r = f <= i ? (i + a) * 0.5 : f))
                : ((i = r), (r = f >= a ? (i + a) * 0.5 : f));
            }
            return c(r, i, a);
          },
          solveQuadratic: function (e, t, i, a, d, f) {
            var p,
              m = 1 / 0;
            if (n(e) < o) {
              if (n(t) < o) return n(i) < o ? -1 : 0;
              p = -i / t;
            } else {
              t *= -0.5;
              var h = l(e, t, i);
              if (h && n(h) < s) {
                var g = u(n(e), n(t), n(i));
                g && ((e *= g), (t *= g), (i *= g), (h = l(e, t, i)));
              }
              if (h >= -s) {
                var _ = h < 0 ? 0 : r(h),
                  v = t + (t < 0 ? -_ : _);
                v === 0 ? ((p = i / e), (m = -p)) : ((p = v / e), (m = i / v));
              }
            }
            var y = 0,
              b = d == null,
              x = d - o,
              S = f + o;
            return (
              isFinite(p) &&
                (b || (p > x && p < S)) &&
                (a[y++] = b ? p : c(p, d, f)),
              m !== p &&
                isFinite(m) &&
                (b || (m > x && m < S)) &&
                (a[y++] = b ? m : c(m, d, f)),
              y
            );
          },
          solveCubic: function (e, t, a, l, d, p, m) {
            var h = u(n(e), n(t), n(a), n(l)),
              g,
              _,
              v,
              y,
              b;
            h && ((e *= h), (t *= h), (a *= h), (l *= h));
            function x(n) {
              g = n;
              var r = e * g;
              ((_ = r + t),
                (v = _ * g + a),
                (y = (r + _) * g + v),
                (b = v * g + l));
            }
            if (n(e) < o) ((e = t), (_ = a), (v = l), (g = 1 / 0));
            else if (n(l) < o) ((_ = t), (v = a), (g = 0));
            else {
              x(-(t / e) / 3);
              var S = b / e,
                C = i(n(S), 1 / 3),
                w = S < 0 ? -1 : 1,
                T = -y / e,
                E = T > 0 ? 1.324717957244746 * Math.max(C, r(T)) : C,
                D = g - w * E;
              if (D !== g) {
                do (x(D), (D = y === 0 ? g : g - b / y / (1 + s)));
                while (w * D > w * g);
                n(e) * g * g > n(l / g) && ((v = -l / g), (_ = (v - a) / g));
              }
            }
            var O = f.solveQuadratic(e, _, v, d, p, m),
              k = p == null;
            return (
              isFinite(g) &&
                (O === 0 || (O > 0 && g !== d[0] && g !== d[1])) &&
                (k || (g > p - o && g < m + o)) &&
                (d[O++] = k ? g : c(g, p, m)),
              O
            );
          },
        };
      })(),
      p = {
        _id: 1,
        _pools: {},
        get: function (e) {
          if (e) {
            var t = this._pools[e];
            return ((t ||= this._pools[e] = { _id: 1 }), t._id++);
          }
          return this._id++;
        },
      },
      m = a.extend(
        {
          _class: `Point`,
          _readIndex: !0,
          initialize: function (e, t) {
            var n = typeof e,
              r = this.__read,
              i = 0;
            if (n === `number`) {
              var a = typeof t == `number`;
              (this._set(e, a ? t : e), r && (i = a ? 2 : 1));
            } else if (n === `undefined` || e === null)
              (this._set(0, 0), r && (i = +(e === null)));
            else {
              var o = n === `string` ? e.split(/[\s,]+/) || [] : e;
              ((i = 1),
                Array.isArray(o)
                  ? this._set(+o[0], +(o.length > 1 ? o[1] : o[0]))
                  : `x` in o
                    ? this._set(o.x || 0, o.y || 0)
                    : `width` in o
                      ? this._set(o.width || 0, o.height || 0)
                      : `angle` in o
                        ? (this._set(o.length || 0, 0),
                          this.setAngle(o.angle || 0))
                        : (this._set(0, 0), (i = 0)));
            }
            return (r && (this.__read = i), this);
          },
          set: `#initialize`,
          _set: function (e, t) {
            return ((this.x = e), (this.y = t), this);
          },
          equals: function (e) {
            return (
              this === e ||
              (e &&
                ((this.x === e.x && this.y === e.y) ||
                  (Array.isArray(e) && this.x === e[0] && this.y === e[1]))) ||
              !1
            );
          },
          clone: function () {
            return new m(this.x, this.y);
          },
          toString: function () {
            var e = d.instance;
            return (
              `{ x: ` + e.number(this.x) + `, y: ` + e.number(this.y) + ` }`
            );
          },
          _serialize: function (e) {
            var t = e.formatter;
            return [t.number(this.x), t.number(this.y)];
          },
          getLength: function () {
            return Math.sqrt(this.x * this.x + this.y * this.y);
          },
          setLength: function (e) {
            if (this.isZero()) {
              var t = this._angle || 0;
              this._set(Math.cos(t) * e, Math.sin(t) * e);
            } else {
              var n = e / this.getLength();
              (f.isZero(n) && this.getAngle(),
                this._set(this.x * n, this.y * n));
            }
          },
          getAngle: function () {
            return (
              (this.getAngleInRadians.apply(this, arguments) * 180) / Math.PI
            );
          },
          setAngle: function (e) {
            this.setAngleInRadians.call(this, (e * Math.PI) / 180);
          },
          getAngleInDegrees: `#getAngle`,
          setAngleInDegrees: `#setAngle`,
          getAngleInRadians: function () {
            if (arguments.length) {
              var e = m.read(arguments),
                t = this.getLength() * e.getLength();
              if (f.isZero(t)) return NaN;
              var n = this.dot(e) / t;
              return Math.acos(n < -1 ? -1 : n > 1 ? 1 : n);
            }
            return this.isZero()
              ? this._angle || 0
              : (this._angle = Math.atan2(this.y, this.x));
          },
          setAngleInRadians: function (e) {
            if (((this._angle = e), !this.isZero())) {
              var t = this.getLength();
              this._set(Math.cos(e) * t, Math.sin(e) * t);
            }
          },
          getQuadrant: function () {
            return this.x >= 0 ? (this.y >= 0 ? 1 : 4) : this.y >= 0 ? 2 : 3;
          },
        },
        {
          beans: !1,
          getDirectedAngle: function () {
            var e = m.read(arguments);
            return (Math.atan2(this.cross(e), this.dot(e)) * 180) / Math.PI;
          },
          getDistance: function () {
            var e = arguments,
              t = m.read(e),
              n = t.x - this.x,
              r = t.y - this.y,
              i = n * n + r * r;
            return a.read(e) ? i : Math.sqrt(i);
          },
          normalize: function (e) {
            e === n && (e = 1);
            var t = this.getLength(),
              r = t === 0 ? 0 : e / t,
              i = new m(this.x * r, this.y * r);
            return (r >= 0 && (i._angle = this._angle), i);
          },
          rotate: function (e, t) {
            if (e === 0) return this.clone();
            e = (e * Math.PI) / 180;
            var n = t ? this.subtract(t) : this,
              r = Math.sin(e),
              i = Math.cos(e);
            return (
              (n = new m(n.x * i - n.y * r, n.x * r + n.y * i)),
              t ? n.add(t) : n
            );
          },
          transform: function (e) {
            return e ? e._transformPoint(this) : this;
          },
          add: function () {
            var e = m.read(arguments);
            return new m(this.x + e.x, this.y + e.y);
          },
          subtract: function () {
            var e = m.read(arguments);
            return new m(this.x - e.x, this.y - e.y);
          },
          multiply: function () {
            var e = m.read(arguments);
            return new m(this.x * e.x, this.y * e.y);
          },
          divide: function () {
            var e = m.read(arguments);
            return new m(this.x / e.x, this.y / e.y);
          },
          modulo: function () {
            var e = m.read(arguments);
            return new m(this.x % e.x, this.y % e.y);
          },
          negate: function () {
            return new m(-this.x, -this.y);
          },
          isInside: function () {
            return v.read(arguments).contains(this);
          },
          isClose: function () {
            var e = arguments,
              t = m.read(e),
              n = a.read(e);
            return this.getDistance(t) <= n;
          },
          isCollinear: function () {
            var e = m.read(arguments);
            return m.isCollinear(this.x, this.y, e.x, e.y);
          },
          isColinear: `#isCollinear`,
          isOrthogonal: function () {
            var e = m.read(arguments);
            return m.isOrthogonal(this.x, this.y, e.x, e.y);
          },
          isZero: function () {
            var e = f.isZero;
            return e(this.x) && e(this.y);
          },
          isNaN: function () {
            return isNaN(this.x) || isNaN(this.y);
          },
          isInQuadrant: function (e) {
            return (
              this.x * (e > 1 && e < 4 ? -1 : 1) >= 0 &&
              this.y * (e > 2 ? -1 : 1) >= 0
            );
          },
          dot: function () {
            var e = m.read(arguments);
            return this.x * e.x + this.y * e.y;
          },
          cross: function () {
            var e = m.read(arguments);
            return this.x * e.y - this.y * e.x;
          },
          project: function () {
            var e = m.read(arguments),
              t = e.isZero() ? 0 : this.dot(e) / e.dot(e);
            return new m(e.x * t, e.y * t);
          },
          statics: {
            min: function () {
              var e = arguments,
                t = m.read(e),
                n = m.read(e);
              return new m(Math.min(t.x, n.x), Math.min(t.y, n.y));
            },
            max: function () {
              var e = arguments,
                t = m.read(e),
                n = m.read(e);
              return new m(Math.max(t.x, n.x), Math.max(t.y, n.y));
            },
            random: function () {
              return new m(Math.random(), Math.random());
            },
            isCollinear: function (e, t, n, r) {
              return (
                Math.abs(e * r - t * n) <=
                Math.sqrt((e * e + t * t) * (n * n + r * r)) * 1e-8
              );
            },
            isOrthogonal: function (e, t, n, r) {
              return (
                Math.abs(e * n + t * r) <=
                Math.sqrt((e * e + t * t) * (n * n + r * r)) * 1e-8
              );
            },
          },
        },
        a.each(
          [`round`, `ceil`, `floor`, `abs`],
          function (e) {
            var t = Math[e];
            this[e] = function () {
              return new m(t(this.x), t(this.y));
            };
          },
          {},
        ),
      ),
      h = m.extend({
        initialize: function (e, t, n, r) {
          ((this._x = e), (this._y = t), (this._owner = n), (this._setter = r));
        },
        _set: function (e, t, n) {
          return (
            (this._x = e),
            (this._y = t),
            n || this._owner[this._setter](this),
            this
          );
        },
        getX: function () {
          return this._x;
        },
        setX: function (e) {
          ((this._x = e), this._owner[this._setter](this));
        },
        getY: function () {
          return this._y;
        },
        setY: function (e) {
          ((this._y = e), this._owner[this._setter](this));
        },
        isSelected: function () {
          return !!(this._owner._selection & this._getSelection());
        },
        setSelected: function (e) {
          this._owner._changeSelection(this._getSelection(), e);
        },
        _getSelection: function () {
          return this._setter === `setPosition` ? 4 : 0;
        },
      }),
      g = a.extend(
        {
          _class: `Size`,
          _readIndex: !0,
          initialize: function (e, t) {
            var n = typeof e,
              r = this.__read,
              i = 0;
            if (n === `number`) {
              var a = typeof t == `number`;
              (this._set(e, a ? t : e), r && (i = a ? 2 : 1));
            } else if (n === `undefined` || e === null)
              (this._set(0, 0), r && (i = +(e === null)));
            else {
              var o = n === `string` ? e.split(/[\s,]+/) || [] : e;
              ((i = 1),
                Array.isArray(o)
                  ? this._set(+o[0], +(o.length > 1 ? o[1] : o[0]))
                  : `width` in o
                    ? this._set(o.width || 0, o.height || 0)
                    : `x` in o
                      ? this._set(o.x || 0, o.y || 0)
                      : (this._set(0, 0), (i = 0)));
            }
            return (r && (this.__read = i), this);
          },
          set: `#initialize`,
          _set: function (e, t) {
            return ((this.width = e), (this.height = t), this);
          },
          equals: function (e) {
            return (
              e === this ||
              (e &&
                ((this.width === e.width && this.height === e.height) ||
                  (Array.isArray(e) &&
                    this.width === e[0] &&
                    this.height === e[1]))) ||
              !1
            );
          },
          clone: function () {
            return new g(this.width, this.height);
          },
          toString: function () {
            var e = d.instance;
            return (
              `{ width: ` +
              e.number(this.width) +
              `, height: ` +
              e.number(this.height) +
              ` }`
            );
          },
          _serialize: function (e) {
            var t = e.formatter;
            return [t.number(this.width), t.number(this.height)];
          },
          add: function () {
            var e = g.read(arguments);
            return new g(this.width + e.width, this.height + e.height);
          },
          subtract: function () {
            var e = g.read(arguments);
            return new g(this.width - e.width, this.height - e.height);
          },
          multiply: function () {
            var e = g.read(arguments);
            return new g(this.width * e.width, this.height * e.height);
          },
          divide: function () {
            var e = g.read(arguments);
            return new g(this.width / e.width, this.height / e.height);
          },
          modulo: function () {
            var e = g.read(arguments);
            return new g(this.width % e.width, this.height % e.height);
          },
          negate: function () {
            return new g(-this.width, -this.height);
          },
          isZero: function () {
            var e = f.isZero;
            return e(this.width) && e(this.height);
          },
          isNaN: function () {
            return isNaN(this.width) || isNaN(this.height);
          },
          statics: {
            min: function (e, t) {
              return new g(
                Math.min(e.width, t.width),
                Math.min(e.height, t.height),
              );
            },
            max: function (e, t) {
              return new g(
                Math.max(e.width, t.width),
                Math.max(e.height, t.height),
              );
            },
            random: function () {
              return new g(Math.random(), Math.random());
            },
          },
        },
        a.each(
          [`round`, `ceil`, `floor`, `abs`],
          function (e) {
            var t = Math[e];
            this[e] = function () {
              return new g(t(this.width), t(this.height));
            };
          },
          {},
        ),
      ),
      _ = g.extend({
        initialize: function (e, t, n, r) {
          ((this._width = e),
            (this._height = t),
            (this._owner = n),
            (this._setter = r));
        },
        _set: function (e, t, n) {
          return (
            (this._width = e),
            (this._height = t),
            n || this._owner[this._setter](this),
            this
          );
        },
        getWidth: function () {
          return this._width;
        },
        setWidth: function (e) {
          ((this._width = e), this._owner[this._setter](this));
        },
        getHeight: function () {
          return this._height;
        },
        setHeight: function (e) {
          ((this._height = e), this._owner[this._setter](this));
        },
      }),
      v = a.extend(
        {
          _class: `Rectangle`,
          _readIndex: !0,
          beans: !0,
          initialize: function (e, t, r, i) {
            var o = arguments,
              s = typeof e,
              c;
            if (
              (s === `number`
                ? (this._set(e, t, r, i), (c = 4))
                : s === `undefined` || e === null
                  ? (this._set(0, 0, 0, 0), (c = +(e === null)))
                  : o.length === 1 &&
                    (Array.isArray(e)
                      ? (this._set.apply(this, e), (c = 1))
                      : e.x !== n || e.width !== n
                        ? (this._set(
                            e.x || 0,
                            e.y || 0,
                            e.width || 0,
                            e.height || 0,
                          ),
                          (c = 1))
                        : e.from === n &&
                          e.to === n &&
                          (this._set(0, 0, 0, 0),
                          a.readSupported(o, this) && (c = 1))),
              c === n)
            ) {
              var l = m.readNamed(o, `from`),
                u = a.peek(o),
                d = l.x,
                f = l.y,
                p,
                h;
              if ((u && u.x !== n) || a.hasNamed(o, `to`)) {
                var _ = m.readNamed(o, `to`);
                ((p = _.x - d),
                  (h = _.y - f),
                  p < 0 && ((d = _.x), (p = -p)),
                  h < 0 && ((f = _.y), (h = -h)));
              } else {
                var v = g.read(o);
                ((p = v.width), (h = v.height));
              }
              (this._set(d, f, p, h), (c = o.__index));
            }
            var y = o.__filtered;
            return (y && (this.__filtered = y), (this.__read &&= c), this);
          },
          set: `#initialize`,
          _set: function (e, t, n, r) {
            return (
              (this.x = e),
              (this.y = t),
              (this.width = n),
              (this.height = r),
              this
            );
          },
          clone: function () {
            return new v(this.x, this.y, this.width, this.height);
          },
          equals: function (e) {
            var t = a.isPlainValue(e) ? v.read(arguments) : e;
            return (
              t === this ||
              (t &&
                this.x === t.x &&
                this.y === t.y &&
                this.width === t.width &&
                this.height === t.height) ||
              !1
            );
          },
          toString: function () {
            var e = d.instance;
            return (
              `{ x: ` +
              e.number(this.x) +
              `, y: ` +
              e.number(this.y) +
              `, width: ` +
              e.number(this.width) +
              `, height: ` +
              e.number(this.height) +
              ` }`
            );
          },
          _serialize: function (e) {
            var t = e.formatter;
            return [
              t.number(this.x),
              t.number(this.y),
              t.number(this.width),
              t.number(this.height),
            ];
          },
          getPoint: function (e) {
            return new (e ? m : h)(this.x, this.y, this, `setPoint`);
          },
          setPoint: function () {
            var e = m.read(arguments);
            ((this.x = e.x), (this.y = e.y));
          },
          getSize: function (e) {
            return new (e ? g : _)(this.width, this.height, this, `setSize`);
          },
          _fw: 1,
          _fh: 1,
          setSize: function () {
            var e = g.read(arguments),
              t = this._sx,
              n = this._sy,
              r = e.width,
              i = e.height;
            (t && (this.x += (this.width - r) * t),
              n && (this.y += (this.height - i) * n),
              (this.width = r),
              (this.height = i),
              (this._fw = this._fh = 1));
          },
          getLeft: function () {
            return this.x;
          },
          setLeft: function (e) {
            if (!this._fw) {
              var t = e - this.x;
              this.width -= this._sx === 0.5 ? t * 2 : t;
            }
            ((this.x = e), (this._sx = this._fw = 0));
          },
          getTop: function () {
            return this.y;
          },
          setTop: function (e) {
            if (!this._fh) {
              var t = e - this.y;
              this.height -= this._sy === 0.5 ? t * 2 : t;
            }
            ((this.y = e), (this._sy = this._fh = 0));
          },
          getRight: function () {
            return this.x + this.width;
          },
          setRight: function (e) {
            if (!this._fw) {
              var t = e - this.x;
              this.width = this._sx === 0.5 ? t * 2 : t;
            }
            ((this.x = e - this.width), (this._sx = 1), (this._fw = 0));
          },
          getBottom: function () {
            return this.y + this.height;
          },
          setBottom: function (e) {
            if (!this._fh) {
              var t = e - this.y;
              this.height = this._sy === 0.5 ? t * 2 : t;
            }
            ((this.y = e - this.height), (this._sy = 1), (this._fh = 0));
          },
          getCenterX: function () {
            return this.x + this.width / 2;
          },
          setCenterX: function (e) {
            (this._fw || this._sx === 0.5
              ? (this.x = e - this.width / 2)
              : (this._sx && (this.x += (e - this.x) * 2 * this._sx),
                (this.width = (e - this.x) * 2)),
              (this._sx = 0.5),
              (this._fw = 0));
          },
          getCenterY: function () {
            return this.y + this.height / 2;
          },
          setCenterY: function (e) {
            (this._fh || this._sy === 0.5
              ? (this.y = e - this.height / 2)
              : (this._sy && (this.y += (e - this.y) * 2 * this._sy),
                (this.height = (e - this.y) * 2)),
              (this._sy = 0.5),
              (this._fh = 0));
          },
          getCenter: function (e) {
            return new (e ? m : h)(
              this.getCenterX(),
              this.getCenterY(),
              this,
              `setCenter`,
            );
          },
          setCenter: function () {
            var e = m.read(arguments);
            return (this.setCenterX(e.x), this.setCenterY(e.y), this);
          },
          getArea: function () {
            return this.width * this.height;
          },
          isEmpty: function () {
            return this.width === 0 || this.height === 0;
          },
          contains: function (e) {
            return (e && e.width !== n) ||
              (Array.isArray(e) ? e : arguments).length === 4
              ? this._containsRectangle(v.read(arguments))
              : this._containsPoint(m.read(arguments));
          },
          _containsPoint: function (e) {
            var t = e.x,
              n = e.y;
            return (
              t >= this.x &&
              n >= this.y &&
              t <= this.x + this.width &&
              n <= this.y + this.height
            );
          },
          _containsRectangle: function (e) {
            var t = e.x,
              n = e.y;
            return (
              t >= this.x &&
              n >= this.y &&
              t + e.width <= this.x + this.width &&
              n + e.height <= this.y + this.height
            );
          },
          intersects: function () {
            var e = v.read(arguments),
              t = a.read(arguments) || 0;
            return (
              e.x + e.width > this.x - t &&
              e.y + e.height > this.y - t &&
              e.x < this.x + this.width + t &&
              e.y < this.y + this.height + t
            );
          },
          intersect: function () {
            var e = v.read(arguments),
              t = Math.max(this.x, e.x),
              n = Math.max(this.y, e.y),
              r = Math.min(this.x + this.width, e.x + e.width),
              i = Math.min(this.y + this.height, e.y + e.height);
            return new v(t, n, r - t, i - n);
          },
          unite: function () {
            var e = v.read(arguments),
              t = Math.min(this.x, e.x),
              n = Math.min(this.y, e.y),
              r = Math.max(this.x + this.width, e.x + e.width),
              i = Math.max(this.y + this.height, e.y + e.height);
            return new v(t, n, r - t, i - n);
          },
          include: function () {
            var e = m.read(arguments),
              t = Math.min(this.x, e.x),
              n = Math.min(this.y, e.y),
              r = Math.max(this.x + this.width, e.x),
              i = Math.max(this.y + this.height, e.y);
            return new v(t, n, r - t, i - n);
          },
          expand: function () {
            var e = g.read(arguments),
              t = e.width,
              n = e.height;
            return new v(
              this.x - t / 2,
              this.y - n / 2,
              this.width + t,
              this.height + n,
            );
          },
          scale: function (e, t) {
            return this.expand(
              this.width * e - this.width,
              this.height * (t === n ? e : t) - this.height,
            );
          },
        },
        a.each(
          [
            [`Top`, `Left`],
            [`Top`, `Right`],
            [`Bottom`, `Left`],
            [`Bottom`, `Right`],
            [`Left`, `Center`],
            [`Top`, `Center`],
            [`Right`, `Center`],
            [`Bottom`, `Center`],
          ],
          function (e, t) {
            var n = e.join(``),
              r = /^[RL]/.test(n);
            t >= 4 && (e[1] += r ? `Y` : `X`);
            var i = e[+!r],
              a = e[+!!r],
              o = `get` + i,
              s = `get` + a,
              c = `set` + i,
              l = `set` + a,
              u = `get` + n,
              d = `set` + n;
            ((this[u] = function (e) {
              return new (e ? m : h)(this[o](), this[s](), this, d);
            }),
              (this[d] = function () {
                var e = m.read(arguments);
                (this[c](e.x), this[l](e.y));
              }));
          },
          { beans: !0 },
        ),
      ),
      y = v.extend(
        {
          initialize: function (e, t, n, r, i, a) {
            (this._set(e, t, n, r, !0), (this._owner = i), (this._setter = a));
          },
          _set: function (e, t, n, r, i) {
            return (
              (this._x = e),
              (this._y = t),
              (this._width = n),
              (this._height = r),
              i || this._owner[this._setter](this),
              this
            );
          },
        },
        new (function () {
          var e = v.prototype;
          return a.each(
            [`x`, `y`, `width`, `height`],
            function (e) {
              var t = a.capitalize(e),
                n = `_` + e;
              ((this[`get` + t] = function () {
                return this[n];
              }),
                (this[`set` + t] = function (e) {
                  ((this[n] = e),
                    this._dontNotify || this._owner[this._setter](this));
                }));
            },
            a.each(
              [
                `Point`,
                `Size`,
                `Center`,
                `Left`,
                `Top`,
                `Right`,
                `Bottom`,
                `CenterX`,
                `CenterY`,
                `TopLeft`,
                `TopRight`,
                `BottomLeft`,
                `BottomRight`,
                `LeftCenter`,
                `TopCenter`,
                `RightCenter`,
                `BottomCenter`,
              ],
              function (t) {
                var n = `set` + t;
                this[n] = function () {
                  ((this._dontNotify = !0),
                    e[n].apply(this, arguments),
                    (this._dontNotify = !1),
                    this._owner[this._setter](this));
                };
              },
              {
                isSelected: function () {
                  return !!(this._owner._selection & 2);
                },
                setSelected: function (e) {
                  var t = this._owner;
                  t._changeSelection && t._changeSelection(2, e);
                },
              },
            ),
          );
        })(),
      ),
      b = a.extend(
        {
          _class: `Matrix`,
          initialize: function e(t, n) {
            var r = arguments,
              i = r.length,
              a = !0;
            if (
              (i >= 6
                ? this._set.apply(this, r)
                : i === 1 || i === 2
                  ? t instanceof e
                    ? this._set(t._a, t._b, t._c, t._d, t._tx, t._ty, n)
                    : Array.isArray(t)
                      ? this._set.apply(this, n ? t.concat([n]) : t)
                      : (a = !1)
                  : i
                    ? (a = !1)
                    : this.reset(),
              !a)
            )
              throw Error(`Unsupported matrix parameters`);
            return this;
          },
          set: `#initialize`,
          _set: function (e, t, n, r, i, a, o) {
            return (
              (this._a = e),
              (this._b = t),
              (this._c = n),
              (this._d = r),
              (this._tx = i),
              (this._ty = a),
              o || this._changed(),
              this
            );
          },
          _serialize: function (e, t) {
            return a.serialize(this.getValues(), e, !0, t);
          },
          _changed: function () {
            var e = this._owner;
            e && (e._applyMatrix ? e.transform(null, !0) : e._changed(25));
          },
          clone: function () {
            return new b(
              this._a,
              this._b,
              this._c,
              this._d,
              this._tx,
              this._ty,
            );
          },
          equals: function (e) {
            return (
              e === this ||
              (e &&
                this._a === e._a &&
                this._b === e._b &&
                this._c === e._c &&
                this._d === e._d &&
                this._tx === e._tx &&
                this._ty === e._ty)
            );
          },
          toString: function () {
            var e = d.instance;
            return (
              `[[` +
              [e.number(this._a), e.number(this._c), e.number(this._tx)].join(
                `, `,
              ) +
              `], [` +
              [e.number(this._b), e.number(this._d), e.number(this._ty)].join(
                `, `,
              ) +
              `]]`
            );
          },
          reset: function (e) {
            return (
              (this._a = this._d = 1),
              (this._b = this._c = this._tx = this._ty = 0),
              e || this._changed(),
              this
            );
          },
          apply: function (e, t) {
            var n = this._owner;
            return n
              ? (n.transform(null, a.pick(e, !0), t), this.isIdentity())
              : !1;
          },
          translate: function () {
            var e = m.read(arguments),
              t = e.x,
              n = e.y;
            return (
              (this._tx += t * this._a + n * this._c),
              (this._ty += t * this._b + n * this._d),
              this._changed(),
              this
            );
          },
          scale: function () {
            var e = arguments,
              t = m.read(e),
              n = m.read(e, 0, { readNull: !0 });
            return (
              n && this.translate(n),
              (this._a *= t.x),
              (this._b *= t.x),
              (this._c *= t.y),
              (this._d *= t.y),
              n && this.translate(n.negate()),
              this._changed(),
              this
            );
          },
          rotate: function (e) {
            e *= Math.PI / 180;
            var t = m.read(arguments, 1),
              n = t.x,
              r = t.y,
              i = Math.cos(e),
              a = Math.sin(e),
              o = n - n * i + r * a,
              s = r - n * a - r * i,
              c = this._a,
              l = this._b,
              u = this._c,
              d = this._d;
            return (
              (this._a = i * c + a * u),
              (this._b = i * l + a * d),
              (this._c = -a * c + i * u),
              (this._d = -a * l + i * d),
              (this._tx += o * c + s * u),
              (this._ty += o * l + s * d),
              this._changed(),
              this
            );
          },
          shear: function () {
            var e = arguments,
              t = m.read(e),
              n = m.read(e, 0, { readNull: !0 });
            n && this.translate(n);
            var r = this._a,
              i = this._b;
            return (
              (this._a += t.y * this._c),
              (this._b += t.y * this._d),
              (this._c += t.x * r),
              (this._d += t.x * i),
              n && this.translate(n.negate()),
              this._changed(),
              this
            );
          },
          skew: function () {
            var e = arguments,
              t = m.read(e),
              n = m.read(e, 0, { readNull: !0 }),
              r = Math.PI / 180,
              i = new m(Math.tan(t.x * r), Math.tan(t.y * r));
            return this.shear(i, n);
          },
          append: function (e, t) {
            if (e) {
              var n = this._a,
                r = this._b,
                i = this._c,
                a = this._d,
                o = e._a,
                s = e._c,
                c = e._b,
                l = e._d,
                u = e._tx,
                d = e._ty;
              ((this._a = o * n + c * i),
                (this._c = s * n + l * i),
                (this._b = o * r + c * a),
                (this._d = s * r + l * a),
                (this._tx += u * n + d * i),
                (this._ty += u * r + d * a),
                t || this._changed());
            }
            return this;
          },
          prepend: function (e, t) {
            if (e) {
              var n = this._a,
                r = this._b,
                i = this._c,
                a = this._d,
                o = this._tx,
                s = this._ty,
                c = e._a,
                l = e._c,
                u = e._b,
                d = e._d,
                f = e._tx,
                p = e._ty;
              ((this._a = c * n + l * r),
                (this._c = c * i + l * a),
                (this._b = u * n + d * r),
                (this._d = u * i + d * a),
                (this._tx = c * o + l * s + f),
                (this._ty = u * o + d * s + p),
                t || this._changed());
            }
            return this;
          },
          appended: function (e) {
            return this.clone().append(e);
          },
          prepended: function (e) {
            return this.clone().prepend(e);
          },
          invert: function () {
            var e = this._a,
              t = this._b,
              n = this._c,
              r = this._d,
              i = this._tx,
              a = this._ty,
              o = e * r - t * n,
              s = null;
            return (
              o &&
                !isNaN(o) &&
                isFinite(i) &&
                isFinite(a) &&
                ((this._a = r / o),
                (this._b = -t / o),
                (this._c = -n / o),
                (this._d = e / o),
                (this._tx = (n * a - r * i) / o),
                (this._ty = (t * i - e * a) / o),
                (s = this)),
              s
            );
          },
          inverted: function () {
            return this.clone().invert();
          },
          concatenate: `#append`,
          preConcatenate: `#prepend`,
          chain: `#appended`,
          _shiftless: function () {
            return new b(this._a, this._b, this._c, this._d, 0, 0);
          },
          _orNullIfIdentity: function () {
            return this.isIdentity() ? null : this;
          },
          isIdentity: function () {
            return (
              this._a === 1 &&
              this._b === 0 &&
              this._c === 0 &&
              this._d === 1 &&
              this._tx === 0 &&
              this._ty === 0
            );
          },
          isInvertible: function () {
            var e = this._a * this._d - this._c * this._b;
            return e && !isNaN(e) && isFinite(this._tx) && isFinite(this._ty);
          },
          isSingular: function () {
            return !this.isInvertible();
          },
          transform: function (e, t, n) {
            return arguments.length < 3
              ? this._transformPoint(m.read(arguments))
              : this._transformCoordinates(e, t, n);
          },
          _transformPoint: function (e, t, n) {
            var r = e.x,
              i = e.y;
            return (
              (t ||= new m()),
              t._set(
                r * this._a + i * this._c + this._tx,
                r * this._b + i * this._d + this._ty,
                n,
              )
            );
          },
          _transformCoordinates: function (e, t, n) {
            for (var r = 0, i = 2 * n; r < i; r += 2) {
              var a = e[r],
                o = e[r + 1];
              ((t[r] = a * this._a + o * this._c + this._tx),
                (t[r + 1] = a * this._b + o * this._d + this._ty));
            }
            return t;
          },
          _transformCorners: function (e) {
            var t = e.x,
              n = e.y,
              r = t + e.width,
              i = n + e.height,
              a = [t, n, r, n, r, i, t, i];
            return this._transformCoordinates(a, a, 4);
          },
          _transformBounds: function (e, t, n) {
            for (
              var r = this._transformCorners(e),
                i = r.slice(0, 2),
                a = i.slice(),
                o = 2;
              o < 8;
              o++
            ) {
              var s = r[o],
                c = o & 1;
              s < i[c] ? (i[c] = s) : s > a[c] && (a[c] = s);
            }
            return (
              (t ||= new v()),
              t._set(i[0], i[1], a[0] - i[0], a[1] - i[1], n)
            );
          },
          inverseTransform: function () {
            return this._inverseTransform(m.read(arguments));
          },
          _inverseTransform: function (e, t, n) {
            var r = this._a,
              i = this._b,
              a = this._c,
              o = this._d,
              s = this._tx,
              c = this._ty,
              l = r * o - i * a,
              u = null;
            if (l && !isNaN(l) && isFinite(s) && isFinite(c)) {
              var d = e.x - this._tx,
                f = e.y - this._ty;
              ((t ||= new m()),
                (u = t._set((d * o - f * a) / l, (f * r - d * i) / l, n)));
            }
            return u;
          },
          decompose: function () {
            var e = this._a,
              t = this._b,
              n = this._c,
              r = this._d,
              i = e * r - t * n,
              a = Math.sqrt,
              o = Math.atan2,
              s = 180 / Math.PI,
              c,
              l,
              u;
            if (e !== 0 || t !== 0) {
              var d = a(e * e + t * t);
              ((c = Math.acos(e / d) * (t > 0 ? 1 : -1)),
                (l = [d, i / d]),
                (u = [o(e * n + t * r, d * d), 0]));
            } else if (n !== 0 || r !== 0) {
              var f = a(n * n + r * r);
              ((c = Math.asin(n / f) * (r > 0 ? 1 : -1)),
                (l = [i / f, f]),
                (u = [0, o(e * n + t * r, f * f)]));
            } else ((c = 0), (u = l = [0, 0]));
            return {
              translation: this.getTranslation(),
              rotation: c * s,
              scaling: new m(l),
              skewing: new m(u[0] * s, u[1] * s),
            };
          },
          getValues: function () {
            return [this._a, this._b, this._c, this._d, this._tx, this._ty];
          },
          getTranslation: function () {
            return new m(this._tx, this._ty);
          },
          getScaling: function () {
            return this.decompose().scaling;
          },
          getRotation: function () {
            return this.decompose().rotation;
          },
          applyToContext: function (e) {
            this.isIdentity() ||
              e.transform(
                this._a,
                this._b,
                this._c,
                this._d,
                this._tx,
                this._ty,
              );
          },
        },
        a.each(
          [`a`, `b`, `c`, `d`, `tx`, `ty`],
          function (e) {
            var t = a.capitalize(e),
              n = `_` + e;
            ((this[`get` + t] = function () {
              return this[n];
            }),
              (this[`set` + t] = function (e) {
                ((this[n] = e), this._changed());
              }));
          },
          {},
        ),
      ),
      x = a.extend({
        _class: `Line`,
        initialize: function (e, t, n, r, i) {
          var a = !1;
          (arguments.length >= 4
            ? ((this._px = e),
              (this._py = t),
              (this._vx = n),
              (this._vy = r),
              (a = i))
            : ((this._px = e.x),
              (this._py = e.y),
              (this._vx = t.x),
              (this._vy = t.y),
              (a = n)),
            a || ((this._vx -= this._px), (this._vy -= this._py)));
        },
        getPoint: function () {
          return new m(this._px, this._py);
        },
        getVector: function () {
          return new m(this._vx, this._vy);
        },
        getLength: function () {
          return this.getVector().getLength();
        },
        intersect: function (e, t) {
          return x.intersect(
            this._px,
            this._py,
            this._vx,
            this._vy,
            e._px,
            e._py,
            e._vx,
            e._vy,
            !0,
            t,
          );
        },
        getSide: function (e, t) {
          return x.getSide(
            this._px,
            this._py,
            this._vx,
            this._vy,
            e.x,
            e.y,
            !0,
            t,
          );
        },
        getDistance: function (e) {
          return Math.abs(this.getSignedDistance(e));
        },
        getSignedDistance: function (e) {
          return x.getSignedDistance(
            this._px,
            this._py,
            this._vx,
            this._vy,
            e.x,
            e.y,
            !0,
          );
        },
        isCollinear: function (e) {
          return m.isCollinear(this._vx, this._vy, e._vx, e._vy);
        },
        isOrthogonal: function (e) {
          return m.isOrthogonal(this._vx, this._vy, e._vx, e._vy);
        },
        statics: {
          intersect: function (e, t, n, r, i, a, o, s, c, l) {
            c || ((n -= e), (r -= t), (o -= i), (s -= a));
            var u = n * s - r * o;
            if (!f.isMachineZero(u)) {
              var d = e - i,
                p = t - a,
                h = (o * p - s * d) / u,
                g = (n * p - r * d) / u,
                _ = 1e-12,
                v = -_,
                y = 1 + _;
              if (l || (v < h && h < y && v < g && g < y))
                return (
                  l || (h = h <= 0 ? 0 : h >= 1 ? 1 : h),
                  new m(e + h * n, t + h * r)
                );
            }
          },
          getSide: function (e, t, n, r, i, a, o, s) {
            o || ((n -= e), (r -= t));
            var c = i - e,
              l = a - t,
              u = c * r - l * n;
            return (
              !s &&
                f.isMachineZero(u) &&
                ((u = (c * n + c * n) / (n * n + r * r)),
                u >= 0 && u <= 1 && (u = 0)),
              u < 0 ? -1 : +(u > 0)
            );
          },
          getSignedDistance: function (e, t, n, r, i, a, o) {
            return (
              o || ((n -= e), (r -= t)),
              n === 0
                ? r > 0
                  ? i - e
                  : e - i
                : r === 0
                  ? n < 0
                    ? a - t
                    : t - a
                  : ((i - e) * r - (a - t) * n) /
                    (r > n
                      ? r * Math.sqrt(1 + (n * n) / (r * r))
                      : n * Math.sqrt(1 + (r * r) / (n * n)))
            );
          },
          getDistance: function (e, t, n, r, i, a, o) {
            return Math.abs(x.getSignedDistance(e, t, n, r, i, a, o));
          },
        },
      }),
      S = l.extend({
        _class: `Project`,
        _list: `projects`,
        _reference: `project`,
        _compactSerialize: !0,
        initialize: function (e) {
          (l.call(this, !0),
            (this._children = []),
            (this._namedChildren = {}),
            (this._activeLayer = null),
            (this._currentStyle = new U(null, null, this)),
            (this._view = K.create(this, e || X.getCanvas(1, 1))),
            (this._selectionItems = {}),
            (this._selectionCount = 0),
            (this._updateVersion = 0));
        },
        _serialize: function (e, t) {
          return a.serialize(this._children, e, !0, t);
        },
        _changed: function (e, t) {
          if (e & 1) {
            var n = this._view;
            n &&
              ((n._needsUpdate = !0),
              !n._requested && n._autoUpdate && n.requestUpdate());
          }
          var r = this._changes;
          if (r && t) {
            var i = this._changesById,
              a = t._id,
              o = i[a];
            o ? (o.flags |= e) : r.push((i[a] = { item: t, flags: e }));
          }
        },
        clear: function () {
          for (var e = this._children, t = e.length - 1; t >= 0; t--)
            e[t].remove();
        },
        isEmpty: function () {
          return !this._children.length;
        },
        remove: function e() {
          return e.base.call(this)
            ? (this._view && this._view.remove(), !0)
            : !1;
        },
        getView: function () {
          return this._view;
        },
        getCurrentStyle: function () {
          return this._currentStyle;
        },
        setCurrentStyle: function (e) {
          this._currentStyle.set(e);
        },
        getIndex: function () {
          return this._index;
        },
        getOptions: function () {
          return this._scope.settings;
        },
        getLayers: function () {
          return this._children;
        },
        getActiveLayer: function () {
          return this._activeLayer || new T({ project: this, insert: !0 });
        },
        getSymbolDefinitions: function () {
          var e = [],
            t = {};
          return (
            this.getItems({
              class: O,
              match: function (n) {
                var r = n._definition,
                  i = r._id;
                return (t[i] || ((t[i] = !0), e.push(r)), !1);
              },
            }),
            e
          );
        },
        getSymbols: `getSymbolDefinitions`,
        getSelectedItems: function () {
          var e = this._selectionItems,
            t = [];
          for (var n in e) {
            var r = e[n],
              i = r._selection;
            i & 1 && r.isInserted() ? t.push(r) : i || this._updateSelection(r);
          }
          return t;
        },
        _updateSelection: function (e) {
          var t = e._id,
            n = this._selectionItems;
          e._selection
            ? n[t] !== e && (this._selectionCount++, (n[t] = e))
            : n[t] === e && (this._selectionCount--, delete n[t]);
        },
        selectAll: function () {
          for (var e = this._children, t = 0, n = e.length; t < n; t++)
            e[t].setFullySelected(!0);
        },
        deselectAll: function () {
          var e = this._selectionItems;
          for (var t in e) e[t].setFullySelected(!1);
        },
        addLayer: function (e) {
          return this.insertLayer(n, e);
        },
        insertLayer: function (e, t) {
          if (t instanceof T) {
            (t._remove(!1, !0),
              a.splice(this._children, [t], e, 0),
              t._setProject(this, !0));
            var n = t._name;
            (n && t.setName(n),
              this._changes && t._changed(5),
              (this._activeLayer ||= t));
          } else t = null;
          return t;
        },
        _insertItem: function (e, t, r) {
          return (
            (t =
              this.insertLayer(e, t) ||
              (
                this._activeLayer || this._insertItem(n, new T(C.NO_INSERT), !0)
              ).insertChild(e, t)),
            r && t.activate && t.activate(),
            t
          );
        },
        getItems: function (e) {
          return C._getItems(this, e);
        },
        getItem: function (e) {
          return C._getItems(this, e, null, null, !0)[0] || null;
        },
        importJSON: function (e) {
          this.activate();
          var t = this._activeLayer;
          return a.importJSON(e, t && t.isEmpty() && t);
        },
        removeOn: function (e) {
          var t = this._removeSets;
          if (t) {
            e === `mouseup` && (t.mousedrag = null);
            var n = t[e];
            if (n) {
              for (var r in n) {
                var i = n[r];
                for (var a in t) {
                  var o = t[a];
                  o && o != n && delete o[i._id];
                }
                i.remove();
              }
              t[e] = null;
            }
          }
        },
        draw: function (e, t, n) {
          (this._updateVersion++, e.save(), t.applyToContext(e));
          for (
            var r = this._children,
              i = new a({
                offset: new m(0, 0),
                pixelRatio: n,
                viewMatrix: t.isIdentity() ? null : t,
                matrices: [new b()],
                updateMatrix: !0,
              }),
              o = 0,
              s = r.length;
            o < s;
            o++
          )
            r[o].draw(e, i);
          if ((e.restore(), this._selectionCount > 0)) {
            (e.save(), (e.strokeWidth = 1));
            var c = this._selectionItems,
              l = this._scope.settings.handleSize,
              u = this._updateVersion;
            for (var d in c) c[d]._drawSelection(e, t, l, c, u);
            e.restore();
          }
        },
      }),
      C = a.extend(
        o,
        {
          statics: {
            extend: function e(t) {
              return (
                (t._serializeFields &&= a.set(
                  {},
                  this.prototype._serializeFields,
                  t._serializeFields,
                )),
                e.base.apply(this, arguments)
              );
            },
            INSERT: { insert: !0 },
            NO_INSERT: { insert: !1 },
          },
          _class: `Item`,
          _name: null,
          _applyMatrix: !0,
          _canApplyMatrix: !0,
          _canScaleStroke: !1,
          _pivot: null,
          _visible: !0,
          _blendMode: `normal`,
          _opacity: 1,
          _locked: !1,
          _guide: !1,
          _clipMask: !1,
          _selection: 0,
          _selectBounds: !0,
          _selectChildren: !1,
          _serializeFields: {
            name: null,
            applyMatrix: null,
            matrix: new b(),
            pivot: null,
            visible: !0,
            blendMode: `normal`,
            opacity: 1,
            locked: !1,
            guide: !1,
            clipMask: !1,
            selected: !1,
            data: {},
          },
          _prioritize: [`applyMatrix`],
        },
        new (function () {
          var e = [
            `onMouseDown`,
            `onMouseUp`,
            `onMouseDrag`,
            `onClick`,
            `onDoubleClick`,
            `onMouseMove`,
            `onMouseEnter`,
            `onMouseLeave`,
          ];
          return a.each(
            e,
            function (e) {
              this._events[e] = {
                install: function (e) {
                  this.getView()._countItemEvent(e, 1);
                },
                uninstall: function (e) {
                  this.getView()._countItemEvent(e, -1);
                },
              };
            },
            {
              _events: {
                onFrame: {
                  install: function () {
                    this.getView()._animateItem(this, !0);
                  },
                  uninstall: function () {
                    this.getView()._animateItem(this, !1);
                  },
                },
                onLoad: {},
                onError: {},
              },
              statics: { _itemHandlers: e },
            },
          );
        })(),
        {
          initialize: function () {},
          _initialize: function (e, t) {
            var r = e && a.isPlainObject(e),
              i = r && e.internal === !0,
              o = (this._matrix = new b()),
              s = (r && e.project) || Q.project,
              c = Q.settings;
            return (
              (this._id = i ? null : p.get()),
              (this._parent = this._index = null),
              (this._applyMatrix = this._canApplyMatrix && c.applyMatrix),
              t && o.translate(t),
              (o._owner = this),
              (this._style = new U(s._currentStyle, this, s)),
              i ||
              (r && e.insert == 0) ||
              (!c.insertItems && !(r && e.insert == 1))
                ? this._setProject(s)
                : ((r && e.parent) || s)._insertItem(n, this, !0),
              r &&
                e !== C.NO_INSERT &&
                e !== C.INSERT &&
                this.set(e, {
                  internal: !0,
                  insert: !0,
                  project: !0,
                  parent: !0,
                }),
              r
            );
          },
          _serialize: function (e, t) {
            var n = {},
              r = this;
            function i(i) {
              for (var o in i) {
                var s = r[o];
                a.equals(s, o === `leading` ? i.fontSize * 1.2 : i[o]) ||
                  (n[o] = a.serialize(s, e, o !== `data`, t));
              }
            }
            return (
              i(this._serializeFields),
              this instanceof w || i(this._style._defaults),
              [this._class, n]
            );
          },
          _changed: function (e) {
            var t = this._symbol,
              r = this._parent || t,
              i = this._project;
            (e & 8 && (this._bounds = this._position = this._decomposed = n),
              e & 16 && (this._globalMatrix = n),
              r && e & 72 && C._clearBoundsCache(r),
              e & 2 && C._clearBoundsCache(this),
              i && i._changed(e, this),
              t && t._changed(e));
          },
          getId: function () {
            return this._id;
          },
          getName: function () {
            return this._name;
          },
          setName: function (e) {
            if ((this._name && this._removeNamed(), e === +e + ``))
              throw Error(
                `Names consisting only of numbers are not supported.`,
              );
            var t = this._getOwner();
            if (e && t) {
              var r = t._children,
                i = t._namedChildren;
              ((i[e] = i[e] || []).push(this), e in r || (r[e] = this));
            }
            ((this._name = e || n), this._changed(256));
          },
          getStyle: function () {
            return this._style;
          },
          setStyle: function (e) {
            this.getStyle().set(e);
          },
        },
        a.each(
          [`locked`, `visible`, `blendMode`, `opacity`, `guide`],
          function (e) {
            var t = a.capitalize(e),
              n = `_` + e,
              r = { locked: 256, visible: 265 };
            ((this[`get` + t] = function () {
              return this[n];
            }),
              (this[`set` + t] = function (t) {
                t != this[n] && ((this[n] = t), this._changed(r[e] || 257));
              }));
          },
          {},
        ),
        {
          beans: !0,
          getSelection: function () {
            return this._selection;
          },
          setSelection: function (e) {
            if (e !== this._selection) {
              this._selection = e;
              var t = this._project;
              t && (t._updateSelection(this), this._changed(257));
            }
          },
          _changeSelection: function (e, t) {
            var n = this._selection;
            this.setSelection(t ? n | e : n & ~e);
          },
          isSelected: function () {
            if (this._selectChildren) {
              for (var e = this._children, t = 0, n = e.length; t < n; t++)
                if (e[t].isSelected()) return !0;
            }
            return !!(this._selection & 1);
          },
          setSelected: function (e) {
            if (this._selectChildren)
              for (var t = this._children, n = 0, r = t.length; n < r; n++)
                t[n].setSelected(e);
            this._changeSelection(1, e);
          },
          isFullySelected: function () {
            var e = this._children,
              t = !!(this._selection & 1);
            if (e && t) {
              for (var n = 0, r = e.length; n < r; n++)
                if (!e[n].isFullySelected()) return !1;
              return !0;
            }
            return t;
          },
          setFullySelected: function (e) {
            var t = this._children;
            if (t)
              for (var n = 0, r = t.length; n < r; n++)
                t[n].setFullySelected(e);
            this._changeSelection(1, e);
          },
          isClipMask: function () {
            return this._clipMask;
          },
          setClipMask: function (e) {
            this._clipMask != (e = !!e) &&
              ((this._clipMask = e),
              e && (this.setFillColor(null), this.setStrokeColor(null)),
              this._changed(257),
              this._parent && this._parent._changed(2048));
          },
          getData: function () {
            return ((this._data ||= {}), this._data);
          },
          setData: function (e) {
            this._data = e;
          },
          getPosition: function (e) {
            var t = e ? m : h,
              n = (this._position ||= this._getPositionFromBounds());
            return new t(n.x, n.y, this, `setPosition`);
          },
          setPosition: function () {
            this.translate(m.read(arguments).subtract(this.getPosition(!0)));
          },
          _getPositionFromBounds: function (e) {
            return this._pivot
              ? this._matrix._transformPoint(this._pivot)
              : (e || this.getBounds()).getCenter(!0);
          },
          getPivot: function () {
            var e = this._pivot;
            return e ? new h(e.x, e.y, this, `setPivot`) : null;
          },
          setPivot: function () {
            ((this._pivot = m.read(arguments, 0, { clone: !0, readNull: !0 })),
              (this._position = n));
          },
        },
        a.each(
          {
            getStrokeBounds: { stroke: !0 },
            getHandleBounds: { handle: !0 },
            getInternalBounds: { internal: !0 },
          },
          function (e, t) {
            this[t] = function (t) {
              return this.getBounds(t, e);
            };
          },
          {
            beans: !0,
            getBounds: function (e, t) {
              var n = t || e instanceof b,
                r = a.set({}, n ? t : e, this._boundsOptions);
              (!r.stroke || this.getStrokeScaling()) && (r.cacheItem = this);
              var i = this._getCachedBounds(n && e, r).rect;
              return arguments.length
                ? i
                : new y(i.x, i.y, i.width, i.height, this, `setBounds`);
            },
            setBounds: function () {
              var e = v.read(arguments),
                t = this.getBounds(),
                n = this._matrix,
                r = new b(),
                i = e.getCenter();
              (r.translate(i),
                (e.width != t.width || e.height != t.height) &&
                  (n.isInvertible() ||
                    (n.set(n._backup || new b().translate(n.getTranslation())),
                    (t = this.getBounds())),
                  r.scale(
                    t.width === 0 ? 0 : e.width / t.width,
                    t.height === 0 ? 0 : e.height / t.height,
                  )),
                (i = t.getCenter()),
                r.translate(-i.x, -i.y),
                this.transform(r));
            },
            _getBounds: function (e, t) {
              var n = this._children;
              return !n || !n.length
                ? new v()
                : (C._updateBoundsCache(this, t.cacheItem),
                  C._getBounds(n, e, t));
            },
            _getBoundsCacheKey: function (e, t) {
              return [+!!e.stroke, +!!e.handle, +!!t].join(``);
            },
            _getCachedBounds: function (e, t, n) {
              e &&= e._orNullIfIdentity();
              var r = t.internal && !n,
                i = t.cacheItem,
                a = r ? null : this._matrix._orNullIfIdentity(),
                o = i && (!e || e.equals(a)) && this._getBoundsCacheKey(t, r),
                s = this._bounds;
              if (
                (C._updateBoundsCache(this._parent || this._symbol, i),
                o && s && o in s)
              ) {
                var c = s[o];
                return { rect: c.rect.clone(), nonscaling: c.nonscaling };
              }
              var l = this._getBounds(e || a, t),
                u = l.rect || l,
                d = this._style,
                f = l.nonscaling || (d.hasStroke() && !d.getStrokeScaling());
              if (o) {
                s || (this._bounds = s = {});
                var c = (s[o] = {
                  rect: u.clone(),
                  nonscaling: f,
                  internal: r,
                });
              }
              return { rect: u, nonscaling: f };
            },
            _getStrokeMatrix: function (e, t) {
              var n = this.getStrokeScaling()
                  ? null
                  : t && t.internal
                    ? this
                    : this._parent || (this._symbol && this._symbol._item),
                r = n ? n.getViewMatrix().invert() : e;
              return r && r._shiftless();
            },
            statics: {
              _updateBoundsCache: function (e, t) {
                if (e && t) {
                  var n = t._id,
                    r = (e._boundsCache = e._boundsCache || {
                      ids: {},
                      list: [],
                    });
                  r.ids[n] || (r.list.push(t), (r.ids[n] = t));
                }
              },
              _clearBoundsCache: function (e) {
                var t = e._boundsCache;
                if (t) {
                  e._bounds = e._position = e._boundsCache = n;
                  for (var r = 0, i = t.list, a = i.length; r < a; r++) {
                    var o = i[r];
                    o !== e &&
                      ((o._bounds = o._position = n),
                      o._boundsCache && C._clearBoundsCache(o));
                  }
                }
              },
              _getBounds: function (e, t, n) {
                var r = 1 / 0,
                  i = -r,
                  a = r,
                  o = i,
                  s = !1;
                n ||= {};
                for (var c = 0, l = e.length; c < l; c++) {
                  var u = e[c];
                  if (u._visible && !u.isEmpty(!0)) {
                    var d = u._getCachedBounds(
                        t && t.appended(u._matrix),
                        n,
                        !0,
                      ),
                      f = d.rect;
                    ((r = Math.min(f.x, r)),
                      (a = Math.min(f.y, a)),
                      (i = Math.max(f.x + f.width, i)),
                      (o = Math.max(f.y + f.height, o)),
                      d.nonscaling && (s = !0));
                  }
                }
                return {
                  rect: isFinite(r) ? new v(r, a, i - r, o - a) : new v(),
                  nonscaling: s,
                };
              },
            },
          },
        ),
        {
          beans: !0,
          _decompose: function () {
            return this._applyMatrix
              ? null
              : (this._decomposed ||= this._matrix.decompose());
          },
          getRotation: function () {
            var e = this._decompose();
            return e ? e.rotation : 0;
          },
          setRotation: function (e) {
            var t = this.getRotation();
            if (t != null && e != null) {
              var n = this._decomposed;
              (this.rotate(e - t),
                n && ((n.rotation = e), (this._decomposed = n)));
            }
          },
          getScaling: function () {
            var e = this._decompose(),
              t = e && e.scaling;
            return new h(t ? t.x : 1, t ? t.y : 1, this, `setScaling`);
          },
          setScaling: function () {
            var e = this.getScaling(),
              t = m.read(arguments, 0, { clone: !0, readNull: !0 });
            if (e && t && !e.equals(t)) {
              var n = this.getRotation(),
                r = this._decomposed,
                i = new b(),
                a = f.isZero;
              if (a(e.x) || a(e.y))
                (i.translate(r.translation),
                  n && i.rotate(n),
                  i.scale(t.x, t.y),
                  this._matrix.set(i));
              else {
                var o = this.getPosition(!0);
                (i.translate(o),
                  n && i.rotate(n),
                  i.scale(t.x / e.x, t.y / e.y),
                  n && i.rotate(-n),
                  i.translate(o.negate()),
                  this.transform(i));
              }
              r && ((r.scaling = t), (this._decomposed = r));
            }
          },
          getMatrix: function () {
            return this._matrix;
          },
          setMatrix: function () {
            var e = this._matrix;
            e.set.apply(e, arguments);
          },
          getGlobalMatrix: function (e) {
            var t = this._globalMatrix;
            if (t)
              for (var n = this._parent, r = []; n; ) {
                if (!n._globalMatrix) {
                  t = null;
                  for (var i = 0, a = r.length; i < a; i++)
                    r[i]._globalMatrix = null;
                  break;
                }
                (r.push(n), (n = n._parent));
              }
            if (!t) {
              t = this._globalMatrix = this._matrix.clone();
              var n = this._parent;
              n && t.prepend(n.getGlobalMatrix(!0));
            }
            return e ? t : t.clone();
          },
          getViewMatrix: function () {
            return this.getGlobalMatrix().prepend(this.getView()._matrix);
          },
          getApplyMatrix: function () {
            return this._applyMatrix;
          },
          setApplyMatrix: function (e) {
            (this._applyMatrix = this._canApplyMatrix && !!e) &&
              this.transform(null, !0);
          },
          getTransformContent: `#getApplyMatrix`,
          setTransformContent: `#setApplyMatrix`,
        },
        {
          getProject: function () {
            return this._project;
          },
          _setProject: function (e, t) {
            if (this._project !== e) {
              (this._project && this._installEvents(!1), (this._project = e));
              for (var n = this._children, r = 0, i = n && n.length; r < i; r++)
                n[r]._setProject(e);
              t = !0;
            }
            t && this._installEvents(!0);
          },
          getView: function () {
            return this._project._view;
          },
          _installEvents: function e(t) {
            e.base.call(this, t);
            for (var n = this._children, r = 0, i = n && n.length; r < i; r++)
              n[r]._installEvents(t);
          },
          getLayer: function () {
            for (var e = this; (e = e._parent); ) if (e instanceof T) return e;
            return null;
          },
          getParent: function () {
            return this._parent;
          },
          setParent: function (e) {
            return e.addChild(this);
          },
          _getOwner: `#getParent`,
          getChildren: function () {
            return this._children;
          },
          setChildren: function (e) {
            (this.removeChildren(), this.addChildren(e));
          },
          getFirstChild: function () {
            return (this._children && this._children[0]) || null;
          },
          getLastChild: function () {
            return (
              (this._children && this._children[this._children.length - 1]) ||
              null
            );
          },
          getNextSibling: function () {
            var e = this._getOwner();
            return (e && e._children[this._index + 1]) || null;
          },
          getPreviousSibling: function () {
            var e = this._getOwner();
            return (e && e._children[this._index - 1]) || null;
          },
          getIndex: function () {
            return this._index;
          },
          setIndex: function (e) {
            var t = this._parent,
              r = t && t._children;
            r && t.insertChildren(e in r ? e : n, [this]);
          },
          equals: function (e) {
            return (
              e === this ||
              (e &&
                this._class === e._class &&
                this._style.equals(e._style) &&
                this._matrix.equals(e._matrix) &&
                this._locked === e._locked &&
                this._visible === e._visible &&
                this._blendMode === e._blendMode &&
                this._opacity === e._opacity &&
                this._clipMask === e._clipMask &&
                this._guide === e._guide &&
                this._equals(e)) ||
              !1
            );
          },
          _equals: function (e) {
            return a.equals(this._children, e._children);
          },
          clone: function (e) {
            var t = new this.constructor(C.NO_INSERT),
              r = this._children,
              i = a.pick(e ? e.insert : n, e === n || e === !0),
              o = a.pick(e ? e.deep : n, !0);
            (r && t.copyAttributes(this),
              (!r || o) && t.copyContent(this),
              r || t.copyAttributes(this),
              i && t.insertAbove(this));
            var s = this._name,
              c = this._parent;
            if (s && c) {
              for (var r = c._children, l = s, u = 1; r[s]; ) s = l + ` ` + u++;
              s !== l && t.setName(s);
            }
            return t;
          },
          copyContent: function (e) {
            for (var t = e._children, n = 0, r = t && t.length; n < r; n++)
              this.addChild(t[n].clone(!1), !0);
          },
          copyAttributes: function (e, t) {
            this.setStyle(e._style);
            for (
              var n = [
                  `_locked`,
                  `_visible`,
                  `_blendMode`,
                  `_opacity`,
                  `_clipMask`,
                  `_guide`,
                ],
                r = 0,
                i = n.length;
              r < i;
              r++
            ) {
              var o = n[r];
              e.hasOwnProperty(o) && (this[o] = e[o]);
            }
            (t || this._matrix.set(e._matrix, !0),
              this.setApplyMatrix(e._applyMatrix),
              this.setPivot(e._pivot),
              this.setSelection(e._selection));
            var s = e._data,
              c = e._name;
            ((this._data = s ? a.clone(s) : null), c && this.setName(c));
          },
          rasterize: function (e, t) {
            var r, i, o;
            (a.isPlainObject(e)
              ? ((r = e.resolution), (i = e.insert), (o = e.raster))
              : ((r = e), (i = t)),
              (o ||= new D(C.NO_INSERT)));
            var s = this.getStrokeBounds(),
              c = (r || this.getView().getResolution()) / 72,
              l = s.getTopLeft().floor(),
              u = new g(s.getBottomRight().ceil().subtract(l)),
              d = u.multiply(c);
            if ((o.setSize(d, !0), !d.isZero())) {
              var f = o.getContext(!0),
                p = new b().scale(c).translate(l.negate());
              (f.save(),
                p.applyToContext(f),
                this.draw(f, new a({ matrices: [p] })),
                f.restore());
            }
            return (
              o._matrix.set(new b().translate(l.add(u.divide(2))).scale(1 / c)),
              (i === n || i) && o.insertAbove(this),
              o
            );
          },
          contains: function () {
            var e = this._matrix;
            return (
              e.isInvertible() &&
              !!this._contains(e._inverseTransform(m.read(arguments)))
            );
          },
          _contains: function (e) {
            var t = this._children;
            if (t) {
              for (var n = t.length - 1; n >= 0; n--)
                if (t[n].contains(e)) return !0;
              return !1;
            }
            return e.isInside(this.getInternalBounds());
          },
          isInside: function () {
            return v.read(arguments).contains(this.getBounds());
          },
          _asPathItem: function () {
            return new I.Rectangle({
              rectangle: this.getInternalBounds(),
              matrix: this._matrix,
              insert: !1,
            });
          },
          intersects: function (e, t) {
            return (
              e instanceof C &&
              this._asPathItem().getIntersections(e._asPathItem(), null, t, !0)
                .length > 0
            );
          },
        },
        new (function () {
          function e() {
            var e = arguments;
            return this._hitTest(m.read(e), A.getOptions(e));
          }
          function t() {
            var e = arguments,
              t = m.read(e),
              n = A.getOptions(e),
              r = [];
            return (this._hitTest(t, new a({ all: r }, n)), r);
          }
          function n(e, t, n, r) {
            var i = this._children;
            if (i)
              for (var a = i.length - 1; a >= 0; a--) {
                var o = i[a],
                  s = o !== r && o._hitTest(e, t, n);
                if (s && !t.all) return s;
              }
            return null;
          }
          return (
            S.inject({ hitTest: e, hitTestAll: t, _hitTest: n }),
            { hitTest: e, hitTestAll: t, _hitTestChildren: n }
          );
        })(),
        {
          _hitTest: function (e, t, n) {
            if (
              this._locked ||
              !this._visible ||
              (this._guide && !t.guides) ||
              this.isEmpty()
            )
              return null;
            var r = this._matrix,
              i = n
                ? n.appended(r)
                : this.getGlobalMatrix().prepend(this.getView()._matrix),
              o = Math.max(t.tolerance, 1e-12),
              s = (t._tolerancePadding = new g(
                I._getStrokePadding(o, r._shiftless().invert()),
              ));
            if (
              ((e = r._inverseTransform(e)),
              !e ||
                (!this._children &&
                  !this.getBounds({ internal: !0, stroke: !0, handle: !0 })
                    .expand(s.multiply(2))
                    ._containsPoint(e)))
            )
              return null;
            var c = !(
                (t.guides && !this._guide) ||
                (t.selected && !this.isSelected()) ||
                (t.type && t.type !== a.hyphenate(this._class)) ||
                (t.class && !(this instanceof t.class))
              ),
              l = t.match,
              u = this,
              d,
              f;
            function p(e) {
              return (
                e && l && !l(e) && (e = null),
                e && t.all && t.all.push(e),
                e
              );
            }
            function m(t, n) {
              var r = n ? d[`get` + n]() : u.getPosition();
              if (e.subtract(r).divide(s).length <= 1)
                return new A(t, u, { name: n ? a.hyphenate(n) : t, point: r });
            }
            var h = t.position,
              _ = t.center,
              v = t.bounds;
            if (c && this._parent && (h || _ || v)) {
              if (
                ((_ || v) && (d = this.getInternalBounds()),
                (f = (h && m(`position`)) || (_ && m(`center`, `Center`))),
                !f && v)
              )
                for (
                  var y = [
                      `TopLeft`,
                      `TopRight`,
                      `BottomLeft`,
                      `BottomRight`,
                      `LeftCenter`,
                      `TopCenter`,
                      `RightCenter`,
                      `BottomCenter`,
                    ],
                    b = 0;
                  b < 8 && !f;
                  b++
                )
                  f = m(`bounds`, y[b]);
              f = p(f);
            }
            return (
              (f ||=
                this._hitTestChildren(e, t, i) ||
                (c &&
                  p(
                    this._hitTestSelf(
                      e,
                      t,
                      i,
                      this.getStrokeScaling() ? null : i._shiftless().invert(),
                    ),
                  )) ||
                null),
              f && f.point && (f.point = r.transform(f.point)),
              f
            );
          },
          _hitTestSelf: function (e, t) {
            if (t.fill && this.hasFill() && this._contains(e))
              return new A(`fill`, this);
          },
          matches: function (e, t) {
            function n(e, t) {
              for (var r in e)
                if (e.hasOwnProperty(r)) {
                  var i = e[r],
                    o = t[r];
                  if (a.isPlainObject(i) && a.isPlainObject(o)) {
                    if (!n(i, o)) return !1;
                  } else if (!a.equals(i, o)) return !1;
                }
              return !0;
            }
            var r = typeof e;
            if (r === `object`) {
              for (var i in e)
                if (e.hasOwnProperty(i) && !this.matches(i, e[i])) return !1;
              return !0;
            }
            if (r === `function`) return e(this);
            if (e === `match`) return t(this);
            var o = /^(empty|editable)$/.test(e)
              ? this[`is` + a.capitalize(e)]()
              : e === `type`
                ? a.hyphenate(this._class)
                : this[e];
            if (e === `class`) {
              if (typeof t == `function`) return this instanceof t;
              o = this._class;
            }
            if (typeof t == `function`) return !!t(o);
            if (t) {
              if (t.test) return t.test(o);
              if (a.isPlainObject(t)) return n(t, o);
            }
            return a.equals(o, t);
          },
          getItems: function (e) {
            return C._getItems(this, e, this._matrix);
          },
          getItem: function (e) {
            return C._getItems(this, e, this._matrix, null, !0)[0] || null;
          },
          statics: {
            _getItems: function e(t, n, r, i, o) {
              if (!i) {
                var s = typeof n == `object` && n,
                  c = s && s.overlapping,
                  l = s && s.inside,
                  u = c || l,
                  d = u && v.read([u]);
                ((i = {
                  items: [],
                  recursive: s && s.recursive !== !1,
                  inside: !!l,
                  overlapping: !!c,
                  rect: d,
                  path: c && new I.Rectangle({ rectangle: d, insert: !1 }),
                }),
                  s &&
                    (n = a.filter({}, n, {
                      recursive: !0,
                      inside: !0,
                      overlapping: !0,
                    })));
              }
              var f = t._children,
                p = i.items,
                d = i.rect;
              r = d && (r || new b());
              for (var m = 0, h = f && f.length; m < h; m++) {
                var g = f[m],
                  _ = r && r.appended(g._matrix),
                  y = !0;
                if (d) {
                  var u = g.getBounds(_);
                  if (!d.intersects(u)) continue;
                  d.contains(u) ||
                    (i.overlapping &&
                      (u.contains(d) || i.path.intersects(g, _))) ||
                    (y = !1);
                }
                if (
                  (y && g.matches(n) && (p.push(g), o)) ||
                  (i.recursive !== !1 && e(g, n, _, i, o), o && p.length > 0)
                )
                  break;
              }
              return p;
            },
          },
        },
        {
          importJSON: function (e) {
            var t = a.importJSON(e, this);
            return t === this ? t : this.addChild(t);
          },
          addChild: function (e) {
            return this.insertChild(n, e);
          },
          insertChild: function (e, t) {
            var n = t ? this.insertChildren(e, [t]) : null;
            return n && n[0];
          },
          addChildren: function (e) {
            return this.insertChildren(this._children.length, e);
          },
          insertChildren: function (e, t) {
            var n = this._children;
            if (n && t && t.length > 0) {
              t = a.slice(t);
              for (var r = {}, i = t.length - 1; i >= 0; i--) {
                var o = t[i],
                  s = o && o._id;
                !o || r[s] ? t.splice(i, 1) : (o._remove(!1, !0), (r[s] = !0));
              }
              a.splice(n, t, e, 0);
              for (
                var c = this._project, l = c._changes, i = 0, u = t.length;
                i < u;
                i++
              ) {
                var o = t[i],
                  d = o._name;
                ((o._parent = this),
                  o._setProject(c, !0),
                  d && o.setName(d),
                  l && o._changed(5));
              }
              this._changed(11);
            } else t = null;
            return t;
          },
          _insertItem: `#insertChild`,
          _insertAt: function (e, t) {
            var n = e && e._getOwner(),
              r = e !== this && n ? this : null;
            return (
              r && (r._remove(!1, !0), n._insertItem(e._index + t, r)),
              r
            );
          },
          insertAbove: function (e) {
            return this._insertAt(e, 1);
          },
          insertBelow: function (e) {
            return this._insertAt(e, 0);
          },
          sendToBack: function () {
            var e = this._getOwner();
            return e ? e._insertItem(0, this) : null;
          },
          bringToFront: function () {
            var e = this._getOwner();
            return e ? e._insertItem(n, this) : null;
          },
          appendTop: `#addChild`,
          appendBottom: function (e) {
            return this.insertChild(0, e);
          },
          moveAbove: `#insertAbove`,
          moveBelow: `#insertBelow`,
          addTo: function (e) {
            return e._insertItem(n, this);
          },
          copyTo: function (e) {
            return this.clone(!1).addTo(e);
          },
          reduce: function (e) {
            var t = this._children;
            if (t && t.length === 1) {
              var n = t[0].reduce(e);
              return (
                this._parent
                  ? (n.insertAbove(this), this.remove())
                  : n.remove(),
                n
              );
            }
            return this;
          },
          _removeNamed: function () {
            var e = this._getOwner();
            if (e) {
              var t = e._children,
                n = e._namedChildren,
                r = this._name,
                i = n[r],
                a = i ? i.indexOf(this) : -1;
              a !== -1 &&
                (t[r] == this && delete t[r],
                i.splice(a, 1),
                i.length ? (t[r] = i[0]) : delete n[r]);
            }
          },
          _remove: function (e, t) {
            var n = this._getOwner(),
              r = this._project,
              i = this._index;
            return (
              this._style && this._style._dispose(),
              n
                ? (this._name && this._removeNamed(),
                  i != null &&
                    (r._activeLayer === this &&
                      (r._activeLayer =
                        this.getNextSibling() || this.getPreviousSibling()),
                    a.splice(n._children, null, i, 1)),
                  this._installEvents(!1),
                  e && r._changes && this._changed(5),
                  t && n._changed(11, this),
                  (this._parent = null),
                  !0)
                : !1
            );
          },
          remove: function () {
            return this._remove(!0, !0);
          },
          replaceWith: function (e) {
            var t = e && e.insertBelow(this);
            return (t && this.remove(), t);
          },
          removeChildren: function (e, t) {
            if (!this._children) return null;
            ((e ||= 0), (t = a.pick(t, this._children.length)));
            for (
              var n = a.splice(this._children, null, e, t - e),
                r = n.length - 1;
              r >= 0;
              r--
            )
              n[r]._remove(!0, !1);
            return (n.length > 0 && this._changed(11), n);
          },
          clear: `#removeChildren`,
          reverseChildren: function () {
            if (this._children) {
              this._children.reverse();
              for (var e = 0, t = this._children.length; e < t; e++)
                this._children[e]._index = e;
              this._changed(11);
            }
          },
          isEmpty: function (e) {
            var t = this._children,
              n = t ? t.length : 0;
            if (e) {
              for (var r = 0; r < n; r++) if (!t[r].isEmpty(e)) return !1;
              return !0;
            }
            return !n;
          },
          isEditable: function () {
            for (var e = this; e; ) {
              if (!e._visible || e._locked) return !1;
              e = e._parent;
            }
            return !0;
          },
          hasFill: function () {
            return this.getStyle().hasFill();
          },
          hasStroke: function () {
            return this.getStyle().hasStroke();
          },
          hasShadow: function () {
            return this.getStyle().hasShadow();
          },
          _getOrder: function (e) {
            function t(e) {
              var t = [];
              do t.unshift(e);
              while ((e = e._parent));
              return t;
            }
            for (
              var n = t(this),
                r = t(e),
                i = 0,
                a = Math.min(n.length, r.length);
              i < a;
              i++
            )
              if (n[i] != r[i]) return n[i]._index < r[i]._index ? 1 : -1;
            return 0;
          },
          hasChildren: function () {
            return this._children && this._children.length > 0;
          },
          isInserted: function () {
            return this._parent ? this._parent.isInserted() : !1;
          },
          isAbove: function (e) {
            return this._getOrder(e) === -1;
          },
          isBelow: function (e) {
            return this._getOrder(e) === 1;
          },
          isParent: function (e) {
            return this._parent === e;
          },
          isChild: function (e) {
            return e && e._parent === this;
          },
          isDescendant: function (e) {
            for (var t = this; (t = t._parent); ) if (t === e) return !0;
            return !1;
          },
          isAncestor: function (e) {
            return e ? e.isDescendant(this) : !1;
          },
          isSibling: function (e) {
            return this._parent === e._parent;
          },
          isGroupedWith: function (e) {
            for (var t = this._parent; t; ) {
              if (
                t._parent &&
                /^(Group|Layer|CompoundPath)$/.test(t._class) &&
                e.isDescendant(t)
              )
                return !0;
              t = t._parent;
            }
            return !1;
          },
        },
        a.each(
          [`rotate`, `scale`, `shear`, `skew`],
          function (e) {
            var t = e === `rotate`;
            this[e] = function () {
              var n = arguments,
                r = (t ? a : m).read(n),
                i = m.read(n, 0, { readNull: !0 });
              return this.transform(new b()[e](r, i || this.getPosition(!0)));
            };
          },
          {
            translate: function () {
              var e = new b();
              return this.transform(e.translate.apply(e, arguments));
            },
            transform: function (e, t, n) {
              var r = this._matrix,
                i = e && !e.isIdentity(),
                a =
                  (n && this._canApplyMatrix) ||
                  (this._applyMatrix &&
                    (i || !r.isIdentity() || (t && this._children)));
              if (!i && !a) return this;
              if (i) {
                (!e.isInvertible() &&
                  r.isInvertible() &&
                  (r._backup = r.getValues()),
                  r.prepend(e, !0));
                var o = this._style,
                  s = o.getFillColor(!0),
                  c = o.getStrokeColor(!0);
                (s && s.transform(e), c && c.transform(e));
              }
              if ((a &&= this._transformContent(r, t, n))) {
                var l = this._pivot;
                (l && r._transformPoint(l, l, !0),
                  r.reset(!0),
                  n && this._canApplyMatrix && (this._applyMatrix = !0));
              }
              var u = this._bounds,
                d = this._position;
              (i || a) && this._changed(25);
              var f = i && u && e.decompose();
              if (f && f.skewing.isZero() && f.rotation % 90 == 0) {
                for (var p in u) {
                  var m = u[p];
                  if (m.nonscaling) delete u[p];
                  else if (a || !m.internal) {
                    var h = m.rect;
                    e._transformBounds(h, h);
                  }
                }
                this._bounds = u;
                var g = u[this._getBoundsCacheKey(this._boundsOptions || {})];
                g && (this._position = this._getPositionFromBounds(g.rect));
              } else
                i &&
                  d &&
                  this._pivot &&
                  (this._position = e._transformPoint(d, d));
              return this;
            },
            _transformContent: function (e, t, n) {
              var r = this._children;
              if (r) {
                for (var i = 0, a = r.length; i < a; i++)
                  r[i].transform(e, t, n);
                return !0;
              }
            },
            globalToLocal: function () {
              return this.getGlobalMatrix(!0)._inverseTransform(
                m.read(arguments),
              );
            },
            localToGlobal: function () {
              return this.getGlobalMatrix(!0)._transformPoint(
                m.read(arguments),
              );
            },
            parentToLocal: function () {
              return this._matrix._inverseTransform(m.read(arguments));
            },
            localToParent: function () {
              return this._matrix._transformPoint(m.read(arguments));
            },
            fitBounds: function (e, t) {
              e = v.read(arguments);
              var n = this.getBounds(),
                r = n.height / n.width,
                i = e.height / e.width,
                a = (t ? r > i : r < i)
                  ? e.width / n.width
                  : e.height / n.height,
                o = new v(new m(), new g(n.width * a, n.height * a));
              (o.setCenter(e.getCenter()), this.setBounds(o));
            },
          },
        ),
        {
          _setStyles: function (e, t, n) {
            var r = this._style,
              i = this._matrix;
            if (
              (r.hasFill() &&
                (e.fillStyle = r.getFillColor().toCanvasStyle(e, i)),
              r.hasStroke())
            ) {
              ((e.strokeStyle = r.getStrokeColor().toCanvasStyle(e, i)),
                (e.lineWidth = r.getStrokeWidth()));
              var a = r.getStrokeJoin(),
                o = r.getStrokeCap(),
                s = r.getMiterLimit();
              if (
                (a && (e.lineJoin = a),
                o && (e.lineCap = o),
                s && (e.miterLimit = s),
                Q.support.nativeDash)
              ) {
                var c = r.getDashArray(),
                  l = r.getDashOffset();
                c &&
                  c.length &&
                  (`setLineDash` in e
                    ? (e.setLineDash(c), (e.lineDashOffset = l))
                    : ((e.mozDash = c), (e.mozDashOffset = l)));
              }
            }
            if (r.hasShadow()) {
              var u = t.pixelRatio || 1,
                d = n._shiftless().prepend(new b().scale(u, u)),
                f = d.transform(new m(r.getShadowBlur(), 0)),
                p = d.transform(this.getShadowOffset());
              ((e.shadowColor = r.getShadowColor().toCanvasStyle(e)),
                (e.shadowBlur = f.getLength()),
                (e.shadowOffsetX = p.x),
                (e.shadowOffsetY = p.y));
            }
          },
          draw: function (e, t, n) {
            if (
              ((this._updateVersion = this._project._updateVersion),
              this._visible && this._opacity !== 0)
            ) {
              var r = t.matrices,
                i = t.viewMatrix,
                a = this._matrix,
                o = r[r.length - 1].appended(a);
              if (o.isInvertible()) {
                ((i = i ? i.appended(o) : o),
                  r.push(o),
                  t.updateMatrix && (this._globalMatrix = o));
                var s = this._blendMode,
                  c = f.clamp(this._opacity, 0, 1),
                  l = s === `normal`,
                  u = se.nativeModes[s],
                  d =
                    (l && c === 1) ||
                    t.dontStart ||
                    t.clip ||
                    ((u || (l && c < 1)) && this._canComposite()),
                  p = t.pixelRatio || 1,
                  m,
                  h,
                  g;
                if (!d) {
                  var _ = this.getStrokeBounds(i);
                  if (!_.width || !_.height) {
                    r.pop();
                    return;
                  }
                  ((g = t.offset),
                    (h = t.offset = _.getTopLeft().floor()),
                    (m = e),
                    (e = X.getContext(_.getSize().ceil().add(1).multiply(p))),
                    p !== 1 && e.scale(p, p));
                }
                e.save();
                var v = n
                    ? n.appended(a)
                    : this._canScaleStroke && !this.getStrokeScaling(!0) && i,
                  y = !d && t.clipItem,
                  b = !v || y;
                if (
                  (d
                    ? ((e.globalAlpha = c),
                      u && (e.globalCompositeOperation = s))
                    : b && e.translate(-h.x, -h.y),
                  b && (d ? a : i).applyToContext(e),
                  y && t.clipItem.draw(e, t.extend({ clip: !0 })),
                  v)
                ) {
                  e.setTransform(p, 0, 0, p, 0, 0);
                  var x = t.offset;
                  x && e.translate(-x.x, -x.y);
                }
                (this._draw(e, t, i, v),
                  e.restore(),
                  r.pop(),
                  t.clip && !t.dontFinish && e.clip(this.getFillRule()),
                  d ||
                    (se.process(s, e, m, c, h.subtract(g).multiply(p)),
                    X.release(e),
                    (t.offset = g)));
              }
            }
          },
          _isUpdated: function (e) {
            var t = this._parent;
            if (t instanceof L) return t._isUpdated(e);
            var n = this._updateVersion === e;
            return (
              !n &&
                t &&
                t._visible &&
                t._isUpdated(e) &&
                ((this._updateVersion = e), (n = !0)),
              n
            );
          },
          _drawSelection: function (e, t, n, r, i) {
            var a = this._selection,
              o = a & 1,
              s = a & 2 || (o && this._selectBounds),
              c = a & 4;
            if (
              (this._drawSelected || (o = !1),
              (o || s || c) && this._isUpdated(i))
            ) {
              var l,
                u =
                  this.getSelectedColor(!0) ||
                  ((l = this.getLayer()) && l.getSelectedColor(!0)),
                d = t.appended(this.getGlobalMatrix(!0)),
                f = n / 2;
              if (
                ((e.strokeStyle = e.fillStyle =
                  u ? u.toCanvasStyle(e) : `#009dec`),
                o && this._drawSelected(e, d, r),
                c)
              ) {
                var p = this.getPosition(!0),
                  m = this._parent,
                  h = m ? m.localToGlobal(p) : p,
                  g = h.x,
                  _ = h.y;
                (e.beginPath(), e.arc(g, _, f, 0, Math.PI * 2, !0), e.stroke());
                for (
                  var v = [
                      [0, -1],
                      [1, 0],
                      [0, 1],
                      [-1, 0],
                    ],
                    y = f,
                    b = n + 1,
                    x = 0;
                  x < 4;
                  x++
                ) {
                  var S = v[x],
                    C = S[0],
                    w = S[1];
                  (e.moveTo(g + C * y, _ + w * y),
                    e.lineTo(g + C * b, _ + w * b),
                    e.stroke());
                }
              }
              if (s) {
                var T = d._transformCorners(this.getInternalBounds());
                e.beginPath();
                for (var x = 0; x < 8; x++)
                  e[x ? `lineTo` : `moveTo`](T[x], T[++x]);
                (e.closePath(), e.stroke());
                for (var x = 0; x < 8; x++)
                  e.fillRect(T[x] - f, T[++x] - f, n, n);
              }
            }
          },
          _canComposite: function () {
            return !1;
          },
        },
        a.each(
          [`down`, `drag`, `up`, `move`],
          function (e) {
            this[`removeOn` + a.capitalize(e)] = function () {
              var t = {};
              return ((t[e] = !0), this.removeOn(t));
            };
          },
          {
            removeOn: function (e) {
              for (var t in e)
                if (e[t]) {
                  var n = `mouse` + t,
                    r = this._project,
                    i = (r._removeSets = r._removeSets || {});
                  ((i[n] = i[n] || {}), (i[n][this._id] = this));
                }
              return this;
            },
          },
        ),
        {
          tween: function (e, t, n) {
            n || ((n = t), (t = e), (e = null), n || ((n = t), (t = null)));
            var r = n && n.easing,
              i = n && n.start,
              a = n != null && (typeof n == `number` ? n : n.duration),
              o = new oe(this, e, t, a, r, i);
            function s(e) {
              (o._handleFrame(e.time * 1e3), o.running || this.off(`frame`, s));
            }
            return (a && this.on(`frame`, s), o);
          },
          tweenTo: function (e, t) {
            return this.tween(null, e, t);
          },
          tweenFrom: function (e, t) {
            return this.tween(e, null, t);
          },
        },
      ),
      w = C.extend({
        _class: `Group`,
        _selectBounds: !1,
        _selectChildren: !0,
        _serializeFields: { children: [] },
        initialize: function (e) {
          ((this._children = []),
            (this._namedChildren = {}),
            this._initialize(e) ||
              this.addChildren(Array.isArray(e) ? e : arguments));
        },
        _changed: function e(t) {
          (e.base.call(this, t), t & 2050 && (this._clipItem = n));
        },
        _getClipItem: function () {
          var e = this._clipItem;
          if (e === n) {
            e = null;
            for (var t = this._children, r = 0, i = t.length; r < i; r++)
              if (t[r]._clipMask) {
                e = t[r];
                break;
              }
            this._clipItem = e;
          }
          return e;
        },
        isClipped: function () {
          return !!this._getClipItem();
        },
        setClipped: function (e) {
          var t = this.getFirstChild();
          t && t.setClipMask(e);
        },
        _getBounds: function e(t, n) {
          var r = this._getClipItem();
          return r
            ? r._getCachedBounds(
                r._matrix.prepended(t),
                a.set({}, n, { stroke: !1 }),
              )
            : e.base.call(this, t, n);
        },
        _hitTestChildren: function e(t, n, r) {
          var i = this._getClipItem();
          return (!i || i.contains(t)) && e.base.call(this, t, n, r, i);
        },
        _draw: function (e, t) {
          var n = t.clip,
            r = !n && this._getClipItem();
          ((t = t.extend({ clipItem: r, clip: !1 })),
            n
              ? (e.beginPath(), (t.dontStart = t.dontFinish = !0))
              : r && r.draw(e, t.extend({ clip: !0 })));
          for (var i = this._children, a = 0, o = i.length; a < o; a++) {
            var s = i[a];
            s !== r && s.draw(e, t);
          }
        },
      }),
      T = w.extend({
        _class: `Layer`,
        initialize: function () {
          w.apply(this, arguments);
        },
        _getOwner: function () {
          return this._parent || (this._index != null && this._project);
        },
        isInserted: function e() {
          return this._parent ? e.base.call(this) : this._index != null;
        },
        activate: function () {
          this._project._activeLayer = this;
        },
        _hitTestSelf: function () {},
      }),
      E = C.extend(
        {
          _class: `Shape`,
          _applyMatrix: !1,
          _canApplyMatrix: !1,
          _canScaleStroke: !0,
          _serializeFields: { type: null, size: null, radius: null },
          initialize: function (e, t) {
            this._initialize(e, t);
          },
          _equals: function (e) {
            return (
              this._type === e._type &&
              this._size.equals(e._size) &&
              a.equals(this._radius, e._radius)
            );
          },
          copyContent: function (e) {
            (this.setType(e._type),
              this.setSize(e._size),
              this.setRadius(e._radius));
          },
          getType: function () {
            return this._type;
          },
          setType: function (e) {
            this._type = e;
          },
          getShape: `#getType`,
          setShape: `#setType`,
          getSize: function () {
            var e = this._size;
            return new _(e.width, e.height, this, `setSize`);
          },
          setSize: function () {
            var e = g.read(arguments);
            if (!this._size) this._size = e.clone();
            else if (!this._size.equals(e)) {
              var t = this._type,
                n = e.width,
                r = e.height;
              (t === `rectangle`
                ? this._radius.set(g.min(this._radius, e.divide(2).abs()))
                : t === `circle`
                  ? ((n = r = (n + r) / 2), (this._radius = n / 2))
                  : t === `ellipse` && this._radius._set(n / 2, r / 2),
                this._size._set(n, r),
                this._changed(9));
            }
          },
          getRadius: function () {
            var e = this._radius;
            return this._type === `circle`
              ? e
              : new _(e.width, e.height, this, `setRadius`);
          },
          setRadius: function (e) {
            var t = this._type;
            if (t === `circle`) {
              if (e === this._radius) return;
              var n = e * 2;
              ((this._radius = e), this._size._set(n, n));
            } else if (((e = g.read(arguments)), !this._radius))
              this._radius = e.clone();
            else {
              if (this._radius.equals(e)) return;
              if ((this._radius.set(e), t === `rectangle`)) {
                var n = g.max(this._size, e.multiply(2));
                this._size.set(n);
              } else
                t === `ellipse` && this._size._set(e.width * 2, e.height * 2);
            }
            this._changed(9);
          },
          isEmpty: function () {
            return !1;
          },
          toPath: function (e) {
            var t = new I[a.capitalize(this._type)]({
              center: new m(),
              size: this._size,
              radius: this._radius,
              insert: !1,
            });
            return (
              t.copyAttributes(this),
              Q.settings.applyMatrix && t.setApplyMatrix(!0),
              (e === n || e) && t.insertAbove(this),
              t
            );
          },
          toShape: `#clone`,
          _asPathItem: function () {
            return this.toPath(!1);
          },
          _draw: function (e, t, n, r) {
            var i = this._style,
              a = i.hasFill(),
              o = i.hasStroke(),
              s = t.dontFinish || t.clip,
              c = !r;
            if (a || o || s) {
              var l = this._type,
                u = this._radius,
                d = l === `circle`;
              if ((t.dontStart || e.beginPath(), c && d))
                e.arc(0, 0, u, 0, Math.PI * 2, !0);
              else {
                var f = d ? u : u.width,
                  p = d ? u : u.height,
                  m = this._size,
                  h = m.width,
                  g = m.height;
                if (c && l === `rectangle` && f === 0 && p === 0)
                  e.rect(-h / 2, -g / 2, h, g);
                else {
                  var _ = h / 2,
                    v = g / 2,
                    y = 0.44771525016920644,
                    b = f * y,
                    x = p * y,
                    S = [
                      -_,
                      -v + p,
                      -_,
                      -v + x,
                      -_ + b,
                      -v,
                      -_ + f,
                      -v,
                      _ - f,
                      -v,
                      _ - b,
                      -v,
                      _,
                      -v + x,
                      _,
                      -v + p,
                      _,
                      v - p,
                      _,
                      v - x,
                      _ - b,
                      v,
                      _ - f,
                      v,
                      -_ + f,
                      v,
                      -_ + b,
                      v,
                      -_,
                      v - x,
                      -_,
                      v - p,
                    ];
                  (r && r.transform(S, S, 32),
                    e.moveTo(S[0], S[1]),
                    e.bezierCurveTo(S[2], S[3], S[4], S[5], S[6], S[7]),
                    _ !== f && e.lineTo(S[8], S[9]),
                    e.bezierCurveTo(S[10], S[11], S[12], S[13], S[14], S[15]),
                    v !== p && e.lineTo(S[16], S[17]),
                    e.bezierCurveTo(S[18], S[19], S[20], S[21], S[22], S[23]),
                    _ !== f && e.lineTo(S[24], S[25]),
                    e.bezierCurveTo(S[26], S[27], S[28], S[29], S[30], S[31]));
                }
              }
              e.closePath();
            }
            !s &&
              (a || o) &&
              (this._setStyles(e, t, n),
              a && (e.fill(i.getFillRule()), (e.shadowColor = `rgba(0,0,0,0)`)),
              o && e.stroke());
          },
          _canComposite: function () {
            return !(this.hasFill() && this.hasStroke());
          },
          _getBounds: function (e, t) {
            var n = new v(this._size).setCenter(0, 0),
              r = this._style,
              i = t.stroke && r.hasStroke() && r.getStrokeWidth();
            return (
              e && (n = e._transformBounds(n)),
              i
                ? n.expand(I._getStrokePadding(i, this._getStrokeMatrix(e, t)))
                : n
            );
          },
        },
        new (function () {
          function e(e, t, n) {
            var r = e._radius;
            if (!r.isZero())
              for (var i = e._size.divide(2), a = 1; a <= 4; a++) {
                var o = new m(a > 1 && a < 4 ? -1 : 1, a > 2 ? -1 : 1),
                  s = o.multiply(i),
                  c = s.subtract(o.multiply(r));
                if (new v(n ? s.add(o.multiply(n)) : s, c).contains(t))
                  return { point: c, quadrant: a };
              }
          }
          function t(e, t, n, r) {
            var i = e.divide(t);
            return (
              (!r || i.isInQuadrant(r)) &&
              i.subtract(i.normalize()).multiply(t).divide(n).length <= 1
            );
          }
          return {
            _contains: function t(n) {
              if (this._type === `rectangle`) {
                var r = e(this, n);
                return r
                  ? n.subtract(r.point).divide(this._radius).getLength() <= 1
                  : t.base.call(this, n);
              }
              return n.divide(this.size).getLength() <= 0.5;
            },
            _hitTestSelf: function n(r, i, a, o) {
              var s = !1,
                c = this._style,
                l = i.stroke && c.hasStroke(),
                u = i.fill && c.hasFill();
              if (l || u) {
                var d = this._type,
                  f = this._radius,
                  p = l ? c.getStrokeWidth() / 2 : 0,
                  m = i._tolerancePadding.add(
                    I._getStrokePadding(p, !c.getStrokeScaling() && o),
                  );
                if (d === `rectangle`) {
                  var h = m.multiply(2),
                    g = e(this, r, h);
                  if (g) s = t(r.subtract(g.point), f, m, g.quadrant);
                  else {
                    var _ = new v(this._size).setCenter(0, 0),
                      y = _.expand(h),
                      b = _.expand(h.negate());
                    s = y._containsPoint(r) && !b._containsPoint(r);
                  }
                } else s = t(r, f, m);
              }
              return s
                ? new A(l ? `stroke` : `fill`, this)
                : n.base.apply(this, arguments);
            },
          };
        })(),
        {
          statics: new (function () {
            function e(e, t, n, r, i) {
              var o = a.create(E.prototype);
              return (
                (o._type = e),
                (o._size = n),
                (o._radius = r),
                o._initialize(a.getNamed(i), t),
                o
              );
            }
            return {
              Circle: function () {
                var t = arguments,
                  n = m.readNamed(t, `center`),
                  r = a.readNamed(t, `radius`);
                return e(`circle`, n, new g(r * 2), r, t);
              },
              Rectangle: function () {
                var t = arguments,
                  n = v.readNamed(t, `rectangle`),
                  r = g.min(g.readNamed(t, `radius`), n.getSize(!0).divide(2));
                return e(`rectangle`, n.getCenter(!0), n.getSize(!0), r, t);
              },
              Ellipse: function () {
                var t = arguments,
                  n = E._readEllipse(t),
                  r = n.radius;
                return e(`ellipse`, n.center, r.multiply(2), r, t);
              },
              _readEllipse: function (e) {
                var t, n;
                if (a.hasNamed(e, `radius`))
                  ((t = m.readNamed(e, `center`)),
                    (n = g.readNamed(e, `radius`)));
                else {
                  var r = v.readNamed(e, `rectangle`);
                  ((t = r.getCenter(!0)), (n = r.getSize(!0).divide(2)));
                }
                return { center: t, radius: n };
              },
            };
          })(),
        },
      ),
      D = C.extend(
        {
          _class: `Raster`,
          _applyMatrix: !1,
          _canApplyMatrix: !1,
          _boundsOptions: { stroke: !1, handle: !1 },
          _serializeFields: { crossOrigin: null, source: null },
          _prioritize: [`crossOrigin`],
          _smoothing: `low`,
          beans: !0,
          initialize: function (e, t) {
            if (!this._initialize(e, t !== n && m.read(arguments))) {
              var r,
                a = typeof e,
                o =
                  a === `string`
                    ? i.getElementById(e)
                    : a === `object`
                      ? e
                      : null;
              if (o && o !== C.NO_INSERT) {
                if (o.getContext || o.naturalHeight != null) r = o;
                else if (o) {
                  var s = g.read(arguments);
                  s.isZero() || (r = X.getCanvas(s));
                }
              }
              r ? this.setImage(r) : this.setSource(e);
            }
            this._size || ((this._size = new g()), (this._loaded = !1));
          },
          _equals: function (e) {
            return this.getSource() === e.getSource();
          },
          copyContent: function (e) {
            var t = e._image,
              n = e._canvas;
            if (t) this._setImage(t);
            else if (n) {
              var r = X.getCanvas(e._size);
              (r.getContext(`2d`).drawImage(n, 0, 0), this._setImage(r));
            }
            this._crossOrigin = e._crossOrigin;
          },
          getSize: function () {
            var e = this._size;
            return new _(e ? e.width : 0, e ? e.height : 0, this, `setSize`);
          },
          setSize: function (e, t) {
            var n = g.read(arguments);
            if (n.equals(this._size)) t && this.clear();
            else if (n.width > 0 && n.height > 0) {
              var r = !t && this.getElement();
              (this._setImage(X.getCanvas(n)),
                r && this.getContext(!0).drawImage(r, 0, 0, n.width, n.height));
            } else
              (this._canvas && X.release(this._canvas),
                (this._size = n.clone()));
          },
          getWidth: function () {
            return this._size ? this._size.width : 0;
          },
          setWidth: function (e) {
            this.setSize(e, this.getHeight());
          },
          getHeight: function () {
            return this._size ? this._size.height : 0;
          },
          setHeight: function (e) {
            this.setSize(this.getWidth(), e);
          },
          getLoaded: function () {
            return this._loaded;
          },
          isEmpty: function () {
            var e = this._size;
            return !e || (e.width === 0 && e.height === 0);
          },
          getResolution: function () {
            var e = this._matrix,
              t = new m(0, 0).transform(e),
              n = new m(1, 0).transform(e).subtract(t),
              r = new m(0, 1).transform(e).subtract(t);
            return new g(72 / n.getLength(), 72 / r.getLength());
          },
          getPpi: `#getResolution`,
          getImage: function () {
            return this._image;
          },
          setImage: function (e) {
            var t = this;
            function n(e) {
              var n = t.getView(),
                r = (e && e.type) || `load`;
              n && t.responds(r) && ((Q = n._scope), t.emit(r, new J(e)));
            }
            (this._setImage(e),
              this._loaded
                ? setTimeout(n, 0)
                : e &&
                  G.add(e, {
                    load: function (r) {
                      (t._setImage(e), n(r));
                    },
                    error: n,
                  }));
          },
          _setImage: function (e) {
            (this._canvas && X.release(this._canvas),
              e && e.getContext
                ? ((this._image = null),
                  (this._canvas = e),
                  (this._loaded = !0))
                : ((this._image = e),
                  (this._canvas = null),
                  (this._loaded = !!(e && e.src && e.complete))),
              (this._size = new g(
                e ? e.naturalWidth || e.width : 0,
                e ? e.naturalHeight || e.height : 0,
              )),
              (this._context = null),
              this._changed(1033));
          },
          getCanvas: function () {
            if (!this._canvas) {
              var e = X.getContext(this._size);
              try {
                (this._image && e.drawImage(this._image, 0, 0),
                  (this._canvas = e.canvas));
              } catch {
                X.release(e);
              }
            }
            return this._canvas;
          },
          setCanvas: `#setImage`,
          getContext: function (e) {
            return (
              (this._context ||= this.getCanvas().getContext(`2d`)),
              e && ((this._image = null), this._changed(1025)),
              this._context
            );
          },
          setContext: function (e) {
            this._context = e;
          },
          getSource: function () {
            var e = this._image;
            return (e && e.src) || this.toDataURL();
          },
          setSource: function (t) {
            var n = new e.Image(),
              r = this._crossOrigin;
            (r && (n.crossOrigin = r), t && (n.src = t), this.setImage(n));
          },
          getCrossOrigin: function () {
            var e = this._image;
            return (e && e.crossOrigin) || this._crossOrigin || ``;
          },
          setCrossOrigin: function (e) {
            this._crossOrigin = e;
            var t = this._image;
            t && (t.crossOrigin = e);
          },
          getSmoothing: function () {
            return this._smoothing;
          },
          setSmoothing: function (e) {
            ((this._smoothing = typeof e == `string` ? e : e ? `low` : `off`),
              this._changed(257));
          },
          getElement: function () {
            return this._canvas || (this._loaded && this._image);
          },
        },
        {
          beans: !1,
          getSubCanvas: function () {
            var e = v.read(arguments),
              t = X.getContext(e.getSize());
            return (
              t.drawImage(
                this.getCanvas(),
                e.x,
                e.y,
                e.width,
                e.height,
                0,
                0,
                e.width,
                e.height,
              ),
              t.canvas
            );
          },
          getSubRaster: function () {
            var e = v.read(arguments),
              t = new D(C.NO_INSERT);
            return (
              t._setImage(this.getSubCanvas(e)),
              t.translate(e.getCenter().subtract(this.getSize().divide(2))),
              t._matrix.prepend(this._matrix),
              t.insertAbove(this),
              t
            );
          },
          toDataURL: function () {
            var e = this._image,
              t = e && e.src;
            if (/^data:/.test(t)) return t;
            var n = this.getCanvas();
            return n ? n.toDataURL.apply(n, arguments) : null;
          },
          drawImage: function (e) {
            var t = m.read(arguments, 1);
            this.getContext(!0).drawImage(e, t.x, t.y);
          },
          getAverageColor: function (e) {
            var t, n;
            if (
              (e
                ? e instanceof F
                  ? ((n = e), (t = e.getBounds()))
                  : typeof e == `object` &&
                    (`width` in e
                      ? (t = new v(e))
                      : `x` in e && (t = new v(e.x - 0.5, e.y - 0.5, 1, 1)))
                : (t = this.getBounds()),
              !t)
            )
              return null;
            var r = 32,
              i = Math.min(t.width, r),
              o = Math.min(t.height, r),
              s = D._sampleContext;
            (s
              ? s.clearRect(0, 0, r + 1, r + 1)
              : (s = D._sampleContext = X.getContext(new g(r))),
              s.save());
            var c = new b()
              .scale(i / t.width, o / t.height)
              .translate(-t.x, -t.y);
            (c.applyToContext(s),
              n && n.draw(s, new a({ clip: !0, matrices: [c] })),
              this._matrix.applyToContext(s));
            var l = this.getElement(),
              u = this._size;
            (l && s.drawImage(l, -u.width / 2, -u.height / 2), s.restore());
            for (
              var d = s.getImageData(0.5, 0.5, Math.ceil(i), Math.ceil(o)).data,
                f = [0, 0, 0],
                p = 0,
                m = 0,
                h = d.length;
              m < h;
              m += 4
            ) {
              var _ = d[m + 3];
              ((p += _),
                (_ /= 255),
                (f[0] += d[m] * _),
                (f[1] += d[m + 1] * _),
                (f[2] += d[m + 2] * _));
            }
            for (var m = 0; m < 3; m++) f[m] /= p;
            return p ? V.read(f) : null;
          },
          getPixel: function () {
            var e = m.read(arguments),
              t = this.getContext().getImageData(e.x, e.y, 1, 1).data;
            return new V(
              `rgb`,
              [t[0] / 255, t[1] / 255, t[2] / 255],
              t[3] / 255,
            );
          },
          setPixel: function () {
            var e = arguments,
              t = m.read(e),
              n = V.read(e),
              r = n._convert(`rgb`),
              i = n._alpha,
              a = this.getContext(!0),
              o = a.createImageData(1, 1),
              s = o.data;
            ((s[0] = r[0] * 255),
              (s[1] = r[1] * 255),
              (s[2] = r[2] * 255),
              (s[3] = i == null ? 255 : i * 255),
              a.putImageData(o, t.x, t.y));
          },
          clear: function () {
            var e = this._size;
            this.getContext(!0).clearRect(0, 0, e.width + 1, e.height + 1);
          },
          createImageData: function () {
            var e = g.read(arguments);
            return this.getContext().createImageData(e.width, e.height);
          },
          getImageData: function () {
            var e = v.read(arguments);
            return (
              e.isEmpty() && (e = new v(this._size)),
              this.getContext().getImageData(e.x, e.y, e.width, e.height)
            );
          },
          putImageData: function (e) {
            var t = m.read(arguments, 1);
            this.getContext(!0).putImageData(e, t.x, t.y);
          },
          setImageData: function (e) {
            (this.setSize(e), this.getContext(!0).putImageData(e, 0, 0));
          },
          _getBounds: function (e, t) {
            var n = new v(this._size).setCenter(0, 0);
            return e ? e._transformBounds(n) : n;
          },
          _hitTestSelf: function (e) {
            if (this._contains(e)) {
              var t = this;
              return new A(`pixel`, t, {
                offset: e.add(t._size.divide(2)).round(),
                color: {
                  get: function () {
                    return t.getPixel(this.offset);
                  },
                },
              });
            }
          },
          _draw: function (e, t, n) {
            var r = this.getElement();
            if (r && r.width > 0 && r.height > 0) {
              ((e.globalAlpha = f.clamp(this._opacity, 0, 1)),
                this._setStyles(e, t, n));
              var i = this._smoothing,
                a = i === `off`;
              (W.setPrefixed(
                e,
                a ? `imageSmoothingEnabled` : `imageSmoothingQuality`,
                !a && i,
              ),
                e.drawImage(r, -this._size.width / 2, -this._size.height / 2));
            }
          },
          _canComposite: function () {
            return !0;
          },
        },
      ),
      O = C.extend({
        _class: `SymbolItem`,
        _applyMatrix: !1,
        _canApplyMatrix: !1,
        _boundsOptions: { stroke: !0 },
        _serializeFields: { symbol: null },
        initialize: function (e, t) {
          this._initialize(e, t !== n && m.read(arguments, 1)) ||
            this.setDefinition(e instanceof k ? e : new k(e));
        },
        _equals: function (e) {
          return this._definition === e._definition;
        },
        copyContent: function (e) {
          this.setDefinition(e._definition);
        },
        getDefinition: function () {
          return this._definition;
        },
        setDefinition: function (e) {
          ((this._definition = e), this._changed(9));
        },
        getSymbol: `#getDefinition`,
        setSymbol: `#setDefinition`,
        isEmpty: function () {
          return this._definition._item.isEmpty();
        },
        _getBounds: function (e, t) {
          var n = this._definition._item;
          return n._getCachedBounds(n._matrix.prepended(e), t);
        },
        _hitTestSelf: function (e, t, n) {
          var r = t.extend({ all: !1 }),
            i = this._definition._item._hitTest(e, r, n);
          return (i && (i.item = this), i);
        },
        _draw: function (e, t) {
          this._definition._item.draw(e, t);
        },
      }),
      k = a.extend({
        _class: `SymbolDefinition`,
        initialize: function (e, t) {
          ((this._id = p.get()),
            (this.project = Q.project),
            e && this.setItem(e, t));
        },
        _serialize: function (e, t) {
          return t.add(this, function () {
            return a.serialize([this._class, this._item], e, !1, t);
          });
        },
        _changed: function (e) {
          (e & 8 && C._clearBoundsCache(this),
            e & 1 && this.project._changed(e));
        },
        getItem: function () {
          return this._item;
        },
        setItem: function (e, t) {
          (e._symbol && (e = e.clone()),
            this._item && (this._item._symbol = null),
            (this._item = e),
            e.remove(),
            e.setSelected(!1),
            t || e.setPosition(new m()),
            (e._symbol = this),
            this._changed(9));
        },
        getDefinition: `#getItem`,
        setDefinition: `#setItem`,
        place: function (e) {
          return new O(this, e);
        },
        clone: function () {
          return new k(this._item.clone(!1));
        },
        equals: function (e) {
          return e === this || (e && this._item.equals(e._item)) || !1;
        },
      }),
      A = a.extend({
        _class: `HitResult`,
        initialize: function (e, t, n) {
          ((this.type = e), (this.item = t), n && this.inject(n));
        },
        statics: {
          getOptions: function (e) {
            var t = e && a.read(e);
            return new a(
              {
                type: null,
                tolerance: Q.settings.hitTolerance,
                fill: !t,
                stroke: !t,
                segments: !t,
                handles: !1,
                ends: !1,
                position: !1,
                center: !1,
                bounds: !1,
                guides: !1,
                selected: !1,
              },
              t,
            );
          },
        },
      }),
      j = a.extend({
        _class: `Segment`,
        beans: !0,
        _selection: 0,
        initialize: function (e, t, r, i, a, o) {
          var s = arguments.length,
            c,
            l,
            u,
            d;
          (s > 0 &&
            (e == null || typeof e == `object`
              ? s === 1 && e && `point` in e
                ? ((c = e.point),
                  (l = e.handleIn),
                  (u = e.handleOut),
                  (d = e.selection))
                : ((c = e), (l = t), (u = r), (d = i))
              : ((c = [e, t]),
                (l = r === n ? null : [r, i]),
                (u = a === n ? null : [a, o]))),
            new M(c, this, `_point`),
            new M(l, this, `_handleIn`),
            new M(u, this, `_handleOut`),
            d && this.setSelection(d));
        },
        _serialize: function (e, t) {
          var n = this._point,
            r = this._selection,
            i =
              r || this.hasHandles() ? [n, this._handleIn, this._handleOut] : n;
          return (r && i.push(r), a.serialize(i, e, !0, t));
        },
        _changed: function (e) {
          var t = this._path;
          if (t) {
            var n = t._curves,
              r = this._index,
              i;
            (n &&
              ((!e || e === this._point || e === this._handleIn) &&
                (i = r > 0 ? n[r - 1] : t._closed ? n[n.length - 1] : null) &&
                i._changed(),
              (!e || e === this._point || e === this._handleOut) &&
                (i = n[r]) &&
                i._changed()),
              t._changed(41));
          }
        },
        getPoint: function () {
          return this._point;
        },
        setPoint: function () {
          this._point.set(m.read(arguments));
        },
        getHandleIn: function () {
          return this._handleIn;
        },
        setHandleIn: function () {
          this._handleIn.set(m.read(arguments));
        },
        getHandleOut: function () {
          return this._handleOut;
        },
        setHandleOut: function () {
          this._handleOut.set(m.read(arguments));
        },
        hasHandles: function () {
          return !this._handleIn.isZero() || !this._handleOut.isZero();
        },
        isSmooth: function () {
          var e = this._handleIn,
            t = this._handleOut;
          return !e.isZero() && !t.isZero() && e.isCollinear(t);
        },
        clearHandles: function () {
          (this._handleIn._set(0, 0), this._handleOut._set(0, 0));
        },
        getSelection: function () {
          return this._selection;
        },
        setSelection: function (e) {
          var t = this._selection,
            n = this._path;
          ((this._selection = e ||= 0),
            n && e !== t && (n._updateSelection(this, t, e), n._changed(257)));
        },
        _changeSelection: function (e, t) {
          var n = this._selection;
          this.setSelection(t ? n | e : n & ~e);
        },
        isSelected: function () {
          return !!(this._selection & 7);
        },
        setSelected: function (e) {
          this._changeSelection(7, e);
        },
        getIndex: function () {
          return this._index === n ? null : this._index;
        },
        getPath: function () {
          return this._path || null;
        },
        getCurve: function () {
          var e = this._path,
            t = this._index;
          return e
            ? (t > 0 && !e._closed && t === e._segments.length - 1 && t--,
              e.getCurves()[t] || null)
            : null;
        },
        getLocation: function () {
          var e = this.getCurve();
          return e ? new P(e, this === e._segment1 ? 0 : 1) : null;
        },
        getNext: function () {
          var e = this._path && this._path._segments;
          return (
            (e && (e[this._index + 1] || (this._path._closed && e[0]))) || null
          );
        },
        smooth: function (e, t, r) {
          var i = e || {},
            a = i.type,
            o = i.factor,
            s = this.getPrevious(),
            c = this.getNext(),
            l = (s || this)._point,
            u = this._point,
            d = (c || this)._point,
            f = l.getDistance(u),
            p = u.getDistance(d);
          if (!a || a === `catmull-rom`) {
            var h = o === n ? 0.5 : o,
              g = f ** +h,
              _ = g * g,
              v = p ** +h,
              y = v * v;
            if (!t && s) {
              var b = 2 * y + 3 * v * g + _,
                x = 3 * v * (v + g);
              this.setHandleIn(
                x === 0
                  ? new m()
                  : new m(
                      (y * l._x + b * u._x - _ * d._x) / x - u._x,
                      (y * l._y + b * u._y - _ * d._y) / x - u._y,
                    ),
              );
            }
            if (!r && c) {
              var b = 2 * _ + 3 * g * v + y,
                x = 3 * g * (g + v);
              this.setHandleOut(
                x === 0
                  ? new m()
                  : new m(
                      (_ * d._x + b * u._x - y * l._x) / x - u._x,
                      (_ * d._y + b * u._y - y * l._y) / x - u._y,
                    ),
              );
            }
          } else if (a === `geometric`) {
            if (s && c) {
              var S = l.subtract(d),
                C = o === n ? 0.4 : o,
                w = (C * f) / (f + p);
              (t || this.setHandleIn(S.multiply(w)),
                r || this.setHandleOut(S.multiply(w - C)));
            }
          } else throw Error(`Smoothing method '` + a + `' not supported.`);
        },
        getPrevious: function () {
          var e = this._path && this._path._segments;
          return (
            (e &&
              (e[this._index - 1] ||
                (this._path._closed && e[e.length - 1]))) ||
            null
          );
        },
        isFirst: function () {
          return !this._index;
        },
        isLast: function () {
          var e = this._path;
          return (e && this._index === e._segments.length - 1) || !1;
        },
        reverse: function () {
          var e = this._handleIn,
            t = this._handleOut,
            n = e.clone();
          (e.set(t), t.set(n));
        },
        reversed: function () {
          return new j(this._point, this._handleOut, this._handleIn);
        },
        remove: function () {
          return this._path ? !!this._path.removeSegment(this._index) : !1;
        },
        clone: function () {
          return new j(this._point, this._handleIn, this._handleOut);
        },
        equals: function (e) {
          return (
            e === this ||
            (e &&
              this._class === e._class &&
              this._point.equals(e._point) &&
              this._handleIn.equals(e._handleIn) &&
              this._handleOut.equals(e._handleOut)) ||
            !1
          );
        },
        toString: function () {
          var e = [`point: ` + this._point];
          return (
            this._handleIn.isZero() || e.push(`handleIn: ` + this._handleIn),
            this._handleOut.isZero() || e.push(`handleOut: ` + this._handleOut),
            `{ ` + e.join(`, `) + ` }`
          );
        },
        transform: function (e) {
          (this._transformCoordinates(e, [, , , , , ,], !0), this._changed());
        },
        interpolate: function (e, t, n) {
          var r = 1 - n,
            i = n,
            a = e._point,
            o = t._point,
            s = e._handleIn,
            c = t._handleIn,
            l = t._handleOut,
            u = e._handleOut;
          (this._point._set(r * a._x + i * o._x, r * a._y + i * o._y, !0),
            this._handleIn._set(r * s._x + i * c._x, r * s._y + i * c._y, !0),
            this._handleOut._set(r * u._x + i * l._x, r * u._y + i * l._y, !0),
            this._changed());
        },
        _transformCoordinates: function (e, t, n) {
          var r = this._point,
            i = !n || !this._handleIn.isZero() ? this._handleIn : null,
            a = !n || !this._handleOut.isZero() ? this._handleOut : null,
            o = r._x,
            s = r._y,
            c = 2;
          return (
            (t[0] = o),
            (t[1] = s),
            i && ((t[c++] = i._x + o), (t[c++] = i._y + s)),
            a && ((t[c++] = a._x + o), (t[c++] = a._y + s)),
            e &&
              (e._transformCoordinates(t, t, c / 2),
              (o = t[0]),
              (s = t[1]),
              n
                ? ((r._x = o),
                  (r._y = s),
                  (c = 2),
                  i && ((i._x = t[c++] - o), (i._y = t[c++] - s)),
                  a && ((a._x = t[c++] - o), (a._y = t[c++] - s)))
                : (i || ((t[c++] = o), (t[c++] = s)),
                  a || ((t[c++] = o), (t[c++] = s)))),
            t
          );
        },
      }),
      M = m.extend({
        initialize: function (e, t, r) {
          var i, a, o;
          if (!e) i = a = 0;
          else if ((i = e[0]) !== n) a = e[1];
          else {
            var s = e;
            ((i = s.x) === n && ((s = m.read(arguments)), (i = s.x)),
              (a = s.y),
              (o = s.selected));
          }
          ((this._x = i),
            (this._y = a),
            (this._owner = t),
            (t[r] = this),
            o && this.setSelected(!0));
        },
        _set: function (e, t) {
          return (
            (this._x = e),
            (this._y = t),
            this._owner._changed(this),
            this
          );
        },
        getX: function () {
          return this._x;
        },
        setX: function (e) {
          ((this._x = e), this._owner._changed(this));
        },
        getY: function () {
          return this._y;
        },
        setY: function (e) {
          ((this._y = e), this._owner._changed(this));
        },
        isZero: function () {
          var e = f.isZero;
          return e(this._x) && e(this._y);
        },
        isSelected: function () {
          return !!(this._owner._selection & this._getSelection());
        },
        setSelected: function (e) {
          this._owner._changeSelection(this._getSelection(), e);
        },
        _getSelection: function () {
          var e = this._owner;
          return this === e._point
            ? 1
            : this === e._handleIn
              ? 2
              : this === e._handleOut
                ? 4
                : 0;
        },
      }),
      N = a.extend(
        {
          _class: `Curve`,
          beans: !0,
          initialize: function (e, t, n, r, i, a, o, s) {
            var c = arguments.length,
              l,
              u,
              d,
              f,
              p,
              m;
            (c === 3
              ? ((this._path = e), (l = t), (u = n))
              : c
                ? c === 1
                  ? `segment1` in e
                    ? ((l = new j(e.segment1)), (u = new j(e.segment2)))
                    : `point1` in e
                      ? ((d = e.point1),
                        (p = e.handle1),
                        (m = e.handle2),
                        (f = e.point2))
                      : Array.isArray(e) &&
                        ((d = [e[0], e[1]]),
                        (f = [e[6], e[7]]),
                        (p = [e[2] - e[0], e[3] - e[1]]),
                        (m = [e[4] - e[6], e[5] - e[7]]))
                  : c === 2
                    ? ((l = new j(e)), (u = new j(t)))
                    : c === 4
                      ? ((d = e), (p = t), (m = n), (f = r))
                      : c === 8 &&
                        ((d = [e, t]),
                        (f = [o, s]),
                        (p = [n - e, r - t]),
                        (m = [i - o, a - s]))
                : ((l = new j()), (u = new j())),
              (this._segment1 = l || new j(d, null, p)),
              (this._segment2 = u || new j(f, m, null)));
          },
          _serialize: function (e, t) {
            return a.serialize(
              this.hasHandles()
                ? [
                    this.getPoint1(),
                    this.getHandle1(),
                    this.getHandle2(),
                    this.getPoint2(),
                  ]
                : [this.getPoint1(), this.getPoint2()],
              e,
              !0,
              t,
            );
          },
          _changed: function () {
            this._length = this._bounds = n;
          },
          clone: function () {
            return new N(this._segment1, this._segment2);
          },
          toString: function () {
            var e = [`point1: ` + this._segment1._point];
            return (
              this._segment1._handleOut.isZero() ||
                e.push(`handle1: ` + this._segment1._handleOut),
              this._segment2._handleIn.isZero() ||
                e.push(`handle2: ` + this._segment2._handleIn),
              e.push(`point2: ` + this._segment2._point),
              `{ ` + e.join(`, `) + ` }`
            );
          },
          classify: function () {
            return N.classify(this.getValues());
          },
          remove: function () {
            var e = !1;
            if (this._path) {
              var t = this._segment2,
                n = t._handleOut;
              ((e = t.remove()), e && this._segment1._handleOut.set(n));
            }
            return e;
          },
          getPoint1: function () {
            return this._segment1._point;
          },
          setPoint1: function () {
            this._segment1._point.set(m.read(arguments));
          },
          getPoint2: function () {
            return this._segment2._point;
          },
          setPoint2: function () {
            this._segment2._point.set(m.read(arguments));
          },
          getHandle1: function () {
            return this._segment1._handleOut;
          },
          setHandle1: function () {
            this._segment1._handleOut.set(m.read(arguments));
          },
          getHandle2: function () {
            return this._segment2._handleIn;
          },
          setHandle2: function () {
            this._segment2._handleIn.set(m.read(arguments));
          },
          getSegment1: function () {
            return this._segment1;
          },
          getSegment2: function () {
            return this._segment2;
          },
          getPath: function () {
            return this._path;
          },
          getIndex: function () {
            return this._segment1._index;
          },
          getNext: function () {
            var e = this._path && this._path._curves;
            return (
              (e &&
                (e[this._segment1._index + 1] ||
                  (this._path._closed && e[0]))) ||
              null
            );
          },
          getPrevious: function () {
            var e = this._path && this._path._curves;
            return (
              (e &&
                (e[this._segment1._index - 1] ||
                  (this._path._closed && e[e.length - 1]))) ||
              null
            );
          },
          isFirst: function () {
            return !this._segment1._index;
          },
          isLast: function () {
            var e = this._path;
            return (e && this._segment1._index === e._curves.length - 1) || !1;
          },
          isSelected: function () {
            return (
              this.getPoint1().isSelected() &&
              this.getHandle1().isSelected() &&
              this.getHandle2().isSelected() &&
              this.getPoint2().isSelected()
            );
          },
          setSelected: function (e) {
            (this.getPoint1().setSelected(e),
              this.getHandle1().setSelected(e),
              this.getHandle2().setSelected(e),
              this.getPoint2().setSelected(e));
          },
          getValues: function (e) {
            return N.getValues(this._segment1, this._segment2, e);
          },
          getPoints: function () {
            for (var e = this.getValues(), t = [], n = 0; n < 8; n += 2)
              t.push(new m(e[n], e[n + 1]));
            return t;
          },
        },
        {
          getLength: function () {
            return (
              (this._length ??= N.getLength(this.getValues(), 0, 1)),
              this._length
            );
          },
          getArea: function () {
            return N.getArea(this.getValues());
          },
          getLine: function () {
            return new x(this._segment1._point, this._segment2._point);
          },
          getPart: function (e, t) {
            return new N(N.getPart(this.getValues(), e, t));
          },
          getPartLength: function (e, t) {
            return N.getLength(this.getValues(), e, t);
          },
          divideAt: function (e) {
            return this.divideAtTime(
              e && e.curve === this ? e.time : this.getTimeAt(e),
            );
          },
          divideAtTime: function (e, t) {
            var n = 1e-8,
              r = 1 - n,
              i = null;
            if (e >= n && e <= r) {
              var a = N.subdivide(this.getValues(), e),
                o = a[0],
                s = a[1],
                c = t || this.hasHandles(),
                l = this._segment1,
                u = this._segment2,
                d = this._path;
              c &&
                (l._handleOut._set(o[2] - o[0], o[3] - o[1]),
                u._handleIn._set(s[4] - s[6], s[5] - s[7]));
              var f = o[6],
                p = o[7],
                h = new j(
                  new m(f, p),
                  c && new m(o[4] - f, o[5] - p),
                  c && new m(s[2] - f, s[3] - p),
                );
              d
                ? (d.insert(l._index + 1, h), (i = this.getNext()))
                : ((this._segment2 = h), this._changed(), (i = new N(h, u)));
            }
            return i;
          },
          splitAt: function (e) {
            var t = this._path;
            return t ? t.splitAt(e) : null;
          },
          splitAtTime: function (e) {
            return this.splitAt(this.getLocationAtTime(e));
          },
          divide: function (e, t) {
            return this.divideAtTime(e === n ? 0.5 : t ? e : this.getTimeAt(e));
          },
          split: function (e, t) {
            return this.splitAtTime(e === n ? 0.5 : t ? e : this.getTimeAt(e));
          },
          reversed: function () {
            return new N(this._segment2.reversed(), this._segment1.reversed());
          },
          clearHandles: function () {
            (this._segment1._handleOut._set(0, 0),
              this._segment2._handleIn._set(0, 0));
          },
          statics: {
            getValues: function (e, t, n, r) {
              var i = e._point,
                a = e._handleOut,
                o = t._handleIn,
                s = t._point,
                c = i.x,
                l = i.y,
                u = s.x,
                d = s.y,
                f = r
                  ? [c, l, c, l, u, d, u, d]
                  : [c, l, c + a._x, l + a._y, u + o._x, d + o._y, u, d];
              return (n && n._transformCoordinates(f, f, 4), f);
            },
            subdivide: function (e, t) {
              var r = e[0],
                i = e[1],
                a = e[2],
                o = e[3],
                s = e[4],
                c = e[5],
                l = e[6],
                u = e[7];
              t === n && (t = 0.5);
              var d = 1 - t,
                f = d * r + t * a,
                p = d * i + t * o,
                m = d * a + t * s,
                h = d * o + t * c,
                g = d * s + t * l,
                _ = d * c + t * u,
                v = d * f + t * m,
                y = d * p + t * h,
                b = d * m + t * g,
                x = d * h + t * _,
                S = d * v + t * b,
                C = d * y + t * x;
              return [
                [r, i, f, p, v, y, S, C],
                [S, C, b, x, g, _, l, u],
              ];
            },
            getMonoCurves: function (e, t) {
              var n = [],
                r = +!t,
                i = e[r + 0],
                a = e[r + 2],
                o = e[r + 4],
                s = e[r + 6];
              if ((i >= a == a >= o && a >= o == o >= s) || N.isStraight(e))
                n.push(e);
              else {
                var c = 3 * (a - o) - i + s,
                  l = 2 * (i + o) - 4 * a,
                  u = a - i,
                  d = 1e-8,
                  p = 1 - d,
                  m = [],
                  h = f.solveQuadratic(c, l, u, m, d, p);
                if (!h) n.push(e);
                else {
                  m.sort();
                  var g = m[0],
                    _ = N.subdivide(e, g);
                  (n.push(_[0]),
                    h > 1 &&
                      ((g = (m[1] - g) / (1 - g)),
                      (_ = N.subdivide(_[1], g)),
                      n.push(_[0])),
                    n.push(_[1]));
                }
              }
              return n;
            },
            solveCubic: function (e, t, n, r, i, a) {
              var o = e[t],
                s = e[t + 2],
                c = e[t + 4],
                l = e[t + 6],
                u = 0;
              if (
                !(
                  (o < n && l < n && s < n && c < n) ||
                  (o > n && l > n && s > n && c > n)
                )
              ) {
                var d = 3 * (s - o),
                  p = 3 * (c - s) - d,
                  m = l - o - d - p;
                u = f.solveCubic(m, p, d, o - n, r, i, a);
              }
              return u;
            },
            getTimeOf: function (e, t) {
              var n = new m(e[0], e[1]),
                r = new m(e[6], e[7]),
                i = 1e-12,
                a = 1e-7;
              if ((t.isClose(n, i) ? 0 : t.isClose(r, i) ? 1 : null) === null)
                for (var o = [t.x, t.y], s = [], c = 0; c < 2; c++)
                  for (
                    var l = N.solveCubic(e, c, o[c], s, 0, 1), u = 0;
                    u < l;
                    u++
                  ) {
                    var d = s[u];
                    if (t.isClose(N.getPoint(e, d), a)) return d;
                  }
              return t.isClose(n, a) ? 0 : t.isClose(r, a) ? 1 : null;
            },
            getNearestTime: function (e, t) {
              if (N.isStraight(e)) {
                var n = e[0],
                  r = e[1],
                  i = e[6],
                  a = e[7],
                  o = i - n,
                  s = a - r,
                  c = o * o + s * s;
                if (c === 0) return 0;
                var l = ((t.x - n) * o + (t.y - r) * s) / c;
                return l < 1e-12
                  ? 0
                  : l > 0.999999999999
                    ? 1
                    : N.getTimeOf(e, new m(n + l * o, r + l * s));
              }
              var u = 100,
                d = 1 / 0,
                f = 0;
              function p(n) {
                if (n >= 0 && n <= 1) {
                  var r = t.getDistance(N.getPoint(e, n), !0);
                  if (r < d) return ((d = r), (f = n), !0);
                }
              }
              for (var h = 0; h <= u; h++) p(h / u);
              for (var g = 1 / (u * 2); g > 1e-8; )
                !p(f - g) && !p(f + g) && (g /= 2);
              return f;
            },
            getPart: function (e, t, n) {
              var r = t > n;
              if (r) {
                var i = t;
                ((t = n), (n = i));
              }
              return (
                t > 0 && (e = N.subdivide(e, t)[1]),
                n < 1 && (e = N.subdivide(e, (n - t) / (1 - t))[0]),
                r ? [e[6], e[7], e[4], e[5], e[2], e[3], e[0], e[1]] : e
              );
            },
            isFlatEnough: function (e, t) {
              var n = e[0],
                r = e[1],
                i = e[2],
                a = e[3],
                o = e[4],
                s = e[5],
                c = e[6],
                l = e[7],
                u = 3 * i - 2 * n - c,
                d = 3 * a - 2 * r - l,
                f = 3 * o - 2 * c - n,
                p = 3 * s - 2 * l - r;
              return (
                Math.max(u * u, f * f) + Math.max(d * d, p * p) <= 16 * t * t
              );
            },
            getArea: function (e) {
              var t = e[0],
                n = e[1],
                r = e[2],
                i = e[3],
                a = e[4],
                o = e[5],
                s = e[6],
                c = e[7];
              return (
                (3 *
                  ((c - n) * (r + a) -
                    (s - t) * (i + o) +
                    i * (t - a) -
                    r * (n - o) +
                    c * (a + t / 3) -
                    s * (o + n / 3))) /
                20
              );
            },
            getBounds: function (e) {
              for (
                var t = e.slice(0, 2), n = t.slice(), r = [0, 0], i = 0;
                i < 2;
                i++
              )
                N._addBounds(e[i], e[i + 2], e[i + 4], e[i + 6], i, 0, t, n, r);
              return new v(t[0], t[1], n[0] - t[0], n[1] - t[1]);
            },
            _addBounds: function (e, t, n, r, i, a, o, s, c) {
              function l(e, t) {
                var n = e - t,
                  r = e + t;
                (n < o[i] && (o[i] = n), r > s[i] && (s[i] = r));
              }
              a /= 2;
              var u = o[i] + a,
                d = s[i] - a;
              if (
                e < u ||
                t < u ||
                n < u ||
                r < u ||
                e > d ||
                t > d ||
                n > d ||
                r > d
              ) {
                if (t < e != t < r && n < e != n < r) (l(e, 0), l(r, 0));
                else {
                  var p = 3 * (t - n) - e + r,
                    m = 2 * (e + n) - 4 * t,
                    h = t - e,
                    g = f.solveQuadratic(p, m, h, c),
                    _ = 1e-8,
                    v = 1 - _;
                  l(r, 0);
                  for (var y = 0; y < g; y++) {
                    var b = c[y],
                      x = 1 - b;
                    _ <= b &&
                      b <= v &&
                      l(
                        x * x * x * e +
                          3 * x * x * b * t +
                          3 * x * b * b * n +
                          b * b * b * r,
                        a,
                      );
                  }
                }
              }
            },
          },
        },
        a.each(
          [`getBounds`, `getStrokeBounds`, `getHandleBounds`],
          function (e) {
            this[e] = function () {
              this._bounds ||= {};
              var t = this._bounds[e];
              return (
                (t ||= this._bounds[e] =
                  I[e]([this._segment1, this._segment2], !1, this._path)),
                t.clone()
              );
            };
          },
          {},
        ),
        a.each(
          {
            isStraight: function (e, t, n, r) {
              if (t.isZero() && n.isZero()) return !0;
              var i = r.subtract(e);
              if (i.isZero()) return !1;
              if (i.isCollinear(t) && i.isCollinear(n)) {
                var a = new x(e, r),
                  o = 1e-7;
                if (
                  a.getDistance(e.add(t)) < o &&
                  a.getDistance(r.add(n)) < o
                ) {
                  var s = i.dot(i),
                    c = i.dot(t) / s,
                    l = i.dot(n) / s;
                  return c >= 0 && c <= 1 && l <= 0 && l >= -1;
                }
              }
              return !1;
            },
            isLinear: function (e, t, n, r) {
              var i = r.subtract(e).divide(3);
              return t.equals(i) && n.negate().equals(i);
            },
          },
          function (e, t) {
            ((this[t] = function (t) {
              var n = this._segment1,
                r = this._segment2;
              return e(n._point, n._handleOut, r._handleIn, r._point, t);
            }),
              (this.statics[t] = function (t, n) {
                var r = t[0],
                  i = t[1],
                  a = t[6],
                  o = t[7];
                return e(
                  new m(r, i),
                  new m(t[2] - r, t[3] - i),
                  new m(t[4] - a, t[5] - o),
                  new m(a, o),
                  n,
                );
              }));
          },
          {
            statics: {},
            hasHandles: function () {
              return (
                !this._segment1._handleOut.isZero() ||
                !this._segment2._handleIn.isZero()
              );
            },
            hasLength: function (e) {
              return (
                (!this.getPoint1().equals(this.getPoint2()) ||
                  this.hasHandles()) &&
                this.getLength() > (e || 0)
              );
            },
            isCollinear: function (e) {
              return (
                e &&
                this.isStraight() &&
                e.isStraight() &&
                this.getLine().isCollinear(e.getLine())
              );
            },
            isHorizontal: function () {
              return (
                this.isStraight() &&
                Math.abs(this.getTangentAtTime(0.5).y) < 1e-8
              );
            },
            isVertical: function () {
              return (
                this.isStraight() &&
                Math.abs(this.getTangentAtTime(0.5).x) < 1e-8
              );
            },
          },
        ),
        {
          beans: !1,
          getLocationAt: function (e, t) {
            return this.getLocationAtTime(t ? e : this.getTimeAt(e));
          },
          getLocationAtTime: function (e) {
            return e != null && e >= 0 && e <= 1 ? new P(this, e) : null;
          },
          getTimeAt: function (e, t) {
            return N.getTimeAt(this.getValues(), e, t);
          },
          getParameterAt: `#getTimeAt`,
          getTimesWithTangent: function () {
            var e = m.read(arguments);
            return e.isZero() ? [] : N.getTimesWithTangent(this.getValues(), e);
          },
          getOffsetAtTime: function (e) {
            return this.getPartLength(0, e);
          },
          getLocationOf: function () {
            return this.getLocationAtTime(this.getTimeOf(m.read(arguments)));
          },
          getOffsetOf: function () {
            var e = this.getLocationOf.apply(this, arguments);
            return e ? e.getOffset() : null;
          },
          getTimeOf: function () {
            return N.getTimeOf(this.getValues(), m.read(arguments));
          },
          getParameterOf: `#getTimeOf`,
          getNearestLocation: function () {
            var e = m.read(arguments),
              t = this.getValues(),
              n = N.getNearestTime(t, e),
              r = N.getPoint(t, n);
            return new P(this, n, r, null, e.getDistance(r));
          },
          getNearestPoint: function () {
            var e = this.getNearestLocation.apply(this, arguments);
            return e && e.getPoint();
          },
        },
        new (function () {
          var e = [
            `getPoint`,
            `getTangent`,
            `getNormal`,
            `getWeightedTangent`,
            `getWeightedNormal`,
            `getCurvature`,
          ];
          return a.each(
            e,
            function (e) {
              ((this[e + `At`] = function (t, n) {
                var r = this.getValues();
                return N[e](r, n ? t : N.getTimeAt(r, t));
              }),
                (this[e + `AtTime`] = function (t) {
                  return N[e](this.getValues(), t);
                }));
            },
            { statics: { _evaluateMethods: e } },
          );
        })(),
        new (function () {
          function e(e) {
            var t = e[0],
              n = e[1],
              r = e[2],
              i = e[3],
              a = e[4],
              o = e[5],
              s = e[6],
              c = e[7],
              l = 9 * (r - a) + 3 * (s - t),
              u = 6 * (t + a) - 12 * r,
              d = 3 * (r - t),
              f = 9 * (i - o) + 3 * (c - n),
              p = 6 * (n + o) - 12 * i,
              m = 3 * (i - n);
            return function (e) {
              var t = (l * e + u) * e + d,
                n = (f * e + p) * e + m;
              return Math.sqrt(t * t + n * n);
            };
          }
          function t(e, t) {
            return Math.max(2, Math.min(16, Math.ceil(Math.abs(t - e) * 32)));
          }
          function r(e, t, n, r) {
            if (t == null || t < 0 || t > 1) return null;
            var i = e[0],
              a = e[1],
              o = e[2],
              s = e[3],
              c = e[4],
              l = e[5],
              u = e[6],
              d = e[7],
              p = f.isZero;
            (p(o - i) && p(s - a) && ((o = i), (s = a)),
              p(c - u) && p(l - d) && ((c = u), (l = d)));
            var h = 3 * (o - i),
              g = 3 * (c - o) - h,
              _ = u - i - h - g,
              v = 3 * (s - a),
              y = 3 * (l - s) - v,
              b = d - a - v - y,
              x,
              S;
            if (n === 0)
              ((x = t === 0 ? i : t === 1 ? u : ((_ * t + g) * t + h) * t + i),
                (S =
                  t === 0 ? a : t === 1 ? d : ((b * t + y) * t + v) * t + a));
            else {
              var C = 1e-8,
                w = 1 - C;
              if (
                (t < C
                  ? ((x = h), (S = v))
                  : t > w
                    ? ((x = 3 * (u - c)), (S = 3 * (d - l)))
                    : ((x = (3 * _ * t + 2 * g) * t + h),
                      (S = (3 * b * t + 2 * y) * t + v)),
                r)
              ) {
                x === 0 &&
                  S === 0 &&
                  (t < C || t > w) &&
                  ((x = c - o), (S = l - s));
                var T = Math.sqrt(x * x + S * S);
                T && ((x /= T), (S /= T));
              }
              if (n === 3) {
                var c = 6 * _ * t + 2 * g,
                  l = 6 * b * t + 2 * y,
                  E = (x * x + S * S) ** (3 / 2);
                ((x = E === 0 ? 0 : (x * l - S * c) / E), (S = 0));
              }
            }
            return n === 2 ? new m(S, -x) : new m(x, S);
          }
          return {
            statics: {
              classify: function (e) {
                var t = e[0],
                  r = e[1],
                  i = e[2],
                  a = e[3],
                  o = e[4],
                  s = e[5],
                  c = e[6],
                  l = e[7],
                  u = t * (l - s) + r * (o - c) + c * s - l * o,
                  d = i * (r - l) + a * (c - t) + t * l - r * c,
                  p = 3 * (o * (a - r) + s * (t - i) + i * r - a * t),
                  m = p - d,
                  h = m - d + u,
                  g = Math.sqrt(h * h + m * m + p * p),
                  _ = g === 0 ? 0 : 1 / g,
                  v = f.isZero,
                  y = `serpentine`;
                ((h *= _), (m *= _), (p *= _));
                function b(e, t, r) {
                  var i = t !== n,
                    a = i && t > 0 && t < 1,
                    o = i && r > 0 && r < 1;
                  return (
                    i &&
                      (!(a || o) || (e === `loop` && !(a && o))) &&
                      ((e = `arch`), (a = o = !1)),
                    {
                      type: e,
                      roots:
                        a || o
                          ? a && o
                            ? t < r
                              ? [t, r]
                              : [r, t]
                            : [a ? t : r]
                          : null,
                    }
                  );
                }
                if (v(h))
                  return v(m)
                    ? b(v(p) ? `line` : `quadratic`)
                    : b(y, p / (3 * m));
                var x = 3 * m * m - 4 * h * p;
                if (v(x)) return b(`cusp`, m / (2 * h));
                var S = Math.sqrt(x > 0 ? x / 3 : -x),
                  C = 2 * h;
                return b(x > 0 ? y : `loop`, (m + S) / C, (m - S) / C);
              },
              getLength: function (r, i, a, o) {
                if ((i === n && (i = 0), a === n && (a = 1), N.isStraight(r))) {
                  var s = r;
                  (a < 1 && ((s = N.subdivide(s, a)[0]), (i /= a)),
                    i > 0 && (s = N.subdivide(s, i)[1]));
                  var c = s[6] - s[0],
                    l = s[7] - s[1];
                  return Math.sqrt(c * c + l * l);
                }
                return f.integrate(o || e(r), i, a, t(i, a));
              },
              getTimeAt: function (r, i, a) {
                if ((a === n && (a = +(i < 0)), i === 0)) return a;
                var o = Math.abs,
                  s = 1e-12,
                  c = i > 0,
                  l = c ? a : 0,
                  u = c ? 1 : a,
                  d = e(r),
                  p = N.getLength(r, l, u, d),
                  m = o(i) - p;
                if (o(m) < s) return c ? u : l;
                if (m > s) return null;
                var h = i / p,
                  g = 0;
                function _(e) {
                  return ((g += f.integrate(d, a, e, t(a, e))), (a = e), g - i);
                }
                return f.findRoot(_, d, a + h, l, u, 32, 1e-12);
              },
              getPoint: function (e, t) {
                return r(e, t, 0, !1);
              },
              getTangent: function (e, t) {
                return r(e, t, 1, !0);
              },
              getWeightedTangent: function (e, t) {
                return r(e, t, 1, !1);
              },
              getNormal: function (e, t) {
                return r(e, t, 2, !0);
              },
              getWeightedNormal: function (e, t) {
                return r(e, t, 2, !1);
              },
              getCurvature: function (e, t) {
                return r(e, t, 3, !1).x;
              },
              getPeaks: function (e) {
                var t = e[0],
                  n = e[1],
                  r = e[2],
                  i = e[3],
                  a = e[4],
                  o = e[5],
                  s = e[6],
                  c = e[7],
                  l = -t + 3 * r - 3 * a + s,
                  u = 3 * t - 6 * r + 3 * a,
                  d = -3 * t + 3 * r,
                  p = -n + 3 * i - 3 * o + c,
                  m = 3 * n - 6 * i + 3 * o,
                  h = -3 * n + 3 * i,
                  g = 1e-8,
                  _ = 1 - g,
                  v = [];
                return (
                  f.solveCubic(
                    9 * (l * l + p * p),
                    9 * (l * u + m * p),
                    2 * (u * u + m * m) + 3 * (d * l + h * p),
                    d * u + m * h,
                    v,
                    g,
                    _,
                  ),
                  v.sort()
                );
              },
            },
          };
        })(),
        new (function () {
          function e(e, t, n, r, i, a, o) {
            var s = !o && n.getPrevious() === i,
              c = !o && n !== i && n.getNext() === i,
              l = 1e-8,
              u = 1 - l;
            if (
              r !== null &&
              r >= (s ? l : 0) &&
              r <= (c ? u : 1) &&
              a !== null &&
              a >= (c ? l : 0) &&
              a <= (s ? u : 1)
            ) {
              var d = new P(n, r, null, o),
                f = new P(i, a, null, o);
              ((d._intersection = f),
                (f._intersection = d),
                (!t || t(d)) && P.insert(e, d, !0));
            }
          }
          function t(i, a, o, s, c, l, u, d, f, p, m, h, g) {
            if (++f >= 4096 || ++d >= 40) return f;
            var _ = 1e-9,
              v = a[0],
              y = a[1],
              b = a[6],
              S = a[7],
              C = x.getSignedDistance,
              w = C(v, y, b, S, a[2], a[3]),
              T = C(v, y, b, S, a[4], a[5]),
              E = w * T > 0 ? 3 / 4 : 4 / 9,
              D = E * Math.min(0, w, T),
              O = E * Math.max(0, w, T),
              k = C(v, y, b, S, i[0], i[1]),
              A = C(v, y, b, S, i[2], i[3]),
              j = C(v, y, b, S, i[4], i[5]),
              M = C(v, y, b, S, i[6], i[7]),
              P = n(k, A, j, M),
              F = P[0],
              I = P[1],
              L,
              R;
            if (
              (w === 0 &&
                T === 0 &&
                k === 0 &&
                A === 0 &&
                j === 0 &&
                M === 0) ||
              (L = r(F, I, D, O)) == null ||
              (R = r(F.reverse(), I.reverse(), D, O)) == null
            )
              return f;
            var z = p + (m - p) * L,
              B = p + (m - p) * R;
            if (Math.max(g - h, B - z) < _) {
              var ee = (z + B) / 2,
                V = (h + g) / 2;
              e(c, l, u ? s : o, u ? V : ee, u ? o : s, u ? ee : V);
            } else {
              i = N.getPart(i, L, R);
              var H = g - h;
              if (R - L > 0.8) {
                if (B - z > H) {
                  var te = N.subdivide(i, 0.5),
                    ee = (z + B) / 2;
                  ((f = t(a, te[0], s, o, c, l, !u, d, f, h, g, z, ee)),
                    (f = t(a, te[1], s, o, c, l, !u, d, f, h, g, ee, B)));
                } else {
                  var te = N.subdivide(a, 0.5),
                    V = (h + g) / 2;
                  ((f = t(te[0], i, s, o, c, l, !u, d, f, h, V, z, B)),
                    (f = t(te[1], i, s, o, c, l, !u, d, f, V, g, z, B)));
                }
              } else
                f =
                  H === 0 || H >= _
                    ? t(a, i, s, o, c, l, !u, d, f, h, g, z, B)
                    : t(i, a, o, s, c, l, u, d, f, z, B, h, g);
            }
            return f;
          }
          function n(e, t, n, r) {
            var i = [0, e],
              a = [1 / 3, t],
              o = [2 / 3, n],
              s = [1, r],
              c = t - (2 * e + r) / 3,
              l = n - (e + 2 * r) / 3,
              u;
            if (c * l < 0)
              u = [
                [i, a, s],
                [i, o, s],
              ];
            else {
              var d = c / l;
              u = [
                d >= 2 ? [i, a, s] : d <= 0.5 ? [i, o, s] : [i, a, o, s],
                [i, s],
              ];
            }
            return (c || l) < 0 ? u.reverse() : u;
          }
          function r(e, t, n, r) {
            return e[0][1] < n
              ? i(e, !0, n)
              : t[0][1] > r
                ? i(t, !1, r)
                : e[0][0];
          }
          function i(e, t, n) {
            for (
              var r = e[0][0], i = e[0][1], a = 1, o = e.length;
              a < o;
              a++
            ) {
              var s = e[a][0],
                c = e[a][1];
              if (t ? c >= n : c <= n)
                return c === n ? s : r + ((n - i) * (s - r)) / (c - i);
              ((r = s), (i = c));
            }
            return null;
          }
          function a(e, t, n, r, i) {
            var a = f.isZero;
            if (a(r) && a(i)) {
              var o = N.getTimeOf(e, new m(t, n));
              return o === null ? [] : [o];
            }
            for (
              var s = Math.atan2(-i, r),
                c = Math.sin(s),
                l = Math.cos(s),
                u = [],
                d = [],
                p = 0;
              p < 8;
              p += 2
            ) {
              var h = e[p] - t,
                g = e[p + 1] - n;
              u.push(h * l - g * c, h * c + g * l);
            }
            return (N.solveCubic(u, 1, 0, d, 0, 1), d);
          }
          function o(t, n, r, i, o, s, c) {
            for (
              var l = n[0],
                u = n[1],
                d = n[6],
                f = n[7],
                p = a(t, l, u, d - l, f - u),
                m = 0,
                h = p.length;
              m < h;
              m++
            ) {
              var g = p[m],
                _ = N.getPoint(t, g),
                v = N.getTimeOf(n, _);
              v !== null && e(o, s, c ? i : r, c ? v : g, c ? r : i, c ? g : v);
            }
          }
          function s(t, n, r, i, a, o) {
            var s = x.intersect(t[0], t[1], t[6], t[7], n[0], n[1], n[6], n[7]);
            s && e(a, o, r, N.getTimeOf(t, s), i, N.getTimeOf(n, s));
          }
          function c(n, r, i, a, c, l) {
            var u = 1e-12,
              d = Math.min,
              f = Math.max;
            if (
              f(n[0], n[2], n[4], n[6]) + u > d(r[0], r[2], r[4], r[6]) &&
              d(n[0], n[2], n[4], n[6]) - u < f(r[0], r[2], r[4], r[6]) &&
              f(n[1], n[3], n[5], n[7]) + u > d(r[1], r[3], r[5], r[7]) &&
              d(n[1], n[3], n[5], n[7]) - u < f(r[1], r[3], r[5], r[7])
            ) {
              var h = p(n, r);
              if (h)
                for (var g = 0; g < 2; g++) {
                  var _ = h[g];
                  e(c, l, i, _[0], a, _[1], !0);
                }
              else {
                var v = N.isStraight(n),
                  y = N.isStraight(r),
                  b = v && y,
                  x = v && !y,
                  S = c.length;
                if (
                  ((b ? s : v || y ? o : t)(
                    x ? r : n,
                    x ? n : r,
                    x ? a : i,
                    x ? i : a,
                    c,
                    l,
                    x,
                    0,
                    0,
                    0,
                    1,
                    0,
                    1,
                  ),
                  !b || c.length === S)
                )
                  for (var g = 0; g < 4; g++) {
                    var C = g >> 1,
                      w = g & 1,
                      T = C * 6,
                      E = w * 6,
                      D = new m(n[T], n[T + 1]),
                      O = new m(r[E], r[E + 1]);
                    D.isClose(O, u) && e(c, l, i, C, a, w);
                  }
              }
            }
            return c;
          }
          function l(t, n, r, i) {
            var a = N.classify(t);
            if (a.type === `loop`) {
              var o = a.roots;
              e(r, i, n, o[0], n, o[1]);
            }
            return r;
          }
          function d(e, t, n, r, i, a) {
            var o = 1e-7,
              s = !t;
            s && (t = e);
            for (
              var d = e.length,
                f = t.length,
                p = Array(d),
                m = s ? p : Array(f),
                h = [],
                g = 0;
              g < d;
              g++
            )
              p[g] = e[g].getValues(r);
            if (!s) for (var g = 0; g < f; g++) m[g] = t[g].getValues(i);
            for (
              var _ = u.findCurveBoundsCollisions(p, m, o), v = 0;
              v < d;
              v++
            ) {
              var y = e[v],
                b = p[v];
              s && l(b, y, h, n);
              var x = _[v];
              if (x)
                for (var S = 0; S < x.length; S++) {
                  if (a && h.length) return h;
                  var C = x[S];
                  if (!s || C > v) {
                    var w = t[C],
                      T = m[C];
                    c(b, T, y, w, h, n);
                  }
                }
            }
            return h;
          }
          function p(e, t) {
            function n(e) {
              var t = e[6] - e[0],
                n = e[7] - e[1];
              return t * t + n * n;
            }
            var r = Math.abs,
              i = x.getDistance,
              a = 1e-8,
              o = 1e-7,
              s = N.isStraight(e),
              c = N.isStraight(t),
              l = s && c,
              u = n(e) < n(t),
              d = u ? t : e,
              f = u ? e : t,
              p = d[0],
              h = d[1],
              g = d[6] - p,
              _ = d[7] - h;
            if (
              i(p, h, g, _, f[0], f[1], !0) < o &&
              i(p, h, g, _, f[6], f[7], !0) < o
            )
              !l &&
                i(p, h, g, _, d[2], d[3], !0) < o &&
                i(p, h, g, _, d[4], d[5], !0) < o &&
                i(p, h, g, _, f[2], f[3], !0) < o &&
                i(p, h, g, _, f[4], f[5], !0) < o &&
                (s = c = l = !0);
            else if (l) return null;
            if (s ^ c) return null;
            for (var v = [e, t], y = [], b = 0; b < 4 && y.length < 2; b++) {
              var S = b & 1,
                C = S ^ 1,
                w = b >> 1,
                T = N.getTimeOf(v[S], new m(v[C][w ? 6 : 0], v[C][w ? 7 : 1]));
              if (T != null) {
                var E = S ? [w, T] : [T, w];
                (!y.length ||
                  (r(E[0] - y[0][0]) > a && r(E[1] - y[0][1]) > a)) &&
                  y.push(E);
              }
              if (b > 2 && !y.length) break;
            }
            if (y.length !== 2) y = null;
            else if (!l) {
              var D = N.getPart(e, y[0][0], y[1][0]),
                O = N.getPart(t, y[0][1], y[1][1]);
              (r(O[2] - D[2]) > o ||
                r(O[3] - D[3]) > o ||
                r(O[4] - D[4]) > o ||
                r(O[5] - D[5]) > o) &&
                (y = null);
            }
            return y;
          }
          function h(e, t) {
            var n = e[0],
              r = e[1],
              i = e[2],
              a = e[3],
              o = e[4],
              s = e[5],
              c = e[6],
              l = e[7],
              u = t.normalize(),
              d = u.x,
              p = u.y,
              m = 3 * c - 9 * o + 9 * i - 3 * n,
              h = 3 * l - 9 * s + 9 * a - 3 * r,
              g = 6 * o - 12 * i + 6 * n,
              _ = 6 * s - 12 * a + 6 * r,
              v = 3 * i - 3 * n,
              y = 3 * a - 3 * r,
              b = 2 * m * p - 2 * h * d,
              x = [];
            if (Math.abs(b) < f.CURVETIME_EPSILON) {
              var S = m * y - h * v,
                b = m * _ - h * g;
              if (b != 0) {
                var C = -S / b;
                C >= 0 && C <= 1 && x.push(C);
              }
            } else {
              var w =
                  (g * g - 4 * m * v) * p * p +
                  (-2 * g * _ + 4 * h * v + 4 * m * y) * d * p +
                  (_ * _ - 4 * h * y) * d * d,
                T = g * p - _ * d;
              if (w >= 0 && b != 0) {
                var E = Math.sqrt(w),
                  D = -(T + E) / b,
                  O = (-T + E) / b;
                (D >= 0 && D <= 1 && x.push(D), O >= 0 && O <= 1 && x.push(O));
              }
            }
            return x;
          }
          return {
            getIntersections: function (e) {
              var t = this.getValues(),
                n = e && e !== this && e.getValues();
              return n ? c(t, n, this, e, []) : l(t, this, []);
            },
            statics: {
              getOverlaps: p,
              getIntersections: d,
              getCurveLineIntersections: a,
              getTimesWithTangent: h,
            },
          };
        })(),
      ),
      P = a.extend(
        {
          _class: `CurveLocation`,
          initialize: function (e, t, n, r, i) {
            if (t >= 0.99999999) {
              var a = e.getNext();
              a && ((t = 0), (e = a));
            }
            (this._setCurve(e),
              (this._time = t),
              (this._point = n || e.getPointAtTime(t)),
              (this._overlap = r),
              (this._distance = i),
              (this._intersection = this._next = this._previous = null));
          },
          _setPath: function (e) {
            ((this._path = e), (this._version = e ? e._version : 0));
          },
          _setCurve: function (e) {
            (this._setPath(e._path),
              (this._curve = e),
              (this._segment = null),
              (this._segment1 = e._segment1),
              (this._segment2 = e._segment2));
          },
          _setSegment: function (e) {
            var t = e.getCurve();
            (t
              ? this._setCurve(t)
              : (this._setPath(e._path),
                (this._segment1 = e),
                (this._segment2 = null)),
              (this._segment = e),
              (this._time = e === this._segment1 ? 0 : 1),
              (this._point = e._point.clone()));
          },
          getSegment: function () {
            var e = this._segment;
            if (!e) {
              var t = this.getCurve(),
                n = this.getTime();
              (n === 0
                ? (e = t._segment1)
                : n === 1
                  ? (e = t._segment2)
                  : n != null &&
                    (e =
                      t.getPartLength(0, n) < t.getPartLength(n, 1)
                        ? t._segment1
                        : t._segment2),
                (this._segment = e));
            }
            return e;
          },
          getCurve: function () {
            var e = this._path,
              t = this;
            e &&
              e._version !== this._version &&
              (this._time =
                this._offset =
                this._curveOffset =
                this._curve =
                  null);
            function n(e) {
              var n = e && e.getCurve();
              if (n && (t._time = n.getTimeOf(t._point)) != null)
                return (t._setCurve(n), n);
            }
            return (
              this._curve ||
              n(this._segment) ||
              n(this._segment1) ||
              n(this._segment2.getPrevious())
            );
          },
          getPath: function () {
            var e = this.getCurve();
            return e && e._path;
          },
          getIndex: function () {
            var e = this.getCurve();
            return e && e.getIndex();
          },
          getTime: function () {
            var e = this.getCurve(),
              t = this._time;
            return e && t == null ? (this._time = e.getTimeOf(this._point)) : t;
          },
          getParameter: `#getTime`,
          getPoint: function () {
            return this._point;
          },
          getOffset: function () {
            var e = this._offset;
            if (e == null) {
              e = 0;
              var t = this.getPath(),
                n = this.getIndex();
              if (t && n != null)
                for (var r = t.getCurves(), i = 0; i < n; i++)
                  e += r[i].getLength();
              this._offset = e += this.getCurveOffset();
            }
            return e;
          },
          getCurveOffset: function () {
            var e = this._curveOffset;
            if (e == null) {
              var t = this.getCurve(),
                n = this.getTime();
              this._curveOffset = e = n != null && t && t.getPartLength(0, n);
            }
            return e;
          },
          getIntersection: function () {
            return this._intersection;
          },
          getDistance: function () {
            return this._distance;
          },
          divide: function () {
            var e = this.getCurve(),
              t = e && e.divideAtTime(this.getTime());
            return (t && this._setSegment(t._segment1), t);
          },
          split: function () {
            var e = this.getCurve(),
              t = e._path,
              n = e && e.splitAtTime(this.getTime());
            return (n && this._setSegment(t.getLastSegment()), n);
          },
          equals: function (e, t) {
            var n = this === e;
            if (!n && e instanceof P) {
              var r = this.getCurve(),
                i = e.getCurve(),
                a = r._path;
              if (a === i._path) {
                var o = Math.abs,
                  s = 1e-7,
                  c = o(this.getOffset() - e.getOffset()),
                  l = !t && this._intersection,
                  u = !t && e._intersection;
                n =
                  (c < s || (a && o(a.getLength() - c) < s)) &&
                  ((!l && !u) || (l && u && l.equals(u, !0)));
              }
            }
            return n;
          },
          toString: function () {
            var e = [],
              t = this.getPoint(),
              n = d.instance;
            t && e.push(`point: ` + t);
            var r = this.getIndex();
            r != null && e.push(`index: ` + r);
            var i = this.getTime();
            return (
              i != null && e.push(`time: ` + n.number(i)),
              this._distance != null &&
                e.push(`distance: ` + n.number(this._distance)),
              `{ ` + e.join(`, `) + ` }`
            );
          },
          isTouching: function () {
            var e = this._intersection;
            if (e && this.getTangent().isCollinear(e.getTangent())) {
              var t = this.getCurve(),
                n = e.getCurve();
              return !(
                t.isStraight() &&
                n.isStraight() &&
                t.getLine().intersect(n.getLine())
              );
            }
            return !1;
          },
          isCrossing: function () {
            var e = this._intersection;
            if (!e) return !1;
            var t = this.getTime(),
              n = e.getTime(),
              r = 1e-8,
              i = 1 - r,
              a = t >= r && t <= i,
              o = n >= r && n <= i;
            if (a && o) return !this.isTouching();
            var s = this.getCurve(),
              c = s && t < r ? s.getPrevious() : s,
              l = e.getCurve(),
              u = l && n < r ? l.getPrevious() : l;
            if (
              (t > i && (s = s.getNext()),
              n > i && (l = l.getNext()),
              !c || !s || !u || !l)
            )
              return !1;
            var d = [];
            function f(e, t) {
              var n = e.getValues(),
                r = N.classify(n).roots || N.getPeaks(n),
                i = r.length,
                a = N.getLength(n, t && i ? r[i - 1] : 0, !t && i ? r[0] : 1);
              d.push(i ? a : a / 32);
            }
            function p(e, t, n) {
              return t < n ? e > t && e < n : e > t || e < n;
            }
            (a || (f(c, !0), f(s, !1)), o || (f(u, !0), f(l, !1)));
            var m = this.getPoint(),
              h = Math.min.apply(Math, d),
              g = a ? s.getTangentAtTime(t) : s.getPointAt(h).subtract(m),
              _ = a ? g.negate() : c.getPointAt(-h).subtract(m),
              v = o ? l.getTangentAtTime(n) : l.getPointAt(h).subtract(m),
              y = o ? v.negate() : u.getPointAt(-h).subtract(m),
              b = _.getAngle(),
              x = g.getAngle(),
              S = y.getAngle(),
              C = v.getAngle();
            return !!(a
              ? p(b, S, C) ^ p(x, S, C) && p(b, C, S) ^ p(x, C, S)
              : p(S, b, x) ^ p(C, b, x) && p(S, x, b) ^ p(C, x, b));
          },
          hasOverlap: function () {
            return !!this._overlap;
          },
        },
        a.each(
          N._evaluateMethods,
          function (e) {
            var t = e + `At`;
            this[e] = function () {
              var e = this.getCurve(),
                n = this.getTime();
              return n != null && e && e[t](n, !0);
            };
          },
          { preserve: !0 },
        ),
        new (function () {
          function e(e, t, n) {
            var r = e.length,
              i = 0,
              a = r - 1;
            function o(n, i) {
              for (var a = n + i; a >= -1 && a <= r; a += i) {
                var o = e[((a % r) + r) % r];
                if (!t.getPoint().isClose(o.getPoint(), 1e-7)) break;
                if (t.equals(o)) return o;
              }
              return null;
            }
            for (; i <= a; ) {
              var s = (i + a) >>> 1,
                c = e[s],
                l;
              if (n && (l = t.equals(c) ? c : o(s, -1) || o(s, 1)))
                return (
                  t._overlap && (l._overlap = l._intersection._overlap = !0),
                  l
                );
              var u = t.getPath(),
                d = c.getPath();
              (u === d
                ? t.getIndex() + t.getTime() - (c.getIndex() + c.getTime())
                : u._id - d._id) < 0
                ? (a = s - 1)
                : (i = s + 1);
            }
            return (e.splice(i, 0, t), t);
          }
          return {
            statics: {
              insert: e,
              expand: function (t) {
                for (var n = t.slice(), r = t.length - 1; r >= 0; r--)
                  e(n, t[r]._intersection, !1);
                return n;
              },
            },
          };
        })(),
      ),
      F = C.extend({
        _class: `PathItem`,
        _selectBounds: !1,
        _canScaleStroke: !0,
        beans: !0,
        initialize: function () {},
        statics: {
          create: function (e) {
            var t, n, r;
            if (
              (a.isPlainObject(e)
                ? ((n = e.segments), (t = e.pathData))
                : Array.isArray(e)
                  ? (n = e)
                  : typeof e == `string` && (t = e),
              n)
            ) {
              var i = n[0];
              r = i && Array.isArray(i[0]);
            } else
              t &&
                (r = (t.match(/m/gi) || []).length > 1 || /z\s*\S+/i.test(t));
            return new (r ? L : I)(e);
          },
        },
        _asPathItem: function () {
          return this;
        },
        isClockwise: function () {
          return this.getArea() >= 0;
        },
        setClockwise: function (e) {
          this.isClockwise() != (e = !!e) && this.reverse();
        },
        setPathData: function (e) {
          var t = e && e.match(/[mlhvcsqtaz][^mlhvcsqtaz]*/gi),
            n,
            r = !1,
            i,
            a,
            o = new m(),
            s = new m();
          function c(e, t) {
            var i = +n[e];
            return (r && (i += o[t]), i);
          }
          function l(e) {
            return new m(c(e, `x`), c(e + 1, `y`));
          }
          this.clear();
          for (var u = 0, d = t && t.length; u < d; u++) {
            var f = t[u],
              p = f[0],
              h = p.toLowerCase();
            n = f.match(/[+-]?(?:\d*\.\d+|\d+\.?)(?:[eE][+-]?\d+)?/g);
            var _ = n && n.length;
            switch (
              ((r = p === h), i === `z` && !/[mz]/.test(h) && this.moveTo(o), h)
            ) {
              case `m`:
              case `l`:
                for (var v = h === `m`, y = 0; y < _; y += 2)
                  (this[v ? `moveTo` : `lineTo`]((o = l(y))),
                    (v &&= ((s = o), !1)));
                a = o;
                break;
              case `h`:
              case `v`:
                var b = h === `h` ? `x` : `y`;
                o = o.clone();
                for (var y = 0; y < _; y++) ((o[b] = c(y, b)), this.lineTo(o));
                a = o;
                break;
              case `c`:
                for (var y = 0; y < _; y += 6)
                  this.cubicCurveTo(l(y), (a = l(y + 2)), (o = l(y + 4)));
                break;
              case `s`:
                for (var y = 0; y < _; y += 4)
                  (this.cubicCurveTo(
                    /[cs]/.test(i) ? o.multiply(2).subtract(a) : o,
                    (a = l(y)),
                    (o = l(y + 2)),
                  ),
                    (i = h));
                break;
              case `q`:
                for (var y = 0; y < _; y += 4)
                  this.quadraticCurveTo((a = l(y)), (o = l(y + 2)));
                break;
              case `t`:
                for (var y = 0; y < _; y += 2)
                  (this.quadraticCurveTo(
                    (a = /[qt]/.test(i) ? o.multiply(2).subtract(a) : o),
                    (o = l(y)),
                  ),
                    (i = h));
                break;
              case `a`:
                for (var y = 0; y < _; y += 7)
                  this.arcTo(
                    (o = l(y + 5)),
                    new g(+n[y], +n[y + 1]),
                    +n[y + 2],
                    +n[y + 4],
                    +n[y + 3],
                  );
                break;
              case `z`:
                (this.closePath(1e-12), (o = s));
            }
            i = h;
          }
        },
        _canComposite: function () {
          return !(this.hasFill() && this.hasStroke());
        },
        _contains: function (e) {
          var t = e.isInside(this.getBounds({ internal: !0, handle: !0 }))
            ? this._getWinding(e)
            : {};
          return (
            t.onPath ||
            !!(this.getFillRule() === `evenodd`
              ? t.windingL & 1 || t.windingR & 1
              : t.winding)
          );
        },
        getIntersections: function (e, t, n, r) {
          var i = this === e || !e,
            a = this._matrix._orNullIfIdentity(),
            o = i ? a : (n || e._matrix)._orNullIfIdentity();
          return i || this.getBounds(a).intersects(e.getBounds(o), 1e-12)
            ? N.getIntersections(
                this.getCurves(),
                !i && e.getCurves(),
                t,
                a,
                o,
                r,
              )
            : [];
        },
        getCrossings: function (e) {
          return this.getIntersections(e, function (e) {
            return e.isCrossing();
          });
        },
        getNearestLocation: function () {
          for (
            var e = m.read(arguments),
              t = this.getCurves(),
              n = 1 / 0,
              r = null,
              i = 0,
              a = t.length;
            i < a;
            i++
          ) {
            var o = t[i].getNearestLocation(e);
            o._distance < n && ((n = o._distance), (r = o));
          }
          return r;
        },
        getNearestPoint: function () {
          var e = this.getNearestLocation.apply(this, arguments);
          return e && e.getPoint();
        },
        interpolate: function (e, t, n) {
          var r = !this._children,
            i = r ? `_segments` : `_children`,
            a = e[i],
            o = t[i],
            s = this[i];
          if (!a || !o || a.length !== o.length)
            throw Error(
              `Invalid operands in interpolate() call: ` + e + `, ` + t,
            );
          var c = s.length,
            l = o.length;
          if (c < l)
            for (var u = r ? j : I, d = c; d < l; d++) this.add(new u());
          else c > l && this[r ? `removeSegments` : `removeChildren`](l, c);
          for (var d = 0; d < l; d++) s[d].interpolate(a[d], o[d], n);
          r && (this.setClosed(e._closed), this._changed(9));
        },
        compare: function (e) {
          var t = !1;
          if (e) {
            var n = this._children || [this],
              r = e._children ? e._children.slice() : [e],
              i = n.length,
              a = r.length,
              o = [],
              s = 0;
            t = !0;
            for (
              var c = u.findItemBoundsCollisions(n, r, f.GEOMETRIC_EPSILON),
                l = i - 1;
              l >= 0 && t;
              l--
            ) {
              var d = n[l];
              t = !1;
              var p = c[l];
              if (p)
                for (var m = p.length - 1; m >= 0 && !t; m--)
                  d.compare(r[p[m]]) &&
                    (o[p[m]] || ((o[p[m]] = !0), s++), (t = !0));
            }
            t &&= s === a;
          }
          return t;
        },
      }),
      I = F.extend(
        {
          _class: `Path`,
          _serializeFields: { segments: [], closed: !1 },
          initialize: function (e) {
            ((this._closed = !1), (this._segments = []), (this._version = 0));
            var t = arguments,
              r = Array.isArray(e)
                ? typeof e[0] == `object`
                  ? e
                  : t
                : e && e.size === n && (e.x !== n || e.point !== n)
                  ? t
                  : null;
            (r && r.length > 0
              ? this.setSegments(r)
              : ((this._curves = n),
                (this._segmentSelection = 0),
                !r &&
                  typeof e == `string` &&
                  (this.setPathData(e), (e = null))),
              this._initialize(!r && e));
          },
          _equals: function (e) {
            return (
              this._closed === e._closed &&
              a.equals(this._segments, e._segments)
            );
          },
          copyContent: function (e) {
            (this.setSegments(e._segments), (this._closed = e._closed));
          },
          _changed: function e(t) {
            if ((e.base.call(this, t), t & 8)) {
              if (((this._length = this._area = n), t & 32)) this._version++;
              else if (this._curves)
                for (var r = 0, i = this._curves.length; r < i; r++)
                  this._curves[r]._changed();
            } else t & 64 && (this._bounds = n);
          },
          getStyle: function () {
            var e = this._parent;
            return (e instanceof L ? e : this)._style;
          },
          getSegments: function () {
            return this._segments;
          },
          setSegments: function (e) {
            var t = this.isFullySelected(),
              r = e && e.length;
            if (
              ((this._segments.length = 0),
              (this._segmentSelection = 0),
              (this._curves = n),
              r)
            ) {
              var i = e[r - 1];
              (typeof i == `boolean` && (this.setClosed(i), r--),
                this._add(j.readList(e, 0, {}, r)));
            }
            t && this.setFullySelected(!0);
          },
          getFirstSegment: function () {
            return this._segments[0];
          },
          getLastSegment: function () {
            return this._segments[this._segments.length - 1];
          },
          getCurves: function () {
            var e = this._curves,
              t = this._segments;
            if (!e) {
              var n = this._countCurves();
              e = this._curves = Array(n);
              for (var r = 0; r < n; r++)
                e[r] = new N(this, t[r], t[r + 1] || t[0]);
            }
            return e;
          },
          getFirstCurve: function () {
            return this.getCurves()[0];
          },
          getLastCurve: function () {
            var e = this.getCurves();
            return e[e.length - 1];
          },
          isClosed: function () {
            return this._closed;
          },
          setClosed: function (e) {
            if (this._closed != (e = !!e)) {
              if (((this._closed = e), this._curves)) {
                var t = (this._curves.length = this._countCurves());
                e &&
                  (this._curves[t - 1] = new N(
                    this,
                    this._segments[t - 1],
                    this._segments[0],
                  ));
              }
              this._changed(41);
            }
          },
        },
        {
          beans: !0,
          getPathData: function (e, t) {
            var n = this._segments,
              r = n.length,
              i = new d(t),
              a = [, , , , , ,],
              o = !0,
              s,
              c,
              l,
              u,
              f,
              p,
              m,
              h,
              g = [];
            function _(t, n) {
              if ((t._transformCoordinates(e, a), (s = a[0]), (c = a[1]), o))
                (g.push(`M` + i.pair(s, c)), (o = !1));
              else if (
                ((f = a[2]),
                (p = a[3]),
                f === s && p === c && m === l && h === u)
              ) {
                if (!n) {
                  var r = s - l,
                    d = c - u;
                  g.push(
                    r === 0
                      ? `v` + i.number(d)
                      : d === 0
                        ? `h` + i.number(r)
                        : `l` + i.pair(r, d),
                  );
                }
              } else
                g.push(
                  `c` +
                    i.pair(m - l, h - u) +
                    ` ` +
                    i.pair(f - l, p - u) +
                    ` ` +
                    i.pair(s - l, c - u),
                );
              ((l = s), (u = c), (m = a[4]), (h = a[5]));
            }
            if (!r) return ``;
            for (var v = 0; v < r; v++) _(n[v]);
            return (
              this._closed && r > 0 && (_(n[0], !0), g.push(`z`)),
              g.join(``)
            );
          },
          isEmpty: function () {
            return !this._segments.length;
          },
          _transformContent: function (e) {
            for (
              var t = this._segments, n = [, , , , , ,], r = 0, i = t.length;
              r < i;
              r++
            )
              t[r]._transformCoordinates(e, n, !0);
            return !0;
          },
          _add: function (e, t) {
            for (
              var n = this._segments,
                r = this._curves,
                i = e.length,
                o = t == null,
                t = o ? n.length : t,
                s = 0;
              s < i;
              s++
            ) {
              var c = e[s];
              (c._path && (c = e[s] = c.clone()),
                (c._path = this),
                (c._index = t + s),
                c._selection && this._updateSelection(c, 0, c._selection));
            }
            if (o) a.push(n, e);
            else {
              n.splice.apply(n, [t, 0].concat(e));
              for (var s = t + i, l = n.length; s < l; s++) n[s]._index = s;
            }
            if (r) {
              var u = this._countCurves(),
                d = t > 0 && t + i - 1 === u ? t - 1 : t,
                f = d,
                p = Math.min(d + i, u);
              e._curves &&
                (r.splice.apply(r, [d, 0].concat(e._curves)),
                (f += e._curves.length));
              for (var s = f; s < p; s++)
                r.splice(s, 0, new N(this, null, null));
              this._adjustCurves(d, p);
            }
            return (this._changed(41), e);
          },
          _adjustCurves: function (e, t) {
            for (var n = this._segments, r = this._curves, i, a = e; a < t; a++)
              ((i = r[a]),
                (i._path = this),
                (i._segment1 = n[a]),
                (i._segment2 = n[a + 1] || n[0]),
                i._changed());
            ((i = r[this._closed && !e ? n.length - 1 : e - 1]) &&
              ((i._segment2 = n[e] || n[0]), i._changed()),
              (i = r[t]) && ((i._segment1 = n[t]), i._changed()));
          },
          _countCurves: function () {
            var e = this._segments.length;
            return !this._closed && e > 0 ? e - 1 : e;
          },
          add: function (e) {
            var t = arguments;
            return t.length > 1 && typeof e != `number`
              ? this._add(j.readList(t))
              : this._add([j.read(t)])[0];
          },
          insert: function (e, t) {
            var n = arguments;
            return n.length > 2 && typeof t != `number`
              ? this._add(j.readList(n, 1), e)
              : this._add([j.read(n, 1)], e)[0];
          },
          addSegment: function () {
            return this._add([j.read(arguments)])[0];
          },
          insertSegment: function (e) {
            return this._add([j.read(arguments, 1)], e)[0];
          },
          addSegments: function (e) {
            return this._add(j.readList(e));
          },
          insertSegments: function (e, t) {
            return this._add(j.readList(t), e);
          },
          removeSegment: function (e) {
            return this.removeSegments(e, e + 1)[0] || null;
          },
          removeSegments: function (e, t, n) {
            ((e ||= 0), (t = a.pick(t, this._segments.length)));
            var r = this._segments,
              i = this._curves,
              o = r.length,
              s = r.splice(e, t - e),
              c = s.length;
            if (!c) return s;
            for (var l = 0; l < c; l++) {
              var u = s[l];
              (u._selection && this._updateSelection(u, u._selection, 0),
                (u._index = u._path = null));
            }
            for (var l = e, d = r.length; l < d; l++) r[l]._index = l;
            if (i) {
              for (
                var f = e > 0 && t === o + +!!this._closed ? e - 1 : e,
                  i = i.splice(f, c),
                  l = i.length - 1;
                l >= 0;
                l--
              )
                i[l]._path = null;
              (n && (s._curves = i.slice(1)), this._adjustCurves(f, f));
            }
            return (this._changed(41), s);
          },
          clear: `#removeSegments`,
          hasHandles: function () {
            for (var e = this._segments, t = 0, n = e.length; t < n; t++)
              if (e[t].hasHandles()) return !0;
            return !1;
          },
          clearHandles: function () {
            for (var e = this._segments, t = 0, n = e.length; t < n; t++)
              e[t].clearHandles();
          },
          getLength: function () {
            if (this._length == null) {
              for (
                var e = this.getCurves(), t = 0, n = 0, r = e.length;
                n < r;
                n++
              )
                t += e[n].getLength();
              this._length = t;
            }
            return this._length;
          },
          getArea: function () {
            var e = this._area;
            if (e == null) {
              var t = this._segments,
                n = this._closed;
              e = 0;
              for (var r = 0, i = t.length; r < i; r++) {
                var a = r + 1 === i;
                e += N.getArea(
                  N.getValues(t[r], t[a ? 0 : r + 1], null, a && !n),
                );
              }
              this._area = e;
            }
            return e;
          },
          isFullySelected: function () {
            var e = this._segments.length;
            return (
              this.isSelected() && e > 0 && this._segmentSelection === e * 7
            );
          },
          setFullySelected: function (e) {
            (e && this._selectSegments(!0), this.setSelected(e));
          },
          setSelection: function e(t) {
            (t & 1 || this._selectSegments(!1), e.base.call(this, t));
          },
          _selectSegments: function (e) {
            var t = this._segments,
              n = t.length,
              r = e ? 7 : 0;
            this._segmentSelection = r * n;
            for (var i = 0; i < n; i++) t[i]._selection = r;
          },
          _updateSelection: function (e, t, n) {
            ((e._selection = n),
              (this._segmentSelection += n - t) > 0 && this.setSelected(!0));
          },
          divideAt: function (e) {
            var t = this.getLocationAt(e),
              n;
            return t && (n = t.getCurve().divideAt(t.getCurveOffset()))
              ? n._segment1
              : null;
          },
          splitAt: function (e) {
            var t = this.getLocationAt(e),
              n = t && t.index,
              r = t && t.time,
              i = 1e-8,
              a = 1 - i;
            r > a && (n++, (r = 0));
            var o = this.getCurves();
            if (n >= 0 && n < o.length) {
              r >= i && o[n++].divideAtTime(r);
              var s = this.removeSegments(n, this._segments.length, !0),
                c;
              return (
                this._closed
                  ? (this.setClosed(!1), (c = this))
                  : ((c = new I(C.NO_INSERT)),
                    c.insertAbove(this),
                    c.copyAttributes(this)),
                c._add(s, 0),
                this.addSegment(s[0]),
                c
              );
            }
            return null;
          },
          split: function (e, t) {
            var r,
              i =
                t === n
                  ? e
                  : (r = this.getCurves()[e]) && r.getLocationAtTime(t);
            return i == null ? null : this.splitAt(i);
          },
          join: function (e, t) {
            var n = t || 0;
            if (e && e !== this) {
              var r = e._segments,
                i = this.getLastSegment(),
                a = e.getLastSegment();
              if (!a) return this;
              i && i._point.isClose(a._point, n) && e.reverse();
              var o = e.getFirstSegment();
              if (i && i._point.isClose(o._point, n))
                (i.setHandleOut(o._handleOut), this._add(r.slice(1)));
              else {
                var s = this.getFirstSegment();
                (s && s._point.isClose(o._point, n) && e.reverse(),
                  (a = e.getLastSegment()),
                  s && s._point.isClose(a._point, n)
                    ? (s.setHandleIn(a._handleIn),
                      this._add(r.slice(0, r.length - 1), 0))
                    : this._add(r.slice()));
              }
              (e._closed && this._add([r[0]]), e.remove());
            }
            var c = this.getFirstSegment(),
              l = this.getLastSegment();
            return (
              c !== l &&
                c._point.isClose(l._point, n) &&
                (c.setHandleIn(l._handleIn), l.remove(), this.setClosed(!0)),
              this
            );
          },
          reduce: function (e) {
            for (
              var t = this.getCurves(),
                n = e && e.simplify,
                r = n ? 1e-7 : 0,
                i = t.length - 1;
              i >= 0;
              i--
            ) {
              var a = t[i];
              !a.hasHandles() &&
                (!a.hasLength(r) || (n && a.isCollinear(a.getNext()))) &&
                a.remove();
            }
            return this;
          },
          reverse: function () {
            this._segments.reverse();
            for (var e = 0, t = this._segments.length; e < t; e++) {
              var n = this._segments[e],
                r = n._handleIn;
              ((n._handleIn = n._handleOut),
                (n._handleOut = r),
                (n._index = e));
            }
            ((this._curves = null), this._changed(9));
          },
          flatten: function (e) {
            for (
              var t = new R(this, e || 0.25, 256, !0).parts,
                n = t.length,
                r = [],
                i = 0;
              i < n;
              i++
            )
              r.push(new j(t[i].curve.slice(0, 2)));
            (!this._closed && n > 0 && r.push(new j(t[n - 1].curve.slice(6))),
              this.setSegments(r));
          },
          simplify: function (e) {
            var t = new z(this).fit(e || 2.5);
            return (t && this.setSegments(t), !!t);
          },
          smooth: function (e) {
            var t = this,
              r = e || {},
              i = r.type || `asymmetric`,
              a = this._segments,
              o = a.length,
              s = this._closed;
            function c(e, n) {
              var r = e && e.index;
              if (r != null) {
                var i = e.path;
                if (i && i !== t)
                  throw Error(
                    e._class + ` ` + r + ` of ` + i + ` is not part of ` + t,
                  );
                n && e instanceof N && r++;
              } else r = typeof e == `number` ? e : n;
              return Math.min(r < 0 && s ? r % o : r < 0 ? r + o : r, o - 1);
            }
            var l = s && r.from === n && r.to === n,
              u = c(r.from, 0),
              d = c(r.to, o - 1);
            if (u > d) {
              if (s) u -= o;
              else {
                var f = u;
                ((u = d), (d = f));
              }
            }
            if (/^(?:asymmetric|continuous)$/.test(i)) {
              var p = i === `asymmetric`,
                m = Math.min,
                h = d - u + 1,
                g = h - 1,
                _ = l ? m(h, 4) : 1,
                v = _,
                y = _,
                b = [];
              if (
                (s || ((v = m(1, u)), (y = m(1, o - d - 1))),
                (g += v + y),
                g <= 1)
              )
                return;
              for (var x = 0, S = u - v; x <= g; x++, S++)
                b[x] = a[(S < 0 ? S + o : S) % o]._point;
              for (
                var C = b[0]._x + 2 * b[1]._x,
                  w = b[0]._y + 2 * b[1]._y,
                  T = 2,
                  E = g - 1,
                  D = [C],
                  O = [w],
                  k = [T],
                  A = [],
                  j = [],
                  x = 1;
                x < g;
                x++
              ) {
                var M = x < E,
                  P = M || p ? 1 : 2,
                  F = M ? 4 : p ? 2 : 7,
                  I = M ? 4 : p ? 3 : 8,
                  L = M ? 2 : +!p,
                  R = P / T;
                ((T = k[x] = F - R),
                  (C = D[x] = I * b[x]._x + L * b[x + 1]._x - R * C),
                  (w = O[x] = I * b[x]._y + L * b[x + 1]._y - R * w));
              }
              ((A[E] = D[E] / k[E]), (j[E] = O[E] / k[E]));
              for (var x = g - 2; x >= 0; x--)
                ((A[x] = (D[x] - A[x + 1]) / k[x]),
                  (j[x] = (O[x] - j[x + 1]) / k[x]));
              ((A[g] = (3 * b[g]._x - A[E]) / 2),
                (j[g] = (3 * b[g]._y - j[E]) / 2));
              for (var x = v, z = g - y, S = u; x <= z; x++, S++) {
                var B = a[S < 0 ? S + o : S],
                  ee = B._point,
                  V = A[x] - ee._x,
                  H = j[x] - ee._y;
                ((l || x < z) && B.setHandleOut(V, H),
                  (l || x > v) && B.setHandleIn(-V, -H));
              }
            } else
              for (var x = u; x <= d; x++)
                a[x < 0 ? x + o : x].smooth(r, !l && x === u, !l && x === d);
          },
          toShape: function (e) {
            if (!this._closed) return null;
            var t = this._segments,
              r,
              i,
              a,
              o;
            function s(e, n) {
              var r = t[e],
                i = r.getNext(),
                a = t[n],
                o = a.getNext();
              return (
                r._handleOut.isZero() &&
                i._handleIn.isZero() &&
                a._handleOut.isZero() &&
                o._handleIn.isZero() &&
                i._point
                  .subtract(r._point)
                  .isCollinear(o._point.subtract(a._point))
              );
            }
            function c(e) {
              var n = t[e],
                r = n.getPrevious(),
                i = n.getNext();
              return (
                r._handleOut.isZero() &&
                n._handleIn.isZero() &&
                n._handleOut.isZero() &&
                i._handleIn.isZero() &&
                n._point
                  .subtract(r._point)
                  .isOrthogonal(i._point.subtract(n._point))
              );
            }
            function l(e) {
              var n = t[e],
                r = n.getNext(),
                i = n._handleOut,
                a = r._handleIn,
                o = 0.5522847498307936;
              if (i.isOrthogonal(a)) {
                var s = n._point,
                  c = r._point,
                  l = new x(s, i, !0).intersect(new x(c, a, !0), !0);
                return (
                  l &&
                  f.isZero(i.getLength() / l.subtract(s).getLength() - o) &&
                  f.isZero(a.getLength() / l.subtract(c).getLength() - o)
                );
              }
              return !1;
            }
            function u(e, n) {
              return t[e]._point.getDistance(t[n]._point);
            }
            if (
              (!this.hasHandles() &&
              t.length === 4 &&
              s(0, 2) &&
              s(1, 3) &&
              c(1)
                ? ((r = E.Rectangle),
                  (i = new g(u(0, 3), u(0, 1))),
                  (o = t[1]._point.add(t[2]._point).divide(2)))
                : t.length === 8 &&
                    l(0) &&
                    l(2) &&
                    l(4) &&
                    l(6) &&
                    s(1, 5) &&
                    s(3, 7)
                  ? ((r = E.Rectangle),
                    (i = new g(u(1, 6), u(0, 3))),
                    (a = i.subtract(new g(u(0, 7), u(1, 2))).divide(2)),
                    (o = t[3]._point.add(t[4]._point).divide(2)))
                  : t.length === 4 &&
                    l(0) &&
                    l(1) &&
                    l(2) &&
                    l(3) &&
                    (f.isZero(u(0, 2) - u(1, 3))
                      ? ((r = E.Circle), (a = u(0, 2) / 2))
                      : ((r = E.Ellipse),
                        (a = new g(u(2, 0) / 2, u(3, 1) / 2))),
                    (o = t[1]._point)),
              r)
            ) {
              var d = this.getPosition(!0),
                p = new r({ center: d, size: i, radius: a, insert: !1 });
              return (
                p.copyAttributes(this, !0),
                p._matrix.prepend(this._matrix),
                p.rotate(o.subtract(d).getAngle() + 90),
                (e === n || e) && p.insertAbove(this),
                p
              );
            }
            return null;
          },
          toPath: `#clone`,
          compare: function e(t) {
            if (!t || t instanceof L) return e.base.call(this, t);
            var n = this.getCurves(),
              r = t.getCurves(),
              i = n.length,
              a = r.length;
            if (!i || !a) return i == a;
            for (
              var o = n[0].getValues(), s = [], c = 0, l, u = 0, d, f = 0;
              f < a;
              f++
            ) {
              var p = r[f].getValues();
              s.push(p);
              var m = N.getOverlaps(o, p);
              if (m) {
                ((l = !f && m[0][0] > 0 ? a - 1 : f), (d = m[0][1]));
                break;
              }
            }
            for (var h = Math.abs, g = 1e-8, p = s[l], _; o && p; ) {
              var m = N.getOverlaps(o, p);
              if (m) {
                var v = m[0][0];
                if (h(v - u) < g) {
                  ((u = m[1][0]),
                    u === 1 &&
                      ((o = ++c < i ? n[c].getValues() : null), (u = 0)));
                  var y = m[0][1];
                  if (h(y - d) < g) {
                    if (
                      ((_ ||= [l, y]),
                      (d = m[1][1]),
                      d === 1 &&
                        (++l >= a && (l = 0),
                        (p = s[l] || r[l].getValues()),
                        (d = 0)),
                      !o)
                    )
                      return _[0] === l && _[1] === d;
                    continue;
                  }
                }
              }
              break;
            }
            return !1;
          },
          _hitTestSelf: function (e, t, n, r) {
            var i = this,
              a = this.getStyle(),
              o = this._segments,
              s = o.length,
              c = this._closed,
              l = t._tolerancePadding,
              u = l,
              d,
              f,
              p,
              m,
              h,
              g,
              _ = t.stroke && a.hasStroke(),
              v = t.fill && a.hasFill(),
              y = t.curves,
              b = _
                ? a.getStrokeWidth() / 2
                : (v && t.tolerance > 0) || y
                  ? 0
                  : null;
            b !== null &&
              (b > 0
                ? ((d = a.getStrokeJoin()),
                  (f = a.getStrokeCap()),
                  (p = a.getMiterLimit()),
                  (u = u.add(I._getStrokePadding(b, r))))
                : (d = f = `round`));
            function x(t, n) {
              return e.subtract(t).divide(n).length <= 1;
            }
            function S(e, n, r) {
              if (!t.selected || n.isSelected()) {
                var a = e._point;
                if ((n !== a && (n = n.add(a)), x(n, u)))
                  return new A(r, i, { segment: e, point: n });
              }
            }
            function C(e, n) {
              return (
                ((n || t.segments) && S(e, e._point, `segment`)) ||
                (!n &&
                  t.handles &&
                  (S(e, e._handleIn, `handle-in`) ||
                    S(e, e._handleOut, `handle-out`)))
              );
            }
            function w(e) {
              m.add(e);
            }
            function T(t) {
              var n = c || (t._index > 0 && t._index < s - 1);
              if ((n ? d : f) === `round`) return x(t._point, u);
              if (
                ((m = new I({ internal: !0, closed: !0 })),
                n
                  ? t.isSmooth() || I._addBevelJoin(t, d, b, p, null, r, w, !0)
                  : f === `square` && I._addSquareCap(t, f, b, null, r, w, !0),
                !m.isEmpty())
              ) {
                var i;
                return (
                  m.contains(e) ||
                  ((i = m.getNearestLocation(e)) && x(i.getPoint(), l))
                );
              }
            }
            if (t.ends && !t.segments && !c) {
              if ((g = C(o[0], !0) || C(o[s - 1], !0))) return g;
            } else if (t.segments || t.handles) {
              for (var E = 0; E < s; E++) if ((g = C(o[E]))) return g;
            }
            if (b !== null) {
              if (((h = this.getNearestLocation(e)), h)) {
                var D = h.getTime();
                D === 0 || (D === 1 && s > 1)
                  ? T(h.getSegment()) || (h = null)
                  : x(h.getPoint(), u) || (h = null);
              }
              if (!h && d === `miter` && s > 1)
                for (var E = 0; E < s; E++) {
                  var O = o[E];
                  if (e.getDistance(O._point) <= p * b && T(O)) {
                    h = O.getLocation();
                    break;
                  }
                }
            }
            return (!h && v && this._contains(e)) || (h && !_ && !y)
              ? new A(`fill`, this)
              : h
                ? new A(_ ? `stroke` : `curve`, this, {
                    location: h,
                    point: h.getPoint(),
                  })
                : null;
          },
        },
        a.each(
          N._evaluateMethods,
          function (e) {
            this[e + `At`] = function (t) {
              var n = this.getLocationAt(t);
              return n && n[e]();
            };
          },
          {
            beans: !1,
            getLocationOf: function () {
              for (
                var e = m.read(arguments),
                  t = this.getCurves(),
                  n = 0,
                  r = t.length;
                n < r;
                n++
              ) {
                var i = t[n].getLocationOf(e);
                if (i) return i;
              }
              return null;
            },
            getOffsetOf: function () {
              var e = this.getLocationOf.apply(this, arguments);
              return e ? e.getOffset() : null;
            },
            getLocationAt: function (e) {
              if (typeof e == `number`) {
                for (
                  var t = this.getCurves(), n = 0, r = 0, i = t.length;
                  r < i;
                  r++
                ) {
                  var a = n,
                    o = t[r];
                  if (((n += o.getLength()), n > e))
                    return o.getLocationAt(e - a);
                }
                if (t.length > 0 && e <= this.getLength())
                  return new P(t[t.length - 1], 1);
              } else if (e && e.getPath && e.getPath() === this) return e;
              return null;
            },
            getOffsetsWithTangent: function () {
              var e = m.read(arguments);
              if (e.isZero()) return [];
              for (
                var t = [], n = 0, r = this.getCurves(), i = 0, a = r.length;
                i < a;
                i++
              ) {
                for (
                  var o = r[i],
                    s = o.getTimesWithTangent(e),
                    c = 0,
                    l = s.length;
                  c < l;
                  c++
                ) {
                  var u = n + o.getOffsetAtTime(s[c]);
                  t.indexOf(u) < 0 && t.push(u);
                }
                n += o.length;
              }
              return t;
            },
          },
        ),
        new (function () {
          function e(e, t, n, r) {
            if (r <= 0) return;
            var i = r / 2,
              a = r - 2,
              o = i - 1,
              s = [, , , , , ,],
              c,
              l;
            function u(t) {
              var n = s[t],
                r = s[t + 1];
              (c != n || l != r) &&
                (e.beginPath(),
                e.moveTo(c, l),
                e.lineTo(n, r),
                e.stroke(),
                e.beginPath(),
                e.arc(n, r, i, 0, Math.PI * 2, !0),
                e.fill());
            }
            for (var d = 0, f = t.length; d < f; d++) {
              var p = t[d],
                m = p._selection;
              if (
                (p._transformCoordinates(n, s),
                (c = s[0]),
                (l = s[1]),
                m & 2 && u(2),
                m & 4 && u(4),
                e.fillRect(c - i, l - i, r, r),
                a > 0 && !(m & 1))
              ) {
                var h = e.fillStyle;
                ((e.fillStyle = `#ffffff`),
                  e.fillRect(c - o, l - o, a, a),
                  (e.fillStyle = h));
              }
            }
          }
          function t(e, t, n) {
            var r = t._segments,
              i = r.length,
              a = [, , , , , ,],
              o = !0,
              s,
              c,
              l,
              u,
              d,
              f,
              p,
              m;
            function h(t) {
              if (n) (t._transformCoordinates(n, a), (s = a[0]), (c = a[1]));
              else {
                var r = t._point;
                ((s = r._x), (c = r._y));
              }
              if (o) (e.moveTo(s, c), (o = !1));
              else {
                if (n) ((d = a[2]), (f = a[3]));
                else {
                  var i = t._handleIn;
                  ((d = s + i._x), (f = c + i._y));
                }
                d === s && f === c && p === l && m === u
                  ? e.lineTo(s, c)
                  : e.bezierCurveTo(p, m, d, f, s, c);
              }
              if (((l = s), (u = c), n)) ((p = a[4]), (m = a[5]));
              else {
                var i = t._handleOut;
                ((p = l + i._x), (m = u + i._y));
              }
            }
            for (var g = 0; g < i; g++) h(r[g]);
            t._closed && i > 0 && h(r[0]);
          }
          return {
            _draw: function (e, n, r, i) {
              var a = n.dontStart,
                o = n.dontFinish || n.clip,
                s = this.getStyle(),
                c = s.hasFill(),
                l = s.hasStroke(),
                u = s.getDashArray(),
                d = !Q.support.nativeDash && l && u && u.length;
              (a || e.beginPath(),
                (c || (l && !d) || o) &&
                  (t(e, this, i), this._closed && e.closePath()));
              function f(e) {
                return u[((e % d) + d) % d];
              }
              if (
                !o &&
                (c || l) &&
                (this._setStyles(e, n, r),
                c &&
                  (e.fill(s.getFillRule()), (e.shadowColor = `rgba(0,0,0,0)`)),
                l)
              ) {
                if (d) {
                  a || e.beginPath();
                  for (
                    var p = new R(this, 0.25, 32, !1, i),
                      m = p.length,
                      h = -s.getDashOffset(),
                      g,
                      _ = 0;
                    h > 0;

                  )
                    h -= f(_--) + f(_--);
                  for (; h < m; )
                    ((g = h + f(_++)),
                      (h > 0 || g > 0) &&
                        p.drawPart(e, Math.max(h, 0), Math.max(g, 0)),
                      (h = g + f(_++)));
                }
                e.stroke();
              }
            },
            _drawSelected: function (n, r) {
              (n.beginPath(),
                t(n, this, r),
                n.stroke(),
                e(n, this._segments, r, Q.settings.handleSize));
            },
          };
        })(),
        new (function () {
          function e(e) {
            var t = e._segments;
            if (!t.length) throw Error(`Use a moveTo() command first`);
            return t[t.length - 1];
          }
          return {
            moveTo: function () {
              var e = this._segments;
              (e.length === 1 && this.removeSegment(0),
                e.length || this._add([new j(m.read(arguments))]));
            },
            moveBy: function () {
              throw Error(`moveBy() is unsupported on Path items.`);
            },
            lineTo: function () {
              this._add([new j(m.read(arguments))]);
            },
            cubicCurveTo: function () {
              var t = arguments,
                n = m.read(t),
                r = m.read(t),
                i = m.read(t),
                a = e(this);
              (a.setHandleOut(n.subtract(a._point)),
                this._add([new j(i, r.subtract(i))]));
            },
            quadraticCurveTo: function () {
              var t = arguments,
                n = m.read(t),
                r = m.read(t),
                i = e(this)._point;
              this.cubicCurveTo(
                n.add(i.subtract(n).multiply(1 / 3)),
                n.add(r.subtract(n).multiply(1 / 3)),
                r,
              );
            },
            curveTo: function () {
              var t = arguments,
                n = m.read(t),
                r = m.read(t),
                i = a.pick(a.read(t), 0.5),
                o = 1 - i,
                s = e(this)._point,
                c = n
                  .subtract(s.multiply(o * o))
                  .subtract(r.multiply(i * i))
                  .divide(2 * i * o);
              if (c.isNaN())
                throw Error(
                  `Cannot put a curve through points with parameter = ` + i,
                );
              this.quadraticCurveTo(c, r);
            },
            arcTo: function () {
              var t = arguments,
                n = Math.abs,
                r = Math.sqrt,
                i = e(this),
                o = i._point,
                s = m.read(t),
                c,
                l = a.peek(t),
                u = a.pick(l, !0),
                d,
                p,
                h,
                _;
              if (typeof u == `boolean`)
                var v = o.add(s).divide(2),
                  c = v.add(v.subtract(o).rotate(u ? -90 : 90));
              else if (a.remain(t) <= 2) ((c = s), (s = m.read(t)));
              else if (!o.equals(s)) {
                var y = g.read(t),
                  S = f.isZero;
                if (S(y.width) || S(y.height)) return this.lineTo(s);
                var C = a.read(t),
                  u = !!a.read(t),
                  w = !!a.read(t),
                  v = o.add(s).divide(2),
                  T = o.subtract(v).rotate(-C),
                  E = T.x,
                  D = T.y,
                  O = n(y.width),
                  k = n(y.height),
                  A = O * O,
                  M = k * k,
                  N = E * E,
                  P = D * D,
                  F = r(N / A + P / M);
                if (
                  (F > 1 && ((O *= F), (k *= F), (A = O * O), (M = k * k)),
                  (F = (A * M - A * P - M * N) / (A * P + M * N)),
                  n(F) < 1e-12 && (F = 0),
                  F < 0)
                )
                  throw Error(`Cannot create an arc with the given arguments`);
                ((d = new m((O * D) / k, (-k * E) / O)
                  .multiply((w === u ? -1 : 1) * r(F))
                  .rotate(C)
                  .add(v)),
                  (_ = new b().translate(d).rotate(C).scale(O, k)),
                  (h = _._inverseTransform(o)),
                  (p = h.getDirectedAngle(_._inverseTransform(s))),
                  !u && p > 0 ? (p -= 360) : u && p < 0 && (p += 360));
              }
              if (c) {
                var I = new x(o.add(c).divide(2), c.subtract(o).rotate(90), !0),
                  L = new x(c.add(s).divide(2), s.subtract(c).rotate(90), !0),
                  R = new x(o, s),
                  z = R.getSide(c);
                if (((d = I.intersect(L, !0)), !d)) {
                  if (!z) return this.lineTo(s);
                  throw Error(`Cannot create an arc with the given arguments`);
                }
                ((h = o.subtract(d)), (p = h.getDirectedAngle(s.subtract(d))));
                var B = R.getSide(d, !0);
                B === 0 ? (p = z * n(p)) : z === B && (p += p < 0 ? 360 : -360);
              }
              if (p) {
                for (
                  var ee = 1e-5,
                    V = n(p),
                    H = V >= 360 ? 4 : Math.ceil((V - ee) / 90),
                    te = p / H,
                    U = (te * Math.PI) / 360,
                    W = ((4 / 3) * Math.sin(U)) / (1 + Math.cos(U)),
                    G = [],
                    K = 0;
                  K <= H;
                  K++
                ) {
                  var T = s,
                    q = null;
                  if (
                    (K < H &&
                      ((q = h.rotate(90).multiply(W)),
                      _
                        ? ((T = _._transformPoint(h)),
                          (q = _._transformPoint(h.add(q)).subtract(T)))
                        : (T = d.add(h))),
                    !K)
                  )
                    i.setHandleOut(q);
                  else {
                    var J = h.rotate(-90).multiply(W);
                    (_ && (J = _._transformPoint(h.add(J)).subtract(T)),
                      G.push(new j(T, J, q)));
                  }
                  h = h.rotate(te);
                }
                this._add(G);
              }
            },
            lineBy: function () {
              var t = m.read(arguments),
                n = e(this)._point;
              this.lineTo(n.add(t));
            },
            curveBy: function () {
              var t = arguments,
                n = m.read(t),
                r = m.read(t),
                i = a.read(t),
                o = e(this)._point;
              this.curveTo(o.add(n), o.add(r), i);
            },
            cubicCurveBy: function () {
              var t = arguments,
                n = m.read(t),
                r = m.read(t),
                i = m.read(t),
                a = e(this)._point;
              this.cubicCurveTo(a.add(n), a.add(r), a.add(i));
            },
            quadraticCurveBy: function () {
              var t = arguments,
                n = m.read(t),
                r = m.read(t),
                i = e(this)._point;
              this.quadraticCurveTo(i.add(n), i.add(r));
            },
            arcBy: function () {
              var t = arguments,
                n = e(this)._point,
                r = n.add(m.read(t)),
                i = a.pick(a.peek(t), !0);
              typeof i == `boolean`
                ? this.arcTo(r, i)
                : this.arcTo(r, n.add(m.read(t)));
            },
            closePath: function (e) {
              (this.setClosed(!0), this.join(this, e));
            },
          };
        })(),
        {
          _getBounds: function (e, t) {
            return I[
              t.handle
                ? `getHandleBounds`
                : t.stroke
                  ? `getStrokeBounds`
                  : `getBounds`
            ](this._segments, this._closed, this, e, t);
          },
          statics: {
            getBounds: function (e, t, n, r, i, a) {
              var o = e[0];
              if (!o) return new v();
              var s = [, , , , , ,],
                c = o._transformCoordinates(r, [, , , , , ,]),
                l = c.slice(0, 2),
                u = l.slice(),
                d = [, ,];
              function f(e) {
                e._transformCoordinates(r, s);
                for (var t = 0; t < 2; t++)
                  N._addBounds(
                    c[t],
                    c[t + 4],
                    s[t + 2],
                    s[t],
                    t,
                    a ? a[t] : 0,
                    l,
                    u,
                    d,
                  );
                var n = c;
                ((c = s), (s = n));
              }
              for (var p = 1, m = e.length; p < m; p++) f(e[p]);
              return (t && f(o), new v(l[0], l[1], u[0] - l[0], u[1] - l[1]));
            },
            getStrokeBounds: function (e, t, n, r, i) {
              var a = n.getStyle(),
                o = a.hasStroke(),
                s = a.getStrokeWidth(),
                c = o && n._getStrokeMatrix(r, i),
                l = o && I._getStrokePadding(s, c),
                u = I.getBounds(e, t, n, r, i, l);
              if (!o) return u;
              var d = s / 2,
                f = a.getStrokeJoin(),
                p = a.getStrokeCap(),
                m = a.getMiterLimit(),
                h = new v(new g(l));
              function _(e) {
                u = u.include(e);
              }
              function y(e) {
                u = u.unite(h.setCenter(e._point.transform(r)));
              }
              function b(e, t) {
                t === `round` || e.isSmooth()
                  ? y(e)
                  : I._addBevelJoin(e, t, d, m, r, c, _);
              }
              function x(e, t) {
                t === `round` ? y(e) : I._addSquareCap(e, t, d, r, c, _);
              }
              var S = e.length - +!t;
              if (S > 0) {
                for (var C = 1; C < S; C++) b(e[C], f);
                t ? b(e[0], f) : (x(e[0], p), x(e[e.length - 1], p));
              }
              return u;
            },
            _getStrokePadding: function (e, t) {
              if (!t) return [e, e];
              var n = new m(e, 0).transform(t),
                r = new m(0, e).transform(t),
                i = n.getAngleInRadians(),
                a = n.getLength(),
                o = r.getLength(),
                s = Math.sin(i),
                c = Math.cos(i),
                l = Math.tan(i),
                u = Math.atan2(o * l, a),
                d = Math.atan2(o, l * a);
              return [
                Math.abs(a * Math.cos(u) * c + o * Math.sin(u) * s),
                Math.abs(o * Math.sin(d) * c + a * Math.cos(d) * s),
              ];
            },
            _addBevelJoin: function (e, t, n, r, i, a, o, s) {
              var c = e.getCurve(),
                l = c.getPrevious(),
                u = c.getPoint1().transform(i),
                d = l.getNormalAtTime(1).multiply(n).transform(a),
                f = c.getNormalAtTime(0).multiply(n).transform(a),
                p = d.getDirectedAngle(f);
              if (
                ((p < 0 || p >= 180) && ((d = d.negate()), (f = f.negate())),
                s && o(u),
                o(u.add(d)),
                t === `miter`)
              ) {
                var h = new x(u.add(d), new m(-d.y, d.x), !0).intersect(
                  new x(u.add(f), new m(-f.y, f.x), !0),
                  !0,
                );
                h && u.getDistance(h) <= r * n && o(h);
              }
              o(u.add(f));
            },
            _addSquareCap: function (e, t, n, r, i, a, o) {
              var s = e._point.transform(r),
                c = e.getLocation(),
                l = c
                  .getNormal()
                  .multiply(c.getTime() === 0 ? n : -n)
                  .transform(i);
              (t === `square` &&
                (o && (a(s.subtract(l)), a(s.add(l))),
                (s = s.add(l.rotate(-90)))),
                a(s.add(l)),
                a(s.subtract(l)));
            },
            getHandleBounds: function (e, t, n, r, i) {
              var a = n.getStyle(),
                o = i.stroke && a.hasStroke(),
                s,
                c;
              if (o) {
                var l = n._getStrokeMatrix(r, i),
                  u = a.getStrokeWidth() / 2,
                  d = u;
                (a.getStrokeJoin() === `miter` && (d = u * a.getMiterLimit()),
                  a.getStrokeCap() === `square` &&
                    (d = Math.max(d, u * Math.SQRT2)),
                  (s = I._getStrokePadding(u, l)),
                  (c = I._getStrokePadding(d, l)));
              }
              for (
                var f = [, , , , , ,],
                  p = 1 / 0,
                  m = -p,
                  h = p,
                  g = m,
                  _ = 0,
                  y = e.length;
                _ < y;
                _++
              ) {
                e[_]._transformCoordinates(r, f);
                for (var b = 0; b < 6; b += 2) {
                  var x = b ? s : c,
                    S = x ? x[0] : 0,
                    C = x ? x[1] : 0,
                    w = f[b],
                    T = f[b + 1],
                    E = w - S,
                    D = w + S,
                    O = T - C,
                    k = T + C;
                  (E < p && (p = E),
                    D > m && (m = D),
                    O < h && (h = O),
                    k > g && (g = k));
                }
              }
              return new v(p, h, m - p, g - h);
            },
          },
        },
      );
    I.inject({
      statics: new (function () {
        var e = 0.5522847498307936,
          t = [
            new j([-1, 0], [0, e], [0, -e]),
            new j([0, -1], [-e, 0], [e, 0]),
            new j([1, 0], [0, -e], [0, e]),
            new j([0, 1], [e, 0], [-e, 0]),
          ];
        function n(e, t, n) {
          var r = a.getNamed(n),
            i = new I(
              r &&
                (r.insert == 1 ? C.INSERT : r.insert == 0 ? C.NO_INSERT : null),
            );
          return (i._add(e), (i._closed = t), i.set(r, C.INSERT));
        }
        function r(e, r, i) {
          for (var a = [, , , ,], o = 0; o < 4; o++) {
            var s = t[o];
            a[o] = new j(
              s._point.multiply(r).add(e),
              s._handleIn.multiply(r),
              s._handleOut.multiply(r),
            );
          }
          return n(a, !0, i);
        }
        return {
          Line: function () {
            var e = arguments;
            return n(
              [new j(m.readNamed(e, `from`)), new j(m.readNamed(e, `to`))],
              !1,
              e,
            );
          },
          Circle: function () {
            var e = arguments;
            return r(
              m.readNamed(e, `center`),
              new g(a.readNamed(e, `radius`)),
              e,
            );
          },
          Rectangle: function () {
            var t = arguments,
              r = v.readNamed(t, `rectangle`),
              i = g.readNamed(t, `radius`, 0, { readNull: !0 }),
              a = r.getBottomLeft(!0),
              o = r.getTopLeft(!0),
              s = r.getTopRight(!0),
              c = r.getBottomRight(!0),
              l;
            if (!i || i.isZero()) l = [new j(a), new j(o), new j(s), new j(c)];
            else {
              i = g.min(i, r.getSize(!0).divide(2));
              var u = i.width,
                d = i.height,
                f = u * e,
                p = d * e;
              l = [
                new j(a.add(u, 0), null, [-f, 0]),
                new j(a.subtract(0, d), [0, p]),
                new j(o.add(0, d), null, [0, -p]),
                new j(o.add(u, 0), [-f, 0], null),
                new j(s.subtract(u, 0), null, [f, 0]),
                new j(s.add(0, d), [0, -p], null),
                new j(c.subtract(0, d), null, [0, p]),
                new j(c.subtract(u, 0), [f, 0]),
              ];
            }
            return n(l, !0, t);
          },
          RoundRectangle: `#Rectangle`,
          Ellipse: function () {
            var e = arguments,
              t = E._readEllipse(e);
            return r(t.center, t.radius, e);
          },
          Oval: `#Ellipse`,
          Arc: function () {
            var e = arguments,
              t = m.readNamed(e, `from`),
              n = m.readNamed(e, `through`),
              r = m.readNamed(e, `to`),
              i = a.getNamed(e),
              o = new I(i && i.insert == 0 && C.NO_INSERT);
            return (o.moveTo(t), o.arcTo(n, r), o.set(i));
          },
          RegularPolygon: function () {
            for (
              var e = arguments,
                t = m.readNamed(e, `center`),
                r = a.readNamed(e, `sides`),
                i = a.readNamed(e, `radius`),
                o = 360 / r,
                s = r % 3 == 0,
                c = new m(0, s ? -i : i),
                l = s ? -1 : 0.5,
                u = Array(r),
                d = 0;
              d < r;
              d++
            )
              u[d] = new j(t.add(c.rotate((d + l) * o)));
            return n(u, !0, e);
          },
          Star: function () {
            for (
              var e = arguments,
                t = m.readNamed(e, `center`),
                r = a.readNamed(e, `points`) * 2,
                i = a.readNamed(e, `radius1`),
                o = a.readNamed(e, `radius2`),
                s = 360 / r,
                c = new m(0, -1),
                l = Array(r),
                u = 0;
              u < r;
              u++
            )
              l[u] = new j(t.add(c.rotate(s * u).multiply(u % 2 ? o : i)));
            return n(l, !0, e);
          },
        };
      })(),
    });
    var L = F.extend(
      {
        _class: `CompoundPath`,
        _serializeFields: { children: [] },
        beans: !0,
        initialize: function (e) {
          ((this._children = []),
            (this._namedChildren = {}),
            this._initialize(e) ||
              (typeof e == `string`
                ? this.setPathData(e)
                : this.addChildren(Array.isArray(e) ? e : arguments)));
        },
        insertChildren: function e(t, n) {
          var r = n,
            i = r[0];
          i && typeof i[0] == `number` && (r = [r]);
          for (var o = n.length - 1; o >= 0; o--) {
            var s = r[o];
            (r === n && !(s instanceof I) && (r = a.slice(r)),
              Array.isArray(s)
                ? (r[o] = new I({ segments: s, insert: !1 }))
                : s instanceof L &&
                  (r.splice.apply(r, [o, 1].concat(s.removeChildren())),
                  s.remove()));
          }
          return e.base.call(this, t, r);
        },
        reduce: function e(t) {
          for (var n = this._children, r = n.length - 1; r >= 0; r--) {
            var i = n[r].reduce(t);
            i.isEmpty() && i.remove();
          }
          if (!n.length) {
            var i = new I(C.NO_INSERT);
            return (
              i.copyAttributes(this),
              i.insertAbove(this),
              this.remove(),
              i
            );
          }
          return e.base.call(this);
        },
        isClosed: function () {
          for (var e = this._children, t = 0, n = e.length; t < n; t++)
            if (!e[t]._closed) return !1;
          return !0;
        },
        setClosed: function (e) {
          for (var t = this._children, n = 0, r = t.length; n < r; n++)
            t[n].setClosed(e);
        },
        getFirstSegment: function () {
          var e = this.getFirstChild();
          return e && e.getFirstSegment();
        },
        getLastSegment: function () {
          var e = this.getLastChild();
          return e && e.getLastSegment();
        },
        getCurves: function () {
          for (var e = this._children, t = [], n = 0, r = e.length; n < r; n++)
            a.push(t, e[n].getCurves());
          return t;
        },
        getFirstCurve: function () {
          var e = this.getFirstChild();
          return e && e.getFirstCurve();
        },
        getLastCurve: function () {
          var e = this.getLastChild();
          return e && e.getLastCurve();
        },
        getArea: function () {
          for (var e = this._children, t = 0, n = 0, r = e.length; n < r; n++)
            t += e[n].getArea();
          return t;
        },
        getLength: function () {
          for (var e = this._children, t = 0, n = 0, r = e.length; n < r; n++)
            t += e[n].getLength();
          return t;
        },
        getPathData: function (e, t) {
          for (
            var n = this._children, r = [], i = 0, a = n.length;
            i < a;
            i++
          ) {
            var o = n[i],
              s = o._matrix;
            r.push(o.getPathData(e && !s.isIdentity() ? e.appended(s) : e, t));
          }
          return r.join(``);
        },
        _hitTestChildren: function e(t, n, r) {
          return e.base.call(
            this,
            t,
            n.class === I || n.type === `path` ? n : a.set({}, n, { fill: !1 }),
            r,
          );
        },
        _draw: function (e, t, n, r) {
          var i = this._children;
          if (i.length) {
            ((t = t.extend({ dontStart: !0, dontFinish: !0 })), e.beginPath());
            for (var a = 0, o = i.length; a < o; a++) i[a].draw(e, t, r);
            if (!t.clip) {
              this._setStyles(e, t, n);
              var s = this._style;
              (s.hasFill() &&
                (e.fill(s.getFillRule()), (e.shadowColor = `rgba(0,0,0,0)`)),
                s.hasStroke() && e.stroke());
            }
          }
        },
        _drawSelected: function (e, t, n) {
          for (var r = this._children, i = 0, a = r.length; i < a; i++) {
            var o = r[i],
              s = o._matrix;
            n[o._id] || o._drawSelected(e, s.isIdentity() ? t : t.appended(s));
          }
        },
      },
      new (function () {
        function e(e, t) {
          var n = e._children;
          if (t && !n.length) throw Error(`Use a moveTo() command first`);
          return n[n.length - 1];
        }
        return a.each(
          [
            `lineTo`,
            `cubicCurveTo`,
            `quadraticCurveTo`,
            `curveTo`,
            `arcTo`,
            `lineBy`,
            `cubicCurveBy`,
            `quadraticCurveBy`,
            `curveBy`,
            `arcBy`,
          ],
          function (t) {
            this[t] = function () {
              var n = e(this, !0);
              n[t].apply(n, arguments);
            };
          },
          {
            moveTo: function () {
              var t = e(this),
                n = t && t.isEmpty() ? t : new I(C.NO_INSERT);
              (n !== t && this.addChild(n), n.moveTo.apply(n, arguments));
            },
            moveBy: function () {
              var t = e(this, !0),
                n = t && t.getLastSegment(),
                r = m.read(arguments);
              this.moveTo(n ? r.add(n._point) : r);
            },
            closePath: function (t) {
              e(this, !0).closePath(t);
            },
          },
        );
      })(),
      a.each(
        [`reverse`, `flatten`, `simplify`, `smooth`],
        function (e) {
          this[e] = function (t) {
            for (var n = this._children, r, i = 0, a = n.length; i < a; i++)
              r = n[i][e](t) || r;
            return r;
          };
        },
        {},
      ),
    );
    F.inject(
      new (function () {
        var e = Math.min,
          t = Math.max,
          r = Math.abs,
          i = {
            unite: { 1: !0, 2: !0 },
            intersect: { 2: !0 },
            subtract: { 1: !0 },
            exclude: { 1: !0, "-1": !0 },
          };
        function o(e) {
          return e._children || [e];
        }
        function s(e, t) {
          var n = e.clone(!1).reduce({ simplify: !0 }).transform(null, !0, !0);
          if (t) {
            for (var r = o(n), i = 0, a = r.length; i < a; i++) {
              var e = r[i];
              !e._closed &&
                !e.isEmpty() &&
                (e.closePath(1e-12),
                e.getFirstSegment().setHandleIn(0, 0),
                e.getLastSegment().setHandleOut(0, 0));
            }
            n = n
              .resolveCrossings()
              .reorient(n.getFillRule() === `nonzero`, !0);
          }
          return n;
        }
        function c(e, t, n, r, i) {
          var a = new L(C.NO_INSERT);
          return (
            a.addChildren(e, !0),
            (a = a.reduce({ simplify: t })),
            (i && i.insert == 0) ||
              a.insertAbove(
                r && n.isSibling(r) && n.getIndex() < r.getIndex() ? r : n,
              ),
            a.copyAttributes(n, !0),
            a
          );
        }
        function l(e) {
          return e.hasOverlap() || e.isCrossing();
        }
        function d(e, t, n, r) {
          if (
            r &&
            (r.trace == 0 || r.stroke) &&
            /^(subtract|intersect)$/.test(n)
          )
            return p(e, t, n);
          var d = s(e, !0),
            f = t && e !== t && s(t, !0),
            m = i[n];
          ((m[n] = !0),
            f &&
              (m.subtract || m.exclude) ^ (f.isClockwise() ^ d.isClockwise()) &&
              f.reverse());
          var h = _(P.expand(d.getIntersections(f, l))),
            v = o(d),
            x = f && o(f),
            S = [],
            C = [],
            w;
          function T(e) {
            for (var t = 0, n = e.length; t < n; t++) {
              var r = e[t];
              (a.push(S, r._segments),
                a.push(C, r.getCurves()),
                (r._overlapsOnly = !0));
            }
          }
          function E(e) {
            for (var t = [], n = 0, r = e && e.length; n < r; n++)
              t.push(C[e[n]]);
            return t;
          }
          if (h.length) {
            (T(v), x && T(x));
            for (var D = Array(C.length), O = 0, k = C.length; O < k; O++)
              D[O] = C[O].getValues();
            for (
              var A = u.findCurveBoundsCollisions(D, D, 0, !0), j = {}, O = 0;
              O < C.length;
              O++
            ) {
              var M = C[O],
                N = M._path._id,
                F = (j[N] = j[N] || {});
              F[M.getIndex()] = { hor: E(A[O].hor), ver: E(A[O].ver) };
            }
            for (var O = 0, k = h.length; O < k; O++)
              y(h[O]._segment, d, f, j, m);
            for (var O = 0, k = S.length; O < k; O++) {
              var I = S[O],
                L = I._intersection;
              (I._winding || y(I, d, f, j, m),
                (L && L._overlap) || (I._path._overlapsOnly = !1));
            }
            w = b(S, m);
          } else
            w = g(x ? v.concat(x) : v.slice(), function (e) {
              return !!m[e];
            });
          return c(w, !0, e, t, r);
        }
        function p(e, t, n) {
          var r = s(e),
            i = s(t),
            a = r.getIntersections(i, l),
            o = n === `subtract`,
            u = n === `divide`,
            d = {},
            f = [];
          function p(e) {
            if (
              !d[e._id] &&
              (u || i.contains(e.getPointAt(e.getLength() / 2)) ^ o)
            )
              return (f.unshift(e), (d[e._id] = !0));
          }
          for (var m = a.length - 1; m >= 0; m--) {
            var h = a[m].split();
            h &&
              (p(h) && h.getFirstSegment().setHandleIn(0, 0),
              r.getLastSegment().setHandleOut(0, 0));
          }
          return (p(r), c(f, !1, e, t));
        }
        function m(e, t) {
          for (var n = e; n; ) {
            if (n === t) return;
            n = n._previous;
          }
          for (; e._next && e._next !== t; ) e = e._next;
          if (!e._next) {
            for (; t._previous; ) t = t._previous;
            ((e._next = t), (t._previous = e));
          }
        }
        function h(e) {
          for (var t = e.length - 1; t >= 0; t--) e[t].clearHandles();
        }
        function g(e, t, n) {
          var i = e && e.length;
          if (i) {
            var o = a.each(
                e,
                function (e, t) {
                  this[e._id] = {
                    container: null,
                    winding: e.isClockwise() ? 1 : -1,
                    index: t,
                  };
                },
                {},
              ),
              s = e.slice().sort(function (e, t) {
                return r(t.getArea()) - r(e.getArea());
              }),
              c = s[0],
              l = u.findItemBoundsCollisions(s, null, f.GEOMETRIC_EPSILON);
            n ??= c.isClockwise();
            for (var d = 0; d < i; d++) {
              var p = s[d],
                m = o[p._id],
                h = 0,
                g = l[d];
              if (g) {
                for (var _ = null, v = g.length - 1; v >= 0; v--)
                  if (g[v] < d) {
                    _ ||= p.getInteriorPoint();
                    var y = s[g[v]];
                    if (y.contains(_)) {
                      var b = o[y._id];
                      ((h = b.winding),
                        (m.winding += h),
                        (m.container = b.exclude ? b.container : y));
                      break;
                    }
                  }
              }
              if (t(m.winding) === t(h))
                ((m.exclude = !0), (e[m.index] = null));
              else {
                var x = m.container;
                p.setClockwise(x ? !x.isClockwise() : n);
              }
            }
          }
          return e;
        }
        function _(e, t, n) {
          var r = t && [],
            i = 1e-8,
            a = 1 - i,
            o = !1,
            s = n || [],
            c = n && {},
            l,
            u,
            d;
          function f(e) {
            return e._path._id + `.` + e._segment1._index;
          }
          for (var p = (n && n.length) - 1; p >= 0; p--) {
            var g = n[p];
            g._path && (c[f(g)] = !0);
          }
          for (var p = e.length - 1; p >= 0; p--) {
            var _ = e[p],
              v = _._time,
              y = v,
              b = t && !t(_),
              g = _._curve,
              x;
            if (
              (g &&
                (g === u
                  ? d >= i && (v /= d)
                  : ((o = !g.hasHandles() || (c && c[f(g)])),
                    (l = []),
                    (d = null),
                    (u = g))),
              b)
            ) {
              l && l.push(_);
              continue;
            }
            if ((t && r.unshift(_), (d = y), v < i)) x = g._segment1;
            else if (v > a) x = g._segment2;
            else {
              var S = g.divideAtTime(v, !0);
              (o && s.push(g, S), (x = S._segment1));
              for (var C = l.length - 1; C >= 0; C--) {
                var w = l[C];
                w._time = (w._time - v) / (1 - v);
              }
            }
            _._setSegment(x);
            var T = x._intersection,
              E = _._intersection;
            if (T) {
              m(T, E);
              for (var D = T; D; ) (m(D._intersection, T), (D = D._next));
            } else x._intersection = E;
          }
          return (n || h(s), r || e);
        }
        function v(n, i, a, o, s) {
          var c = Array.isArray(i) ? i : i[a ? `hor` : `ver`],
            l = +!!a,
            u = l ^ 1,
            d = [n.x, n.y],
            f = d[l],
            p = d[u],
            m = 1e-9,
            h = 1e-6,
            g = f - m,
            _ = f + m,
            y = 0,
            b = 0,
            x = 0,
            S = 0,
            C = !1,
            w = !1,
            T = 1,
            E = [],
            D,
            O;
          function k(r) {
            var c = r[u + 0],
              d = r[u + 6];
            if (!(p < e(c, d) || p > t(c, d))) {
              var m = r[l + 0],
                y = r[l + 2],
                b = r[l + 4],
                w = r[l + 6];
              if (c === d) {
                ((m < _ && w > g) || (w < _ && m > g)) && (C = !0);
                return;
              }
              var O =
                  p === c
                    ? 0
                    : p === d || g > t(m, y, b, w) || _ < e(m, y, b, w)
                      ? 1
                      : N.solveCubic(r, u, p, E, 0, 1) > 0
                        ? E[0]
                        : 1,
                k = O === 0 ? m : O === 1 ? w : N.getPoint(r, O)[a ? `y` : `x`],
                A = c > d ? 1 : -1,
                j = D[u] > D[u + 6] ? 1 : -1,
                M = D[l + 6];
              return (
                p === c
                  ? (A === j
                      ? m != M &&
                        (M < _ && k > _
                          ? ((S += A), (C = !0))
                          : M > g && k < g && ((x += A), (C = !0)))
                      : m < g
                        ? (x += A)
                        : m > _ && (S += A),
                    (T /= 4))
                  : (k < g ? (x += A) : k > _ ? (S += A) : (C = !0),
                    k > f - h && k < f + h && (T /= 2)),
                (D = r),
                !s &&
                  k > g &&
                  k < _ &&
                  N.getTangent(r, O)[a ? `x` : `y`] === 0 &&
                  v(n, i, !a, o, !0)
              );
            }
          }
          function A(n) {
            var r = n[u + 0],
              i = n[u + 2],
              o = n[u + 4],
              s = n[u + 6];
            if (p <= t(r, i, o, s) && p >= e(r, i, o, s)) {
              for (
                var c = n[l + 0],
                  d = n[l + 2],
                  f = n[l + 4],
                  m = n[l + 6],
                  h =
                    g > t(c, d, f, m) || _ < e(c, d, f, m)
                      ? [n]
                      : N.getMonoCurves(n, a),
                  v,
                  y = 0,
                  b = h.length;
                y < b;
                y++
              )
                if ((v = k(h[y]))) return v;
            }
          }
          for (var j = 0, M = c.length; j < M; j++) {
            var P = c[j],
              F = P._path,
              I = P.getValues(),
              L;
            if (
              (!j || c[j - 1]._path !== F) &&
              ((D = null),
              F._closed ||
                ((O = N.getValues(
                  F.getLastCurve().getSegment2(),
                  P.getSegment1(),
                  null,
                  !o,
                )),
                O[u] !== O[u + 6] && (D = O)),
              !D)
            ) {
              D = I;
              for (var R = F.getLastCurve(); R && R !== P; ) {
                var z = R.getValues();
                if (z[u] !== z[u + 6]) {
                  D = z;
                  break;
                }
                R = R.getPrevious();
              }
            }
            if ((L = A(I))) return L;
            if (j + 1 === M || c[j + 1]._path !== F) {
              if (O && (L = A(O))) return L;
              (C && !x && !S && (x = S = F.isClockwise(o) ^ a ? 1 : -1),
                (y += x),
                (b += S),
                (x = S = 0),
                (C &&= ((w = !0), !1)),
                (O = null));
            }
          }
          return (
            (y = r(y)),
            (b = r(b)),
            {
              winding: t(y, b),
              windingL: y,
              windingR: b,
              quality: T,
              onPath: w,
            }
          );
        }
        function y(e, t, n, i, a) {
          var o = [],
            s = e,
            c = 0,
            l;
          do {
            var u = e.getCurve();
            if (u) {
              var d = u.getLength();
              (o.push({ segment: e, curve: u, length: d }), (c += d));
            }
            e = e.getNext();
          } while (e && !e._intersection && e !== s);
          for (
            var p = [0.5, 0.25, 0.75],
              l = { winding: 0, quality: -1 },
              m = 0.001,
              h = 1 - m,
              g = 0;
            g < p.length && l.quality < 0.5;
            g++
          )
            for (var d = c * p[g], _ = 0, y = o.length; _ < y; _++) {
              var b = o[_],
                x = b.length;
              if (d <= x) {
                var u = b.curve,
                  S = u._path,
                  C = S._parent,
                  w = C instanceof L ? C : S,
                  T = f.clamp(u.getTimeAt(d), m, h),
                  E = u.getPointAtTime(T),
                  D = r(u.getTangentAtTime(T).y) < Math.SQRT1_2,
                  O = null;
                if (a.subtract && n) {
                  var k = (w === t ? n : t)._getWinding(E, D, !0);
                  if ((w === t && k.winding) || (w === n && !k.winding)) {
                    if (k.quality < 1) continue;
                    O = { winding: 0, quality: 1 };
                  }
                }
                ((O ||= v(E, i[S._id][u.getIndex()], D, !0)),
                  O.quality > l.quality && (l = O));
                break;
              }
              d -= x;
            }
          for (var _ = o.length - 1; _ >= 0; _--) o[_].segment._winding = l;
        }
        function b(e, t) {
          var n = [],
            r;
          function i(e) {
            var n;
            return !(
              !e ||
              e._visited ||
              (t &&
                (!t[(n = e._winding || {}).winding] ||
                  (t.unite && n.winding === 2 && n.windingL && n.windingR)))
            );
          }
          function a(e) {
            if (e) {
              for (var t = 0, n = r.length; t < n; t++)
                if (e === r[t]) return !0;
            }
            return !1;
          }
          function o(e) {
            for (var t = e._segments, n = 0, r = t.length; n < r; n++)
              t[n]._visited = !0;
          }
          function s(e, t) {
            var n = e._intersection,
              o = n,
              s = [];
            t && (r = [e]);
            function c(n, o) {
              for (; n && n !== o; ) {
                var c = n._segment,
                  l = c && c._path;
                if (l) {
                  var u = c.getNext() || l.getFirstSegment(),
                    d = u._intersection;
                  (c !== e &&
                    (a(c) ||
                      a(u) ||
                      (u && i(c) && (i(u) || (d && i(d._segment))))) &&
                    s.push(c),
                    t && r.push(c));
                }
                n = n._next;
              }
            }
            if (n) {
              for (c(n); n && n._previous; ) n = n._previous;
              c(n, o);
            }
            return s;
          }
          e.sort(function (e, t) {
            var n = e._intersection,
              r = t._intersection,
              i = !!(n && n._overlap),
              a = !!(r && r._overlap),
              o = e._path,
              s = t._path;
            return i ^ a
              ? i
                ? 1
                : -1
              : !n ^ !r
                ? n
                  ? 1
                  : -1
                : o === s
                  ? e._index - t._index
                  : o._id - s._id;
          });
          for (var c = 0, l = e.length; c < l; c++) {
            var u = e[c],
              d = i(u),
              f = null,
              p = !1,
              m = !0,
              h = [],
              g,
              _,
              v;
            if (d && u._path._overlapsOnly) {
              var y = u._path,
                b = u._intersection._segment._path;
              y.compare(b) &&
                (y.getArea() && n.push(y.clone(!1)), o(y), o(b), (d = !1));
            }
            for (; d; ) {
              var x = !f,
                S = s(u, x),
                w = S.shift(),
                p = !x && (a(u) || a(w)),
                T = !p && w;
              if ((x && ((f = new I(C.NO_INSERT)), (g = null)), p)) {
                ((u.isFirst() || u.isLast()) && (m = u._path._closed),
                  (u._visited = !0));
                break;
              }
              if (
                (T && g && (h.push(g), (g = null)),
                (g ||=
                  (T && S.push(u),
                  {
                    start: f._segments.length,
                    crossings: S,
                    visited: (_ = []),
                    handleIn: v,
                  })),
                T && (u = w),
                !i(u))
              ) {
                f.removeSegments(g.start);
                for (var E = 0, D = _.length; E < D; E++) _[E]._visited = !1;
                _.length = 0;
                do
                  ((u = g && g.crossings.shift()),
                    (!u || !u._path) &&
                      ((u = null),
                      (g = h.pop()),
                      g && ((_ = g.visited), (v = g.handleIn))));
                while (g && !i(u));
                if (!u) break;
              }
              var O = u.getNext();
              (f.add(new j(u._point, v, O && u._handleOut)),
                (u._visited = !0),
                _.push(u),
                (u = O || u._path.getFirstSegment()),
                (v = O && O._handleIn));
            }
            p &&
              (m && (f.getFirstSegment().setHandleIn(v), f.setClosed(m)),
              f.getArea() !== 0 && n.push(f));
          }
          return n;
        }
        return {
          _getWinding: function (e, t, n) {
            return v(e, this.getCurves(), t, n);
          },
          unite: function (e, t) {
            return d(this, e, `unite`, t);
          },
          intersect: function (e, t) {
            return d(this, e, `intersect`, t);
          },
          subtract: function (e, t) {
            return d(this, e, `subtract`, t);
          },
          exclude: function (e, t) {
            return d(this, e, `exclude`, t);
          },
          divide: function (e, t) {
            return t && (t.trace == 0 || t.stroke)
              ? p(this, e, `divide`)
              : c([this.subtract(e, t), this.intersect(e, t)], !0, this, e, t);
          },
          resolveCrossings: function () {
            var e = this._children,
              t = e || [this];
            function n(e, t) {
              var n = e && e._intersection;
              return n && n._overlap && n._path === t;
            }
            var r = !1,
              i = !1,
              o = this.getIntersections(null, function (e) {
                return (
                  (e.hasOverlap() && (r = !0)) || (e.isCrossing() && (i = !0))
                );
              }),
              s = r && i && [];
            if (((o = P.expand(o)), r))
              for (
                var c = _(
                    o,
                    function (e) {
                      return e.hasOverlap();
                    },
                    s,
                  ),
                  l = c.length - 1;
                l >= 0;
                l--
              ) {
                var u = c[l],
                  d = u._path,
                  f = u._segment,
                  p = f.getPrevious(),
                  m = f.getNext();
                n(p, d) &&
                  n(m, d) &&
                  (f.remove(),
                  p._handleOut._set(0, 0),
                  m._handleIn._set(0, 0),
                  p !== f &&
                    !p.getCurve().hasLength() &&
                    (m._handleIn.set(p._handleIn), p.remove()));
              }
            i &&
              (_(
                o,
                r &&
                  function (e) {
                    var t = e.getCurve(),
                      n = e.getSegment(),
                      r = e._intersection,
                      i = r._curve,
                      a = r._segment;
                    if (t && i && t._path && i._path) return !0;
                    (n && (n._intersection = null),
                      a && (a._intersection = null));
                  },
                s,
              ),
              s && h(s),
              (t = b(
                a.each(
                  t,
                  function (e) {
                    a.push(this, e._segments);
                  },
                  [],
                ),
              )));
            var g = t.length,
              v;
            return (
              g > 1 && e
                ? (t !== e && this.setChildren(t), (v = this))
                : g === 1 &&
                  !e &&
                  (t[0] !== this && this.setSegments(t[0].removeSegments()),
                  (v = this)),
              v ||
                ((v = new L(C.NO_INSERT)),
                v.addChildren(t),
                (v = v.reduce()),
                v.copyAttributes(this),
                this.replaceWith(v)),
              v
            );
          },
          reorient: function (e, t) {
            var r = this._children;
            return (
              r && r.length
                ? this.setChildren(
                    g(
                      this.removeChildren(),
                      function (t) {
                        return !!(e ? t : t & 1);
                      },
                      t,
                    ),
                  )
                : t !== n && this.setClockwise(t),
              this
            );
          },
          getInteriorPoint: function () {
            var n = this.getBounds().getCenter(!0);
            if (!this.contains(n)) {
              for (
                var r = this.getCurves(),
                  i = n.y,
                  a = [],
                  o = [],
                  s = 0,
                  c = r.length;
                s < c;
                s++
              ) {
                var l = r[s].getValues(),
                  u = l[1],
                  d = l[3],
                  f = l[5],
                  p = l[7];
                if (i >= e(u, d, f, p) && i <= t(u, d, f, p))
                  for (
                    var m = N.getMonoCurves(l), h = 0, g = m.length;
                    h < g;
                    h++
                  ) {
                    var _ = m[h],
                      v = _[1],
                      y = _[7];
                    if (v !== y && ((i >= v && i <= y) || (i >= y && i <= v))) {
                      var b =
                        i === v
                          ? _[0]
                          : i === y
                            ? _[6]
                            : N.solveCubic(_, 1, i, o, 0, 1) === 1
                              ? N.getPoint(_, o[0]).x
                              : (_[0] + _[6]) / 2;
                      a.push(b);
                    }
                  }
              }
              a.length > 1 &&
                (a.sort(function (e, t) {
                  return e - t;
                }),
                (n.x = (a[0] + a[1]) / 2));
            }
            return n;
          },
        };
      })(),
    );
    var R = a.extend(
        {
          _class: `PathFlattener`,
          initialize: function (e, t, n, r, i) {
            var a = [],
              o = [],
              s = 0,
              c = 1 / (n || 32),
              l = e._segments,
              u = l[0],
              d;
            function f(e, t) {
              var n = N.getValues(e, t, i);
              (a.push(n), p(n, e._index, 0, 1));
            }
            function p(e, n, i, a) {
              if (
                a - i > c &&
                !(r && N.isStraight(e)) &&
                !N.isFlatEnough(e, t || 0.25)
              ) {
                var l = N.subdivide(e, 0.5),
                  u = (i + a) / 2;
                (p(l[0], n, i, u), p(l[1], n, u, a));
              } else {
                var d = e[6] - e[0],
                  f = e[7] - e[1],
                  m = Math.sqrt(d * d + f * f);
                m > 0 &&
                  ((s += m),
                  o.push({ offset: s, curve: e, index: n, time: a }));
              }
            }
            for (var m = 1, h = l.length; m < h; m++)
              ((d = l[m]), f(u, d), (u = d));
            (e._closed && f(d || u, l[0]),
              (this.curves = a),
              (this.parts = o),
              (this.length = s),
              (this.index = 0));
          },
          _get: function (e) {
            for (
              var t = this.parts, n = t.length, r, i = this.index;
              (r = i), !(!i || t[--i].offset < e);

            );
            for (; r < n; r++) {
              var a = t[r];
              if (a.offset >= e) {
                this.index = r;
                var o = t[r - 1],
                  s = o && o.index === a.index ? o.time : 0,
                  c = o ? o.offset : 0;
                return {
                  index: a.index,
                  time: s + ((a.time - s) * (e - c)) / (a.offset - c),
                };
              }
            }
            return { index: t[n - 1].index, time: 1 };
          },
          drawPart: function (e, t, n) {
            for (
              var r = this._get(t), i = this._get(n), a = r.index, o = i.index;
              a <= o;
              a++
            ) {
              var s = N.getPart(
                this.curves[a],
                a === r.index ? r.time : 0,
                a === i.index ? i.time : 1,
              );
              (a === r.index && e.moveTo(s[0], s[1]),
                e.bezierCurveTo.apply(e, s.slice(2)));
            }
          },
        },
        a.each(
          N._evaluateMethods,
          function (e) {
            this[e + `At`] = function (t) {
              var n = this._get(t);
              return N[e](this.curves[n.index], n.time);
            };
          },
          {},
        ),
      ),
      z = a.extend({
        initialize: function (e) {
          for (
            var t = (this.points = []),
              n = e._segments,
              r = e._closed,
              i = 0,
              a,
              o = n.length;
            i < o;
            i++
          ) {
            var s = n[i].point;
            (!a || !a.equals(s)) && t.push((a = s.clone()));
          }
          (r && (t.unshift(t[t.length - 1]), t.push(t[1])), (this.closed = r));
        },
        fit: function (e) {
          var t = this.points,
            n = t.length,
            r = null;
          return (
            n > 0 &&
              ((r = [new j(t[0])]),
              n > 1 &&
                (this.fitCubic(
                  r,
                  e,
                  0,
                  n - 1,
                  t[1].subtract(t[0]),
                  t[n - 2].subtract(t[n - 1]),
                ),
                this.closed && (r.shift(), r.pop()))),
            r
          );
        },
        fitCubic: function (e, t, n, r, i, a) {
          var o = this.points;
          if (r - n === 1) {
            var s = o[n],
              c = o[r],
              l = s.getDistance(c) / 3;
            this.addCurve(e, [
              s,
              s.add(i.normalize(l)),
              c.add(a.normalize(l)),
              c,
            ]);
            return;
          }
          for (
            var u = this.chordLengthParameterize(n, r),
              d = Math.max(t, t * t),
              f,
              p = !0,
              m = 0;
            m <= 4;
            m++
          ) {
            var h = this.generateBezier(n, r, u, i, a),
              g = this.findMaxError(n, r, h, u);
            if (g.error < t && p) {
              this.addCurve(e, h);
              return;
            }
            if (((f = g.index), g.error >= d)) break;
            ((p = this.reparameterize(n, r, u, h)), (d = g.error));
          }
          var _ = o[f - 1].subtract(o[f + 1]);
          (this.fitCubic(e, t, n, f, i, _),
            this.fitCubic(e, t, f, r, _.negate(), a));
        },
        addCurve: function (e, t) {
          (e[e.length - 1].setHandleOut(t[1].subtract(t[0])),
            e.push(new j(t[3], t[2].subtract(t[3]))));
        },
        generateBezier: function (e, t, n, r, i) {
          for (
            var a = 1e-12,
              o = Math.abs,
              s = this.points,
              c = s[e],
              l = s[t],
              u = [
                [0, 0],
                [0, 0],
              ],
              d = [0, 0],
              f = 0,
              p = t - e + 1;
            f < p;
            f++
          ) {
            var m = n[f],
              h = 1 - m,
              g = 3 * m * h,
              _ = h * h * h,
              v = g * h,
              y = g * m,
              b = m * m * m,
              x = r.normalize(v),
              S = i.normalize(y),
              C = s[e + f]
                .subtract(c.multiply(_ + v))
                .subtract(l.multiply(y + b));
            ((u[0][0] += x.dot(x)),
              (u[0][1] += x.dot(S)),
              (u[1][0] = u[0][1]),
              (u[1][1] += S.dot(S)),
              (d[0] += x.dot(C)),
              (d[1] += S.dot(C)));
          }
          var w = u[0][0] * u[1][1] - u[1][0] * u[0][1],
            T,
            E;
          if (o(w) > a) {
            var D = u[0][0] * d[1] - u[1][0] * d[0];
            ((T = (d[0] * u[1][1] - d[1] * u[0][1]) / w), (E = D / w));
          } else {
            var O = u[0][0] + u[0][1],
              k = u[1][0] + u[1][1];
            T = E = o(O) > a ? d[0] / O : o(k) > a ? d[1] / k : 0;
          }
          var A = l.getDistance(c),
            j = a * A,
            M,
            N;
          if (T < j || E < j) T = E = A / 3;
          else {
            var P = l.subtract(c);
            ((M = r.normalize(T)),
              (N = i.normalize(E)),
              M.dot(P) - N.dot(P) > A * A && ((T = E = A / 3), (M = N = null)));
          }
          return [c, c.add(M || r.normalize(T)), l.add(N || i.normalize(E)), l];
        },
        reparameterize: function (e, t, n, r) {
          for (var i = e; i <= t; i++)
            n[i - e] = this.findRoot(r, this.points[i], n[i - e]);
          for (var i = 1, a = n.length; i < a; i++)
            if (n[i] <= n[i - 1]) return !1;
          return !0;
        },
        findRoot: function (e, t, n) {
          for (var r = [], i = [], a = 0; a <= 2; a++)
            r[a] = e[a + 1].subtract(e[a]).multiply(3);
          for (var a = 0; a <= 1; a++)
            i[a] = r[a + 1].subtract(r[a]).multiply(2);
          var o = this.evaluate(3, e, n),
            s = this.evaluate(2, r, n),
            c = this.evaluate(1, i, n),
            l = o.subtract(t),
            u = s.dot(s) + l.dot(c);
          return f.isMachineZero(u) ? n : n - l.dot(s) / u;
        },
        evaluate: function (e, t, n) {
          for (var r = t.slice(), i = 1; i <= e; i++)
            for (var a = 0; a <= e - i; a++)
              r[a] = r[a].multiply(1 - n).add(r[a + 1].multiply(n));
          return r[0];
        },
        chordLengthParameterize: function (e, t) {
          for (var n = [0], r = e + 1; r <= t; r++)
            n[r - e] =
              n[r - e - 1] + this.points[r].getDistance(this.points[r - 1]);
          for (var r = 1, i = t - e; r <= i; r++) n[r] /= n[i];
          return n;
        },
        findMaxError: function (e, t, n, r) {
          for (
            var i = Math.floor((t - e + 1) / 2), a = 0, o = e + 1;
            o < t;
            o++
          ) {
            var s = this.evaluate(3, n, r[o - e]).subtract(this.points[o]),
              c = s.x * s.x + s.y * s.y;
            c >= a && ((a = c), (i = o));
          }
          return { error: a, index: i };
        },
      }),
      B = C.extend({
        _class: `TextItem`,
        _applyMatrix: !1,
        _canApplyMatrix: !1,
        _serializeFields: { content: null },
        _boundsOptions: { stroke: !1, handle: !1 },
        initialize: function (e) {
          ((this._content = ``), (this._lines = []));
          var t = e && a.isPlainObject(e) && e.x === n && e.y === n;
          this._initialize(t && e, !t && m.read(arguments));
        },
        _equals: function (e) {
          return this._content === e._content;
        },
        copyContent: function (e) {
          this.setContent(e._content);
        },
        getContent: function () {
          return this._content;
        },
        setContent: function (e) {
          ((this._content = `` + e),
            (this._lines = this._content.split(/\r\n|\n|\r/gm)),
            this._changed(521));
        },
        isEmpty: function () {
          return !this._content;
        },
        getCharacterStyle: `#getStyle`,
        setCharacterStyle: `#setStyle`,
        getParagraphStyle: `#getStyle`,
        setParagraphStyle: `#setStyle`,
      }),
      ee = B.extend({
        _class: `PointText`,
        initialize: function () {
          B.apply(this, arguments);
        },
        getPoint: function () {
          var e = this._matrix.getTranslation();
          return new h(e.x, e.y, this, `setPoint`);
        },
        setPoint: function () {
          var e = m.read(arguments);
          this.translate(e.subtract(this._matrix.getTranslation()));
        },
        _draw: function (e, t, n) {
          if (this._content) {
            this._setStyles(e, t, n);
            var r = this._lines,
              i = this._style,
              a = i.hasFill(),
              o = i.hasStroke(),
              s = i.getLeading(),
              c = e.shadowColor;
            ((e.font = i.getFontStyle()), (e.textAlign = i.getJustification()));
            for (var l = 0, u = r.length; l < u; l++) {
              e.shadowColor = c;
              var d = r[l];
              (a && (e.fillText(d, 0, 0), (e.shadowColor = `rgba(0,0,0,0)`)),
                o && e.strokeText(d, 0, 0),
                e.translate(0, s));
            }
          }
        },
        _getBounds: function (e, t) {
          var n = this._style,
            r = this._lines,
            i = r.length,
            a = n.getJustification(),
            o = n.getLeading(),
            s = this.getView().getTextWidth(n.getFontStyle(), r),
            c = 0;
          a !== `left` && (c -= s / (a === `center` ? 2 : 1));
          var l = new v(c, i ? -0.75 * o : 0, s, i * o);
          return e ? e._transformBounds(l, l) : l;
        },
      }),
      V = a.extend(
        new (function () {
          var e = {
              gray: [`gray`],
              rgb: [`red`, `green`, `blue`],
              hsb: [`hue`, `saturation`, `brightness`],
              hsl: [`hue`, `saturation`, `lightness`],
              gradient: [`gradient`, `origin`, `destination`, `highlight`],
            },
            t = {},
            n = { transparent: [0, 0, 0, 0] },
            i;
          function o(e) {
            var t =
                e.match(
                  /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})?$/i,
                ) || e.match(/^#([\da-f])([\da-f])([\da-f])([\da-f])?$/i),
              a = `rgb`,
              o;
            if (t) {
              var s = t[4] ? 4 : 3;
              o = Array(s);
              for (var c = 0; c < s; c++) {
                var l = t[c + 1];
                o[c] = parseInt(l.length == 1 ? l + l : l, 16) / 255;
              }
            } else if ((t = e.match(/^(rgb|hsl)a?\((.*)\)$/))) {
              ((a = t[1]), (o = t[2].trim().split(/[,\s]+/g)));
              for (
                var u = a === `hsl`, c = 0, d = Math.min(o.length, 4);
                c < d;
                c++
              ) {
                var f = o[c],
                  l = parseFloat(f);
                if (u) {
                  if (c === 0) {
                    var p = f.match(/([a-z]*)$/)[1];
                    l *= { turn: 360, rad: 180 / Math.PI, grad: 0.9 }[p] || 1;
                  } else c < 3 && (l /= 100);
                } else c < 3 && (l /= /%$/.test(f) ? 100 : 255);
                o[c] = l;
              }
            } else {
              var m = n[e];
              if (!m) {
                if (r) {
                  (i ||
                    ((i = X.getContext(1, 1, { willReadFrequently: !0 })),
                    (i.globalCompositeOperation = `copy`)),
                    (i.fillStyle = `rgba(0,0,0,0)`),
                    (i.fillStyle = e),
                    i.fillRect(0, 0, 1, 1));
                  var h = i.getImageData(0, 0, 1, 1).data;
                  m = n[e] = [h[0] / 255, h[1] / 255, h[2] / 255];
                } else m = [0, 0, 0];
              }
              o = m.slice();
            }
            return [a, o];
          }
          var s = [
              [0, 3, 1],
              [2, 0, 1],
              [1, 0, 3],
              [1, 2, 0],
              [3, 1, 0],
              [0, 1, 2],
            ],
            c = {
              "rgb-hsb": function (e, t, n) {
                var r = Math.max(e, t, n),
                  i = r - Math.min(e, t, n);
                return [
                  i === 0
                    ? 0
                    : (r == e
                        ? (t - n) / i + (t < n ? 6 : 0)
                        : r == t
                          ? (n - e) / i + 2
                          : (e - t) / i + 4) * 60,
                  r === 0 ? 0 : i / r,
                  r,
                ];
              },
              "hsb-rgb": function (e, t, n) {
                e = (((e / 60) % 6) + 6) % 6;
                var r = Math.floor(e),
                  i = e - r,
                  r = s[r],
                  a = [n, n * (1 - t), n * (1 - t * i), n * (1 - t * (1 - i))];
                return [a[r[0]], a[r[1]], a[r[2]]];
              },
              "rgb-hsl": function (e, t, n) {
                var r = Math.max(e, t, n),
                  i = Math.min(e, t, n),
                  a = r - i,
                  o = a === 0,
                  s = o
                    ? 0
                    : (r == e
                        ? (t - n) / a + (t < n ? 6 : 0)
                        : r == t
                          ? (n - e) / a + 2
                          : (e - t) / a + 4) * 60,
                  c = (r + i) / 2;
                return [s, o ? 0 : c < 0.5 ? a / (r + i) : a / (2 - r - i), c];
              },
              "hsl-rgb": function (e, t, n) {
                if (((e = (((e / 360) % 1) + 1) % 1), t === 0))
                  return [n, n, n];
                for (
                  var r = [e + 1 / 3, e, e - 1 / 3],
                    i = n < 0.5 ? n * (1 + t) : n + t - n * t,
                    a = 2 * n - i,
                    o = [],
                    s = 0;
                  s < 3;
                  s++
                ) {
                  var c = r[s];
                  (c < 0 && (c += 1),
                    c > 1 && --c,
                    (o[s] =
                      6 * c < 1
                        ? a + (i - a) * 6 * c
                        : 2 * c < 1
                          ? i
                          : 3 * c < 2
                            ? a + (i - a) * (2 / 3 - c) * 6
                            : a));
                }
                return o;
              },
              "rgb-gray": function (e, t, n) {
                return [e * 0.2989 + t * 0.587 + n * 0.114];
              },
              "gray-rgb": function (e) {
                return [e, e, e];
              },
              "gray-hsb": function (e) {
                return [0, 0, e];
              },
              "gray-hsl": function (e) {
                return [0, 0, e];
              },
              "gradient-rgb": function () {
                return [];
              },
              "rgb-gradient": function () {
                return [];
              },
            };
          return a.each(
            e,
            function (n, r) {
              ((t[r] = []),
                a.each(
                  n,
                  function (n, i) {
                    var o = a.capitalize(n),
                      s = /^(hue|saturation)$/.test(n),
                      c = (t[r][i] =
                        r === `gradient`
                          ? n === `gradient`
                            ? function (e) {
                                var t = this._components[0];
                                return (
                                  (e = H.read(
                                    Array.isArray(e) ? e : arguments,
                                    0,
                                    { readNull: !0 },
                                  )),
                                  t !== e &&
                                    (t && t._removeOwner(this),
                                    e && e._addOwner(this)),
                                  e
                                );
                              }
                            : function () {
                                return m.read(arguments, 0, {
                                  readNull: n === `highlight`,
                                  clone: !0,
                                });
                              }
                          : function (e) {
                              return e == null || isNaN(e) ? 0 : +e;
                            });
                    ((this[`get` + o] = function () {
                      return this._type === r ||
                        (s && /^hs[bl]$/.test(this._type))
                        ? this._components[i]
                        : this._convert(r)[i];
                    }),
                      (this[`set` + o] = function (t) {
                        (this._type !== r &&
                          !(s && /^hs[bl]$/.test(this._type)) &&
                          ((this._components = this._convert(r)),
                          (this._properties = e[r]),
                          (this._type = r)),
                          (this._components[i] = c.call(this, t)),
                          this._changed());
                      }));
                  },
                  this,
                ));
            },
            {
              _class: `Color`,
              _readIndex: !0,
              initialize: function n(r) {
                var i = arguments,
                  s = this.__read,
                  c = 0,
                  l,
                  u,
                  d,
                  f;
                Array.isArray(r) && ((i = r), (r = i[0]));
                var p = r != null && typeof r;
                if (
                  (p === `string` &&
                    r in e &&
                    ((l = r),
                    (r = i[1]),
                    Array.isArray(r)
                      ? ((u = r), (d = i[2]))
                      : (s && (c = 1), (i = a.slice(i, 1)), (p = typeof r))),
                  !u)
                ) {
                  if (
                    ((f =
                      p === `number`
                        ? i
                        : p === `object` && r.length != null
                          ? r
                          : null),
                    f)
                  ) {
                    l ||= f.length >= 3 ? `rgb` : `gray`;
                    var m = e[l].length;
                    ((d = f[m]),
                      s && (c += f === arguments ? m + (d == null ? 0 : 1) : 1),
                      f.length > m && (f = a.slice(f, 0, m)));
                  } else if (p === `string`) {
                    var h = o(r);
                    ((l = h[0]),
                      (u = h[1]),
                      u.length === 4 && ((d = u[3]), u.length--));
                  } else if (p === `object`) {
                    if (r.constructor === n) {
                      if (
                        ((l = r._type),
                        (u = r._components.slice()),
                        (d = r._alpha),
                        l === `gradient`)
                      )
                        for (var g = 1, _ = u.length; g < _; g++) {
                          var v = u[g];
                          v && (u[g] = v.clone());
                        }
                    } else if (r.constructor === H) ((l = `gradient`), (f = i));
                    else {
                      l =
                        `hue` in r
                          ? `lightness` in r
                            ? `hsl`
                            : `hsb`
                          : `gradient` in r || `stops` in r || `radial` in r
                            ? `gradient`
                            : `gray` in r
                              ? `gray`
                              : `rgb`;
                      var y = e[l],
                        b = t[l];
                      this._components = u = [];
                      for (var g = 0, _ = y.length; g < _; g++) {
                        var x = r[y[g]];
                        (x == null &&
                          !g &&
                          l === `gradient` &&
                          `stops` in r &&
                          (x = { stops: r.stops, radial: r.radial }),
                          (x = b[g].call(this, x)),
                          x != null && (u[g] = x));
                      }
                      d = r.alpha;
                    }
                  }
                  s && l && (c = 1);
                }
                if (((this._type = l || `rgb`), !u)) {
                  this._components = u = [];
                  for (var b = t[this._type], g = 0, _ = b.length; g < _; g++) {
                    var x = b[g].call(this, f && f[g]);
                    x != null && (u[g] = x);
                  }
                }
                return (
                  (this._components = u),
                  (this._properties = e[this._type]),
                  (this._alpha = d),
                  s && (this.__read = c),
                  this
                );
              },
              set: `#initialize`,
              _serialize: function (e, t) {
                var n = this.getComponents();
                return a.serialize(
                  /^(gray|rgb)$/.test(this._type) ? n : [this._type].concat(n),
                  e,
                  !0,
                  t,
                );
              },
              _changed: function () {
                ((this._canvasStyle = null),
                  this._owner &&
                    (this._setter
                      ? this._owner[this._setter](this)
                      : this._owner._changed(129)));
              },
              _convert: function (e) {
                var t;
                return this._type === e
                  ? this._components.slice()
                  : (t = c[this._type + `-` + e])
                    ? t.apply(this, this._components)
                    : c[`rgb-` + e].apply(
                        this,
                        c[this._type + `-rgb`].apply(this, this._components),
                      );
              },
              convert: function (e) {
                return new V(e, this._convert(e), this._alpha);
              },
              getType: function () {
                return this._type;
              },
              setType: function (t) {
                ((this._components = this._convert(t)),
                  (this._properties = e[t]),
                  (this._type = t));
              },
              getComponents: function () {
                var e = this._components.slice();
                return (this._alpha != null && e.push(this._alpha), e);
              },
              getAlpha: function () {
                return this._alpha == null ? 1 : this._alpha;
              },
              setAlpha: function (e) {
                ((this._alpha = e == null ? null : Math.min(Math.max(e, 0), 1)),
                  this._changed());
              },
              hasAlpha: function () {
                return this._alpha != null;
              },
              equals: function (e) {
                var t = a.isPlainValue(e, !0) ? V.read(arguments) : e;
                return (
                  t === this ||
                  (t &&
                    this._class === t._class &&
                    this._type === t._type &&
                    this.getAlpha() === t.getAlpha() &&
                    a.equals(this._components, t._components)) ||
                  !1
                );
              },
              toString: function () {
                for (
                  var e = this._properties,
                    t = [],
                    n = this._type === `gradient`,
                    r = d.instance,
                    i = 0,
                    a = e.length;
                  i < a;
                  i++
                ) {
                  var o = this._components[i];
                  o != null && t.push(e[i] + `: ` + (n ? o : r.number(o)));
                }
                return (
                  this._alpha != null &&
                    t.push(`alpha: ` + r.number(this._alpha)),
                  `{ ` + t.join(`, `) + ` }`
                );
              },
              toCSS: function (e) {
                var t = this._convert(`rgb`),
                  n = e || this._alpha == null ? 1 : this._alpha;
                function r(e) {
                  return Math.round((e < 0 ? 0 : e > 1 ? 1 : e) * 255);
                }
                return (
                  (t = [r(t[0]), r(t[1]), r(t[2])]),
                  n < 1 && t.push(n < 0 ? 0 : n),
                  e
                    ? `#` +
                      ((1 << 24) + (t[0] << 16) + (t[1] << 8) + t[2])
                        .toString(16)
                        .slice(1)
                    : (t.length == 4 ? `rgba(` : `rgb(`) + t.join(`,`) + `)`
                );
              },
              toCanvasStyle: function (e, t) {
                if (this._canvasStyle) return this._canvasStyle;
                if (this._type !== `gradient`)
                  return (this._canvasStyle = this.toCSS());
                var n = this._components,
                  r = n[0],
                  i = r._stops,
                  a = n[1],
                  o = n[2],
                  s = n[3],
                  c = t && t.inverted(),
                  l;
                if (
                  (c &&
                    ((a = c._transformPoint(a)),
                    (o = c._transformPoint(o)),
                    (s &&= c._transformPoint(s))),
                  r._radial)
                ) {
                  var u = o.getDistance(a);
                  if (s) {
                    var d = s.subtract(a);
                    d.getLength() > u && (s = a.add(d.normalize(u - 0.1)));
                  }
                  var f = s || a;
                  l = e.createRadialGradient(f.x, f.y, 0, a.x, a.y, u);
                } else l = e.createLinearGradient(a.x, a.y, o.x, o.y);
                for (var p = 0, m = i.length; p < m; p++) {
                  var h = i[p],
                    g = h._offset;
                  l.addColorStop(g ?? p / (m - 1), h._color.toCanvasStyle());
                }
                return (this._canvasStyle = l);
              },
              transform: function (e) {
                if (this._type === `gradient`) {
                  for (
                    var t = this._components, n = 1, r = t.length;
                    n < r;
                    n++
                  ) {
                    var i = t[n];
                    e._transformPoint(i, i, !0);
                  }
                  this._changed();
                }
              },
              statics: {
                _types: e,
                random: function () {
                  var e = Math.random;
                  return new V(e(), e(), e());
                },
                _setOwner: function (e, t, n) {
                  return (
                    e &&
                      (e._owner && t && e._owner !== t && (e = e.clone()),
                      !e._owner ^ !t &&
                        ((e._owner = t || null), (e._setter = n || null))),
                    e
                  );
                },
              },
            },
          );
        })(),
        new (function () {
          return a.each(
            {
              add: function (e, t) {
                return e + t;
              },
              subtract: function (e, t) {
                return e - t;
              },
              multiply: function (e, t) {
                return e * t;
              },
              divide: function (e, t) {
                return e / t;
              },
            },
            function (e, t) {
              this[t] = function (t) {
                t = V.read(arguments);
                for (
                  var n = this._type,
                    r = this._components,
                    i = t._convert(n),
                    a = 0,
                    o = r.length;
                  a < o;
                  a++
                )
                  i[a] = e(r[a], i[a]);
                return new V(
                  n,
                  i,
                  this._alpha == null ? null : e(this._alpha, t.getAlpha()),
                );
              };
            },
            {},
          );
        })(),
      ),
      H = a.extend({
        _class: `Gradient`,
        initialize: function (e, t) {
          ((this._id = p.get()),
            e && a.isPlainObject(e) && (this.set(e), (e = t = null)),
            this._stops ?? this.setStops(e || [`white`, `black`]),
            this._radial ??
              this.setRadial(
                (typeof t == `string` && t === `radial`) || t || !1,
              ));
        },
        _serialize: function (e, t) {
          return t.add(this, function () {
            return a.serialize([this._stops, this._radial], e, !0, t);
          });
        },
        _changed: function () {
          for (var e = 0, t = this._owners && this._owners.length; e < t; e++)
            this._owners[e]._changed();
        },
        _addOwner: function (e) {
          ((this._owners ||= []), this._owners.push(e));
        },
        _removeOwner: function (e) {
          var t = this._owners ? this._owners.indexOf(e) : -1;
          t != -1 &&
            (this._owners.splice(t, 1),
            this._owners.length || (this._owners = n));
        },
        clone: function () {
          for (var e = [], t = 0, n = this._stops.length; t < n; t++)
            e[t] = this._stops[t].clone();
          return new H(e, this._radial);
        },
        getStops: function () {
          return this._stops;
        },
        setStops: function (e) {
          if (e.length < 2)
            throw Error(
              `Gradient stop list needs to contain at least two stops.`,
            );
          var t = this._stops;
          if (t) for (var r = 0, i = t.length; r < i; r++) t[r]._owner = n;
          t = this._stops = te.readList(e, 0, { clone: !0 });
          for (var r = 0, i = t.length; r < i; r++) t[r]._owner = this;
          this._changed();
        },
        getRadial: function () {
          return this._radial;
        },
        setRadial: function (e) {
          ((this._radial = e), this._changed());
        },
        equals: function (e) {
          if (e === this) return !0;
          if (e && this._class === e._class) {
            var t = this._stops,
              n = e._stops,
              r = t.length;
            if (r === n.length) {
              for (var i = 0; i < r; i++) if (!t[i].equals(n[i])) return !1;
              return !0;
            }
          }
          return !1;
        },
      }),
      te = a.extend({
        _class: `GradientStop`,
        initialize: function (e, t) {
          var r = e,
            i = t;
          (typeof e == `object` &&
            t === n &&
            (Array.isArray(e) && typeof e[0] != `number`
              ? ((r = e[0]), (i = e[1]))
              : (`color` in e || `offset` in e || `rampPoint` in e) &&
                ((r = e.color), (i = e.offset || e.rampPoint || 0))),
            this.setColor(r),
            this.setOffset(i));
        },
        clone: function () {
          return new te(this._color.clone(), this._offset);
        },
        _serialize: function (e, t) {
          var n = this._color,
            r = this._offset;
          return a.serialize(r == null ? [n] : [n, r], e, !0, t);
        },
        _changed: function () {
          this._owner && this._owner._changed(129);
        },
        getOffset: function () {
          return this._offset;
        },
        setOffset: function (e) {
          ((this._offset = e), this._changed());
        },
        getRampPoint: `#getOffset`,
        setRampPoint: `#setOffset`,
        getColor: function () {
          return this._color;
        },
        setColor: function () {
          (V._setOwner(this._color, null),
            (this._color = V._setOwner(V.read(arguments, 0), this, `setColor`)),
            this._changed());
        },
        equals: function (e) {
          return (
            e === this ||
            (e &&
              this._class === e._class &&
              this._color.equals(e._color) &&
              this._offset == e._offset) ||
            !1
          );
        },
      }),
      U = a.extend(
        new (function () {
          var e = {
              fillColor: null,
              fillRule: `nonzero`,
              strokeColor: null,
              strokeWidth: 1,
              strokeCap: `butt`,
              strokeJoin: `miter`,
              strokeScaling: !0,
              miterLimit: 10,
              dashOffset: 0,
              dashArray: [],
              shadowColor: null,
              shadowBlur: 0,
              shadowOffset: new m(),
              selectedColor: null,
            },
            t = a.set({}, e, {
              fontFamily: `sans-serif`,
              fontWeight: `normal`,
              fontSize: 12,
              leading: null,
              justification: `left`,
            }),
            r = a.set({}, t, { fillColor: new V() }),
            i = {
              strokeWidth: 193,
              strokeCap: 193,
              strokeJoin: 193,
              strokeScaling: 201,
              miterLimit: 193,
              fontFamily: 9,
              fontWeight: 9,
              fontSize: 9,
              font: 9,
              leading: 9,
              justification: 9,
            },
            o = { beans: !0 },
            s = {
              _class: `Style`,
              beans: !0,
              initialize: function (n, i, a) {
                ((this._values = {}),
                  (this._owner = i),
                  (this._project = (i && i._project) || a || Q.project),
                  (this._defaults =
                    !i || i instanceof w ? t : i instanceof B ? r : e),
                  n && this.set(n));
              },
            };
          return (
            a.each(t, function (e, t) {
              var r = /Color$/.test(t),
                c = t === `shadowOffset`,
                l = a.capitalize(t),
                u = i[t],
                d = `set` + l,
                f = `get` + l;
              ((s[d] = function (e) {
                var n = this._owner,
                  i = n && n._children,
                  a = i && i.length > 0 && !(n instanceof L);
                if (a)
                  for (var o = 0, s = i.length; o < s; o++) i[o]._style[d](e);
                if ((t === `selectedColor` || !a) && t in this._defaults) {
                  var c = this._values[t];
                  c !== e &&
                    (r &&
                      (c && (V._setOwner(c, null), (c._canvasStyle = null)),
                      e &&
                        e.constructor === V &&
                        (e = V._setOwner(e, n, a && d))),
                    (this._values[t] = e),
                    n && n._changed(u || 129));
                }
              }),
                (s[f] = function (e) {
                  var i = this._owner,
                    o = i && i._children,
                    s = o && o.length > 0 && !(i instanceof L),
                    l;
                  if (s && !e)
                    for (var u = 0, p = o.length; u < p; u++) {
                      var h = o[u]._style[f]();
                      if (!u) l = h;
                      else if (!a.equals(l, h)) return n;
                    }
                  else if (t in this._defaults) {
                    var l = this._values[t];
                    if (l === n)
                      ((l = this._defaults[t]),
                        l && l.clone && (l = l.clone()));
                    else {
                      var g = r ? V : c ? m : null;
                      g &&
                        !(l && l.constructor === g) &&
                        (this._values[t] = l =
                          g.read([l], 0, { readNull: !0, clone: !0 }));
                    }
                  }
                  return (l && r && (l = V._setOwner(l, i, s && d)), l);
                }),
                (o[f] = function (e) {
                  return this._style[f](e);
                }),
                (o[d] = function (e) {
                  this._style[d](e);
                }));
            }),
            a.each(
              { Font: `FontFamily`, WindingRule: `FillRule` },
              function (e, t) {
                var n = `get` + t,
                  r = `set` + t;
                ((s[n] = o[n] = `#get` + e), (s[r] = o[r] = `#set` + e));
              },
            ),
            C.inject(o),
            s
          );
        })(),
        {
          set: function (e) {
            var t = e instanceof U,
              n = t ? e._values : e;
            if (n) {
              for (var r in n)
                if (r in this._defaults) {
                  var i = n[r];
                  this[r] = i && t && i.clone ? i.clone() : i;
                }
            }
          },
          equals: function (e) {
            function t(e, t, r) {
              var i = e._values,
                o = t._values,
                s = t._defaults;
              for (var c in i) {
                var l = i[c],
                  u = o[c];
                if (!(r && c in o) && !a.equals(l, u === n ? s[c] : u))
                  return !1;
              }
              return !0;
            }
            return (
              e === this ||
              (e && this._class === e._class && t(this, e) && t(e, this, !0)) ||
              !1
            );
          },
          _dispose: function () {
            var e = this.getFillColor();
            (e && (e._canvasStyle = null),
              (e = this.getStrokeColor()),
              e && (e._canvasStyle = null),
              (e = this.getShadowColor()),
              e && (e._canvasStyle = null));
          },
          hasFill: function () {
            var e = this.getFillColor();
            return !!e && e.alpha > 0;
          },
          hasStroke: function () {
            var e = this.getStrokeColor();
            return !!e && e.alpha > 0 && this.getStrokeWidth() > 0;
          },
          hasShadow: function () {
            var e = this.getShadowColor();
            return (
              !!e &&
              e.alpha > 0 &&
              (this.getShadowBlur() > 0 || !this.getShadowOffset().isZero())
            );
          },
          getView: function () {
            return this._project._view;
          },
          getFontStyle: function () {
            var e = this.getFontSize();
            return (
              this.getFontWeight() +
              ` ` +
              e +
              (/[a-z]/i.test(e + ``) ? ` ` : `px `) +
              this.getFontFamily()
            );
          },
          getFont: `#getFontFamily`,
          setFont: `#setFontFamily`,
          getLeading: function e() {
            var t = e.base.call(this),
              n = this.getFontSize();
            return (
              /pt|em|%|px/.test(n) && (n = this.getView().getPixelSize(n)),
              t ?? n * 1.2
            );
          },
        },
      ),
      W = new (function () {
        function e(e, t, n, r) {
          for (
            var i = [``, `webkit`, `moz`, `Moz`, `ms`, `o`],
              a = t[0].toUpperCase() + t.substring(1),
              o = 0;
            o < 6;
            o++
          ) {
            var s = i[o],
              c = s ? s + a : t;
            if (c in e) {
              if (n) e[c] = r;
              else return e[c];
              break;
            }
          }
        }
        return {
          getStyles: function (e) {
            var t = e && e.nodeType !== 9 ? e.ownerDocument : e,
              n = t && t.defaultView;
            return n && n.getComputedStyle(e, ``);
          },
          getBounds: function (e, t) {
            var n = e.ownerDocument,
              r = n.body,
              i = n.documentElement,
              a;
            try {
              a = e.getBoundingClientRect();
            } catch {
              a = { left: 0, top: 0, width: 0, height: 0 };
            }
            var o = a.left - (i.clientLeft || r.clientLeft || 0),
              s = a.top - (i.clientTop || r.clientTop || 0);
            if (!t) {
              var c = n.defaultView;
              ((o += c.pageXOffset || i.scrollLeft || r.scrollLeft),
                (s += c.pageYOffset || i.scrollTop || r.scrollTop));
            }
            return new v(o, s, a.width, a.height);
          },
          getViewportBounds: function (e) {
            var t = e.ownerDocument,
              n = t.defaultView,
              r = t.documentElement;
            return new v(
              0,
              0,
              n.innerWidth || r.clientWidth,
              n.innerHeight || r.clientHeight,
            );
          },
          getOffset: function (e, t) {
            return W.getBounds(e, t).getPoint();
          },
          getSize: function (e) {
            return W.getBounds(e, !0).getSize();
          },
          isInvisible: function (e) {
            return W.getSize(e).equals(new g(0, 0));
          },
          isInView: function (e) {
            return (
              !W.isInvisible(e) &&
              W.getViewportBounds(e).intersects(W.getBounds(e, !0))
            );
          },
          isInserted: function (e) {
            return i.body.contains(e);
          },
          getPrefixed: function (t, n) {
            return t && e(t, n);
          },
          setPrefixed: function (t, n, r) {
            if (typeof n == `object`) for (var i in n) e(t, i, !0, n[i]);
            else e(t, n, !0, r);
          },
        };
      })(),
      G = {
        add: function (e, t) {
          if (e)
            for (var n in t)
              for (
                var r = t[n], a = n.split(/[\s,]+/g), o = 0, s = a.length;
                o < s;
                o++
              ) {
                var c = a[o],
                  l = e === i &&
                    (c === `touchstart` || c === `touchmove`) && {
                      passive: !1,
                    };
                e.addEventListener(c, r, l);
              }
        },
        remove: function (e, t) {
          if (e)
            for (var n in t)
              for (
                var r = t[n], i = n.split(/[\s,]+/g), a = 0, o = i.length;
                a < o;
                a++
              )
                e.removeEventListener(i[a], r, !1);
        },
        getPoint: function (e) {
          var t = e.targetTouches
            ? e.targetTouches.length
              ? e.targetTouches[0]
              : e.changedTouches[0]
            : e;
          return new m(
            t.pageX || t.clientX + i.documentElement.scrollLeft,
            t.pageY || t.clientY + i.documentElement.scrollTop,
          );
        },
        getTarget: function (e) {
          return e.target || e.srcElement;
        },
        getRelatedTarget: function (e) {
          return e.relatedTarget || e.toElement;
        },
        getOffset: function (e, t) {
          return G.getPoint(e).subtract(W.getOffset(t || G.getTarget(e)));
        },
      };
    G.requestAnimationFrame = new (function () {
      var e = W.getPrefixed(r, `requestAnimationFrame`),
        t = !1,
        n = [],
        i;
      function a() {
        var r = n;
        n = [];
        for (var i = 0, o = r.length; i < o; i++) r[i]();
        ((t = e && n.length), t && e(a));
      }
      return function (r) {
        (n.push(r), e ? (t ||= (e(a), !0)) : (i ||= setInterval(a, 1e3 / 60)));
      };
    })();
    var K = a.extend(
        o,
        {
          _class: `View`,
          initialize: function e(t, n) {
            function a(e) {
              return n[e] || parseInt(n.getAttribute(e), 10);
            }
            function o() {
              var e = W.getSize(n);
              return e.isNaN() || e.isZero()
                ? new g(a(`width`), a(`height`))
                : e;
            }
            var s;
            if (r && n) {
              ((this._id = n.getAttribute(`id`)),
                this._id ??
                  n.setAttribute(`id`, (this._id = `paper-view-` + e._id++)),
                G.add(n, this._viewEvents));
              var l = `none`;
              if (
                (W.setPrefixed(n.style, {
                  userDrag: l,
                  userSelect: l,
                  touchCallout: l,
                  contentZooming: l,
                  tapHighlightColor: `rgba(0,0,0,0)`,
                }),
                c.hasAttribute(n, `resize`))
              ) {
                var u = this;
                G.add(
                  r,
                  (this._windowEvents = {
                    resize: function () {
                      u.setViewSize(o());
                    },
                  }),
                );
              }
              if (
                ((s = o()), c.hasAttribute(n, `stats`) && typeof Stats < `u`)
              ) {
                this._stats = new Stats();
                var d = this._stats.domElement,
                  f = d.style,
                  p = W.getOffset(n);
                ((f.position = `absolute`),
                  (f.left = p.x + `px`),
                  (f.top = p.y + `px`),
                  i.body.appendChild(d));
              }
            } else ((s = new g(n)), (n = null));
            ((this._project = t),
              (this._scope = t._scope),
              (this._element = n),
              (this._pixelRatio ||= (r && r.devicePixelRatio) || 1),
              this._setElementSize(s.width, s.height),
              (this._viewSize = s),
              e._views.push(this),
              (e._viewsById[this._id] = this),
              ((this._matrix = new b())._owner = this),
              (e._focused ||= this),
              (this._frameItems = {}),
              (this._frameItemCount = 0),
              (this._itemEvents = { native: {}, virtual: {} }),
              (this._autoUpdate = !Q.agent.node),
              (this._needsUpdate = !1));
          },
          remove: function () {
            if (!this._project) return !1;
            (K._focused === this && (K._focused = null),
              K._views.splice(K._views.indexOf(this), 1),
              delete K._viewsById[this._id]);
            var e = this._project;
            return (
              e._view === this && (e._view = null),
              G.remove(this._element, this._viewEvents),
              G.remove(r, this._windowEvents),
              (this._element = this._project = null),
              this.off(`frame`),
              (this._animate = !1),
              (this._frameItems = {}),
              !0
            );
          },
          _events: a.each(
            C._itemHandlers.concat([`onResize`, `onKeyDown`, `onKeyUp`]),
            function (e) {
              this[e] = {};
            },
            {
              onFrame: {
                install: function () {
                  this.play();
                },
                uninstall: function () {
                  this.pause();
                },
              },
            },
          ),
          _animate: !1,
          _time: 0,
          _count: 0,
          getAutoUpdate: function () {
            return this._autoUpdate;
          },
          setAutoUpdate: function (e) {
            ((this._autoUpdate = e), e && this.requestUpdate());
          },
          update: function () {},
          draw: function () {
            this.update();
          },
          requestUpdate: function () {
            if (!this._requested) {
              var e = this;
              (G.requestAnimationFrame(function () {
                if (((e._requested = !1), e._animate)) {
                  e.requestUpdate();
                  var t = e._element;
                  (!W.getPrefixed(i, `hidden`) ||
                    c.getAttribute(t, `keepalive`) === `true`) &&
                    W.isInView(t) &&
                    e._handleFrame();
                }
                e._autoUpdate && e.update();
              }),
                (this._requested = !0));
            }
          },
          play: function () {
            ((this._animate = !0), this.requestUpdate());
          },
          pause: function () {
            this._animate = !1;
          },
          _handleFrame: function () {
            Q = this._scope;
            var e = Date.now() / 1e3,
              t = this._last ? e - this._last : 0;
            ((this._last = e),
              this.emit(
                `frame`,
                new a({
                  delta: t,
                  time: (this._time += t),
                  count: this._count++,
                }),
              ),
              this._stats && this._stats.update());
          },
          _animateItem: function (e, t) {
            var n = this._frameItems;
            t
              ? ((n[e._id] = { item: e, time: 0, count: 0 }),
                ++this._frameItemCount === 1 &&
                  this.on(`frame`, this._handleFrameItems))
              : (delete n[e._id],
                --this._frameItemCount === 0 &&
                  this.off(`frame`, this._handleFrameItems));
          },
          _handleFrameItems: function (e) {
            for (var t in this._frameItems) {
              var n = this._frameItems[t];
              n.item.emit(
                `frame`,
                new a(e, { time: (n.time += e.delta), count: n.count++ }),
              );
            }
          },
          _changed: function () {
            (this._project._changed(4097),
              (this._bounds = this._decomposed = n));
          },
          getElement: function () {
            return this._element;
          },
          getPixelRatio: function () {
            return this._pixelRatio;
          },
          getResolution: function () {
            return this._pixelRatio * 72;
          },
          getViewSize: function () {
            var e = this._viewSize;
            return new _(e.width, e.height, this, `setViewSize`);
          },
          setViewSize: function () {
            var e = g.read(arguments),
              t = e.subtract(this._viewSize);
            t.isZero() ||
              (this._setElementSize(e.width, e.height),
              this._viewSize.set(e),
              this._changed(),
              this.emit(`resize`, { size: e, delta: t }),
              this._autoUpdate && this.update());
          },
          _setElementSize: function (e, t) {
            var n = this._element;
            n &&
              (n.width !== e && (n.width = e),
              n.height !== t && (n.height = t));
          },
          getBounds: function () {
            return (
              (this._bounds ||= this._matrix
                .inverted()
                ._transformBounds(new v(new m(), this._viewSize))),
              this._bounds
            );
          },
          getSize: function () {
            return this.getBounds().getSize();
          },
          isVisible: function () {
            return W.isInView(this._element);
          },
          isInserted: function () {
            return W.isInserted(this._element);
          },
          getPixelSize: function (e) {
            var t = this._element,
              n;
            if (t) {
              var r = t.parentNode,
                a = i.createElement(`div`);
              ((a.style.fontSize = e),
                r.appendChild(a),
                (n = parseFloat(W.getStyles(a).fontSize)),
                r.removeChild(a));
            } else n = parseFloat(n);
            return n;
          },
          getTextWidth: function (e, t) {
            return 0;
          },
        },
        a.each(
          [`rotate`, `scale`, `shear`, `skew`],
          function (e) {
            var t = e === `rotate`;
            this[e] = function () {
              var n = arguments,
                r = (t ? a : m).read(n),
                i = m.read(n, 0, { readNull: !0 });
              return this.transform(new b()[e](r, i || this.getCenter(!0)));
            };
          },
          {
            _decompose: function () {
              return (this._decomposed ||= this._matrix.decompose());
            },
            translate: function () {
              var e = new b();
              return this.transform(e.translate.apply(e, arguments));
            },
            getCenter: function () {
              return this.getBounds().getCenter();
            },
            setCenter: function () {
              var e = m.read(arguments);
              this.translate(this.getCenter().subtract(e));
            },
            getZoom: function () {
              var e = this._decompose().scaling;
              return (e.x + e.y) / 2;
            },
            setZoom: function (e) {
              this.transform(
                new b().scale(e / this.getZoom(), this.getCenter()),
              );
            },
            getRotation: function () {
              return this._decompose().rotation;
            },
            setRotation: function (e) {
              var t = this.getRotation();
              t != null && e != null && this.rotate(e - t);
            },
            getScaling: function () {
              var e = this._decompose().scaling;
              return new h(e.x, e.y, this, `setScaling`);
            },
            setScaling: function () {
              var e = this.getScaling(),
                t = m.read(arguments, 0, { clone: !0, readNull: !0 });
              e && t && this.scale(t.x / e.x, t.y / e.y);
            },
            getMatrix: function () {
              return this._matrix;
            },
            setMatrix: function () {
              var e = this._matrix;
              e.set.apply(e, arguments);
            },
            transform: function (e) {
              this._matrix.append(e);
            },
            scrollBy: function () {
              this.translate(m.read(arguments).negate());
            },
          },
        ),
        {
          projectToView: function () {
            return this._matrix._transformPoint(m.read(arguments));
          },
          viewToProject: function () {
            return this._matrix._inverseTransform(m.read(arguments));
          },
          getEventPoint: function (e) {
            return this.viewToProject(G.getOffset(e, this._element));
          },
        },
        {
          statics: {
            _views: [],
            _viewsById: {},
            _id: 0,
            create: function (e, t) {
              return (
                i && typeof t == `string` && (t = i.getElementById(t)),
                new (r ? q : K)(e, t)
              );
            },
          },
        },
        new (function () {
          if (!r) return;
          var e,
            t,
            n = !1,
            a = !1;
          function o(e) {
            var t = G.getTarget(e);
            return t.getAttribute && K._viewsById[t.getAttribute(`id`)];
          }
          function s() {
            var e = K._focused;
            if (!e || !e.isVisible()) {
              for (var n = 0, r = K._views.length; n < r; n++)
                if ((e = K._views[n]).isVisible()) {
                  K._focused = t = e;
                  break;
                }
            }
          }
          function c(e, t, n) {
            e._handleMouseEvent(`mousemove`, t, n);
          }
          var l = r.navigator,
            u,
            d,
            f;
          l.pointerEnabled || l.msPointerEnabled
            ? ((u = `pointerdown MSPointerDown`),
              (d = `pointermove MSPointerMove`),
              (f = `pointerup pointercancel MSPointerUp MSPointerCancel`))
            : ((u = `touchstart`),
              (d = `touchmove`),
              (f = `touchend touchcancel`),
              (`ontouchstart` in r &&
                l.userAgent.match(
                  /mobile|tablet|ip(ad|hone|od)|android|silk/i,
                )) ||
                ((u += ` mousedown`), (d += ` mousemove`), (f += ` mouseup`)));
          var p = {},
            m = {
              mouseout: function (e) {
                var t = K._focused,
                  n = G.getRelatedTarget(e);
                if (t && (!n || n.nodeName === `HTML`)) {
                  var r = G.getOffset(e, t._element),
                    i = r.x,
                    a = Math.abs,
                    o = a(i),
                    s = o - (1 << 25);
                  ((r.x = a(s) < o ? s * (i < 0 ? -1 : 1) : i),
                    c(t, e, t.viewToProject(r)));
                }
              },
              scroll: s,
            };
          ((p[u] = function (e) {
            var t = (K._focused = o(e));
            n || ((n = !0), t._handleMouseEvent(`mousedown`, e));
          }),
            (m[d] = function (n) {
              var r = K._focused;
              if (!a) {
                var i = o(n);
                i
                  ? r !== i &&
                    (r && c(r, n), (e ||= r), (r = K._focused = t = i))
                  : t &&
                    t === r &&
                    (e && !e.isInserted() && (e = null),
                    (r = K._focused = e),
                    (e = null),
                    s());
              }
              r && c(r, n);
            }),
            (m[u] = function () {
              a = !0;
            }),
            (m[f] = function (e) {
              var t = K._focused;
              (t && n && t._handleMouseEvent(`mouseup`, e), (a = n = !1));
            }),
            G.add(i, m),
            G.add(r, { load: s }));
          var h = !1,
            g = !1,
            _ = { doubleclick: `click`, mousedrag: `mousemove` },
            v = !1,
            y,
            b,
            x,
            S,
            C,
            w,
            T,
            E;
          function D(e, t, n, r, i, a, o) {
            var s = !1,
              c;
            function l(e, n) {
              if (e.responds(n)) {
                if (
                  ((c ||= new ie(n, r, i, t || e, a ? i.subtract(a) : null)),
                  e.emit(n, c) &&
                    ((h = !0), c.prevented && (g = !0), c.stopped))
                )
                  return (s = !0);
              } else {
                var o = _[n];
                if (o) return l(e, o);
              }
            }
            for (; e && e !== o && !l(e, n); ) e = e._parent;
            return s;
          }
          function O(e, t, n, r, i, a) {
            return (
              e._project.removeOn(n),
              (g = h = !1),
              (C && D(C, null, n, r, i, a)) ||
                (t &&
                  t !== C &&
                  !t.isDescendant(C) &&
                  D(
                    t,
                    null,
                    n === `mousedrag` ? `mousemove` : n,
                    r,
                    i,
                    a,
                    C,
                  )) ||
                D(e, C || t || e, n, r, i, a)
            );
          }
          var k = {
            mousedown: { mousedown: 1, mousedrag: 1, click: 1, doubleclick: 1 },
            mouseup: { mouseup: 1, mousedrag: 1, click: 1, doubleclick: 1 },
            mousemove: {
              mousedrag: 1,
              mousemove: 1,
              mouseenter: 1,
              mouseleave: 1,
            },
          };
          return {
            _viewEvents: p,
            _handleMouseEvent: function (e, t, r) {
              var i = this._itemEvents,
                a = i.native[e],
                o = e === `mousemove`,
                s = this._scope.tool,
                c = this;
              function l(e) {
                return i.virtual[e] || c.responds(e) || (s && s.responds(e));
              }
              (o && n && l(`mousedrag`) && (e = `mousedrag`),
                (r ||= this.getEventPoint(t)));
              var u = this.getBounds().contains(r),
                d =
                  a &&
                  u &&
                  c._project.hitTest(r, { tolerance: 0, fill: !0, stroke: !0 }),
                f = (d && d.item) || null,
                p = !1,
                m = {};
              if (
                ((m[e.substr(5)] = !0),
                a &&
                  f !== S &&
                  (S && D(S, null, `mouseleave`, t, r),
                  f && D(f, null, `mouseenter`, t, r),
                  (S = f)),
                v ^ u &&
                  (D(this, null, u ? `mouseenter` : `mouseleave`, t, r),
                  (p = !0)),
                (u || m.drag) &&
                  !r.equals(b) &&
                  (O(this, f, o ? e : `mousemove`, t, r, b), (p = !0)),
                (v = u),
                (m.down && u) || (m.up && y))
              ) {
                if ((O(this, f, e, t, r, y), m.down)) {
                  if (
                    ((E = f === w && Date.now() - T < 300),
                    (x = w = f),
                    !g && f)
                  ) {
                    for (var _ = f; _ && !_.responds(`mousedrag`); )
                      _ = _._parent;
                    _ && (C = f);
                  }
                  y = r;
                } else
                  m.up &&
                    (!g &&
                      f === x &&
                      ((T = Date.now()),
                      O(this, f, E ? `doubleclick` : `click`, t, r, y),
                      (E = !1)),
                    (x = C = null));
                ((v = !1), (p = !0));
              }
              ((b = r),
                p && s && (h = s._handleMouseEvent(e, t, r, m) || h),
                t.cancelable !== !1 &&
                  ((h && !m.move) || (m.down && l(`mouseup`))) &&
                  t.preventDefault());
            },
            _handleKeyEvent: function (e, t, n, r) {
              var i = this._scope,
                a = i.tool,
                o;
              function s(a) {
                a.responds(e) &&
                  ((Q = i), a.emit(e, (o ||= new ne(e, t, n, r))));
              }
              this.isVisible() && (s(this), a && a.responds(e) && s(a));
            },
            _countItemEvent: function (e, t) {
              var n = this._itemEvents,
                r = n.native,
                i = n.virtual;
              for (var a in k) r[a] = (r[a] || 0) + (k[a][e] || 0) * t;
              i[e] = (i[e] || 0) + t;
            },
            statics: {
              updateFocus: s,
              _resetState: function () {
                ((n = a = h = v = !1),
                  (e = t = y = b = x = S = C = w = T = E = null));
              },
            },
          };
        })(),
      ),
      q = K.extend({
        _class: `CanvasView`,
        initialize: function (e, t) {
          if (!(t instanceof r.HTMLCanvasElement)) {
            var n = g.read(arguments, 1);
            if (n.isZero())
              throw Error(
                `Cannot create CanvasView with the provided argument: ` +
                  a.slice(arguments, 1),
              );
            t = X.getCanvas(n);
          }
          var i = (this._context = t.getContext(`2d`));
          if (
            (i.save(),
            (this._pixelRatio = 1),
            !/^off|false$/.test(c.getAttribute(t, `hidpi`)))
          ) {
            var o = r.devicePixelRatio || 1,
              s = W.getPrefixed(i, `backingStorePixelRatio`) || 1;
            this._pixelRatio = o / s;
          }
          (K.call(this, e, t), (this._needsUpdate = !0));
        },
        remove: function e() {
          return (this._context.restore(), e.base.call(this));
        },
        _setElementSize: function e(t, n) {
          var r = this._pixelRatio;
          if ((e.base.call(this, t * r, n * r), r !== 1)) {
            var i = this._element,
              a = this._context;
            if (!c.hasAttribute(i, `resize`)) {
              var o = i.style;
              ((o.width = t + `px`), (o.height = n + `px`));
            }
            (a.restore(), a.save(), a.scale(r, r));
          }
        },
        getContext: function () {
          return this._context;
        },
        getPixelSize: function e(t) {
          var n = Q.agent,
            r;
          if (n && n.firefox) r = e.base.call(this, t);
          else {
            var i = this._context,
              a = i.font;
            ((i.font = t + ` serif`), (r = parseFloat(i.font)), (i.font = a));
          }
          return r;
        },
        getTextWidth: function (e, t) {
          var n = this._context,
            r = n.font,
            i = 0;
          n.font = e;
          for (var a = 0, o = t.length; a < o; a++)
            i = Math.max(i, n.measureText(t[a]).width);
          return ((n.font = r), i);
        },
        update: function () {
          if (!this._needsUpdate) return !1;
          var e = this._project,
            t = this._context,
            n = this._viewSize;
          return (
            t.clearRect(0, 0, n.width + 1, n.height + 1),
            e && e.draw(t, this._matrix, this._pixelRatio),
            (this._needsUpdate = !1),
            !0
          );
        },
      }),
      J = a.extend({
        _class: `Event`,
        initialize: function (e) {
          ((this.event = e), (this.type = e && e.type));
        },
        prevented: !1,
        stopped: !1,
        preventDefault: function () {
          ((this.prevented = !0), this.event.preventDefault());
        },
        stopPropagation: function () {
          ((this.stopped = !0), this.event.stopPropagation());
        },
        stop: function () {
          (this.stopPropagation(), this.preventDefault());
        },
        getTimeStamp: function () {
          return this.event.timeStamp;
        },
        getModifiers: function () {
          return re.modifiers;
        },
      }),
      ne = J.extend({
        _class: `KeyEvent`,
        initialize: function (e, t, n, r) {
          ((this.type = e),
            (this.event = t),
            (this.key = n),
            (this.character = r));
        },
        toString: function () {
          return (
            `{ type: '` +
            this.type +
            `', key: '` +
            this.key +
            `', character: '` +
            this.character +
            `', modifiers: ` +
            this.getModifiers() +
            ` }`
          );
        },
      }),
      re = new (function () {
        var e = {
            "	": `tab`,
            " ": `space`,
            "\b": `backspace`,
            "": `delete`,
            Spacebar: `space`,
            Del: `delete`,
            Win: `meta`,
            Esc: `escape`,
          },
          t = { tab: `	`, space: ` `, enter: `\r` },
          o = {},
          s = {},
          c,
          l,
          u = new a({
            shift: !1,
            control: !1,
            alt: !1,
            meta: !1,
            capsLock: !1,
            space: !1,
          }).inject({
            option: {
              get: function () {
                return this.alt;
              },
            },
            command: {
              get: function () {
                var e = Q && Q.agent;
                return e && e.mac ? this.meta : this.control;
              },
            },
          });
        function d(t) {
          var r = t.key || t.keyIdentifier;
          return (
            (r = /^U\+/.test(r)
              ? String.fromCharCode(parseInt(r.substr(2), 16))
              : /^Arrow[A-Z]/.test(r)
                ? r.substr(5)
                : r === `Unidentified` || r === n
                  ? String.fromCharCode(t.keyCode)
                  : r),
            e[r] || (r.length > 1 ? a.hyphenate(r) : r.toLowerCase())
          );
        }
        function f(e, t, n, r) {
          var i = K._focused,
            l;
          if (
            ((o[t] = e),
            e ? (s[t] = n) : delete s[t],
            t.length > 1 && (l = a.camelize(t)) in u)
          ) {
            u[l] = e;
            var d = Q && Q.agent;
            if (l === `meta` && d && d.mac) {
              if (e) c = {};
              else {
                for (var p in c) p in s && f(!1, p, c[p], r);
                c = null;
              }
            }
          } else e && c && (c[t] = n);
          i && i._handleKeyEvent(e ? `keydown` : `keyup`, r, t, n);
        }
        return (
          G.add(i, {
            keydown: function (e) {
              var n = d(e),
                r = Q && Q.agent;
              n.length > 1 ||
              (r &&
                r.chrome &&
                (e.altKey || (r.mac && e.metaKey) || (!r.mac && e.ctrlKey)))
                ? f(!0, n, t[n] || (n.length > 1 ? `` : n), e)
                : (l = n);
            },
            keypress: function (e) {
              if (l) {
                var t = d(e),
                  n = e.charCode,
                  r = n >= 32 ? String.fromCharCode(n) : t.length > 1 ? `` : t;
                (t !== l && (t = r.toLowerCase()), f(!0, t, r, e), (l = null));
              }
            },
            keyup: function (e) {
              var t = d(e);
              t in s && f(!1, t, s[t], e);
            },
          }),
          G.add(r, {
            blur: function (e) {
              for (var t in s) f(!1, t, s[t], e);
            },
          }),
          {
            modifiers: u,
            isDown: function (e) {
              return !!o[e];
            },
          }
        );
      })(),
      ie = J.extend({
        _class: `MouseEvent`,
        initialize: function (e, t, n, r, i) {
          ((this.type = e),
            (this.event = t),
            (this.point = n),
            (this.target = r),
            (this.delta = i));
        },
        toString: function () {
          return (
            `{ type: '` +
            this.type +
            `', point: ` +
            this.point +
            `, target: ` +
            this.target +
            (this.delta ? `, delta: ` + this.delta : ``) +
            `, modifiers: ` +
            this.getModifiers() +
            ` }`
          );
        },
      }),
      ae = J.extend({
        _class: `ToolEvent`,
        _item: null,
        initialize: function (e, t, n) {
          ((this.tool = e), (this.type = t), (this.event = n));
        },
        _choosePoint: function (e, t) {
          return e || (t ? t.clone() : null);
        },
        getPoint: function () {
          return this._choosePoint(this._point, this.tool._point);
        },
        setPoint: function (e) {
          this._point = e;
        },
        getLastPoint: function () {
          return this._choosePoint(this._lastPoint, this.tool._lastPoint);
        },
        setLastPoint: function (e) {
          this._lastPoint = e;
        },
        getDownPoint: function () {
          return this._choosePoint(this._downPoint, this.tool._downPoint);
        },
        setDownPoint: function (e) {
          this._downPoint = e;
        },
        getMiddlePoint: function () {
          return !this._middlePoint && this.tool._lastPoint
            ? this.tool._point.add(this.tool._lastPoint).divide(2)
            : this._middlePoint;
        },
        setMiddlePoint: function (e) {
          this._middlePoint = e;
        },
        getDelta: function () {
          return !this._delta && this.tool._lastPoint
            ? this.tool._point.subtract(this.tool._lastPoint)
            : this._delta;
        },
        setDelta: function (e) {
          this._delta = e;
        },
        getCount: function () {
          return this.tool[
            /^mouse(down|up)$/.test(this.type) ? `_downCount` : `_moveCount`
          ];
        },
        setCount: function (e) {
          this.tool[
            /^mouse(down|up)$/.test(this.type) ? `downCount` : `count`
          ] = e;
        },
        getItem: function () {
          if (!this._item) {
            var e = this.tool._scope.project.hitTest(this.getPoint());
            if (e) {
              for (
                var t = e.item, n = t._parent;
                /^(Group|CompoundPath)$/.test(n._class);

              )
                ((t = n), (n = n._parent));
              this._item = t;
            }
          }
          return this._item;
        },
        setItem: function (e) {
          this._item = e;
        },
        toString: function () {
          return (
            `{ type: ` +
            this.type +
            `, point: ` +
            this.getPoint() +
            `, count: ` +
            this.getCount() +
            `, modifiers: ` +
            this.getModifiers() +
            ` }`
          );
        },
      });
    l.extend({
      _class: `Tool`,
      _list: `tools`,
      _reference: `tool`,
      _events: [
        `onMouseDown`,
        `onMouseUp`,
        `onMouseDrag`,
        `onMouseMove`,
        `onActivate`,
        `onDeactivate`,
        `onEditOptions`,
        `onKeyDown`,
        `onKeyUp`,
      ],
      initialize: function (e) {
        (l.call(this),
          (this._moveCount = -1),
          (this._downCount = -1),
          this.set(e));
      },
      getMinDistance: function () {
        return this._minDistance;
      },
      setMinDistance: function (e) {
        ((this._minDistance = e),
          e != null &&
            this._maxDistance != null &&
            e > this._maxDistance &&
            (this._maxDistance = e));
      },
      getMaxDistance: function () {
        return this._maxDistance;
      },
      setMaxDistance: function (e) {
        ((this._maxDistance = e),
          this._minDistance != null &&
            e != null &&
            e < this._minDistance &&
            (this._minDistance = e));
      },
      getFixedDistance: function () {
        return this._minDistance == this._maxDistance
          ? this._minDistance
          : null;
      },
      setFixedDistance: function (e) {
        this._minDistance = this._maxDistance = e;
      },
      _handleMouseEvent: function (e, t, n, r) {
        ((Q = this._scope), r.drag && !this.responds(e) && (e = `mousemove`));
        var i = r.move || r.drag,
          a = this.responds(e),
          o = !1,
          s = this;
        function c(e, t) {
          var a = n,
            o = i ? s._point : s._downPoint || a;
          if (i) {
            if (s._moveCount >= 0 && a.equals(o)) return !1;
            if (o && (e != null || t != null)) {
              var c = a.subtract(o),
                l = c.getLength();
              if (l < (e || 0)) return !1;
              t && (a = o.add(c.normalize(Math.min(l, t))));
            }
            s._moveCount++;
          }
          return (
            (s._point = a),
            (s._lastPoint = o || a),
            r.down && ((s._moveCount = -1), (s._downPoint = a), s._downCount++),
            !0
          );
        }
        function l() {
          a && (o = s.emit(e, new ae(s, e, t)) || o);
        }
        if (r.down) (c(), l());
        else if (r.up) (c(null, this._maxDistance), l());
        else if (a) for (; c(this._minDistance, this._maxDistance); ) l();
        return o;
      },
    });
    var oe = a.extend(o, {
        _class: `Tween`,
        statics: {
          easings: new a({
            linear: function (e) {
              return e;
            },
            easeInQuad: function (e) {
              return e * e;
            },
            easeOutQuad: function (e) {
              return e * (2 - e);
            },
            easeInOutQuad: function (e) {
              return e < 0.5 ? 2 * e * e : -1 + 2 * (2 - e) * e;
            },
            easeInCubic: function (e) {
              return e * e * e;
            },
            easeOutCubic: function (e) {
              return --e * e * e + 1;
            },
            easeInOutCubic: function (e) {
              return e < 0.5
                ? 4 * e * e * e
                : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1;
            },
            easeInQuart: function (e) {
              return e * e * e * e;
            },
            easeOutQuart: function (e) {
              return 1 - --e * e * e * e;
            },
            easeInOutQuart: function (e) {
              return e < 0.5 ? 8 * e * e * e * e : 1 - 8 * --e * e * e * e;
            },
            easeInQuint: function (e) {
              return e * e * e * e * e;
            },
            easeOutQuint: function (e) {
              return 1 + --e * e * e * e * e;
            },
            easeInOutQuint: function (e) {
              return e < 0.5
                ? 16 * e * e * e * e * e
                : 1 + 16 * --e * e * e * e * e;
            },
          }),
        },
        initialize: function e(t, n, r, i, a, o) {
          this.object = t;
          var s = typeof a,
            c = s === `function`;
          ((this.type = c ? s : s === `string` ? a : `linear`),
            (this.easing = c ? a : e.easings[this.type]),
            (this.duration = i),
            (this.running = !1),
            (this._then = null),
            (this._startTime = null));
          var l = n || r;
          ((this._keys = l ? Object.keys(l) : []),
            (this._parsedKeys = this._parseKeys(this._keys)),
            (this._from = l && this._getState(n)),
            (this._to = l && this._getState(r)),
            o !== !1 && this.start());
        },
        then: function (e) {
          return ((this._then = e), this);
        },
        start: function () {
          return ((this._startTime = null), (this.running = !0), this);
        },
        stop: function () {
          return ((this.running = !1), this);
        },
        update: function (e) {
          if (this.running) {
            e >= 1 && ((e = 1), (this.running = !1));
            for (
              var t = this.easing(e),
                n = this._keys,
                r = function (n) {
                  return typeof n == `function` ? n(t, e) : n;
                },
                i = 0,
                o = n && n.length;
              i < o;
              i++
            ) {
              var s = n[i],
                c = r(this._from[s]),
                l = r(this._to[s]),
                u =
                  c && l && c.__add && l.__add
                    ? l.__subtract(c).__multiply(t).__add(c)
                    : (l - c) * t + c;
              this._setProperty(this._parsedKeys[s], u);
            }
            (this.responds(`update`) &&
              this.emit(`update`, new a({ progress: e, factor: t })),
              !this.running && this._then && this._then(this.object));
          }
          return this;
        },
        _events: { onUpdate: {} },
        _handleFrame: function (e) {
          var t = this._startTime,
            n = t ? (e - t) / this.duration : 0;
          (t || (this._startTime = e), this.update(n));
        },
        _getState: function (e) {
          for (var t = this._keys, n = {}, r = 0, i = t.length; r < i; r++) {
            var a = t[r],
              o = this._parsedKeys[a],
              s = this._getProperty(o),
              c;
            if (e) {
              var l = this._resolveValue(s, e[a]);
              (this._setProperty(o, l),
                (c = this._getProperty(o)),
                (c = c && c.clone ? c.clone() : c),
                this._setProperty(o, s));
            } else c = s && s.clone ? s.clone() : s;
            n[a] = c;
          }
          return n;
        },
        _resolveValue: function (e, t) {
          if (t) {
            if (Array.isArray(t) && t.length === 2) {
              var n = t[0];
              return n && n.match && n.match(/^[+\-\*\/]=/)
                ? this._calculate(e, n[0], t[1])
                : t;
            }
            if (typeof t == `string`) {
              var r = t.match(/^[+\-*/]=(.*)/);
              if (r) {
                var i = JSON.parse(
                  r[1].replace(/(['"])?([a-zA-Z0-9_]+)(['"])?:/g, `"$2": `),
                );
                return this._calculate(e, t[0], i);
              }
            }
          }
          return t;
        },
        _calculate: function (e, t, n) {
          return Q.PaperScript.calculateBinary(e, t, n);
        },
        _parseKeys: function (e) {
          for (var t = {}, n = 0, r = e.length; n < r; n++) {
            var i = e[n];
            t[i] = i
              .replace(/\.([^.]*)/g, `/$1`)
              .replace(/\[['"]?([^'"\]]*)['"]?\]/g, `/$1`)
              .split(`/`);
          }
          return t;
        },
        _getProperty: function (e, t) {
          for (
            var n = this.object, r = 0, i = e.length - (t || 0);
            r < i && n;
            r++
          )
            n = n[e[r]];
          return n;
        },
        _setProperty: function (e, t) {
          var n = this._getProperty(e, 1);
          n && (n[e[e.length - 1]] = t);
        },
      }),
      Y = {
        request: function (t) {
          var n = new e.XMLHttpRequest();
          return (
            n.open(
              (t.method || `get`).toUpperCase(),
              t.url,
              a.pick(t.async, !0),
            ),
            t.mimeType && n.overrideMimeType(t.mimeType),
            (n.onload = function () {
              var e = n.status;
              e === 0 || e === 200
                ? t.onLoad && t.onLoad.call(n, n.responseText)
                : n.onerror();
            }),
            (n.onerror = function () {
              var e = n.status,
                r = `Could not load "` + t.url + `" (Status: ` + e + `)`;
              if (t.onError) t.onError(r, e);
              else throw Error(r);
            }),
            n.send(null)
          );
        },
      },
      X = (a.exports.CanvasProvider = {
        canvases: [],
        getCanvas: function (e, t, n) {
          if (!r) return null;
          var a,
            o = !0;
          (typeof e == `object` && ((t = e.height), (e = e.width)),
            this.canvases.length
              ? (a = this.canvases.pop())
              : ((a = i.createElement(`canvas`)), (o = !1)));
          var s = a.getContext(`2d`, n || {});
          if (!s)
            throw Error(`Canvas ` + a + ` is unable to provide a 2D context.`);
          return (
            a.width === e && a.height === t
              ? o && s.clearRect(0, 0, e + 1, t + 1)
              : ((a.width = e), (a.height = t)),
            s.save(),
            a
          );
        },
        getContext: function (e, t, n) {
          var r = this.getCanvas(e, t, n);
          return r ? r.getContext(`2d`, n || {}) : null;
        },
        release: function (e) {
          var t = e && e.canvas ? e.canvas : e;
          t &&
            t.getContext &&
            (t.getContext(`2d`).restore(), this.canvases.push(t));
        },
      }),
      se = new (function () {
        var e = Math.min,
          t = Math.max,
          n = Math.abs,
          r,
          i,
          o,
          s,
          c,
          l,
          u,
          d,
          f,
          p,
          m;
        function h(e, t, n) {
          return 0.2989 * e + 0.587 * t + 0.114 * n;
        }
        function g(n, r, i, a) {
          var o = a - h(n, r, i);
          ((f = n + o), (p = r + o), (m = i + o));
          var a = h(f, p, m),
            s = e(f, p, m),
            c = t(f, p, m);
          if (s < 0) {
            var l = a - s;
            ((f = a + ((f - a) * a) / l),
              (p = a + ((p - a) * a) / l),
              (m = a + ((m - a) * a) / l));
          }
          if (c > 255) {
            var u = 255 - a,
              d = c - a;
            ((f = a + ((f - a) * u) / d),
              (p = a + ((p - a) * u) / d),
              (m = a + ((m - a) * u) / d));
          }
        }
        function _(n, r, i) {
          return t(n, r, i) - e(n, r, i);
        }
        function v(n, r, i, a) {
          var o = [n, r, i],
            s = t(n, r, i),
            c = e(n, r, i),
            l;
          ((c = c === n ? 0 : c === r ? 1 : 2),
            (s = s === n ? 0 : s === r ? 1 : 2),
            (l = e(c, s) === 0 ? (t(c, s) === 1 ? 2 : 1) : 0),
            o[s] > o[c]
              ? ((o[l] = ((o[l] - o[c]) * a) / (o[s] - o[c])), (o[s] = a))
              : (o[l] = o[s] = 0),
            (o[c] = 0),
            (f = o[0]),
            (p = o[1]),
            (m = o[2]));
        }
        var y = {
            multiply: function () {
              ((f = (c * r) / 255), (p = (l * i) / 255), (m = (u * o) / 255));
            },
            screen: function () {
              ((f = c + r - (c * r) / 255),
                (p = l + i - (l * i) / 255),
                (m = u + o - (u * o) / 255));
            },
            overlay: function () {
              ((f =
                c < 128
                  ? (2 * c * r) / 255
                  : 255 - (2 * (255 - c) * (255 - r)) / 255),
                (p =
                  l < 128
                    ? (2 * l * i) / 255
                    : 255 - (2 * (255 - l) * (255 - i)) / 255),
                (m =
                  u < 128
                    ? (2 * u * o) / 255
                    : 255 - (2 * (255 - u) * (255 - o)) / 255));
            },
            "soft-light": function () {
              var e = (r * c) / 255;
              ((f = e + (c * (255 - ((255 - c) * (255 - r)) / 255 - e)) / 255),
                (e = (i * l) / 255),
                (p = e + (l * (255 - ((255 - l) * (255 - i)) / 255 - e)) / 255),
                (e = (o * u) / 255),
                (m =
                  e + (u * (255 - ((255 - u) * (255 - o)) / 255 - e)) / 255));
            },
            "hard-light": function () {
              ((f =
                r < 128
                  ? (2 * r * c) / 255
                  : 255 - (2 * (255 - r) * (255 - c)) / 255),
                (p =
                  i < 128
                    ? (2 * i * l) / 255
                    : 255 - (2 * (255 - i) * (255 - l)) / 255),
                (m =
                  o < 128
                    ? (2 * o * u) / 255
                    : 255 - (2 * (255 - o) * (255 - u)) / 255));
            },
            "color-dodge": function () {
              ((f =
                c === 0 ? 0 : r === 255 ? 255 : e(255, (255 * c) / (255 - r))),
                (p =
                  l === 0
                    ? 0
                    : i === 255
                      ? 255
                      : e(255, (255 * l) / (255 - i))),
                (m =
                  u === 0
                    ? 0
                    : o === 255
                      ? 255
                      : e(255, (255 * u) / (255 - o))));
            },
            "color-burn": function () {
              ((f =
                c === 255
                  ? 255
                  : r === 0
                    ? 0
                    : t(0, 255 - ((255 - c) * 255) / r)),
                (p =
                  l === 255
                    ? 255
                    : i === 0
                      ? 0
                      : t(0, 255 - ((255 - l) * 255) / i)),
                (m =
                  u === 255
                    ? 255
                    : o === 0
                      ? 0
                      : t(0, 255 - ((255 - u) * 255) / o)));
            },
            darken: function () {
              ((f = c < r ? c : r), (p = l < i ? l : i), (m = u < o ? u : o));
            },
            lighten: function () {
              ((f = c > r ? c : r), (p = l > i ? l : i), (m = u > o ? u : o));
            },
            difference: function () {
              ((f = c - r),
                f < 0 && (f = -f),
                (p = l - i),
                p < 0 && (p = -p),
                (m = u - o),
                m < 0 && (m = -m));
            },
            exclusion: function () {
              ((f = c + (r * (255 - c - c)) / 255),
                (p = l + (i * (255 - l - l)) / 255),
                (m = u + (o * (255 - u - u)) / 255));
            },
            hue: function () {
              (v(r, i, o, _(c, l, u)), g(f, p, m, h(c, l, u)));
            },
            saturation: function () {
              (v(c, l, u, _(r, i, o)), g(f, p, m, h(c, l, u)));
            },
            luminosity: function () {
              g(c, l, u, h(r, i, o));
            },
            color: function () {
              g(r, i, o, h(c, l, u));
            },
            add: function () {
              ((f = e(c + r, 255)), (p = e(l + i, 255)), (m = e(u + o, 255)));
            },
            subtract: function () {
              ((f = t(c - r, 0)), (p = t(l - i, 0)), (m = t(u - o, 0)));
            },
            average: function () {
              ((f = (c + r) / 2), (p = (l + i) / 2), (m = (u + o) / 2));
            },
            negation: function () {
              ((f = 255 - n(255 - r - c)),
                (p = 255 - n(255 - i - l)),
                (m = 255 - n(255 - o - u)));
            },
          },
          b = (this.nativeModes = a.each(
            [
              `source-over`,
              `source-in`,
              `source-out`,
              `source-atop`,
              `destination-over`,
              `destination-in`,
              `destination-out`,
              `destination-atop`,
              `lighter`,
              `darker`,
              `copy`,
              `xor`,
            ],
            function (e) {
              this[e] = !0;
            },
            {},
          )),
          x = X.getContext(1, 1, { willReadFrequently: !0 });
        (x &&
          (a.each(y, function (e, t) {
            var n = t === `darken`,
              r = !1;
            x.save();
            try {
              ((x.fillStyle = n ? `#300` : `#a00`),
                x.fillRect(0, 0, 1, 1),
                (x.globalCompositeOperation = t),
                x.globalCompositeOperation === t &&
                  ((x.fillStyle = n ? `#a00` : `#300`),
                  x.fillRect(0, 0, 1, 1),
                  (r = x.getImageData(0, 0, 1, 1).data[0] === n ? 51 : 170)));
            } catch {}
            (x.restore(), (b[t] = r));
          }),
          X.release(x)),
          (this.process = function (e, t, n, a, h) {
            var g = t.canvas,
              _ = e === `normal`;
            if (_ || b[e])
              (n.save(),
                n.setTransform(1, 0, 0, 1, 0, 0),
                (n.globalAlpha = a),
                _ || (n.globalCompositeOperation = e),
                n.drawImage(g, h.x, h.y),
                n.restore());
            else {
              var v = y[e];
              if (!v) return;
              for (
                var x = n.getImageData(h.x, h.y, g.width, g.height),
                  S = x.data,
                  C = t.getImageData(0, 0, g.width, g.height).data,
                  w = 0,
                  T = S.length;
                w < T;
                w += 4
              ) {
                ((r = C[w]),
                  (c = S[w]),
                  (i = C[w + 1]),
                  (l = S[w + 1]),
                  (o = C[w + 2]),
                  (u = S[w + 2]),
                  (s = C[w + 3]),
                  (d = S[w + 3]),
                  v());
                var E = (s * a) / 255,
                  D = 1 - E;
                ((S[w] = E * f + D * c),
                  (S[w + 1] = E * p + D * l),
                  (S[w + 2] = E * m + D * u),
                  (S[w + 3] = s * a + D * d));
              }
              n.putImageData(x, h.x, h.y);
            }
          }));
      })(),
      Z = new (function () {
        var e = `http://www.w3.org/2000/svg`,
          t = `http://www.w3.org/2000/xmlns`,
          n = `http://www.w3.org/1999/xlink`,
          r = { href: n, xlink: t, xmlns: t + `/`, "xmlns:xlink": t + `/` };
        function a(t, n, r) {
          return s(i.createElementNS(e, t), n, r);
        }
        function o(e, t) {
          var n = r[t],
            i = n ? e.getAttributeNS(n, t) : e.getAttribute(t);
          return i === `null` ? null : i;
        }
        function s(e, t, n) {
          for (var i in t) {
            var a = t[i],
              o = r[i];
            (typeof a == `number` && n && (a = n.number(a)),
              o ? e.setAttributeNS(o, i, a) : e.setAttribute(i, a));
          }
          return e;
        }
        return { svg: e, xmlns: t, xlink: n, create: a, get: o, set: s };
      })(),
      ce = a.each(
        {
          fillColor: [`fill`, `color`],
          fillRule: [`fill-rule`, `string`],
          strokeColor: [`stroke`, `color`],
          strokeWidth: [`stroke-width`, `number`],
          strokeCap: [`stroke-linecap`, `string`],
          strokeJoin: [`stroke-linejoin`, `string`],
          strokeScaling: [
            `vector-effect`,
            `lookup`,
            { true: `none`, false: `non-scaling-stroke` },
            function (e, t) {
              return !t && (e instanceof F || e instanceof E || e instanceof B);
            },
          ],
          miterLimit: [`stroke-miterlimit`, `number`],
          dashArray: [`stroke-dasharray`, `array`],
          dashOffset: [`stroke-dashoffset`, `number`],
          fontFamily: [`font-family`, `string`],
          fontWeight: [`font-weight`, `string`],
          fontSize: [`font-size`, `number`],
          justification: [
            `text-anchor`,
            `lookup`,
            { left: `start`, center: `middle`, right: `end` },
          ],
          opacity: [`opacity`, `number`],
          blendMode: [`mix-blend-mode`, `style`],
        },
        function (e, t) {
          var n = a.capitalize(t),
            r = e[2];
          this[t] = {
            type: e[1],
            property: t,
            attribute: e[0],
            toSVG: r,
            fromSVG:
              r &&
              a.each(
                r,
                function (e, t) {
                  this[e] = t;
                },
                {},
              ),
            exportFilter: e[3],
            get: `get` + n,
            set: `set` + n,
          };
        },
        {},
      );
    (new (function () {
      var t;
      function n(e, n, r) {
        var i = new a(),
          o = e.getTranslation();
        if (n) {
          var s;
          (e.isInvertible()
            ? ((e = e._shiftless()), (s = e._inverseTransform(o)), (o = null))
            : (s = new m()),
            (i[r ? `cx` : `x`] = s.x),
            (i[r ? `cy` : `y`] = s.y));
        }
        if (!e.isIdentity()) {
          var c = e.decompose();
          if (c) {
            var l = [],
              u = c.rotation,
              d = c.scaling,
              p = c.skewing;
            (o && !o.isZero() && l.push(`translate(` + t.point(o) + `)`),
              u && l.push(`rotate(` + t.number(u) + `)`),
              (!f.isZero(d.x - 1) || !f.isZero(d.y - 1)) &&
                l.push(`scale(` + t.point(d) + `)`),
              p.x && l.push(`skewX(` + t.number(p.x) + `)`),
              p.y && l.push(`skewY(` + t.number(p.y) + `)`),
              (i.transform = l.join(` `)));
          } else i.transform = `matrix(` + e.getValues().join(`,`) + `)`;
        }
        return i;
      }
      function r(e, r) {
        for (
          var i = n(e._matrix),
            a = e._children,
            o = Z.create(`g`, i, t),
            s = 0,
            c = a.length;
          s < c;
          s++
        ) {
          var l = a[s],
            u = E(l, r);
          if (u) {
            if (l.isClipMask()) {
              var d = Z.create(`clipPath`);
              (d.appendChild(u),
                w(l, d, `clip`),
                Z.set(o, { "clip-path": `url(#` + d.id + `)` }));
            } else o.appendChild(u);
          }
        }
        return o;
      }
      function i(e, r) {
        var i = n(e._matrix, !0),
          a = e.getSize(),
          o = e.getImage();
        return (
          (i.x -= a.width / 2),
          (i.y -= a.height / 2),
          (i.width = a.width),
          (i.height = a.height),
          (i.href = (r.embedImages == 0 && o && o.src) || e.toDataURL()),
          Z.create(`image`, i, t)
        );
      }
      function o(e, r) {
        var i = r.matchShapes;
        if (i) {
          var a = e.toShape(!1);
          if (a) return s(a, r);
        }
        var o = e._segments,
          c = o.length,
          l,
          u = n(e._matrix);
        if (i && c >= 2 && !e.hasHandles()) {
          if (c > 2) {
            l = e._closed ? `polygon` : `polyline`;
            for (var d = [], f = 0; f < c; f++) d.push(t.point(o[f]._point));
            u.points = d.join(` `);
          } else {
            l = `line`;
            var p = o[0]._point,
              m = o[1]._point;
            u.set({ x1: p.x, y1: p.y, x2: m.x, y2: m.y });
          }
        } else ((l = `path`), (u.d = e.getPathData(null, r.precision)));
        return Z.create(l, u, t);
      }
      function s(e) {
        var r = e._type,
          i = e._radius,
          a = n(e._matrix, !0, r !== `rectangle`);
        if (r === `rectangle`) {
          r = `rect`;
          var o = e._size,
            s = o.width,
            c = o.height;
          ((a.x -= s / 2),
            (a.y -= c / 2),
            (a.width = s),
            (a.height = c),
            i.isZero() && (i = null));
        }
        return (
          i &&
            (r === `circle`
              ? (a.r = i)
              : ((a.rx = i.width), (a.ry = i.height))),
          Z.create(r, a, t)
        );
      }
      function c(e, r) {
        var i = n(e._matrix),
          a = e.getPathData(null, r.precision);
        return (a && (i.d = a), Z.create(`path`, i, t));
      }
      function l(e, r) {
        var i = n(e._matrix, !0),
          a = e._definition,
          o = x(a, `symbol`),
          s = a._item,
          c = s.getStrokeBounds();
        return (
          o ||
            ((o = Z.create(`symbol`, { viewBox: t.rectangle(c) })),
            o.appendChild(E(s, r)),
            w(a, o, `symbol`)),
          (i.href = `#` + o.id),
          (i.x += c.x),
          (i.y += c.y),
          (i.width = c.width),
          (i.height = c.height),
          (i.overflow = `visible`),
          Z.create(`use`, i, t)
        );
      }
      function u(e) {
        var n = x(e, `color`);
        if (!n) {
          var r = e.getGradient(),
            i = r._radial,
            a = e.getOrigin(),
            o = e.getDestination(),
            s;
          if (i) {
            s = { cx: a.x, cy: a.y, r: a.getDistance(o) };
            var c = e.getHighlight();
            c && ((s.fx = c.x), (s.fy = c.y));
          } else s = { x1: a.x, y1: a.y, x2: o.x, y2: o.y };
          ((s.gradientUnits = `userSpaceOnUse`),
            (n = Z.create((i ? `radial` : `linear`) + `Gradient`, s, t)));
          for (var l = r._stops, u = 0, d = l.length; u < d; u++) {
            var f = l[u],
              p = f._color,
              m = p.getAlpha();
            ((s = { offset: f._offset ?? u / (d - 1) }),
              p && (s[`stop-color`] = p.toCSS(!0)),
              m < 1 && (s[`stop-opacity`] = m),
              n.appendChild(Z.create(`stop`, s, t)));
          }
          w(e, n, `color`);
        }
        return `url(#` + n.id + `)`;
      }
      function h(e) {
        var r = Z.create(`text`, n(e._matrix, !0), t);
        return ((r.textContent = e._content), r);
      }
      var g = {
        Group: r,
        Layer: r,
        Raster: i,
        Path: o,
        Shape: s,
        CompoundPath: c,
        SymbolItem: l,
        PointText: h,
      };
      function _(e, n, r, i) {
        var o = {},
          s = !i && e.getParent(),
          c = [];
        return (
          e._name != null && (o.id = e._name),
          a.each(ce, function (t) {
            var n = t.get,
              i = t.type,
              l = e[n]();
            if (
              t.exportFilter
                ? t.exportFilter(e, l)
                : r.reduceAttributes == 0 || !s || !a.equals(s[n](), l)
            ) {
              if (i === `color` && l != null) {
                var d = l.getAlpha();
                d < 1 && (o[t.attribute + `-opacity`] = d);
              }
              i === `style`
                ? c.push(t.attribute + `: ` + l)
                : (o[t.attribute] =
                    l == null
                      ? `none`
                      : i === `color`
                        ? l.gradient
                          ? u(l, e)
                          : l.toCSS(!0)
                        : i === `array`
                          ? l.join(`,`)
                          : i === `lookup`
                            ? t.toSVG[l]
                            : l);
            }
          }),
          c.length && (o.style = c.join(`;`)),
          o.opacity === 1 && delete o.opacity,
          e._visible || (o.visibility = `hidden`),
          Z.set(n, o, t)
        );
      }
      var y;
      function x(e, t) {
        return (
          (y ||= { ids: {}, svgs: {} }),
          e && y.svgs[t + `-` + (e._id || e.__id || (e.__id = p.get(`svg`)))]
        );
      }
      function w(e, t, n) {
        y || x();
        var r = (y.ids[n] = (y.ids[n] || 0) + 1);
        ((t.id = n + `-` + r), (y.svgs[n + `-` + (e._id || e.__id)] = t));
      }
      function T(t, n) {
        var r = t,
          i = null;
        if (y) {
          for (var a in ((r = t.nodeName.toLowerCase() === `svg` && t), y.svgs))
            ((i ||=
              (r || ((r = Z.create(`svg`)), r.appendChild(t)),
              r.insertBefore(Z.create(`defs`), r.firstChild))),
              i.appendChild(y.svgs[a]));
          y = null;
        }
        return n.asString ? new e.XMLSerializer().serializeToString(r) : r;
      }
      function E(e, t, n) {
        var r = g[e._class],
          i = r && r(e, t);
        if (i) {
          var a = t.onExport;
          a && (i = a(e, i, t) || i);
          var o = JSON.stringify(e._data);
          o &&
            o !== `{}` &&
            o !== `null` &&
            i.setAttribute(`data-paper-data`, o);
        }
        return i && _(e, i, t, n);
      }
      function D(e) {
        return ((e ||= {}), (t = new d(e.precision)), e);
      }
      (C.inject({
        exportSVG: function (e) {
          return ((e = D(e)), T(E(this, e, !0), e));
        },
      }),
        S.inject({
          exportSVG: function (e) {
            e = D(e);
            var r = this._children,
              i = this.getView(),
              o = a.pick(e.bounds, `view`),
              s = e.matrix || (o === `view` && i._matrix),
              c = s && b.read([s]),
              l =
                o === `view`
                  ? new v([0, 0], i.getViewSize())
                  : o === `content`
                    ? C._getBounds(r, c, { stroke: !0 }).rect
                    : v.read([o], 0, { readNull: !0 }),
              u = { version: `1.1`, xmlns: Z.svg, "xmlns:xlink": Z.xlink };
            l &&
              ((u.width = l.width),
              (u.height = l.height),
              (l.x || l.x === 0 || l.y || l.y === 0) &&
                (u.viewBox = t.rectangle(l)));
            var d = Z.create(`svg`, u, t),
              f = d;
            c && !c.isIdentity() && (f = d.appendChild(Z.create(`g`, n(c), t)));
            for (var p = 0, m = r.length; p < m; p++)
              f.appendChild(E(r[p], e, !0));
            return T(d, e);
          },
        }));
    })(),
      new (function () {
        var t = {},
          o;
        function s(e, t, n, r, i, a) {
          var s = Z.get(e, t) || a,
            c = s == null ? (r ? null : n ? `` : 0) : n ? s : parseFloat(s);
          return /%\s*$/.test(s)
            ? (c / 100) * (i ? 1 : o[/x|^width/.test(t) ? `width` : `height`])
            : c;
        }
        function c(e, t, n, r, i, a, o) {
          return (
            (t = s(e, t || `x`, !1, r, i, a)),
            (n = s(e, n || `y`, !1, r, i, o)),
            r && (t == null || n == null) ? null : new m(t, n)
          );
        }
        function l(e, t, n, r, i) {
          return (
            (t = s(e, t || `width`, !1, r, i)),
            (n = s(e, n || `height`, !1, r, i)),
            r && (t == null || n == null) ? null : new g(t, n)
          );
        }
        function u(e, t, n) {
          return e === `none`
            ? null
            : t === `number`
              ? parseFloat(e)
              : t === `array`
                ? e
                  ? e.split(/[\s,]+/g).map(parseFloat)
                  : []
                : t === `color`
                  ? j(e) || e
                  : t === `lookup`
                    ? n[e]
                    : e;
        }
        function d(e, t, n, r) {
          var i = e.childNodes,
            a = t === `clippath`,
            o = t === `defs`,
            s = new w(),
            c = s._project,
            l = c._currentStyle,
            u = [];
          if (
            (!a &&
              !o &&
              ((s = A(s, e, r)), (c._currentStyle = s._style.clone())),
            r)
          )
            for (
              var d = e.querySelectorAll(`defs`), f = 0, p = d.length;
              f < p;
              f++
            )
              M(d[f], n, !1);
          for (var f = 0, p = i.length; f < p; f++) {
            var m = i[f],
              h;
            m.nodeType === 1 &&
              !/^defs$/i.test(m.nodeName) &&
              (h = M(m, n, !1)) &&
              !(h instanceof k) &&
              u.push(h);
          }
          return (
            s.addChildren(u),
            a && (s = A(s.reduce(), e, r)),
            (c._currentStyle = l),
            (a || o) && (s.remove(), (s = null)),
            s
          );
        }
        function f(e, t) {
          for (
            var n = e
                .getAttribute(`points`)
                .match(/[+-]?(?:\d*\.\d+|\d+\.?)(?:[eE][+-]?\d+)?/g),
              r = [],
              i = 0,
              a = n.length;
            i < a;
            i += 2
          )
            r.push(new m(parseFloat(n[i]), parseFloat(n[i + 1])));
          var o = new I(r);
          return (t === `polygon` && o.closePath(), o);
        }
        function p(e) {
          return F.create(e.getAttribute(`d`));
        }
        function h(e, n) {
          var r = (s(e, `href`, !0) || ``).substring(1),
            i = n === `radialgradient`,
            a;
          if (r)
            ((a = t[r].getGradient()),
              a._radial ^ i && ((a = a.clone()), (a._radial = i)));
          else {
            for (
              var o = e.childNodes, l = [], u = 0, d = o.length;
              u < d;
              u++
            ) {
              var f = o[u];
              f.nodeType === 1 && l.push(A(new te(), f));
            }
            a = new H(l, i);
          }
          var p,
            m,
            h,
            g = s(e, `gradientUnits`, !0) !== `userSpaceOnUse`;
          i
            ? ((p = c(e, `cx`, `cy`, !1, g, `50%`, `50%`)),
              (m = p.add(s(e, `r`, !1, !1, g, `50%`), 0)),
              (h = c(e, `fx`, `fy`, !0, g)))
            : ((p = c(e, `x1`, `y1`, !1, g, `0%`, `0%`)),
              (m = c(e, `x2`, `y2`, !1, g, `100%`, `0%`)));
          var _ = A(new V(a, p, m, h), e);
          return ((_._scaleToBounds = g), null);
        }
        var _ = {
          "#document": function (e, t, n, r) {
            for (var i = e.childNodes, a = 0, o = i.length; a < o; a++) {
              var s = i[a];
              if (s.nodeType === 1) return M(s, n, r);
            }
          },
          g: d,
          svg: d,
          clippath: d,
          polygon: f,
          polyline: f,
          path: p,
          lineargradient: h,
          radialgradient: h,
          image: function (e) {
            var t = new D(s(e, `href`, !0));
            return (
              t.on(`load`, function () {
                var t = l(e);
                this.setSize(t);
                var n = c(e).add(t.divide(2));
                this._matrix.append(new b().translate(n));
              }),
              t
            );
          },
          symbol: function (e, t, n, r) {
            return new k(d(e, t, n, r), !0);
          },
          defs: d,
          use: function (e) {
            var n = (s(e, `href`, !0) || ``).substring(1),
              r = t[n],
              i = c(e);
            return r
              ? r instanceof k
                ? r.place(i)
                : r.clone().translate(i)
              : null;
          },
          circle: function (e) {
            return new E.Circle(c(e, `cx`, `cy`), s(e, `r`));
          },
          ellipse: function (e) {
            return new E.Ellipse({
              center: c(e, `cx`, `cy`),
              radius: l(e, `rx`, `ry`),
            });
          },
          rect: function (e) {
            return new E.Rectangle(new v(c(e), l(e)), l(e, `rx`, `ry`));
          },
          line: function (e) {
            return new I.Line(c(e, `x1`, `y1`), c(e, `x2`, `y2`));
          },
          text: function (e) {
            var t = new ee(c(e).add(c(e, `dx`, `dy`)));
            return (t.setContent(e.textContent.trim() || ``), t);
          },
          switch: d,
        };
        function y(e, t, n, r) {
          if (e.transform) {
            for (
              var i = (r.getAttribute(n) || ``).split(/\)\s*/g),
                a = new b(),
                o = 0,
                s = i.length;
              o < s;
              o++
            ) {
              var c = i[o];
              if (!c) break;
              for (
                var l = c.split(/\(\s*/),
                  u = l[0].trim(),
                  d = l[1].split(/[\s,]+/g),
                  f = 0,
                  p = d.length;
                f < p;
                f++
              )
                d[f] = parseFloat(d[f]);
              switch (u) {
                case `matrix`:
                  a.append(new b(d[0], d[1], d[2], d[3], d[4], d[5]));
                  break;
                case `rotate`:
                  a.rotate(d[0], d[1] || 0, d[2] || 0);
                  break;
                case `translate`:
                  a.translate(d[0], d[1] || 0);
                  break;
                case `scale`:
                  a.scale(d);
                  break;
                case `skewX`:
                  a.skew(d[0], 0);
                  break;
                case `skewY`:
                  a.skew(0, d[0]);
              }
            }
            e.transform(a);
          }
        }
        function x(e, t, n) {
          var r = n === `fill-opacity` ? `getFillColor` : `getStrokeColor`,
            i = e[r] && e[r]();
          i && i.setAlpha(parseFloat(t));
        }
        var T = a.set(
          a.each(
            ce,
            function (e) {
              this[e.attribute] = function (t, n) {
                if (
                  t[e.set] &&
                  (t[e.set](u(n, e.type, e.fromSVG)), e.type === `color`)
                ) {
                  var r = t[e.get]();
                  if (r && r._scaleToBounds) {
                    var i = t.getBounds();
                    r.transform(
                      new b().translate(i.getPoint()).scale(i.getSize()),
                    );
                  }
                }
              };
            },
            {},
          ),
          {
            id: function (e, n) {
              ((t[n] = e), e.setName && e.setName(n));
            },
            "clip-path": function (e, t) {
              var n = j(t);
              if (n) {
                if (((n = n.clone()), n.setClipMask(!0), e instanceof w))
                  e.insertChild(0, n);
                else return new w(n, e);
              }
            },
            gradientTransform: y,
            transform: y,
            "fill-opacity": x,
            "stroke-opacity": x,
            visibility: function (e, t) {
              e.setVisible && e.setVisible(t === `visible`);
            },
            display: function (e, t) {
              e.setVisible && e.setVisible(t !== null);
            },
            "stop-color": function (e, t) {
              e.setColor && e.setColor(t);
            },
            "stop-opacity": function (e, t) {
              e._color && e._color.setAlpha(parseFloat(t));
            },
            offset: function (e, t) {
              if (e.setOffset) {
                var n = t.match(/(.*)%$/);
                e.setOffset(n ? n[1] / 100 : parseFloat(t));
              }
            },
            viewBox: function (e, t, n, r, i) {
              var a = new v(u(t, `array`)),
                o = l(r, null, null, !0),
                s,
                c;
              if (e instanceof w) {
                var d = o ? o.divide(a.getSize()) : 1,
                  c = new b().scale(d).translate(a.getPoint().negate());
                s = e;
              } else e instanceof k && (o && a.setSize(o), (s = e._item));
              if (s) {
                if (O(r, `overflow`, i) !== `visible`) {
                  var f = new E.Rectangle(a);
                  (f.setClipMask(!0), s.addChild(f));
                }
                c && s.transform(c);
              }
            },
          },
        );
        function O(e, t, r) {
          var i = e.attributes[t],
            o = i && i.value;
          if (!o && e.style) {
            var s = a.camelize(t);
            ((o = e.style[s]),
              !o && r.node[s] !== r.parent[s] && (o = r.node[s]));
          }
          return o ? (o === `none` ? null : o) : n;
        }
        function A(e, t, r) {
          var i = t.parentNode,
            o = {
              node: W.getStyles(t) || {},
              parent:
                (!r && !/^defs$/i.test(i.tagName) && W.getStyles(i)) || {},
            };
          return (
            a.each(T, function (r, i) {
              var a = O(t, i, o);
              e = (a !== n && r(e, a, i, t, o)) || e;
            }),
            e
          );
        }
        function j(e) {
          var n = e && e.match(/\((?:["'#]*)([^"')]+)/),
            i = n && n[1],
            a =
              i &&
              t[r ? i.replace(r.location.href.split(`#`)[0] + `#`, ``) : i];
          return (
            a && a._scaleToBounds && ((a = a.clone()), (a._scaleToBounds = !0)),
            a
          );
        }
        function M(e, n, r) {
          var s = e.nodeName.toLowerCase(),
            c = s !== `#document`,
            u = i.body,
            d,
            f,
            p;
          r &&
            c &&
            ((o = Q.getView().getSize()),
            (o = l(e, null, null, !0) || o),
            (d = Z.create(`svg`, {
              style: `stroke-width: 1px; stroke-miterlimit: 10`,
            })),
            (f = e.parentNode),
            (p = e.nextSibling),
            d.appendChild(e),
            u.appendChild(d));
          var m = Q.settings,
            h = m.applyMatrix,
            g = m.insertItems;
          ((m.applyMatrix = !1), (m.insertItems = !1));
          var v = _[s],
            y = (v && v(e, s, n, r)) || null;
          if (((m.insertItems = g), (m.applyMatrix = h), y)) {
            c && !(y instanceof w) && (y = A(y, e, r));
            var b = n.onImport,
              x = c && e.getAttribute(`data-paper-data`);
            (b && (y = b(e, y, n) || y),
              n.expandShapes &&
                y instanceof E &&
                (y.remove(), (y = y.toPath())),
              x && (y._data = JSON.parse(x)));
          }
          return (
            d &&
              (u.removeChild(d),
              f && (p ? f.insertBefore(e, p) : f.appendChild(e))),
            r &&
              ((t = {}),
              y && a.pick(n.applyMatrix, h) && y.matrix.apply(!0, !0)),
            y
          );
        }
        function N(t, r, a) {
          if (!t) return null;
          r = typeof r == `function` ? { onLoad: r } : r || {};
          var o = Q,
            s = null;
          function c(i) {
            try {
              var c =
                typeof i == `object`
                  ? i
                  : new e.DOMParser().parseFromString(
                      i.trim(),
                      `image/svg+xml`,
                    );
              if (!c.nodeName)
                throw ((c = null), Error(`Unsupported SVG source: ` + t));
              ((Q = o),
                (s = M(c, r, !0)),
                (!r || r.insert !== !1) && a._insertItem(n, s));
              var u = r.onLoad;
              u && u(s, i);
            } catch (e) {
              l(e);
            }
          }
          function l(e, t) {
            var n = r.onError;
            if (n) n(e, t);
            else throw Error(e);
          }
          if (typeof t == `string` && !/^[\s\S]*</.test(t)) {
            var u = i.getElementById(t);
            u ? c(u) : Y.request({ url: t, async: !0, onLoad: c, onError: l });
          } else if (typeof File < `u` && t instanceof File) {
            var d = new FileReader();
            return (
              (d.onload = function () {
                c(d.result);
              }),
              (d.onerror = function () {
                l(d.error);
              }),
              d.readAsText(t)
            );
          } else c(t);
          return s;
        }
        (C.inject({
          importSVG: function (e, t) {
            return N(e, t, this);
          },
        }),
          S.inject({
            importSVG: function (e, t) {
              return (this.activate(), N(e, t, this));
            },
          }));
      })());
    var Q = new (c.inject(a.exports, {
      Base: a,
      Numerical: f,
      Key: re,
      DomEvent: G,
      DomElement: W,
      document: i,
      window: r,
      Symbol: k,
      PlacedSymbol: O,
    }))();
    return (
      Q.agent.node && s()(Q),
      typeof define == `function` && define.amd
        ? define(`paper`, Q)
        : typeof t == `object` && t && (t.exports = Q),
      Q
    );
  }).call(e, typeof self == `object` ? self : null);
});
function E() {
  return (
    B ??
      ((B = new P.default.PaperScope()),
      B.setup(new P.default.Size(1, 1)),
      (B.view.autoUpdate = !1)),
    B.activate(),
    B
  );
}
function D(e) {
  E();
  let t = e.kind === `ellipse` ? L : e.contours,
    n = F.get(t);
  if (n == null) {
    let e = t.map(
      (e) =>
        new P.default.Path({
          insert: !1,
          closed: !0,
          segments: e.map(
            (e) =>
              new P.default.Segment(
                new P.default.Point(e.point.x, e.point.y),
                e.handleIn == null
                  ? void 0
                  : new P.default.Point(e.handleIn.x, e.handleIn.y),
                e.handleOut == null
                  ? void 0
                  : new P.default.Point(e.handleOut.x, e.handleOut.y),
              ),
          ),
        }),
    );
    ((n =
      e.length === 1 && e[0] != null
        ? e[0]
        : new P.default.CompoundPath({ insert: !1, children: e })),
      F.set(t, n));
  }
  return n;
}
function O(e) {
  return e instanceof P.default.Path
    ? [e]
    : e.children.filter((e) => e instanceof P.default.Path);
}
function k(e) {
  return Math.abs(O(e).reduce((e, t) => e + t.area, 0));
}
function A(e) {
  let t = e.bounds;
  if (e.isEmpty() || t.width <= 0 || t.height <= 0) return null;
  let n = { x: t.x, y: t.y, width: t.width, height: t.height };
  (e.transform(
    new P.default.Matrix(
      1 / n.width,
      0,
      0,
      1 / n.height,
      -n.x / n.width,
      -n.y / n.height,
    ),
  ),
    e.reorient(!0, !0));
  let r = O(e)
    .filter((e) => !e.isEmpty())
    .map((e) =>
      e.segments.map((e) => ({
        point: { x: e.point.x, y: e.point.y },
        handleIn: e.handleIn.isZero()
          ? void 0
          : { x: e.handleIn.x, y: e.handleIn.y },
        handleOut: e.handleOut.isZero()
          ? void 0
          : { x: e.handleOut.x, y: e.handleOut.y },
      })),
    );
  return (F.set(r, e), { kind: `path`, bounds: n, contours: r });
}
function j(e, t) {
  let n = e.bounds.width / e.coverage.width,
    r = e.bounds.height / e.coverage.height;
  return {
    x: e.bounds.x + t.bounds.x * n,
    y: e.bounds.y + t.bounds.y * r,
    width: t.bounds.width * n,
    height: t.bounds.height * r,
  };
}
function M(e, t, n) {
  if (!t && !n) return e;
  let r = +!!t + (n ? 2 : 0),
    i = z.get(e),
    a = i?.get(r);
  if (a == null) {
    let o = (e) =>
        e == null ? void 0 : { x: t ? -e.x : e.x, y: n ? -e.y : e.y },
      s = t !== n;
    ((a = {
      ...e,
      parts: e.parts.map((r) => {
        let i = {
          ...r.bounds,
          x: t ? e.width - r.bounds.x - r.bounds.width : r.bounds.x,
          y: n ? e.height - r.bounds.y - r.bounds.height : r.bounds.y,
        };
        return r.kind === `ellipse`
          ? { ...r, bounds: i }
          : {
              kind: `path`,
              bounds: i,
              contours: r.contours.map((e) => {
                let r = e.map((e) => ({
                  point: {
                    x: t ? 1 - e.point.x : e.point.x,
                    y: n ? 1 - e.point.y : e.point.y,
                  },
                  handleIn: o(s ? e.handleOut : e.handleIn),
                  handleOut: o(s ? e.handleIn : e.handleOut),
                }));
                return s ? r.reverse() : r;
              }),
            };
      }),
    }),
      (i ??= new Map()),
      i.set(r, a),
      z.set(e, i));
  }
  return a;
}
function N(e, t, n) {
  for (let r of e.coverage.parts) {
    let i = j(e, r),
      a =
        n +
        2 ** -52 *
          32 *
          Math.max(
            1,
            Math.abs(t.x),
            Math.abs(t.y),
            Math.abs(i.x),
            Math.abs(i.y),
            i.width,
            i.height,
          );
    if (
      t.x < i.x - a ||
      t.x > i.x + i.width + a ||
      t.y < i.y - a ||
      t.y > i.y + i.height + a
    )
      continue;
    let o = D(r);
    if (
      i.width > 0 &&
      i.height > 0 &&
      o.contains(
        new P.default.Point((t.x - i.x) / i.width, (t.y - i.y) / i.height),
      )
    )
      return !0;
    let s = R.get(e),
      c = s?.get(r);
    c ??
      ((c = o.clone({ insert: !1 })),
      c.transform(new P.default.Matrix(i.width, 0, 0, i.height, i.x, i.y)),
      (s ??= new WeakMap()),
      s.set(r, c),
      R.set(e, s));
    let l = c.getNearestPoint(new P.default.Point(t.x, t.y));
    if (l != null && Math.hypot(l.x - t.x, l.y - t.y) <= a) return !0;
  }
  return !1;
}
var P, F, I, L, R, z, B;
function ee() {
  return (ee = e(() => {
    ((P = t(T(), 1)),
      (F = new WeakMap()),
      (I = (2 * (Math.SQRT2 - 1)) / 3),
      (L = [
        [
          {
            point: { x: 1, y: 0.5 },
            handleIn: { x: 0, y: -I },
            handleOut: { x: 0, y: I },
          },
          {
            point: { x: 0.5, y: 1 },
            handleIn: { x: I, y: 0 },
            handleOut: { x: -I, y: 0 },
          },
          {
            point: { x: 0, y: 0.5 },
            handleIn: { x: 0, y: I },
            handleOut: { x: 0, y: -I },
          },
          {
            point: { x: 0.5, y: 0 },
            handleIn: { x: -I, y: 0 },
            handleOut: { x: I, y: 0 },
          },
        ],
      ]),
      (R = new WeakMap()),
      (z = new WeakMap()));
  }))();
}
function V(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function H(e, t, n) {
  return e + (t - e) * n;
}
function te(e, t) {
  if (e.pressure == null) return t;
  let n = V(e.pressure, 0, 1);
  return t * H(Ie, 1, Math.sin((n * Math.PI) / 2));
}
function U(e) {
  return {
    x: Math.min(e.x, e.x + e.width),
    y: Math.min(e.y, e.y + e.height),
    width: Math.abs(e.width),
    height: Math.abs(e.height),
  };
}
function W(e, t) {
  return U({ x: e.x, y: e.y, width: t.x - e.x, height: t.y - e.y });
}
function G(e, t, { flipX: n, flipY: r } = {}) {
  let i = U(t),
    a = K(e, i);
  return !n && !r
    ? a
    : a.map((e) => ({
        x: n ? i.x * 2 + i.width - e.x : e.x,
        y: r ? i.y * 2 + i.height - e.y : e.y,
      }));
}
function K(e, t) {
  let n = t.x,
    r = t.y,
    i = t.x + t.width,
    a = t.y + t.height,
    o = n + t.width / 2,
    s = r + t.height / 2;
  switch (e) {
    case `triangle`:
      return [
        { x: o, y: r },
        { x: i, y: a },
        { x: n, y: a },
      ];
    case `diamond`:
      return [
        { x: o, y: r },
        { x: i, y: s },
        { x: o, y: a },
        { x: n, y: s },
      ];
    case `star`:
      return Le.map((e) => Ae(e, t));
    case `heart`:
      return Re.map((e) => Ae(e, t));
  }
}
function q(e, t = 0) {
  if (e.length === 0) return null;
  let n = e[0];
  if (n == null) return null;
  let r = n.x,
    i = n.x,
    a = n.y,
    o = n.y;
  for (let t of e)
    ((r = Math.min(r, t.x)),
      (i = Math.max(i, t.x)),
      (a = Math.min(a, t.y)),
      (o = Math.max(o, t.y)));
  let s = Fe(t);
  return {
    x: r - s,
    y: a - s,
    width: Math.max(i - r + s * 2, s * 2),
    height: Math.max(o - a + s * 2, s * 2),
  };
}
function J(e, t) {
  let n = U(e),
    r = Fe(t);
  return {
    x: n.x - r,
    y: n.y - r,
    width: n.width + r * 2,
    height: n.height + r * 2,
  };
}
function ne(e, t) {
  let n = U(e),
    r = U(t),
    i = Math.min(n.x, r.x),
    a = Math.min(n.y, r.y),
    o = Math.max(n.x + n.width, r.x + r.width),
    s = Math.max(n.y + n.height, r.y + r.height);
  return { x: i, y: a, width: o - i, height: s - a };
}
function re(e, t) {
  let n = U(e),
    r = U(t),
    i = Math.max(n.x, r.x),
    a = Math.max(n.y, r.y),
    o = Math.min(n.x + n.width, r.x + r.width),
    s = Math.min(n.y + n.height, r.y + r.height);
  return o <= i || s <= a ? null : { x: i, y: a, width: o - i, height: s - a };
}
function ie(e, t) {
  if (e == null || t == null) return e === t;
  let n = U(e),
    r = U(t);
  return (
    n.x === r.x && n.y === r.y && n.width === r.width && n.height === r.height
  );
}
function ae(e, t) {
  let n = U(e);
  return (
    t.x >= n.x && t.x <= n.x + n.width && t.y >= n.y && t.y <= n.y + n.height
  );
}
function oe(e, t) {
  let n = U(e),
    r = U(t);
  return (
    r.x >= n.x &&
    r.y >= n.y &&
    r.x + r.width <= n.x + n.width &&
    r.y + r.height <= n.y + n.height
  );
}
function Y(e, t) {
  if (t == null) return e;
  let n = U(t);
  return {
    ...e,
    x: V(e.x, n.x, n.x + n.width),
    y: V(e.y, n.y, n.y + n.height),
  };
}
function X(e, t) {
  return Math.hypot(e.x - t.x, e.y - t.y);
}
function se(e, t, n) {
  let r = n.x - t.x,
    i = n.y - t.y;
  if (r === 0 && i === 0) return X(e, t);
  let a = V(((e.x - t.x) * r + (e.y - t.y) * i) / (r * r + i * i), 0, 1);
  return X(e, { x: t.x + a * r, y: t.y + a * i });
}
function Z(e) {
  let t = [];
  for (let n of e) {
    let e = t[t.length - 1];
    if (e == null || n.breakBefore === !0) {
      t.push([n]);
      continue;
    }
    e.push(n);
  }
  return t;
}
function ce(e) {
  let t = Math.atan2(e.to.y - e.from.y, e.to.x - e.from.x),
    n = X(e.from, e.to),
    r = Math.min(Math.max(Math.max(e.style.width, 0) * 3, 12), n * 0.6),
    i = Math.PI / 6;
  return {
    left: { x: e.to.x - Math.cos(t - i) * r, y: e.to.y - Math.sin(t - i) * r },
    right: { x: e.to.x - Math.cos(t + i) * r, y: e.to.y - Math.sin(t + i) * r },
  };
}
function Q(e) {
  let { left: t, right: n } = ce(e);
  return { x: (t.x + n.x) / 2, y: (t.y + n.y) / 2 };
}
function le(e) {
  return {
    x: e.bounds.x + e.bounds.width / 2,
    y: e.bounds.y + e.bounds.height / 2,
  };
}
function ue(e, t) {
  let n = 24 / (Number.isFinite(t) && t > 0 ? t : 1);
  return {
    x: e.x + (e.width - n) / 2,
    y: e.y + (e.height - n) / 2,
    width: n,
    height: n,
  };
}
function de(e) {
  let t = ze.get(e);
  return (t === void 0 && ((t = fe(e)), ze.set(e, t)), t);
}
function fe(e) {
  switch (e.kind) {
    case `stroke`:
      return q(e.points, e.style.width / 2);
    case `eraser`:
      return q(e.points, e.width / 2);
    case `line`:
      return q([e.from, e.to], e.style.width / 2);
    case `arrow`: {
      let t = ce(e),
        n = q([e.from, Q(e)], e.style.width / 2),
        r = q([e.to, t.left, t.right]);
      return n == null ? r : r == null ? n : ne(n, r);
    }
    case `rectangle`:
    case `ellipse`:
    case `triangle`:
    case `diamond`:
    case `star`:
    case `heart`:
      return J(U(e.bounds), e.style.width / 2);
    case `ink`:
    case `text`:
    case `comment`:
      return U(e.bounds);
  }
}
function pe(e) {
  let t = e.style.width,
    n = h(e.points, t),
    r = Be.get(n);
  if (r?.width === t) return r.bounds;
  let i = 1 / 0,
    a = 1 / 0,
    o = -1 / 0,
    s = -1 / 0;
  for (let e of n) {
    let n = te(e, t) / 2;
    ((i = Math.min(i, e.x - n)),
      (a = Math.min(a, e.y - n)),
      (o = Math.max(o, e.x + n)),
      (s = Math.max(s, e.y + n)));
  }
  let c = n.length === 0 ? null : { x: i, y: a, width: o - i, height: s - a };
  return (Be.set(n, { width: t, bounds: c }), c);
}
function me(e) {
  let t = null;
  for (let n of e.objects) {
    if (
      n.kind === `eraser` ||
      (n.kind === `ink` && (n.bounds.width === 0 || n.bounds.height === 0)) ||
      (n.kind === `text` && n.text.length === 0)
    )
      continue;
    let e = fe(n);
    e != null && (t = t == null ? e : ne(t, e));
  }
  return t;
}
function he(e) {
  if (e.kind === `eraser`) return null;
  if (e.kind === `stroke`) return pe(e);
  if (
    e.kind === `rectangle` ||
    e.kind === `ellipse` ||
    e.kind === `triangle` ||
    e.kind === `diamond` ||
    e.kind === `star` ||
    e.kind === `heart`
  ) {
    let t = Ve.get(e);
    return (
      t ??
        ((t = J(
          (e.kind === `rectangle` || e.kind === `ellipse`
            ? null
            : q(G(e.kind, e.bounds, e))) ?? U(e.bounds),
          e.style.width / 2,
        )),
        Ve.set(e, t)),
      t
    );
  }
  return fe(e);
}
function ge(
  e,
  { minimumSideHandleSpacing: t = 0, minimumCornerHandleSpacing: n = 0 } = {},
) {
  if (e.kind === `eraser` || e.kind === `comment`) return [];
  if (e.kind === `line` || e.kind === `arrow`)
    return [
      { handle: `start`, point: e.from },
      { handle: `end`, point: e.to },
    ];
  let r = he(e);
  if (r == null) return [];
  let i = r.x,
    a = r.y,
    o = r.x + r.width,
    s = r.y + r.height,
    c = (i + o) / 2,
    l = (a + s) / 2,
    u = [
      { handle: `nw`, point: { x: i, y: a } },
      { handle: `ne`, point: { x: o, y: a } },
      { handle: `se`, point: { x: o, y: s } },
      { handle: `sw`, point: { x: i, y: s } },
    ],
    d = Math.max(Fe(t), Fe(n));
  return [
    u[0],
    { handle: `n`, point: { x: c, y: a } },
    u[1],
    { handle: `e`, point: { x: o, y: l } },
    u[2],
    { handle: `s`, point: { x: c, y: s } },
    u[3],
    { handle: `w`, point: { x: i, y: l } },
  ].filter(({ handle: e }) =>
    d === 0
      ? !0
      : e === `n` || e === `s`
        ? r.width > d
        : e === `e` || e === `w`
          ? r.height > d
          : !0,
  );
}
function _e(e, t, n) {
  let r = Fe(n);
  for (let n of Z(e)) {
    let e = n[0];
    if (e != null) {
      if (n.length === 1) {
        if (X(e, t) <= r) return !0;
        continue;
      }
      for (let e = 1; e < n.length; e += 1) {
        let i = n[e - 1],
          a = n[e];
        if (i != null && a != null && se(t, i, a) <= r) return !0;
      }
    }
  }
  return !1;
}
function ve(e, t, n = 0) {
  let r = Fe(n),
    i = fe(e);
  if (i == null || !ae(J(i, r), t)) return !1;
  switch (e.kind) {
    case `ink`:
      return N(e, t, r);
    case `stroke`:
      return _e(h(e.points, e.style.width), t, e.style.width / 2 + r);
    case `line`:
      return se(t, e.from, e.to) <= e.style.width / 2 + r;
    case `arrow`:
      return Ce(e, t, r);
    case `text`:
      return ae(J(e.bounds, r), t);
    case `comment`: {
      let n = le(e);
      return (
        Math.hypot(
          (t.x - n.x) / (i.width / 2 + r),
          (t.y - n.y) / (i.height / 2 + r),
        ) <= 1
      );
    }
    case `rectangle`:
      return we(e.bounds, t, e.style.width / 2 + r);
    case `ellipse`:
      return Te(e.bounds, t, e.style.width / 2 + r);
    case `triangle`:
    case `diamond`:
    case `star`:
    case `heart`:
      return Ee(G(e.kind, e.bounds, e), t, e.style.width / 2 + r);
  }
}
function ye(e, t, n = 0, r) {
  let i = null;
  for (let a = e.objects.length - 1; a >= 0; --a) {
    let o = e.objects[a];
    if (o?.kind !== `comment`) continue;
    let s = r == null ? o : { ...o, bounds: ue(o.bounds, r) };
    if (ve(s, t)) return o;
    i == null && n > 0 && ve(s, t, n) && (i = o);
  }
  return i;
}
function be(e, t, n = 0, r, i) {
  let a = ye(e, t, n, r);
  if (a != null) return a;
  for (let r = e.objects.length - 1; r >= 0; --r) {
    let a = e.objects[r];
    if (a?.kind === `text` && ve(a, t, n) && (i?.(a, t, n) ?? !0)) return a;
  }
  for (let r = e.objects.length - 1; r >= 0; --r) {
    let i = e.objects[r];
    if (
      i != null &&
      i.kind !== `eraser` &&
      i.kind !== `text` &&
      i.kind !== `comment` &&
      ve(i, t, n)
    )
      return i;
  }
  return null;
}
function xe(
  e,
  t,
  n,
  { minimumSideHandleSpacing: r = 0, minimumCornerHandleSpacing: i = 0 } = {},
) {
  let a = Fe(n),
    o = null,
    s = a;
  for (let n of ge(e, {
    minimumSideHandleSpacing: r,
    minimumCornerHandleSpacing: i,
  })) {
    let e = X(n.point, t);
    e <= a && (o == null || e < s) && ((o = n.handle), (s = e));
  }
  return o;
}
function Se(e, t, n, r = 0) {
  if (e.kind === `comment`)
    return ve(n == null ? e : { ...e, bounds: ue(e.bounds, n) }, t);
  if (e.kind === `line` || e.kind === `arrow`) return ve(e, t, r);
  let i = he(e);
  return i != null && ae(i, t);
}
function Ce(e, t, n) {
  if (se(t, e.from, Q(e)) <= e.style.width / 2 + n) return !0;
  let r = ce(e);
  return Ne(t, e.to, r.left, r.right);
}
function we(e, t, n) {
  let r = U(e);
  return ae(J(r, n), t)
    ? !ae(r, t) ||
        Math.min(
          t.x - r.x,
          r.x + r.width - t.x,
          t.y - r.y,
          r.y + r.height - t.y,
        ) <= n
    : !1;
}
function Te(e, t, n) {
  let r = U(e),
    i = r.width / 2,
    a = r.height / 2;
  return i === 0 || a === 0
    ? se(t, { x: r.x, y: r.y }, { x: r.x + r.width, y: r.y + r.height }) <= n
    : je(t, r.x + i, r.y + a, i, a) <= n;
}
function Ee(e, t, n) {
  if (_e(e, t, n)) return !0;
  let r = e[0],
    i = e[e.length - 1];
  return r != null && i != null && se(t, i, r) <= n;
}
function De() {
  let e = [];
  for (let t = 0; t < 10; t += 1) {
    let n = -Math.PI / 2 + (t * Math.PI) / 5,
      r = t % 2 == 0 ? 1 : 0.45;
    e.push({ x: 0.5 + Math.cos(n) * 0.5 * r, y: 0.5 + Math.sin(n) * 0.5 * r });
  }
  return e;
}
function Oe() {
  let e = { x: 12, y: 20.25 },
    t = [
      { kind: `line`, end: { x: 4.73, y: 13.5 } },
      {
        kind: `curve`,
        control1: { x: 1.5, y: 10.5 },
        control2: { x: 3.65, y: 5.25 },
        end: { x: 7.5, y: 5.25 },
      },
      {
        kind: `curve`,
        control1: { x: 9.55, y: 5.25 },
        control2: { x: 11.04, y: 6.32 },
        end: { x: 12, y: 7.75 },
      },
      {
        kind: `curve`,
        control1: { x: 12.96, y: 6.32 },
        control2: { x: 14.45, y: 5.25 },
        end: { x: 16.5, y: 5.25 },
      },
      {
        kind: `curve`,
        control1: { x: 20.35, y: 5.25 },
        control2: { x: 22.5, y: 10.5 },
        end: { x: 19.27, y: 13.5 },
      },
      { kind: `line`, end: e },
    ],
    n = [e],
    r = e;
  for (let e of t) {
    if (e.kind === `line`) n.push(e.end);
    else
      for (let t = 1; t <= 16; t += 1)
        n.push(ke(r, e.control1, e.control2, e.end, t / 16));
    r = e.end;
  }
  let i = q(n);
  return i == null || i.width === 0 || i.height === 0
    ? []
    : n.map((e) => ({ x: (e.x - i.x) / i.width, y: (e.y - i.y) / i.height }));
}
function ke(e, t, n, r, i) {
  let a = 1 - i,
    o = a ** 3,
    s = 3 * a ** 2 * i,
    c = 3 * a * i ** 2,
    l = i ** 3;
  return {
    x: e.x * o + t.x * s + n.x * c + r.x * l,
    y: e.y * o + t.y * s + n.y * c + r.y * l,
  };
}
function Ae(e, t) {
  return { x: t.x + e.x * t.width, y: t.y + e.y * t.height };
}
function je(e, t, n, r, i) {
  let a = Math.abs(e.x - t),
    o = Math.abs(e.y - n),
    s = 0,
    c = Math.PI / 2;
  for (let e = 0; e < 32; e += 1) {
    let e = (c - s) / 3,
      t = s + e,
      n = c - e;
    Me(a, o, r, i, t) <= Me(a, o, r, i, n) ? (c = n) : (s = t);
  }
  return Math.sqrt(Me(a, o, r, i, (s + c) / 2));
}
function Me(e, t, n, r, i) {
  let a = n * Math.cos(i),
    o = r * Math.sin(i),
    s = a - e,
    c = o - t;
  return s * s + c * c;
}
function Ne(e, t, n, r) {
  if ((n.x - t.x) * (r.y - t.y) - (n.y - t.y) * (r.x - t.x) === 0) return !1;
  let i = Pe(e, t, n),
    a = Pe(e, n, r),
    o = Pe(e, r, t);
  return !((i < 0 || a < 0 || o < 0) && (i > 0 || a > 0 || o > 0));
}
function Pe(e, t, n) {
  return (e.x - n.x) * (t.y - n.y) - (t.x - n.x) * (e.y - n.y);
}
function Fe(e) {
  return Number.isFinite(e) ? Math.max(e, 0) : 0;
}
var Ie, Le, Re, ze, Be, Ve;
function He() {
  return (He = e(() => {
    (w(),
      ee(),
      (Ie = 0.42),
      (Le = De()),
      (Re = Oe()),
      (ze = new WeakMap()),
      (Be = new WeakMap()),
      (Ve = new WeakMap()));
  }))();
}
function Ue(e = []) {
  return { schemaVersion: 1, objects: e };
}
function We(e) {
  return e.objects.filter((e) => e.kind === `comment`);
}
function Ge(e, t = Ye) {
  let n =
      typeof e?.color == `string` && e.color.trim().length > 0
        ? e.color
        : t.color,
    r = qe(e?.width, t.width);
  return { color: n, width: r > 0 ? r : 1 };
}
function Ke(e = Xe) {
  return {
    bold: e.bold === !0,
    italic: e.italic === !0,
    underline: e.underline === !0,
  };
}
function qe(e, t) {
  return Je(e) ? e : t;
}
function Je(e) {
  return typeof e == `number` && Number.isFinite(e);
}
var Ye, Xe;
function Ze() {
  return (Ze = e(() => {
    (He(),
      (Ye = { color: `#111827`, width: 12 }),
      (Xe = { bold: !1, italic: !1, underline: !1 }));
  }))();
}
function Qe(e, t, n, r) {
  let i = he(e);
  if (i == null) return e;
  let a = r == null ? null : ne(r, i),
    o = (n) => {
      switch (e.kind) {
        case `line`:
        case `arrow`: {
          if (t !== `start` && t !== `end`) return e;
          let r = t === `start` ? `from` : `to`,
            i = Y(
              n,
              tt(a, e.kind === `arrow` && t === `end` ? 0 : e.style.width),
            );
          return i.x === e[r].x && i.y === e[r].y ? e : { ...e, [r]: i };
        }
      }
      if (t === `start` || t === `end`) return e;
      let r = nt(e),
        i = $e(e, t, n, a);
      if (
        r == null ||
        i == null ||
        (i.x === r.x &&
          i.y === r.y &&
          i.width === r.width &&
          i.height === r.height)
      )
        return e;
      if (e.kind === `stroke`) return rt(e, r, i);
      if (e.kind === `ink`)
        return {
          ...e,
          bounds: U(i),
          coverage: M(e.coverage, i.width < 0, i.height < 0),
        };
      let o = {
        ...e,
        flipX: (e.flipX === !0) != i.width < 0 || void 0,
        flipY: (e.flipY === !0) != i.height < 0 || void 0,
      };
      return { ...o, bounds: et(o, U(i)) };
    },
    s = o(n),
    c = (e) => {
      let t = he(e);
      return a == null || t == null || oe(a, t);
    };
  if (c(s)) return s;
  let l =
      e.kind === `line` || e.kind === `arrow`
        ? t === `start`
          ? e.from
          : e.to
        : {
            x: i.x + (t.includes(`w`) ? 0 : i.width),
            y: i.y + (t.includes(`n`) ? 0 : i.height),
          },
    u = e,
    d = 0,
    f = 1;
  for (let e = 0; e < 24; e += 1) {
    let e = (d + f) / 2,
      t = o({ x: H(l.x, n.x, e), y: H(l.y, n.y, e) });
    c(t) ? ((d = e), (u = t)) : (f = e);
  }
  return u;
}
function $e(e, t, n, r = null) {
  let i = nt(e),
    a = he(e);
  if (i == null || a == null) return null;
  if (it(e)) return at(a, t, n);
  let o = t.includes(`w`),
    s = t.includes(`n`);
  return ot(
    i,
    t,
    {
      x: n.x + i.x - a.x + (o ? 0 : i.width - a.width),
      y: n.y + i.y - a.y + (s ? 0 : i.height - a.height),
    },
    e.kind === `ink` ? r : e.kind === `stroke` ? null : tt(r, e.style.width),
  );
}
function et(e, t) {
  let n = { x: 0, y: 0, width: 1, height: 1 },
    r = e.kind === `rectangle` || e.kind === `ellipse` ? n : q(G(e.kind, n, e));
  if (r == null) return U(t);
  let i = t.width / r.width,
    a = t.height / r.height;
  return U({ x: t.x - r.x * i, y: t.y - r.y * a, width: i, height: a });
}
function tt(e, t) {
  if (e == null) return null;
  let n = U(e),
    r = t / 2;
  return {
    x: n.x + Math.min(r, n.width / 2),
    y: n.y + Math.min(r, n.height / 2),
    width: Math.max(0, n.width - t),
    height: Math.max(0, n.height - t),
  };
}
function nt(e) {
  switch (e.kind) {
    case `stroke`:
      return it(e) ? he(e) : q(e.points);
    case `line`:
    case `arrow`:
      return q([e.from, e.to]);
    case `ink`:
    case `rectangle`:
    case `ellipse`:
      return U(e.bounds);
    case `triangle`:
    case `diamond`:
    case `star`:
    case `heart`:
      return q(G(e.kind, e.bounds, e));
  }
}
function rt(e, t, n) {
  if (it(e))
    return {
      ...e,
      style: {
        ...e.style,
        width: (e.style.width * Math.abs(n.width)) / t.width,
      },
      points: e.points.map((e) => ({
        ...e,
        x: n.x + n.width / 2,
        y: n.y + n.height / 2,
      })),
    };
  let r = t.width > 0 || e.resizeBasis?.x != null,
    i = t.height > 0 || e.resizeBasis?.y != null,
    a = r && (n.x !== t.x || n.width !== t.width),
    o = i && (n.y !== t.y || n.height !== t.height);
  if (!a && !o) return e;
  let s = e.points.map((n, r) =>
      t.width === 0 ? (e.resizeBasis?.x?.[r] ?? 0) : (n.x - t.x) / t.width,
    ),
    c = e.points.map((n, r) =>
      t.height === 0 ? (e.resizeBasis?.y?.[r] ?? 0) : (n.y - t.y) / t.height,
    ),
    l = n.width === 0 && r ? s : void 0,
    u = n.height === 0 && i ? c : void 0;
  return {
    ...e,
    resizeBasis: l == null && u == null ? void 0 : { x: l, y: u },
    points: e.points.map((e, t) => ({
      ...e,
      x: a ? n.x + n.width * (s[t] ?? 0) : e.x,
      y: o ? n.y + n.height * (c[t] ?? 0) : e.y,
    })),
  };
}
function it(e) {
  if (
    e.kind !== `stroke` ||
    e.resizeBasis?.x != null ||
    e.resizeBasis?.y != null
  )
    return !1;
  let t = e.points[0];
  return t != null && e.points.every((e) => e.x === t.x && e.y === t.y);
}
function at(e, t, n) {
  let r = ot(e, t, n, null),
    i = t === `e` || t === `w`,
    a = t === `n` || t === `s`,
    o = a ? r.height : r.width,
    s = Math.max(Math.min(e.width, 1), Math.abs(o)),
    c = o < 0 ? -s : s;
  return {
    x: a ? e.x + (e.width - s) / 2 : t.includes(`w`) ? e.x + e.width - c : e.x,
    y: i
      ? e.y + (e.height - s) / 2
      : t.includes(`n`)
        ? e.y + e.height - c
        : e.y,
    width: a ? s : c,
    height: i ? s : c,
  };
}
function ot(e, t, n, r) {
  let i = t.includes(`w`),
    a = t.includes(`n`),
    o = e.x + (i ? e.width : 0),
    s = e.y + (a ? e.height : 0),
    c = Y(n, r);
  if (t.length !== 2 || e.width === 0 || e.height === 0) {
    let n = i ? c.x : e.x,
      r = a ? c.y : e.y;
    return {
      x: n,
      y: r,
      width: (t.includes(`e`) ? c.x : e.x + e.width) - n,
      height: (t.includes(`s`) ? c.y : e.y + e.height) - r,
    };
  }
  let l = i ? o - n.x : n.x - o,
    u = a ? s - n.y : n.y - s,
    d = (l * e.width + u * e.height) / (e.width ** 2 + e.height ** 2);
  if (r != null) {
    let t = i !== d < 0,
      n = a !== d < 0,
      c = t ? o - r.x : r.x + r.width - o,
      l = n ? s - r.y : r.y + r.height - s;
    d = Math.sign(d) * Math.min(Math.abs(d), c / e.width, l / e.height);
  }
  let f = e.width * d,
    p = e.height * d;
  return { x: i ? o - f : o, y: a ? s - p : s, width: f, height: p };
}
function st() {
  return (st = e(() => {
    (He(), ee());
  }))();
}
function ct(e = {}) {
  let t = Object.prototype.hasOwnProperty.call(e, `ownerDocument`),
    n = null,
    r = null,
    i,
    a = null,
    o = new Map(),
    s = new Map(),
    c = null,
    l = !1,
    u = () => (t ? (e.ownerDocument ?? null) : It()),
    d = () => {
      (r?.remove(), (r = null));
    },
    f = (e) => {
      n !== e &&
        (d(),
        o.clear(),
        s.clear(),
        (c = null),
        (i = void 0),
        (a = null),
        (n = e));
    },
    p = () => {
      if (l) throw Error(`Sketch text layout resources have been disposed`);
    },
    m = () => {
      (o.clear(), s.clear(), (c = null));
    },
    h = (e) => {
      let t = e?.fonts?.status ?? null;
      t !== c && (o.clear(), s.clear(), (c = t));
    },
    g = (e) => {
      if (r != null && r.ownerDocument === e && r.isConnected) return r;
      if (e.body == null) return null;
      let t = e.createElement(`div`);
      return (
        t.setAttribute(`aria-hidden`, `true`),
        t.setAttribute(Vt, ``),
        Object.assign(t.style, {
          border: `0`,
          boxSizing: `content-box`,
          contain: `layout style paint`,
          direction: `ltr`,
          fontKerning: `normal`,
          fontFeatureSettings: `normal`,
          fontStretch: `normal`,
          fontSynthesis: `none`,
          fontVariantLigatures: `normal`,
          hyphens: `manual`,
          left: `-100000px`,
          letterSpacing: `0px`,
          margin: `0`,
          overflowWrap: `break-word`,
          padding: `0`,
          pointerEvents: `none`,
          position: `fixed`,
          top: `0`,
          textAlign: `left`,
          textRendering: `optimizeLegibility`,
          visibility: `hidden`,
          whiteSpace: `pre-wrap`,
          wordBreak: `normal`,
          wordSpacing: `0px`,
        }),
        e.body.append(t),
        (r = t),
        t
      );
    },
    _ = (e) => {
      if (i !== void 0 && a === e) return i;
      if (
        ((a = e), e == null || e.defaultView?.CanvasRenderingContext2D == null)
      )
        return ((i = null), i);
      try {
        i = e.createElement(`canvas`).getContext(`2d`);
      } catch {
        i = null;
      }
      return i;
    },
    v = (e, t, n) => {
      let r = _(e);
      if (r == null) {
        let e = vt(t);
        return (t) => jt(t, e);
      }
      return (St(r, t, n), (e) => r.measureText(e).width);
    },
    y = ({ text: e, fontSize: t, format: n, padding: r, measureText: i }) => {
      p();
      let a = u();
      (f(a), h(a));
      let o = vt(t),
        c = i == null ? gt(o) : 1,
        l = i == null ? 24 : o,
        d = bt(e),
        m = Ke(n),
        g = [l, +!!m.bold, +!!m.italic, d].join(`\0`),
        _ = i == null ? s.get(g) : void 0;
      if (_ != null) return _ * c + dt(r) * 2;
      let y = i ?? v(a, l, m),
        b = 0;
      for (let e of new Set(Pt(d))) {
        if (Ft(e)) continue;
        let t = y(e);
        Number.isFinite(t) && (b = Math.max(b, t));
      }
      return (
        b === 0 && (b = l),
        i ?? ((b = Math.ceil(b * 64) / 64), kt(s, g, b)),
        b * c + dt(r) * 2
      );
    },
    b = ({ text: e, boxWidth: t, fontSize: n, format: r }) => {
      let i = u();
      if ((f(i), i == null)) return null;
      let a = g(i);
      if (a == null) return null;
      let o = bt(e),
        s = ht(n),
        c = Ke(r);
      return (
        h(i),
        {
          ownerDocument: i,
          element: a,
          text: o,
          cacheKey: [t, n, +!!c.bold, +!!c.italic, o].join(`\0`),
          lineHeight: s,
          format: c,
        }
      );
    },
    x = ({ element: e, format: t, lineHeight: n }, r, i) => {
      ((e.style.width = r + `px`),
        (e.style.fontFamily = Rt),
        (e.style.fontSize = i + `px`),
        (e.style.fontStyle = t.italic ? `italic` : `normal`),
        (e.style.fontWeight = t.bold ? `700` : `400`),
        (e.style.lineHeight = n + `px`));
    },
    S = (e) => {
      let t = b(e);
      if (t == null) return null;
      let {
          ownerDocument: n,
          element: r,
          text: i,
          cacheKey: a,
          lineHeight: s,
        } = t,
        c = o.get(a);
      if (c != null && `lines` in c) return c;
      x(t, e.boxWidth, e.fontSize);
      let l = [];
      for (let e of i.split(`
`)) {
        let t = At(n, r, e);
        if (t == null) return null;
        l.push(...t);
      }
      let u = Ot(l, s);
      return (kt(o, a, u), u);
    },
    C = (e) => {
      let t = b(e);
      if (t == null) return null;
      let { element: n, text: r, cacheKey: i, lineHeight: a } = t,
        s = o.get(i);
      if (s != null) return s;
      x(t, e.boxWidth, e.fontSize);
      let c = 0;
      for (let e of r.split(`
`)) {
        if (e.length === 0) {
          c += 1;
          continue;
        }
        n.textContent = e;
        let t = n.getClientRects()[0]?.height;
        if (t == null) return null;
        let r = Math.round(t / a),
          i = Math.max(0.5, r / 64);
        if (
          !Number.isFinite(t) ||
          r < 1 ||
          i >= a / 2 ||
          Math.abs(t - r * a) > i
        )
          return null;
        c += r;
      }
      let l = { lineHeight: a, height: Math.max(1, c) * a };
      return (kt(o, i, l), l);
    },
    w = ({
      text: e,
      boxWidth: t,
      fontSize: n,
      measureText: r,
      format: i,
      padding: a,
    }) => {
      p();
      let o = dt(a) / 8,
        s = Math.max(Lt(t, o), o),
        c = vt(n),
        l = gt(c),
        d = _t(s, c),
        m =
          r == null
            ? S({ text: e, boxWidth: d, fontSize: 24, format: i })
            : null;
      if (m != null)
        return {
          lines: m.lines,
          lineHeight: m.lineHeight * l,
          height: m.height * l,
        };
      let h = u();
      f(h);
      let g = r ?? v(h, 24, i ?? {}),
        _ = ht(c);
      return Ot(
        bt(e)
          .split(
            `
`,
          )
          .flatMap((e) => Mt(e, r == null ? d : s, g)),
        _,
      );
    },
    T = (e) => {
      let t = w({ ...e, boxWidth: pt(e.boxWidth, e.padding) });
      return { ...t, boxHeight: mt(t.height, e.padding) };
    },
    E = (e) => {
      p();
      let t = /\u00ad|[^\S\t\n\r ]/u.test(e.text),
        n = gt(e.fontSize),
        r =
          e.measureText == null && !t
            ? C({
                ...e,
                boxWidth: _t(pt(e.boxWidth, e.padding), e.fontSize),
                fontSize: 24,
              })
            : null,
        i =
          r == null
            ? T(e)
            : { height: r.height * n, lineHeight: r.lineHeight * n };
      return {
        height: i.height,
        lineHeight: i.lineHeight,
        boxHeight: mt(i.height, e.padding),
      };
    },
    D = (e) => {
      p();
      let { minHeight: t, ...n } = e,
        r = Ge(e.style),
        i = { ...r, width: vt(r.width) },
        a = Ke(e.format),
        o = dt(e.padding),
        s = U(e.bounds),
        c = bt(e.text),
        l = Math.max(
          s.width,
          y({ text: c, fontSize: i.width, format: a, padding: o }),
        ),
        u = E({
          text: c,
          boxWidth: l,
          fontSize: i.width,
          format: a,
          padding: o,
        }),
        d =
          t == null || !Number.isFinite(t)
            ? void 0
            : Math.max(t, mt(u.lineHeight, o));
      return {
        ...n,
        text: c,
        style: i,
        format: a,
        ...(e.padding == null ? {} : { padding: o }),
        ...(d == null ? {} : { minHeight: d }),
        bounds: {
          x: s.x,
          y: s.y,
          width: l,
          height: Math.max(u.boxHeight, d ?? 0),
        },
      };
    };
  return {
    getOwnerDocument() {
      return (p(), u());
    },
    getTextLayout: w,
    getTextBoxLayout: T,
    getTextBoxMetrics: E,
    getTextMinimumWidth: y,
    normalizeTextObject: D,
    normalizeTextObjectsForCurrentFont: (e) => (
      p(),
      Ue(e.objects.map((e) => (e.kind === `text` ? D(e) : e)))
    ),
    loadTextFont: async (e) => {
      p();
      let t = u();
      if (t?.fonts == null || !e.objects.some((e) => e.kind === `text`)) return;
      let n = new Map();
      for (let t of e.objects) {
        if (t.kind !== `text`) continue;
        let e = xt(t.style.width, t.format);
        n.set(e, (n.get(e) ?? ``) + t.text);
      }
      try {
        await Promise.all([...n].map(([e, n]) => t.fonts.load(e, n)));
      } catch {
      } finally {
        m();
      }
    },
    invalidate() {
      l || m();
    },
    dispose() {
      l || ((l = !0), m(), d(), (i = null), (a = null), (n = null));
    },
  };
}
function lt() {
  return ((Ht ??= ct()), Ht);
}
function ut(e, t, n, r, i, a) {
  return lt().getTextBoxLayout({
    text: e,
    boxWidth: t,
    fontSize: n,
    measureText: r,
    format: i,
    padding: a,
  });
}
function dt(e) {
  return e != null && Number.isFinite(e) && e > 0 ? e : 8;
}
function ft(e, t = lt()) {
  return t.getTextMinimumWidth(e);
}
function pt(e, t) {
  let n = dt(t),
    r = n / 8;
  return Math.max(Lt(e, r) - n * 2, r);
}
function mt(e, t) {
  return Math.max(Lt(e, 0), 0) + dt(t) * 2;
}
function ht(e) {
  return vt(e) * zt;
}
function gt(e) {
  return vt(e) / 24;
}
function _t(e, t) {
  return Math.round((e / gt(t)) * 1e6) / 1e6;
}
function vt(e) {
  return Number.isFinite(e) && e > 0 ? e : 24;
}
function yt(e) {
  return 1 * dt(e);
}
function bt(e) {
  return e.replace(
    /\r\n?/g,
    `
`,
  );
}
function xt(e, t) {
  let n = Ke(t);
  return `${n.italic ? `italic` : `normal`} ${n.bold ? `700` : `400`} ${vt(e)}px ${Rt}`;
}
function St(e, t, n) {
  ((e.font = xt(t, n)),
    (e.direction = `ltr`),
    (e.fontKerning = `normal`),
    (e.fontStretch = `normal`),
    (e.letterSpacing = `0px`),
    (e.textRendering = `optimizeLegibility`),
    (e.wordSpacing = `0px`));
}
function Ct(e, t, n) {
  let r = e.measureText(`Mg`),
    i = vt(t),
    a = r.fontBoundingBoxAscent ?? r.actualBoundingBoxAscent ?? i * 0.8,
    o = r.fontBoundingBoxDescent ?? r.actualBoundingBoxDescent ?? i * 0.2;
  return (n - a - o) / 2 + a;
}
function wt(
  e,
  t,
  n,
  { horizontalOpticalOffset: r = 0, initialWidth: i = 240, padding: a } = {},
) {
  let o = dt(a),
    s = vt(n.width) + o * 2,
    c = Math.max(Lt(t.width, s), s),
    l = Math.max(Lt(t.height, 0), 0),
    u = Lt(r, 0),
    d = V(Lt(e.x, 0), 0, c),
    f = Math.max(d - o - u, 0),
    p = c - f,
    m = Math.min(Math.max(Lt(i, 240), s), Math.max(p, s)),
    h = mt(ht(n.width), o),
    g = Lt(e.y, 0) - o - ht(n.width) / 2;
  return {
    x: p >= s ? f : Math.max(c - m, 0),
    y: V(g, 0, Math.max(l - h, 0)),
    width: m,
    height: h,
  };
}
function Tt(e, t = lt()) {
  return t.normalizeTextObject(e);
}
function Et(e, t = lt()) {
  return t.normalizeTextObjectsForCurrentFont(e);
}
async function Dt(e, t = lt()) {
  await t.loadTextFont(e);
}
function Ot(e, t) {
  let n = e.length === 0 ? [``] : e;
  return { lines: n, lineHeight: t, height: Math.max(n.length * t, t) };
}
function kt(e, t, n) {
  if ((e.set(t, n), e.size > Bt)) {
    let t = e.keys().next().value;
    t != null && e.delete(t);
  }
}
function At(e, t, n) {
  if (n.length === 0) return [``];
  t.textContent = n;
  let r = t.firstChild;
  if (r == null || r.nodeType !== 3) return null;
  let i = [],
    a = 0,
    o = null,
    s = 0,
    c = null;
  try {
    c = e.createRange();
    for (let e of Pt(n)) {
      let t = s + e.length;
      (c.setStart(r, s), c.setEnd(r, t));
      let l = c.getClientRects().item(0);
      if (l == null || l.height <= 0) return null;
      if (o != null && Math.abs(l.top - o) > 0.5) {
        if ((i.push(n.slice(a, s).trimEnd()), /\s/.test(e))) {
          ((a = t), (o = null), (s = t));
          continue;
        }
        a = s;
      }
      ((o = l.top), (s = t));
    }
  } catch {
    return null;
  } finally {
    c?.detach();
  }
  return (i.push(n.slice(a).trimEnd()), i);
}
function jt(e, t) {
  let n = 0;
  for (let r of Pt(e))
    Ft(r) ||
      (/^\s+$/u.test(r)
        ? (n += t * 0.32)
        : /^[ilI.,'!|]$/u.test(r)
          ? (n += t * 0.28)
          : /^[MW@#%&]$/u.test(r)
            ? (n += t * 0.82)
            : /[^\u0020-\u007e]/u.test(r)
              ? (n += t)
              : (n += t * 0.56));
  return n;
}
function Mt(e, t, n) {
  let r = Pt(e);
  if (r.length === 0) return [``];
  let i = [],
    a = 0;
  for (; a < r.length; ) {
    let e = a,
      o = -1;
    for (
      let i = a + 1;
      i <= r.length && !(n(r.slice(a, i).join(``)) > t);
      i += 1
    ) {
      e = i;
      let t = r[i - 1];
      t != null && Nt(t) && (o = i);
    }
    e === a && (e = a + 1);
    let s = e < r.length && o > a ? o : e;
    for (i.push(r.slice(a, s).join(``).trimEnd()), a = s; a < r.length; ) {
      let e = r[a];
      if (e == null || !/\s/.test(e)) break;
      a += 1;
    }
  }
  return i;
}
function Nt(e) {
  return /\s/.test(e) || e === `-`;
}
function Pt(e) {
  return (
    (Ut ??= new Intl.Segmenter(void 0, { granularity: `grapheme` })),
    Array.from(Ut.segment(e), ({ segment: e }) => e)
  );
}
function Ft(e) {
  return /^[\p{Cc}\p{Cf}\p{Default_Ignorable_Code_Point}]+$/u.test(e);
}
function It() {
  return typeof document > `u` ? null : document;
}
function Lt(e, t) {
  return Number.isFinite(e) ? e : t;
}
var Rt, zt, Bt, Vt, Ht, Ut;
function Wt() {
  return (Wt = e(() => {
    (Ze(),
      He(),
      (Rt = `"OpenAI Sans", "OpenAI Sans Variable Scripts", sans-serif`),
      (zt = 1.25),
      (Bt = 128),
      (Vt = `data-sketch-text-layout-measurement`),
      (Ht = null),
      (Ut = null));
  }))();
}
function Gt(e = [], t = `sketch-object`) {
  let n = new Set(),
    r = 1,
    i = (e) => {
      for (let t of e) n.add(t);
    };
  return (
    i(e),
    {
      reserve: i,
      allocate() {
        let e;
        do ((e = `${t}-${r}`), (r += 1));
        while (n.has(e));
        return (n.add(e), e);
      },
    }
  );
}
function Kt(e, t) {
  if (e == null) return null;
  if (e.kind === `move`)
    return {
      object: rn(e.originalObject, {
        x: e.current.x - e.start.x,
        y: e.current.y - e.start.y,
      }),
      replaceObjectId: e.objectId,
      transformKind: e.hasPointerMove ? `move` : void 0,
    };
  if (e.kind === `resize`)
    return {
      object: e.hasPointerMove
        ? en(
            e.originalObject,
            e.handle,
            {
              ...e.current,
              x: e.current.x - e.pointerOffset.x,
              y: e.current.y - e.pointerOffset.y,
            },
            e.surfaceBounds,
            t,
          )
        : e.originalObject,
      replaceObjectId: e.objectId,
      transformKind: e.hasPointerMove ? `resize` : void 0,
    };
  if (e.tool === `pen`)
    return {
      object: {
        id: e.id,
        kind: `stroke`,
        points:
          e.points.length === 1 && e.strokePressure?.source === `speed`
            ? e.points.map((e) => ({ ...e, pressure: 1 }))
            : e.points,
        style: e.style,
      },
    };
  if (e.tool === `eraser`)
    return {
      object: {
        id: e.id,
        kind: `eraser`,
        points: e.points,
        width: e.style.width,
      },
    };
  if (e.surfaceBounds != null) {
    let t = U(e.surfaceBounds);
    if (e.style.width > t.width || e.style.width > t.height) return null;
  }
  let n = tt(e.surfaceBounds, e.style.width),
    r = yn(e.start, n);
  if (e.tool === `arrow`) {
    let t = yn(
        {
          ...e.current,
          x: e.current.x + (r.x - e.start.x),
          y: e.current.y + (r.y - e.start.y),
        },
        e.surfaceBounds,
      ),
      n = e.shiftKey ? hn(r, t, `arrow`, e.surfaceBounds) : t,
      i = qt(
        { id: e.id, kind: `arrow`, from: r, to: n, style: e.style },
        e.surfaceBounds,
      );
    return i == null ? null : { object: i };
  }
  let i = yn(e.current, n),
    a = e.shiftKey ? hn(r, i, e.tool, n) : i;
  return e.tool === `line`
    ? { object: { id: e.id, kind: e.tool, from: r, to: a, style: e.style } }
    : {
        object: {
          id: e.id,
          kind: e.tool,
          bounds: et({ kind: e.tool }, W(r, a)),
          style: e.style,
        },
      };
}
function qt(e, t) {
  if (t == null) return e;
  let n = U(t);
  if (e.style.width > n.width || e.style.width > n.height) return null;
  let r = fe(e);
  if (r == null) return e;
  let i = e;
  if (r.width > n.width || r.height > n.height) {
    ((i = { ...e, to: { ...e.from } }), (r = fe(i) ?? r));
    let t = 0,
      a = 1;
    for (let o = 0; o < 16; o += 1) {
      let o = (t + a) / 2,
        s = {
          ...e,
          to: { ...e.to, x: H(e.from.x, e.to.x, o), y: H(e.from.y, e.to.y, o) },
        },
        c = fe(s);
      c != null && c.width <= n.width && c.height <= n.height
        ? ((t = o), (i = s), (r = c))
        : (a = o);
    }
  }
  let a = {
    x: V(r.x, n.x, n.x + n.width - r.width) - r.x,
    y: V(r.y, n.y, n.y + n.height - r.height) - r.y,
  };
  return a.x === 0 && a.y === 0
    ? i
    : { ...i, from: vn(i.from, a), to: vn(i.to, a) };
}
function Jt(e) {
  return e?.kind === `move` ? e.snapGuides : [];
}
function Yt(e) {
  return {
    point: e.point,
    viewportScale: e.viewportScale,
    tolerance: e.tolerance,
    handleTolerance: e.handleTolerance,
    minimumSideHandleSpacing: e.minimumSideHandleSpacing,
    minimumCornerHandleSpacing: e.minimumCornerHandleSpacing,
  };
}
function Xt({ document: e, selectionId: t, hoverInput: n, hitTestText: r }) {
  let i = ye(e, n.point, n.tolerance, n.viewportScale);
  if (i != null) return { kind: `move`, object: i };
  let a = bn(e, t),
    o =
      a == null
        ? null
        : xe(a, n.point, n.handleTolerance ?? n.tolerance * 0.75, {
            minimumSideHandleSpacing: n.minimumSideHandleSpacing ?? 0,
            minimumCornerHandleSpacing: n.minimumCornerHandleSpacing,
          });
  if (a != null && o != null) {
    let e = An(a, o);
    return {
      kind: `resize`,
      object: a,
      handle: o,
      pointerOffset:
        e == null ? { x: 0, y: 0 } : { x: n.point.x - e.x, y: n.point.y - e.y },
    };
  }
  if (a != null && Se(a, n.point, n.viewportScale, n.tolerance))
    return { kind: `move`, object: a };
  let s = be(e, n.point, n.tolerance, n.viewportScale, r);
  return s == null ? { kind: `clear` } : { kind: `move`, object: s };
}
function Zt({
  activeGesture: e,
  activeTool: t,
  document: n,
  hoverInput: r,
  selectionId: i,
  hitTestText: a,
}) {
  if (e?.kind === `move`) return `grabbing`;
  if (e?.kind === `resize`)
    return Qt(
      $t(e.originalObject, e.handle, {
        x: e.current.x - e.pointerOffset.x,
        y: e.current.y - e.pointerOffset.y,
      }),
    );
  if (e?.kind === `draw`) return e.tool === `eraser` ? `cell` : `crosshair`;
  if (t === `comment`)
    return r != null && ye(n, r.point, 0, r.viewportScale) != null
      ? `default`
      : `crosshair`;
  if (t !== `select`)
    return t === `text` ? `text` : t === `eraser` ? `cell` : `crosshair`;
  if (r == null) return `default`;
  let o = Xt({ document: n, selectionId: i, hoverInput: r, hitTestText: a });
  return o.kind === `resize`
    ? Qt(o.handle)
    : o.kind === `move`
      ? `grab`
      : `default`;
}
function Qt(e) {
  switch (e) {
    case `n`:
    case `s`:
      return `ns-resize`;
    case `e`:
    case `w`:
      return `ew-resize`;
    case `ne`:
    case `sw`:
      return `nesw-resize`;
    case `nw`:
    case `se`:
      return `nwse-resize`;
    case `start`:
    case `end`:
      return `crosshair`;
  }
}
function $t(e, t, n) {
  let r = he(e);
  if (
    r == null ||
    e.kind === `eraser` ||
    e.kind === `comment` ||
    t === `start` ||
    t === `end`
  )
    return t;
  let i = e.kind === `text` ? nn(r, t, n) : $e(e, t, n);
  if (i == null) return t;
  let a = i.width < 0,
    o = i.height < 0,
    s = t.includes(`n`) !== o,
    c = t.includes(`w`) !== a;
  return t.length === 2
    ? s
      ? c
        ? `nw`
        : `ne`
      : c
        ? `sw`
        : `se`
    : t === `n` || t === `s`
      ? s
        ? `n`
        : `s`
      : c
        ? `w`
        : `e`;
}
function en(e, t, n, r, i) {
  if (e.kind === `eraser` || e.kind === `comment`) return e;
  if (e.kind !== `text`) return Qe(e, t, n, r);
  if (t === `start` || t === `end`) return e;
  if (r == null) return xn(e, t, n, i);
  let a = U(r),
    o = ne(a, e.bounds),
    s = t === `e` || t === `w` ? { ...n, x: V(n.x, a.x, a.x + a.width) } : n,
    c = xn(e, t, s, i);
  if (jn(c, o)) return c;
  let l = An(e, t);
  return l == null || !jn(e, o) ? un(c, a, i) : tn(e, t, l, s, o, i);
}
function tn(e, t, n, r, i, a) {
  let o = n,
    s = e,
    c = $t(e, t, r);
  if (c !== t) {
    let n = null;
    if (t === `e` || t === `w`)
      n = { ...r, x: c === `w` ? i.x : i.x + i.width };
    else if (t.length === 2) {
      let i = U(e.bounds),
        o = Cn(e, t, a),
        s = t.includes(`w`) ? i.x + i.width : i.x;
      n = { ...r, x: s + (c.includes(`w`) ? -1 : 1) * o };
    }
    if (n != null) {
      let r = xn(e, t, n, a);
      jn(r, i) && ((o = n), (s = r));
    }
  }
  let l = 0,
    u = 1;
  for (let n = 0; n < 20; n += 1) {
    let n = (l + u) / 2,
      c = xn(e, t, Mn(o, r, n), a);
    jn(c, i) ? ((s = c), (l = n)) : (u = n);
  }
  return s;
}
function nn(e, t, n) {
  let r = e.x,
    i = e.y,
    a = e.x + e.width,
    o = e.y + e.height;
  return (
    t.includes(`w`) && (r = n.x),
    t.includes(`e`) && (a = n.x),
    t.includes(`n`) && (i = n.y),
    t.includes(`s`) && (o = n.y),
    { x: r, y: i, width: a - r, height: o - i }
  );
}
function rn(e, t) {
  switch (e.kind) {
    case `stroke`:
    case `eraser`:
      return { ...e, points: e.points.map((e) => vn(e, t)) };
    case `line`:
    case `arrow`:
      return { ...e, from: vn(e.from, t), to: vn(e.to, t) };
    case `ink`:
    case `rectangle`:
    case `ellipse`:
    case `triangle`:
    case `diamond`:
    case `star`:
    case `heart`:
    case `text`:
    case `comment`:
      return {
        ...e,
        bounds: { ...e.bounds, x: e.bounds.x + t.x, y: e.bounds.y + t.y },
      };
  }
}
function an(e, t) {
  switch (e.kind) {
    case `stroke`:
      return { ...e, id: t, points: e.points.map((e) => ({ ...e })) };
    case `line`:
    case `arrow`:
      return { ...e, id: t, from: { ...e.from }, to: { ...e.to } };
    case `ink`:
    case `rectangle`:
    case `ellipse`:
    case `triangle`:
    case `diamond`:
    case `star`:
    case `heart`:
    case `text`:
    case `comment`:
      return { ...e, id: t, bounds: { ...e.bounds } };
  }
}
function on(e, t, n) {
  let r = fe(e);
  if (r == null || n == null) return t;
  let i = U(r),
    a = U(n);
  return {
    x: On(i.x, i.width, a.x, a.width, t.x),
    y: On(i.y, i.height, a.y, a.height, t.y),
  };
}
function sn(e, t, n, r) {
  if (n == null) return t;
  let i =
    e.kind === `comment` && r != null
      ? ue(e.bounds, r)
      : e.kind === `stroke` || (gn(e) && e.kind !== `rectangle`)
        ? he(e)
        : fe(e);
  if (i == null) return t;
  let a = U(i),
    o = U(n);
  return {
    x: kn(t.x, a.x, a.width, o.x, o.width),
    y: kn(t.y, a.y, a.height, o.y, o.height),
  };
}
function cn(e) {
  return { ...Ge(e), width: vt(e.width) };
}
function ln(e, t, n) {
  return un(Dn(e, n), t, n);
}
function un(e, t, n) {
  if (t == null) return e;
  let r = U(t),
    i = Math.min(
      ft(
        {
          text: e.text,
          fontSize: e.style.width,
          format: e.format,
          padding: e.padding,
        },
        En(n),
      ),
      r.width,
    ),
    a = r.x + r.width,
    o = r.y + r.height,
    s = V(e.bounds.x, r.x, a - i),
    c = V(e.bounds.width, i, a - s),
    l = ht(e.style.width),
    u = Math.min(mt(l, e.padding), r.height),
    d = V(e.bounds.y, r.y, o - u),
    f = Math.max(o - d, 0),
    p = e.minHeight == null ? void 0 : Math.min(e.minHeight, f),
    m = Dn(
      { ...e, minHeight: p, bounds: { ...e.bounds, x: s, y: d, width: c } },
      n,
    ),
    h = Math.min(m.bounds.height, f);
  return s === m.bounds.x &&
    d === m.bounds.y &&
    c === m.bounds.width &&
    h === m.bounds.height
    ? m
    : { ...m, bounds: { ...m.bounds, x: s, y: d, width: c, height: h } };
}
function dn(e, t, n) {
  if (
    n == null ||
    e.kind === `text` ||
    e.kind === `comment` ||
    e.kind === `ink` ||
    e.kind === `eraser` ||
    t.width <= e.style.width
  )
    return t;
  let r = U(n),
    i = (n) => {
      let i = he({ ...e, style: { ...t, width: n } });
      return i == null || oe(r, i);
    };
  if (i(t.width)) return t;
  if (!i(e.style.width)) return { ...t, width: e.style.width };
  let a = e.style.width,
    o = t.width;
  for (let e = 0; e < 16; e += 1) {
    let e = (a + o) / 2;
    i(e) ? (a = e) : (o = e);
  }
  return { ...t, width: a };
}
function fn(e, t, n, r) {
  let i = cn(t);
  if (n == null) return i;
  let a = U(n),
    o = Math.max(a.y + a.height - e.bounds.y, 0),
    s = En(r),
    c = (t) => {
      let n = {
          text: e.text,
          boxWidth: e.bounds.width,
          fontSize: t,
          format: e.format,
          padding: e.padding,
        },
        r = s.getTextBoxMetrics?.(n) ?? s.getTextBoxLayout(n),
        i = e.minHeight == null ? 0 : Math.min(e.minHeight, o);
      return Math.max(r.boxHeight, i) <= o;
    };
  if (c(i.width)) return i;
  let l = Math.min(8, vt(e.style.width), i.width);
  if (!c(l)) return { ...i, width: l };
  let u = l,
    d = i.width;
  for (let e = 0; e < 16; e += 1) {
    let e = (u + d) / 2;
    c(e) ? (u = e) : (d = e);
  }
  return { ...i, width: u };
}
function pn(e) {
  return e === `line` || e === `arrow` || _n(e);
}
function mn(e, t = Fn) {
  return e.kind === `line` || e.kind === `arrow`
    ? X(e.from, e.to) >= t
    : !gn(e) || (e.bounds.width >= t && e.bounds.height >= t);
}
function hn(e, t, n, r = null) {
  let i = t.x - e.x,
    a = t.y - e.y,
    o = r == null ? null : U(r);
  if (_n(n)) {
    let t = Math.sign(i || 1),
      n = Math.sign(a || 1),
      r = Math.max(Math.abs(i), Math.abs(a));
    return (
      o != null &&
        (r = Math.min(
          r,
          Nn(e.x, t, o.x, o.x + o.width),
          Nn(e.y, n, o.y, o.y + o.height),
        )),
      { x: e.x + t * r, y: e.y + n * r }
    );
  }
  let s = Math.round(Math.atan2(a, i) / (Math.PI / 4)) * (Math.PI / 4),
    c = Math.cos(s),
    l = Math.sin(s),
    u = Math.hypot(i, a);
  return (
    o != null && (u = Math.min(u, Pn(e, c, l, o))),
    { x: e.x + c * u, y: e.y + l * u }
  );
}
function gn(e) {
  return _n(e.kind);
}
function _n(e) {
  return (
    e === `rectangle` ||
    e === `ellipse` ||
    e === `triangle` ||
    e === `diamond` ||
    e === `star` ||
    e === `heart`
  );
}
function vn(e, t) {
  return { ...e, x: e.x + t.x, y: e.y + t.y };
}
function yn(e, t) {
  return Y(e, t == null ? null : U(t));
}
function bn(e, t) {
  return t == null
    ? null
    : (e.objects.find((e) => e.id === t && e.kind !== `eraser`) ?? null);
}
function xn(e, t, n, r) {
  if (t === `e` || t === `w`) return Sn(e, t, n, r);
  let i = U(e.bounds),
    a = dt(e.padding),
    o = vt(e.style.width),
    s = vt(o * wn(i, t, n, a, yt(e.padding) / o)),
    c = s / o,
    l = Math.max(
      ft({ text: e.text, fontSize: s, format: e.format, padding: a }, En(r)),
      pt(i.width, a) * c + a * 2,
    ),
    u =
      e.minHeight == null
        ? void 0
        : mt(Math.max(e.minHeight - a * 2, 0) * c, a),
    d = Dn(
      {
        ...e,
        style: { ...e.style, width: s },
        ...(u == null ? {} : { minHeight: u }),
        bounds: { ...i, width: l },
      },
      r,
    ),
    f = i.x + i.width,
    p = i.y + i.height,
    m = i.x + i.width / 2,
    h = i.y + i.height / 2,
    g = $t(e, t, n),
    _ = t.includes(`w`) ? f : i.x,
    v = t.includes(`n`) ? p : i.y,
    y =
      t.includes(`w`) || t.includes(`e`)
        ? _ - (g.includes(`w`) ? d.bounds.width : 0)
        : m - d.bounds.width / 2,
    b =
      t.includes(`n`) || t.includes(`s`)
        ? v - (g.includes(`n`) ? d.bounds.height : 0)
        : h - d.bounds.height / 2;
  return { ...d, bounds: { ...d.bounds, x: y, y: b } };
}
function Sn(e, t, n, r) {
  let i = U(e.bounds),
    a = Cn(e, t, r),
    o = t === `w` ? i.x + i.width : i.x,
    s = Math.max(Math.abs(n.x - o), a),
    c = $t(e, t, n);
  return Dn({ ...e, bounds: { ...i, x: c === `w` ? o - s : o, width: s } }, r);
}
function Cn(e, t, n) {
  let r = U(e.bounds),
    i = dt(e.padding),
    a = vt(e.style.width),
    o = t === `e` || t === `w`,
    s = o ? a : yt(i),
    c = ft({ text: e.text, fontSize: s, format: e.format, padding: i }, En(n));
  if (o) return c;
  let l = s / a;
  return Math.max(c, pt(r.width, i) * l + i * 2);
}
function wn(e, t, n, r, i) {
  let a = e.x + e.width,
    o = pt(e.width, r);
  return (
    (t.includes(`w`)
      ? Tn(a - n.x, o, r, i)
      : t.includes(`e`)
        ? Tn(n.x - e.x, o, r, i)
        : null) ??
    Tn(
      t.includes(`n`) ? e.y + e.height - n.y : n.y - e.y,
      pt(e.height, r),
      r,
      i,
    )
  );
}
function Tn(e, t, n, r) {
  return Math.max(r, pt(Math.abs(e), n) / t);
}
function En(e) {
  return e ?? In;
}
function Dn(e, t) {
  return Tt(e, En(t));
}
function On(e, t, n, r, i) {
  let a = n + r,
    o = e + t,
    s = (t) => e + t >= n && o + t <= a;
  return s(i) ? i : s(-i) ? -i : 0;
}
function kn(e, t, n, r, i) {
  let a = t + n,
    o = r + i;
  return V(
    e,
    n <= i ? Math.min(r - t, 0) : o - a,
    n <= i ? Math.max(o - a, 0) : r - t,
  );
}
function An(e, t) {
  return ge(e).find((e) => e.handle === t)?.point ?? null;
}
function jn(e, t) {
  let n = fe(e);
  return n == null || oe(t, n);
}
function Mn(e, t, n) {
  return { x: H(e.x, t.x, n), y: H(e.y, t.y, n) };
}
function Nn(e, t, n, r) {
  return Math.max(t >= 0 ? r - e : e - n, 0);
}
function Pn(e, t, n, r) {
  let i = [];
  return (
    Math.abs(t) > 2 ** -52 &&
      i.push(Nn(e.x, t, r.x, r.x + r.width) / Math.abs(t)),
    Math.abs(n) > 2 ** -52 &&
      i.push(Nn(e.y, n, r.y, r.y + r.height) / Math.abs(n)),
    i.length === 0 ? 0 : Math.min(...i)
  );
}
var Fn, In;
function Ln() {
  return (Ln = e(() => {
    (Ze(), st(), He(), Wt(), (Fn = 2), (In = ct({ ownerDocument: null })));
  }))();
}
function Rn(
  e,
  t,
  { excludeIds: n, replacement: r, textLayoutResources: i } = {},
) {
  let a = t.objects.flatMap((e) =>
    e.id === r?.objectId ? [r.object] : n?.has(e.id) ? [] : [e],
  );
  for (let t of a)
    t.kind !== `text` &&
      t.kind !== `comment` &&
      zn(e, t, { textLayoutResources: i });
  for (let t of a) t.kind === `text` && zn(e, t, { textLayoutResources: i });
  let o = new Map(We(t).map((e, t) => [e.id, t + 1]));
  for (let t of a)
    t.kind === `comment` && zn(e, t, { commentNumber: o.get(t.id) });
}
function zn(e, t, { textLayoutResources: n, commentNumber: r = 1 } = {}) {
  e.save();
  try {
    if (((e.lineCap = `round`), (e.lineJoin = `round`), t.kind === `eraser`))
      return;
    if (t.kind === `comment`) {
      Gn(e, t, r);
      return;
    }
    if (t.kind !== `ink` && t.kind !== `text` && t.style.width <= 0) return;
    if (
      ((e.strokeStyle = t.style.color),
      (e.fillStyle = t.style.color),
      (e.lineWidth = t.style.width),
      t.kind !== `ink` &&
        t.kind !== `text` &&
        `bounds` in t &&
        t.bounds.width === 0 &&
        t.bounds.height === 0)
    ) {
      (e.beginPath(),
        e.arc(t.bounds.x, t.bounds.y, t.style.width / 2, 0, Math.PI * 2),
        e.fill());
      return;
    }
    switch (t.kind) {
      case `ink`:
        Vn(e, t);
        break;
      case `stroke`: {
        let n = h(t.points, t.style.width);
        if (n.some((e) => e.pressure != null))
          for (let r of Z(n)) Jn(e, r, t.style.width);
        else qn(e, n, t.style.width);
        break;
      }
      case `line`:
        Qn(e, t.from, t.to);
        break;
      case `arrow`:
        (tr(e, t), er(e, t));
        break;
      case `rectangle`: {
        let n = U(t.bounds);
        e.strokeRect(n.x, n.y, n.width, n.height);
        break;
      }
      case `ellipse`: {
        let n = U(t.bounds);
        (e.beginPath(),
          e.ellipse(
            n.x + n.width / 2,
            n.y + n.height / 2,
            n.width / 2,
            n.height / 2,
            0,
            0,
            Math.PI * 2,
          ),
          e.stroke());
        break;
      }
      case `triangle`:
      case `diamond`:
      case `star`:
      case `heart`:
        $n(e, G(t.kind, t.bounds, t));
        break;
      case `text`:
        Kn(e, t, n);
    }
  } finally {
    e.restore();
  }
}
function Bn(e, t) {
  if (t.width <= 0) return;
  let n = [];
  for (let e = 0; e < t.points.length; e += 1) {
    let r = _(t.points, e, t.width);
    r != null && n.push(r);
  }
  e.save();
  try {
    ((e.globalCompositeOperation = `destination-out`),
      (e.strokeStyle = `#000000`),
      (e.fillStyle = `#000000`),
      (e.lineWidth = t.width),
      (e.lineCap = `round`),
      (e.lineJoin = `round`),
      qn(e, n, t.width));
  } finally {
    e.restore();
  }
}
function Vn(e, { coverage: t, bounds: n }) {
  if (n.width === 0 || n.height === 0) return;
  e.transform(n.width / t.width, 0, 0, n.height / t.height, n.x, n.y);
  let r = mr.get(t);
  (r == null &&
    typeof Path2D < `u` &&
    ((r = new Path2D()), Hn(r, t), mr.set(t, r)),
    r == null
      ? (e.beginPath(), Hn(e, t), e.fill(`nonzero`))
      : e.fill(r, `nonzero`));
}
function Hn(e, t) {
  for (let n of t.parts) {
    let { x: t, y: r, width: i, height: a } = n.bounds;
    if (n.kind === `ellipse`) {
      (e.moveTo(t + i, r + a / 2),
        e.ellipse(t + i / 2, r + a / 2, i / 2, a / 2, 0, 0, Math.PI * 2),
        e.closePath());
      continue;
    }
    for (let o of n.contours) {
      let n = o[0];
      if (n != null) {
        e.moveTo(t + n.point.x * i, r + n.point.y * a);
        for (let n = 0; n < o.length; n += 1) {
          let s = o[n],
            c = o[(n + 1) % o.length];
          s != null &&
            c != null &&
            (s.handleOut == null && c.handleIn == null
              ? e.lineTo(t + c.point.x * i, r + c.point.y * a)
              : e.bezierCurveTo(
                  t + (s.point.x + (s.handleOut?.x ?? 0)) * i,
                  r + (s.point.y + (s.handleOut?.y ?? 0)) * a,
                  t + (c.point.x + (c.handleIn?.x ?? 0)) * i,
                  r + (c.point.y + (c.handleIn?.y ?? 0)) * a,
                  t + c.point.x * i,
                  r + c.point.y * a,
                ));
        }
        e.closePath();
      }
    }
  }
}
function Un(e, t, { lineWidth: n = or } = {}) {
  if (t.length === 0) return;
  let r = n / Math.max(or, 2 ** -52);
  (e.save(),
    (e.globalCompositeOperation = `source-over`),
    (e.strokeStyle = ir),
    (e.lineWidth = n),
    (e.lineDashOffset = 0),
    (e.lineJoin = `miter`),
    (e.globalAlpha = sr),
    (e.lineCap = `round`),
    e.setLineDash([lr * r, ur * r]));
  for (let n of t) n.kind === `alignment` && nr(e, n, dr * r);
  ((e.globalAlpha = cr), (e.lineCap = `butt`), e.setLineDash([]));
  for (let n of t) n.kind === `equal-gap` && rr(e, n, r);
  e.restore();
}
function Wn(
  e,
  t,
  {
    handleSize: n = 10,
    lineWidth: r = 1.5,
    minimumSideHandleSpacing: i = 0,
    minimumCornerHandleSpacing: a = 0,
  } = {},
) {
  let o = he(t);
  if (o != null) {
    if (
      (e.save(),
      (e.strokeStyle = ar),
      (e.fillStyle = `#ffffff`),
      (e.lineWidth = r),
      e.setLineDash([6 * r, 4 * r]),
      t.kind === `comment`)
    ) {
      let n = le(t);
      (e.beginPath(),
        e.ellipse(n.x, n.y, o.width / 2, o.height / 2, 0, 0, Math.PI * 2),
        e.stroke());
    } else
      t.kind === `line` || t.kind === `arrow`
        ? Qn(e, t.from, t.to)
        : e.strokeRect(o.x, o.y, o.width, o.height);
    e.setLineDash([]);
    for (let { point: r } of ge(t, {
      minimumSideHandleSpacing: i,
      minimumCornerHandleSpacing: a,
    }))
      (e.beginPath(),
        e.rect(r.x - n / 2, r.y - n / 2, n, n),
        e.fill(),
        e.stroke());
    e.restore();
  }
}
function Gn(e, t, n) {
  let r = U(t.bounds),
    i = Math.min(r.width, r.height);
  if (i <= 0) return;
  let a = le(t),
    o = i / 12;
  ((e.globalCompositeOperation = `source-over`),
    (e.fillStyle = `#111827`),
    (e.strokeStyle = `#ffffff`),
    (e.lineWidth = o),
    e.beginPath(),
    e.ellipse(
      a.x,
      a.y,
      (r.width - o) / 2,
      (r.height - o) / 2,
      0,
      0,
      Math.PI * 2,
    ),
    e.fill(),
    e.stroke(),
    (e.fillStyle = `#ffffff`),
    (e.font = `600 ${i / 2}px sans-serif`),
    (e.textAlign = `center`),
    (e.textBaseline = `middle`),
    e.fillText(String(n), a.x, a.y, r.width - o * 3));
}
function Kn(e, t, n) {
  if (t.text.length === 0) return;
  let r = U(t.bounds),
    i = vt(t.style.width),
    a = dt(t.padding),
    o = Ke(t.format);
  (e.beginPath(), e.rect(r.x, r.y, r.width, r.height), e.clip());
  let s = gt(i);
  (e.transform(s, 0, 0, s, r.x + a, r.y + a),
    St(e, 24, o),
    (e.textAlign = `left`),
    (e.textBaseline = `alphabetic`));
  let c =
      n?.getTextBoxLayout({
        text: t.text,
        boxWidth: r.width,
        fontSize: i,
        format: o,
        padding: a,
      }) ?? ut(t.text, r.width, i, void 0, o, a),
    l = c.lineHeight / s,
    u = Ct(e, 24, l);
  c.lines.forEach((t, n) => {
    let r = u + n * l;
    if ((e.fillText(t, 0, r), o.underline && t.length > 0)) {
      ((e.lineWidth = 24 / 16), e.beginPath());
      let n = r + 24 * 0.1;
      (e.moveTo(0, n), e.lineTo(e.measureText(t).width, n), e.stroke());
    }
  });
}
function qn(e, t, n) {
  if (t.length !== 0)
    for (let r of Z(t)) {
      let t = r[0];
      if (t != null) {
        if (r.length === 1) {
          (e.beginPath(), e.arc(t.x, t.y, n / 2, 0, Math.PI * 2), e.fill());
          continue;
        }
        (e.beginPath(), e.moveTo(t.x, t.y));
        for (let t = 1; t < r.length; t += 1) {
          let n = r[t];
          n != null && e.lineTo(n.x, n.y);
        }
        e.stroke();
      }
    }
}
function Jn(e, t, n) {
  if (t.length === 0) return;
  let r = t[0];
  if (r != null) {
    if (t.length === 1) {
      Zn(e, r, n);
      return;
    }
    e.beginPath();
    for (let r = 1; r < t.length; r += 1) {
      let i = t[r - 1],
        a = t[r];
      i != null && a != null && Yn(e, i, a, n);
    }
    (e.fill(), e.beginPath());
    for (let r of t) Xn(e, r, n);
    e.fill();
  }
}
function Yn(e, t, n, r) {
  let i = n.x - t.x,
    a = n.y - t.y,
    o = Math.hypot(i, a);
  if (o < 1e-4) return;
  let s = -a / o,
    c = i / o,
    l = te(t, r) / 2,
    u = te(n, r) / 2;
  (e.moveTo(t.x + s * l, t.y + c * l),
    e.lineTo(n.x + s * u, n.y + c * u),
    e.lineTo(n.x - s * u, n.y - c * u),
    e.lineTo(t.x - s * l, t.y - c * l),
    e.closePath());
}
function Xn(e, t, n) {
  let r = te(t, n) / 2;
  (e.moveTo(t.x + r, t.y), e.arc(t.x, t.y, r, 0, Math.PI * 2));
}
function Zn(e, t, n) {
  let r = te(t, n) / 2;
  (e.beginPath(), e.arc(t.x, t.y, r, 0, Math.PI * 2), e.fill());
}
function Qn(e, t, n) {
  (e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(n.x, n.y), e.stroke());
}
function $n(e, t) {
  let n = t[0];
  if (n != null) {
    (e.beginPath(), e.moveTo(n.x, n.y));
    for (let n = 1; n < t.length; n += 1) {
      let r = t[n];
      r != null && e.lineTo(r.x, r.y);
    }
    (e.closePath(), e.stroke());
  }
}
function er(e, t) {
  let { left: n, right: r } = ce(t);
  (e.beginPath(),
    e.moveTo(t.to.x, t.to.y),
    e.lineTo(n.x, n.y),
    e.lineTo(r.x, r.y),
    e.closePath(),
    e.fill());
}
function tr(e, t) {
  Qn(e, t.from, Q(t));
}
function nr(e, t, n) {
  (e.beginPath(),
    t.axis === `x`
      ? (e.moveTo(t.coordinate, t.start - n), e.lineTo(t.coordinate, t.end + n))
      : (e.moveTo(t.start - n, t.coordinate),
        e.lineTo(t.end + n, t.coordinate)),
    e.stroke());
}
function rr(e, t, n) {
  let r = fr * n,
    i = pr * n,
    a = new Set(),
    o = (n) => {
      (e.beginPath(),
        t.axis === `x`
          ? (e.moveTo(n, t.coordinate - r), e.lineTo(n, t.coordinate + r))
          : (e.moveTo(t.coordinate - r, n), e.lineTo(t.coordinate + r, n)),
        e.stroke());
    },
    s = (n, r) => {
      (a.add(n),
        a.add(r),
        Math.abs(r - n) >= i &&
          (e.beginPath(),
          t.axis === `x`
            ? (e.moveTo(n, t.coordinate), e.lineTo(r, t.coordinate))
            : (e.moveTo(t.coordinate, n), e.lineTo(t.coordinate, r)),
          e.stroke()));
    };
  (s(t.firstStart, t.firstEnd), s(t.secondStart, t.secondEnd));
  for (let e of a) o(e);
}
var ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr;
function hr() {
  return (hr = e(() => {
    (Ze(),
      He(),
      w(),
      Wt(),
      (ir = `#2563eb`),
      (ar = `#2563eb`),
      (or = 1.25),
      (sr = 0.72),
      (cr = 0.92),
      (lr = 6),
      (ur = 5),
      (dr = 6),
      (fr = 4),
      (pr = 4),
      (mr = new WeakMap()));
  }))();
}
function gr(e, t) {
  let n = e.points.at(-1) ?? null,
    r =
      t == null ||
      t.stroke.id !== e.id ||
      t.stroke.style.color !== e.style.color ||
      t.stroke.style.width !== e.style.width ||
      t.pointCount > e.points.length;
  if (!r && t.pointCount === e.points.length && xr(t.lastPoint, n)) return t;
  let i = e.points.some((e) => e.pressure != null),
    a = r || t.hasPressure !== i,
    o = Math.max(0, e.points.length - 3),
    s = [];
  for (let t = o; t < e.points.length; t += 1)
    s.push(...g(e.points, t, e.style.width));
  let c = null;
  if (typeof Path2D < `u`) {
    c = a ? [] : [...(t.subpaths ?? [])];
    let n = a ? 0 : Math.max(0, t.pointCount - 3),
      r = c.at(-1);
    r != null && n < o && (c[c.length - 1] = br(r));
    for (let t = n; t < o; t += 1)
      for (let n of g(e.points, t, e.style.width)) yr(c, n, e.style.width, i);
  }
  return {
    stroke: { ...e, style: { ...e.style } },
    pointCount: e.points.length,
    lastPoint: n == null ? null : { ...n },
    tailPoints: s,
    hasPressure: i,
    subpaths: c,
  };
}
function _r(e, t, n) {
  let r = n?.sourceCanvas;
  if (r == null) {
    ((r = e.canvas.ownerDocument.createElement(`canvas`)),
      (r.width = e.canvas.width),
      (r.height = e.canvas.height));
    let t = r.getContext(`2d`);
    if (t == null) return null;
    t.drawImage(e.canvas, 0, 0);
  }
  return (Bn(e, t), { id: t.id, pointCount: t.points.length, sourceCanvas: r });
}
function vr(e, t) {
  if (t.stroke.style.width <= 0) return;
  if (t.subpaths == null) {
    zn(e, t.stroke);
    return;
  }
  let n = [...t.subpaths],
    r = n.at(-1);
  r != null && t.tailPoints[0]?.breakBefore !== !0 && (n[n.length - 1] = br(r));
  for (let e of t.tailPoints) yr(n, e, t.stroke.style.width, t.hasPressure);
  e.save();
  try {
    ((e.strokeStyle = t.stroke.style.color),
      (e.fillStyle = t.stroke.style.color),
      (e.lineWidth = t.stroke.style.width),
      (e.lineCap = `round`),
      (e.lineJoin = `round`));
    for (let r of n)
      r.pointCount === 1
        ? zn(e, { ...t.stroke, points: [r.last] })
        : r.dots == null
          ? e.stroke(r.path)
          : (e.fill(r.path), e.fill(r.dots));
  } finally {
    e.restore();
  }
}
function yr(e, t, n, r) {
  let i = e.at(-1);
  ((i == null || t.breakBefore === !0) &&
    ((i = {
      path: new Path2D(),
      dots: r ? new Path2D() : null,
      last: t,
      pointCount: 0,
    }),
    e.push(i)),
    i.dots == null
      ? i.pointCount === 0
        ? i.path.moveTo(t.x, t.y)
        : i.path.lineTo(t.x, t.y)
      : (i.pointCount > 0 && Yn(i.path, i.last, t, n), Xn(i.dots, t, n)),
    (i.last = t),
    (i.pointCount += 1));
}
function br(e) {
  return {
    ...e,
    path: new Path2D(e.path),
    dots: e.dots == null ? null : new Path2D(e.dots),
  };
}
function xr(e, t) {
  return (
    e === t ||
    (e != null &&
      t != null &&
      e.x === t.x &&
      e.y === t.y &&
      e.pressure === t.pressure &&
      e.breakBefore === t.breakBefore)
  );
}
function Sr() {
  return (Sr = e(() => {
    (hr(), w());
  }))();
}
function Cr(e, t, n) {
  if (
    !Number.isFinite(e.width) ||
    !Number.isFinite(e.height) ||
    !Number.isFinite(t.width) ||
    !Number.isFinite(t.height) ||
    e.width <= 0 ||
    e.height <= 0 ||
    t.width <= 0 ||
    t.height <= 0
  )
    return null;
  let r = Math.min(e.width / t.width, e.height / t.height),
    i = n ?? {
      scale: r,
      offsetX: (e.width - t.width * r) / 2,
      offsetY: (e.height - t.height * r) / 2,
    };
  return !Number.isFinite(i.scale) ||
    i.scale <= 0 ||
    !Number.isFinite(i.offsetX) ||
    !Number.isFinite(i.offsetY) ||
    (i.fitScale != null && (!Number.isFinite(i.fitScale) || i.fitScale <= 0))
    ? null
    : {
        ...i,
        fitScale: i.fitScale ?? r,
        left: e.left,
        top: e.top,
        width: e.width,
        height: e.height,
        surfaceWidth: t.width,
        surfaceHeight: t.height,
      };
}
function wr(e, t, n) {
  return {
    x: (e - n.left - n.offsetX) / n.scale,
    y: (t - n.top - n.offsetY) / n.scale,
  };
}
function Tr(e) {
  let t = (0, Er.useMemo)(() => c(e), [e]);
  return (0, Er.useSyncExternalStore)(e.subscribe, t, t);
}
var Er;
function Dr() {
  return (Dr = e(() => {
    ((Er = a()), m());
  }))();
}
var Or, kr, Ar, jr, Mr, Nr, Pr, Fr, Ir, Lr, Rr, zr, Br, Vr, Hr, Ur, Wr, Gr;
function Kr() {
  return (Kr = e(() => {
    ((Or = `_Surface_1gipt_1`),
      (kr = `_CommentMode_1gipt_9`),
      (Ar = `_CommittedCanvas_1gipt_17`),
      (jr = `_LiveStrokeCanvas_1gipt_30`),
      (Mr = `_TextLayer_1gipt_38`),
      (Nr = `_TextBox_1gipt_45`),
      (Pr = `_ReadOnlyTextArea_1gipt_51`),
      (Fr = `_OverlayCanvas_1gipt_61`),
      (Ir = `_BrushCursor_1gipt_70`),
      (Lr = `_CommentTarget_1gipt_84`),
      (Rr = `_CommentDot_1gipt_101`),
      (zr = `_PendingComment_1gipt_124`),
      (Br = `_TextEditorBox_1gipt_128`),
      (Vr = `_TextEditor_1gipt_128`),
      (Hr = `_TextEditorInteractive_1gipt_144`),
      (Ur = `_TextEditorPassive_1gipt_148`),
      (Wr = `_ScreenReaderOnly_1gipt_152`),
      (Gr = {
        Surface: Or,
        CommentMode: kr,
        CommittedCanvas: Ar,
        LiveStrokeCanvas: jr,
        TextLayer: Mr,
        TextBox: Nr,
        ReadOnlyTextArea: Pr,
        OverlayCanvas: Fr,
        BrushCursor: Ir,
        CommentTarget: Lr,
        CommentDot: Rr,
        PendingComment: zr,
        TextEditorBox: Br,
        TextEditor: Vr,
        TextEditorInteractive: Hr,
        TextEditorPassive: Ur,
        ScreenReaderOnly: Wr,
      }));
  }))();
}
function qr({
  editor: e,
  surfaceSize: t,
  viewport: n,
  "aria-label": i,
  "aria-labelledby": a,
  instructions: o,
  backgroundColor: s = `#ffffff`,
  className: c,
  clipboardScope: u,
  readOnly: d = !1,
  onCreateComment: f,
  onEditComment: p,
  onPreviewComment: m,
  onBeforeInteraction: h,
  getCommentLabel: g,
  pendingCommentBounds: _,
}) {
  let v = (0, $.useId)(),
    y = (0, $.useRef)(null),
    b = (0, $.useRef)(null),
    x = (0, $.useRef)(null),
    S = (0, $.useRef)(null),
    C = (0, $.useRef)(null),
    w = (0, $.useRef)(null),
    T = (0, $.useRef)(null),
    E = (0, $.useRef)(null),
    D = (0, $.useRef)(null),
    O = (0, $.useRef)(null),
    [k] = (0, $.useState)(() => ct()),
    A = (0, $.useRef)(0),
    j = (0, $.useRef)(0),
    M = (0, $.useRef)(null),
    N = (0, $.useRef)(0),
    P = (0, $.useRef)(null),
    F = (0, $.useRef)(null),
    I = (0, $.useRef)(null),
    L = (0, $.useRef)(``),
    R = (0, $.useRef)(!1),
    z = (0, $.useRef)(null),
    B = (0, $.useRef)(null),
    ee = (0, $.useRef)(null),
    V = (0, $.useRef)(null),
    H = (0, $.useRef)(null),
    te = (0, $.useRef)(null),
    [U, W] = (0, $.useState)(0),
    [G, K] = (0, $.useState)(null),
    [q, J] = (0, $.useState)(null),
    [ne, re] = (0, $.useState)(null),
    ae = t.width,
    oe = t.height,
    Y = Tr(e),
    X =
      Y.preview?.transformKind === `move` ||
      (Y.preview?.transformKind === `resize` &&
        Y.preview.object.kind !== `text`),
    se = Y.snapGuides.length === 0 ? null : Y.snapGuides,
    Z = ui(Y),
    ce =
      Z != null && Y.preview?.replaceObjectId === Z.id ? Y.preview.object : Z,
    Q = Y.activeTool === `pen` || Y.activeTool === `eraser`,
    le = Y.preview?.object.kind === `stroke` ? Y.preview.object : null,
    de = le?.style.width ?? Y.style.width,
    fe =
      Y.activeTool === `pen`
        ? le == null && Y.drawingWidthPx != null
          ? Y.drawingWidthPx
          : de * (G?.scale ?? 1)
        : Y.preview?.object.kind === `eraser` && G != null
          ? Y.preview.object.width * G.scale
          : Y.eraserSizePx,
    pe = q?.objectId ?? null,
    me = q?.key ?? null,
    he = di(Y, pe),
    _e = q == null ? null : (he?.bounds ?? q.bounds),
    ve =
      q == null
        ? null
        : (he?.style ??
          (q.objectId == null && Y.activeTool === `text`
            ? Xr(Y, q.viewportScale)
            : q.style)),
    ye = q == null ? null : he == null ? q.format : Ke(he.format),
    be = q?.text ?? null,
    Se = he?.minHeight ?? q?.minHeight,
    Ce = he?.padding ?? q?.padding,
    we =
      _e == null || ve == null || ye == null
        ? null
        : { bounds: _e, style: ve, format: ye, padding: Ce, surfaceHeight: oe },
    Te =
      be == null || we == null
        ? null
        : pi({ objectId: pe, text: be, minHeight: Se, ...we }, k),
    Ee = Te?.object.bounds.x,
    De = Te?.object.bounds.y,
    Oe = Te?.object.bounds.width,
    ke = Te?.object.bounds.height,
    Ae = ei(Y, pe),
    je = We(Y.document).length + 1;
  (Di(() => {
    (d && (te.current = null),
      (d || !e.getSnapshot().hasActiveGesture) && (E.current = null));
    let t = D.current;
    if (d || (t?.pointerType === `touch` && E.current == null))
      ((D.current = null), oi(T.current, null, null));
    else if (Q && t != null) {
      let e = y.current,
        t = e == null ? null : ii(e, { width: ae, height: oe }, n);
      K((e) => (ri(e, t) ? e : t));
    }
  }, [e, Q, d, n, Y.activeTool, oe, ae]),
    Di(() => {
      oi(T.current, D.current, G);
    }, [Q, d, G]),
    Di(() => e.attachTextLayoutResources(k), [e, k]),
    Di(() => {
      if (q == null || Te == null || ve == null || ye == null) {
        ((H.current = null),
          re(null),
          (I.current = null),
          e.discardPendingTextEdit());
        return;
      }
      if (
        P.current === q.key ||
        (I.current?.key === q.key && !Y.hasPendingTextEdit)
      ) {
        J(null);
        return;
      }
      let t = {
          objectId: q.objectId,
          text: q.text,
          bounds: Te.object.bounds,
          minHeight: Se,
          padding: Ce,
          style: ve,
          format: ye,
        },
        n = JSON.stringify(t);
      (I.current?.key !== q.key || I.current.inputKey !== n) &&
        ((I.current = { key: q.key, inputKey: n }), e.setPendingTextEdit(t));
    }, [e, Te, ye, Se, Ce, ve, Y.hasPendingTextEdit, q]),
    (0, $.useEffect)(
      () => () => {
        (e.pointerCancel(), e.discardPendingTextEdit());
      },
      [e],
    ),
    (0, $.useEffect)(() => {
      q ?? re(null);
    }, [q]),
    (0, $.useEffect)(() => {
      A.current += 1;
      let e = A.current;
      return () => {
        Promise.resolve().then(() => {
          A.current === e && k.dispose();
        });
      };
    }, [k]),
    (0, $.useEffect)(() => {
      e.setSurfaceBounds({ x: 0, y: 0, width: ae, height: oe });
    }, [e, oe, ae]),
    Di(() => {
      let e = y.current;
      if (e == null) return;
      let t = ii(e, { width: ae, height: oe }, n);
      K((e) => (ri(e, t) ? e : t));
    }, [oe, ae, U, n]),
    (0, $.useEffect)(() => {
      let e = y.current;
      if (e == null) return;
      let t = e.ownerDocument.defaultView,
        n = t?.ResizeObserver;
      if (n == null) {
        if (t == null) return;
        let e = () => {
          W((e) => e + 1);
        };
        return (
          t.addEventListener(`resize`, e),
          () => t.removeEventListener(`resize`, e)
        );
      }
      let r = new n(() => {
        W((e) => e + 1);
      });
      return (r.observe(e), () => r.disconnect());
    }, []),
    (0, $.useEffect)(() => {
      let t = y.current?.ownerDocument;
      if (t?.fonts == null) return;
      let n = Bi.map((e) => e + ` 16px ` + Rt);
      if (n.every((e) => t.fonts.check(e))) return;
      let r = !1;
      return (
        Promise.all(n.map((e) => t.fonts.load(e)))
          .then(() => {
            r ||
              (k.invalidate(),
              e.setSurfaceBounds({ x: 0, y: 0, width: ae, height: oe }),
              W((e) => e + 1));
          })
          .catch(() => void 0),
        () => {
          r = !0;
        }
      );
    }, [e, oe, ae, k]),
    (0, $.useEffect)(() => {
      if (me == null) {
        F.current = null;
        return;
      }
      if (G == null) return;
      let e = O.current;
      if (e != null && F.current !== me) {
        if (((F.current = me), Si(e), q?.selectAllOnFocus === !0)) {
          e.select();
          return;
        }
        e.setSelectionRange(e.value.length, e.value.length);
      }
    }, [q?.selectAllOnFocus, me, G]),
    Di(() => {
      let t = y.current,
        r = b.current;
      if (t == null || r == null) return;
      let i = () => {
        let i = e.getSnapshot(),
          a = i.document,
          o = i.preview,
          s = o?.object.kind === `eraser` ? o.object : null,
          c =
            o?.replaceObjectId != null &&
            o.object.kind !== `text` &&
            o.object.kind !== `comment`
              ? o
              : null,
          u = ii(t, { width: ae, height: oe }, n);
        if (u == null) return;
        let d = r.ownerDocument.defaultView?.devicePixelRatio ?? 1,
          f = x.current,
          p =
            f == null ||
            f.editor !== e ||
            !ri(f.viewport, u) ||
            f.devicePixelRatio !== d ||
            r.width !== Math.max(1, Math.round(u.width * d)) ||
            r.height !== Math.max(1, Math.round(u.height * d)),
          m = f?.erasure?.id === s?.id,
          h = m ? (f?.erasure?.pointCount ?? 0) : 0;
        if (
          !p &&
          f.document === a &&
          f.replacement === c &&
          m &&
          h === (s?.points.length ?? 0)
        )
          return;
        let g =
            p ||
            c != null ||
            f?.replacement != null ||
            (f?.erasure != null && !m) ||
            (f != null && l(f.document, a)),
          _ = {
            editor: e,
            document: a,
            erasure: s == null ? null : (f?.erasure ?? null),
            replacement: c,
            viewport: u,
            devicePixelRatio: d,
          };
        if (!g && (s == null || h === s.points.length)) {
          x.current = _;
          return;
        }
        let v = ai(r, u, g, g ? void 0 : _.erasure?.sourceCanvas);
        if (v != null)
          try {
            if (g)
              for (let e of a.objects) {
                let t = c?.replaceObjectId === e.id ? c.object : e;
                t.kind !== `eraser` &&
                  t.kind !== `text` &&
                  t.kind !== `comment` &&
                  zn(v, t);
              }
            (s != null &&
              (_.erasure = _r(v, s, g ? null : (f?.erasure ?? null))),
              (x.current = _));
          } finally {
            v.restore();
          }
      };
      i();
      let a,
        o = e.subscribe(() => {
          let t = e.getSnapshot().preview?.object;
          t?.kind !== `eraser` || x.current?.erasure?.id !== t.id
            ? (a?.(), (a = void 0), i())
            : (a ??= Ci(r, () => {
                ((a = void 0), i());
              }));
        });
      return () => {
        (o(), a?.());
      };
    }, [e, n, oe, ae, U]),
    Di(() => {
      let t = y.current,
        r = S.current;
      if (t == null || r == null) return;
      if (!d) {
        let e = ii(t, { width: ae, height: oe }, n);
        e != null && ai(r, e, !1)?.restore();
      }
      let i = () => {
        let i = e.getSnapshot().preview,
          a =
            i != null &&
            i.replaceObjectId == null &&
            i.object.kind !== `eraser` &&
            i.object.kind !== `text` &&
            i.object.kind !== `comment`
              ? i.object
              : null;
        if (a == null && C.current == null) return;
        let o = ii(t, { width: ae, height: oe }, n);
        if (o == null) return;
        if (a == null) {
          (ai(r, o)?.restore(), (C.current = null));
          return;
        }
        let s = r.ownerDocument.defaultView?.devicePixelRatio ?? 1,
          c = C.current,
          l =
            c == null ||
            c.editor !== e ||
            !ri(c.viewport, o) ||
            c.devicePixelRatio !== s ||
            r.width !== Math.max(1, Math.round(o.width * s)) ||
            r.height !== Math.max(1, Math.round(o.height * s)),
          u =
            a.kind === `stroke`
              ? gr(a, c?.editor === e ? c.state : null)
              : null;
        if (!l && u != null && u === c?.state) return;
        let d = ai(r, o);
        if (d != null)
          try {
            (u == null ? zn(d, a) : vr(d, u),
              (C.current = {
                editor: e,
                state: u,
                viewport: o,
                devicePixelRatio: s,
              }));
          } finally {
            d.restore();
          }
      };
      i();
      let a,
        o = e.subscribe(() => {
          C.current == null || e.getSnapshot().preview?.object.kind !== `stroke`
            ? (a?.(), (a = void 0), i())
            : (a ??= Ci(r, () => {
                ((a = void 0), i());
              }));
        });
      return () => {
        (o(), a?.());
      };
    }, [e, d, n, oe, ae, U]),
    Di(() => {
      let e = y.current,
        t = w.current;
      if (e == null || t == null) return;
      let r = ii(e, { width: ae, height: oe }, n);
      if (r == null) return;
      let i = ai(t, r);
      if (i == null) return;
      Un(i, se ?? [], { lineWidth: 1.25 / r.scale });
      let a =
          Ee != null && De != null && Oe != null && ke != null && ve != null
            ? {
                id: pe ?? `sketch-text-draft`,
                kind: `text`,
                text: ``,
                bounds: { x: Ee, y: De, width: Oe, height: ke },
                style: ve,
              }
            : ce,
        o = {
          handleSize: 10 / r.scale,
          lineWidth: 1.5 / r.scale,
          minimumSideHandleSpacing: ji / r.scale,
          minimumCornerHandleSpacing: Mi / r.scale,
        };
      (a != null &&
        !X &&
        Wn(
          i,
          a.kind === `comment` ? { ...a, bounds: ue(a.bounds, r.scale) } : a,
          o,
        ),
        i.restore());
    }, [pe, Ee, De, Oe, ke, ve, X, se, n, ce, oe, ae, U]));
  let Me = () => {
      let e = b.current;
      e != null && Si(e);
    },
    Ne = () => {
      let e = O.current;
      e != null && Si(e);
    },
    Pe = (e) => {
      ((L.current = e), (R.current = !1), (z.current = null));
    },
    Fe = ({ focusCanvas: t = !1 } = {}) => {
      if (q == null || P.current === q.key) return;
      if (
        ((P.current = q.key),
        (H.current = null),
        I.current?.key === q.key && !e.getSnapshot().hasPendingTextEdit)
      ) {
        (J(null), t && Me());
        return;
      }
      let n = ve ?? q.style,
        r = ye ?? q.format,
        i =
          we == null
            ? q.text
            : hi({ candidateText: q.text, currentText: L.current, ...we }, k),
        a =
          (we == null
            ? null
            : pi(
                {
                  objectId: pe,
                  text: i,
                  style: n,
                  format: r,
                  minHeight: Se,
                  padding: Ce,
                  bounds: we.bounds,
                  surfaceHeight: we.surfaceHeight,
                },
                k,
              )
          )?.object.bounds ??
          _e ??
          q.bounds;
      if (
        (Pe(i),
        J(null),
        e.setPendingTextEdit({
          objectId: q.objectId,
          text: i,
          bounds: a,
          minHeight: Se,
          padding: Ce,
          style: n,
          format: r,
        }),
        e.commitPendingTextEdit(),
        t)
      ) {
        let e = y.current;
        e != null && Ci(e, Me);
      }
    },
    Ie = (0, $.useRef)(Fe);
  ((Ie.current = Fe),
    Di(() => {
      if (!d) return;
      (Ie.current(),
        e.pointerCancel(void 0, { preserveReleasedErasure: !0 }),
        e.discardPendingTextEdit());
      let t = y.current;
      if (t != null) return Ci(t, () => J(null));
    }, [e, d]));
  let Le = (r, i, { selectAll: a = !1 } = {}) => {
      if (d) return;
      ((N.current += 1), (P.current = null));
      let o = y.current,
        s = (o == null ? G : ii(o, t, n))?.scale ?? 1;
      if (r != null) {
        (e.selectObject(r.id),
          Pe(r.text),
          J({
            key: N.current,
            objectId: r.id,
            text: r.text,
            bounds: r.bounds,
            minHeight: r.minHeight,
            padding: r.padding,
            style: r.style,
            viewportScale: s,
            format: Ke(r.format),
            selectAllOnFocus: a,
          }));
        return;
      }
      if (i == null) return;
      e.clearSelection();
      let c = e.getSnapshot(),
        l = Xr(c, s),
        u = c.textSizePx == null ? void 0 : 8 / s;
      (Pe(``),
        J({
          key: N.current,
          objectId: null,
          text: ``,
          bounds: wt(i, t, l, {
            horizontalOpticalOffset: Fi / s,
            padding: u,
            initialWidth: c.textSizePx == null ? void 0 : Ii / s,
          }),
          style: l,
          padding: u,
          viewportScale: s,
          format: Y.textFormat,
          selectAllOnFocus: !1,
        }));
    },
    Re = (e) =>
      e == null || Te == null
        ? null
        : xe(Te.object, e.point, e.handleTolerance ?? e.tolerance * 0.75, {
            minimumSideHandleSpacing: e.minimumSideHandleSpacing ?? 0,
            minimumCornerHandleSpacing: e.minimumCornerHandleSpacing,
          }),
    ze = (e) => {
      let t = H.current;
      re(
        Yr(
          t != null && e != null
            ? $t(t.object, t.handle, {
                x: gi(e.point.x - t.pointerOffset.x, 0, ae),
                y: gi(e.point.y - t.pointerOffset.y, 0, oe),
              })
            : (t?.handle ?? Re(e)),
        ),
      );
    },
    Be = (t) => {
      let n = H.current;
      if (n == null || n.pointerId !== t.pointerId) return !1;
      let r = en(
        n.object,
        n.handle,
        {
          x: gi(t.point.x - n.pointerOffset.x, 0, ae),
          y: gi(t.point.y - n.pointerOffset.y, 0, oe),
        },
        { x: 0, y: 0, width: ae, height: oe },
        k,
      );
      return (
        r.kind === `text` &&
        (e.getSnapshot().textSizePx == null
          ? e.setStyle({ width: r.style.width })
          : e.setTextSize(r.style.width * n.viewportScale),
        J((e) =>
          e?.key === n.sessionKey
            ? { ...e, bounds: r.bounds, minHeight: r.minHeight }
            : e,
        ),
        !0)
      );
    },
    Ve = (t) => {
      let n = H.current;
      return n == null || (t != null && n.pointerId !== t)
        ? !1
        : ((H.current = null),
          re(null),
          e.getSnapshot().textSizePx == null
            ? e.setStyle({ width: n.object.style.width })
            : e.setTextSize(n.object.style.width * n.viewportScale),
          J((e) =>
            e?.key === n.sessionKey
              ? { ...e, bounds: n.object.bounds, minHeight: n.object.minHeight }
              : e,
          ),
          !0);
    },
    He = (e, t) => {
      V.current = {
        objectId: t.id,
        pointerId: e.pointerId,
        clientX: e.clientX,
        clientY: e.clientY,
        bounds: t.bounds,
        hasMoved: !1,
      };
    },
    Ue = (t) => {
      let n = V.current;
      if (n == null || n.pointerId !== t.pointerId || n.hasMoved) return;
      let r = e.getSnapshot(),
        i =
          r.preview?.replaceObjectId === n.objectId
            ? r.preview.object
            : r.document.objects.find((e) => e.id === n.objectId);
      (Math.hypot(t.clientX - n.clientX, t.clientY - n.clientY) > Li ||
        (i?.kind === `comment` && !ie(n.bounds, i.bounds))) &&
        ((n.hasMoved = !0), m?.(null));
    },
    Ge = (e) => {
      V.current?.pointerId === e && (V.current = null);
    },
    qe = (t) => {
      d ||
        e.getSnapshot().hasActiveGesture ||
        ((V.current = null),
        h?.(t),
        e.selectObject(t) &&
          (e.getSnapshot().activeTool !== `comment` && e.setTool(`select`),
          p?.(t)));
    },
    Je = (r, i) => {
      let a = e.getSnapshot();
      if (
        (a.hasActiveGesture || (E.current = null),
        E.current != null && E.current !== r.pointerId)
      )
        return;
      if (d || (r.pointerType === `touch` && E.current == null)) {
        ((D.current = null), oi(T.current, null, null));
        return;
      }
      let { clientX: o, clientY: s, pointerId: c, pointerType: l } = r,
        u = { clientX: o, clientY: s, pointerId: c, pointerType: l };
      if (
        ((D.current = u), a.activeTool !== `pen` && a.activeTool !== `eraser`)
      )
        return;
      let f = y.current,
        p = i === void 0 ? (f == null ? null : ii(f, t, n)) : i;
      if (p == null) {
        oi(T.current, null, null);
        return;
      }
      (K((e) => (ri(e, p) ? e : p)), oi(T.current, u, p));
    },
    Ye = (e) => {
      (E.current == null || E.current === e) &&
        ((E.current = null), (D.current = null), oi(T.current, null, null));
    },
    Xe = (r) => {
      let i = r.target === O.current;
      i && r.stopPropagation();
      let a = r.defaultPrevented,
        o = xi(r.target, `[data-sketch-comment]`);
      if (
        (o && r.preventDefault(),
        a ||
          d ||
          H.current != null ||
          e.getSnapshot().hasActiveGesture ||
          (r.pointerType === `mouse` && r.button !== 0))
      )
        return;
      let s = e.getSnapshot().activeTool,
        c = si(
          r,
          y.current,
          t,
          !i && (!o || (s !== `select` && s !== `comment`)),
          n,
        );
      if (c == null) {
        n != null &&
          !i &&
          ci(r.clientX, r.clientY, y.current, t, !1, n) != null &&
          (h?.(null), q != null && Fe(), e.clearSelection());
        return;
      }
      let l = e.getObjectAtPoint(c.point, c.tolerance, c),
        u = Re(c);
      if (
        q?.objectId == null &&
        q?.text === `` &&
        Te != null &&
        u != null &&
        u !== `start` &&
        u !== `end`
      ) {
        let e = ge(Te.object).find((e) => e.handle === u)?.point;
        if (e != null) {
          (r.preventDefault(),
            (H.current = {
              pointerId: r.pointerId,
              sessionKey: q.key,
              handle: u,
              object: Te.object,
              viewportScale: q.viewportScale,
              pointerOffset: { x: c.point.x - e.x, y: c.point.y - e.y },
            }));
          try {
            y.current?.setPointerCapture?.(r.pointerId);
          } catch {
            Ve(r.pointerId);
          }
          return;
        }
      }
      if (i && u == null && l?.kind !== `comment`) return;
      ((V.current = null), h?.(l?.id ?? null));
      let p = e.getSnapshot().activeTool;
      q != null && (Fe(), p !== `text` && p !== `select` && e.setTool(p));
      let m = e.getSnapshot(),
        g = e.getObjectAtPoint(c.point, c.tolerance, c);
      if (m.activeTool === `comment` && g?.kind !== `comment`) {
        let i = y.current == null ? null : ii(y.current, t, n);
        if (f != null && i != null) {
          (r.preventDefault(), e.clearSelection(), Me());
          let n = ni(c.point, t, i);
          r.pointerType === `touch`
            ? (te.current = {
                pointerId: r.pointerId,
                clientX: r.clientX,
                clientY: r.clientY,
                bounds: n,
              })
            : f(n);
        }
        return;
      }
      if (m.activeTool === `text`) {
        if ((r.preventDefault(), g?.kind === `text`)) {
          (e.setTool(`select`), e.selectObject(g.id), Me());
          return;
        }
        Le(null, c.point);
        return;
      }
      if (e.pointerDown(c)) {
        ((m.activeTool === `eraser` || m.activeTool === `pen`) &&
          ((E.current = r.pointerId), Je(r)),
          g?.kind === `comment` &&
            (m.activeTool === `select` || m.activeTool === `comment`) &&
            e.getSnapshot().selectionId === g.id &&
            He(r, g),
          r.preventDefault(),
          Me());
        try {
          y.current?.setPointerCapture?.(r.pointerId);
        } catch {}
      }
    },
    Ze = (r) => {
      if (d) return;
      let i = te.current;
      i?.pointerId === r.pointerId &&
        Math.hypot(r.clientX - i.clientX, r.clientY - i.clientY) > Li &&
        (te.current = null);
      let a = y.current,
        o = a == null ? null : ii(a, t, n);
      if ((Je(r, o), o == null)) return;
      let s = e.getSnapshot(),
        c = s.hasActiveGesture && s.preview?.object.kind !== `comment`,
        l = [],
        u = [...(r.nativeEvent.getCoalescedEvents?.() ?? []), r.nativeEvent],
        f = null;
      for (let r of u) {
        if (f != null && li(f, r)) continue;
        f = r;
        let i = si(r, a, t, !1, n, o);
        (i != null && (ze(i), Be(i) || (c ? l.push(i) : e.pointerMove(i))),
          Ue(r));
      }
      l.length > 0 && e.pointerMoves(l);
    },
    Qe = (r) => {
      if (H.current?.pointerId === r.pointerId) {
        let e = si(r, y.current, t, !1, n);
        (e != null && !d && Be(e), (H.current = null), re(null), yi(r), Ne());
        return;
      }
      r.pointerType === `touch` && Ye(r.pointerId);
      let i = te.current;
      if (i?.pointerId === r.pointerId) {
        ((te.current = null), d || f?.(i.bounds), yi(r));
        return;
      }
      let a = V.current;
      if (d) {
        (Ge(r.pointerId), yi(r));
        return;
      }
      let o = e.getSnapshot().hasActiveGesture,
        s = si(r, y.current, t, !1, n);
      if (
        (Ue(r),
        s == null ? e.pointerCommit(r.pointerId) : e.pointerUp(s),
        Ue(r),
        a?.pointerId === r.pointerId && (V.current = null),
        yi(r),
        a == null || a.pointerId !== r.pointerId || a.hasMoved)
      )
        return;
      let c = e.getSnapshot();
      !o ||
        s == null ||
        (c.activeTool !== `select` && c.activeTool !== `comment`) ||
        c.selectionId !== a.objectId ||
        e.getObjectAtPoint(s.point, s.tolerance, s)?.id !== a.objectId ||
        qe(a.objectId);
    },
    $e = (t) => {
      (Ve(t.pointerId),
        te.current?.pointerId === t.pointerId && (te.current = null),
        Ye(t.pointerId),
        Ge(t.pointerId),
        e.pointerCancel(t.pointerId),
        yi(t));
    },
    et = (t) => {
      if (H.current?.pointerId === t.pointerId) {
        ((H.current = null), re(null), Ne());
        return;
      }
      (te.current?.pointerId === t.pointerId && (te.current = null),
        t.pointerType === `touch` && Ye(t.pointerId),
        Ge(t.pointerId),
        d || e.pointerCommit(t.pointerId));
    },
    tt = (r) => {
      let i = e.getSnapshot().activeTool;
      if (
        d ||
        e.getSnapshot().hasActiveGesture ||
        q != null ||
        (i !== `select` && i !== `comment`)
      )
        return;
      let a = ci(r.clientX, r.clientY, y.current, t, !0, n);
      if (a == null) return;
      let o = e.getObjectAtPoint(a.point, Oi / a.viewport.scale, {
        viewportScale: a.viewport.scale,
      });
      if (o?.kind === `comment`) {
        (r.preventDefault(), r.stopPropagation());
        return;
      }
      i === `select` &&
        o?.kind === `text` &&
        (r.preventDefault(), Le(o, void 0, { selectAll: !0 }));
    },
    nt = (t) => {
      if (t.defaultPrevented || t.clipboardData == null || d || q != null)
        return;
      h?.(null);
      let n = ui(e.getSnapshot());
      if (n == null || n.kind === `eraser`) return;
      let r = JSON.stringify({ schemaVersion: 1, object: n });
      B.current = { object: n, serialized: r };
      try {
        (t.clipboardData.setData(Ri, r),
          (n.kind === `text` || n.kind === `comment`) &&
            t.clipboardData.setData(`text/plain`, n.text),
          t.preventDefault());
      } catch {}
    },
    rt = (t) => {
      if (
        t.defaultPrevented ||
        t.clipboardData == null ||
        d ||
        q != null ||
        e.getSnapshot().hasActiveGesture
      )
        return;
      let n = B.current;
      if (n == null) return;
      let r = ``;
      try {
        r = t.clipboardData.getData(Ri);
      } catch {
        return;
      }
      if (r !== n.serialized) return;
      h?.(null);
      let i = Pi / (G?.scale ?? 1);
      e.pasteObject(n.object, { offset: { x: i, y: i } }) != null &&
        (t.preventDefault(), Me());
    },
    it = (0, $.useRef)({ handleCopy: nt, handlePaste: rt });
  (Di(() => {
    it.current = { handleCopy: nt, handlePaste: rt };
  }),
    (0, $.useEffect)(() => {
      if (u == null) return;
      let e = (e) => {
        let t = e.target;
        xi(t, `[data-sketch-canvas-surface]`) ||
          (bi(t) &&
            !(
              t instanceof HTMLInputElement &&
              (t.type === `range` || t.type === `color`)
            )) ||
          (e.type === `copy`
            ? it.current.handleCopy(e)
            : it.current.handlePaste(e));
      };
      return (
        u.addEventListener(`copy`, e),
        u.addEventListener(`paste`, e),
        () => {
          (u.removeEventListener(`copy`, e), u.removeEventListener(`paste`, e));
        }
      );
    }, [u]));
  let at = () => (
      (M.current ??= ((j.current += 1), `canvas-nudge-` + j.current)),
      M.current
    ),
    ot = () => {
      M.current = null;
    },
    st = (n) => {
      if (!((n.defaultPrevented && n.key !== `Escape`) || d || bi(n.target))) {
        if ((n.metaKey || n.ctrlKey) && n.key.toLowerCase() === `z`) {
          (h?.(null),
            (n.shiftKey ? e.redo() : e.undo()) && (n.preventDefault(), Me()));
          return;
        }
        if (n.ctrlKey && n.key.toLowerCase() === `y`) {
          (h?.(null), e.redo() && (n.preventDefault(), Me()));
          return;
        }
        if (!(e.getSnapshot().hasActiveGesture && n.key !== `Escape`))
          switch (n.key) {
            case `Enter`:
            case ` `: {
              let r = e.getSnapshot(),
                i = ui(r);
              if (i?.kind === `comment` && p != null) {
                (n.preventDefault(), qe(i.id));
                return;
              }
              if (r.activeTool === `comment` && f != null) {
                (n.preventDefault(),
                  h?.(null),
                  e.clearSelection(),
                  f(
                    ni(
                      G == null
                        ? { x: ae / 2, y: oe / 2 }
                        : wr(G.left + G.width / 2, G.top + G.height / 2, G),
                      t,
                      G,
                    ),
                  ));
                return;
              }
              if (n.key !== `Enter` || i?.kind !== `text`) return;
              (n.preventDefault(), Le(i));
              return;
            }
            case `Backspace`:
            case `Delete`:
              (h?.(null), e.deleteSelection() && (n.preventDefault(), Me()));
              return;
            case `Escape`:
              if (e.pointerCancel()) {
                n.preventDefault();
                return;
              }
              if (Y.activeTool === `text` || Y.activeTool === `comment`) {
                (h?.(null),
                  Y.activeTool === `text`
                    ? e.setTool(`select`)
                    : e.clearSelection(),
                  n.preventDefault());
                return;
              }
              Y.selectionId != null && (e.clearSelection(), n.preventDefault());
              return;
            case `ArrowUp`:
            case `ArrowDown`:
            case `ArrowLeft`:
            case `ArrowRight`: {
              if (Y.selectionId == null) return;
              h?.(Y.selectionId);
              let t = n.shiftKey ? 10 : 1;
              e.nudgeSelection(wi(n.key, t), {
                historyGroup: at(),
                viewportScale: G?.scale,
              }) && n.preventDefault();
              return;
            }
            default:
              return;
          }
      }
    },
    lt = (e) => {
      Ti(e.key) && ot();
    },
    ut = (e, { allowOverflow: t = !1 } = {}) => {
      if (q == null) return !1;
      let n =
        t || we == null
          ? e
          : hi({ candidateText: e, currentText: L.current, ...we }, k);
      return (
        t || (L.current = n),
        J((e) => (e?.key === q.key && e.text !== n ? { ...e, text: n } : e)),
        n === e
      );
    },
    dt = (e, t) => {
      let n = L.current;
      ((e.value = n),
        vi(
          e,
          n.startsWith(t) && n.length > t.length
            ? { start: n.length, end: n.length }
            : z.current,
          n.length,
        ));
    },
    ft = (e) => {
      R.current = !1;
      let t = L.current;
      (ut(e.value) || dt(e, t), (z.current = null));
    };
  return (0, Ei.jsxs)(`div`, {
    ref: y,
    "data-sketch-canvas-surface": ``,
    className: r(
      Gr.Surface,
      !d && Y.activeTool === `comment` && Gr.CommentMode,
      c,
    ),
    style: {
      backgroundColor: s ?? void 0,
      cursor: d
        ? n == null
          ? `default`
          : `inherit`
        : Q
          ? `none`
          : n != null &&
              Y.activeTool === `select` &&
              Y.selectionId == null &&
              Y.cursor === "default"
            ? `inherit`
            : Y.activeTool === `comment`
              ? Y.cursor === `crosshair`
                ? void 0
                : Y.cursor
              : (ne ?? Y.cursor),
    },
    onContextMenu: (e) => {
      !d && !bi(e.target) && e.preventDefault();
    },
    onBlur: ot,
    onCopy: nt,
    onDoubleClick: tt,
    onKeyDown: st,
    onKeyUp: lt,
    onPaste: rt,
    onPointerDown: Xe,
    onPointerEnter: Je,
    onPointerMove: Ze,
    onPointerUp: Qe,
    onPointerCancel: $e,
    onPointerLeave: (t) => {
      ((E.current == null || E.current === t.pointerId) &&
        ((D.current = null), oi(T.current, null, null)),
        ze(null),
        e.pointerLeave());
    },
    onLostPointerCapture: et,
    children: [
      !d &&
        Q &&
        (0, Ei.jsx)(`div`, {
          ref: T,
          "aria-hidden": !0,
          "data-sketch-brush-cursor": Y.activeTool,
          className: Gr.BrushCursor,
          style: {
            visibility: `hidden`,
            width: fe,
            height: fe,
            backgroundColor:
              Y.activeTool === `pen`
                ? (le?.style.color ?? Y.style.color)
                : void 0,
          },
        }),
      (0, Ei.jsx)(`canvas`, {
        ref: b,
        role: `application`,
        "aria-label": i,
        "aria-labelledby": a,
        "aria-describedby": o == null ? void 0 : v,
        "aria-keyshortcuts": zi,
        tabIndex: 0,
        className: Gr.CommittedCanvas,
        style: { touchAction: d ? `auto` : `none` },
      }),
      (0, Ei.jsx)(`canvas`, {
        ref: S,
        "aria-hidden": !0,
        className: Gr.LiveStrokeCanvas,
      }),
      G != null &&
        Ae.length > 0 &&
        (0, Ei.jsx)(`div`, {
          "aria-hidden": !0,
          className: Gr.TextLayer,
          children: Ae.map((e) =>
            (0, Ei.jsx)(
              `div`,
              {
                "aria-hidden": !0,
                className: Gr.TextBox,
                style: Qr({ viewport: G, bounds: e.bounds }),
                children: (0, Ei.jsx)(`textarea`, {
                  "aria-hidden": !0,
                  tabIndex: -1,
                  readOnly: !0,
                  spellCheck: !1,
                  value: e.text,
                  wrap: `soft`,
                  className: Gr.ReadOnlyTextArea,
                  style: $r({
                    bounds: e.bounds,
                    style: e.style,
                    format: Ke(e.format),
                    padding: e.padding,
                    lineHeight: ht(e.style.width),
                  }),
                }),
              },
              e.id,
            ),
          ),
        }),
      (0, Ei.jsx)(`canvas`, {
        ref: w,
        "aria-hidden": !0,
        className: Gr.OverlayCanvas,
      }),
      G != null &&
        ti(Y).map(({ object: t, number: n }) =>
          (0, Ei.jsx)(
            `button`,
            {
              ref: (n) => {
                let r = ee.current;
                n == null &&
                  r?.objectId === t.id &&
                  !e
                    .getSnapshot()
                    .document.objects.some((e) => e.id === t.id) &&
                  (r.element.ownerDocument.activeElement === r.element && Me(),
                  (ee.current = null));
              },
              type: `button`,
              "data-sketch-comment": ``,
              "aria-label": g?.(t, n) ?? String(n),
              "aria-description": t.text,
              "aria-keyshortcuts": zi,
              "aria-pressed": Y.selectionId === t.id,
              "aria-disabled": d,
              tabIndex: d ? -1 : 0,
              className: Gr.CommentTarget,
              style: {
                ...Zr({ viewport: G, bounds: t.bounds, number: n }),
                touchAction: d ? `auto` : `none`,
              },
              onPointerEnter: (n) => {
                let { activeTool: r, hasActiveGesture: i } = e.getSnapshot();
                !d &&
                  n.pointerType !== `touch` &&
                  n.buttons === 0 &&
                  !i &&
                  (r === `select` || r === `comment`) &&
                  m?.(t.id);
              },
              onPointerLeave: () => m?.(null),
              onFocus: (n) => {
                ((ee.current = { objectId: t.id, element: n.currentTarget }),
                  d ||
                    (h?.(t.id),
                    e.selectObject(t.id) &&
                      (e.getSnapshot().activeTool !== `comment` &&
                        e.setTool(`select`),
                      m?.(t.id))));
              },
              onBlur: () => {
                ((ee.current = null), m?.(null));
              },
              onClick: (e) => {
                (e.stopPropagation(), e.detail === 0 && qe(t.id));
              },
              onKeyDown: (e) => {
                (e.key === `Enter` || e.key === ` `) &&
                  (e.preventDefault(), qe(t.id));
              },
              children: (0, Ei.jsx)(`span`, {
                "aria-hidden": !0,
                className: Gr.CommentDot,
                children: n,
              }),
            },
            t.id,
          ),
        ),
      G != null &&
        _ != null &&
        (0, Ei.jsx)(`div`, {
          "aria-hidden": !0,
          className: r(Gr.CommentTarget, Gr.PendingComment),
          style: Zr({ viewport: G, bounds: _, number: je }),
          children: (0, Ei.jsx)(`span`, {
            className: Gr.CommentDot,
            children: je,
          }),
        }),
      !d &&
        q != null &&
        ve != null &&
        ye != null &&
        Te != null &&
        G != null &&
        (0, Ei.jsx)(`div`, {
          className: Gr.TextEditorBox,
          style: Qr({ viewport: G, bounds: Te.object.bounds }),
          children: (0, Ei.jsx)(`textarea`, {
            ref: O,
            "aria-label": i,
            "aria-labelledby": a,
            "aria-multiline": `true`,
            autoCapitalize: `sentences`,
            autoCorrect: `on`,
            "data-testid": `sketch-text-editor`,
            spellCheck: !1,
            value: q.text,
            wrap: `soft`,
            className: r(
              Y.activeTool === `text` || Y.activeTool === `select`
                ? Gr.TextEditorInteractive
                : Gr.TextEditorPassive,
              Gr.TextEditor,
            ),
            style: Jr({
              display: Te,
              style: ve,
              format: ye,
              cursor: ne ?? `text`,
            }),
            onBlur: (e) => {
              if (xi(e.relatedTarget, `[data-sketch-preserve-text-focus]`)) {
                let t = y.current,
                  n = e.relatedTarget;
                t != null &&
                  Ci(t, () => {
                    t.ownerDocument.activeElement !== n ||
                      xi(n, `:focus-visible`) ||
                      Ne();
                  });
                return;
              }
              Fe();
            },
            onChange: (e) => {
              let t = L.current;
              (!ut(e.currentTarget.value, { allowOverflow: R.current }) &&
                !R.current &&
                dt(e.currentTarget, t),
                (z.current = null));
            },
            onBeforeInput: (e) => {
              z.current = _i(e.currentTarget);
            },
            onCompositionEnd: (e) => ft(e.currentTarget),
            onCompositionStart: () => {
              ((R.current = !0), (L.current = q.text));
            },
            onKeyDown: (e) => {
              if (e.key === `Escape` && Ve()) {
                (e.preventDefault(), e.stopPropagation());
                return;
              }
              (e.key === `Escape` || e.key === `Enter`) &&
                (e.stopPropagation(),
                !R.current &&
                  !e.nativeEvent.isComposing &&
                  (e.key === `Escape` || e.metaKey || e.ctrlKey) &&
                  (e.preventDefault(), Fe({ focusCanvas: !0 })));
            },
            onPointerLeave: () => ze(null),
          }),
        }),
      o != null &&
        (0, Ei.jsx)(`p`, {
          id: v,
          className: Gr.ScreenReaderOnly,
          children: o,
        }),
    ],
  });
}
function Jr({ display: e, style: t, format: n, cursor: r }) {
  return {
    ...$r({
      bounds: e.object.bounds,
      style: t,
      format: n,
      padding: e.object.padding,
      lineHeight: e.layout.lineHeight,
    }),
    caretColor: t.color,
    cursor: r,
  };
}
function Yr(e) {
  switch (e) {
    case `n`:
    case `s`:
      return `ns-resize`;
    case `e`:
    case `w`:
      return `ew-resize`;
    case `ne`:
    case `sw`:
      return `nesw-resize`;
    case `nw`:
    case `se`:
      return `nwse-resize`;
    case `start`:
    case `end`:
    case null:
      return null;
  }
}
function Xr(e, t) {
  return e.textSizePx == null
    ? e.style
    : { ...e.style, width: e.textSizePx / t };
}
function Zr({ viewport: e, bounds: t, number: n }) {
  let r = ue(t, e.scale);
  return {
    left: e.offsetX + r.x * e.scale,
    top: e.offsetY + r.y * e.scale,
    width: 24,
    height: 24,
    fontSize: 24 / Math.max(2, String(n).length),
  };
}
function Qr({ viewport: e, bounds: t }) {
  return {
    left: e.offsetX + t.x * e.scale,
    top: e.offsetY + t.y * e.scale,
    width: t.width,
    height: t.height,
    transform: `scale(` + e.scale + `)`,
    transformOrigin: `top left`,
  };
}
function $r({ bounds: e, style: t, format: n, lineHeight: r, padding: i }) {
  let a = dt(i),
    o = gt(t.width);
  return {
    left: a,
    top: a,
    width: _t(pt(e.width, a), t.width),
    height: Math.max(e.height - a * 2, 0) / o,
    transform: `scale(` + o + `)`,
    transformOrigin: `top left`,
    appearance: `none`,
    border: 0,
    borderRadius: 0,
    boxSizing: `border-box`,
    boxShadow: `none`,
    color: t.color,
    direction: `ltr`,
    fontFamily: Rt,
    fontFeatureSettings: `normal`,
    fontKerning: `normal`,
    fontSize: 24,
    fontStretch: `normal`,
    fontStyle: n.italic ? `italic` : `normal`,
    fontSynthesis: `none`,
    fontVariantLigatures: `normal`,
    fontWeight: n.bold ? 700 : 400,
    hyphens: `manual`,
    letterSpacing: `0px`,
    lineHeight: r / o + `px`,
    margin: 0,
    outline: `none`,
    overflowWrap: `break-word`,
    padding: 0,
    textAlign: `left`,
    textDecoration: n.underline ? `underline` : `none`,
    textRendering: `optimizeLegibility`,
    WebkitTextFillColor: t.color,
    whiteSpace: `pre-wrap`,
    wordBreak: `normal`,
    wordSpacing: `0px`,
  };
}
function ei(e, t) {
  let n = e.preview?.replaceObjectId;
  return (e.erasurePreview ?? e.document).objects.flatMap((r) =>
    r.kind !== `text` || r.id === t
      ? []
      : n === r.id
        ? e.preview?.object.kind === `text`
          ? [e.preview.object]
          : []
        : [r],
  );
}
function ti(e) {
  return We(e.erasurePreview ?? e.document).map((t, n) => {
    let r = e.preview;
    return {
      object:
        r?.replaceObjectId === t.id && r.object.kind === `comment`
          ? r.object
          : t,
      number: n + 1,
    };
  });
}
function ni(e, t, n) {
  let r =
      n == null
        ? 1
        : (n.fitScale ?? Math.min(n.width / t.width, n.height / t.height)),
    i = Math.min(24 / r, t.width, t.height),
    a = 24 / (n?.scale ?? 1) / 2,
    o = Math.min(a, t.width / 2),
    s = Math.min(a, t.height / 2),
    c = Math.max(o, Math.min(t.width - o, e.x)),
    l = Math.max(s, Math.min(t.height - s, e.y));
  return { x: c - i / 2, y: l - i / 2, width: i, height: i };
}
function ri(e, t) {
  return (
    e === t ||
    (e != null &&
      t != null &&
      e.left === t.left &&
      e.top === t.top &&
      e.scale === t.scale &&
      e.fitScale === t.fitScale &&
      e.offsetX === t.offsetX &&
      e.offsetY === t.offsetY &&
      e.width === t.width &&
      e.height === t.height &&
      e.surfaceWidth === t.surfaceWidth &&
      e.surfaceHeight === t.surfaceHeight)
  );
}
function ii(e, t, n) {
  return Cr(e.getBoundingClientRect(), t, n);
}
function ai(e, t, n = !0, r) {
  let i = e.ownerDocument.defaultView?.devicePixelRatio ?? 1,
    a = Math.max(1, Math.round(t.width * i)),
    o = Math.max(1, Math.round(t.height * i));
  (e.width !== a || e.height !== o) && ((e.width = a), (e.height = o));
  let s = e.getContext(`2d`);
  return s == null
    ? null
    : (s.setTransform(1, 0, 0, 1, 0, 0),
      (n || r != null) && s.clearRect(0, 0, a, o),
      r != null && s.drawImage(r, 0, 0),
      s.save(),
      s.setTransform(
        i * t.scale,
        0,
        0,
        i * t.scale,
        i * t.offsetX,
        i * t.offsetY,
      ),
      s.beginPath(),
      s.rect(0, 0, t.surfaceWidth, t.surfaceHeight),
      s.clip(),
      s);
}
function oi(e, t, n) {
  e != null &&
    ((e.style.visibility = t == null || n == null ? `hidden` : `visible`),
    t != null &&
      n != null &&
      (e.style.transform = `translate(${t.clientX - n.left}px, ${t.clientY - n.top}px) translate(-50%, -50%)`));
}
function si(e, t, n, r, i, a) {
  let o = ci(e.clientX, e.clientY, t, n, r, i, a);
  return o == null
    ? null
    : {
        pointerId: e.pointerId,
        point: o.point,
        viewportScale: o.viewport.scale,
        sample: {
          clientPoint: { x: e.clientX, y: e.clientY },
          timestamp: e.timeStamp,
          pointerType: e.pointerType,
          pressure: e.pressure,
        },
        tolerance: Oi / o.viewport.scale,
        handleTolerance:
          (e.pointerType === `touch` ? Ai : ki) / o.viewport.scale,
        minimumSideHandleSpacing: ji / o.viewport.scale,
        minimumCornerHandleSpacing: Mi / o.viewport.scale,
        snapTolerance: Ni / o.viewport.scale,
        shiftKey: e.shiftKey,
        altKey: e.altKey,
        surfaceBounds: { x: 0, y: 0, width: n.width, height: n.height },
      };
}
function ci(e, t, n, r, i, a, o) {
  if (n == null) return null;
  let s = o ?? ii(n, r, a);
  if (s == null) return null;
  let c = wr(e, t, s);
  return i && (c.x < 0 || c.y < 0 || c.x > r.width || c.y > r.height)
    ? null
    : { point: c, viewport: s };
}
function li(e, t) {
  return (
    e.pointerId === t.pointerId &&
    e.timeStamp === t.timeStamp &&
    e.clientX === t.clientX &&
    e.clientY === t.clientY &&
    e.pressure === t.pressure
  );
}
function ui(e) {
  return e.selectionId == null
    ? null
    : (e.document.objects.find((t) => t.id === e.selectionId) ?? null);
}
function di(e, t) {
  if (t == null) return null;
  let n = e.document.objects.find((e) => e.id === t);
  return n?.kind === `text` ? n : null;
}
function fi(e, t, n) {
  let { bounds: r, style: i, format: a, padding: o, surfaceHeight: s } = t;
  return {
    layout: n.getTextBoxMetrics({
      text: e,
      boxWidth: r.width,
      fontSize: i.width,
      format: a,
      padding: o,
    }),
    availableHeight: Math.max(s - r.y, 0),
  };
}
function pi(
  {
    objectId: e,
    text: t,
    bounds: n,
    style: r,
    format: i,
    minHeight: a,
    padding: o,
    surfaceHeight: s,
  },
  c,
) {
  let { layout: l, availableHeight: u } = fi(
      t,
      {
        bounds: n,
        style: r,
        format: i,
        padding: o,
        surfaceHeight: Math.max(s, 1),
      },
      c,
    ),
    d = a == null ? void 0 : Math.min(a, u),
    f = Math.min(Math.max(l.boxHeight, d ?? 0), u);
  return {
    layout: l,
    object: {
      id: e ?? `sketch-text-draft`,
      kind: `text`,
      text: t,
      bounds: { ...n, height: f },
      ...(d == null ? {} : { minHeight: d }),
      ...(o == null ? {} : { padding: o }),
      style: r,
      format: i,
    },
  };
}
function mi(
  {
    candidateText: e,
    currentText: t,
    bounds: n,
    style: r,
    format: i,
    padding: a,
    surfaceHeight: o,
  },
  s,
) {
  if (e === t) return !0;
  let c = { bounds: n, style: r, format: i, padding: a, surfaceHeight: o },
    { layout: l, availableHeight: u } = fi(e, c, s);
  if (l.boxHeight <= u) return !0;
  if (e.length >= t.length) return !1;
  let { layout: d } = fi(t, c, s);
  return l.height <= d.height;
}
function hi(
  {
    candidateText: e,
    currentText: t,
    bounds: n,
    style: r,
    format: i,
    padding: a,
    surfaceHeight: o,
  },
  s,
) {
  let c = {
    candidateText: e,
    currentText: t,
    bounds: n,
    style: r,
    format: i,
    padding: a,
    surfaceHeight: o,
  };
  if (mi(c, s)) return e;
  if (!e.startsWith(t)) return t;
  let l = Array.from(e.slice(t.length)),
    u = 0,
    d = l.length;
  for (; u < d; ) {
    let e = Math.ceil((u + d) / 2),
      n = t + l.slice(0, e).join(``);
    mi({ ...c, candidateText: n }, s) ? (u = e) : (d = e - 1);
  }
  return t + l.slice(0, u).join(``);
}
function gi(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function _i(e) {
  let t = e.value.length;
  return { start: e.selectionStart ?? t, end: e.selectionEnd ?? t };
}
function vi(e, t, n) {
  let r = gi(t?.start ?? n, 0, n),
    i = gi(t?.end ?? r, r, n);
  e.setSelectionRange(r, i);
}
function yi(e) {
  try {
    e.currentTarget.hasPointerCapture?.(e.pointerId) &&
      e.currentTarget.releasePointerCapture(e.pointerId);
  } catch {}
}
function bi(e) {
  return e == null || typeof HTMLElement > `u`
    ? !1
    : e instanceof HTMLElement &&
        (e.isContentEditable ||
          e.tagName === `INPUT` ||
          e.tagName === `TEXTAREA` ||
          e.tagName === `SELECT`);
}
function xi(e, t) {
  return e == null || typeof Element > `u`
    ? !1
    : e instanceof Element && e.closest(t) != null;
}
function Si(e) {
  try {
    e.focus({ preventScroll: !0 });
  } catch {
    e.focus();
  }
}
function Ci(e, t) {
  let n = e.ownerDocument.defaultView;
  if (n?.requestAnimationFrame == null) {
    let e = setTimeout(() => t(0), 0);
    return () => clearTimeout(e);
  }
  let r = n.requestAnimationFrame(t);
  return () => n.cancelAnimationFrame(r);
}
function wi(e, t) {
  switch (e) {
    case `ArrowUp`:
      return { x: 0, y: -t };
    case `ArrowDown`:
      return { x: 0, y: t };
    case `ArrowLeft`:
      return { x: -t, y: 0 };
    default:
      return { x: t, y: 0 };
  }
}
function Ti(e) {
  return (
    e === `ArrowUp` ||
    e === `ArrowDown` ||
    e === `ArrowLeft` ||
    e === `ArrowRight`
  );
}
var $, Ei, Di, Oi, ki, Ai, ji, Mi, Ni, Pi, Fi, Ii, Li, Ri, zi, Bi;
function Vi() {
  return (Vi = e(() => {
    (i(),
      ($ = a()),
      m(),
      Ze(),
      Ln(),
      He(),
      Sr(),
      hr(),
      Wt(),
      Dr(),
      Kr(),
      (Ei = o()),
      (Di = typeof window > `u` ? $.useEffect : $.useLayoutEffect),
      (Oi = 10),
      (ki = 7),
      (Ai = 14),
      (ji = 20),
      (Mi = 28),
      (Ni = 6),
      (Pi = 12),
      (Fi = 1),
      (Ii = 120),
      (Li = 4),
      (Ri = `application/x-openai-sketch-canvas-object`),
      (zi = `Meta+C Control+C Meta+V Control+V Meta+Z Control+Z Meta+Shift+Z Control+Shift+Z Control+Y Enter Space Delete Escape ArrowUp ArrowDown ArrowLeft ArrowRight`),
      (Bi = [`normal 400`, `normal 700`, `italic 400`, `italic 700`]));
  }))();
}
function Hi(e) {
  if (e.sample == null) return null;
  let t = Ji(e, !1);
  return {
    clientPoint: Gi(e),
    timestamp: Ki(e),
    velocity: null,
    pressure: t ?? Qi,
    source: t == null ? `speed` : `stylus`,
  };
}
function Ui(e, t, n) {
  let r = Gi(t),
    i = Ki(t);
  if (
    i != null &&
    e.timestamp === i &&
    r.x === e.clientPoint.x &&
    r.y === e.clientPoint.y
  )
    return e;
  let a = qi(e.timestamp, i),
    o = X(e.clientPoint, r),
    s = o / a,
    c =
      e.velocity == null
        ? s
        : H(e.velocity, s, Xi(a, s > e.velocity ? ra : ia)),
    l = Ji(t, e.source === `stylus`),
    u = e.source === `stylus` || l != null ? `stylus` : `speed`,
    d = u === `stylus` ? (l ?? e.pressure) : Yi(c, n),
    f = Xi(a, u === `stylus` ? ua : d < e.pressure ? aa : oa),
    p = V(H(e.pressure, d, f), Zi, 1),
    m = V(o / sa, 0, la),
    h = Math.min(m, o / Math.max(sa, n * ca));
  return {
    clientPoint: r,
    timestamp: i,
    velocity: c,
    pressure: u === `speed` ? V(p, e.pressure - m, e.pressure + h) : p,
    source: u,
  };
}
function Wi(e, t) {
  return t == null || t === 0 || !Number.isFinite(t)
    ? e
    : { ...e, pressure: V(t, Zi, 1) };
}
function Gi(e) {
  return e.sample?.clientPoint ?? e.point;
}
function Ki(e) {
  return e.sample != null && Number.isFinite(e.sample.timestamp)
    ? e.sample.timestamp
    : null;
}
function qi(e, t) {
  return e == null || t == null ? ea : V(t - e, ta, na);
}
function Ji(e, t) {
  let n = e.sample?.pressure;
  return e.sample?.pointerType !== `pen` ||
    n == null ||
    !Number.isFinite(n) ||
    n <= 0 ||
    (!t && Math.abs(n - 0.5) < 0.001)
    ? null
    : V(n, Zi, 1);
}
function Yi(e, t) {
  let n = V((e - $i) / 1.54, 0, 1),
    r = H(Zi, 0.35, V((t - 8) / 24, 0, 1));
  return V(1 - Math.sqrt(n), r, 1);
}
function Xi(e, t) {
  return 1 - Math.exp(-e / t);
}
var Zi, Qi, $i, ea, ta, na, ra, ia, aa, oa, sa, ca, la, ua;
function da() {
  return (da = e(() => {
    (He(),
      (Zi = 0.08),
      (Qi = 0.58),
      ($i = 0.06),
      (ea = 16),
      (ta = 4),
      (na = 50),
      (ra = 24),
      (ia = 48),
      (aa = 22),
      (oa = 72),
      (sa = 40),
      (ca = 4),
      (la = 0.275),
      (ua = 18));
  }))();
}
function fa(e, t, n) {
  if (t.kind !== `text`) return { x: null, y: null };
  let r = pa({ document: e, object: t, delta: { x: 0, y: 0 }, tolerance: n }),
    i = (e) => r.guides.some((t) => t.axis === e);
  return { x: i(`x`) ? r.delta.x : null, y: i(`y`) ? r.delta.y : null };
}
function pa({
  document: e,
  object: t,
  delta: n,
  tolerance: r,
  suppressAxes: i = { x: !1, y: !1 },
}) {
  let a = ka(r);
  if (a === 0) return { delta: n, guides: [] };
  let o = U({ ...t.bounds, x: t.bounds.x + n.x, y: t.bounds.y + n.y }),
    s = e.objects
      .filter((e) => e.kind === `text` && e.id !== t.id)
      .map((e) => U(e.bounds));
  if (s.length === 0) return { delta: n, guides: [] };
  let c = i.x ? null : ha(_a(`x`, o, s, a), ga(`x`, o, s, a)),
    l = i.y ? null : ha(_a(`y`, o, s, a), ga(`y`, o, s, a));
  return {
    delta: { x: n.x + (c?.offset ?? 0), y: n.y + (l?.offset ?? 0) },
    guides: [c?.guide, l?.guide].filter((e) => e != null),
  };
}
function ma(e, t, n) {
  return e.filter((e) => (e.axis === `x` ? t.x === n.x : t.y === n.y));
}
function ha(e, t) {
  return e == null
    ? t
    : t == null ||
        e.distance < t.distance ||
        (e.favorEqualGapNearTie === !0 && e.distance <= t.distance + 0.25)
      ? e
      : t;
}
function ga(e, t, n, r) {
  let i = null;
  for (let a of n)
    for (let n of [`start`, `center`, `end`]) {
      let o = Ca(a, e, n) - Ca(t, e, n),
        s = Math.abs(o);
      if (s > r || (i != null && s >= i.distance)) continue;
      let c = Ca(t, e, n) + o,
        [l, u] = Oa(e, t, a);
      i = {
        offset: o,
        distance: s,
        guide: { kind: `alignment`, axis: e, coordinate: c, start: l, end: u },
      };
    }
  return i;
}
function _a(e, t, n, r) {
  let i = null,
    a = wa(t, e),
    o = Ea(t, e),
    s = Ta(t, e),
    c = n.filter((n) => xa(e, t, n, 0)).sort((t, n) => wa(t, e) - wa(n, e)),
    l = new Map();
  c.forEach((e, t) => {
    l.has(e) || l.set(e, t);
  });
  let u = ({
    targetStart: t,
    firstStart: n,
    firstEnd: o,
    secondStart: s,
    secondEnd: c,
    coordinate: l,
    favorEqualGapNearTie: u = !1,
  }) => {
    let d = t - a,
      f = Math.abs(d);
    f > r ||
      (i != null && f >= i.distance) ||
      (i = {
        offset: d,
        distance: f,
        guide: {
          kind: `equal-gap`,
          axis: e,
          coordinate: l,
          firstStart: n,
          firstEnd: o,
          secondStart: s,
          secondEnd: c,
        },
        favorEqualGapNearTie: u,
      });
  };
  for (let i = 0; i < n.length; i += 1) {
    let d = n[i];
    if (d != null)
      for (let f = i + 1; f < n.length; f += 1) {
        let i = n[f];
        if (i == null) continue;
        let p = wa(d, e) <= wa(i, e),
          m = p ? d : i,
          h = p ? i : d;
        if (!ba(e, t, m, h, r)) continue;
        let g = wa(m, e),
          _ = Ea(m, e),
          v = wa(h, e),
          y = Ea(h, e),
          b = va(e, m, h),
          x = b ?? (Da(m, e) + Da(h, e)) / 2,
          S = (_ + v - s) / 2,
          C = S + s;
        S >= _ &&
          C <= v &&
          u({
            targetStart: S,
            firstStart: _,
            firstEnd: S,
            secondStart: C,
            secondEnd: v,
            coordinate: x,
            favorEqualGapNearTie: !0,
          });
        let w = v - _,
          T = l.get(m) ?? -1,
          E = l.get(h) ?? -1;
        if (w <= 0 || T < 0 || E !== T + 1 || b == null) continue;
        let D = g - w,
          O = D - s;
        T === 0 &&
          o <= g + r &&
          !ya(e, t, O, D, n, m, h) &&
          u({
            targetStart: O,
            firstStart: D,
            firstEnd: g,
            secondStart: _,
            secondEnd: v,
            coordinate: b,
          });
        let k = y + w,
          A = k + s;
        E === c.length - 1 &&
          a >= y - r &&
          !ya(e, t, k, A, n, m, h) &&
          u({
            targetStart: k,
            firstStart: _,
            firstEnd: v,
            secondStart: y,
            secondEnd: k,
            coordinate: b,
          });
      }
  }
  return i;
}
function va(e, ...t) {
  let n = e === `x` ? `y` : `x`,
    r = Math.max(...t.map((e) => wa(e, n))),
    i = Math.min(...t.map((e) => Ea(e, n)));
  return r <= i ? (r + i) / 2 : null;
}
function ya(e, t, n, r, i, a, o) {
  let s = e === `x` ? `y` : `x`;
  return i.some((i) =>
    i === a || i === o
      ? !1
      : Sa(wa(t, s), Ea(t, s), wa(i, s), Ea(i, s), 0) &&
        Sa(n, r, wa(i, e), Ea(i, e), 0),
  );
}
function ba(e, t, n, r, i) {
  return xa(e, t, n, i * 2) && xa(e, t, r, i * 2);
}
function xa(e, t, n, r) {
  let i = e === `x` ? `y` : `x`;
  return Sa(wa(t, i), Ea(t, i), wa(n, i), Ea(n, i), r);
}
function Sa(e, t, n, r, i) {
  return e - i <= r && n - i <= t;
}
function Ca(e, t, n) {
  let r = wa(e, t),
    i = Ta(e, t);
  return n === `start` ? r : n === `center` ? r + i / 2 : r + i;
}
function wa(e, t) {
  return t === `x` ? e.x : e.y;
}
function Ta(e, t) {
  return t === `x` ? e.width : e.height;
}
function Ea(e, t) {
  return wa(e, t) + Ta(e, t);
}
function Da(e, t) {
  return t === `x` ? e.y + e.height / 2 : e.x + e.width / 2;
}
function Oa(e, t, n) {
  let r = e === `x` ? `y` : `x`;
  return [Math.min(wa(t, r), wa(n, r)), Math.max(Ea(t, r), Ea(n, r))];
}
function ka(e) {
  return Number.isFinite(e) ? Math.max(e, 0) : 0;
}
function Aa() {
  return (Aa = e(() => {
    He();
  }))();
}
function ja(e) {
  let t = Ma.get(e.coverage);
  return (
    t ??
      ((t = e.coverage.parts.reduce(
        (e, t) =>
          e +
          (t.kind === `ellipse` ? Math.PI / 4 : k(D(t))) *
            t.bounds.width *
            t.bounds.height,
        0,
      )),
      Ma.set(e.coverage, t)),
    t *
      (e.bounds.width / e.coverage.width) *
      (e.bounds.height / e.coverage.height)
  );
}
var Ma;
function Na() {
  return (Na = e(() => {
    (ee(), (Ma = new WeakMap()));
  }))();
}
function Pa(e, t) {
  if (e.kind === `ellipse` && t.kind === `ellipse`) {
    let n = t.bounds.width / e.bounds.width,
      r = t.bounds.height / e.bounds.height;
    if (Math.abs(n - r) > Ua * Math.max(1, n, r)) return;
    let i = 2 * ((t.bounds.x - e.bounds.x) / e.bounds.width) + n - 1,
      a = 2 * ((t.bounds.y - e.bounds.y) / e.bounds.height) + r - 1;
    return Math.hypot(i, a) <= (1 + n) * (1 + Ua);
  }
  if (e.kind === `ellipse`) {
    let n = Fa(t);
    return n == null ? void 0 : La(e, t, n);
  }
  if (t.kind === `ellipse`) {
    let n = Fa(e);
    return n == null ? void 0 : La(t, e, n);
  }
  let n = Fa(e),
    r = Fa(t);
  if (n == null || r == null) return;
  let i = Ia(r, t, e),
    a = n[0],
    o = i[0];
  if ((a != null && Ra(a, i)) || (o != null && Ra(o, n))) return !0;
  let s = n.at(-1);
  for (let e of n) {
    let t = i.at(-1);
    for (let n of i) {
      if (s != null && t != null && za(s, e, t, n)) return !0;
      t = n;
    }
    s = e;
  }
  return !1;
}
function Fa(e) {
  if (e.kind === `ellipse`) return null;
  let t = Ha.get(e.contours);
  if (t === void 0) {
    let n = e.contours[0];
    ((t =
      e.contours.length === 1 &&
      n != null &&
      n.length >= 3 &&
      n.every(
        (e) =>
          (e.handleIn?.x ?? 0) === 0 &&
          (e.handleIn?.y ?? 0) === 0 &&
          (e.handleOut?.x ?? 0) === 0 &&
          (e.handleOut?.y ?? 0) === 0,
      )
        ? n.map((e) => e.point)
        : null),
      Ha.set(e.contours, t));
  }
  return t;
}
function Ia(e, t, n) {
  let r = (t.bounds.x - n.bounds.x) / n.bounds.width,
    i = (t.bounds.y - n.bounds.y) / n.bounds.height,
    a = t.bounds.width / n.bounds.width,
    o = t.bounds.height / n.bounds.height;
  return e.map((e) => ({ x: r + e.x * a, y: i + e.y * o }));
}
function La(e, t, n) {
  let r = Ia(n, t, e).map((e) => ({ x: e.x * 2 - 1, y: e.y * 2 - 1 }));
  if (Ra(Wa, r)) return !0;
  let i = r.at(-1);
  for (let e of r) {
    if (i != null && se(Wa, i, e) <= 1 + Ua) return !0;
    i = e;
  }
  return !1;
}
function Ra(e, t) {
  let n = 0,
    r = t.at(-1);
  for (let i of t) {
    if (r != null) {
      let t = Ba(r, i, e);
      if (t === 0 && Va(e, r, i)) return !0;
      r.y <= e.y && i.y > e.y && t > 0
        ? (n += 1)
        : r.y > e.y && i.y <= e.y && t < 0 && --n;
    }
    r = i;
  }
  return n !== 0;
}
function za(e, t, n, r) {
  let i = Ba(e, t, n),
    a = Ba(e, t, r),
    o = Ba(n, r, e),
    s = Ba(n, r, t);
  return (
    (i * a < 0 && o * s < 0) ||
    (i === 0 && Va(n, e, t)) ||
    (a === 0 && Va(r, e, t)) ||
    (o === 0 && Va(e, n, r)) ||
    (s === 0 && Va(t, n, r))
  );
}
function Ba(e, t, n) {
  let r = (t.x - e.x) * (n.y - e.y),
    i = (t.y - e.y) * (n.x - e.x),
    a = r - i;
  return Math.abs(a) <= Ua * Math.max(Math.abs(r), Math.abs(i))
    ? 0
    : Math.sign(a);
}
function Va(e, t, n) {
  return (
    e.x >= Math.min(t.x, n.x) &&
    e.x <= Math.max(t.x, n.x) &&
    e.y >= Math.min(t.y, n.y) &&
    e.y <= Math.max(t.y, n.y)
  );
}
var Ha, Ua, Wa;
function Ga() {
  return (Ga = e(() => {
    (He(), (Ha = new WeakMap()), (Ua = 2 ** -52 * 16), (Wa = { x: 0, y: 0 }));
  }))();
}
function Ka(e) {
  eo.add(e);
}
function* qa(e) {
  let { coverage: t, bounds: n } = e;
  if (eo.has(t)) return [e];
  let r = [],
    i = 0,
    a = 0;
  for (let e of t.parts) {
    for (let t of yield* Ja(e))
      (r.push(t), (i += t.bounds.width), (a += t.bounds.height));
    yield;
  }
  let o = Qa(r);
  if (o == null) return [];
  let s = i / o.width <= a / o.height ? `x` : `y`,
    c = s === `x` ? `width` : `height`,
    l = s === `x` ? `y` : `x`,
    u = s === `x` ? `height` : `width`,
    d = r.map((e) => ({ part: e, component: -1 })),
    f = [...d];
  f.sort((e, t) => e.part.bounds[s] - t.part.bounds[s]);
  let p = 1;
  for (; p < f.length; ) p *= 2;
  let m = new Float64Array(p * 2).fill(1 / 0),
    h = new Float64Array(p * 2).fill(-1 / 0),
    g = new Float64Array(p * 2).fill(1 / 0),
    _ = new Float64Array(p * 2).fill(-1 / 0);
  for (let [e, { part: t }] of f.entries())
    ((m[p + e] = t.bounds[s]),
      (h[p + e] = t.bounds[s] + t.bounds[c]),
      (g[p + e] = t.bounds[l]),
      (_[p + e] = t.bounds[l] + t.bounds[u]),
      yield);
  for (let e = p - 1; e > 0; --e) (C(e), yield);
  for (let [e, t] of f.entries()) {
    if (t.component !== -1) continue;
    ((t.component = e), S(e));
    let n = [e];
    for (let t = n.pop(); t != null; t = n.pop()) {
      let r = f[t];
      if (r == null) continue;
      let i = r.part.bounds[s],
        a = i + r.part.bounds[c],
        o = r.part.bounds[l],
        d = o + r.part.bounds[u],
        v = [1];
      for (let s = v.pop(); s != null; s = v.pop()) {
        if (
          (yield,
          (h[s] ?? -1 / 0) < i ||
            (m[s] ?? 1 / 0) > a ||
            (_[s] ?? -1 / 0) < o ||
            (g[s] ?? 1 / 0) > d)
        )
          continue;
        if (s < p) {
          v.push(s * 2 + 1, s * 2);
          continue;
        }
        let c = s - p,
          l = f[c];
        l != null &&
          Za(r.part.bounds, l.part.bounds) &&
          Ya(t < c ? r.part : l.part, t < c ? l.part : r.part) &&
          ((l.component = e), S(c), n.push(c));
      }
    }
  }
  let v = new Map();
  for (let { part: e, component: t } of d) {
    let n = v.get(t);
    (n ?? ((n = []), v.set(t, n)), n.push(e));
  }
  if (
    v.size === 1 &&
    o.x === 0 &&
    o.y === 0 &&
    o.width === t.width &&
    o.height === t.height &&
    r.length === t.parts.length &&
    r.every((e, n) => e === t.parts[n])
  )
    return (Ka(t), [e]);
  let y = [],
    b = n.width / t.width,
    x = n.height / t.height;
  for (let t of v.values()) {
    let r = Qa(t);
    if (r == null) continue;
    let i = {
      width: r.width,
      height: r.height,
      parts: t.map((e) => ({
        ...e,
        bounds: { ...e.bounds, x: e.bounds.x - r.x, y: e.bounds.y - r.y },
      })),
    };
    (Ka(i),
      y.push({
        ...e,
        bounds: {
          x: n.x + r.x * b,
          y: n.y + r.y * x,
          width: r.width * b,
          height: r.height * x,
        },
        coverage: i,
      }),
      yield);
  }
  return y;
  function S(e) {
    let t = p + e;
    for (m[t] = 1 / 0, h[t] = -1 / 0, g[t] = 1 / 0, _[t] = -1 / 0; t > 1; )
      ((t = Math.floor(t / 2)), C(t));
  }
  function C(e) {
    ((m[e] = Math.min(m[e * 2] ?? 1 / 0, m[e * 2 + 1] ?? 1 / 0)),
      (h[e] = Math.max(h[e * 2] ?? -1 / 0, h[e * 2 + 1] ?? -1 / 0)),
      (g[e] = Math.min(g[e * 2] ?? 1 / 0, g[e * 2 + 1] ?? 1 / 0)),
      (_[e] = Math.max(_[e * 2] ?? -1 / 0, _[e * 2 + 1] ?? -1 / 0)));
  }
}
function* Ja(e) {
  let t = to.get(e);
  if (t != null) return t;
  if (e.kind === `ellipse` || e.contours.length === 1) {
    let t = [e];
    return (to.set(e, t), t);
  }
  let n = O(D(e)),
    r = n.filter((e) => e.clockwise && !e.isEmpty());
  if (r.length === 1) {
    let t = [e];
    return (to.set(e, t), t);
  }
  let i = new Map(r.map((e) => [e, [e]]));
  for (let e of n) {
    if (e.clockwise || e.isEmpty()) continue;
    let t;
    for (let n of r)
      (Math.abs(n.area) > Math.abs(e.area) &&
        (t == null || Math.abs(n.area) < Math.abs(t.area)) &&
        n.contains(e.interiorPoint) &&
        (t = n),
        yield);
    t != null && i.get(t)?.push(e);
  }
  let a = [];
  for (let t of i.values()) {
    let n = A(
      new $a.default.CompoundPath({
        insert: !1,
        children: t.map((e) => e.clone({ insert: !1 })),
      }),
    );
    if (n != null) {
      let t = {
        kind: `path`,
        contours: n.contours,
        bounds: {
          x: e.bounds.x + n.bounds.x * e.bounds.width,
          y: e.bounds.y + n.bounds.y * e.bounds.height,
          width: n.bounds.width * e.bounds.width,
          height: n.bounds.height * e.bounds.height,
        },
      };
      (to.set(t, [t]), a.push(t));
    }
    yield;
  }
  return (to.set(e, a), a);
}
function Ya(e, t) {
  let n = Pa(e, t);
  if (n !== void 0) return n;
  let r = D(e),
    i = D(t),
    a = Xa(r),
    o = Xa(i),
    s = t.bounds.width / e.bounds.width,
    c = t.bounds.height / e.bounds.height,
    l = (t.bounds.x - e.bounds.x) / e.bounds.width,
    u = (t.bounds.y - e.bounds.y) / e.bounds.height;
  if (
    r.contains(new $a.default.Point(l + o.x * s, u + o.y * c)) ||
    i.contains(new $a.default.Point((a.x - l) / s, (a.y - u) / c))
  )
    return !0;
  let d = i.clone({ insert: !1 });
  return (
    d.transform(new $a.default.Matrix(s, 0, 0, c, l, u)),
    r.intersects(d)
  );
}
function Xa(e) {
  let t = no.get(e);
  return (t ?? ((t = e.interiorPoint), no.set(e, t)), t);
}
function Za(e, t) {
  return (
    e.x <= t.x + t.width &&
    t.x <= e.x + e.width &&
    e.y <= t.y + t.height &&
    t.y <= e.y + e.height
  );
}
function Qa(e) {
  if (e.length === 0) return null;
  let t = 1 / 0,
    n = 1 / 0,
    r = -1 / 0,
    i = -1 / 0;
  for (let a of e)
    ((t = Math.min(t, a.bounds.x)),
      (n = Math.min(n, a.bounds.y)),
      (r = Math.max(r, a.bounds.x + a.bounds.width)),
      (i = Math.max(i, a.bounds.y + a.bounds.height)));
  return { x: t, y: n, width: r - t, height: i - n };
}
var $a, eo, to, no;
function ro() {
  return (ro = e(() => {
    (($a = t(T(), 1)),
      Ga(),
      ee(),
      (eo = new WeakSet()),
      (to = new WeakMap()),
      (no = new WeakMap()));
  }))();
}
function* io(e) {
  let t = fo.get(e);
  if (t != null) return t;
  let n = he(e) ?? { x: 0, y: 0, width: 0, height: 0 },
    r = [],
    i = 0;
  if (e.style.width > 0)
    switch (e.kind) {
      case `stroke`:
        for (let t of Z(h(e.points, e.style.width)))
          ((i += 1), yield* so(r, t, e.style.width));
        break;
      case `line`:
        yield* so(r, [e.from, e.to], e.style.width);
        break;
      case `arrow`: {
        yield* so(r, [e.from, Q(e)], e.style.width);
        let { left: t, right: n } = ce(e);
        co(r, [e.to, t, n]);
        break;
      }
      case `rectangle`: {
        let t = U(e.bounds);
        yield* so(
          r,
          [
            { x: t.x, y: t.y },
            { x: t.x + t.width, y: t.y },
            { x: t.x + t.width, y: t.y + t.height },
            { x: t.x, y: t.y + t.height },
          ],
          e.style.width,
          !0,
        );
        break;
      }
      case `ellipse`: {
        let t = U(e.bounds),
          n = t.width / 2,
          i = t.height / 2,
          a = Math.max(
            32,
            Math.min(
              2048,
              Math.ceil(Math.PI * Math.sqrt(Math.max(n, i) / 0.025)),
            ),
          );
        yield* so(
          r,
          Array.from({ length: a }, (e, r) => {
            let o = (r * 2 * Math.PI) / a;
            return {
              x: t.x + n + Math.cos(o) * n,
              y: t.y + i + Math.sin(o) * i,
            };
          }),
          e.style.width,
          !0,
        );
        break;
      }
      case `triangle`:
      case `diamond`:
      case `star`:
      case `heart`:
        yield* so(r, G(e.kind, e.bounds, e), e.style.width, !0);
    }
  let a = r.map((e) => ({
      ...e,
      bounds: { ...e.bounds, x: e.bounds.x - n.x, y: e.bounds.y - n.y },
    })),
    o = {
      id: e.id,
      kind: `ink`,
      style: e.style,
      bounds: n,
      coverage: { width: n.width || 1, height: n.height || 1, parts: a },
    };
  return ((e.kind !== `stroke` || i <= 1) && Ka(o.coverage), fo.set(e, o), o);
}
function* ao(e, t, n) {
  if (t.length === 0 || n <= 0 || e.bounds.width === 0 || e.bounds.height === 0)
    return e;
  let r = n / 2,
    i = t
      .map((e) => ({
        segment: e,
        bounds: {
          x: Math.min(e.from.x, e.to.x) - r,
          y: Math.min(e.from.y, e.to.y) - r,
          width: Math.abs(e.to.x - e.from.x) + n,
          height: Math.abs(e.to.y - e.from.y) + n,
        },
      }))
      .filter(({ bounds: t }) => re(e.bounds, t) != null);
  if (i.length === 0) return e;
  let a,
    o,
    s = [],
    c = { x: 0, y: 0 },
    l = [],
    u = !1;
  for (let t of e.coverage.parts) {
    yield;
    let d = j(e, t),
      f = { x: d.x + d.width / 2, y: d.y + d.height / 2 },
      p =
        (t.kind === `ellipse`
          ? Math.max(d.width, d.height)
          : Math.hypot(d.width, d.height)) / 2,
      m = !1,
      h = !1;
    for (let { segment: e, bounds: t } of i) {
      if (re(d, t) == null) continue;
      let n = se(f, e.from, e.to);
      if (!(n > r + p)) {
        if (n + p < r || (n < r && oo(d, e, r))) {
          h = !0;
          break;
        }
        m = !0;
      }
    }
    if (h) {
      u = !0;
      continue;
    }
    if (!m) {
      l.push(t);
      continue;
    }
    let g = D(t);
    if (a == null) {
      let e = i.map(({ segment: { from: e, to: t } }) => lo(e, t, r));
      if (
        ((a =
          e.length === 1 && e[0] != null
            ? e[0]
            : new uo.default.CompoundPath({
                insert: !1,
                children: e,
                fillRule: `nonzero`,
              })),
        (o = e),
        (c = { x: a.bounds.x, y: a.bounds.y }),
        a.transform(
          new uo.default.Matrix(1 / n, 0, 0, 1 / n, -c.x / n, -c.y / n),
        ),
        e.length > 1)
      ) {
        for (let [t, n] of e.entries())
          ((a = t === 0 ? n : a.unite(n, { insert: !1 })), yield);
        a.reorient(!0, !0);
      }
      ((s = O(a).flatMap((e) => e.segments)), yield);
    }
    let _ = g.clone({ insert: !1 });
    if (
      (_.transform(
        new uo.default.Matrix(
          d.width / n,
          0,
          0,
          d.height / n,
          (d.x - c.x) / n,
          (d.y - c.y) / n,
        ),
      ),
      o != null &&
        O(_).some((e) =>
          e.segments.some((e) =>
            s.some(
              (t) =>
                e.point.isClose(t.point, 1e-7) &&
                e.curve
                  .getTangentAtTime(0)
                  .isClose(t.curve.getTangentAtTime(0), 1e-7),
            ),
          ),
        ))
    ) {
      for (let e of o)
        e.segments = e.curves.flatMap((e) =>
          e.isStraight()
            ? []
            : Array.from({ length: mo }, (t, n) => {
                let r = e.getPart(n / mo, (n + 1) / mo),
                  i =
                    r.point2.subtract(r.point1).cross(r.handle2) /
                    r.handle1.cross(r.handle2);
                return new uo.default.Segment(
                  r.point1.add(r.handle1.multiply(i)),
                );
              }),
        );
      for (let [e, t] of o.entries())
        ((a = e === 0 ? t : a.unite(t, { insert: !1 })), yield);
      (a.reorient(!0, !0), (o = void 0));
    }
    let v = _.subtract(a, { insert: !1 });
    if (v.isEmpty()) {
      u = !0;
      continue;
    }
    if (v.compare(_) || k(_) - k(v) <= 2 ** -52 * 32 * k(_)) {
      l.push(t);
      continue;
    }
    ((u = !0),
      v.transform(
        new uo.default.Matrix(
          n / d.width,
          0,
          0,
          n / d.height,
          (c.x - d.x) / d.width,
          (c.y - d.y) / d.height,
        ),
      ));
    let y = A(v);
    y != null &&
      l.push({
        kind: `path`,
        contours: y.contours,
        bounds: {
          x: t.bounds.x + y.bounds.x * t.bounds.width,
          y: t.bounds.y + y.bounds.y * t.bounds.height,
          width: y.bounds.width * t.bounds.width,
          height: y.bounds.height * t.bounds.height,
        },
      });
  }
  return u
    ? l.length === 0
      ? null
      : { ...e, coverage: { ...e.coverage, parts: l } }
    : e;
}
function oo(e, { from: t, to: n }, r) {
  return [
    { x: e.x, y: e.y },
    { x: e.x + e.width, y: e.y },
    { x: e.x, y: e.y + e.height },
    { x: e.x + e.width, y: e.y + e.height },
  ].every((e) => se(e, t, n) < r);
}
function* so(e, t, n, r = !1) {
  let i = [];
  for (let e of t) {
    let t = i.at(-1);
    if (t != null && t.x === e.x && t.y === e.y && t.pressure === e.pressure)
      continue;
    let n = i.at(-2);
    (n != null &&
      t != null &&
      n.pressure === t.pressure &&
      t.pressure === e.pressure &&
      (t.x - n.x) * (e.y - t.y) === (t.y - n.y) * (e.x - t.x) &&
      (t.x - n.x) * (e.x - t.x) + (t.y - n.y) * (e.y - t.y) >= 0 &&
      i.pop(),
      i.push(e),
      yield);
  }
  if (i.length === 2 && !r) {
    let t = i[0],
      r = i[1];
    if (t != null && r != null && t.pressure === r.pressure) {
      E();
      let i = A(lo(t, r, te(t, n) / 2));
      i != null && e.push(i);
      return;
    }
  }
  for (let t = 0; t < i.length; t += 1) {
    let a = i[t];
    if (a == null) continue;
    let o = te(a, n) / 2;
    o > 0 &&
      e.push({
        kind: `ellipse`,
        bounds: { x: a.x - o, y: a.y - o, width: o * 2, height: o * 2 },
      });
    let s = i[t + 1] ?? (r ? i[0] : void 0);
    if (s != null) {
      let t = s.x - a.x,
        r = s.y - a.y,
        i = Math.hypot(t, r);
      if (i > 0) {
        let c = -r / i,
          l = t / i,
          u = te(s, n) / 2;
        co(e, [
          { x: a.x + c * o, y: a.y + l * o },
          { x: s.x + c * u, y: s.y + l * u },
          { x: s.x - c * u, y: s.y - l * u },
          { x: a.x - c * o, y: a.y - l * o },
        ]);
      }
    }
    yield;
  }
}
function co(e, t) {
  let n = Math.min(...t.map((e) => e.x)),
    r = Math.min(...t.map((e) => e.y)),
    i = Math.max(...t.map((e) => e.x)) - n,
    a = Math.max(...t.map((e) => e.y)) - r;
  if (i <= 0 || a <= 0) return;
  let o = t.map((e) => ({ point: { x: (e.x - n) / i, y: (e.y - r) / a } }));
  (o.reduce((e, t, n) => {
    let r = o[(n + 1) % o.length];
    return r == null ? e : e + t.point.x * r.point.y - r.point.x * t.point.y;
  }, 0) < 0 && o.reverse(),
    e.push({
      kind: `path`,
      bounds: { x: n, y: r, width: i, height: a },
      contours: [o],
    }));
}
function lo(e, t, n) {
  let r = t.x - e.x,
    i = t.y - e.y,
    a = Math.hypot(r, i);
  if (a === 0)
    return new uo.default.Path.Circle({
      insert: !1,
      center: new uo.default.Point(e.x, e.y),
      radius: n,
    });
  let o = n * po,
    s = new uo.default.Path({
      insert: !1,
      closed: !0,
      segments: [
        new uo.default.Segment([0, -n], [-o, 0]),
        new uo.default.Segment([a, -n], void 0, [o, 0]),
        new uo.default.Segment([a + n, 0], [0, -o], [0, o]),
        new uo.default.Segment([a, n], [o, 0]),
        new uo.default.Segment([0, n], void 0, [-o, 0]),
        new uo.default.Segment([-n, 0], [0, o], [0, -o]),
      ],
    });
  return (
    s.transform(new uo.default.Matrix(r / a, i / a, -i / a, r / a, e.x, e.y)),
    s
  );
}
var uo, fo, po, mo;
function ho() {
  return (ho = e(() => {
    ((uo = t(T(), 1)),
      He(),
      w(),
      ro(),
      ee(),
      (fo = new WeakMap()),
      (po = (4 * (Math.SQRT2 - 1)) / 3),
      (mo = 6));
  }))();
}
function go(
  e,
  {
    width: t,
    viewportScale: n,
    glyphHitTester: r,
    allocateObjectId: i,
    onPreview: a,
    onComplete: o,
  },
) {
  let s = new Map(),
    c = new Set(),
    l = [],
    u = e,
    d = !1,
    f = !1,
    p = [],
    m = 0,
    h = 0,
    g,
    v = 0,
    y = !1,
    b = !1,
    x = null,
    S = !1,
    C,
    w = e,
    T =
      typeof window < `u` && typeof window.MessageChannel == `function`
        ? new window.MessageChannel()
        : null;
  T != null && (T.port1.onmessage = D);
  function E() {
    !f &&
      !S &&
      ((S = !0),
      T == null ? (C = setTimeout(D, 0)) : T.port2.postMessage(null));
  }
  function D() {
    if (((S = !1), (C = void 0), f)) return;
    let e = performance.now() + _o,
      t = 0;
    for (; !f && t < 65536; ) {
      if (x == null) {
        if (v < l.length) {
          let e = l.slice(v, v + vo);
          ((v += e.length), (x = O(e)));
        } else if (d) ((b = !0), (x = A()));
        else break;
      }
      if (x.next().done && ((x = null), b)) {
        ((f = !0), T?.port1.close(), T?.port2.close(), (u = w), o(w));
        return;
      }
      if (((t += 1), performance.now() >= e)) break;
    }
    (y && !f && ((y = !1), (u = k()), a()),
      (x != null || v < l.length || d) && E());
  }
  function* O(a) {
    let o = t / 2,
      l = q(a.flatMap(({ from: e, to: t }) => [e, t]));
    if (l == null) return;
    let u = J(l, o);
    for (let l of e.objects) {
      if ((yield, l.kind === `eraser` || c.has(l.id))) continue;
      if (l.kind === `comment`) {
        let e = ue(l.bounds, n);
        a.some(({ from: t, to: n }) => se(le(l), t, n) < o + e.width / 2) &&
          (c.add(l.id), (y = !0));
        continue;
      }
      let e = de(l);
      if (e == null || re(e, u) == null) continue;
      if (l.kind === `text`) {
        a.some(({ from: e, to: n }) => r.hitTest(l, [e, n], t) === !0) &&
          (c.add(l.id), (y = !0));
        continue;
      }
      let d = s.get(l.id);
      d ??
        ((d = {
          changed: !1,
          parts: (yield* qa(l.kind === `ink` ? l : yield* io(l))).map(
            (e, t) => {
              let n = { ...e, id: t === 0 ? l.id : i() };
              return { before: n, current: n };
            },
          ),
        }),
        s.set(l.id, d));
      for (let e of d.parts) {
        if (e.current == null || re(e.current.bounds, u) == null) continue;
        let n = yield* ao(e.current, a, t);
        (n !== e.current && ((e.current = n), (d.changed = !0), (y = !0)),
          yield);
      }
    }
  }
  function k() {
    let t = [];
    for (let n of e.objects) {
      if (c.has(n.id)) continue;
      let e = s.get(n.id);
      if (e?.changed)
        for (let n of e.parts) n.current != null && t.push(n.current);
      else t.push(n);
    }
    return Ue(t);
  }
  function* A() {
    let t = [],
      n = c.size > 0;
    for (let r of e.objects) {
      if (c.has(r.id)) continue;
      let e = s.get(r.id);
      if (!e?.changed) {
        t.push(r);
        continue;
      }
      n = !0;
      for (let n of e.parts) {
        if (n.current == null) continue;
        if (n.current === n.before) {
          t.push(n.current);
          continue;
        }
        let e = yield* qa(n.current),
          r;
        for (let t of e) ((r == null || ja(t) > ja(r)) && (r = t), yield);
        let a = 0;
        for (let o of e)
          (e.length > 1 && o !== r && j(o)) ||
            (t.push({ ...o, id: a === 0 ? n.before.id : i() }),
            (a += 1),
            yield);
      }
      yield;
    }
    w = n ? Ue(t) : e;
  }
  function j(e) {
    return (
      ja(e) * n * n < 4 && Math.max(e.bounds.width, e.bounds.height) * n < 4
    );
  }
  function M(e, n) {
    let r = l.length > v ? l.at(-1) : void 0;
    if (!n.breakBefore && r != null && r.to.x === e.x && r.to.y === e.y) {
      let i = r.to.x - r.from.x,
        a = r.to.y - r.from.y,
        o = n.x - e.x,
        s = n.y - e.y;
      if (
        se(e, r.from, n) <=
          Math.min(
            t * 1e-8,
            2 ** -52 *
              8 *
              Math.max(
                Math.abs(r.from.x),
                Math.abs(r.from.y),
                Math.abs(e.x),
                Math.abs(e.y),
                Math.abs(n.x),
                Math.abs(n.y),
              ),
          ) &&
        i * o + a * s > 0
      ) {
        l[l.length - 1] = { from: r.from, to: n };
        return;
      }
    }
    l.push({ from: e, to: n });
  }
  function N(e) {
    for (; h < e; h += 1) {
      let e = _(p, h, t);
      e != null && (g != null && e.breakBefore !== !0 && M(g, e), (g = e));
    }
  }
  return {
    get document() {
      return u;
    },
    get released() {
      return d;
    },
    append(e) {
      if (!(d || f)) {
        for (p = e; m < p.length; m += 1) {
          let e = p[m];
          e != null && (m === 0 || e.breakBefore === !0) && M(e, e);
        }
        (N(Math.max(0, p.length - 1)), E());
      }
    },
    finish() {
      !d && !f && (N(p.length), (d = !0), E());
    },
    cancel() {
      ((f = !0),
        T?.port1.close(),
        T?.port2.close(),
        clearTimeout(C),
        (C = void 0),
        x?.return(void 0),
        (x = null),
        s.clear(),
        (l.length = 0));
    },
  };
}
var _o, vo;
function yo() {
  return (yo = e(() => {
    (Ze(), He(), Na(), w(), ho(), ro(), (_o = 8), (vo = 8));
  }))();
}
async function bo(
  e,
  {
    backgroundColor: t,
    drawBackground: n,
    outputBounds: r,
    padding: i,
    scale: a = 1,
    mimeType: o = `image/png`,
    maxDimension: s = Ao,
    maxPixelCount: c = jo,
    clipBounds: l,
    textLayoutResources: u,
  } = {},
) {
  let d = wo(u);
  d != null && (await Dt(e, u));
  let f = Et(e, u),
    p = l == null ? null : U(l),
    m = r == null ? null : U(r),
    h = me(f),
    g = m ?? (h == null ? null : p == null ? h : re(h, p));
  if (g == null) return { kind: `empty` };
  if (d == null) return { kind: `unavailable` };
  let _ = Oo(a, 0.01),
    v = ko(i ?? (m == null ? 24 : 0), 0),
    y = Math.max(Math.floor(Oo(s, 1)), 1),
    b = Math.max(Math.floor(Oo(c, 1)), 1),
    x = g.width + v * 2,
    S = g.height + v * 2,
    C = Math.max(1, Math.ceil(x * _)),
    w = Math.max(1, Math.ceil(S * _)),
    T = xo({
      initialScale: _ * Math.min(1, y / C, y / w, Math.sqrt(b / (C * w))),
      maxDimension: y,
      maxPixelCount: b,
      scaledHeight: S,
      scaledWidth: x,
    }),
    E = Math.max(1, Math.ceil(x * T)),
    D = Math.max(1, Math.ceil(S * T));
  if (
    !Number.isFinite(T) ||
    T <= 0 ||
    !Number.isFinite(E) ||
    !Number.isFinite(D) ||
    E > y ||
    D > y ||
    E * D > b
  )
    return { kind: `too-large`, width: E, height: D };
  let O = To(d, E, D),
    k = O?.getContext(`2d`);
  if (O == null || k == null) return { kind: `unavailable` };
  (k.setTransform(T, 0, 0, T, (v - g.x) * T, (v - g.y) * T),
    p != null && (k.beginPath(), k.rect(p.x, p.y, p.width, p.height), k.clip()),
    Rn(k, f, { textLayoutResources: u }));
  let A =
    m == null ? Eo(k, O) : { x: 0, y: 0, width: O.width, height: O.height };
  if (A == null) return { kind: `empty` };
  let j = Math.ceil(v * T),
    M = Math.max(A.x - j, 0),
    N = Math.max(A.y - j, 0),
    P = Math.min(A.x + A.width + j, O.width),
    F = Math.min(A.y + A.height + j, O.height),
    I = P - M,
    L = F - N,
    R = To(d, I, L),
    z = R?.getContext(`2d`);
  if (R == null || z == null) return { kind: `unavailable` };
  let B = {
    x: g.x + M / T - v,
    y: g.y + N / T - v,
    width: I / T,
    height: L / T,
  };
  (t != null && ((z.fillStyle = t), z.fillRect(0, 0, I, L)),
    n != null &&
      (z.save(),
      z.setTransform(T, 0, 0, T, (v - g.x) * T - M, (v - g.y) * T - N),
      n(z, B),
      z.restore()),
    z.drawImage(O, M, N, I, L, 0, 0, I, L));
  let ee = await Do(R, o);
  return ee == null
    ? { kind: `unavailable` }
    : { kind: `success`, blob: ee, width: I, height: L, bounds: B };
}
function xo({
  initialScale: e,
  maxDimension: t,
  maxPixelCount: n,
  scaledHeight: r,
  scaledWidth: i,
}) {
  if (So(i, r, e, t, n)) return e;
  let a = 0,
    o = e;
  for (let e = 0; e < 53; e += 1) {
    let e = (a + o) / 2;
    So(i, r, e, t, n) ? (a = e) : (o = e);
  }
  return a;
}
function So(e, t, n, r, i) {
  if (!Number.isFinite(n) || n <= 0) return !1;
  let a = Math.max(1, Math.ceil(e * n)),
    o = Math.max(1, Math.ceil(t * n));
  return (
    Number.isFinite(a) && Number.isFinite(o) && a <= r && o <= r && a * o <= i
  );
}
function Co() {
  return typeof document > `u` ? null : document;
}
function wo(e) {
  return e == null ? Co() : e.getOwnerDocument();
}
function To(e, t, n) {
  let r = e.createElement(`canvas`);
  return typeof r.getContext == `function`
    ? ((r.width = t), (r.height = n), r)
    : null;
}
function Eo(e, t) {
  let n = e.getImageData(0, 0, t.width, t.height),
    r = t.width,
    i = t.height,
    a = -1,
    o = -1;
  for (let e = 0; e < t.height; e += 1)
    for (let s = 0; s < t.width; s += 1)
      n.data[(e * t.width + s) * 4 + 3] !== 0 &&
        ((r = Math.min(r, s)),
        (a = Math.max(a, s)),
        (i = Math.min(i, e)),
        (o = Math.max(o, e)));
  return a < r || o < i
    ? null
    : { x: r, y: i, width: a - r + 1, height: o - i + 1 };
}
function Do(e, t) {
  return new Promise((n) => {
    if (typeof e.toBlob != `function`) {
      n(null);
      return;
    }
    e.toBlob((e) => {
      n(e);
    }, t);
  });
}
function Oo(e, t) {
  return Number.isFinite(e) && e > 0 ? e : t;
}
function ko(e, t) {
  return Number.isFinite(e) && e >= 0 ? e : t;
}
var Ao, jo;
function Mo() {
  return (Mo = e(() => {
    (He(), hr(), Wt(), (Ao = 2048), (jo = 4e6));
  }))();
}
function No(e) {
  let t = new Map(),
    n = new WeakMap(),
    r = new WeakMap(),
    i = 0,
    a = null,
    o = null,
    s = null,
    c = !1,
    l = !1,
    u = () => {
      (t.clear(), (n = new WeakMap()), (r = new WeakMap()), (i = 0));
    },
    d = () => {
      (o != null && ((o.width = 0), (o.height = 0)), (o = null), (s = null));
    },
    f = () => {
      if (l) return !1;
      let t;
      try {
        t = e?.getOwnerDocument() ?? null;
      } catch {
        return !1;
      }
      t !== a && (d(), u(), (c = !1), (a = t));
      try {
        if (s?.isContextLost?.() === !0)
          throw Error(`Sketch ink canvas context is lost`);
      } catch {
        ((c = !0), d(), u());
      }
      return t != null && !c;
    },
    p = () => {
      if (!f()) return null;
      if (s != null) return s;
      try {
        if (((o = a?.createElement(`canvas`) ?? null), o == null)) return null;
        ((o.width = Ho),
          (o.height = Ho),
          (s = o.getContext(`2d`, { willReadFrequently: !0 })));
      } catch {
        s = null;
      }
      return (s ?? ((c = !0), d()), s);
    },
    m = (e) => {
      if (r.has(e)) return r.get(e);
      let t = fe(e);
      if (t == null || t.width <= 0 || t.height <= 0)
        return (r.set(e, null), null);
      let n = {
        left: t.x - Wo,
        top: t.y - Wo,
        right: t.x + t.width + Wo,
        bottom: t.y + t.height + Wo,
      };
      if (
        !Object.values(n).every(
          (e) => Number.isFinite(e) && Math.abs(e) < 2 ** 53 - 1,
        )
      ) {
        r.set(e, void 0);
        return;
      }
      return (r.set(e, n), n);
    },
    h = (r, a, o) => {
      let s = n.get(r);
      s ?? ((s = i), (i += 1), n.set(r, s));
      let l = `${s}:${a}:${o}`,
        f = t.get(l);
      if (f != null) return (t.delete(l), t.set(l, f), f);
      let m = p();
      if (m == null) return;
      let h;
      try {
        if (m.isContextLost?.() === !0)
          throw Error(`Sketch ink canvas context is lost`);
        (m.setTransform(1, 0, 0, 1, 0, 0), m.clearRect(0, 0, Ho, Ho), m.save());
        try {
          (m.setTransform(1, 0, 0, 1, -a * Ho, -o * Ho),
            zn(m, r, { textLayoutResources: e }));
        } finally {
          m.restore();
        }
        let t = m.getImageData(0, 0, Ho, Ho),
          n = 16384;
        if (m.isContextLost?.() === !0 || t.data.length < n * 4)
          throw Error(`Sketch ink tile readback is unavailable`);
        let i = null;
        for (let e = 0; e < n; e += 1) {
          let r = t.data[e * 4 + 3] ?? 0;
          r !== 0 && ((i ??= new Uint8Array(n)), (i[e] = r));
        }
        h = { alpha: i };
      } catch {
        ((c = !0), d(), u());
        return;
      }
      if ((t.set(l, h), t.size > Uo)) {
        let e = t.keys().next().value;
        e != null && t.delete(e);
      }
      return h;
    };
  return {
    hitTest(e, t, n) {
      if (l) return;
      if (t.length === 0) return !1;
      let r = f(),
        i = m(e);
      if (i == null) return i === void 0 && void 0;
      let a = Number.isFinite(n) ? Math.max(n, 0) / 2 : 0,
        o = null;
      for (let n of t) {
        if (!Number.isFinite(n.x) || !Number.isFinite(n.y)) {
          o = null;
          continue;
        }
        let t = n.breakBefore === !0 ? n : (o ?? n);
        o = n;
        let s = Po(t, n, a),
          c = Io(i, s.bounds);
        if (c == null) continue;
        if (!r) return;
        let l = Math.floor(c.left / Ho),
          u = Math.floor(c.right / Ho),
          d = Math.floor(c.top / Ho),
          f = Math.floor(c.bottom / Ho);
        for (let t = d; t <= f; t += 1)
          for (let n = l; n <= u; n += 1) {
            let r = Fo(n, t),
              i = Io(c, r);
            if (i == null || !Ro(s, i)) continue;
            let a = h(e, n, t);
            if (a == null) return;
            if (a.alpha != null && Lo(a.alpha, r, i, s)) return !0;
          }
      }
      return !1;
    },
    dispose() {
      l || ((l = !0), d(), u(), (a = null));
    },
  };
}
function Po(e, t, n) {
  let r = t.x - e.x,
    i = t.y - e.y;
  return {
    start: e,
    end: t,
    deltaX: r,
    deltaY: i,
    lengthSquared: r * r + i * i,
    radiusSquared: n * n,
    bounds: {
      left: Math.min(e.x, t.x) - n,
      top: Math.min(e.y, t.y) - n,
      right: Math.max(e.x, t.x) + n,
      bottom: Math.max(e.y, t.y) + n,
    },
  };
}
function Fo(e, t) {
  let n = e * Ho,
    r = t * Ho;
  return { left: n, top: r, right: n + Ho, bottom: r + Ho };
}
function Io(e, t) {
  let n = {
    left: Math.max(e.left, t.left),
    top: Math.max(e.top, t.top),
    right: Math.min(e.right, t.right),
    bottom: Math.min(e.bottom, t.bottom),
  };
  return n.right < n.left || n.bottom < n.top ? null : n;
}
function Lo(e, t, n, r) {
  let i = Math.max(0, Math.floor(n.left - t.left)),
    a = Math.min(127, Math.floor(n.right - t.left)),
    o = Math.max(0, Math.floor(n.top - t.top)),
    s = Math.min(127, Math.floor(n.bottom - t.top));
  for (let n = o; n <= s; n += 1)
    for (let o = i; o <= a; o += 1) {
      if (e[n * Ho + o] === 0) continue;
      let i = t.left + o,
        a = t.top + n;
      if (Ro(r, { left: i, top: a, right: i + 1, bottom: a + 1 })) return !0;
    }
  return !1;
}
function Ro(e, t) {
  return Io(e.bounds, t) == null
    ? !1
    : zo(e.start, t) <= e.radiusSquared
      ? !0
      : e.lengthSquared === 0
        ? !1
        : zo(e.end, t) <= e.radiusSquared || Vo(e, t)
          ? !0
          : Bo(t.left, t.top, e) <= e.radiusSquared ||
            Bo(t.right, t.top, e) <= e.radiusSquared ||
            Bo(t.right, t.bottom, e) <= e.radiusSquared ||
            Bo(t.left, t.bottom, e) <= e.radiusSquared;
}
function zo(e, t) {
  let n = Math.max(t.left - e.x, e.x - t.right, 0),
    r = Math.max(t.top - e.y, e.y - t.bottom, 0);
  return n * n + r * r;
}
function Bo(e, t, n) {
  let r =
      ((e - n.start.x) * n.deltaX + (t - n.start.y) * n.deltaY) /
      n.lengthSquared,
    i = Math.max(0, Math.min(r, 1)),
    a = e - n.start.x - i * n.deltaX,
    o = t - n.start.y - i * n.deltaY;
  return a * a + o * o;
}
function Vo(e, t) {
  let n = 0,
    r = 1;
  for (let [i, a, o, s] of [
    [e.start.x, e.deltaX, t.left, t.right],
    [e.start.y, e.deltaY, t.top, t.bottom],
  ]) {
    if (a === 0) {
      if (i < o || i > s) return !1;
      continue;
    }
    let e = (o - i) / a,
      t = (s - i) / a;
    if (
      ((n = Math.max(n, Math.min(e, t))),
      (r = Math.min(r, Math.max(e, t))),
      n > r)
    )
      return !1;
  }
  return !0;
}
var Ho, Uo, Wo;
function Go() {
  return (Go = e(() => {
    (He(), hr(), (Ho = 128), (Uo = 64), (Wo = 1));
  }))();
}
function Ko({
  document: e = Ue(),
  tool: t = `pen`,
  style: n,
  eraserSizePx: r,
  drawingWidthPx: i,
  textSizePx: a,
  textLayoutResources: o,
} = {}) {
  let s = e,
    c = t,
    l = qo(r),
    u = i == null ? void 0 : Yo(i),
    d = a == null ? void 0 : Xo(a),
    f = Jo(Ge({ ...Ye, ...n, ...(t === `text` ? { width: Ye.width } : {}) })),
    p = cn({
      ...f,
      width:
        t === `text` && n?.width != null
          ? d == null
            ? Xo(n.width)
            : n.width
          : 24,
    }),
    m = t === `text` ? p : f,
    h = Xe,
    g = null,
    _ = [],
    v = -1,
    y = null,
    b = !1,
    x = null,
    S = null,
    C = null,
    w = [],
    T = new Set(),
    E = 0,
    D = !1,
    O = Gt(e.objects.map((e) => e.id)),
    k = No(M()),
    A = G();
  function j() {
    return M();
  }
  function M() {
    return w.at(-1)?.resources ?? o;
  }
  function N() {
    return y?.kind === `draw` && y.erasure?.released === !0;
  }
  function P() {
    if (N()) return !1;
    let e = y?.kind === `draw` && y.erasure != null && J();
    return (k.dispose(), (k = No(M())), e);
  }
  function F() {
    return O.allocate();
  }
  function I(e, t) {
    if (t === `text`) {
      let t = cn(e);
      return (
        (p = { ...t, width: Xo(t.width) }),
        (f = { ...f, color: t.color }),
        t
      );
    }
    let n = Ge(e);
    return ((f = Jo(n)), (p = { ...p, color: n.color }), n);
  }
  function L(e = null) {
    return e?.kind === `text` || (e == null && c === `text`)
      ? `text`
      : `drawing`;
  }
  function R(e = c) {
    m = e === `text` ? p : f;
  }
  function z() {
    ((x = null), d != null && (d = Xo(d)), g == null && c === `text` && R());
  }
  function B(e) {
    return ((h = Ke(e)), h);
  }
  function ee(e, t) {
    (`style` in e
      ? (m = I(t ?? e.style, L(e)))
      : e.kind === `comment` && (m = I(t ?? f, `drawing`)),
      e.kind === `text` && B(e.format));
  }
  function V(e) {
    return (
      e != null &&
      e.kind !== `eraser` &&
      (c !== `comment` || e.kind === `comment`)
    );
  }
  function H() {
    return g == null ? null : (s.objects.find((e) => e.id === g) ?? null);
  }
  function te(e) {
    let t = H();
    if (!V(t)) {
      W();
      return;
    }
    ee(t, e);
  }
  function W() {
    ((g = null), R());
  }
  function G() {
    return {
      document: s,
      effectiveDocument: Y(),
      hasPendingTextEdit: x != null,
      activeTool: c,
      eraserSizePx: l,
      drawingWidthPx: u,
      textSizePx: d,
      style: m,
      textFormat: h,
      selectionId: g,
      canUndo: !b && (y != null || v >= 0),
      canRedo: b || (y == null && v < _.length - 1),
      hasActiveGesture: y != null,
      erasurePreview:
        !b && y?.kind === `draw` ? (y.erasure?.document ?? null) : null,
      preview: b ? null : Kt(y, j()),
      snapGuides: Jt(y),
      cursor: Zt({
        activeGesture: y,
        activeTool: c,
        document: s,
        hoverInput: S,
        selectionId: g,
        hitTestText: K,
      }),
    };
  }
  function K(e, t, n) {
    return k.hitTest(e, [t], Math.max(n, 0) * 2);
  }
  function q() {
    if (E > 0) {
      D = !0;
      return;
    }
    A = G();
    for (let e of Array.from(T)) e();
  }
  function J() {
    if (y == null) return !1;
    let e = y;
    return ((y = null), (b = !1), e.kind === `draw` && e.erasure?.cancel(), !0);
  }
  function ne(
    e,
    t = g,
    { historyGroup: n, styleBefore: r = m, apply: i = !0 } = {},
  ) {
    if ((J(), e === s)) return (q(), !1);
    let a =
        c === `comment` && t != null && !V(e.objects.find((e) => e.id === t))
          ? null
          : t,
      o = _[v];
    if (n != null && v === _.length - 1 && o?.historyGroup === n) {
      let t = [..._];
      ((t[v] = { ...o, after: e, selectionAfter: a, styleAfter: m }), (_ = t));
    } else {
      let t = {
        before: s,
        after: e,
        selectionBefore: g,
        selectionAfter: a,
        styleBefore: r,
        styleAfter: m,
        historyGroup: n,
      };
      ((_ = [..._.slice(0, v + 1), t]), (v += 1));
    }
    return (i ? ((s = e), (g = a)) : --v, q(), !0);
  }
  function re(e, t) {
    if (((s = e[t]), c !== `select` && c !== `comment`)) {
      W();
      return;
    }
    ((g = t === `before` ? e.selectionBefore : e.selectionAfter),
      te(t === `before` ? e.styleBefore : e.styleAfter));
  }
  function oe(e, t) {
    let n = s.objects.findIndex((t) => t.id === e);
    if (n < 0) return s;
    let r = s.objects[n];
    if (r == null) return s;
    let i = t(r);
    if (Zo(r, i)) return s;
    let a = [...s.objects];
    return ((a[n] = i), Ue(a));
  }
  function Y() {
    if (x == null) return s;
    let { input: e } = x,
      t = se(x);
    if (e.objectId == null) return t == null ? s : Ue([...s.objects, t]);
    let n = s.objects.findIndex(
      (t) => t.id === e.objectId && t.kind === `text`,
    );
    if (n < 0) return s;
    if (t == null) return Ue(s.objects.filter((e, t) => t !== n));
    let r = s.objects[n];
    if (r == null || Zo(r, t)) return s;
    let i = [...s.objects];
    return ((i[n] = t), Ue(i));
  }
  function se(e) {
    let { input: t, objectId: n } = e,
      r =
        t.objectId == null
          ? null
          : (s.objects.find((e) => e.id === t.objectId && e.kind === `text`) ??
            null);
    if (t.objectId != null && r?.kind !== `text`) return null;
    let i = bt(t.text);
    if (i.length === 0) return null;
    let a = r?.kind === `text` ? r : null;
    return Z({
      ...a,
      id: n,
      kind: `text`,
      text: i,
      bounds: t.bounds,
      ...(t.minHeight == null ? {} : { minHeight: t.minHeight }),
      ...(t.padding == null ? {} : { padding: t.padding }),
      style: cn({ ...(a?.style ?? m), ...t.style }),
      format: Ke({ ...(a?.format ?? h), ...t.format }),
    });
  }
  function Z(e) {
    return ln(e, C, j());
  }
  function ce() {
    if (N()) return !1;
    let e = !1,
      t = s.objects.map((t) => {
        if (t.kind !== `text`) return t;
        let n = Z(t);
        return (Zo(t, n) || (e = !0), n);
      });
    if (e) {
      J();
      let e = s,
        n = Ue(t);
      (Q(e, n), (s = n));
    }
    return e;
  }
  function Q(e, t) {
    let n = _[v],
      r = _[v + 1];
    if (n?.after !== e && r?.before !== e) return;
    let i = [..._];
    (n?.after === e && (i[v] = { ...n, after: t }),
      r?.before === e && (i[v + 1] = { ...r, before: t }),
      (_ = i));
  }
  function le(e) {
    let t = e.sample?.timestamp;
    return t != null && Number.isFinite(t) ? t : null;
  }
  function ue(e, t) {
    let n = t.snapTolerance ?? t.tolerance * 0.6;
    return {
      kind: `move`,
      pointerId: t.pointerId,
      objectId: e.id,
      originalObject: e,
      start: t.point,
      current: t.point,
      hasPointerMove: !1,
      snapGuides: [],
      initialSnapOffsets: fa(s, e, n),
      releasedInitialSnapAxes: { x: !1, y: !1 },
    };
  }
  function de() {
    let e = y;
    if (e == null) return !1;
    if (e.kind === `draw` && e.erasure != null)
      return (e.erasure.released || (e.erasure.finish(), q()), !0);
    if (e.kind === `resize` && !e.hasPointerMove) return (J(), q(), !0);
    let t = Kt(e, j());
    if (t == null) return (J(), q(), !0);
    if (e.kind === `draw`) {
      if (pn(e.tool) && !mn(t.object, 2 / e.viewportScale))
        return (J(), q(), !0);
      let n = pn(e.tool) ? t.object.id : null,
        r = m;
      return (
        n != null && ((c = `select`), ee(t.object)),
        ne(Ue([...s.objects, t.object]), n, { styleBefore: r })
      );
    }
    let n = oe(e.objectId, () => t.object),
      r = m;
    return (
      `style` in t.object && (m = I(t.object.style, L(t.object))),
      ne(n, e.objectId, { styleBefore: r })
    );
  }
  function fe(e) {
    if (((S = Yt(e)), y == null))
      return (
        Zt({
          activeGesture: y,
          activeTool: c,
          document: s,
          hoverInput: S,
          selectionId: g,
          hitTestText: K,
        }) !== A.cursor && q(),
        !1
      );
    if (y.pointerId !== e.pointerId) return !1;
    if (
      y.kind !== `draw` &&
      !y.hasPointerMove &&
      X(y.current, e.point) <= e.tolerance * 0.2
    )
      return !0;
    if (y.kind === `draw`) {
      if (y.erasure?.released === !0) return !0;
      let t = le(e);
      if (
        t != null &&
        y.latestSampleTimestamp != null &&
        t < y.latestSampleTimestamp
      )
        return !0;
      t != null && (y.latestSampleTimestamp = t);
      let n = e.surfaceBounds ?? C;
      y.surfaceBounds = n;
      let r = y.tool === `pen` || y.tool === `eraser`;
      if (r && n != null && !ae(n, e.point))
        return ((y.pointerWasOutside = !0), !0);
      let i = yn(e.point, n),
        a = r && y.pointerWasOutside,
        o = i;
      if (y.tool === `pen` && y.strokePressure != null) {
        let t = a
          ? (Hi(e) ?? y.strokePressure)
          : Ui(y.strokePressure, e, y.style.width * y.viewportScale);
        ((y.strokePressure = t), (o = Wi(i, t.pressure)));
      }
      if (((y.current = o), (y.shiftKey = e.shiftKey === !0), a))
        (y.points.push({ ...o, breakBefore: !0 }), (y.pointerWasOutside = !1));
      else {
        let e = y.points[y.points.length - 1];
        if (e == null) y.points.push(o);
        else if (X(e, o) >= 0.5 / y.viewportScale)
          (y.tool === `pen` &&
            y.points.length === 1 &&
            y.strokePressure?.source === `speed` &&
            (y.points[0] = Wi(e, o.pressure)),
            y.points.push(o));
        else if (
          y.tool === `pen` &&
          o.pressure != null &&
          o.pressure !== e.pressure
        )
          y.points[y.points.length - 1] = { ...e, pressure: o.pressure };
        else if (y.tool === `eraser`) return !0;
      }
      y.erasure?.append(y.points);
    } else if (y.kind === `move`) {
      let t = e.surfaceBounds ?? C,
        n = { x: e.point.x - y.start.x, y: e.point.y - y.start.y };
      y.hasPointerMove = !0;
      let r = e.snapTolerance ?? e.tolerance * 0.6,
        i = sn(y.originalObject, n, t, e.viewportScale);
      y.releasedInitialSnapAxes = {
        x:
          y.releasedInitialSnapAxes.x ||
          (y.initialSnapOffsets.x != null &&
            Math.abs(i.x - y.initialSnapOffsets.x) > r),
        y:
          y.releasedInitialSnapAxes.y ||
          (y.initialSnapOffsets.y != null &&
            Math.abs(i.y - y.initialSnapOffsets.y) > r),
      };
      let a =
          y.originalObject.kind === `text` && e.altKey !== !0
            ? pa({
                document: s,
                object: y.originalObject,
                delta: i,
                tolerance: r,
                suppressAxes: {
                  x:
                    y.initialSnapOffsets.x != null &&
                    !y.releasedInitialSnapAxes.x,
                  y:
                    y.initialSnapOffsets.y != null &&
                    !y.releasedInitialSnapAxes.y,
                },
              })
            : { delta: i, guides: [] },
        o = sn(y.originalObject, a.delta, t, e.viewportScale);
      ((y.current = vn(y.start, o)), (y.snapGuides = ma(a.guides, a.delta, o)));
    } else
      ((y.current = e.point),
        (y.hasPointerMove = !0),
        (y.surfaceBounds = e.surfaceBounds ?? C));
    return (q(), !0);
  }
  function pe(e) {
    let t = !1;
    E += 1;
    try {
      for (let n of e) t = fe(n) || t;
    } finally {
      (--E, E === 0 && D && ((D = !1), q()));
    }
    return t;
  }
  function me(e) {
    if (y != null) return !1;
    S = Yt(e);
    let t = e.surfaceBounds ?? C;
    if (c === `text`) return !1;
    if (c !== `select` && c !== `comment`) {
      c === `eraser` && P();
      let n = yn(e.point, t),
        r = c === `pen` ? Hi(e) : null,
        i = c === `pen` ? Wi(n, r?.pressure) : n,
        a =
          e.viewportScale != null &&
          Number.isFinite(e.viewportScale) &&
          e.viewportScale > 0
            ? e.viewportScale
            : 1,
        o = {
          kind: `draw`,
          pointerId: e.pointerId,
          tool: c,
          id: F(),
          start: i,
          points: [i],
          current: i,
          viewportScale: a,
          style:
            c === `eraser`
              ? { ...m, width: l / a }
              : u == null
                ? Jo(m)
                : { ...m, width: u / a },
          shiftKey: e.shiftKey === !0,
          pointerWasOutside: !1,
          latestSampleTimestamp: le(e),
          surfaceBounds: t,
          strokePressure: r,
        };
      if (((y = o), c === `eraser`)) {
        let e = s,
          t = go(e, {
            width: o.style.width,
            viewportScale: a,
            glyphHitTester: k,
            allocateObjectId: F,
            onPreview() {
              y === o && o.erasure === t && s === e && q();
            },
            onComplete(n) {
              y === o &&
                o.erasure === t &&
                s === e &&
                (ne(n, null, { apply: !b }), P(), ce() && q());
            },
          });
        ((o.erasure = t), t.append(o.points));
      }
      return (W(), q(), !0);
    }
    let n = Xt({ document: s, selectionId: g, hoverInput: S, hitTestText: K });
    return c === `comment` && (n.kind !== `move` || n.object.kind !== `comment`)
      ? !1
      : n.kind === `resize`
        ? ((y = {
            kind: `resize`,
            pointerId: e.pointerId,
            objectId: n.object.id,
            originalObject: n.object,
            handle: n.handle,
            current: e.point,
            pointerOffset: n.pointerOffset,
            hasPointerMove: !1,
            surfaceBounds: t,
          }),
          q(),
          !0)
        : n.kind === `move`
          ? (g !== n.object.id && (ee(n.object), (g = n.object.id)),
            (y = ue(n.object, e)),
            q(),
            !0)
          : (W(), q(), !0);
  }
  function he(e) {
    if (y == null || y.pointerId !== e.pointerId) return !1;
    let t = !0;
    return (
      (y.kind === `move` || y.kind === `resize`) &&
        (t = !y.hasPointerMove && X(y.current, e.point) > e.tolerance * 0.2),
      t && fe(e),
      de()
    );
  }
  return {
    getSnapshot() {
      return A;
    },
    subscribe(e) {
      T.add(e);
      let t = !0;
      return () => {
        t && ((t = !1), T.delete(e));
      };
    },
    attachTextLayoutResources(e) {
      let t = { resources: e };
      w.push(t);
      let n = P(),
        r = ce();
      (n || r || x != null || y != null) && q();
      let i = !0;
      return () => {
        if (!i) return;
        i = !1;
        let e = w.indexOf(t);
        if (e < 0) return;
        let n = e === w.length - 1;
        if ((w.splice(e, 1), !n)) return;
        let r = P(),
          a = ce();
        (r || a || x != null || y != null) && q();
      };
    },
    setPendingTextEdit(e) {
      if (e == null) {
        if (x == null) return;
        (J(), z(), q());
        return;
      }
      let t = {
          ...e,
          text: bt(e.text),
          bounds: U(e.bounds),
          style: e.style == null ? void 0 : { ...e.style },
          format: e.format == null ? void 0 : { ...e.format },
        },
        n = {
          input: t,
          objectId:
            t.objectId ??
            (x != null && x.input.objectId == null ? x.objectId : F()),
        };
      (x != null && Qo(x, n)) || (J(), (x = n), q());
    },
    commitPendingTextEdit() {
      if (x == null) return !1;
      let e = Y(),
        t = se(x),
        n = x.input.objectId,
        r = t == null && n != null && g === n,
        i = m;
      (z(), J(), (c = `select`), t == null ? r && R() : ee(t));
      let a = t?.id ?? (r ? null : g);
      return e === s ? ((g = a), q(), !1) : ne(e, a, { styleBefore: i });
    },
    discardPendingTextEdit() {
      return x != null && (J(), z(), q(), !0);
    },
    setTool(e) {
      let t = !N() && J();
      if (c === e) {
        t && q();
        return;
      }
      (e === `text`
        ? ((m = { ...p, color: m.color }), (p = m))
        : e === `select`
          ? (g ?? R(e))
          : ((m = { ...f, color: m.color }), (f = m)),
        (c = e),
        e !== `select` &&
          (e !== `comment` || H()?.kind !== `comment`) &&
          (g = null),
        q());
    },
    setEraserSize(e) {
      let t = qo(e);
      t !== l && ((l = t), q());
    },
    setDrawingWidth(e) {
      let t = Yo(e);
      t !== u && ((u = t), q());
    },
    setTextSize(e) {
      let t = x == null ? Xo(e) : vt(e);
      t !== d && ((d = t), q());
    },
    setStyle(e, { historyGroup: t } = {}) {
      let n = g,
        r = H(),
        i = L(r),
        a = {
          ...m,
          ...e,
          ...(c === `comment` || r?.kind === `comment` || r?.kind === `ink`
            ? { width: m.width }
            : {}),
        },
        o =
          i === `text`
            ? cn({
                ...a,
                ...(d == null && r == null && x == null && e.width != null
                  ? { width: Xo(a.width) }
                  : {}),
              })
            : Ge(a),
        s = r?.kind === `text` ? fn(r, o, C, j()) : r == null ? o : dn(r, o, C);
      if (s.color === m.color && s.width === m.width) return;
      let l = m;
      if (
        ((m = I(s, i)),
        r == null && i === `drawing` && (m = f),
        n != null && r != null && `style` in r)
      ) {
        ne(
          oe(n, (e) =>
            `style` in e
              ? e.kind === `text`
                ? Z({ ...e, style: m })
                : { ...e, style: m }
              : e,
          ),
          g,
          { historyGroup: t, styleBefore: l },
        );
        return;
      }
      q();
    },
    setTextFormat(e, { historyGroup: t } = {}) {
      let n = Ke({ ...h, ...e });
      if ($o(n, h)) return;
      h = n;
      let r = H();
      if (r?.kind !== `text`) {
        q();
        return;
      }
      let i = m,
        a = ln({ ...r, format: h }, null, j()),
        o = Z({ ...a, style: fn(a, a.style, C, j()) }),
        s = oe(r.id, (e) => (e.kind === `text` ? o : e));
      ((m = I(o.style, `text`)),
        ne(s, r.id, { historyGroup: t, styleBefore: i }));
    },
    insertTextBox({ text: e, bounds: t, style: n, format: r }) {
      let i = bt(e);
      if (i.length === 0) return null;
      let a = Z({
        id: F(),
        kind: `text`,
        text: i,
        bounds: t,
        style: cn({ ...m, ...n }),
        format: Ke({ ...h, ...r }),
      });
      return (
        (m = I(a.style, `text`)),
        (h = B(a.format)),
        (c = `select`),
        ne(Ue([...s.objects, a]), a.id) ? a.id : null
      );
    },
    insertComment({ text: e, bounds: t }) {
      let n = e.trim(),
        r = U(t);
      if (
        n.length === 0 ||
        !Object.values(r).every(Number.isFinite) ||
        r.width === 0 ||
        r.height === 0
      )
        return null;
      let i = { id: F(), kind: `comment`, text: n, bounds: r },
        a = m;
      return (
        ee(i),
        c !== `comment` && (c = `select`),
        ne(Ue([...s.objects, i]), i.id, { styleBefore: a }) ? i.id : null
      );
    },
    updateComment(e, t) {
      let n = t.trim();
      if (n.length === 0) return !1;
      let r = oe(e, (e) => (e.kind === `comment` ? { ...e, text: n } : e));
      return r !== s && ne(r);
    },
    pasteObject(e, { offset: t = { x: 12, y: 12 } } = {}) {
      if (e.kind === `eraser` || N()) return null;
      J();
      let n = an(e, F()),
        r = rn(n, on(n, t, C)),
        i = r.kind === `text` ? Z(r) : r,
        a = m;
      return (
        V(i) && ee(i),
        c !== `comment` && (c = `select`),
        ne(Ue([...s.objects, i]), i.id, { styleBefore: a }) ? i.id : null
      );
    },
    updateTextBox(e, { text: t, bounds: n }, { historyGroup: r } = {}) {
      return ne(
        oe(e, (e) =>
          e.kind === `text`
            ? Z({ ...e, text: bt(t), bounds: n ?? e.bounds })
            : e,
        ),
        e,
        { historyGroup: r },
      );
    },
    selectObject(e) {
      let t = s.objects.find((t) => t.id === e);
      return !V(t) || N() ? !1 : (J(), ee(t), (g = t.id), q(), !0);
    },
    deleteObject(e) {
      let t = s.objects.filter((t) => t.id !== e);
      if (t.length === s.objects.length) return !1;
      let n = g === e,
        r = m;
      return (n && R(), ne(Ue(t), n ? null : g, { styleBefore: r }));
    },
    getObjectAtPoint(e, t = 0, n = {}) {
      let r = Xt({
        document: s,
        selectionId: g,
        hitTestText: K,
        hoverInput: { ...n, point: e, tolerance: t },
      });
      return r.kind === `clear` ? null : r.object;
    },
    clearSelection() {
      g != null && (W(), q());
    },
    deleteSelection() {
      if (g == null) return !1;
      let e = s.objects.filter((e) => e.id !== g);
      if (e.length === s.objects.length) return (W(), q(), !1);
      let t = m;
      return (R(), ne(Ue(e), null, { styleBefore: t }));
    },
    clear() {
      if (s.objects.length === 0 && x == null && y == null) return !1;
      let e = m;
      return (
        J(),
        z(),
        R(),
        s.objects.length === 0
          ? ((g = null), q(), !0)
          : ne(Ue(), null, { styleBefore: e })
      );
    },
    undo() {
      if (N()) return !b && ((b = !0), q(), !0);
      if (J()) return (q(), !0);
      let e = _[v];
      return e != null && (re(e, `before`), --v, q(), !0);
    },
    redo() {
      if (N()) return b ? ((b = !1), q(), !0) : !1;
      let e = J(),
        t = _[v + 1];
      return t == null ? (e && q(), !1) : (re(t, `after`), (v += 1), q(), !0);
    },
    replaceDocument(e, { preserveHistory: t = !1 } = {}) {
      (J(),
        z(),
        (s = e),
        O.reserve(e.objects.map((e) => e.id)),
        W(),
        t || ((_ = []), (v = -1)),
        q());
    },
    setSurfaceBounds(e) {
      let t = P(),
        n = e == null ? null : U(e),
        r = !ie(C, n);
      (r && (C = n), (ce() || (r && x != null) || t) && q());
    },
    nudgeSelection(e, { historyGroup: t, viewportScale: n } = {}) {
      let r = H();
      return !V(r) ||
        (c !== `select` && c !== `comment` && r.kind === `comment`)
        ? !1
        : ne(
            oe(r.id, (t) => rn(t, sn(t, e, C, n))),
            r.id,
            { historyGroup: t },
          );
    },
    pointerDown: me,
    pointerMove: fe,
    pointerMoves: pe,
    pointerUp: he,
    pointerCommit(e) {
      return y == null || (e != null && y.pointerId !== e) ? !1 : de();
    },
    pointerCancel(e, { preserveReleasedErasure: t = !1 } = {}) {
      return y == null || (e != null && y.pointerId !== e) || (t && N())
        ? !1
        : (J(), q(), !0);
    },
    pointerLeave() {
      ((S = null),
        Zt({
          activeGesture: y,
          activeTool: c,
          document: s,
          hoverInput: S,
          selectionId: g,
          hitTestText: K,
        }) !== A.cursor && q());
    },
    export(e = {}) {
      return y == null
        ? bo(Y(), {
            ...e,
            clipBounds: e.clipBounds ?? C ?? void 0,
            textLayoutResources: M(),
          })
        : Promise.resolve({ kind: `busy` });
    },
  };
}
function qo(e) {
  return Math.min(Math.max(e != null && Number.isFinite(e) ? e : 32, 4), 96);
}
function Jo(e) {
  return { ...e, width: Math.min(48, Math.max(2, e.width)) };
}
function Yo(e) {
  return Math.min(Math.max(Number.isFinite(e) ? e : 1, 1), 32);
}
function Xo(e) {
  return Math.min(Math.max(Number.isFinite(e) ? e : 24, 8), 128);
}
function Zo(e, t) {
  return e === t
    ? !0
    : e.kind === `ink` && t.kind === `ink`
      ? e.id === t.id &&
        e.coverage === t.coverage &&
        ie(e.bounds, t.bounds) &&
        e.style.color === t.style.color &&
        e.style.width === t.style.width
      : JSON.stringify(e) === JSON.stringify(t);
}
function Qo(e, t) {
  return (
    e.objectId === t.objectId &&
    JSON.stringify(e.input) === JSON.stringify(t.input)
  );
}
function $o(e, t) {
  return (
    e.bold === t.bold && e.italic === t.italic && e.underline === t.underline
  );
}
function es() {
  return (es = e(() => {
    (Ze(), Ln(), da(), Aa(), yo(), Mo(), He(), Go(), Wt());
  }))();
}
function ts() {
  return (ts = e(() => {
    (Vi(), Ze(), es(), Mo(), He(), Wt(), Dr());
  }))();
}
export {
  Mo as a,
  Dr as c,
  We as d,
  Ze as f,
  He as h,
  bo as i,
  Tr as l,
  le as m,
  Ko as n,
  qr as o,
  ue as p,
  es as r,
  Vi as s,
  ts as t,
  Wt as u,
};
//# sourceMappingURL=sketch-df4e03bdab5b.js.map
