const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./lottie_light-edbe5b17af6e.js",
      "./rolldown-runtime-2d059c5e81f4.js",
    ]),
) => i.map((i) => d[i]);
import {
  a as e,
  n as t,
  o as n,
  r,
  t as i,
} from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as a, Qun as o } from "./app-shared-122c56612a72.js";
var s = i((e, t) => {
    t.path = `valdi_core/src/tslib.js`;
    var n,
      r,
      i,
      a,
      o,
      s,
      c,
      l,
      u,
      d,
      f,
      p,
      m,
      h,
      g,
      _,
      v,
      y,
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
      M;
    (function (e) {
      var n =
        typeof global == `object`
          ? global
          : typeof self == `object`
            ? self
            : typeof this == `object`
              ? this
              : {};
      typeof define == `function` && define.amd
        ? define(`tslib`, [`exports`], function (t) {
            e(r(n, r(t)));
          })
        : typeof t == `object` && typeof t.exports == `object`
          ? e(r(n, r(t.exports)))
          : e(r(n));
      function r(e, t) {
        return (
          e !== n &&
            (typeof Object.create == `function`
              ? Object.defineProperty(e, "__esModule", { value: !0 })
              : (e.__esModule = !0)),
          function (n, r) {
            return (e[n] = t ? t(n, r) : r);
          }
        );
      }
    })(function (e) {
      var t =
        Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array &&
          function (e, t) {
            e.__proto__ = t;
          }) ||
        function (e, t) {
          for (var n in t)
            Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
        };
      ((n = function (e, n) {
        if (typeof n != `function` && n !== null)
          throw TypeError(
            `Class extends value ` +
              String(n) +
              ` is not a constructor or null`,
          );
        t(e, n);
        function r() {
          this.constructor = e;
        }
        e.prototype =
          n === null
            ? Object.create(n)
            : ((r.prototype = n.prototype), new r());
      }),
        (r =
          Object.assign ||
          function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++)
              for (var i in ((t = arguments[n]), t))
                Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
            return e;
          }),
        (i = function (e, t) {
          var n = {};
          for (var r in e)
            Object.prototype.hasOwnProperty.call(e, r) &&
              t.indexOf(r) < 0 &&
              (n[r] = e[r]);
          if (e != null && typeof Object.getOwnPropertySymbols == `function`)
            for (
              var i = 0, r = Object.getOwnPropertySymbols(e);
              i < r.length;
              i++
            )
              t.indexOf(r[i]) < 0 &&
                Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
                (n[r[i]] = e[r[i]]);
          return n;
        }),
        (a = function (e, t, n, r) {
          var i = arguments.length,
            a =
              i < 3
                ? t
                : r === null
                  ? (r = Object.getOwnPropertyDescriptor(t, n))
                  : r,
            o;
          if (
            typeof Reflect == `object` &&
            typeof Reflect.decorate == `function`
          )
            a = Reflect.decorate(e, t, n, r);
          else
            for (var s = e.length - 1; s >= 0; s--)
              (o = e[s]) &&
                (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
          return (i > 3 && a && Object.defineProperty(t, n, a), a);
        }),
        (o = function (e, t) {
          return function (n, r) {
            t(n, r, e);
          };
        }),
        (s = function (e, t, n, r, i, a) {
          function o(e) {
            if (e !== void 0 && typeof e != `function`)
              throw TypeError(`Function expected`);
            return e;
          }
          for (
            var s = r.kind,
              c = s === `getter` ? `get` : s === `setter` ? `set` : `value`,
              l = !t && e ? (r.static ? e : e.prototype) : null,
              u = t || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}),
              d,
              f = !1,
              p = n.length - 1;
            p >= 0;
            p--
          ) {
            var m = {};
            for (var h in r) m[h] = h === `access` ? {} : r[h];
            for (var h in r.access) m.access[h] = r.access[h];
            m.addInitializer = function (e) {
              if (f)
                throw TypeError(
                  `Cannot add initializers after decoration has completed`,
                );
              a.push(o(e || null));
            };
            var g = (0, n[p])(
              s === `accessor` ? { get: u.get, set: u.set } : u[c],
              m,
            );
            if (s === `accessor`) {
              if (g === void 0) continue;
              if (typeof g != `object` || !g)
                throw TypeError(`Object expected`);
              ((d = o(g.get)) && (u.get = d),
                (d = o(g.set)) && (u.set = d),
                (d = o(g.init)) && i.unshift(d));
            } else (d = o(g)) && (s === `field` ? i.unshift(d) : (u[c] = d));
          }
          (l && Object.defineProperty(l, r.name, u), (f = !0));
        }),
        (c = function (e, t, n) {
          for (var r = arguments.length > 2, i = 0; i < t.length; i++)
            n = r ? t[i].call(e, n) : t[i].call(e);
          return r ? n : void 0;
        }),
        (l = function (e) {
          return typeof e == `symbol` ? e : `${e}`;
        }),
        (u = function (e, t, n) {
          return (
            typeof t == `symbol` &&
              (t = t.description ? `[${t.description}]` : ``),
            Object.defineProperty(e, "name", {
              configurable: !0,
              value: n ? `${n} ${t}` : t,
            })
          );
        }),
        (d = function (e, t) {
          if (
            typeof Reflect == `object` &&
            typeof Reflect.metadata == `function`
          )
            return Reflect.metadata(e, t);
        }),
        (f = function (e, t, n, r) {
          function i(e) {
            return e instanceof n
              ? e
              : new n(function (t) {
                  t(e);
                });
          }
          return new (n ||= Promise)(function (n, a) {
            function o(e) {
              try {
                c(r.next(e));
              } catch (e) {
                a(e);
              }
            }
            function s(e) {
              try {
                c(r.throw(e));
              } catch (e) {
                a(e);
              }
            }
            function c(e) {
              e.done ? n(e.value) : i(e.value).then(o, s);
            }
            c((r = r.apply(e, t || [])).next());
          });
        }),
        (p = function (e, t) {
          var n = {
              label: 0,
              sent: function () {
                if (a[0] & 1) throw a[1];
                return a[1];
              },
              trys: [],
              ops: [],
            },
            r,
            i,
            a,
            o = { next: s(0), throw: s(1), return: s(2) };
          return (
            typeof Symbol == `function` &&
              (o[Symbol.iterator] = function () {
                return this;
              }),
            o
          );
          function s(e) {
            return function (t) {
              return c([e, t]);
            };
          }
          function c(s) {
            if (r) throw TypeError(`Generator is already executing.`);
            for (; o && ((o = 0), s[0] && (n = 0)), n; )
              try {
                if (
                  ((r = 1),
                  i &&
                    (a =
                      s[0] & 2
                        ? i.return
                        : s[0]
                          ? i.throw || ((a = i.return) && a.call(i), 0)
                          : i.next) &&
                    !(a = a.call(i, s[1])).done)
                )
                  return a;
                switch (((i = 0), a && (s = [s[0] & 2, a.value]), s[0])) {
                  case 0:
                  case 1:
                    a = s;
                    break;
                  case 4:
                    return (n.label++, { value: s[1], done: !1 });
                  case 5:
                    (n.label++, (i = s[1]), (s = [0]));
                    continue;
                  case 7:
                    ((s = n.ops.pop()), n.trys.pop());
                    continue;
                  default:
                    if (
                      ((a = n.trys),
                      !(a = a.length > 0 && a[a.length - 1]) &&
                        (s[0] === 6 || s[0] === 2))
                    ) {
                      n = 0;
                      continue;
                    }
                    if (s[0] === 3 && (!a || (s[1] > a[0] && s[1] < a[3]))) {
                      n.label = s[1];
                      break;
                    }
                    if (s[0] === 6 && n.label < a[1]) {
                      ((n.label = a[1]), (a = s));
                      break;
                    }
                    if (a && n.label < a[2]) {
                      ((n.label = a[2]), n.ops.push(s));
                      break;
                    }
                    (a[2] && n.ops.pop(), n.trys.pop());
                    continue;
                }
                s = t.call(e, n);
              } catch (e) {
                ((s = [6, e]), (i = 0));
              } finally {
                r = a = 0;
              }
            if (s[0] & 5) throw s[1];
            return { value: s[0] ? s[1] : void 0, done: !0 };
          }
        }),
        (m = function (e, t) {
          for (var n in e)
            n !== "default" &&
              !Object.prototype.hasOwnProperty.call(t, n) &&
              A(t, e, n);
        }),
        (A = Object.create
          ? function (e, t, n, r) {
              r === void 0 && (r = n);
              var i = Object.getOwnPropertyDescriptor(t, n);
              ((!i ||
                (`get` in i ? !t.__esModule : i.writable || i.configurable)) &&
                (i = {
                  enumerable: !0,
                  get: function () {
                    return t[n];
                  },
                }),
                Object.defineProperty(e, r, i));
            }
          : function (e, t, n, r) {
              (r === void 0 && (r = n), (e[r] = t[n]));
            }),
        (h = function (e) {
          var t = typeof Symbol == `function` && Symbol.iterator,
            n = t && e[t],
            r = 0;
          if (n) return n.call(e);
          if (e && typeof e.length == `number`)
            return {
              next: function () {
                return (
                  e && r >= e.length && (e = void 0),
                  { value: e && e[r++], done: !e }
                );
              },
            };
          throw TypeError(
            t ? `Object is not iterable.` : `Symbol.iterator is not defined.`,
          );
        }),
        (g = function (e, t) {
          var n = typeof Symbol == `function` && e[Symbol.iterator];
          if (!n) return e;
          var r = n.call(e),
            i,
            a = [],
            o;
          try {
            for (; (t === void 0 || t-- > 0) && !(i = r.next()).done; )
              a.push(i.value);
          } catch (e) {
            o = { error: e };
          } finally {
            try {
              i && !i.done && (n = r.return) && n.call(r);
            } finally {
              if (o) throw o.error;
            }
          }
          return a;
        }),
        (_ = function () {
          for (var e = [], t = 0; t < arguments.length; t++)
            e = e.concat(g(arguments[t]));
          return e;
        }),
        (v = function () {
          for (var e = 0, t = 0, n = arguments.length; t < n; t++)
            e += arguments[t].length;
          for (var r = Array(e), i = 0, t = 0; t < n; t++)
            for (var a = arguments[t], o = 0, s = a.length; o < s; o++, i++)
              r[i] = a[o];
          return r;
        }),
        (y = function (e, t, n) {
          if (n || arguments.length === 2)
            for (var r = 0, i = t.length, a; r < i; r++)
              (a || !(r in t)) &&
                ((a ||= Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
          return e.concat(a || Array.prototype.slice.call(t));
        }),
        (b = function (e) {
          return this instanceof b ? ((this.v = e), this) : new b(e);
        }),
        (x = function (e, t, n) {
          if (!Symbol.asyncIterator)
            throw TypeError(`Symbol.asyncIterator is not defined.`);
          var r = n.apply(e, t || []),
            i,
            a = [];
          return (
            (i = {}),
            o(`next`),
            o(`throw`),
            o(`return`),
            (i[Symbol.asyncIterator] = function () {
              return this;
            }),
            i
          );
          function o(e) {
            r[e] &&
              (i[e] = function (t) {
                return new Promise(function (n, r) {
                  a.push([e, t, n, r]) > 1 || s(e, t);
                });
              });
          }
          function s(e, t) {
            try {
              c(r[e](t));
            } catch (e) {
              d(a[0][3], e);
            }
          }
          function c(e) {
            e.value instanceof b
              ? Promise.resolve(e.value.v).then(l, u)
              : d(a[0][2], e);
          }
          function l(e) {
            s(`next`, e);
          }
          function u(e) {
            s(`throw`, e);
          }
          function d(e, t) {
            (e(t), a.shift(), a.length && s(a[0][0], a[0][1]));
          }
        }),
        (S = function (e) {
          var t = {},
            n;
          return (
            r(`next`),
            r(`throw`, function (e) {
              throw e;
            }),
            r(`return`),
            (t[Symbol.iterator] = function () {
              return this;
            }),
            t
          );
          function r(r, i) {
            t[r] = e[r]
              ? function (t) {
                  return (n = !n)
                    ? { value: b(e[r](t)), done: !1 }
                    : i
                      ? i(t)
                      : t;
                }
              : i;
          }
        }),
        (C = function (e) {
          if (!Symbol.asyncIterator)
            throw TypeError(`Symbol.asyncIterator is not defined.`);
          var t = e[Symbol.asyncIterator],
            n;
          return t
            ? t.call(e)
            : ((e = typeof h == `function` ? h(e) : e[Symbol.iterator]()),
              (n = {}),
              r(`next`),
              r(`throw`),
              r(`return`),
              (n[Symbol.asyncIterator] = function () {
                return this;
              }),
              n);
          function r(t) {
            n[t] =
              e[t] &&
              function (n) {
                return new Promise(function (r, a) {
                  ((n = e[t](n)), i(r, a, n.done, n.value));
                });
              };
          }
          function i(e, t, n, r) {
            Promise.resolve(r).then(function (t) {
              e({ value: t, done: n });
            }, t);
          }
        }),
        (w = function (e, t) {
          return (
            Object.defineProperty
              ? Object.defineProperty(e, "raw", { value: t })
              : (e.raw = t),
            e
          );
        }));
      var N = Object.create
        ? function (e, t) {
            Object.defineProperty(e, "default", { enumerable: !0, value: t });
          }
        : function (e, t) {
            e.default = t;
          };
      ((T = function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null)
          for (var n in e)
            n !== "default" &&
              Object.prototype.hasOwnProperty.call(e, n) &&
              A(t, e, n);
        return (N(t, e), t);
      }),
        (E = function (e) {
          return e && e.__esModule ? e : { default: e };
        }),
        (D = function (e, t, n, r) {
          if (n === `a` && !r)
            throw TypeError(`Private accessor was defined without a getter`);
          if (typeof t == `function` ? e !== t || !r : !t.has(e))
            throw TypeError(
              `Cannot read private member from an object whose class did not declare it`,
            );
          return n === `m` ? r : n === `a` ? r.call(e) : r ? r.value : t.get(e);
        }),
        (O = function (e, t, n, r, i) {
          if (r === `m`) throw TypeError(`Private method is not writable`);
          if (r === `a` && !i)
            throw TypeError(`Private accessor was defined without a setter`);
          if (typeof t == `function` ? e !== t || !i : !t.has(e))
            throw TypeError(
              `Cannot write private member to an object whose class did not declare it`,
            );
          return (
            r === `a` ? i.call(e, n) : i ? (i.value = n) : t.set(e, n),
            n
          );
        }),
        (k = function (e, t) {
          if (t === null || (typeof t != `object` && typeof t != `function`))
            throw TypeError(`Cannot use 'in' operator on non-object`);
          return typeof e == `function` ? t === e : e.has(t);
        }),
        (j = function (e, t, n) {
          if (t != null) {
            if (typeof t != `object` && typeof t != `function`)
              throw TypeError(`Object expected.`);
            var r;
            if (n) {
              if (!Symbol.asyncDispose)
                throw TypeError(`Symbol.asyncDispose is not defined.`);
              r = t[Symbol.asyncDispose];
            }
            if (r === void 0) {
              if (!Symbol.dispose)
                throw TypeError(`Symbol.dispose is not defined.`);
              r = t[Symbol.dispose];
            }
            if (typeof r != `function`)
              throw TypeError(`Object not disposable.`);
            e.stack.push({ value: t, dispose: r, async: n });
          } else n && e.stack.push({ async: !0 });
          return t;
        }));
      var P =
        typeof SuppressedError == `function`
          ? SuppressedError
          : function (e, t, n) {
              var r = Error(n);
              return (
                (r.name = `SuppressedError`),
                (r.error = e),
                (r.suppressed = t),
                r
              );
            };
      ((M = function (e) {
        function t(t) {
          ((e.error = e.hasError
            ? new P(t, e.error, `An error was suppressed during disposal.`)
            : t),
            (e.hasError = !0));
        }
        function n() {
          for (; e.stack.length; ) {
            var r = e.stack.pop();
            try {
              var i = r.dispose && r.dispose.call(r.value);
              if (r.async)
                return Promise.resolve(i).then(n, function (e) {
                  return (t(e), n());
                });
            } catch (e) {
              t(e);
            }
          }
          if (e.hasError) throw e.error;
        }
        return n();
      }),
        e(`__extends`, n),
        e(`__assign`, r),
        e(`__rest`, i),
        e(`__decorate`, a),
        e(`__param`, o),
        e(`__esDecorate`, s),
        e(`__runInitializers`, c),
        e(`__propKey`, l),
        e(`__setFunctionName`, u),
        e(`__metadata`, d),
        e(`__awaiter`, f),
        e(`__generator`, p),
        e(`__exportStar`, m),
        e(`__createBinding`, A),
        e(`__values`, h),
        e(`__read`, g),
        e(`__spread`, _),
        e(`__spreadArrays`, v),
        e(`__spreadArray`, y),
        e(`__await`, b),
        e(`__asyncGenerator`, x),
        e(`__asyncDelegator`, S),
        e(`__asyncValues`, C),
        e(`__makeTemplateObject`, w),
        e(`__importStar`, T),
        e(`__importDefault`, E),
        e(`__classPrivateFieldGet`, D),
        e(`__classPrivateFieldSet`, O),
        e(`__classPrivateFieldIn`, k),
        e(`__addDisposableResource`, j),
        e(`__disposeResources`, M));
    });
  }),
  c = i((e, t) => {
    ((t.path = `web_renderer/src/tracing/ValdiWebTracing`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.valdiWebTraceArguments =
        e.valdiWebTraceName =
        e.makeValdiWebTraceProxy =
        e.instantValdiWebTrace =
        e.endValdiWebTrace =
        e.beginValdiWebTrace =
        e.isValdiWebTracingEnabled =
        e.setValdiWebTracing =
          void 0));
    var n = $().getValdiRuntime(),
      r = `Valdi.`,
      i;
    function a(e) {
      i = e;
    }
    e.setValdiWebTracing = a;
    function o() {
      return i !== void 0;
    }
    e.isValdiWebTracingEnabled = o;
    function s(e, t) {
      let n = i;
      if (n)
        try {
          n.beginTrace(e, t);
        } catch (t) {
          p(`begin`, e, t);
        }
    }
    e.beginValdiWebTrace = s;
    function c() {
      let e = i;
      if (e)
        try {
          e.endTrace();
        } catch (e) {
          n.isLoggingEnabled &&
            console.error(`[ValdiWebTracing] Failed to end trace`, e);
        }
    }
    e.endValdiWebTrace = c;
    function l(e, t) {
      let n = i;
      if (n)
        try {
          n.instantTrace(e, t);
        } catch (t) {
          p(`emit instant`, e, t);
        }
    }
    e.instantValdiWebTrace = l;
    function u(e, t) {
      return function (...n) {
        s(e, void 0);
        try {
          return t.apply(this, n);
        } finally {
          c();
        }
      };
    }
    e.makeValdiWebTraceProxy = u;
    function d(e) {
      return `${r}${e}`;
    }
    e.valdiWebTraceName = d;
    function f(e) {
      if (!e || e.length === 0) return;
      let t = {};
      for (let n = 0; n < e.length; n += 2) t[String(e[n])] = e[n + 1];
      return t;
    }
    e.valdiWebTraceArguments = f;
    function p(e, t, r) {
      n.isLoggingEnabled &&
        console.error(`[ValdiWebTracing] Failed to ${e} trace '${t}'`, r);
    }
  }),
  l = i((e, t) => {
    ((t.path = `web_renderer/src/core/StyleSheetBuilder`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.StyleSheetBuilder = e.VALDI_CLASS_PREFIX = void 0),
      (e.VALDI_CLASS_PREFIX = `valdi-`),
      (e.StyleSheetBuilder = class {
        constructor() {
          ((this.entries = []), (this.declarationsBySelector = new Map()));
        }
        addClassRule(e, t) {
          this.addRule(`.${e}`, t);
        }
        addModifierClassRule(t, n, r) {
          this.addRule(`.${t}.${e.VALDI_CLASS_PREFIX}${n}`, r);
        }
        addRule(e, t) {
          let n = this.declarationsBySelector.get(e);
          (n ||
            ((n = []),
            this.declarationsBySelector.set(e, n),
            this.entries.push({ kind: `selector`, selector: e })),
            n.push(t.trim()));
        }
        addRawRule(e) {
          this.entries.push({ kind: `raw`, css: e.trim() });
        }
        toString() {
          return this.getRules().join(`

`);
        }
        takeRules() {
          let e = this.getRules();
          return (
            (this.entries.length = 0),
            this.declarationsBySelector.clear(),
            e
          );
        }
        getRules() {
          return this.entries.map((e) => {
            if (e.kind === `raw`) return e.css;
            let t = this.declarationsBySelector.get(e.selector);
            return `${e.selector} {\n${
              t?.join(`
`) ?? ``
            }\n}`;
          });
        }
      }));
  }),
  u = i((e, t) => {
    ((t.path = `web_renderer/src/core/WebRendererStyleSheet`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.WebRendererUserStyleSheet = e.WebRendererStyleSheet = void 0));
    var n = l();
    function r(e) {
      (e.addRule(
        `.valdi-root`,
        `
      all: initial;
      color: black;
      display: block;
      font-family: inherit;
      height: 100%;
      -moz-osx-font-smoothing: inherit;
      -webkit-font-smoothing: inherit;
      width: 100%;
    `,
      ),
        e.addRule(`*`, `box-sizing: border-box;`),
        e.addRule(
          `[data-touch-ext]::before`,
          `
      bottom: calc(-1 * var(--touch-ext-bottom, 0px));
      content: '';
      left: calc(-1 * var(--touch-ext-left, 0px));
      pointer-events: auto;
      position: absolute;
      right: calc(-1 * var(--touch-ext-right, 0px));
      top: calc(-1 * var(--touch-ext-top, 0px));
    `,
        ));
    }
    ((e.WebRendererStyleSheet = class {
      constructor(e, t) {
        ((this.styleSheet = e),
          (this.colorPaletteManager = t),
          (this.styleSheetBuilder = new n.StyleSheetBuilder()),
          (this.includedElementClasses = new Set()),
          (this.paletteRules = []),
          (this.paletteRevision = -1),
          r(this.styleSheetBuilder),
          this.flush());
      }
      includeElementClass(e) {
        this.includedElementClasses.has(e) ||
          (this.includedElementClasses.add(e),
          e.populateStyleSheet(this.styleSheetBuilder));
      }
      flush() {
        let e = this.styleSheetBuilder.takeRules();
        for (let t = 0; t < e.length; t++)
          this.styleSheet.insertRule(e[t], this.styleSheet.cssRules.length);
        this.updatePaletteRules();
      }
      updatePaletteRules() {
        let e = this.colorPaletteManager.getRevision();
        if (this.paletteRevision === e) return;
        this.paletteRevision = e;
        let t = this.colorPaletteManager.getPaletteNames(),
          n = this.colorPaletteManager.getColorValues();
        for (let e = 0; e < t.length; e++) {
          let r = t[e],
            i = this.getOrCreatePaletteRule(
              e,
              this.colorPaletteManager.getPaletteClassName(r),
            );
          for (let e = 0; e < n.length; e++)
            i.style.setProperty(
              `--valdi-color-${e}`,
              this.colorPaletteManager.resolveColor(r, n[e]),
            );
        }
      }
      getOrCreatePaletteRule(e, t) {
        let n = this.paletteRules[e];
        if (n) return n;
        let r = this.styleSheet.insertRule(
          `.${t} {}`,
          this.styleSheet.cssRules.length,
        );
        return (
          (n = this.styleSheet.cssRules[r]),
          (this.paletteRules[e] = n),
          n
        );
      }
    }),
      (e.WebRendererUserStyleSheet = class {
        constructor(e) {
          ((this.styleSheet = e), (this.includedRuleIds = {}));
        }
        includeStyle(e) {
          this.includedRuleIds[e.ruleId] ||
            ((this.includedRuleIds[e.ruleId] = !0),
            (this.pendingStyles ??= []).push(e));
        }
        flush() {
          let e = this.pendingStyles;
          if (e) {
            this.pendingStyles = void 0;
            for (let t = 0; t < e.length; t++) {
              let n = e[t];
              for (let e = 0; e < n.rules.length; e++)
                try {
                  this.styleSheet.insertRule(
                    n.rules[e],
                    this.styleSheet.cssRules.length,
                  );
                } catch (e) {
                  let t = e instanceof Error ? e.message : String(e);
                  throw Error(
                    `Failed to insert Valdi web Style rule ${n.ruleId}: ${t}`,
                  );
                }
            }
          }
        }
      }));
  }),
  d = i((e, t) => {
    ((t.path = `valdi_core/src/utils/PropertyList`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.propertyListToObject =
        e.hasProperty =
        e.removeProperty =
        e.enumeratePropertyList =
          void 0));
    function n(e, t) {
      if (Array.isArray(e)) {
        let n = e.length;
        for (let r = 0; r + 1 < n; ) {
          let n = e[r++],
            i = e[r++];
          t(n, i);
        }
      } else
        for (let n in e) {
          let r = e[n];
          t(n, r);
        }
    }
    e.enumeratePropertyList = n;
    function r(e, t) {
      if (Array.isArray(e)) {
        let n = e.indexOf(t);
        if (n < 0 || n + 1 == e.length) return;
        let r = e[n + 1];
        return (e.splice(n, 2), r);
      }
      {
        let n = e[t];
        return (delete e[t], n);
      }
    }
    e.removeProperty = r;
    function i(e, t) {
      if (Array.isArray(e)) {
        let n = e.length;
        for (let r = 0; r + 1 < n; r += 2) if (e[r] === t) return !0;
        return !1;
      }
      return t in e;
    }
    e.hasProperty = i;
    function a(e) {
      if (!Array.isArray(e)) return e;
      let t = {},
        n = e.length;
      for (let r = 0; r + 1 < n; ) {
        let n = e[r++];
        t[n] = e[r++];
      }
      return t;
    }
    e.propertyListToObject = a;
  }),
  f = i((e, t) => {
    ((t.path = `web_renderer/src/core/WebStyleStore`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.resolveWebStyle = e.createWebCSSRule = void 0));
    var n = d(),
      r = [],
      i = {},
      a = `valdi-style-empty`,
      o = 0;
    function s(e) {
      let t = [],
        i = {};
      (0, n.enumeratePropertyList)(e, (e, n) => {
        n != null && (t.push({ name: e, value: n }), (i[e] = n));
      });
      let a = r.length;
      return (r.push({ attributes: t, attributeValues: i }), a);
    }
    e.createWebCSSRule = s;
    function c(e, t, n) {
      let s = t.registeredStyles[e];
      if (s) return s;
      let c = r[e];
      if (!c) throw Error(`Unknown Valdi web Style index ${e}`);
      let l,
        u,
        d,
        f,
        p = !1;
      for (let e = 0; e < c.attributes.length; e++) {
        let r = c.attributes[e],
          i = t.elementAttributes[r.name],
          a = i?.applier;
        if (!i || i.composite || i.isCompositePart || !a?.toCSS) {
          (l ??= []).push(r);
          continue;
        }
        let o;
        try {
          o = a.toCSS(r.value, r.name, n);
        } catch {
          o = void 0;
        }
        if (o === void 0) {
          (l ??= []).push(r);
          continue;
        }
        let s = o.trim();
        if (s) {
          let e = t.getCSSSelectorSuffix(a),
            n = (f ??= Object.create(null))[e];
          (n ? n.push(s) : ((f[e] = [s]), (d ??= []).push(e)),
            a.cssManaged &&
              ((u ||= { attributes: [], values: Object.create(null) }),
              u.attributes.push(r),
              (u.values[r.name] = r.value)),
            (p ||= !!a.layoutDependent));
        }
      }
      let m = ``;
      if (d)
        for (let e = 0; e < d.length; e++) {
          let t = d[e];
          m += `${t}\u0000${f[t].join(`;
`)}\u0000`;
        }
      let h = i[m];
      if (!h) {
        let e = o++;
        if (d) {
          let t = `valdi-style-${e}`,
            n = [];
          for (let e = 0; e < d.length; e++) {
            let r = d[e],
              i = f[r].join(`;
`);
            n.push(`.${t}${r} {\n${i};\n}`);
          }
          h = { id: e, className: t, rules: n };
        } else h = { id: e, className: a, rules: [`.${a} {\n}`] };
        i[m] = h;
      }
      let g = {
        ruleId: h.id,
        className: h.className,
        rules: h.rules,
        attributes: c.attributes,
        attributeValues: c.attributeValues,
        inlineAttributes: l,
        cssAttributes: u,
        invalidatesLayout: p,
      };
      return ((t.registeredStyles[e] = g), g);
    }
    e.resolveWebStyle = c;
  }),
  p = i((e, t) => {
    ((t.path = `web_renderer/src/core/WebRendererStyleSheetManager`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.WebRendererStyleSheetManager = void 0));
    var n = u(),
      r = f();
    e.WebRendererStyleSheetManager = class {
      constructor(e, t) {
        this.colorPaletteManager = t;
        let r = new e(),
          i = new e();
        ((this.styleSheets = [r, i]),
          (this.runtimeStyleSheet = new n.WebRendererStyleSheet(r, t)),
          (this.userStyleSheet = new n.WebRendererUserStyleSheet(i)));
      }
      includeElementClass(e) {
        this.runtimeStyleSheet.includeElementClass(e);
      }
      resolveUserStyle(e, t) {
        let n = (0, r.resolveWebStyle)(
          e.toNative(r.createWebCSSRule),
          t,
          this.colorPaletteManager,
        );
        return (this.userStyleSheet.includeStyle(n), n);
      }
      flush() {
        (this.runtimeStyleSheet.flush(), this.userStyleSheet.flush());
      }
    };
  }),
  m = i((e, t) => {
    ((t.path = `web_renderer/src/core/Palette`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.COLOR_PALETTE_MANAGER = e.ColorPaletteManager = void 0));
    var n = $().getValdiRuntime(),
      r = class {
        constructor() {
          ((this.colorValues = []),
            (this.colorIdsByValue = Object.create(null)),
            (this.paletteNames = []),
            (this.paletteIdsByName = Object.create(null)),
            (this.palettesByName = Object.create(null)),
            (this.changeListeners = new Set()),
            (this.activeColorPaletteName = `default`),
            (this.revision = 0),
            this.getPaletteId(this.activeColorPaletteName));
        }
        configureColorPalette(e, t) {
          ((this.palettesByName[e] = t), this.getPaletteId(e));
          let n = Object.keys(t);
          for (let e = 0; e < n.length; e++) this.getColorId(n[e]);
          (this.revision++, this.notifyChangeListeners());
        }
        getColorPalette(e) {
          return this.palettesByName[e ?? this.activeColorPaletteName];
        }
        getActiveColorPaletteName() {
          return this.activeColorPaletteName;
        }
        getPaletteClassName(e) {
          return `valdi-palette-${this.getPaletteId(e)}`;
        }
        colorToCSSVariable(e) {
          return `var(--valdi-color-${this.getColorId(e)})`;
        }
        getColorValues() {
          return this.colorValues;
        }
        getPaletteNames() {
          return this.paletteNames;
        }
        getRevision() {
          return this.revision;
        }
        setActiveColorPalette(e) {
          this.activeColorPaletteName !== e &&
            ((this.activeColorPaletteName = e),
            this.getPaletteId(e),
            this.notifyChangeListeners());
        }
        resolveColor(e, t) {
          return this.getColorPalette(e)?.[t] ?? t;
        }
        addChangeListener(e) {
          return (
            this.changeListeners.add(e),
            () => {
              this.changeListeners.delete(e);
            }
          );
        }
        getColorId(e) {
          let t = this.colorIdsByValue[e];
          return t === void 0
            ? ((t = this.colorValues.length),
              this.colorValues.push(e),
              (this.colorIdsByValue[e] = t),
              this.revision++,
              t)
            : t;
        }
        getPaletteId(e) {
          let t = this.paletteIdsByName[e];
          return t === void 0
            ? ((t = this.paletteNames.length),
              this.paletteNames.push(e),
              (this.paletteIdsByName[e] = t),
              this.revision++,
              t)
            : t;
        }
        notifyChangeListeners() {
          let e = Array.from(this.changeListeners);
          for (let t of e)
            try {
              t();
            } catch (e) {
              n.isLoggingEnabled &&
                console.error(`Valdi web renderer palette listener failed`, e);
            }
        }
      };
    ((e.ColorPaletteManager = r), (e.COLOR_PALETTE_MANAGER = new r()));
  }),
  h = i((e, t) => {
    ((t.path = `web_renderer/src/WebRendererRoot`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getWebRendererLayoutDirectionOverride =
        e.setWebRendererLayoutDirectionOverride =
        e.setWebRendererLayoutDirection =
        e.registerWebRendererLayoutRoot =
        e.createIsolatedWebRendererRoot =
        e.WebRendererRoot =
          void 0));
    var n = p(),
      r = m(),
      i = new WeakMap();
    function a(e) {
      let t = i.get(e);
      return (
        t ||
          ((t = new n.WebRendererStyleSheetManager(
            e.defaultView.CSSStyleSheet,
            r.COLOR_PALETTE_MANAGER,
          )),
          i.set(e, t)),
        t
      );
    }
    var o = class {
      constructor(e) {
        let t = l(e),
          n = t.ownerDocument;
        ((this.styleSheetManager = a(n)),
          (t.adoptedStyleSheets = this.styleSheetManager.styleSheets),
          (this.element = n.createElement(`div`)),
          this.element.classList.add(`valdi-root`),
          t.replaceChildren(this.element));
      }
    };
    e.WebRendererRoot = o;
    var s = new Map(),
      c;
    function l(e) {
      if (typeof ShadowRoot < `u` && e instanceof ShadowRoot) return e;
      let t = e;
      return t.shadowRoot ?? t.attachShadow({ mode: `open` });
    }
    function u(e) {
      return new o(e);
    }
    e.createIsolatedWebRendererRoot = u;
    function d(e, t) {
      (s.set(e, t), c !== void 0 && (t.style.direction = c ? `rtl` : `ltr`));
      let n = !1;
      return {
        dispose() {
          n ||
            ((n = !0),
            s.get(e) === t && s.delete(e),
            s.size === 0 && (c = void 0));
        },
      };
    }
    e.registerWebRendererLayoutRoot = d;
    function f(e, t) {
      let n = s.get(e);
      n !== void 0 && (n.style.direction = (c ?? t) ? `rtl` : `ltr`);
    }
    e.setWebRendererLayoutDirection = f;
    function h(e) {
      ((c = e),
        s.forEach((t) => {
          t.style.direction = e ? `rtl` : `ltr`;
        }));
    }
    e.setWebRendererLayoutDirectionOverride = h;
    function g() {
      return c ?? !1;
    }
    e.getWebRendererLayoutDirectionOverride = g;
  }),
  g = i((e, t) => {
    ((t.path = `web_renderer/src/ValdiWebWorker`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.createValdiWebWorker = e.registerValdiWebWorker = void 0));
    var n = new Map(),
      r = `__valdiWebWorkerHostBridge`,
      i;
    (function (e) {
      ((e[(e.Request = 1)] = `Request`),
        (e[(e.Stream = 2)] = `Stream`),
        (e[(e.Cancel = 3)] = `Cancel`));
    })((i ||= {}));
    var a;
    (function (e) {
      ((e[(e.Result = 1)] = `Result`),
        (e[(e.Error = 2)] = `Error`),
        (e[(e.Data = 3)] = `Data`),
        (e[(e.Complete = 4)] = `Complete`));
    })((a ||= {}));
    function o(e) {
      let t = globalThis,
        n = t.__valdiDeviceIntegrity,
        i = t.MessageChannel;
      if (
        n === void 0 ||
        i === void 0 ||
        typeof n.request != `function` ||
        typeof n.stream != `function` ||
        typeof n.cancel != `function`
      )
        return;
      let a = new i();
      return (
        (a.port1.onmessage = (e) => {
          s(n, a.port1, e.data);
        }),
        a.port1.start(),
        e.postMessage({ kind: r, port: a.port2 }, [a.port2]),
        a.port1
      );
    }
    function s(e, t, n) {
      let r;
      switch (n.operation) {
        case i.Request:
          if (n.request === void 0) {
            c(t, n.commandId, `The first-party request is missing.`);
            return;
          }
          r = e.request(n.requestId, n.request);
          break;
        case i.Stream:
          if (n.request === void 0) {
            c(t, n.commandId, `The first-party stream request is missing.`);
            return;
          }
          r = e.stream(n.requestId, n.request, {
            onData: (e) =>
              t.postMessage({ kind: a.Data, requestId: n.requestId, data: e }),
            onComplete: (e) =>
              t.postMessage({
                kind: a.Complete,
                requestId: n.requestId,
                value: e,
              }),
          });
          break;
        case i.Cancel:
          r = e.cancel(n.requestId);
          break;
        default:
          c(t, n.commandId, `The first-party host operation is unavailable.`);
          return;
      }
      r.then(
        (e) =>
          t.postMessage({ kind: a.Result, commandId: n.commandId, value: e }),
        (e) =>
          c(
            t,
            n.commandId,
            e instanceof Error
              ? e.message
              : `The first-party host request failed.`,
          ),
      );
    }
    function c(e, t, n) {
      e.postMessage({ kind: a.Error, commandId: t, message: n });
    }
    function l(e) {
      let t = e.indexOf(`?`),
        n = t < 0 ? e : e.substring(0, t);
      if (!n) throw Error(`Valdi web worker module path must not be empty`);
      return n;
    }
    function u(e, t) {
      let r = l(e),
        i = n.get(r);
      if (i !== void 0 && i !== t)
        throw Error(`Valdi web worker "${r}" is already registered`);
      n.set(r, t);
    }
    e.registerValdiWebWorker = u;
    function d(e) {
      let t = l(e),
        r = n.get(t);
      if (r === void 0) throw Error(`Valdi web worker is not registered: ${t}`);
      let i = r(),
        a = o(i);
      return {
        postMessage(e, t) {
          t === void 0 ? i.postMessage(e) : i.postMessage(e, t);
        },
        setOnMessage(e) {
          i.onmessage = (t) => {
            e(t);
          };
        },
        terminate() {
          (a?.close(), i.terminate());
        },
      };
    }
    e.createValdiWebWorker = d;
  }),
  _ = i((e, t) => {
    ((t.path = `web_renderer/src/RenderedElementTree`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.WebRenderedElementTree = e.withCurrentRenderedElementTree = void 0));
    var n;
    function r(e, t) {
      let r = n;
      n = e;
      try {
        return t();
      } finally {
        n = r;
      }
    }
    ((e.withCurrentRenderedElementTree = r),
      (e.WebRenderedElementTree = class e {
        constructor(e) {
          this.tree = e;
        }
        static getCurrent() {
          if (n === void 0 || n.isDestroyed())
            throw Error(
              `RenderedElementTree requires an active main-thread callback`,
            );
          return new e(n);
        }
        getRootElement() {
          return this.tree.isDestroyed() ? void 0 : this.tree.getRootNode()?.id;
        }
        getElement(e) {
          return this.tree.isDestroyed() ? void 0 : this.tree.getNode(e)?.id;
        }
        getElementParent(e) {
          return this.getNodeOrThrow(e).getParent()?.id;
        }
        getElementChildren(e) {
          let t = this.getNodeOrThrow(e).getChildrenSnapshot(),
            n = [];
          for (let e = 0; e < t.length; e++) n.push(t[e].id);
          return n;
        }
        getElementFrame(e) {
          this.getNodeOrThrow(e);
          let t = this.getTreeOrThrow().getElementFrame(e);
          if (!t)
            throw Error(
              `RenderedElementTree element ${e} is no longer available`,
            );
          return t;
        }
        getElementAttribute(e, t) {
          return this.getNodeOrThrow(e).getResolvedAttribute(t);
        }
        getElementAttributeNames(e) {
          return this.getNodeOrThrow(e).getResolvedAttributeNames();
        }
        setElementAttribute(e, t, n) {
          let r = this.getNodeOrThrow(e),
            i = r.getResolvedAttribute(t);
          return (
            this.getTreeOrThrow().setAttributeOnElement(e, t, n),
            i !== r.getResolvedAttribute(t)
          );
        }
        getTreeOrThrow() {
          if (this.tree.isDestroyed())
            throw Error(`RenderedElementTree is no longer available`);
          return this.tree;
        }
        getNodeOrThrow(e) {
          let t = this.getTreeOrThrow().getNode(e);
          if (!t || t.isDestroyed())
            throw Error(
              `RenderedElementTree element ${e} is no longer available`,
            );
          return t;
        }
      }));
  }),
  v = i((e, t) => {
    function n(e) {
      if (typeof e != `string`)
        throw TypeError(`Path must be a string. Received ` + JSON.stringify(e));
    }
    function r(e, t) {
      for (var n = ``, r = 0, i = -1, a = 0, o, s = 0; s <= e.length; ++s) {
        if (s < e.length) o = e.charCodeAt(s);
        else if (o === 47) break;
        else o = 47;
        if (o === 47) {
          if (i !== s - 1 && a !== 1) {
            if (i !== s - 1 && a === 2) {
              if (
                n.length < 2 ||
                r !== 2 ||
                n.charCodeAt(n.length - 1) !== 46 ||
                n.charCodeAt(n.length - 2) !== 46
              ) {
                if (n.length > 2) {
                  var c = n.lastIndexOf(`/`);
                  if (c !== n.length - 1) {
                    (c === -1
                      ? ((n = ``), (r = 0))
                      : ((n = n.slice(0, c)),
                        (r = n.length - 1 - n.lastIndexOf(`/`))),
                      (i = s),
                      (a = 0));
                    continue;
                  }
                } else if (n.length === 2 || n.length === 1) {
                  ((n = ``), (r = 0), (i = s), (a = 0));
                  continue;
                }
              }
              t && (n.length > 0 ? (n += `/..`) : (n = `..`), (r = 2));
            } else
              (n.length > 0
                ? (n += `/` + e.slice(i + 1, s))
                : (n = e.slice(i + 1, s)),
                (r = s - i - 1));
          }
          ((i = s), (a = 0));
        } else o === 46 && a !== -1 ? ++a : (a = -1);
      }
      return n;
    }
    function i(e, t) {
      var n = t.dir || t.root,
        r = t.base || (t.name || ``) + (t.ext || ``);
      return n ? (n === t.root ? n + r : n + e + r) : r;
    }
    var a = {
      resolve: function () {
        for (
          var e = ``, t = !1, i, a = arguments.length - 1;
          a >= -1 && !t;
          a--
        ) {
          var o;
          (a >= 0
            ? (o = arguments[a])
            : (i === void 0 && (i = process.cwd()), (o = i)),
            n(o),
            o.length !== 0 &&
              ((e = o + `/` + e), (t = o.charCodeAt(0) === 47)));
        }
        return (
          (e = r(e, !t)),
          t ? (e.length > 0 ? `/` + e : `/`) : e.length > 0 ? e : `.`
        );
      },
      normalize: function (e) {
        if ((n(e), e.length === 0)) return `.`;
        var t = e.charCodeAt(0) === 47,
          i = e.charCodeAt(e.length - 1) === 47;
        return (
          (e = r(e, !t)),
          e.length === 0 && !t && (e = `.`),
          e.length > 0 && i && (e += `/`),
          t ? `/` + e : e
        );
      },
      isAbsolute: function (e) {
        return (n(e), e.length > 0 && e.charCodeAt(0) === 47);
      },
      join: function () {
        if (arguments.length === 0) return `.`;
        for (var e, t = 0; t < arguments.length; ++t) {
          var r = arguments[t];
          (n(r), r.length > 0 && (e === void 0 ? (e = r) : (e += `/` + r)));
        }
        return e === void 0 ? `.` : a.normalize(e);
      },
      relative: function (e, t) {
        if (
          (n(e),
          n(t),
          e === t || ((e = a.resolve(e)), (t = a.resolve(t)), e === t))
        )
          return ``;
        for (var r = 1; r < e.length && e.charCodeAt(r) === 47; ++r);
        for (
          var i = e.length, o = i - r, s = 1;
          s < t.length && t.charCodeAt(s) === 47;
          ++s
        );
        for (
          var c = t.length - s, l = o < c ? o : c, u = -1, d = 0;
          d <= l;
          ++d
        ) {
          if (d === l) {
            if (c > l) {
              if (t.charCodeAt(s + d) === 47) return t.slice(s + d + 1);
              if (d === 0) return t.slice(s + d);
            } else
              o > l &&
                (e.charCodeAt(r + d) === 47 ? (u = d) : d === 0 && (u = 0));
            break;
          }
          var f = e.charCodeAt(r + d);
          if (f !== t.charCodeAt(s + d)) break;
          f === 47 && (u = d);
        }
        var p = ``;
        for (d = r + u + 1; d <= i; ++d)
          (d === i || e.charCodeAt(d) === 47) &&
            (p.length === 0 ? (p += `..`) : (p += `/..`));
        return p.length > 0
          ? p + t.slice(s + u)
          : ((s += u), t.charCodeAt(s) === 47 && ++s, t.slice(s));
      },
      _makeLong: function (e) {
        return e;
      },
      dirname: function (e) {
        if ((n(e), e.length === 0)) return `.`;
        for (
          var t = e.charCodeAt(0),
            r = t === 47,
            i = -1,
            a = !0,
            o = e.length - 1;
          o >= 1;
          --o
        )
          if (((t = e.charCodeAt(o)), t === 47)) {
            if (!a) {
              i = o;
              break;
            }
          } else a = !1;
        return i === -1 ? (r ? `/` : `.`) : r && i === 1 ? `//` : e.slice(0, i);
      },
      basename: function (e, t) {
        if (t !== void 0 && typeof t != `string`)
          throw TypeError(`"ext" argument must be a string`);
        n(e);
        var r = 0,
          i = -1,
          a = !0,
          o;
        if (t !== void 0 && t.length > 0 && t.length <= e.length) {
          if (t.length === e.length && t === e) return ``;
          var s = t.length - 1,
            c = -1;
          for (o = e.length - 1; o >= 0; --o) {
            var l = e.charCodeAt(o);
            if (l === 47) {
              if (!a) {
                r = o + 1;
                break;
              }
            } else
              (c === -1 && ((a = !1), (c = o + 1)),
                s >= 0 &&
                  (l === t.charCodeAt(s)
                    ? --s === -1 && (i = o)
                    : ((s = -1), (i = c))));
          }
          return (
            r === i ? (i = c) : i === -1 && (i = e.length),
            e.slice(r, i)
          );
        }
        for (o = e.length - 1; o >= 0; --o)
          if (e.charCodeAt(o) === 47) {
            if (!a) {
              r = o + 1;
              break;
            }
          } else i === -1 && ((a = !1), (i = o + 1));
        return i === -1 ? `` : e.slice(r, i);
      },
      extname: function (e) {
        n(e);
        for (
          var t = -1, r = 0, i = -1, a = !0, o = 0, s = e.length - 1;
          s >= 0;
          --s
        ) {
          var c = e.charCodeAt(s);
          if (c === 47) {
            if (!a) {
              r = s + 1;
              break;
            }
            continue;
          }
          (i === -1 && ((a = !1), (i = s + 1)),
            c === 46
              ? t === -1
                ? (t = s)
                : o !== 1 && (o = 1)
              : t !== -1 && (o = -1));
        }
        return t === -1 ||
          i === -1 ||
          o === 0 ||
          (o === 1 && t === i - 1 && t === r + 1)
          ? ``
          : e.slice(t, i);
      },
      format: function (e) {
        if (typeof e != `object` || !e)
          throw TypeError(
            `The "pathObject" argument must be of type Object. Received type ` +
              typeof e,
          );
        return i(`/`, e);
      },
      parse: function (e) {
        n(e);
        var t = { root: ``, dir: ``, base: ``, ext: ``, name: `` };
        if (e.length === 0) return t;
        var r = e.charCodeAt(0),
          i = r === 47,
          a;
        i ? ((t.root = `/`), (a = 1)) : (a = 0);
        for (
          var o = -1, s = 0, c = -1, l = !0, u = e.length - 1, d = 0;
          u >= a;
          --u
        ) {
          if (((r = e.charCodeAt(u)), r === 47)) {
            if (!l) {
              s = u + 1;
              break;
            }
            continue;
          }
          (c === -1 && ((l = !1), (c = u + 1)),
            r === 46
              ? o === -1
                ? (o = u)
                : d !== 1 && (d = 1)
              : o !== -1 && (d = -1));
        }
        return (
          o === -1 ||
          c === -1 ||
          d === 0 ||
          (d === 1 && o === c - 1 && o === s + 1)
            ? c !== -1 &&
              (t.base = t.name = s === 0 && i ? e.slice(1, c) : e.slice(s, c))
            : (s === 0 && i
                ? ((t.name = e.slice(1, o)), (t.base = e.slice(1, c)))
                : ((t.name = e.slice(s, o)), (t.base = e.slice(s, c))),
              (t.ext = e.slice(o, c))),
          s > 0 ? (t.dir = e.slice(0, s - 1)) : i && (t.dir = `/`),
          t
        );
      },
      sep: `/`,
      delimiter: `:`,
      win32: null,
      posix: null,
    };
    ((a.posix = a), (t.exports = a));
  }),
  y = i((e, t) => {
    ((t.path = `web_renderer/src/utils/assetSource`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.resolveRenderableAssetSource =
        e.resolveBundledAssetSource =
        e.getBundledAssetCatalogEntryPaths =
        e.registerBundledAssetCatalogEntry =
        e.resolveRuntimeByteAssetSource =
        e.createRuntimeByteAsset =
          void 0));
    var n = new Map(),
      r = new Map(),
      i =
        typeof FinalizationRegistry > `u`
          ? void 0
          : new FinalizationRegistry((e) => r.delete(e)),
      a = 1,
      o = 0;
    function s(e) {
      let t = `valdi-byteasset-${a}://${++o}`,
        n = { path: t, width: 100, height: 100, source: e };
      return (r.set(t, new WeakRef(n)), i?.register(n, t), n);
    }
    e.createRuntimeByteAsset = s;
    function c(e) {
      return r.get(e)?.deref()?.source ?? e;
    }
    e.resolveRuntimeByteAssetSource = c;
    function l(e, t) {
      let r = n.get(t);
      (r || ((r = new Set()), n.set(t, r)), r.add(e));
    }
    e.registerBundledAssetCatalogEntry = l;
    function u(e) {
      return n.get(e);
    }
    e.getBundledAssetCatalogEntryPaths = u;
    function d(e) {
      return (
        e && typeof e == `object` && `default` in e && (e = e.default),
        e && typeof e == `object` && `src` in e && (e = e.src),
        typeof e == `string` ? e : void 0
      );
    }
    e.resolveBundledAssetSource = d;
    function f(e) {
      if (typeof e == `string`) return e;
      if (!e || typeof e != `object`) return;
      let t = e.path;
      return typeof t == `string` ? t : void 0;
    }
    e.resolveRenderableAssetSource = f;
  }),
  b = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.decodeFromBase64 = e.encodeToBase64 = void 0));
    var t = 32768;
    function n(e) {
      for (var n = [], r = 0; r < e.length; r += t) {
        for (var i = e.subarray(r, r + t), a = ``, o = 0; o < i.length; o++)
          a += String.fromCharCode(i[o]);
        n.push(a);
      }
      return n.join(``);
    }
    function r(e) {
      for (var t = new Uint8Array(e.length), n = 0; n < e.length; n++)
        t[n] = e.charCodeAt(n);
      return t;
    }
    function i(e) {
      var t = e.replace(/-/g, `+`).replace(/_/g, `/`),
        n = t.length % 4;
      return n === 0 ? t : t + `=`.repeat(4 - n);
    }
    function a(e, t) {
      var r = btoa(n(e));
      return t
        ? r.replace(/\+/g, `-`).replace(/\//g, `_`).replace(/=/g, ``)
        : r;
    }
    e.encodeToBase64 = a;
    function o(e) {
      return r(atob(i(e)));
    }
    e.decodeFromBase64 = o;
  }),
  x = i((e, t) => {
    t.exports = b();
  }),
  S = i((e, t) => {
    ((t.path = `coreutils/src/Base64`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.Base64 = void 0));
    var n = x(),
      r;
    (function (e) {
      function t(e, { urlSafe: t } = {}) {
        return (0, n.encodeToBase64)(e, t === !0);
      }
      e.fromByteArray = t;
      function r(e) {
        return (0, n.decodeFromBase64)(e);
      }
      e.toByteArray = r;
      function i(e) {
        let t = e.indexOf(`=`);
        if ((t === -1 && (t = e.length), t % 4 == 1))
          throw Error(`Invalid string. Length must be a valid Base64 length`);
        let n = t === e.length ? (4 - (t % 4)) % 4 : 4 - (t % 4);
        return ((t + n) * 3) / 4 - n;
      }
      e.byteLength = i;
    })(r || (e.Base64 = r = {}));
  }),
  C = i((e, t) => {
    ((t.path = `web_renderer/src/utils/cssScanner`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.parseCssFunction =
        e.parseCssFunctionCall =
        e.consumeLiteral =
        e.readPreviousWhitespaceSeparatedToken =
        e.readWhitespaceSeparatedToken =
        e.isPlainCssNumber =
        e.readCssNumber =
        e.consumeCssNumber =
        e.trimCssEndIndex =
        e.trimCssStartIndex =
        e.skipTrailingCssWhitespace =
        e.skipCssWhitespace =
        e.isCssWhitespaceCode =
        e.isAsciiAlphaCode =
        e.isAsciiDigitCode =
          void 0));
    var n = 9,
      r = 10,
      i = 12,
      a = 13,
      o = 32,
      s = 40,
      c = 41,
      l = 44,
      u = 46,
      d = 45,
      f = 39,
      p = 34,
      m = 92,
      h = 95,
      g = 48,
      _ = 57,
      v = 65,
      y = 90,
      b = 97,
      x = 122;
    function S(e) {
      return e >= g && e <= _;
    }
    e.isAsciiDigitCode = S;
    function C(e) {
      return (e >= v && e <= y) || (e >= b && e <= x);
    }
    e.isAsciiAlphaCode = C;
    function w(e) {
      return e === n || e === r || e === i || e === a || e === o;
    }
    e.isCssWhitespaceCode = w;
    function T(e, t) {
      let n = t;
      for (; n < e.length && w(e.charCodeAt(n)); ) n++;
      return n;
    }
    e.skipCssWhitespace = T;
    function E(e, t) {
      let n = t;
      for (; n > 0 && w(e.charCodeAt(n - 1)); ) n--;
      return n;
    }
    e.skipTrailingCssWhitespace = E;
    function D(e, t, n) {
      let r = t;
      for (; r < n && w(e.charCodeAt(r)); ) r++;
      return r;
    }
    e.trimCssStartIndex = D;
    function O(e, t, n) {
      let r = n;
      for (; r > t && w(e.charCodeAt(r - 1)); ) r--;
      return r;
    }
    e.trimCssEndIndex = O;
    function k(e, t) {
      let n = e.length,
        r = t;
      e.charCodeAt(r) === d && r++;
      let i = r;
      for (; r < n && S(e.charCodeAt(r)); ) r++;
      let a = r > i;
      if (r < n && e.charCodeAt(r) === u) {
        let t = r + 1,
          i = t;
        for (; i < n && S(e.charCodeAt(i)); ) i++;
        if (i > t) return i;
      }
      return a ? r : -1;
    }
    e.consumeCssNumber = k;
    function A(e, t) {
      let n = k(e, t);
      if (n < 0) return;
      let r = e.slice(t, n);
      return { nextIndex: n, startIndex: t, text: r, value: Number(r) };
    }
    e.readCssNumber = A;
    function j(e) {
      if (e.length === 0) return !1;
      let t = A(e, 0);
      return t !== void 0 && t.nextIndex === e.length;
    }
    e.isPlainCssNumber = j;
    function M(e, t) {
      let n = T(e, t);
      if (n >= e.length) return;
      let r = n;
      for (; r < e.length && !w(e.charCodeAt(r)); ) r++;
      return { token: e.slice(n, r), startIndex: n, nextIndex: r };
    }
    e.readWhitespaceSeparatedToken = M;
    function N(e, t) {
      let n = E(e, t);
      if (n === 0) return;
      let r = n;
      for (; r > 0 && !w(e.charCodeAt(r - 1)); ) r--;
      return { token: e.slice(r, n), startIndex: r, nextIndex: n };
    }
    e.readPreviousWhitespaceSeparatedToken = N;
    function P(e, t, n) {
      return e.startsWith(n, t) ? t + n.length : -1;
    }
    e.consumeLiteral = P;
    function F(e) {
      return C(e) || S(e) || e === d || e === h;
    }
    function I(e, t, n, r) {
      let i = D(e, n, r),
        a = O(e, i, r);
      t.push(e.slice(i, a));
    }
    function L(e, t, n, r) {
      let i = D(e, n, r),
        a = O(e, i, r);
      (t.length > 0 || i !== a) && t.push(e.slice(i, a));
    }
    function R(e, t) {
      let n = e.length,
        r = T(e, t),
        i = r,
        a = i;
      for (; i < n && F(e.charCodeAt(i)); ) i++;
      if (i === a) return;
      let o = i;
      if (((i = T(e, i)), i >= n || e.charCodeAt(i) !== s)) return;
      i++;
      let u = i,
        d = 0,
        h = 0,
        g = [];
      for (; i < n; i++) {
        let t = e.charCodeAt(i);
        if (h !== 0) {
          t === m ? i++ : t === h && (h = 0);
          continue;
        }
        if (t === p || t === f) {
          h = t;
          continue;
        }
        if (t === s) {
          d++;
          continue;
        }
        if (t === c) {
          if (d > 0) {
            d--;
            continue;
          }
          return (
            L(e, g, u, i),
            {
              name: e.slice(a, o).toLowerCase(),
              nextIndex: i + 1,
              parameters: g,
              startIndex: r,
            }
          );
        }
        t === l && d === 0 && (I(e, g, u, i), (u = i + 1));
      }
    }
    e.parseCssFunctionCall = R;
    function z(e) {
      let t = R(e, 0);
      if (t && T(e, t.nextIndex) === e.length)
        return { name: t.name, parameters: t.parameters };
    }
    e.parseCssFunction = z;
  }),
  w = i((e, t) => {
    ((t.path = `web_renderer/src/utils/imageSource`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.svgViewBoxIntrinsicSize =
        e.decodeTextDataUrl =
        e.detectImageMimeType =
          void 0));
    var n = C(),
      r = 44,
      i = 10,
      a = 32,
      o = [71, 73, 70, 56, 55, 97],
      s = [71, 73, 70, 56, 57, 97],
      c = [255, 216, 255],
      l = [137, 80, 78, 71, 13, 10, 26, 10],
      u = [82, 73, 70, 70],
      d = [60, 115, 118, 103],
      f = [87, 69, 66, 80],
      p = 8,
      m = [60, 63, 120, 109, 108];
    function h(e, t, n) {
      if (e.length < t + n.length) return !1;
      for (let r = 0; r < n.length; r++) if (e[t + r] !== n[r]) return !1;
      return !0;
    }
    function g(e) {
      let t = 0;
      for (; e[t] === a || e[t] === i; ) t++;
      return h(e, t, d) || h(e, t, m);
    }
    function _(e) {
      return h(e, 0, l)
        ? `image/png`
        : h(e, 0, c)
          ? `image/jpeg`
          : h(e, 0, o) || h(e, 0, s)
            ? `image/gif`
            : h(e, 0, u) && h(e, p, f)
              ? `image/webp`
              : g(e)
                ? `image/svg+xml`
                : `application/octet-stream`;
    }
    e.detectImageMimeType = _;
    function v(e) {
      let t = atob(e),
        n = new Uint8Array(t.length);
      for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
      return new TextDecoder().decode(n);
    }
    function y(e, t) {
      if (!e.startsWith(t)) return;
      let n = e.indexOf(`,`);
      if (n < 0) return;
      let r = e.slice(0, n),
        i = e.slice(n + 1);
      return r.includes(`;base64`) ? v(i) : decodeURIComponent(i);
    }
    e.decodeTextDataUrl = y;
    function b(e, t) {
      let i = (0, n.skipCssWhitespace)(e, t);
      return (
        e.charCodeAt(i) === r && (i = (0, n.skipCssWhitespace)(e, i + 1)),
        i
      );
    }
    function x(e) {
      let t = [],
        r = (0, n.skipCssWhitespace)(e, 0);
      for (; r < e.length; ) {
        let i = (0, n.readCssNumber)(e, r);
        if (!i) return;
        (t.push(i.value), (r = b(e, i.nextIndex)));
      }
      return t;
    }
    function S(e) {
      let t = y(e, `data:image/svg+xml`);
      if (t === void 0) return;
      let n = t.indexOf(`viewBox=`);
      if (n < 0) return;
      let r = t.charAt(n + 8);
      if (r !== `"` && r !== `'`) return;
      let i = n + 9,
        a = t.indexOf(r, i);
      if (a < 0) return;
      let o = x(t.slice(i, a));
      if (!(!o || o.length !== 4 || o[2] <= 0 || o[3] <= 0))
        return { width: o[2], height: o[3] };
    }
    e.svgViewBoxIntrinsicSize = S;
  }),
  T = i((e, t) => {
    ((t.path = `web_renderer/src/LayoutObserverController`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.LayoutObserverController = e.measureElementFrame = void 0));
    var n = $().getValdiRuntime();
    function r(e) {
      return i(e, e.getBoundingClientRect());
    }
    e.measureElementFrame = r;
    function i(e, t) {
      let n = e.offsetParent,
        r,
        i;
      if (n) {
        let e = n.getBoundingClientRect(),
          a = getComputedStyle(n);
        ((r =
          t.left -
          e.left +
          n.scrollLeft -
          (parseFloat(a.borderLeftWidth) || 0)),
          (i =
            t.top - e.top + n.scrollTop - (parseFloat(a.borderTopWidth) || 0)));
      } else ((r = t.left), (i = t.top));
      return { x: r, y: i, width: t.width, height: t.height };
    }
    function a(e, t) {
      return (
        e.x === t.x &&
        e.y === t.y &&
        e.width === t.width &&
        e.height === t.height
      );
    }
    e.LayoutObserverController = class {
      constructor(e) {
        ((this.onLayoutPassCommitted = e),
          (this.elementsById = new Map()),
          (this.elementIdsByHtmlElement = new WeakMap()),
          (this.elementIdsWithMeasureObserver = new Set()),
          (this.onBrowserResize = () => this.scheduleRefresh()),
          (this.flushScheduledRefresh = () => {
            this.refreshScheduled &&
              ((this.refreshScheduled = !1), this.performUpdates());
          }),
          (this.flushPostLayoutCallbacks = () => {
            if (((this.postLayoutFlushScheduled = !1), this.destroyed)) return;
            let e = this.pendingPostLayoutCallbacks;
            if (e) {
              ((this.pendingPostLayoutCallbacks = void 0),
                (this.isFlushingPostLayoutCallbacks = !0));
              try {
                for (let t = 0; t < e.length; t++) e[t]();
              } finally {
                this.isFlushingPostLayoutCallbacks = !1;
              }
              this.schedulePostLayoutCallbacks();
            }
          }),
          (this.postLayoutDeferralDepth = 0),
          (this.postLayoutFlushScheduled = !1),
          (this.isFlushingPostLayoutCallbacks = !1),
          (this.refreshScheduled = !1),
          (this.destroyed = !1),
          (this.listeningForBrowserResize = !1),
          typeof window < `u` &&
            typeof window.addEventListener == `function` &&
            (window.addEventListener(`resize`, this.onBrowserResize),
            (this.listeningForBrowserResize = !0)));
      }
      setRenderCompleteScheduler(e) {
        this.renderCompleteScheduler = e;
      }
      setPostLayoutScheduler(e) {
        ((this.postLayoutScheduler = e), this.schedulePostLayoutCallbacks());
      }
      beginUpdate() {
        this.postLayoutDeferralDepth++;
      }
      endUpdate() {
        if (this.postLayoutDeferralDepth === 0)
          throw Error(`Unbalanced LayoutObserverController.endUpdate()`);
        (this.postLayoutDeferralDepth--, this.schedulePostLayoutCallbacks());
      }
      enqueuePostLayoutCallback(e) {
        ((this.pendingPostLayoutCallbacks ??= []).push(e),
          this.isFlushingPostLayoutCallbacks ||
            this.schedulePostLayoutCallbacks());
      }
      setLayoutObserver(e, t, n, r, i, a) {
        let o = this.elementsById.get(e),
          s = o?.observers?.[i];
        if (!a) {
          o &&
            s &&
            (this.removeLayoutObserver(o, s), this.removeElementIfEmpty(o));
          return;
        }
        if (a.onMeasure && i !== `onMeasure`)
          throw Error(
            `Only the 'onMeasure' attribute can define ElementLayoutObserver.onMeasure`,
          );
        let c = o ?? this.createLayoutElement(e, t, n, r);
        (c.element !== n && this.replaceElement(c, n),
          (c.attached = r),
          s && this.removeLayoutObserver(c, s));
        let l = {
            attributeName: i,
            layoutElement: c,
            observer: a,
            hasSize: !1,
            height: 0,
            preparedCommit: !1,
            width: 0,
          },
          u = (c.observers ??= Object.create(null));
        ((u[i] = l),
          c.observerCount++,
          a.onSizeChanged && c.sizeObserverCount++,
          a.onMeasure &&
            ((c.measureObserver = l),
            this.elementIdsWithMeasureObserver.add(e)),
          this.updateResizeObservation(c),
          this.scheduleRefresh());
      }
      getLayoutObserver(e, t) {
        return this.elementsById.get(e)?.observers?.[t]?.observer;
      }
      setOnLayoutCallback(e, t, n, r, i) {
        let a = this.elementsById.get(e);
        if (!i) {
          a &&
            ((a.onLayout = void 0),
            (a.lastFrame = void 0),
            (a.forceOnLayout = !1),
            this.removeElementIfEmpty(a));
          return;
        }
        let o = a ?? this.createLayoutElement(e, t, n, r);
        (o.element !== n && this.replaceElement(o, n),
          (o.attached = r),
          (o.onLayout = i),
          (o.lastFrame = void 0),
          (o.forceOnLayout = !0),
          this.updateResizeObservation(o),
          this.scheduleRefresh());
      }
      setElementAttached(e, t) {
        let n = this.elementsById.get(e);
        n &&
          n.attached !== t &&
          ((n.attached = t),
          this.updateResizeObservation(n),
          t && this.scheduleRefresh());
      }
      destroyElement(e) {
        var t;
        let n = this.elementsById.get(e);
        n &&
          (n.observed &&
            ((t = this.resizeObserver) == null || t.unobserve(n.element)),
          this.elementIdsWithMeasureObserver.delete(e),
          this.elementsById.delete(e));
      }
      scheduleRefresh() {
        this.destroyed ||
          this.refreshScheduled ||
          this.elementsById.size === 0 ||
          ((this.refreshScheduled = !0),
          this.enqueuePostLayoutCallback(this.flushScheduledRefresh));
      }
      drainScheduledRefresh() {
        this.refreshScheduled &&
          !this.destroyed &&
          ((this.refreshScheduled = !1), this.performUpdates());
      }
      destroy() {
        var e;
        this.destroyed ||
          ((this.destroyed = !0),
          (this.listeningForBrowserResize &&=
            (window.removeEventListener(`resize`, this.onBrowserResize), !1)),
          (e = this.resizeObserver) == null || e.disconnect(),
          (this.resizeObserver = void 0),
          this.elementsById.clear(),
          this.elementIdsWithMeasureObserver.clear(),
          (this.pendingPostLayoutCallbacks = void 0),
          (this.observersToCommit = void 0),
          (this.postLayoutFlushScheduled = !1),
          (this.isFlushingPostLayoutCallbacks = !1),
          (this.refreshScheduled = !1));
      }
      createLayoutElement(e, t, n, r) {
        let i = {
          id: e,
          viewClass: t,
          element: n,
          attached: r,
          observed: !1,
          observerCount: 0,
          sizeObserverCount: 0,
          forceOnLayout: !1,
        };
        return (
          this.elementsById.set(e, i),
          this.elementIdsByHtmlElement.set(n, e),
          i
        );
      }
      replaceElement(e, t) {
        var n;
        ((e.observed &&=
          ((n = this.resizeObserver) == null || n.unobserve(e.element), !1)),
          (e.element = t),
          this.elementIdsByHtmlElement.set(t, e.id));
      }
      removeLayoutObserver(e, t) {
        (delete e.observers[t.attributeName],
          e.observerCount--,
          t.observer.onSizeChanged && e.sizeObserverCount--,
          e.measureObserver === t &&
            ((e.measureObserver = void 0),
            this.elementIdsWithMeasureObserver.delete(e.id)));
      }
      removeElementIfEmpty(e) {
        var t;
        if (e.observerCount !== 0 || e.onLayout) {
          this.updateResizeObservation(e);
          return;
        }
        (e.observed &&
          ((t = this.resizeObserver) == null || t.unobserve(e.element)),
          this.elementsById.delete(e.id));
      }
      updateResizeObservation(e) {
        var t, n;
        let r = e.attached && (e.observerCount !== 0 || !!e.onLayout);
        e.observed !== r &&
          (r
            ? (this.ensureResizeObserver(),
              (t = this.resizeObserver) == null || t.observe(e.element))
            : (n = this.resizeObserver) == null || n.unobserve(e.element),
          (e.observed = r));
      }
      ensureResizeObserver() {
        this.resizeObserver ||
          typeof ResizeObserver > `u` ||
          (this.resizeObserver = new ResizeObserver((e) => {
            for (let t = 0; t < e.length; t++) {
              let n = e[t],
                r = this.elementIdsByHtmlElement.get(n.target),
                i = r === void 0 ? void 0 : this.elementsById.get(r);
              if (i?.element === n.target && i.attached) {
                this.scheduleRefresh();
                return;
              }
            }
          }));
      }
      schedulePostLayoutCallbacks() {
        !this.pendingPostLayoutCallbacks ||
          this.postLayoutFlushScheduled ||
          this.postLayoutDeferralDepth !== 0 ||
          this.destroyed ||
          ((this.postLayoutFlushScheduled = !0),
          this.postLayoutScheduler
            ? this.postLayoutScheduler(this.flushPostLayoutCallbacks)
            : Promise.resolve().then(this.flushPostLayoutCallbacks));
      }
      performUpdates() {
        ((this.observersToCommit = void 0), this.measureOnMeasureObservers());
        let e = this.measureElementLayouts();
        (this.commitLayoutObservers(),
          this.notifyOnLayoutCallbacks(e),
          this.onLayoutPassCommitted());
      }
      measureOnMeasureObservers() {
        for (let e of this.elementIdsWithMeasureObserver) {
          let t = this.elementsById.get(e)?.measureObserver;
          if (t && t.layoutElement.attached) {
            t.preparedCommit = !1;
            try {
              (t.observer.onMeasure(t.layoutElement.element),
                (t.preparedCommit = !!t.observer.onCommit));
            } catch (e) {
              this.logObserverError(`measure`, t, e);
            }
          }
        }
      }
      measureElementLayouts() {
        let e;
        for (let t of this.elementsById.values()) {
          if (!t.attached) continue;
          let n = t.sizeObserverCount !== 0,
            r = !!t.onLayout,
            o = n || r ? t.element.getBoundingClientRect() : void 0;
          if ((this.measureElementLayoutObservers(t, o), o && r)) {
            let n = i(t.element, o),
              r = !t.lastFrame || !a(t.lastFrame, n);
            (t.forceOnLayout || r) &&
              ((t.forceOnLayout = !1), (t.lastFrame = n), (e ??= []).push(t));
          }
        }
        return e;
      }
      measureElementLayoutObservers(e, t) {
        let n = e.observers;
        if (n)
          for (let r in n) {
            let i = n[r];
            if (!i) continue;
            let a = i.preparedCommit;
            if (((i.preparedCommit = !1), i.observer.onLayoutRead))
              try {
                (i.observer.onLayoutRead(e.element),
                  (a ||= !!i.observer.onCommit));
              } catch (e) {
                this.logObserverError(`read layout`, i, e);
              }
            if (
              t &&
              i.observer.onSizeChanged &&
              (!i.hasSize || i.width !== t.width || i.height !== t.height)
            )
              try {
                (i.observer.onSizeChanged(t.width, t.height),
                  (i.width = t.width),
                  (i.height = t.height),
                  (i.hasSize = !0),
                  (a ||= !!i.observer.onCommit));
              } catch (e) {
                this.logObserverError(`notify size change`, i, e);
              }
            a && (this.observersToCommit ??= []).push(i);
          }
      }
      commitLayoutObservers() {
        let e = this.observersToCommit;
        if (((this.observersToCommit = void 0), e))
          for (let t = 0; t < e.length; t++) {
            let n = e[t];
            if (n.layoutElement.observers?.[n.attributeName] === n)
              try {
                n.observer.onCommit(n.layoutElement.element);
              } catch (e) {
                this.logObserverError(`commit`, n, e);
              }
          }
      }
      notifyOnLayoutCallbacks(e) {
        if (!e) return;
        let t = () => {
          for (let t = 0; t < e.length; t++) {
            let r = e[t],
              i = r.onLayout,
              a = r.lastFrame;
            if (i && a)
              try {
                i(a);
              } catch (e) {
                let t = e instanceof Error ? e.message : String(e);
                n.isLoggingEnabled &&
                  console.error(
                    `Valdi web renderer failed to call 'onLayout' on node ${r.id}: ${t}`,
                  );
              }
          }
        };
        this.renderCompleteScheduler ? this.renderCompleteScheduler(t) : t();
      }
      logObserverError(e, t, r) {
        let i = r instanceof Error ? r.message : String(r);
        n.isLoggingEnabled &&
          console.error(
            `Valdi web renderer failed to ${e} layout observer '${t.attributeName}' on node ${t.layoutElement.id} (${t.layoutElement.viewClass}): ${i}`,
          );
      }
    };
  }),
  E = i((e, t) => {
    ((t.path = `web_renderer/src/VisibilityObserverController`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.VisibilityObserverController = void 0));
    var n = [];
    e.VisibilityObserverController = class {
      constructor() {
        ((this.observedElementsById = new Map()),
          (this.elementIdsByHtmlElement = new WeakMap()));
      }
      setRoot(e) {
        this.htmlRoot !== e &&
          ((this.htmlRoot = e),
          this.recreateIntersectionObserver(),
          this.scheduleRefresh(!1));
      }
      registerObserver(e) {
        ((this.observer = e),
          this.ensureIntersectionObserver(),
          this.scheduleRefresh(!1));
      }
      observeElement(e, t) {
        var n;
        let r = this.observedElementsById.get(e);
        r?.element !== t &&
          (this.ensureIntersectionObserver(),
          r &&
            ((n = this.intersectionObserver) == null || n.unobserve(r.element),
            this.elementIdsByHtmlElement.delete(r.element)),
          this.observedElementsById.set(e, { element: t, isVisible: !1 }),
          this.elementIdsByHtmlElement.set(t, e),
          this.intersectionObserver
            ? (this.intersectionObserver.observe(t),
              typeof document < `u` &&
                document.visibilityState === `hidden` &&
                Promise.resolve().then(() => {
                  this.observedElementsById.get(e)?.element === t &&
                    this.scheduleRefresh(!0);
                }))
            : this.scheduleRefresh(!1));
      }
      unobserveElement(e) {
        this.destroyElement(e);
      }
      destroyElement(e) {
        var t;
        let n = this.observedElementsById.get(e);
        n &&
          ((t = this.intersectionObserver) == null || t.unobserve(n.element),
          this.elementIdsByHtmlElement.delete(n.element),
          this.observedElementsById.delete(e));
      }
      scheduleRefresh(e) {
        (this.processPendingIntersectionEntries(),
          e &&
            typeof document < `u` &&
            document.visibilityState === `hidden` &&
            this.processHiddenPageIntersections());
      }
      drainScheduledRefresh(e) {
        (this.processPendingIntersectionEntries(),
          e &&
            typeof document < `u` &&
            document.visibilityState === `hidden` &&
            this.processHiddenPageIntersections());
      }
      destroy() {
        var e;
        ((e = this.intersectionObserver) == null || e.disconnect(),
          (this.intersectionObserver = void 0),
          (this.observer = void 0),
          (this.htmlRoot = void 0),
          this.observedElementsById.clear());
      }
      ensureIntersectionObserver() {
        if (this.intersectionObserver || !this.observer || !this.htmlRoot)
          return;
        let e =
          typeof ShadowRoot < `u` && this.htmlRoot instanceof ShadowRoot
            ? null
            : this.htmlRoot;
        this.intersectionObserver = new IntersectionObserver(
          (e) => this.processIntersectionEntries(e),
          { root: e, threshold: [0, 1] },
        );
        for (let e of this.observedElementsById.values())
          this.intersectionObserver.observe(e.element);
      }
      recreateIntersectionObserver() {
        var e;
        ((e = this.intersectionObserver) == null || e.disconnect(),
          (this.intersectionObserver = void 0),
          this.ensureIntersectionObserver());
      }
      processPendingIntersectionEntries() {
        let e = this.intersectionObserver?.takeRecords();
        e?.length && this.processIntersectionEntries(e);
      }
      processHiddenPageIntersections() {
        let e = this.htmlRoot;
        if (this.observer === void 0 || e === void 0) return;
        let t =
            typeof ShadowRoot < `u` && e instanceof ShadowRoot
              ? {
                  left: 0,
                  top: 0,
                  right: window.innerWidth,
                  bottom: window.innerHeight,
                }
              : e.getBoundingClientRect(),
          n = [];
        (this.observedElementsById.forEach((e) => {
          let r = e.element.getBoundingClientRect(),
            i = Math.max(r.left, t.left),
            a = Math.max(r.top, t.top),
            o = Math.min(r.right, t.right),
            s = Math.min(r.bottom, t.bottom),
            c = Math.max(0, o - i),
            l = Math.max(0, s - a);
          n.push({
            boundingClientRect: r,
            intersectionRatio:
              r.width > 0 && r.height > 0 ? (c * l) / (r.width * r.height) : 0,
            intersectionRect: {
              bottom: s,
              height: l,
              left: i,
              right: o,
              top: a,
              width: c,
              x: i,
              y: a,
            },
            isIntersecting: c > 0 && l > 0,
            rootBounds: t,
            target: e.element,
            time: performance.now(),
          });
        }),
          this.processIntersectionEntries(n));
      }
      processIntersectionEntries(e) {
        let t = this.observer;
        if (!t || !this.htmlRoot) return;
        let r, i, a;
        for (let t = 0; t < e.length; t++) {
          let n = e[t],
            o = this.elementIdsByHtmlElement.get(n.target);
          if (o === void 0) continue;
          let s = this.observedElementsById.get(o);
          if (!s || s.element !== n.target) continue;
          let c = this.visibleViewportForIntersectionEntry(n),
            l = s.isVisible;
          c && c.width > 0 && c.height > 0
            ? ((s.isVisible = !0),
              l || (r ??= []).push(o),
              this.hasSameViewport(s, c) ||
                ((s.lastViewport = [c.x, c.y, c.width, c.height]),
                (a ??= []).push(o, c.x, c.y, c.width, c.height)))
            : l &&
              ((s.isVisible = !1),
              (s.lastViewport = void 0),
              (i ??= []).push(o));
        }
        (r || i || a) && t(r ?? n, i ?? n, a ?? n, performance.now());
      }
      hasSameViewport(e, t) {
        let n = e.lastViewport;
        return (
          !!n &&
          n[0] === t.x &&
          n[1] === t.y &&
          n[2] === t.width &&
          n[3] === t.height
        );
      }
      visibleViewportForIntersectionEntry(e) {
        let t = e.intersectionRect;
        if (!e.isIntersecting || t.width <= 0 || t.height <= 0) return;
        let n = e.boundingClientRect;
        return {
          x: t.left - n.left,
          y: t.top - n.top,
          width: t.width,
          height: t.height,
        };
      }
    };
  }),
  D = i((e, t) => {
    ((t.path = `valdi_core/src/AnimationOptions`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.SPRING_DEFAULT_DAMPING =
        e.SPRING_DEFAULT_STIFFNESS =
        e.AnimationAppearance =
        e.AnimationCurve =
          void 0));
    var n;
    (function (e) {
      ((e.Linear = `linear`),
        (e.EaseIn = `easeIn`),
        (e.EaseOut = `easeOut`),
        (e.EaseInOut = `easeInOut`));
    })(n || (e.AnimationCurve = n = {}));
    var r;
    ((function (e) {
      ((e.SLIDE_IN = { translationX: -1 }),
        (e.SLIDE_OUT = { translationX: 1 }),
        (e.FADE = { opacity: 0 }),
        (e.SCALE_FROM_CENTER = { scaleX: 0, scaleY: 0 }));
    })(r || (e.AnimationAppearance = r = {})),
      (e.SPRING_DEFAULT_STIFFNESS = 381.47),
      (e.SPRING_DEFAULT_DAMPING = 20.1));
  }),
  O = i((e, t) => {
    ((t.path = `web_renderer/src/animations/AnimationTimingFunctions`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.makeAnimationTimingFunction = void 0));
    var n = D(),
      r = (e) => e,
      i = c(0.42, 0, 1, 1),
      a = c(0, 0, 0.58, 1),
      o = c(0.42, 0, 0.58, 1);
    function s(e) {
      if (!Number.isFinite(e.duration) || e.duration < 0)
        throw Error(
          `Animation duration must be a finite value greater than or equal to zero`,
        );
      if (`controlPoints` in e) {
        let t = e.controlPoints;
        if (
          t.length !== 4 ||
          t.some((e) => !Number.isFinite(e)) ||
          t[0] < 0 ||
          t[0] > 1 ||
          t[2] < 0 ||
          t[2] > 1
        )
          throw Error(
            `Animation controlPoints must contain four finite values with x coordinates between 0 and 1`,
          );
        return c(t[0], t[1], t[2], t[3]);
      }
      switch (e.curve ?? n.AnimationCurve.EaseInOut) {
        case n.AnimationCurve.Linear:
          return r;
        case n.AnimationCurve.EaseIn:
          return i;
        case n.AnimationCurve.EaseOut:
          return a;
        case n.AnimationCurve.EaseInOut:
          return o;
      }
    }
    e.makeAnimationTimingFunction = s;
    function c(e, t, n, r) {
      let i = (e, t, n) => {
        let r = 1 - e;
        return 3 * r * r * e * t + 3 * r * e * e * n + e * e * e;
      };
      return (a) => {
        let o = 0,
          s = 1,
          c = a;
        for (let t = 0; t < 12; t++) {
          let t = i(c, e, n);
          if (Math.abs(t - a) < 1e-6) break;
          (t < a ? (o = c) : (s = c), (c = (o + s) / 2));
        }
        return i(c, t, r);
      };
    }
  }),
  k = i((e, t) => {
    ((t.path = `web_renderer/src/animations/AnimationController`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.AnimationController = void 0));
    var n = $().getValdiRuntime(),
      r = O(),
      i = 1e3 / 16;
    e.AnimationController = class {
      constructor() {
        ((this.transactionsByToken = new Map()),
          (this.destroyed = !1),
          (this.runFrame = (e) => {
            if (((this.frameRequest = void 0), !this.destroyed)) {
              for (let t of Array.from(this.transactionsByToken.values())) {
                for (let n of Array.from(t.animations)) {
                  if (n.keyAnimation.finished) {
                    t.animations.delete(n);
                    continue;
                  }
                  let r = a(n, e);
                  r.finished
                    ? (this.completeAnimation(n), t.animations.delete(n))
                    : this.applyProgress(n, r.progress) ||
                      (n.keyAnimation.cancel(), t.animations.delete(n));
                }
                t.animations.size === 0 && this.finishTransaction(t, !1);
              }
              this.scheduleFrameIfNeeded();
            }
          }));
      }
      commit(e) {
        if (this.destroyed) {
          e.complete(!0);
          return;
        }
        let t = e.options,
          n;
        (c(t)
          ? (l(t.stiffness, t.damping), (n = void 0))
          : (n = (0, r.makeAnimationTimingFunction)(t)),
          this.cancelTransaction(e.token));
        let i = e.takeAnimations(),
          a = u(),
          o = {
            animator: e,
            animations: new Set(),
            startTimestamp: a,
            timingFunction: n,
          };
        this.transactionsByToken.set(e.token, o);
        for (let t of i) {
          let n = {
            keyAnimation: t,
            transaction: o,
            springState: c(e.options)
              ? { value: 0, velocity: 0, lastTimestamp: a }
              : void 0,
          };
          t.finished ||
            (o.animations.add(n),
            this.applyProgress(n, 0) || (t.cancel(), o.animations.delete(n)));
        }
        if (o.animations.size === 0) {
          this.finishTransaction(o, !1);
          return;
        }
        this.scheduleFrameIfNeeded();
      }
      cancelTransaction(e) {
        let t = this.transactionsByToken.get(e);
        if (!t) return;
        let n = Array.from(t.animations);
        for (let e of n)
          (e.keyAnimation.finished || this.completeAnimation(e),
            t.animations.delete(e));
        (this.finishTransaction(t, !0), this.cancelFrameIfIdle());
      }
      destroy() {
        if (this.destroyed) return;
        ((this.destroyed = !0),
          this.frameRequest !== void 0 &&
            (cancelAnimationFrame(this.frameRequest),
            (this.frameRequest = void 0)));
        let e = Array.from(this.transactionsByToken.values());
        this.transactionsByToken.clear();
        for (let t of e) {
          for (let e of t.animations) e.keyAnimation.cancel();
          (t.animations.clear(), t.animator.complete(!0));
        }
      }
      applyProgress(e, t) {
        try {
          return e.keyAnimation.applyProgress(t);
        } catch (e) {
          return (
            n.isLoggingEnabled &&
              console.error(`Valdi web renderer animation failed`, e),
            !1
          );
        }
      }
      completeAnimation(e) {
        try {
          e.keyAnimation.complete();
        } catch (e) {
          n.isLoggingEnabled &&
            console.error(
              `Valdi web renderer final animation application failed`,
              e,
            );
        }
      }
      finishTransaction(e, t) {
        this.transactionsByToken.get(e.animator.token) === e &&
          (this.transactionsByToken.delete(e.animator.token),
          e.animator.complete(t));
      }
      scheduleFrameIfNeeded() {
        this.frameRequest !== void 0 ||
          this.transactionsByToken.size === 0 ||
          this.destroyed ||
          (this.frameRequest = requestAnimationFrame(this.runFrame));
      }
      cancelFrameIfIdle() {
        this.transactionsByToken.size === 0 &&
          this.frameRequest !== void 0 &&
          (cancelAnimationFrame(this.frameRequest),
          (this.frameRequest = void 0));
      }
    };
    function a(e, t) {
      let n = e.transaction.animator.options;
      if (c(n)) return o(e, t, n.stiffness, n.damping);
      let r =
        n.duration <= 0
          ? 1
          : Math.max(
              0,
              Math.min(
                1,
                (t - e.transaction.startTimestamp) / (n.duration * 1e3),
              ),
            );
      return { progress: e.transaction.timingFunction(r), finished: r >= 1 };
    }
    function o(e, t, n, r) {
      let a = e.springState,
        o = Math.max(0, t - a.lastTimestamp) / 1e3;
      ((a.lastTimestamp = t), o > 0 && s(a, o, n, r));
      let c = Math.max(Math.abs(e.keyAnimation.minimumVisibleChange), 2 ** -52),
        l = Math.abs(a.value - 1) < c && Math.abs(a.velocity) < c * i;
      return (
        l && ((a.value = 1), (a.velocity = 0)),
        { progress: a.value, finished: l }
      );
    }
    function s(e, t, n, r) {
      let i = Math.sqrt(n),
        a = r / (2 * i),
        o = e.value - 1,
        s = e.velocity,
        c,
        l;
      if (a > 1) {
        let e = i * Math.sqrt(a * a - 1),
          n = -a * i + e,
          r = -a * i - e,
          u = o - (r * o - s) / (r - n),
          d = (r * o - s) / (r - n),
          f = Math.exp(r * t),
          p = Math.exp(n * t);
        ((c = u * f + d * p), (l = u * r * f + d * n * p));
      } else if (Math.abs(a - 1) < 2 ** -52) {
        let e = o,
          n = s + i * o,
          r = Math.exp(-i * t);
        ((c = (e + n * t) * r), (l = c * -i + n * r));
      } else {
        let e = i * Math.sqrt(1 - a * a),
          n = o,
          r = (a * i * o + s) / e,
          u = Math.exp(-a * i * t),
          d = Math.cos(e * t),
          f = Math.sin(e * t);
        ((c = u * (n * d + r * f)),
          (l = c * -i * a + u * (-e * n * f + e * r * d)));
      }
      ((e.value = c + 1), (e.velocity = l));
    }
    function c(e) {
      return `stiffness` in e;
    }
    function l(e, t) {
      if (!Number.isFinite(e) || e <= 0)
        throw Error(
          `Animation spring stiffness must be a finite value greater than zero`,
        );
      if (!Number.isFinite(t) || t <= 0)
        throw Error(
          `Animation spring damping must be a finite value greater than zero`,
        );
    }
    function u() {
      return typeof performance > `u` ? Date.now() : performance.now();
    }
  }),
  A = i((e, t) => {
    ((t.path = `web_renderer/src/animations/Animator`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.Animator = void 0));
    var n = $().getValdiRuntime();
    e.Animator = class {
      constructor(e, t, n) {
        ((this.options = e),
          (this.token = t),
          (this.delegate = n),
          (this.animationsByOwner = new Map()),
          (this.hasLayoutMutation = !1),
          (this.sealed = !1),
          (this.preparedForCommit = !1),
          (this.completed = !1));
      }
      willApplyLayoutMutation() {
        this.hasLayoutMutation ||
          ((this.hasLayoutMutation = !0),
          this.delegate.animatorWillApplyLayoutMutation(this));
      }
      getCommitPreparation(e) {
        return this.commitPreparations?.get(e);
      }
      addCommitPreparation(e, t) {
        if (this.sealed || this.preparedForCommit)
          throw Error(
            `Cannot add a commit preparation to a committed animator`,
          );
        let n = (this.commitPreparations ??= new Map());
        if (n.has(e))
          throw Error(`Animator already has a commit preparation for '${e}'`);
        n.set(e, t);
      }
      prepareForCommit() {
        if (this.preparedForCommit)
          throw Error(`Animator was already prepared for commit`);
        this.preparedForCommit = !0;
        let e = this.commitPreparations;
        ((this.commitPreparations = void 0),
          e &&
            e.forEach((e) => {
              try {
                e.prepareForCommit(this);
              } catch (t) {
                (e.cancel(),
                  n.isLoggingEnabled &&
                    console.error(
                      `Valdi web renderer animation commit preparation failed`,
                      t,
                    ));
              }
            }));
      }
      addAnimation(e, t, n) {
        if (this.sealed)
          throw Error(`Cannot add an animation to a committed animator`);
        let r = this.animationsByOwner.get(e);
        r || ((r = new Map()), this.animationsByOwner.set(e, r));
        let i = r.get(t);
        (r.set(t, n), i && i !== n && i.cancel());
      }
      get empty() {
        for (let e of this.animationsByOwner.values())
          for (let t of e.values()) if (!t.finished) return !1;
        return !0;
      }
      takeAnimations() {
        if (this.sealed) throw Error(`Animator was already committed`);
        this.sealed = !0;
        let e = [];
        return (
          this.animationsByOwner.forEach((t) =>
            t.forEach((t) => {
              t.finished || e.push(t);
            }),
          ),
          this.animationsByOwner.clear(),
          e
        );
      }
      complete(e) {
        if (this.completed) return;
        ((this.completed = !0), this.cancelCommitPreparations());
        let t = this.options.completion;
        if (t)
          try {
            t(e);
          } catch (e) {
            n.isLoggingEnabled &&
              console.error(
                `Valdi web renderer animation completion failed`,
                e,
              );
          }
      }
      cancelCommitPreparations() {
        let e = this.commitPreparations;
        ((this.commitPreparations = void 0), e?.forEach((e) => e.cancel()));
      }
    };
  }),
  j = i((e, t) => {
    ((t.path = `web_renderer/src/utils/cssFunction`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.parseCssFunction = void 0));
    var n = C();
    Object.defineProperty(e, "parseCssFunction", {
      enumerable: !0,
      get: function () {
        return n.parseCssFunction;
      },
    });
  }),
  M = i((e, t) => {
    ((t.path = `web_renderer/src/attributes/AttributeApplierHelpers`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.resolveValdiGradientAngles =
        e.parseOptionalCssLength =
        e.parseCssTrackList =
        e.parseCssLength =
        e.parseString =
        e.parseBoolean =
        e.parseNumber =
          void 0));
    var n = j(),
      r = C(),
      i = 35,
      a = 37,
      o = 46,
      s = 45,
      c = 95;
    function l(e) {
      return e == null;
    }
    function u(e) {
      return (
        (0, r.isAsciiAlphaCode)(e) ||
        (0, r.isAsciiDigitCode)(e) ||
        e === c ||
        e === o ||
        e === a ||
        e === i ||
        e === s
      );
    }
    function d(e) {
      return (
        (0, r.isAsciiAlphaCode)(e) ||
        (0, r.isAsciiDigitCode)(e) ||
        e === o ||
        e === a
      );
    }
    function f(e, t) {
      if (typeof e != `number` || !Number.isFinite(e))
        throw Error(`Expected '${t}' to be a finite number`);
      return e;
    }
    e.parseNumber = f;
    function p(e, t) {
      if (typeof e != `boolean`) throw Error(`Expected '${t}' to be a boolean`);
      return e;
    }
    e.parseBoolean = p;
    function m(e, t) {
      if (typeof e != `string`) throw Error(`Expected '${t}' to be a string`);
      return e;
    }
    e.parseString = m;
    function h(e, t) {
      let n = t - 1;
      for (; n >= 0 && (0, r.isCssWhitespaceCode)(e.charCodeAt(n)); ) n--;
      return n < 6 || e.charCodeAt(n) !== 40
        ? !1
        : e.slice(n - 6, n) === `repeat`;
    }
    function g(e, t, n, r) {
      return (t > 0 && u(e.charCodeAt(t - 1))) ||
        (n < e.length && d(e.charCodeAt(n)))
        ? !1
        : !r || !h(e, t);
    }
    function _(e, t) {
      let n = ``,
        i = 0,
        a = 0;
      for (; a < e.length; ) {
        let o = (0, r.consumeCssNumber)(e, a);
        if (o < 0) {
          a++;
          continue;
        }
        (g(e, a, o, t) && ((n += e.slice(i, o)), (n += `px`), (i = o)),
          (a = o));
      }
      return n ? n + e.slice(i) : e;
    }
    function v(e, t) {
      if (typeof e == `number`) {
        if (!Number.isFinite(e))
          throw Error(`Expected '${t}' to be a finite CSS length`);
        return `${e}px`;
      }
      if (typeof e == `string`) return _(e, !1);
      throw Error(`Expected '${t}' to be a number or string CSS length`);
    }
    e.parseCssLength = v;
    function y(e, t) {
      if (typeof e == `number`) {
        if (!Number.isFinite(e))
          throw Error(`Expected '${t}' to be a finite CSS track size`);
        return `${e}px`;
      }
      if (typeof e == `string`) return _(e, !0);
      throw Error(`Expected '${t}' to be a number or string CSS track list`);
    }
    e.parseCssTrackList = y;
    function b(e, t) {
      return l(e) ? void 0 : v(e, t);
    }
    e.parseOptionalCssLength = b;
    var x = `linear-gradient(`,
      S = [180, 225, 270, 315, 0, 45, 90, 135];
    function w(e, t) {
      let n = t === `rad` ? e : (e * Math.PI) / 180;
      return S[Math.max(0, Math.min(7, Math.floor(n / (Math.PI / 4))))];
    }
    function T(e) {
      let t, n;
      if (e.endsWith(`deg`)) ((t = `deg`), (n = e.length - 3));
      else if (e.endsWith(`rad`)) ((t = `rad`), (n = e.length - 3));
      else return;
      let i = e.slice(0, n);
      if (i.length === 0 || (0, r.consumeCssNumber)(i, 0) !== i.length) return;
      let a = Number(i);
      return Number.isFinite(a) ? { angle: a, unit: t } : void 0;
    }
    function E(e) {
      let t = (0, n.parseCssFunction)(e);
      if (!t || t.name !== `linear-gradient` || t.parameters.length === 0)
        return e;
      let r = T(t.parameters[0]);
      return r
        ? `${x}${[`${w(r.angle, r.unit)}deg`, ...t.parameters.slice(1)].join(`, `)})`
        : e;
    }
    e.resolveValdiGradientAngles = E;
  }),
  N = i((e, t) => {
    ((t.path = `web_renderer/src/attributes/AttributesBinder`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.AttributesBinder =
        e.MIN_VISIBLE_CHANGE_PIXEL =
        e.MIN_VISIBLE_CHANGE_COLOR =
        e.MIN_VISIBLE_CHANGE_ALPHA =
          void 0));
    var n = M();
    ((e.MIN_VISIBLE_CHANGE_ALPHA = 0.0039),
      (e.MIN_VISIBLE_CHANGE_COLOR = 0.0039),
      (e.MIN_VISIBLE_CHANGE_PIXEL = 16e-5));
    var r =
      typeof CSS > `u` ||
      (typeof CSS.supports == `function` &&
        CSS.supports(`color`, `color-mix(in srgb, black 50%, white 50%)`));
    function i(e) {
      return e.replace(/-([a-z])/g, (e, t) => t.toUpperCase());
    }
    function a(e, t, r, i) {
      return e == null ? t : i.resolveColor((0, n.parseString)(e, r));
    }
    function o(e, t, r, i, a) {
      t !== void 0 &&
        ((e.cssManaged = !0),
        (e.cssTarget = r),
        (e.viewAttributeStyleProperty = i ? t : void 0),
        (e.toCSS = (e, r, i) => {
          let o = `${t}: ${i.colorToCSSVariable((0, n.parseString)(e, r))}`;
          return a === void 0 ? o : `${o};\n${a}`;
        }));
    }
    e.AttributesBinder = class {
      constructor() {
        this.attributeAppliers = {};
      }
      bindAttribute(e, t) {
        this.attributeAppliers[e] = t;
      }
      bindNoOpAttribute(e, t) {
        this.bindAttribute(e, { layoutDependent: t, apply() {}, reset() {} });
      }
      bindDirectAttribute(e, t, n) {
        this.bindAttribute(e, {
          layoutDependent: n,
          apply(e, n) {
            e.setAttribute(t, String(n));
          },
          reset(e) {
            e.removeAttribute(t);
          },
        });
      }
      bindAriaBooleanAttribute(e, t, n) {
        this.bindAttribute(e, {
          layoutDependent: n,
          apply(e, n) {
            e.setAttribute(t, String(!!n));
          },
          reset(e) {
            e.removeAttribute(t);
          },
        });
      }
      bindNumberAttribute(e, t, r, i, a) {
        let o = {
          layoutDependent: i,
          apply(e, r, i, a) {
            t(e, (0, n.parseNumber)(r, i), a, i);
          },
          reset(e, t, n) {
            r(e, n, t);
          },
        };
        (a && (o.toCSS = (e, t) => a((0, n.parseNumber)(e, t))),
          this.bindAttribute(e, o));
      }
      bindAnimatableNumberAttribute(e, t, r, i, a) {
        let o = (r) => (r == null ? t : (0, n.parseNumber)(r, e));
        this.bindAttribute(e, {
          animationMinimumVisibleChange: r,
          makeAnimationInterpolator(e, t, n, r) {
            let i = o(t),
              a = o(n);
            return (e) => i + (a - i) * e;
          },
          apply(e, t, r, a) {
            i(e, (0, n.parseNumber)(t, r), a, r);
          },
          reset(e, t, n) {
            a(e, n, t);
          },
        });
      }
      bindBooleanAttribute(e, t, r, i, a) {
        let o = {
          layoutDependent: i,
          apply(e, r, i, a) {
            t(e, (0, n.parseBoolean)(r, i), a, i);
          },
          reset(e, t, n) {
            r(e, n, t);
          },
        };
        (a && (o.toCSS = (e, t) => a((0, n.parseBoolean)(e, t))),
          this.bindAttribute(e, o));
      }
      bindStringAttribute(e, t, r, i, a) {
        let o = {
          layoutDependent: i,
          apply(e, r, i, a) {
            t(e, (0, n.parseString)(r, i), a, i);
          },
          reset(e, t, n) {
            r(e, n, t);
          },
        };
        (a && (o.toCSS = (e, t) => a((0, n.parseString)(e, t))),
          this.bindAttribute(e, o));
      }
      bindFunctionAttribute(e, t, n, r) {
        this.bindAttribute(e, {
          layoutDependent: r,
          apply(e, n, r, i) {
            if (typeof n != `function`)
              throw Error(`Expected '${r}' to be a function`);
            t(e, n, i, r);
          },
          reset(e, t, r) {
            n(e, r, t);
          },
        });
      }
      bindEnumAttribute(e, t, r, i, a, o) {
        let s = new Set(t),
          c = (e, t) => {
            let r = (0, n.parseString)(e, t);
            if (!s.has(r)) throw Error(`Invalid '${t}' value '${r}'`);
            return r;
          },
          l = {
            layoutDependent: a,
            apply(e, t, n, i) {
              r(e, c(t, n), i, n);
            },
            reset(e, t, n) {
              i(e, n, t);
            },
          };
        (o && (l.toCSS = (e, t) => o(c(e, t))), this.bindAttribute(e, l));
      }
      bindCssLengthStyleAttribute(e, t, r) {
        let a = i(t);
        this.bindAttribute(e, {
          layoutDependent: r,
          toCSS(e, r) {
            return `${t}: ${(0, n.parseCssLength)(e, r)}`;
          },
          apply(e, t, r) {
            e.style[a] = (0, n.parseCssLength)(t, r);
          },
          reset(e) {
            e.style[a] = ``;
          },
        });
      }
      bindCssTrackListStyleAttribute(e, t, r) {
        let a = i(t);
        this.bindAttribute(e, {
          layoutDependent: r,
          toCSS(e, r) {
            return `${t}: ${(0, n.parseCssTrackList)(e, r)}`;
          },
          apply(e, t, r) {
            e.style[a] = (0, n.parseCssTrackList)(t, r);
          },
          reset(e) {
            e.style[a] = ``;
          },
        });
      }
      bindStyleValueAttribute(e, t, n) {
        let r = i(t);
        this.bindAttribute(e, {
          layoutDependent: n,
          toCSS(e) {
            if (
              (typeof e != `number` || Number.isFinite(e)) &&
              (typeof e == `string` || typeof e == `number`)
            )
              return `${t}: ${String(e)}`;
          },
          apply(e, t) {
            e.style[r] = String(t);
          },
          reset(e) {
            e.style[r] = ``;
          },
        });
      }
      bindColorAttribute(e, t, r, i, a, s, c, l) {
        let u = {
          colorDependent: !0,
          layoutDependent: i,
          apply(e, r, i, a) {
            t(e, a.resolveColor((0, n.parseString)(r, i)), a, i);
          },
          reset(e, t, n) {
            r(e, n, t);
          },
        };
        (o(u, a, s, c, l), this.bindAttribute(e, u));
      }
      bindAnimatableColorAttribute(e, t, i, s, c, l, u, d, f) {
        let p = {
          colorDependent: !0,
          apply(e, t, r, i) {
            s(e, i.resolveColor((0, n.parseString)(t, r)), i, r);
          },
          reset(e, t, n) {
            c(e, n, t);
          },
        };
        (r &&
          ((p.animationMinimumVisibleChange = i),
          (p.makeAnimationInterpolator = (n, r, i, o) => {
            let s = a(r, t, e, o),
              c = a(i, t, e, o);
            return (e) => {
              let t = Math.max(0, Math.min(1, e));
              if (t <= 0) return s;
              if (t >= 1) return c;
              let n = t * 100;
              return `color-mix(in srgb, ${s} ${100 - n}%, ${c} ${n}%)`;
            };
          })),
          o(p, l, u, d, f),
          this.bindAttribute(e, p));
      }
      bindColorStyleAttribute(e, t, r, i) {
        this.bindColorAttribute(
          e,
          (e, r) => {
            e.style[t] = (0, n.resolveValdiGradientAngles)(r);
          },
          (e) => {
            e.style[t] = r;
          },
          i,
          void 0,
          void 0,
          !1,
          void 0,
        );
      }
    };
  }),
  P = i((e, t) => {
    ((t.path = `web_renderer/src/animations/KeyAnimation`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.KeyAnimation = void 0),
      (e.KeyAnimation = class {
        constructor(e) {
          ((this.minimumVisibleChange = e), (this.finishedValue = !1));
        }
        get finished() {
          return this.finishedValue;
        }
        cancel() {
          this.finishedValue || ((this.finishedValue = !0), this.didFinish());
        }
        complete() {
          if (!this.finishedValue)
            try {
              this.applyFinalValue();
            } finally {
              this.cancel();
            }
        }
        didFinish() {}
      }));
  }),
  F = i((e, t) => {
    ((t.path = `web_renderer/src/animations/LayoutAnimation`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.captureLayoutSnapshot =
        e.LayoutAnimation =
        e.LayoutAnimationPass =
          void 0));
    var n = N(),
      r = P(),
      i = `layout`,
      a = 1e-4,
      o = 0.01,
      s = { x: 0, y: 0 },
      c =
        typeof CSS > `u` ||
        typeof CSS.supports != `function` ||
        (CSS.supports(`translate`, `1px 1px`) && CSS.supports(`scale`, `1 1`));
    e.LayoutAnimationPass = class {
      constructor(e, t) {
        ((this.tree = e), (this.initialSnapshot = t));
      }
      prepareForCommit(e) {
        let t = this.tree,
          n = this.initialSnapshot;
        if (((this.tree = void 0), (this.initialSnapshot = void 0), !t || !n))
          return;
        let r = new l(n, t.captureLayoutAnimationSnapshot(), t);
        if (r.empty) {
          r.cancel();
          return;
        }
        (t.setActiveLayoutAnimation(r), e.addAnimation(t, i, r));
      }
      cancel() {
        ((this.tree = void 0), (this.initialSnapshot = void 0));
      }
    };
    var l = class extends r.KeyAnimation {
      constructor(e, t, r) {
        (super(n.MIN_VISIBLE_CHANGE_PIXEL),
          (this.tree = r),
          (this.recordsByNode = new Map()),
          (this.destroying = !1),
          (this.records = c ? f(e, t, this.recordsByNode) : []));
        for (let e of this.records) e.node.setLayoutAnimation(this);
      }
      get empty() {
        return this.records.length === 0;
      }
      getFrame(e, t) {
        let n = this.recordsByNode.get(e);
        return n ? (t ? n.currentFrame : n.endFrame) : void 0;
      }
      cancelAnimationsWithChangedFrames() {
        let e = !1;
        for (let t of this.records) {
          let n = t.node;
          n &&
            b(t.endFrame, p(n.htmlElement)) &&
            (_(t),
            this.recordsByNode.delete(n),
            n.clearLayoutAnimation(this),
            (t.node = void 0),
            (e = !0));
        }
        if (this.recordsByNode.size === 0) {
          e && this.cancel();
          return;
        }
        let t = this.resolveActiveParents();
        (e || t) && this.applyCurrentFrames();
      }
      completeNode(e) {
        this.removeNode(e, !0);
      }
      retireNode(e) {
        this.removeNode(e, !1);
      }
      destroy() {
        if (!this.finished) {
          this.destroying = !0;
          for (let e of this.records) {
            let t = e.node;
            t &&
              (t.clearLayoutAnimation(this),
              this.recordsByNode.delete(t),
              (e.node = void 0));
          }
          ((this.records.length = 0), this.cancel());
        }
      }
      applyProgress(e) {
        for (let t of this.records) {
          if (!t.node) continue;
          let n = t.startFrame,
            r = t.endFrame,
            i = t.currentFrame;
          ((i.x = y(n.x, r.x, e)),
            (i.y = y(n.y, r.y, e)),
            (i.width = t.sizeApplier ? y(n.width, r.width, e) : r.width),
            (i.height = t.sizeApplier ? y(n.height, r.height, e) : r.height));
        }
        return (this.applyCurrentFrames(), !0);
      }
      applyFinalValue() {
        this.clearAllProjections();
      }
      didFinish() {
        this.destroying || this.clearAllProjections();
        let e = this.tree;
        ((this.tree = void 0), e?.layoutAnimationDidFinish(this));
      }
      applyCurrentFrames() {
        for (let e of this.records) {
          let t = e.node;
          if (!t) continue;
          let n = e.endFrame,
            r = e.currentFrame,
            i = e.parent?.projection ?? s,
            o = r.x - n.x - i.x,
            c = r.y - n.y - i.y,
            l = e.sizeApplier ? Math.max(a, r.width / n.width) : 1,
            u = e.sizeApplier ? Math.max(a, r.height / n.height) : 1,
            d = e.sizeApplier?.apply(l, u) ?? s;
          (t.htmlElement.style.setProperty(
            `translate`,
            `${o + d.x}px ${c + d.y}px`,
          ),
            (e.projection.x = r.x - n.x),
            (e.projection.y = r.y - n.y));
        }
      }
      resolveActiveParents() {
        let e = !1;
        for (let t of this.records) {
          let n = t.node;
          if (!n) continue;
          let r = n.getParent(),
            i;
          for (; r && ((i = this.recordsByNode.get(r)), !i); )
            r = r.getParent();
          t.parent !== i && ((t.parent = i), (e = !0));
        }
        return e;
      }
      removeNode(e, t) {
        let n = this.recordsByNode.get(e);
        n &&
          (t && _(n),
          this.recordsByNode.delete(e),
          e.clearLayoutAnimation(this),
          (n.node = void 0),
          this.recordsByNode.size === 0 && this.cancel());
      }
      clearAllProjections() {
        for (let e of this.records) {
          let t = e.node;
          t &&
            (_(e),
            t.clearLayoutAnimation(this),
            this.recordsByNode.delete(t),
            (e.node = void 0));
        }
        this.records.length = 0;
      }
    };
    e.LayoutAnimation = l;
    function u(e) {
      let t = [],
        n = new Map();
      if (!e || e.isDestroyed() || e.isPendingRemoval())
        return { entries: t, entriesByNode: n };
      let r = m(e.htmlElement);
      return (
        d(e, void 0, !0, r.x, r.y, t, n),
        { entries: t, entriesByNode: n }
      );
    }
    e.captureLayoutSnapshot = u;
    function d(e, t, n, r, i, a, o) {
      let s = e.htmlElement,
        c = { x: r, y: i, width: s.offsetWidth, height: s.offsetHeight },
        l = n && e.isAnimationEnabled(),
        u = t;
      if (c.width > 0 && c.height > 0) {
        let n = { node: e, parent: t, frame: c, animationsEnabled: l };
        (a.push(n), o.set(e, n), (u = e));
      }
      let f = e.getChildrenSnapshot();
      if (f.length === 0) return;
      let p = r,
        m = i;
      for (let e of f) {
        if (e.isDestroyed() || e.isPendingRemoval()) continue;
        let t = e.htmlElement;
        d(e, u, l, p + t.offsetLeft, m + t.offsetTop, a, o);
      }
    }
    function f(e, t, n) {
      let r = [],
        i = new Map(),
        a = new Map(),
        o = new Map();
      for (let c of t.entries) {
        if (!c.animationsEnabled) {
          o.set(c.node, !0);
          continue;
        }
        let t = e.entriesByNode.get(c.node);
        if (!t) continue;
        let l = c.parent ? i.get(c.parent) : void 0,
          u = c.parent ? a.get(c.parent) === !0 : !1,
          d = c.parent ? o.get(c.parent) === !0 : !1,
          f =
            x(t.frame.width, c.frame.width) ||
            x(t.frame.height, c.frame.height),
          p = x(t.frame.x, c.frame.x) || x(t.frame.y, c.frame.y),
          m = f
            ? c.node.makeLayoutAnimationSizeApplier(
                c.frame.width,
                c.frame.height,
              )
            : void 0,
          g = p || u || m !== void 0,
          _ = d || (g && h(c.node.htmlElement));
        if ((o.set(c.node, _), a.set(c.node, u || p), !g || _)) {
          (m?.reset(), i.set(c.node, l));
          continue;
        }
        let v = c.node.htmlElement.style,
          y = {
            node: c.node,
            startFrame: t.frame,
            endFrame: c.frame,
            currentFrame: Object.assign({}, c.frame),
            parent: l,
            originalTranslate: v.getPropertyValue(`translate`),
            sizeApplier: m,
            projection: Object.assign({}, s),
          };
        (r.push(y), n.set(c.node, y), i.set(c.node, y));
      }
      return r;
    }
    function p(e) {
      let t = m(e);
      return { x: t.x, y: t.y, width: e.offsetWidth, height: e.offsetHeight };
    }
    function m(e) {
      let t = 0,
        n = 0,
        r = e;
      for (; r; )
        ((t += r.offsetLeft), (n += r.offsetTop), (r = r.offsetParent));
      return { x: t, y: n };
    }
    function h(e) {
      return !g(
        (typeof getComputedStyle == `function` ? getComputedStyle(e) : e.style)
          .getPropertyValue(`translate`)
          .trim(),
      );
    }
    function g(e) {
      return e === `` || e === `none` || e === `0px` || e === `0px 0px`;
    }
    function _(e) {
      var t;
      let n = e.node?.htmlElement;
      n &&
        (v(n.style, `translate`, e.originalTranslate),
        (t = e.sizeApplier) == null || t.reset());
    }
    function v(e, t, n) {
      n ? e.setProperty(t, n) : e.removeProperty(t);
    }
    function y(e, t, n) {
      return e + (t - e) * n;
    }
    function b(e, t) {
      return (
        x(e.x, t.x) ||
        x(e.y, t.y) ||
        x(e.width, t.width) ||
        x(e.height, t.height)
      );
    }
    function x(e, t) {
      return Math.abs(e - t) > o;
    }
  }),
  I = i((e, t) => {
    ((t.path = `web_renderer/src/core/ViewAttributeElement`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ViewAttributeElement = void 0),
      (e.ViewAttributeElement = class {
        constructor(e, t) {
          ((this.element = e), (this.parentElement = t));
        }
        setInlineStyle(e, t) {
          (this.element.style.setProperty(e, t), this.ensureAttached(e, t));
        }
        ensureAttached(e, t) {
          this.parentElement &&
            this.element.parentElement !== this.parentElement &&
            e !== `border-color` &&
            e !== `border-style` &&
            t !== `` &&
            t !== `0` &&
            t !== `0px` &&
            t !== `none` &&
            t !== `transparent` &&
            t !== `rgba(0, 0, 0, 0)` &&
            this.parentElement.insertBefore(
              this.element,
              this.parentElement.firstChild,
            );
        }
      }));
  }),
  L = i((e, t) => {
    ((t.path = `web_renderer/src/core/ElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ElementClass = void 0));
    var n = l(),
      r = I();
    e.ElementClass = class {
      constructor(e, t, r = {}, i) {
        ((this.className = e),
          (this.attributeAppliers = t),
          (this.compositeAttributes = r),
          (this.unknownAttributeApplier = i),
          (this.registeredStyles = []),
          (this.cssClassName = `${n.VALDI_CLASS_PREFIX}${e}`));
        let a = {};
        (Object.keys(t).forEach((e) => {
          let n = t[e];
          if (
            n.toCSS &&
            (n.colorDependent || n.makeAnimationInterpolator) &&
            !n.cssManaged
          )
            throw Error(
              `CSS-convertible attribute '${e}' cannot depend on a palette or be animated`,
            );
          if (n.layoutDependent && n.makeAnimationInterpolator)
            throw Error(`Layout-dependent attribute '${e}' cannot be animated`);
          a[e] = { applier: n, composite: void 0, isCompositePart: !1 };
        }),
          Object.keys(r).forEach((e) => {
            let t = r[e];
            if (
              (!t.colorDependent &&
                t.parts.some((e) => e.colorDependent) &&
                (t.colorDependent = !0),
              !t.layoutDependent &&
                t.parts.some((e) => e.layoutDependent) &&
                (t.layoutDependent = !0),
              t.layoutDependent && t.makeAnimationInterpolator)
            )
              throw Error(
                `Layout-dependent composite attribute '${e}' cannot be animated`,
              );
            ((a[t.name] = {
              applier: void 0,
              composite: t,
              isCompositePart: !1,
            }),
              t.parts.forEach((e) => {
                let n = a[e.name];
                n
                  ? ((n.composite = t), (n.isCompositePart = !0))
                  : (a[e.name] = {
                      applier: void 0,
                      composite: t,
                      isCompositePart: !0,
                    });
              }));
          }),
          (this.elementAttributes = a));
      }
      populateStyleSheet(e) {}
      applyCanonicalClass(e) {
        e.classList.add(this.cssClassName);
      }
      createElement(e, t) {
        let n = this.templateElement;
        return (
          n ||
            ((n = this.onCreateElement()),
            this.applyCanonicalClass(n),
            (this.templateElement = n)),
          n.cloneNode(!0)
        );
      }
      createViewAttributeElement(e, t) {
        return new r.ViewAttributeElement(e, void 0);
      }
      getCSSSelectorSuffix(e) {
        return e.viewAttributeStyleProperty === void 0
          ? (e.cssTarget ?? ``)
          : this.getViewAttributeCSSSelectorSuffix(
              e.viewAttributeStyleProperty,
            );
      }
      getViewAttributeCSSSelectorSuffix(e) {
        return ``;
      }
      makeLayoutAnimationSizeApplier(e, t, n, r) {}
      destroy(e) {}
    };
  }),
  R = i((e, t) => {
    (a(),
      (t.path = `web_renderer/src/elements/AnimatedImageWebPlayer.js`),
      (e.loadLottieWebPlayer = function () {
        return o(
          () =>
            import(`./lottie_light-edbe5b17af6e.js`)
              .then((e) => n(e.default, 1))
              .then((e) => e.default || e),
          __vite__mapDeps([0, 1]),
          import.meta.url,
        );
      }));
  }),
  z = i((e, t) => {
    ((t.path = `web_renderer/src/elements/AnimatedImageSource`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.toLottieAnimationSource =
        e.isAnimationObject =
        e.prepareLottie =
        e.isStaticImageSource =
        e.isSupportedImageDataUrl =
        e.isAnimationDataUrl =
        e.loadLottieSource =
          void 0));
    var n = s(),
      r = y(),
      i = w(),
      a = /^data:image\/(?:avif|jpeg|png|webp);base64,/i,
      o = /^[^?#]*\.(?:apng|avif|bmp|gif|ico|jpe?g|png|svg|webp)(?:[?#].*)?$/i,
      c = 2097152;
    function l(e, t) {
      return n.__awaiter(this, void 0, void 0, function* () {
        if (typeof e != `string`) return e;
        let n = yield fetch(e, {
          redirect: `error`,
          referrerPolicy: `no-referrer`,
          signal: t,
        });
        if (!n.ok) throw Error(`Animation request failed with ${n.status}`);
        return n.json();
      });
    }
    e.loadLottieSource = l;
    function u(e) {
      return /^data:application\/(?:json|[^;,]+\+json|octet-stream)(?:[;,]|$)/i.test(
        e,
      );
    }
    e.isAnimationDataUrl = u;
    function d(e) {
      return typeof e == `string` && e.length <= c && a.test(e);
    }
    e.isSupportedImageDataUrl = d;
    function f(e) {
      return typeof e == `string` && (/^data:/i.test(e) ? !u(e) : o.test(e));
    }
    e.isStaticImageSource = f;
    function p(e, t) {
      if (!g(e) || !Array.isArray(e.layers))
        throw Error(`Invalid Lottie animation data`);
      if (
        e.segments != null &&
        (!Array.isArray(e.segments) || e.segments.length > 0)
      )
        throw Error(`External Lottie animation segments are not supported`);
      if (e.slots != null && (!g(e.slots) || Object.keys(e.slots).length > 0))
        throw Error(`Lottie asset slots are not supported`);
      let { assets: n, imageUrls: r } = m(e.assets, t);
      return (
        h(e.fonts),
        {
          data:
            n === void 0
              ? e
              : Object.assign(Object.assign({}, e), { assets: n }),
          imageUrls: r,
        }
      );
    }
    e.prepareLottie = p;
    function m(e, t) {
      if (e != null && !Array.isArray(e)) throw Error(`Invalid Lottie assets`);
      let n =
          typeof t == `string` && !u(t)
            ? new URL(t, document.baseURI).href
            : document.baseURI,
        r = new Set();
      return {
        assets: e?.map((e) => {
          if (!g(e)) throw Error(`Invalid Lottie asset`);
          if (
            Array.isArray(e.layers) &&
            e.p == null &&
            e.u == null &&
            e.sid == null
          )
            return e;
          if (
            typeof e.p != `string` ||
            (e.u != null && typeof e.u != `string`) ||
            e.sid != null
          )
            throw Error(`Invalid Lottie image source`);
          let t = e.e ? e.p : `${e.u ?? ``}${e.p}`,
            i = t;
          if (!d(t)) {
            let e = new URL(t, n);
            if (e.protocol !== `https:` && e.protocol !== `http:`)
              throw Error(`Unsupported Lottie image URL protocol`);
            ((i = e.href), r.add(i));
          }
          return Object.assign(Object.assign({}, e), { e: 1, p: i, u: `` });
        }),
        imageUrls: [...r],
      };
    }
    function h(e) {
      if (
        e != null &&
        (!g(e) ||
          (e.list != null && !Array.isArray(e.list)) ||
          !(e.list ?? []).every(
            (e) => g(e) && (e.fPath == null || e.fPath === ``),
          ))
      )
        throw Error(`External or invalid Lottie fonts are not supported`);
    }
    function g(e) {
      return typeof e == `object` && !!e && !Array.isArray(e);
    }
    e.isAnimationObject = g;
    function _(e) {
      let t = (0, r.resolveRuntimeByteAssetSource)(e);
      if (!t.toLowerCase().startsWith(`data:`))
        return f(t) ? void 0 : { url: e, text: void 0 };
      if (!u(t)) return;
      let n = t.toLowerCase().startsWith(`data:application/octet-stream`);
      try {
        let r = (0, i.decodeTextDataUrl)(t, `data:application/`);
        if (n && !r?.trimStart().startsWith(`{`)) return;
        if (r === void 0) throw Error(`Invalid Lottie animation data`);
        return { url: e, text: r };
      } catch (t) {
        return n
          ? void 0
          : {
              url: e,
              text: void 0,
              decodeError: t instanceof Error ? t.message : String(t),
            };
      }
    }
    e.toLottieAnimationSource = _;
  }),
  B = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ElementClassSupport`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.srcAttributeApplier =
        e.resolveRenderableSrc =
        e.borderAttributeApplier =
        e.setFont =
        e.replaceEventListener =
        e.setApplierCleanup =
        e.resolveFontCSSDescriptor =
        e.applyFontString =
        e.SYSTEM_FONT_FAMILY =
        e.setExclusiveModifierClass =
        e.setModifierClass =
        e.populatePaintViewAttributeStyleSheet =
        e.populateBaseViewElementStyleSheet =
        e.populateRootViewAttributeStyleSheet =
        e.populateBaseLayoutItemStyleSheet =
        e.populateBaseElementStyleSheet =
        e.createBaseLayoutItemElement =
        e.createBaseElement =
        e.getActiveElement =
        e.assignStyles =
        e.ATTRIBUTED_TEXT_BACKGROUND_MODIFIER_CLASS =
        e.ATTRIBUTED_TEXT_INLINE_VIEW_MODIFIER_CLASS =
        e.ATTRIBUTED_TEXT_INLINE_IMAGE_MODIFIER_CLASS =
        e.ATTRIBUTED_TEXT_OUTLINE_MODIFIER_CLASS =
        e.TEXT_DECORATION_NONE_MODIFIER_CLASS =
        e.TEXT_DECORATION_STRIKETHROUGH_MODIFIER_CLASS =
        e.TEXT_DECORATION_DOTTED_UNDERLINE_MODIFIER_CLASS =
        e.TEXT_DECORATION_DASHED_UNDERLINE_MODIFIER_CLASS =
        e.TEXT_DECORATION_UNDERLINE_MODIFIER_CLASS =
        e.LINE_CLAMP_NONE_MODIFIER_CLASS =
        e.LINE_CLAMP_MODIFIER_CLASS =
        e.TEXT_GRADIENT_MODIFIER_CLASS =
        e.FONT_DIRECT_MODIFIER_CLASS =
        e.FONT_ITALIC_MODIFIER_CLASS =
        e.FONT_SEMIBOLD_MODIFIER_CLASS =
        e.FONT_MEDIUM_MODIFIER_CLASS =
        e.SLOW_CLIPPING_MODIFIER_CLASS =
        e.MASKED_MODIFIER_CLASS =
        e.TAPPABLE_MODIFIER_CLASS =
          void 0));
    var n = M(),
      r = l(),
      i = y(),
      a = C(),
      o = `
  flex-shrink: 0;
  min-height: 0;
  min-width: 0;
  position: relative;
`,
      s = `
  ${o}
  display: flex;
  flex-direction: column;
`;
    ((e.TAPPABLE_MODIFIER_CLASS = `tappable`),
      (e.MASKED_MODIFIER_CLASS = `masked`),
      (e.SLOW_CLIPPING_MODIFIER_CLASS = `slow-clipping`),
      (e.FONT_MEDIUM_MODIFIER_CLASS = `font-medium`),
      (e.FONT_SEMIBOLD_MODIFIER_CLASS = `font-semibold`),
      (e.FONT_ITALIC_MODIFIER_CLASS = `font-italic`),
      (e.FONT_DIRECT_MODIFIER_CLASS = `font-direct`),
      (e.TEXT_GRADIENT_MODIFIER_CLASS = `text-gradient`),
      (e.LINE_CLAMP_MODIFIER_CLASS = `line-clamp`),
      (e.LINE_CLAMP_NONE_MODIFIER_CLASS = `line-clamp-none`),
      (e.TEXT_DECORATION_UNDERLINE_MODIFIER_CLASS = `text-decoration-underline`),
      (e.TEXT_DECORATION_DASHED_UNDERLINE_MODIFIER_CLASS = `text-decoration-dashed-underline`),
      (e.TEXT_DECORATION_DOTTED_UNDERLINE_MODIFIER_CLASS = `text-decoration-dotted-underline`),
      (e.TEXT_DECORATION_STRIKETHROUGH_MODIFIER_CLASS = `text-decoration-strikethrough`),
      (e.TEXT_DECORATION_NONE_MODIFIER_CLASS = `text-decoration-none`),
      (e.ATTRIBUTED_TEXT_OUTLINE_MODIFIER_CLASS = `attributed-text-outline`),
      (e.ATTRIBUTED_TEXT_INLINE_IMAGE_MODIFIER_CLASS = `attributed-text-inline-image`),
      (e.ATTRIBUTED_TEXT_INLINE_VIEW_MODIFIER_CLASS = `attributed-text-inline-view`),
      (e.ATTRIBUTED_TEXT_BACKGROUND_MODIFIER_CLASS = `attributed-text-background`));
    function c(e, t) {
      Object.assign(e.style, t);
    }
    e.assignStyles = c;
    function u(e) {
      let t = e.getRootNode();
      return typeof ShadowRoot < `u` && t instanceof ShadowRoot
        ? t.activeElement
        : document.activeElement;
    }
    e.getActiveElement = u;
    function d(e) {
      return document.createElement(e);
    }
    e.createBaseElement = d;
    function f(e) {
      return document.createElement(e);
    }
    e.createBaseLayoutItemElement = f;
    function p(e, t) {
      e.addClassRule(t, s);
    }
    e.populateBaseElementStyleSheet = p;
    function m(e, t) {
      e.addClassRule(t, o);
    }
    e.populateBaseLayoutItemStyleSheet = m;
    function h(t, n) {
      (t.addModifierClassRule(
        n,
        e.TAPPABLE_MODIFIER_CLASS,
        `
      cursor: pointer;
      pointer-events: auto;
    `,
      ),
        t.addModifierClassRule(
          n,
          e.MASKED_MODIFIER_CLASS,
          `
      mask-mode: luminance;
      mask-position: center;
      mask-repeat: no-repeat;
      mask-size: 100% 100%;
      -webkit-mask-position: center;
      -webkit-mask-repeat: no-repeat;
      -webkit-mask-size: 100% 100%;
      -webkit-mask-source-type: luminance;
    `,
        ),
        t.addModifierClassRule(
          n,
          e.SLOW_CLIPPING_MODIFIER_CLASS,
          `
      overflow: hidden;
    `,
        ));
    }
    function g(t, n) {
      (h(t, n),
        t.addClassRule(
          n,
          `
      border-style: solid;
      border-width: 0;
    `,
        ),
        t.addModifierClassRule(
          n,
          e.SLOW_CLIPPING_MODIFIER_CLASS,
          `box-shadow: none;`,
        ));
    }
    e.populateRootViewAttributeStyleSheet = g;
    function _(e, t) {
      (p(e, t), g(e, t));
    }
    e.populateBaseViewElementStyleSheet = _;
    function v(t, n) {
      (h(t, n),
        t.addRule(
          `.${n} > .valdi-paint-foreground`,
          `
      border-style: solid;
      border-width: 0;
    `,
        ),
        t.addRule(
          `.${n}.${r.VALDI_CLASS_PREFIX}${e.SLOW_CLIPPING_MODIFIER_CLASS} > .valdi-paint-background`,
          `box-shadow: none;`,
        ));
    }
    e.populatePaintViewAttributeStyleSheet = v;
    function b(e, t, n) {
      let i = `${r.VALDI_CLASS_PREFIX}${t}`;
      n ? e.classList.add(i) : e.classList.remove(i);
    }
    e.setModifierClass = b;
    function x(e, t, n, i) {
      let a = t.getState(n);
      a !== i &&
        (a !== void 0 && e.classList.remove(`${r.VALDI_CLASS_PREFIX}${a}`),
        i !== void 0 && e.classList.add(`${r.VALDI_CLASS_PREFIX}${i}`),
        t.setState(n, i));
    }
    ((e.setExclusiveModifierClass = x),
      (e.SYSTEM_FONT_FAMILY = `var(--font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif)`));
    var S = {
      largetitle: `2.125rem`,
      title1: `1.75rem`,
      title2: `1.375rem`,
      title3: `1.25rem`,
      headline: `1.0625rem`,
      body: `1.0625rem`,
      callout: `1rem`,
      subheadline: `0.9375rem`,
      footnote: `0.8125rem`,
      caption1: `0.75rem`,
      caption2: `0.6875rem`,
    };
    function w(e, t) {
      if (e.length < 2) return;
      if (e[1] !== `semantic`) return (0, n.parseCssLength)(Number(e[1]), t);
      if (e.length !== 3)
        throw Error(
          `Expected '${t}' semantic font to have the form '<fontName> semantic <textStyle>'`,
        );
      let r = S[e[2].toLowerCase()];
      if (r === void 0)
        throw Error(`Unknown semantic font text style '${e[2]}' for '${t}'`);
      return r;
    }
    function T(t, n) {
      let r = D(n);
      (b(t, e.FONT_MEDIUM_MODIFIER_CLASS, r.weight === `500`),
        b(t, e.FONT_SEMIBOLD_MODIFIER_CLASS, r.weight === `600`),
        b(t, e.FONT_ITALIC_MODIFIER_CLASS, r.style === `italic`),
        (t.style.fontFamily = ``),
        r.family !== e.SYSTEM_FONT_FAMILY && (t.style.fontFamily = r.family));
    }
    function E(e, t, n) {
      if (!t) throw Error(`Expected '${n}' to be a non-empty font string`);
      let r = t.split(` `);
      T(e, r[0]);
      let i = w(r, n);
      i !== void 0 && (e.style.fontSize = i);
    }
    e.applyFontString = E;
    function D(t) {
      let n = t,
        r,
        i;
      return (
        t === `system` || t === `title` || t.startsWith(`system-`)
          ? ((n = e.SYSTEM_FONT_FAMILY),
            t.includes(`medium`)
              ? (r = `500`)
              : (t.includes(`bold`) || t === `title`) && (r = `600`),
            t.includes(`italic`) && (i = `italic`))
          : t === `bold`
            ? ((n = e.SYSTEM_FONT_FAMILY), (r = `600`))
            : t === `italic` && ((n = e.SYSTEM_FONT_FAMILY), (i = `italic`)),
        { family: n, weight: r, style: i }
      );
    }
    e.resolveFontCSSDescriptor = D;
    function O(e, t) {
      let n = String(e);
      if (!n) throw Error(`Expected '${t}' to be a non-empty font string`);
      let r = n.split(` `),
        i = D(r[0]),
        a = [`font-family: ${i.family}`];
      (i.weight !== void 0 && a.push(`font-weight: ${i.weight}`),
        i.style !== void 0 && a.push(`font-style: ${i.style}`));
      let o = w(r, t);
      return (
        o !== void 0 && a.push(`font-size: ${o}`),
        a.join(`;
`)
      );
    }
    function k(e, t, n) {
      var r;
      let i = `__elementClassCleanupByKey`,
        a = e.getState(i);
      if (!a) {
        if (!n) return;
        ((a = {}), e.setState(i, a));
      }
      if (((r = a[t]) == null || r.call(a), (a[t] = n), n)) {
        let r = a;
        e.addCleanup(() => {
          r[t] === n && ((r[t] = void 0), n());
        });
      }
    }
    e.setApplierCleanup = k;
    function A(e, t, n, r, i) {
      if (!i) {
        k(t, n, void 0);
        return;
      }
      (e.addEventListener(r, i),
        k(t, n, () => {
          e.removeEventListener(r, i);
        }));
    }
    e.replaceEventListener = A;
    function j() {
      return {
        layoutDependent: !0,
        toCSS: O,
        apply(t, n, r) {
          (E(t, String(n), r), b(t, e.FONT_DIRECT_MODIFIER_CLASS, !0));
        },
        reset(t) {
          (b(t, e.FONT_DIRECT_MODIFIER_CLASS, !1),
            b(t, e.FONT_MEDIUM_MODIFIER_CLASS, !1),
            b(t, e.FONT_SEMIBOLD_MODIFIER_CLASS, !1),
            b(t, e.FONT_ITALIC_MODIFIER_CLASS, !1),
            (t.style.fontFamily = ``),
            (t.style.fontSize = ``));
        },
      };
    }
    e.setFont = j;
    function N() {
      return {
        colorDependent: !0,
        apply(e, t, n, r) {
          let i = String(t);
          if (!i) {
            r.setViewAttributeStyle(`border`, ``);
            return;
          }
          let o = (0, a.readWhitespaceSeparatedToken)(i, 0),
            s = o
              ? (0, a.readWhitespaceSeparatedToken)(i, o.nextIndex)
              : void 0;
          if (!o || !s) {
            r.setViewAttributeStyle(`border`, i);
            return;
          }
          let c = (0, a.skipCssWhitespace)(i, s.nextIndex);
          if (c >= i.length) {
            r.setViewAttributeStyle(`border`, i);
            return;
          }
          let l = (0, a.isPlainCssNumber)(o.token) ? `${o.token}px` : o.token,
            u = r.resolveColor(i.slice(c));
          r.setViewAttributeStyle(`border`, `${l} ${s.token} ${u}`);
        },
        reset(e, t, n) {
          n.setViewAttributeStyle(`border`, ``);
        },
      };
    }
    e.borderAttributeApplier = N;
    function P(e) {
      return (0, i.resolveRenderableAssetSource)(e);
    }
    e.resolveRenderableSrc = P;
    function F() {
      return {
        layoutDependent: !0,
        apply(e, t) {
          let n = P(t);
          n === void 0 ? e.removeAttribute(`src`) : (e.src = n);
        },
        reset(e) {
          e.removeAttribute(`src`);
        },
      };
    }
    e.srcAttributeApplier = F;
  }),
  V = i((e, t) => {
    ((t.path = `web_renderer/src/elements/AnimatedImageFonts`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.prepareLottieFonts = void 0));
    var n = s(),
      r = $().getValdiRuntime(),
      i = z(),
      a = B();
    function o(e, t) {
      if (
        !(0, i.isAnimationObject)(e.fonts) ||
        !Array.isArray(e.fonts.list) ||
        e.fonts.list.length === 0 ||
        (Array.isArray(e.chars) && e.chars.length > 0)
      )
        return;
      (delete e.chars, (t.style.fontFamily = a.SYSTEM_FONT_FAMILY));
      let o = window.getComputedStyle(t).fontFamily || `sans-serif`,
        s = `normal 400 100px ${o}`,
        u = new Map();
      if ((c(e.layers, u), Array.isArray(e.assets)))
        for (let t of e.assets) (0, i.isAnimationObject)(t) && c(t.layers, u);
      let d = [],
        f = new Map(),
        p = new Map();
      for (let t of e.fonts.list) {
        if (!(0, i.isAnimationObject)(t)) continue;
        let e = typeof t.fName == `string` ? t.fName : `system`,
          c = (0, a.resolveFontCSSDescriptor)(e),
          m = c.family === a.SYSTEM_FONT_FAMILY ? o : `${l(e)}, ${o}`;
        if (
          ((t.fFamily = m),
          (t.fWeight = c.weight ?? `400`),
          (t.fStyle = c.style === `italic` ? `Italic` : `Regular`),
          delete t.fClass,
          document.fonts)
        ) {
          let i = `${c.style ?? `normal`} ${t.fWeight} 100px ${m}`;
          p.set(i, (p.get(i) ?? ``) + (u.get(e) ?? ``));
          let a = f.get(i);
          (a ||
            ((a = Promise.resolve().then(() =>
              document.fonts.load(i, p.get(i) || ` `),
            )),
            f.set(i, a)),
            d.push(
              a.then(
                () => {},
                (a) =>
                  n.__awaiter(this, void 0, void 0, function* () {
                    if (
                      (r.isLoggingEnabled &&
                        console.warn(
                          `Unable to load Lottie font '${e}'; using the system font`,
                          a,
                        ),
                      (t.fFamily = o),
                      (t.fWeight = `400`),
                      (t.fStyle = `Regular`),
                      i === s)
                    ) {
                      t.fFamily = `sans-serif`;
                      return;
                    }
                    try {
                      yield document.fonts.load(s, p.get(i) || ` `);
                    } catch (n) {
                      (r.isLoggingEnabled &&
                        console.warn(
                          `Unable to load the system font for Lottie font '${e}'; using sans-serif`,
                          n,
                        ),
                        (t.fFamily = `sans-serif`));
                    }
                  }),
              ),
            ));
        }
      }
      return d.length > 0 ? Promise.all(d).then(() => {}) : void 0;
    }
    e.prepareLottieFonts = o;
    function c(e, t) {
      if (Array.isArray(e)) {
        for (let n of e)
          if (
            (0, i.isAnimationObject)(n) &&
            (c(n.layers, t),
            (0, i.isAnimationObject)(n.t) &&
              (0, i.isAnimationObject)(n.t.d) &&
              Array.isArray(n.t.d.k))
          )
            for (let e of n.t.d.k) {
              if (
                !(0, i.isAnimationObject)(e) ||
                !(0, i.isAnimationObject)(e.s)
              )
                continue;
              let n = e.s;
              typeof n.f == `string` &&
                typeof n.t == `string` &&
                t.set(n.f, (t.get(n.f) ?? ``) + n.t);
            }
      }
    }
    function l(e) {
      return `"${e
        .replace(/\\/g, `\\\\`)
        .replace(/"/g, `\\"`)
        .replace(/[\n\r\f]/g, ` `)}"`;
    }
  }),
  H = i((e, t) => {
    ((t.path = `web_renderer/src/elements/AnimatedImagePlayer`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.LottiePlayer = e.LOTTIE_PLAYER_LOADER = void 0));
    var n = $().getValdiRuntime(),
      r = R(),
      i = V();
    ((e.LOTTIE_PLAYER_LOADER = {
      load() {
        return (0, r.loadLottieWebPlayer)();
      },
    }),
      (e.LottiePlayer = class {
        constructor(e, t, r, i) {
          ((this.data = t),
            (this.props = r),
            (this.callbacks = i),
            (this.container = document.createElement(`div`)),
            (this.active = !0),
            (this.applyingProps = !1),
            (this.fail = (e) => {
              var t;
              this.active &&
                (n.isLoggingEnabled &&
                  console.warn(`Failed to load Lottie animation`, e),
                (this.active = !1),
                (t = this.item) == null || t.destroy(),
                (this.animation = void 0),
                this.callbacks.onError(e));
            }),
            (this.emitProgress = () => {
              let e = this.animation;
              if (!this.active || !e || this.applyingProps || e.frameRate <= 0)
                return;
              let t = typeof this.data.ip == `number` ? this.data.ip : 0,
                n =
                  typeof this.data.op == `number`
                    ? Math.max(0, (this.data.op - t) / e.frameRate)
                    : 0,
                r = (e.firstFrame + e.currentFrame - t) / e.frameRate;
              this.callbacks.onProgress({ time: r, duration: n });
            }),
            this.container.setAttribute(`aria-hidden`, `true`),
            e.appendChild(this.container),
            this.updateFit());
        }
        load(e) {
          try {
            let t = {
              autoloadSegments: !1,
              autoplay: !1,
              container: this.container,
              loop: !1,
              renderer: `svg`,
              rendererSettings: {
                preserveAspectRatio: `xMidYMid meet`,
                runExpressions: !1,
              },
            };
            this.item = e.loadAnimation(t);
            let n = this.item;
            (n.addEventListener(`DOMLoaded`, () => {
              this.active &&
                ((this.animation = n),
                this.update(this.props),
                this.active && this.callbacks.onLoad());
            }),
              n.addEventListener(`data_failed`, this.fail),
              n.addEventListener(`error`, this.fail),
              n.addEventListener(`enterFrame`, this.emitProgress));
            let r = structuredClone(this.data),
              a = (0, i.prepareLottieFonts)(r, this.container),
              o = () => {
                this.active && n.setupAnimation(r);
              };
            a ? a.then(o).catch(this.fail) : o();
          } catch (e) {
            this.fail(e);
          }
        }
        destroy() {
          var e;
          (this.active &&
            ((this.active = !1), (e = this.item) == null || e.destroy()),
            this.container.remove());
        }
        update(e) {
          if (((this.props = e), !this.active)) return;
          (!this.applied || this.applied.fit !== e.fit) && this.updateFit();
          let t = this.animation;
          if (!t) return;
          let {
              advanceRate: n,
              animationEndTime: r,
              animationStartTime: i,
              currentTime: a,
              loop: o,
            } = e,
            s = this.data,
            c = t?.frameRate ?? 0,
            l = typeof s?.ip == `number` ? s.ip : 0,
            u =
              typeof s?.op == `number` && c > 0
                ? Math.max(0, (s.op - l) / c)
                : 0,
            d = Math.max(0, Math.min(i, u)),
            f = Math.max(d, Math.min(r > 0 ? r : u, u)),
            p = f - d,
            m = this.applied,
            h = !m || m.startTime !== d || m.windowDuration !== p,
            g = h || m?.currentTime !== a,
            _ = !m || m.loop !== o;
          ((this.applied = {
            advanceRate: n,
            currentTime: a,
            fit: e.fit,
            loop: o,
            startTime: d,
            windowDuration: p,
          }),
            (this.applyingProps = !0));
          try {
            if (
              (_ && t.setLoop(o),
              h &&
                u > 0 &&
                t.setSegment(l + (p > 0 ? d * c : 0), l + (p > 0 ? f : u) * c),
              !this.active)
            )
              return;
            if (g && u > 0) {
              let e =
                p <= 0
                  ? Math.max(0, Math.min(d * c, u * c - 1))
                  : t.loop
                    ? (((a % p) + p) % p) * c
                    : Math.max(0, Math.min(a * c, p * c - 1));
              t.goToAndStop(e, !0);
            }
            if (!this.active) return;
            (g || _ || m?.advanceRate !== n) &&
              (n === 0 || p * c <= 1 ? t.pause() : (t.setSpeed(n), t.play()));
          } catch (e) {
            this.fail(e);
          } finally {
            this.applyingProps = !1;
          }
          g && m && this.emitProgress();
        }
        updateFit() {
          let { fit: e } = this.props,
            t = this.container.querySelector(`svg`);
          t &&
            t.setAttribute(
              `preserveAspectRatio`,
              e === `fill`
                ? `none`
                : e === `cover`
                  ? `xMidYMid slice`
                  : `xMidYMid meet`,
            );
          let n = this.data,
            r = typeof n?.w == `number` && n.w > 0 ? n.w : void 0,
            i = typeof n?.h == `number` && n.h > 0 ? n.h : void 0,
            a = e === `none` && r != null && i != null;
          Object.assign(
            this.container.style,
            a
              ? {
                  height: `${i}px`,
                  left: `50%`,
                  position: `absolute`,
                  top: `50%`,
                  transform: `translate(-50%, -50%)`,
                  width: `${r}px`,
                }
              : {
                  height: `100%`,
                  width: `100%`,
                  left: ``,
                  position: ``,
                  top: ``,
                  transform: ``,
                },
          );
        }
      }));
  }),
  U = i((e, t) => {
    ((t.path = `web_renderer/src/elements/AnimatedImageElement`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.AnimatedImageElement = void 0));
    var n = s(),
      r = $().getValdiRuntime(),
      i = H(),
      a = z();
    e.AnimatedImageElement = class {
      constructor(e, t, n, r, i, a, o) {
        ((this.element = e),
          (this.nodeId = t),
          (this.assetTracker = n),
          (this.isAssetUrlAllowed = r),
          (this.enqueuePostLayoutCallback = i),
          (this.requestLayoutPass = a),
          (this.onAttributeUpdatedExternally = o),
          (this.observingAsset = !1),
          (this.usingImageFallback = !1),
          (this.playerUpdateScheduled = !1),
          (this.props = {
            advanceRate: 0,
            animationEndTime: 0,
            animationStartTime: 0,
            currentTime: 0,
            fit: `contain`,
            loop: !1,
          }),
          (this.updatePlayer = () => {
            var e;
            ((this.playerUpdateScheduled = !1),
              (e = this.player) == null || e.update(this.props));
          }),
          (this.emitProgress = (e) => {
            var t;
            (this.onAttributeUpdatedExternally(`currentTime`, e.time),
              (t = this.onProgress) == null || t.call(this, e));
          }));
      }
      destroy() {
        this.clearAnimation();
      }
      hasImageFallback() {
        return this.usingImageFallback;
      }
      getAnimationSource() {
        return this.source;
      }
      setUsingImageFallback(e) {
        this.usingImageFallback = e;
      }
      configure(e, t, n, r) {
        ((this.props.fit = t),
          (this.element.style.width = n ?? ``),
          (this.element.style.height = r ?? ``),
          this.source?.url !== e.url &&
            (this.clearAnimation(),
            (this.source = { url: e.url, text: void 0 }),
            this.loadAnimation(e)),
          this.schedulePlayerUpdate());
      }
      clearAnimation() {
        var e, t;
        ((e = this.request) == null || e.abort(),
          (this.request = void 0),
          (t = this.player) == null || t.destroy(),
          (this.player = void 0),
          (this.source = void 0),
          (this.loadResult = void 0),
          (this.notifiedOnAssetLoad = void 0),
          (this.notifiedOnImageDecoded = void 0),
          this.endAssetRequest(),
          this.element.replaceChildren());
      }
      setAdvanceRate(e) {
        ((this.props.advanceRate = e), this.schedulePlayerUpdate());
      }
      setLoop(e) {
        ((this.props.loop = e), this.schedulePlayerUpdate());
      }
      setCurrentTime(e) {
        ((this.props.currentTime = e), this.schedulePlayerUpdate());
      }
      setAnimationStartTime(e) {
        ((this.props.animationStartTime = e), this.schedulePlayerUpdate());
      }
      setAnimationEndTime(e) {
        ((this.props.animationEndTime = e), this.schedulePlayerUpdate());
      }
      setOnAssetLoad(e) {
        ((this.onAssetLoad = e), this.scheduleLoadCallbackReplay());
      }
      setOnImageDecoded(e) {
        ((this.onImageDecoded = e), this.scheduleLoadCallbackReplay());
      }
      setOnProgress(e) {
        this.onProgress = e;
      }
      schedulePlayerUpdate() {
        this.playerUpdateScheduled ||
          ((this.playerUpdateScheduled = !0),
          Promise.resolve().then(this.updatePlayer));
      }
      loadAnimation(e) {
        this.assetTracker &&
          (this.assetTracker.onBeganRequestingLoadedAsset(this.nodeId),
          (this.observingAsset = !0));
        let t = new AbortController();
        ((this.request = t),
          n
            .__awaiter(this, void 0, void 0, function* () {
              if (e.decodeError !== void 0) throw Error(e.decodeError);
              if (!this.isAssetUrlAllowed(e.url))
                throw Error(`Asset URL is not allowed: ${e.url}`);
              let n = e.text === void 0 ? e.url : JSON.parse(e.text),
                [r, o] = yield Promise.all([
                  (0, a.loadLottieSource)(n, t.signal),
                  i.LOTTIE_PLAYER_LOADER.load(),
                ]);
              if (!t.signal.aborted) {
                let e = (0, a.prepareLottie)(r, n);
                for (let t of e.imageUrls)
                  if (!this.isAssetUrlAllowed(t))
                    throw Error(`Asset URL is not allowed: ${t}`);
                ((this.player = new i.LottiePlayer(
                  this.element,
                  e.data,
                  this.props,
                  {
                    onLoad: () => {
                      var t;
                      for (let n of e.imageUrls)
                        if (!this.isAssetUrlAllowed(n)) {
                          ((t = this.player) == null || t.destroy(),
                            (this.player = void 0),
                            this.failLoad(`Asset URL is not allowed: ${n}`));
                          return;
                        }
                      this.didLoadAnimation(e.data);
                    },
                    onError: (e) => this.failLoad(e),
                    onProgress: this.emitProgress,
                  },
                )),
                  this.player.load(o));
              }
            })
            .catch((e) => {
              t.signal.aborted ||
                (r.isLoggingEnabled &&
                  console.warn(`Failed to load Lottie animation`, e),
                this.failLoad(e));
            }));
      }
      didLoadAnimation(e) {
        var t;
        let n = e.w,
          r = e.h;
        ((this.loadResult = Object.assign(
          { success: !0 },
          typeof n == `number` && typeof r == `number`
            ? { width: n, height: r }
            : {},
        )),
          this.requestLayoutPass(),
          (t = this.assetTracker) == null ||
            t.onLoadedAssetChanged(this.nodeId, void 0),
          this.scheduleLoadCallbackReplay());
      }
      failLoad(e) {
        var t;
        let n = e instanceof Error ? e.message : String(e);
        ((this.loadResult = { success: !1, errorMessage: n }),
          (this.notifiedOnAssetLoad = void 0),
          (this.notifiedOnImageDecoded = void 0),
          (t = this.assetTracker) == null ||
            t.onLoadedAssetChanged(this.nodeId, n),
          this.requestLayoutPass(),
          this.scheduleLoadCallbackReplay());
      }
      endAssetRequest() {
        var e;
        this.observingAsset &&
          ((this.observingAsset = !1),
          (e = this.assetTracker) == null ||
            e.onEndRequestingLoadedAsset(this.nodeId));
      }
      scheduleLoadCallbackReplay() {
        this.enqueuePostLayoutCallback(() => this.replayLoadCallbacks());
      }
      replayLoadCallbacks() {
        let e = this.loadResult;
        e &&
          (this.onAssetLoad &&
            this.notifiedOnAssetLoad !== this.onAssetLoad &&
            ((this.notifiedOnAssetLoad = this.onAssetLoad),
            this.onAssetLoad(e.success, e.errorMessage)),
          e.success &&
            e.width !== void 0 &&
            e.height !== void 0 &&
            this.onImageDecoded &&
            this.notifiedOnImageDecoded !== this.onImageDecoded &&
            ((this.notifiedOnImageDecoded = this.onImageDecoded),
            this.onImageDecoded(e.width, e.height)));
      }
    };
  }),
  W = i((e, t) => {
    ((t.path = `web_renderer/src/utils/cssColor`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.applyCssColorOpacity = e.parseCssColor = void 0));
    var n = j();
    function r(e) {
      return Math.max(0, Math.min(255, Math.round(e)));
    }
    function i(e) {
      return Math.max(0, Math.min(1, e));
    }
    function a(e, t) {
      let n = e.charCodeAt(t);
      if (n >= 48 && n <= 57) return n - 48;
      let r = n | 32;
      return r >= 97 && r <= 102 ? r - 87 : -1;
    }
    function o(e, t) {
      let n = a(e, t),
        r = a(e, t + 1);
      return n < 0 || r < 0 ? -1 : n * 16 + r;
    }
    function s(e) {
      let t = +(e.charCodeAt(0) === 35),
        n = e.length - t;
      if (n === 3) {
        let n = a(e, t),
          r = a(e, t + 1),
          i = a(e, t + 2);
        return n < 0 || r < 0 || i < 0
          ? void 0
          : { r: n * 17, g: r * 17, b: i * 17, a: 1 };
      }
      if (n !== 6) return;
      let r = o(e, t),
        i = o(e, t + 2),
        s = o(e, t + 4);
      if (!(r < 0 || i < 0 || s < 0)) return { r, g: i, b: s, a: 1 };
    }
    function c(e) {
      let t = (0, n.parseCssFunction)(e);
      if (!t || (t.name !== `rgb` && t.name !== `rgba`)) return;
      let a = t.parameters;
      if (a.length !== 3 && a.length !== 4) return;
      let o = l(a[0]),
        s = l(a[1]),
        c = l(a[2]),
        u = a.length === 4 ? l(a[3]) : 1;
      if (o !== void 0 && s !== void 0 && c !== void 0 && u !== void 0)
        return { r: r(o), g: r(s), b: r(c), a: i(u) };
    }
    function l(e) {
      if (e.length === 0) return;
      let t = Number(e);
      return Number.isFinite(t) ? t : void 0;
    }
    function u(e) {
      let t = e.trim();
      return s(t) ?? c(t);
    }
    e.parseCssColor = u;
    function d(e, t) {
      let n = parseFloat(t);
      if (Number.isNaN(n) || n < 0 || n > 1 || e.startsWith(`hsla`)) return e;
      let r = u(e);
      if (!r) return e;
      let a = i(r.a * n);
      return `rgba(${r.r}, ${r.g}, ${r.b}, ${a})`;
    }
    e.applyCssColorOpacity = d;
  }),
  G = i((e, t) => {
    ((t.path = `web_renderer/src/utils/imageFilterOperations`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.applyTintToImageData =
        e.applyColorMatrixToImageData =
        e.parseImageFilterOperations =
          void 0));
    var n = 1,
      r = 2;
    function i(e) {
      if (Array.isArray(e)) {
        let t = e.map(Number);
        return t.every(Number.isFinite) ? t : void 0;
      }
      if (typeof e != `string`) return;
      let t = e.trim();
      if (t.length === 0) return [];
      let n;
      try {
        n = t.startsWith(`[`) ? JSON.parse(t) : t.split(`,`);
      } catch {
        return;
      }
      if (!Array.isArray(n)) return;
      let r = n.map(Number);
      return r.every(Number.isFinite) ? r : void 0;
    }
    function a(e) {
      let t = i(e);
      if (!t) return;
      let a = [],
        o = 0;
      for (; o < t.length; ) {
        let e = t[o++];
        if (e === n) {
          let e = t[o++];
          if (!Number.isFinite(e)) return;
          a.push({ type: `blur`, radius: e });
          continue;
        }
        if (e === r) {
          let e = t.slice(o, o + 20);
          if (e.length !== 20 || !e.every(Number.isFinite)) return;
          (a.push({ type: `colorMatrix`, matrix: e }), (o += 20));
          continue;
        }
        return;
      }
      return a;
    }
    e.parseImageFilterOperations = a;
    function o(e) {
      return Math.max(0, Math.min(255, Math.round(e)));
    }
    function s(e, t) {
      let n = e.data;
      for (let e = 0; e < n.length; e += 4) {
        let r = n[e] / 255,
          i = n[e + 1] / 255,
          a = n[e + 2] / 255,
          s = n[e + 3] / 255;
        ((n[e] = o((t[0] * r + t[1] * i + t[2] * a + t[3] * s + t[4]) * 255)),
          (n[e + 1] = o(
            (t[5] * r + t[6] * i + t[7] * a + t[8] * s + t[9]) * 255,
          )),
          (n[e + 2] = o(
            (t[10] * r + t[11] * i + t[12] * a + t[13] * s + t[14]) * 255,
          )),
          (n[e + 3] = o(
            (t[15] * r + t[16] * i + t[17] * a + t[18] * s + t[19]) * 255,
          )));
      }
    }
    e.applyColorMatrixToImageData = s;
    function c(e, t) {
      let n = e.data;
      for (let e = 0; e < n.length; e += 4)
        n[e + 3] !== 0 &&
          ((n[e] = t.r),
          (n[e + 1] = t.g),
          (n[e + 2] = t.b),
          (n[e + 3] = o(n[e + 3] * t.a)));
    }
    e.applyTintToImageData = c;
  }),
  K = i((e, t) => {
    ((t.path = `web_renderer/src/utils/assetUrlRegexes`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.matchesAssetUrlRegexes = e.compileAssetUrlRegexes = void 0));
    var n = y();
    function r(e) {
      if (e != null) {
        if (!Array.isArray(e) || !e.every((e) => typeof e == `string`))
          throw TypeError(`allowedUrlRegexes must be an array of strings`);
        return e.map((e) => new RegExp(e));
      }
    }
    e.compileAssetUrlRegexes = r;
    function i(e, t) {
      if (t === void 0) return !0;
      let r = (0, n.getBundledAssetCatalogEntryPaths)(e);
      if (r) {
        for (let e of r) if (t.some((t) => t.test(e))) return !0;
        return !1;
      }
      return t.some((t) => t.test(e));
    }
    e.matchesAssetUrlRegexes = i;
  }),
  q = i((e, t) => {
    ((t.path = `web_renderer/src/utils/SVGImageCache`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.namespaceSVGIds =
        e.SVGImageCache =
        e.SVGImageSymbol =
        e.isBundledSVGSource =
        e.SVG_NAMESPACE =
          void 0));
    var n = s(),
      r = y();
    e.SVG_NAMESPACE = `http://www.w3.org/2000/svg`;
    function i(e) {
      return (
        (0, r.getBundledAssetCatalogEntryPaths)(e) !== void 0 &&
        (e.split(/[?#]/, 1)[0].toLowerCase().endsWith(`.svg`) ||
          e.startsWith(`data:image/svg+xml`))
      );
    }
    e.isBundledSVGSource = i;
    var a = class {
      constructor(e, t) {
        this.href = t;
        let n = e.viewBox.baseVal;
        ((this.width =
          e.width.baseVal.unitType === SVGLength.SVG_LENGTHTYPE_PERCENTAGE
            ? n.width || 300
            : e.width.baseVal.value || n.width || 300),
          (this.height =
            e.height.baseVal.unitType === SVGLength.SVG_LENGTHTYPE_PERCENTAGE
              ? n.height || 150
              : e.height.baseVal.value || n.height || 150));
      }
    };
    ((e.SVGImageSymbol = a),
      (e.SVGImageCache = class {
        constructor() {
          ((this.symbols = new Map()),
            (this.controller = new AbortController()),
            (this.sprite = document.createElementNS(e.SVG_NAMESPACE, `svg`)),
            (this.idPrefix = `valdi-svg-${crypto.getRandomValues(new Uint32Array(2)).join(`-`)}`),
            (this.nextId = 0),
            this.sprite.setAttribute(`width`, `0`),
            this.sprite.setAttribute(`height`, `0`),
            this.sprite.setAttribute(`aria-hidden`, `true`),
            (this.sprite.style.cssText = `position:absolute;overflow:hidden;pointer-events:none`));
        }
        allocateId() {
          return `${this.idPrefix}-${this.nextId++}`;
        }
        mount(e) {
          let t = e.getRootNode(),
            n =
              t instanceof Document
                ? t.body
                : t instanceof ShadowRoot
                  ? t
                  : void 0;
          n && this.sprite.parentNode !== n && n.appendChild(this.sprite);
        }
        load(e) {
          if (!i(e))
            return Promise.reject(
              Error(`Only bundled SVG assets can be inlined`),
            );
          if (this.controller.signal.aborted)
            return Promise.reject(Error(`SVG image cache is disposed`));
          let t = this.symbols.get(e);
          return (
            t ||
              ((t = this.fetchSymbol(e).catch((t) => {
                throw (this.symbols.delete(e), t);
              })),
              this.symbols.set(e, t)),
            t
          );
        }
        dispose() {
          (this.controller.abort(),
            this.symbols.clear(),
            this.sprite.remove(),
            this.sprite.replaceChildren());
        }
        fetchSymbol(t) {
          return n.__awaiter(this, void 0, void 0, function* () {
            let n = yield fetch(t, {
              redirect: `error`,
              signal: this.controller.signal,
            });
            if (!n.ok) throw Error(`Failed to load bundled SVG (${n.status})`);
            let r = this.allocateId(),
              i = o(yield n.text(), r),
              s = new DOMParser().parseFromString(i, `image/svg+xml`),
              c = s.documentElement;
            if (
              !(c instanceof SVGSVGElement) ||
              c.namespaceURI !== e.SVG_NAMESPACE ||
              s.querySelector(`parsererror`)
            )
              throw Error(`Invalid bundled SVG image`);
            this.controller.signal.throwIfAborted();
            let l = new a(c, `#${r}`),
              u = s.createElementNS(e.SVG_NAMESPACE, `symbol`);
            return (
              (u.id = r),
              c.setAttribute(`width`, `100%`),
              c.setAttribute(`height`, `100%`),
              u.appendChild(c),
              this.sprite.appendChild(u),
              l
            );
          });
        }
      }));
    function o(e, t) {
      let n = /(?:^|[\s<])id\s*=\s*(["'])([^"']+)\1/g,
        r = new Set();
      for (let t = n.exec(e); t; t = n.exec(e)) r.add(t[2]);
      let i = e;
      for (let e of r) {
        let n = `${t}-${e}`,
          r = e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
        i = i
          .replace(
            RegExp(`((?:^|[\\s<])id\\s*=\\s*)(["'])` + r + `\\2`, `g`),
            (e, t, r) => t + r + n + r,
          )
          .replace(
            RegExp(`(url\\(\\s*)(["']?)#` + r + `\\2(\\s*\\))`, `g`),
            (e, t, r, i) => t + r + `#` + n + r + i,
          )
          .replace(
            RegExp(
              `((?:^|[\\s<])(?:xlink:)?href\\s*=\\s*)(["'])#` + r + `\\2`,
              `g`,
            ),
            (e, t, r) => t + r + `#` + n + r,
          );
      }
      return i;
    }
    e.namespaceSVGIds = o;
  }),
  ee = i((e, t) => {
    ((t.path = `web_renderer/src/elements/InlineSVGImage`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.InlineSVGImage = void 0));
    var n = q();
    e.InlineSVGImage = class {
      constructor(e, t) {
        ((this.element = document.createElementNS(n.SVG_NAMESPACE, `svg`)),
          (this.use = document.createElementNS(n.SVG_NAMESPACE, `use`)),
          (this.effectsKey = ``),
          (this.width = e.width),
          (this.height = e.height),
          this.element.setAttribute(`aria-hidden`, `true`),
          this.element.setAttribute(`focusable`, `false`),
          this.use.setAttribute(`href`, e.href),
          this.use.setAttribute(`width`, `100%`),
          this.use.setAttribute(`height`, `100%`));
        let r = document.createElementNS(n.SVG_NAMESPACE, `defs`);
        ((this.filter = document.createElementNS(n.SVG_NAMESPACE, `filter`)),
          (this.filter.id = t),
          this.filter.setAttribute(`color-interpolation-filters`, `sRGB`),
          this.filter.setAttribute(`x`, `-100%`),
          this.filter.setAttribute(`y`, `-100%`),
          this.filter.setAttribute(`width`, `300%`),
          this.filter.setAttribute(`height`, `300%`),
          r.appendChild(this.filter),
          this.element.append(r, this.use));
      }
      setEffects(e, t) {
        let r = JSON.stringify([e, t]);
        if (r !== this.effectsKey) {
          ((this.effectsKey = r), this.filter.replaceChildren());
          for (let t of e)
            if (t.type === `blur`) {
              let e = document.createElementNS(
                n.SVG_NAMESPACE,
                `feGaussianBlur`,
              );
              (e.setAttribute(`stdDeviation`, String(t.radius)),
                this.filter.appendChild(e));
            }
          for (let t of e)
            t.type === `colorMatrix` && this.appendMatrix(t.matrix);
          (t &&
            this.appendMatrix([
              0,
              0,
              0,
              0,
              t.r / 255,
              0,
              0,
              0,
              0,
              t.g / 255,
              0,
              0,
              0,
              0,
              t.b / 255,
              0,
              0,
              0,
              t.a,
              0,
            ]),
            (this.use.style.filter = this.filter.childNodes.length
              ? `url(#${this.filter.id})`
              : ``));
        }
      }
      appendMatrix(e) {
        let t = document.createElementNS(n.SVG_NAMESPACE, `feColorMatrix`);
        (t.setAttribute(`type`, `matrix`),
          t.setAttribute(`values`, e.join(` `)),
          this.filter.appendChild(t));
      }
    };
  }),
  te = i((e, t) => {
    ((t.path = `web_renderer/src/elements/CanvasImageRenderer`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.CanvasImageRenderer =
        e.isRtlForImage =
        e.isQuarterTurnRotation =
        e.calculateObjectPositionOffset =
        e.calculateObjectFitDrawSize =
        e.getImageDisplaySize =
        e.getImageLogicalSize =
        e.getDecodedImageSize =
        e.WEB_IMAGE_NATURAL_SCALE =
          void 0));
    var n = G();
    e.WEB_IMAGE_NATURAL_SCALE = 3;
    function r(t, n, r) {
      return n !== void 0 && r !== void 0
        ? {
            width: n * e.WEB_IMAGE_NATURAL_SCALE,
            height: r * e.WEB_IMAGE_NATURAL_SCALE,
          }
        : { width: t.naturalWidth, height: t.naturalHeight };
    }
    e.getDecodedImageSize = r;
    function i(t, n, r) {
      return {
        width: n ?? t.naturalWidth / e.WEB_IMAGE_NATURAL_SCALE,
        height: r ?? t.naturalHeight / e.WEB_IMAGE_NATURAL_SCALE,
      };
    }
    e.getImageLogicalSize = i;
    function a(e, t, n, r) {
      let i =
        typeof window < `u` && window.devicePixelRatio
          ? window.devicePixelRatio
          : 1;
      return {
        width: e > 0 ? e : n,
        height: t > 0 ? t : r,
        devicePixelRatio: i,
      };
    }
    e.getImageDisplaySize = a;
    function o(e, t, n, r, i) {
      if (e === `fill`) return { width: t, height: n };
      let a = 1;
      return (
        e === `contain`
          ? (a = Math.min(t / r, n / i))
          : e === `cover`
            ? (a = Math.max(t / r, n / i))
            : e === `scale-down` && (a = Math.min(1, Math.min(t / r, n / i))),
        { width: r * a, height: i * a }
      );
    }
    e.calculateObjectFitDrawSize = o;
    function s(e, t, n, r, i) {
      let a = c(e),
        o = (t - r) * a.x,
        s = (n - i) * a.y;
      return { x: o === 0 ? 0 : o, y: s === 0 ? 0 : s };
    }
    e.calculateObjectPositionOffset = s;
    function c(e) {
      let t = e?.trim().toLowerCase().split(/\s+/).filter(Boolean) ?? [];
      if (t.length === 0) return { x: 0.5, y: 0.5 };
      let n, r;
      for (let e of t.slice(0, 2)) {
        if (e === `left` || e === `right`) {
          n = e === `left` ? 0 : 1;
          continue;
        }
        if (e === `top` || e === `bottom`) {
          r = e === `top` ? 0 : 1;
          continue;
        }
        let t = l(e);
        if (e === `center` || t !== void 0) {
          let e = t ?? 0.5;
          n === void 0 ? (n = e) : r === void 0 && (r = e);
        }
      }
      return { x: n ?? 0.5, y: r ?? 0.5 };
    }
    function l(e) {
      if (!e.endsWith(`%`)) return;
      let t = Number.parseFloat(e);
      return Number.isFinite(t) ? t / 100 : void 0;
    }
    function u(e) {
      return Math.abs((Math.abs(e) % Math.PI) - Math.PI / 2) < 0.01;
    }
    e.isQuarterTurnRotation = u;
    function d(e) {
      return typeof window < `u` && typeof window.getComputedStyle == `function`
        ? window.getComputedStyle(e).direction === `rtl`
        : typeof document < `u` && document.dir === `rtl`;
    }
    e.isRtlForImage = d;
    function f(e, t) {
      (t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, e.width, e.height));
    }
    e.CanvasImageRenderer = class {
      render(e, t) {
        let r = e.getContext(`2d`);
        if (r === null) throw Error(`Cannot get canvas context`);
        let { naturalWidth: a, naturalHeight: c } = t.img;
        if (!t.isLoaded || a === 0 || c === 0) {
          f(e, r);
          return;
        }
        let l = i(t.img, t.logicalWidthOverride, t.logicalHeightOverride),
          d = l.width,
          p = l.height,
          m = u(t.contentRotation),
          h = d,
          g = p,
          _ = m ? g : h,
          v = m ? h : g,
          y = t.displayWidth,
          b = t.displayHeight,
          x = t.devicePixelRatio;
        ((e.width = Math.max(1, Math.round(y * x))),
          (e.height = Math.max(1, Math.round(b * x))),
          r.setTransform(x, 0, 0, x, 0, 0),
          r.clearRect(0, 0, y, b));
        let S = t.flip;
        S && (r.save(), r.scale(-1, 1), r.translate(-y, 0));
        let C = r,
          w = t.filterOperations
            .filter((e) => e.type === `blur`)
            .map((e) => `blur(${e.radius}px)`);
        w.length > 0 && C.filter !== void 0 && (C.filter = w.join(` `));
        let T = t.objectFit === `none` ? (t.loadWidth ?? _) : _,
          E = t.objectFit === `none` ? (t.loadHeight ?? v) : v,
          { width: D, height: O } = o(t.objectFit, y, b, T, E),
          k = m ? O : D,
          A = m ? D : O,
          j = s(t.objectPosition, y, b, k, A);
        (r.save(),
          r.translate(j.x + k / 2, j.y + A / 2),
          r.rotate(t.contentRotation),
          r.scale(t.contentScaleX, t.contentScaleY),
          r.drawImage(t.img, -k / 2, -A / 2, k, A),
          r.restore(),
          w.length > 0 && C.filter !== void 0 && (C.filter = `none`));
        let M = t.filterOperations.filter((e) => e.type === `colorMatrix`);
        if (t.tint || M.length > 0) {
          let i = r.getImageData(0, 0, e.width, e.height);
          for (let e of M) (0, n.applyColorMatrixToImageData)(i, e.matrix);
          (t.tint && (0, n.applyTintToImageData)(i, t.tint),
            r.putImageData(i, 0, 0));
        }
        S && r.restore();
      }
    };
  }),
  ne = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ImageElement`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ImageElement = e.IMAGE_INTRINSIC_ASPECT_RATIO_PROPERTY = void 0));
    var n = $().getValdiRuntime(),
      r = y(),
      i = K(),
      a = B(),
      o = q(),
      s = ee(),
      c = te(),
      l = new c.CanvasImageRenderer();
    e.IMAGE_INTRINSIC_ASPECT_RATIO_PROPERTY = `--valdi-image-intrinsic-aspect-ratio`;
    function u(e) {
      if (!/^https?:\/\//i.test(e)) return !1;
      if (typeof window > `u` || !window.location) return !0;
      try {
        return (
          new URL(e, window.location.href).origin !== window.location.origin
        );
      } catch (e) {
        let t = e instanceof Error ? e.message : String(e);
        return (
          n.isLoggingEnabled &&
            console.warn(
              `Valdi web renderer could not parse image URL for origin comparison: ${t}`,
            ),
          !0
        );
      }
    }
    e.ImageElement = class {
      constructor(e, t, n, r, i, a, o) {
        ((this.getSVGImageCache = o),
          (this.imageLoaded = !1),
          (this.imageCanvasSafe = !1),
          (this.observingAsset = !1),
          (this.loadVersion = 0),
          (this.objectFit = `fill`),
          (this.contentRotation = 0),
          (this.contentScaleX = 1),
          (this.contentScaleY = 1),
          (this.flipOnRtl = !1),
          (this.filterOperations = []),
          (this.hasExplicitWidth = !1),
          (this.hasExplicitHeight = !1),
          (this.flip = !1),
          (this.element = e),
          (this.nodeId = t),
          (this.assetTracker = n),
          (this.isContextAssetUrlAllowed = r),
          (this.enqueuePostLayoutCallback = i),
          (this.requestLayoutPass = a));
      }
      setAllowedUrlRegexes(e) {
        this.allowedUrlRegexes = (0, i.compileAssetUrlRegexes)(e);
      }
      isAssetUrlAllowed(e) {
        return (
          this.isContextAssetUrlAllowed(e) &&
          (0, i.matchesAssetUrlRegexes)(e, this.allowedUrlRegexes)
        );
      }
      destroy() {
        (this.loadVersion++,
          this.endAssetRequest(),
          this.releaseImage(),
          this.element.replaceChildren());
      }
      setOnAssetLoad(e) {
        ((this.onAssetLoad = e), this.scheduleLoadCallbackReplay());
      }
      setOnImageDecoded(e) {
        ((this.onImageDecoded = e), this.scheduleLoadCallbackReplay());
      }
      configure(t) {
        let n = this.source !== t.source;
        ((this.contentRotation = t.contentRotation),
          (this.contentScaleX = t.contentScaleX),
          (this.contentScaleY = t.contentScaleY),
          (this.element.style.filter = t.cssFilter),
          (this.hasExplicitHeight = t.explicitHeight !== void 0),
          (this.hasExplicitWidth = t.explicitWidth !== void 0),
          (this.element.style.height = t.explicitHeight ?? ``),
          (this.element.style.width = t.explicitWidth ?? ``),
          (this.filterOperations = t.filterOperations),
          (this.flipOnRtl = t.flipOnRtl),
          (this.logicalWidthOverride = t.logicalSize?.width),
          (this.logicalHeightOverride = t.logicalSize?.height));
        let r = t.logicalSize;
        if (r) {
          let t = (0, c.isQuarterTurnRotation)(this.contentRotation);
          this.element.style.setProperty(
            e.IMAGE_INTRINSIC_ASPECT_RATIO_PROPERTY,
            t ? `${r.height} / ${r.width}` : `${r.width} / ${r.height}`,
          );
        } else
          this.element.style.removeProperty(
            e.IMAGE_INTRINSIC_ASPECT_RATIO_PROPERTY,
          );
        ((this.objectFit = t.objectFit),
          (this.objectPosition = t.objectPosition),
          (this.tint = t.tint),
          n &&
            (t.source
              ? (this.endAssetRequest(),
                (this.source = t.source),
                this.startLoad(this.requiresCanvas(), !0))
              : this.clearSource()),
          this.imageLoaded && this.updateIntrinsicSize());
      }
      clearSource() {
        (this.loadVersion++,
          this.endAssetRequest(),
          this.releaseImage(),
          (this.source = void 0),
          (this.image = void 0),
          (this.imageLoaded = !1),
          (this.imageCanvasSafe = !1),
          (this.loadResult = void 0),
          (this.notifiedOnAssetLoad = void 0),
          (this.notifiedOnImageDecoded = void 0),
          this.element.replaceChildren());
      }
      releaseImage() {
        ((this.svg = void 0),
          this.image &&
            ((this.image.onload = null),
            (this.image.onerror = null),
            (this.image.onabort = null),
            this.image.removeAttribute(`src`)));
      }
      requiresCanvas() {
        return (
          this.tint !== void 0 ||
          this.filterOperations.some((e) => e.type === `colorMatrix`)
        );
      }
      startLoad(e, t) {
        let n = this.source;
        if (!n) return;
        this.assetTracker &&
          (!this.observingAsset || this.imageLoaded) &&
          (this.assetTracker.onBeganRequestingLoadedAsset(this.nodeId),
          (this.observingAsset = !0));
        let i = ++this.loadVersion;
        if (
          (this.releaseImage(),
          (this.image = void 0),
          (this.imageLoaded = !1),
          this.element.replaceChildren(),
          t &&
            ((this.loadResult = void 0),
            (this.notifiedOnAssetLoad = void 0),
            (this.notifiedOnImageDecoded = void 0)),
          !this.isAssetUrlAllowed(n))
        ) {
          ((this.image = void 0),
            this.failLoad(`Asset URL is not allowed: ${n}`));
          return;
        }
        if ((0, o.isBundledSVGSource)(n)) {
          this.startSVGLoad(n, i);
          return;
        }
        let a = (0, r.resolveRuntimeByteAssetSource)(n),
          s = new Image();
        ((this.image = s),
          (this.imageCanvasSafe = e || !u(a)),
          e && (s.crossOrigin = `anonymous`));
        let l = () => {
          var e;
          if (i !== this.loadVersion || this.imageLoaded) return;
          this.imageLoaded = !0;
          let t = (0, c.getDecodedImageSize)(
            s,
            this.logicalWidthOverride,
            this.logicalHeightOverride,
          );
          ((this.loadResult = {
            success: !0,
            width: t.width,
            height: t.height,
          }),
            this.updateIntrinsicSize(),
            this.renderCurrentLayout(),
            this.requestLayoutPass(),
            (e = this.assetTracker) == null ||
              e.onLoadedAssetChanged(this.nodeId, void 0),
            this.scheduleLoadCallbackReplay());
        };
        ((s.onload = l),
          (s.onerror = () => {
            if (i === this.loadVersion) {
              if (e && !this.requiresCanvas()) {
                (this.startLoad(!1, !1), this.requestLayoutPass());
                return;
              }
              this.failLoad(`Failed to load image`);
            }
          }),
          (s.onabort = () => {
            i === this.loadVersion && this.failLoad(`Image load aborted`);
          }),
          (s.src = a),
          queueMicrotask(() => {
            s.complete && s.naturalWidth > 0 && s.naturalHeight > 0 && l();
          }));
      }
      startSVGLoad(e, t) {
        this.getSVGImageCache()
          .load(e)
          .then((n) => {
            var r;
            if (t === this.loadVersion) {
              if (!this.isAssetUrlAllowed(e)) {
                this.failLoad(`Bundled SVG is no longer allowed`);
                return;
              }
              ((this.svg = new s.InlineSVGImage(
                n,
                this.getSVGImageCache().allocateId(),
              )),
                (this.imageLoaded = !0),
                (this.loadResult = {
                  success: !0,
                  width:
                    this.logicalWidthOverride === void 0
                      ? n.width
                      : this.logicalWidthOverride * c.WEB_IMAGE_NATURAL_SCALE,
                  height:
                    this.logicalHeightOverride === void 0
                      ? n.height
                      : this.logicalHeightOverride * c.WEB_IMAGE_NATURAL_SCALE,
                }),
                this.updateIntrinsicSize(),
                this.renderCurrentLayout(),
                this.requestLayoutPass(),
                (r = this.assetTracker) == null ||
                  r.onLoadedAssetChanged(this.nodeId, void 0),
                this.scheduleLoadCallbackReplay());
            }
          })
          .catch((e) => {
            t === this.loadVersion &&
              this.failLoad(
                e instanceof Error ? e.message : `Failed to load bundled SVG`,
              );
          });
      }
      getLogicalSize() {
        return this.svg
          ? {
              width:
                this.logicalWidthOverride ??
                this.svg.width / c.WEB_IMAGE_NATURAL_SCALE,
              height:
                this.logicalHeightOverride ??
                this.svg.height / c.WEB_IMAGE_NATURAL_SCALE,
            }
          : this.image
            ? (0, c.getImageLogicalSize)(
                this.image,
                this.logicalWidthOverride,
                this.logicalHeightOverride,
              )
            : void 0;
      }
      failLoad(e) {
        var t;
        ((this.imageLoaded = !1),
          (this.loadResult = { success: !1, errorMessage: e }),
          (this.notifiedOnAssetLoad = void 0),
          (this.notifiedOnImageDecoded = void 0),
          this.renderCurrentLayout(),
          this.requestLayoutPass(),
          (t = this.assetTracker) == null ||
            t.onLoadedAssetChanged(this.nodeId, e),
          this.scheduleLoadCallbackReplay());
      }
      endAssetRequest() {
        var e;
        this.observingAsset &&
          ((this.observingAsset = !1),
          (e = this.assetTracker) == null ||
            e.onEndRequestingLoadedAsset(this.nodeId));
      }
      scheduleLoadCallbackReplay() {
        this.enqueuePostLayoutCallback(() => this.replayLoadCallbacks());
      }
      replayLoadCallbacks() {
        let e = this.loadResult;
        e &&
          (e.success &&
            e.width !== void 0 &&
            e.height !== void 0 &&
            this.onImageDecoded &&
            this.notifiedOnImageDecoded !== this.onImageDecoded &&
            ((this.notifiedOnImageDecoded = this.onImageDecoded),
            this.onImageDecoded(e.width, e.height)),
          this.onAssetLoad &&
            this.notifiedOnAssetLoad !== this.onAssetLoad &&
            ((this.notifiedOnAssetLoad = this.onAssetLoad),
            this.onAssetLoad(e.success, e.errorMessage)));
      }
      onSizeChanged(e, t) {
        let n = this.layoutAnimationSize;
        (n && ((e = n.width), (t = n.height)), this.updateDisplaySize(e, t));
      }
      setLayoutAnimationSize(e, t) {
        ((this.layoutAnimationSize = { width: e, height: t }),
          this.updateDisplaySize(e, t),
          this.renderCurrentLayout());
      }
      clearLayoutAnimationSize() {
        this.layoutAnimationSize = void 0;
      }
      updateDisplaySize(e, t) {
        let n = this.getLogicalSize();
        if (!this.source) {
          this.displaySize = void 0;
          return;
        }
        ((this.displaySize = (0, c.getImageDisplaySize)(
          e,
          t,
          n?.width ?? 0,
          n?.height ?? 0,
        )),
          (this.flip = this.flipOnRtl && (0, c.isRtlForImage)(this.element)));
      }
      onCommit(e) {
        this.renderCurrentLayout();
      }
      renderCurrentLayout() {
        let e = this.displaySize;
        e && this.render(e, this.flip);
      }
      render(e, t) {
        if (this.svg && this.imageLoaded) {
          let n = this.svg;
          (this.getSVGImageCache().mount(this.element),
            this.renderImage(n.element, e, t),
            n.setEffects(this.filterOperations, this.tint));
          return;
        }
        if (!this.source || !this.image) {
          this.element.replaceChildren();
          return;
        }
        this.requiresCanvas() &&
          !this.imageCanvasSafe &&
          this.startLoad(!0, !1);
        let n = this.image;
        if (!this.imageLoaded) {
          this.requiresCanvas()
            ? this.renderCanvas(e, t)
            : this.element.replaceChildren();
          return;
        }
        this.requiresCanvas()
          ? this.renderCanvas(e, t)
          : this.renderImage(n, e, t);
      }
      updateIntrinsicSize() {
        if (this.hasExplicitWidth || this.hasExplicitHeight) return;
        let e = this.getLogicalSize();
        if (!e) return;
        let t = (0, c.isQuarterTurnRotation)(this.contentRotation);
        ((this.element.style.width = `${t ? e.height : e.width}px`),
          (this.element.style.height = `${t ? e.width : e.height}px`));
      }
      renderImage(e, t, n) {
        let r = this.getLogicalSize();
        if (!r) return;
        let i = (0, c.isQuarterTurnRotation)(this.contentRotation),
          o = i ? r.height : r.width,
          s = i ? r.width : r.height,
          l = this.objectFit === `none` ? (this.loadResult?.width ?? o) : o,
          u = this.objectFit === `none` ? (this.loadResult?.height ?? s) : s,
          d = (0, c.calculateObjectFitDrawSize)(
            this.objectFit,
            t.width,
            t.height,
            l,
            u,
          ),
          f = i ? d.height : d.width,
          p = i ? d.width : d.height,
          m = (0, c.calculateObjectPositionOffset)(
            this.objectPosition,
            t.width,
            t.height,
            f,
            p,
          ),
          h = n ? -1 : 1,
          g = this.contentScaleX * h,
          _ = [];
        (this.contentRotation !== 0 &&
          _.push(`rotate(${this.contentRotation}rad)`),
          (g !== 1 || this.contentScaleY !== 1) &&
            _.push(`scale(${g}, ${this.contentScaleY})`));
        let v = this.filterOperations
          .filter((e) => e.type === `blur`)
          .map((e) => `blur(${e.radius}px)`);
        ((0, a.assignStyles)(
          e,
          Object.assign(
            Object.assign({}, this.svg ? {} : { filter: v.join(` `) }),
            {
              position: `absolute`,
              height: `${p}px`,
              left: `${m.x}px`,
              top: `${m.y}px`,
              width: `${f}px`,
            },
          ),
        ),
          _.length > 0
            ? (e.style.transform = _.join(` `))
            : e.style.removeProperty(`transform`),
          this.setImplementation(e));
      }
      renderCanvas(e, t) {
        let n = this.image;
        if (!n) return;
        let r = this.canvas;
        (r || ((r = document.createElement(`canvas`)), (this.canvas = r)),
          this.setImplementation(r),
          l.render(r, {
            contentRotation: this.contentRotation,
            contentScaleX: this.contentScaleX,
            contentScaleY: this.contentScaleY,
            devicePixelRatio: e.devicePixelRatio,
            displayHeight: e.height,
            displayWidth: e.width,
            filterOperations: this.filterOperations,
            flip: t,
            img: n,
            isLoaded: this.imageLoaded && this.loadResult?.success === !0,
            loadHeight: this.loadResult?.height,
            loadWidth: this.loadResult?.width,
            logicalHeightOverride: this.logicalHeightOverride,
            logicalWidthOverride: this.logicalWidthOverride,
            objectFit: this.objectFit,
            objectPosition: this.objectPosition,
            tint: this.tint,
          }));
      }
      setImplementation(e) {
        (this.element.childNodes.length !== 1 ||
          this.element.childNodes.item(0) !== e) &&
          this.element.replaceChildren(e);
      }
    };
  }),
  re = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ImageElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ImageElementClass = e.isImageAssetUrlAllowed = void 0));
    var n = N(),
      r = M(),
      i = L(),
      a = y(),
      o = W(),
      s = G(),
      c = w(),
      l = B(),
      u = ne(),
      d = `__imageElementClassState`,
      f = class {
        constructor(e, t, n, r) {
          ((this.element = e),
            (this.imageElement = t),
            (this.originalScale = e.style.getPropertyValue(`scale`)));
          let i = p(this.originalScale);
          ((this.originalScaleX = i.x),
            (this.originalScaleY = i.y),
            (this.origin = h(e, n, r)),
            t?.setLayoutAnimationSize(n, r));
        }
        apply(e, t) {
          return (
            this.element.style.setProperty(
              `scale`,
              `${this.originalScaleX * e} ${this.originalScaleY * t}`,
            ),
            {
              x: -(1 - e) * this.origin.x * this.originalScaleX,
              y: -(1 - t) * this.origin.y * this.originalScaleY,
            }
          );
        }
        reset() {
          var e;
          ((e = this.imageElement) == null || e.clearLayoutAnimationSize(),
            this.originalScale
              ? this.element.style.setProperty(`scale`, this.originalScale)
              : this.element.style.removeProperty(`scale`));
        }
      };
    function p(e) {
      let t = e.trim();
      if (!t || t === `none`) return { x: 1, y: 1 };
      let n = t.split(/\s+/),
        r = m(n[0]);
      return { x: r, y: n.length > 1 ? m(n[1]) : r };
    }
    function m(e) {
      let t = Number.parseFloat(e);
      return e.endsWith(`%`) ? t / 100 : t;
    }
    function h(e, t, n) {
      let r = (
          typeof getComputedStyle == `function`
            ? getComputedStyle(e).transformOrigin
            : e.style.transformOrigin
        )
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2),
        i,
        a,
        o = [];
      for (let e of r)
        (e === `left` || e === `right`) && i === void 0
          ? (i = e)
          : (e === `top` || e === `bottom`) && a === void 0
            ? (a = e)
            : o.push(e);
      return (
        i === void 0 && o.length > 0 && (i = o.shift()),
        a === void 0 && o.length > 0 && (a = o.shift()),
        { x: g(i, t, `left`, `right`), y: g(a, n, `top`, `bottom`) }
      );
    }
    function g(e, t, n, r) {
      if (e === void 0 || e === `center`) return t / 2;
      if (e === n) return 0;
      if (e === r) return t;
      let i = Number.parseFloat(e);
      return Number.isFinite(i) ? (e.endsWith(`%`) ? (i / 100) * t : i) : t / 2;
    }
    var _ = {
      contentRotation: 0,
      contentScaleX: 1,
      contentScaleY: 1,
      cssFilter: ``,
      explicitHeight: void 0,
      explicitWidth: void 0,
      filterOperations: [],
      flipOnRtl: !1,
      logicalSize: void 0,
      objectFit: `fill`,
      objectPosition: void 0,
      source: void 0,
      tint: void 0,
    };
    function v(e, t) {
      let n = t.getState(d);
      if (n) return n;
      let r = new u.ImageElement(
        e,
        t.id,
        t.getAssetTracker(),
        (e) => t.isAssetUrlAllowed(e),
        (e) => t.enqueuePostLayoutCallback(e),
        () => t.requestLayoutPass(),
        () => t.getSVGImageCache(),
      );
      return (t.setState(d, r), t.addCleanup(() => r.destroy()), r);
    }
    function b(e, t) {
      let n = e;
      S(e) &&
        (n = e.__valdiAssetsByColorPalette[t.getResolvedColorPaletteName()]);
      let r = (0, l.resolveRenderableSrc)(n);
      return {
        source: r,
        logicalSize: r
          ? (0, c.svgViewBoxIntrinsicSize)(
              (0, a.resolveRuntimeByteAssetSource)(r),
            )
          : void 0,
      };
    }
    function x(e, t, n) {
      return v(e, t).isAssetUrlAllowed(n);
    }
    e.isImageAssetUrlAllowed = x;
    function S(e) {
      return typeof e == `object` && !!e && `__valdiAssetsByColorPalette` in e;
    }
    function C(e) {
      let t = (0, s.parseImageFilterOperations)(e);
      return t
        ? { cssFilter: ``, operations: t }
        : { cssFilter: typeof e == `string` ? e : ``, operations: [] };
    }
    function T(e, t, n, r) {
      let i = r[0],
        a = r[1],
        o = r[2],
        s = r[3],
        c = r[4],
        l = r[5],
        u = r[6],
        d = r[7],
        f = r[8],
        p = r[9],
        m = r[10],
        h = v(e, t);
      (h.configure({
        contentRotation: d || 0,
        contentScaleX: l || 1,
        contentScaleY: u || 1,
        cssFilter: f?.cssFilter ?? ``,
        explicitHeight: m,
        explicitWidth: p,
        filterOperations: f?.operations ?? [],
        flipOnRtl: c ?? !1,
        logicalSize: i?.logicalSize,
        objectFit: a ?? `fill`,
        objectPosition: o,
        source: i?.source,
        tint: s,
      }),
        t.setLayoutObserver(n, i?.source ? h : void 0));
    }
    var E = {
      name: `imageRenderComposite`,
      parts: [
        {
          name: `src`,
          optional: !0,
          colorDependent: !0,
          layoutDependent: !0,
          parse: (e, t, n, r) => b(t, r),
        },
        {
          name: `objectFit`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseString)(t, n),
        },
        {
          name: `objectPosition`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseString)(t, n),
        },
        {
          name: `tint`,
          optional: !0,
          colorDependent: !0,
          parse: (e, t, n, i) =>
            (0, o.parseCssColor)(i.resolveColor((0, r.parseString)(t, n))),
        },
        {
          name: `flipOnRtl`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseBoolean)(t, n),
        },
        {
          name: `contentScaleX`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseNumber)(t, n),
        },
        {
          name: `contentScaleY`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseNumber)(t, n),
        },
        {
          name: `contentRotation`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseNumber)(t, n),
        },
        { name: `filter`, optional: !0, parse: (e, t) => C(t) },
        {
          name: `width`,
          optional: !0,
          layoutDependent: !0,
          parse: (e, t, n) => (0, r.parseCssLength)(t, n),
        },
        {
          name: `height`,
          optional: !0,
          layoutDependent: !0,
          parse: (e, t, n) => (0, r.parseCssLength)(t, n),
        },
      ],
      apply(e, t, n, r) {
        T(e, r, n, t);
      },
      reset(e, t, n) {
        (v(e, n).configure(_), n.setLayoutObserver(t, void 0));
      },
    };
    function D(e) {
      let t = new n.AttributesBinder();
      return (
        t.bindAttribute(`allowedUrlRegexes`, {
          apply(e, t, n, r) {
            v(e, r).setAllowedUrlRegexes(t);
          },
          reset(e, t, n) {
            v(e, n).setAllowedUrlRegexes(void 0);
          },
        }),
        t.bindFunctionAttribute(
          `onAssetLoad`,
          (e, t, n) => v(e, n).setOnAssetLoad(t),
          (e, t) => v(e, t).setOnAssetLoad(void 0),
        ),
        t.bindFunctionAttribute(
          `onImageDecoded`,
          (e, t, n) => v(e, n).setOnImageDecoded(t),
          (e, t) => v(e, t).setOnImageDecoded(void 0),
        ),
        t.bindNoOpAttribute(`ref`),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.ImageElementClass = class extends i.ElementClass {
      constructor(e) {
        super(
          `image`,
          D(e),
          Object.assign(Object.assign({}, e.compositeAttributes), {
            imageRenderComposite: E,
          }),
        );
      }
      populateStyleSheet(e) {
        ((0, l.populateRootViewAttributeStyleSheet)(e, this.cssClassName),
          e.addRule(
            `:where(.${this.cssClassName})`,
            `aspect-ratio: var(${u.IMAGE_INTRINSIC_ASPECT_RATIO_PROPERTY}, auto);`,
          ),
          e.addClassRule(
            this.cssClassName,
            `
        display: block;
        overflow: hidden;
        position: relative;
      `,
          ),
          e.addRule(
            `.${this.cssClassName} > img`,
            `
        position: absolute;
      `,
          ),
          e.addRule(
            `.${this.cssClassName} > canvas`,
            `
        height: 100%;
        left: 0;
        position: absolute;
        top: 0;
        width: 100%;
      `,
          ));
      }
      onCreateElement() {
        return document.createElement(`div`);
      }
      makeLayoutAnimationSizeApplier(e, t, n, r) {
        return new f(e, t.getState(d), n, r);
      }
    };
  }),
  ie = i((e, t) => {
    ((t.path = `web_renderer/src/elements/AnimatedImageElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.AnimatedImageElementClass = void 0));
    var n = N(),
      r = L(),
      i = U(),
      a = z(),
      o = B(),
      s = re(),
      c = `__animatedImageElementClassState`;
    function l(e, t) {
      let n = t.getState(c);
      if (n) return n;
      let r = new i.AnimatedImageElement(
        e,
        t.id,
        t.getAssetTracker(),
        (n) => (0, s.isImageAssetUrlAllowed)(e, t, n),
        (e) => t.enqueuePostLayoutCallback(e),
        () => t.requestLayoutPass(),
        (e, n) => t.onAttributeUpdatedExternally(e, n),
      );
      return (t.setState(c, r), t.addCleanup(() => r.destroy()), r);
    }
    function u(e) {
      let t = e.compositeAttributes.imageRenderComposite,
        n = t.parts.findIndex((e) => e.name === `width`),
        r = t.parts.findIndex((e) => e.name === `height`);
      return Object.assign(Object.assign({}, t), {
        apply(e, i, o, s) {
          let c = i[0]?.source,
            u = l(e, s),
            d = u.getAnimationSource(),
            f =
              c === void 0
                ? void 0
                : d?.url === c
                  ? d
                  : (0, a.toLottieAnimationSource)(c);
          if (f !== void 0) {
            (u.hasImageFallback() &&
              (t.reset(e, o, s), u.setUsingImageFallback(!1)),
              s.setLayoutObserver(o, void 0),
              u.configure(f, i[1] ?? `contain`, i[n], i[r]));
            return;
          }
          (d !== void 0 && u.clearAnimation(),
            u.setUsingImageFallback(c !== void 0),
            t.apply(e, i, o, s));
        },
        reset(e, n, r) {
          let i = l(e, r);
          (i.clearAnimation(),
            i.hasImageFallback() && t.reset(e, n, r),
            i.setUsingImageFallback(!1),
            r.setLayoutObserver(n, void 0));
        },
      });
    }
    function d(e) {
      let t = new n.AttributesBinder();
      return (
        t.bindNumberAttribute(
          `advanceRate`,
          (e, t, n) => l(e, n).setAdvanceRate(t),
          (e, t) => l(e, t).setAdvanceRate(0),
        ),
        t.bindBooleanAttribute(
          `loop`,
          (e, t, n) => l(e, n).setLoop(t),
          (e, t) => l(e, t).setLoop(!1),
        ),
        t.bindNumberAttribute(
          `currentTime`,
          (e, t, n) => l(e, n).setCurrentTime(t),
          (e, t) => l(e, t).setCurrentTime(0),
        ),
        t.bindNumberAttribute(
          `animationStartTime`,
          (e, t, n) => l(e, n).setAnimationStartTime(t),
          (e, t) => l(e, t).setAnimationStartTime(0),
        ),
        t.bindNumberAttribute(
          `animationEndTime`,
          (e, t, n) => l(e, n).setAnimationEndTime(t),
          (e, t) => l(e, t).setAnimationEndTime(0),
        ),
        t.bindFunctionAttribute(
          `onAssetLoad`,
          (t, n, r, i) => {
            (l(t, r).setOnAssetLoad(n),
              e.attributeAppliers.onAssetLoad.apply(t, n, i, r));
          },
          (t, n, r) => {
            (l(t, n).setOnAssetLoad(void 0),
              e.attributeAppliers.onAssetLoad.reset(t, r, n));
          },
        ),
        t.bindFunctionAttribute(
          `onImageDecoded`,
          (t, n, r, i) => {
            (l(t, r).setOnImageDecoded(n),
              e.attributeAppliers.onImageDecoded.apply(t, n, i, r));
          },
          (t, n, r) => {
            (l(t, n).setOnImageDecoded(void 0),
              e.attributeAppliers.onImageDecoded.reset(t, r, n));
          },
        ),
        t.bindFunctionAttribute(
          `onProgress`,
          (e, t, n) => l(e, n).setOnProgress(t),
          (e, t) => l(e, t).setOnProgress(void 0),
        ),
        t.bindNoOpAttribute(`fontProvider`),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.AnimatedImageElementClass = class extends r.ElementClass {
      constructor(e) {
        (super(
          `animatedimage`,
          d(e),
          Object.assign(Object.assign({}, e.compositeAttributes), {
            imageRenderComposite: u(e),
          }),
        ),
          (this.imageElementClass = e));
      }
      populateStyleSheet(e) {
        ((0, o.populateRootViewAttributeStyleSheet)(e, this.cssClassName),
          e.addClassRule(
            this.cssClassName,
            `
        display: block;
        overflow: hidden;
        position: relative;
      `,
          ),
          e.addRule(`.${this.cssClassName} > img`, `position: absolute;`),
          e.addRule(
            `.${this.cssClassName} > canvas, .${this.cssClassName} > svg`,
            `
        height: 100%;
        left: 0;
        position: absolute;
        top: 0;
        width: 100%;
      `,
          ));
      }
      onCreateElement() {
        return document.createElement(`div`);
      }
      makeLayoutAnimationSizeApplier(e, t, n, r) {
        return this.imageElementClass.makeLayoutAnimationSizeApplier(
          e,
          t,
          n,
          r,
        );
      }
    };
  }),
  J = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ViewElementState`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.setViewForegroundPaintElement =
        e.getViewForegroundPaintElement =
        e.setViewPaintElement =
        e.getViewPaintElement =
        e.applyViewOverflow =
        e.getViewPresentationState =
          void 0));
    var n = `__viewElementClassPresentationState`,
      r = `__viewElementClassPaintElement`,
      i = `__viewElementClassForegroundPaintElement`;
    function a(e) {
      let t = e.getState(n);
      if (t) return t;
      let r = {
        borderRadiusCss: void 0,
        boxShadow: void 0,
        limitToViewportOverflow: void 0,
        overflow: void 0,
        scrollEnabledOverflow: void 0,
        slowClipping: !1,
      };
      return (e.setState(n, r), r);
    }
    e.getViewPresentationState = a;
    function o(e, t) {
      e.style.overflow = t.slowClipping
        ? ``
        : (t.limitToViewportOverflow ??
          t.scrollEnabledOverflow ??
          t.overflow ??
          ``);
    }
    e.applyViewOverflow = o;
    function s(e) {
      return e.getState(r);
    }
    e.getViewPaintElement = s;
    function c(e, t) {
      e.setState(r, t);
    }
    e.setViewPaintElement = c;
    function l(e) {
      return e.getState(i);
    }
    e.getViewForegroundPaintElement = l;
    function u(e, t) {
      e.setState(i, t);
    }
    e.setViewForegroundPaintElement = u;
  }),
  Y = i((e, t) => {
    ((t.path = `web_renderer/src/elements/FocusAttributes`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.populateTextInputFocusStyleSheet =
        e.populateFocusStyleSheet =
        e.bindFocusAttributes =
        e.updateFocusBorderRadius =
          void 0));
    var n = J(),
      r = `focus-ring`,
      i = `--valdi-focus-border-radius`;
    function a(e, t) {
      e.classList.contains(`valdi-${r}`)
        ? e.style.setProperty(
            i,
            (0, n.getViewPresentationState)(t).borderRadiusCss || `0px`,
          )
        : e.style.removeProperty(i);
    }
    e.updateFocusBorderRadius = a;
    function o(e) {
      (e.bindColorAttribute(
        `focusRingColor`,
        (e, t, n) => {
          (e.style.setProperty(`--valdi-focus-ring-color`, t),
            e.classList.add(`valdi-${r}`),
            a(e, n));
        },
        (e, t) => {
          (e.style.removeProperty(`--valdi-focus-ring-color`),
            e.classList.remove(`valdi-${r}`),
            a(e, t));
        },
        void 0,
        void 0,
        void 0,
        !1,
        void 0,
      ),
        e.bindNumberAttribute(
          `focusRingOffset`,
          (e, t) => e.style.setProperty(`--valdi-focus-ring-offset`, `${t}px`),
          (e) => e.style.removeProperty(`--valdi-focus-ring-offset`),
        ));
    }
    e.bindFocusAttributes = o;
    function s(e, t) {
      let n = `.${t}.valdi-${r}`,
        a = `${n}:focus-visible:not([aria-disabled="true"])::after`;
      (e.addRule(n, `--valdi-focus-ring-offset: 2px;`),
        e.addRule(`${n}:focus`, `outline: none;`),
        e.addRule(
          a,
          `
      content: '';
      position: absolute;
      inset: 0;
      border-radius: var(${i}, 0px);
      pointer-events: none;
      z-index: 2147483647;
    `,
        ),
        e.addRule(
          a,
          `
      outline: 2px solid var(--valdi-focus-ring-color);
      outline-offset: var(--valdi-focus-ring-offset, 2px);
    `,
        ),
        e.addRawRule(`@media (forced-colors: active) {
    ${a} { outline-color: Highlight; }
  }`));
    }
    e.populateFocusStyleSheet = s;
    function c(e, t) {
      e.addRawRule(`@media (forced-colors: active) {
    .${t}:focus-visible:not([aria-disabled="true"]) {
      outline: 1px solid Highlight;
      outline-offset: -1px;
    }
  }`);
    }
    e.populateTextInputFocusStyleSheet = c;
  }),
  X = i((e, t) => {
    ((t.path = `web_renderer/src/attributes/BorderRadiusAttribute`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.createBorderRadiusAttributeApplier = void 0));
    var n = M(),
      r = N(),
      i = J(),
      a = C(),
      o = Y(),
      s = class {
        constructor(e, t) {
          ((this.corners = e), (this.usesPercent = t));
        }
      },
      c = { pixels: 0, percent: 0 },
      l = new s({ topLeft: c, topRight: c, bottomRight: c, bottomLeft: c }, !1);
    function u(e) {
      return String(Object.is(e, -0) ? 0 : e);
    }
    function d(e) {
      return `${u(e)}px`;
    }
    function f(e) {
      return `${u(e)}%`;
    }
    function p(e) {
      let t = (0, a.readCssNumber)(e, 0);
      if (!t || !Number.isFinite(t.value)) return;
      let n = e.slice(t.nextIndex);
      if (n === `%`)
        return {
          corner: { pixels: 0, percent: t.value },
          css: f(t.value),
          usesPercent: !0,
        };
      if (n === `px` || n === `pt`)
        return {
          corner: { pixels: t.value, percent: 0 },
          css: d(t.value),
          usesPercent: !1,
        };
    }
    function m(e) {
      return e.length === 1
        ? { topLeft: e[0], topRight: e[0], bottomRight: e[0], bottomLeft: e[0] }
        : e.length === 2
          ? {
              topLeft: e[0],
              topRight: e[1],
              bottomRight: e[0],
              bottomLeft: e[1],
            }
          : e.length === 3
            ? {
                topLeft: e[0],
                topRight: e[1],
                bottomRight: e[2],
                bottomLeft: e[1],
              }
            : {
                topLeft: e[0],
                topRight: e[1],
                bottomRight: e[2],
                bottomLeft: e[3],
              };
    }
    function h(e, t) {
      let r = (0, n.parseCssLength)(e, t).trim(),
        i = [],
        o = [],
        s = !1,
        c = 0;
      for (; c < r.length; ) {
        let e = (0, a.readWhitespaceSeparatedToken)(r, c);
        if (!e) break;
        let t = p(e.token);
        if (!t) return { corners: void 0, css: r, usesPercent: !1 };
        (i.push(t.corner),
          o.push(t.css),
          (s ||= t.usesPercent),
          (c = e.nextIndex));
      }
      return i.length === 0 || i.length > 4
        ? { corners: void 0, css: r, usesPercent: !1 }
        : { corners: m(i), css: o.join(` `), usesPercent: s };
    }
    function g(e) {
      if (e == null) return l;
      if (e instanceof s) return e;
      let t = h(e, `borderRadius`);
      if (
        t.corners &&
        _(t.corners.topLeft) &&
        _(t.corners.topRight) &&
        _(t.corners.bottomRight) &&
        _(t.corners.bottomLeft)
      )
        return new s(t.corners, t.usesPercent);
    }
    function _(e) {
      return e.pixels >= 0 && e.percent >= 0;
    }
    function v(e, t, n) {
      return {
        pixels: e.pixels + (t.pixels - e.pixels) * n,
        percent: e.percent + (t.percent - e.percent) * n,
      };
    }
    function y(e, t) {
      let n = g(e),
        r = g(t);
      if (!n || !r) return;
      let i = n.usesPercent || r.usesPercent;
      return (e) => {
        let t = Math.max(0, Math.min(1, e));
        return new s(
          {
            topLeft: v(n.corners.topLeft, r.corners.topLeft, t),
            topRight: v(n.corners.topRight, r.corners.topRight, t),
            bottomRight: v(n.corners.bottomRight, r.corners.bottomRight, t),
            bottomLeft: v(n.corners.bottomLeft, r.corners.bottomLeft, t),
          },
          i,
        );
      };
    }
    function b(e, t) {
      let n = t / 100,
        r = Math.max(0, e.topLeft.pixels + e.topLeft.percent * n),
        i = Math.max(0, e.topRight.pixels + e.topRight.percent * n),
        a = Math.max(0, e.bottomRight.pixels + e.bottomRight.percent * n),
        o = Math.max(0, e.bottomLeft.pixels + e.bottomLeft.percent * n);
      return r === i && r === a && r === o
        ? d(r)
        : r === a && i === o
          ? `${d(r)} ${d(i)}`
          : i === o
            ? `${d(r)} ${d(i)} ${d(a)}`
            : `${d(r)} ${d(i)} ${d(a)} ${d(o)}`;
    }
    function x(e) {
      return (
        e.topLeft.percent !== 0 ||
        e.topRight.percent !== 0 ||
        e.bottomRight.percent !== 0 ||
        e.bottomLeft.percent !== 0
      );
    }
    function S(e, t, n, r, a) {
      ((n.borderRadiusCss = r),
        (0, o.updateFocusBorderRadius)(e, t),
        t.setViewAttributeStyle(`border-radius`, r),
        a &&
          t.setViewAttributeStyle(`clip-path`, r ? `inset(0 round ${r})` : ``),
        (0, i.getViewPaintElement)(t) &&
          (e.style.borderRadius = n.slowClipping ? r : ``));
    }
    var w = class {
      constructor(e, t, n, r) {
        ((this.hostElement = e),
          (this.context = t),
          (this.state = n),
          (this.updatesClipPath = r),
          (this.corners = l.corners),
          (this.css = ``),
          (this.hasSize = !1),
          (this.sideLength = 0));
      }
      update(e, t) {
        return (
          (this.corners = e),
          (this.css = this.hasSize
            ? b(e, this.sideLength)
            : x(e)
              ? t
              : b(e, 0)),
          this.css
        );
      }
      onSizeChanged(e, t) {
        ((this.hasSize = !0),
          (this.sideLength = Math.min(e, t)),
          (this.css = b(this.corners, this.sideLength)));
      }
      onCommit(e) {
        this.css !== void 0 &&
          S(
            this.hostElement,
            this.context,
            this.state,
            this.css,
            this.updatesClipPath,
          );
      }
    };
    function T(e, t, n, r, a, o) {
      let s = (0, i.getViewPresentationState)(a),
        c = a.getLayoutObserver(r),
        l = c instanceof w ? c : new w(e, a, s, o),
        u = l.update(t, n);
      (u !== void 0 && S(e, a, s, u, o), l !== c && a.setLayoutObserver(r, l));
    }
    function E(e) {
      return {
        animationMinimumVisibleChange: r.MIN_VISIBLE_CHANGE_PIXEL,
        makeAnimationInterpolator(e, t, n, r) {
          return y(t, n);
        },
        apply(t, n, r, a) {
          let o = (0, i.getViewPresentationState)(a);
          if (n instanceof s) {
            n.usesPercent
              ? T(t, n.corners, void 0, r, a, e)
              : (a.setLayoutObserver(r, void 0),
                S(t, a, o, b(n.corners, 0), e));
            return;
          }
          let c = h(n, r);
          if (!c.corners || !c.usesPercent) {
            (a.setLayoutObserver(r, void 0), S(t, a, o, c.css, e));
            return;
          }
          T(t, c.corners, c.css, r, a, e);
        },
        reset(t, n, r) {
          (r.setLayoutObserver(n, void 0),
            S(t, r, (0, i.getViewPresentationState)(r), ``, e));
        },
      };
    }
    e.createBorderRadiusAttributeApplier = E;
  }),
  ae = i((e, t) => {
    ((t.path = `web_renderer/src/elements/BlurElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BlurElementClass = void 0));
    var n = L(),
      r = N(),
      i = X(),
      a = B(),
      o = 110,
      s = `__blurElementClassMaterialModifierState`,
      c = {
        blur: 20,
        saturate: 180,
        backgroundColor: `rgba(255, 255, 255, 0.55)`,
        modifierClassName: `blur-style-light`,
      },
      l = {
        extraLight: {
          blur: 18,
          saturate: 170,
          backgroundColor: `rgba(255, 255, 255, 0.72)`,
          modifierClassName: `blur-style-extra-light`,
        },
        light: c,
        regular: {
          blur: 22,
          saturate: 180,
          backgroundColor: `rgba(246, 246, 246, 0.36)`,
          modifierClassName: `blur-style-regular`,
        },
        prominent: {
          blur: 28,
          saturate: 190,
          backgroundColor: `rgba(255, 255, 255, 0.58)`,
          modifierClassName: `blur-style-prominent`,
        },
        dark: {
          blur: 22,
          saturate: 150,
          backgroundColor: `rgba(28, 28, 30, 0.62)`,
          modifierClassName: `blur-style-dark`,
        },
        systemUltraThinMaterial: {
          blur: 14,
          saturate: 180,
          backgroundColor: `rgba(246, 246, 246, 0.22)`,
          modifierClassName: `blur-style-system-ultra-thin-material`,
        },
        systemThinMaterial: {
          blur: 18,
          saturate: 180,
          backgroundColor: `rgba(246, 246, 246, 0.30)`,
          modifierClassName: `blur-style-system-thin-material`,
        },
        systemMaterial: {
          blur: 22,
          saturate: 180,
          backgroundColor: `rgba(246, 246, 246, 0.38)`,
          modifierClassName: `blur-style-system-material`,
        },
        systemThickMaterial: {
          blur: 28,
          saturate: 185,
          backgroundColor: `rgba(246, 246, 246, 0.50)`,
          modifierClassName: `blur-style-system-thick-material`,
        },
        systemChromeMaterial: {
          blur: 24,
          saturate: 190,
          backgroundColor: `rgba(246, 246, 246, 0.62)`,
          modifierClassName: `blur-style-system-chrome-material`,
        },
        systemUltraThinMaterialLight: {
          blur: 14,
          saturate: 180,
          backgroundColor: `rgba(255, 255, 255, 0.32)`,
          modifierClassName: `blur-style-system-ultra-thin-material-light`,
        },
        systemThinMaterialLight: {
          blur: 18,
          saturate: 180,
          backgroundColor: `rgba(255, 255, 255, 0.44)`,
          modifierClassName: `blur-style-system-thin-material-light`,
        },
        systemMaterialLight: {
          blur: 22,
          saturate: 180,
          backgroundColor: `rgba(255, 255, 255, 0.54)`,
          modifierClassName: `blur-style-system-material-light`,
        },
        systemThickMaterialLight: {
          blur: 28,
          saturate: 185,
          backgroundColor: `rgba(255, 255, 255, 0.66)`,
          modifierClassName: `blur-style-system-thick-material-light`,
        },
        systemChromeMaterialLight: {
          blur: 24,
          saturate: 190,
          backgroundColor: `rgba(255, 255, 255, 0.78)`,
          modifierClassName: `blur-style-system-chrome-material-light`,
        },
        systemUltraThinMaterialDark: {
          blur: 14,
          saturate: 150,
          backgroundColor: `rgba(28, 28, 30, 0.32)`,
          modifierClassName: `blur-style-system-ultra-thin-material-dark`,
        },
        systemThinMaterialDark: {
          blur: 18,
          saturate: 150,
          backgroundColor: `rgba(28, 28, 30, 0.44)`,
          modifierClassName: `blur-style-system-thin-material-dark`,
        },
        systemMaterialDark: {
          blur: 22,
          saturate: 150,
          backgroundColor: `rgba(28, 28, 30, 0.56)`,
          modifierClassName: `blur-style-system-material-dark`,
        },
        systemThickMaterialDark: {
          blur: 28,
          saturate: 150,
          backgroundColor: `rgba(28, 28, 30, 0.68)`,
          modifierClassName: `blur-style-system-thick-material-dark`,
        },
        systemChromeMaterialDark: {
          blur: 24,
          saturate: 150,
          backgroundColor: `rgba(28, 28, 30, 0.78)`,
          modifierClassName: `blur-style-system-chrome-material-dark`,
        },
      };
    function u(e) {
      let t = `blur(${e.blur}px) saturate(${Math.min(e.saturate, o)}%)`;
      return `backdrop-filter: ${t};
-webkit-backdrop-filter: ${t};
background-color: ${e.backgroundColor}`;
    }
    function d() {
      return {
        toCSS(e, t) {
          if (typeof e != `string`)
            throw Error(`Expected '${t}' to be a string`);
          let n = l[e];
          return n ? u(n) : void 0;
        },
        apply(e, t, n, r) {
          if (typeof t != `string`)
            throw Error(`Expected '${n}' to be a string`);
          (0, a.setExclusiveModifierClass)(
            e,
            r,
            s,
            (l[t] ?? c).modifierClassName,
          );
        },
        reset(e, t, n) {
          (0, a.setExclusiveModifierClass)(e, n, s, void 0);
        },
      };
    }
    e.BlurElementClass = class extends n.ElementClass {
      constructor(e) {
        let t = new r.AttributesBinder();
        (t.bindAttribute(
          `borderRadius`,
          (0, i.createBorderRadiusAttributeApplier)(!0),
        ),
          t.bindAttribute(`blurStyle`, d()),
          super(
            `blur`,
            Object.assign(
              Object.assign({}, e.attributeAppliers),
              t.attributeAppliers,
            ),
            e.compositeAttributes,
          ));
      }
      populateStyleSheet(e) {
        ((0, a.populateBaseViewElementStyleSheet)(e, this.cssClassName),
          e.addClassRule(
            this.cssClassName,
            `
        backdrop-filter: blur(20px) saturate(110%);
        -webkit-backdrop-filter: blur(20px) saturate(110%);
        background-color: ${c.backgroundColor};
        overflow: hidden;
      `,
          ));
        let t = Object.keys(l);
        for (let n = 0; n < t.length; n++) {
          let r = l[t[n]];
          e.addModifierClassRule(this.cssClassName, r.modifierClassName, u(r));
        }
      }
      onCreateElement() {
        return (0, a.createBaseElement)(`div`);
      }
    };
  }),
  oe = i((e, t) => {
    ((t.path = `web_renderer/src/WebViewClassRegistry`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getWebViewClassFactory =
        e.registerWebViewClass =
        e.getRegistry =
        e.addRegistrationCallback =
          void 0));
    var n = `__valdiWebViewClassRegistry`,
      r = `__valdiWebViewClassRegistryCallbacks`;
    function i() {
      return typeof globalThis < `u` ? globalThis : void 0;
    }
    function a() {
      let e = i();
      if (!e) return [];
      let t = e[r];
      return (Array.isArray(t) || ((t = []), (e[r] = t)), t);
    }
    function o() {
      let e = i();
      if (!e) return null;
      let t = e[n];
      return t instanceof Map ? t : null;
    }
    function s(e) {
      let t = i();
      t && (t[n] = e);
    }
    function c(e) {
      let t = o();
      t === null ? a().push(e) : e(t);
    }
    e.addRegistrationCallback = c;
    function l() {
      let e = o();
      if (e !== null) return e;
      let t = new Map(),
        n = a();
      return (n.forEach((e) => e(t)), (n.length = 0), s(t), t);
    }
    e.getRegistry = l;
    function u(e, t) {
      l().set(e, t);
    }
    e.registerWebViewClass = u;
    function d(e) {
      return l().get(e);
    }
    e.getWebViewClassFactory = d;
  }),
  se = i((e, t) => {
    ((t.path = `web_renderer/src/elements/CustomViewElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.CustomViewElementClass = void 0));
    var n = N(),
      r = L(),
      i = oe(),
      a = B(),
      o = `__customViewElementClassState`,
      s = !0;
    function c(e) {
      let t = e.getState(o);
      if (t) return t;
      let n = { webClassApplied: !1, pendingAttributes: [] };
      return (e.setState(o, n), n);
    }
    function l(e, t) {
      let n = document.createElement(`span`);
      (n.classList.add(`valdi-custom-view-placeholder`),
        (n.textContent = t),
        e.appendChild(n));
    }
    function u(e, t, n) {
      let r = c(e);
      r.attributeHandler
        ? r.attributeHandler.changeAttribute(t, n)
        : r.webClassApplied || r.pendingAttributes.push([t, n]);
    }
    var d = {
      layoutDependent: !0,
      apply(e, t, n, r) {
        u(r, n, t);
      },
      reset(e, t, n) {
        u(n, t, void 0);
      },
    };
    function f(e) {
      let t = new n.AttributesBinder();
      return (
        t.bindNoOpAttribute(`androidClass`),
        t.bindNoOpAttribute(`iosClass`),
        t.bindNoOpAttribute(`macosClass`),
        t.bindStringAttribute(
          `webClass`,
          (e, t, n) => {
            var r;
            if (t.length === 0)
              throw Error(`Expected 'webClass' to be a non-empty string`);
            let a = c(n);
            if (a.webClassApplied) return;
            a.webClassApplied = !0;
            let o = (0, i.getWebViewClassFactory)(t);
            if (o) {
              e.replaceChildren();
              let t = o(e);
              if (t) {
                a.attributeHandler = t;
                let e = t.destroy;
                if (e) {
                  let r = !1;
                  n.addCleanup(() => {
                    r || ((r = !0), (a.attributeHandler = void 0), e.call(t));
                  });
                }
              }
              for (let e = 0; e < a.pendingAttributes.length; e++) {
                let [t, n] = a.pendingAttributes[e];
                (r = a.attributeHandler) == null || r.changeAttribute(t, n);
              }
              a.pendingAttributes.length = 0;
            } else l(e, t);
            !e.style.height &&
              !e.style.minHeight &&
              n.getResolvedAttribute(`height`) === void 0 &&
              n.getResolvedAttribute(`minHeight`) === void 0 &&
              (e.style.minHeight = `80px`);
          },
          () => {},
          s,
        ),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.CustomViewElementClass = class extends r.ElementClass {
      constructor(e) {
        super(`custom-view`, f(e), e.compositeAttributes, d);
      }
      populateStyleSheet(e) {
        ((0, a.populateBaseViewElementStyleSheet)(e, this.cssClassName),
          e.addRule(
            `.${this.cssClassName} > .valdi-custom-view-placeholder`,
            `
        align-items: center;
        color: inherit;
        display: flex;
        font-size: 14px;
        inset: 0;
        justify-content: center;
        pointer-events: none;
        position: absolute;
      `,
          ));
      }
      onCreateElement() {
        return (0, a.createBaseElement)(`div`);
      }
    };
  }),
  ce = i((e, t) => {
    ((t.path = `web_renderer/src/elements/DatePickerElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.DatePickerElementClass = void 0));
    var n = L(),
      r = B();
    e.DatePickerElementClass = class extends n.ElementClass {
      constructor(e) {
        super(`datepicker`, e.attributeAppliers, e.compositeAttributes);
      }
      populateStyleSheet(e) {
        (0, r.populateBaseViewElementStyleSheet)(e, this.cssClassName);
      }
      onCreateElement() {
        return (0, r.createBaseElement)(`div`);
      }
    };
  }),
  le = i((e, t) => {
    ((t.path = `web_renderer/src/elements/GlassElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.GlassElementClass = void 0));
    var n = N(),
      r = X(),
      i = L(),
      a = B(),
      o = `rgba(246, 246, 246, 0.34)`;
    e.GlassElementClass = class extends i.ElementClass {
      constructor(e) {
        let t = new n.AttributesBinder();
        (t.bindAttribute(
          `borderRadius`,
          (0, r.createBorderRadiusAttributeApplier)(!0),
        ),
          t.bindAttribute(
            `glassCornerRadius`,
            (0, r.createBorderRadiusAttributeApplier)(!0),
          ),
          t.bindAttribute(`glassStyle`, { apply() {}, reset() {} }),
          t.bindAttribute(`glassInteractive`, { apply() {}, reset() {} }),
          t.bindColorAttribute(
            `glassTintColor`,
            (e, t) => {
              e.style.backgroundColor = t;
            },
            (e) => {
              e.style.backgroundColor = ``;
            },
            void 0,
            `background-color`,
            void 0,
            !1,
            void 0,
          ),
          super(
            `glass`,
            Object.assign(
              Object.assign({}, e.attributeAppliers),
              t.attributeAppliers,
            ),
            e.compositeAttributes,
          ));
      }
      populateStyleSheet(e) {
        ((0, a.populateBaseViewElementStyleSheet)(e, this.cssClassName),
          e.addClassRule(
            this.cssClassName,
            `
        backdrop-filter: blur(18px) saturate(110%);
        -webkit-backdrop-filter: blur(18px) saturate(110%);
        background-color: ${o};
        overflow: hidden;
      `,
          ));
      }
      onCreateElement() {
        return (0, a.createBaseElement)(`div`);
      }
    };
  }),
  ue = i((e, t) => {
    ((t.path = `web_renderer/src/elements/GlassGroupElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.GlassGroupElementClass = void 0));
    var n = N(),
      r = L(),
      i = B();
    e.GlassGroupElementClass = class extends r.ElementClass {
      constructor(e) {
        let t = new n.AttributesBinder();
        (t.bindAttribute(`glassSpacing`, { apply() {}, reset() {} }),
          super(
            `glassgroup`,
            Object.assign(
              Object.assign({}, e.attributeAppliers),
              t.attributeAppliers,
            ),
            e.compositeAttributes,
          ));
      }
      populateStyleSheet(e) {
        (0, i.populateBaseViewElementStyleSheet)(e, this.cssClassName);
      }
      onCreateElement() {
        return (0, i.createBaseElement)(`div`);
      }
    };
  }),
  de = i((e, t) => {
    ((t.path = `web_renderer/src/utils/TextAnimationTypes`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.normalizeTextAnimationTransform =
        e.isTextAnimationAttachmentSpan =
        e.markTextAnimationAttachmentSpan =
        e.textAnimationTransformForSpan =
        e.setTextAnimationTransform =
          void 0));
    var n = new WeakMap(),
      r = new WeakSet();
    function i(e, t) {
      n.set(e, t);
    }
    e.setTextAnimationTransform = i;
    function a(e) {
      return n.get(e);
    }
    e.textAnimationTransformForSpan = a;
    function o(e) {
      r.add(e);
    }
    e.markTextAnimationAttachmentSpan = o;
    function s(e) {
      return r.has(e);
    }
    e.isTextAnimationAttachmentSpan = s;
    function c(e, t) {
      if (!e || typeof e != `object`) return;
      let n = e;
      return {
        key: typeof n.key == `string` ? n.key : void 0,
        translationX: l(n.translationX, 0),
        translationY: l(n.translationY, 0),
        scale: l(n.scale, 1),
        opacity: l(n.opacity, 1),
        duration: l(n.duration, 0.35),
        timeOffsetBetweenParts: l(n.timeOffsetBetweenParts, 0),
        groupIndex: t,
        partIndexInGroup: 0,
        partPattern: typeof n.partPattern == `string` ? n.partPattern : void 0,
      };
    }
    e.normalizeTextAnimationTransform = c;
    function l(e, t) {
      return typeof e == `number` && Number.isFinite(e) ? e : t;
    }
  }),
  fe = i((e, t) => {
    ((t.path = `web_renderer/src/utils/parseAttributedText`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.registerAttributedTextLayouts =
        e.unregisterAttributedTextLayouts =
        e.dispatchAttributedTextLayouts =
        e.AttributedTextRenderer =
        e.renderAttributedText =
        e.ParsedAttributedText =
        e.isAttributedText =
          void 0));
    var n = $().getValdiRuntime(),
      r = S(),
      i = m(),
      a = B(),
      o = de(),
      s = `__attributedTextLayoutObserver`;
    function c(e) {
      return Array.isArray(e) && e.length > 0 && typeof e[0] == `number`;
    }
    ((e.isAttributedText = c),
      (e.ParsedAttributedText = class e {
        static parse(t) {
          let r = [],
            i = [],
            a = [],
            s = !1,
            c = 0;
          for (; c < t.length; ) {
            let e = t[c];
            if (typeof e != `number`) {
              c++;
              continue;
            }
            switch (e) {
              case 1: {
                let e = h(i, a);
                ((s ||= !!e.onLayout),
                  r.push({ content: String(t[c + 1] ?? ``), style: e }),
                  (c += 2));
                break;
              }
              case 2:
                (i.pop(), c++);
                break;
              case 3:
                (i.push({ type: `font`, value: t[c + 1] }), (c += 2));
                break;
              case 4:
                (i.push({ type: `textDecoration`, value: t[c + 1] }), (c += 2));
                break;
              case 5:
                (i.push({ type: `color`, value: t[c + 1] }), (c += 2));
                break;
              case 14:
                (i.push({ type: `backgroundColor`, value: t[c + 1] }),
                  (c += 2));
                break;
              case 15:
                (i.push({ type: `backgroundPadding`, value: t[c + 1] }),
                  (c += 2));
                break;
              case 16:
                (i.push({ type: `backgroundBorderRadius`, value: t[c + 1] }),
                  (c += 2));
                break;
              case 6:
                (i.push({ type: `onTap`, value: t[c + 1] }), (c += 2));
                break;
              case 18: {
                let e = t[c + 1];
                if (
                  typeof e == `object` &&
                  e &&
                  `href` in e &&
                  typeof e.href == `string`
                ) {
                  let t = i.find((e) => e.type === `link`);
                  i.push(t ? {} : { type: `link`, value: { link: e } });
                } else
                  (n.isLoggingEnabled &&
                    console.error(
                      `Invalid attributed text link: expected an href`,
                      e,
                    ),
                    i.push({}));
                c += 2;
                break;
              }
              case 7:
                (i.push({ type: `onLayout`, value: t[c + 1] }), (c += 2));
                break;
              case 8:
                (i.push({ type: `outlineColor`, value: t[c + 1] }), (c += 2));
                break;
              case 9:
                (i.push({ type: `outlineWidth`, value: t[c + 1] }), (c += 2));
                break;
              case 10:
                (i.push({ type: `outerOutlineColor`, value: t[c + 1] }),
                  (c += 2));
                break;
              case 11:
                (i.push({ type: `outerOutlineWidth`, value: t[c + 1] }),
                  (c += 2));
                break;
              case 12: {
                let e = h(i, a);
                ((s ||= !!e.onLayout),
                  (e.inlineImage = t[c + 1]),
                  r.push({ content: ``, style: e }),
                  (c += 2));
                break;
              }
              case 17: {
                let e = h(i, a);
                ((s ||= !!e.onLayout),
                  (e.inlineView = t[c + 1]),
                  r.push({ content: ``, style: e }),
                  (c += 2));
                break;
              }
              case 13:
                {
                  let e = t[c + 1],
                    n = (0, o.normalizeTextAnimationTransform)(e, a.length);
                  n
                    ? (a.push(0),
                      i.push({ type: `animationTransform`, value: n }))
                    : (g(e), i.push({}));
                }
                c += 2;
                break;
              default:
                c++;
            }
          }
          return new e(r, s);
        }
        constructor(e, t) {
          ((this.parts = e), (this.hasOnLayout = t));
        }
        toString() {
          let e = ``;
          for (let t of this.parts) e += t.content;
          return e;
        }
      }));
    function l(e, t) {
      return new u().render(e, t);
    }
    e.renderAttributedText = l;
    var u = class {
      constructor() {
        ((this.container = document.createElement(`span`)),
          (this.anchors = []));
      }
      render(e, t) {
        if (!e.parts.some((e) => e.style.link)) {
          ((this.anchors = []), this.container.replaceChildren());
          for (let n of e.parts)
            this.container.appendChild(k(n.content, n.style, t));
          return this.container;
        }
        let n = [],
          r = [],
          i,
          a,
          o = [],
          s = () => {
            (a &&
              (o.some((e) =>
                e.querySelector(
                  `a, button, input, select, textarea, [tabindex], [role="button"]`,
                ),
              )
                ? (n.pop(), n.push(...o), r.pop())
                : a.replaceChildren(...o)),
              (o = []));
          };
        for (let c of e.parts) {
          let e = c.style.link;
          e !== i &&
            (s(),
            (i = e),
            (a = void 0),
            e &&
              f(e.link.href) &&
              ((a = this.anchors[r.length] ?? document.createElement(`a`)),
              a.setAttribute(`href`, e.link.href),
              a.setAttribute(`target`, `_blank`),
              a.setAttribute(`rel`, `noopener noreferrer`),
              e.link.title === void 0
                ? a.removeAttribute(`title`)
                : a.setAttribute(`title`, e.link.title),
              (a.className = `valdi-attributed-link`),
              (a.onclick = d),
              (a.onauxclick = d),
              r.push(a),
              n.push(a)));
          let l = k(c.content, c.style, t);
          a ? o.push(l) : n.push(l);
        }
        (s(), (this.anchors = r));
        let c = new Set(n),
          l = 0;
        for (; l < this.container.childNodes.length; ) {
          let e = this.container.childNodes.item(l);
          c.has(e) ? l++ : this.container.removeChild(e);
        }
        for (let e = 0; e < n.length; e++) {
          let t = this.container.childNodes.item(e);
          t !== n[e] && this.container.insertBefore(n[e], t);
        }
        return this.container;
      }
    };
    e.AttributedTextRenderer = u;
    function d(e) {
      e.stopPropagation();
    }
    function f(e) {
      try {
        let t = new URL(e, document.baseURI).protocol;
        return (
          t === `https:` || t === `http:` || t === `mailto:` || t === `tel:`
        );
      } catch {
        return !1;
      }
    }
    function p(e) {
      let t = {};
      for (let n = e.length - 1; n >= 0; n--) {
        let r = e[n];
        r.type && t[r.type] === void 0 && (t[r.type] = r.value);
      }
      return t;
    }
    function h(e, t) {
      let n = p(e),
        r = n.animationTransform;
      return (
        r &&
          r.groupIndex < t.length &&
          (n.animationTransform = Object.assign(Object.assign({}, r), {
            partIndexInGroup: t[r.groupIndex]++,
          })),
        n
      );
    }
    function g(e) {
      n.isLoggingEnabled &&
        console.error(
          `Invalid text animation transform: expected an object`,
          e,
        );
    }
    var _ = class {
      constructor(e, t, n, r) {
        ((this.container = t),
          (this.relativeTo = n),
          (this.scheduleNotification = r),
          (this.measurements = []),
          (this.notificationScheduled = !1),
          (this.notifyLayouts = () => {
            this.notificationScheduled = !1;
            for (let e = 0; e < this.measurements.length; e++) {
              let t = this.measurements[e];
              t.onLayout(t.x, t.y, t.width, t.height);
            }
          }));
        let i = [];
        for (let e = 0; e < t.childNodes.length; e++) {
          let n = t.childNodes.item(e);
          if (n.tagName === `A`)
            for (let e = 0; e < n.childNodes.length; e++)
              i.push(n.childNodes.item(e));
          else i.push(n);
        }
        for (let t = 0; t < e.parts.length; t++) {
          let n = e.parts[t].style,
            r = n.onLayout;
          if (r) {
            let e = n.outerOutlineColor ?? n.outlineColor,
              a = n.outerOutlineWidth ?? n.outlineWidth;
            this.measurements.push({
              onLayout: r,
              span: i[t],
              outlineWidth: e && a ? a : 0,
              x: 0,
              y: 0,
              width: 0,
              height: 0,
            });
          }
        }
      }
      onSizeChanged(e, t) {
        let n = (this.relativeTo ?? this.container).getBoundingClientRect();
        for (let e = 0; e < this.measurements.length; e++) {
          let t = this.measurements[e],
            r = t.span.getBoundingClientRect();
          ((t.x = r.left - n.left),
            (t.y = r.top - n.top),
            (t.width = Math.max(0, r.width - t.outlineWidth * 2)),
            (t.height = r.height));
        }
      }
      onCommit(e) {
        if (!this.scheduleNotification) {
          this.notifyLayouts();
          return;
        }
        this.notificationScheduled ||
          ((this.notificationScheduled = !0),
          this.scheduleNotification(this.notifyLayouts));
      }
    };
    function v(e, t, n) {
      if (e.hasOnLayout) {
        let r = new _(e, t, n, void 0);
        (r.onSizeChanged(0, 0), r.onCommit(t));
      }
    }
    e.dispatchAttributedTextLayouts = v;
    function y(e, t) {
      (e.setState(s, void 0), e.setLayoutObserver(t, void 0));
    }
    e.unregisterAttributedTextLayouts = y;
    function b(e, t, r, i, a) {
      if (!r.hasOnLayout) {
        y(e, t);
        return;
      }
      let o;
      ((o = new _(r, i, a, (t) => {
        e.enqueuePostLayoutCallback(() => {
          if (e.getState(s) === o)
            try {
              t();
            } catch (t) {
              let r = t instanceof Error ? t.message : String(t);
              n.isLoggingEnabled &&
                console.error(
                  `Valdi web renderer failed to notify attributed text layout on node ${e.id}: ${r}`,
                );
            }
        });
      })),
        e.setState(s, o),
        e.setLayoutObserver(t, o));
    }
    e.registerAttributedTextLayouts = b;
    function x(e) {
      return typeof e == `number`
        ? `${e}px`
        : `${e.top ?? 0}px ${e.right ?? 0}px ${e.bottom ?? 0}px ${e.left ?? 0}px`;
    }
    function C(e) {
      return typeof e == `number` ? `${e}px` : e;
    }
    function w(e, t) {
      switch (t) {
        case `underline`:
          (0, a.setModifierClass)(
            e,
            a.TEXT_DECORATION_UNDERLINE_MODIFIER_CLASS,
            !0,
          );
          break;
        case `dashed-underline`:
          (0, a.setModifierClass)(
            e,
            a.TEXT_DECORATION_DASHED_UNDERLINE_MODIFIER_CLASS,
            !0,
          );
          break;
        case `dotted-underline`:
          (0, a.setModifierClass)(
            e,
            a.TEXT_DECORATION_DOTTED_UNDERLINE_MODIFIER_CLASS,
            !0,
          );
          break;
        case `strikethrough`:
          (0, a.setModifierClass)(
            e,
            a.TEXT_DECORATION_STRIKETHROUGH_MODIFIER_CLASS,
            !0,
          );
      }
    }
    function T(e, t, n, r) {
      t &&
        n &&
        ((e.style.webkitTextStroke = `${n}px ${A(t, r)}`),
        (0, a.setModifierClass)(
          e,
          a.ATTRIBUTED_TEXT_OUTLINE_MODIFIER_CLASS,
          !0,
        ));
    }
    function E(e, t) {
      ((0, o.markTextAnimationAttachmentSpan)(e), (e.textContent = ``));
      let n = document.createElement(`img`);
      ((n.alt = t.attachmentId),
        (0, a.setModifierClass)(
          n,
          a.ATTRIBUTED_TEXT_INLINE_IMAGE_MODIFIER_CLASS,
          !0,
        ),
        (n.style.height = `${t.height}px`),
        (n.style.width = `${t.width}px`),
        t.imageData &&
          (n.src = `data:image/png;base64,${r.Base64.fromByteArray(t.imageData)}`),
        e.appendChild(n));
    }
    function D(e) {
      switch (e.verticalAlignment) {
        case 1:
          return `top`;
        case 2:
          return `bottom`;
        case 3:
          return `baseline`;
        case 4:
          return `text-bottom`;
        default:
          return `middle`;
      }
    }
    function O(e, t, n) {
      ((0, o.markTextAnimationAttachmentSpan)(e),
        (e.textContent = ``),
        (0, a.setModifierClass)(
          e,
          a.ATTRIBUTED_TEXT_INLINE_VIEW_MODIFIER_CLASS,
          !0,
        ),
        (e.style.verticalAlign = D(t)));
      let r = n?.getChildHtmlElement(t.childIndex);
      r && e.appendChild(r);
    }
    function k(e, t, n) {
      let r = document.createElement(`span`);
      if (
        ((r.textContent = e),
        t.inlineImage && E(r, t.inlineImage),
        t.inlineView && O(r, t.inlineView, n),
        t.color && (r.style.color = A(t.color, n)),
        t.font && (0, a.applyFontString)(r, t.font, `font`),
        t.backgroundColor &&
          ((r.style.backgroundColor = A(t.backgroundColor, n)),
          (0, a.setModifierClass)(
            r,
            a.ATTRIBUTED_TEXT_BACKGROUND_MODIFIER_CLASS,
            !0,
          )),
        t.backgroundPadding !== void 0 &&
          (r.style.padding = x(t.backgroundPadding)),
        t.backgroundBorderRadius !== void 0 &&
          (r.style.borderRadius = C(t.backgroundBorderRadius)),
        w(r, t.textDecoration),
        T(
          r,
          t.outerOutlineColor ?? t.outlineColor,
          t.outerOutlineWidth ?? t.outlineWidth,
          n,
        ),
        t.onTap && !t.link)
      ) {
        r.style.cursor = `pointer`;
        let e = t.onTap;
        r.onclick = (t) => {
          (t.stopPropagation(), e());
        };
      }
      return (
        t.animationTransform &&
          (0, o.setTextAnimationTransform)(r, t.animationTransform),
        r
      );
    }
    function A(e, t) {
      return t
        ? t.resolveColor(e)
        : i.COLOR_PALETTE_MANAGER.resolveColor(
            i.COLOR_PALETTE_MANAGER.getActiveColorPaletteName(),
            e,
          );
    }
  }),
  pe = i((e, t) => {
    ((t.path = `web_renderer/src/utils/TextAnimationController`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.TextAnimationParticipant =
        e.TextAnimationGroupController =
        e.easeOutTextAnimationProgress =
          void 0));
    var n = $().getValdiRuntime(),
      r = de(),
      i = 64,
      a = 20,
      o = new WeakMap(),
      s = new Map();
    function c(e) {
      return 1 - (1 - Math.max(0, Math.min(e, 1))) ** 3;
    }
    e.easeOutTextAnimationProgress = c;
    var l = class {
      constructor() {
        ((this.timelineStates = new Map()), (this.flushMultiplier = a));
      }
      resetFrameState() {
        this.timelineStates.clear();
      }
      setFlushDurationThreshold(e) {
        this.flushDurationThresholdMillis =
          e === void 0 ? void 0 : Math.max(e * 1e3, 0);
      }
      setFlushMultiplier(e) {
        this.flushMultiplier = e === void 0 ? a : Math.max(e, 0);
      }
      recordExistingAnimationScheduledStartTime(e, t) {
        let n = this.timelineStateForKey(e),
          r = Math.max(n.existingAnimationStartTime ?? -1 / 0, t);
        r !== n.existingAnimationStartTime &&
          ((n.existingAnimationStartTime = r),
          (n.compressedNewAnimationStartTimesByStartDelay = void 0));
      }
      recordNewAnimationStartDelay(e, t) {
        let n = this.timelineStateForKey(e);
        ((n.minimumNewAnimationStartDelay = Math.min(
          n.minimumNewAnimationStartDelay,
          t,
        )),
          n.newAnimationStartDelays.has(t) ||
            (n.newAnimationStartDelays.add(t),
            (n.compressedNewAnimationStartTimesByStartDelay = void 0)));
      }
      startTimeForNewAnimation(e, t, n, r) {
        let i = this.timelineStateForKey(e);
        return (
          this.recordNewAnimationStartDelay(e, r),
          this.flushDurationThresholdMillis === void 0
            ? (i.newAnimationStartTime === void 0 &&
                (i.newAnimationStartTime =
                  (i.existingAnimationStartTime === void 0
                    ? t
                    : Math.max(t, i.existingAnimationStartTime + n)) -
                  i.minimumNewAnimationStartDelay),
              i.newAnimationStartTime)
            : this.compressedStartTimeForNewAnimation(i, t, n, r)
        );
      }
      compressedStartTimeForNewAnimation(e, t, n, r) {
        e.newAnimationReferenceTime === void 0 &&
          (e.newAnimationReferenceTime = t);
        let i = e.newAnimationReferenceTime,
          a =
            e.compressedNewAnimationStartTimesByStartDelay ??
            this.compressedStartTimesByStartDelay(e, i, n);
        return (
          (e.compressedNewAnimationStartTimesByStartDelay = a),
          a.get(r) ?? i
        );
      }
      compressedStartTimesByStartDelay(e, t, n) {
        let r = t,
          i = 0,
          a = !1,
          o = new Map();
        e.existingAnimationStartTime !== void 0 &&
          ((r = e.existingAnimationStartTime),
          (r = Math.max(t, r + this.effectiveDelta(n, r, t))));
        let s = Array.from(e.newAnimationStartDelays).sort((e, t) => e - t);
        for (let n = 0; n < s.length; n++) {
          let c = s[n];
          if (e.existingAnimationStartTime === void 0 && !a) r = t;
          else if (a) {
            let e = Math.max(c - i, 0);
            r = Math.max(t, r + this.effectiveDelta(e, r, t));
          }
          ((i = c), (a = !0), o.set(c, r - c));
        }
        return o;
      }
      effectiveDelta(e, t, n) {
        let r = this.flushDurationThresholdMillis;
        if (r === void 0 || e <= 0) return e;
        let i = t - n;
        return i <= r ? e : e / (1 + ((i - r) / 1e3) * this.flushMultiplier);
      }
      timelineStateForKey(e) {
        let t = this.timelineStates.get(e);
        return (
          t ||
            ((t = {
              minimumNewAnimationStartDelay: 1 / 0,
              newAnimationStartDelays: new Set(),
            }),
            this.timelineStates.set(e, t)),
          t
        );
      }
    };
    ((e.TextAnimationGroupController = class {
      constructor(e, t) {
        ((this.element = e), (this.registry = t), (this.timeline = new l()));
      }
      setFlushDurationThreshold(e) {
        this.timeline.setFlushDurationThreshold(e);
      }
      setFlushMultiplier(e) {
        this.timeline.setFlushMultiplier(e);
      }
      startFrameLoopIfNeeded() {
        this.frameRequest === void 0 &&
          (this.frameRequest = k((e) => this.runFrame(e)));
      }
      destroy() {
        this.cancelFrameLoop();
      }
      runFrame(e) {
        this.frameRequest = void 0;
        let t = this.collectOrderedParticipants();
        this.timeline.resetFrameState();
        let n = 0;
        for (let e = 0; e < t.length; e++) {
          let r = t[e];
          (r.setBasePartIndex(n),
            (n += r.textAnimationPartCount),
            r.prepareFrame(this.timeline));
        }
        let r = !1;
        for (let n = 0; n < t.length; n++)
          r = t[n].updatePreparedFrame(e, this.timeline) || r;
        r && (this.frameRequest = k((e) => this.runFrame(e)));
      }
      cancelFrameLoop() {
        this.frameRequest !== void 0 &&
          (A(this.frameRequest), (this.frameRequest = void 0));
      }
      collectOrderedParticipants() {
        let e = [],
          t = this.element.childNodes;
        for (let n = 0; n < t.length; n++)
          this.collectParticipantsInElement(t.item(n), e);
        return e;
      }
      collectParticipantsInElement(e, t) {
        let n = O(e);
        if (!n || this.registry.hasTextAnimationGroup(n)) return;
        let r = this.registry.textAnimationParticipantForElement(n);
        r && r.hasTextAnimationParts() && t.push(r);
        let i = n.childNodes;
        for (let e = 0; e < i.length; e++)
          this.collectParticipantsInElement(i.item(e), t);
      }
    }),
      (e.TextAnimationParticipant = class {
        constructor(e, t) {
          ((this.ownerElement = e),
            (this.registry = t),
            (this.animations = new Map()),
            (this.localTimeline = new l()),
            (this.hasTextAnimationPartDefinitions = !1),
            (this.basePartIndex = 0));
        }
        get textAnimationPartCount() {
          return this.hasTextAnimationPartDefinitions
            ? this.animations.size
            : 0;
        }
        setContainer(e) {
          let t = u(e),
            n = new Set();
          this.hasTextAnimationPartDefinitions = t.length > 0;
          for (let e = 0; e < t.length; e++) {
            let r = t[e],
              i = T(r.partIndex, r.transform);
            n.add(i);
            let a = this.animations.get(i);
            a
              ? ((a.element = r.element),
                (a.partIndex = r.partIndex),
                (a.timelineKey = E(r.transform)),
                (a.transform = r.transform))
              : ((a = {
                  active: !0,
                  element: r.element,
                  key: i,
                  partIndex: r.partIndex,
                  progress: 0,
                  scheduledStartTime: 0,
                  timelineKey: E(r.transform),
                  transform: r.transform,
                }),
                this.animations.set(i, a));
          }
          for (let [e, t] of this.animations)
            n.has(e) || (y(t.element), this.animations.delete(e));
        }
        hasTextAnimationParts() {
          return this.hasTextAnimationPartDefinitions;
        }
        setBasePartIndex(e) {
          this.basePartIndex = e;
        }
        startFrameLoopIfNeeded() {
          let e = this.registry.nearestTextAnimationGroup(this.ownerElement);
          if (e) {
            (this.cancelFrameLoop(),
              this.applyFrame(j()),
              e.startFrameLoopIfNeeded());
            return;
          }
          (this.cancelFrameLoop(), this.runFrame(j()));
        }
        prepareFrame(e) {
          for (let t of this.animations.values()) {
            if (t.startTime === void 0 || !t.active) {
              t.startTime === void 0 &&
                e.recordNewAnimationStartDelay(
                  t.timelineKey,
                  x(t.transform, this.basePartIndex),
                );
              continue;
            }
            e.recordExistingAnimationScheduledStartTime(
              t.timelineKey,
              t.scheduledStartTime,
            );
          }
        }
        updatePreparedFrame(e, t) {
          return (this.schedulePendingAnimations(e, t), this.applyFrame(e));
        }
        destroy() {
          this.cancelFrameLoop();
          for (let e of this.animations.values()) y(e.element);
          (this.animations.clear(),
            (this.hasTextAnimationPartDefinitions = !1));
        }
        runFrame(e) {
          this.frameRequest = void 0;
          let t = this.registry.nearestTextAnimationGroup(this.ownerElement);
          if (t) {
            t.startFrameLoopIfNeeded();
            return;
          }
          (this.localTimeline.resetFrameState(),
            this.prepareFrame(this.localTimeline),
            this.updatePreparedFrame(e, this.localTimeline) &&
              (this.frameRequest = k((e) => this.runFrame(e))));
        }
        cancelFrameLoop() {
          this.frameRequest !== void 0 &&
            (A(this.frameRequest), (this.frameRequest = void 0));
        }
        schedulePendingAnimations(e, t) {
          for (let n of this.animations.values()) {
            if (n.startTime !== void 0) continue;
            let r = S(n.transform),
              i = x(n.transform, this.basePartIndex),
              a = t.startTimeForNewAnimation(n.timelineKey, e, r, i);
            ((n.startTime = a),
              (n.scheduledStartTime = a + i),
              (n.progress = 0),
              (n.active = !0));
          }
        }
        applyFrame(e) {
          let t = !1;
          for (let n of this.animations.values()) {
            let r = b(n, e, this.basePartIndex);
            if (((n.progress = r), r >= 1)) {
              ((n.active = !1), y(n.element));
              continue;
            }
            ((n.active = !0), _(n.element, n.transform, c(r)), (t = !0));
          }
          return t;
        }
      }));
    function u(e) {
      let t = [];
      return (d(e, [], t), t);
    }
    function d(e, t, n) {
      let i = e.childNodes;
      for (let e = 0; e < i.length; e++) {
        let a = O(i.item(e));
        if (a?.tagName === `A`) {
          d(a, t, n);
          continue;
        }
        let o = D(i.item(e)),
          s = o ? (0, r.textAnimationTransformForSpan)(o) : void 0;
        o && s && !w(s) && f(o, s, t, n);
      }
    }
    function f(e, t, n, i) {
      let a = t.partPattern;
      if ((0, r.isTextAnimationAttachmentSpan)(e) || !a) {
        p(e, t, n, i);
        return;
      }
      let o = g(a);
      if (!o) return;
      let s = e.textContent ?? ``,
        c = [],
        l = 0,
        u = !1;
      for (o.lastIndex = 0; ; ) {
        let e = o.exec(s);
        if (!e) break;
        let r = e.index,
          a = r + e[0].length;
        if (a > r) {
          m(s, l, r, c);
          let e = h(s.slice(r, a));
          (p(e, t, n, i), c.push(e), (l = a), (u = !0));
        }
        o.lastIndex === r && o.lastIndex++;
      }
      u && (m(s, l, s.length, c), e.replaceChildren(...c));
    }
    function p(e, t, n, r) {
      let i = t.groupIndex,
        a = n[i] ?? 0;
      ((n[i] = a + 1),
        r.push({
          element: e,
          partIndex: r.length,
          transform: Object.assign(Object.assign({}, t), {
            partIndexInGroup: a,
          }),
        }));
    }
    function m(e, t, n, r) {
      n <= t || r.push(h(e.slice(t, n)));
    }
    function h(e) {
      let t = document.createElement(`span`);
      return ((t.textContent = e), t);
    }
    function g(e) {
      let t = s.get(e);
      if (t) return t;
      let r;
      try {
        r = new RegExp(e, `g`);
      } catch (t) {
        n.isLoggingEnabled &&
          console.error(`Invalid text animation partPattern: ${e}`, t);
        return;
      }
      return (s.size > i && s.clear(), s.set(e, r), r);
    }
    function _(e, t, n) {
      (v(e),
        (!e.style.display || e.style.display === `inline`) &&
          (e.style.display = `inline-block`),
        (e.style.transformOrigin = `center center`),
        (e.style.willChange = `opacity, transform`),
        (e.style.opacity = String(t.opacity + (1 - t.opacity) * n)));
      let r = t.translationX * (1 - n),
        i = t.translationY * (1 - n),
        a = t.scale + (1 - t.scale) * n,
        o = [];
      (r !== 0 && o.push(`translateX(${r}px)`),
        i !== 0 && o.push(`translateY(${i}px)`),
        a !== 1 && o.push(`scale(${a})`),
        (e.style.transform = o.join(` `)));
    }
    function v(e) {
      o.has(e) ||
        o.set(e, {
          display: e.style.display ?? ``,
          opacity: e.style.opacity ?? ``,
          transform: e.style.transform ?? ``,
          transformOrigin: e.style.transformOrigin ?? ``,
          willChange: e.style.willChange ?? ``,
        });
    }
    function y(e) {
      let t = o.get(e);
      t &&
        ((e.style.display = t.display),
        (e.style.opacity = t.opacity),
        (e.style.transform = t.transform),
        (e.style.transformOrigin = t.transformOrigin),
        (e.style.willChange = t.willChange),
        o.delete(e));
    }
    function b(e, t, n) {
      if (e.startTime === void 0) return 0;
      let r = t - e.startTime - x(e.transform, n),
        i = C(e.transform);
      return i === 0 ? +(r >= 0) : r <= 0 ? 0 : Math.max(0, Math.min(r / i, 1));
    }
    function x(e, t) {
      let n = e.timeOffsetBetweenParts * (t + e.partIndexInGroup);
      return Math.max(n * 1e3, 0);
    }
    function S(e) {
      return Math.max(e.timeOffsetBetweenParts * 1e3, 0);
    }
    function C(e) {
      return Math.max(e.duration * 1e3, 0);
    }
    function w(e) {
      return (
        e.translationX === 0 &&
        e.translationY === 0 &&
        e.scale === 1 &&
        e.opacity === 1
      );
    }
    function T(e, t) {
      return t.key === void 0 ? String(e) : `${t.key}:${e}`;
    }
    function E(e) {
      return e.key ?? `group:${e.groupIndex}`;
    }
    function D(e) {
      let t = O(e);
      if (t && t.tagName === `SPAN`) return t;
    }
    function O(e) {
      let t = e;
      return t && typeof t == `object` && t.style !== void 0 ? t : void 0;
    }
    function k(e) {
      let t = globalThis.requestAnimationFrame;
      return typeof t == `function` ? t(e) : setTimeout(() => e(j()), 16);
    }
    function A(e) {
      let t = globalThis.cancelAnimationFrame;
      if (typeof t == `function`) {
        t(e);
        return;
      }
      clearTimeout(e);
    }
    function j() {
      return performance.now();
    }
  }),
  me = i((e, t) => {
    ((t.path = `web_renderer/src/utils/TextAnimationRegistry`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.unregisterTextAnimationParticipant =
        e.registerTextAnimationParticipant =
        e.setTextAnimationGroupFlushMultiplier =
        e.setTextAnimationGroupFlushDurationThreshold =
        e.unregisterTextAnimationGroup =
        e.registerTextAnimationGroup =
          void 0));
    var n = pe(),
      r = `__textAnimationParticipantState`,
      i = new WeakMap(),
      a = new WeakMap(),
      o = {
        hasTextAnimationGroup(e) {
          return i.has(e);
        },
        nearestTextAnimationGroup(e) {
          let t = e.parentElement;
          for (; t; ) {
            let e = i.get(t);
            if (e) return e;
            t = t.parentElement;
          }
        },
        textAnimationParticipantForElement(e) {
          return a.get(e);
        },
      };
    function s(e) {
      let t = new n.TextAnimationGroupController(e, o);
      return (i.set(e, t), t);
    }
    e.registerTextAnimationGroup = s;
    function c(e) {
      var t;
      ((t = i.get(e)) == null || t.destroy(), i.delete(e));
    }
    e.unregisterTextAnimationGroup = c;
    function l(e, t) {
      var n;
      (n = i.get(e)) == null || n.setFlushDurationThreshold(t);
    }
    e.setTextAnimationGroupFlushDurationThreshold = l;
    function u(e, t) {
      var n;
      (n = i.get(e)) == null || n.setFlushMultiplier(t);
    }
    e.setTextAnimationGroupFlushMultiplier = u;
    function d(e, t, r) {
      let i = p(r),
        s = i.participant;
      if (
        (s ||
          ((s = new n.TextAnimationParticipant(e, o)),
          (i.participant = s),
          a.set(e, s)),
        s.setContainer(t),
        !s.hasTextAnimationParts())
      ) {
        f(r);
        return;
      }
      s.startFrameLoopIfNeeded();
    }
    e.registerTextAnimationParticipant = d;
    function f(e) {
      let t = e.getState(r),
        n = t?.participant;
      n && (n.destroy(), a.delete(n.ownerElement), (t.participant = void 0));
    }
    e.unregisterTextAnimationParticipant = f;
    function p(e) {
      let t = e.getState(r);
      return (
        t ||
        ((t = {}),
        e.setState(r, t),
        e.addCleanup(() => {
          var e;
          ((e = t?.participant) == null || e.destroy(),
            t?.participant &&
              (a.delete(t.participant.ownerElement), (t.participant = void 0)));
        }),
        t)
      );
    }
  }),
  he = i((e, t) => {
    ((t.path = `web_renderer/src/utils/textStyle`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.textShadowCssValue = void 0));
    var n = W(),
      r = C();
    function i(e, t) {
      let n = (0, r.readPreviousWhitespaceSeparatedToken)(e, t);
      if (n && (0, r.isPlainCssNumber)(n.token))
        return { value: Number(n.token), startIndex: n.startIndex };
    }
    function a(e, t) {
      let r = i(e, e.length),
        a = r ? i(e, r.startIndex) : void 0,
        o = a ? i(e, a.startIndex) : void 0,
        s = o ? i(e, o.startIndex) : void 0;
      if (!r || !a || !o || !s) return;
      let c = e.slice(0, s.startIndex).trim();
      if (c.length === 0) return;
      let l = (0, n.applyCssColorOpacity)(t.resolveColor(c), String(o.value));
      return `${a.value}px ${r.value}px ${s.value}px ${l}`;
    }
    e.textShadowCssValue = a;
  }),
  ge = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ViewPaintElements`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ViewPaintElements = e.getViewPaintCSSSelectorSuffix = void 0));
    var n = I(),
      r = J();
    function i(e) {
      return (
        e === `border` ||
        e === `border-width` ||
        e === `border-color` ||
        e === `border-style`
      );
    }
    function a(e) {
      return i(e) ? ` > .valdi-paint-foreground` : ` > .valdi-paint-background`;
    }
    ((e.getViewPaintCSSSelectorSuffix = a),
      (e.ViewPaintElements = class {
        constructor(e, t, n, r) {
          ((this.parent = e),
            (this.backgroundTemplate = t),
            (this.foregroundTemplate = n),
            (this.context = r));
        }
        setInlineStyle(e, t) {
          if (
            (i(e)
              ? (t !== `` || this.foreground) &&
                this.getForegroundElement().setInlineStyle(e, t)
              : (t !== `` || this.background) &&
                this.getBackgroundElement().setInlineStyle(e, t),
            e === `border-radius`)
          ) {
            let e = (0, r.getViewForegroundPaintElement)(this.context);
            e && (e.style.borderRadius = t);
          }
        }
        ensureAttached(e, t) {
          (i(e)
            ? this.getForegroundElement()
            : this.getBackgroundElement()
          ).ensureAttached(e, t);
        }
        getForegroundElement() {
          if (!this.foreground) {
            let e = this.foregroundTemplate.cloneNode(!1);
            ((e.style.borderRadius =
              (0, r.getViewPaintElement)(this.context)?.style.borderRadius ??
              ``),
              (0, r.setViewForegroundPaintElement)(this.context, e),
              (this.foreground = new n.ViewAttributeElement(e, this.parent)));
          }
          return this.foreground;
        }
        getBackgroundElement() {
          if (!this.background) {
            let e = this.backgroundTemplate.cloneNode(!1);
            ((0, r.setViewPaintElement)(this.context, e),
              (this.background = new n.ViewAttributeElement(e, this.parent)));
          }
          return this.background;
        }
      }));
  }),
  _e = i((e, t) => {
    ((t.path = `web_renderer/src/elements/LabelElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.LabelElementClass = e.populateTextAttributeStyleSheet = void 0));
    var n = N(),
      r = M(),
      i = L(),
      a = l(),
      o = fe(),
      s = me(),
      c = j(),
      u = C(),
      d = he(),
      f = B(),
      p = ge(),
      m = `__labelElementClassLineHeightState`,
      h = `__labelElementClassTextContentElementState`,
      g = `__labelElementClassTextDecorationModifierState`,
      _ = `__labelElementClassLineClampModifierState`,
      v = !0;
    function y(e, t, n, r, i) {
      (e.addModifierClassRule(t, n, r),
        i && e.addRule(`.${t} .${a.VALDI_CLASS_PREFIX}${n}`, r));
    }
    function b(e, t, n) {
      if (
        (y(
          e,
          t,
          f.FONT_DIRECT_MODIFIER_CLASS,
          `
      font-family: ${f.SYSTEM_FONT_FAMILY};
      font-style: normal;
      font-weight: normal;
    `,
          n,
        ),
        y(
          e,
          t,
          f.FONT_MEDIUM_MODIFIER_CLASS,
          `
      font-family: ${f.SYSTEM_FONT_FAMILY};
      font-weight: 500;
    `,
          n,
        ),
        y(
          e,
          t,
          f.FONT_SEMIBOLD_MODIFIER_CLASS,
          `
      font-family: ${f.SYSTEM_FONT_FAMILY};
      font-weight: 600;
    `,
          n,
        ),
        y(
          e,
          t,
          f.FONT_ITALIC_MODIFIER_CLASS,
          `
      font-family: ${f.SYSTEM_FONT_FAMILY};
      font-style: italic;
    `,
          n,
        ),
        y(
          e,
          t,
          f.TEXT_GRADIENT_MODIFIER_CLASS,
          `
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    `,
          !1,
        ),
        y(
          e,
          t,
          f.TEXT_DECORATION_UNDERLINE_MODIFIER_CLASS,
          `text-decoration-line: underline;`,
          n,
        ),
        y(
          e,
          t,
          f.TEXT_DECORATION_DASHED_UNDERLINE_MODIFIER_CLASS,
          `
      text-decoration-line: underline;
      text-decoration-style: dashed;
    `,
          n,
        ),
        y(
          e,
          t,
          f.TEXT_DECORATION_DOTTED_UNDERLINE_MODIFIER_CLASS,
          `
      text-decoration-line: underline;
      text-decoration-style: dotted;
    `,
          n,
        ),
        y(
          e,
          t,
          f.TEXT_DECORATION_STRIKETHROUGH_MODIFIER_CLASS,
          `text-decoration-line: line-through;`,
          n,
        ),
        y(
          e,
          t,
          f.TEXT_DECORATION_NONE_MODIFIER_CLASS,
          `text-decoration-line: none;`,
          n,
        ),
        e.addModifierClassRule(
          t,
          f.LINE_CLAMP_MODIFIER_CLASS,
          `
      display: -webkit-box;
      overflow: hidden;
      -webkit-box-orient: vertical;
    `,
        ),
        e.addModifierClassRule(
          t,
          f.LINE_CLAMP_NONE_MODIFIER_CLASS,
          `
      display: revert;
      overflow: revert;
      -webkit-box-orient: initial;
      -webkit-line-clamp: initial;
    `,
        ),
        !n)
      )
        return;
      let r = `.${t}`;
      (e.addRule(
        `${r} .${a.VALDI_CLASS_PREFIX}${f.ATTRIBUTED_TEXT_OUTLINE_MODIFIER_CLASS}`,
        `paint-order: stroke fill;`,
      ),
        e.addRule(
          `${r} .${a.VALDI_CLASS_PREFIX}${f.ATTRIBUTED_TEXT_INLINE_IMAGE_MODIFIER_CLASS}`,
          `
      display: inline-block;
      vertical-align: middle;
    `,
        ),
        e.addRule(
          `${r} .${a.VALDI_CLASS_PREFIX}${f.ATTRIBUTED_TEXT_INLINE_VIEW_MODIFIER_CLASS}`,
          `
      align-items: center;
      display: inline-flex;
    `,
        ),
        e.addRule(
          `${r} .${a.VALDI_CLASS_PREFIX}${f.ATTRIBUTED_TEXT_BACKGROUND_MODIFIER_CLASS}`,
          `
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
    `,
        ));
    }
    e.populateTextAttributeStyleSheet = b;
    function x(e) {
      if (e.startsWith(`to `)) return !0;
      let t = (0, u.readCssNumber)(e, 0);
      if (!t) return !1;
      let n = e.slice(t.nextIndex);
      return n === `deg` || n === `rad` || n === `turn`;
    }
    function S(e) {
      let t = (0, u.parseCssFunctionCall)(e, 0),
        n = t ? void 0 : (0, u.readWhitespaceSeparatedToken)(e, 0),
        r = t?.nextIndex ?? n?.nextIndex;
      if (r === void 0) return;
      let i = (0, u.skipCssWhitespace)(e, r);
      return {
        color: e.slice(0, r),
        position: i === e.length ? void 0 : e.slice(i),
      };
    }
    function w(e) {
      let t = (0, c.parseCssFunction)(e);
      if (!t || t.name !== `linear-gradient` || t.parameters.length < 2) return;
      let n = x(t.parameters[0]),
        r = [];
      for (let e = +!!n; e < t.parameters.length; e++) {
        let n = S(t.parameters[e]);
        if (!n) return;
        r.push(n);
      }
      if (!(r.length < 2))
        return { direction: n ? t.parameters[0] : void 0, stops: r };
    }
    function T(e, t) {
      return `${Number(e.toFixed(6))}${t}`;
    }
    function E(e) {
      let t = (0, u.readCssNumber)(e, 0);
      return t && t.nextIndex === e.length ? T(t.value * 100, `%`) : e;
    }
    function D(e, t) {
      let n = e.direction === void 0 ? [] : [e.direction];
      for (let r of e.stops) {
        let e = t.resolveColor(r.color);
        n.push(r.position === void 0 ? e : `${e} ${E(r.position)}`);
      }
      return (0, r.resolveValdiGradientAngles)(
        `linear-gradient(${n.join(`, `)})`,
      );
    }
    function O(e) {
      if (e === void 0) return;
      let t = (0, u.readCssNumber)(e, 0);
      if (!t) return;
      let n = e.slice(t.nextIndex);
      if (n.length === 0) return { value: t.value * 100, unit: `%` };
      if (!/\s/.test(n)) return { value: t.value, unit: n };
    }
    function k(e, t, n) {
      if (typeof e != `string` || typeof t != `string`) return;
      let r = w(n.resolveColor(e)),
        i = w(n.resolveColor(t));
      if (
        !r ||
        !i ||
        r.direction !== i.direction ||
        r.stops.length !== i.stops.length
      )
        return;
      let a = [],
        o = [];
      for (let e = 0; e < r.stops.length; e++) {
        let t = r.stops[e],
          s = i.stops[e],
          c = O(t.position),
          l = O(s.position);
        if (
          !c ||
          !l ||
          c.unit !== l.unit ||
          n.resolveColor(t.color) !== n.resolveColor(s.color)
        )
          return;
        (a.push(c), o.push(l));
      }
      return (e) => {
        let t = Math.max(0, Math.min(1, e)),
          n = r.direction === void 0 ? [] : [r.direction];
        for (let e = 0; e < r.stops.length; e++) {
          let i = a[e],
            s = o[e],
            c = i.value + (s.value - i.value) * t;
          n.push(`${r.stops[e].color} ${T(c, i.unit)}`);
        }
        return `linear-gradient(${n.join(`, `)})`;
      };
    }
    function A() {
      return {
        colorDependent: !0,
        makeAnimationInterpolator(e, t, n, r) {
          return k(t, n, r);
        },
        apply(e, t, n, i) {
          let a = i.resolveColor((0, r.parseString)(t, n)),
            o = w(a);
          ((e.style.backgroundImage = o
            ? D(o, i)
            : (0, r.resolveValdiGradientAngles)(a)),
            (0, f.setModifierClass)(e, f.TEXT_GRADIENT_MODIFIER_CLASS, !0));
        },
        reset(e) {
          ((e.style.backgroundImage = ``),
            (0, f.setModifierClass)(e, f.TEXT_GRADIENT_MODIFIER_CLASS, !1));
        },
      };
    }
    function P(e, t) {
      return t.getState(h) ?? e;
    }
    function F(e) {
      let t = e.getState(m);
      return (t || ((t = {}), e.setState(m, t)), t);
    }
    function I(e, t) {
      let n = F(t);
      n.lineHeight === void 0
        ? n.lineHeightMultiple === void 0
          ? (e.style.lineHeight = ``)
          : (e.style.lineHeight = String(n.lineHeightMultiple))
        : (e.style.lineHeight = n.lineHeight);
    }
    function R() {
      return {
        layoutDependent: !0,
        apply(e, t, n, i) {
          let a = F(i);
          ((a.lineHeight = (0, r.parseCssLength)(t, n)), I(e, i));
        },
        reset(e, t, n) {
          let r = F(n);
          ((r.lineHeight = void 0), I(e, n));
        },
      };
    }
    function z() {
      return {
        layoutDependent: !0,
        apply(e, t, n, i) {
          let a = F(i);
          ((a.lineHeightMultiple = (0, r.parseNumber)(t, n)), I(e, i));
        },
        reset(e, t, n) {
          let r = F(n);
          ((r.lineHeightMultiple = void 0), I(e, n));
        },
      };
    }
    function V(e, t, n) {
      e.style.textShadow = (0, d.textShadowCssValue)(t, n) ?? ``;
    }
    function H() {
      return {
        colorDependent: !0,
        layoutDependent: !0,
        apply(e, t, n, r) {
          let i = P(e, r);
          if ((0, o.isAttributedText)(t)) {
            let a = o.ParsedAttributedText.parse(t),
              c = r.getState(`attributedTextRenderer`);
            c ||
              ((c = new o.AttributedTextRenderer()),
              r.setState(`attributedTextRenderer`, c));
            let l = c.render(a, r);
            (i.firstChild !== l && i.replaceChildren(l),
              (0, s.registerTextAnimationParticipant)(e, l, r),
              (0, o.registerAttributedTextLayouts)(r, n, a, l));
            return;
          }
          ((0, s.unregisterTextAnimationParticipant)(r),
            r.setState(`attributedTextRenderer`, void 0),
            (0, o.unregisterAttributedTextLayouts)(r, n),
            (i.textContent = String(t)));
        },
        reset(e, t, n) {
          (n.setState(`attributedTextRenderer`, void 0),
            (0, s.unregisterTextAnimationParticipant)(n),
            (0, o.unregisterAttributedTextLayouts)(n, t),
            (P(e, n).textContent = ``));
        },
      };
    }
    function U() {
      return {
        toCSS(e, t) {
          switch ((0, r.parseString)(e, t)) {
            case `underline`:
              return `text-decoration-line: underline`;
            case `dashed-underline`:
              return `text-decoration-line: underline;
text-decoration-style: dashed`;
            case `dotted-underline`:
              return `text-decoration-line: underline;
text-decoration-style: dotted`;
            case `strikethrough`:
              return `text-decoration-line: line-through`;
            case `none`:
            case ``:
              return `text-decoration-line: none`;
            default:
              return;
          }
        },
        apply(e, t, n, r) {
          if (typeof t != `string`)
            throw Error(`Expected '${n}' to be a string`);
          let i;
          switch (t) {
            case `underline`:
              i = f.TEXT_DECORATION_UNDERLINE_MODIFIER_CLASS;
              break;
            case `dashed-underline`:
              i = f.TEXT_DECORATION_DASHED_UNDERLINE_MODIFIER_CLASS;
              break;
            case `dotted-underline`:
              i = f.TEXT_DECORATION_DOTTED_UNDERLINE_MODIFIER_CLASS;
              break;
            case `strikethrough`:
              i = f.TEXT_DECORATION_STRIKETHROUGH_MODIFIER_CLASS;
              break;
            default:
              i = f.TEXT_DECORATION_NONE_MODIFIER_CLASS;
          }
          (0, f.setExclusiveModifierClass)(e, r, g, i);
        },
        reset(e, t, n) {
          (0, f.setExclusiveModifierClass)(e, n, g, void 0);
        },
      };
    }
    function W() {
      let e = new n.AttributesBinder();
      return (
        e.bindStringAttribute(
          `textAlign`,
          (e, t) => {
            e.style.textAlign = t === `justified` ? `justify` : t;
          },
          (e) => {
            e.style.textAlign = ``;
          },
          void 0,
          (e) => `text-align: ${e === `justified` ? `justify` : e}`,
        ),
        e.attributeAppliers.textAlign
      );
    }
    function G(e) {
      let t = new n.AttributesBinder();
      return (
        t.bindAttribute(`value`, H()),
        t.bindAttribute(`font`, (0, f.setFont)()),
        t.bindAttribute(`textGradient`, A()),
        t.bindBooleanAttribute(
          `selectable`,
          (e, t) => {
            e.style.userSelect = t ? `text` : `none`;
          },
          (e) => {
            e.style.userSelect = ``;
          },
          void 0,
          (e) => `user-select: ${e ? `text` : `none`}`,
        ),
        t.bindAttribute(`textAlign`, W()),
        t.bindAttribute(`textDecoration`, U()),
        t.bindStringAttribute(
          `textShadow`,
          (e, t, n) => {
            V(e, t, n);
          },
          (e) => {
            e.style.textShadow = ``;
          },
        ),
        t.bindAttribute(`lineHeight`, R()),
        t.bindAttribute(`lineHeightMultiple`, z()),
        t.bindStringAttribute(
          `textOverflow`,
          (e, t) => {
            if (t !== `ellipsis` && t !== `clip`)
              throw Error(`Unsupported textOverflow value '${t}'`);
            e.style.textOverflow = t;
          },
          (e) => {
            e.style.textOverflow = ``;
          },
          void 0,
          (e) =>
            e === `ellipsis` || e === `clip` ? `text-overflow: ${e}` : void 0,
        ),
        t.bindNoOpAttribute(`onTextSelectionMenu`),
        t.bindNoOpAttribute(`onTextSelectionMenuAction`),
        t.bindNoOpAttribute(`allowsSystemTextServices`),
        t.bindNoOpAttribute(`textSelectionAtomicRanges`),
        t.bindNoOpAttribute(`textSelectionParticipantId`),
        t.bindNoOpAttribute(`textSelectionParticipantOrder`),
        t.bindCssLengthStyleAttribute(`letterSpacing`, `letter-spacing`, v),
        t.bindNumberAttribute(
          `numberOfLines`,
          (e, t, n) => {
            if (t <= 0) {
              (e.style.removeProperty(`-webkit-line-clamp`),
                (0, f.setExclusiveModifierClass)(
                  e,
                  n,
                  _,
                  f.LINE_CLAMP_NONE_MODIFIER_CLASS,
                ));
              return;
            }
            (e.style.setProperty(`-webkit-line-clamp`, String(t)),
              (0, f.setExclusiveModifierClass)(
                e,
                n,
                _,
                f.LINE_CLAMP_MODIFIER_CLASS,
              ));
          },
          (e, t) => {
            (e.style.removeProperty(`-webkit-line-clamp`),
              (0, f.setExclusiveModifierClass)(e, t, _, void 0));
          },
          v,
          (e) => {
            if (e <= 0) return ``;
            if (Number.isInteger(e))
              return `display: -webkit-box;\noverflow: hidden;\n-webkit-box-orient: vertical;\n-webkit-line-clamp: ${e}`;
          },
        ),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.LabelElementClass = class extends i.ElementClass {
      constructor(e) {
        (super(`label`, G(e), e.compositeAttributes),
          (this.viewElementClass = e));
      }
      populateStyleSheet(e) {
        ((0, f.populateBaseLayoutItemStyleSheet)(e, this.cssClassName),
          b(e, this.cssClassName, !0),
          e.addRule(
            `.${this.cssClassName} .valdi-attributed-link`,
            `color: inherit; text-decoration: none; cursor: pointer;`,
          ),
          e.addRule(
            `.${this.cssClassName} .valdi-attributed-link:focus-visible`,
            `outline: 2px solid currentColor; outline-offset: 2px;`,
          ),
          e.addClassRule(
            this.cssClassName,
            `
        color: black;
        display: inline;
        font-family: ${f.SYSTEM_FONT_FAMILY};
        user-select: none;
        white-space: pre-wrap;
        overflow-wrap: break-word;
      `,
          ),
          e.addRule(
            `.${this.cssClassName} > .valdi-label-content`,
            `
        display: contents;
      `,
          ),
          this.viewElementClass.populatePaintStyleSheet(e, this.cssClassName));
      }
      createViewAttributeElement(e, t) {
        return (
          this.getOrCreateTextContentElement(e, t),
          this.viewElementClass.createViewAttributeElement(e, t)
        );
      }
      getViewAttributeCSSSelectorSuffix(e) {
        return (0, p.getViewPaintCSSSelectorSuffix)(e);
      }
      makeLayoutAnimationSizeApplier(e, t, n, r) {
        return this.viewElementClass.makeLayoutAnimationSizeApplier(e, t, n, r);
      }
      onCreateElement() {
        return (0, f.createBaseLayoutItemElement)(`span`);
      }
      getOrCreateTextContentElement(e, t) {
        let n = t.getState(h);
        if (n) return n;
        let r = this.getTextContentElementTemplate().cloneNode(!1),
          i = e.childNodes.length === 0 ? e.textContent : void 0;
        for (; e.childNodes.length !== 0; ) {
          let t = e.childNodes.item(0);
          (e.removeChild(t), r.appendChild(t));
        }
        return (
          i !== void 0 && ((r.textContent = i), (e.textContent = ``)),
          e.appendChild(r),
          t.setState(h, r),
          r
        );
      }
      getTextContentElementTemplate() {
        if (!this.textContentElementTemplate) {
          let e = document.createElement(`span`);
          (e.classList.add(`valdi-label-content`),
            (this.textContentElementTemplate = e));
        }
        return this.textContentElementTemplate;
      }
    };
  }),
  ve = i((e, t) => {
    ((t.path = `web_renderer/src/elements/AccessibilityAttributes`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.bindAccessibilityAttributes =
        e.updateAccessibilityFocus =
        e.isAccessibilityDisabled =
          void 0));
    var n = `__accessibilityState`,
      r = {
        button: `button`,
        "image-button": `button`,
        "keyboard-key": `button`,
        image: `img`,
        header: `heading`,
        link: `link`,
        checkbox: `checkbox`,
        radio: `radio`,
        radiogroup: `radiogroup`,
      },
      i = new Set([
        `button`,
        `link`,
        `checkbox`,
        `radio`,
        `switch`,
        `menuitem`,
        `menuitemcheckbox`,
        `menuitemradio`,
        `option`,
      ]);
    function a(e, t) {
      let r = t.getState(n);
      if (r) return r;
      let i = {
        originalRole: e.getAttribute(`role`),
        originalHeadingLevel: e.getAttribute(`aria-level`),
        originalTabIndex: e.getAttribute(`tabindex`),
        keyboardListenersInstalled: !1,
        managesTabIndex: !1,
        spacePressed: !1,
      };
      return (t.setState(n, i), i);
    }
    function o(e, t, n) {
      n == null ? e.removeAttribute(t) : e.setAttribute(t, String(n));
    }
    function s(e) {
      return (
        e.tagName === `BUTTON` ||
        e.tagName === `INPUT` ||
        e.tagName === `SELECT` ||
        e.tagName === `TEXTAREA` ||
        (e.tagName === `A` && e.getAttribute(`href`) !== null) ||
        e.isContentEditable
      );
    }
    function c(e) {
      return (
        e.getResolvedAttribute(`accessibilityStateDisabled`) === !0 ||
        e.getResolvedAttribute(`onTapDisabled`) === !0
      );
    }
    e.isAccessibilityDisabled = c;
    function l(e, t) {
      return (
        i.has(e.getAttribute(`role`) ?? ``) &&
        !s(e) &&
        (typeof t.getResolvedAttribute(`onTap`) == `function` ||
          typeof t.getResolvedAttribute(`onAccessibilityTap`) == `function` ||
          typeof t.getResolvedAttribute(`onAccessibilityActivate`) ==
            `function`)
      );
    }
    function u(e, t) {
      let r = l(e, t),
        i = t.getState(n);
      if (!r && !i?.managesTabIndex) return;
      let s = i ?? a(e, t);
      if (!r) {
        (o(e, `tabindex`, s.originalTabIndex),
          (s.managesTabIndex = !1),
          (s.spacePressed = !1));
        return;
      }
      if (
        (e.setAttribute(`tabindex`, c(t) ? `-1` : (s.originalTabIndex ?? `0`)),
        c(t) && (s.spacePressed = !1),
        (s.managesTabIndex = !0),
        s.keyboardListenersInstalled)
      )
        return;
      s.keyboardListenersInstalled = !0;
      let u = (n) => {
          if (
            n.target !== e ||
            n.defaultPrevented ||
            n.altKey ||
            n.ctrlKey ||
            n.metaKey ||
            !l(e, t) ||
            c(t)
          )
            return;
          let r = e.getAttribute(`role`);
          n.key === `Enter` &&
          r !== `checkbox` &&
          r !== `radio` &&
          r !== `switch`
            ? (n.preventDefault(), n.repeat || e.click())
            : n.key === ` ` &&
              r !== `link` &&
              (n.preventDefault(), (s.spacePressed = !0));
        },
        d = (n) => {
          if (n.key !== ` `) return;
          let r = s.spacePressed;
          ((s.spacePressed = !1),
            r &&
              n.target === e &&
              !n.defaultPrevented &&
              l(e, t) &&
              !c(t) &&
              (n.preventDefault(), e.click()));
        },
        f = () => {
          s.spacePressed = !1;
        };
      (e.addEventListener(`keydown`, u),
        e.addEventListener(`keyup`, d),
        e.addEventListener(`blur`, f),
        t.addCleanup(() => {
          (e.removeEventListener(`keydown`, u),
            e.removeEventListener(`keyup`, d),
            e.removeEventListener(`blur`, f));
        }));
    }
    e.updateAccessibilityFocus = u;
    function d(e, t) {
      let n = e.getAttribute(`role`),
        r = t.getResolvedAttribute(`accessibilityStateSelected`),
        i = t.getResolvedAttribute(`accessibilityStateChecked`),
        a =
          n === `radio` ||
          n === `checkbox` ||
          n === `switch` ||
          n === `menuitemradio` ||
          n === `menuitemcheckbox`;
      (o(e, `aria-checked`, i ?? (a ? r : void 0)),
        o(e, `aria-selected`, a ? void 0 : r));
    }
    function f(e, t, i) {
      let s = t.getResolvedAttribute(`accessibilityCategory`),
        c = s === `input` ? i : typeof s == `string` ? r[s] : void 0,
        l = t.getState(n);
      if (typeof c != `string` && !l) return;
      let f = l ?? a(e, t),
        p = typeof c == `string` ? c : f.originalRole;
      (o(e, `role`, p),
        o(
          e,
          `aria-level`,
          p === `heading`
            ? (f.originalHeadingLevel ?? `2`)
            : f.originalHeadingLevel,
        ),
        i === `textbox` && o(e, `aria-multiline`, p === `textbox` || void 0),
        (f.spacePressed = !1),
        d(e, t),
        u(e, t));
    }
    function p(e, t) {
      (e.bindStringAttribute(
        `accessibilityCategory`,
        (e, n, r) => f(e, r, t),
        (e, n) => f(e, n, t),
      ),
        e.bindAttribute(`accessibilityStateSelected`, {
          apply: (e, t, n, r) => d(e, r),
          reset: (e, t, n) => d(e, n),
        }),
        e.bindAttribute(`accessibilityStateChecked`, {
          apply: (e, t, n, r) => d(e, r),
          reset: (e, t, n) => d(e, n),
        }),
        e.bindBooleanAttribute(
          `accessibilityStateDisabled`,
          (e, t, n) => {
            (e.setAttribute(`aria-disabled`, String(t)), u(e, n));
          },
          (e, t) => {
            (e.removeAttribute(`aria-disabled`), u(e, t));
          },
        ));
    }
    e.bindAccessibilityAttributes = p;
  }),
  ye = i((e, t) => {
    ((t.path = `web_renderer/src/elements/LayoutElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.LayoutElementClass = void 0));
    var n = N(),
      r = M(),
      i = L(),
      a = C(),
      o = B(),
      s = J(),
      c = ve(),
      l = 0,
      u = 1,
      d = 2;
    function f(e) {
      return e === `no-wrap` ? `nowrap` : e;
    }
    function p(e) {
      return e === `scroll` ? `visible` : e;
    }
    var m = `__viewElementClassLazySizeState`,
      h = `__viewElementClassGridCompatState`;
    function g(e) {
      let t = e.getState(m);
      if (t) return t;
      let n = {};
      return (e.setState(m, n), n);
    }
    function _(e) {
      let t = e.getState(h);
      if (t) return t;
      let n = { updateScheduled: !1 };
      return (e.setState(h, n), n);
    }
    function v(e, t) {
      return e.startsWith(`px`, t) || e.startsWith(`pt`, t) ? t + 2 : t;
    }
    function y(e, t) {
      let n = (0, a.readCssNumber)(e, t);
      if (n) return { value: n.value, nextIndex: v(e, n.nextIndex) };
    }
    function b(e, t) {
      let n = (0, a.parseCssFunctionCall)(e, t);
      if (!n || n.name !== `minmax` || n.parameters.length !== 2) return;
      let r = y(n.parameters[0], (0, a.skipCssWhitespace)(n.parameters[0], 0));
      if (
        r &&
        (0, a.skipCssWhitespace)(n.parameters[0], r.nextIndex) ===
          n.parameters[0].length &&
        n.parameters[1].trim() === `1fr`
      )
        return { minTrack: r.value, nextIndex: n.nextIndex };
    }
    function x(e) {
      let t = (0, a.parseCssFunctionCall)(e, 0);
      if (
        !t ||
        t.name !== `repeat` ||
        t.parameters.length !== 2 ||
        t.parameters[0].trim() !== `2` ||
        (0, a.skipCssWhitespace)(e, t.nextIndex) !== e.length
      )
        return;
      let n = t.parameters[1],
        r = b(n, 0);
      if (!r) return;
      let i = (0, a.skipCssWhitespace)(n, r.nextIndex);
      if (i === r.nextIndex) return;
      let o = y(n, i);
      if (o && (0, a.skipCssWhitespace)(n, o.nextIndex) === n.length)
        return { minTrack: r.minTrack, fixedTrack: o.value };
    }
    function S(e, t, n, r) {
      let i = Array.isArray(t)
          ? Number(t[0])
          : typeof t == `object` && t && `width` in t
            ? Number(t.width)
            : NaN,
        a = Array.isArray(t)
          ? Number(t[1])
          : typeof t == `object` && t && `height` in t
            ? Number(t.height)
            : NaN,
        o = !1;
      if (n !== u && Number.isFinite(i) && i >= 0) {
        let t = `${i}px`;
        e.style.width !== t && ((e.style.width = t), (o = !0));
      }
      if (r !== u && Number.isFinite(a) && a >= 0) {
        let t = `${a}px`;
        e.style.height !== t && ((e.style.height = t), (o = !0));
      }
      return o;
    }
    function w(e, t) {
      let n = e.children?.item(t) ?? e.childNodes.item(t);
      return n && typeof n == `object` && `style` in n ? n : void 0;
    }
    function T(e) {
      for (let t = 0; ; t++) {
        let n = w(e, t);
        if (!n) return !1;
        if (
          n.style.gridColumnStart === `3` &&
          (n.style.gridColumnEnd === `5` || n.style.gridColumnEnd === `span 2`)
        )
          return !0;
      }
    }
    function E(e, t) {
      let n = t.gridTemplateColumnsSource,
        r = t.gridTemplateColumnsCss;
      if (!n || !r || !T(e)) return r;
      let i = x(n);
      if (!i) return r;
      let { minTrack: a, fixedTrack: o } = i;
      return `${a + o / 2}px ${o}px minmax(0, 1fr) ${o}px`;
    }
    function D(e, t) {
      let n = E(e, t);
      n !== void 0 &&
        e.style.gridTemplateColumns !== n &&
        (e.style.gridTemplateColumns = n);
    }
    function O(e, t) {
      t.updateScheduled ||
        ((t.updateScheduled = !0),
        Promise.resolve().then(() => {
          ((t.updateScheduled = !1), D(e, t));
        }));
    }
    function k() {
      return {
        layoutDependent: !0,
        apply(e, t, n, i) {
          let a = _(i);
          ((a.gridTemplateColumnsSource = (0, r.parseCssTrackList)(t, n)),
            (a.gridTemplateColumnsCss = a.gridTemplateColumnsSource),
            (e.style.gridTemplateColumns = a.gridTemplateColumnsCss),
            O(e, a));
        },
        reset(e, t, n) {
          let r = _(n);
          ((r.gridTemplateColumnsSource = void 0),
            (r.gridTemplateColumnsCss = void 0),
            (e.style.gridTemplateColumns = ``));
        },
      };
    }
    var A = class {
      constructor(e, t) {
        ((this.callback = e),
          (this.requestLayoutPass = t),
          (this.width = 0),
          (this.widthMode = l),
          (this.height = 0),
          (this.heightMode = l));
      }
      onMeasure(e) {
        let t = e.getBoundingClientRect(),
          n =
            t.width <= 0 || t.height <= 0
              ? e.parentElement?.getBoundingClientRect()
              : void 0,
          r = n?.width ?? 0,
          i = n?.height ?? 0;
        ((this.width = t.width > 0 ? t.width : r),
          (this.widthMode = t.width > 0 || r > 0 ? u : l),
          (this.height = t.height > 0 ? t.height : i),
          (this.heightMode = t.height > 0 ? u : i > 0 ? d : l));
      }
      onCommit(e) {
        S(
          e,
          this.callback(
            this.width,
            this.widthMode,
            this.height,
            this.heightMode,
          ),
          this.widthMode,
          this.heightMode,
        ) && this.requestLayoutPass();
      }
    };
    function j(e, t, n, r) {
      let i = g(t),
        a = `${r}px`;
      n === `width`
        ? ((e.style.containIntrinsicWidth = a), (i.estimatedWidthStyle = a))
        : ((e.style.containIntrinsicHeight = a),
          e.style.height ||
            ((e.style.height = a), (i.estimatedHeightStyle = a)));
    }
    function P(e, t, n) {
      let r = g(t);
      n === `width`
        ? ((e.style.containIntrinsicWidth = ``),
          r.estimatedWidthStyle !== void 0 &&
            e.style.width === r.estimatedWidthStyle &&
            (e.style.width = ``),
          (r.estimatedWidthStyle = void 0))
        : ((e.style.containIntrinsicHeight = ``),
          r.estimatedHeightStyle !== void 0 &&
            e.style.height === r.estimatedHeightStyle &&
            (e.style.height = ``),
          (r.estimatedHeightStyle = void 0));
    }
    var F = {},
      I = !0;
    function R() {
      let e = new n.AttributesBinder();
      return (
        e.bindNoOpAttribute(`allowReuse`),
        z(e, `onViewCreate`, (e, t) => {
          e.emitCurrentViewCreate(t);
        }),
        z(e, `onViewDestroy`, void 0),
        z(e, `onViewChange`, (e) => {
          e.emitCurrentViewChange();
        }),
        e.bindCssLengthStyleAttribute(`width`, `width`, I),
        e.bindCssLengthStyleAttribute(`height`, `height`, I),
        e.bindCssLengthStyleAttribute(`minWidth`, `min-width`, I),
        e.bindCssLengthStyleAttribute(`minHeight`, `min-height`, I),
        e.bindCssLengthStyleAttribute(`maxWidth`, `max-width`, I),
        e.bindCssLengthStyleAttribute(`maxHeight`, `max-height`, I),
        e.bindCssLengthStyleAttribute(`top`, `top`, I),
        e.bindCssLengthStyleAttribute(`right`, `right`, I),
        e.bindCssLengthStyleAttribute(`bottom`, `bottom`, I),
        e.bindCssLengthStyleAttribute(`left`, `left`, I),
        e.bindCssLengthStyleAttribute(`margin`, `margin`, I),
        e.bindCssLengthStyleAttribute(`marginTop`, `margin-top`, I),
        e.bindCssLengthStyleAttribute(`marginRight`, `margin-right`, I),
        e.bindCssLengthStyleAttribute(`marginBottom`, `margin-bottom`, I),
        e.bindCssLengthStyleAttribute(`marginLeft`, `margin-left`, I),
        e.bindCssLengthStyleAttribute(`padding`, `padding`, I),
        e.bindCssLengthStyleAttribute(`paddingTop`, `padding-top`, I),
        e.bindCssLengthStyleAttribute(`paddingRight`, `padding-right`, I),
        e.bindCssLengthStyleAttribute(`paddingBottom`, `padding-bottom`, I),
        e.bindCssLengthStyleAttribute(`paddingLeft`, `padding-left`, I),
        e.bindCssLengthStyleAttribute(`gap`, `gap`, I),
        e.bindCssLengthStyleAttribute(`rowGap`, `row-gap`, I),
        e.bindCssLengthStyleAttribute(`columnGap`, `column-gap`, I),
        e.bindCssLengthStyleAttribute(`flexBasis`, `flex-basis`, I),
        e.bindAttribute(`gridTemplateColumns`, k()),
        e.bindCssTrackListStyleAttribute(
          `gridTemplateRows`,
          `grid-template-rows`,
          I,
        ),
        e.bindCssTrackListStyleAttribute(
          `gridAutoColumns`,
          `grid-auto-columns`,
          I,
        ),
        e.bindCssTrackListStyleAttribute(`gridAutoRows`, `grid-auto-rows`, I),
        e.bindStyleValueAttribute(`gridColumnStart`, `grid-column-start`, I),
        e.bindStyleValueAttribute(`gridColumnEnd`, `grid-column-end`, I),
        e.bindStyleValueAttribute(`gridRowStart`, `grid-row-start`, I),
        e.bindStyleValueAttribute(`gridRowEnd`, `grid-row-end`, I),
        e.bindNumberAttribute(
          `aspectRatio`,
          (e, t) => {
            e.style.aspectRatio = String(t);
          },
          (e) => {
            e.style.aspectRatio = ``;
          },
          I,
          (e) => `aspect-ratio: ${e}`,
        ),
        e.bindEnumAttribute(
          `position`,
          [`relative`, `absolute`],
          (e, t) => {
            e.style.position = t;
          },
          (e) => {
            e.style.position = ``;
          },
          I,
          (e) => `position: ${e}`,
        ),
        e.bindEnumAttribute(
          `display`,
          [`flex`, `grid`, `none`],
          (e, t) => {
            e.style.display = t;
          },
          (e) => {
            e.style.display = ``;
          },
          I,
          (e) => `display: ${e}`,
        ),
        e.bindStyleValueAttribute(`flexDirection`, `flex-direction`, I),
        e.bindStringAttribute(
          `flexWrap`,
          (e, t) => {
            e.style.flexWrap = f(t);
          },
          (e) => {
            e.style.flexWrap = ``;
          },
          I,
          (e) => `flex-wrap: ${f(e)}`,
        ),
        e.bindNumberAttribute(
          `flexGrow`,
          (e, t) => {
            e.style.flexGrow = String(t);
          },
          (e) => {
            e.style.flexGrow = ``;
          },
          I,
          (e) => `flex-grow: ${e}`,
        ),
        e.bindNumberAttribute(
          `flexShrink`,
          (e, t) => {
            e.style.flexShrink = String(t);
          },
          (e) => {
            e.style.flexShrink = ``;
          },
          I,
          (e) => `flex-shrink: ${e}`,
        ),
        e.bindStyleValueAttribute(`justifyContent`, `justify-content`, I),
        e.bindStyleValueAttribute(`justifyItems`, `justify-items`, I),
        e.bindStyleValueAttribute(`justifySelf`, `justify-self`, I),
        e.bindStyleValueAttribute(`alignContent`, `align-content`, I),
        e.bindStyleValueAttribute(`alignItems`, `align-items`, I),
        e.bindStyleValueAttribute(`alignSelf`, `align-self`, I),
        e.bindStringAttribute(
          `direction`,
          (e, t) => {
            ((e.style.direction = ``),
              t === `inherit`
                ? e.removeAttribute(`dir`)
                : e.setAttribute(`dir`, t));
          },
          (e) => {
            (e.removeAttribute(`dir`), (e.style.direction = ``));
          },
          I,
        ),
        e.bindStringAttribute(
          `overflow`,
          (e, t, n) => {
            let r = (0, s.getViewPresentationState)(n);
            ((r.overflow = p(t)), (0, s.applyViewOverflow)(e, r));
          },
          (e, t) => {
            let n = (0, s.getViewPresentationState)(t);
            ((n.overflow = void 0), (0, s.applyViewOverflow)(e, n));
          },
          I,
        ),
        e.bindStringAttribute(
          `colorPaletteName`,
          (e, t, n) => {
            n.setColorPalette(t);
          },
          (e, t) => {
            t.setColorPalette(void 0);
          },
        ),
        e.bindNumberAttribute(
          `zIndex`,
          (e, t) => {
            e.style.zIndex = String(t);
          },
          (e) => {
            e.style.zIndex = ``;
          },
          void 0,
          (e) => `z-index: ${e}`,
        ),
        e.bindDirectAttribute(`id`, `id`),
        e.bindDirectAttribute(`key`, `data-key`),
        e.bindDirectAttribute(`accessibilityId`, `id`),
        e.bindStringAttribute(
          `class`,
          () => {},
          () => {},
        ),
        e.bindStringAttribute(
          `$class`,
          () => {},
          () => {},
        ),
        e.bindDirectAttribute(`accessibilityLabel`, `aria-label`),
        (0, c.bindAccessibilityAttributes)(e, void 0),
        e.bindDirectAttribute(`accessibilityHint`, `title`),
        e.bindDirectAttribute(`accessibilityValue`, `aria-valuetext`),
        e.bindAriaBooleanAttribute(
          `accessibilityStateExpanded`,
          `aria-expanded`,
        ),
        e.bindAttribute(`accessibilityStateLiveRegion`, {
          apply(e, t) {
            e.setAttribute(`aria-live`, t ? `polite` : `off`);
          },
          reset(e) {
            e.removeAttribute(`aria-live`);
          },
        }),
        e.bindAriaBooleanAttribute(`accessibilityHidden`, `aria-hidden`),
        e.bindAriaBooleanAttribute(
          `accessibilityElementsHidden`,
          `aria-hidden`,
        ),
        e.bindAriaBooleanAttribute(`accessibilityViewIsModal`, `aria-modal`),
        e.bindNoOpAttribute(`accessibilityIgnoresInvertColors`),
        e.bindNoOpAttribute(`accessibilityTraits`),
        e.bindNoOpAttribute(`accessibilityNavigation`),
        e.bindNoOpAttribute(`accessibilityPriority`),
        e.bindNoOpAttribute(`onAccessibilityMagicTap`),
        e.bindNoOpAttribute(`onAccessibilityIncrement`),
        e.bindNoOpAttribute(`onAccessibilityDecrement`),
        e.bindFunctionAttribute(
          `onAccessibilityTap`,
          (e, t, n) => {
            ((0, o.replaceEventListener)(
              e,
              n,
              `view:onAccessibilityTap`,
              `click`,
              (e) => {
                (0, c.isAccessibilityDisabled)(n) || t(e);
              },
            ),
              (0, c.updateAccessibilityFocus)(e, n));
          },
          (e, t) => {
            ((0, o.replaceEventListener)(
              e,
              t,
              `view:onAccessibilityTap`,
              `click`,
              void 0,
            ),
              (0, c.updateAccessibilityFocus)(e, t));
          },
        ),
        e.bindFunctionAttribute(
          `onAccessibilityActivate`,
          (e, t, n) => {
            ((0, o.replaceEventListener)(
              e,
              n,
              `view:onAccessibilityActivate`,
              `click`,
              (e) => {
                (0, c.isAccessibilityDisabled)(n) || t(e);
              },
            ),
              (0, c.updateAccessibilityFocus)(e, n));
          },
          (e, t) => {
            ((0, o.replaceEventListener)(
              e,
              t,
              `view:onAccessibilityActivate`,
              `click`,
              void 0,
            ),
              (0, c.updateAccessibilityFocus)(e, t));
          },
        ),
        e.bindFunctionAttribute(
          `onAccessibilityEscape`,
          (e, t, n) => {
            (0, o.replaceEventListener)(
              e,
              n,
              `view:onAccessibilityEscape`,
              `keydown`,
              (e) => {
                e.key === `Escape` && t(e);
              },
            );
          },
          (e, t) => {
            (0, o.replaceEventListener)(
              e,
              t,
              `view:onAccessibilityEscape`,
              `keydown`,
              void 0,
            );
          },
        ),
        e.bindFunctionAttribute(
          `onLayout`,
          (e, t, n) => {
            n.setOnLayoutCallback(t);
          },
          (e, t) => {
            t.setOnLayoutCallback(void 0);
          },
        ),
        e.bindNoOpAttribute(`onVisibilityChanged`),
        e.bindNoOpAttribute(`onViewportChanged`),
        e.bindFunctionAttribute(
          `onLayoutComplete`,
          (e, t) => {
            requestAnimationFrame(() => t());
          },
          () => {},
        ),
        e.bindBooleanAttribute(
          `lazyLayout`,
          (e) => {
            e.style.removeProperty(`content-visibility`);
          },
          (e) => {
            e.style.removeProperty(`content-visibility`);
          },
          I,
        ),
        e.bindBooleanAttribute(
          `lazy`,
          (e) => {
            e.style.removeProperty(`content-visibility`);
          },
          (e) => {
            e.style.removeProperty(`content-visibility`);
          },
          I,
        ),
        e.bindFunctionAttribute(
          `onMeasure`,
          (e, t, n, r) => {
            n.setLayoutObserver(
              r,
              new A(t, () => {
                n.requestLayoutPass();
              }),
            );
          },
          (e, t, n) => {
            t.setLayoutObserver(n, void 0);
          },
          I,
        ),
        e.bindNumberAttribute(
          `estimatedWidth`,
          (e, t, n) => {
            j(e, n, `width`, t);
          },
          (e, t) => {
            P(e, t, `width`);
          },
          I,
        ),
        e.bindNumberAttribute(
          `estimatedHeight`,
          (e, t, n) => {
            j(e, n, `height`, t);
          },
          (e, t) => {
            P(e, t, `height`);
          },
          I,
        ),
        e.bindBooleanAttribute(
          `limitToViewport`,
          (e, t, n) => {
            let r = (0, s.getViewPresentationState)(n);
            ((r.limitToViewportOverflow = t ? `hidden` : `visible`),
              (0, s.applyViewOverflow)(e, r));
          },
          (e, t) => {
            let n = (0, s.getViewPresentationState)(t);
            ((n.limitToViewportOverflow = void 0),
              (0, s.applyViewOverflow)(e, n));
          },
        ),
        e.bindBooleanAttribute(
          `animationsEnabled`,
          (e, t, n) => {
            n.setAnimationsEnabled(t);
          },
          (e, t) => {
            t.setAnimationsEnabled(!0);
          },
        ),
        e.bindNoOpAttribute(`ignoreParentViewport`),
        e.bindStyleValueAttribute(`flex`, `flex`, I),
        e.attributeAppliers
      );
    }
    function z(e, t, n) {
      e.bindFunctionAttribute(
        t,
        (e, t, r) => {
          n?.(r, t);
        },
        () => {},
      );
    }
    e.LayoutElementClass = class extends i.ElementClass {
      constructor(e, t, n) {
        super(
          e,
          Object.assign(Object.assign({}, R()), t),
          Object.assign(Object.assign({}, F), n),
        );
      }
      populateStyleSheet(e) {
        ((0, o.populateBaseElementStyleSheet)(e, this.cssClassName),
          e.addClassRule(
            this.cssClassName,
            `
        overflow: visible;
        z-index: 0;
      `,
          ));
      }
      onCreateElement() {
        return (0, o.createBaseElement)(`div`);
      }
    };
  }),
  be = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ScrollElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ScrollElementClass = void 0));
    var n = N(),
      r = M(),
      i = L(),
      a = B(),
      o = J(),
      s = `__scrollElementClassState`,
      c = 4,
      l = `scroll-horizontal`,
      u = `scroll-paging`,
      d = `hide-horizontal-scrollbar`,
      f = `hide-vertical-scrollbar`;
    function p(e) {
      let t = e.getState(s);
      if (t) return t;
      let n = {
        contentOffsetAnimated: !1,
        fadingEdgeLength: 0,
        fadingEdgeStartEnabled: !0,
        fadingEdgeEndEnabled: !0,
        showsHorizontalScrollIndicator: !1,
        showsVerticalScrollIndicator: !1,
        horizontal: !1,
      };
      return (e.setState(s, n), n);
    }
    function m(e, t) {
      if (t.fadingEdgeLength <= 0) return ``;
      let n = `${t.fadingEdgeLength}px`,
        r = t.horizontal,
        i = r ? e.scrollLeft : e.scrollTop,
        a = r ? e.scrollWidth : e.scrollHeight,
        o = r ? e.clientWidth : e.clientHeight,
        s = Math.max(0, a - o),
        c = t.fadingEdgeStartEnabled && i > 0,
        l = t.fadingEdgeEndEnabled && (s === 0 || i < s - 0.5),
        u = r ? `to right` : `to bottom`,
        d;
      if (c && l)
        d = `transparent, black ${n}, black calc(100% - ${n}), transparent`;
      else if (c) d = `transparent, black ${n}, black`;
      else if (l) d = `black, black calc(100% - ${n}), transparent`;
      else return ``;
      return `linear-gradient(${u}, ${d})`;
    }
    function h(e, t) {
      let n = m(e, p(t));
      ((e.style.maskImage = n), (e.style.webkitMaskImage = n));
    }
    var g = class {
      constructor(e, t) {
        ((this.element = e), (this.state = t), (this.mask = ``));
      }
      onSizeChanged(e, t) {
        this.mask = m(this.element, this.state);
      }
      onCommit(e) {
        ((e.style.maskImage = this.mask),
          (e.style.webkitMaskImage = this.mask));
      }
    };
    function _(e, t) {
      if (p(t).fadingEdgeLength <= 0) {
        (0, a.replaceEventListener)(
          e,
          t,
          `scroll:fadingEdge`,
          `scroll`,
          void 0,
        );
        return;
      }
      (0, a.replaceEventListener)(e, t, `scroll:fadingEdge`, `scroll`, () =>
        h(e, t),
      );
    }
    function v(e, t, n, r, i, o, s) {
      (0, a.setModifierClass)(e, l, n);
      let c = p(t);
      ((c.horizontal = n),
        (c.fadingEdgeLength = r),
        (c.fadingEdgeStartEnabled = i),
        (c.fadingEdgeEndEnabled = o),
        _(e, t),
        r > 0
          ? t.setLayoutObserver(s, new g(e, c))
          : (t.setLayoutObserver(s, void 0),
            (e.style.maskImage = ``),
            (e.style.webkitMaskImage = ``)));
    }
    var y = {
        name: `scrollFadingEdge`,
        parts: [
          {
            name: `horizontal`,
            optional: !0,
            layoutDependent: !0,
            parse: (e, t, n) => (0, r.parseBoolean)(t, n),
          },
          {
            name: `fadingEdgeLength`,
            optional: !0,
            parse: (e, t, n) => (0, r.parseNumber)(t, n),
          },
          {
            name: `fadingEdgeStart`,
            optional: !0,
            parse: (e, t, n) => (0, r.parseBoolean)(t, n),
          },
          {
            name: `fadingEdgeEnd`,
            optional: !0,
            parse: (e, t, n) => (0, r.parseBoolean)(t, n),
          },
        ],
        apply(e, t, n, r) {
          v(e, r, t[0] ?? !1, t[1] ?? 0, t[2] ?? !0, t[3] ?? !0, n);
        },
        reset(e, t, n) {
          v(e, n, !1, 0, !0, !0, t);
        },
      },
      b = class {
        constructor(e) {
          ((this.callback = e),
            (this.pendingWidth = 0),
            (this.pendingHeight = 0),
            (this.commit = () => {
              ((this.lastWidth = this.pendingWidth),
                (this.lastHeight = this.pendingHeight),
                this.callback({
                  width: this.pendingWidth,
                  height: this.pendingHeight,
                }));
            }));
        }
        onLayoutRead(e) {
          let t = e.scrollWidth,
            n = e.scrollHeight;
          if (this.lastWidth === t && this.lastHeight === n) {
            this.onCommit = void 0;
            return;
          }
          ((this.pendingWidth = t),
            (this.pendingHeight = n),
            (this.onCommit = this.commit));
        }
      };
    function x(e, t) {
      return t === `x` ? e.pendingContentOffsetX : e.pendingContentOffsetY;
    }
    function S(e, t, n) {
      t === `x` ? (e.pendingContentOffsetX = n) : (e.pendingContentOffsetY = n);
    }
    function C(e, t, n, r) {
      t === `x`
        ? r
          ? e.scrollTo({ left: n, behavior: `smooth` })
          : (e.scrollLeft = n)
        : r
          ? e.scrollTo({ top: n, behavior: `smooth` })
          : (e.scrollTop = n);
    }
    function w(e, t, n, r, i) {
      let a = p(t),
        o = { animated: i, value: r };
      (S(a, n, o),
        i || C(e, n, r, !1),
        t.enqueuePostLayoutCallback(() => {
          x(a, n) === o && C(e, n, o.value, o.animated);
        }));
    }
    function T(e, t, n) {
      (S(p(t), n, void 0), n === `x` ? (e.scrollLeft = 0) : (e.scrollTop = 0));
    }
    function E(e, t) {
      let n = p(t),
        r = !n.showsHorizontalScrollIndicator,
        i = !n.showsVerticalScrollIndicator;
      ((0, a.setModifierClass)(e, d, r), (0, a.setModifierClass)(e, f, i));
    }
    function D(e, t) {
      let n = t;
      for (; n !== null && n !== e; ) {
        if (n.style?.userSelect === `none`) return !0;
        n = n.parentElement;
      }
      return !1;
    }
    function O(e, t) {
      let n,
        r = 0,
        i = 0,
        o = 0,
        s = !1,
        l = (t) => {
          if (((s = !1), t.button !== 0 || !D(e, t.target))) {
            n = void 0;
            return;
          }
          ((n = t.clientX),
            (r = t.clientY),
            (i = e.scrollLeft),
            (o = e.scrollTop));
        },
        u = (t) => {
          if (n === void 0 || t.buttons !== 1) return;
          let a = t.clientX - n,
            l = t.clientY - r;
          if (Math.abs(a) < c && Math.abs(l) < c) return;
          let u = Math.max(0, e.scrollWidth - e.clientWidth),
            d = Math.max(0, e.scrollHeight - e.clientHeight);
          (u !== 0 || d !== 0) &&
            ((e.scrollLeft = Math.max(0, Math.min(u, i - a))),
            (e.scrollTop = Math.max(0, Math.min(d, o - l))),
            (s = !0),
            t.preventDefault());
        },
        d = () => {
          n = void 0;
        },
        f = (e) => {
          s && ((s = !1), e.preventDefault(), e.stopImmediatePropagation());
        };
      (e.addEventListener(`mousedown`, l),
        e.addEventListener(`mousemove`, u),
        e.addEventListener(`mouseup`, d),
        e.addEventListener(`mouseleave`, d),
        e.addEventListener(`click`, f, !0),
        (0, a.setApplierCleanup)(t, `scroll:mouseDragScrolling`, () => {
          (e.removeEventListener(`mousedown`, l),
            e.removeEventListener(`mousemove`, u),
            e.removeEventListener(`mouseup`, d),
            e.removeEventListener(`mouseleave`, d),
            e.removeEventListener(`click`, f, !0));
        }));
    }
    function k(e) {
      let t = new n.AttributesBinder();
      return (
        t.bindFunctionAttribute(
          `onScroll`,
          (e, t, n) => {
            let r = e.scrollLeft,
              i = e.scrollTop,
              o;
            (0, a.replaceEventListener)(
              e,
              n,
              `scroll:onScroll`,
              `scroll`,
              (n) => {
                let a = e.scrollLeft,
                  s = e.scrollTop,
                  c = o === void 0 ? 0 : (n.timeStamp - o) / 1e3,
                  l = {
                    x: a,
                    y: s,
                    velocityX: c > 0 ? (a - r) / c : 0,
                    velocityY: c > 0 ? (s - i) / c : 0,
                    eventTime: n.timeStamp / 1e3,
                  };
                ((r = a), (i = s), (o = n.timeStamp), t(l));
              },
            );
          },
          (e, t) => {
            (0, a.replaceEventListener)(
              e,
              t,
              `scroll:onScroll`,
              `scroll`,
              void 0,
            );
          },
        ),
        t.bindFunctionAttribute(
          `onScrollEnd`,
          (e, t, n) => {
            let r,
              i = () => {
                (r !== void 0 && clearTimeout(r),
                  (r = window.setTimeout(() => t(), 100)));
              };
            (e.addEventListener(`scroll`, i),
              (0, a.setApplierCleanup)(n, `scroll:onScrollEnd`, () => {
                (e.removeEventListener(`scroll`, i),
                  r !== void 0 && clearTimeout(r));
              }));
          },
          (e, t) => {
            (0, a.setApplierCleanup)(t, `scroll:onScrollEnd`, void 0);
          },
        ),
        t.bindFunctionAttribute(
          `onDragStart`,
          (e, t, n) => {
            ((0, a.replaceEventListener)(
              e,
              n,
              `scroll:onDragStartMouse`,
              `mousedown`,
              (e) => t(e),
            ),
              (0, a.replaceEventListener)(
                e,
                n,
                `scroll:onDragStartTouch`,
                `touchstart`,
                (e) => t(e),
              ));
          },
          (e, t) => {
            ((0, a.replaceEventListener)(
              e,
              t,
              `scroll:onDragStartMouse`,
              `mousedown`,
              void 0,
            ),
              (0, a.replaceEventListener)(
                e,
                t,
                `scroll:onDragStartTouch`,
                `touchstart`,
                void 0,
              ));
          },
        ),
        t.bindFunctionAttribute(
          `onDragEnd`,
          (e, t, n) => {
            ((0, a.replaceEventListener)(
              e,
              n,
              `scroll:onDragEndMouse`,
              `mouseup`,
              (e) => t(e),
            ),
              (0, a.replaceEventListener)(
                e,
                n,
                `scroll:onDragEndTouch`,
                `touchend`,
                (e) => t(e),
              ));
          },
          (e, t) => {
            ((0, a.replaceEventListener)(
              e,
              t,
              `scroll:onDragEndMouse`,
              `mouseup`,
              void 0,
            ),
              (0, a.replaceEventListener)(
                e,
                t,
                `scroll:onDragEndTouch`,
                `touchend`,
                void 0,
              ));
          },
        ),
        t.bindFunctionAttribute(
          `onDragEnding`,
          (e, t, n) => {
            let r,
              i = () => {
                (r !== void 0 && clearTimeout(r),
                  (r = window.setTimeout(() => t(), 150)));
              };
            (e.addEventListener(`scroll`, i),
              (0, a.setApplierCleanup)(n, `scroll:onDragEnding`, () => {
                (e.removeEventListener(`scroll`, i),
                  r !== void 0 && clearTimeout(r));
              }));
          },
          (e, t) => {
            (0, a.setApplierCleanup)(t, `scroll:onDragEnding`, void 0);
          },
        ),
        t.bindFunctionAttribute(
          `onContentSizeChange`,
          (e, t, n, r) => {
            n.setLayoutObserver(r, new b(t));
          },
          (e, t, n) => {
            t.setLayoutObserver(n, void 0);
          },
        ),
        t.bindBooleanAttribute(
          `bounces`,
          (e, t) => {
            e.style.overscrollBehavior = t ? `auto` : `contain`;
          },
          (e) => {
            e.style.overscrollBehavior = ``;
          },
          void 0,
          (e) => `overscroll-behavior: ${e ? `auto` : `contain`}`,
        ),
        t.bindNoOpAttribute(`bouncesFromDragAtStart`),
        t.bindNoOpAttribute(`bouncesFromDragAtEnd`),
        t.bindNoOpAttribute(`bouncesVerticalWithSmallContent`),
        t.bindNoOpAttribute(`bouncesHorizontalWithSmallContent`),
        t.bindBooleanAttribute(
          `cancelsTouchesOnScroll`,
          (e, t, n) => {
            t
              ? O(e, n)
              : (0, a.setApplierCleanup)(
                  n,
                  `scroll:mouseDragScrolling`,
                  void 0,
                );
          },
          (e, t) => {
            (0, a.setApplierCleanup)(t, `scroll:mouseDragScrolling`, void 0);
          },
        ),
        t.bindBooleanAttribute(
          `dismissKeyboardOnDrag`,
          (e, t, n) => {
            if (!t) {
              (0, a.setApplierCleanup)(
                n,
                `scroll:dismissKeyboardOnDrag`,
                void 0,
              );
              return;
            }
            let r = () => {
              let t = (0, a.getActiveElement)(e);
              t instanceof HTMLElement && t.blur();
            };
            (e.addEventListener(`scroll`, r),
              (0, a.setApplierCleanup)(
                n,
                `scroll:dismissKeyboardOnDrag`,
                () => {
                  e.removeEventListener(`scroll`, r);
                },
              ));
          },
          (e, t) => {
            (0, a.setApplierCleanup)(t, `scroll:dismissKeyboardOnDrag`, void 0);
          },
        ),
        t.bindBooleanAttribute(
          `pagingEnabled`,
          (e, t) => {
            (0, a.setModifierClass)(e, u, t);
          },
          (e) => {
            (0, a.setModifierClass)(e, u, !1);
          },
        ),
        t.bindBooleanAttribute(
          `showsVerticalScrollIndicator`,
          (e, t, n) => {
            ((p(n).showsVerticalScrollIndicator = t), E(e, n));
          },
          (e, t) => {
            ((p(t).showsVerticalScrollIndicator = !1), E(e, t));
          },
        ),
        t.bindBooleanAttribute(
          `showsHorizontalScrollIndicator`,
          (e, t, n) => {
            ((p(n).showsHorizontalScrollIndicator = t), E(e, n));
          },
          (e, t) => {
            ((p(t).showsHorizontalScrollIndicator = !1), E(e, t));
          },
        ),
        t.bindBooleanAttribute(
          `canAlwaysScrollHorizontal`,
          (e, t) => {
            e.style.overflowX = t ? `scroll` : `auto`;
          },
          (e) => {
            e.style.overflowX = ``;
          },
        ),
        t.bindBooleanAttribute(
          `canAlwaysScrollVertical`,
          (e, t) => {
            e.style.overflowY = t ? `scroll` : `auto`;
          },
          (e) => {
            e.style.overflowY = ``;
          },
        ),
        t.bindBooleanAttribute(
          `scrollEnabled`,
          (e, t, n) => {
            let r = (0, o.getViewPresentationState)(n);
            ((r.scrollEnabledOverflow = t ? `auto` : `hidden`),
              (0, o.applyViewOverflow)(e, r));
          },
          (e, t) => {
            let n = (0, o.getViewPresentationState)(t);
            ((n.scrollEnabledOverflow = void 0),
              (0, o.applyViewOverflow)(e, n));
          },
        ),
        t.bindNoOpAttribute(`ref`),
        t.bindNoOpAttribute(`scrollPerfLoggerBridge`),
        t.bindNoOpAttribute(`circularRatio`),
        t.bindNoOpAttribute(`decelerationRate`),
        t.bindNoOpAttribute(`viewportExtensionTop`),
        t.bindNoOpAttribute(`viewportExtensionRight`),
        t.bindNoOpAttribute(`viewportExtensionBottom`),
        t.bindNoOpAttribute(`viewportExtensionLeft`),
        t.bindNumberAttribute(
          `contentOffsetX`,
          (e, t, n) => {
            w(e, n, `x`, t, p(n).contentOffsetAnimated);
          },
          (e, t) => {
            T(e, t, `x`);
          },
        ),
        t.bindNumberAttribute(
          `contentOffsetY`,
          (e, t, n) => {
            w(e, n, `y`, t, p(n).contentOffsetAnimated);
          },
          (e, t) => {
            T(e, t, `y`);
          },
        ),
        t.bindBooleanAttribute(
          `contentOffsetAnimated`,
          (e, t, n) => {
            p(n).contentOffsetAnimated = t;
          },
          (e, t) => {
            p(t).contentOffsetAnimated = !1;
          },
        ),
        t.bindNoOpAttribute(`staticContentWidth`),
        t.bindNoOpAttribute(`staticContentHeight`),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.ScrollElementClass = class extends i.ElementClass {
      constructor(e) {
        super(
          `scroll`,
          k(e),
          Object.assign(Object.assign({}, e.compositeAttributes), {
            [y.name]: y,
          }),
        );
      }
      populateStyleSheet(e) {
        ((0, a.populateBaseViewElementStyleSheet)(e, this.cssClassName),
          e.addClassRule(
            this.cssClassName,
            `
        overflow-x: hidden;
        overflow-y: auto;
        scrollbar-width: none;
      `,
          ),
          e.addModifierClassRule(
            this.cssClassName,
            l,
            `
        flex-direction: row;
        overflow-x: auto;
        overflow-y: hidden;
      `,
          ),
          e.addModifierClassRule(
            this.cssClassName,
            u,
            `scroll-snap-type: y mandatory;`,
          ),
          e.addRule(
            `.${this.cssClassName}.valdi-${l}.valdi-${u}`,
            `scroll-snap-type: x mandatory;`,
          ),
          e.addRule(
            `.${this.cssClassName}:not(.valdi-${d}),\n.${this.cssClassName}:not(.valdi-${f})`,
            `scrollbar-width: auto;`,
          ),
          e.addRawRule(`
      @media all {
        .${this.cssClassName}.valdi-${f}::-webkit-scrollbar:vertical {
          display: none;
          width: 0;
        }

        .${this.cssClassName}.valdi-${d}::-webkit-scrollbar:horizontal {
          display: none;
          height: 0;
        }
      }
    `));
      }
      onCreateElement() {
        let e = (0, a.createBaseElement)(`div`);
        return (
          (0, a.setModifierClass)(e, f, !0),
          (0, a.setModifierClass)(e, d, !0),
          e
        );
      }
    };
  }),
  xe = i((e, t) => {
    ((t.path = `valdi_core/src/GeometricPath`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.visitGeometricPath = e.GeometricPathBuilder = void 0),
      (e.GeometricPathBuilder = class {
        constructor(e, t, n) {
          ((this.data = []), this.data.push(e, t, n ?? 1));
        }
        moveTo(e, t) {
          return (this.data.push(1, e, t), this);
        }
        lineTo(e, t) {
          return (this.data.push(2, e, t), this);
        }
        rectTo(e, t, n, r) {
          return this.roundRectTo(e, t, n, r, 0, 0);
        }
        roundRectTo(e, t, n, r, i, a) {
          return (this.data.push(5, e, t, n, r, i, a), this);
        }
        arcTo(e, t, n, r, i) {
          return (this.data.push(6, e, t, n, r, i), this);
        }
        ovalTo(e, t, n, r) {
          return this.roundRectTo(e, t, n, r, n / 2, r / 2);
        }
        cubicTo(e, t, n, r, i, a) {
          return (this.data.push(4, e, t, n, r, i, a), this);
        }
        quadTo(e, t, n, r) {
          return (this.data.push(3, e, t, n, r), this);
        }
        close() {
          return (this.data.push(7), this);
        }
        build() {
          return Float64Array.from(this.data);
        }
      }));
    function n(e) {
      return e === 1 || e === 2 || e === 3 || e === 4;
    }
    function r(e, t, n) {
      return t + n <= e.length;
    }
    function i(e, t) {
      var i;
      if (e.length < 3) return !1;
      let a = 0,
        o = e[a++],
        s = e[a++],
        c = e[a++];
      if (o <= 0 || s <= 0 || !n(c)) return !1;
      for ((i = t.beginPath) == null || i.call(t, o, s, c); a < e.length; )
        switch (e[a++]) {
          case 1:
            if (!r(e, a, 2)) return !1;
            t.moveTo(e[a++], e[a++]);
            break;
          case 2:
            if (!r(e, a, 2)) return !1;
            t.lineTo(e[a++], e[a++]);
            break;
          case 3:
            if (!r(e, a, 4)) return !1;
            t.quadTo(e[a++], e[a++], e[a++], e[a++]);
            break;
          case 4:
            if (!r(e, a, 6)) return !1;
            t.cubicTo(e[a++], e[a++], e[a++], e[a++], e[a++], e[a++]);
            break;
          case 5:
            if (!r(e, a, 6)) return !1;
            t.roundRectTo(e[a++], e[a++], e[a++], e[a++], e[a++], e[a++]);
            break;
          case 6:
            if (!r(e, a, 5)) return !1;
            t.arcTo(e[a++], e[a++], e[a++], e[a++], e[a++]);
            break;
          case 7:
            t.close();
            break;
          default:
            return !1;
        }
      return !0;
    }
    e.visitGeometricPath = i;
  }),
  Se = i((e, t) => {
    ((t.path = `web_renderer/src/utils/geometricPath`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.geometricPathToSvgPath = e.isGeometricPathValue = void 0));
    var n = xe();
    function r(e) {
      switch (e) {
        case 2:
          return `xMidYMid meet`;
        case 3:
          return `xMidYMid slice`;
        case 4:
          return `xMidYMid meet`;
        default:
          return `none`;
      }
    }
    function i(e) {
      return e instanceof Float64Array;
    }
    e.isGeometricPathValue = i;
    var a = class {
      constructor() {
        ((this.parts = []),
          (this.extentWidth = 1),
          (this.extentHeight = 1),
          (this.scaleType = 1));
      }
      beginPath(e, t, n) {
        ((this.extentWidth = e), (this.extentHeight = t), (this.scaleType = n));
      }
      moveTo(e, t) {
        this.parts.push(`M ${e} ${t}`);
      }
      lineTo(e, t) {
        this.parts.push(`L ${e} ${t}`);
      }
      quadTo(e, t, n, r) {
        this.parts.push(`Q ${e} ${t} ${n} ${r}`);
      }
      cubicTo(e, t, n, r, i, a) {
        this.parts.push(`C ${e} ${t} ${n} ${r} ${i} ${a}`);
      }
      roundRectTo(e, t, n, r, i, a) {
        let o = Math.min(i, n / 2),
          s = Math.min(a, r / 2);
        o <= 0 && s <= 0
          ? this.parts.push(`M ${e} ${t} h ${n} v ${r} h ${-n} Z`)
          : this.parts.push(
              `M ${e + o} ${t} L ${e + n - o} ${t} Q ${e + n} ${t} ${e + n} ${t + s} L ${e + n} ${t + r - s} Q ${e + n} ${t + r} ${e + n - o} ${t + r} L ${e + o} ${t + r} Q ${e} ${t + r} ${e} ${t + r - s} L ${e} ${t + s} Q ${e} ${t} ${e + o} ${t} Z`,
            );
      }
      arcTo(e, t, n, r, i) {
        let a = e + n * Math.cos(r),
          o = t + n * Math.sin(r),
          s = e + n * Math.cos(r + i),
          c = t + n * Math.sin(r + i),
          l = +(Math.abs(i) >= Math.PI),
          u = +(i > 0);
        this.parts.push(`M ${a} ${o} A ${n} ${n} 0 ${l} ${u} ${s} ${c}`);
      }
      close() {
        this.parts.push(`Z`);
      }
      getResult() {
        return {
          d: this.parts.join(` `),
          viewBox: `0 0 ${this.extentWidth} ${this.extentHeight}`,
          preserveAspectRatio: r(this.scaleType),
        };
      }
    };
    function o(e) {
      let t = new a();
      return (0, n.visitGeometricPath)(e, t)
        ? t.getResult()
        : { d: ``, viewBox: `0 0 1 1`, preserveAspectRatio: `none` };
    }
    e.geometricPathToSvgPath = o;
  }),
  Ce = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ShapeElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ShapeElementClass = void 0));
    var n = N(),
      r = L(),
      i = Se(),
      a = B(),
      o = `http://www.w3.org/2000/svg`,
      s = `__shapeElementClassState`;
    function c(e) {
      let t = e.getState(s);
      if (t) return t;
      let n = { strokeStart: 0, strokeEnd: 1 };
      return (e.setState(s, n), n);
    }
    function l(e) {
      return e.querySelector(`svg`);
    }
    function u(e) {
      return e.querySelector(`path`);
    }
    function d(e, t) {
      if (typeof t == `string`) return t;
      if ((0, i.isGeometricPathValue)(t)) {
        let n = (0, i.geometricPathToSvgPath)(t);
        return (
          l(e).setAttribute(`viewBox`, n.viewBox),
          l(e).setAttribute(`preserveAspectRatio`, n.preserveAspectRatio),
          n.d || void 0
        );
      }
    }
    function f(e, t) {
      let n = u(e),
        r = c(t);
      if (r.strokeStart <= 0 && r.strokeEnd >= 1) {
        (n.removeAttribute(`stroke-dasharray`),
          n.removeAttribute(`stroke-dashoffset`));
        return;
      }
      let i = n.getTotalLength();
      if (i <= 0) {
        (n.removeAttribute(`stroke-dasharray`),
          n.removeAttribute(`stroke-dashoffset`));
        return;
      }
      let a = r.strokeStart * i,
        o = (r.strokeEnd - r.strokeStart) * i;
      (n.setAttribute(`stroke-dasharray`, `${o} ${i}`),
        n.setAttribute(`stroke-dashoffset`, String(-a)));
    }
    function p(e) {
      let t = new n.AttributesBinder();
      return (
        t.bindAttribute(`path`, {
          apply(e, t, n, r) {
            let i = u(e),
              a = d(e, t);
            a === void 0
              ? i.removeAttribute(`d`)
              : (i.setAttribute(`d`, a), f(e, r));
          },
          reset(e) {
            u(e).removeAttribute(`d`);
          },
        }),
        t.bindAnimatableNumberAttribute(
          `strokeWidth`,
          1,
          n.MIN_VISIBLE_CHANGE_PIXEL,
          (e, t) => {
            u(e).setAttribute(`stroke-width`, String(t));
          },
          (e) => {
            u(e).removeAttribute(`stroke-width`);
          },
        ),
        t.bindAnimatableColorAttribute(
          `strokeColor`,
          `transparent`,
          n.MIN_VISIBLE_CHANGE_COLOR,
          (e, t) => {
            u(e).style.stroke = t;
          },
          (e) => {
            let t = u(e);
            ((t.style.stroke = ``), t.setAttribute(`stroke`, `transparent`));
          },
          `stroke`,
          ` > svg > path`,
          !1,
          void 0,
        ),
        t.bindAnimatableColorAttribute(
          `fillColor`,
          `transparent`,
          n.MIN_VISIBLE_CHANGE_COLOR,
          (e, t) => {
            u(e).style.fill = t;
          },
          (e) => {
            let t = u(e);
            ((t.style.fill = ``), t.setAttribute(`fill`, `transparent`));
          },
          `fill`,
          ` > svg > path`,
          !1,
          void 0,
        ),
        t.bindStringAttribute(
          `strokeCap`,
          (e, t) => {
            u(e).setAttribute(`stroke-linecap`, t);
          },
          (e) => {
            u(e).setAttribute(`stroke-linecap`, `butt`);
          },
        ),
        t.bindStringAttribute(
          `strokeJoin`,
          (e, t) => {
            u(e).setAttribute(`stroke-linejoin`, t);
          },
          (e) => {
            u(e).setAttribute(`stroke-linejoin`, `miter`);
          },
        ),
        t.bindAnimatableNumberAttribute(
          `strokeStart`,
          0,
          n.MIN_VISIBLE_CHANGE_PIXEL,
          (e, t, n) => {
            ((c(n).strokeStart = t), f(e, n));
          },
          (e, t) => {
            ((c(t).strokeStart = 0), f(e, t));
          },
        ),
        t.bindAnimatableNumberAttribute(
          `strokeEnd`,
          1,
          n.MIN_VISIBLE_CHANGE_PIXEL,
          (e, t, n) => {
            ((c(n).strokeEnd = t), f(e, n));
          },
          (e, t) => {
            ((c(t).strokeEnd = 1), f(e, t));
          },
        ),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.ShapeElementClass = class extends r.ElementClass {
      constructor(e) {
        super(`shape`, p(e), e.compositeAttributes);
      }
      populateStyleSheet(e) {
        (0, a.populateRootViewAttributeStyleSheet)(e, this.cssClassName);
        let t = `
      display: block;
      height: 100%;
      width: 100%;
    `;
        (e.addClassRule(this.cssClassName, t),
          e.addRule(`.${this.cssClassName} > svg`, t));
      }
      onCreateElement() {
        let e = document.createElementNS(o, `path`);
        (e.setAttribute(`fill`, `none`),
          e.setAttribute(`vector-effect`, `non-scaling-stroke`));
        let t = document.createElement(`div`),
          n = document.createElementNS(o, `svg`);
        return (
          n.setAttribute(`viewBox`, `0 0 1 1`),
          n.setAttribute(`preserveAspectRatio`, `none`),
          n.appendChild(e),
          t.appendChild(n),
          t
        );
      }
    };
  }),
  we = i((e, t) => {
    ((t.path = `web_renderer/src/elements/SpinnerElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.SpinnerElementClass = void 0));
    var n = M(),
      r = N(),
      i = L(),
      a = B(),
      o = `http://www.w3.org/2000/svg`;
    function s(e) {
      let t = new r.AttributesBinder(),
        i = e.attributeAppliers.accessibilityLabel;
      return (
        t.bindNoOpAttribute(`accessibilityCategory`),
        t.bindAttribute(
          `accessibilityLabel`,
          Object.assign(Object.assign({}, i), {
            apply(e, t, n, r) {
              (i.apply(e, t, n, r), e.setAttribute(`role`, `progressbar`));
            },
            reset(e, t, n) {
              (i.reset(e, t, n), e.removeAttribute(`role`));
            },
          }),
        ),
        t.bindAnimatableColorAttribute(
          `color`,
          `currentColor`,
          r.MIN_VISIBLE_CHANGE_COLOR,
          (e, t) => {
            e.style.color = t;
          },
          (e) => {
            e.style.color = ``;
          },
          `color`,
          void 0,
          !1,
          void 0,
        ),
        t.bindAttribute(`width`, {
          layoutDependent: !0,
          toCSS(e, t) {
            return `width: ${(0, n.parseCssLength)(e, t)}`;
          },
          apply(e, t, r) {
            let i = (0, n.parseCssLength)(t, r);
            e.style.width = i;
          },
          reset(e) {
            e.style.width = ``;
          },
        }),
        t.bindAttribute(`height`, {
          layoutDependent: !0,
          toCSS(e, t) {
            return `height: ${(0, n.parseCssLength)(e, t)}`;
          },
          apply(e, t, r) {
            let i = (0, n.parseCssLength)(t, r);
            e.style.height = i;
          },
          reset(e) {
            e.style.height = ``;
          },
        }),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.SpinnerElementClass = class extends i.ElementClass {
      constructor(e) {
        super(`spinner`, s(e), e.compositeAttributes);
      }
      populateStyleSheet(e) {
        ((0, a.populateBaseViewElementStyleSheet)(e, this.cssClassName),
          e.addClassRule(
            this.cssClassName,
            `
        align-items: center;
        height: 20px;
        justify-content: center;
        pointer-events: none;
        width: 20px;
      `,
          ),
          e.addRule(
            `.${this.cssClassName} > svg`,
            `
        color: currentColor;
        filter: drop-shadow(0 0 4px rgba(0, 0, 0, 0.35));
        height: 100%;
        overflow: visible;
        width: 100%;
      `,
          ),
          e.addRule(
            `.${this.cssClassName} > svg > .valdi-spinner-outer`,
            `
        animation: valdi-spin-cw 1s linear infinite, valdi-dash-outer 0.9s ease-out forwards, valdi-grow 0.5s ease-out forwards;
        transform-box: fill-box;
        transform-origin: center;
      `,
          ),
          e.addRule(
            `.${this.cssClassName} > svg > .valdi-spinner-inner`,
            `
        animation: valdi-spin-ccw 1s linear infinite, valdi-dash-inner 0.9s ease-out forwards, valdi-grow 0.5s ease-out forwards;
        transform-box: fill-box;
        transform-origin: center;
      `,
          ),
          e.addRawRule(
            `@keyframes valdi-spin-cw { to { transform: rotate(360deg); } }`,
          ),
          e.addRawRule(
            `@keyframes valdi-spin-ccw { to { transform: rotate(-360deg); } }`,
          ),
          e.addRawRule(
            `@keyframes valdi-dash-outer { from { stroke-dashoffset: 31.416; } to { stroke-dashoffset: 12.566; } }`,
          ),
          e.addRawRule(
            `@keyframes valdi-dash-inner { from { stroke-dashoffset: 18.85; } to { stroke-dashoffset: 7.54; } }`,
          ),
          e.addRawRule(
            `@keyframes valdi-grow { from { stroke-width: 0; } to { stroke-width: 1; } }`,
          ));
      }
      onCreateElement() {
        let e = (0, a.createBaseElement)(`div`),
          t = document.createElementNS(o, `svg`);
        (t.classList.add(`valdi-spinner`),
          t.setAttribute(`viewBox`, `0 0 12 12`),
          t.setAttribute(`aria-hidden`, `true`));
        let n = document.createElementNS(o, `circle`);
        (n.classList.add(`valdi-spinner-outer`),
          n.setAttribute(`cx`, `6`),
          n.setAttribute(`cy`, `6`),
          n.setAttribute(`r`, `5`),
          n.setAttribute(`fill`, `none`),
          n.setAttribute(`stroke`, `currentColor`),
          n.setAttribute(`stroke-linecap`, `round`),
          n.setAttribute(`stroke-width`, `1`),
          n.setAttribute(`stroke-dasharray`, `31.416`));
        let r = document.createElementNS(o, `circle`);
        return (
          r.classList.add(`valdi-spinner-inner`),
          r.setAttribute(`cx`, `6`),
          r.setAttribute(`cy`, `6`),
          r.setAttribute(`r`, `3`),
          r.setAttribute(`fill`, `none`),
          r.setAttribute(`stroke`, `currentColor`),
          r.setAttribute(`stroke-linecap`, `round`),
          r.setAttribute(`stroke-width`, `1`),
          r.setAttribute(`stroke-dasharray`, `18.85`),
          t.appendChild(n),
          t.appendChild(r),
          e.appendChild(t),
          e
        );
      }
    };
  }),
  Te = i((e, t) => {
    ((t.path = `web_renderer/src/elements/TextAnimationGroupElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.TextAnimationGroupElementClass = void 0));
    var n = N(),
      r = L(),
      i = B(),
      a = me();
    function o() {
      let e = new n.AttributesBinder();
      return (
        e.bindNumberAttribute(
          `flushDurationThreshold`,
          (e, t) => {
            (0, a.setTextAnimationGroupFlushDurationThreshold)(
              e,
              Math.max(t, 0),
            );
          },
          (e) => {
            (0, a.setTextAnimationGroupFlushDurationThreshold)(e, void 0);
          },
        ),
        e.bindNumberAttribute(
          `flushMultiplier`,
          (e, t) => {
            (0, a.setTextAnimationGroupFlushMultiplier)(e, Math.max(t, 0));
          },
          (e) => {
            (0, a.setTextAnimationGroupFlushMultiplier)(e, void 0);
          },
        ),
        e.attributeAppliers
      );
    }
    e.TextAnimationGroupElementClass = class extends r.ElementClass {
      constructor(e) {
        super(
          `textanimationgroup`,
          Object.assign(Object.assign({}, e.attributeAppliers), o()),
          e.compositeAttributes,
        );
      }
      populateStyleSheet(e) {
        (0, i.populateBaseElementStyleSheet)(e, this.cssClassName);
      }
      createElement(e, t) {
        let n = super.createElement(e, t);
        return ((0, a.registerTextAnimationGroup)(n), n);
      }
      destroy(e) {
        (0, a.unregisterTextAnimationGroup)(e);
      }
      onCreateElement() {
        return (0, i.createBaseElement)(`div`);
      }
    };
  }),
  Ee = i((e, t) => {
    ((t.path = `web_renderer/src/elements/TextFieldElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.TextFieldElementClass = void 0));
    var n = N(),
      r = L(),
      i = fe(),
      a = he(),
      o = B(),
      s = _e(),
      c = Y(),
      l = !0,
      u = `custom-placeholder-color`;
    function d(e) {
      return {
        text: e.value,
        selectionStart: e.selectionStart ?? 0,
        selectionEnd: e.selectionEnd ?? 0,
      };
    }
    function f() {
      return {
        layoutDependent: !0,
        apply(e, t) {
          if ((0, i.isAttributedText)(t)) {
            e.value = i.ParsedAttributedText.parse(t).toString();
            return;
          }
          e.value = String(t);
        },
        reset(e) {
          e.value = ``;
        },
      };
    }
    function p(e, t) {
      t === void 0
        ? (e.style.removeProperty(`--valdi-textfield-placeholder-color`),
          (0, o.setModifierClass)(e, u, !1))
        : (e.style.setProperty(`--valdi-textfield-placeholder-color`, t),
          (0, o.setModifierClass)(e, u, !0));
    }
    function m(e) {
      switch (e) {
        case `phoneNumber`:
          return `tel`;
        case `email`:
          return `email`;
        case `password`:
          return `password`;
        case `url`:
          return `url`;
        default:
          return `text`;
      }
    }
    function h(e) {
      let t = new n.AttributesBinder();
      return (
        t.bindFunctionAttribute(
          `onWillChange`,
          (e, t, n) => {
            (0, o.replaceEventListener)(
              e,
              n,
              `textfield:onWillChange`,
              `beforeinput`,
              (n) => {
                t(d(e)) === !1 && n.preventDefault();
              },
            );
          },
          (e, t) =>
            (0, o.replaceEventListener)(
              e,
              t,
              `textfield:onWillChange`,
              `beforeinput`,
              void 0,
            ),
        ),
        t.bindFunctionAttribute(
          `onChange`,
          (e, t, n) => {
            (0, o.replaceEventListener)(
              e,
              n,
              `textfield:onChange`,
              `input`,
              () => {
                let r = d(e);
                (n.onAttributeUpdatedExternally(`value`, r.text), t(r));
              },
            );
          },
          (e, t) =>
            (0, o.replaceEventListener)(
              e,
              t,
              `textfield:onChange`,
              `input`,
              void 0,
            ),
        ),
        t.bindFunctionAttribute(
          `onEditBegin`,
          (e, t, n) => {
            (0, o.replaceEventListener)(
              e,
              n,
              `textfield:onEditBegin`,
              `focus`,
              () => t(d(e)),
            );
          },
          (e, t) =>
            (0, o.replaceEventListener)(
              e,
              t,
              `textfield:onEditBegin`,
              `focus`,
              void 0,
            ),
        ),
        t.bindFunctionAttribute(
          `onEditEnd`,
          (e, t, n) => {
            (0, o.replaceEventListener)(
              e,
              n,
              `textfield:onEditEnd`,
              `blur`,
              () =>
                t(Object.assign(Object.assign({}, d(e)), { reason: `blur` })),
            );
          },
          (e, t) =>
            (0, o.replaceEventListener)(
              e,
              t,
              `textfield:onEditEnd`,
              `blur`,
              void 0,
            ),
        ),
        t.bindFunctionAttribute(
          `onReturn`,
          (e, t, n) => {
            (0, o.replaceEventListener)(
              e,
              n,
              `textfield:onReturn`,
              `keydown`,
              (n) => {
                n.key === `Enter` && t(d(e));
              },
            );
          },
          (e, t) =>
            (0, o.replaceEventListener)(
              e,
              t,
              `textfield:onReturn`,
              `keydown`,
              void 0,
            ),
        ),
        t.bindFunctionAttribute(
          `onWillDelete`,
          (e, t, n) => {
            (0, o.replaceEventListener)(
              e,
              n,
              `textfield:onWillDelete`,
              `keydown`,
              (n) => {
                (n.key === `Backspace` || n.key === `Delete`) && t(d(e));
              },
            );
          },
          (e, t) =>
            (0, o.replaceEventListener)(
              e,
              t,
              `textfield:onWillDelete`,
              `keydown`,
              void 0,
            ),
        ),
        t.bindFunctionAttribute(
          `onSelectionChange`,
          (e, t, n) => {
            let r = () => {
              (0, o.getActiveElement)(e) === e && t(d(e));
            };
            (document.addEventListener(`selectionchange`, r),
              (0, o.setApplierCleanup)(n, `textfield:onSelectionChange`, () => {
                document.removeEventListener(`selectionchange`, r);
              }));
          },
          (e, t) =>
            (0, o.setApplierCleanup)(t, `textfield:onSelectionChange`, void 0),
        ),
        t.bindColorAttribute(
          `tintColor`,
          (e, t) => {
            e.style.caretColor = t;
          },
          (e) => {
            e.style.caretColor = ``;
          },
          void 0,
          `caret-color`,
          void 0,
          !1,
          void 0,
        ),
        t.bindColorAttribute(
          `placeholderColor`,
          (e, t) => {
            p(e, t);
          },
          (e) => {
            p(e, void 0);
          },
          void 0,
          `--valdi-textfield-placeholder-color`,
          void 0,
          !1,
          `--valdi-textfield-placeholder-opacity: 1`,
        ),
        t.bindStringAttribute(
          `textShadow`,
          (e, t, n) => {
            let r = (0, a.textShadowCssValue)(t, n);
            r !== void 0 && (e.style.textShadow = r);
          },
          (e) => {
            e.style.textShadow = ``;
          },
        ),
        t.bindAttribute(`value`, f()),
        t.bindStringAttribute(
          `placeholder`,
          (e, t) => {
            e.placeholder = t;
          },
          (e) => {
            e.placeholder = ``;
          },
          l,
        ),
        t.bindBooleanAttribute(
          `enabled`,
          (e, t) => {
            e.disabled = !t;
          },
          (e) => {
            e.disabled = !1;
          },
        ),
        t.bindBooleanAttribute(
          `focused`,
          (e, t) => {
            t ? e.focus() : e.blur();
          },
          (e) => {
            e.blur();
          },
        ),
        t.bindBooleanAttribute(
          `selectTextOnFocus`,
          (e, t, n) => {
            if (!t) {
              (0, o.replaceEventListener)(
                e,
                n,
                `textfield:selectTextOnFocus`,
                `focus`,
                void 0,
              );
              return;
            }
            (0, o.replaceEventListener)(
              e,
              n,
              `textfield:selectTextOnFocus`,
              `focus`,
              () => {
                e.select();
              },
            );
          },
          (e, t) =>
            (0, o.replaceEventListener)(
              e,
              t,
              `textfield:selectTextOnFocus`,
              `focus`,
              void 0,
            ),
        ),
        t.bindBooleanAttribute(
          `closesWhenReturnKeyPressed`,
          (e, t, n) => {
            if (!t) {
              (0, o.replaceEventListener)(
                e,
                n,
                `textfield:closesWhenReturnKeyPressed`,
                `keydown`,
                void 0,
              );
              return;
            }
            (0, o.replaceEventListener)(
              e,
              n,
              `textfield:closesWhenReturnKeyPressed`,
              `keydown`,
              (t) => {
                t.key === `Enter` && e.blur();
              },
            );
          },
          (e, t) =>
            (0, o.replaceEventListener)(
              e,
              t,
              `textfield:closesWhenReturnKeyPressed`,
              `keydown`,
              void 0,
            ),
        ),
        t.bindStringAttribute(
          `contentType`,
          (e, t) => {
            e.setAttribute(`type`, m(t));
          },
          (e) => {
            e.setAttribute(`type`, `text`);
          },
        ),
        t.bindStringAttribute(
          `keyboardType`,
          (e, t) => {
            e.setAttribute(`inputmode`, t);
          },
          (e) => {
            e.removeAttribute(`inputmode`);
          },
        ),
        t.bindStringAttribute(
          `keyboardAppearance`,
          (e, t) => {
            e.style.colorScheme = t;
          },
          (e) => {
            e.style.colorScheme = ``;
          },
          void 0,
          (e) => `color-scheme: ${e}`,
        ),
        t.bindStringAttribute(
          `returnKeyType`,
          (e, t) => {
            e.setAttribute(`enterkeyhint`, t);
          },
          (e) => {
            e.removeAttribute(`enterkeyhint`);
          },
        ),
        t.bindStringAttribute(
          `returnKeyText`,
          (e, t) => {
            e.setAttribute(`enterkeyhint`, t);
          },
          (e) => {
            e.removeAttribute(`enterkeyhint`);
          },
        ),
        t.bindStringAttribute(
          `returnType`,
          (e, t) => {
            e.setAttribute(`enterkeyhint`, t === `linereturn` ? `enter` : t);
          },
          (e) => {
            e.removeAttribute(`enterkeyhint`);
          },
        ),
        t.bindStringAttribute(
          `autocapitalization`,
          (e, t) => {
            e.setAttribute(`autocapitalize`, t);
          },
          (e) => {
            e.removeAttribute(`autocapitalize`);
          },
        ),
        t.bindStringAttribute(
          `autocorrection`,
          (e, t) => {
            if (t === "default") {
              e.removeAttribute(`autocorrect`);
              return;
            }
            if (t === `none`) {
              e.setAttribute(`autocorrect`, `off`);
              return;
            }
            throw Error(`Unsupported autocorrection value '${t}'`);
          },
          (e) => {
            e.removeAttribute(`autocorrect`);
          },
        ),
        t.bindNumberAttribute(
          `characterLimit`,
          (e, t) => {
            e.maxLength = t;
          },
          (e) => {
            e.removeAttribute(`maxlength`);
          },
        ),
        t.bindBooleanAttribute(
          `enableInlinePredictions`,
          (e, t) => {
            e.setAttribute(`autocomplete`, t ? `on` : `off`);
          },
          (e) => {
            e.removeAttribute(`autocomplete`);
          },
        ),
        t.bindBooleanAttribute(
          `selectable`,
          (e, t) => {
            e.style.userSelect = t === !1 ? `none` : ``;
          },
          (e) => {
            e.style.userSelect = ``;
          },
          void 0,
          (e) => `user-select: ${e ? `auto` : `none`}`,
        ),
        t.bindNoOpAttribute(`textGravity`),
        t.bindNoOpAttribute(`backgroundEffectColor`),
        t.bindNoOpAttribute(`backgroundEffectBorderRadius`),
        t.bindCssLengthStyleAttribute(`backgroundEffectPadding`, `padding`, l),
        t.bindAttribute(`selection`, {
          apply(e, t) {
            if (!Array.isArray(t) || t.length !== 2)
              throw Error(`Expected selection to be a two item array`);
            e.setSelectionRange(Number(t[0]), Number(t[1]));
          },
          reset(e) {
            e.setSelectionRange(0, 0);
          },
        }),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.TextFieldElementClass = class extends r.ElementClass {
      constructor(e) {
        super(`textfield`, h(e), e.compositeAttributes);
      }
      populateStyleSheet(e) {
        ((0, o.populateRootViewAttributeStyleSheet)(e, this.cssClassName),
          (0, s.populateTextAttributeStyleSheet)(e, this.cssClassName, !1),
          (0, c.populateTextInputFocusStyleSheet)(e, this.cssClassName),
          e.addClassRule(
            this.cssClassName,
            `
        background-color: transparent;
        font-family: ${o.SYSTEM_FONT_FAMILY};
        margin: 0;
        outline: none;
        padding: 0;
      `,
          ),
          e.addRule(
            `.${this.cssClassName}::placeholder`,
            `
        color: var(--valdi-textfield-placeholder-color);
        opacity: var(--valdi-textfield-placeholder-opacity);
      `,
          ),
          e.addRule(
            `.${this.cssClassName}.valdi-${u}::placeholder`,
            `opacity: 1;`,
          ));
      }
      onCreateElement() {
        let e = document.createElement(`input`);
        return (e.setAttribute(`type`, `text`), e);
      }
    };
  }),
  De = i((e, t) => {
    ((t.path = `web_renderer/src/elements/TextSelectionGroupElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.TextSelectionGroupElementClass = void 0));
    var n = N(),
      r = L(),
      i = B();
    function a(e) {
      let t = new n.AttributesBinder();
      return (
        t.bindNoOpAttribute(`onTextSelectionCopy`),
        t.bindNoOpAttribute(`onTextSelectionMenuAction`),
        t.bindNoOpAttribute(`selectionHandleColor`),
        t.bindNoOpAttribute(`selectionHighlightColor`),
        t.bindNoOpAttribute(`textSelectionMenuActions`),
        t.bindNoOpAttribute(`allowsSystemTextServices`),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.TextSelectionGroupElementClass = class extends r.ElementClass {
      constructor(e) {
        super(`textselectiongroup`, a(e), e.compositeAttributes);
      }
      populateStyleSheet(e) {
        (0, i.populateBaseViewElementStyleSheet)(e, this.cssClassName);
      }
      onCreateElement() {
        return (0, i.createBaseElement)(`div`);
      }
    };
  }),
  Oe = i((e, t) => {
    ((t.path = `web_renderer/src/elements/TextViewElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.TextViewElementClass = void 0));
    var n = N(),
      r = M(),
      i = L(),
      a = fe(),
      o = me(),
      s = B(),
      c = _e(),
      l = ve(),
      u = Y(),
      d = `__textViewElementClassState`,
      f = `__textViewElementClassLineClampModifierState`,
      p = !0;
    function m(e, t) {
      let n = t.getState(d);
      return (
        n ||
          ((n = {
            returnType: `linereturn`,
            selectionEnd: 0,
            selectionStart: 0,
            value: e.value ?? ``,
          }),
          t.setState(d, n)),
        n
      );
    }
    function h(e) {
      return (0, a.isAttributedText)(e)
        ? a.ParsedAttributedText.parse(e).toString()
        : e == null
          ? ``
          : String(e);
    }
    function g(e) {
      if (e.nodeType === 3) return e.textContent?.length ?? 0;
      let t = 0;
      for (let n = 0; n < e.childNodes.length; n++)
        t += g(e.childNodes.item(n));
      return t;
    }
    function _(e, t, n) {
      let r = 0,
        i = (e) => {
          if (e === t) {
            if (e.nodeType === 3) r += Math.min(n, e.textContent?.length ?? 0);
            else
              for (let t = 0; t < Math.min(n, e.childNodes.length); t++)
                r += g(e.childNodes.item(t));
            return !0;
          }
          if (e.nodeType === 3) return ((r += e.textContent?.length ?? 0), !1);
          for (let t = 0; t < e.childNodes.length; t++)
            if (i(e.childNodes.item(t))) return !0;
          return !1;
        };
      return (i(e), r);
    }
    function v(e, t) {
      let n = Math.max(0, t),
        r,
        i = (e) => {
          if (e.nodeType === 3) {
            r = e;
            let t = e.textContent?.length ?? 0;
            if (n <= t) return { node: e, offset: n };
            n -= t;
            return;
          }
          for (let t = 0; t < e.childNodes.length; t++) {
            let n = i(e.childNodes.item(t));
            if (n) return n;
          }
        };
      return i(e) ?? { node: r ?? e, offset: r ? g(r) : 0 };
    }
    function y(e, t, n) {
      if (
        ((e.selectionStart = t),
        (e.selectionEnd = n),
        typeof document.createRange != `function` ||
          typeof document.getSelection != `function`)
      )
        return;
      !e.firstChild &&
        typeof document.createTextNode == `function` &&
        e.appendChild(document.createTextNode(``));
      let r = v(e, t),
        i = v(e, n),
        a = document.createRange();
      (a.setStart(r.node, r.offset), a.setEnd(i.node, i.offset));
      let o = document.getSelection();
      (o?.removeAllRanges(), o?.addRange(a));
    }
    function b(e, t) {
      if (typeof document.getSelection != `function`) return;
      let n = document.getSelection();
      if (
        !n ||
        !n.anchorNode ||
        !n.focusNode ||
        !e.contains(n.anchorNode) ||
        !e.contains(n.focusNode)
      )
        return;
      let r = _(e, n.anchorNode, n.anchorOffset),
        i = _(e, n.focusNode, n.focusOffset),
        a = m(e, t);
      ((a.selectionStart = Math.min(r, i)),
        (a.selectionEnd = Math.max(r, i)),
        (e.selectionStart = a.selectionStart),
        (e.selectionEnd = a.selectionEnd));
    }
    function x(e, t) {
      let n = e.textContent ?? ``,
        r = m(e, t);
      return ((r.value = n), (e.value = n), C(e, n), b(e, t), n);
    }
    function S(e, t, n) {
      if (n.inputType !== `insertLineBreak`) return;
      let r = m(e, t),
        i = h(r.value);
      if (e.textContent !== `${i}\n\n`) return;
      let a =
          typeof document.getSelection == `function`
            ? document.getSelection()
            : null,
        o =
          a !== null &&
          a.anchorNode !== null &&
          a.focusNode !== null &&
          e.contains(a.anchorNode) &&
          e.contains(a.focusNode);
      o && b(e, t);
      let s = r.selectionStart,
        c = r.selectionEnd,
        l = e.childNodes.item(e.childNodes.length - 1);
      if (
        (l?.nodeType === 3 &&
        l.textContent ===
          `
`
          ? (e.insertBefore(document.createElement(`br`), l), e.removeChild(l))
          : (e.textContent = `${i}\n`),
        o)
      ) {
        let t = i.length + 1;
        y(e, Math.min(s, t), Math.min(c, t));
      }
    }
    function C(e, t) {
      if (e.getAttribute(`placeholder`) !== null) {
        if (t.length === 0) {
          e.setAttribute(`data-valdi-empty`, `true`);
          return;
        }
        e.removeAttribute(`data-valdi-empty`);
      }
    }
    function w(e, t, n) {
      if (!n) {
        (e.removeAttribute(`aria-placeholder`),
          e.removeAttribute(`data-valdi-empty`),
          e.removeAttribute(`placeholder`));
        return;
      }
      (e.setAttribute(`aria-placeholder`, n),
        e.setAttribute(`placeholder`, n),
        C(e, h(m(e, t).value)));
    }
    function T(e, t) {
      let n = x(e, t),
        r = m(e, t);
      return {
        text: n,
        selectionStart: r.selectionStart,
        selectionEnd: r.selectionEnd,
      };
    }
    function E(e, t) {
      if (!t.backgroundEffectColor) return;
      let n = D(t),
        r = t.backgroundEffectPadding;
      ((e.style.backgroundColor = t.backgroundEffectColor),
        e.classList.add(`valdi-textview-background`),
        (n || r) && (e.style.padding = `${n ?? `0`} ${r ?? `0`}`),
        r && ((e.style.marginLeft = `-${r}`), (e.style.marginRight = `-${r}`)),
        t.backgroundEffectBorderRadius &&
          (e.style.borderRadius = t.backgroundEffectBorderRadius));
    }
    function D(e) {
      if (e.backgroundEffectPaddingPx !== void 0)
        return `${e.backgroundEffectPaddingPx / 2}px`;
    }
    function O(e, t) {
      let n = D(t),
        r = document.createElement(`span`);
      return (
        r.classList.add(`valdi-textview-background-wrapper`),
        (t.backgroundEffectPadding || n) &&
          (r.style.padding = `${n ?? `0`} ${t.backgroundEffectPadding ?? `0`}`),
        r.appendChild(e),
        r
      );
    }
    function k(e, t, n) {
      let r = m(e, t),
        i = (0, a.isAttributedText)(r.value)
          ? a.ParsedAttributedText.parse(r.value)
          : void 0,
        s = i ? i.toString() : h(r.value);
      if (((e.value = s), C(e, s), e.replaceChildren(), i)) {
        let s = (0, a.renderAttributedText)(i, t);
        E(s, r);
        let c = r.backgroundEffectColor ? O(s, r) : s;
        (e.appendChild(c),
          (0, o.registerTextAnimationParticipant)(e, s, t),
          (0, a.registerAttributedTextLayouts)(t, n, i, s, c));
        return;
      }
      if (
        ((0, o.unregisterTextAnimationParticipant)(t),
        (0, a.unregisterAttributedTextLayouts)(t, n),
        r.backgroundEffectColor)
      ) {
        let t = document.createElement(`span`);
        ((t.textContent = s), E(t, r), e.appendChild(O(t, r)));
        return;
      }
      e.textContent = s;
    }
    var A = {
      name: `textViewContent`,
      parts: [
        {
          name: `value`,
          optional: !0,
          colorDependent: !0,
          layoutDependent: !0,
        },
        {
          name: `backgroundEffectBorderRadius`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseCssLength)(t, n),
        },
        {
          name: `backgroundEffectColor`,
          optional: !0,
          colorDependent: !0,
          parse: (e, t, n, i) => i.resolveColor((0, r.parseString)(t, n)),
        },
        {
          name: `backgroundEffectPadding`,
          optional: !0,
          layoutDependent: !0,
          parse: (e, t, n) => (0, r.parseCssLength)(t, n),
        },
      ],
      apply(e, t, n, r) {
        let i = m(e, r);
        ((i.value = t[0] ?? ``),
          (i.backgroundEffectBorderRadius = t[1]),
          (i.backgroundEffectColor = t[2]),
          (i.backgroundEffectPadding = t[3]));
        let a = Number.parseFloat(i.backgroundEffectPadding ?? ``);
        ((i.backgroundEffectPaddingPx = Number.isFinite(a) ? a : void 0),
          k(e, r, n));
      },
      reset(e, t, n) {
        let r = m(e, n);
        ((r.value = ``),
          (r.backgroundEffectBorderRadius = void 0),
          (r.backgroundEffectColor = void 0),
          (r.backgroundEffectPadding = void 0),
          (r.backgroundEffectPaddingPx = void 0),
          k(e, n, t));
      },
    };
    function j() {
      let e = new n.AttributesBinder();
      return (
        e.bindBooleanAttribute(
          `enabled`,
          (e, t) => {
            ((e.disabled = !t),
              e.setAttribute(`aria-disabled`, String(!t)),
              (e.contentEditable = t ? `plaintext-only` : `false`),
              (e.tabIndex = t ? 0 : -1));
          },
          (e) => {
            ((e.disabled = !1),
              e.removeAttribute(`aria-disabled`),
              (e.contentEditable = `false`),
              (e.tabIndex = -1));
          },
        ),
        e.attributeAppliers.enabled
      );
    }
    function P() {
      let e = new n.AttributesBinder();
      return (
        e.bindBooleanAttribute(
          `selectable`,
          (e, t) => {
            e.style.userSelect = t === !1 ? `none` : `text`;
          },
          (e) => {
            e.style.userSelect = ``;
          },
          void 0,
          (e) => `user-select: ${e ? `text` : `none`}`,
        ),
        e.attributeAppliers.selectable
      );
    }
    function F() {
      let e = new n.AttributesBinder();
      return (
        e.bindBooleanAttribute(
          `focused`,
          (e, t) => {
            t ? e.focus() : e.blur();
          },
          (e) => {
            e.blur();
          },
        ),
        e.attributeAppliers.focused
      );
    }
    function I() {
      let e = new n.AttributesBinder();
      return (
        e.bindBooleanAttribute(
          `selectTextOnFocus`,
          (e, t, n) => {
            if (!t) {
              (0, s.replaceEventListener)(
                e,
                n,
                `textview:selectTextOnFocus`,
                `focus`,
                void 0,
              );
              return;
            }
            (0, s.replaceEventListener)(
              e,
              n,
              `textview:selectTextOnFocus`,
              `focus`,
              () => {
                var t;
                (t = e.select) == null || t.call(e);
              },
            );
          },
          (e, t) =>
            (0, s.replaceEventListener)(
              e,
              t,
              `textview:selectTextOnFocus`,
              `focus`,
              void 0,
            ),
        ),
        e.attributeAppliers.selectTextOnFocus
      );
    }
    function R() {
      return {
        apply(e, t, n, r) {
          if (!Array.isArray(t) || t.length !== 2)
            throw Error(`Expected selection to be a two item array`);
          y(e, Number(t[0]), Number(t[1]));
          let i = m(e, r);
          ((i.selectionStart = Number(t[0])), (i.selectionEnd = Number(t[1])));
        },
        reset(e, t, n) {
          y(e, 0, 0);
          let r = m(e, n);
          ((r.selectionStart = 0), (r.selectionEnd = 0));
        },
      };
    }
    function z() {
      let e = new n.AttributesBinder();
      return (
        e.bindStringAttribute(
          `textGravity`,
          (e, t) => {
            e.style.alignContent = t === `bottom` ? `end` : t;
          },
          (e) => {
            e.style.alignContent = ``;
          },
        ),
        e.attributeAppliers.textGravity
      );
    }
    function V() {
      return {
        apply(e, t, n, r) {
          if (typeof t != `function`)
            throw Error(`Expected '${n}' to be a function`);
          let i = () => {
            if ((0, s.getActiveElement)(e) !== e) return;
            b(e, r);
            let n = m(e, r);
            t({
              selectionEnd: n.selectionEnd,
              selectionStart: n.selectionStart,
              text: h(n.value),
            });
          };
          (document.addEventListener(`selectionchange`, i),
            (0, s.setApplierCleanup)(r, `textview:onSelectionChange`, () => {
              document.removeEventListener(`selectionchange`, i);
            }));
        },
        reset(e, t, n) {
          (0, s.setApplierCleanup)(n, `textview:onSelectionChange`, void 0);
        },
      };
    }
    function H(e) {
      (e.bindFunctionAttribute(
        `onWillChange`,
        (e, t, n) => {
          (0, s.replaceEventListener)(
            e,
            n,
            `textview:onWillChange`,
            `beforeinput`,
            (r) => {
              t(T(e, n)) === !1 && r.preventDefault();
            },
          );
        },
        (e, t) =>
          (0, s.replaceEventListener)(
            e,
            t,
            `textview:onWillChange`,
            `beforeinput`,
            void 0,
          ),
      ),
        e.bindFunctionAttribute(
          `onChange`,
          (e, t, n) => {
            (0, s.replaceEventListener)(
              e,
              n,
              `textview:onChange`,
              `input`,
              (r) => {
                S(e, n, r);
                let i = T(e, n);
                (n.onAttributeUpdatedExternally(`value`, i.text), t(i));
              },
            );
          },
          (e, t) =>
            (0, s.replaceEventListener)(
              e,
              t,
              `textview:onChange`,
              `input`,
              void 0,
            ),
        ),
        e.bindFunctionAttribute(
          `onEditBegin`,
          (e, t, n) => {
            (0, s.replaceEventListener)(
              e,
              n,
              `textview:onEditBegin`,
              `focus`,
              () => t(T(e, n)),
            );
          },
          (e, t) =>
            (0, s.replaceEventListener)(
              e,
              t,
              `textview:onEditBegin`,
              `focus`,
              void 0,
            ),
        ),
        e.bindFunctionAttribute(
          `onEditEnd`,
          (e, t, n) => {
            (0, s.replaceEventListener)(
              e,
              n,
              `textview:onEditEnd`,
              `blur`,
              () =>
                t(
                  Object.assign(Object.assign({}, T(e, n)), { reason: `blur` }),
                ),
            );
          },
          (e, t) =>
            (0, s.replaceEventListener)(
              e,
              t,
              `textview:onEditEnd`,
              `blur`,
              void 0,
            ),
        ),
        e.bindFunctionAttribute(
          `onReturn`,
          (e, t, n) => {
            (0, s.replaceEventListener)(
              e,
              n,
              `textview:onReturn`,
              `keydown`,
              (r) => {
                r.key === `Enter` &&
                  (m(e, n).returnType !== `linereturn` && r.preventDefault(),
                  t(T(e, n)));
              },
            );
          },
          (e, t) =>
            (0, s.replaceEventListener)(
              e,
              t,
              `textview:onReturn`,
              `keydown`,
              void 0,
            ),
        ),
        e.bindFunctionAttribute(
          `onWillDelete`,
          (e, t, n) => {
            (0, s.replaceEventListener)(
              e,
              n,
              `textview:onWillDelete`,
              `keydown`,
              (r) => {
                (r.key === `Backspace` || r.key === `Delete`) && t(T(e, n));
              },
            );
          },
          (e, t) =>
            (0, s.replaceEventListener)(
              e,
              t,
              `textview:onWillDelete`,
              `keydown`,
              void 0,
            ),
        ));
    }
    function U() {
      let e = new n.AttributesBinder();
      return (
        e.bindNumberAttribute(
          `numberOfLines`,
          (e, t, n) => {
            if (t <= 0) {
              (e.style.removeProperty(`-webkit-line-clamp`),
                (0, s.setExclusiveModifierClass)(
                  e,
                  n,
                  f,
                  s.LINE_CLAMP_NONE_MODIFIER_CLASS,
                ));
              return;
            }
            (e.style.setProperty(`-webkit-line-clamp`, String(t)),
              (0, s.setExclusiveModifierClass)(
                e,
                n,
                f,
                s.LINE_CLAMP_MODIFIER_CLASS,
              ));
          },
          (e, t) => {
            (e.style.removeProperty(`-webkit-line-clamp`),
              (0, s.setExclusiveModifierClass)(e, t, f, void 0));
          },
          p,
          (e) => {
            if (e <= 0) return ``;
            if (Number.isInteger(e))
              return `display: -webkit-box;\noverflow: hidden;\n-webkit-box-orient: vertical;\n-webkit-line-clamp: ${e}`;
          },
        ),
        e.attributeAppliers.numberOfLines
      );
    }
    function W(e) {
      let t = new n.AttributesBinder();
      return (
        H(t),
        (0, l.bindAccessibilityAttributes)(t, `textbox`),
        t.bindNoOpAttribute(`contentType`),
        t.bindAttribute(`enabled`, j()),
        t.bindAttribute(`focused`, F()),
        t.bindNoOpAttribute(`keyboardAppearance`),
        t.bindNoOpAttribute(`keyboardType`),
        t.bindNoOpAttribute(`allowsSystemTextServices`),
        t.bindAttribute(`numberOfLines`, U()),
        t.bindAttribute(`onSelectionChange`, V()),
        t.bindStringAttribute(
          `placeholder`,
          (e, t, n) => w(e, n, t),
          (e, t) => w(e, t, void 0),
          p,
        ),
        t.bindColorAttribute(
          `placeholderColor`,
          (e, t) =>
            e.style.setProperty(`--valdi-textview-placeholder-color`, t),
          (e) => e.style.removeProperty(`--valdi-textview-placeholder-color`),
          void 0,
          `--valdi-textview-placeholder-color`,
          void 0,
          !1,
          void 0,
        ),
        t.bindNoOpAttribute(`returnKeyText`),
        t.bindNoOpAttribute(`returnKeyType`),
        t.bindStringAttribute(
          `returnType`,
          (e, t, n) => {
            ((m(e, n).returnType = t),
              t === `linereturn`
                ? e.removeAttribute(`enterkeyhint`)
                : e.setAttribute(
                    `enterkeyhint`,
                    t === `continue` || t === `join` ? `enter` : t,
                  ));
          },
          (e, t) => {
            ((m(e, t).returnType = `linereturn`),
              e.removeAttribute(`enterkeyhint`));
          },
        ),
        t.bindAttribute(`selectable`, P()),
        t.bindAttribute(`selectTextOnFocus`, I()),
        t.bindAttribute(`selection`, R()),
        t.bindAttribute(`textGravity`, z()),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.TextViewElementClass = class extends i.ElementClass {
      constructor(e) {
        super(
          `textview`,
          W(e),
          Object.assign(Object.assign({}, e.compositeAttributes), {
            [A.name]: A,
          }),
        );
      }
      populateStyleSheet(e) {
        ((0, s.populateRootViewAttributeStyleSheet)(e, this.cssClassName),
          (0, c.populateTextAttributeStyleSheet)(e, this.cssClassName, !0),
          (0, u.populateTextInputFocusStyleSheet)(e, this.cssClassName),
          e.addModifierClassRule(
            this.cssClassName,
            s.LINE_CLAMP_NONE_MODIFIER_CLASS,
            `overflow: hidden;`,
          ),
          e.addClassRule(
            this.cssClassName,
            `
        font-family: ${s.SYSTEM_FONT_FAMILY};
        outline: none;
        overflow: hidden;
        user-select: text;
        white-space: pre-wrap;
        word-break: normal;
        overflow-wrap: break-word;
      `,
          ),
          e.addRule(
            `.${this.cssClassName} .valdi-textview-background`,
            `
        box-decoration-break: clone;
        -webkit-box-decoration-break: clone;
        position: relative;
      `,
          ),
          e.addRule(
            `.${this.cssClassName} > .valdi-textview-background-wrapper`,
            `
        display: block;
        position: relative;
        white-space: inherit;
        width: 100%;
      `,
          ),
          e.addRule(
            `.${this.cssClassName}[data-valdi-empty='true'][placeholder]::before`,
            `
        color: var(--valdi-textview-placeholder-color, currentColor);
        content: attr(placeholder);
        pointer-events: none;
      `,
          ));
      }
      createElement(e, t) {
        let n = this.onCreateElement();
        return (this.applyCanonicalClass(n), n);
      }
      onCreateElement() {
        let e = document.createElement(`div`);
        return (
          (e.tabIndex = -1),
          (e.contentEditable = `false`),
          (e.value = ``),
          (e.selectionStart = 0),
          (e.selectionEnd = 0),
          (e.setSelectionRange = (t, n) => {
            y(e, t, n);
          }),
          (e.select = () => {
            y(e, 0, e.textContent?.length ?? 0);
          }),
          e
        );
      }
    };
  }),
  ke = i((e, t) => {
    ((t.path = `web_renderer/src/elements/VideoElement`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.VideoElement = void 0),
      (e.VideoElement = class {
        constructor(e, t, n) {
          ((this.element = e),
            (this.isAssetUrlAllowed = t),
            (this.enqueuePostLayoutCallback = n),
            (this.onElementError = () => {
              this.failLoad(this.element.error?.message ?? `Unknown error`);
            }),
            e.addEventListener(`error`, this.onElementError));
        }
        destroy() {
          ((this.onError = void 0),
            this.element.removeEventListener(`error`, this.onElementError),
            this.element.removeAttribute(`src`));
        }
        setOnError(e) {
          ((this.onError = e), this.scheduleErrorCallbackReplay());
        }
        setSource(e) {
          if (this.source !== e) {
            if (
              ((this.source = e),
              (this.errorMessage = void 0),
              (this.notifiedOnError = void 0),
              !e)
            ) {
              this.element.removeAttribute(`src`);
              return;
            }
            if (!this.isAssetUrlAllowed(e)) {
              (this.element.removeAttribute(`src`),
                this.failLoad(`Asset URL is not allowed: ${e}`));
              return;
            }
            this.element.src = e;
          }
        }
        failLoad(e) {
          ((this.errorMessage = e),
            (this.notifiedOnError = void 0),
            this.scheduleErrorCallbackReplay());
        }
        scheduleErrorCallbackReplay() {
          this.enqueuePostLayoutCallback(() => {
            this.errorMessage &&
              this.onError &&
              this.notifiedOnError !== this.onError &&
              ((this.notifiedOnError = this.onError),
              this.onError(this.errorMessage));
          });
        }
      }));
  }),
  Ae = i((e, t) => {
    ((t.path = `web_renderer/src/elements/VideoElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.VideoElementClass = void 0));
    var n = $().getValdiRuntime(),
      r = N(),
      i = L(),
      a = B(),
      o = ke(),
      s = `__videoElementClassState`;
    function c(e) {
      return e instanceof Error ? e.message : String(e);
    }
    function l(e, t) {
      let n = t.getState(s);
      if (n) return n;
      let r = new o.VideoElement(
        e,
        (e) => t.isAssetUrlAllowed(e),
        (e) => t.enqueuePostLayoutCallback(e),
      );
      return (t.setState(s, r), t.addCleanup(() => r.destroy()), r);
    }
    function u(e) {
      let t = new r.AttributesBinder();
      return (
        t.bindAttribute(`src`, {
          layoutDependent: !0,
          apply(e, t, n, r) {
            l(e, r).setSource((0, a.resolveRenderableSrc)(t));
          },
          reset(e, t, n) {
            l(e, n).setSource(void 0);
          },
        }),
        t.bindNumberAttribute(
          `volume`,
          (e, t) => {
            e.volume = Math.max(0, Math.min(1, t));
          },
          (e) => {
            e.volume = 1;
          },
        ),
        t.bindNumberAttribute(
          `playbackRate`,
          (e, t, r) => {
            ((e.playbackRate = t <= 0 ? 1 : t),
              t > 0
                ? e.play().catch((e) => {
                    n.isLoggingEnabled &&
                      console.error(
                        `Valdi web renderer failed to play video on node ${r.id} (video) with playbackRate ${t}: ${c(e)}`,
                      );
                  })
                : e.pause());
          },
          (e) => {
            ((e.playbackRate = 1), e.pause());
          },
        ),
        t.bindNumberAttribute(
          `seekToTime`,
          (e, t) => {
            e.currentTime = t / 1e3;
          },
          (e) => {
            e.currentTime = 0;
          },
        ),
        t.bindFunctionAttribute(
          `onVideoLoaded`,
          (e, t, n) => {
            (0, a.replaceEventListener)(
              e,
              n,
              `video:onVideoLoaded`,
              `loadedmetadata`,
              () => {
                t(Math.round(e.duration * 1e3));
              },
            );
          },
          (e, t) =>
            (0, a.replaceEventListener)(
              e,
              t,
              `video:onVideoLoaded`,
              `loadedmetadata`,
              void 0,
            ),
        ),
        t.bindFunctionAttribute(
          `onBeginPlaying`,
          (e, t, n) => {
            (0, a.replaceEventListener)(
              e,
              n,
              `video:onBeginPlaying`,
              `play`,
              () => t(),
            );
          },
          (e, t) =>
            (0, a.replaceEventListener)(
              e,
              t,
              `video:onBeginPlaying`,
              `play`,
              void 0,
            ),
        ),
        t.bindFunctionAttribute(
          `onError`,
          (e, t, n) => l(e, n).setOnError(t),
          (e, t) => l(e, t).setOnError(void 0),
        ),
        t.bindFunctionAttribute(
          `onCompleted`,
          (e, t, n) => {
            (0, a.replaceEventListener)(
              e,
              n,
              `video:onCompleted`,
              `ended`,
              () => t(),
            );
          },
          (e, t) =>
            (0, a.replaceEventListener)(
              e,
              t,
              `video:onCompleted`,
              `ended`,
              void 0,
            ),
        ),
        t.bindFunctionAttribute(
          `onProgressUpdated`,
          (e, t, n) => {
            let r = window.setInterval(() => {
              e.duration &&
                t(
                  Math.round(e.currentTime * 1e3),
                  Math.round(e.duration * 1e3),
                );
            }, 250);
            (0, a.setApplierCleanup)(n, `video:onProgressUpdated`, () => {
              clearInterval(r);
            });
          },
          (e, t) =>
            (0, a.setApplierCleanup)(t, `video:onProgressUpdated`, void 0),
        ),
        Object.assign(
          Object.assign({}, e.attributeAppliers),
          t.attributeAppliers,
        )
      );
    }
    e.VideoElementClass = class extends i.ElementClass {
      constructor(e) {
        super(`video`, u(e), e.compositeAttributes);
      }
      populateStyleSheet(e) {
        ((0, a.populateRootViewAttributeStyleSheet)(e, this.cssClassName),
          e.addClassRule(
            this.cssClassName,
            `
        display: block;
        object-fit: contain;
        position: relative;
      `,
          ));
      }
      onCreateElement() {
        return document.createElement(`video`);
      }
    };
  }),
  je = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ViewElementAttributes`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.viewCompositeAttributes = e.buildViewAttributeAppliers = void 0));
    var n = N(),
      r = M(),
      i = X(),
      a = Se(),
      o = C(),
      s = B(),
      c = J(),
      l = ve(),
      u = Y(),
      d = `http://www.w3.org/2000/svg`,
      f = `__viewElementClassInteractionState`,
      p = `__viewElementClassMaskState`;
    function m(e) {
      let t = e.getState(f);
      if (t) return t;
      let n = {
        longPressDuration: 500,
        onTapDisabled: !1,
        onDoubleTapDisabled: !1,
        onLongPressDisabled: !1,
        onDragDisabled: !1,
      };
      return (e.setState(f, n), n);
    }
    function h(e) {
      let t = e.getState(p);
      if (t) return t;
      let n = { maskOpacity: 1 };
      return (e.setState(p, n), n);
    }
    function g(e) {
      return e
        .split(`&`)
        .join(`&amp;`)
        .split(`"`)
        .join(`&quot;`)
        .split(`<`)
        .join(`&lt;`);
    }
    function _(e) {
      return Math.max(0, Math.min(1, e));
    }
    function v(e) {
      (e.style.removeProperty(`mask-image`),
        e.style.removeProperty(`-webkit-mask-image`),
        (0, s.setModifierClass)(e, s.MASKED_MODIFIER_CLASS, !1));
    }
    function y(e, t) {
      let n = `<svg xmlns="${d}" viewBox="${g(e.viewBox)}" preserveAspectRatio="${g(e.preserveAspectRatio)}"><rect width="100%" height="100%" fill="white"/><path d="${g(e.d)}" fill="black" fill-opacity="${_(t)}"/></svg>`;
      return `url("data:image/svg+xml,${encodeURIComponent(n)}")`;
    }
    function b(e, t) {
      let n = h(t);
      if (!n.path || !n.path.d) {
        v(e);
        return;
      }
      let r = y(n.path, n.maskOpacity);
      (e.style.setProperty(`mask-image`, r),
        e.style.setProperty(`-webkit-mask-image`, r),
        (0, s.setModifierClass)(e, s.MASKED_MODIFIER_CLASS, !0));
    }
    function x(e, t, n) {
      let r = `touches` in t ? t.touches[0] || t.changedTouches[0] : t,
        i = e.getBoundingClientRect();
      return {
        state: n,
        x: r.clientX - i.left,
        y: r.clientY - i.top,
        absoluteX: r.clientX,
        absoluteY: r.clientY,
        pointerCount: `touches` in t ? t.touches.length : 1,
        pointerLocations: [],
      };
    }
    function S(e, t, n, r, i, a) {
      if (!t) return;
      let o = x(e, r, i),
        s = Number.isFinite(r.timeStamp) ? r.timeStamp : Date.now(),
        c = Math.max((s - a.previousTime) / 1e3, 0.001),
        l = Object.assign(Object.assign({}, o), {
          deltaX: o.x - a.originX,
          deltaY: o.y - a.originY,
          velocityX: i === 0 ? 0 : (o.x - a.previousX) / c,
          velocityY: i === 0 ? 0 : (o.y - a.previousY) / c,
        });
      ((a.previousTime = s),
        (a.previousX = o.x),
        (a.previousY = o.y),
        (!n || n(l)) && (r.preventDefault(), t(l)));
    }
    function w(e, t, n, r, i) {
      if (!t) return;
      let a = x(e, r, i);
      (!n || n(a)) && t(a);
    }
    function T(e, t) {
      let n = m(t);
      if (n.gestureListenersInstalled) return;
      n.gestureListenersInstalled = !0;
      let r = (r) => {
          if (n.suppressNextTap === !0) {
            ((n.suppressNextTap = !1), r.preventDefault());
            return;
          }
          !n.onTapDisabled &&
            !(0, l.isAccessibilityDisabled)(t) &&
            w(e, n.onTap, n.onTapPredicate, r, 2);
        },
        i = (t) => {
          n.onDoubleTapDisabled ||
            w(e, n.onDoubleTap, n.onDoubleTapPredicate, t, 2);
        },
        a = (t) => {
          !n.onLongPressDisabled &&
            n.onLongPress &&
            (n.longPressTimer = window.setTimeout(() => {
              w(e, n.onLongPress, n.onLongPressPredicate, t, 0);
            }, n.longPressDuration));
        },
        o = () => {
          n.longPressTimer !== void 0 &&
            (clearTimeout(n.longPressTimer), (n.longPressTimer = void 0));
        },
        s = (t) => {
          var r;
          if ((a(t), n.onDragDisabled || !n.onDrag)) return;
          ((r = n.documentDragCleanup) == null || r.call(n),
            (n.suppressNextTap = !1));
          let i = x(e, t, 0);
          ((n.dragSession = {
            originX: i.x,
            originY: i.y,
            previousTime: Number.isFinite(t.timeStamp)
              ? t.timeStamp
              : Date.now(),
            previousX: i.x,
            previousY: i.y,
          }),
            S(e, n.onDrag, n.onDragPredicate, t, 0, n.dragSession));
          let o = e.ownerDocument;
          typeof o?.addEventListener == `function` &&
            typeof o.removeEventListener == `function` &&
            (o.addEventListener(`mousemove`, u),
            o.addEventListener(`mouseup`, c),
            o.addEventListener(`touchmove`, u),
            o.addEventListener(`touchend`, c),
            o.addEventListener(`touchcancel`, c),
            (n.documentDragCleanup = () => {
              (o.removeEventListener(`mousemove`, u),
                o.removeEventListener(`mouseup`, c),
                o.removeEventListener(`touchmove`, u),
                o.removeEventListener(`touchend`, c),
                o.removeEventListener(`touchcancel`, c),
                (n.documentDragCleanup = void 0));
            }));
        },
        c = (t) => {
          var r;
          o();
          let i = n.dragSession;
          ((n.dragSession = void 0),
            (r = n.documentDragCleanup) == null || r.call(n),
            !n.onDragDisabled &&
              i !== void 0 &&
              S(e, n.onDrag, n.onDragPredicate, t, 2, i));
        },
        u = (t) => {
          if (`buttons` in t && t.buttons !== 1) return;
          let r = n.dragSession;
          if (!n.onDragDisabled && r !== void 0) {
            if (r.lastEvent === t) return;
            r.lastEvent = t;
            let i = x(e, t, 1);
            ((Math.abs(i.x - r.originX) > 3 || Math.abs(i.y - r.originY) > 3) &&
              (n.suppressNextTap = !0),
              S(e, n.onDrag, n.onDragPredicate, t, 1, r));
          }
        };
      (e.addEventListener(`click`, r),
        e.addEventListener(`dblclick`, i),
        e.addEventListener(`mousedown`, s),
        e.addEventListener(`touchstart`, s),
        e.addEventListener(`mouseup`, c),
        e.addEventListener(`mouseleave`, o),
        e.addEventListener(`touchend`, c),
        e.addEventListener(`touchcancel`, c),
        e.addEventListener(`touchmove`, o),
        e.addEventListener(`mousemove`, u),
        e.addEventListener(`touchmove`, u),
        t.addCleanup(() => {
          var t;
          (e.removeEventListener(`click`, r),
            e.removeEventListener(`dblclick`, i),
            e.removeEventListener(`mousedown`, s),
            e.removeEventListener(`touchstart`, s),
            e.removeEventListener(`mouseup`, c),
            e.removeEventListener(`mouseleave`, o),
            e.removeEventListener(`touchend`, c),
            e.removeEventListener(`touchcancel`, c),
            e.removeEventListener(`touchmove`, o),
            e.removeEventListener(`mousemove`, u),
            e.removeEventListener(`touchmove`, u),
            (n.dragSession = void 0),
            (t = n.documentDragCleanup) == null || t.call(n),
            o());
        }));
    }
    function E(e, t) {
      let n = m(t).touchAreaExtension ?? {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      };
      n.top > 0 || n.right > 0 || n.bottom > 0 || n.left > 0
        ? (e.setAttribute(`data-touch-ext`, ``),
          e.style.setProperty(`--touch-ext-top`, `${n.top}px`),
          e.style.setProperty(`--touch-ext-right`, `${n.right}px`),
          e.style.setProperty(`--touch-ext-bottom`, `${n.bottom}px`),
          e.style.setProperty(`--touch-ext-left`, `${n.left}px`))
        : (e.removeAttribute(`data-touch-ext`),
          e.style.removeProperty(`--touch-ext-top`),
          e.style.removeProperty(`--touch-ext-right`),
          e.style.removeProperty(`--touch-ext-bottom`),
          e.style.removeProperty(`--touch-ext-left`));
    }
    function D(e, t, n, r) {
      let i = m(t);
      ((i.touchAreaExtension ??= { top: 0, right: 0, bottom: 0, left: 0 }),
        (i.touchAreaExtension[n] = r),
        E(e, t));
    }
    function O(e, t) {
      let n = e.trim();
      if (!n) return ``;
      let r = (0, o.readWhitespaceSeparatedToken)(n, 0);
      if (!r) return ``;
      let i =
        r.token === `complex`
          ? (0, o.readWhitespaceSeparatedToken)(n, r.nextIndex)
          : r;
      if (!i) return n;
      let a = (0, o.readWhitespaceSeparatedToken)(n, i.nextIndex),
        s = a ? (0, o.readWhitespaceSeparatedToken)(n, a.nextIndex) : void 0;
      if (!a || !s) return n;
      let c = (0, o.skipCssWhitespace)(n, s.nextIndex);
      if (
        c >= n.length ||
        !(0, o.isPlainCssNumber)(i.token) ||
        !(0, o.isPlainCssNumber)(a.token) ||
        !(0, o.isPlainCssNumber)(s.token)
      )
        return n;
      let l = t.resolveColor(n.slice(c));
      return `${Number(i.token)}px ${Number(a.token)}px ${Number(s.token)}px ${l}`;
    }
    function k(e) {
      let t = (0, c.getViewPresentationState)(e);
      e.setViewAttributeStyle(
        `box-shadow`,
        t.boxShadow && !t.slowClipping ? O(t.boxShadow, e) : ``,
      );
    }
    function A(e, t) {
      let n = (0, c.getViewPresentationState)(t);
      ((0, c.applyViewOverflow)(e, n),
        (0, c.getViewPaintElement)(t) &&
          (e.style.borderRadius = n.slowClipping
            ? (n.borderRadiusCss ?? ``)
            : ``));
    }
    function j() {
      return {
        colorDependent: !0,
        apply(e, t, n, r) {
          if (typeof t != `string`)
            throw Error(`Expected '${n}' to be a string`);
          let i = (0, c.getViewPresentationState)(r);
          ((i.boxShadow = t), k(r));
        },
        reset(e, t, n) {
          let r = (0, c.getViewPresentationState)(n);
          ((r.boxShadow = void 0), k(n));
        },
      };
    }
    function P(e) {
      if (e == null) return { value: 0, unit: `px` };
      if (typeof e == `number`) {
        if (Number.isFinite(e)) return { value: e, unit: `px` };
      } else if (typeof e == `string`) {
        let t = e.trim(),
          n = `px`;
        t.endsWith(`%`)
          ? ((t = t.slice(0, -1)), (n = `%`))
          : (t.endsWith(`px`) || t.endsWith(`pt`)) && (t = t.slice(0, -2));
        let r = Number(t);
        if (t.length > 0 && Number.isFinite(r)) return { value: r, unit: n };
      }
      throw Error(
        `Expected translation to use a unitless, px, pt, or percent dimension`,
      );
    }
    function F(e, t) {
      return e == null ? t : (0, r.parseNumber)(e, `transform`);
    }
    function I(e) {
      return {
        transformOrigin: typeof e[0] == `string` ? e[0] : void 0,
        transform: typeof e[1] == `string` && e[1].length > 0 ? e[1] : void 0,
        translationX: P(e[2]),
        translationY: P(e[3]),
        scaleX: F(e[4], 1),
        scaleY: F(e[5], 1),
        rotation: F(e[6], 0),
        rotationX: F(e[7], 0),
        rotationY: F(e[8], 0),
        perspective:
          e[9] === void 0 || e[9] === null
            ? void 0
            : (0, r.parseNumber)(e[9], `perspective`),
      };
    }
    function L(e) {
      return `${e.value}${e.unit}`;
    }
    function R(e) {
      return [
        e.transformOrigin,
        e.transform,
        L(e.translationX),
        L(e.translationY),
        e.scaleX,
        e.scaleY,
        e.rotation,
        e.rotationX,
        e.rotationY,
        e.perspective,
      ];
    }
    function z(e, t) {
      if (((e.style.transformOrigin = t.transformOrigin ?? ``), t.transform)) {
        e.style.transform = t.transform;
        return;
      }
      let n = [];
      if (
        ((t.translationX.value !== 0 || t.translationY.value !== 0) &&
          n.push(`translate(${L(t.translationX)}, ${L(t.translationY)})`),
        t.rotationX !== 0 || t.rotationY !== 0 || t.perspective !== void 0)
      ) {
        if (t.perspective !== void 0) {
          if (!Number.isFinite(t.perspective) || t.perspective <= 0)
            throw Error(`perspective must be a finite positive distance`);
          n.push(`perspective(${t.perspective}px)`);
        }
        (n.push(`rotateX(${t.rotationX}rad)`),
          n.push(`rotateY(${t.rotationY}rad)`),
          n.push(`rotateZ(${t.rotation}rad)`),
          n.push(`scale(${t.scaleX}, ${t.scaleY})`),
          (e.style.transform = n.join(` `)));
        return;
      }
      ((t.scaleX !== 1 || t.scaleY !== 1) &&
        n.push(`scale(${t.scaleX}, ${t.scaleY})`),
        t.rotation !== 0 && n.push(`rotate(${t.rotation}rad)`),
        (e.style.transform = n.join(` `)));
    }
    function V(e, t) {
      let n = e.unit;
      if (e.unit !== t.unit) {
        if (e.value === 0) n = t.unit;
        else if (t.value !== 0) return;
      }
      return (r) => ({ value: e.value + (t.value - e.value) * r, unit: n });
    }
    function H(e, t) {
      return (
        e.translationX.value !== t.translationX.value ||
        e.translationY.value !== t.translationY.value ||
        e.scaleX !== t.scaleX ||
        e.scaleY !== t.scaleY ||
        e.rotation !== t.rotation ||
        e.rotationX !== t.rotationX ||
        e.rotationY !== t.rotationY ||
        e.perspective !== t.perspective
      );
    }
    var U = {
      name: `transformComposite`,
      parts: [
        { name: `transformOrigin`, optional: !0 },
        { name: `transform`, optional: !0 },
        { name: `translationX`, optional: !0 },
        { name: `translationY`, optional: !0 },
        {
          name: `scaleX`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseNumber)(t, n),
        },
        {
          name: `scaleY`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseNumber)(t, n),
        },
        {
          name: `rotation`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseNumber)(t, n),
        },
        {
          name: `rotationX`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseNumber)(t, n),
        },
        {
          name: `rotationY`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseNumber)(t, n),
        },
        {
          name: `perspective`,
          optional: !0,
          parse: (e, t, n) => (0, r.parseNumber)(t, n),
        },
      ],
      apply(e, t) {
        z(e, I(t));
      },
      reset(e) {
        ((e.style.transform = ``), (e.style.transformOrigin = ``));
      },
      animationMinimumVisibleChange: n.MIN_VISIBLE_CHANGE_PIXEL,
      makeAnimationInterpolator(e, t, n) {
        if (n != null && !Array.isArray(n)) return;
        let r = I(Array.isArray(t) ? t : []),
          i = I(Array.isArray(n) ? n : []);
        if (
          r.transform !== i.transform ||
          r.transform ||
          i.transform ||
          !H(r, i)
        )
          return;
        let a = V(r.translationX, i.translationX),
          o = V(r.translationY, i.translationY);
        if (!a || !o) return;
        let s = r.perspective === void 0 ? 0 : 1 / r.perspective,
          c = i.perspective === void 0 ? 0 : 1 / i.perspective;
        return (e) => {
          let t = s + (c - s) * e;
          return R({
            transformOrigin: i.transformOrigin,
            transform: i.transform,
            translationX: a(e),
            translationY: o(e),
            scaleX: r.scaleX + (i.scaleX - r.scaleX) * e,
            scaleY: r.scaleY + (i.scaleY - r.scaleY) * e,
            rotation: r.rotation + (i.rotation - r.rotation) * e,
            rotationX: r.rotationX + (i.rotationX - r.rotationX) * e,
            rotationY: r.rotationY + (i.rotationY - r.rotationY) * e,
            perspective: t > 0 ? 1 / t : void 0,
          });
        };
      },
    };
    function W() {
      let e = new n.AttributesBinder();
      return (
        (0, u.bindFocusAttributes)(e),
        e.bindNumberAttribute(
          `touchAreaExtension`,
          (e, t, n) => {
            ((m(n).touchAreaExtension = {
              top: t,
              right: t,
              bottom: t,
              left: t,
            }),
              E(e, n));
          },
          (e, t) => {
            ((m(t).touchAreaExtension = {
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
            }),
              E(e, t));
          },
        ),
        e.bindNumberAttribute(
          `touchAreaExtensionTop`,
          (e, t, n) => D(e, n, `top`, t),
          (e, t) => D(e, t, `top`, 0),
        ),
        e.bindNumberAttribute(
          `touchAreaExtensionRight`,
          (e, t, n) => D(e, n, `right`, t),
          (e, t) => D(e, t, `right`, 0),
        ),
        e.bindNumberAttribute(
          `touchAreaExtensionBottom`,
          (e, t, n) => D(e, n, `bottom`, t),
          (e, t) => D(e, t, `bottom`, 0),
        ),
        e.bindNumberAttribute(
          `touchAreaExtensionLeft`,
          (e, t, n) => D(e, n, `left`, t),
          (e, t) => D(e, t, `left`, 0),
        ),
        e.bindColorAttribute(
          `background`,
          (e, t, n) => {
            n.setViewAttributeStyle(
              `background`,
              (0, r.resolveValdiGradientAngles)(t),
            );
          },
          (e, t) => {
            t.setViewAttributeStyle(`background`, ``);
          },
          void 0,
          `background`,
          void 0,
          !0,
          void 0,
        ),
        e.bindAnimatableColorAttribute(
          `backgroundColor`,
          `transparent`,
          n.MIN_VISIBLE_CHANGE_COLOR,
          (e, t, n) => {
            n.setViewAttributeStyle(`background-color`, t);
          },
          (e, t) => {
            t.setViewAttributeStyle(`background-color`, ``);
          },
          `background-color`,
          void 0,
          !0,
          void 0,
        ),
        e.bindAttribute(`borderWidth`, {
          apply(e, t, n, i) {
            let a = (0, r.parseCssLength)(t, n);
            i.setViewAttributeStyle(`border-width`, a);
          },
          reset(e, t, n) {
            n.setViewAttributeStyle(`border-width`, ``);
          },
        }),
        e.bindAttribute(
          `borderRadius`,
          (0, i.createBorderRadiusAttributeApplier)(!1),
        ),
        e.bindAnimatableColorAttribute(
          `borderColor`,
          `transparent`,
          n.MIN_VISIBLE_CHANGE_COLOR,
          (e, t, n) => {
            n.setViewAttributeStyle(`border-color`, t);
          },
          (e, t) => {
            t.setViewAttributeStyle(`border-color`, ``);
          },
          `border-color`,
          void 0,
          !0,
          void 0,
        ),
        e.bindAttribute(`border`, (0, s.borderAttributeApplier)()),
        e.bindStringAttribute(
          `borderStyle`,
          (e, t, n) => {
            n.setViewAttributeStyle(`border-style`, t);
          },
          (e, t) => {
            t.setViewAttributeStyle(`border-style`, ``);
          },
        ),
        e.bindAttribute(`boxShadow`, j()),
        e.bindAnimatableColorAttribute(
          `color`,
          `black`,
          n.MIN_VISIBLE_CHANGE_COLOR,
          (e, t) => {
            e.style.color = t;
          },
          (e) => {
            e.style.color = ``;
          },
          `color`,
          void 0,
          !1,
          void 0,
        ),
        e.bindAnimatableNumberAttribute(
          `opacity`,
          1,
          n.MIN_VISIBLE_CHANGE_ALPHA,
          (e, t) => {
            e.style.opacity = String(t);
          },
          (e) => {
            e.style.opacity = ``;
          },
        ),
        e.bindStyleValueAttribute(`cursor`, `cursor`),
        e.bindFunctionAttribute(
          `onHover`,
          (e, t, n) => {
            ((0, s.replaceEventListener)(
              e,
              n,
              `view:onHoverEnter`,
              `mouseenter`,
              () => t(!0),
            ),
              (0, s.replaceEventListener)(
                e,
                n,
                `view:onHoverLeave`,
                `mouseleave`,
                () => t(!1),
              ));
          },
          (e, t) => {
            ((0, s.replaceEventListener)(
              e,
              t,
              `view:onHoverEnter`,
              `mouseenter`,
              void 0,
            ),
              (0, s.replaceEventListener)(
                e,
                t,
                `view:onHoverLeave`,
                `mouseleave`,
                void 0,
              ));
          },
        ),
        e.bindBooleanAttribute(
          `touchEnabled`,
          (e, t) => {
            e.style.pointerEvents = t ? `auto` : `none`;
          },
          (e) => {
            e.style.pointerEvents = ``;
          },
        ),
        e.bindBooleanAttribute(
          `slowClipping`,
          (e, t, n) => {
            (((0, c.getViewPresentationState)(n).slowClipping = t),
              (0, s.setModifierClass)(e, s.SLOW_CLIPPING_MODIFIER_CLASS, t),
              k(n),
              A(e, n));
          },
          (e, t) => {
            (((0, c.getViewPresentationState)(t).slowClipping = !1),
              (0, s.setModifierClass)(e, s.SLOW_CLIPPING_MODIFIER_CLASS, !1),
              k(t),
              A(e, t));
          },
        ),
        e.bindBooleanAttribute(
          `hitTest`,
          (e, t) => {
            e.style.pointerEvents = t ? `auto` : `none`;
          },
          (e) => {
            e.style.pointerEvents = ``;
          },
        ),
        e.bindFunctionAttribute(
          `onTouch`,
          (e, t, n) => {
            ((0, s.replaceEventListener)(
              e,
              n,
              `view:onTouchStart`,
              `touchstart`,
              (n) => t(x(e, n, 0)),
            ),
              (0, s.replaceEventListener)(
                e,
                n,
                `view:onTouchMove`,
                `touchmove`,
                (n) => t(x(e, n, 1)),
              ),
              (0, s.replaceEventListener)(
                e,
                n,
                `view:onTouchEnd`,
                `touchend`,
                (n) => t(x(e, n, 2)),
              ),
              (0, s.replaceEventListener)(
                e,
                n,
                `view:onTouchCancel`,
                `touchcancel`,
                (n) => t(x(e, n, 2)),
              ));
          },
          (e, t) => {
            ((0, s.replaceEventListener)(
              e,
              t,
              `view:onTouchStart`,
              `touchstart`,
              void 0,
            ),
              (0, s.replaceEventListener)(
                e,
                t,
                `view:onTouchMove`,
                `touchmove`,
                void 0,
              ),
              (0, s.replaceEventListener)(
                e,
                t,
                `view:onTouchEnd`,
                `touchend`,
                void 0,
              ),
              (0, s.replaceEventListener)(
                e,
                t,
                `view:onTouchCancel`,
                `touchcancel`,
                void 0,
              ));
          },
        ),
        e.bindFunctionAttribute(
          `onTouchStart`,
          (e, t, n) => {
            (0, s.replaceEventListener)(
              e,
              n,
              `view:onTouchStartOnly`,
              `touchstart`,
              (n) => t(x(e, n, 0)),
            );
          },
          (e, t) => {
            (0, s.replaceEventListener)(
              e,
              t,
              `view:onTouchStartOnly`,
              `touchstart`,
              void 0,
            );
          },
        ),
        e.bindFunctionAttribute(
          `onTouchEnd`,
          (e, t, n) => {
            (0, s.replaceEventListener)(
              e,
              n,
              `view:onTouchEndOnly`,
              `touchend`,
              (n) => t(x(e, n, 2)),
            );
          },
          (e, t) => {
            (0, s.replaceEventListener)(
              e,
              t,
              `view:onTouchEndOnly`,
              `touchend`,
              void 0,
            );
          },
        ),
        e.bindNumberAttribute(
          `onTouchDelayDuration`,
          (e, t, n) => {
            m(n).longPressDuration = t;
          },
          (e, t) => {
            m(t).longPressDuration = 500;
          },
        ),
        e.bindBooleanAttribute(
          `onTapDisabled`,
          (e, t, n) => {
            ((m(n).onTapDisabled = t),
              T(e, n),
              (0, l.updateAccessibilityFocus)(e, n));
          },
          (e, t) => {
            ((m(t).onTapDisabled = !1), (0, l.updateAccessibilityFocus)(e, t));
          },
        ),
        e.bindFunctionAttribute(
          `onTap`,
          (e, t, n) => {
            let r = m(n);
            ((r.onTap = t),
              (0, s.setModifierClass)(e, s.TAPPABLE_MODIFIER_CLASS, !0),
              T(e, n),
              (0, l.updateAccessibilityFocus)(e, n));
          },
          (e, t) => {
            ((m(t).onTap = void 0),
              (0, s.setModifierClass)(e, s.TAPPABLE_MODIFIER_CLASS, !1),
              (0, l.updateAccessibilityFocus)(e, t));
          },
        ),
        e.bindFunctionAttribute(
          `onTapPredicate`,
          (e, t, n) => {
            ((m(n).onTapPredicate = t), T(e, n));
          },
          (e, t) => {
            m(t).onTapPredicate = void 0;
          },
        ),
        e.bindBooleanAttribute(
          `onDoubleTapDisabled`,
          (e, t, n) => {
            ((m(n).onDoubleTapDisabled = t), T(e, n));
          },
          (e, t) => {
            m(t).onDoubleTapDisabled = !1;
          },
        ),
        e.bindFunctionAttribute(
          `onDoubleTap`,
          (e, t, n) => {
            ((m(n).onDoubleTap = t), T(e, n));
          },
          (e, t) => {
            m(t).onDoubleTap = void 0;
          },
        ),
        e.bindFunctionAttribute(
          `onDoubleTapPredicate`,
          (e, t, n) => {
            ((m(n).onDoubleTapPredicate = t), T(e, n));
          },
          (e, t) => {
            m(t).onDoubleTapPredicate = void 0;
          },
        ),
        e.bindNumberAttribute(
          `longPressDuration`,
          (e, t, n) => {
            ((m(n).longPressDuration = t), T(e, n));
          },
          (e, t) => {
            m(t).longPressDuration = 500;
          },
        ),
        e.bindBooleanAttribute(
          `onLongPressDisabled`,
          (e, t, n) => {
            ((m(n).onLongPressDisabled = t), T(e, n));
          },
          (e, t) => {
            m(t).onLongPressDisabled = !1;
          },
        ),
        e.bindFunctionAttribute(
          `onLongPress`,
          (e, t, n) => {
            ((m(n).onLongPress = t), T(e, n));
          },
          (e, t) => {
            m(t).onLongPress = void 0;
          },
        ),
        e.bindFunctionAttribute(
          `onLongPressPredicate`,
          (e, t, n) => {
            ((m(n).onLongPressPredicate = t), T(e, n));
          },
          (e, t) => {
            m(t).onLongPressPredicate = void 0;
          },
        ),
        e.bindBooleanAttribute(
          `onDragDisabled`,
          (e, t, n) => {
            ((m(n).onDragDisabled = t), T(e, n));
          },
          (e, t) => {
            m(t).onDragDisabled = !1;
          },
        ),
        e.bindFunctionAttribute(
          `onDrag`,
          (e, t, n) => {
            ((m(n).onDrag = t), T(e, n));
          },
          (e, t) => {
            m(t).onDrag = void 0;
          },
        ),
        e.bindFunctionAttribute(
          `onDragPredicate`,
          (e, t, n) => {
            ((m(n).onDragPredicate = t), T(e, n));
          },
          (e, t) => {
            m(t).onDragPredicate = void 0;
          },
        ),
        e.bindNoOpAttribute(`onPinchDisabled`),
        e.bindNoOpAttribute(`onPinch`),
        e.bindNoOpAttribute(`onPinchPredicate`),
        e.bindNoOpAttribute(`onRotateDisabled`),
        e.bindNoOpAttribute(`onRotate`),
        e.bindNoOpAttribute(`onRotatePredicate`),
        e.bindBooleanAttribute(
          `canAlwaysScrollHorizontal`,
          (e, t) => {
            e.style.overflowX = t ? `scroll` : `auto`;
          },
          (e) => {
            e.style.overflowX = ``;
          },
        ),
        e.bindBooleanAttribute(
          `canAlwaysScrollVertical`,
          (e, t) => {
            e.style.overflowY = t ? `scroll` : `auto`;
          },
          (e) => {
            e.style.overflowY = ``;
          },
        ),
        e.bindNumberAttribute(
          `maskOpacity`,
          (e, t, n) => {
            ((h(n).maskOpacity = t), b(e, n));
          },
          (e, t) => {
            ((h(t).maskOpacity = 1), b(e, t));
          },
        ),
        e.bindAttribute(`maskPath`, {
          apply(e, t, n, r) {
            let i = h(r);
            ((i.path =
              typeof t == `string`
                ? { d: t, viewBox: `0 0 1 1`, preserveAspectRatio: `none` }
                : (0, a.isGeometricPathValue)(t)
                  ? (0, a.geometricPathToSvgPath)(t)
                  : void 0),
              b(e, r));
          },
          reset(e, t, n) {
            ((h(n).path = void 0), b(e, n));
          },
        }),
        e.bindNoOpAttribute(`filterTouchesWhenObscured`),
        e.attributeAppliers
      );
    }
    ((e.buildViewAttributeAppliers = W),
      (e.viewCompositeAttributes = { transformComposite: U }));
  }),
  Me = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ViewElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ViewElementClass = void 0));
    var n = B(),
      r = ye(),
      i = je(),
      a = J(),
      o = ge(),
      s = Y(),
      c = { x: 0, y: 0 },
      l = class {
        constructor(e) {
          ((this.elements = e),
            (this.originalScales = e.map((e) =>
              e.style.getPropertyValue(`scale`),
            )));
        }
        apply(e, t) {
          for (let n of this.elements)
            n.style.setProperty(`scale`, `${e} ${t}`);
          return c;
        }
        reset() {
          for (let e = 0; e < this.elements.length; e++) {
            let t = this.originalScales[e];
            t
              ? this.elements[e].style.setProperty(`scale`, t)
              : this.elements[e].style.removeProperty(`scale`);
          }
        }
      },
      u = class {
        constructor(e, t, n, r) {
          ((this.element = e),
            (this.finalWidth = t),
            (this.finalHeight = n),
            (this.paintApplier = r),
            (this.originalClipPath = e.style.clipPath));
        }
        apply(e, t) {
          var n;
          (n = this.paintApplier) == null || n.apply(e, t);
          let r = Math.max(0, this.finalWidth * (1 - Math.min(1, e))),
            i = Math.max(0, this.finalHeight * (1 - Math.min(1, t)));
          return (
            (this.element.style.clipPath = `inset(0px ${r}px ${i}px 0px)`),
            c
          );
        }
        reset() {
          var e;
          ((e = this.paintApplier) == null || e.reset(),
            (this.element.style.clipPath = this.originalClipPath));
        }
      };
    e.ViewElementClass = class extends r.LayoutElementClass {
      constructor(e, t, n) {
        super(
          e,
          Object.assign(
            Object.assign({}, (0, i.buildViewAttributeAppliers)()),
            t,
          ),
          Object.assign(Object.assign({}, i.viewCompositeAttributes), n),
        );
      }
      populateStyleSheet(e) {
        (super.populateStyleSheet(e),
          this.populatePaintStyleSheet(e, this.cssClassName));
      }
      populatePaintStyleSheet(e, t) {
        ((0, n.populatePaintViewAttributeStyleSheet)(e, t),
          (0, s.populateFocusStyleSheet)(e, t),
          e.addRule(
            `.${t}:has(> .valdi-paint)`,
            `
        isolation: isolate;
      `,
          ),
          e.addRule(
            `.${t} > .valdi-paint`,
            `
        inset: 0;
        pointer-events: none;
        position: absolute;
        transform-origin: 0 0;
      `,
          ),
          e.addRule(`.${t} > .valdi-paint-background`, `z-index: -1;`),
          e.addRule(
            `.${t} > .valdi-paint-foreground`,
            `box-sizing: border-box; z-index: 2147483647;`,
          ));
      }
      createViewAttributeElement(e, t) {
        return (
          (this.backgroundPaintTemplate ??= this.createPaintTemplate(
            `valdi-paint-background`,
          )),
          (this.foregroundPaintTemplate ??= this.createPaintTemplate(
            `valdi-paint-foreground`,
          )),
          new o.ViewPaintElements(
            e,
            this.backgroundPaintTemplate,
            this.foregroundPaintTemplate,
            t,
          )
        );
      }
      getViewAttributeCSSSelectorSuffix(e) {
        return (0, o.getViewPaintCSSSelectorSuffix)(e);
      }
      createPaintTemplate(e) {
        let t = document.createElement(`div`);
        return (
          t.setAttribute(`aria-hidden`, `true`),
          t.classList.add(`valdi-paint`, e),
          t
        );
      }
      makeLayoutAnimationSizeApplier(e, t, n, r) {
        let i = (0, a.getViewPaintElement)(t),
          o = (0, a.getViewForegroundPaintElement)(t),
          s = [];
        (i && s.push(i), o && s.push(o));
        let c = s.length > 0 ? new l(s) : void 0;
        return (0, a.getViewPresentationState)(t).slowClipping
          ? new u(e, n, r, c)
          : c;
      }
    };
  }),
  Ne = i((e, t) => {
    ((t.path = `web_renderer/src/elements/WebViewElementClass`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.WebViewElementClass = void 0));
    var n = $().getValdiRuntime(),
      r = L(),
      i = B();
    function a() {
      return {
        apply(e, t, r, a) {
          let o = e.querySelector(`iframe`),
            s = t;
          if (
            o === null ||
            typeof s?.attachWebView != `function` ||
            typeof s.detachWebView != `function`
          ) {
            (n.isLoggingEnabled &&
              console.warn(
                `The Valdi browser WebView requires an iframe-backed browser controller.`,
              ),
              (0, i.setApplierCleanup)(a, `webview:controller`, void 0));
            return;
          }
          let c = s;
          (c.attachWebView(o),
            (0, i.setApplierCleanup)(a, `webview:controller`, () =>
              c.detachWebView(o),
            ));
        },
        reset(e, t, n) {
          (0, i.setApplierCleanup)(n, `webview:controller`, void 0);
        },
      };
    }
    e.WebViewElementClass = class extends r.ElementClass {
      constructor(e) {
        super(
          `webview`,
          Object.assign(Object.assign({}, e.attributeAppliers), {
            controller: a(),
          }),
          e.compositeAttributes,
        );
      }
      populateStyleSheet(e) {
        ((0, i.populateBaseViewElementStyleSheet)(e, this.cssClassName),
          e.addRule(
            `.${this.cssClassName} > iframe`,
            `
        border: 0;
        flex-grow: 1;
        height: 100%;
        min-height: 0;
        min-width: 0;
        width: 100%;
      `,
          ));
      }
      onCreateElement() {
        let e = (0, i.createBaseElement)(`div`),
          t = document.createElement(`iframe`);
        return (
          (t.title = `Valdi embedded application`),
          t.setAttribute(`sandbox`, `allow-scripts allow-forms`),
          e.appendChild(t),
          e
        );
      }
    };
  }),
  Pe = i((e, t) => {
    ((t.path = `web_renderer/src/elements/ElementClassRegistry`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.registerElementClassAlias = e.getElementClassForViewClass = void 0));
    var n = ie(),
      r = ae(),
      i = se(),
      a = ce(),
      o = le(),
      s = ue(),
      c = re(),
      l = _e(),
      u = ye(),
      d = be(),
      f = Ce(),
      p = we(),
      m = Te(),
      h = Ee(),
      g = De(),
      _ = Oe(),
      v = Ae(),
      y = Me(),
      b = Ne(),
      x = new u.LayoutElementClass(`layout`, {}, {}),
      S = new y.ViewElementClass(`view`, {}, {}),
      C = new l.LabelElementClass(S),
      w = new d.ScrollElementClass(S),
      T = new c.ImageElementClass(S),
      E = new n.AnimatedImageElementClass(T),
      D = new h.TextFieldElementClass(C),
      O = new _.TextViewElementClass(D),
      k = new v.VideoElementClass(S),
      A = new p.SpinnerElementClass(S),
      j = new m.TextAnimationGroupElementClass(x),
      M = new g.TextSelectionGroupElementClass(S),
      N = new i.CustomViewElementClass(S),
      P = new f.ShapeElementClass(S),
      F = new r.BlurElementClass(S),
      I = new o.GlassElementClass(S),
      L = new s.GlassGroupElementClass(S),
      R = new b.WebViewElementClass(S),
      z = new a.DatePickerElementClass(S),
      B = new Map([
        [`layout`, x],
        [`Layout`, x],
        [`view`, S],
        [`SCValdiView`, S],
        [`textanimationgroup`, j],
        [`SCValdiTextAnimationGroup`, j],
        [`textselectiongroup`, M],
        [`SCValdiTextSelectionGroup`, M],
        [`label`, C],
        [`SCValdiLabel`, C],
        [`scroll`, w],
        [`SCValdiScrollView`, w],
        [`image`, T],
        [`animatedimage`, E],
        [`SCValdiAnimatedContentView`, E],
        [`SCValdiImageView`, T],
        [`textfield`, D],
        [`SCValdiTextField`, D],
        [`textview`, O],
        [`SCValdiTextView`, O],
        [`video`, k],
        [`SCValdiVideoView`, k],
        [`spinner`, A],
        [`SCValdiSpinnerView`, A],
        [`custom-view`, N],
        [`shape`, P],
        [`SCValdiShapeView`, P],
        [`blur`, F],
        [`SCValdiBlurView`, F],
        [`glass`, I],
        [`SCValdiGlassView`, I],
        [`glassgroup`, L],
        [`SCValdiGlassContainerView`, L],
        [`webview`, R],
        [`SCValdiWebView`, R],
        [`SCValdiDatePicker`, z],
      ]);
    function V(e) {
      return B.get(e);
    }
    e.getElementClassForViewClass = V;
    function H(e, t) {
      B.set(e, t);
    }
    e.registerElementClassAlias = H;
  }),
  Fe = i((e, t) => {
    ((t.path = `web_renderer/src/utils/IndexedRecord`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.IndexedRecord = void 0),
      (e.IndexedRecord = class {
        constructor() {
          ((this.values = {}), (this.keyIndexes = {}), (this.recordKeys = []));
        }
        get length() {
          return this.recordKeys.length;
        }
        get empty() {
          return this.recordKeys.length === 0;
        }
        get keys() {
          return this.recordKeys;
        }
        get(e) {
          return this.values[e];
        }
        set(e, t) {
          (this.keyIndexes[e] === void 0 &&
            ((this.keyIndexes[e] = this.recordKeys.length),
            this.recordKeys.push(e)),
            (this.values[e] = t));
        }
        remove(e) {
          let t = this.keyIndexes[e];
          if (t === void 0) return;
          let n = this.recordKeys.length - 1,
            r = this.recordKeys[n];
          (this.recordKeys.pop(),
            t !== n && ((this.recordKeys[t] = r), (this.keyIndexes[r] = t)),
            (this.keyIndexes[e] = void 0),
            (this.values[e] = void 0));
        }
        pop() {
          if (this.recordKeys.length === 0) return;
          let e = this.recordKeys.length - 1,
            t = this.recordKeys[e],
            n = this.values[t];
          return (
            this.recordKeys.pop(),
            (this.keyIndexes[t] = void 0),
            (this.values[t] = void 0),
            n
          );
        }
        clear() {
          let e = this.recordKeys;
          for (let t = 0; t < e.length; t++) {
            let n = e[t];
            ((this.keyIndexes[n] = void 0), (this.values[n] = void 0));
          }
          e.length = 0;
        }
      }));
  }),
  Ie = i((e, t) => {
    ((t.path = `web_renderer/src/attributes/AttributeAnimation`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.AttributeAnimation = void 0));
    var n = $().getValdiRuntime(),
      r = P();
    e.AttributeAnimation = class extends r.KeyAnimation {
      constructor(e, t, n, r, i, a, o, s, c, l) {
        (super(n),
          (this.startValue = e),
          (this.endValue = t),
          (this.interpolate = r),
          (this.definition = i),
          (this.key = a),
          (this.element = o),
          (this.context = s),
          (this.resetFinalValue = c),
          (this.finishCallback = l),
          (this.finalValueApplied = !1),
          (this.value = e));
      }
      get currentValue() {
        return this.value;
      }
      get didApplyFinalValue() {
        return this.finalValueApplied;
      }
      applyProgress(e) {
        let t = this.interpolate(e);
        try {
          this.applyValue(t);
        } catch (e) {
          return (this.logApplyError(t, e), !1);
        }
        return ((this.value = t), !0);
      }
      applyFinalValue() {
        try {
          (this.resetFinalValue ||
          this.endValue === void 0 ||
          this.endValue === null
            ? this.definition.reset(this.element, this.key, this.context)
            : this.applyValue(this.endValue),
            (this.value = this.endValue),
            (this.finalValueApplied = !0));
        } catch (e) {
          this.logApplyError(this.endValue, e);
        }
      }
      didFinish() {
        this.finishCallback(this);
      }
      applyValue(e) {
        (`parts` in this.definition,
          this.definition.apply(this.element, e, this.key, this.context));
      }
      logApplyError(e, t) {
        let r = t instanceof Error ? t.message : String(t);
        n.isLoggingEnabled &&
          console.error(
            `Valdi web renderer failed to apply animated attribute '${this.key}' on node ${this.context.id} with value ${i(e)}: ${r}`,
          );
      }
    };
    function i(e) {
      if (typeof e == `function`) return `[function]`;
      try {
        let t = JSON.stringify(e);
        return t === void 0 ? String(e) : t;
      } catch {
        return String(e);
      }
    }
  }),
  Le = i((e, t) => {
    ((t.path = `web_renderer/src/attributes/AttributesApplier`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.AttributesApplier = e.AttributeSetResult = void 0));
    var n = $().getValdiRuntime(),
      r = Fe(),
      i = Ie(),
      a = N(),
      o;
    (function (e) {
      ((e[(e.Unchanged = 0)] = `Unchanged`),
        (e[(e.Changed = 1)] = `Changed`),
        (e[(e.ChangedAndInvalidatesLayout = 2)] =
          `ChangedAndInvalidatesLayout`));
    })(o || (e.AttributeSetResult = o = {}));
    var s = { priority: 2, source: `direct` },
      c = { priority: 4, source: `style` },
      l = { priority: 2, source: `composite` },
      u = { priority: 1e3, source: `placeholder` },
      d = class {
        constructor(e, t) {
          ((this.elementAttribute = e),
            (this.invalidatesLayout = t),
            (this.singleValue = void 0),
            (this.animatedInlineValueMayBePresent = !1),
            (this.lastAppliedValue = void 0),
            (this.lastAppliedFromCSS = void 0));
        }
        getResolvedValue() {
          if (this.values) {
            let e = this.resolveValueFromCollection();
            return e ? e.value : void 0;
          }
          return this.singleOwner ? this.singleValue : void 0;
        }
        setValue(e, t) {
          let n = this.getResolvedValue();
          if (this.values) {
            let n = this.values.find((t) => t.owner === e);
            if (n) {
              if (n.value === t) return !1;
              n.value = t;
            } else this.values.push({ owner: e, value: t });
          } else if (this.singleOwner) {
            if (this.singleOwner === e) {
              if (this.singleValue === t) return !1;
              this.singleValue = t;
            } else
              ((this.values = [
                { owner: this.singleOwner, value: this.singleValue },
                { owner: e, value: t },
              ]),
                this.clearSingleValue());
          } else ((this.singleOwner = e), (this.singleValue = t));
          return n !== this.getResolvedValue();
        }
        removeValue(e) {
          let t = this.getResolvedValue();
          if (this.values) {
            let t = this.values.findIndex((t) => t.owner === e);
            if (t < 0) return !1;
            if ((this.values.splice(t, 1), this.values.length === 1)) {
              let e = this.values[0];
              ((this.singleOwner = e.owner),
                (this.singleValue = e.value),
                (this.values = void 0));
            }
          } else if (this.singleOwner === e) this.clearSingleValue();
          else return !1;
          return t !== this.getResolvedValue();
        }
        replaceValue(e) {
          if (this.values)
            for (let t = 0; t < this.values.length; t++)
              this.values[t].value = e;
          else ((this.singleOwner ||= u), (this.singleValue = e));
          this.lastAppliedValue = e;
        }
        empty() {
          return (
            !this.singleOwner && (!this.values || this.values.length === 0)
          );
        }
        clearSingleValue() {
          ((this.singleOwner = void 0), (this.singleValue = void 0));
        }
        resolveValueFromCollection() {
          if (!this.values || this.values.length === 0) return;
          let e = this.values[0];
          for (let t = 1; t < this.values.length; t++) {
            let n = this.values[t];
            n.owner.priority < e.owner.priority && (e = n);
          }
          return e;
        }
      };
    e.AttributesApplier = class {
      constructor(e, t) {
        ((this.id = e),
          (this.elementClass = t),
          (this.attributes = new r.IndexedRecord()),
          (this.dirtyAttributes = new r.IndexedRecord()),
          (this.styleClassDirty = !1));
      }
      setAttribute(e, t) {
        let n = e.startsWith(`$`) ? e.substring(1) : e,
          r = this.updateAttributeForOwner(n, s, t);
        return r
          ? (this.markAttributeDirty(n),
            r.invalidatesLayout ? o.ChangedAndInvalidatesLayout : o.Changed)
          : o.Unchanged;
      }
      setStyle(e) {
        let t = this.currentStyle;
        if (t === e) return o.Unchanged;
        this.currentStyle = e;
        let n = o.Unchanged,
          r,
          i = !1;
        if (t) {
          ((r = t.className), (i = t.invalidatesLayout));
          let e = t.inlineAttributes;
          if (e) {
            let t = this.removeStyleInlineAttributes(e);
            t > n && (n = t);
          }
        }
        this.updateCSSStyleAttributes(t?.cssAttributes, e?.cssAttributes);
        let a,
          s = !1;
        if (e) {
          ((a = e.className), (s = e.invalidatesLayout));
          let t = e.inlineAttributes;
          if (t) {
            let e = this.updateStyleInlineAttributes(t);
            e > n && (n = e);
          }
        }
        return (
          r !== a &&
            ((this.styleClassDirty = !0),
            i || s
              ? (n = o.ChangedAndInvalidatesLayout)
              : n === o.Unchanged && (n = o.Changed)),
          n
        );
      }
      removeStyleInlineAttributes(e) {
        let t = o.Unchanged;
        for (let n = 0; n < e.length; n++) {
          let r = e[n].name,
            i = this.removeAttributeForOwner(r, c);
          i &&
            (this.markAttributeDirty(r),
            i.invalidatesLayout
              ? (t = o.ChangedAndInvalidatesLayout)
              : t === o.Unchanged && (t = o.Changed));
        }
        return t;
      }
      updateStyleInlineAttributes(e) {
        let t = o.Unchanged;
        for (let n = 0; n < e.length; n++) {
          let r = e[n],
            i = this.updateAttributeForOwner(r.name, c, r.value);
          i &&
            (this.markAttributeDirty(r.name),
            i.invalidatesLayout
              ? (t = o.ChangedAndInvalidatesLayout)
              : t === o.Unchanged && (t = o.Changed));
        }
        return t;
      }
      updateCSSStyleAttributes(e, t) {
        if (e || t) {
          if (((this.cssStyleValues = t?.values), e)) {
            let n = e.attributes;
            for (let e = 0; e < n.length; e++) {
              let r = n[e];
              t?.values[r.name] !== r.value &&
                this.markCSSStyleAttributeDirty(r.name);
            }
          }
          if (t) {
            let n = t.attributes;
            for (let t = 0; t < n.length; t++) {
              let r = n[t];
              e?.values[r.name] === void 0 &&
                this.markCSSStyleAttributeDirty(r.name);
            }
          }
        }
      }
      markCSSStyleAttributeDirty(e) {
        let t = this.attributes.get(e);
        (t || ((t = this.createStoredAttribute(e)), this.attributes.set(e, t)),
          t.getResolvedValue() === void 0 && this.markAttributeDirty(e));
      }
      setAttributeForOwner(e, t, n) {
        let r = this.updateAttributeForOwner(e, t, n);
        return r
          ? (this.markAttributeDirty(e),
            r.invalidatesLayout ? o.ChangedAndInvalidatesLayout : o.Changed)
          : o.Unchanged;
      }
      updateAttributeWithoutApply(e, t) {
        let n = e.startsWith(`$`) ? e.substring(1) : e,
          r = this.attributes.get(n);
        (r || ((r = this.createStoredAttribute(n)), this.attributes.set(n, r)),
          r.replaceValue(t),
          this.dirtyAttributes.remove(n));
      }
      flush(e, t, n) {
        for (
          this.styleClassDirty &&=
            (this.appliedStyleClassName &&
              e.classList.remove(this.appliedStyleClassName),
            (this.appliedStyleClassName = this.currentStyle?.className),
            this.appliedStyleClassName &&
              e.classList.add(this.appliedStyleClassName),
            !1);
          !this.dirtyAttributes.empty;

        ) {
          let r = this.dirtyAttributes.pop();
          if (r === void 0) continue;
          let i = this.attributes.get(r);
          if (!i) {
            this.logMissingStoredAttribute(r);
            continue;
          }
          let a = i.elementAttribute;
          if (a?.composite) this.markCompositeDirty(a.composite);
          else {
            let a = n && t.isAnimationEnabled() ? n : void 0;
            this.applyAttribute(r, i, e, t, a);
          }
        }
        let r = this.dirtyComposites;
        if (r)
          for (; !r.empty; ) {
            let i = r.pop();
            if (i === void 0) continue;
            let a = n && t.isAnimationEnabled() ? n : void 0;
            this.updateCompositeAttribute(i, e, t, a);
          }
      }
      getAttribute(e) {
        return this.attributes.get(e)?.getResolvedValue();
      }
      getResolvedAttribute(e) {
        return this.getAttribute(e) ?? this.currentStyle?.attributeValues[e];
      }
      getResolvedAttributeNames() {
        let e = [];
        for (let t of this.attributes.keys) {
          let n = this.attributes.get(t);
          (!n?.elementAttribute?.composite ||
            n.elementAttribute.isCompositePart) &&
            n?.getResolvedValue() != null &&
            e.push(t);
        }
        let t = this.currentStyle?.attributeValues;
        if (t)
          for (let n in t) {
            let r = this.elementClass.elementAttributes[n];
            (!r?.composite || r.isCompositePart) &&
              t[n] != null &&
              this.getAttribute(n) == null &&
              e.push(n);
          }
        return e;
      }
      getDebugAttributes() {
        let e = {},
          t = this.currentStyle?.attributes;
        if (t)
          for (let n = 0; n < t.length; n++) {
            let r = t[n],
              i = this.elementClass.elementAttributes[r.name];
            (!i?.composite || i.isCompositePart) &&
              (e[r.name] = p(r.value, 0, new Set()));
          }
        let n = this.attributes.keys;
        for (let t = 0; t < n.length; t++) {
          let r = n[t],
            i = this.attributes.get(r);
          if (
            i?.elementAttribute?.composite &&
            !i.elementAttribute.isCompositePart
          )
            continue;
          let a = i?.getResolvedValue();
          a !== void 0 && (e[r] = p(a, 0, new Set()));
        }
        return e;
      }
      cancelAnimations() {
        var e;
        for (let t of this.attributes.keys)
          (e = this.attributes.get(t)?.animation) == null || e.cancel();
      }
      completeAnimations() {
        var e;
        for (let t of this.attributes.keys)
          (e = this.attributes.get(t)?.animation) == null || e.complete();
      }
      markColorDependentAttributesDirty() {
        let e = !1,
          t = this.attributes.keys;
        for (let n = 0; n < t.length; n++) {
          let r = t[n],
            i = this.attributes.get(r);
          if (!i || (i.empty() && !i.animation)) continue;
          let a = i.elementAttribute,
            o = a?.composite;
          a?.isCompositePart && o?.colorDependent
            ? (this.markCompositeDirty(o), (e = !0))
            : a?.applier?.colorDependent &&
              (this.markAttributeDirty(r), (e = !0));
        }
        return e;
      }
      updateAttributeForOwner(e, t, n) {
        if (n == null) return this.removeAttributeForOwner(e, t);
        let r = this.attributes.get(e);
        return (
          r || ((r = this.createStoredAttribute(e)), this.attributes.set(e, r)),
          r.setValue(t, n) ? r : void 0
        );
      }
      removeAttributeForOwner(e, t) {
        let n = this.attributes.get(e);
        if (n) return n.removeValue(t) ? n : void 0;
      }
      createStoredAttribute(e) {
        let t = this.elementClass.elementAttributes[e];
        return t
          ? new d(
              t,
              !!(t.applier?.layoutDependent || t.composite?.layoutDependent),
            )
          : new d(
              void 0,
              !!this.elementClass.unknownAttributeApplier?.layoutDependent,
            );
      }
      applyAttribute(e, t, n, r, i) {
        let a = t.elementAttribute?.applier,
          o = t.getResolvedValue();
        if ((i && t.invalidatesLayout && i.willApplyLayoutMutation(), !a)) {
          let t = this.elementClass.unknownAttributeApplier;
          if (t) {
            try {
              o == null ? t.reset(n, e, r) : t.apply(n, o, e, r);
            } catch (t) {
              this.logApplyError(e, o, t);
            }
            return;
          }
          this.logMissingAttribute(e, o);
          return;
        }
        if (a.cssManaged) {
          this.applyCSSAttribute(e, t, a, o, n, r, i);
          return;
        }
        if (a.makeAnimationInterpolator) {
          if (i) {
            if (this.startAnimation(a, t, e, o, n, r, i)) {
              t.lastAppliedValue = o;
              return;
            }
          } else this.cancelAnimationIfNeeded(t);
        }
        try {
          o == null ? a.reset(n, e, r) : a.apply(n, o, e, r);
        } catch (t) {
          this.logApplyError(e, o, t);
          return;
        }
        t.lastAppliedValue = o;
      }
      applyCSSAttribute(e, t, n, r, i, a, o) {
        let s = r,
          c = !1;
        if (s == null) {
          let t = this.cssStyleValues?.[e];
          t !== void 0 && ((s = t), (c = !0));
        }
        if (n.makeAnimationInterpolator) {
          if (o) {
            if (this.startCSSAttributeAnimation(n, t, e, s, c, i, a, o)) {
              ((t.lastAppliedValue = s),
                (t.lastAppliedFromCSS = s == null ? void 0 : c));
              return;
            }
          } else this.cancelAnimationIfNeeded(t);
        }
        try {
          c
            ? (n.viewAttributeStyleProperty !== void 0 &&
                a.applyViewAttributeStyleFromCSS(
                  n.viewAttributeStyleProperty,
                  String(s),
                ),
              (t.lastAppliedFromCSS === !1 ||
                t.animatedInlineValueMayBePresent) &&
                (n.reset(i, e, a), (t.animatedInlineValueMayBePresent = !1)))
            : s == null
              ? (t.lastAppliedFromCSS !== !0 ||
                  t.animatedInlineValueMayBePresent) &&
                (n.reset(i, e, a), (t.animatedInlineValueMayBePresent = !1))
              : n.apply(i, s, e, a);
        } catch (t) {
          this.logApplyError(e, s, t);
          return;
        }
        ((t.lastAppliedValue = s),
          (t.lastAppliedFromCSS = s == null ? void 0 : c));
      }
      updateCompositeAttribute(e, t, n, r) {
        let i = [],
          a = !1;
        for (let r of e.parts) {
          let o = this.getAttribute(r.name);
          if (o == null && !r.optional) {
            this.logApplyError(
              e.name,
              o,
              Error(`Composite attribute is missing '${r.name}'`),
            );
            return;
          }
          o != null && (a = !0);
          try {
            i.push(o == null || !r.parse ? o : r.parse(t, o, r.name, n));
          } catch (e) {
            this.logApplyError(r.name, o, e);
            return;
          }
        }
        let o = this.attributes.get(e.name);
        (o ||
          ((o = this.createStoredAttribute(e.name)),
          this.attributes.set(e.name, o)),
          a ? o.setValue(l, i) : o.removeValue(l),
          this.applyComposite(e, o, t, n, r));
      }
      applyComposite(e, t, n, r, i) {
        let a = t.getResolvedValue();
        if (e.makeAnimationInterpolator) {
          if (i) {
            if (this.startAnimation(e, t, e.name, a, n, r, i)) {
              t.lastAppliedValue = a;
              return;
            }
          } else this.cancelAnimationIfNeeded(t);
        }
        try {
          (i && t.invalidatesLayout && i.willApplyLayoutMutation(),
            a == null ? e.reset(n, e.name, r) : e.apply(n, a, e.name, r));
        } catch (t) {
          this.logApplyError(e.name, a, t);
          return;
        }
        t.lastAppliedValue = a;
      }
      startAnimation(e, t, n, r, i, a, o) {
        return this.startAnimationInternal(e, t, n, r, !1, !1, i, a, o);
      }
      startCSSAttributeAnimation(e, t, n, r, i, a, o, s) {
        return this.startAnimationInternal(e, t, n, r, i, !0, a, o, s);
      }
      startAnimationInternal(e, t, n, r, o, s, c, l, u) {
        let d = t.animation,
          f = d
            ? u.options.beginFromCurrentState
              ? d.currentValue
              : d.endValue
            : t.lastAppliedValue;
        try {
          let d = e.makeAnimationInterpolator(c, f, r, l);
          if (!d) return (this.cancelAnimationIfNeeded(t), !1);
          this.cancelAnimationIfNeeded(t);
          let p = new i.AttributeAnimation(
            f,
            r,
            e.animationMinimumVisibleChange ?? a.MIN_VISIBLE_CHANGE_PIXEL,
            d,
            e,
            n,
            c,
            l,
            o,
            (e) => {
              (s &&
                e.didApplyFinalValue &&
                (o || e.endValue === void 0 || e.endValue === null) &&
                (t.animatedInlineValueMayBePresent = !1),
                t.animation === e && (t.animation = void 0));
            },
          );
          return (
            s && (t.animatedInlineValueMayBePresent = !0),
            (t.animation = p),
            u.addAnimation(this, n, p),
            !0
          );
        } catch (e) {
          return (this.logApplyError(n, r, e), !0);
        }
      }
      cancelAnimationIfNeeded(e) {
        var t;
        (t = e.animation) == null || t.cancel();
      }
      markAttributeDirty(e) {
        this.dirtyAttributes.set(e, e);
      }
      markCompositeDirty(e) {
        ((this.dirtyComposites ||= new r.IndexedRecord()),
          this.dirtyComposites.set(e.name, e));
      }
      logMissingAttribute(e, t) {
        n.isLoggingEnabled &&
          console.warn(
            `Valdi web renderer has no applier for attribute '${e}' on node ${this.id} (${this.elementClass.className}) with value ${f(t)}`,
          );
      }
      logMissingStoredAttribute(e) {
        n.isLoggingEnabled &&
          console.error(
            `Valdi web renderer marked attribute '${e}' dirty on node ${this.id} (${this.elementClass.className}) but no stored attribute exists`,
          );
      }
      logApplyError(e, t, r) {
        let i = r instanceof Error ? r.message : String(r);
        n.isLoggingEnabled &&
          console.error(
            `Valdi web renderer failed to apply attribute '${e}' on node ${this.id} (${this.elementClass.className}) with value ${f(t)}: ${i}`,
          );
      }
    };
    function f(e) {
      if (typeof e == `function`) return `[function]`;
      try {
        let t = JSON.stringify(e);
        return t === void 0 ? String(e) : t;
      } catch {
        return String(e);
      }
    }
    function p(e, t, n) {
      if (
        e == null ||
        typeof e == `string` ||
        typeof e == `number` ||
        typeof e == `boolean`
      )
        return e;
      if (typeof e == `function`) return `[function]`;
      if (typeof e != `object`) return String(e);
      if (e instanceof Uint8Array) return `[Uint8Array ${e.byteLength}]`;
      if (n.has(e)) return `[circular]`;
      if (t >= 4) return `[${e.constructor?.name || `object`}]`;
      if ((n.add(e), Array.isArray(e))) return e.map((e) => p(e, t + 1, n));
      let r = {},
        i = Object.entries(e),
        a = Math.min(i.length, 80);
      for (let e = 0; e < a; e++) {
        let [a, o] = i[e];
        r[a] = p(o, t + 1, n);
      }
      return (
        i.length > a && (r.__truncated__ = `${i.length - a} more fields`),
        r
      );
    }
  }),
  Re = i((e, t) => {
    ((t.path = `web_renderer/src/attributes/AttributeOwner`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getNativeOverrideAttributeOwner = e.getAppearanceAttributeOwner =
        void 0));
    var n = 1e3,
      r = 0,
      i,
      a;
    function o() {
      return (i ??= { priority: n, source: `appearance` });
    }
    e.getAppearanceAttributeOwner = o;
    function s() {
      return (a ??= { priority: r, source: `nativeOverride` });
    }
    e.getNativeOverrideAttributeOwner = s;
  }),
  ze = i((e, t) => {
    ((t.path = `web_renderer/src/core/ViewNode`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ViewNode = void 0));
    var n = $().getValdiRuntime(),
      r = P(),
      i = Le(),
      a = Re(),
      o = N(),
      s = 1,
      c = 2,
      l = 1,
      u = 2,
      d = 4,
      f = 8,
      p = 0,
      m = 1,
      h = 2,
      g = `enterAppearanceCleanup`,
      _ = `pendingRemoval`,
      v = `transformComposite`;
    e.ViewNode = class {
      constructor(e, t, n, r, a, o) {
        ((this.id = e),
          (this.viewClass = t),
          (this.elementClass = n),
          (this.tree = r),
          (this.colorPaletteManager = a),
          (this.children = []),
          (this.parent = null),
          (this.needsUpdateFlag = 0),
          (this.attached = !1),
          (this.viewCreateEmitted = !1),
          (this.destroyed = !1),
          (this.animationsEnabled = !0),
          (this.attributeUpdatedExternallyDelegate = o),
          (this.appearanceAnimationState = void 0),
          (this.layoutAnimation = void 0),
          (this.htmlElement = n.createElement(e, t)),
          (this.attributesApplier = new i.AttributesApplier(e, n)));
      }
      makeRoot(e) {
        var t;
        ((t = this.parent) == null || t.removeChild(this),
          (this.parent = null),
          e.replaceChildren(this.htmlElement),
          this.propagateCurrentDirtyStateToAncestors(),
          this.markColorPaletteDirty(!1),
          this.setAttached(!0));
      }
      move(e, t) {
        var n;
        ((n = this.parent) == null || n.removeChild(this), (this.parent = e));
        let r = e.getPhysicalChildIndex(t),
          i = e.children[r]?.htmlElement ?? null;
        (e.children.splice(r, 0, this),
          this.isPendingRemoval() && e.incrementPendingRemovalChildCount(),
          e.htmlElement.insertBefore(this.htmlElement, i),
          this.propagateCurrentDirtyStateToAncestors(),
          this.markColorPaletteDirty(!1),
          this.setAttached(!0));
      }
      destroy() {
        var e, t, n;
        if (this.destroyed) return;
        ((e = this.layoutAnimation) == null || e.retireNode(this),
          (this.destroyed = !0),
          (t = this.appearanceAnimationState?.animation) == null || t.cancel(),
          this.attributesApplier.cancelAnimations(),
          this.setAttached(!1),
          this.enqueueViewDestroyIfNeeded());
        let r = this.cleanupCallbacks;
        if (r) {
          for (let e = 0; e < r.length; e++) r[e]();
          r.length = 0;
        }
        ((n = this.parent) == null || n.removeChild(this),
          (this.parent = null),
          this.elementClass.destroy(this.htmlElement),
          this.htmlElement.remove());
      }
      setAttribute(e, t) {
        let n = e.startsWith(`$`) ? e.substring(1) : e;
        if (n === `style`) return this.setStyle(t);
        if (n === `observeVisibility`)
          return (
            this.tree.setElementVisibilityObserved(
              this.id,
              this.htmlElement,
              !!t,
            ),
            !1
          );
        n === `onViewChange` &&
          ((this.lastViewChangeCallback = void 0),
          (this.lastViewChangeAttached = void 0));
        let r = this.attributesApplier.setAttribute(e, t);
        return (
          r !== i.AttributeSetResult.Unchanged && this.markNeedsUpdate(),
          r === i.AttributeSetResult.ChangedAndInvalidatesLayout
        );
      }
      setStyle(e) {
        let t = e
            ? this.tree.styleSheetManager.resolveUserStyle(e, this.elementClass)
            : void 0,
          n = this.attributesApplier.setStyle(t);
        return (
          n !== i.AttributeSetResult.Unchanged && this.markNeedsUpdate(),
          n === i.AttributeSetResult.ChangedAndInvalidatesLayout
        );
      }
      setAttributeForOwner(e, t, n) {
        let r = this.attributesApplier.setAttributeForOwner(e, t, n);
        return (
          r !== i.AttributeSetResult.Unchanged && this.markNeedsUpdate(),
          r === i.AttributeSetResult.ChangedAndInvalidatesLayout
        );
      }
      requestAnimatedAppearance(e) {
        let t = e.options.appearanceBehavior?.enterAttributes;
        t &&
          S(t) &&
          ((this.getOrCreateAppearanceAnimationState().enterAnimator = e),
          this.markNeedsUpdate());
      }
      requestAnimatedDisappearance(e) {
        let t = this.appearanceAnimationState;
        if (t?.pendingRemoval) return !0;
        if (t?.enterAnimator === e)
          return (
            (t.enterAnimator = void 0),
            this.releaseAppearanceAnimationStateIfEmpty(),
            !1
          );
        let n = e.options.appearanceBehavior?.exitAttributes;
        if (!this.parent || !n || !S(n)) return !1;
        let r = this.getOrCreateAppearanceAnimationState();
        return (
          (r.pendingRemoval = !0),
          (r.pendingRemovalAnimator = e),
          this.completeLayoutAnimationsInSubtree(),
          this.parent.incrementPendingRemovalChildCount(),
          this.markNeedsUpdate(),
          !0
        );
      }
      isPendingRemoval() {
        return this.appearanceAnimationState?.pendingRemoval === !0;
      }
      getResolvedColorPaletteName() {
        return this.resolvedColorPaletteName;
      }
      resolveColor(e) {
        return this.colorPaletteManager.resolveColor(
          this.resolvedColorPaletteName,
          e,
        );
      }
      setColorPalette(e) {
        let t = e && e.length > 0 ? e : void 0;
        this.colorPaletteNameOverride !== t &&
          ((this.colorPaletteNameOverride = t),
          t !== void 0 && this.colorPaletteManager.getPaletteClassName(t),
          this.markColorPaletteDirty(!1));
      }
      getState(e) {
        return this.state?.[e];
      }
      getAssetTracker() {
        return this.tree.getAssetTracker();
      }
      getSVGImageCache() {
        return this.tree.getSVGImageCache();
      }
      isAssetUrlAllowed(e) {
        return this.tree.isAssetUrlAllowed(e);
      }
      getResolvedAttribute(e) {
        return this.attributesApplier.getResolvedAttribute(e);
      }
      getResolvedAttributeNames() {
        return this.attributesApplier.getResolvedAttributeNames();
      }
      setState(e, t) {
        (t !== void 0 || this.state) &&
          ((this.state ??= {}), (this.state[e] = t));
      }
      setViewAttributeStyle(e, t) {
        (t !== `` || this.viewAttributeElement) &&
          (this.viewAttributeElement ??=
            this.elementClass.createViewAttributeElement(
              this.htmlElement,
              this,
            )).setInlineStyle(e, t);
      }
      applyViewAttributeStyleFromCSS(e, t) {
        t !== `` &&
          (this.viewAttributeElement ??=
            this.elementClass.createViewAttributeElement(
              this.htmlElement,
              this,
            )).ensureAttached(e, t);
      }
      markColorPaletteDirty(e) {
        this.markUpdateFlag(e ? 12 : d);
      }
      update(e, t, n, r) {
        let i = (t ? d : 0) | (n ? f : 0);
        if (!(this.needsUpdateFlag | i)) return;
        let a,
          o,
          l = r,
          p = this.appearanceAnimationState;
        p &&
          ((a = this.takeEnterAppearanceAttributes(p, r)),
          a && this.setAppearanceAttributes(a, !1),
          (o = p.pendingRemoval ? p.pendingRemovalAnimator : void 0),
          (a || o) && (l = void 0));
        let m = 0;
        ((this.needsUpdateFlag | i) & 12 &&
          (m = this.resolveColorPaletteForUpdatePass(e, n)),
          (m |= this.flushAttributesForUpdate(e, l)));
        let h = r && this.isAnimationEnabled() ? r : void 0,
          g = !1;
        if (
          (a && ((g = !0), (m |= this.startAnimatedAppearance(e, a, h))), o)
        ) {
          if (((g = !0), !h || h !== o)) {
            this.tree.finishPendingRemoval(this);
            return;
          }
          m |= this.startAnimatedDisappearance(e, h);
        }
        if (this.needsUpdateFlag & u || m !== 0) {
          this.needsUpdateFlag &= -3;
          let e = (m & s) !== 0,
            t = (m & c) !== 0,
            n = g ? void 0 : h;
          for (let r = 0; r < this.children.length; ) {
            let i = this.children[r];
            (i.update(this.resolvedColorPaletteName, e, t, n),
              this.children[r] === i && r++);
          }
          this.needsUpdateFlag &= -3;
        }
      }
      getChildrenSnapshot() {
        return Array.from(this.children);
      }
      getParent() {
        return this.parent;
      }
      isDestroyed() {
        return this.destroyed;
      }
      makeLayoutAnimationSizeApplier(e, t) {
        return this.elementClass.makeLayoutAnimationSizeApplier(
          this.htmlElement,
          this,
          e,
          t,
        );
      }
      setLayoutAnimation(e) {
        this.layoutAnimation = e;
      }
      clearLayoutAnimation(e) {
        this.layoutAnimation === e && (this.layoutAnimation = void 0);
      }
      getLayoutAnimationFrame(e) {
        return this.layoutAnimation?.getFrame(this, e);
      }
      getDebugSnapshot() {
        let e = this.htmlElement.getBoundingClientRect(),
          t = {};
        for (let e = 0; e < this.htmlElement.attributes.length; e++) {
          let n = this.htmlElement.attributes.item(e);
          n && (t[n.name] = n.value);
        }
        let n = {
            id: String(this.id),
            tag: this.viewClass,
            element: {
              id: this.id,
              attributes: this.attributesApplier.getDebugAttributes(),
              dom: {
                attributes: t,
                tagName: this.htmlElement.tagName.toLowerCase(),
              },
            },
            bounds: { x: e.left, y: e.top, width: e.width, height: e.height },
            children: this.children
              .filter((e) => !e.isPendingRemoval())
              .map((e) => e.getDebugSnapshot()),
          },
          r =
            this.htmlElement.childElementCount === 0
              ? this.htmlElement.textContent?.trim()
              : void 0;
        r && (n.element.dom.textContent = y(r));
        let i = this.getDebugDomState();
        return (Object.keys(i).length > 0 && (n.state = i), n);
      }
      resolveColorPaletteForUpdatePass(e, t) {
        let n = !!(this.needsUpdateFlag & f) || t,
          r = this.resolveColorPalette(e, n);
        this.needsUpdateFlag &= -13;
        let i = 0;
        return (r && (i |= s), n && (i |= c), i);
      }
      resolveColorPalette(e, t) {
        let n = this.colorPaletteNameOverride ?? e,
          r = n !== this.resolvedColorPaletteName;
        this.resolvedColorPaletteName = n;
        let i =
          this.parent === null || this.colorPaletteNameOverride !== void 0
            ? this.colorPaletteManager.getPaletteClassName(n)
            : void 0;
        return (
          this.appliedColorPaletteClassName !== i &&
            (this.appliedColorPaletteClassName !== void 0 &&
              this.htmlElement.classList.remove(
                this.appliedColorPaletteClassName,
              ),
            i !== void 0 && this.htmlElement.classList.add(i),
            (this.appliedColorPaletteClassName = i)),
          (r || t) &&
            this.attributesApplier.markColorDependentAttributesDirty() &&
            (this.needsUpdateFlag |= l),
          r
        );
      }
      flushAttributesForUpdate(e, t) {
        let n = 0;
        for (; this.needsUpdateFlag & l; )
          ((this.needsUpdateFlag &= -2),
            this.attributesApplier.flush(this.htmlElement, this, t),
            this.needsUpdateFlag & 12 &&
              (n |= this.resolveColorPaletteForUpdatePass(e, !1)));
        return n;
      }
      takeEnterAppearanceAttributes(e, t) {
        let n = e.enterAnimator;
        if (n) {
          if (!t) {
            ((e.enterAnimator = void 0),
              this.releaseAppearanceAnimationStateIfEmpty());
            return;
          }
          if (n === t)
            return (
              (e.enterAnimator = void 0),
              this.releaseAppearanceAnimationStateIfEmpty(),
              t.options.appearanceBehavior.enterAttributes
            );
        }
      }
      freezeForPendingRemoval() {
        let e = (0, a.getNativeOverrideAttributeOwner)();
        (this.setAttributeForOwner(`position`, e, `absolute`),
          this.setAttributeForOwner(`left`, e, this.htmlElement.offsetLeft),
          this.setAttributeForOwner(`top`, e, this.htmlElement.offsetTop),
          this.setAttributeForOwner(`width`, e, this.htmlElement.offsetWidth),
          this.setAttributeForOwner(`height`, e, this.htmlElement.offsetHeight),
          this.setAttributeForOwner(`marginLeft`, e, 0),
          this.setAttributeForOwner(`marginTop`, e, 0));
      }
      startAnimatedAppearance(e, t, n) {
        n
          ? this.removeEnterAppearanceAttributes(t)
          : this.removeAppearanceAttributes(t);
        let r = this.flushAttributesForUpdate(e, n);
        if (n && C(t)) {
          let e = new b(this);
          (this.setAppearanceAnimation(e), n.addAnimation(this, g, e));
        }
        return r;
      }
      startAnimatedDisappearance(e, t) {
        var n;
        ((this.appearanceAnimationState.pendingRemovalAnimator = void 0),
          (n = this.appearanceAnimationState.animation) == null || n.cancel(),
          this.freezeForPendingRemoval());
        let r = this.flushAttributesForUpdate(e, void 0);
        (this.setAppearanceAttributes(
          t.options.appearanceBehavior.exitAttributes,
          !1,
        ),
          (r |= this.flushAttributesForUpdate(e, t)));
        let i = new x(this);
        return (this.setAppearanceAnimation(i), t.addAnimation(this, _, i), r);
      }
      setAppearanceAttributes(e, t) {
        let n = (0, a.getAppearanceAttributeOwner)();
        (e.opacity !== void 0 &&
          this.setAttributeForOwner(`opacity`, n, e.opacity),
          C(e) && this.setAttributeForOwner(v, n, w(e, t)));
      }
      removeEnterAppearanceAttributes(e) {
        let t = (0, a.getAppearanceAttributeOwner)();
        (e.opacity !== void 0 &&
          this.setAttributeForOwner(`opacity`, t, void 0),
          C(e) && this.setAttributeForOwner(v, t, w(e, !0)));
      }
      removeAppearanceAttributes(e) {
        let t = (0, a.getAppearanceAttributeOwner)();
        (e.opacity !== void 0 &&
          this.setAttributeForOwner(`opacity`, t, void 0),
          C(e) && this.setAttributeForOwner(v, t, void 0));
      }
      setAppearanceAnimation(e) {
        let t = this.getOrCreateAppearanceAnimationState(),
          n = t.animation;
        ((t.animation = e), n && n !== e && n.cancel());
      }
      finishEnterAppearanceAnimation(e) {
        this.appearanceAnimationState?.animation === e &&
          this.setAttributeForOwner(
            v,
            (0, a.getAppearanceAttributeOwner)(),
            void 0,
          );
      }
      finishPendingRemoval(e) {
        this.appearanceAnimationState?.animation === e &&
          this.tree.finishPendingRemoval(this);
      }
      unregisterAppearanceAnimation(e) {
        let t = this.appearanceAnimationState;
        t?.animation === e &&
          ((t.animation = void 0),
          this.releaseAppearanceAnimationStateIfEmpty());
      }
      getOrCreateAppearanceAnimationState() {
        return (this.appearanceAnimationState ??= {});
      }
      releaseAppearanceAnimationStateIfEmpty() {
        let e = this.appearanceAnimationState;
        e &&
          !e.enterAnimator &&
          !e.pendingRemovalAnimator &&
          !e.animation &&
          !e.pendingRemoval &&
          !e.pendingRemovalChildCount &&
          (this.appearanceAnimationState = void 0);
      }
      getPhysicalChildIndex(e) {
        if (!this.appearanceAnimationState?.pendingRemovalChildCount) return e;
        let t = 0;
        for (let n = 0; n < this.children.length; n++)
          if (!this.children[n].isPendingRemoval()) {
            if (t === e) return n;
            t++;
          }
        return this.children.length;
      }
      incrementPendingRemovalChildCount() {
        let e = this.getOrCreateAppearanceAnimationState();
        e.pendingRemovalChildCount = (e.pendingRemovalChildCount ?? 0) + 1;
      }
      decrementPendingRemovalChildCount() {
        let e = this.appearanceAnimationState;
        (--e.pendingRemovalChildCount,
          this.releaseAppearanceAnimationStateIfEmpty());
      }
      addCleanup(e) {
        ((this.cleanupCallbacks ??= []), this.cleanupCallbacks.push(e));
      }
      enqueuePostLayoutCallback(e) {
        this.tree.enqueuePostLayoutCallback(() => {
          !this.destroyed && this.attached && e();
        });
      }
      getLayoutObserver(e) {
        return this.tree.getElementLayoutObserver(this.id, e);
      }
      setLayoutObserver(e, t) {
        this.tree.setElementLayoutObserver(
          this.id,
          this.viewClass,
          this.htmlElement,
          this.attached,
          e,
          t,
        );
      }
      requestLayoutPass() {
        this.tree.requestLayoutPass();
      }
      getChildHtmlElement(e) {
        return this.children[this.getPhysicalChildIndex(e)]?.htmlElement;
      }
      setOnLayoutCallback(e) {
        this.tree.setElementOnLayoutCallback(
          this.id,
          this.viewClass,
          this.htmlElement,
          this.attached,
          e,
        );
      }
      onAttributeUpdatedExternally(e, t) {
        var n;
        (this.attributesApplier.updateAttributeWithoutApply(e, t),
          (n = this.attributeUpdatedExternallyDelegate) == null ||
            n.onAttributeUpdatedExternally(this.id, e, t));
      }
      emitCurrentViewCreate(e) {
        this.attached && this.enqueueViewCreate(e);
      }
      emitCurrentViewChange() {
        this.enqueueViewChangeIfNeeded(this.attached);
      }
      isAnimationEnabled() {
        return this.animationsEnabled;
      }
      setAnimationsEnabled(e) {
        this.animationsEnabled !== e &&
          ((this.animationsEnabled = e),
          e || this.completeAnimationsInSubtree());
      }
      getAttribute(e) {
        return this.attributesApplier.getAttribute(e);
      }
      getDebugDomState() {
        let e = {};
        return (
          (this.htmlElement.scrollLeft !== 0 ||
            this.htmlElement.scrollTop !== 0) &&
            ((e.scrollLeft = this.htmlElement.scrollLeft),
            (e.scrollTop = this.htmlElement.scrollTop)),
          `value` in this.htmlElement &&
            typeof this.htmlElement.value == `string` &&
            (e.value = this.htmlElement.value),
          `checked` in this.htmlElement &&
            typeof this.htmlElement.checked == `boolean` &&
            (e.checked = this.htmlElement.checked),
          `disabled` in this.htmlElement &&
            typeof this.htmlElement.disabled == `boolean` &&
            (e.disabled = this.htmlElement.disabled),
          e
        );
      }
      getAttributeFunction(e) {
        let t = this.getAttribute(e);
        return typeof t == `function` ? t : void 0;
      }
      removeChild(e) {
        let t = this.children.indexOf(e);
        t >= 0 &&
          (this.children.splice(t, 1),
          e.isPendingRemoval() && this.decrementPendingRemovalChildCount());
      }
      completeAnimationsInSubtree() {
        var e, t;
        if (
          (this.attributesApplier.completeAnimations(),
          (e = this.appearanceAnimationState?.animation) == null ||
            e.complete(),
          (t = this.layoutAnimation) == null || t.completeNode(this),
          !this.destroyed)
        )
          for (let e = 0; e < this.children.length; ) {
            let t = this.children[e];
            (t.completeAnimationsInSubtree(), this.children[e] === t && e++);
          }
      }
      completeLayoutAnimationsInSubtree() {
        var e;
        (e = this.layoutAnimation) == null || e.completeNode(this);
        for (let e of this.children) e.completeLayoutAnimationsInSubtree();
      }
      propagateCurrentDirtyStateToAncestors() {
        this.needsUpdateFlag && this.notifyNeedsUpdate();
      }
      markNeedsUpdate() {
        this.markUpdateFlag(l);
      }
      markDescendantNeedsUpdate() {
        this.markUpdateFlag(u);
      }
      markUpdateFlag(e) {
        let t = this.needsUpdateFlag,
          n = t | e;
        t !== n && ((this.needsUpdateFlag = n), t || this.notifyNeedsUpdate());
      }
      notifyNeedsUpdate() {
        this.parent
          ? this.parent.markDescendantNeedsUpdate()
          : this.tree.onNodeNeedsUpdate(this);
      }
      setAttached(e) {
        this.attached !== e &&
          ((this.attached = e),
          this.tree.setElementLayoutAttached(this.id, e),
          e && this.queueViewCreateIfNeeded(),
          this.enqueueViewChangeIfNeeded(e));
      }
      queueViewCreateIfNeeded() {
        let e = this.getAttributeFunction(`onViewCreate`);
        e && this.enqueueViewCreate(e);
      }
      enqueueViewCreate(e) {
        this.viewCreateEmitted ||
          ((this.viewCreateEmitted = !0),
          this.tree.enqueueLifecycleCallback(() => {
            this.invokeLifecycleCallback(`onViewCreate`, e);
          }, p));
      }
      enqueueViewChangeIfNeeded(e) {
        let t = this.getAttributeFunction(`onViewChange`);
        if (t) {
          if (
            this.lastViewChangeCallback === t &&
            this.lastViewChangeAttached === e
          )
            return;
          ((this.lastViewChangeCallback = t),
            (this.lastViewChangeAttached = e),
            this.tree.enqueueLifecycleCallback(() => {
              this.invokeLifecycleCallback(`onViewChange`, t, {
                type: e ? `Attached` : `Detached`,
              });
            }, m));
        }
      }
      enqueueViewDestroyIfNeeded() {
        let e = this.getAttributeFunction(`onViewDestroy`);
        e &&
          this.tree.enqueueLifecycleCallback(() => {
            this.invokeLifecycleCallback(`onViewDestroy`, e);
          }, h);
      }
      invokeLifecycleCallback(e, t, ...r) {
        try {
          t(...r);
        } catch (t) {
          let r = t instanceof Error ? t.message : String(t);
          n.isLoggingEnabled &&
            console.error(
              `Valdi web renderer failed to call '${e}' on node ${this.id} (${this.elementClass.className}): ${r}`,
            );
        }
      }
    };
    function y(e) {
      return e.length > 240 ? `${e.slice(0, 239)}...` : e;
    }
    var b = class extends r.KeyAnimation {
        constructor(e) {
          (super(o.MIN_VISIBLE_CHANGE_ALPHA), (this.node = e));
        }
        applyProgress(e) {
          return !0;
        }
        applyFinalValue() {
          this.node.finishEnterAppearanceAnimation(this);
        }
        didFinish() {
          this.node.unregisterAppearanceAnimation(this);
        }
      },
      x = class extends r.KeyAnimation {
        constructor(e) {
          (super(o.MIN_VISIBLE_CHANGE_ALPHA), (this.node = e));
        }
        applyProgress(e) {
          return !0;
        }
        applyFinalValue() {
          this.node.finishPendingRemoval(this);
        }
        didFinish() {
          this.node.unregisterAppearanceAnimation(this);
        }
      };
    function S(e) {
      return e.opacity !== void 0 || C(e);
    }
    function C(e) {
      return (
        e.translationX !== void 0 ||
        e.translationY !== void 0 ||
        e.scaleX !== void 0 ||
        e.scaleY !== void 0
      );
    }
    function w(e, t) {
      let n = (e.originX ?? 0.5) * 100,
        r = (e.originY ?? 0.5) * 100,
        i = (t ? 0 : (e.translationX ?? 0)) * 100,
        a = (t ? 0 : (e.translationY ?? 0)) * 100;
      return [
        `${n}% ${r}%`,
        void 0,
        `${i}%`,
        `${a}%`,
        t ? 1 : (e.scaleX ?? 1),
        t ? 1 : (e.scaleY ?? 1),
        0,
      ];
    }
  }),
  Be = i((e, t) => {
    ((t.path = `web_renderer/src/core/ViewNodeTree`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ViewNodeTree = void 0));
    var n = T(),
      r = E(),
      i = k(),
      a = A(),
      o = F(),
      s = Pe(),
      c = K(),
      l = q(),
      u = ze(),
      d = `layout`,
      f = class e {
        static register(t, n) {
          e.treesByContextId.set(t, new WeakRef(n));
        }
        static unregister(t) {
          e.treesByContextId.delete(t);
        }
        static getForContextId(t) {
          let n = e.treesByContextId.get(t),
            r = n?.deref();
          return (!r && n && e.treesByContextId.delete(t), r);
        }
        constructor(e, t) {
          ((this.styleSheetManager = t),
            (this.nodesById = new Map()),
            (this.nodeIdByHtmlElement = new WeakMap()),
            (this.rootNode = null),
            (this.nextLifecycleCallbackSequence = 0),
            (this.renderBatchDepth = 0),
            (this.flushScheduled = !1),
            (this.layoutRefreshNeeded = !1),
            (this.isFlushing = !1),
            (this.flushRequestedDuringFlush = !1),
            (this.destroyed = !1),
            (this.animatorStack = []),
            (this.activeLayoutAnimationValidationNeeded = !1),
            (this.colorPaletteManager = e),
            (this.visibilityObserverController =
              new r.VisibilityObserverController()),
            (this.layoutObserverController = new n.LayoutObserverController(
              () => this.onLayoutPassCommitted(),
            )),
            (this.removePaletteChangeListener =
              this.colorPaletteManager.addChangeListener(() => {
                this.reapplyColorPalettesOnAllNodes();
              })));
        }
        setRenderCompleteScheduler(e) {
          this.layoutObserverController.setRenderCompleteScheduler(e);
        }
        setPostLayoutScheduler(e) {
          this.layoutObserverController.setPostLayoutScheduler(e);
        }
        setAssetTracker(e) {
          this.assetTracker = e;
        }
        getAssetTracker() {
          return this.assetTracker;
        }
        getSVGImageCache() {
          return (this.svgImageCache ??= new l.SVGImageCache());
        }
        setAllowedUrlRegexes(e) {
          this.allowedUrlRegexes = (0, c.compileAssetUrlRegexes)(e);
        }
        isAssetUrlAllowed(e) {
          return (0, c.matchesAssetUrlRegexes)(e, this.allowedUrlRegexes);
        }
        createElement(e, t, n) {
          let r = (0, s.getElementClassForViewClass)(t);
          if (!r) throw Error(`Unknown viewClass: ${t}`);
          return this.createElementWithClass(e, t, r, n);
        }
        createElementWithClass(e, t, n, r) {
          this.styleSheetManager.includeElementClass(n);
          let i = new u.ViewNode(e, t, n, this, this.colorPaletteManager, r);
          (this.nodesById.set(e, i),
            this.nodeIdByHtmlElement.set(i.htmlElement, e));
          let a = this.getCurrentAnimator();
          return (a && i.requestAnimatedAppearance(a), i);
        }
        destroyElement(e) {
          let t = this.nodesById.get(e);
          if (!t) return;
          let n = this.getCurrentAnimator();
          if (n && t.requestAnimatedDisappearance(n)) {
            (n.willApplyLayoutMutation(), this.markLayoutRefreshNeeded());
            return;
          }
          (n?.willApplyLayoutMutation(),
            this.markLayoutRefreshNeeded(),
            this.destroyNodeSubtree(t),
            n || this.requestActiveLayoutAnimationValidation());
        }
        makeElementRoot(e, t) {
          let n = this.getNodeOrThrow(e);
          ((this.rootNode = n),
            n.makeRoot(t),
            this.visibilityObserverController.setRoot(t),
            this.markLayoutRefreshNeeded());
        }
        moveElement(e, t, n) {
          let r = this.nodesById.get(e),
            i = this.nodesById.get(t);
          if (!r || !i)
            throw Error(
              `moveElement: element or parent is missing, id: ${e}, parentId: ${t}`,
            );
          let a = this.getCurrentAnimator();
          (a?.willApplyLayoutMutation(),
            r.move(i, n),
            this.markLayoutRefreshNeeded(),
            a || this.requestActiveLayoutAnimationValidation());
        }
        setAttributeOnElement(e, t, n) {
          this.getNodeOrThrow(e).setAttribute(t, n) &&
            (this.getCurrentAnimator() ||
              this.requestActiveLayoutAnimationValidation(),
            this.markLayoutRefreshNeeded());
        }
        setStyleAttributeOnElement(e, t, n) {
          this.setAttributeOnElement(e, `style`, n);
        }
        getNode(e) {
          return this.nodesById.get(e);
        }
        getRootNode() {
          return this.rootNode ?? void 0;
        }
        isDestroyed() {
          return this.destroyed;
        }
        getNodeIdForHtmlElement(e) {
          return this.nodeIdByHtmlElement.get(e);
        }
        getDebugSnapshot() {
          return (
            this.flush(),
            {
              tree: this.rootNode?.getDebugSnapshot() ?? null,
              viewport: {
                width: typeof window > `u` ? 0 : window.innerWidth,
                height: typeof window > `u` ? 0 : window.innerHeight,
              },
            }
          );
        }
        registerVisibilityObserver(e) {
          this.visibilityObserverController.registerObserver(e);
        }
        scheduleVisibilityRefresh(e) {
          this.visibilityObserverController.scheduleRefresh(e);
        }
        drainScheduledVisibilityRefresh(e) {
          this.visibilityObserverController.drainScheduledRefresh(e);
        }
        drainScheduledLayoutObserverRefresh() {
          this.layoutObserverController.drainScheduledRefresh();
        }
        getElementFrame(e) {
          let t = this.nodesById.get(e);
          if (t) return (0, n.measureElementFrame)(t.htmlElement);
        }
        setElementOnLayoutCallback(e, t, n, r, i) {
          this.layoutObserverController.setOnLayoutCallback(e, t, n, r, i);
        }
        setElementLayoutObserver(e, t, n, r, i, a) {
          this.layoutObserverController.setLayoutObserver(e, t, n, r, i, a);
        }
        getElementLayoutObserver(e, t) {
          return this.layoutObserverController.getLayoutObserver(e, t);
        }
        setElementLayoutAttached(e, t) {
          this.layoutObserverController.setElementAttached(e, t);
        }
        requestLayoutPass() {
          this.layoutObserverController.scheduleRefresh();
        }
        beginRender() {
          this.renderBatchDepth++;
        }
        endRender() {
          (this.renderBatchDepth > 0 && this.renderBatchDepth--,
            this.renderBatchDepth === 0 && this.flush());
        }
        beginAnimation(e, t) {
          (this.flush(), this.animatorStack.push(new a.Animator(e, t, this)));
        }
        endAnimation() {
          let e = this.getCurrentAnimator();
          if (e) {
            if (
              (this.flush(),
              e.prepareForCommit(),
              this.animatorStack.pop(),
              e.empty)
            ) {
              e.complete(!1);
              return;
            }
            this.getOrCreateAnimationController().commit(e);
          }
        }
        cancelAnimation(e) {
          var t;
          (t = this.animationController) == null || t.cancelTransaction(e);
        }
        animatorWillApplyLayoutMutation(e) {
          var t;
          let n = this.captureLayoutAnimationSnapshot(),
            r = e.options.beginFromCurrentState === !0;
          for (let e of n.entries) {
            let t = e.node.getLayoutAnimationFrame(r);
            t && (e.frame = t);
          }
          ((t = this.activeLayoutAnimation) == null || t.cancel(),
            e.addCommitPreparation(d, new o.LayoutAnimationPass(this, n)));
        }
        captureLayoutAnimationSnapshot() {
          return (0, o.captureLayoutSnapshot)(this.rootNode);
        }
        setActiveLayoutAnimation(e) {
          var t;
          (this.activeLayoutAnimation !== e &&
            ((t = this.activeLayoutAnimation) == null || t.cancel()),
            (this.activeLayoutAnimation = e));
        }
        layoutAnimationDidFinish(e) {
          this.activeLayoutAnimation === e &&
            (this.activeLayoutAnimation = void 0);
        }
        onNodeNeedsUpdate(e) {
          if (!(this.destroyed || e !== this.rootNode)) {
            if (this.isFlushing) {
              this.flushRequestedDuringFlush = !0;
              return;
            }
            this.scheduleDirtyFlush();
          }
        }
        enqueueLifecycleCallback(e, t) {
          ((this.pendingLifecycleCallbacks ??= []).push({
            callback: e,
            priority: t,
            sequence: this.nextLifecycleCallbackSequence++,
          }),
            this.isFlushing || this.scheduleDirtyFlush());
        }
        enqueuePostLayoutCallback(e) {
          this.layoutObserverController.enqueuePostLayoutCallback(e);
        }
        flush() {
          var e;
          if (!this.destroyed) {
            if (((this.flushScheduled = !1), this.isFlushing)) {
              this.flushRequestedDuringFlush = !0;
              return;
            }
            ((this.isFlushing = !0),
              this.styleSheetManager.flush(),
              this.layoutObserverController.beginUpdate());
            try {
              do
                ((this.flushRequestedDuringFlush = !1),
                  (e = this.rootNode) == null ||
                    e.update(
                      this.colorPaletteManager.getActiveColorPaletteName(),
                      !1,
                      !1,
                      this.getCurrentAnimator(),
                    ),
                  this.flushLifecycleCallbacks());
              while (this.flushRequestedDuringFlush);
              this.validateActiveLayoutAnimationIfNeeded();
            } finally {
              ((this.isFlushing = !1),
                this.schedulePendingLayoutRefresh(),
                this.layoutObserverController.endUpdate());
            }
          }
        }
        reapplyColorPalettesOnAllNodes() {
          var e;
          ((e = this.rootNode) == null || e.markColorPaletteDirty(!0),
            this.flush());
        }
        setElementVisibilityObserved(e, t, n) {
          n
            ? this.visibilityObserverController.observeElement(e, t)
            : this.visibilityObserverController.unobserveElement(e);
        }
        destroy() {
          var e, t, n;
          if (!this.destroyed) {
            (this.removePaletteChangeListener(),
              (e = this.svgImageCache) == null || e.dispose(),
              (this.layoutRefreshNeeded = !1),
              (this.activeLayoutAnimationValidationNeeded = !1),
              (t = this.activeLayoutAnimation) == null || t.destroy(),
              (this.activeLayoutAnimation = void 0),
              (n = this.animationController) == null || n.destroy(),
              (this.animationController = void 0));
            for (let e of this.animatorStack) e.complete(!0);
            this.animatorStack.length = 0;
            for (let e of Array.from(this.nodesById.values())) e.destroy();
            (this.layoutObserverController.destroy(),
              this.visibilityObserverController.destroy(),
              this.flushLifecycleCallbacks(),
              (this.destroyed = !0),
              this.nodesById.clear(),
              (this.rootNode = null));
          }
        }
        finishPendingRemoval(e) {
          this.nodesById.get(e.id) === e &&
            e.isPendingRemoval() &&
            (this.markLayoutRefreshNeeded(), this.destroyNodeSubtree(e));
        }
        scheduleDirtyFlush() {
          this.renderBatchDepth > 0 ||
            this.flushScheduled ||
            ((this.flushScheduled = !0),
            Promise.resolve().then(() => {
              ((this.flushScheduled = !1), this.flush());
            }));
        }
        getOrCreateAnimationController() {
          return (
            (this.animationController ??= new i.AnimationController()),
            this.animationController
          );
        }
        getCurrentAnimator() {
          return this.animatorStack[this.animatorStack.length - 1];
        }
        requestActiveLayoutAnimationValidation() {
          this.activeLayoutAnimation &&
            ((this.activeLayoutAnimationValidationNeeded = !0),
            this.isFlushing || this.scheduleDirtyFlush());
        }
        validateActiveLayoutAnimationIfNeeded() {
          var e;
          this.activeLayoutAnimationValidationNeeded &&
            ((this.activeLayoutAnimationValidationNeeded = !1),
            (e = this.activeLayoutAnimation) == null ||
              e.cancelAnimationsWithChangedFrames());
        }
        markLayoutRefreshNeeded() {
          this.layoutRefreshNeeded = !0;
        }
        schedulePendingLayoutRefresh() {
          this.layoutRefreshNeeded &&
            ((this.layoutRefreshNeeded = !1),
            this.layoutObserverController.scheduleRefresh());
        }
        onLayoutPassCommitted() {
          this.visibilityObserverController.scheduleRefresh(!0);
        }
        flushLifecycleCallbacks() {
          let e = this.pendingLifecycleCallbacks;
          if (e) {
            e.sort(
              (e, t) => e.priority - t.priority || e.sequence - t.sequence,
            );
            for (let t = 0; t < e.length; t++) e[t].callback();
            e.length = 0;
          }
        }
        getNodeOrThrow(e) {
          let t = this.nodesById.get(e);
          if (!t) throw Error(`ViewNode is missing, id: ${e}`);
          return t;
        }
        destroyNodeSubtree(e) {
          for (let t of e.getChildrenSnapshot()) this.destroyNodeSubtree(t);
          this.destroySingleNode(e);
        }
        destroySingleNode(e) {
          (this.rootNode === e && (this.rootNode = null),
            this.nodesById.delete(e.id),
            this.nodeIdByHtmlElement.delete(e.htmlElement),
            this.layoutObserverController.destroyElement(e.id),
            this.visibilityObserverController.destroyElement(e.id),
            e.destroy());
        }
      };
    ((e.ViewNodeTree = f), (f.treesByContextId = new Map()));
  }),
  Ve = r({ default: () => 223 }),
  He = t(() => {}),
  Ue = i(() => {
    globalThis.__valdiImageRegistry = globalThis.__valdiImageRegistry || {};
  }),
  We = r({
    default: () => wt,
    explore_action_examples: () => st,
    explore_all: () => nt,
    explore_back: () => et,
    explore_baseline: () => lt,
    explore_content_examples: () => ot,
    explore_curated: () => at,
    explore_dismiss_providers: () => Ke,
    explore_empty_message: () => Qe,
    explore_empty_title: () => Ze,
    explore_error_message: () => Xe,
    explore_error_title: () => Ye,
    explore_evergreen: () => rt,
    explore_evergreen_demo: () => it,
    explore_lazy_dreams: () => dt,
    explore_loading: () => qe,
    explore_prompt_library: () => ct,
    explore_providers: () => tt,
    explore_refresh: () => $e,
    explore_retry: () => Z,
    explore_task_suggestions: () => ft,
    explore_thinking: () => Je,
    explore_trending: () => pt,
    explore_use_cases: () => ut,
    feedback_add: () => gt,
    feedback_less: () => ht,
    feedback_more: () => mt,
    feedback_sheet_error: () => Ct,
    feedback_sheet_placeholder: () => xt,
    feedback_sheet_submit: () => St,
    feedback_sheet_title: () => bt,
    l10nsvc: () => Ge,
    suggestion_hidden: () => vt,
    suggestion_hide: () => _t,
    suggestion_show: () => yt,
  }),
  Ge,
  Ke,
  qe,
  Je,
  Ye,
  Xe,
  Z,
  Ze,
  Qe,
  $e,
  et,
  tt,
  nt,
  rt,
  it,
  at,
  ot,
  st,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt = t(() => {
    ((Ge = `sourcefile`),
      (Ke = {
        defaultMessage: `Dismiss sources`,
        description: `Accessibility label for dismissing the floating Explore source menu.`,
      }),
      (qe = {
        defaultMessage: `Loading Explore`,
        description: `Status shown while the Valdi Explore feed loads or refreshes cards.`,
      }),
      (Je = {
        defaultMessage: `Thinking`,
        description: `Shimmering status shown while waiting for the initial Explore feed response.`,
      }),
      (Ye = {
        defaultMessage: `Unable to load Explore`,
        description: `Title shown when loading the Explore feed fails before any cards are available.`,
      }),
      (Xe = {
        defaultMessage: `Something went wrong. Please try again.`,
        description: `Supporting message shown when loading the Explore feed fails before any cards are available.`,
      }),
      (Z = {
        defaultMessage: `Try again`,
        description: `Button that retries loading the Explore feed after an error.`,
      }),
      (Ze = {
        defaultMessage: `No Explore cards`,
        description: `Title shown when the Explore feed does not contain any cards.`,
      }),
      (Qe = {
        defaultMessage: `There is nothing to explore right now.`,
        description: `Supporting message shown when the Explore feed does not contain any cards.`,
      }),
      ($e = {
        defaultMessage: `Refresh Explore`,
        description: `Accessibility label for the action that refreshes the Explore feed.`,
      }),
      (et = {
        defaultMessage: `Back to suggestions [Debug]`,
        description: `Development-only action that returns the Explore homepage feed to its static suggestions. Preserve the Debug marker.`,
      }),
      (tt = {
        defaultMessage: `Sources [Debug]`,
        description: `Development-only heading above the Explore feed source filter options. Preserve the Debug marker.`,
      }),
      (nt = {
        defaultMessage: `All`,
        description: `Development-only Explore feed provider filter option that shows the all Habitat sources.`,
      }),
      (rt = {
        defaultMessage: `Evergreen`,
        description: `Development-only Explore filter for evergreen content from Habitat.`,
      }),
      (it = {
        defaultMessage: `Evergreen demo`,
        description: `Development-only Explore filter for demo content seeded into Habitat on local servers.`,
      }),
      (at = {
        defaultMessage: `Curated`,
        description: `Development-only Explore feed provider filter option for curated example content.`,
      }),
      (ot = {
        defaultMessage: `Content examples`,
        description: `Development-only Explore feed provider filter option for content examples.`,
      }),
      (st = {
        defaultMessage: `Action examples`,
        description: `Development-only Explore feed provider filter option for action examples.`,
      }),
      (ct = {
        defaultMessage: `Prompt library`,
        description: `Development-only Explore feed provider filter option for prompt-library content.`,
      }),
      (lt = {
        defaultMessage: `Baseline`,
        description: `Development-only Explore feed provider filter option for baseline content.`,
      }),
      (ut = {
        defaultMessage: `Use cases`,
        description: `Development-only Explore feed provider filter option for use-case content.`,
      }),
      (dt = {
        defaultMessage: `Lazy dreams`,
        description: `Development-only Explore feed provider filter option for Lazy Dreams content.`,
      }),
      (ft = {
        defaultMessage: `Task suggestions`,
        description: `Development-only Explore feed provider filter option for task-suggestion content.`,
      }),
      (pt = {
        defaultMessage: `Trending`,
        description: `Development-only Explore feed provider filter option for trending content.`,
      }),
      (mt = {
        defaultMessage: `Good suggestion (internal)`,
        description: `Explore feed context menu action with a thumbs-up icon to give positive feedback on this suggestion.`,
      }),
      (ht = {
        defaultMessage: `Bad suggestion (internal)`,
        description: `Explore feed context menu action with a thumbs-down icon to give negative feedback on this suggestion.`,
      }),
      (gt = {
        defaultMessage: `Add feedback (internal)`,
        description: `Explore context menu action opening a freeform feedback sheet.`,
      }),
      (_t = {
        defaultMessage: `Not interested`,
        description: `Explore widget context menu action that hides the individual suggestion's content, keeping its card in the feed.`,
      }),
      (vt = {
        defaultMessage: `Suggestion hidden`,
        description: `Status shown inside an Explore widget in place of its hidden content, alongside an eye-off icon.`,
      }),
      (yt = {
        defaultMessage: `Show suggestion`,
        description: `Context menu action on a hidden Explore widget that restores its original content.`,
      }),
      (bt = {
        defaultMessage: `Share feedback`,
        description: `Title of the Explore suggestion feedback sheet.`,
      }),
      (xt = {
        defaultMessage: `What did you like or dislike about this suggestion?`,
        description: `Placeholder for freeform feedback on an Explore suggestion.`,
      }),
      (St = {
        defaultMessage: `Submit`,
        description: `Button to submit freeform Explore suggestion feedback.`,
      }),
      (Ct = {
        defaultMessage: `Couldn't send feedback. Please try again.`,
        description: `Error shown in the Explore feedback sheet after submission fails. The draft remains available to retry.`,
      }),
      (wt = {
        l10nsvc: Ge,
        explore_dismiss_providers: Ke,
        explore_loading: qe,
        explore_thinking: Je,
        explore_error_title: Ye,
        explore_error_message: Xe,
        explore_retry: Z,
        explore_empty_title: Ze,
        explore_empty_message: Qe,
        explore_refresh: $e,
        explore_back: et,
        explore_providers: tt,
        explore_all: nt,
        explore_evergreen: rt,
        explore_evergreen_demo: it,
        explore_curated: at,
        explore_content_examples: ot,
        explore_action_examples: st,
        explore_prompt_library: ct,
        explore_baseline: lt,
        explore_use_cases: ut,
        explore_lazy_dreams: dt,
        explore_task_suggestions: ft,
        explore_trending: pt,
        feedback_more: mt,
        feedback_less: ht,
        feedback_add: gt,
        suggestion_hide: _t,
        suggestion_hidden: vt,
        suggestion_show: yt,
        feedback_sheet_title: bt,
        feedback_sheet_placeholder: xt,
        feedback_sheet_submit: St,
        feedback_sheet_error: Ct,
      }));
  }),
  Et = r({
    default: () => Zn,
    family_messaging_activation_failed: () => Cn,
    family_messaging_check_status: () => hn,
    family_messaging_code: () => Ut,
    family_messaging_disconnect_required: () => Sn,
    family_messaging_expired: () => yn,
    family_messaging_finish_activation: () => gn,
    family_messaging_incorrect_code: () => vn,
    family_messaging_phone: () => Vt,
    family_messaging_phone_unavailable: () => xn,
    family_messaging_rate_limited: () => bn,
    family_messaging_resend: () => _n,
    family_messaging_send: () => Ht,
    family_messaging_unavailable: () => wn,
    family_onboarding_back: () => Pt,
    family_onboarding_close: () => Ft,
    family_onboarding_code_body: () => $t,
    family_onboarding_code_title: () => Qt,
    family_onboarding_connect_gmail: () => It,
    family_onboarding_continue: () => Bt,
    family_onboarding_gmail_body: () => tn,
    family_onboarding_gmail_connected: () => Lt,
    family_onboarding_gmail_connecting: () => un,
    family_onboarding_gmail_error: () => Rt,
    family_onboarding_gmail_title: () => en,
    family_onboarding_gmail_unavailable: () => dn,
    family_onboarding_intro_body: () => Gt,
    family_onboarding_intro_title: () => Wt,
    family_onboarding_learn_more: () => on,
    family_onboarding_messages_body: () => rn,
    family_onboarding_messages_title: () => nn,
    family_onboarding_messages_unavailable: () => fn,
    family_onboarding_next: () => an,
    family_onboarding_open_messages: () => ln,
    family_onboarding_phone_body: () => Zt,
    family_onboarding_phone_title: () => Xt,
    family_onboarding_phone_unavailable: () => mn,
    family_onboarding_privacy_body: () => Yt,
    family_onboarding_privacy_notice: () => pn,
    family_onboarding_privacy_title: () => Jt,
    family_onboarding_retry: () => zt,
    family_onboarding_skip: () => cn,
    family_onboarding_updates_body: () => qt,
    family_onboarding_updates_title: () => Kt,
    family_onboarding_verify: () => sn,
    family_settings_apps: () => Dn,
    family_settings_apps_description: () => jn,
    family_settings_delete: () => kt,
    family_settings_delete_error: () => jt,
    family_settings_disconnecting: () => At,
    family_settings_email: () => kn,
    family_settings_error: () => Rn,
    family_settings_gmail: () => On,
    family_settings_loading: () => Ln,
    family_settings_local_preview: () => In,
    family_settings_members: () => En,
    family_settings_members_description: () => An,
    family_settings_more: () => Ot,
    family_settings_no_gmail: () => Nn,
    family_settings_no_members: () => Mn,
    family_settings_share_all: () => Fn,
    family_settings_shared_topics: () => Pn,
    family_settings_title: () => Tn,
    family_settings_topic_childcare: () => Vn,
    family_settings_topic_community: () => Xn,
    family_settings_topic_events: () => qn,
    family_settings_topic_health: () => Hn,
    family_settings_topic_home: () => Gn,
    family_settings_topic_meals: () => Wn,
    family_settings_topic_money: () => Un,
    family_settings_topic_pets: () => Yn,
    family_settings_topic_school: () => zn,
    family_settings_topic_sports: () => Bn,
    family_settings_topic_transportation: () => Jn,
    family_settings_topic_travel: () => Kn,
    family_welcome_get_started: () => Nt,
    family_welcome_see_how: () => Mt,
    l10nsvc: () => Dt,
  }),
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un,
  Wn,
  Gn,
  Kn,
  qn,
  Jn,
  Yn,
  Xn,
  Zn,
  Qn = t(() => {
    ((Dt = `sourcefile`),
      (Ot = {
        defaultMessage: `More options`,
        description: `Accessibility label for the Family settings menu.`,
      }),
      (kt = {
        defaultMessage: `Disconnect Messages`,
        description: `Disconnect the current user from Family messaging.`,
      }),
      (At = {
        defaultMessage: `Disconnecting Messages`,
        description: `Accessibility label while Family messaging is being disconnected.`,
      }),
      (jt = {
        defaultMessage: `Couldn’t disconnect Family messaging. Please try again from the menu.`,
        description: `Error after the Family messaging disconnect request fails.`,
      }),
      (Mt = {
        defaultMessage: `See how it works`,
        description: `Button that advances the Family welcome carousel to its second page.`,
      }),
      (Nt = {
        defaultMessage: `Get started`,
        description: `Button that starts Family onboarding from either welcome page.`,
      }),
      (Pt = {
        defaultMessage: `Back`,
        description: `Accessibility label for returning to the previous Family onboarding screen.`,
      }),
      (Ft = {
        defaultMessage: `Close`,
        description: `Accessibility label for closing Family onboarding.`,
      }),
      (It = {
        defaultMessage: `Connect Gmail`,
        description: `Accessibility label for connecting Gmail from Family onboarding.`,
      }),
      (Lt = {
        defaultMessage: `Gmail connected`,
        description: `Accessibility label for a Gmail connection verified by the native host.`,
      }),
      (Rt = {
        defaultMessage: `Couldn’t verify your Gmail connection. Please try again.`,
        description: `Error when the native host could not verify a Gmail connection.`,
      }),
      (zt = {
        defaultMessage: `Retry`,
        description: `Button that asks the native host to check the Gmail connection again.`,
      }),
      (Bt = {
        defaultMessage: `Continue`,
        description: `Button that continues from the current Family onboarding screen.`,
      }),
      (Vt = {
        defaultMessage: `Phone number`,
        description: `Phone-entry Family onboarding prototype.`,
      }),
      (Ht = {
        defaultMessage: `Send code`,
        description: `Phone-entry Family onboarding prototype.`,
      }),
      (Ut = {
        defaultMessage: `Verification code`,
        description: `Family phone verification onboarding.`,
      }),
      (Wt = {
        defaultMessage: `Family help, one text away`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (Gt = {
        defaultMessage: `Text ChatGPT for help with family plans, and get timely updates in Messages.`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (Kt = {
        defaultMessage: `Plan together with shared updates`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (qt = {
        defaultMessage: `Turn updates from your connected apps into plans you can make together.`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (Jt = {
        defaultMessage: `You choose what to share`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (Yt = {
        defaultMessage: `Choose what goes into family updates in a private text with ChatGPT.`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (Xt = {
        defaultMessage: `Use Family in Messages`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (Zt = {
        defaultMessage: `Enter your number. We’ll text you a code.`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (Qt = {
        defaultMessage: `Verify your phone number`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      ($t = {
        defaultMessage: `Enter the 6-digit code we sent by text.`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (en = {
        defaultMessage: `Get family updates
from Gmail`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (tn = {
        defaultMessage: `Connect Gmail now. You’ll choose what to share in a private text with ChatGPT.`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (nn = {
        defaultMessage: `Continue in Messages`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (rn = {
        defaultMessage: `Your family group is ready. Open Messages to set your sharing preferences in a private text with ChatGPT.`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (an = {
        defaultMessage: `Next`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (on = {
        defaultMessage: `Learn more`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (sn = {
        defaultMessage: `Verify number`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (cn = {
        defaultMessage: `Skip`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (ln = {
        defaultMessage: `Open Messages`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (un = {
        defaultMessage: `Checking Gmail…`,
        description: `Loading state while the host prepares or verifies Gmail.`,
      }),
      (dn = {
        defaultMessage: `Gmail connection is unavailable right now. You can skip this step.`,
        description: `Gmail is disabled by the native host in the onboarding preview.`,
      }),
      (fn = {
        defaultMessage: `Opening Messages is not supported by this app version.`,
        description: `Fallback when the host has not supplied an Open Messages action.`,
      }),
      (pn = {
        defaultMessage: `Preview only: sharing preferences are set in a private text with ChatGPT. Nothing is shared here.`,
        description: `Copy in the local-only Family onboarding UI preview.`,
      }),
      (mn = {
        defaultMessage: `Phone verification is not available yet.`,
        description: `Shown in non-debug onboarding until live phone verification is connected.`,
      }),
      (hn = {
        defaultMessage: `Check status`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (gn = {
        defaultMessage: `Finish setup`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (_n = {
        defaultMessage: `Resend code`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (vn = {
        defaultMessage: `Incorrect code. Please try again.`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (yn = {
        defaultMessage: `This code expired. Request a new code.`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (bn = {
        defaultMessage: `Too many attempts. Please wait before trying again.`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (xn = {
        defaultMessage: `This phone number cannot be connected.`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (Sn = {
        defaultMessage: `Another number is already connected. Changing numbers is not supported here yet.`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (Cn = {
        defaultMessage: `Your number was verified, but setup could not finish. Check status to try again.`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (wn = {
        defaultMessage: `Couldn’t complete messaging setup. Please try again.`,
        description: `Family messaging OTP onboarding status or action.`,
      }),
      (Tn = {
        defaultMessage: `Family`,
        description: `Family settings local-preview screen: title.`,
      }),
      (En = {
        defaultMessage: `Members`,
        description: `Family settings local-preview screen: members.`,
      }),
      (Dn = {
        defaultMessage: `Connected apps`,
        description: `Family settings local-preview screen: apps.`,
      }),
      (On = {
        defaultMessage: `Gmail`,
        description: `Family settings local-preview screen: gmail.`,
      }),
      (kn = {
        defaultMessage: `Email`,
        description: `Family settings local-preview screen: email.`,
      }),
      (An = {
        defaultMessage: `View the members of your family group.`,
        description: `Family settings local-preview screen: members description.`,
      }),
      (jn = {
        defaultMessage: `Manage connected apps and preview what they share with your family.`,
        description: `Family settings local-preview screen: apps description.`,
      }),
      (Mn = {
        defaultMessage: `No family members to display.`,
        description: `Family settings local-preview screen: no members.`,
      }),
      (Nn = {
        defaultMessage: `No connected Gmail accounts.`,
        description: `Family settings local-preview screen: no gmail.`,
      }),
      (Pn = {
        defaultMessage: `Shared email topics`,
        description: `Family settings local-preview screen: shared topics.`,
      }),
      (Fn = {
        defaultMessage: `Share all topics`,
        description: `Family settings local-preview screen: share all.`,
      }),
      (In = {
        defaultMessage: `Preview: saved on this device only; doesn’t change sharing.`,
        description: `Family settings local-preview screen: local preview.`,
      }),
      (Ln = {
        defaultMessage: `Loading Family…`,
        description: `Family settings local-preview screen: loading.`,
      }),
      (Rn = {
        defaultMessage: `Couldn’t load Family settings. Please try again.`,
        description: `Family settings local-preview screen: error.`,
      }),
      (zn = {
        defaultMessage: `School & learning`,
        description: `Family settings local-preview screen: topic school.`,
      }),
      (Bn = {
        defaultMessage: `Sports & activities`,
        description: `Family settings local-preview screen: topic sports.`,
      }),
      (Vn = {
        defaultMessage: `Childcare`,
        description: `Family settings local-preview screen: topic childcare.`,
      }),
      (Hn = {
        defaultMessage: `Health & care`,
        description: `Family settings local-preview screen: topic health.`,
      }),
      (Un = {
        defaultMessage: `Money & bills`,
        description: `Family settings local-preview screen: topic money.`,
      }),
      (Wn = {
        defaultMessage: `Meals & groceries`,
        description: `Family settings local-preview screen: topic meals.`,
      }),
      (Gn = {
        defaultMessage: `Home & chores`,
        description: `Family settings local-preview screen: topic home.`,
      }),
      (Kn = {
        defaultMessage: `Travel`,
        description: `Family settings local-preview screen: topic travel.`,
      }),
      (qn = {
        defaultMessage: `Events & celebrations`,
        description: `Family settings local-preview screen: topic events.`,
      }),
      (Jn = {
        defaultMessage: `Transportation`,
        description: `Family settings local-preview screen: topic transportation.`,
      }),
      (Yn = {
        defaultMessage: `Pets`,
        description: `Family settings local-preview screen: topic pets.`,
      }),
      (Xn = {
        defaultMessage: `Community`,
        description: `Family settings local-preview screen: topic community.`,
      }),
      (Zn = {
        l10nsvc: Dt,
        family_settings_more: Ot,
        family_settings_delete: kt,
        family_settings_disconnecting: At,
        family_settings_delete_error: jt,
        family_welcome_see_how: Mt,
        family_welcome_get_started: Nt,
        family_onboarding_back: Pt,
        family_onboarding_close: Ft,
        family_onboarding_connect_gmail: It,
        family_onboarding_gmail_connected: Lt,
        family_onboarding_gmail_error: Rt,
        family_onboarding_retry: zt,
        family_onboarding_continue: Bt,
        family_messaging_phone: Vt,
        family_messaging_send: Ht,
        family_messaging_code: Ut,
        family_onboarding_intro_title: Wt,
        family_onboarding_intro_body: Gt,
        family_onboarding_updates_title: Kt,
        family_onboarding_updates_body: qt,
        family_onboarding_privacy_title: Jt,
        family_onboarding_privacy_body: Yt,
        family_onboarding_phone_title: Xt,
        family_onboarding_phone_body: Zt,
        family_onboarding_code_title: Qt,
        family_onboarding_code_body: $t,
        family_onboarding_gmail_title: en,
        family_onboarding_gmail_body: tn,
        family_onboarding_messages_title: nn,
        family_onboarding_messages_body: rn,
        family_onboarding_next: an,
        family_onboarding_learn_more: on,
        family_onboarding_verify: sn,
        family_onboarding_skip: cn,
        family_onboarding_open_messages: ln,
        family_onboarding_gmail_connecting: un,
        family_onboarding_gmail_unavailable: dn,
        family_onboarding_messages_unavailable: fn,
        family_onboarding_privacy_notice: pn,
        family_onboarding_phone_unavailable: mn,
        family_messaging_check_status: hn,
        family_messaging_finish_activation: gn,
        family_messaging_resend: _n,
        family_messaging_incorrect_code: vn,
        family_messaging_expired: yn,
        family_messaging_rate_limited: bn,
        family_messaging_phone_unavailable: xn,
        family_messaging_disconnect_required: Sn,
        family_messaging_activation_failed: Cn,
        family_messaging_unavailable: wn,
        family_settings_title: Tn,
        family_settings_members: En,
        family_settings_apps: Dn,
        family_settings_gmail: On,
        family_settings_email: kn,
        family_settings_members_description: An,
        family_settings_apps_description: jn,
        family_settings_no_members: Mn,
        family_settings_no_gmail: Nn,
        family_settings_shared_topics: Pn,
        family_settings_share_all: Fn,
        family_settings_local_preview: In,
        family_settings_loading: Ln,
        family_settings_error: Rn,
        family_settings_topic_school: zn,
        family_settings_topic_sports: Bn,
        family_settings_topic_childcare: Vn,
        family_settings_topic_health: Hn,
        family_settings_topic_money: Un,
        family_settings_topic_meals: Wn,
        family_settings_topic_home: Gn,
        family_settings_topic_travel: Kn,
        family_settings_topic_events: qn,
        family_settings_topic_transportation: Jn,
        family_settings_topic_pets: Yn,
        family_settings_topic_community: Xn,
      }));
  }),
  $n = r({
    default: () => Cr,
    finance_dashboard_back_accessibility_label: () => nr,
    finance_dashboard_empty_detail: () => xr,
    finance_dashboard_empty_title: () => br,
    finance_dashboard_error_detail: () => yr,
    finance_dashboard_error_title: () => vr,
    finance_dashboard_hide_values_accessibility_label: () => or,
    finance_dashboard_load_more: () => _r,
    finance_dashboard_loading_more_error: () => hr,
    finance_dashboard_loading_more_status: () => mr,
    finance_dashboard_overview_title: () => sr,
    finance_dashboard_refresh: () => ur,
    finance_dashboard_refreshing_status: () => cr,
    finance_dashboard_show_values_accessibility_label: () => ar,
    finance_dashboard_starter_card_accessibility_label: () => fr,
    finance_dashboard_starter_section_title: () => dr,
    finance_dashboard_subtitle: () => ir,
    finance_dashboard_title: () => rr,
    finance_dashboard_try_again: () => gr,
    finance_dashboard_updated_status: () => lr,
    finance_dashboard_widget_action_label: () => Sr,
    finance_dashboard_widgets_section_title: () => pr,
    finance_linked_institution_fallback_name: () => tr,
    l10nsvc: () => er,
  }),
  er,
  tr,
  nr,
  rr,
  ir,
  ar,
  or,
  sr,
  cr,
  lr,
  ur,
  dr,
  fr,
  pr,
  mr,
  hr,
  gr,
  _r,
  vr,
  yr,
  br,
  xr,
  Sr,
  Cr,
  wr = t(() => {
    ((er = `sourcefile`),
      (tr = {
        defaultMessage: `Financial institution`,
        description: `Generic name for a successfully linked institution when the provider did not return its name.`,
      }),
      (nr = {
        defaultMessage: `Back`,
        description: `Screen-reader label for the button that returns from the Finance dashboard to the previous screen.`,
      }),
      (rr = {
        defaultMessage: `Finance`,
        description: `Main heading identifying the user's Finance dashboard.`,
      }),
      (ir = {
        defaultMessage: `Your financial snapshot`,
        description: `Subtitle describing the summary presented on the Finance dashboard.`,
      }),
      (ar = {
        defaultMessage: `Show financial values`,
        description: `Screen-reader label for the dashboard button that reveals hidden financial balances and values.`,
      }),
      (or = {
        defaultMessage: `Hide financial values`,
        description: `Screen-reader label for the dashboard button that hides sensitive financial balances and values.`,
      }),
      (sr = {
        defaultMessage: `Overview`,
        description: `Heading above the Finance dashboard's connected-account summary.`,
      }),
      (cr = {
        defaultMessage: `Refreshing your dashboard…`,
        description: `Status shown while the Finance dashboard retrieves updated information from connected accounts.`,
      }),
      (lr = {
        defaultMessage: `Updated from your connected accounts`,
        description: `Status explaining that dashboard information reflects the user's connected financial accounts.`,
      }),
      (ur = {
        defaultMessage: `Refresh`,
        description: `Button that retrieves updated financial information for the dashboard.`,
      }),
      (dr = {
        defaultMessage: `Get more from Finance`,
        description: `Heading above suggested actions that help the user get more value from the Finance dashboard.`,
      }),
      (fr = {
        defaultMessage: `{title}. {description}`,
        description: `Screen-reader label combining a suggested Finance action's backend-provided title and description.`,
        example: `Connect an account. See your latest balances and transactions.`,
      }),
      (pr = {
        defaultMessage: `Your dashboard`,
        description: `Heading above the collection of personalized financial dashboard cards.`,
      }),
      (mr = {
        defaultMessage: `Loading more…`,
        description: `Status shown while the Finance dashboard retrieves another page of financial cards.`,
      }),
      (hr = {
        defaultMessage: `More cards could not be loaded.`,
        description: `Error shown when another page of Finance dashboard cards cannot be retrieved.`,
      }),
      (gr = {
        defaultMessage: `Try again`,
        description: `Button that retries loading the Finance dashboard or an additional page of dashboard cards.`,
      }),
      (_r = {
        defaultMessage: `Load more`,
        description: `Button that retrieves another page of Finance dashboard cards.`,
      }),
      (vr = {
        defaultMessage: `Finance hit a snag`,
        description: `Heading shown when the Finance dashboard cannot be loaded.`,
      }),
      (yr = {
        defaultMessage: `The host API could not load your dashboard.`,
        description: `Explanation shown when the host application cannot retrieve the user's Finance dashboard.`,
      }),
      (br = {
        defaultMessage: `Your dashboard is ready for data`,
        description: `Heading shown when the Finance dashboard does not yet have any financial cards.`,
      }),
      (xr = {
        defaultMessage: `Connect an account or refresh after your financial data has synced.`,
        description: `Instructions shown when the Finance dashboard has no cards because financial data is not yet available.`,
      }),
      (Sr = {
        defaultMessage: `{actionType} from {widgetId}`,
        description: `Confirmation banner identifying a completed dashboard action and the financial card that initiated it.`,
        example: `finance_connect_account from account-widget`,
      }),
      (Cr = {
        l10nsvc: er,
        finance_linked_institution_fallback_name: tr,
        finance_dashboard_back_accessibility_label: nr,
        finance_dashboard_title: rr,
        finance_dashboard_subtitle: ir,
        finance_dashboard_show_values_accessibility_label: ar,
        finance_dashboard_hide_values_accessibility_label: or,
        finance_dashboard_overview_title: sr,
        finance_dashboard_refreshing_status: cr,
        finance_dashboard_updated_status: lr,
        finance_dashboard_refresh: ur,
        finance_dashboard_starter_section_title: dr,
        finance_dashboard_starter_card_accessibility_label: fr,
        finance_dashboard_widgets_section_title: pr,
        finance_dashboard_loading_more_status: mr,
        finance_dashboard_loading_more_error: hr,
        finance_dashboard_try_again: gr,
        finance_dashboard_load_more: _r,
        finance_dashboard_error_title: vr,
        finance_dashboard_error_detail: yr,
        finance_dashboard_empty_title: br,
        finance_dashboard_empty_detail: xr,
        finance_dashboard_widget_action_label: Sr,
      }));
  }),
  Tr = r({
    default: () => ta,
    finance_accounts_account_type_fallback: () => li,
    finance_accounts_add_account: () => jr,
    finance_accounts_credit_account_type: () => Di,
    finance_accounts_credit_back: () => vi,
    finance_accounts_credit_bureau: () => Oi,
    finance_accounts_credit_follow_up: () => Fi,
    finance_accounts_credit_information: () => Si,
    finance_accounts_credit_institution: () => Ci,
    finance_accounts_credit_institution_name: () => di,
    finance_accounts_credit_load_error: () => xi,
    finance_accounts_credit_loading: () => yi,
    finance_accounts_credit_metric_all_accounts: () => Ui,
    finance_accounts_credit_metric_available_credit: () => Wi,
    finance_accounts_credit_metric_credit_checks: () => Gi,
    finance_accounts_credit_metric_credit_history: () => Ri,
    finance_accounts_credit_metric_credit_usage: () => Bi,
    finance_accounts_credit_metric_oldest_account: () => zi,
    finance_accounts_credit_metric_on_time: () => Li,
    finance_accounts_credit_metric_payment_history: () => Ii,
    finance_accounts_credit_metric_reported_inquiries: () => Ki,
    finance_accounts_credit_metric_total_balances: () => Hi,
    finance_accounts_credit_metric_utilization: () => Vi,
    finance_accounts_credit_multiple_inquiries: () => Yi,
    finance_accounts_credit_multiple_months: () => Zi,
    finance_accounts_credit_multiple_years: () => $i,
    finance_accounts_credit_one_inquiry: () => Ji,
    finance_accounts_credit_one_month: () => Xi,
    finance_accounts_credit_one_year: () => Qi,
    finance_accounts_credit_percentage: () => qi,
    finance_accounts_credit_remove: () => ki,
    finance_accounts_credit_remove_cancel: () => Ni,
    finance_accounts_credit_remove_confirm: () => Mi,
    finance_accounts_credit_remove_description: () => ji,
    finance_accounts_credit_remove_error: () => Pi,
    finance_accounts_credit_remove_title: () => Ai,
    finance_accounts_credit_report_date: () => Ei,
    finance_accounts_credit_report_date_unavailable: () => gi,
    finance_accounts_credit_reported_relative_date: () => hi,
    finance_accounts_credit_reported_today: () => pi,
    finance_accounts_credit_reported_yesterday: () => mi,
    finance_accounts_credit_row_accessibility_label: () => fi,
    finance_accounts_credit_score_date: () => Ti,
    finance_accounts_credit_score_model: () => wi,
    finance_accounts_credit_summary: () => _i,
    finance_accounts_credit_unavailable: () => bi,
    finance_accounts_credit_years_and_months: () => ea,
    finance_accounts_empty: () => Ar,
    finance_accounts_financial_institution: () => Mr,
    finance_accounts_load_error: () => Or,
    finance_accounts_loading_accessibility_label: () => Dr,
    finance_accounts_pending_institution_accessibility_label: () => Nr,
    finance_accounts_repair: () => Lr,
    finance_accounts_repair_description_with_institution: () => Fr,
    finance_accounts_repair_description_without_institution: () => Ir,
    finance_accounts_repair_title: () => Pr,
    finance_accounts_retry: () => kr,
    finance_accounts_section_asset_share: () => Br,
    finance_accounts_section_cash: () => Wr,
    finance_accounts_section_collapsed_accessibility_label: () => zr,
    finance_accounts_section_credit_cards: () => Jr,
    finance_accounts_section_credit_score: () => ui,
    finance_accounts_section_expanded_accessibility_label: () => Rr,
    finance_accounts_section_investments: () => Gr,
    finance_accounts_section_liability_share: () => Vr,
    finance_accounts_section_loans: () => Yr,
    finance_accounts_section_other_assets: () => qr,
    finance_accounts_section_payroll: () => Xr,
    finance_accounts_section_real_estate: () => Kr,
    finance_accounts_share_greater_than: () => Ur,
    finance_accounts_share_less_than: () => Hr,
    finance_accounts_status_analyzing: () => $r,
    finance_accounts_status_repair_needed: () => Zr,
    finance_accounts_status_sync_failed: () => Qr,
    finance_accounts_status_syncing: () => ei,
    finance_accounts_updated_just_now: () => ni,
    finance_accounts_updated_multiple_days_ago: () => ci,
    finance_accounts_updated_multiple_hours_ago: () => oi,
    finance_accounts_updated_multiple_minutes_ago: () => ii,
    finance_accounts_updated_one_day_ago: () => si,
    finance_accounts_updated_one_hour_ago: () => ai,
    finance_accounts_updated_one_minute_ago: () => ri,
    finance_accounts_updated_recently: () => ti,
    l10nsvc: () => Er,
  }),
  Er,
  Dr,
  Or,
  kr,
  Ar,
  jr,
  Mr,
  Nr,
  Pr,
  Fr,
  Ir,
  Lr,
  Rr,
  zr,
  Br,
  Vr,
  Hr,
  Ur,
  Wr,
  Gr,
  Kr,
  qr,
  Jr,
  Yr,
  Xr,
  Zr,
  Qr,
  $r,
  ei,
  ti,
  ni,
  ri,
  ii,
  ai,
  oi,
  si,
  ci,
  li,
  ui,
  di,
  fi,
  pi,
  mi,
  hi,
  gi,
  _i,
  vi,
  yi,
  bi,
  xi,
  Si,
  Ci,
  wi,
  Ti,
  Ei,
  Di,
  Oi,
  ki,
  Ai,
  ji,
  Mi,
  Ni,
  Pi,
  Fi,
  Ii,
  Li,
  Ri,
  zi,
  Bi,
  Vi,
  Hi,
  Ui,
  Wi,
  Gi,
  Ki,
  qi,
  Ji,
  Yi,
  Xi,
  Zi,
  Qi,
  $i,
  ea,
  ta,
  na = t(() => {
    ((Er = `sourcefile`),
      (Dr = {
        defaultMessage: `Loading accounts`,
        description: `Screen-reader label announced while the Finance Accounts list is loading.`,
      }),
      (Or = {
        defaultMessage: `We couldn't load your connected accounts.`,
        description: `Error message shown when the Finance Accounts list cannot be loaded.`,
      }),
      (kr = {
        defaultMessage: `Retry`,
        description: `Action that retries loading the Finance Accounts list.`,
      }),
      (Ar = {
        defaultMessage: `No connected accounts yet.`,
        description: `Message shown when the user has no connected financial accounts.`,
      }),
      (jr = {
        defaultMessage: `Add account`,
        description: `Action and accessibility label for connecting another financial account.`,
      }),
      (Mr = {
        defaultMessage: `Financial institution`,
        description: `Fallback name shown when a connected financial institution has no available name.`,
      }),
      (Nr = {
        defaultMessage: `{institutionName}, {status}`,
        description: `Screen-reader label combining a pending financial institution's name and synchronization status.`,
        example: `Community Bank, Syncing`,
      }),
      (Pr = {
        defaultMessage: `Repair bank connection`,
        description: `Heading shown when a financial institution connection needs to be repaired.`,
      }),
      (Fr = {
        defaultMessage: `Your connection with {institutionName} was disrupted, and you will need to sign into the bank again.`,
        description: `Explanation shown when a named financial institution connection needs to be repaired.`,
        example: `Your connection with Community Bank was disrupted, and you will need to sign into the bank again.`,
      }),
      (Ir = {
        defaultMessage: `Your connection with your bank was disrupted, and you will need to sign into the bank again.`,
        description: `Explanation shown when an unnamed financial institution connection needs to be repaired.`,
      }),
      (Lr = {
        defaultMessage: `Repair`,
        description: `Action that starts repairing a disconnected financial institution.`,
      }),
      (Rr = {
        defaultMessage: `{sectionName}, expanded`,
        description: `Screen-reader label for an expanded financial account section.`,
        example: `Cash, expanded`,
      }),
      (zr = {
        defaultMessage: `{sectionName}, collapsed`,
        description: `Screen-reader label for a collapsed financial account section.`,
        example: `Cash, collapsed`,
      }),
      (Br = {
        defaultMessage: `{percentage}% of assets`,
        description: `Percentage of total assets represented by a section. The placeholder is an already localized number or comparison, such as 25, 0.4, <0.1, or >99.9, without a percent sign.`,
        example: `25% of assets`,
      }),
      (Vr = {
        defaultMessage: `{percentage}% of liabilities`,
        description: `Percentage of total liabilities represented by a section. The placeholder is an already localized number or comparison, such as 25, 0.4, <0.1, or >99.9, without a percent sign.`,
        example: `25% of liabilities`,
      }),
      (Hr = {
        defaultMessage: `<{percentage}`,
        description: `Share smaller than the displayed precision. The placeholder is an already localized number, such as 0.1 or 0,1. Preserve the less-than meaning without a percent sign; the surrounding section label supplies it.`,
        example: `<0.1`,
      }),
      (Ur = {
        defaultMessage: `>{percentage}`,
        description: `Share above the largest displayed partial percentage but below 100 percent. The placeholder is an already localized number, such as 99.9 or 99,9. Preserve the greater-than meaning without a percent sign; the surrounding section label supplies it.`,
        example: `>99.9`,
      }),
      (Wr = {
        defaultMessage: `Cash`,
        description: `Heading for cash and deposit financial accounts.`,
      }),
      (Gr = {
        defaultMessage: `Investments`,
        description: `Heading for investment financial accounts.`,
      }),
      (Kr = {
        defaultMessage: `Real estate`,
        description: `Heading for financial accounts representing real-estate assets.`,
      }),
      (qr = {
        defaultMessage: `Other assets`,
        description: `Heading for financial accounts representing other assets.`,
      }),
      (Jr = {
        defaultMessage: `Credit cards`,
        description: `Heading for credit-card financial accounts.`,
      }),
      (Yr = {
        defaultMessage: `Loans`,
        description: `Heading for loan and mortgage financial accounts.`,
      }),
      (Xr = {
        defaultMessage: `Payroll`,
        description: `Heading for payroll financial accounts.`,
      }),
      (Zr = {
        defaultMessage: `Repair needed`,
        description: `Status and screen-reader label for a disconnected financial institution.`,
      }),
      (Qr = {
        defaultMessage: `Last sync failed`,
        description: `Status and screen-reader label for a financial account whose last synchronization failed.`,
      }),
      ($r = {
        defaultMessage: `Analyzing`,
        description: `Status shown while a connected financial account's data is being analyzed.`,
      }),
      (ei = {
        defaultMessage: `Syncing`,
        description: `Status shown while a connected financial account is synchronizing.`,
      }),
      (ti = {
        defaultMessage: `Updated recently`,
        description: `Fallback synchronization timestamp shown when a financial account has no usable update time.`,
      }),
      (ni = {
        defaultMessage: `Just now`,
        description: `Synchronization timestamp shown when a financial account was updated less than one minute ago.`,
      }),
      (ri = {
        defaultMessage: `{count%d} minute ago`,
        description: `Synchronization timestamp shown when a financial account was updated exactly one minute ago.`,
        example: `1 minute ago`,
      }),
      (ii = {
        defaultMessage: `{count%d} minutes ago`,
        description: `Synchronization timestamp shown when a financial account was updated multiple minutes ago.`,
        example: `12 minutes ago`,
      }),
      (ai = {
        defaultMessage: `{count%d} hour ago`,
        description: `Synchronization timestamp shown when a financial account was updated exactly one hour ago.`,
        example: `1 hour ago`,
      }),
      (oi = {
        defaultMessage: `{count%d} hours ago`,
        description: `Synchronization timestamp shown when a financial account was updated multiple hours ago.`,
        example: `2 hours ago`,
      }),
      (si = {
        defaultMessage: `{count%d} day ago`,
        description: `Synchronization timestamp shown when a financial account was updated exactly one day ago.`,
        example: `1 day ago`,
      }),
      (ci = {
        defaultMessage: `{count%d} days ago`,
        description: `Synchronization timestamp shown when a financial account was updated multiple days ago.`,
        example: `2 days ago`,
      }),
      (li = {
        defaultMessage: `Account`,
        description: `Fallback account-type label shown when a financial account has no provider-supplied type.`,
      }),
      (ui = {
        defaultMessage: `Credit score`,
        description: `Short heading for the collapsible credit-report section in ChatGPT Personal Finance Accounts. Users can expand it to open their connected credit bureau.`,
      }),
      (di = {
        defaultMessage: `Experian`,
        description: `Name of the credit bureau shown in ChatGPT Personal Finance Accounts and credit-account details. Experian is a brand name; do not translate it.`,
      }),
      (fi = {
        defaultMessage: `Experian credit score, {score}`,
        description: `Screen-reader label for the credit-bureau row in ChatGPT Personal Finance Accounts. Selecting the row opens credit-account details. The score placeholder is a localized score or a privacy mask, not always a number.`,
        example: `Experian credit score, 742`,
      }),
      (pi = {
        defaultMessage: `Reported today`,
        description: `Compact status below the Experian score in ChatGPT Personal Finance Accounts when the provider's report date is today. Use the score date only when no report date is available. This is not the time ChatGPT last synchronized.`,
      }),
      (mi = {
        defaultMessage: `Reported yesterday`,
        description: `Compact status below the Experian score in ChatGPT Personal Finance Accounts when the provider's report date is yesterday. Use the score date only when no report date is available. This is not the time ChatGPT last synchronized.`,
      }),
      (hi = {
        defaultMessage: `Reported {date}`,
        description: `Compact status below the Experian score in ChatGPT Personal Finance Accounts. The date placeholder is an already localized relative day phrase, such as 2 days ago. It describes the provider's report date, falling back to the score date, and is not an app synchronization time.`,
        example: `Reported 2 days ago`,
      }),
      (gi = {
        defaultMessage: `Report date unavailable`,
        description: `Compact status below the Experian score in ChatGPT Personal Finance Accounts when neither the provider's report date nor the score date is available.`,
      }),
      (_i = {
        defaultMessage: `{score} credit score`,
        description: `Subtitle below Experian in ChatGPT Personal Finance credit-account details. The score placeholder contains a localized score or a privacy mask; it may not be numeric.`,
        example: `742 credit score`,
      }),
      (vi = {
        defaultMessage: `Back to accounts`,
        description: `Accessible label for the back button on the shared ChatGPT Personal Finance credit-account details screen. It returns the user to the Accounts list.`,
      }),
      (yi = {
        defaultMessage: `Loading credit score`,
        description: `Screen-reader status while ChatGPT Personal Finance credit-account details loads the user's normalized credit report.`,
      }),
      (bi = {
        defaultMessage: `Credit score unavailable.`,
        description: `Neutral empty state in ChatGPT Personal Finance credit-account details when the user no longer has an available credit report.`,
      }),
      (xi = {
        defaultMessage: `We couldn't load your credit score.`,
        description: `Error message in ChatGPT Personal Finance credit-account details when the normalized credit report request fails. A Retry button appears below it.`,
      }),
      (Si = {
        defaultMessage: `Credit information`,
        description: `Heading above available provider-reported credit-health metrics in ChatGPT Personal Finance credit-account details.`,
      }),
      (Ci = {
        defaultMessage: `Institution`,
        description: `Short metadata label for the credit bureau's name in ChatGPT Personal Finance credit-account details.`,
      }),
      (wi = {
        defaultMessage: `Score model`,
        description: `Short metadata label for the reported scoring model, such as VantageScore 3.0, in ChatGPT Personal Finance credit-account details.`,
      }),
      (Ti = {
        defaultMessage: `Score date`,
        description: `Short metadata label for the provider-reported date of the credit score in ChatGPT Personal Finance credit-account details. This is not an app synchronization time.`,
      }),
      (Ei = {
        defaultMessage: `Report date`,
        description: `Short metadata label for the provider-reported date of the credit report in ChatGPT Personal Finance credit-account details.`,
      }),
      (Di = {
        defaultMessage: `Account type`,
        description: `Short metadata label identifying the kind of connection in ChatGPT Personal Finance credit-account details. The value is Credit bureau.`,
      }),
      (Oi = {
        defaultMessage: `Credit bureau`,
        description: `Account-type value for an Experian credit-report connection in ChatGPT Personal Finance credit-account details. A credit bureau is an organization that maintains consumer credit reports.`,
      }),
      (ki = {
        defaultMessage: `Remove account`,
        description: `Button in ChatGPT Personal Finance credit-account details that asks the user to confirm removing their credit connection and locally stored reports. It does not remove bank accounts.`,
      }),
      (Ai = {
        defaultMessage: `Remove credit account?`,
        description: `Title of the confirmation dialog opened from ChatGPT Personal Finance credit-account details before removing the user's credit connection.`,
      }),
      (ji = {
        defaultMessage: `This removes your credit connection and locally stored credit reports from ChatGPT. It does not disconnect your bank accounts.`,
        description: `Body of the confirmation dialog for removing the user's credit account in ChatGPT Personal Finance. Explain the scope calmly and precisely; do not imply deletion of the credit bureau's own records.`,
      }),
      (Mi = {
        defaultMessage: `Remove`,
        description: `Short destructive confirmation button in the ChatGPT Personal Finance credit-account removal dialog. Selecting it starts removing the user's credit connection and locally stored reports.`,
      }),
      (Ni = {
        defaultMessage: `Cancel`,
        description: `Short button in the ChatGPT Personal Finance credit-account removal dialog that keeps the connection and closes the confirmation.`,
      }),
      (Pi = {
        defaultMessage: `We couldn't remove your credit account. Try again.`,
        description: `Error in the ChatGPT Personal Finance credit-account removal confirmation when the request fails. The existing report remains visible, and the user may retry or cancel.`,
      }),
      (Fi = {
        defaultMessage: `Follow up`,
        description: `Short button in ChatGPT Personal Finance credit-account details that opens a conversation to ask ChatGPT about the user's credit information.`,
      }),
      (Ii = {
        defaultMessage: `Payment history`,
        description: `Short label for the provider-reported percentage of on-time payments in ChatGPT Personal Finance credit-account details.`,
      }),
      (Li = {
        defaultMessage: `On time`,
        description: `Short secondary label beneath a payment-history percentage in ChatGPT Personal Finance credit-account details. It explains that the percentage describes payments made on time.`,
      }),
      (Ri = {
        defaultMessage: `Credit history`,
        description: `Short label for the provider-reported age of the oldest credit account in ChatGPT Personal Finance credit-account details.`,
      }),
      (zi = {
        defaultMessage: `Oldest account`,
        description: `Short secondary label beneath credit-history age in ChatGPT Personal Finance credit-account details. The value describes the oldest reported account, not an average.`,
      }),
      (Bi = {
        defaultMessage: `Credit usage`,
        description: `Short label for the reported portion of available revolving credit in use in ChatGPT Personal Finance credit-account details.`,
      }),
      (Vi = {
        defaultMessage: `Utilization`,
        description: `Short secondary label beneath the reported credit-usage percentage in ChatGPT Personal Finance credit-account details.`,
      }),
      (Hi = {
        defaultMessage: `Total balances`,
        description: `Short label for total provider-reported credit-account balances in ChatGPT Personal Finance credit-account details.`,
      }),
      (Ui = {
        defaultMessage: `All accounts`,
        description: `Short secondary label below a reported total balance or available-credit amount in ChatGPT Personal Finance credit-account details. It refers to accounts included in the credit report.`,
      }),
      (Wi = {
        defaultMessage: `Available credit`,
        description: `Short label for the provider-reported credit remaining available in ChatGPT Personal Finance credit-account details.`,
      }),
      (Gi = {
        defaultMessage: `Credit checks`,
        description: `Short label for the provider-reported credit inquiry count in ChatGPT Personal Finance credit-account details. Do not imply that all inquiries are hard checks.`,
      }),
      (Ki = {
        defaultMessage: `Reported inquiries`,
        description: `Short secondary label under the credit-check count in ChatGPT Personal Finance credit-account details. No specific lookback period or hard-versus-soft classification is known.`,
      }),
      (qi = {
        defaultMessage: `{percentage}%`,
        description: `A provider-reported percentage value in ChatGPT Personal Finance credit-account details. The percentage placeholder is an already localized number; preserve the percent meaning.`,
        example: `98.5%`,
      }),
      (Ji = {
        defaultMessage: `1 inquiry`,
        description: `Credit-check value in ChatGPT Personal Finance credit-account details when the report contains exactly one inquiry.`,
      }),
      (Yi = {
        defaultMessage: `{count} inquiries`,
        description: `Credit-check value in ChatGPT Personal Finance credit-account details when the reported inquiry count is zero or greater than one. The count is an already localized whole number.`,
        example: `3 inquiries`,
      }),
      (Xi = {
        defaultMessage: `1 month`,
        description: `Credit-history age in ChatGPT Personal Finance credit-account details when the oldest reported account is exactly one completed month old.`,
      }),
      (Zi = {
        defaultMessage: `{months} months`,
        description: `Credit-history age in ChatGPT Personal Finance credit-account details when the oldest reported account is under one year old and its age is not exactly one month. The months placeholder is an already localized whole number.`,
        example: `7 months`,
      }),
      (Qi = {
        defaultMessage: `1 year`,
        description: `Credit-history age in ChatGPT Personal Finance credit-account details when the oldest reported account is exactly twelve completed months old.`,
      }),
      ($i = {
        defaultMessage: `{years} years`,
        description: `Credit-history age in ChatGPT Personal Finance credit-account details when the oldest reported account is a whole number of years old, greater than one. The years placeholder is an already localized whole number.`,
        example: `8 years`,
      }),
      (ea = {
        defaultMessage: `{years} yr {months} mo`,
        description: `Compact credit-history age in ChatGPT Personal Finance credit-account details when the oldest reported account is at least one year old with additional completed months. Both placeholders are localized whole numbers. Use short, unambiguous year and month units that fit beside the metric label.`,
        example: `8 yr 3 mo`,
      }),
      (ta = {
        l10nsvc: Er,
        finance_accounts_loading_accessibility_label: Dr,
        finance_accounts_load_error: Or,
        finance_accounts_retry: kr,
        finance_accounts_empty: Ar,
        finance_accounts_add_account: jr,
        finance_accounts_financial_institution: Mr,
        finance_accounts_pending_institution_accessibility_label: Nr,
        finance_accounts_repair_title: Pr,
        finance_accounts_repair_description_with_institution: Fr,
        finance_accounts_repair_description_without_institution: Ir,
        finance_accounts_repair: Lr,
        finance_accounts_section_expanded_accessibility_label: Rr,
        finance_accounts_section_collapsed_accessibility_label: zr,
        finance_accounts_section_asset_share: Br,
        finance_accounts_section_liability_share: Vr,
        finance_accounts_share_less_than: Hr,
        finance_accounts_share_greater_than: Ur,
        finance_accounts_section_cash: Wr,
        finance_accounts_section_investments: Gr,
        finance_accounts_section_real_estate: Kr,
        finance_accounts_section_other_assets: qr,
        finance_accounts_section_credit_cards: Jr,
        finance_accounts_section_loans: Yr,
        finance_accounts_section_payroll: Xr,
        finance_accounts_status_repair_needed: Zr,
        finance_accounts_status_sync_failed: Qr,
        finance_accounts_status_analyzing: $r,
        finance_accounts_status_syncing: ei,
        finance_accounts_updated_recently: ti,
        finance_accounts_updated_just_now: ni,
        finance_accounts_updated_one_minute_ago: ri,
        finance_accounts_updated_multiple_minutes_ago: ii,
        finance_accounts_updated_one_hour_ago: ai,
        finance_accounts_updated_multiple_hours_ago: oi,
        finance_accounts_updated_one_day_ago: si,
        finance_accounts_updated_multiple_days_ago: ci,
        finance_accounts_account_type_fallback: li,
        finance_accounts_section_credit_score: ui,
        finance_accounts_credit_institution_name: di,
        finance_accounts_credit_row_accessibility_label: fi,
        finance_accounts_credit_reported_today: pi,
        finance_accounts_credit_reported_yesterday: mi,
        finance_accounts_credit_reported_relative_date: hi,
        finance_accounts_credit_report_date_unavailable: gi,
        finance_accounts_credit_summary: _i,
        finance_accounts_credit_back: vi,
        finance_accounts_credit_loading: yi,
        finance_accounts_credit_unavailable: bi,
        finance_accounts_credit_load_error: xi,
        finance_accounts_credit_information: Si,
        finance_accounts_credit_institution: Ci,
        finance_accounts_credit_score_model: wi,
        finance_accounts_credit_score_date: Ti,
        finance_accounts_credit_report_date: Ei,
        finance_accounts_credit_account_type: Di,
        finance_accounts_credit_bureau: Oi,
        finance_accounts_credit_remove: ki,
        finance_accounts_credit_remove_title: Ai,
        finance_accounts_credit_remove_description: ji,
        finance_accounts_credit_remove_confirm: Mi,
        finance_accounts_credit_remove_cancel: Ni,
        finance_accounts_credit_remove_error: Pi,
        finance_accounts_credit_follow_up: Fi,
        finance_accounts_credit_metric_payment_history: Ii,
        finance_accounts_credit_metric_on_time: Li,
        finance_accounts_credit_metric_credit_history: Ri,
        finance_accounts_credit_metric_oldest_account: zi,
        finance_accounts_credit_metric_credit_usage: Bi,
        finance_accounts_credit_metric_utilization: Vi,
        finance_accounts_credit_metric_total_balances: Hi,
        finance_accounts_credit_metric_all_accounts: Ui,
        finance_accounts_credit_metric_available_credit: Wi,
        finance_accounts_credit_metric_credit_checks: Gi,
        finance_accounts_credit_metric_reported_inquiries: Ki,
        finance_accounts_credit_percentage: qi,
        finance_accounts_credit_one_inquiry: Ji,
        finance_accounts_credit_multiple_inquiries: Yi,
        finance_accounts_credit_one_month: Xi,
        finance_accounts_credit_multiple_months: Zi,
        finance_accounts_credit_one_year: Qi,
        finance_accounts_credit_multiple_years: $i,
        finance_accounts_credit_years_and_months: ea,
      }));
  }),
  ra = r({
    default: () => Uo,
    finance_account_linking_clear_search_accessibility_label: () => ya,
    finance_account_linking_close_accessibility_label: () => ha,
    finance_account_linking_coming_soon_accessibility_label: () => Na,
    finance_account_linking_coming_soon_title: () => Pa,
    finance_account_linking_confirmation_institution_multiple_accounts_accessibility_label:
      () => Vo,
    finance_account_linking_confirmation_institution_one_account_accessibility_label:
      () => Bo,
    finance_account_linking_confirmation_multiple_accounts: () => zo,
    finance_account_linking_confirmation_multiple_institutions_detail: () => Fo,
    finance_account_linking_confirmation_one_account: () => Ro,
    finance_account_linking_confirmation_one_institution_detail: () => Po,
    finance_account_linking_confirmation_title: () => No,
    finance_account_linking_connecting_accounts: () => Ho,
    finance_account_linking_connecting_institution_accessibility_label: () =>
      Fa,
    finance_account_linking_connection_types_accessibility_label: () => ga,
    finance_account_linking_continue: () => Lo,
    finance_account_linking_continue_accessibility_label: () => Io,
    finance_account_linking_credit_identity_verified: () => vo,
    finance_account_linking_credit_provider_name: () => ho,
    finance_account_linking_credit_report_check_again: () => bo,
    finance_account_linking_credit_report_failed: () => xo,
    finance_account_linking_credit_report_preparing: () => yo,
    finance_account_linking_credit_score_chat_label: () => ca,
    finance_account_linking_credit_score_chat_prompt: () => la,
    finance_account_linking_credit_score_connected: () => mo,
    finance_account_linking_credit_score_description: () => La,
    finance_account_linking_credit_score_experian_title: () => Ba,
    finance_account_linking_credit_score_get_started: () => za,
    finance_account_linking_credit_score_goals_detail: () => Ka,
    finance_account_linking_credit_score_goals_title: () => Ga,
    finance_account_linking_credit_score_learn_more: () => Ja,
    finance_account_linking_credit_score_monitoring_detail: () => Wa,
    finance_account_linking_credit_score_monitoring_title: () => Ua,
    finance_account_linking_credit_score_no_score_impact: () => qa,
    finance_account_linking_credit_score_report_detail: () => Ha,
    finance_account_linking_credit_score_report_title: () => Va,
    finance_account_linking_credit_score_summary: () => go,
    finance_account_linking_credit_score_title: () => Ia,
    finance_account_linking_credit_score_unavailable: () => po,
    finance_account_linking_credit_score_verifying_accessibility_label: () =>
      Ra,
    finance_account_linking_credit_status_load_error: () => Ao,
    finance_account_linking_credit_status_loading: () => _o,
    finance_account_linking_credit_status_retry: () => jo,
    finance_account_linking_credit_status_retry_accessibility_label: () => Mo,
    finance_account_linking_credit_update_action: () => sa,
    finance_account_linking_credit_update_description: () => oa,
    finance_account_linking_credit_update_title: () => aa,
    finance_account_linking_credit_verification_bureau_contact: () => Co,
    finance_account_linking_credit_verification_contact_experian: () => wo,
    finance_account_linking_credit_verification_continue: () => Oo,
    finance_account_linking_credit_verification_error: () => Eo,
    finance_account_linking_credit_verification_expired: () => To,
    finance_account_linking_credit_verification_failed: () => So,
    finance_account_linking_credit_verification_incomplete: () => Do,
    finance_account_linking_credit_verification_retry: () => ko,
    finance_account_linking_empty_institutions_accessibility_label: () => Da,
    finance_account_linking_empty_institutions_detail: () => ja,
    finance_account_linking_empty_institutions_title: () => ka,
    finance_account_linking_institution_load_error_accessibility_label: () =>
      Sa,
    finance_account_linking_institution_load_error_detail: () => wa,
    finance_account_linking_institution_load_error_title: () => Ca,
    finance_account_linking_institution_load_retry: () => Ea,
    finance_account_linking_institution_load_retry_accessibility_label: () =>
      Ta,
    finance_account_linking_loading_institutions_accessibility_label: () => ba,
    finance_account_linking_loading_more_institutions_accessibility_label: () =>
      xa,
    finance_account_linking_no_search_results_accessibility_label: () => Oa,
    finance_account_linking_no_search_results_detail: () => Ma,
    finance_account_linking_no_search_results_title: () => Aa,
    finance_account_linking_search_accessibility_label: () => _a,
    finance_account_linking_search_placeholder: () => va,
    finance_account_linking_tab_accounts: () => ua,
    finance_account_linking_tab_credit_score: () => fa,
    finance_account_linking_tab_manual_accounts: () => da,
    finance_account_linking_tab_real_estate: () => pa,
    finance_account_linking_title: () => ma,
    finance_manual_accounts_category_cash: () => Ya,
    finance_manual_accounts_category_insurance: () => uo,
    finance_manual_accounts_category_investments: () => Za,
    finance_manual_accounts_category_loans: () => ao,
    finance_manual_accounts_category_other_assets: () => ro,
    finance_manual_accounts_category_other_debt: () => so,
    finance_manual_accounts_category_real_estate: () => $a,
    finance_manual_accounts_category_tax_records: () => lo,
    finance_manual_accounts_category_vehicle: () => to,
    finance_manual_accounts_prompt_cash: () => Xa,
    finance_manual_accounts_prompt_insurance: () => fo,
    finance_manual_accounts_prompt_investments: () => Qa,
    finance_manual_accounts_prompt_loans: () => oo,
    finance_manual_accounts_prompt_other_assets: () => io,
    finance_manual_accounts_prompt_other_debt: () => co,
    finance_manual_accounts_prompt_real_estate: () => eo,
    finance_manual_accounts_prompt_vehicle: () => no,
    l10nsvc: () => ia,
  }),
  ia,
  aa,
  oa,
  sa,
  ca,
  la,
  ua,
  da,
  fa,
  pa,
  ma,
  ha,
  ga,
  _a,
  va,
  ya,
  ba,
  xa,
  Sa,
  Ca,
  wa,
  Ta,
  Ea,
  Da,
  Oa,
  ka,
  Aa,
  ja,
  Ma,
  Na,
  Pa,
  Fa,
  Ia,
  La,
  Ra,
  za,
  Ba,
  Va,
  Ha,
  Ua,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
  Ya,
  Xa,
  Za,
  Qa,
  $a,
  eo,
  to,
  no,
  ro,
  io,
  ao,
  oo,
  so,
  co,
  lo,
  uo,
  fo,
  po,
  mo,
  ho,
  go,
  _o,
  vo,
  yo,
  bo,
  xo,
  So,
  Co,
  wo,
  To,
  Eo,
  Do,
  Oo,
  ko,
  Ao,
  jo,
  Mo,
  No,
  Po,
  Fo,
  Io,
  Lo,
  Ro,
  zo,
  Bo,
  Vo,
  Ho,
  Uo,
  Wo = t(() => {
    ((ia = `sourcefile`),
      (aa = {
        defaultMessage: `Update ChatGPT to continue`,
        description: `Generic heading asking a ChatGPT mobile app user to update before continuing. Shown when Finance credit verification requires newer app support.`,
      }),
      (oa = {
        defaultMessage: `Your app version is out of date.`,
        description: `Explanation that the installed ChatGPT mobile app must be updated. Shown with an Update ChatGPT button in Finance.`,
      }),
      (sa = {
        defaultMessage: `Update ChatGPT`,
        description: `Button opening the appropriate app store to update the installed ChatGPT mobile app.`,
      }),
      (ca = {
        defaultMessage: `Explore my credit score`,
        description: `Short button label on the connected Experian screen in the Finance account-linking sheet, shown after the user's stored credit score is available. Selecting it sends a credit-score question in a Finance chat so the user can discuss their score.`,
      }),
      (la = {
        defaultMessage: `Show my credit score widget and help me understand my score.`,
        description: `Complete user message submitted to a Finance chat only after the user selects Explore my credit score on the connected Experian screen. It asks ChatGPT to display the user's stored score as an interactive widget and explain it. Translate as a natural first-person request; no personal credit data is included.`,
      }),
      (ua = {
        defaultMessage: `Accounts`,
        description: `Tab for connecting bank, investment, and other financial accounts in the Finance account-linking sheet.`,
      }),
      (da = {
        defaultMessage: `Manual accounts`,
        description: `Tab for manually adding financial accounts, assets, and debts in the Finance account-linking sheet.`,
      }),
      (fa = {
        defaultMessage: `Credit score`,
        description: `Tab for connecting credit-score information in the Finance account-linking sheet.`,
      }),
      (pa = {
        defaultMessage: `Real estate`,
        description: `Tab for connecting real-estate information in the Finance account-linking sheet.`,
      }),
      (ma = {
        defaultMessage: `Connect finances`,
        description: `Heading shown above the Finance account-linking institution picker.`,
      }),
      (ha = {
        defaultMessage: `Close connect finances`,
        description: `Screen-reader label for the button that dismisses Finance account linking.`,
      }),
      (ga = {
        defaultMessage: `Finance connection types`,
        description: `Screen-reader label for the tabs selecting a financial connection type.`,
      }),
      (_a = {
        defaultMessage: `Search banks or investments`,
        description: `Screen-reader label for the financial institution search input.`,
      }),
      (va = {
        defaultMessage: `Search`,
        description: `Placeholder for the financial institution search input.`,
      }),
      (ya = {
        defaultMessage: `Clear search`,
        description: `Screen-reader label for the button that clears the institution search.`,
      }),
      (ba = {
        defaultMessage: `Loading financial institutions`,
        description: `Screen-reader label announced while the first financial institution page loads.`,
      }),
      (xa = {
        defaultMessage: `Loading more financial institutions`,
        description: `Screen-reader label announced while another financial institution page loads.`,
      }),
      (Sa = {
        defaultMessage: `Unable to load financial institutions`,
        description: `Screen-reader label announced when the financial institution request fails.`,
      }),
      (Ca = {
        defaultMessage: `Unable to load institutions`,
        description: `Title shown when the financial institution request fails.`,
      }),
      (wa = {
        defaultMessage: `Check your connection and try again.`,
        description: `Supporting text shown when the financial institution request fails.`,
      }),
      (Ta = {
        defaultMessage: `Try loading financial institutions again`,
        description: `Screen-reader label for the action that retries a failed institution request.`,
      }),
      (Ea = {
        defaultMessage: `Try again`,
        description: `Action that retries a failed financial institution request.`,
      }),
      (Da = {
        defaultMessage: `No financial institutions available`,
        description: `Screen-reader label announced when there are no financial institutions to show.`,
      }),
      (Oa = {
        defaultMessage: `No results for {query}`,
        description: `Screen-reader label announced when an institution search finds no matches.`,
        example: `No results for Community Bank`,
      }),
      (ka = {
        defaultMessage: `No institutions available`,
        description: `Title shown when the financial institution picker has no available institutions.`,
      }),
      (Aa = {
        defaultMessage: `No results found`,
        description: `Title shown when an institution search finds no matches.`,
      }),
      (ja = {
        defaultMessage: `Try again in a moment.`,
        description: `Supporting text shown when no financial institutions are available.`,
      }),
      (Ma = {
        defaultMessage: `Try another search for “{query}”.`,
        description: `Supporting text suggesting a new institution search after no results are found.`,
        example: `Try another search for “Community Bank”.`,
      }),
      (Na = {
        defaultMessage: `{connectionType} connections coming soon`,
        description: `Screen-reader label for an unavailable financial connection type.`,
        example: `Real estate connections coming soon`,
      }),
      (Pa = {
        defaultMessage: `{connectionType} coming soon`,
        description: `Title shown for an unavailable financial connection type.`,
        example: `Real estate coming soon`,
      }),
      (Fa = {
        defaultMessage: `Connecting {institutionName}`,
        description: `Screen-reader label announced while a specific financial institution is connecting.`,
        example: `Connecting Community Bank`,
      }),
      (Ia = {
        defaultMessage: `Connect your credit score`,
        description: `Heading and action accessibility label for connecting a credit score.`,
      }),
      (La = {
        defaultMessage: `Verify your identity with Experian to connect your credit score.`,
        description: `Explanation that Experian verifies the user's identity before connecting their credit score.`,
      }),
      (Ra = {
        defaultMessage: `Verifying your credit score`,
        description: `Screen-reader label announced while credit score verification is running.`,
      }),
      (za = {
        defaultMessage: `Continue to Experian`,
        description: `Action that starts Experian's identity-verification flow to connect the user's credit score.`,
      }),
      (Ba = {
        defaultMessage: `Connect your credit score with Experian`,
        description: `Heading above the benefits of connecting a VantageScore 3.0 credit score from Experian in ChatGPT Personal Finance. Experian is a brand name; do not translate it.`,
      }),
      (Va = {
        defaultMessage: `See your full report`,
        description: `Benefit title explaining that connecting a credit score from Experian includes access to the full report.`,
      }),
      (Ha = {
        defaultMessage: `Get your score, key factors and full report`,
        description: `Supporting copy for the full credit report benefit in the Experian connection screen.`,
      }),
      (Ua = {
        defaultMessage: `Stay on top`,
        description: `Benefit title for credit score updates and monitoring alerts in the Experian connection screen.`,
      }),
      (Wa = {
        defaultMessage: `Get monthly updates and monitoring alerts`,
        description: `Supporting copy for credit score updates and monitoring alerts in the Experian connection screen.`,
      }),
      (Ga = {
        defaultMessage: `Reach your goals`,
        description: `Benefit title for personalized financial insights in the Experian connection screen.`,
      }),
      (Ka = {
        defaultMessage: `Insights personalized to you based on your score and finances`,
        description: `Supporting copy explaining that credit score and financial information inform personalized insights.`,
      }),
      (qa = {
        defaultMessage: `Checking your credit won’t affect your score`,
        description: `Reassurance below the Experian connection action that checking a credit score does not affect it.`,
      }),
      (Ja = {
        defaultMessage: `Learn more about credit in ChatGPT`,
        description: `Link below the Experian connection action to information about credit in ChatGPT.`,
      }),
      (Ya = {
        defaultMessage: `Cash`,
        description: `Manual-account category for cash, checking, and savings accounts.`,
      }),
      (Xa = {
        defaultMessage: `Help me track a cash account manually. Ask one short question at a time for its name, checking or savings type, current balance, and currency if unclear. An institution is optional. After I answer, save it as a financial memory for a separate account.`,
        description: `User message automatically sent to ChatGPT when a user selects the Cash manual-account category. Ask one short question at a time for the account name, checking or savings subtype, and current balance; the institution is optional and currency is needed only if unclear. Save a separate account as a financial memory only after the user answers. Preserve the first-person request.`,
      }),
      (Za = {
        defaultMessage: `Investments`,
        description: `Manual-account category for investment accounts.`,
      }),
      (Qa = {
        defaultMessage: `Help me track an investment account manually. Ask one short question at a time for its name, type, total balance, and currency if unclear. After I answer, save it as a financial memory for a separate investment account, not a holding or generic asset.`,
        description: `User message automatically sent to ChatGPT when a user selects the Investments manual-account category. Ask one short question at a time for the account name, investment account subtype, and total balance; ask for currency only if unclear. After the user answers, save a separate investment account as a financial memory, not as an individual holding or generic asset. Preserve the first-person request.`,
      }),
      ($a = {
        defaultMessage: `Real estate`,
        description: `Manual-account category for homes and other real-estate assets.`,
      }),
      (eo = {
        defaultMessage: `Help me track real estate manually. Ask one short question at a time for the property name, type, estimated value, and currency if unclear. After I answer, save it as a financial memory.`,
        description: `User message automatically sent to ChatGPT when a user selects the Real estate manual-account category. Ask one short question at a time for the property name, property type, and estimated value; ask for currency only if unclear. Save a financial memory only after the user answers. Preserve the first-person request.`,
      }),
      (to = {
        defaultMessage: `Vehicle`,
        description: `Manual-account category for cars and other vehicles.`,
      }),
      (no = {
        defaultMessage: `Help me track a vehicle manually. Ask one short question at a time for its name, type, estimated value, and currency if unclear. After I answer, save it as a financial memory.`,
        description: `User message automatically sent to ChatGPT when a user selects the Vehicle manual-account category. Ask one short question at a time for the vehicle name, vehicle type, and estimated value; ask for currency only if unclear. Save a financial memory only after the user answers. Preserve the first-person request.`,
      }),
      (ro = {
        defaultMessage: `Other assets`,
        description: `Manual-account category for other assets such as collectibles and business interests.`,
      }),
      (io = {
        defaultMessage: `Help me track an asset manually. Ask one short question at a time for its name, type, estimated value, and currency if unclear. After I answer, save it as a financial memory.`,
        description: `User message automatically sent to ChatGPT when a user selects the Other assets manual-account category. Ask one short question at a time for the asset name, asset type, and estimated value; ask for currency only if unclear. Save a financial memory only after the user answers. Preserve the first-person request.`,
      }),
      (ao = {
        defaultMessage: `Loans`,
        description: `Manual-account category for mortgages, student loans, and other loans.`,
      }),
      (oo = {
        defaultMessage: `Help me track a loan manually. Ask one short question at a time for its name, type, positive amount owed, and currency if unclear. A lender is optional. After I answer, save it as a financial memory.`,
        description: `User message automatically sent to ChatGPT when a user selects the Loans manual-account category. Ask one short question at a time for the loan name, loan type, and positive amount owed; the lender is optional and currency is needed only if unclear. Save a financial memory only after the user answers. Preserve the first-person request.`,
      }),
      (so = {
        defaultMessage: `Other debt`,
        description: `Manual-account category for credit cards and other non-loan debts.`,
      }),
      (co = {
        defaultMessage: `Help me track a debt manually. Ask one short question at a time for its name, whether it is a credit card, positive amount owed, and currency if unclear. A creditor is optional. After I answer, save it as a financial memory.`,
        description: `User message automatically sent to ChatGPT when a user selects the Other debt manual-account category. Ask one short question at a time for the debt name, credit-card or other debt subtype, and positive amount owed; the creditor is optional and currency is needed only if unclear. Save a financial memory only after the user answers. Preserve the first-person request.`,
      }),
      (lo = {
        defaultMessage: `Tax records`,
        description: `Unavailable manual-account category for tax records.`,
      }),
      (uo = {
        defaultMessage: `Insurance`,
        description: `Manual-account category for insurance policies that have a cash value.`,
      }),
      (fo = {
        defaultMessage: `Help me track an insurance policy manually. First ask if it has an actual cash or surrender value, not just a death benefit. Then ask one short question at a time for its name, value, and currency if unclear. Only after I answer, save it as a financial memory.`,
        description: `User message automatically sent to ChatGPT when a user selects the Insurance manual-account category. First confirm the policy has actual cash or surrender value, not merely a death benefit, then ask one short question at a time for its name and cash value; ask for currency only if unclear. Save a financial memory only after the user answers. Preserve the first-person request.`,
      }),
      (po = {
        defaultMessage: `Credit verification is not available right now.`,
        description: `Message shown while shared Finance cannot safely start credit verification.`,
      }),
      (mo = {
        defaultMessage: `Credit score connected`,
        description: `Screen-reader status for the connected credit-bureau row in the Credit score tab of ChatGPT Personal Finance's Connect finances dialog. Also shown below the bureau name while a numeric score is not available. The connection does not need another identity verification.`,
      }),
      (ho = {
        defaultMessage: `Experian`,
        description: `Name of the connected credit bureau in the Credit score tab of ChatGPT Personal Finance's Connect finances dialog. Experian is a brand name; do not translate it. Short row title above the user's credit score.`,
      }),
      (go = {
        defaultMessage: `{score} credit score`,
        description: `Compact subtitle below Experian in the connected Credit score tab of ChatGPT Personal Finance's Connect finances dialog. The score placeholder is the user's actual credit score, already formatted as a localized whole number. Keep this descriptive and neutral; do not add a rating or imply that the score has changed.`,
        example: `739 credit score`,
      }),
      (_o = {
        defaultMessage: `Loading credit status`,
        description: `Screen-reader label announced while shared Finance loads the account's credit status.`,
      }),
      (vo = {
        defaultMessage: `Your identity is verified`,
        description: `Heading after the backend confirms Experian identity verification, while the first credit report is still being prepared. This does not mean the report or score is ready.`,
      }),
      (yo = {
        defaultMessage: `Experian is preparing your credit report.`,
        description: `Neutral progress message while the first Experian credit report is pending after identity verification. Also labels the activity indicator. Do not imply a failure, a percentage, or a completion time.`,
      }),
      (bo = {
        defaultMessage: `Check again`,
        description: `Action to check whether a pending first credit report is ready after automatic status checks stop. This checks the server and does not restart identity verification.`,
      }),
      (xo = {
        defaultMessage: `We couldn't retrieve your credit report from Experian.`,
        description: `Body message in the Credit score tab of the Connect finances dialog when Experian confirms activation of the initial credit report failed. Identity verification succeeded. No retry, new verification, or bureau-contact action is offered; the user can close the dialog. Preserve Experian as the company name.`,
      }),
      (So = {
        defaultMessage: `We couldn’t verify your identity. Please contact Experian for help.`,
        description: `Experian contact guidance after an authoritative identity-verification failure.`,
      }),
      (Co = {
        defaultMessage: `We could not verify some of your information. Please call Experian at 1 (800) 493-1058 and ask for help with a personal information dispute.`,
        description: `Body message in the Finances credit verification recovery screen only when the backend confirms that the user needs help from Experian to correct personal information. Also shown when reopening that failed connection. Personal information dispute means asking Experian to correct their identity information. Preserve the Experian company name and phone number 1 (800) 493-1058. The Contact Experian button below opens its existing help webpage.`,
      }),
      (wo = {
        defaultMessage: `Contact Experian`,
        description: `Button in the Finances credit tab after a confirmed identity-verification failure. Opens Experian’s contact help page in the browser without starting another verification. Keep Experian as the company name.`,
      }),
      (To = {
        defaultMessage: `Your verification session expired. Try again to start a new session.`,
        description: `Message shown when the backend confirms that the verification session expired.`,
      }),
      (Eo = {
        defaultMessage: `We couldn’t finish verification. Please try again.`,
        description: `Generic retry message when verification cannot be completed; does not imply identity rejection.`,
      }),
      (Do = {
        defaultMessage: `Your verification is unfinished. Continue when you’re ready.`,
        description: `Message after cancellation or when the backend requires further verification.`,
      }),
      (Oo = {
        defaultMessage: `Continue verification`,
        description: `Action that resumes an unfinished identity verification.`,
      }),
      (ko = {
        defaultMessage: `Try again`,
        description: `Action that starts enrollment again after an expired session or an interruption; not shown for a confirmed identity-verification failure.`,
      }),
      (Ao = {
        defaultMessage: `We couldn’t load your credit status.`,
        description: `Message shown when shared Finance cannot read the account's credit status.`,
      }),
      (jo = {
        defaultMessage: `Retry`,
        description: `Action that retries a failed credit status read without starting verification.`,
      }),
      (Mo = {
        defaultMessage: `Retry loading credit status`,
        description: `Screen-reader label for the action that retries a failed credit status read.`,
      }),
      (No = {
        defaultMessage: `Connected successfully`,
        description: `Heading and success-icon accessibility label shown after financial institutions connect.`,
      }),
      (Po = {
        defaultMessage: `We’ve connected your data from {count%d} financial institution`,
        description: `Confirmation message shown after exactly one financial institution connects.`,
        example: `We’ve connected your data from 1 financial institution`,
      }),
      (Fo = {
        defaultMessage: `We’ve connected your data from {count%d} financial institutions`,
        description: `Confirmation message shown after zero or multiple financial institutions connect.`,
        example: `We’ve connected your data from 2 financial institutions`,
      }),
      (Io = {
        defaultMessage: `Continue connecting financial accounts`,
        description: `Screen-reader label for the action that dismisses the account-linking confirmation.`,
      }),
      (Lo = {
        defaultMessage: `Continue`,
        description: `Action that dismisses the financial account-linking confirmation.`,
      }),
      (Ro = {
        defaultMessage: `{count%d} account`,
        description: `Account-count label shown for a financial institution with exactly one linked account.`,
        example: `1 account`,
      }),
      (zo = {
        defaultMessage: `{count%d} accounts`,
        description: `Account-count label shown for a financial institution with zero or multiple linked accounts.`,
        example: `2 accounts`,
      }),
      (Bo = {
        defaultMessage: `{institutionName}, {count%d} account`,
        description: `Screen-reader label combining a financial institution's name and its single linked account.`,
        example: `Community Bank, 1 account`,
      }),
      (Vo = {
        defaultMessage: `{institutionName}, {count%d} accounts`,
        description: `Screen-reader label combining a financial institution's name and its multiple linked accounts.`,
        example: `Community Bank, 2 accounts`,
      }),
      (Ho = {
        defaultMessage: `Connecting your accounts`,
        description: `Progress message shown while linked financial accounts finish connecting.`,
      }),
      (Uo = {
        l10nsvc: ia,
        finance_account_linking_credit_update_title: aa,
        finance_account_linking_credit_update_description: oa,
        finance_account_linking_credit_update_action: sa,
        finance_account_linking_credit_score_chat_label: ca,
        finance_account_linking_credit_score_chat_prompt: la,
        finance_account_linking_tab_accounts: ua,
        finance_account_linking_tab_manual_accounts: da,
        finance_account_linking_tab_credit_score: fa,
        finance_account_linking_tab_real_estate: pa,
        finance_account_linking_title: ma,
        finance_account_linking_close_accessibility_label: ha,
        finance_account_linking_connection_types_accessibility_label: ga,
        finance_account_linking_search_accessibility_label: _a,
        finance_account_linking_search_placeholder: va,
        finance_account_linking_clear_search_accessibility_label: ya,
        finance_account_linking_loading_institutions_accessibility_label: ba,
        finance_account_linking_loading_more_institutions_accessibility_label:
          xa,
        finance_account_linking_institution_load_error_accessibility_label: Sa,
        finance_account_linking_institution_load_error_title: Ca,
        finance_account_linking_institution_load_error_detail: wa,
        finance_account_linking_institution_load_retry_accessibility_label: Ta,
        finance_account_linking_institution_load_retry: Ea,
        finance_account_linking_empty_institutions_accessibility_label: Da,
        finance_account_linking_no_search_results_accessibility_label: Oa,
        finance_account_linking_empty_institutions_title: ka,
        finance_account_linking_no_search_results_title: Aa,
        finance_account_linking_empty_institutions_detail: ja,
        finance_account_linking_no_search_results_detail: Ma,
        finance_account_linking_coming_soon_accessibility_label: Na,
        finance_account_linking_coming_soon_title: Pa,
        finance_account_linking_connecting_institution_accessibility_label: Fa,
        finance_account_linking_credit_score_title: Ia,
        finance_account_linking_credit_score_description: La,
        finance_account_linking_credit_score_verifying_accessibility_label: Ra,
        finance_account_linking_credit_score_get_started: za,
        finance_account_linking_credit_score_experian_title: Ba,
        finance_account_linking_credit_score_report_title: Va,
        finance_account_linking_credit_score_report_detail: Ha,
        finance_account_linking_credit_score_monitoring_title: Ua,
        finance_account_linking_credit_score_monitoring_detail: Wa,
        finance_account_linking_credit_score_goals_title: Ga,
        finance_account_linking_credit_score_goals_detail: Ka,
        finance_account_linking_credit_score_no_score_impact: qa,
        finance_account_linking_credit_score_learn_more: Ja,
        finance_manual_accounts_category_cash: Ya,
        finance_manual_accounts_prompt_cash: Xa,
        finance_manual_accounts_category_investments: Za,
        finance_manual_accounts_prompt_investments: Qa,
        finance_manual_accounts_category_real_estate: $a,
        finance_manual_accounts_prompt_real_estate: eo,
        finance_manual_accounts_category_vehicle: to,
        finance_manual_accounts_prompt_vehicle: no,
        finance_manual_accounts_category_other_assets: ro,
        finance_manual_accounts_prompt_other_assets: io,
        finance_manual_accounts_category_loans: ao,
        finance_manual_accounts_prompt_loans: oo,
        finance_manual_accounts_category_other_debt: so,
        finance_manual_accounts_prompt_other_debt: co,
        finance_manual_accounts_category_tax_records: lo,
        finance_manual_accounts_category_insurance: uo,
        finance_manual_accounts_prompt_insurance: fo,
        finance_account_linking_credit_score_unavailable: po,
        finance_account_linking_credit_score_connected: mo,
        finance_account_linking_credit_provider_name: ho,
        finance_account_linking_credit_score_summary: go,
        finance_account_linking_credit_status_loading: _o,
        finance_account_linking_credit_identity_verified: vo,
        finance_account_linking_credit_report_preparing: yo,
        finance_account_linking_credit_report_check_again: bo,
        finance_account_linking_credit_report_failed: xo,
        finance_account_linking_credit_verification_failed: So,
        finance_account_linking_credit_verification_bureau_contact: Co,
        finance_account_linking_credit_verification_contact_experian: wo,
        finance_account_linking_credit_verification_expired: To,
        finance_account_linking_credit_verification_error: Eo,
        finance_account_linking_credit_verification_incomplete: Do,
        finance_account_linking_credit_verification_continue: Oo,
        finance_account_linking_credit_verification_retry: ko,
        finance_account_linking_credit_status_load_error: Ao,
        finance_account_linking_credit_status_retry: jo,
        finance_account_linking_credit_status_retry_accessibility_label: Mo,
        finance_account_linking_confirmation_title: No,
        finance_account_linking_confirmation_one_institution_detail: Po,
        finance_account_linking_confirmation_multiple_institutions_detail: Fo,
        finance_account_linking_continue_accessibility_label: Io,
        finance_account_linking_continue: Lo,
        finance_account_linking_confirmation_one_account: Ro,
        finance_account_linking_confirmation_multiple_accounts: zo,
        finance_account_linking_confirmation_institution_one_account_accessibility_label:
          Bo,
        finance_account_linking_confirmation_institution_multiple_accounts_accessibility_label:
          Vo,
        finance_account_linking_connecting_accounts: Ho,
      }));
  }),
  Go = r({
    default: () => Qs,
    finance_transactions_account_disambiguation: () => vs,
    finance_transactions_account_fallback_label: () => ps,
    finance_transactions_account_filter_label: () => ns,
    finance_transactions_account_filter_with_last_four: () => ys,
    finance_transactions_account_subtitle_with_last_four: () => bs,
    finance_transactions_account_with_institution: () => hs,
    finance_transactions_account_with_institution_and_last_four: () => _s,
    finance_transactions_account_with_last_four: () => gs,
    finance_transactions_all_accounts: () => ds,
    finance_transactions_all_categories: () => fs,
    finance_transactions_amount_hidden: () => Ds,
    finance_transactions_category_bills_utilities: () => Xs,
    finance_transactions_category_dining_drinks: () => Is,
    finance_transactions_category_education: () => Ws,
    finance_transactions_category_entertainment: () => Fs,
    finance_transactions_category_family_kids: () => Hs,
    finance_transactions_category_filter_label: () => rs,
    finance_transactions_category_financial: () => Ps,
    finance_transactions_category_gifts_donations: () => zs,
    finance_transactions_category_groceries: () => Ls,
    finance_transactions_category_health_wellness: () => Js,
    finance_transactions_category_housing: () => Gs,
    finance_transactions_category_income: () => Ks,
    finance_transactions_category_other: () => Ys,
    finance_transactions_category_pets: () => Bs,
    finance_transactions_category_services: () => Us,
    finance_transactions_category_shopping: () => Rs,
    finance_transactions_category_transfers: () => qs,
    finance_transactions_category_transportation: () => Vs,
    finance_transactions_category_travel: () => Zs,
    finance_transactions_clear_filters: () => is,
    finance_transactions_clear_search_accessibility_label: () => Yo,
    finance_transactions_close_filters_accessibility_label: () => $o,
    finance_transactions_date_filter_label: () => ts,
    finance_transactions_date_range_all: () => os,
    finance_transactions_date_range_last_month: () => cs,
    finance_transactions_date_range_last_year: () => us,
    finance_transactions_date_range_this_month: () => ss,
    finance_transactions_date_range_this_year: () => ls,
    finance_transactions_detail_query: () => Ns,
    finance_transactions_empty: () => Ts,
    finance_transactions_filter_option_accessibility_label: () => as,
    finance_transactions_filters_accessibility_label: () => es,
    finance_transactions_load_error: () => Cs,
    finance_transactions_loading_accessibility_label: () => xs,
    finance_transactions_loading_more_accessibility_label: () => Ss,
    finance_transactions_open_filters_accessibility_label: () => Xo,
    finance_transactions_open_filters_multiple_active_accessibility_label: () =>
      Qo,
    finance_transactions_open_filters_one_active_accessibility_label: () => Zo,
    finance_transactions_pending: () => Es,
    finance_transactions_pending_transaction_accessibility_label: () => As,
    finance_transactions_pending_transaction_with_account_accessibility_label:
      () => Ms,
    finance_transactions_private_account_label: () => ms,
    finance_transactions_retry: () => ws,
    finance_transactions_search_accessibility_label: () => qo,
    finance_transactions_search_placeholder: () => Jo,
    finance_transactions_transaction_accessibility_label: () => ks,
    finance_transactions_transaction_metadata: () => Os,
    finance_transactions_transaction_with_account_accessibility_label: () => js,
    l10nsvc: () => Ko,
  }),
  Ko,
  qo,
  Jo,
  Yo,
  Xo,
  Zo,
  Qo,
  $o,
  es,
  ts,
  ns,
  rs,
  is,
  as,
  os,
  ss,
  cs,
  ls,
  us,
  ds,
  fs,
  ps,
  ms,
  hs,
  gs,
  _s,
  vs,
  ys,
  bs,
  xs,
  Ss,
  Cs,
  ws,
  Ts,
  Es,
  Ds,
  Os,
  ks,
  As,
  js,
  Ms,
  Ns,
  Ps,
  Fs,
  Is,
  Ls,
  Rs,
  zs,
  Bs,
  Vs,
  Hs,
  Us,
  Ws,
  Gs,
  Ks,
  qs,
  Js,
  Ys,
  Xs,
  Zs,
  Qs,
  $s = t(() => {
    ((Ko = `sourcefile`),
      (qo = {
        defaultMessage: `Search transactions`,
        description: `Screen-reader label for the transaction-history search field.`,
      }),
      (Jo = {
        defaultMessage: `Search transactions`,
        description: `Placeholder shown in the transaction-history search field.`,
      }),
      (Yo = {
        defaultMessage: `Clear search`,
        description: `Screen-reader label for the button that clears the transaction search.`,
      }),
      (Xo = {
        defaultMessage: `Open filters`,
        description: `Screen-reader label for opening transaction filters when no filter is active.`,
      }),
      (Zo = {
        defaultMessage: `Open filters, {count%d} active filter`,
        description: `Screen-reader label for opening transaction filters when exactly one filter is active.`,
        example: `Open filters, 1 active filter`,
      }),
      (Qo = {
        defaultMessage: `Open filters, {count%d} active filters`,
        description: `Screen-reader label for opening transaction filters when multiple filters are active.`,
        example: `Open filters, 2 active filters`,
      }),
      ($o = {
        defaultMessage: `Close filters`,
        description: `Screen-reader label for the backdrop that dismisses the transaction filter menu.`,
      }),
      (es = {
        defaultMessage: `Filters`,
        description: `Screen-reader label for the transaction filter menu.`,
      }),
      (ts = {
        defaultMessage: `Date`,
        description: `Heading and selection label for the transaction-date filter.`,
      }),
      (ns = {
        defaultMessage: `Account`,
        description: `Heading and selection label for the financial-account transaction filter.`,
      }),
      (rs = {
        defaultMessage: `Category`,
        description: `Heading and selection label for the financial-transaction category filter.`,
      }),
      (is = {
        defaultMessage: `Clear`,
        description: `Action that clears the active transaction filters.`,
      }),
      (as = {
        defaultMessage: `{label}: {value}`,
        description: `Complete screen-reader label containing a transaction filter's name and selected value.`,
        example: `Date: This month`,
      }),
      (os = {
        defaultMessage: `All dates`,
        description: `Transaction-date filter option that includes transactions from any date.`,
      }),
      (ss = {
        defaultMessage: `This month`,
        description: `Transaction-date filter option that includes the current calendar month.`,
      }),
      (cs = {
        defaultMessage: `Last month`,
        description: `Transaction-date filter option that includes the previous calendar month.`,
      }),
      (ls = {
        defaultMessage: `This year`,
        description: `Transaction-date filter option that includes the current calendar year.`,
      }),
      (us = {
        defaultMessage: `Last year`,
        description: `Transaction-date filter option that includes the previous calendar year.`,
      }),
      (ds = {
        defaultMessage: `All accounts`,
        description: `Transaction-account filter option that includes every linked financial account.`,
      }),
      (fs = {
        defaultMessage: `All categories`,
        description: `Transaction-category filter option that includes every financial-transaction category.`,
      }),
      (ps = {
        defaultMessage: `Account`,
        description: `Fallback financial-account name or account type when the provider supplies neither.`,
      }),
      (ms = {
        defaultMessage: `Account {index%d}`,
        description: `Privacy-safe financial-account label that replaces the actual account name with its list position.`,
        example: `Account 1`,
      }),
      (hs = {
        defaultMessage: `{accountName}, {institutionName}`,
        description: `Complete financial-account filter label containing its account and institution names.`,
        example: `Everyday Checking, Northstar Bank`,
      }),
      (gs = {
        defaultMessage: `{accountName}, ending in {lastFour}`,
        description: `Complete financial-account filter label containing its account name and masked-account suffix.`,
        example: `Everyday Checking, ending in 1280`,
      }),
      (_s = {
        defaultMessage: `{accountName}, {institutionName}, ending in {lastFour}`,
        description: `Complete financial-account filter label containing its account name, institution name, and masked-account suffix.`,
        example: `Everyday Checking, Northstar Bank, ending in 1280`,
      }),
      (vs = {
        defaultMessage: `{accountName} ({index%d})`,
        description: `Complete financial-account filter label that distinguishes duplicate account names by their list position.`,
        example: `Everyday Checking (2)`,
      }),
      (ys = {
        defaultMessage: `{accountName} · {lastFour}`,
        description: `Visible transaction-account filter option containing the account name and masked-account suffix.`,
        example: `Everyday Checking · 1280`,
      }),
      (bs = {
        defaultMessage: `{accountType} {lastFour}`,
        description: `Transaction-row financial-account subtitle containing the account type and masked-account suffix.`,
        example: `Checking 1280`,
      }),
      (xs = {
        defaultMessage: `Loading transactions`,
        description: `Screen-reader announcement while the initial transaction-history page loads.`,
      }),
      (Ss = {
        defaultMessage: `Loading more transactions`,
        description: `Screen-reader announcement while another transaction-history page loads.`,
      }),
      (Cs = {
        defaultMessage: `We couldn't load your transactions.`,
        description: `Error message shown when transaction history cannot be loaded.`,
      }),
      (ws = {
        defaultMessage: `Try again`,
        description: `Action that retries a failed transaction-history request.`,
      }),
      (Ts = {
        defaultMessage: `No transactions found`,
        description: `Empty-state heading shown when no transactions match the current search or filters.`,
      }),
      (Es = {
        defaultMessage: `Pending`,
        description: `Status shown below the amount for an unsettled financial transaction.`,
      }),
      (Ds = {
        defaultMessage: `Amount hidden`,
        description: `Screen-reader announcement replacing a financial transaction amount while privacy mode is enabled.`,
      }),
      (Os = {
        defaultMessage: `{category} · {account}`,
        description: `Complete transaction-row subtitle containing the category and associated financial account.`,
        example: `Groceries · Checking 1280`,
      }),
      (ks = {
        defaultMessage: `{transactionName}, {category}, {amount}`,
        description: `Complete screen-reader label for a settled transaction without an associated account name.`,
        example: `Northstar Market, Groceries, $42.75`,
      }),
      (As = {
        defaultMessage: `{transactionName}, {category}, Pending, {amount}`,
        description: `Complete screen-reader label for an unsettled transaction without an associated account name.`,
        example: `Northstar Market, Groceries, Pending, $42.75`,
      }),
      (js = {
        defaultMessage: `{transactionName}, {accountName}, {category}, {amount}`,
        description: `Complete screen-reader label for a settled transaction with an associated financial account.`,
        example: `Northstar Market, Everyday Checking, Groceries, $42.75`,
      }),
      (Ms = {
        defaultMessage: `{transactionName}, {accountName}, {category}, Pending, {amount}`,
        description: `Complete screen-reader label for an unsettled transaction with an associated financial account.`,
        example: `Northstar Market, Everyday Checking, Groceries, Pending, Amount hidden`,
      }),
      (Ns = {
        defaultMessage: `{transactionName} transaction`,
        description: `Complete query passed to the host-owned transaction-details sidebar for the selected merchant or transaction.`,
        example: `Northstar Market transaction`,
      }),
      (Ps = {
        defaultMessage: `Financial`,
        description: `Transaction category for bank fees, insurance, taxes, and other financial obligations.`,
      }),
      (Fs = {
        defaultMessage: `Entertainment`,
        description: `Transaction category for leisure, media, games, and entertainment purchases.`,
      }),
      (Is = {
        defaultMessage: `Dining & Drinks`,
        description: `Transaction category for restaurants, coffee, bars, and prepared food or drinks.`,
      }),
      (Ls = {
        defaultMessage: `Groceries`,
        description: `Transaction category for supermarket purchases and food bought for home consumption.`,
      }),
      (Rs = {
        defaultMessage: `Shopping`,
        description: `Transaction category for retail purchases and general merchandise.`,
      }),
      (zs = {
        defaultMessage: `Gifts & Donations`,
        description: `Transaction category for gifts, charitable contributions, and other donations.`,
      }),
      (Bs = {
        defaultMessage: `Pets`,
        description: `Transaction category for pet food, supplies, veterinary care, and related spending.`,
      }),
      (Vs = {
        defaultMessage: `Transportation`,
        description: `Transaction category for transit, rides, fuel, parking, and other transportation costs.`,
      }),
      (Hs = {
        defaultMessage: `Family & Kids`,
        description: `Transaction category for childcare and spending related to children or family support.`,
      }),
      (Us = {
        defaultMessage: `Services`,
        description: `Transaction category for professional, household, postal, and digital services.`,
      }),
      (Ws = {
        defaultMessage: `Education`,
        description: `Transaction category for tuition, classes, learning materials, and educational expenses.`,
      }),
      (Gs = {
        defaultMessage: `Housing`,
        description: `Transaction category for rent, mortgage payments, maintenance, and other housing costs.`,
      }),
      (Ks = {
        defaultMessage: `Income`,
        description: `Transaction category for wages, refunds, benefits, and other incoming money.`,
      }),
      (qs = {
        defaultMessage: `Transfers`,
        description: `Transaction category for money moved between financial accounts.`,
      }),
      (Js = {
        defaultMessage: `Health & Wellness`,
        description: `Transaction category for medical care, pharmacies, fitness, and personal wellbeing.`,
      }),
      (Ys = {
        defaultMessage: `Other`,
        description: `Miscellaneous financial-transaction category, also used when category information is unavailable.`,
      }),
      (Xs = {
        defaultMessage: `Bills & Utilities`,
        description: `Transaction category for household bills, electricity, internet, phone, and other utilities.`,
      }),
      (Zs = {
        defaultMessage: `Travel`,
        description: `Transaction category for flights, hotels, rental cars, and other travel purchases.`,
      }),
      (Qs = {
        l10nsvc: Ko,
        finance_transactions_search_accessibility_label: qo,
        finance_transactions_search_placeholder: Jo,
        finance_transactions_clear_search_accessibility_label: Yo,
        finance_transactions_open_filters_accessibility_label: Xo,
        finance_transactions_open_filters_one_active_accessibility_label: Zo,
        finance_transactions_open_filters_multiple_active_accessibility_label:
          Qo,
        finance_transactions_close_filters_accessibility_label: $o,
        finance_transactions_filters_accessibility_label: es,
        finance_transactions_date_filter_label: ts,
        finance_transactions_account_filter_label: ns,
        finance_transactions_category_filter_label: rs,
        finance_transactions_clear_filters: is,
        finance_transactions_filter_option_accessibility_label: as,
        finance_transactions_date_range_all: os,
        finance_transactions_date_range_this_month: ss,
        finance_transactions_date_range_last_month: cs,
        finance_transactions_date_range_this_year: ls,
        finance_transactions_date_range_last_year: us,
        finance_transactions_all_accounts: ds,
        finance_transactions_all_categories: fs,
        finance_transactions_account_fallback_label: ps,
        finance_transactions_private_account_label: ms,
        finance_transactions_account_with_institution: hs,
        finance_transactions_account_with_last_four: gs,
        finance_transactions_account_with_institution_and_last_four: _s,
        finance_transactions_account_disambiguation: vs,
        finance_transactions_account_filter_with_last_four: ys,
        finance_transactions_account_subtitle_with_last_four: bs,
        finance_transactions_loading_accessibility_label: xs,
        finance_transactions_loading_more_accessibility_label: Ss,
        finance_transactions_load_error: Cs,
        finance_transactions_retry: ws,
        finance_transactions_empty: Ts,
        finance_transactions_pending: Es,
        finance_transactions_amount_hidden: Ds,
        finance_transactions_transaction_metadata: Os,
        finance_transactions_transaction_accessibility_label: ks,
        finance_transactions_pending_transaction_accessibility_label: As,
        finance_transactions_transaction_with_account_accessibility_label: js,
        finance_transactions_pending_transaction_with_account_accessibility_label:
          Ms,
        finance_transactions_detail_query: Ns,
        finance_transactions_category_financial: Ps,
        finance_transactions_category_entertainment: Fs,
        finance_transactions_category_dining_drinks: Is,
        finance_transactions_category_groceries: Ls,
        finance_transactions_category_shopping: Rs,
        finance_transactions_category_gifts_donations: zs,
        finance_transactions_category_pets: Bs,
        finance_transactions_category_transportation: Vs,
        finance_transactions_category_family_kids: Hs,
        finance_transactions_category_services: Us,
        finance_transactions_category_education: Ws,
        finance_transactions_category_housing: Gs,
        finance_transactions_category_income: Ks,
        finance_transactions_category_transfers: qs,
        finance_transactions_category_health_wellness: Js,
        finance_transactions_category_other: Ys,
        finance_transactions_category_bills_utilities: Xs,
        finance_transactions_category_travel: Zs,
      }));
  }),
  ec = r({
    default: () => wc,
    l10nsvc: () => tc,
    maps_card_loading_notes: () => lc,
    maps_current_location: () => uc,
    maps_open_in_maps: () => Sc,
    maps_open_route: () => dc,
    maps_place_actions: () => yc,
    maps_place_closed: () => rc,
    maps_place_closes_at: () => sc,
    maps_place_closes_on: () => cc,
    maps_place_open: () => nc,
    maps_place_opens_at: () => ac,
    maps_place_opens_on: () => oc,
    maps_place_permanently_closed: () => ic,
    maps_place_photo: () => bc,
    maps_route_apple_version_limit: () => gc,
    maps_route_cycle: () => mc,
    maps_route_drive: () => fc,
    maps_route_google_stop_limit: () => hc,
    maps_route_stops: () => _c,
    maps_route_walk: () => pc,
    maps_share_place: () => vc,
    maps_view_place: () => xc,
    maps_visit_website: () => Cc,
  }),
  tc,
  nc,
  rc,
  ic,
  ac,
  oc,
  sc,
  cc,
  lc,
  uc,
  dc,
  fc,
  pc,
  mc,
  hc,
  gc,
  _c,
  vc,
  yc,
  bc,
  xc,
  Sc,
  Cc,
  wc,
  Tc = t(() => {
    ((tc = `sourcefile`),
      (nc = {
        defaultMessage: `Open`,
        description: `Business availability when a place is currently open.`,
      }),
      (rc = {
        defaultMessage: `Closed`,
        description: `Business availability when a place is currently closed.`,
      }),
      (ic = {
        defaultMessage: `Closed Permanently`,
        description: `Business availability when a place has permanently closed.`,
      }),
      (ac = {
        defaultMessage: `**Closed** · Opens {time}`,
        description: `Next opening transition. The value is a localized clock time. The Markdown-emphasized availability is colored in the UI.`,
        example: `Closed · Opens 9 AM`,
      }),
      (oc = {
        defaultMessage: `**Closed** · Opens {weekday}`,
        description: `Next opening transition. The value is a localized full weekday name. The Markdown-emphasized availability is colored in the UI.`,
        example: `Closed · Opens Thursday`,
      }),
      (sc = {
        defaultMessage: `**Open** · Closes {time}`,
        description: `Next closing transition. The value is a localized clock time. The Markdown-emphasized availability is colored in the UI.`,
        example: `Open · Closes 6 PM`,
      }),
      (cc = {
        defaultMessage: `**Open** · Closes {weekday}`,
        description: `Next closing transition. The value is a localized full weekday name. The Markdown-emphasized availability is colored in the UI.`,
        example: `Open · Closes Thursday`,
      }),
      (lc = {
        defaultMessage: `Loading place details`,
        description: `Accessibility label while a map card's description is loading.`,
      }),
      (uc = {
        defaultMessage: `Your location`,
        description: `A route stop at the supplied current location, without business details.`,
      }),
      (dc = {
        defaultMessage: `Open route`,
        description: `Button that opens the complete itinerary in an external maps app.`,
      }),
      (fc = {
        defaultMessage: `Drive`,
        description: `Travel mode beside route totals.`,
      }),
      (pc = {
        defaultMessage: `Walk`,
        description: `Travel mode beside route totals.`,
      }),
      (mc = {
        defaultMessage: `Cycle`,
        description: `Travel mode beside route totals.`,
      }),
      (hc = {
        defaultMessage: `Google Maps can open up to {limit} stops. Use Apple Maps to open this entire route.`,
        description: `Explains a provider limit for this itinerary, including start and destination.`,
        example: `Google Maps can open up to 10 stops. Use Apple Maps to open this entire route.`,
      }),
      (gc = {
        defaultMessage: `Opening this route in Apple Maps requires iOS {version} or later.`,
        description: `Explains the OS version required for complete route handoff.`,
        example: `Opening this route in Apple Maps requires iOS 18.4 or later.`,
      }),
      (_c = {
        defaultMessage: `Route stops`,
        description: `Accessibility label for the duration button that opens the ordered route stops.`,
      }),
      (vc = {
        defaultMessage: `Share {title}`,
        description: `Accessibility label for sharing a route stop.`,
        example: `Share Le Marais`,
      }),
      (yc = {
        defaultMessage: `More actions for {title}`,
        description: `Accessibility label for the route stop action menu.`,
        example: `More actions for Le Marais`,
      }),
      (bc = {
        defaultMessage: `Photo of {title}`,
        description: `Accessibility label for a photo in the route stop gallery.`,
        example: `Photo of Le Marais`,
      }),
      (xc = {
        defaultMessage: `View place`,
        description: `Opens the details for a route stop.`,
      }),
      (Sc = {
        defaultMessage: `Open in Maps`,
        description: `Opens a route stop in the native maps app.`,
      }),
      (Cc = {
        defaultMessage: `Visit website`,
        description: `Opens the website for a route stop.`,
      }),
      (wc = {
        l10nsvc: tc,
        maps_place_open: nc,
        maps_place_closed: rc,
        maps_place_permanently_closed: ic,
        maps_place_opens_at: ac,
        maps_place_opens_on: oc,
        maps_place_closes_at: sc,
        maps_place_closes_on: cc,
        maps_card_loading_notes: lc,
        maps_current_location: uc,
        maps_open_route: dc,
        maps_route_drive: fc,
        maps_route_walk: pc,
        maps_route_cycle: mc,
        maps_route_google_stop_limit: hc,
        maps_route_apple_version_limit: gc,
        maps_route_stops: _c,
        maps_share_place: vc,
        maps_place_actions: yc,
        maps_place_photo: bc,
        maps_view_place: xc,
        maps_open_in_maps: Sc,
        maps_visit_website: Cc,
      }));
  }),
  Ec = r({
    content_description_close: () => zu,
    default: () => Wu,
    design_up_button: () => Ru,
    l10nsvc: () => Dc,
    subscription_pricing_go_ads_disclosure: () => Vc,
    subscriptions_amount_per_day: () => _l,
    subscriptions_amount_per_lifetime: () => vl,
    subscriptions_amount_per_month: () => hl,
    subscriptions_amount_per_week: () => ml,
    subscriptions_amount_per_year: () => gl,
    subscriptions_choose_plan_feature_advanced_models: () => fu,
    subscriptions_choose_plan_feature_deep_research: () => mu,
    subscriptions_choose_plan_feature_expanded_memory: () => pu,
    subscriptions_choose_plan_screen_current_plan_text: () => cu,
    subscriptions_go_ads_disclaimer: () => su,
    subscriptions_go_refreshed_file_storage: () => au,
    subscriptions_go_refreshed_messages_with_tools: () => iu,
    subscriptions_go_refreshed_unlimited_text_chat: () => ru,
    subscriptions_go_refreshed_voice_chats: () => ou,
    subscriptions_go_simple_description_four: () => tu,
    subscriptions_go_simple_description_one: () => Ql,
    subscriptions_go_simple_description_six: () => nu,
    subscriptions_go_simple_description_three: () => eu,
    subscriptions_go_simple_description_two: () => $l,
    subscriptions_go_subtitle: () => Dl,
    subscriptions_go_title: () => El,
    subscriptions_ios_go_file_storage: () => Hu,
    subscriptions_ios_go_messages_with_tools: () => Vu,
    subscriptions_ios_go_unlimited_text_chat: () => Bu,
    subscriptions_ios_go_voice_chats: () => Uu,
    subscriptions_ios_pro_always_on_assistant: () => Fc,
    subscriptions_ios_pro_early_access: () => Bc,
    subscriptions_ios_pro_faster_work_and_codex: () => Lc,
    subscriptions_ios_pro_fastest_work_and_codex: () => Rc,
    subscriptions_ios_pro_file_storage: () => zc,
    subscriptions_ios_pro_frontier_models: () => Pc,
    subscriptions_ios_pro_max_usage_tier: () => Nc,
    subscriptions_ios_pro_more_usage_tier: () => Mc,
    subscriptions_ios_pro_standard_tier: () => jc,
    subscriptions_ios_pro_subtitle: () => kc,
    subscriptions_ios_pro_tier_count_subtitle: () => Ac,
    subscriptions_ios_pro_title: () => Oc,
    subscriptions_ios_pro_work_and_codex_usage: () => Ic,
    subscriptions_lifetime_purchase_no_price: () => Cl,
    subscriptions_loading: () => Tl,
    subscriptions_no_payment_trial_plus_subtitle: () => jl,
    subscriptions_no_payment_trial_plus_title: () => Al,
    subscriptions_plan_name_go: () => lu,
    subscriptions_plan_name_plus: () => uu,
    subscriptions_plan_name_pro: () => du,
    subscriptions_plus_advanced_image_creation: () => Jl,
    subscriptions_plus_advanced_image_creation_with_thinking: () => Yl,
    subscriptions_plus_multi_image_outputs: () => Xl,
    subscriptions_plus_refreshed_codex_agent: () => Wl,
    subscriptions_plus_refreshed_email_calendar_connections: () => ql,
    subscriptions_plus_refreshed_file_storage: () => Gl,
    subscriptions_plus_refreshed_image_creation: () => Kl,
    subscriptions_plus_refreshed_unlimited_text_chat: () => Hl,
    subscriptions_plus_refreshed_work_agent: () => Ul,
    subscriptions_plus_rejoin_for_price_cta: () => Cu,
    subscriptions_plus_rejoin_subtitle: () => Su,
    subscriptions_plus_save_and_share_with_no_logo: () => Zl,
    subscriptions_plus_subtitle: () => kl,
    subscriptions_plus_title: () => Ol,
    subscriptions_premium_comparison_free_header: () => Pl,
    subscriptions_premium_comparison_header: () => Nl,
    subscriptions_premium_simple_description_five: () => zl,
    subscriptions_premium_simple_description_four: () => Rl,
    subscriptions_premium_simple_description_one: () => Fl,
    subscriptions_premium_simple_description_seven: () => Vl,
    subscriptions_premium_simple_description_six: () => Bl,
    subscriptions_premium_simple_description_three: () => Ll,
    subscriptions_premium_simple_description_two: () => Il,
    subscriptions_pricing_go_chat: () => el,
    subscriptions_pricing_go_core_model: () => Jc,
    subscriptions_pricing_go_expanded_access: () => Wc,
    subscriptions_pricing_go_files: () => nl,
    subscriptions_pricing_go_images: () => rl,
    subscriptions_pricing_go_memory: () => al,
    subscriptions_pricing_go_more_possibilities: () => Gc,
    subscriptions_pricing_go_title: () => Hc,
    subscriptions_pricing_go_tools: () => tl,
    subscriptions_pricing_go_voice: () => il,
    subscriptions_pricing_plus_advanced_intelligence: () => Kc,
    subscriptions_pricing_plus_chat: () => ol,
    subscriptions_pricing_plus_codex: () => fl,
    subscriptions_pricing_plus_coding_finance: () => $c,
    subscriptions_pricing_plus_connections: () => ul,
    subscriptions_pricing_plus_full_experience: () => qc,
    subscriptions_pricing_plus_images: () => ll,
    subscriptions_pricing_plus_models: () => sl,
    subscriptions_pricing_plus_storage: () => dl,
    subscriptions_pricing_plus_thinking: () => Xc,
    subscriptions_pricing_plus_title: () => Uc,
    subscriptions_pricing_plus_unlimited_chats: () => Yc,
    subscriptions_pricing_plus_uploads_images: () => Qc,
    subscriptions_pricing_plus_work: () => cl,
    subscriptions_pricing_plus_work_assistant: () => Zc,
    subscriptions_pro_feature_codex_agent: () => Nu,
    subscriptions_pro_feature_frontier_model: () => Mu,
    subscriptions_pro_feature_maximum_memory: () => Fu,
    subscriptions_pro_feature_unlimited_core_model: () => Pu,
    subscriptions_pro_features_header: () => Au,
    subscriptions_pro_package_duration_day: () => Ou,
    subscriptions_pro_package_duration_month: () => Tu,
    subscriptions_pro_package_duration_week: () => Du,
    subscriptions_pro_package_duration_year: () => Eu,
    subscriptions_pro_upsell_brand_title: () => Ml,
    subscriptions_pro_upsell_subtitle_refreshed: () => ku,
    subscriptions_pro_usage_disclaimer_plain: () => Iu,
    subscriptions_pro_usage_more_than_plus: () => ju,
    subscriptions_pro_usage_multiplier: () => wu,
    subscriptions_purchase_disclosure_link: () => Lu,
    subscriptions_renew_daily_no_price: () => Sl,
    subscriptions_renew_intro_no_price: () => wl,
    subscriptions_renew_monthly_no_price: () => bl,
    subscriptions_renew_weekly_no_price: () => yl,
    subscriptions_renew_yearly_no_price: () => xl,
    subscriptions_restore_subscription_cta: () => pl,
    subscriptions_subscribe_cta: () => hu,
    subscriptions_subscribe_get_go_cta: () => gu,
    subscriptions_subscribe_upgrade_cta: () => _u,
    subscriptions_subscribe_upgrade_for_price_cta: () => vu,
    subscriptions_work_pricing_core_model: () => xu,
    subscriptions_work_pricing_plus_subtitle: () => bu,
    subscriptions_work_pricing_plus_title: () => yu,
  }),
  Dc,
  Oc,
  kc,
  Ac,
  jc,
  Mc,
  Nc,
  Pc,
  Fc,
  Ic,
  Lc,
  Rc,
  zc,
  Bc,
  Vc,
  Hc,
  Uc,
  Wc,
  Gc,
  Kc,
  qc,
  Jc,
  Yc,
  Xc,
  Zc,
  Qc,
  $c,
  el,
  tl,
  nl,
  rl,
  il,
  al,
  ol,
  sl,
  cl,
  ll,
  ul,
  dl,
  fl,
  pl,
  ml,
  hl,
  gl,
  _l,
  vl,
  yl,
  bl,
  xl,
  Sl,
  Cl,
  wl,
  Tl,
  El,
  Dl,
  Ol,
  kl,
  Al,
  jl,
  Ml,
  Nl,
  Pl,
  Fl,
  Il,
  Ll,
  Rl,
  zl,
  Bl,
  Vl,
  Hl,
  Ul,
  Wl,
  Gl,
  Kl,
  ql,
  Jl,
  Yl,
  Xl,
  Zl,
  Ql,
  $l,
  eu,
  tu,
  nu,
  ru,
  iu,
  au,
  ou,
  su,
  cu,
  lu,
  uu,
  du,
  fu,
  pu,
  mu,
  hu,
  gu,
  _u,
  vu,
  yu,
  bu,
  xu,
  Su,
  Cu,
  wu,
  Tu,
  Eu,
  Du,
  Ou,
  ku,
  Au,
  ju,
  Mu,
  Nu,
  Pu,
  Fu,
  Iu,
  Lu,
  Ru,
  zu,
  Bu,
  Vu,
  Hu,
  Uu,
  Wu,
  Gu = t(() => {
    ((Dc = `sourcefile`),
      (Oc = {
        defaultMessage: `Get ChatGPT Pro`,
        description: `Heading shared by all tiers of the iOS ChatGPT Pro pricing page. ChatGPT Pro is a product name.`,
      }),
      (kc = {
        defaultMessage: `Frontier intelligence`,
        description: `Subtitle on the iOS Pro pricing page when at most one tier is available.`,
      }),
      (Ac = {
        defaultMessage: `Frontier intelligence, available in {count%d} tiers`,
        description: `Subtitle on the iOS Pro pricing page when multiple tiers are available. Placeholder {count} is the number of available tier cards, greater than one.`,
      }),
      (jc = {
        defaultMessage: `Standard`,
        description: `Short description below the price of the Pro Lite tier on the iOS Pro pricing page.`,
      }),
      (Mc = {
        defaultMessage: `More usage`,
        description: `Short description below the price of the Pro tier on the iOS Pro pricing page.`,
      }),
      (Nc = {
        defaultMessage: `Max usage`,
        description: `Short description below the price of the Pro Max tier on the iOS Pro pricing page.`,
      }),
      (Pc = {
        defaultMessage: `Most capable frontier models`,
        description: `Benefit shared by all Pro tiers on the iOS pricing page.`,
      }),
      (Fc = {
        defaultMessage: `Dots, your always-on agents`,
        description: `Benefit for remotely configured Pro Lite, Pro, and Pro Max tiers on the iOS pricing page. Dots is the product name.`,
      }),
      (Ic = {
        defaultMessage: `More Work and Codex usage`,
        description: `Benefit for the Pro Lite tier on the iOS pricing page. Work and Codex are product names.`,
      }),
      (Lc = {
        defaultMessage: `Faster Work and Codex`,
        description: `Benefit for the Pro tier on the iOS pricing page. Work and Codex are product names.`,
      }),
      (Rc = {
        defaultMessage: `Fastest Work and Codex`,
        description: `Benefit for the Pro Max tier on the iOS pricing page. Work and Codex are product names.`,
      }),
      (zc = {
        defaultMessage: `100 GB file storage`,
        description: `Benefit shared by all Pro tiers on the iOS pricing page. GB means gigabytes.`,
      }),
      (Bc = {
        defaultMessage: `Early access to new features`,
        description: `Benefit shared by all Pro tiers on the iOS pricing page.`,
      }),
      (Vc = {
        defaultMessage: `This plan may include ads. [Learn more](legal_disclosure)`,
        description: `Disclaimer on the ChatGPT Go pricing page explaining that the plan may include ads. Preserve the markdown link and its legal_disclosure destination.`,
      }),
      (Hc = {
        defaultMessage: `Get ChatGPT Go`,
        description: `Heading on the ChatGPT Go pricing alternatives. ChatGPT Go is a product name.`,
      }),
      (Uc = {
        defaultMessage: `Get ChatGPT Plus`,
        description: `Heading on the ChatGPT Plus pricing alternatives. ChatGPT Plus is a product name.`,
      }),
      (Wc = {
        defaultMessage: `Unlock expanded access`,
        description: `Subtitle on the Go pricing alternative with minor copy updates.`,
      }),
      (Gc = {
        defaultMessage: `More access, more possibilities`,
        description: `Subtitle on the Go pricing alternatives with new taglines or verb phrases.`,
      }),
      (Kc = {
        defaultMessage: `Do more with advanced intelligence`,
        description: `Subtitle on the Plus pricing alternative with minor copy updates.`,
      }),
      (qc = {
        defaultMessage: `Unlock the full experience`,
        description: `Subtitle on the Plus pricing alternatives with new taglines or verb phrases.`,
      }),
      (Jc = {
        defaultMessage: `Core model`,
        description: `Go pricing comparison row for the core model, available to both Free and Go.`,
      }),
      (Yc = {
        defaultMessage: `Unlimited text chats`,
        description: `Plus pricing comparison row for unlimited text chats, available to both Free and Plus.`,
      }),
      (Xc = {
        defaultMessage: `Advanced models with thinking`,
        description: `Plus pricing comparison row advertising advanced reasoning models.`,
      }),
      (Zc = {
        defaultMessage: `ChatGPT Work assistant`,
        description: `Plus pricing comparison row advertising ChatGPT Work. ChatGPT Work is a product name.`,
      }),
      (Qc = {
        defaultMessage: `More uploads and images`,
        description: `Plus pricing comparison row advertising more uploads and images.`,
      }),
      ($c = {
        defaultMessage: `Coding and finance tools`,
        description: `Plus pricing comparison row advertising coding and finance tools.`,
      }),
      (el = {
        defaultMessage: `Chat with core intelligence`,
        description: `Go pricing comparison row phrased as an action; this feature is also available to Free.`,
      }),
      (tl = {
        defaultMessage: `Work with tools for longer`,
        description: `Go pricing comparison row advertising longer access to tools.`,
      }),
      (nl = {
        defaultMessage: `Attach more files`,
        description: `Go pricing comparison row advertising more file attachments.`,
      }),
      (rl = {
        defaultMessage: `Create more images`,
        description: `Go pricing comparison row advertising more image generation.`,
      }),
      (il = {
        defaultMessage: `Get more voice time`,
        description: `Go pricing comparison row advertising additional voice time.`,
      }),
      (al = {
        defaultMessage: `Remember more across chats`,
        description: `Go pricing comparison row advertising memory across conversations.`,
      }),
      (ol = {
        defaultMessage: `Enjoy unlimited text chats`,
        description: `Plus pricing comparison row phrased as an action; unlimited text chat is also available to Free.`,
      }),
      (sl = {
        defaultMessage: `Go deep with advanced models`,
        description: `Plus pricing comparison row advertising advanced models.`,
      }),
      (cl = {
        defaultMessage: `Automate tasks in Work mode`,
        description: `Plus pricing comparison row advertising task automation in Work mode. Work is a product name.`,
      }),
      (ll = {
        defaultMessage: `Create advanced images`,
        description: `Plus pricing comparison row advertising advanced image generation.`,
      }),
      (ul = {
        defaultMessage: `Connect to Google Workspace`,
        description: `Plus pricing comparison row advertising Google Workspace connections. Google Workspace is a product name.`,
      }),
      (dl = {
        defaultMessage: `Store 20 GB of file context`,
        description: `Plus pricing comparison row advertising twenty gigabytes of file context storage.`,
      }),
      (fl = {
        defaultMessage: `Build any idea with Codex`,
        description: `Plus pricing comparison row advertising coding with Codex. Codex is a product name.`,
      }),
      (pl = {
        defaultMessage: `Restore subscription`,
        description: `Button text shown on the subscription screen to restore an existing subscription if there isn't currently one active on the account`,
      }),
      (ml = {
        defaultMessage: `Renews for {price}/week. Cancel anytime.`,
        description: `Text that indicates that the subscription will auto-renew every week. The parameter is the price per week Placeholder {price} is the store-formatted purchase price, including its currency.`,
      }),
      (hl = {
        defaultMessage: `Renews for {price}/month. Cancel anytime.`,
        description: `Text that indicates that the subscription will auto-renew every month. The parameter is the price per month Placeholder {price} is the store-formatted purchase price, including its currency.`,
      }),
      (gl = {
        defaultMessage: `Renews for {price}/year. Cancel anytime.`,
        description: `Text that indicates that the subscription will auto-renew every year. The parameter is the price per year Placeholder {price} is the store-formatted purchase price, including its currency.`,
      }),
      (_l = {
        defaultMessage: `Renews for {price}/day. Cancel anytime.`,
        description: `Text that indicates that the subscription will auto-renew every day. The parameter is the price per day Placeholder {price} is the store-formatted purchase price, including its currency.`,
      }),
      (vl = {
        defaultMessage: `One-time purchase for {price}`,
        description: `Text that indicates the price to purchase a ChatGPT subscription that will last forever Placeholder {price} is the store-formatted purchase price, including its currency.`,
      }),
      (yl = {
        defaultMessage: `Renews weekly. Cancel anytime.`,
        description: `Text that indicates that the subscription will auto-renew every week without repeating the price`,
      }),
      (bl = {
        defaultMessage: `Renews monthly. Cancel anytime.`,
        description: `Text that indicates that the subscription will auto-renew every month without repeating the price`,
      }),
      (xl = {
        defaultMessage: `Renews yearly. Cancel anytime.`,
        description: `Text that indicates that the subscription will auto-renew every year without repeating the price`,
      }),
      (Sl = {
        defaultMessage: `Renews daily. Cancel anytime.`,
        description: `Text that indicates that the subscription will auto-renew every day without repeating the price`,
      }),
      (Cl = {
        defaultMessage: `One-time purchase`,
        description: `Text that indicates the user is making a one-time subscription purchase without repeating the price`,
      }),
      (wl = {
        defaultMessage: `Renews after your introductory period. Cancel anytime.`,
        description: `Text that indicates a subscription will auto-renew after an introductory pricing period without repeating the price`,
      }),
      (Tl = {
        defaultMessage: `Loading…`,
        description: `Text shown when the subscription state is loading`,
      }),
      (El = {
        defaultMessage: `ChatGPT Go`,
        description: `User-facing title of the ChatGPT Go subscription`,
      }),
      (Dl = {
        defaultMessage: `Keep chatting with expanded access`,
        description: `User-facing subtitle of the ChatGPT Go subscription`,
      }),
      (Ol = {
        defaultMessage: `ChatGPT Plus`,
        description: `Title of the ChatGPT premium subscription screen`,
      }),
      (kl = {
        defaultMessage: `Get more access with advanced intelligence and agents`,
        description: `Subtitle of the ChatGPT premium subscription screen`,
      }),
      (Al = {
        defaultMessage: `Extend your
{planName} access`,
        description: `Pricing page title for a user with an active no-payment ChatGPT Plus trial. Invites them to buy a subscription to keep Plus access after the trial. The {planName} placeholder is the Plus plan name and is highlighted in the UI. Keep it exactly once; it may move to fit the language. The newline separates the two title lines.`,
      }),
      (jl = {
        defaultMessage: `Unlock the full Plus experience`,
        description: `Subtitle below the Extend your Plus access title on pricing for a user with an active no-payment ChatGPT Plus trial. Plus is the product plan name. Invites the user to buy a paid Plus subscription.`,
      }),
      (Ml = {
        defaultMessage: `ChatGPT Pro`,
        description: `Non-localized ChatGPT Pro brand title shown at the top of the Pro upsell screen`,
      }),
      (Nl = {
        defaultMessage: `Features`,
        description: `Header of for paid features that you get with a ChatGPT Plus subscription`,
      }),
      (Pl = {
        defaultMessage: `Free`,
        description: `Header of for features available for free`,
      }),
      (Fl = {
        defaultMessage: `Access to GPT-5`,
        description: `Upsell row description for the features that you get with a ChatGPT Plus subscription`,
      }),
      (Il = {
        defaultMessage: `Advanced reasoning`,
        description: `Upsell row description for the features that you get with a ChatGPT Plus subscription`,
      }),
      (Ll = {
        defaultMessage: `More messages and uploads`,
        description: `Upsell row description for the features that you get with a ChatGPT Plus subscription`,
      }),
      (Rl = {
        defaultMessage: `More image creation`,
        description: `Upsell row description for the features that you get with a ChatGPT Plus subscription`,
      }),
      (zl = {
        defaultMessage: `Early access to new features`,
        description: `Upsell row description for the features that you get with a ChatGPT Plus subscription`,
      }),
      (Bl = {
        defaultMessage: `Agent mode with deep research`,
        description: `Upsell row description for the features that you get with a ChatGPT Plus subscription`,
      }),
      (Vl = {
        defaultMessage: `More memory`,
        description: `Upsell row description for the features that you get with a ChatGPT Plus subscription`,
      }),
      (Hl = {
        defaultMessage: `Unlimited text chat`,
        description: `Refreshed comparison row on the ChatGPT Plus subscription screen for text chat available to Free and Plus users`,
      }),
      (Ul = {
        defaultMessage: `Work agent for multi-step tasks`,
        description: `Refreshed comparison row on the ChatGPT Plus subscription screen for the work agent available with Plus`,
      }),
      (Wl = {
        defaultMessage: `Codex agent for coding`,
        description: `Refreshed comparison row on the ChatGPT Plus subscription screen for the coding agent available with Plus`,
      }),
      (Gl = {
        defaultMessage: `20 GB file storage`,
        description: `Refreshed comparison row on the ChatGPT Plus subscription screen for file storage available with Plus`,
      }),
      (Kl = {
        defaultMessage: `Higher quality image creation`,
        description: `Refreshed comparison row on the ChatGPT Plus subscription screen for image creation available with Plus`,
      }),
      (ql = {
        defaultMessage: `Email and calendar connections`,
        description: `Refreshed comparison row on the ChatGPT Plus subscription screen for email and calendar connections available with Plus`,
      }),
      (Jl = {
        defaultMessage: `Advanced image creation`,
        description: `Upsell row description for ChatGPT Plus image creation access`,
      }),
      (Yl = {
        defaultMessage: `Advanced image creation with Thinking`,
        description: `Upsell row description for ChatGPT Plus image creation access with Thinking, where Thinking refers to the model name`,
      }),
      (Xl = {
        defaultMessage: `Multi-image outputs`,
        description: `Upsell row description for ChatGPT Plus image creation access, describing the ability to generate multiple image outputs`,
      }),
      (Zl = {
        defaultMessage: `Save and share with no logo`,
        description: `Upsell row description for ChatGPT Plus image creation access, describing that images can be saved and shared without a logo`,
      }),
      (Ql = {
        defaultMessage: `Basic models`,
        description: `Upsell row description for the features that you get with a ChatGPT Go subscription`,
      }),
      ($l = {
        defaultMessage: `More messages`,
        description: `Upsell row description for the features that you get with a ChatGPT Go subscription`,
      }),
      (eu = {
        defaultMessage: `More uploads`,
        description: `Upsell row description for the features that you get with a ChatGPT Go subscription`,
      }),
      (tu = {
        defaultMessage: `More image creation`,
        description: `Upsell row description for the features that you get with a ChatGPT Go subscription`,
      }),
      (nu = {
        defaultMessage: `Longer memory`,
        description: `Upsell row description for the features that you get with a ChatGPT Go subscription`,
      }),
      (ru = {
        defaultMessage: `Unlimited text chat`,
        description: `Refreshed comparison row on the ChatGPT Go subscription screen for text chat available to Free and Go users`,
      }),
      (iu = {
        defaultMessage: `More messages with tools`,
        description: `Refreshed comparison row on the ChatGPT Go subscription screen for messages that can use tools`,
      }),
      (au = {
        defaultMessage: `More file storage`,
        description: `Refreshed comparison row on the ChatGPT Go subscription screen for file storage`,
      }),
      (ou = {
        defaultMessage: `More voice chats`,
        description: `Refreshed comparison row on the ChatGPT Go subscription screen for voice chats`,
      }),
      (su = {
        defaultMessage: `This plan may include ads. [Learn more](legal_disclosure).`,
        description: `Legal disclaimer shown at the bottom of the ChatGPT Go upsell screen Preserve the markdown link and its legal_disclosure destination.`,
      }),
      (cu = {
        defaultMessage: `Your current plan`,
        description: `Text that lets the user know the plan is their current plan`,
      }),
      (lu = {
        defaultMessage: `Go`,
        description: `User-facing name of the ChatGPT Plus subscription `,
      }),
      (uu = {
        defaultMessage: `Plus`,
        description: `User-facing name of the ChatGPT Plus subscription `,
      }),
      (du = {
        defaultMessage: `Pro`,
        description: `User-facing name of the ChatGPT Pro subscription`,
      }),
      (fu = {
        defaultMessage: `Advanced models`,
        description: `Feature checklist or comparison row shown when offering ChatGPT Plus`,
      }),
      (pu = {
        defaultMessage: `Expanded memory`,
        description: `Feature checklist or comparison row shown when offering ChatGPT Plus`,
      }),
      (mu = {
        defaultMessage: `Deep research`,
        description: `Feature checklist row shown on Pro family cards in the choose plan screen`,
      }),
      (hu = {
        defaultMessage: `Upgrade to Plus`,
        description: `Button text to subscribe before the user has a subscription`,
      }),
      (gu = {
        defaultMessage: `Upgrade to Go`,
        description: `Button text to subscribe to ChatGPT pro`,
      }),
      (_u = {
        defaultMessage: `Upgrade`,
        description: `Generic button text used when the user can switch between multiple paid offerings`,
      }),
      (vu = {
        defaultMessage: `Upgrade for {price}`,
        description: `Generic button text used when the user can switch between multiple paid offerings. The placeholder is the localized purchase price. Placeholder {price} is the store-formatted purchase price, including its currency.`,
      }),
      (yu = {
        defaultMessage: `Get ChatGPT Plus`,
        description: `Heading on the Plus pricing page in the free-user Work upsell treatment. ChatGPT Plus is a product name and must not be translated.`,
      }),
      (bu = {
        defaultMessage: `Do more with advanced intelligence`,
        description: `Subtitle on the Plus pricing page in the free-user Work upsell treatment`,
      }),
      (xu = {
        defaultMessage: `Core model`,
        description: `Comparison row on the Plus pricing page in the free-user Work upsell treatment. Both Free and Plus include access to the core model.`,
      }),
      (Su = {
        defaultMessage: `See what’s new in our premium plan`,
        description: `Subtitle shown to former ChatGPT Plus subscribers on the Plus purchase screen`,
      }),
      (Cu = {
        defaultMessage: `Rejoin for {price}`,
        description: `Button text inviting a former ChatGPT Plus subscriber to rejoin. The placeholder is the localized purchase price. Placeholder {price} is the store-formatted purchase price, including its currency.`,
      }),
      (wu = {
        defaultMessage: `{multiplier%d}x usage`,
        description: `Short value proposition shown on the Pro package picker describing the package's usage level Placeholder {multiplier} is the integer usage multiple, such as 5 or 20.`,
      }),
      (Tu = {
        defaultMessage: `/ month`,
        description: `Short duration label shown beside a Pro package price for monthly billing`,
      }),
      (Eu = {
        defaultMessage: `/ year`,
        description: `Short duration label shown beside a Pro package price for annual billing`,
      }),
      (Du = {
        defaultMessage: `/ week`,
        description: `Short duration label shown beside a Pro package price for weekly billing`,
      }),
      (Ou = {
        defaultMessage: `/ day`,
        description: `Short duration label shown beside a Pro package price for daily billing`,
      }),
      (ku = {
        defaultMessage: `Maximize your productivity with our most powerful intelligence`,
        description: `Subtitle shown below the title on the refreshed Pro purchase screen`,
      }),
      (Au = {
        defaultMessage: `Everything in Plus, and:`,
        description: `Heading shown above the Pro feature checklist`,
      }),
      (ju = {
        defaultMessage: `{multiplier%d}x more usage than Plus`,
        description: `Feature checklist row showing how much usage above Plus is included Placeholder {multiplier} is the integer usage multiple, such as 5 or 20.`,
      }),
      (Mu = {
        defaultMessage: `Frontier Pro model`,
        description: `Feature checklist row describing access to the frontier Pro model`,
      }),
      (Nu = {
        defaultMessage: `Codex coding agent`,
        description: `Feature checklist row describing access to Codex`,
      }),
      (Pu = {
        defaultMessage: `Unlimited core model`,
        description: `Feature checklist row describing unlimited core model access`,
      }),
      (Fu = {
        defaultMessage: `Maximum memory`,
        description: `Feature checklist row describing maximum memory`,
      }),
      (Iu = {
        defaultMessage: `Unlimited subject to abuse guardrails.`,
        description: `Footer disclaimer on the Pro purchase screen`,
      }),
      (Lu = {
        defaultMessage: `Disclosure`,
        description: `Link below the renewal terms that opens the legal disclosure for a ChatGPT subscription.`,
      }),
      (Ru = {
        defaultMessage: `Navigate up`,
        description: `Content description for the button that navigates up the screen stack`,
      }),
      (zu = {
        defaultMessage: `Close`,
        description: `Button to close a dialog`,
      }),
      (Bu = {
        defaultMessage: `Unlimited text chat`,
        description: `iOS Go pricing comparison row. Matches native ChatGPTSubscriptions key subscription_purchase_plus_unlimited_text_chat.`,
      }),
      (Vu = {
        defaultMessage: `More messages with tools`,
        description: `iOS Go pricing comparison row. Matches native ChatGPTSubscriptions key subscription_purchase_go_more_messages_with_tools.`,
      }),
      (Hu = {
        defaultMessage: `More file storage`,
        description: `iOS Go pricing comparison row. Matches native ChatGPTSubscriptions key subscription_purchase_go_more_file_storage.`,
      }),
      (Uu = {
        defaultMessage: `More voice chats`,
        description: `iOS Go pricing comparison row. Matches native ChatGPTSubscriptions key subscription_purchase_go_more_voice_chats.`,
      }),
      (Wu = {
        l10nsvc: Dc,
        subscriptions_ios_pro_title: Oc,
        subscriptions_ios_pro_subtitle: kc,
        subscriptions_ios_pro_tier_count_subtitle: Ac,
        subscriptions_ios_pro_standard_tier: jc,
        subscriptions_ios_pro_more_usage_tier: Mc,
        subscriptions_ios_pro_max_usage_tier: Nc,
        subscriptions_ios_pro_frontier_models: Pc,
        subscriptions_ios_pro_always_on_assistant: Fc,
        subscriptions_ios_pro_work_and_codex_usage: Ic,
        subscriptions_ios_pro_faster_work_and_codex: Lc,
        subscriptions_ios_pro_fastest_work_and_codex: Rc,
        subscriptions_ios_pro_file_storage: zc,
        subscriptions_ios_pro_early_access: Bc,
        subscription_pricing_go_ads_disclosure: Vc,
        subscriptions_pricing_go_title: Hc,
        subscriptions_pricing_plus_title: Uc,
        subscriptions_pricing_go_expanded_access: Wc,
        subscriptions_pricing_go_more_possibilities: Gc,
        subscriptions_pricing_plus_advanced_intelligence: Kc,
        subscriptions_pricing_plus_full_experience: qc,
        subscriptions_pricing_go_core_model: Jc,
        subscriptions_pricing_plus_unlimited_chats: Yc,
        subscriptions_pricing_plus_thinking: Xc,
        subscriptions_pricing_plus_work_assistant: Zc,
        subscriptions_pricing_plus_uploads_images: Qc,
        subscriptions_pricing_plus_coding_finance: $c,
        subscriptions_pricing_go_chat: el,
        subscriptions_pricing_go_tools: tl,
        subscriptions_pricing_go_files: nl,
        subscriptions_pricing_go_images: rl,
        subscriptions_pricing_go_voice: il,
        subscriptions_pricing_go_memory: al,
        subscriptions_pricing_plus_chat: ol,
        subscriptions_pricing_plus_models: sl,
        subscriptions_pricing_plus_work: cl,
        subscriptions_pricing_plus_images: ll,
        subscriptions_pricing_plus_connections: ul,
        subscriptions_pricing_plus_storage: dl,
        subscriptions_pricing_plus_codex: fl,
        subscriptions_restore_subscription_cta: pl,
        subscriptions_amount_per_week: ml,
        subscriptions_amount_per_month: hl,
        subscriptions_amount_per_year: gl,
        subscriptions_amount_per_day: _l,
        subscriptions_amount_per_lifetime: vl,
        subscriptions_renew_weekly_no_price: yl,
        subscriptions_renew_monthly_no_price: bl,
        subscriptions_renew_yearly_no_price: xl,
        subscriptions_renew_daily_no_price: Sl,
        subscriptions_lifetime_purchase_no_price: Cl,
        subscriptions_renew_intro_no_price: wl,
        subscriptions_loading: Tl,
        subscriptions_go_title: El,
        subscriptions_go_subtitle: Dl,
        subscriptions_plus_title: Ol,
        subscriptions_plus_subtitle: kl,
        subscriptions_no_payment_trial_plus_title: Al,
        subscriptions_no_payment_trial_plus_subtitle: jl,
        subscriptions_pro_upsell_brand_title: Ml,
        subscriptions_premium_comparison_header: Nl,
        subscriptions_premium_comparison_free_header: Pl,
        subscriptions_premium_simple_description_one: Fl,
        subscriptions_premium_simple_description_two: Il,
        subscriptions_premium_simple_description_three: Ll,
        subscriptions_premium_simple_description_four: Rl,
        subscriptions_premium_simple_description_five: zl,
        subscriptions_premium_simple_description_six: Bl,
        subscriptions_premium_simple_description_seven: Vl,
        subscriptions_plus_refreshed_unlimited_text_chat: Hl,
        subscriptions_plus_refreshed_work_agent: Ul,
        subscriptions_plus_refreshed_codex_agent: Wl,
        subscriptions_plus_refreshed_file_storage: Gl,
        subscriptions_plus_refreshed_image_creation: Kl,
        subscriptions_plus_refreshed_email_calendar_connections: ql,
        subscriptions_plus_advanced_image_creation: Jl,
        subscriptions_plus_advanced_image_creation_with_thinking: Yl,
        subscriptions_plus_multi_image_outputs: Xl,
        subscriptions_plus_save_and_share_with_no_logo: Zl,
        subscriptions_go_simple_description_one: Ql,
        subscriptions_go_simple_description_two: $l,
        subscriptions_go_simple_description_three: eu,
        subscriptions_go_simple_description_four: tu,
        subscriptions_go_simple_description_six: nu,
        subscriptions_go_refreshed_unlimited_text_chat: ru,
        subscriptions_go_refreshed_messages_with_tools: iu,
        subscriptions_go_refreshed_file_storage: au,
        subscriptions_go_refreshed_voice_chats: ou,
        subscriptions_go_ads_disclaimer: su,
        subscriptions_choose_plan_screen_current_plan_text: cu,
        subscriptions_plan_name_go: lu,
        subscriptions_plan_name_plus: uu,
        subscriptions_plan_name_pro: du,
        subscriptions_choose_plan_feature_advanced_models: fu,
        subscriptions_choose_plan_feature_expanded_memory: pu,
        subscriptions_choose_plan_feature_deep_research: mu,
        subscriptions_subscribe_cta: hu,
        subscriptions_subscribe_get_go_cta: gu,
        subscriptions_subscribe_upgrade_cta: _u,
        subscriptions_subscribe_upgrade_for_price_cta: vu,
        subscriptions_work_pricing_plus_title: yu,
        subscriptions_work_pricing_plus_subtitle: bu,
        subscriptions_work_pricing_core_model: xu,
        subscriptions_plus_rejoin_subtitle: Su,
        subscriptions_plus_rejoin_for_price_cta: Cu,
        subscriptions_pro_usage_multiplier: wu,
        subscriptions_pro_package_duration_month: Tu,
        subscriptions_pro_package_duration_year: Eu,
        subscriptions_pro_package_duration_week: Du,
        subscriptions_pro_package_duration_day: Ou,
        subscriptions_pro_upsell_subtitle_refreshed: ku,
        subscriptions_pro_features_header: Au,
        subscriptions_pro_usage_more_than_plus: ju,
        subscriptions_pro_feature_frontier_model: Mu,
        subscriptions_pro_feature_codex_agent: Nu,
        subscriptions_pro_feature_unlimited_core_model: Pu,
        subscriptions_pro_feature_maximum_memory: Fu,
        subscriptions_pro_usage_disclaimer_plain: Iu,
        subscriptions_purchase_disclosure_link: Lu,
        design_up_button: Ru,
        content_description_close: zu,
        subscriptions_ios_go_unlimited_text_chat: Bu,
        subscriptions_ios_go_messages_with_tools: Vu,
        subscriptions_ios_go_file_storage: Hu,
        subscriptions_ios_go_voice_chats: Uu,
      }));
  }),
  Ku = r({
    default: () => Dd,
    l10nsvc: () => qu,
    wallet_add_card: () => nd,
    wallet_approval_assurance: () => Qu,
    wallet_approval_detail: () => $u,
    wallet_cancel: () => Cd,
    wallet_card_name: () => xd,
    wallet_card_options: () => hd,
    wallet_card_summary: () => gd,
    wallet_coming_soon: () => Ju,
    wallet_coming_soon_description: () => Yu,
    wallet_connect: () => ld,
    wallet_description: () => Zu,
    wallet_empty: () => pd,
    wallet_ending_in: () => md,
    wallet_load_error: () => dd,
    wallet_loading: () => od,
    wallet_not_connected: () => cd,
    wallet_preferred: () => _d,
    wallet_preferred_description: () => yd,
    wallet_privacy_assurance: () => ed,
    wallet_privacy_detail: () => td,
    wallet_remove: () => wd,
    wallet_remove_message: () => Ed,
    wallet_remove_title: () => Td,
    wallet_rename: () => bd,
    wallet_retry: () => fd,
    wallet_save: () => Sd,
    wallet_scan_card_close: () => ad,
    wallet_scan_card_help: () => id,
    wallet_scan_card_title: () => rd,
    wallet_select_card: () => vd,
    wallet_title: () => Xu,
    wallet_unavailable: () => ud,
    wallet_updating: () => sd,
  }),
  qu,
  Ju,
  Yu,
  Xu,
  Zu,
  Qu,
  $u,
  ed,
  td,
  nd,
  rd,
  id,
  ad,
  od,
  sd,
  cd,
  ld,
  ud,
  dd,
  fd,
  pd,
  md,
  hd,
  gd,
  _d,
  vd,
  yd,
  bd,
  xd,
  Sd,
  Cd,
  wd,
  Td,
  Ed,
  Dd,
  Od = t(() => {
    ((qu = `sourcefile`),
      (Ju = {
        defaultMessage: `Coming soon`,
        description: `Title of the Wallet preview shown before Wallet is enabled.`,
      }),
      (Yu = {
        defaultMessage: `A little wallet. A world of possibilities.
Your Wallet is on its way.`,
        description: `Friendly description on the Wallet coming soon landing sheet.`,
      }),
      (Xu = { defaultMessage: `Wallet`, description: `Wallet screen title.` }),
      (Zu = {
        defaultMessage: `Add a card so ChatGPT can make purchases for you.`,
        description: `Wallet hero description. Adding a card does not authorize a purchase.`,
      }),
      (Qu = {
        defaultMessage: `You approve every purchase`,
        description: `Wallet setup reassurance that adding a card does not authorize purchases.`,
      }),
      ($u = {
        defaultMessage: `Review order and total before checkout.`,
        description: `Explains what the user reviews before approving a Wallet purchase.`,
      }),
      (ed = {
        defaultMessage: `Your card number stays private`,
        description: `Wallet setup reassurance about private secure card entry.`,
      }),
      (td = {
        defaultMessage: `Stores get a virtual card number instead.`,
        description: `Explains how Wallet protects the saved card number during a purchase.`,
      }),
      (nd = {
        defaultMessage: `Add a card`,
        description: `Opens existing secure card enrollment.`,
      }),
      (rd = {
        defaultMessage: `Scan card`,
        description: `Title of the Wallet card camera sheet.`,
      }),
      (id = {
        defaultMessage: `Point the camera at your card.`,
        description: `Guidance shown above the card camera preview.`,
      }),
      (ad = {
        defaultMessage: `Close`,
        description: `Closes the card camera and returns to secure card entry.`,
      }),
      (od = {
        defaultMessage: `Loading Wallet`,
        description: `Wallet loading accessibility label.`,
      }),
      (sd = {
        defaultMessage: `Updating Wallet`,
        description: `Wallet operation progress accessibility label.`,
      }),
      (cd = {
        defaultMessage: `Connect Wallet to manage your cards.`,
        description: `Wallet has not been connected.`,
      }),
      (ld = {
        defaultMessage: `Connect Wallet`,
        description: `Opens existing Wallet connection and consent flow.`,
      }),
      (ud = {
        defaultMessage: `Wallet is unavailable right now.`,
        description: `Wallet is not available for this account or host.`,
      }),
      (dd = {
        defaultMessage: `We couldn't load your Wallet.`,
        description: `Initial card-loading failure.`,
      }),
      (fd = {
        defaultMessage: `Try again`,
        description: `Retry loading Wallet.`,
      }),
      (pd = {
        defaultMessage: `No cards in your Wallet yet.`,
        description: `Empty Wallet state.`,
      }),
      (md = {
        defaultMessage: `Card ending in {lastFour}`,
        description: `Accessible masked card number.`,
        example: `Card ending in 4574`,
      }),
      (hd = {
        defaultMessage: `Options for {name}, ending in {lastFour}`,
        description: `Accessible name for a card's menu.`,
        example: `Options for Mastercard, ending in 4574`,
      }),
      (gd = {
        defaultMessage: `{name} ••••{lastFour}`,
        description: `Preferred card label including its masked number.`,
        example: `Visa ••••8860`,
      }),
      (_d = {
        defaultMessage: `Preferred card`,
        description: `Fixed preferred card setting.`,
      }),
      (vd = {
        defaultMessage: `Select a card`,
        description: `No preferred card is currently selected.`,
      }),
      (yd = {
        defaultMessage: `Your preferred card is used by default for purchases.`,
        description: `Explains fixed card preference without automatic selection or rewards claims.`,
      }),
      (bd = {
        defaultMessage: `Rename`,
        description: `Edit a saved card's display name.`,
      }),
      (xd = {
        defaultMessage: `Card name`,
        description: `Accessible label for editing a card nickname.`,
      }),
      (Sd = { defaultMessage: `Save`, description: `Save a card name.` }),
      (Cd = {
        defaultMessage: `Cancel`,
        description: `Cancel a Wallet edit or confirmation.`,
      }),
      (wd = {
        defaultMessage: `Remove from Wallet`,
        description: `Remove the selected card from Wallet.`,
      }),
      (Td = {
        defaultMessage: `Remove this card?`,
        description: `Title of the destructive removal confirmation.`,
      }),
      (Ed = {
        defaultMessage: `You'll need to add this card again to use it with Wallet.`,
        description: `Consequence of removing a card from Wallet.`,
      }),
      (Dd = {
        l10nsvc: qu,
        wallet_coming_soon: Ju,
        wallet_coming_soon_description: Yu,
        wallet_title: Xu,
        wallet_description: Zu,
        wallet_approval_assurance: Qu,
        wallet_approval_detail: $u,
        wallet_privacy_assurance: ed,
        wallet_privacy_detail: td,
        wallet_add_card: nd,
        wallet_scan_card_title: rd,
        wallet_scan_card_help: id,
        wallet_scan_card_close: ad,
        wallet_loading: od,
        wallet_updating: sd,
        wallet_not_connected: cd,
        wallet_connect: ld,
        wallet_unavailable: ud,
        wallet_load_error: dd,
        wallet_retry: fd,
        wallet_empty: pd,
        wallet_ending_in: md,
        wallet_card_options: hd,
        wallet_card_summary: gd,
        wallet_preferred: _d,
        wallet_select_card: vd,
        wallet_preferred_description: yd,
        wallet_rename: bd,
        wallet_card_name: xd,
        wallet_save: Sd,
        wallet_cancel: Cd,
        wallet_remove: wd,
        wallet_remove_title: Td,
        wallet_remove_message: Ed,
      }));
  }),
  kd = r({
    approve: () => Ud,
    cancel: () => Wd,
    default: () => Yd,
    hide_items: () => Pd,
    invalid_request: () => Jd,
    l10nsvc: () => Ad,
    merchant: () => Id,
    more_items: () => Md,
    one_time_payment: () => Hd,
    recurring_payment: () => Vd,
    seller: () => Ld,
    shipping: () => Fd,
    shipping_address: () => Bd,
    show_items: () => Nd,
    submitting: () => Kd,
    terms_and_conditions: () => jd,
    unavailable: () => qd,
    verifying: () => Gd,
    wallet: () => Rd,
    wallet_ending_in: () => zd,
  }),
  Ad,
  jd,
  Md,
  Nd,
  Pd,
  Fd,
  Id,
  Ld,
  Rd,
  zd,
  Bd,
  Vd,
  Hd,
  Ud,
  Wd,
  Gd,
  Kd,
  qd,
  Jd,
  Yd,
  Xd = t(() => {
    ((Ad = `sourcefile`),
      (jd = {
        defaultMessage: `Terms and conditions`,
        description: `Link or heading for the merchant's checkout terms in Wallet purchase approval.`,
      }),
      (Md = {
        defaultMessage: `+ {count} more`,
        description: `Expands the remaining purchase line items in an inline Wallet approval.`,
        example: `+ 2 more`,
      }),
      (Nd = {
        defaultMessage: `Show all items`,
        description: `Accessible label for expanding the complete purchase item list.`,
      }),
      (Pd = {
        defaultMessage: `Hide items`,
        description: `Collapses the purchase item list back to its summary.`,
      }),
      (Fd = {
        defaultMessage: `Shipping`,
        description: `Heading above the delivery address when no shipping method is supplied.`,
      }),
      (Id = {
        defaultMessage: `Paying {name}`,
        description: `Merchant receiving the purchase.`,
        example: `Paying eBay Inc.`,
      }),
      (Ld = {
        defaultMessage: `Sold by {name}`,
        description: `Seller fulfilling the purchase.`,
        example: `Sold by James MacDonald`,
      }),
      (Rd = {
        defaultMessage: `Wallet`,
        description: `Generic payment method label when masked digits are unavailable.`,
      }),
      (zd = {
        defaultMessage: `Wallet, card ending in {lastFour}`,
        description: `Accessible masked payment method label.`,
        example: `Wallet, card ending in 1002`,
      }),
      (Bd = {
        defaultMessage: `Shipping to {address}`,
        description: `Accessible shipping address summary.`,
        example: `Shipping to 1234 Main St.`,
      }),
      (Vd = {
        defaultMessage: `Recurring payment`,
        description: `Purchase is known to involve recurring billing.`,
      }),
      (Hd = {
        defaultMessage: `One-time payment`,
        description: `Purchase is known to be a one-time payment.`,
      }),
      (Ud = {
        defaultMessage: `Approve`,
        description: `Starts native purchase authorization.`,
      }),
      (Wd = {
        defaultMessage: `Cancel`,
        description: `Declines the purchase and closes the native approval surface.`,
      }),
      (Gd = {
        defaultMessage: `Verifying…`,
        description: `Native identity verification is in progress.`,
      }),
      (Kd = {
        defaultMessage: `Approving…`,
        description: `Native approval submission is in progress.`,
      }),
      (qd = {
        defaultMessage: `This purchase can’t be approved right now.`,
        description: `Approval is unavailable; the user can still cancel.`,
      }),
      (Jd = {
        defaultMessage: `This approval request couldn’t be displayed.`,
        description: `The approval payload is invalid; the user can still cancel.`,
      }),
      (Yd = {
        l10nsvc: Ad,
        terms_and_conditions: jd,
        more_items: Md,
        show_items: Nd,
        hide_items: Pd,
        shipping: Fd,
        merchant: Id,
        seller: Ld,
        wallet: Rd,
        wallet_ending_in: zd,
        shipping_address: Bd,
        recurring_payment: Vd,
        one_time_payment: Hd,
        approve: Ud,
        cancel: Wd,
        verifying: Gd,
        submitting: Kd,
        unavailable: qd,
        invalid_request: Jd,
      }));
  }),
  Zd = r({
    default: () => cf,
    l10nsvc: () => Qd,
    wallet_enrollment_add_card_action: () => ef,
    wallet_enrollment_set_up_action: () => $d,
    wallet_enrollment_title: () => nf,
    wallet_enrollment_unavailable: () => tf,
    wallet_summary_coming_soon: () => rf,
    wallet_summary_multiple_cards: () => sf,
    wallet_summary_one_card: () => of,
    wallet_summary_set_up: () => af,
  }),
  Qd,
  $d,
  ef,
  tf,
  nf,
  rf,
  af,
  of,
  sf,
  cf,
  lf = t(() => {
    ((Qd = `sourcefile`),
      ($d = {
        defaultMessage: `Set up wallet`,
        description: `Enrollment elicitation action when Wallet has no saved card.`,
      }),
      (ef = {
        defaultMessage: `Add a card`,
        description: `Enrollment elicitation action when Wallet already has a saved card.`,
      }),
      (tf = {
        defaultMessage: `Wallet unavailable`,
        description: `Disabled enrollment elicitation label when Wallet is unavailable for the account.`,
      }),
      (nf = {
        defaultMessage: `Add card`,
        description: `Native sheet title shown while the secure Wallet card enrollment form loads and remains open.`,
      }),
      (rf = {
        defaultMessage: `Coming soon`,
        description: `Customize Wallet row value before Wallet is enabled.`,
      }),
      (af = {
        defaultMessage: `Set up`,
        description: `Customize Wallet row value when Wallet needs connection or has no saved cards.`,
      }),
      (of = {
        defaultMessage: `{count%d} card`,
        description: `Complete Customize Wallet row value for exactly one saved card.`,
        example: `1 card`,
      }),
      (sf = {
        defaultMessage: `{count%d} cards`,
        description: `Complete Customize Wallet row value for multiple saved cards.`,
        example: `2 cards`,
      }),
      (cf = {
        l10nsvc: Qd,
        wallet_enrollment_set_up_action: $d,
        wallet_enrollment_add_card_action: ef,
        wallet_enrollment_unavailable: tf,
        wallet_enrollment_title: nf,
        wallet_summary_coming_soon: rf,
        wallet_summary_set_up: af,
        wallet_summary_one_card: of,
        wallet_summary_multiple_cards: sf,
      }));
  }),
  uf = r({
    custom_instructions_about_you_placeholder: () => mf,
    custom_instructions_about_you_title: () => pf,
    custom_instructions_accessibility_label: () => _f,
    custom_instructions_android_placeholder: () => gf,
    custom_instructions_character_count_accessibility_label: () => vf,
    custom_instructions_discard: () => Cf,
    custom_instructions_done_accessibility_label: () => yf,
    custom_instructions_keep_editing: () => Sf,
    custom_instructions_placeholder: () => hf,
    custom_instructions_title: () => ff,
    custom_instructions_unsaved_changes_message: () => xf,
    custom_instructions_unsaved_changes_title: () => bf,
    default: () => wf,
    l10nsvc: () => df,
  }),
  df,
  ff,
  pf,
  mf,
  hf,
  gf,
  _f,
  vf,
  yf,
  bf,
  xf,
  Sf,
  Cf,
  wf,
  Tf = t(() => {
    ((df = `sourcefile`),
      (ff = {
        defaultMessage: `Custom instructions`,
        description: `Label for the Custom Instructions settings row and editor title.`,
      }),
      (pf = {
        defaultMessage: `More about you`,
        description: `Title for additional personal details in personalization settings.`,
      }),
      (mf = {
        defaultMessage: `Interests, values, or preferences to keep in mind`,
        description: `Placeholder for additional personal details in personalization settings.`,
      }),
      (hf = {
        defaultMessage: `Share anything else you’d like ChatGPT to consider in its response.`,
        description: `Placeholder for the Custom Instructions text editor.`,
      }),
      (gf = {
        defaultMessage: `Information you’d like ChatGPT to always keep in mind`,
        description: `Placeholder for the Android Custom Instructions editor, matching the native Memory settings editor.`,
      }),
      (_f = {
        defaultMessage: `Custom instructions`,
        description: `Screen-reader label for the Custom Instructions text editor.`,
      }),
      (vf = {
        defaultMessage: `Characters remaining`,
        description: `Screen-reader label for the Custom Instructions remaining-character count.`,
      }),
      (yf = {
        defaultMessage: `Done`,
        description: `Screen-reader label for the action that saves Custom Instructions.`,
      }),
      (bf = {
        defaultMessage: `Unsaved changes`,
        description: `Title of the dialog shown when leaving a settings editor with unsaved edits.`,
      }),
      (xf = {
        defaultMessage: `You have unsaved changes. Would you like to discard them?`,
        description: `Confirmation before discarding local text edits in a settings editor.`,
      }),
      (Sf = {
        defaultMessage: `Keep editing`,
        description: `Action to keep a settings editor open without discarding edits.`,
      }),
      (Cf = {
        defaultMessage: `Discard`,
        description: `Action to discard local text edits and leave the settings editor.`,
      }),
      (wf = {
        l10nsvc: df,
        custom_instructions_title: ff,
        custom_instructions_about_you_title: pf,
        custom_instructions_about_you_placeholder: mf,
        custom_instructions_placeholder: hf,
        custom_instructions_android_placeholder: gf,
        custom_instructions_accessibility_label: _f,
        custom_instructions_character_count_accessibility_label: vf,
        custom_instructions_done_accessibility_label: yf,
        custom_instructions_unsaved_changes_title: bf,
        custom_instructions_unsaved_changes_message: xf,
        custom_instructions_keep_editing: Sf,
        custom_instructions_discard: Cf,
      }));
  }),
  Ef = r({
    default: () => kf,
    l10nsvc: () => Df,
    streaming_working_label: () => Of,
  }),
  Df,
  Of,
  kf,
  Af = t(() => {
    ((Df = `sourcefile`),
      (Of = {
        defaultMessage: `Working`,
        description: `Short animated status beneath an interactive ChatGPT response while its body or module code is still being generated. Working means the assistant is preparing more of the response, not employment.`,
      }),
      (kf = { l10nsvc: Df, streaming_working_label: Of }));
  }),
  jf = r({
    default: () => Vf,
    image_attribution_label: () => zf,
    image_attribution_source: () => Bf,
    l10nsvc: () => Mf,
    speech_synthesizer_error: () => Lf,
    speech_synthesizer_loading: () => Rf,
    speech_synthesizer_play: () => Pf,
    speech_synthesizer_stop: () => Ff,
    speech_synthesizer_unavailable: () => If,
    svg_illustration: () => Nf,
  }),
  Mf,
  Nf,
  Pf,
  Ff,
  If,
  Lf,
  Rf,
  zf,
  Bf,
  Vf,
  Hf = t(() => {
    ((Mf = `sourcefile`),
      (Nf = {
        defaultMessage: `Illustration`,
        description: `Screen reader label for an illustration with no authored accessible name, title, or description.`,
      }),
      (Pf = {
        defaultMessage: `Play`,
        description: `Button to hear supplied text, including text hidden for a listening exercise; also retries after an error.`,
      }),
      (Ff = {
        defaultMessage: `Stop`,
        description: `Button to stop speech playback or cancel pending synthesis. Playback cannot be paused or resumed.`,
      }),
      (If = {
        defaultMessage: `Audio unavailable`,
        description: `Status when the current host cannot provide speech audio. Describes support or readiness, not authentication.`,
      }),
      (Lf = {
        defaultMessage: `Couldn't play audio. Try again.`,
        description: `Neutral retryable speech playback error without technical detail or source text.`,
      }),
      (Rf = {
        defaultMessage: `Loading audio…`,
        description: `Polite live status while audio is loading. Stop remains available to cancel.`,
      }),
      (zf = {
        defaultMessage: `Image source: {publisher}`,
        description: `Accessible label for the button opening image source details.`,
      }),
      (Bf = {
        defaultMessage: `Image source`,
        description: `Title of the image attribution source sheet.`,
      }),
      (Vf = {
        l10nsvc: Mf,
        svg_illustration: Nf,
        speech_synthesizer_play: Pf,
        speech_synthesizer_stop: Ff,
        speech_synthesizer_unavailable: If,
        speech_synthesizer_error: Lf,
        speech_synthesizer_loading: Rf,
        image_attribution_label: zf,
        image_attribution_source: Bf,
      }));
  }),
  Uf = r({
    backgroundVisibility: () => 2,
    default: () => Kf,
    schemaVersion: () => 1,
    titleDisplayMode: () => 1,
    titleKey: () => Wf,
    trailingActions: () => Gf,
  }),
  Wf,
  Gf,
  Kf,
  qf = t(() => {
    ((Wf = `memory_settings_title`),
      (Gf = [
        {
          id: `save-custom-instructions`,
          titleKey: `memory_settings_save`,
          style: 2,
          disabled: !0,
        },
      ]),
      (Kf = {
        schemaVersion: 1,
        titleKey: Wf,
        titleDisplayMode: 1,
        backgroundVisibility: 2,
        trailingActions: Gf,
      }));
  }),
  Jf = r({
    default: () => Mp,
    l10nsvc: () => Yf,
    memory_settings_cancel: () => jp,
    memory_settings_discard_changes: () => sp,
    memory_settings_enable_memory: () => cp,
    memory_settings_error_message: () => kp,
    memory_settings_error_title: () => Op,
    memory_settings_improved_memory_eu_footer: () => fp,
    memory_settings_improved_memory_footer: () => dp,
    memory_settings_keep_editing: () => op,
    memory_settings_learn_more: () => hp,
    memory_settings_legacy_memory_footer: () => pp,
    memory_settings_load_error_message: () => Xf,
    memory_settings_memory_in_search_footer: () => vp,
    memory_settings_memory_summary: () => gp,
    memory_settings_nickname_placeholder: () => tp,
    memory_settings_nickname_title: () => ep,
    memory_settings_occupation_placeholder: () => rp,
    memory_settings_occupation_title: () => np,
    memory_settings_ok: () => Zf,
    memory_settings_reference_chat_history: () => up,
    memory_settings_reference_chat_history_footer: () => mp,
    memory_settings_reference_saved_memories: () => lp,
    memory_settings_retry: () => Ap,
    memory_settings_save: () => $f,
    memory_settings_saved_memories: () => _p,
    memory_settings_storage_almost_full: () => wp,
    memory_settings_storage_almost_full_ios: () => Ep,
    memory_settings_storage_full: () => Dp,
    memory_settings_storage_full_ios: () => Tp,
    memory_settings_storage_usage: () => Cp,
    memory_settings_summary_footer: () => yp,
    memory_settings_summary_footer_without_custom_instructions: () => xp,
    memory_settings_summary_footer_without_links: () => Sp,
    memory_settings_summary_footer_without_saved_memories: () => bp,
    memory_settings_title: () => Qf,
    memory_settings_unsaved_changes: () => ip,
    memory_settings_unsaved_changes_message: () => ap,
  }),
  Yf,
  Xf,
  Zf,
  Qf,
  $f,
  ep,
  tp,
  np,
  rp,
  ip,
  ap,
  op,
  sp,
  cp,
  lp,
  up,
  dp,
  fp,
  pp,
  mp,
  hp,
  gp,
  _p,
  vp,
  yp,
  bp,
  xp,
  Sp,
  Cp,
  wp,
  Tp,
  Ep,
  Dp,
  Op,
  kp,
  Ap,
  jp,
  Mp,
  Np = t(() => {
    ((Yf = `sourcefile`),
      (Xf = {
        defaultMessage: `Error loading customizations. Please try again later.`,
        description: `Error message shown when loading Memory Settings customizations fails.`,
      }),
      (Zf = {
        defaultMessage: `OK`,
        description: `Action that acknowledges a Memory Settings customization load error.`,
      }),
      (Qf = {
        defaultMessage: `Memory`,
        description: `Navigation title for the Memory Settings page.`,
      }),
      ($f = {
        defaultMessage: `Save`,
        description: `Navigation action that saves changes made in Memory Settings.`,
      }),
      (ep = {
        defaultMessage: `Your nickname`,
        description: `Title for the user's preferred name in Memory Settings.`,
      }),
      (tp = {
        defaultMessage: `Name`,
        description: `Placeholder for the user's preferred name in Memory Settings.`,
      }),
      (np = {
        defaultMessage: `Your occupation`,
        description: `Title for the user's occupation in Memory Settings.`,
      }),
      (rp = {
        defaultMessage: `Engineer, student, etc.`,
        description: `Placeholder for the user's occupation in Memory Settings.`,
      }),
      (ip = {
        defaultMessage: `Unsaved changes`,
        description: `Title of the confirmation shown before discarding Memory Settings changes.`,
      }),
      (ap = {
        defaultMessage: `Are you sure you want to discard your changes?
Any changes you made will be lost.`,
        description: `Confirmation message shown before discarding Memory Settings changes.`,
      }),
      (op = {
        defaultMessage: `Keep editing`,
        description: `Action that keeps unsaved Memory Settings changes.`,
      }),
      (sp = {
        defaultMessage: `Discard changes`,
        description: `Action that discards unsaved Memory Settings changes.`,
      }),
      (cp = {
        defaultMessage: `Enable memory`,
        description: `Label for the unified Memory setting toggle.`,
      }),
      (lp = {
        defaultMessage: `Reference saved memories`,
        description: `Label for the legacy saved-memory setting toggle.`,
      }),
      (up = {
        defaultMessage: `Reference chat history`,
        description: `Label for the setting that lets ChatGPT reference recent conversations.`,
      }),
      (dp = {
        defaultMessage: `Let ChatGPT personalize your experience based on your chats, files, and connected apps.`,
        description: `Footer explaining the unified Memory setting before the Learn more link.`,
      }),
      (fp = {
        defaultMessage: `Let ChatGPT personalize your experience based on your chats, files, and connected apps. Memory may include sensitive info you provide.`,
        description: `Footer explaining the unified Memory setting to users in the European Union before the Learn more link.`,
      }),
      (pp = {
        defaultMessage: `Lets ChatGPT save and use memories when responding.`,
        description: `Footer explaining the legacy saved-memory setting.`,
      }),
      (mp = {
        defaultMessage: `Lets ChatGPT reference recent conversations when responding.`,
        description: `Footer explaining how recent conversations are referenced.`,
      }),
      (hp = {
        defaultMessage: `Learn more`,
        description: `Link that opens the Memory help article.`,
      }),
      (gp = {
        defaultMessage: `Memory summary`,
        description: `Settings row that opens the Memory Summary.`,
      }),
      (_p = {
        defaultMessage: `Saved memories`,
        description: `Settings row or footer link that opens the existing saved memories management screen.`,
      }),
      (vp = {
        defaultMessage: `ChatGPT may use Memory to personalize queries to search providers, such as Bing.`,
        description: `Footer explaining how saved memories can personalize search provider queries before the Learn more link.`,
      }),
      (yp = {
        defaultMessage: `View an overview of what ChatGPT has learned about you. Use [custom instructions](custom-instructions) for information you’d like it to always keep in mind. You can still manage your old [saved memories](saved-memories).`,
        description: `Complete Memory summary footer when Custom instructions and Saved memories are both available. Preserve the markdown-style link destinations.`,
      }),
      (bp = {
        defaultMessage: `View an overview of what ChatGPT has learned about you. Use [custom instructions](custom-instructions) for information you’d like it to always keep in mind.`,
        description: `Complete Memory summary footer when only Custom instructions is available. Preserve the markdown-style link destination.`,
      }),
      (xp = {
        defaultMessage: `View an overview of what ChatGPT has learned about you. You can still manage your old [saved memories](saved-memories).`,
        description: `Complete Memory summary footer when only Saved memories is available. Preserve the markdown-style link destination.`,
      }),
      (Sp = {
        defaultMessage: `View an overview of what ChatGPT has learned about you.`,
        description: `Complete Memory summary footer when neither Custom instructions nor Saved memories is available.`,
      }),
      (Cp = {
        defaultMessage: `{percentage%d}% full`,
        description: `Percentage of saved-memory storage capacity that is currently used.`,
      }),
      (wp = {
        defaultMessage: `Memory is almost full. Delete existing memories to free up space.`,
        description: `Warning shown when saved memory storage is almost full.`,
      }),
      (Tp = {
        defaultMessage: `New memories can’t be saved, so responses may feel less personalized. Upgrade to expand memory, or delete existing memories.`,
        description: `Full memory storage explanation in the iOS Memory settings progress warning.`,
      }),
      (Ep = {
        defaultMessage: `Once memory is full, responses may feel less personalized. Upgrade to expand memory, or delete existing memories.`,
        description: `Almost-full memory storage explanation in the iOS Memory settings progress warning.`,
      }),
      (Dp = {
        defaultMessage: `Memory is full. New memories can’t be saved. Delete existing memories to free up space.`,
        description: `Warning shown when saved memory storage is full.`,
      }),
      (Op = {
        defaultMessage: `Error`,
        description: `Title of an alert shown when a Memory Settings request fails.`,
      }),
      (kp = {
        defaultMessage: `Could not update the memory setting. Please try again later.`,
        description: `Message shown when a Memory Settings request fails.`,
      }),
      (Ap = {
        defaultMessage: `Retry`,
        description: `Action that retries a failed Memory Settings request.`,
      }),
      (jp = {
        defaultMessage: `Cancel`,
        description: `Action that dismisses the Memory Settings error alert.`,
      }),
      (Mp = {
        l10nsvc: Yf,
        memory_settings_load_error_message: Xf,
        memory_settings_ok: Zf,
        memory_settings_title: Qf,
        memory_settings_save: $f,
        memory_settings_nickname_title: ep,
        memory_settings_nickname_placeholder: tp,
        memory_settings_occupation_title: np,
        memory_settings_occupation_placeholder: rp,
        memory_settings_unsaved_changes: ip,
        memory_settings_unsaved_changes_message: ap,
        memory_settings_keep_editing: op,
        memory_settings_discard_changes: sp,
        memory_settings_enable_memory: cp,
        memory_settings_reference_saved_memories: lp,
        memory_settings_reference_chat_history: up,
        memory_settings_improved_memory_footer: dp,
        memory_settings_improved_memory_eu_footer: fp,
        memory_settings_legacy_memory_footer: pp,
        memory_settings_reference_chat_history_footer: mp,
        memory_settings_learn_more: hp,
        memory_settings_memory_summary: gp,
        memory_settings_saved_memories: _p,
        memory_settings_memory_in_search_footer: vp,
        memory_settings_summary_footer: yp,
        memory_settings_summary_footer_without_saved_memories: bp,
        memory_settings_summary_footer_without_custom_instructions: xp,
        memory_settings_summary_footer_without_links: Sp,
        memory_settings_storage_usage: Cp,
        memory_settings_storage_almost_full: wp,
        memory_settings_storage_full_ios: Tp,
        memory_settings_storage_almost_full_ios: Ep,
        memory_settings_storage_full: Dp,
        memory_settings_error_title: Op,
        memory_settings_error_message: kp,
        memory_settings_retry: Ap,
        memory_settings_cancel: jp,
      }));
  }),
  Pp = r({
    default: () => zp,
    l10nsvc: () => Fp,
    navigation_back: () => Ip,
    navigation_saved: () => Rp,
    navigation_saving: () => Lp,
  }),
  Fp,
  Ip,
  Lp,
  Rp,
  zp,
  Bp = t(() => {
    ((Fp = `sourcefile`),
      (Ip = {
        defaultMessage: `Back`,
        description: `Navigation action that returns to the previous page.`,
      }),
      (Lp = {
        defaultMessage: `Saving`,
        description: `Accessibility label for a navigation Save action while changes are being saved.`,
      }),
      (Rp = {
        defaultMessage: `Saved`,
        description: `Accessibility label for a navigation Save action after changes were saved successfully.`,
      }),
      (zp = {
        l10nsvc: Fp,
        navigation_back: Ip,
        navigation_saving: Lp,
        navigation_saved: Rp,
      }));
  }),
  Vp = r({
    default: () => Om,
    l10nsvc: () => Hp,
    personalization_settings_add_photo: () => Kp,
    personalization_settings_advanced: () => sm,
    personalization_settings_both_photos: () => Yp,
    personalization_settings_cancel: () => mm,
    personalization_settings_characteristics: () => nm,
    personalization_settings_custom_instructions_placeholder: () => em,
    personalization_settings_customization_description: () => Qp,
    personalization_settings_default_pet: () => Tm,
    personalization_settings_discard_changes: () => Sm,
    personalization_settings_enable_customization: () => Zp,
    personalization_settings_error: () => dm,
    personalization_settings_face_photo: () => qp,
    personalization_settings_fast_answers: () => rm,
    personalization_settings_fast_answers_description: () => im,
    personalization_settings_full_body_photo: () => Jp,
    personalization_settings_image_generation: () => um,
    personalization_settings_keep_editing: () => xm,
    personalization_settings_learn_more: () => $p,
    personalization_settings_library_search: () => cm,
    personalization_settings_library_search_description: () => lm,
    personalization_settings_load_error_message: () => gm,
    personalization_settings_load_failed: () => hm,
    personalization_settings_ok: () => _m,
    personalization_settings_personality: () => tm,
    personalization_settings_pet_description: () => wm,
    personalization_settings_pet_section_title: () => Cm,
    personalization_settings_pet_unavailable: () => Em,
    personalization_settings_reference_photos: () => Wp,
    personalization_settings_reference_photos_description: () => Gp,
    personalization_settings_retry: () => pm,
    personalization_settings_save: () => Xp,
    personalization_settings_select_pet: () => Dm,
    personalization_settings_suggested_prompts: () => am,
    personalization_settings_suggested_prompts_description: () => om,
    personalization_settings_title: () => Up,
    personalization_settings_unsaved_changes: () => vm,
    personalization_settings_unsaved_changes_message: () => ym,
    personalization_settings_unsaved_changes_message_android: () => bm,
    personalization_settings_update_failed: () => fm,
  }),
  Hp,
  Up,
  Wp,
  Gp,
  Kp,
  qp,
  Jp,
  Yp,
  Xp,
  Zp,
  Qp,
  $p,
  em,
  tm,
  nm,
  rm,
  im,
  am,
  om,
  sm,
  cm,
  lm,
  um,
  dm,
  fm,
  pm,
  mm,
  hm,
  gm,
  _m,
  vm,
  ym,
  bm,
  xm,
  Sm,
  Cm,
  wm,
  Tm,
  Em,
  Dm,
  Om,
  km = t(() => {
    ((Hp = `sourcefile`),
      (Up = {
        defaultMessage: `Personalization`,
        description: `Navigation title for Personalization settings.`,
      }),
      (Wp = {
        defaultMessage: `Reference photos`,
        description: `Opens account-owned reference photos for image generation.`,
      }),
      (Gp = {
        defaultMessage: `Manage the photos ChatGPT uses to create images of you.`,
        description: `Explains the Reference photos personalization section.`,
      }),
      (Kp = {
        defaultMessage: `Add`,
        description: `Trailing label and accessibility value when no reference photos are saved.`,
      }),
      (qp = {
        defaultMessage: `Face photo`,
        description: `Accessibility value when only a face reference photo is saved.`,
      }),
      (Jp = {
        defaultMessage: `Full-length photo`,
        description: `Accessibility value when only a full-length reference photo is saved.`,
      }),
      (Yp = {
        defaultMessage: `Face photo and Full-length photo`,
        description: `Accessibility value when both reference photos are saved.`,
      }),
      (Xp = {
        defaultMessage: `Save`,
        description: `Navigation action that saves staged personalization changes.`,
      }),
      (Zp = {
        defaultMessage: `Enable customization`,
        description: `Toggle that enables or disables account personalization.`,
      }),
      (Qp = {
        defaultMessage: `Customize how ChatGPT responds to you.`,
        description: `Footer explaining the Enable customization toggle, followed by a Learn more link.`,
      }),
      ($p = {
        defaultMessage: `Learn more`,
        description: `Link to the Custom Instructions help article in the customization toggle footer.`,
      }),
      (em = {
        defaultMessage: `Share anything else you’d like ChatGPT to consider in its response.`,
        description: `Placeholder for the empty inline Custom instructions preview on iOS, matching the native field.`,
      }),
      (tm = {
        defaultMessage: `Base style and tone`,
        description: `Settings row that selects ChatGPT's personality.`,
      }),
      (nm = {
        defaultMessage: `Characteristics`,
        description: `Section containing additional personality characteristics.`,
      }),
      (rm = {
        defaultMessage: `Fast answers`,
        description: `Toggle allowing ChatGPT to provide fast answers.`,
      }),
      (im = {
        defaultMessage: `ChatGPT can sometimes use its general knowledge to give fast, in-depth answers. These aren't personalized and don't use your memory.`,
        description: `Explains the Fast answers personalization setting.`,
      }),
      (am = {
        defaultMessage: `Suggested prompts`,
        description: `Toggle controlling suggested conversation prompts.`,
      }),
      (om = {
        defaultMessage: `ChatGPT can generate suggestions based on searching connected plugins`,
        description: `Explains the suggested prompts personalization setting.`,
      }),
      (sm = {
        defaultMessage: `Advanced`,
        description: `Expandable section containing advanced personalization settings.`,
      }),
      (cm = {
        defaultMessage: `Library search`,
        description: `Toggle controlling whether ChatGPT automatically searches the user's library.`,
      }),
      (lm = {
        defaultMessage: `Allow ChatGPT to automatically search Library files for answers.`,
        description: `Explains the Library search personalization setting.`,
      }),
      (um = {
        defaultMessage: `Image generation`,
        description: `Toggle controlling whether image generation is available during the holdout.`,
      }),
      (dm = {
        defaultMessage: `Error`,
        description: `Alert title for a failed personalization update.`,
      }),
      (fm = {
        defaultMessage: `Could not update your settings. Please try again.`,
        description: `Alert message shown when a personalization update fails.`,
      }),
      (pm = {
        defaultMessage: `Retry`,
        description: `Retries a failed personalization update.`,
      }),
      (mm = {
        defaultMessage: `Cancel`,
        description: `Dismisses a personalization error alert.`,
      }),
      (hm = {
        defaultMessage: `Could not load your customizations. Please try again.`,
        description: `Error shown when loading Personalization customizations fails; Retry loads them again.`,
      }),
      (gm = {
        defaultMessage: `Error loading customizations. Please try again later.`,
        description: `Error shown when loading iOS Personalization customizations fails; OK returns to Settings.`,
      }),
      (_m = {
        defaultMessage: `OK`,
        description: `Dismisses the iOS Personalization load error and returns to Settings.`,
      }),
      (vm = {
        defaultMessage: `Unsaved changes`,
        description: `Title shown before discarding staged personalization changes.`,
      }),
      (ym = {
        defaultMessage: `Are you sure you want to discard your changes?
Any changes you made will be lost.`,
        description: `Confirmation shown before leaving unsaved Personalization settings.`,
      }),
      (bm = {
        defaultMessage: `Are you sure you want to discard your changes? Any changes you made will be lost.`,
        description: `Single-paragraph confirmation before leaving unsaved Personalization settings on Android. Allow natural text wrapping.`,
      }),
      (xm = {
        defaultMessage: `Keep editing`,
        description: `Keeps staged personalization changes.`,
      }),
      (Sm = {
        defaultMessage: `Discard changes`,
        description: `Discards staged personalization changes.`,
      }),
      (Cm = {
        defaultMessage: `Pet`,
        description: `Title for the Work-mode companion section in Personalization settings.`,
      }),
      (wm = {
        defaultMessage: `Choose your animated companion for Work mode.`,
        description: `Fallback description for the Work-mode companion row in Personalization settings.`,
      }),
      (Tm = {
        defaultMessage: `Default`,
        description: `Name shown when no Work-mode pet is selected.`,
      }),
      (Em = {
        defaultMessage: `Pet details are unavailable.`,
        description: `Description when a selected pet is absent from the native catalog.`,
      }),
      (Dm = {
        defaultMessage: `Select pet`,
        description: `Action shown when opening the Work-mode companion picker from Personalization settings.`,
      }),
      (Om = {
        l10nsvc: Hp,
        personalization_settings_title: Up,
        personalization_settings_reference_photos: Wp,
        personalization_settings_reference_photos_description: Gp,
        personalization_settings_add_photo: Kp,
        personalization_settings_face_photo: qp,
        personalization_settings_full_body_photo: Jp,
        personalization_settings_both_photos: Yp,
        personalization_settings_save: Xp,
        personalization_settings_enable_customization: Zp,
        personalization_settings_customization_description: Qp,
        personalization_settings_learn_more: $p,
        personalization_settings_custom_instructions_placeholder: em,
        personalization_settings_personality: tm,
        personalization_settings_characteristics: nm,
        personalization_settings_fast_answers: rm,
        personalization_settings_fast_answers_description: im,
        personalization_settings_suggested_prompts: am,
        personalization_settings_suggested_prompts_description: om,
        personalization_settings_advanced: sm,
        personalization_settings_library_search: cm,
        personalization_settings_library_search_description: lm,
        personalization_settings_image_generation: um,
        personalization_settings_error: dm,
        personalization_settings_update_failed: fm,
        personalization_settings_retry: pm,
        personalization_settings_cancel: mm,
        personalization_settings_load_failed: hm,
        personalization_settings_load_error_message: gm,
        personalization_settings_ok: _m,
        personalization_settings_unsaved_changes: vm,
        personalization_settings_unsaved_changes_message: ym,
        personalization_settings_unsaved_changes_message_android: bm,
        personalization_settings_keep_editing: xm,
        personalization_settings_discard_changes: Sm,
        personalization_settings_pet_section_title: Cm,
        personalization_settings_pet_description: wm,
        personalization_settings_default_pet: Tm,
        personalization_settings_pet_unavailable: Em,
        personalization_settings_select_pet: Dm,
      }));
  }),
  Am = i(() => {
    var t = (globalThis.__valdiModuleEntryRegistry =
      globalThis.__valdiModuleEntryRegistry || {});
    ((t.chatgpt_explore_feed = t.chatgpt_explore_feed || {}),
      (t.chatgpt_explore_feed[`strings/strings-en.json`] = function () {
        return (Tt(), e(We).default);
      }),
      (t.chatgpt_family = t.chatgpt_family || {}),
      (t.chatgpt_family[`strings/strings-en.json`] = function () {
        return (Qn(), e(Et).default);
      }),
      (t.chatgpt_finance = t.chatgpt_finance || {}),
      (t.chatgpt_finance[`strings/strings-en.json`] = function () {
        return (wr(), e($n).default);
      }),
      (t.chatgpt_finance_accounts = t.chatgpt_finance_accounts || {}),
      (t.chatgpt_finance_accounts[`strings/strings-en.json`] = function () {
        return (na(), e(Tr).default);
      }),
      (t.chatgpt_finance_connections = t.chatgpt_finance_connections || {}),
      (t.chatgpt_finance_connections[`strings/strings-en.json`] = function () {
        return (Wo(), e(ra).default);
      }),
      (t.chatgpt_finance_transactions = t.chatgpt_finance_transactions || {}),
      (t.chatgpt_finance_transactions[`strings/strings-en.json`] = function () {
        return ($s(), e(Go).default);
      }),
      (t.chatgpt_maps = t.chatgpt_maps || {}),
      (t.chatgpt_maps[`strings/strings-en.json`] = function () {
        return (Tc(), e(ec).default);
      }),
      (t.chatgpt_subscription_pricing = t.chatgpt_subscription_pricing || {}),
      (t.chatgpt_subscription_pricing[`strings/strings-en.json`] = function () {
        return (Gu(), e(Ec).default);
      }),
      (t.chatgpt_wallet = t.chatgpt_wallet || {}),
      (t.chatgpt_wallet[`strings/strings-en.json`] = function () {
        return (Od(), e(Ku).default);
      }),
      (t.chatgpt_wallet_approval = t.chatgpt_wallet_approval || {}),
      (t.chatgpt_wallet_approval[`strings/strings-en.json`] = function () {
        return (Xd(), e(kd).default);
      }),
      (t.chatgpt_wallet_core = t.chatgpt_wallet_core || {}),
      (t.chatgpt_wallet_core[`strings/strings-en.json`] = function () {
        return (lf(), e(Zd).default);
      }),
      (t.custom_instructions_ui = t.custom_instructions_ui || {}),
      (t.custom_instructions_ui[`strings/strings-en.json`] = function () {
        return (Tf(), e(uf).default);
      }),
      (t.dil_core = t.dil_core || {}),
      (t.dil_core[`strings/strings-en.json`] = function () {
        return (Af(), e(Ef).default);
      }),
      (t.dil_widgets = t.dil_widgets || {}),
      (t.dil_widgets[`strings/strings-en.json`] = function () {
        return (Hf(), e(jf).default);
      }),
      (t.memory_settings_ui = t.memory_settings_ui || {}),
      (t.memory_settings_ui[`src/MemorySettingsScreen.navigation.json`] =
        function () {
          return (qf(), e(Uf).default);
        }),
      (t.memory_settings_ui = t.memory_settings_ui || {}),
      (t.memory_settings_ui[`strings/strings-en.json`] = function () {
        return (Np(), e(Jf).default);
      }),
      (t.oai_ui = t.oai_ui || {}),
      (t.oai_ui[`strings/strings-en.json`] = function () {
        return (Bp(), e(Pp).default);
      }),
      (t.personalization_settings_ui = t.personalization_settings_ui || {}),
      (t.personalization_settings_ui[`strings/strings-en.json`] = function () {
        return (km(), e(Vp).default);
      }));
  }),
  jm = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.create = e.ModuleLoader = void 0));
    var t = typeof window < `u` && window.document !== void 0;
    function n(e) {
      let n = [];
      for (let r of e)
        if (r === `..`) n.length ? n.pop() : n.push(r);
        else if (r === `.` && !t) continue;
        else n.push(r);
      return n;
    }
    function r(e) {
      if (
        (e.length === 1 && e.unshift(`valdi_core`, `src`),
        e.length > 0 && e[0].startsWith(`@`))
      ) {
        let t = e.shift();
        e[0] += t;
      }
      let t = e.join(`/`);
      return (e.pop(), { directoryPaths: e, absolutePath: t });
    }
    function i(e) {
      return r(n(e.split(`/`)));
    }
    function a(e, t) {
      let i = e.split(`/`);
      if (i[0] === `.` || i[0] === `..`) {
        let e = t.directoryPaths.slice();
        return (e.push(...i), r(n(e)));
      }
      return r(n(i));
    }
    function o(e) {
      for (let t in e.dependents) return !0;
      return !1;
    }
    function s(e) {
      throw new e.constructor(e.message);
    }
    var c = class extends Error {},
      l = class {
        constructor(e, t, n, r, a) {
          ((this.modules = {}),
            (this.moduleCount = 0),
            (this.moduleFactory = {}),
            (this.hotReloadCallbacks = {}),
            (this.moduleRegisteredCallbacks = {}),
            (this.preloadedValdiModules = {}),
            (this.getOrCreateSourceMap = (e, t) => {
              let n = i(e),
                r = this.modules[n.absolutePath];
              if (
                (!r || !r.sourceMap) &&
                (this.doImport(n, void 0, !0, !0),
                (r = this.modules[n.absolutePath]),
                !r)
              )
                return;
              let a = r.sourceMap;
              if (a === void 0) {
                let e;
                this.sourceMapResolver &&
                  (e = this.sourceMapResolver(n.absolutePath));
                let i = t(e, r.sourceMapLineOffset);
                i ? ((r.sourceMap = i), (a = i)) : (r.sourceMap = null);
              }
              if (a) return a;
            }),
            (this.jsEvaluator = t),
            (this.sourceMapResolver = n),
            (this.valdiModulePreloader = r ?? (() => {})),
            (this.commonJsCompatible = a === !0),
            (this.package = e));
        }
        getDependencies(e) {
          let t = i(e),
            n = [],
            r = this.modules[t.absolutePath];
          if (r) for (let e in r.dependencies) n.push(e);
          return n;
        }
        getDependents(e) {
          let t = i(e),
            n = [],
            r = this.modules[t.absolutePath];
          if (r) for (let e in r.dependents) n.push(e);
          return n;
        }
        isLoaded(e) {
          let t = i(e),
            n = this.modules[t.absolutePath];
          return n ? n.status !== 0 : !1;
        }
        isEmpty() {
          return this.moduleCount === 0;
        }
        load(e, t, n) {
          let r = i(e);
          return this.doImport(r, void 0, !!t, !!n);
        }
        preload(e, t) {
          let n = i(e);
          this.doPreload(n.absolutePath, 0, t, {});
        }
        preloadBatch(e, t) {
          let n = {};
          for (let r = 0; r < e.length; r++) {
            let a = i(e[r]);
            this.doPreload(a.absolutePath, 0, t, n);
          }
        }
        doPreload(e, t, n, r) {
          if (r[e]) return;
          r[e] = !0;
          let a = this.modules[e];
          if (
            ((a ||= (this.doImport(i(e), void 0, !1, !0), this.modules[e])),
            a.lazyExports && a.lazyExports(),
            !(t >= n))
          )
            for (let e in a.dependencies) this.doPreload(e, t + 1, n, r);
        }
        hasModuleFactory(e) {
          let t = i(e);
          return this.moduleFactory[t.absolutePath] !== void 0;
        }
        registerModule(e, t) {
          let n = i(e).absolutePath;
          this.moduleFactory[n] = t;
          let r = this.moduleRegisteredCallbacks[n];
          if (r) {
            delete this.moduleRegisteredCallbacks[n];
            for (let e of r) e();
          }
        }
        unregisterModule(e) {
          let t = i(e).absolutePath;
          this.moduleFactory[t] && delete this.moduleFactory[t];
        }
        onModuleRegistered(e, t) {
          let n = i(e);
          if (this.moduleFactory[n.absolutePath]) t();
          else {
            let e = this.moduleRegisteredCallbacks[n.absolutePath];
            (e ||
              ((e = []), (this.moduleRegisteredCallbacks[n.absolutePath] = e)),
              e.push(t));
          }
        }
        unloadAllUnused(e) {
          let t = {},
            n = {};
          for (let t of e) {
            let e = i(t).absolutePath;
            n[e] = !0;
          }
          for (; this.unloadNextModule(n, t); );
          let r = [];
          for (let e in t) r.push(e);
          return (this.invokeHotReloadCallbacks(t), r);
        }
        registerModuleDisposable(e, t) {
          let n = this.modules[e];
          if (!n) return;
          let r = n.disposables;
          (r || ((r = []), (n.disposables = r)), r.push(t));
        }
        unloadNextModule(e, t) {
          for (let n in this.modules) {
            if (e[n]) continue;
            let r = this.modules[n];
            if (r && !o(r)) return (this.doUnload(n, t), !0);
          }
          return !1;
        }
        unload(e, t, n) {
          let r = {};
          for (let a of e) {
            let e = i(a);
            if (
              (this.doUnload(e.absolutePath, r), t && !this.commonJsCompatible)
            ) {
              this.moduleDenylistedForLazyLoading ||= {};
              let t = !n;
              this.moduleDenylistedForLazyLoading[e.absolutePath] = t;
            }
          }
          let a = [];
          for (let e in r) a.push(e);
          return (t && this.invokeHotReloadCallbacks(r), a);
        }
        invokeHotReloadCallbacks(e) {
          for (let t in e) {
            let e = this.hotReloadCallbacks[t];
            if (e) for (let n of e.slice()) this.invokeModuleCleanup(t, n);
          }
        }
        invokeModuleCleanup(e, t) {
          try {
            t();
          } catch (t) {
            try {
              let n =
                  t instanceof Error ? `${t.name}: ${t.message}` : String(t),
                r = globalThis.console;
              r?.error &&
                r.error(`Error while cleaning up module '${e}': ${n}`);
            } catch {}
          }
        }
        onHotReload(e, t, n) {
          let r = i(t);
          if (e.path) {
            let t = i(e.path).absolutePath;
            if (this.modules[t]?.moduleObject !== e)
              return (this.invokeModuleCleanup(r.absolutePath, n), () => {});
          }
          let a = this.hotReloadCallbacks[r.absolutePath];
          (a || ((a = []), (this.hotReloadCallbacks[r.absolutePath] = a)),
            a.push(n));
          let o = () => {
            let e = a.indexOf(n);
            e >= 0 && a.splice(e, 1);
          };
          return (
            e.path && e.path !== t
              ? this.registerModuleDisposable(e.path, o)
              : e.path === t && a.push(o),
            o
          );
        }
        resolveRequire(e) {
          let t = i(e),
            n = this.modules[t.absolutePath];
          return (
            (n ||=
              (this.doImport(t, void 0, !1, !0), this.modules[t.absolutePath])),
            this.makeRequire(n)
          );
        }
        doUnload(e, t) {
          let n = this.modules[e];
          if (!n) return;
          (delete this.modules[e], this.moduleCount--, (t[e] = !0));
          for (let t in n.dependencies) {
            let n = this.modules[t];
            n && delete n.dependents[e];
          }
          let r = n.disposables;
          if (r) for (let t of r.slice()) this.invokeModuleCleanup(e, t);
          for (let e in n.dependents) this.doUnload(e, t);
        }
        syncDependencies(e, t) {
          if (!t) return;
          let n = t.resolvedPath.absolutePath;
          ((e.dependents[n] = !0),
            (t.dependencies[e.resolvedPath.absolutePath] = !0));
        }
        doImport(e, t, n, r) {
          let i = e.absolutePath,
            a = this.modules[i];
          if (a) {
            if (
              (r || this.syncDependencies(a, t),
              a.lazyExports && a.status !== 1)
            ) {
              if (n || this.commonJsCompatible) return a.lazyExports();
              this.moduleDenylistedForLazyLoading &&
                this.moduleDenylistedForLazyLoading[i] &&
                a.lazyExports();
            }
            return a.exports;
          }
          ((a = {
            resolvedPath: e,
            error: void 0,
            exports: void 0,
            lazyExports: void 0,
            status: 0,
            dependents: {},
            dependencies: {},
            sourceMap: void 0,
          }),
            (this.modules[i] = a),
            this.moduleCount++);
          try {
            if (
              (r || this.syncDependencies(a, t),
              (a.exports = this.makeModuleExports(a)),
              a.lazyExports)
            ) {
              if (n || this.commonJsCompatible) return a.lazyExports();
              this.moduleDenylistedForLazyLoading &&
                this.moduleDenylistedForLazyLoading[i] &&
                a.lazyExports();
            }
            let o = e.directoryPaths[0];
            o &&
              !this.preloadedValdiModules[o] &&
              ((this.preloadedValdiModules[o] = !0),
              this.valdiModulePreloader(o, void 0));
          } catch (e) {
            throw ((a.error = e), e);
          }
          return a.exports;
        }
        makeModuleExports(e) {
          let t = e.resolvedPath.absolutePath,
            n = this.moduleFactory[t];
          if (n) return n();
          let r = this.makeRequire(e),
            i = {},
            a = { exports: i, path: t, sourceMapLineOffset: 0, loader: this };
          e.moduleObject = a;
          let o,
            l = !1,
            u = () => {
              if (!l) {
                (e.error && s(e.error), (e.status = 1));
                try {
                  let n = this.jsEvaluator(t, r, a, i);
                  if (n) throw new c(n);
                  e.status = 2;
                } catch (t) {
                  throw (t instanceof c || (e.error = t), (e.status = 0), t);
                } finally {
                  a.sourceMapLineOffset &&
                    (e.sourceMapLineOffset = a.sourceMapLineOffset);
                }
                ((l = !0), (o = a.exports));
              }
              return o;
            };
          return (
            (e.lazyExports = u),
            this.commonJsCompatible
              ? i
              : new Proxy(i, {
                  get(e, t) {
                    return (l || u(), o[t]);
                  },
                  set(e, t, n) {
                    return (l || u(), (o[t] = n), !0);
                  },
                })
          );
        }
        makeRequire(e) {
          return (t, n, r) => {
            let i = a(t, e.resolvedPath),
              o = this.modules[e.resolvedPath.absolutePath] === e ? e : void 0;
            return this.doImport(i, o, !!n, !!r);
          };
        }
      };
    e.ModuleLoader = l;
    function u(e, t, n, r, i) {
      return new l(e, t, n, r, i);
    }
    e.create = u;
  }),
  Mm = i((e, t) => {
    ((t.path = `valdi_core/src/Long.js`), (t.exports = n));
    function n(e, t, n) {
      ((this.low = e | 0), (this.high = t | 0), (this.unsigned = !!n));
    }
    (n.prototype.__isLong__,
      Object.defineProperty(n.prototype, "__isLong__", { value: !0 }));
    function r(e) {
      return (e && e.__isLong__) === !0;
    }
    n.isLong = r;
    var i = {},
      a = {};
    function o(e, t) {
      var n, r, o;
      return t
        ? ((e >>>= 0),
          (o = 0 <= e && e < 256) && ((r = a[e]), r)
            ? r
            : ((n = c(e, (e | 0) < 0 ? -1 : 0, !0)), o && (a[e] = n), n))
        : ((e |= 0),
          (o = -128 <= e && e < 128) && ((r = i[e]), r)
            ? r
            : ((n = c(e, e < 0 ? -1 : 0, !1)), o && (i[e] = n), n));
    }
    n.fromInt = o;
    function s(e, t) {
      if (isNaN(e)) return t ? y : v;
      if (t) {
        if (e < 0) return y;
        if (e >= h) return w;
      } else {
        if (e <= -g) return T;
        if (e + 1 >= g) return C;
      }
      return e < 0 ? s(-e, t).neg() : c(e % m | 0, (e / m) | 0, t);
    }
    n.fromNumber = s;
    function c(e, t, r) {
      return new n(e, t, r);
    }
    n.fromBits = c;
    var l = Math.pow;
    function u(e, t, n) {
      if (e.length === 0) throw Error(`empty string`);
      if (
        e === `NaN` ||
        e === `Infinity` ||
        e === `+Infinity` ||
        e === `-Infinity`
      )
        return v;
      if (
        (typeof t == `number` ? ((n = t), (t = !1)) : (t = !!t),
        (n ||= 10),
        n < 2 || 36 < n)
      )
        throw RangeError(`radix`);
      var r;
      if ((r = e.indexOf(`-`)) > 0) throw Error(`interior hyphen`);
      if (r === 0) return u(e.substring(1), t, n).neg();
      for (var i = s(l(n, 8)), a = v, o = 0; o < e.length; o += 8) {
        var c = Math.min(8, e.length - o),
          d = parseInt(e.substring(o, o + c), n);
        if (c < 8) {
          var f = s(l(n, c));
          a = a.mul(f).add(s(d));
        } else ((a = a.mul(i)), (a = a.add(s(d))));
      }
      return ((a.unsigned = t), a);
    }
    n.fromString = u;
    function d(e, t) {
      return typeof e == `number`
        ? s(e, t)
        : typeof e == `string`
          ? u(e, t)
          : c(e.low, e.high, typeof t == `boolean` ? t : e.unsigned);
    }
    n.fromValue = d;
    var f = 65536,
      p = 1 << 24,
      m = f * f,
      h = m * m,
      g = h / 2,
      _ = o(p),
      v = o(0);
    n.ZERO = v;
    var y = o(0, !0);
    n.UZERO = y;
    var b = o(1);
    n.ONE = b;
    var x = o(1, !0);
    n.UONE = x;
    var S = o(-1);
    n.NEG_ONE = S;
    var C = c(-1, 2147483647, !1);
    n.MAX_VALUE = C;
    var w = c(-1, -1, !0);
    n.MAX_UNSIGNED_VALUE = w;
    var T = c(0, -2147483648, !1);
    n.MIN_VALUE = T;
    var E = n.prototype;
    ((E.toInt = function () {
      return this.unsigned ? this.low >>> 0 : this.low;
    }),
      (E.toNumber = function () {
        return this.unsigned
          ? (this.high >>> 0) * m + (this.low >>> 0)
          : this.high * m + (this.low >>> 0);
      }),
      (E.toString = function (e) {
        if (((e ||= 10), e < 2 || 36 < e)) throw RangeError(`radix`);
        if (this.isZero()) return `0`;
        if (this.isNegative()) {
          if (this.eq(T)) {
            var t = s(e),
              n = this.div(t),
              r = n.mul(t).sub(this);
            return n.toString(e) + r.toInt().toString(e);
          }
          return `-` + this.neg().toString(e);
        }
        for (var i = s(l(e, 6), this.unsigned), a = this, o = ``; ; ) {
          var c = a.div(i),
            u = (a.sub(c.mul(i)).toInt() >>> 0).toString(e);
          if (((a = c), a.isZero())) return u + o;
          for (; u.length < 6; ) u = `0` + u;
          o = `` + u + o;
        }
      }),
      (E.getHighBits = function () {
        return this.high;
      }),
      (E.getHighBitsUnsigned = function () {
        return this.high >>> 0;
      }),
      (E.getLowBits = function () {
        return this.low;
      }),
      (E.getLowBitsUnsigned = function () {
        return this.low >>> 0;
      }),
      (E.getNumBitsAbs = function () {
        if (this.isNegative())
          return this.eq(T) ? 64 : this.neg().getNumBitsAbs();
        for (
          var e = this.high == 0 ? this.low : this.high, t = 31;
          t > 0 && !(e & (1 << t));
          t--
        );
        return this.high == 0 ? t + 1 : t + 33;
      }),
      (E.isZero = function () {
        return this.high === 0 && this.low === 0;
      }),
      (E.eqz = E.isZero),
      (E.isNegative = function () {
        return !this.unsigned && this.high < 0;
      }),
      (E.isPositive = function () {
        return this.unsigned || this.high >= 0;
      }),
      (E.isOdd = function () {
        return (this.low & 1) == 1;
      }),
      (E.isEven = function () {
        return !(this.low & 1);
      }),
      (E.equals = function (e) {
        return (
          r(e) || (e = d(e)),
          this.unsigned !== e.unsigned &&
          this.high >>> 31 == 1 &&
          e.high >>> 31 == 1
            ? !1
            : this.high === e.high && this.low === e.low
        );
      }),
      (E.eq = E.equals),
      (E.notEquals = function (e) {
        return !this.eq(e);
      }),
      (E.neq = E.notEquals),
      (E.ne = E.notEquals),
      (E.lessThan = function (e) {
        return this.comp(e) < 0;
      }),
      (E.lt = E.lessThan),
      (E.lessThanOrEqual = function (e) {
        return this.comp(e) <= 0;
      }),
      (E.lte = E.lessThanOrEqual),
      (E.le = E.lessThanOrEqual),
      (E.greaterThan = function (e) {
        return this.comp(e) > 0;
      }),
      (E.gt = E.greaterThan),
      (E.greaterThanOrEqual = function (e) {
        return this.comp(e) >= 0;
      }),
      (E.gte = E.greaterThanOrEqual),
      (E.ge = E.greaterThanOrEqual),
      (E.compare = function (e) {
        if ((r(e) || (e = d(e)), this.eq(e))) return 0;
        var t = this.isNegative(),
          n = e.isNegative();
        return t && !n
          ? -1
          : !t && n
            ? 1
            : this.unsigned
              ? e.high >>> 0 > this.high >>> 0 ||
                (e.high === this.high && e.low >>> 0 > this.low >>> 0)
                ? -1
                : 1
              : this.sub(e).isNegative()
                ? -1
                : 1;
      }),
      (E.comp = E.compare),
      (E.negate = function () {
        return !this.unsigned && this.eq(T) ? T : this.not().add(b);
      }),
      (E.neg = E.negate),
      (E.add = function (e) {
        r(e) || (e = d(e));
        var t = this.high >>> 16,
          n = this.high & 65535,
          i = this.low >>> 16,
          a = this.low & 65535,
          o = e.high >>> 16,
          s = e.high & 65535,
          l = e.low >>> 16,
          u = e.low & 65535,
          f = 0,
          p = 0,
          m = 0,
          h = 0;
        return (
          (h += a + u),
          (m += h >>> 16),
          (h &= 65535),
          (m += i + l),
          (p += m >>> 16),
          (m &= 65535),
          (p += n + s),
          (f += p >>> 16),
          (p &= 65535),
          (f += t + o),
          (f &= 65535),
          c((m << 16) | h, (f << 16) | p, this.unsigned)
        );
      }),
      (E.subtract = function (e) {
        return (r(e) || (e = d(e)), this.add(e.neg()));
      }),
      (E.sub = E.subtract),
      (E.multiply = function (e) {
        if (this.isZero() || (r(e) || (e = d(e)), e.isZero())) return v;
        if (this.eq(T)) return e.isOdd() ? T : v;
        if (e.eq(T)) return this.isOdd() ? T : v;
        if (this.isNegative())
          return e.isNegative()
            ? this.neg().mul(e.neg())
            : this.neg().mul(e).neg();
        if (e.isNegative()) return this.mul(e.neg()).neg();
        if (this.lt(_) && e.lt(_))
          return s(this.toNumber() * e.toNumber(), this.unsigned);
        var t = this.high >>> 16,
          n = this.high & 65535,
          i = this.low >>> 16,
          a = this.low & 65535,
          o = e.high >>> 16,
          l = e.high & 65535,
          u = e.low >>> 16,
          f = e.low & 65535,
          p = 0,
          m = 0,
          h = 0,
          g = 0;
        return (
          (g += a * f),
          (h += g >>> 16),
          (g &= 65535),
          (h += i * f),
          (m += h >>> 16),
          (h &= 65535),
          (h += a * u),
          (m += h >>> 16),
          (h &= 65535),
          (m += n * f),
          (p += m >>> 16),
          (m &= 65535),
          (m += i * u),
          (p += m >>> 16),
          (m &= 65535),
          (m += a * l),
          (p += m >>> 16),
          (m &= 65535),
          (p += t * f + n * u + i * l + a * o),
          (p &= 65535),
          c((h << 16) | g, (p << 16) | m, this.unsigned)
        );
      }),
      (E.mul = E.multiply),
      (E.divide = function (e) {
        if ((r(e) || (e = d(e)), e.isZero())) throw Error(`division by zero`);
        if (this.isZero()) return this.unsigned ? y : v;
        var t, n, i;
        if (this.unsigned) {
          if ((e.unsigned || (e = e.toUnsigned()), e.gt(this))) return y;
          if (e.gt(this.shru(1))) return x;
          i = y;
        } else {
          if (this.eq(T))
            return e.eq(b) || e.eq(S)
              ? T
              : e.eq(T)
                ? b
                : ((t = this.shr(1).div(e).shl(1)),
                  t.eq(v)
                    ? e.isNegative()
                      ? b
                      : S
                    : ((n = this.sub(e.mul(t))), (i = t.add(n.div(e))), i));
          if (e.eq(T)) return this.unsigned ? y : v;
          if (this.isNegative())
            return e.isNegative()
              ? this.neg().div(e.neg())
              : this.neg().div(e).neg();
          if (e.isNegative()) return this.div(e.neg()).neg();
          i = v;
        }
        for (n = this; n.gte(e); ) {
          t = Math.max(1, Math.floor(n.toNumber() / e.toNumber()));
          for (
            var a = Math.ceil(Math.log(t) / Math.LN2),
              o = a <= 48 ? 1 : l(2, a - 48),
              c = s(t),
              u = c.mul(e);
            u.isNegative() || u.gt(n);

          )
            ((t -= o), (c = s(t, this.unsigned)), (u = c.mul(e)));
          (c.isZero() && (c = b), (i = i.add(c)), (n = n.sub(u)));
        }
        return i;
      }),
      (E.div = E.divide),
      (E.modulo = function (e) {
        return (r(e) || (e = d(e)), this.sub(this.div(e).mul(e)));
      }),
      (E.mod = E.modulo),
      (E.rem = E.modulo),
      (E.not = function () {
        return c(~this.low, ~this.high, this.unsigned);
      }),
      (E.and = function (e) {
        return (
          r(e) || (e = d(e)),
          c(this.low & e.low, this.high & e.high, this.unsigned)
        );
      }),
      (E.or = function (e) {
        return (
          r(e) || (e = d(e)),
          c(this.low | e.low, this.high | e.high, this.unsigned)
        );
      }),
      (E.xor = function (e) {
        return (
          r(e) || (e = d(e)),
          c(this.low ^ e.low, this.high ^ e.high, this.unsigned)
        );
      }),
      (E.shiftLeft = function (e) {
        return (
          r(e) && (e = e.toInt()),
          (e &= 63) == 0
            ? this
            : e < 32
              ? c(
                  this.low << e,
                  (this.high << e) | (this.low >>> (32 - e)),
                  this.unsigned,
                )
              : c(0, this.low << (e - 32), this.unsigned)
        );
      }),
      (E.shl = E.shiftLeft),
      (E.shiftRight = function (e) {
        return (
          r(e) && (e = e.toInt()),
          (e &= 63) == 0
            ? this
            : e < 32
              ? c(
                  (this.low >>> e) | (this.high << (32 - e)),
                  this.high >> e,
                  this.unsigned,
                )
              : c(this.high >> (e - 32), this.high >= 0 ? 0 : -1, this.unsigned)
        );
      }),
      (E.shr = E.shiftRight),
      (E.shiftRightUnsigned = function (e) {
        return (
          r(e) && (e = e.toInt()),
          (e &= 63) == 0
            ? this
            : e < 32
              ? c(
                  (this.low >>> e) | (this.high << (32 - e)),
                  this.high >>> e,
                  this.unsigned,
                )
              : c(
                  e === 32 ? this.high : this.high >>> (e - 32),
                  0,
                  this.unsigned,
                )
        );
      }),
      (E.shru = E.shiftRightUnsigned),
      (E.shr_u = E.shiftRightUnsigned),
      (E.rotateLeft = function (e) {
        var t;
        return (
          r(e) && (e = e.toInt()),
          (e &= 63) == 0
            ? this
            : e === 32
              ? c(this.high, this.low, this.unsigned)
              : e < 32
                ? ((t = 32 - e),
                  c(
                    (this.low << e) | (this.high >>> t),
                    (this.high << e) | (this.low >>> t),
                    this.unsigned,
                  ))
                : ((e -= 32),
                  (t = 32 - e),
                  c(
                    (this.high << e) | (this.low >>> t),
                    (this.low << e) | (this.high >>> t),
                    this.unsigned,
                  ))
        );
      }),
      (E.rotl = E.rotateLeft),
      (E.rotateRight = function (e) {
        var t;
        return (
          r(e) && (e = e.toInt()),
          (e &= 63) == 0
            ? this
            : e === 32
              ? c(this.high, this.low, this.unsigned)
              : e < 32
                ? ((t = 32 - e),
                  c(
                    (this.high << t) | (this.low >>> e),
                    (this.low << t) | (this.high >>> e),
                    this.unsigned,
                  ))
                : ((e -= 32),
                  (t = 32 - e),
                  c(
                    (this.low << t) | (this.high >>> e),
                    (this.high << t) | (this.low >>> e),
                    this.unsigned,
                  ))
        );
      }),
      (E.rotr = E.rotateRight),
      (E.toSigned = function () {
        return this.unsigned ? c(this.low, this.high, !1) : this;
      }),
      (E.toUnsigned = function () {
        return this.unsigned ? this : c(this.low, this.high, !0);
      }),
      (E.toBytes = function (e) {
        return e ? this.toBytesLE() : this.toBytesBE();
      }),
      (E.toBytesLE = function () {
        var e = this.high,
          t = this.low;
        return [
          t & 255,
          (t >>> 8) & 255,
          (t >>> 16) & 255,
          t >>> 24,
          e & 255,
          (e >>> 8) & 255,
          (e >>> 16) & 255,
          e >>> 24,
        ];
      }),
      (E.toBytesBE = function () {
        var e = this.high,
          t = this.low;
        return [
          e >>> 24,
          (e >>> 16) & 255,
          (e >>> 8) & 255,
          e & 255,
          t >>> 24,
          (t >>> 16) & 255,
          (t >>> 8) & 255,
          t & 255,
        ];
      }),
      (n.fromBytes = function (e, t, r) {
        return r ? n.fromBytesLE(e, t) : n.fromBytesBE(e, t);
      }),
      (n.fromBytesLE = function (e, t) {
        return new n(
          e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24),
          e[4] | (e[5] << 8) | (e[6] << 16) | (e[7] << 24),
          t,
        );
      }),
      (n.fromBytesBE = function (e, t) {
        return new n(
          (e[4] << 24) | (e[5] << 16) | (e[6] << 8) | e[7],
          (e[0] << 24) | (e[1] << 16) | (e[2] << 8) | e[3],
          t,
        );
      }));
  }),
  Nm = i((e, t) => {
    ((t.path = `valdi_core/src/AbortController`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.installAbortController =
        e.toNativeAbortSignal =
        e.setNativeAbortControllerFactory =
          void 0));
    var n = $().getValdiRuntime(),
      r = globalThis,
      i,
      a = (e) => {
        n.isLoggingEnabled && console.error(e);
      };
    function o(e) {
      i = e;
    }
    e.setNativeAbortControllerFactory = o;
    var s = class extends Error {
        constructor(e, t) {
          (super(e === void 0 ? `` : e),
            (this.name = t === void 0 ? `Error` : t),
            (this.code =
              this.name === `AbortError`
                ? 20
                : this.name === `TimeoutError`
                  ? 23
                  : 0));
        }
      },
      c = class {
        constructor(e, t) {
          ((this.isTrusted = !1),
            (this.timeStamp = Date.now()),
            (this.target = null),
            (this.currentTarget = null),
            (this.eventPhase = 0),
            (this.defaultPrevented = !1),
            (this.cancelBubble = !1),
            (this.returnValue = !0),
            (this.immediateStopped = !1),
            (this.dispatching = !1),
            (this.type = String(e)),
            (this.bubbles = !!t?.bubbles),
            (this.cancelable = !!t?.cancelable),
            (this.composed = !!t?.composed));
        }
        preventDefault() {
          this.cancelable &&
            ((this.defaultPrevented = !0), (this.returnValue = !1));
        }
        stopPropagation() {
          this.cancelBubble = !0;
        }
        stopImmediatePropagation() {
          ((this.immediateStopped = !0), this.stopPropagation());
        }
        composedPath() {
          return this.currentTarget === null ? [] : [this.currentTarget];
        }
      },
      l = class {
        constructor() {
          this.listeners = [];
        }
        onListenersChanged() {}
        hasEventListener(e) {
          return this.listeners.some((t) => t.type === e);
        }
        addEventListener(e, t, n) {
          if (t === null) return;
          let r = typeof n == `boolean` ? n : !!n?.capture,
            i = typeof n == `object` ? n.signal : void 0;
          if (
            i?.aborted ||
            this.listeners.some(
              (n) => n.type === e && n.callback === t && n.capture === r,
            )
          )
            return;
          let a = {
            type: e,
            callback: t,
            capture: r,
            once: typeof n == `object` && !!n.once,
            removed: !1,
            cleanup: void 0,
          };
          (this.listeners.push(a),
            this.onListenersChanged(),
            i &&
              (a.cleanup = i.addAbortStep(() =>
                this.removeEventListener(e, t, r),
              )));
        }
        removeEventListener(e, t, n) {
          var r;
          let i = typeof n == `boolean` ? n : !!n?.capture,
            a = this.listeners.find(
              (n) => n.type === e && n.callback === t && n.capture === i,
            );
          a &&
            ((a.removed = !0),
            this.listeners.splice(this.listeners.indexOf(a), 1),
            (r = a.cleanup) == null || r.call(a),
            this.onListenersChanged());
        }
        dispatchEvent(e) {
          let t = e;
          if (t.dispatching)
            throw new DOMException(
              `Event is already being dispatched`,
              `InvalidStateError`,
            );
          ((t.dispatching = !0),
            (t.target = this),
            (t.currentTarget = t.target),
            (t.eventPhase = 2));
          try {
            for (let n of this.listeners.slice()) {
              if (t.immediateStopped) break;
              if (!(n.removed || n.type !== e.type)) {
                n.once &&
                  this.removeEventListener(n.type, n.callback, n.capture);
                try {
                  typeof n.callback == `function`
                    ? n.callback.call(this, e)
                    : n.callback.handleEvent(e);
                } catch (e) {
                  a(e);
                }
              }
            }
          } finally {
            ((t.currentTarget = null),
              (t.eventPhase = 0),
              (t.dispatching = !1),
              (t.immediateStopped = !1),
              (t.cancelBubble = !1));
          }
          return !e.defaultPrevented;
        }
      },
      u = {},
      d = new WeakMap(),
      f = new WeakMap(),
      p = 0;
    function m(e) {
      let t = e;
      if (!(e instanceof AbortSignal) || t.isAborted === void 0)
        throw TypeError(
          `Native cancellation requires a Valdi AbortSignal on a supported runtime`,
        );
      return t;
    }
    e.toNativeAbortSignal = m;
    function h(e, t) {
      d.get(e).call(e, t);
    }
    var g = r.EventTarget ?? l,
      _ = class e extends g {
        constructor(e, t) {
          if (
            (super(),
            (this.state = {
              sequence: 0,
              reason: void 0,
              dependents: new Set(),
            }),
            (this.abortSteps = new Set()),
            (this.abortHandler = null),
            (this.cleanups = []),
            e !== u)
          )
            throw TypeError(`Illegal constructor`);
          let n = this;
          if (i !== void 0) {
            let e = i((t ?? []).map((e) => e)),
              r = e.getSignal();
            (Object.setPrototypeOf(r, Object.getPrototypeOf(this)),
              (n = Object.assign(r, this)),
              f.set(n, e));
          }
          return (
            (n.sources =
              t === void 0
                ? void 0
                : new Set(t.flatMap((e) => [...(e.sources ?? [e.state])]))),
            d.set(n, n.abortInternal),
            n
          );
        }
        get aborted() {
          return (this.refreshState(), this.state.sequence !== 0);
        }
        get reason() {
          return (this.refreshState(), this.state.reason);
        }
        get onabort() {
          return this.abortHandler;
        }
        set onabort(e) {
          ((this.abortHandler = typeof e == `function` ? e : null),
            this.abortHandler && !this.abortHandlerListener
              ? ((this.abortHandlerListener = (e) =>
                  this.abortHandler?.call(this, e)),
                this.addEventListener(`abort`, this.abortHandlerListener))
              : !this.abortHandler &&
                this.abortHandlerListener &&
                (this.removeEventListener(`abort`, this.abortHandlerListener),
                (this.abortHandlerListener = void 0)));
        }
        throwIfAborted() {
          if (this.aborted) throw this.state.reason;
        }
        addAbortStep(e) {
          return (
            this.abortSteps.add(e),
            this.onListenersChanged(),
            () => {
              (this.abortSteps.delete(e), this.onListenersChanged());
            }
          );
        }
        onListenersChanged() {
          let e =
            !this.aborted &&
            (this.hasEventListener(`abort`) || this.abortSteps.size !== 0);
          for (let t of this.sources ?? [])
            e ? t.dependents.add(this) : t.dependents.delete(this);
        }
        detachSources() {
          for (let e of this.sources ?? []) e.dependents.delete(this);
          this.sources = void 0;
        }
        refreshState() {
          if (this.state.sequence !== 0) return;
          let e;
          for (let t of this.sources ?? [])
            t.sequence !== 0 &&
              (e === void 0 || t.sequence < e.sequence) &&
              (e = t);
          e !== void 0 &&
            ((this.state.sequence = e.sequence),
            (this.state.reason = e.reason),
            this.detachSources());
        }
        static abort(t) {
          let n = new e(u, void 0);
          return (h(n, t), n);
        }
        static timeout(t) {
          if (!Number.isSafeInteger(t) || t < 0)
            throw TypeError(`Timeout must be a nonnegative safe integer`);
          let n = new e(u, void 0),
            r = (e) => {
              let t = Math.min(e, 2147483647),
                i = setTimeout(() => {
                  ((n.cleanups = []),
                    e > t
                      ? r(e - t)
                      : h(
                          n,
                          new DOMException(
                            `The operation timed out`,
                            `TimeoutError`,
                          ),
                        ));
                }, t);
              n.cleanups = [() => clearTimeout(i)];
            };
          return (r(t), n);
        }
        static any(t) {
          let n = Array.from(t);
          for (let t of n)
            if (!(t instanceof e)) throw TypeError(`Expected an AbortSignal`);
          for (let t of n) if (t.aborted) return e.abort(t.reason);
          return new e(u, n);
        }
        prepareAbort(e, t, n) {
          if (this.state.sequence === 0) {
            ((this.state.sequence = t), (this.state.reason = e), n.push(this));
            for (let r of this.state.dependents) r.prepareAbort(e, t, n);
            (this.state.dependents.clear(), this.detachSources());
          }
        }
        abortInternal(e) {
          if (this.aborted) return;
          let t = [];
          this.prepareAbort(
            e === void 0
              ? new DOMException(`The operation was aborted`, `AbortError`)
              : e,
            ++p,
            t,
          );
          for (let e of t) {
            for (let t of e.cleanups.splice(0)) t();
            for (let t of e.abortSteps) t();
            e.abortSteps.clear();
          }
          for (let e of t) {
            let t = f.get(e);
            if (t !== void 0)
              try {
                t.abort(e.reason);
              } catch (e) {
                (t.abort(void 0), a(e));
              }
          }
          for (let e of t) e.dispatchEvent(new Event(`abort`));
        }
      },
      v = class {
        constructor() {
          this.abortSignal = new _(u, void 0);
        }
        get signal() {
          return this.abortSignal;
        }
        abort(e) {
          h(this.signal, e);
        }
      };
    function y(e) {
      (r.AbortController && r.AbortSignal) ||
        ((a = e),
        (r.DOMException ??= s),
        (r.Event ??= c),
        (r.EventTarget ??= l),
        (r.AbortSignal = _),
        (r.AbortController = v));
    }
    e.installAbortController = y;
  }),
  Pm = i((e, t) => {
    ((t.path = `valdi_core/src/LazyImport`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.lazyImport = void 0));
    var n = class {
      constructor(e) {
        ((this.loader = e), (this.didLoad = !1));
      }
      get get() {
        return (
          (this.didLoad ||= ((this.module = this.loader()), !0)),
          this.module
        );
      }
    };
    function r(e) {
      return new n(e);
    }
    e.lazyImport = r;
  }),
  Fm = i((e, t) => {
    ((t.path = `coreutils/src/ArrayUtils`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.remove =
        e.groupBy =
        e.exponentialSearch =
        e.binarySearchRange =
        e.binarySearch =
        e.lazyMap =
        e.arrayEquals =
          void 0));
    function n(e, t) {
      let n = e.length;
      if (n !== t.length) return !1;
      for (let r = 0; r < n; r++) if (e[r] !== t[r]) return !1;
      return !0;
    }
    e.arrayEquals = n;
    function r(e, t) {
      if (!e) return [];
      let n = e,
        r = 0;
      for (let i of e) {
        let a = t(i);
        (a !== i && (n === e && (n = e.slice(0, e.length)), (n[r] = a)), r++);
      }
      return n;
    }
    e.lazyMap = r;
    var i = { min: 0, max: 0 };
    function a(e, t, n, r) {
      let a = o(e, t, i, n, r);
      return a.min === a.max ? a.min : -1;
    }
    e.binarySearch = a;
    function o(e, t, n, r, i) {
      let a = r ?? 0,
        o = i ?? e.length - 1;
      for (; a <= o; ) {
        let n = Math.floor((a + o) / 2),
          r = t(e[n]);
        if (r === 0) return { min: n, max: n };
        r > 0 ? (o = n - 1) : (a = n + 1);
      }
      let s = Math.min(a, o),
        c = Math.max(a, o);
      return n ? ((n.min = s), (n.max = c), n) : { min: s, max: c };
    }
    e.binarySearchRange = o;
    function s(e, t, n = 0) {
      let r = e.length;
      if (r === 0) return -1;
      n = Math.max(0, Math.min(n, r - 1));
      let i = t(e[n]);
      if (i === 0) return n;
      let o, s;
      if (i < 0) {
        let i = 1;
        for (; n + i < r; ) {
          let r = t(e[n + i]);
          if (r === 0) return n + i;
          if (r > 0) break;
          i *= 2;
        }
        ((o = n + Math.floor(i / 2) + 1), (s = Math.min(n + i - 1, r - 1)));
      } else {
        let r = 1;
        for (; n - r >= 0; ) {
          let i = t(e[n - r]);
          if (i === 0) return n - r;
          if (i < 0) break;
          r *= 2;
        }
        ((o = Math.max(n - r + 1, 0)), (s = n - Math.floor(r / 2) - 1));
      }
      return o <= s ? a(e, t, o, s) : -1;
    }
    e.exponentialSearch = s;
    function c(e, t) {
      let n = {};
      for (let r of e) {
        let e = t(r),
          i = n[e];
        (i || ((i = []), (n[e] = i)), i.push(r));
      }
      return n;
    }
    e.groupBy = c;
    function l(e, t) {
      let n = e.indexOf(t);
      return n < 0 ? !1 : (e.splice(n, 1), !0);
    }
    e.remove = l;
  }),
  Im = i((e, t) => {
    ((t.path = `coreutils/src/Uint8ArrayUtils`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.stringToArray = e.arrayToString = void 0));
    function n(e) {
      return runtime.bytesToString
        ? runtime.bytesToString(e)
        : String.fromCharCode.apply(null, e);
    }
    e.arrayToString = n;
    function r(e) {
      let t = new ArrayBuffer(e.length),
        n = new Uint8Array(t);
      for (let t = 0, r = e.length; t < r; t++) n[t] = e.charCodeAt(t);
      return n;
    }
    e.stringToArray = r;
  }),
  Lm = i((e, t) => {
    ((t.path = `source_map/src/VLQ`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.encode = e.decode = void 0));
    var n = {},
      r = {};
    `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`
      .split(``)
      .forEach(function (e, t) {
        ((n[e] = t), (r[t] = e));
      });
    function i(e) {
      let t = [],
        r = 0,
        i = 0;
      for (let a = 0; a < e.length; a += 1) {
        let o = n[e[a]];
        if (o === void 0) throw Error(`Invalid character (` + e[a] + `)`);
        let s = o & 32;
        if (((o &= 31), (i += o << r), s)) r += 5;
        else {
          let e = i & 1;
          ((i >>>= 1),
            e ? t.push(i === 0 ? -2147483648 : -i) : t.push(i),
            (i = r = 0));
        }
      }
      return t;
    }
    e.decode = i;
    function a(e) {
      let t;
      if (typeof e == `number`) t = o(e);
      else {
        t = ``;
        for (let n = 0; n < e.length; n += 1) t += o(e[n]);
      }
      return t;
    }
    e.encode = a;
    function o(e) {
      let t = ``;
      e < 0 ? (e = (-e << 1) | 1) : (e <<= 1);
      do {
        let n = e & 31;
        ((e >>>= 5), e > 0 && (n |= 32), (t += r[n]));
      } while (e > 0);
      return t;
    }
  }),
  Rm = i((e, t) => {
    ((t.path = `source_map/src/SourceMap`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.LineOffsetSourceMap = e.SourceMap = void 0));
    var n = Fm(),
      r = S(),
      i = Im(),
      a = Lm();
    ((e.SourceMap = class e {
      constructor(e, t, n, r, i, a, o = 1) {
        ((this.file = e),
          (this.sourceRoot = t),
          (this.sources = n),
          (this.names = r),
          (this.lines = i),
          (this.sourcesContent = a),
          (this.lineOffset = o));
      }
      resolve(e, t, r) {
        let i = e - this.lineOffset;
        if (i >= this.lines.length || i < 0) return;
        let a = this.lines[i],
          o = -1,
          s = 0;
        if (typeof t == `number`) {
          let e = t - 1;
          ((o = (0, n.binarySearch)(a.entries, (t) =>
            t.generatedColumnNumber > e
              ? 1
              : t.generatedColumnNumber < e
                ? !t.nextGeneratedColumnNumber ||
                  t.nextGeneratedColumnNumber > e
                  ? 0
                  : -1
                : 0,
          )),
            o >= 0 && (s = e - a.entries[o].generatedColumnNumber));
        } else a.entries.length && (o = 0);
        if (o < 0) return;
        let c = a.entries[o];
        return {
          fileName: c.originalFileName,
          line: c.originalLineNumber + 1,
          column: c.originalColumnNumber + s + 1,
          name: c.originalName ?? r,
        };
      }
      static parseFromBase64(t) {
        let n = r.Base64.toByteArray(t),
          a = (0, i.arrayToString)(n);
        return e.parse(a);
      }
      static parse(t) {
        let n = JSON.parse(t);
        if (n.version !== 3) throw Error(`SourceMap version must be 3`);
        if (!n.mappings) throw Error(`Missing mappings`);
        let r = n.sources ?? [],
          i = n.names ?? [];
        r = r.map((e) => (e.charAt(0) === `/` && (e = e.substr(1)), e));
        let o = [],
          s = n.mappings.split(`;`),
          c = 0,
          l = 0,
          u = 0,
          d = 0,
          f = 0,
          p = 0;
        for (let e of s) {
          let t = e.split(`,`),
            n = [];
          for (let e of t) {
            if (!e) continue;
            let t = (0, a.decode)(e);
            if (t.length !== 1 && t.length !== 4 && t.length !== 5)
              throw Error(
                `Invalid mappings (found ${t.length} fields in ${e})`,
              );
            l += t[0];
            let o;
            if (t.length > 1) {
              if (((u += t[1]), (d += t[2]), (f += t[3]), u >= r.length))
                throw Error(`Out of bounds sources index ${u}`);
              o = r[u];
            }
            let s;
            if (t.length === 5) {
              if (((p += t[4]), p >= i.length))
                throw Error(`Out of bounds names index ${p}`);
              s = i[p];
            }
            (n.length && (n[n.length - 1].nextGeneratedColumnNumber = l),
              n.push({
                generatedColumnNumber: l,
                nextGeneratedColumnNumber: void 0,
                originalColumnNumber: f,
                originalLineNumber: d,
                originalFileName: o,
                originalName: s,
              }));
          }
          (o.push({ entries: n }), c++, (l = 0));
        }
        return new e(
          n.file,
          n.sourceRoot,
          n.sources,
          n.names,
          o,
          n.sourcesContent,
        );
      }
    }),
      (e.LineOffsetSourceMap = class {
        constructor(e) {
          this.lineOffset = e;
        }
        resolve(e, t, n) {
          let r = e - this.lineOffset;
          if (!(r < 0))
            return { fileName: void 0, line: r, column: t ?? 0, name: void 0 };
        }
      }));
  }),
  zm = i((e, t) => {
    ((t.path = `source_map/src/StackSymbolicator`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.symbolicateStack =
        e.symbolicateStackFrames =
        e.parseStackFrames =
          void 0));
    var n = $().getValdiRuntime(),
      r = Rm();
    function i(e) {
      let t,
        n,
        r = e.split(`@`);
      r.length === 2 ? ((t = r[0]), (n = r[1])) : (n = r[0]);
      let i = n.split(`:`),
        a = i[0].replace(` `, `_`),
        o,
        s;
      return (
        i.length > 1 && (s = Number.parseInt(i[1])),
        i.length > 2 && (o = Number.parseInt(i[2])),
        { name: t, fileName: a, line: s, column: o }
      );
    }
    function a(e) {
      let t = e.split(` `);
      if (t.length !== 3) throw Error(`Invalid stack frame`);
      let n = t[1],
        r = t[2];
      r = r.substr(1, r.length - 2);
      let i = r.split(`:`),
        a = i[0],
        o;
      i.length > 1 && (o = Number.parseInt(i[1]));
      let s;
      return (
        i.length > 2 && (s = Number.parseInt(i[2])),
        { name: n, fileName: a, line: o, column: s }
      );
    }
    function o(e) {
      let t = [],
        n = e.split(`
`);
      for (let e of n)
        if (((e = e.trim()), e))
          try {
            e.startsWith(`at `) ? t.push(a(e)) : t.push(i(e));
          } catch (n) {
            t.push({
              name: e,
              fileName: `failed to symbolicate: ${n.message}`,
            });
          }
      return t;
    }
    e.parseStackFrames = o;
    function s(e, t) {
      if (!e) return t === void 0 ? void 0 : new r.LineOffsetSourceMap(t);
      let n = r.SourceMap.parse(e);
      return (t && (n.lineOffset += t), n);
    }
    function c(e, t) {
      if (
        !e.line ||
        e.fileName.startsWith(`<`) ||
        e.fileName.endsWith(`.ts`) ||
        e.fileName.endsWith(`.tsx`)
      )
        return e;
      try {
        let n = t(e.fileName, s);
        if (!n) return e;
        let r = n.resolve(e.line, e.column, e.name);
        return r
          ? {
              fileName: r.fileName ?? e.fileName,
              name: r.name ?? e.name,
              line: r.line,
              column: r.column,
            }
          : e;
      } catch (t) {
        return (
          n.isLoggingEnabled &&
            console.error(
              `Failed to symbolicate stack frame ${e.fileName}: ${t.message}`,
            ),
          e
        );
      }
    }
    function l(e, t) {
      let n = [];
      for (let r of e) n.push(c(r, t));
      return n;
    }
    e.symbolicateStackFrames = l;
    function u(e, t) {
      try {
        let n = o(e);
        n = l(n, t);
        let r = ``;
        for (let e of n) {
          let t = e.name;
          ((t ||= `<anonymous>`),
            (r += `    at ${t} (${e.fileName}`),
            e.line &&
              ((r += `:` + e.line.toString()),
              e.column && (r += `:` + e.column.toString())),
            (r += `)
`));
        }
        return r;
      } catch (t) {
        return (
          n.isLoggingEnabled &&
            console.error(
              `Failed to process stack frames:`,
              t.message,
              t.stack,
            ),
          e
        );
      }
    }
    e.symbolicateStack = u;
  }),
  Bm = i((e, t) => {
    ((t.path = `valdi_core/src/ModuleLoaderGlobal`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getModuleLoader = void 0));
    function n(e) {
      if (e.loader) return e.loader;
      let t = globalThis.moduleLoader;
      if (!t) throw Error(`The current ModuleLoader is not initialized`);
      return t;
    }
    e.getModuleLoader = n;
  }),
  Vm = i((e, t) => {
    ((t.path = `valdi_core/src/Symbolicator`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.symbolicate = e.symbolicateErrorStack = void 0));
    var n = $().getValdiRuntime(),
      r = zm(),
      i = Bm(),
      a;
    try {
      a = r.symbolicateStack;
    } catch (e) {
      n.isLoggingEnabled &&
        console.log(`symbolicateStackFunction error: ${e.message}`);
    }
    function o(e) {
      return a ? a(e, (0, i.getModuleLoader)(t).getOrCreateSourceMap) : e;
    }
    e.symbolicateErrorStack = o;
    function s(e) {
      if (!a || !e.stack || e.originalStack) return e;
      let t = o(e.stack),
        n = new e.constructor(e.message);
      return ((n.stack = t), (n.originalStack = e.stack), n);
    }
    e.symbolicate = s;
  }),
  Hm = i((e, t) => {
    ((t.path = `valdi_core/src/utils/StringUtils`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.titleCase = e.debugStringify = e.capitalize = e.toCamelCase = void 0));
    var n = (0, Pm().lazyImport)(() => Vm());
    function r(e) {
      let t = e.split(`_`),
        n = ``;
      for (let e of t)
        e &&
          (n
            ? e.length === 1
              ? (n += e.toUpperCase())
              : (n += e[0].toUpperCase() + e.substr(1))
            : (n = e));
      return n;
    }
    e.toCamelCase = r;
    function i(e) {
      return e.length == 0 ? e : e.charAt(0).toUpperCase() + e.slice(1);
    }
    e.capitalize = i;
    function a(e, t, n) {
      return e === void 0
        ? `undefined`
        : typeof e == `string`
          ? e
          : s(e, new Set(), 0, t, n);
    }
    e.debugStringify = a;
    function o(e) {
      let t = ``;
      for (let n = 0; n < e; n++) t += `  `;
      return (
        `
` + t
      );
    }
    function s(e, t, n, r, i) {
      try {
        return c(e, t, n, r, i);
      } catch (e) {
        return e ? `<failure ${e.message}/>` : `<failure unknown/>`;
      }
    }
    function c(e, t, r, i, a) {
      if (r >= i) return `...`;
      if (e === void 0) return `undefined`;
      if (e === null) return `null`;
      if (e === !0) return `true`;
      if (e === !1) return `false`;
      let c = typeof e;
      if (c === `string`) return `\"${e}\"`;
      if (c === `number` && typeof e.toString == `function`)
        return e.toString();
      if (c === `function`)
        return e.componentPath
          ? `<function ${e.name} -> ${e.componentPath}/>`
          : `<function ${e.name}/>`;
      if (e instanceof Date && typeof e.toISOString == `function`)
        return `<date ${e.toISOString()}/>`;
      if (e instanceof Error) {
        let t = n.get.symbolicate(e),
          r = `${t.name}:${t.message}`;
        return (
          t.stack &&
            ((r += `
`),
            (r += t.stack)),
          r
        );
      }
      if (t.has(e)) return `<circular ${c}/>`;
      t.add(e);
      let l = a ? o(r) : ``,
        u = a ? o(r + 1) : ``;
      if (Array.isArray(e)) {
        if (e.length <= 0) return `[]`;
        let n = [];
        for (let o of e)
          if ((n.push(s(o, t, r + 1, i, a)), n.length >= 50)) {
            n.push(`... ${e.length - 50} more item(s) ...`);
            break;
          }
        return `[${u}${n.join(`,` + u)}${l}]`;
      }
      if (e instanceof Map) {
        if (e.size <= 0) return `Map{}`;
        let n = [];
        for (let o of Array.from(e.keys())) {
          let c = s(e.get(o), t, r + 1, i, a);
          if ((n.push(`${o}: ${c}`), n.length >= 50)) {
            n.push(`... ${e.size - 50} more item(s) ...`);
            break;
          }
        }
        return `Map{${u}${n.join(`,` + u)}${l}}`;
      }
      if (e instanceof Set) {
        if (e.size <= 0) return `Set()`;
        let n = [];
        for (let o of Array.from(e))
          if ((n.push(s(o, t, r + 1, i, a)), n.length >= 50)) {
            n.push(`... ${e.size - 50} more item(s) ...`);
            break;
          }
        return `Set(${u}${n.join(`,` + u)}${l})`;
      }
      if (typeof e.toConsoleRepresentation == `function`)
        return `<${e.constructor?.name ?? ``} ...${s(e.toConsoleRepresentation(), t, r, i, a)}/>`;
      if (
        e.toString !== Object.prototype.toString &&
        typeof e.toString == `function`
      )
        return e.toString();
      if (c === `object`) {
        let n = ``,
          o = ``,
          c = e.constructor?.name;
        c !== void 0 && c !== `Object` && ((n = `<` + c + ` ...`), (o = `/>`));
        let d = Object.keys(e);
        if (d.length <= 0) return `${n}{}${o}`;
        let f = [];
        for (let n of d) {
          let o = e[n],
            c = s(o, t, r + 1, i, a);
          if ((f.push(`${n}: ${c}`), f.length >= 50)) {
            f.push(`... ${d.length - 50} more item(s) ...`);
            break;
          }
        }
        return `${n}{${u}${f.join(`,` + u)}${l}}${o}`;
      }
      return typeof e.toString == `function` ? e.toString() : `<unknown ${c}>`;
    }
    function l(e) {
      return e
        .toLocaleLowerCase()
        .split(` `)
        .map((e) => `${e.charAt(0).toLocaleUpperCase()}${e.slice(1)}`)
        .join(` `);
    }
    e.titleCase = l;
  }),
  Um = i((e, t) => {
    ((t.path = `valdi_core/src/Console`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.Console = void 0));
    var n;
    (function (e) {
      ((e[(e.Debug = 0)] = `Debug`),
        (e[(e.Log = 1)] = `Log`),
        (e[(e.Info = 2)] = `Info`),
        (e[(e.Warn = 3)] = `Warn`),
        (e[(e.Error = 4)] = `Error`));
    })((n ||= {}));
    var r = Hm();
    e.Console = class {
      constructor(e) {
        this.logFunction = e;
      }
      submit(e, t) {
        let n = [`[JS]`];
        for (let e of t) n.push((0, r.debugStringify)(e, 20, !0));
        this.logFunction(e, n.join(` `));
      }
      debug(...e) {
        this.submit(n.Debug, e);
      }
      log(...e) {
        this.submit(n.Log, e);
      }
      info(...e) {
        this.submit(n.Info, e);
      }
      warn(...e) {
        this.submit(n.Warn, e);
      }
      error(...e) {
        this.submit(n.Error, e);
      }
    };
  }),
  Wm = i((e, t) => {
    ((t.path = `valdi_core/src/SetTimeout`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.setTimeoutConfigurable =
        e.setTimeoutInterruptible =
        e.setTimeoutUninterruptible =
          void 0));
    var n = Bm(),
      r = (0, $().getValdiRuntime)(),
      i = (0, n.getModuleLoader)(t).package;
    function a(e, t) {
      let n = r.protectNativeRefs(i, 0);
      return setTimeout(() => {
        try {
          e();
        } finally {
          n();
        }
      }, t);
    }
    e.setTimeoutUninterruptible = a;
    function o(e, t) {
      return r.scheduleWorkItem(e, t, !0);
    }
    e.setTimeoutInterruptible = o;
    function s(e, t, n) {
      return e ? o(t, n) : a(t, n);
    }
    e.setTimeoutConfigurable = s;
  }),
  Gm = i((e, t) => {
    ((t.path = `valdi_core/src/Promise.js`),
      (function (n, r) {
        typeof e == `object` && t !== void 0
          ? (t.exports = r())
          : typeof define == `function` && define.amd
            ? define(r)
            : (n.ES6Promise = r());
      })(e, function () {
        function e(e) {
          return typeof e == `function`;
        }
        var t = Array.isArray
            ? Array.isArray
            : function (e) {
                return Object.prototype.toString.call(e) === `[object Array]`;
              },
          n = 0,
          r = void 0,
          i = function (e, t) {
            ((a[n] = e), (a[n + 1] = t), (n += 2) === 2 && (r ? r(o) : c()));
          },
          a = Array(1e3);
        function o() {
          for (var e = 0; e < n; e += 2)
            ((0, a[e])(a[e + 1]), (a[e] = void 0), (a[e + 1] = void 0));
          n = 0;
        }
        var s,
          c =
            ((s = setTimeout),
            function () {
              return s(o, 1);
            });
        function l(e, t) {
          var n = this,
            r = new this.constructor(f);
          r[d] === void 0 && D(r);
          var a = n._state;
          if (a) {
            var o = arguments[a - 1];
            i(function () {
              return T(a, r, o, n._result);
            });
          } else C(n, r, e, t);
          return r;
        }
        function u(e) {
          if (e && typeof e == `object` && e.constructor === this) return e;
          var t = new this(f);
          return (y(t, e), t);
        }
        var d = Math.random().toString(36).substring(2);
        function f() {}
        var p = void 0,
          m = 1,
          h = 2,
          g = { error: null };
        function _(e) {
          try {
            return e.then;
          } catch (e) {
            return ((g.error = e), g);
          }
        }
        function v(t, n, r) {
          var a, o, s, c;
          n.constructor === t.constructor &&
          r === l &&
          n.constructor.resolve === u
            ? ((s = t),
              (c = n)._state === m
                ? x(s, c._result)
                : c._state === h
                  ? S(s, c._result)
                  : C(
                      c,
                      void 0,
                      function (e) {
                        return y(s, e);
                      },
                      function (e) {
                        return S(s, e);
                      },
                    ))
            : r === g
              ? (S(t, g.error), (g.error = null))
              : r === void 0
                ? x(t, n)
                : e(r)
                  ? ((a = n),
                    (o = r),
                    i(function (e) {
                      var t = !1,
                        n = (function (e, t, n, r) {
                          try {
                            e.call(t, n, r);
                          } catch (e) {
                            return e;
                          }
                        })(
                          o,
                          a,
                          function (n) {
                            t || ((t = !0), a === n ? x(e, n) : y(e, n));
                          },
                          function (n) {
                            t || ((t = !0), S(e, n));
                          },
                          e._label,
                        );
                      !t && n && ((t = !0), S(e, n));
                    }, t))
                  : x(t, n);
        }
        function y(e, t) {
          var n, r;
          e === t
            ? S(e, TypeError(`You cannot resolve a promise with itself`))
            : ((r = typeof (n = t)),
              n === null || (r !== `object` && r !== `function`)
                ? x(e, t)
                : v(e, t, _(t)));
        }
        function b(e) {
          (e._onerror && e._onerror(e._result), w(e));
        }
        function x(e, t) {
          e._state === p &&
            ((e._result = t),
            (e._state = m),
            e._subscribers.length !== 0 && i(w, e));
        }
        function S(e, t) {
          e._state === p && ((e._state = h), (e._result = t), i(b, e));
        }
        function C(e, t, n, r) {
          var a = e._subscribers,
            o = a.length;
          ((e._onerror = null),
            (a[o] = t),
            (a[o + m] = n),
            (a[o + h] = r),
            o === 0 && e._state && i(w, e));
        }
        function w(e) {
          var t = e._subscribers,
            n = e._state;
          if (t.length !== 0) {
            for (
              var r = void 0, i = void 0, a = e._result, o = 0;
              o < t.length;
              o += 3
            )
              ((r = t[o]), (i = t[o + n]), r ? T(n, r, i, a) : i(a));
            e._subscribers.length = 0;
          }
        }
        function T(t, n, r, i) {
          var a = e(r),
            o = void 0,
            s = void 0,
            c = void 0,
            l = void 0;
          if (a) {
            if (
              ((o = (function (e, t) {
                try {
                  return e(t);
                } catch (e) {
                  return ((g.error = e), g);
                }
              })(r, i)) === g
                ? ((l = !0), (s = o.error), (o.error = null))
                : (c = !0),
              n === o)
            )
              return void S(
                n,
                TypeError(
                  `A promises callback cannot return that same promise.`,
                ),
              );
          } else ((o = i), (c = !0));
          n._state !== p ||
            (a && c
              ? y(n, o)
              : l
                ? S(n, s)
                : t === m
                  ? x(n, o)
                  : t === h && S(n, o));
        }
        var E = 0;
        function D(e) {
          ((e[d] = E++),
            (e._state = void 0),
            (e._result = void 0),
            (e._subscribers = []));
        }
        var O = (function () {
            function e(e, n) {
              ((this._instanceConstructor = e),
                (this.promise = new e(f)),
                this.promise[d] || D(this.promise),
                t(n)
                  ? ((this.length = n.length),
                    (this._remaining = n.length),
                    (this._result = Array(this.length)),
                    this.length === 0
                      ? x(this.promise, this._result)
                      : ((this.length = this.length || 0),
                        this._enumerate(n),
                        this._remaining === 0 && x(this.promise, this._result)))
                  : S(
                      this.promise,
                      Error(`Array Methods must be provided an Array`),
                    ));
            }
            return (
              (e.prototype._enumerate = function (e) {
                for (var t = 0; this._state === p && t < e.length; t++)
                  this._eachEntry(e[t], t);
              }),
              (e.prototype._eachEntry = function (e, t) {
                var n = this._instanceConstructor,
                  r = n.resolve;
                if (r === u) {
                  var i = _(e);
                  if (i === l && e._state !== p)
                    this._settledAt(e._state, t, e._result);
                  else if (typeof i != `function`)
                    (this._remaining--, (this._result[t] = e));
                  else if (n === k) {
                    var a = new n(f);
                    (v(a, e, i), this._willSettleAt(a, t));
                  } else
                    this._willSettleAt(
                      new n(function (t) {
                        return t(e);
                      }),
                      t,
                    );
                } else this._willSettleAt(r(e), t);
              }),
              (e.prototype._settledAt = function (e, t, n) {
                var r = this.promise;
                (r._state === p &&
                  (this._remaining--,
                  e === h ? S(r, n) : (this._result[t] = n)),
                  this._remaining === 0 && x(r, this._result));
              }),
              (e.prototype._willSettleAt = function (e, t) {
                var n = this;
                C(
                  e,
                  void 0,
                  function (e) {
                    return n._settledAt(m, t, e);
                  },
                  function (e) {
                    return n._settledAt(h, t, e);
                  },
                );
              }),
              e
            );
          })(),
          k = (function () {
            function e(t) {
              ((this[d] = E++),
                (this._result = this._state = void 0),
                (this._subscribers = []),
                f !== t &&
                  (typeof t != `function` &&
                    (function () {
                      throw TypeError(
                        `You must pass a resolver function as the first argument to the promise constructor`,
                      );
                    })(),
                  this instanceof e
                    ? (function (e, t) {
                        try {
                          t(
                            function (t) {
                              y(e, t);
                            },
                            function (t) {
                              S(e, t);
                            },
                          );
                        } catch (t) {
                          S(e, t);
                        }
                      })(this, t)
                    : (function () {
                        throw TypeError(
                          `Failed to construct 'Promise': Please use the 'new' operator, this object constructor cannot be called as a function.`,
                        );
                      })()));
            }
            return (
              (e.prototype.catch = function (e) {
                return this.then(null, e);
              }),
              (e.prototype.finally = function (e) {
                var t = this.constructor;
                return this.then(
                  function (n) {
                    return t.resolve(e()).then(function () {
                      return n;
                    });
                  },
                  function (n) {
                    return t.resolve(e()).then(function () {
                      throw n;
                    });
                  },
                );
              }),
              e
            );
          })();
        return (
          (k.prototype.then = l),
          (k.all = function (e) {
            return new O(this, e).promise;
          }),
          (k.race = function (e) {
            var n = this;
            return t(e)
              ? new n(function (t, r) {
                  for (var i = e.length, a = 0; a < i; a++)
                    n.resolve(e[a]).then(t, r);
                })
              : new n(function (e, t) {
                  return t(TypeError(`You must pass an array to race.`));
                });
          }),
          (k.resolve = u),
          (k.reject = function (e) {
            var t = new this(f);
            return (S(t, e), t);
          }),
          (k._setScheduler = function (e) {
            r = e;
          }),
          (k._setAsap = function (e) {
            i = e;
          }),
          (k._asap = i),
          (k.polyfill = function () {
            var e = void 0;
            if (typeof global < `u`) e = global;
            else if (typeof self < `u`) e = self;
            else
              try {
                e = Function(`return this`)();
              } catch {
                throw Error(
                  `polyfill failed because global object is unavailable in this environment`,
                );
              }
            (delete e.Promise, (e.Promise = k));
          }),
          (k.Promise = k),
          k
        );
      }));
  }),
  Km = i((e, t) => {
    ((t.path = `valdi_core/src/PromisePolyfill`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.polyfillPromise = e.arePromiseUtterlyBroken = void 0));
    var n = Wm();
    function r(e) {
      let t = !1;
      return (
        new Promise((e) => {
          e();
        }).then(() => {
          t = !0;
        }),
        e(),
        t
      );
    }
    e.arePromiseUtterlyBroken = r;
    function i() {
      let e = Gm();
      e &&
        e.polyfill &&
        (e.polyfill(),
        typeof queueMicrotask < `u`
          ? Promise._setAsap((e, t) => {
              queueMicrotask(() => {
                e(t);
              });
            })
          : Promise._setAsap((e, t) => {
              (0, n.setTimeoutUninterruptible)(() => {
                e(t);
              }, 1);
            }));
    }
    e.polyfillPromise = i;
  }),
  qm = i((e, t) => {
    ((t.path = `valdi_core/src/TsnHelper`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.__tsn_get_async_iterator =
        e.__tsn_get_iterator =
        e.__tsn_async_generator_helper =
        e.__tsn_async_helper =
          void 0));
    var n = s();
    function r(e) {
      return new Promise(function (t, n) {
        let r = (i, a) => {
          try {
            let n = i.call(e, a);
            if (n.done) return t(n.value);
            n.value.then(
              (t) => r(e.next, t),
              (t) => r(e.throw, t),
            );
          } catch (e) {
            return n(e);
          }
        };
        r(e.next);
      });
    }
    e.__tsn_async_helper = r;
    function i(e) {
      return {
        [Symbol.asyncIterator]() {
          return this;
        },
        next(t) {
          return n.__awaiter(this, void 0, void 0, function* () {
            try {
              let n = e.next(t);
              for (; n.value?.await !== void 0; )
                n = e.next(yield n.value.await);
              return Promise.resolve(n.done ? n.value : n.value.yield).then(
                (e) => ({ value: e, done: n.done }),
              );
            } catch (e) {
              return Promise.reject(e);
            }
          });
        },
        return(t) {
          let n = e.return?.call(e, t);
          return n?.done
            ? Promise.resolve(n)
            : Promise.resolve({ done: !0, value: void 0 });
        },
        throw(t) {
          let n = e.throw?.call(e, t);
          return n?.done
            ? Promise.resolve(n)
            : Promise.resolve({ done: !0, value: void 0 });
        },
      };
    }
    e.__tsn_async_generator_helper = i;
    function a(e) {
      return {
        next() {
          return Promise.resolve(e.next());
        },
      };
    }
    function o(e) {
      if (Symbol.iterator in e) return e[Symbol.iterator].call(e);
      throw Error(`Object is not iterable`);
    }
    e.__tsn_get_iterator = o;
    function c(e) {
      if (Symbol.asyncIterator in e) return e[Symbol.asyncIterator].call(e);
      if (Symbol.iterator in e) return a(e[Symbol.iterator].call(e));
      throw Error(`Object is not iterable`);
    }
    e.__tsn_get_async_iterator = c;
  }),
  Jm = i((e, t) => {
    ((t.path = `valdi_core/src/PostInit`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.postInit = void 0));
    var n = Nm(),
      r = Um(),
      i = $(),
      a = Km(),
      o = qm(),
      s = (0, i.getValdiRuntime)(),
      c = globalThis;
    function l(e, t, ...n) {
      return s.scheduleWorkItem(n.length ? e.bind(void 0, n) : e, t || 0);
    }
    function u(e) {
      s.unscheduleWorkItem(e);
    }
    var d = class {
      constructor(e, t) {
        ((this.timeout = t), (this.handler = e));
      }
      invalidate() {
        ((this.handler = void 0),
          (this.currentTaskId &&=
            (s.unscheduleWorkItem(this.currentTaskId), void 0)));
      }
      schedule() {
        return !this.handler || this.currentTaskId
          ? !1
          : ((this.currentTaskId = s.scheduleWorkItem(() => {
              this.tick();
            }, this.timeout)),
            !0);
      }
      tick() {
        if (this.handler)
          try {
            this.handler();
          } catch (e) {
            s.onUncaughtError(`TimerCallback`, e);
          }
        ((this.currentTaskId = void 0), this.schedule());
      }
    };
    function f(e, t, ...n) {
      let r = new d(n.length ? e.bind(void 0, n) : e, t || 0);
      return (r.schedule(), r);
    }
    function p(e) {
      let t = e;
      t instanceof d && t.invalidate();
    }
    Long.prototype.valueOf = function () {
      if (this.greaterThan(2 ** 53 - 1) || this.lessThan(-(2 ** 53 - 1)))
        throw Error(
          `Long value ${this.toString()} is too large to be represented as a primitive number`,
        );
      return this.toNumber();
    };
    function m() {
      if (
        ((0, n.installAbortController)((e) =>
          s.onUncaughtError(`AbortSignal`, e),
        ),
        s.apiVersion >= 221)
      ) {
        let e = c.moduleLoader;
        e.onModuleRegistered(`valdi_core/src/AbortSignalNative`, () => {
          e.load(
            `valdi_core/src/AbortControllerNative`,
            !0,
          ).initializeNativeAbortController();
        });
      }
      let e = globalThis.location !== void 0;
      if (
        (e || (c.console = new r.Console(s.outputLog)),
        !e &&
          !c.realTimingFunctions &&
          ((c.realTimingFunctions = {
            setTimeout: c.setTimeout,
            clearTimeout: c.clearTimeout,
            setInterval: c.setInterval,
            clearInterval: c.clearInterval,
          }),
          (c.setTimeout = l),
          (c.clearTimeout = u),
          (c.setInterval = f),
          (c.clearInterval = p)),
        (0, a.arePromiseUtterlyBroken)(s.getCurrentPlatform) &&
          (0, a.polyfillPromise)(),
        (c.__tsn_async_helper = o.__tsn_async_helper),
        (c.__tsn_get_iterator = o.__tsn_get_iterator),
        (c.__tsn_get_async_iterator = o.__tsn_get_async_iterator),
        (c.__tsn_async_generator_helper = o.__tsn_async_generator_helper),
        !c.TextDecoder || !c.TextEncoder)
      ) {
        let e = c.moduleLoader;
        e.onModuleRegistered(`coreutils/src/unicode/UnicodeNative`, () => {
          let t = e.load(`coreutils/src/unicode/TextCoding`, !0);
          ((c.TextDecoder = t.TextDecoder), (c.TextEncoder = t.TextEncoder));
        });
      }
      c.onmessage = () => {};
    }
    e.postInit = m;
  }),
  Ym = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.decodeIntoString =
        e.encodeInto =
        e.encodeString =
        e.codepointsToStr =
        e.strToCodepoints =
          void 0));
    function t(e, t, n) {
      for (
        var r = c(t ? e.normalize(`NFC`) : e),
          i = new ArrayBuffer(r.length * 4),
          a = new DataView(i),
          o = 0;
        o < r.length;
        o++
      )
        a.setUint32(o * 4, r[o], !0);
      return i;
    }
    e.strToCodepoints = t;
    function n(e, t, n) {
      for (
        var r = e.map(l),
          i = String.fromCodePoint.apply(String, r),
          a = t ? i.normalize(`NFC`) : i,
          o = new ArrayBuffer(r.length * 4),
          s = new DataView(o),
          c = 0;
        c < r.length;
        c++
      )
        s.setUint32(c * 4, r[c], !0);
      return { str: a, buffer: o };
    }
    e.codepointsToStr = n;
    function r(e, t) {
      switch (t) {
        case 1:
          return u(e).buffer;
        case 2:
          return f(e).buffer;
        case 3:
          return m(e).buffer;
        default:
          throw TypeError(`Unknown encoding`);
      }
    }
    e.encodeString = r;
    function i(e, t, n) {
      for (var i = 0, a = 0; i < e.length; ) {
        var o = e.codePointAt(i),
          s = o > 65535 ? 2 : 1;
        if (n !== 1) {
          var c = new Uint8Array(r(e.slice(i, i + s), n));
          if (a + c.length > t.length) break;
          (t.set(c, a), (a += c.length), (i += s));
          continue;
        }
        o >= 55296 && o <= 57343 && (o = 65533);
        var l = o <= 127 ? 1 : o <= 2047 ? 2 : o <= 65535 ? 3 : 4;
        if (a + l > t.length) break;
        if (l === 1) t[a] = o;
        else {
          for (var u = l - 1; u > 0; u--)
            ((t[a + u] = 128 | (o & 63)), (o >>= 6));
          t[a] = (l === 2 ? 192 : l === 3 ? 224 : 240) | o;
        }
        ((a += l), (i += s));
      }
      return { read: i, written: a };
    }
    e.encodeInto = i;
    function a(e, t) {
      switch (t) {
        case 1:
          return d(new Uint8Array(e));
        case 2:
          return p(new Uint8Array(e));
        case 3:
          return h(new Uint8Array(e));
        default:
          throw TypeError(`Unknown encoding`);
      }
    }
    e.decodeIntoString = a;
    var o = 65533;
    function s(e, t) {
      for (var n = 0; n < e.length; ) {
        var r = e.codePointAt(n);
        (t(r, n), (n += r > 65535 ? 2 : 1));
      }
    }
    function c(e) {
      return (s(e, function (e) {}), []);
    }
    function l(e) {
      return e >= 0 && e <= 1114111 && !(e >= 55296 && e <= 57343)
        ? e >>> 0
        : o;
    }
    function u(e) {
      if (typeof TextEncoder < `u`) return new TextEncoder().encode(e);
      for (var t = c(e), n = [], r = 0, i = t; r < i.length; r++) {
        var a = i[r];
        a <= 127
          ? n.push(a)
          : a <= 2047
            ? n.push(192 | (a >> 6), 128 | (a & 63))
            : a <= 65535
              ? n.push(224 | (a >> 12), 128 | ((a >> 6) & 63), 128 | (a & 63))
              : n.push(
                  240 | (a >> 18),
                  128 | ((a >> 12) & 63),
                  128 | ((a >> 6) & 63),
                  128 | (a & 63),
                );
      }
      return Uint8Array.from(n);
    }
    function d(e) {
      if (typeof TextDecoder < `u`)
        try {
          return new TextDecoder(`utf-8`, { fatal: !1 }).decode(e);
        } catch {}
      for (var t = [], n = 0; n < e.length; ) {
        var r = e[n++];
        if (r < 128) {
          t.push(r);
          continue;
        }
        var i = 0,
          a = 0;
        if ((r & 224) == 192) ((i = 1), (a = r & 31));
        else if ((r & 240) == 224) ((i = 2), (a = r & 15));
        else if ((r & 248) == 240) ((i = 3), (a = r & 7));
        else {
          t.push(o);
          continue;
        }
        if (n + i > e.length) {
          t.push(o);
          break;
        }
        for (var s = !0, c = 0; c < i; c++) {
          var l = e[n++];
          if ((l & 192) != 128) {
            s = !1;
            break;
          }
          a = (a << 6) | (l & 63);
        }
        !s ||
        (i === 1 && a < 128) ||
        (i === 2 && a < 2048) ||
        (i === 3 && a < 65536) ||
        a > 1114111 ||
        (a >= 55296 && a <= 57343)
          ? t.push(o)
          : t.push(a);
      }
      return String.fromCodePoint.apply(String, t);
    }
    function f(e) {
      for (
        var t = new Uint8Array(e.length * 2), n = new DataView(t.buffer), r = 0;
        r < e.length;
        r++
      )
        n.setUint16(r * 2, e.charCodeAt(r), !0);
      return t;
    }
    function p(e) {
      if (e.length === 0) return ``;
      var t = !1,
        n = 0;
      if (e.length >= 2) {
        var r = e[0],
          i = e[1];
        r === 254 && i === 255
          ? ((t = !0), (n = 2))
          : r === 255 && i === 254 && ((t = !1), (n = 2));
      }
      for (
        var a = new DataView(e.buffer, e.byteOffset + n, e.byteLength - n),
          o = a.byteLength & -2,
          s = Array(o / 2),
          c = 0;
        c < o;
        c += 2
      )
        s[c >> 1] = a.getUint16(c, !t);
      for (var l = ``, u = 32768, c = 0; c < s.length; c += u)
        l += String.fromCharCode.apply(String, s.slice(c, c + u));
      return l;
    }
    function m(e) {
      for (
        var t = c(e),
          n = new Uint8Array(t.length * 4),
          r = new DataView(n.buffer),
          i = 0;
        i < t.length;
        i++
      )
        r.setUint32(i * 4, t[i], !0);
      return n;
    }
    function h(e) {
      if (e.length === 0) return ``;
      var t = !1,
        n = 0;
      if (e.length >= 4) {
        var r = e[0],
          i = e[1],
          a = e[2],
          o = e[3];
        r === 0 && i === 0 && a === 254 && o === 255
          ? ((t = !0), (n = 4))
          : r === 255 && i === 254 && a === 0 && o === 0 && ((t = !1), (n = 4));
      }
      (e.length - n) & 3 && (e = e.slice(0, e.length - ((e.length - n) & 3)));
      for (
        var s = new DataView(e.buffer, e.byteOffset + n, e.byteLength - n),
          c = [],
          u = 0;
        u < s.byteLength;
        u += 4
      ) {
        var d = s.getUint32(u, !t);
        c.push(l(d));
      }
      return String.fromCodePoint.apply(String, c);
    }
  }),
  Xm = i((e, t) => {
    t.exports = Ym();
  }),
  Zm = i((e, t) => {
    ((t.path = `coreutils/src/unicode/TextCoding`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.TextEncoder = e.TextDecoder = void 0));
    var n = Xm();
    function r(e) {
      if (e === `utf-8` || e == `utf8`) return 1;
      if (e === `utf-16` || e == `utf16`) return 2;
      if (e === `utf-32` || e == `utf32`) return 3;
      throw Error(`Unsupported text encoding '${e}'`);
    }
    function i(e) {
      switch (e) {
        case 1:
          return `utf-8`;
        case 2:
          return `utf-16`;
        case 3:
          return `utf-32`;
      }
    }
    ((e.TextDecoder = class {
      get encoding() {
        return i(this._encoding);
      }
      get fatal() {
        return !1;
      }
      get ignoreBOM() {
        return !1;
      }
      constructor(e) {
        this._encoding = e ? r(e) : 1;
      }
      decode(e) {
        return (0, n.decodeIntoString)(e, this._encoding);
      }
    }),
      (e.TextEncoder = class {
        get encoding() {
          return i(this._encoding);
        }
        constructor(e) {
          this._encoding = e ? r(e) : 1;
        }
        encode(e) {
          return new Uint8Array((0, n.encodeString)(e, this._encoding));
        }
        encodeInto(e, t) {
          if (!(t instanceof Uint8Array))
            throw TypeError(`TextEncoder.encodeInto requires a Uint8Array`);
          return (0, n.encodeInto)(e, t, this._encoding);
        }
      }));
  }),
  Qm = i((e, t) => {
    (function () {
      let e = globalThis;
      if (t && t.loader) return;
      function n(e, t) {
        var r = {},
          i = {};
        return (
          (i.exports = r),
          e(
            t,
            (t) => {
              if (t === `tslib`) return n(e, `valdi_core/src/tslib`);
              throw Error(`Invalid root module ${t}`);
            },
            i,
            r,
          ),
          i.exports
        );
      }
      function r(e, t) {
        if (e) return (...n) => e(t, ...n);
      }
      let i = t.package || runtime.package,
        a = n(r(runtime.loadJsModule, i), `valdi_core/src/ModuleLoader`),
        o = runtime.moduleLoaderType === `commonjs`;
      function s(e) {
        return a.create(
          e,
          r(runtime.loadJsModule, e),
          r(runtime.getSourceMap, e),
          r(runtime.loadModule, e),
          o,
        );
      }
      let c = s(i);
      ((e.moduleLoader = c),
        (e.Long = c.load(`valdi_core/src/Long`, !0)),
        c.load(`valdi_core/src/PostInit`, !0).postInit(),
        (t.moduleLoaderFactory = s));
    })();
  }),
  $m = i(() => {}),
  eh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.isApplicationForeground = e.ApplicationState = void 0));
    var t;
    (function (e) {
      ((e[(e.Unknown = 0)] = `Unknown`),
        (e[(e.Active = 1)] = `Active`),
        (e[(e.Inactive = 2)] = `Inactive`),
        (e[(e.Background = 3)] = `Background`));
    })(t || (e.ApplicationState = t = {}));
    function n(e) {
      return e === 1 || e === 2;
    }
    e.isApplicationForeground = n;
  }),
  th = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getAppVersion =
        e.isIntegrationTestEnvironment =
        e.isForegrounded =
        e.observeKeyboardHeight =
        e.observeEnteredForeground =
        e.observeEnteredBackground =
          void 0));
    var t = { cancel: function () {} };
    function n(e) {
      return t;
    }
    e.observeEnteredBackground = n;
    function r(e) {
      return t;
    }
    e.observeEnteredForeground = r;
    function i(e) {
      try {
        e(0);
      } catch {}
      return t;
    }
    e.observeKeyboardHeight = i;
    function a() {
      return typeof document < `u` &&
        typeof document.visibilityState == `string`
        ? document.visibilityState === `visible`
        : !0;
    }
    e.isForegrounded = a;
    function o() {
      return !!(
        typeof process < `u` &&
        ({}.JEST_WORKER_ID ||
          {}.PLAYWRIGHT === `1` ||
          {}.INTEGRATION_TEST === `1`)
      );
    }
    e.isIntegrationTestEnvironment = o;
    function s() {
      return typeof __APP_VERSION__ == `string` && __APP_VERSION__
        ? __APP_VERSION__
        : typeof process < `u` && {}.npm_package_version
          ? {}.npm_package_version
          : `0.0.0`;
    }
    e.getAppVersion = s;
  }),
  nh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.observeState = e.getState = void 0));
    function t() {
      return typeof document > `u` || typeof document.hasFocus != `function`
        ? 0
        : document.visibilityState === `hidden`
          ? 3
          : document.visibilityState === `visible`
            ? document.hasFocus()
              ? 1
              : 2
            : 0;
    }
    e.getState = t;
    function n(e) {
      var n = !1,
        r = t(),
        i = function () {
          var i = t();
          !n && i !== r && ((r = i), e(i));
        },
        a = typeof document > `u` ? void 0 : document,
        o = typeof window > `u` ? void 0 : window;
      return (
        a?.addEventListener(`visibilitychange`, i),
        o?.addEventListener(`focus`, i),
        o?.addEventListener(`blur`, i),
        e(r),
        {
          cancel: function () {
            ((n = !0),
              a?.removeEventListener(`visibilitychange`, i),
              o?.removeEventListener(`focus`, i),
              o?.removeEventListener(`blur`, i));
          },
        }
      );
    }
    e.observeState = n;
  }),
  rh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.setBackButtonObserver =
        e.isWeb =
        e.isDesktop =
        e.observeDarkMode =
        e.setDarkModeOverride =
        e.observeDisplaySizeChange =
        e.observeDisplayInsetChange =
        e.performHapticFeedback =
        e.getUptimeMs =
        e.getTimeZoneDstSecondsFromGMT =
        e.getTimeZoneRawSecondsFromGMT =
        e.getTimeZoneName =
        e.getLocaleUsesMetricSystem =
        e.getDeviceLocales =
        e.getDisplayBottomInset =
        e.getDisplayTopInset =
        e.getDisplayRightInset =
        e.getDisplayLeftInset =
        e.getWindowHeight =
        e.getWindowWidth =
        e.getDisplayScale =
        e.getDisplayHeight =
        e.getDisplayWidth =
        e.getModel =
        e.getSystemVersion =
        e.getSystemType =
        e.copyImageToClipboard =
        e.copyToClipBoard =
          void 0));
    var t = { cancel: function () {} },
      n = typeof window < `u` && typeof document < `u`,
      r = n ? navigator.userAgent : ``,
      i =
        /\b(iPad|iPhone|iPod)\b/.test(r) ||
        (/\bMacintosh\b/.test(r) && n && `ontouchend` in window),
      a = /\bAndroid\b/i.test(r),
      o = n && window.devicePixelRatio ? window.devicePixelRatio : 1,
      s =
        n && window.matchMedia
          ? window.matchMedia(`(prefers-color-scheme: dark)`)
          : void 0,
      c,
      l = s?.matches ?? !1,
      u = new Set();
    function d(e, t) {
      try {
        e(t);
      } catch (e) {
        console.warn(`Device dark mode observer failed.`, e);
      }
    }
    function f(e) {
      u.forEach(function (t) {
        d(t, e);
      });
    }
    function p() {
      return c ?? s?.matches ?? !1;
    }
    function m() {
      if (c === void 0) {
        var e = p();
        e !== l && ((l = e), f(e));
      }
    }
    s?.addEventListener ? s.addEventListener(`change`, m) : s?.addListener(m);
    function h(e, r) {
      return n
        ? (window.addEventListener(e, r),
          {
            cancel: function () {
              return window.removeEventListener(e, r);
            },
          })
        : t;
    }
    function g(e) {
      if (!n || !window.getComputedStyle) return 0;
      var t = document.createElement(`div`);
      ((t.style.cssText = `
    position: absolute;
    ${e}: 0;
    width: 0;height: 0;
    padding-${e}: env(safe-area-inset-${e});
    visibility: hidden;
  `),
        document.body.appendChild(t));
      var r = getComputedStyle(t).getPropertyValue(`padding-${e}`).trim();
      t.remove();
      var i = parseFloat(r || `0`);
      return Number.isFinite(i) ? i : 0;
    }
    function _(e) {
      if (n) {
        if (navigator.clipboard?.writeText)
          navigator.clipboard.writeText(e).catch(function () {});
        else {
          var t = document.createElement(`textarea`);
          ((t.value = e),
            t.setAttribute(`readonly`, ``),
            (t.style.position = `fixed`),
            (t.style.opacity = `0`),
            document.body.appendChild(t),
            t.select());
          try {
            document.execCommand(`copy`);
          } catch {}
          document.body.removeChild(t);
        }
      }
    }
    e.copyToClipBoard = _;
    function v(e) {
      if (
        !n ||
        navigator.clipboard?.write === void 0 ||
        typeof ClipboardItem > `u`
      )
        throw Error(
          `The browser does not support copying images to the clipboard.`,
        );
      if (!(e instanceof Uint8Array) || e.byteLength === 0)
        throw TypeError(
          `Clipboard images must contain non-empty encoded image bytes.`,
        );
      var t = y(e);
      navigator.clipboard
        .write([new ClipboardItem({ "image/png": t })])
        .catch(function (e) {
          console.warn(
            `The browser could not copy the encoded image to the clipboard.`,
            e,
          );
        });
    }
    e.copyImageToClipboard = v;
    function y(e) {
      if (b(e)) return Promise.resolve(new Blob([e], { type: `image/png` }));
      if (typeof createImageBitmap != `function`)
        throw Error(
          `The browser cannot convert encoded images into clipboard PNGs.`,
        );
      var t = new Blob([e], { type: `application/octet-stream` });
      return createImageBitmap(t).then(function (e) {
        if (e.width <= 0 || e.height <= 0)
          throw Error(
            `Clipboard images must decode into non-empty dimensions.`,
          );
        var t = document.createElement(`canvas`);
        ((t.width = e.width), (t.height = e.height));
        var n = t.getContext(`2d`);
        if (n === null)
          throw Error(
            `The browser could not prepare an image for the clipboard.`,
          );
        return (
          n.drawImage(e, 0, 0, e.width, e.height),
          new Promise(function (e, n) {
            t.toBlob(function (t) {
              if (t === null) {
                n(Error(`The browser could not encode its clipboard image.`));
                return;
              }
              e(t);
            }, `image/png`);
          })
        );
      });
    }
    function b(e) {
      return (
        e.byteLength >= 8 &&
        e[0] === 137 &&
        e[1] === 80 &&
        e[2] === 78 &&
        e[3] === 71 &&
        e[4] === 13 &&
        e[5] === 10 &&
        e[6] === 26 &&
        e[7] === 10
      );
    }
    function x() {
      return i ? `ios` : a ? `android` : `ios`;
    }
    e.getSystemType = x;
    function S() {
      if (!n) return `0.0`;
      var e = r.match(/OS (\d+[_\.\d]*) like Mac OS X/);
      if (e) return e[1].replace(/_/g, `.`);
      var t = r.match(/Android (\d+([._]\d+)*)/i);
      return t ? t[1].replace(/_/g, `.`) : `0.0`;
    }
    e.getSystemVersion = S;
    function C() {
      return n ? (i ? `iOS Device` : a ? `Android Device` : `Desktop`) : ``;
    }
    e.getModel = C;
    function w() {
      return n
        ? Math.round((window.screen?.width || window.innerWidth || 0) * o)
        : 0;
    }
    e.getDisplayWidth = w;
    function T() {
      return n
        ? Math.round((window.screen?.height || window.innerHeight || 0) * o)
        : 0;
    }
    e.getDisplayHeight = T;
    function E() {
      return o;
    }
    e.getDisplayScale = E;
    function D() {
      return n ? Math.max(0, Math.floor(window.innerWidth)) : 0;
    }
    e.getWindowWidth = D;
    function O() {
      return n ? Math.max(0, Math.floor(window.innerHeight)) : 0;
    }
    e.getWindowHeight = O;
    function k() {
      return n ? g(`left`) : 0;
    }
    e.getDisplayLeftInset = k;
    function A() {
      return n ? g(`right`) : 0;
    }
    e.getDisplayRightInset = A;
    function j() {
      return n ? g(`top`) : 0;
    }
    e.getDisplayTopInset = j;
    function M() {
      return n ? g(`bottom`) : 0;
    }
    e.getDisplayBottomInset = M;
    function N() {
      if (!n) return [];
      var e = navigator.languages,
        t = navigator.language;
      return (e && e.length ? e : t ? [t] : []).map(function (e) {
        return e.replace(`_`, `-`);
      });
    }
    e.getDeviceLocales = N;
    function P() {
      var e = new Set([`US`, `LR`, `MM`]),
        t = N()[0] || `en-US`;
      try {
        var n = Intl.Locale ? new Intl.Locale(t) : null,
          r = n?.maximized?.region || n?.region || t.split(`-`)[1];
        return !r || !e.has(String(r).toUpperCase());
      } catch {
        return !0;
      }
    }
    e.getLocaleUsesMetricSystem = P;
    function F() {
      return (n && Intl.DateTimeFormat().resolvedOptions().timeZone) || `UTC`;
    }
    e.getTimeZoneName = F;
    function I(e) {
      try {
        var t = new Date(new Date().getFullYear(), 0, 1),
          n = (
            new Intl.DateTimeFormat(`en-US`, {
              timeZone: e || F(),
              timeZoneName: `shortOffset`,
            })
              .formatToParts(t)
              .find(function (e) {
                return e.type === `timeZoneName`;
              })?.value || `GMT+0`
          ).match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/i);
        if (!n) return 0;
        var r = n[1] === `-` ? -1 : 1,
          i = parseInt(n[2], 10),
          a = n[3] ? parseInt(n[3], 10) : 0;
        return r * (i * 3600 + a * 60);
      } catch {
        return -new Date().getTimezoneOffset() * 60;
      }
    }
    e.getTimeZoneRawSecondsFromGMT = I;
    function L(e) {
      try {
        var t = I(e),
          n = (
            new Intl.DateTimeFormat(`en-US`, {
              timeZone: e || F(),
              timeZoneName: `shortOffset`,
            })
              .formatToParts(new Date())
              .find(function (e) {
                return e.type === `timeZoneName`;
              })?.value || `GMT+0`
          ).match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/i);
        if (!n) return 0;
        var r = n[1] === `-` ? -1 : 1,
          i = parseInt(n[2], 10),
          a = n[3] ? parseInt(n[3], 10) : 0;
        return r * (i * 3600 + a * 60) - t;
      } catch {
        return 0;
      }
    }
    e.getTimeZoneDstSecondsFromGMT = L;
    var R = Date.now();
    function z() {
      return typeof performance < `u` && performance.now
        ? performance.now()
        : Date.now() - R;
    }
    e.getUptimeMs = z;
    function B(e) {
      n && navigator.vibrate && navigator.vibrate(10);
    }
    e.performHapticFeedback = B;
    function V(e) {
      var t = h(`resize`, e),
        n = h(`orientationchange`, e);
      return {
        cancel: function () {
          (t.cancel(), n.cancel());
        },
      };
    }
    e.observeDisplayInsetChange = V;
    function H(e) {
      return h(`resize`, e);
    }
    e.observeDisplaySizeChange = H;
    function U(e) {
      if (c !== e) {
        c = e;
        var t = p();
        t !== l && ((l = t), f(t));
      }
    }
    e.setDarkModeOverride = U;
    function W(e) {
      return n
        ? (u.add(e),
          d(e, l),
          {
            cancel: function () {
              u.delete(e);
            },
          })
        : t;
    }
    e.observeDarkMode = W;
    function G() {
      return !n || !(i || a);
    }
    e.isDesktop = G;
    function K() {
      return n;
    }
    ((e.isWeb = K), (e.setBackButtonObserver = void 0));
  }),
  ih = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.formatNumberWithCurrency = e.formatNumber = void 0));
    function t(e, t, n) {
      var r = n?.split(`@`)[0].replace(/_/g, `-`);
      return t === -1
        ? e.toLocaleString(r)
        : e.toLocaleString(r, {
            minimumFractionDigits: t,
            maximumFractionDigits: t,
          });
    }
    e.formatNumber = t;
    function n(e, t, n, r, i) {
      var a = i?.split(`@`)[0].replace(/_/g, `-`);
      return new Intl.NumberFormat(a, {
        style: `currency`,
        currency: t,
        minimumFractionDigits: n,
        maximumFractionDigits: r,
      }).format(e);
    }
    e.formatNumberWithCurrency = n;
  }),
  ah = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getLocalizedString = void 0));
    function t(e, t) {
      return (
        console.log({
          getLocalizedString: `getLocalizedString`,
          bundle: e,
          key: t,
        }),
        `${e}.${t}`
      );
    }
    e.getLocalizedString = t;
  }),
  oh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.createNativeAudioPlayerController = void 0));
    function t() {
      return new n();
    }
    e.createNativeAudioPlayerController = t;
    var n = (function () {
      function e() {
        var e = this;
        ((this.audio = new Audio()),
          (this.onLoadedMetadata = function () {
            var t,
              n = {};
            (Number.isFinite(e.audio.duration) &&
              (n.durationSeconds = e.audio.duration),
              (t = e.listener) == null || t.onLoaded(n));
          }),
          (this.onError = function () {
            var t;
            (t = e.listener) == null ||
              t.onFailure({
                message: e.audio.error?.message ?? `Unable to load audio item`,
              });
          }),
          (this.onTimeUpdate = function () {
            var t;
            (t = e.listener) == null ||
              t.onPlaybackProgress(e.audio.currentTime);
          }),
          (this.onProgress = function () {
            var t,
              n = e.audio.buffered,
              r = n.length === 0 ? 0 : n.end(n.length - 1);
            (t = e.listener) == null || t.onPlaybackBufferDurationChanged(r);
          }),
          (this.onEnded = function () {
            var t;
            (t = e.listener) == null || t.onPlaybackEnded();
          }),
          this.audio.addEventListener(`loadedmetadata`, this.onLoadedMetadata),
          this.audio.addEventListener(`error`, this.onError),
          this.audio.addEventListener(`timeupdate`, this.onTimeUpdate),
          this.audio.addEventListener(`progress`, this.onProgress),
          this.audio.addEventListener(`ended`, this.onEnded));
      }
      return (
        (e.prototype.setListener = function (e) {
          this.listener = e;
        }),
        (e.prototype.play = function () {
          var e = this;
          this.audio.play().catch(function (t) {
            var n;
            (n = e.listener) == null || n.onFailure(r(t));
          });
        }),
        (e.prototype.pause = function () {
          this.audio.pause();
        }),
        (e.prototype.setRate = function (e) {
          this.audio.playbackRate = e;
        }),
        (e.prototype.setVolume = function (e) {
          this.audio.volume = e;
        }),
        (e.prototype.loadItemWithUrl = function (e) {
          ((this.audio.src = e), this.audio.load());
        }),
        (e.prototype.unload = function () {
          (this.audio.removeAttribute(`src`), this.audio.load());
        }),
        (e.prototype.seek = function (e) {
          this.audio.currentTime = e;
        }),
        (e.prototype.dispose = function () {
          (this.audio.removeEventListener(
            `loadedmetadata`,
            this.onLoadedMetadata,
          ),
            this.audio.removeEventListener(`error`, this.onError),
            this.audio.removeEventListener(`timeupdate`, this.onTimeUpdate),
            this.audio.removeEventListener(`progress`, this.onProgress),
            this.audio.removeEventListener(`ended`, this.onEnded),
            this.unload(),
            (this.listener = void 0));
        }),
        e
      );
    })();
    function r(e) {
      return e instanceof Error
        ? { message: e.message }
        : { message: String(e) };
    }
  }),
  sh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getChatGPTApplicationInfo = void 0));
    function t() {}
    e.getChatGPTApplicationInfo = t;
  }),
  ch = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.ChatGPTApplicationDistribution = void 0));
    var t;
    (function (e) {
      ((e[(e.ConsumerProduction = 0)] = `ConsumerProduction`),
        (e[(e.ConsumerPreproduction = 1)] = `ConsumerPreproduction`),
        (e[(e.Development = 2)] = `Development`),
        (e[(e.Internal = 3)] = `Internal`),
        (e[(e.Enterprise = 4)] = `Enterprise`),
        (e[(e.Intune = 5)] = `Intune`),
        (e[(e.Other = 6)] = `Other`));
    })(t || (e.ChatGPTApplicationDistribution = t = {}));
  }),
  lh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.isLottieAnimatedImageSupported = void 0));
    function t() {
      return !0;
    }
    e.isLottieAnimatedImageSupported = t;
  }),
  uh = i((e, t) => {
    var n = new TextEncoder(),
      r = new TextDecoder();
    function i(e) {
      for (var t = ``, n = e.length & -2, r = 0; r < n; r += 2)
        t += String.fromCharCode(e[r] | (e[r + 1] << 8));
      return t;
    }
    var a = `/`;
    function o(e) {
      for (
        var t = (e.startsWith(`/`) ? e : a + e).split(`/`).filter(Boolean),
          n = [],
          r = 0,
          i = t;
        r < i.length;
        r++
      ) {
        var o = i[r];
        if (o !== `.`) {
          if (o === `..`) {
            n.pop();
            continue;
          }
          n.push(o);
        }
      }
      return a + n.join(`/`);
    }
    function s(e) {
      if (e === a) return a;
      var t = e.lastIndexOf(`/`);
      return t > 0 ? e.slice(0, t) : a;
    }
    var c = new Set([a]),
      l = new Map(),
      u = a;
    function d(e) {
      return typeof e == `string`
        ? n.encode(e)
        : e instanceof Uint8Array
          ? e.slice()
          : new Uint8Array(e).slice();
    }
    t.exports = {
      existsSync: function (e) {
        var t = o(e);
        return l.has(t) || c.has(t);
      },
      removeSync: function (e) {
        var t = o(e);
        if (l.delete(t)) return !0;
        if (c.has(t)) {
          for (var n = !1, r = 0, i = Array.from(l.keys()); r < i.length; r++) {
            var s = i[r];
            (s === t || s.startsWith(t + `/`)) && (l.delete(s), (n = !0));
          }
          for (var u = 0, d = Array.from(c.values()); u < d.length; u++) {
            var f = d[u];
            f !== a &&
              (f === t || f.startsWith(t + `/`)) &&
              (c.delete(f), (n = !0));
          }
          return (t !== a && c.delete(t), n || !0);
        }
        return !1;
      },
      createDirectorySync: function (e, t) {
        var n = o(e);
        if (c.has(n)) return !0;
        for (var r = [], i = n; i !== a && !c.has(i); ) (r.push(i), (i = s(i)));
        if ((!c.has(i) && !t) || (!t && s(n) !== i)) return !1;
        for (; r.length; ) {
          var l = r.pop();
          c.add(l);
        }
        return !0;
      },
      readFileSync: function (e, t) {
        var n = o(e),
          a = l.get(n) ?? new Uint8Array(),
          s = t?.encoding;
        return s === `utf8`
          ? r.decode(a)
          : s === `utf16`
            ? i(a)
            : a.buffer.slice(a.byteOffset, a.byteOffset + a.byteLength);
      },
      writeFileSync: function (e, t) {
        var n = o(e),
          r = s(n);
        (c.has(r) || this.createDirectorySync(r, !0), l.set(n, d(t)));
      },
      currentWorkingDirectory: function () {
        return u;
      },
    };
  }),
  dh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.kill = e.sendToStdin = e.spawn = void 0));
    function t() {
      throw Error(`valdi_cli ChildProcess is unavailable in web builds.`);
    }
    function n(e, n, r, i, a, o, s) {
      return t();
    }
    e.spawn = n;
    function r(e, n) {
      t();
    }
    e.sendToStdin = r;
    function i(e) {
      t();
    }
    e.kill = i;
  }),
  fh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserDeviceIntegrityService = e.createDeviceIntegrityService =
        void 0));
    var t = 0;
    function n() {
      return new r(globalThis);
    }
    e.createDeviceIntegrityService = n;
    var r = (function () {
      function e(e) {
        this.browser = e;
      }
      return (
        (e.prototype.prepare = function (e, n) {
          var r = this.browser.__valdiDeviceIntegrity;
          if (r === void 0)
            return (
              Promise.resolve().then(function () {
                n.onFailure({
                  message: `This browser does not provide first-party device integrity.`,
                });
              }),
              { cancel: function () {} }
            );
          var a = `integrity-${String(++t)}`,
            o = !0;
          return (
            r.prepare(a, e).then(
              function (e) {
                if (o) {
                  if (((o = !1), !i(e))) {
                    n.onFailure({
                      message: `First-party device integrity returned an invalid result.`,
                    });
                    return;
                  }
                  n.onSuccess(e);
                }
              },
              function () {
                o &&
                  ((o = !1),
                  n.onFailure({
                    message: `First-party device integrity could not be verified.`,
                  }));
              },
            ),
            {
              cancel: function () {
                o &&
                  ((o = !1),
                  r.cancel(a).catch(function () {
                    console.warn(
                      `The first-party device integrity operation could not be cancelled.`,
                    );
                  }));
              },
            }
          );
        }),
        e
      );
    })();
    e.BrowserDeviceIntegrityService = r;
    function i(e) {
      if (typeof e != `object` || !e || Array.isArray(e)) return !1;
      var t = e;
      return (
        Array.isArray(t.headerNames) &&
        Array.isArray(t.headerValues) &&
        t.headerNames.length === t.headerValues.length &&
        t.headerNames.every(function (e) {
          return typeof e == `string`;
        }) &&
        t.headerValues.every(function (e) {
          return typeof e == `string`;
        }) &&
        (t.bodyPatchJson === void 0 || typeof t.bodyPatchJson == `string`)
      );
    }
  }),
  ph = i((e) => {
    Object.defineProperty(e, "__esModule", { value: !0 });
  }),
  mh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserLocationService = e.createLocationService = void 0));
    var t = { enableHighAccuracy: !0, maximumAge: 3e4, timeout: 12e3 };
    function n() {
      return new r(globalThis);
    }
    e.createLocationService = n;
    var r = (function () {
      function e(e) {
        this.browser = e;
      }
      return (
        (e.prototype.getCurrentLocation = function (e) {
          var n = this.browser.navigator?.geolocation;
          if (n === void 0) {
            e.onFailure({ message: `Location is not supported by this host` });
            return;
          }
          n.getCurrentPosition(
            function (t) {
              e.onLocation({
                accuracyMeters: t.coords.accuracy,
                label: `Your location`,
                latitude: t.coords.latitude,
                longitude: t.coords.longitude,
                timestampMilliseconds: t.timestamp,
              });
            },
            function (t) {
              var n =
                t.code === t.PERMISSION_DENIED
                  ? `Location permission was denied. Showing the default map area instead.`
                  : `Your current location could not be determined. Try again.`;
              e.onFailure({ message: n });
            },
            t,
          );
        }),
        e
      );
    })();
    e.BrowserLocationService = r;
  }),
  hh = i((e) => {
    Object.defineProperty(e, "__esModule", { value: !0 });
  }),
  gh = i((e) => {
    var t =
        (e && e.__assign) ||
        function () {
          return (
            (t =
              Object.assign ||
              function (e) {
                for (var t, n = 1, r = arguments.length; n < r; n++)
                  for (var i in ((t = arguments[n]), t))
                    Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
                return e;
              }),
            t.apply(this, arguments)
          );
        },
      n =
        (e && e.__awaiter) ||
        function (e, t, n, r) {
          function i(e) {
            return e instanceof n
              ? e
              : new n(function (t) {
                  t(e);
                });
          }
          return new (n ||= Promise)(function (n, a) {
            function o(e) {
              try {
                c(r.next(e));
              } catch (e) {
                a(e);
              }
            }
            function s(e) {
              try {
                c(r.throw(e));
              } catch (e) {
                a(e);
              }
            }
            function c(e) {
              e.done ? n(e.value) : i(e.value).then(o, s);
            }
            c((r = r.apply(e, t || [])).next());
          });
        },
      r =
        (e && e.__generator) ||
        function (e, t) {
          var n = {
              label: 0,
              sent: function () {
                if (a[0] & 1) throw a[1];
                return a[1];
              },
              trys: [],
              ops: [],
            },
            r,
            i,
            a,
            o = { next: s(0), throw: s(1), return: s(2) };
          return (
            typeof Symbol == `function` &&
              (o[Symbol.iterator] = function () {
                return this;
              }),
            o
          );
          function s(e) {
            return function (t) {
              return c([e, t]);
            };
          }
          function c(s) {
            if (r) throw TypeError(`Generator is already executing.`);
            for (; o && ((o = 0), s[0] && (n = 0)), n; )
              try {
                if (
                  ((r = 1),
                  i &&
                    (a =
                      s[0] & 2
                        ? i.return
                        : s[0]
                          ? i.throw || ((a = i.return) && a.call(i), 0)
                          : i.next) &&
                    !(a = a.call(i, s[1])).done)
                )
                  return a;
                switch (((i = 0), a && (s = [s[0] & 2, a.value]), s[0])) {
                  case 0:
                  case 1:
                    a = s;
                    break;
                  case 4:
                    return (n.label++, { value: s[1], done: !1 });
                  case 5:
                    (n.label++, (i = s[1]), (s = [0]));
                    continue;
                  case 7:
                    ((s = n.ops.pop()), n.trys.pop());
                    continue;
                  default:
                    if (
                      ((a = n.trys),
                      !(a = a.length > 0 && a[a.length - 1]) &&
                        (s[0] === 6 || s[0] === 2))
                    ) {
                      n = 0;
                      continue;
                    }
                    if (s[0] === 3 && (!a || (s[1] > a[0] && s[1] < a[3]))) {
                      n.label = s[1];
                      break;
                    }
                    if (s[0] === 6 && n.label < a[1]) {
                      ((n.label = a[1]), (a = s));
                      break;
                    }
                    if (a && n.label < a[2]) {
                      ((n.label = a[2]), n.ops.push(s));
                      break;
                    }
                    (a[2] && n.ops.pop(), n.trys.pop());
                    continue;
                }
                s = t.call(e, n);
              } catch (e) {
                ((s = [6, e]), (i = 0));
              } finally {
                r = a = 0;
              }
            if (s[0] & 5) throw s[1];
            return { value: s[0] ? s[1] : void 0, done: !0 };
          }
        };
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserVoiceSessionClient = e.createVoiceService = void 0));
    var i = 12,
      a = 921600,
      o = 12e4,
      s = 32e3,
      c = 7,
      l = 67,
      u = 0,
      d = 1,
      f = 0,
      p = 1,
      m = 2,
      h = 3;
    function g(e) {
      var t = globalThis,
        n = {};
      return (
        e.requestHeaders.forEach(function (e) {
          n[e.name] = e.value;
        }),
        new y(new _(e.baseUrl, t), n, t)
      );
    }
    e.createVoiceService = g;
    var _ = (function () {
        function e(e, t) {
          ((this.baseUrl = e), (this.browser = t));
        }
        return (
          (e.prototype.post = function (e, t, i) {
            return n(this, void 0, void 0, function () {
              var n, a, o;
              return r(this, function (r) {
                switch (r.label) {
                  case 0:
                    if (this.browser.fetch === void 0)
                      throw Error(
                        `Voice requires a browser with network request support.`,
                      );
                    return [
                      4,
                      this.browser.fetch(
                        `${this.baseUrl.replace(/\/$/, ``)}${e}`,
                        { body: new Uint8Array(t), headers: i, method: `POST` },
                      ),
                    ];
                  case 1:
                    return (
                      (n = r.sent()),
                      (o = {}),
                      (a = Uint8Array.bind),
                      [4, n.arrayBuffer()]
                    );
                  case 2:
                    return [
                      2,
                      ((o.body = new (a.apply(Uint8Array, [
                        void 0,
                        r.sent(),
                      ]))()),
                      (o.statusCode = n.status),
                      o),
                    ];
                }
              });
            });
          }),
          e
        );
      })(),
      v = (function () {
        function e(e, t) {
          ((this.browser = e), (this.onAudioLevel = t));
        }
        return (
          (e.prototype.startInput = function (e) {
            ((this.input = this.createSource(e)), this.startSampling());
          }),
          (e.prototype.startOutput = function (e) {
            var t, n;
            ((t = this.output) == null || t.node.disconnect(),
              (n = this.output) == null || n.analyser.disconnect(),
              (this.output = this.createSource(e)),
              this.startSampling());
          }),
          (e.prototype.stop = function () {
            var e, t, n, r;
            (this.timer !== void 0 &&
              ((this.browser.clearInterval ?? clearInterval)(this.timer),
              (this.timer = void 0)),
              (e = this.input) == null || e.node.disconnect(),
              (t = this.input) == null || t.analyser.disconnect(),
              (n = this.output) == null || n.node.disconnect(),
              (r = this.output) == null || r.analyser.disconnect(),
              (this.input = void 0),
              (this.output = void 0));
            var i = this.context;
            ((this.context = void 0),
              i !== void 0 &&
                i.state !== `closed` &&
                i.close().catch(function (e) {
                  console.warn(
                    `Realtime voice audio metering could not close: ${T(e).message}`,
                  );
                }));
          }),
          (e.prototype.createSource = function (e) {
            var t =
              this.browser.AudioContext ?? this.browser.webkitAudioContext;
            if (t !== void 0)
              try {
                var n = this.context ?? new t();
                ((this.context = n),
                  n.state === `suspended` &&
                    n.resume().catch(function (e) {
                      console.warn(
                        `Realtime voice audio metering could not resume: ${T(e).message}`,
                      );
                    }));
                var r = n.createAnalyser();
                ((r.fftSize = 256), (r.smoothingTimeConstant = 0.5));
                var i = n.createMediaStreamSource(e);
                return (
                  i.connect(r),
                  {
                    analyser: r,
                    node: i,
                    samples: new Uint8Array(r.fftSize),
                    stream: e,
                  }
                );
              } catch (e) {
                console.warn(
                  `Realtime voice audio metering is unavailable: ${T(e).message}`,
                );
                return;
              }
          }),
          (e.prototype.startSampling = function () {
            var e = this;
            this.timer !== void 0 ||
              (this.input === void 0 && this.output === void 0) ||
              (this.timer = (this.browser.setInterval ?? setInterval)(
                function () {
                  e.onAudioLevel(
                    Math.max(e.readLevel(e.input), e.readLevel(e.output)),
                  );
                },
                l,
              ));
          }),
          (e.prototype.readLevel = function (e) {
            if (
              e === void 0 ||
              !e.stream.getAudioTracks().some(function (e) {
                return e.enabled;
              })
            )
              return 0;
            try {
              e.analyser.getByteTimeDomainData(e.samples);
              var t = 0;
              e.samples.forEach(function (e) {
                var n = (e - 128) / 128;
                t += n * n;
              });
              var n = Math.sqrt(t / e.samples.length) * c;
              return Math.min(1, n / (n + 1));
            } catch (e) {
              return (
                console.warn(
                  `Realtime voice audio metering could not read audio: ${T(e).message}`,
                ),
                0
              );
            }
          }),
          e
        );
      })(),
      y = (function () {
        function e(e, t, n) {
          ((this.client = e), (this.requestHeaders = t), (this.browser = n));
        }
        return (
          (e.prototype.getCapabilities = function () {
            var e =
              this.browser.navigator?.mediaDevices?.getUserMedia !== void 0;
            return {
              advancedVoice:
                e &&
                this.browser.RTCPeerConnection !== void 0 &&
                this.browser.fetch !== void 0,
              dictation:
                e &&
                this.browser.MediaRecorder !== void 0 &&
                this.browser.fetch !== void 0,
            };
          }),
          (e.prototype.start = function (e, t) {
            if (e.mode === u) {
              var n = new b(t, this.client, this.requestHeaders, this.browser);
              return (
                n.connect().catch(function (e) {
                  n.fail(T(e));
                }),
                n
              );
            }
            var r = new x(e, t, this.client, this.requestHeaders, this.browser);
            return (
              r.connect().catch(function (e) {
                r.fail(T(e));
              }),
              r
            );
          }),
          e
        );
      })();
    e.BrowserVoiceSessionClient = y;
    var b = (function () {
        function e(e, t, n, r) {
          ((this.callbacks = e),
            (this.client = t),
            (this.requestHeaders = n),
            (this.browser = r),
            (this.active = !0),
            (this.audioBytes = 0),
            (this.chunks = []),
            (this.finishing = !1));
        }
        return (
          (e.prototype.connect = function () {
            return n(this, void 0, void 0, function () {
              var e,
                t,
                n,
                i,
                c,
                l,
                u = this;
              return r(this, function (r) {
                switch (r.label) {
                  case 0:
                    if (
                      ((e = this.browser.navigator?.mediaDevices),
                      (t = this.browser.MediaRecorder),
                      e?.getUserMedia === void 0 || t === void 0)
                    )
                      throw Error(
                        `Dictation requires a browser with microphone and audio recording support.`,
                      );
                    return (
                      this.callbacks.onStatusChange(f),
                      (n = this),
                      [
                        4,
                        e.getUserMedia({
                          audio: { echoCancellation: !0, noiseSuppression: !0 },
                        }),
                      ]
                    );
                  case 1:
                    return (
                      (n.stream = r.sent()),
                      this.active
                        ? ((i = { audioBitsPerSecond: s }),
                          (c = [
                            `audio/webm;codecs=opus`,
                            `audio/mp4`,
                            `audio/ogg;codecs=opus`,
                          ].find(function (e) {
                            return t.isTypeSupported(e);
                          })),
                          c !== void 0 && (i.mimeType = c),
                          (l = new t(this.stream, i)),
                          (this.recorder = l),
                          l.addEventListener(`dataavailable`, function (e) {
                            if (u.active && e.data.size !== 0) {
                              if (
                                ((u.audioBytes += e.data.size),
                                u.audioBytes > a)
                              ) {
                                u.fail(
                                  Error(
                                    `Dictation is too long. Record a shorter message and try again.`,
                                  ),
                                );
                                return;
                              }
                              u.chunks.push(e.data);
                            }
                          }),
                          l.addEventListener(`error`, function (e) {
                            var t = e.error;
                            u.fail(
                              T(t ?? Error(`The microphone recording failed.`)),
                            );
                          }),
                          l.addEventListener(`stop`, function () {
                            u.active &&
                              u.finishing &&
                              u.uploadRecording().catch(function (e) {
                                return u.fail(T(e));
                              });
                          }),
                          l.start(250),
                          (this.recordingTimer = setTimeout(function () {
                            return u.finish();
                          }, o)),
                          this.callbacks.onStatusChange(p),
                          [2])
                        : (this.releaseResources(), [2])
                    );
                }
              });
            });
          }),
          (e.prototype.finish = function () {
            if (this.active && !this.finishing) {
              if (
                this.recorder === void 0 ||
                this.recorder.state === `inactive`
              ) {
                this.fail(
                  Error(
                    `There is no active dictation recording to transcribe.`,
                  ),
                );
                return;
              }
              ((this.finishing = !0),
                this.callbacks.onStatusChange(m),
                this.recorder.stop());
            }
          }),
          (e.prototype.setMuted = function (e) {
            var t;
            (t = this.stream) == null ||
              t.getAudioTracks().forEach(function (t) {
                t.enabled = !e;
              });
          }),
          (e.prototype.stop = function () {
            this.active && ((this.active = !1), this.releaseResources());
          }),
          (e.prototype.fail = function (e) {
            this.active &&
              ((this.active = !1),
              this.releaseResources(),
              this.callbacks.onError(w(e)));
          }),
          (e.prototype.uploadRecording = function () {
            return n(this, void 0, void 0, function () {
              var e, n, i, a, o, s;
              return r(this, function (r) {
                switch (r.label) {
                  case 0:
                    if (this.chunks.length === 0 || this.audioBytes === 0)
                      throw Error(
                        `No speech was recorded. Try dictating again.`,
                      );
                    return [
                      4,
                      Promise.all(
                        this.chunks.map(function (e) {
                          return e.arrayBuffer();
                        }),
                      ),
                    ];
                  case 1:
                    return (
                      (e = r.sent()),
                      (n = new Uint8Array(this.audioBytes)),
                      (i = 0),
                      e.forEach(function (e) {
                        var t = new Uint8Array(e);
                        (n.set(t, i), (i += t.length));
                      }),
                      this.active
                        ? ((a =
                            this.recorder?.mimeType ||
                            this.chunks[0]?.type ||
                            `audio/webm`),
                          [
                            4,
                            this.client.post(
                              `/api/voice/transcribe`,
                              n,
                              t(t({}, this.requestHeaders), {
                                "Content-Type": a,
                              }),
                            ),
                          ])
                        : [2]
                    );
                  case 2:
                    return (
                      (o = r.sent()),
                      this.active
                        ? ((s = S(o)),
                          this.callbacks.onUserTranscript(s),
                          (this.active = !1),
                          this.releaseResources(),
                          this.callbacks.onEnded(),
                          [2])
                        : [2]
                    );
                }
              });
            });
          }),
          (e.prototype.releaseResources = function () {
            var e, t;
            (this.recordingTimer !== void 0 &&
              (clearTimeout(this.recordingTimer),
              (this.recordingTimer = void 0)),
              this.recorder?.state !== `inactive` &&
                ((e = this.recorder) == null || e.stop()),
              (this.recorder = void 0),
              (t = this.stream) == null ||
                t.getTracks().forEach(function (e) {
                  return e.stop();
                }),
              (this.stream = void 0),
              (this.chunks.length = 0));
          }),
          e
        );
      })(),
      x = (function () {
        function e(e, t, n, r, i) {
          ((this.input = e),
            (this.callbacks = t),
            (this.client = n),
            (this.requestHeaders = r),
            (this.browser = i),
            (this.active = !0),
            (this.assistantTranscriptReceived = !1));
        }
        return (
          (e.prototype.connect = function () {
            return n(this, void 0, void 0, function () {
              var e,
                t,
                n,
                i,
                a,
                o,
                s,
                c,
                l,
                u,
                m,
                h,
                g,
                _ = this;
              return r(this, function (r) {
                switch (r.label) {
                  case 0:
                    if (
                      ((e = this.browser.navigator?.mediaDevices),
                      (t = this.browser.RTCPeerConnection),
                      e?.getUserMedia === void 0 ||
                        t === void 0 ||
                        this.browser.fetch === void 0)
                    )
                      throw Error(
                        `Voice requires a browser with microphone and WebRTC support.`,
                      );
                    return (
                      this.callbacks.onStatusChange(f),
                      (n = this),
                      [
                        4,
                        e.getUserMedia({
                          audio: { echoCancellation: !0, noiseSuppression: !0 },
                        }),
                      ]
                    );
                  case 1:
                    return (
                      (n.stream = r.sent()),
                      this.active
                        ? (this.input.mode === d &&
                            ((this.audioMeter = new v(this.browser, function (
                              e,
                            ) {
                              _.active && _.callbacks.onAudioLevel(e);
                            })),
                            this.audioMeter.startInput(this.stream)),
                          [4, this.requestCredential()])
                        : (this.releaseResources(), [2])
                    );
                  case 2:
                    return (
                      (i = r.sent()),
                      this.active
                        ? ((a = new t()),
                          (this.peer = a),
                          this.stream.getAudioTracks().forEach(function (e) {
                            a.addTrack(e, _.stream);
                          }),
                          (a.ontrack = function (e) {
                            return _.attachRemoteAudio(e);
                          }),
                          (a.onconnectionstatechange = function () {
                            a.connectionState === `failed` ||
                            a.connectionState === `disconnected`
                              ? _.fail(
                                  Error(
                                    `The voice connection was interrupted.`,
                                  ),
                                )
                              : a.connectionState === `closed` &&
                                _.active &&
                                _.end();
                          }),
                          (o = a.createDataChannel(`oai-events`)),
                          (this.channel = o),
                          (o.onopen = function () {
                            _.active &&
                              (_.sendConversationContext(o),
                              _.callbacks.onStatusChange(p));
                          }),
                          (o.onclose = function () {
                            _.active && _.end();
                          }),
                          (o.onerror = function () {
                            return _.fail(
                              Error(
                                `The voice data channel could not be opened.`,
                              ),
                            );
                          }),
                          (o.onmessage = function (e) {
                            try {
                              _.handleRealtimeEvent(JSON.parse(String(e.data)));
                            } catch (e) {
                              console.warn(
                                `Ignoring an invalid realtime voice event: ${T(e).message}`,
                              );
                            }
                          }),
                          [4, a.createOffer()])
                        : [2]
                    );
                  case 3:
                    return ((s = r.sent()), [4, a.setLocalDescription(s)]);
                  case 4:
                    if (
                      (r.sent(),
                      (c = a.localDescription?.sdp),
                      c === void 0 || c.length === 0)
                    )
                      throw Error(
                        `Voice setup failed because the browser did not provide an SDP offer.`,
                      );
                    return [
                      4,
                      this.browser.fetch(i.connectUrl, {
                        body: c,
                        headers: {
                          Authorization: `Bearer ${i.value}`,
                          "Content-Type": `application/sdp`,
                        },
                        method: `POST`,
                      }),
                    ];
                  case 5:
                    return ((l = r.sent()), l.ok ? [3, 7] : [4, l.text()]);
                  case 6:
                    throw (
                      (u = r.sent()),
                      Error(`Voice connection failed (${l.status}): ${u}`)
                    );
                  case 7:
                    return this.active
                      ? ((h = (m = a).setRemoteDescription),
                        (g = {}),
                        [4, l.text()])
                      : [2];
                  case 8:
                    return [
                      4,
                      h.apply(m, [
                        ((g.sdp = r.sent()), (g.type = `answer`), g),
                      ]),
                    ];
                  case 9:
                    return (r.sent(), [2]);
                }
              });
            });
          }),
          (e.prototype.setMuted = function (e) {
            var t;
            (t = this.stream) == null ||
              t.getAudioTracks().forEach(function (t) {
                t.enabled = !e;
              });
          }),
          (e.prototype.finish = function () {
            this.stop();
          }),
          (e.prototype.stop = function () {
            this.active && ((this.active = !1), this.releaseResources());
          }),
          (e.prototype.fail = function (e) {
            this.active &&
              ((this.active = !1),
              this.releaseResources(),
              this.callbacks.onError(w(e)));
          }),
          (e.prototype.end = function () {
            this.active &&
              ((this.active = !1),
              this.releaseResources(),
              this.callbacks.onEnded());
          }),
          (e.prototype.requestCredential = function () {
            return n(this, void 0, void 0, function () {
              var e, n;
              return r(this, function (r) {
                switch (r.label) {
                  case 0:
                    return (
                      (e = new TextEncoder().encode(
                        JSON.stringify({
                          mode:
                            this.input.mode === d ? `advanced` : `dictation`,
                        }),
                      )),
                      [
                        4,
                        this.client.post(
                          `/api/voice/session`,
                          e,
                          t(t({}, this.requestHeaders), {
                            "Content-Type": `application/json`,
                          }),
                        ),
                      ]
                    );
                  case 1:
                    return ((n = r.sent()), [2, C(n)]);
                }
              });
            });
          }),
          (e.prototype.attachRemoteAudio = function (e) {
            var t;
            if (this.input.mode === d && this.browser.Audio !== void 0) {
              var n = e.streams[0];
              if (n === void 0) {
                console.warn(
                  `The realtime voice connection returned an audio track without a media stream.`,
                );
                return;
              }
              (t = this.audioMeter) == null || t.startOutput(n);
              var r = this.audio ?? new this.browser.Audio();
              ((this.audio = r),
                (r.autoplay = !0),
                (r.srcObject = n),
                r.play().catch(function (e) {
                  console.warn(
                    `Realtime voice audio could not start: ${T(e).message}`,
                  );
                }));
            }
          }),
          (e.prototype.sendConversationContext = function (e) {
            this.input.mode === d &&
              this.input.messages.slice(-i).forEach(function (t) {
                t.content.trim().length !== 0 &&
                  e.send(
                    JSON.stringify({
                      item: {
                        content: [
                          {
                            text: t.content,
                            type: t.isAssistant ? `output_text` : `input_text`,
                          },
                        ],
                        role: t.isAssistant ? `assistant` : `user`,
                        type: `message`,
                      },
                      type: `conversation.item.create`,
                    }),
                  );
              });
          }),
          (e.prototype.handleRealtimeEvent = function (e) {
            if (this.active)
              switch (e.type) {
                case `conversation.item.input_audio_transcription.delta`:
                  typeof e.delta == `string` &&
                    e.delta.length > 0 &&
                    this.callbacks.onUserTranscriptDelta(e.delta);
                  return;
                case `conversation.item.input_audio_transcription.completed`:
                  typeof e.transcript == `string` &&
                    e.transcript.trim().length > 0 &&
                    this.callbacks.onUserTranscript(e.transcript.trim());
                  return;
                case `input_audio_buffer.speech_started`:
                  this.callbacks.onStatusChange(p);
                  return;
                case `response.created`:
                  ((this.assistantTranscriptReceived = !1),
                    this.callbacks.onStatusChange(m));
                  return;
                case `response.output_audio_transcript.delta`:
                case `response.audio_transcript.delta`:
                case `response.output_text.delta`:
                case `response.text.delta`:
                  typeof e.delta == `string` &&
                    e.delta.length > 0 &&
                    ((this.assistantTranscriptReceived = !0),
                    this.callbacks.onStatusChange(h),
                    this.callbacks.onAssistantTranscriptDelta(e.delta));
                  return;
                case `response.output_audio_transcript.done`:
                case `response.audio_transcript.done`:
                case `response.output_text.done`:
                case `response.text.done`:
                  !this.assistantTranscriptReceived &&
                    typeof e.transcript == `string` &&
                    e.transcript.length > 0 &&
                    ((this.assistantTranscriptReceived = !0),
                    this.callbacks.onAssistantTranscriptDelta(e.transcript));
                  return;
                case `response.done`:
                  if (e.response?.status === `failed`) {
                    var t = e.response.status_details?.error?.message;
                    this.fail(
                      Error(
                        typeof t == `string` ? t : `The voice response failed.`,
                      ),
                    );
                    return;
                  }
                  (this.callbacks.onAssistantTranscriptComplete(),
                    this.callbacks.onStatusChange(p));
                  return;
                case `error`:
                  var t = e.error?.message;
                  this.fail(
                    Error(
                      typeof t == `string`
                        ? t
                        : `The realtime voice session failed.`,
                    ),
                  );
                  return;
                default:
                  return;
              }
          }),
          (e.prototype.releaseResources = function () {
            var e, t;
            ((e = this.audioMeter) == null || e.stop(),
              (this.audioMeter = void 0));
            var n = this.channel;
            ((this.channel = void 0),
              n !== void 0 &&
                ((n.onclose = null),
                (n.onerror = null),
                (n.onmessage = null),
                (n.onopen = null),
                n.close()));
            var r = this.peer;
            ((this.peer = void 0),
              r !== void 0 &&
                ((r.onconnectionstatechange = null),
                (r.ontrack = null),
                r.close()),
              (t = this.stream) == null ||
                t.getTracks().forEach(function (e) {
                  return e.stop();
                }),
              (this.stream = void 0),
              this.audio !== void 0 &&
                (this.audio.pause(),
                (this.audio.srcObject = null),
                (this.audio = void 0)));
          }),
          e
        );
      })();
    function S(e) {
      var t = e.body === void 0 ? `` : new TextDecoder().decode(e.body);
      if (e.statusCode < 200 || e.statusCode >= 300)
        throw Error(
          `The local voice bridge could not transcribe the recording (${e.statusCode}): ${t}`,
        );
      var n;
      try {
        n = JSON.parse(t);
      } catch (e) {
        throw Error(
          `The local voice bridge returned invalid transcription JSON: ${T(e).message}`,
        );
      }
      if (typeof n != `object` || !n)
        throw Error(
          `The local voice bridge returned an invalid transcription.`,
        );
      var r = n.text;
      if (typeof r != `string` || r.trim().length === 0)
        throw Error(
          `The microphone recording did not contain recognizable speech.`,
        );
      return r.trim();
    }
    function C(e) {
      var t = e.body === void 0 ? `` : new TextDecoder().decode(e.body);
      if (e.statusCode < 200 || e.statusCode >= 300)
        throw Error(
          `The local voice bridge rejected session setup (${e.statusCode}): ${t}`,
        );
      var n;
      try {
        n = JSON.parse(t);
      } catch (e) {
        throw Error(
          `The local voice bridge returned invalid session JSON: ${T(e).message}`,
        );
      }
      if (typeof n != `object` || !n)
        throw Error(
          `The local voice bridge returned an invalid session credential.`,
        );
      var r = n;
      if (
        typeof r.connectUrl != `string` ||
        r.connectUrl.length === 0 ||
        typeof r.value != `string` ||
        r.value.length === 0
      )
        throw Error(
          `The local voice bridge did not return a complete ephemeral credential.`,
        );
      return { connectUrl: r.connectUrl, value: r.value };
    }
    function w(e) {
      return e.name === `NotAllowedError` || e.name === `SecurityError`
        ? {
            message: `Microphone permission was denied. Allow microphone access and try again.`,
          }
        : e.name === `NotFoundError`
          ? { message: `No microphone is available for voice input.` }
          : { message: e.message };
    }
    function T(e) {
      return e instanceof Error ? e : Error(String(e));
    }
  }),
  _h = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.VoiceSessionStatus = e.VoiceSessionMode = void 0));
    var t;
    (function (e) {
      ((e[(e.Dictation = 0)] = `Dictation`),
        (e[(e.Advanced = 1)] = `Advanced`));
    })(t || (e.VoiceSessionMode = t = {}));
    var n;
    (function (e) {
      ((e[(e.Connecting = 0)] = `Connecting`),
        (e[(e.Listening = 1)] = `Listening`),
        (e[(e.Thinking = 2)] = `Thinking`),
        (e[(e.Speaking = 3)] = `Speaking`));
    })(n || (e.VoiceSessionStatus = n = {}));
  }),
  vh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserFilePickerService = e.createFilePickerService = void 0));
    var t = 2,
      n = `application/octet-stream`;
    function r() {
      return new i(globalThis);
    }
    e.createFilePickerService = r;
    var i = (function () {
      function e(e) {
        this.browser = e;
      }
      return (
        (e.prototype.getCapabilities = function () {
          var e =
            this.browser.document?.body !== void 0 &&
            this.browser.document.createElement !== void 0 &&
            this.browser.FileReader !== void 0;
          return { camera: e, files: e, photos: e };
        }),
        (e.prototype.pickFiles = function (e, n) {
          var r = this.browser.document,
            i = this.browser.FileReader;
          if (r?.body === void 0 || i === void 0) {
            n.onFailure({
              message: `File attachments are not supported by this host`,
            });
            return;
          }
          var o = e.source === t,
            s = r.createElement(`input`);
          ((s.type = `file`),
            (s.accept = e.acceptedTypes.join(`,`)),
            (s.multiple = !o && e.maximumFiles > 1),
            (s.style.display = `none`),
            o && (s.capture = `environment`));
          var c = !1,
            l = function (e, t) {
              if (!c) {
                if (((c = !0), s.remove(), t !== void 0)) {
                  n.onFailure({ message: t.message });
                  return;
                }
                n.onFiles(e);
              }
            };
          (s.addEventListener(
            `change`,
            function () {
              var t = Array.from(s.files ?? []).slice(
                  0,
                  Math.max(0, e.maximumFiles),
                ),
                n = t.find(function (t) {
                  return t.size > e.maximumFileBytes;
                });
              if (n !== void 0) {
                l([], Error(`${n.name} exceeds the 20 MB attachment limit.`));
                return;
              }
              if (
                t.reduce(function (e, t) {
                  return e + t.size;
                }, 0) > e.maximumTotalBytes
              ) {
                l(
                  [],
                  Error(
                    `Selected files exceed the remaining 25 MB attachment limit.`,
                  ),
                );
                return;
              }
              Promise.all(
                t.map(function (e) {
                  return a(e, i);
                }),
              ).then(
                function (e) {
                  return l(e, void 0);
                },
                function (e) {
                  return l([], e instanceof Error ? e : Error(String(e)));
                },
              );
            },
            { once: !0 },
          ),
            s.addEventListener(
              `cancel`,
              function () {
                return l([], void 0);
              },
              { once: !0 },
            ),
            r.body.appendChild(s),
            s.click());
        }),
        e
      );
    })();
    e.BrowserFilePickerService = i;
    function a(e, t) {
      return new Promise(function (r, i) {
        var a = new t();
        (a.addEventListener(
          `load`,
          function () {
            if (typeof a.result != `string`) {
              i(Error(`Could not read ${e.name} as an attachment.`));
              return;
            }
            r({
              dataUrl: a.result,
              lastModified: e.lastModified,
              mimeType: e.type || n,
              name: e.name,
              size: e.size,
            });
          },
          { once: !0 },
        ),
          a.addEventListener(
            `error`,
            function () {
              return i(
                a.error ?? Error(`Could not read ${e.name} as an attachment.`),
              );
            },
            { once: !0 },
          ),
          a.addEventListener(
            `abort`,
            function () {
              return i(Error(`Reading ${e.name} was cancelled.`));
            },
            { once: !0 },
          ),
          a.readAsDataURL(e));
      });
    }
  }),
  yh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FilePickerSource = void 0));
    var t;
    (function (e) {
      ((e[(e.Files = 0)] = `Files`),
        (e[(e.Photos = 1)] = `Photos`),
        (e[(e.Camera = 2)] = `Camera`));
    })(t || (e.FilePickerSource = t = {}));
  }),
  bh = i((e) => {
    var t =
        (e && e.__assign) ||
        function () {
          return (
            (t =
              Object.assign ||
              function (e) {
                for (var t, n = 1, r = arguments.length; n < r; n++)
                  for (var i in ((t = arguments[n]), t))
                    Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
                return e;
              }),
            t.apply(this, arguments)
          );
        },
      n =
        (e && e.__spreadArray) ||
        function (e, t, n) {
          if (n || arguments.length === 2)
            for (var r = 0, i = t.length, a; r < i; r++)
              (a || !(r in t)) &&
                ((a ||= Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
          return e.concat(a || Array.prototype.slice.call(t));
        };
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.setPersistentStoreNative =
        e.persistentStoreNative =
        e.newPersistentStore =
        e.getPersistentStoreSnapshot =
        e.getPersistentStoreDiagnostics =
          void 0));
    var r = `valdi.persistence.v1:`,
      i = `${r}__availability_probe__`,
      a;
    (function (e) {
      ((e[(e.String = 0)] = `String`), (e[(e.Binary = 1)] = `Binary`));
    })((a ||= {}));
    var o = {
        batchedFlushes: 0,
        coalescedWrites: 0,
        durableStores: 0,
        evictions: 0,
        fallbackStores: 0,
        invalidEntries: 0,
        reads: 0,
        storageWrites: 0,
      },
      s = new ((function () {
        function e() {
          ((this.entries = new Map()), (this.orderedKeys = []));
        }
        return (
          Object.defineProperty(e.prototype, "length", {
            get: function () {
              return this.orderedKeys.length;
            },
            enumerable: !1,
            configurable: !0,
          }),
          (e.prototype.getItem = function (e) {
            return this.entries.get(e) ?? null;
          }),
          (e.prototype.key = function (e) {
            return this.orderedKeys[e] ?? null;
          }),
          (e.prototype.removeItem = function (e) {
            if (this.entries.delete(e)) {
              var t = this.orderedKeys.indexOf(e);
              t !== -1 && this.orderedKeys.splice(t, 1);
            }
          }),
          (e.prototype.setItem = function (e, t) {
            (this.entries.has(e) || this.orderedKeys.push(e),
              this.entries.set(e, t));
          }),
          e
        );
      })())(),
      c = new Map(),
      l = new WeakMap(),
      u = new Map(),
      d = new Map(),
      f = 0,
      p = 0,
      m = !1,
      h = !1;
    function g() {
      try {
        if (globalThis.localStorage === void 0)
          return (_(`localStorage is unavailable`), s);
        var e = globalThis.localStorage,
          t = l.get(e);
        if (t !== void 0) return t;
        try {
          var n = e.getItem(i);
          return (
            e.setItem(i, `1`),
            n === null ? e.removeItem(i) : e.setItem(i, n),
            l.set(e, e),
            e
          );
        } catch (t) {
          return (_(t), l.set(e, s), s);
        }
      } catch (e) {
        return (_(e), s);
      }
    }
    function _(e) {
      h ||
        ((h = !0),
        console.warn(
          `Valdi PersistentStore is using non-persistent memory because browser storage is unavailable: ${String(e)}`,
        ));
    }
    function v(e) {
      return e instanceof Error ? e.message : String(e);
    }
    function y(e) {
      Promise.resolve().then(e);
    }
    function b(e, t, r) {
      var i = d.get(e),
        a = i === void 0 ? [r] : n(n([], i.completions, !0), [r], !1);
      (i !== void 0 && (o.coalescedWrites++, d.delete(e)),
        d.set(e, { completions: a, run: t }),
        !m &&
          ((m = !0),
          y(function () {
            ((m = !1), o.batchedFlushes++);
            var e = [];
            (d.forEach(function (t) {
              return e.push(t);
            }),
              d.clear());
            for (var t = 0, n = e; t < n.length; t++) {
              var r = n[t],
                i = void 0;
              try {
                r.run();
              } catch (e) {
                i = v(e);
              }
              for (var a = 0, s = r.completions; a < s.length; a++) {
                var c = s[a];
                c(i);
              }
            }
          })));
    }
    function x() {
      return ((f = Math.max(f + 1, Date.now())), f);
    }
    function S(e) {
      for (var t = new Uint8Array(e), n = [], r = ``, i = 0; i < t.length; i++)
        ((r += String.fromCharCode(t[i])),
          r.length === 8192 && (n.push(r), (r = ``)));
      return (r !== `` && n.push(r), btoa(n.join(``)));
    }
    function C(e) {
      for (
        var t = atob(e), n = new Uint8Array(t.length), r = 0;
        r < t.length;
        r++
      )
        n[r] = t.charCodeAt(r);
      return n.buffer;
    }
    function w(e) {
      if (typeof e != `object` || !e) return !1;
      var t = e;
      return (
        typeof t.accessedAt == `number` &&
        Number.isFinite(t.accessedAt) &&
        (t.encoding === a.String || t.encoding === a.Binary) &&
        (t.expiresAt === void 0 ||
          (typeof t.expiresAt == `number` && Number.isFinite(t.expiresAt))) &&
        typeof t.value == `string` &&
        typeof t.weight == `number` &&
        Number.isFinite(t.weight) &&
        t.weight >= 0
      );
    }
    var T = (function () {
      function e(e, n, i, a, l, u, d) {
        if (
          ((this.disableBatchWrites = n),
          (this.maxWeight = a),
          (this.storeId = ++p),
          d === !0)
        )
          throw Error(
            `Encrypted PersistentStore is unavailable on web; provide a secure native host implementation.`,
          );
        if (i && (u === void 0 || u.trim() === ``))
          throw Error(
            `User-scoped PersistentStore requires an authenticated userId on web; provide userId or set deviceGlobal: true.`,
          );
        var f = i ? `user:${encodeURIComponent(u)}` : `device`;
        ((this.namespace = `${r}${f}:${encodeURIComponent(e)}:`),
          (this.backend = g()),
          (this.currentTimeSeconds = l),
          this.backend === s ? o.fallbackStores++ : o.durableStores++);
        var m = this.backend === s ? `memory` : `browser`;
        c.set(
          `${m}:${this.namespace}`,
          t(
            {
              backend: this.backend,
              name: e,
              namespace: this.namespace,
              scope: i ? `user` : `device`,
            },
            i ? { userId: u } : {},
          ),
        );
      }
      return (
        (e.prototype.store = function (e, t, n, r, i) {
          var o = this;
          this.scheduleWrite(
            e,
            function () {
              var i =
                  o.maxWeight > 0
                    ? o.ensureWeightedCacheState()
                    : o.currentWeightedCacheState(),
                s = typeof t == `string`,
                c = {
                  accessedAt: x(),
                  encoding: s ? a.String : a.Binary,
                  expiresAt:
                    n === void 0
                      ? void 0
                      : o.now() + Math.max(0, Math.floor(n)),
                  value: s ? t : S(t),
                  weight: Math.max(0, r ?? 0),
                };
              (o.writeEntry(e, c),
                i !== void 0 && o.rememberEntry(i, e, c),
                o.maxWeight > 0 && i !== void 0 && o.evictIfNeeded(i));
            },
            i,
          );
        }),
        (e.prototype.fetch = function (e, n, r) {
          var i = this;
          y(function () {
            try {
              var a =
                  i.maxWeight > 0
                    ? i.ensureWeightedCacheState()
                    : i.currentWeightedCacheState(),
                o = i.readEntry(e);
              if (o === void 0) {
                n(void 0, `not found`);
                return;
              }
              if (a !== void 0) {
                var s = t(t({}, o), { accessedAt: x() });
                (i.writeEntry(e, s), i.rememberEntry(a, e, s));
              }
              var c = i.decodeValue(o);
              n(
                r
                  ? typeof c == `string`
                    ? c
                    : new TextDecoder().decode(c)
                  : typeof c == `string`
                    ? new TextEncoder().encode(c).buffer
                    : c,
              );
            } catch (e) {
              n(void 0, v(e));
            }
          });
        }),
        (e.prototype.fetchAll = function (e) {
          var t = this;
          y(function () {
            var n = [];
            try {
              for (var r = 0, i = t.keys(); r < i.length; r++) {
                var a = i[r],
                  o = t.readEntry(a);
                o !== void 0 && n.push(a, t.decodeValue(o));
              }
            } catch (e) {
              console.warn(
                `Valdi PersistentStore could not enumerate a browser store: ${v(e)}`,
              );
            }
            e(n);
          });
        }),
        (e.prototype.exists = function (e, t) {
          var n = this;
          y(function () {
            try {
              t(n.readEntry(e) !== void 0);
            } catch (e) {
              (console.warn(
                `Valdi PersistentStore could not inspect a browser entry: ${v(e)}`,
              ),
                t(!1));
            }
          });
        }),
        (e.prototype.remove = function (e, t) {
          var n = this;
          this.scheduleWrite(
            e,
            function () {
              (n.backend.removeItem(n.storageKey(e)),
                n.forgetEntry(e),
                o.storageWrites++);
            },
            t,
          );
        }),
        (e.prototype.removeAll = function (e) {
          var t = this;
          this.scheduleWrite(
            `__remove_all__`,
            function () {
              for (var e = 0, n = t.keys(); e < n.length; e++) {
                var r = n[e];
                (t.backend.removeItem(t.storageKey(r)),
                  t.forgetEntry(r),
                  o.storageWrites++);
              }
            },
            e,
          );
        }),
        (e.prototype.setCurrentTime = function (e) {
          this.currentTimeSeconds = Math.floor(e);
          for (var t = 0, n = this.keys(); t < n.length; t++) {
            var r = n[t];
            this.readEntry(r);
          }
        }),
        (e.prototype.scheduleWrite = function (e, t, n) {
          if (!this.disableBatchWrites) {
            b(`${this.storeId}:${e}`, t, n);
            return;
          }
          y(function () {
            try {
              (t(), n());
            } catch (e) {
              n(v(e));
            }
          });
        }),
        (e.prototype.now = function () {
          return this.currentTimeSeconds ?? Math.floor(Date.now() / 1e3);
        }),
        (e.prototype.storageKey = function (e) {
          return `${this.namespace}${encodeURIComponent(e)}`;
        }),
        (e.prototype.keys = function () {
          for (var e = [], t = 0; t < this.backend.length; t++) {
            var n = this.backend.key(t);
            n?.startsWith(this.namespace) &&
              e.push(decodeURIComponent(n.substring(this.namespace.length)));
          }
          return e;
        }),
        (e.prototype.readEntry = function (e) {
          o.reads++;
          var t = this.storageKey(e),
            n = this.backend.getItem(t);
          if (n === null) {
            this.forgetEntry(e);
            return;
          }
          var r;
          try {
            r = JSON.parse(n);
          } catch (n) {
            (o.invalidEntries++,
              console.warn(
                `Valdi PersistentStore removed an invalid browser entry: ${v(n)}`,
              ),
              this.backend.removeItem(t),
              this.forgetEntry(e));
            return;
          }
          if (!w(r)) {
            (o.invalidEntries++,
              console.warn(
                `Valdi PersistentStore removed a browser entry with unsupported persistence metadata.`,
              ),
              this.backend.removeItem(t),
              this.forgetEntry(e));
            return;
          }
          if (r.expiresAt !== void 0 && this.now() >= r.expiresAt) {
            (this.backend.removeItem(t), this.forgetEntry(e));
            return;
          }
          return r;
        }),
        (e.prototype.decodeValue = function (e) {
          return e.encoding === a.Binary ? C(e.value) : e.value;
        }),
        (e.prototype.writeEntry = function (e, t) {
          (this.backend.setItem(this.storageKey(e), JSON.stringify(t)),
            o.storageWrites++);
        }),
        (e.prototype.currentWeightedCacheState = function () {
          var e = u.get(this.namespace);
          return e?.backend === this.backend ? e : void 0;
        }),
        (e.prototype.ensureWeightedCacheState = function () {
          var e = this.currentWeightedCacheState();
          if (e !== void 0) return e;
          var t = { backend: this.backend, entries: new Map(), totalWeight: 0 };
          u.set(this.namespace, t);
          for (var n = [], r = 0, i = this.keys(); r < i.length; r++) {
            var a = i[r],
              o = this.readEntry(a);
            o !== void 0 &&
              (n.push({ key: a, entry: o }), (f = Math.max(f, o.accessedAt)));
          }
          n.sort(function (e, t) {
            return e.entry.accessedAt - t.entry.accessedAt;
          });
          for (var s = 0, c = n; s < c.length; s++) {
            var l = c[s];
            (t.entries.set(l.key, l.entry), (t.totalWeight += l.entry.weight));
          }
          return t;
        }),
        (e.prototype.rememberEntry = function (e, t, n) {
          var r = e.entries.get(t);
          (r !== void 0 && ((e.totalWeight -= r.weight), e.entries.delete(t)),
            e.entries.set(t, n),
            (e.totalWeight += n.weight));
        }),
        (e.prototype.forgetEntry = function (e) {
          var t = this.currentWeightedCacheState(),
            n = t?.entries.get(e);
          t !== void 0 &&
            n !== void 0 &&
            (t.entries.delete(e), (t.totalWeight -= n.weight));
        }),
        (e.prototype.evictIfNeeded = function (e) {
          if (!(e.totalWeight <= this.maxWeight))
            for (var t = e.entries.keys(); e.totalWeight > this.maxWeight; ) {
              var n = t.next();
              if (n.done) break;
              var r = n.value,
                i = e.entries.get(r);
              i !== void 0 &&
                i.weight !== 0 &&
                (this.backend.removeItem(this.storageKey(r)),
                e.entries.delete(r),
                (e.totalWeight -= i.weight),
                o.evictions++,
                o.storageWrites++);
            }
        }),
        e
      );
    })();
    function E() {
      return t({}, o);
    }
    e.getPersistentStoreDiagnostics = E;
    function D() {
      var e = [];
      return (
        c.forEach(function (n) {
          var r = [],
            i;
          try {
            for (var a = 0; a < n.backend.length && r.length < 100; a++) {
              var o = n.backend.key(a);
              if (o !== null && o.startsWith(n.namespace)) {
                var c = n.backend.getItem(o);
                if (c !== null) {
                  var l = JSON.parse(c);
                  if (!w(l))
                    throw Error(`Unsupported persistence metadata for '${o}'.`);
                  r.push(
                    t(
                      t(
                        { encoding: l.encoding },
                        l.expiresAt === void 0
                          ? {}
                          : { expiresAt: l.expiresAt },
                      ),
                      {
                        key: decodeURIComponent(
                          o.substring(n.namespace.length),
                        ),
                        value: l.value,
                        weight: l.weight,
                      },
                    ),
                  );
                }
              }
            }
          } catch (e) {
            i = v(e);
          }
          e.push(
            t(
              t(
                t(
                  {
                    backend: n.backend === s ? `memory` : `browser`,
                    entries: r,
                  },
                  i === void 0 ? {} : { error: i },
                ),
                { name: n.name, scope: n.scope },
              ),
              n.userId === void 0 ? {} : { userId: n.userId },
            ),
          );
        }),
        { diagnostics: E(), stores: e }
      );
    }
    e.getPersistentStoreSnapshot = D;
    function O(e, t, n, r, i, a, o) {
      return new T(e, t, n, r, i, a, o);
    }
    ((e.newPersistentStore = O),
      (e.persistentStoreNative = O(`legacy`, !1, !1, 0, void 0, void 0, !1)));
    function k(t) {
      e.persistentStoreNative = t;
    }
    e.setPersistentStoreNative = k;
  }),
  xh = i((e) => {
    var t =
      (e && e.__assign) ||
      function () {
        return (
          (t =
            Object.assign ||
            function (e) {
              for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var i in ((t = arguments[n]), t))
                  Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
              return e;
            }),
          t.apply(this, arguments)
        );
      };
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.installOwlFirstPartyWorkerBridge = void 0));
    var n = `__valdiWebWorkerHostBridge`,
      r;
    (function (e) {
      ((e[(e.Request = 1)] = `Request`),
        (e[(e.Stream = 2)] = `Stream`),
        (e[(e.Cancel = 3)] = `Cancel`));
    })((r ||= {}));
    var i;
    (function (e) {
      ((e[(e.Result = 1)] = `Result`),
        (e[(e.Error = 2)] = `Error`),
        (e[(e.Data = 3)] = `Data`),
        (e[(e.Complete = 4)] = `Complete`));
    })((i ||= {}));
    var a = (function () {
      function e(e) {
        var t = this;
        ((this.port = e),
          (this.callbacks = new Map()),
          (this.pending = new Map()),
          (this.nextCommandId = 1),
          (e.onmessage = function (e) {
            return t.receive(e.data);
          }),
          e.start());
      }
      return (
        (e.prototype.cancel = function (e) {
          return (this.callbacks.delete(e), this.send(r.Cancel, e, void 0));
        }),
        (e.prototype.request = function (e, t) {
          return this.send(r.Request, e, t);
        }),
        (e.prototype.stream = function (e, t, n) {
          var i = this;
          return (
            this.callbacks.set(e, n),
            this.send(r.Stream, e, t).catch(function (t) {
              throw (i.callbacks.delete(e), t);
            })
          );
        }),
        (e.prototype.send = function (e, n, r) {
          var i = this,
            a = this.nextCommandId++;
          return new Promise(function (o, s) {
            i.pending.set(a, { resolve: o, reject: s });
            try {
              i.port.postMessage(
                t(
                  { commandId: a, operation: e, requestId: n },
                  r === void 0 ? {} : { request: r },
                ),
              );
            } catch (e) {
              (i.pending.delete(a),
                s(
                  e instanceof Error
                    ? e
                    : Error(`The first-party host request could not be sent.`),
                ));
            }
          });
        }),
        (e.prototype.receive = function (e) {
          var t;
          switch (e.kind) {
            case i.Data:
              e.requestId !== void 0 &&
                e.data !== void 0 &&
                ((t = this.callbacks.get(e.requestId)) == null ||
                  t.onData(e.data));
              return;
            case i.Complete:
              if (e.requestId !== void 0) {
                var n = this.callbacks.get(e.requestId);
                (this.callbacks.delete(e.requestId),
                  n?.onComplete(typeof e.value == `string` ? e.value : void 0));
              }
              return;
            case i.Result:
            case i.Error:
              if (e.commandId === void 0) return;
              var r = this.pending.get(e.commandId);
              if (r === void 0) return;
              (this.pending.delete(e.commandId),
                e.kind === i.Error
                  ? r.reject(
                      Error(
                        e.message ?? `The first-party host request failed.`,
                      ),
                    )
                  : r.resolve(e.value));
              return;
          }
        }),
        e
      );
    })();
    function o() {
      var e = globalThis;
      e.document === void 0 &&
        e.addEventListener !== void 0 &&
        e.addEventListener(`message`, function (t) {
          var r = t.data;
          r?.kind === n &&
            r.port !== void 0 &&
            (t.stopImmediatePropagation(),
            (e.__valdiDeviceIntegrity = new a(r.port)));
        });
    }
    e.installOwlFirstPartyWorkerBridge = o;
  }),
  Q = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.decodeOwlFirstPartyHTTPResponse =
        e.createOwlFirstPartyRequestId =
        e.findOwlFirstPartyHTTPBridge =
          void 0));
    var t = xh(),
      n =
        /^https:\/\/(?:[\da-z-]+\.)*(?:chatgpt\.com|openai\.com|chatgpt-staging\.com|openai-staging\.com)$/i,
      r = 0;
    (0, t.installOwlFirstPartyWorkerBridge)();
    function i(e) {
      var t;
      try {
        t = new URL(e);
      } catch {
        return;
      }
      if (
        n.test(t.origin) &&
        t.pathname.startsWith(`/backend-api/`) &&
        t.username === `` &&
        t.password === ``
      ) {
        var r = globalThis.__valdiDeviceIntegrity;
        if (
          r !== void 0 &&
          typeof r.cancel == `function` &&
          typeof r.request == `function` &&
          typeof r.stream == `function`
        )
          return r;
      }
    }
    e.findOwlFirstPartyHTTPBridge = i;
    function a() {
      return `http-${String(++r)}`;
    }
    e.createOwlFirstPartyRequestId = a;
    function o(e) {
      if (typeof e != `object` || !e || Array.isArray(e))
        throw Error(`The first-party HTTP host returned an invalid response.`);
      var t = e;
      if (
        typeof t.statusCode != `number` ||
        !Number.isInteger(t.statusCode) ||
        t.statusCode < 100 ||
        t.statusCode > 599 ||
        !Array.isArray(t.headerNames) ||
        !Array.isArray(t.headerValues) ||
        t.headerNames.length !== t.headerValues.length ||
        t.headerNames.some(function (e) {
          return typeof e != `string`;
        }) ||
        t.headerValues.some(function (e) {
          return typeof e != `string`;
        }) ||
        (t.body !== void 0 && !(t.body instanceof Uint8Array))
      )
        throw Error(`The first-party HTTP host returned an invalid response.`);
      return t;
    }
    e.decodeOwlFirstPartyHTTPResponse = o;
  }),
  Sh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.createServer = void 0));
    function t() {
      throw Error(`TCPSocket is not implemented for Valdi web.`);
    }
    e.createServer = t;
  }),
  Ch = i((e) => {
    var t =
      (e && e.__assign) ||
      function () {
        return (
          (t =
            Object.assign ||
            function (e) {
              for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var i in ((t = arguments[n]), t))
                  Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
              return e;
            }),
          t.apply(this, arguments)
        );
      };
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.performRequest = void 0));
    var n = Q();
    function r(e, r) {
      var i = !1,
        a = function (e, t) {
          if (!i) {
            i = !0;
            try {
              r(e, t);
            } catch {}
          }
        },
        o,
        s = (0, n.findOwlFirstPartyHTTPBridge)(e.url),
        c;
      if (typeof fetch == `function`) {
        try {
          typeof AbortController < `u` && (o = new AbortController());
        } catch {}
        var l = {};
        if (e.headers) {
          for (var u in e.headers)
            if (Object.prototype.hasOwnProperty.call(e.headers, u)) {
              var d = e.headers[u];
              typeof d == `string` && (l[u] = d);
            }
        }
        var f;
        if (e.body != null) {
          if (e.body instanceof Uint8Array) {
            var p = new Uint8Array(e.body.byteLength);
            (p.set(e.body), (f = p.buffer));
          } else
            typeof ArrayBuffer < `u` &&
              e.body instanceof ArrayBuffer &&
              (f = e.body);
        }
        (s === void 0
          ? fetch(e.url, {
              method: e.method,
              headers: l,
              body: f,
              signal: o?.signal,
            })
          : (function () {
              c = (0, n.createOwlFirstPartyRequestId)();
              var r = Object.keys(l);
              return s
                .request(
                  c,
                  t(t({}, f === void 0 ? {} : { body: new Uint8Array(f) }), {
                    headerNames: r,
                    headerValues: r.map(function (e) {
                      return l[e];
                    }),
                    method: e.method,
                    url: e.url,
                  }),
                )
                .then(function (e) {
                  var t = (0, n.decodeOwlFirstPartyHTTPResponse)(e),
                    r = new Headers();
                  t.headerNames.forEach(function (e, n) {
                    return r.append(e, t.headerValues[n]);
                  });
                  var i;
                  if (t.body !== void 0) {
                    var a = new Uint8Array(t.body.byteLength);
                    (a.set(t.body), (i = a.buffer));
                  }
                  return new Response(i, { headers: r, status: t.statusCode });
                });
            })()
        )
          .then(function (e) {
            var t = {};
            return (
              e.headers &&
                typeof e.headers.forEach == `function` &&
                e.headers.forEach(function (e, n) {
                  t[n] = e;
                }),
              e
                .arrayBuffer()
                .then(function (n) {
                  a(
                    {
                      headers: t,
                      statusCode: e.status,
                      body: new Uint8Array(n),
                    },
                    void 0,
                  );
                })
                .catch(function () {
                  a({ headers: t, statusCode: e.status }, void 0);
                })
            );
          })
          .catch(function (e) {
            a(void 0, e);
          });
      } else
        Promise.resolve().then(function () {
          return a(
            { headers: {}, statusCode: 200, body: new Uint8Array() },
            void 0,
          );
        });
      return function () {
        if (((i = !0), o))
          try {
            o.abort();
          } catch {}
        s !== void 0 &&
          c !== void 0 &&
          s.cancel(c).catch(function () {
            console.warn(
              `The first-party HTTP request could not be cancelled.`,
            );
          });
      };
    }
    e.performRequest = r;
  }),
  wh = i((e) => {
    var t =
        (e && e.__assign) ||
        function () {
          return (
            (t =
              Object.assign ||
              function (e) {
                for (var t, n = 1, r = arguments.length; n < r; n++)
                  for (var i in ((t = arguments[n]), t))
                    Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
                return e;
              }),
            t.apply(this, arguments)
          );
        },
      n =
        (e && e.__awaiter) ||
        function (e, t, n, r) {
          function i(e) {
            return e instanceof n
              ? e
              : new n(function (t) {
                  t(e);
                });
          }
          return new (n ||= Promise)(function (n, a) {
            function o(e) {
              try {
                c(r.next(e));
              } catch (e) {
                a(e);
              }
            }
            function s(e) {
              try {
                c(r.throw(e));
              } catch (e) {
                a(e);
              }
            }
            function c(e) {
              e.done ? n(e.value) : i(e.value).then(o, s);
            }
            c((r = r.apply(e, t || [])).next());
          });
        },
      r =
        (e && e.__generator) ||
        function (e, t) {
          var n = {
              label: 0,
              sent: function () {
                if (a[0] & 1) throw a[1];
                return a[1];
              },
              trys: [],
              ops: [],
            },
            r,
            i,
            a,
            o = { next: s(0), throw: s(1), return: s(2) };
          return (
            typeof Symbol == `function` &&
              (o[Symbol.iterator] = function () {
                return this;
              }),
            o
          );
          function s(e) {
            return function (t) {
              return c([e, t]);
            };
          }
          function c(s) {
            if (r) throw TypeError(`Generator is already executing.`);
            for (; o && ((o = 0), s[0] && (n = 0)), n; )
              try {
                if (
                  ((r = 1),
                  i &&
                    (a =
                      s[0] & 2
                        ? i.return
                        : s[0]
                          ? i.throw || ((a = i.return) && a.call(i), 0)
                          : i.next) &&
                    !(a = a.call(i, s[1])).done)
                )
                  return a;
                switch (((i = 0), a && (s = [s[0] & 2, a.value]), s[0])) {
                  case 0:
                  case 1:
                    a = s;
                    break;
                  case 4:
                    return (n.label++, { value: s[1], done: !1 });
                  case 5:
                    (n.label++, (i = s[1]), (s = [0]));
                    continue;
                  case 7:
                    ((s = n.ops.pop()), n.trys.pop());
                    continue;
                  default:
                    if (
                      ((a = n.trys),
                      !(a = a.length > 0 && a[a.length - 1]) &&
                        (s[0] === 6 || s[0] === 2))
                    ) {
                      n = 0;
                      continue;
                    }
                    if (s[0] === 3 && (!a || (s[1] > a[0] && s[1] < a[3]))) {
                      n.label = s[1];
                      break;
                    }
                    if (s[0] === 6 && n.label < a[1]) {
                      ((n.label = a[1]), (a = s));
                      break;
                    }
                    if (a && n.label < a[2]) {
                      ((n.label = a[2]), n.ops.push(s));
                      break;
                    }
                    (a[2] && n.ops.pop(), n.trys.pop());
                    continue;
                }
                s = t.call(e, n);
              } catch (e) {
                ((s = [6, e]), (i = 0));
              } finally {
                r = a = 0;
              }
            if (s[0] & 5) throw s[1];
            return { value: s[0] ? s[1] : void 0, done: !0 };
          }
        };
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.startStreamingRequest = void 0));
    var i = Q(),
      a = (function () {
        function e(e, t, n, r, a, o) {
          ((this.listener = e),
            (this.active = !0),
            (this.abortController = new AbortController()),
            (this.owlBridge = (0, i.findOwlFirstPartyHTTPBridge)(t)));
          for (
            var s = new Headers(), c = Math.min(r.length, a.length), l = 0;
            l < c;
            l++
          )
            s.append(r[l], a[l]);
          this.perform(t, n, s, o);
        }
        return (
          (e.prototype.cancel = function () {
            this.active &&
              ((this.active = !1),
              this.abortController.abort(),
              this.owlBridge !== void 0 &&
                this.owlRequestId !== void 0 &&
                this.owlBridge.cancel(this.owlRequestId).catch(function () {
                  console.warn(
                    `The first-party conversation stream could not be cancelled.`,
                  );
                }));
          }),
          (e.prototype.perform = function (e, a, o, s) {
            return n(this, void 0, void 0, function () {
              var n,
                c,
                l,
                u,
                d,
                f,
                p,
                m,
                h,
                g,
                _,
                v,
                y,
                b,
                x,
                S,
                C = this;
              return r(this, function (r) {
                switch (r.label) {
                  case 0:
                    return (
                      r.trys.push([0, 10, , 11]),
                      this.owlBridge === void 0
                        ? [3, 2]
                        : ((n = (0, i.createOwlFirstPartyRequestId)()),
                          (this.owlRequestId = n),
                          (c = []),
                          (l = []),
                          o.forEach(function (e, t) {
                            (c.push(t), l.push(e));
                          }),
                          (d = i.decodeOwlFirstPartyHTTPResponse),
                          [
                            4,
                            this.owlBridge.stream(
                              n,
                              t(t({}, s === void 0 ? {} : { body: s }), {
                                headerNames: c,
                                headerValues: l,
                                method: a,
                                url: e,
                              }),
                              {
                                onComplete: function (e) {
                                  C.active &&
                                    ((C.active = !1), C.listener.onComplete(e));
                                },
                                onData: function (e) {
                                  C.active &&
                                    e.length > 0 &&
                                    C.listener.onData(e);
                                },
                              },
                            ),
                          ])
                    );
                  case 1:
                    return (
                      (u = d.apply(void 0, [r.sent()])),
                      this.active &&
                        this.listener.onResponse(
                          u.statusCode,
                          u.headerNames,
                          u.headerValues,
                        ),
                      [2]
                    );
                  case 2:
                    return (
                      (f = void 0),
                      s !== void 0 &&
                        ((p = new Uint8Array(s.byteLength)),
                        p.set(s),
                        (f = p.buffer)),
                      [
                        4,
                        fetch(e, {
                          method: a,
                          headers: o,
                          body: f,
                          signal: this.abortController.signal,
                        }),
                      ]
                    );
                  case 3:
                    if (((m = r.sent()), !this.active)) return [2];
                    if (
                      ((h = []),
                      (g = []),
                      m.headers.forEach(function (e, t) {
                        (h.push(t), g.push(e));
                      }),
                      this.listener.onResponse(m.status, h, g),
                      !m.body)
                    )
                      return [3, 7];
                    ((_ = m.body.getReader()), (r.label = 4));
                  case 4:
                    return this.active ? [4, _.read()] : [3, 6];
                  case 5:
                    return (
                      (v = r.sent()),
                      v.done
                        ? [3, 6]
                        : (v.value.length > 0 && this.listener.onData(v.value),
                          [3, 4])
                    );
                  case 6:
                    return [3, 9];
                  case 7:
                    return ((b = Uint8Array.bind), [4, m.arrayBuffer()]);
                  case 8:
                    ((y = new (b.apply(Uint8Array, [void 0, r.sent()]))()),
                      this.active && y.length > 0 && this.listener.onData(y),
                      (r.label = 9));
                  case 9:
                    return (
                      this.active &&
                        ((this.active = !1), this.listener.onComplete(void 0)),
                      [3, 11]
                    );
                  case 10:
                    return (
                      (x = r.sent()),
                      this.active
                        ? ((this.active = !1),
                          (S = x instanceof Error ? x.message : String(x)),
                          this.listener.onComplete(S),
                          [3, 11])
                        : [2]
                    );
                  case 11:
                    return [2];
                }
              });
            });
          }),
          e
        );
      })();
    function o(e, t, n, r, i, o) {
      return new a(o, e, t, n, r, i);
    }
    e.startStreamingRequest = o;
  }),
  Th = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.gunzipUtf8WithLimit = e.gunzipUtf8 = void 0));
    function t(e) {
      throw Error(
        `Compressed widget state inflation is not implemented for Valdi web.`,
      );
    }
    e.gunzipUtf8 = t;
    function n(e, t) {
      throw Error(
        `Compressed widget state inflation is not implemented for Valdi web.`,
      );
    }
    e.gunzipUtf8WithLimit = n;
  }),
  Eh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.installValdiMetricsService = void 0));
    function t(e) {}
    e.installValdiMetricsService = t;
  }),
  Dh = i((e) => {
    Object.defineProperty(e, "__esModule", { value: !0 });
  }),
  Oh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.saveMobileFile = void 0));
    function t(e, t) {
      try {
        var n = new Blob([e.bytes], { type: e.mimeType }),
          r = URL.createObjectURL(n),
          i = document.createElement(`a`);
        ((i.href = r),
          (i.download = e.filename),
          (i.style.display = `none`),
          document.body.appendChild(i),
          i.click(),
          i.remove(),
          URL.revokeObjectURL(r),
          t({ saved: !0 }, void 0));
      } catch (e) {
        t(void 0, e instanceof Error ? e.message : String(e));
      }
    }
    e.saveMobileFile = t;
  }),
  kh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.openPlatformBrowser = void 0));
    function t(e, t) {
      (window.open(e, `_blank`, `noopener,noreferrer`), t(!0, void 0));
    }
    e.openPlatformBrowser = t;
  }),
  Ah = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.createNativeController = void 0));
    var t = 512e3,
      n = (function () {
        function e() {
          var e = this;
          ((this.loading = !1),
            (this.handleFrameLoad = function () {
              var t;
              ((e.loading = !1),
                (t = e.listener) == null || t.onLoadCompleted());
            }),
            (this.handleFrameError = function () {
              var t;
              ((e.loading = !1),
                (t = e.listener) == null ||
                  t.onLoadFailed(
                    `The sandboxed browser WebView could not load its content.`,
                  ));
            }),
            (this.handleWindowMessage = function (n) {
              var r,
                i = e.frame?.contentWindow;
              if (i != null && n.source === i) {
                var a;
                try {
                  a =
                    typeof n.data == `string` ? n.data : JSON.stringify(n.data);
                } catch (e) {
                  console.warn(
                    `Ignored an unserializable sandboxed WebView message: ${String(e)}`,
                  );
                  return;
                }
                if (typeof a != `string` || a.length > t) {
                  console.warn(
                    `Ignored an invalid or oversized sandboxed WebView message.`,
                  );
                  return;
                }
                (r = e.listener) == null || r.onMessage(a);
              }
            }));
        }
        return (
          (e.prototype.attachWebView = function (e) {
            this.frame !== e &&
              (this.frame !== void 0 && this.detachWebView(this.frame),
              (this.frame = e),
              e.addEventListener(`load`, this.handleFrameLoad),
              e.addEventListener(`error`, this.handleFrameError),
              window.addEventListener(`message`, this.handleWindowMessage),
              this.request !== void 0 && this.applyRequest(this.request));
          }),
          (e.prototype.detachWebView = function (e) {
            this.frame === e &&
              (e.removeEventListener(`load`, this.handleFrameLoad),
              e.removeEventListener(`error`, this.handleFrameError),
              window.removeEventListener(`message`, this.handleWindowMessage),
              (this.frame = void 0));
          }),
          (e.prototype.load = function (e) {
            ((this.request = e),
              (this.loading = !0),
              this.frame !== void 0 && this.applyRequest(e));
          }),
          (e.prototype.reload = function () {
            this.request !== void 0 && this.load(this.request);
          }),
          (e.prototype.stopLoading = function () {
            ((this.loading = !1),
              this.frame !== void 0 &&
                (this.frame.removeAttribute(`srcdoc`),
                (this.frame.src = `about:blank`)));
          }),
          (e.prototype.getState = function () {
            return Promise.resolve({
              canGoBack: !1,
              canGoForward: !1,
              loading: this.loading,
            });
          }),
          (e.prototype.goBack = function () {
            console.warn(
              `Sandboxed browser WebViews do not expose cross-origin navigation history.`,
            );
          }),
          (e.prototype.goForward = function () {
            console.warn(
              `Sandboxed browser WebViews do not expose cross-origin navigation history.`,
            );
          }),
          (e.prototype.postMessageToDocument = function (e) {
            var t;
            (t = this.frame?.contentWindow) == null || t.postMessage(e, `*`);
          }),
          (e.prototype.evaluateJavaScript = function (e, t) {
            var n = `JavaScript injection is unavailable for opaque-origin sandboxed browser WebViews.`;
            (console.warn(n), t?.({ errorMessage: n }));
          }),
          (e.prototype.setListener = function (e) {
            this.listener = e;
          }),
          (e.prototype.dispose = function () {
            (this.frame !== void 0 && this.detachWebView(this.frame),
              (this.listener = void 0),
              (this.request = void 0));
          }),
          (e.prototype.applyRequest = function (e) {
            var t,
              n = this.frame;
            if (n !== void 0) {
              if (
                (e.allowsFullscreenContent === !0
                  ? n.setAttribute(`allowfullscreen`, `true`)
                  : n.removeAttribute(`allowfullscreen`),
                e.html !== void 0)
              ) {
                (n.removeAttribute(`src`), (n.srcdoc = e.html));
                return;
              }
              if (e.url !== void 0) {
                (n.removeAttribute(`srcdoc`), (n.src = e.url));
                return;
              }
              ((this.loading = !1),
                (t = this.listener) == null ||
                  t.onLoadFailed(
                    `The browser WebView request must contain HTML or a URL.`,
                  ));
            }
          }),
          e
        );
      })();
    function r() {
      return new n();
    }
    e.createNativeController = r;
  }),
  jh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.presentPlatformAlert = void 0));
    var t = 1,
      n = 2,
      r,
      i = 0;
    function a(e, n) {
      if (r !== void 0) {
        n(void 0, `A platform alert is already being presented`);
        return;
      }
      if (typeof document > `u` || document.body === null) {
        n(void 0, `Platform alert presentation requires a browser document`);
        return;
      }
      var a =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : void 0,
        u = `valdi-platform-alert-${String(++i)}`,
        d = e.actions.find(function (e) {
          return e.role === t;
        }),
        f = o(),
        p = s(u),
        m = document.createElement(`h2`);
      if (
        ((m.id = `${u}-title`),
        (m.textContent = e.title),
        Object.assign(m.style, {
          fontSize: `18px`,
          fontWeight: `600`,
          lineHeight: `24px`,
          margin: `0`,
        }),
        p.appendChild(m),
        e.message !== void 0 && e.message.length > 0)
      ) {
        var h = document.createElement(`p`);
        ((h.id = `${u}-description`),
          (h.textContent = e.message),
          Object.assign(h.style, {
            color: `inherit`,
            fontSize: `14px`,
            lineHeight: `21px`,
            margin: `10px 0 0`,
            opacity: `0.76`,
          }),
          p.setAttribute(`aria-describedby`, h.id),
          p.appendChild(h));
      }
      var g = document.createElement(`div`);
      Object.assign(g.style, {
        display: `flex`,
        flexWrap: `wrap`,
        gap: `10px`,
        justifyContent: `flex-end`,
        marginTop: `22px`,
      });
      var _ = !1,
        v = function (e) {
          _ ||
            ((_ = !0),
            document.removeEventListener(`keydown`, y, !0),
            f.remove(),
            (r = void 0),
            a?.focus(),
            n(e, void 0));
        },
        y = function (e) {
          if (e.key === `Escape`) {
            (e.preventDefault(), v(d?.id));
            return;
          }
          e.key === `Tab` && l(e, p);
        };
      (e.actions.forEach(function (e) {
        var t = c(e);
        (t.addEventListener(`click`, function () {
          return v(e.id);
        }),
          g.appendChild(t));
      }),
        p.appendChild(g),
        f.appendChild(p),
        f.addEventListener(`click`, function (e) {
          e.target === f && v(d?.id);
        }),
        (r = { dismiss: v }),
        document.addEventListener(`keydown`, y, !0),
        document.body.appendChild(f));
      var b =
        e.actions.find(function (e) {
          return e.role !== t;
        }) ?? e.actions[0];
      Array.from(g.querySelectorAll(`button`))
        .find(function (e) {
          return e.dataset.actionId === b?.id;
        })
        ?.focus();
    }
    e.presentPlatformAlert = a;
    function o() {
      var e = document.createElement(`div`);
      return (
        e.setAttribute(`data-valdi-platform-alert-overlay`, ``),
        Object.assign(e.style, {
          alignItems: `center`,
          backgroundColor: `rgba(0, 0, 0, 0.46)`,
          display: `flex`,
          inset: `0`,
          justifyContent: `center`,
          padding: `20px`,
          position: `fixed`,
          zIndex: `2147483647`,
        }),
        e
      );
    }
    function s(e) {
      var t = document.createElement(`div`);
      (t.setAttribute(`role`, `alertdialog`),
        t.setAttribute(`aria-modal`, `true`),
        t.setAttribute(`aria-labelledby`, `${e}-title`));
      var n =
        typeof window < `u` &&
        window.matchMedia?.call(window, `(prefers-color-scheme: dark)`)
          .matches === !0;
      return (
        Object.assign(t.style, {
          backgroundColor: n ? `#212121` : `#ffffff`,
          borderRadius: `18px`,
          boxShadow: `0 24px 64px rgba(0, 0, 0, 0.24)`,
          boxSizing: `border-box`,
          color: n ? `#f5f5f5` : `#0d0d0d`,
          fontFamily: `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`,
          maxWidth: `420px`,
          padding: `22px`,
          width: `100%`,
        }),
        t
      );
    }
    function c(e) {
      var r = document.createElement(`button`);
      ((r.type = `button`),
        (r.dataset.actionId = e.id),
        (r.textContent = e.title));
      var i = e.role === n,
        a = e.role === t;
      return (
        Object.assign(r.style, {
          backgroundColor: i ? `#d92d20` : a ? `transparent` : `#0d0d0d`,
          border: a
            ? `1px solid rgba(128, 128, 128, 0.35)`
            : `1px solid transparent`,
          borderRadius: `999px`,
          color: i || !a ? `#ffffff` : `inherit`,
          cursor: `pointer`,
          fontSize: `14px`,
          fontWeight: `600`,
          minHeight: `38px`,
          padding: `0 16px`,
        }),
        r
      );
    }
    function l(e, t) {
      var n = Array.from(t.querySelectorAll(`button`));
      if (n.length !== 0) {
        var r = n[0],
          i = n[n.length - 1];
        e.shiftKey && document.activeElement === r
          ? (e.preventDefault(), i.focus())
          : !e.shiftKey &&
            document.activeElement === i &&
            (e.preventDefault(), r.focus());
      }
    }
  }),
  Mh = i((e) => {
    var t =
        (e && e.__awaiter) ||
        function (e, t, n, r) {
          function i(e) {
            return e instanceof n
              ? e
              : new n(function (t) {
                  t(e);
                });
          }
          return new (n ||= Promise)(function (n, a) {
            function o(e) {
              try {
                c(r.next(e));
              } catch (e) {
                a(e);
              }
            }
            function s(e) {
              try {
                c(r.throw(e));
              } catch (e) {
                a(e);
              }
            }
            function c(e) {
              e.done ? n(e.value) : i(e.value).then(o, s);
            }
            c((r = r.apply(e, t || [])).next());
          });
        },
      n =
        (e && e.__generator) ||
        function (e, t) {
          var n = {
              label: 0,
              sent: function () {
                if (a[0] & 1) throw a[1];
                return a[1];
              },
              trys: [],
              ops: [],
            },
            r,
            i,
            a,
            o = { next: s(0), throw: s(1), return: s(2) };
          return (
            typeof Symbol == `function` &&
              (o[Symbol.iterator] = function () {
                return this;
              }),
            o
          );
          function s(e) {
            return function (t) {
              return c([e, t]);
            };
          }
          function c(s) {
            if (r) throw TypeError(`Generator is already executing.`);
            for (; o && ((o = 0), s[0] && (n = 0)), n; )
              try {
                if (
                  ((r = 1),
                  i &&
                    (a =
                      s[0] & 2
                        ? i.return
                        : s[0]
                          ? i.throw || ((a = i.return) && a.call(i), 0)
                          : i.next) &&
                    !(a = a.call(i, s[1])).done)
                )
                  return a;
                switch (((i = 0), a && (s = [s[0] & 2, a.value]), s[0])) {
                  case 0:
                  case 1:
                    a = s;
                    break;
                  case 4:
                    return (n.label++, { value: s[1], done: !1 });
                  case 5:
                    (n.label++, (i = s[1]), (s = [0]));
                    continue;
                  case 7:
                    ((s = n.ops.pop()), n.trys.pop());
                    continue;
                  default:
                    if (
                      ((a = n.trys),
                      !(a = a.length > 0 && a[a.length - 1]) &&
                        (s[0] === 6 || s[0] === 2))
                    ) {
                      n = 0;
                      continue;
                    }
                    if (s[0] === 3 && (!a || (s[1] > a[0] && s[1] < a[3]))) {
                      n.label = s[1];
                      break;
                    }
                    if (s[0] === 6 && n.label < a[1]) {
                      ((n.label = a[1]), (a = s));
                      break;
                    }
                    if (a && n.label < a[2]) {
                      ((n.label = a[2]), n.ops.push(s));
                      break;
                    }
                    (a[2] && n.ops.pop(), n.trys.pop());
                    continue;
                }
                s = t.call(e, n);
              } catch (e) {
                ((s = [6, e]), (i = 0));
              } finally {
                r = a = 0;
              }
            if (s[0] & 5) throw s[1];
            return { value: s[0] ? s[1] : void 0, done: !0 };
          }
        };
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserDILMapView = void 0));
    var r = `v3.18.0`,
      i = `https://api.mapbox.com/mapbox-gl-js/${r}/mapbox-gl.js`,
      a = `https://api.mapbox.com/mapbox-gl-js/${r}/mapbox-gl.css`,
      o = `mapbox://styles/oai-data/cmk79jyx4003001r05n5kfi00`,
      s = `mapbox://styles/oai-data/cmkycbw49005e01skfrn19pqb`,
      c = `dil-map-routes`,
      l = `dil-map-route-lines`,
      u = {
        center: { latitude: 37.769, longitude: -122.404 },
        fitBounds: !1,
        zoom: 12,
      },
      d;
    e.BrowserDILMapView = (function () {
      function e(e) {
        var t = this;
        ((this.container = e),
          (this.markerViews = new Map()),
          (this.bottomPadding = 0),
          (this.darkTheme = !1),
          (this.destroyed = !1),
          (this.fitBoundsRequestKey = -1),
          (this.interactive = !0),
          (this.markers = []),
          (this.processedNearbySearchKey = -1),
          (this.ready = !1),
          (this.routes = []),
          (this.status = {
            status: `loading`,
            message: `Loading the interactive map…`,
          }),
          (this.viewport = u),
          (this.handleMapLoaded = function (e) {
            t.destroyed ||
              ((t.ready = !0),
              t.setStatus({ status: `ready` }),
              t.renderRoutes(),
              t.renderMarkers(),
              t.applyViewport(),
              t.startNearbySearch());
          }),
          (this.handleMapError = function (e) {
            t.ready ||
              t.setStatus({
                status: `error`,
                message: `Map tiles are unavailable. Place cards still work.`,
              });
          }),
          (this.handleMapClicked = function (e) {
            var n;
            t.ready &&
              t.interactive &&
              ((n = t.onMapClick) == null || n.call(t));
          }),
          (this.handleStyleChanged = function (e) {
            t.ready && t.renderRoutes();
          }),
          (this.handleViewportChanged = function (e) {
            var n = t.map;
            if (n !== void 0 && t.ready && t.onViewportChange !== void 0) {
              var r = n.getBounds(),
                i = n.getCenter(),
                a = r.getNorthEast(),
                o = r.getSouthWest(),
                s =
                  typeof e == `object` &&
                  !!e &&
                  `originalEvent` in e &&
                  e.originalEvent !== void 0;
              t.onViewportChange({
                isUserInitiated: s,
                latitude: i.lat,
                latitudeSpan: Math.abs(a.lat - o.lat),
                longitude: i.lng,
                longitudeSpan: Math.abs(a.lng - o.lng),
                zoom: n.getZoom(),
              });
            }
          }),
          e.setAttribute(`role`, `application`),
          e.setAttribute(`aria-label`, `Interactive places map`),
          Object.assign(e.style, {
            background: `var(--oai-bg-secondary, #f3f3f3)`,
            height: `100%`,
            isolation: `isolate`,
            overflow: `hidden`,
            position: `relative`,
            width: `100%`,
          }),
          (this.mapContainer = document.createElement(`div`)),
          Object.assign(this.mapContainer.style, {
            height: `100%`,
            inset: `0`,
            position: `absolute`,
            width: `100%`,
          }),
          (this.overlay = document.createElement(`div`)),
          this.overlay.setAttribute(`aria-live`, `polite`),
          this.overlay.setAttribute(`role`, `status`),
          Object.assign(this.overlay.style, {
            alignItems: `center`,
            color: `var(--oai-text-secondary, #5d5d5d)`,
            display: `flex`,
            font: `500 14px system-ui, sans-serif`,
            inset: `0`,
            justifyContent: `center`,
            padding: `24px`,
            pointerEvents: `none`,
            position: `absolute`,
            textAlign: `center`,
          }),
          e.append(this.mapContainer, this.overlay),
          this.updateOverlay(),
          this.initialize());
      }
      return (
        (e.prototype.changeAttribute = function (e, t) {
          var n;
          switch (e) {
            case `bottomPadding`:
              var r =
                typeof t == `number` && Number.isFinite(t) ? Math.max(0, t) : 0;
              r !== this.bottomPadding &&
                ((this.bottomPadding = r), this.applyViewport());
              return;
            case `darkTheme`:
              this.setDarkTheme(t === !0);
              return;
            case `focusedMarkerId`:
              var i = typeof t == `string` ? t : void 0;
              i !== this.focusedMarkerId &&
                ((this.focusedMarkerId = i), this.focusMarker());
              return;
            case `fitBoundsRequestKey`:
              typeof t == `number` &&
                Number.isFinite(t) &&
                t !== this.fitBoundsRequestKey &&
                ((this.fitBoundsRequestKey = t), this.applyViewport());
              return;
            case `interactive`:
              this.interactive = t !== !1;
              return;
            case `markers`:
              var a = Array.isArray(t) ? t : [];
              p(this.markers, a) || ((this.markers = a), this.renderMarkers());
              return;
            case `nearbySearchRequest`:
              ((this.nearbySearchRequest = f(t) ? t : void 0),
                this.startNearbySearch());
              return;
            case `onMapClick`:
              this.onMapClick = typeof t == `function` ? t : void 0;
              return;
            case `onMarkerSelect`:
              this.onMarkerSelect = typeof t == `function` ? t : void 0;
              return;
            case `onNearbySearchResult`:
              ((this.onNearbySearchResult =
                typeof t == `function` ? t : void 0),
                this.startNearbySearch());
              return;
            case `onStatusChange`:
              ((this.onStatusChange = typeof t == `function` ? t : void 0),
                (n = this.onStatusChange) == null || n.call(this, this.status));
              return;
            case `onViewportChange`:
              this.onViewportChange = typeof t == `function` ? t : void 0;
              return;
            case `routes`:
              ((this.routes = Array.isArray(t) ? t : []), this.renderRoutes());
              return;
            case `viewport`:
              y(t) &&
                !m(this.viewport, t) &&
                ((this.viewport = t), this.applyViewport());
              return;
          }
        }),
        (e.prototype.destroy = function () {
          var e, t, n, r, i, a, o, s;
          ((this.destroyed = !0),
            (e = this.nearbySearchController) == null || e.abort(),
            (this.nearbySearchController = void 0),
            (t = this.resizeObserver) == null || t.disconnect(),
            (this.resizeObserver = void 0),
            this.removeMarkers(),
            (n = this.map) == null || n.off(`load`, this.handleMapLoaded),
            (r = this.map) == null || r.off(`error`, this.handleMapError),
            (i = this.map) == null || i.off(`click`, this.handleMapClicked),
            (a = this.map) == null ||
              a.off(`moveend`, this.handleViewportChanged),
            (o = this.map) == null ||
              o.off(`styledata`, this.handleStyleChanged),
            (s = this.map) == null || s.remove(),
            (this.map = void 0),
            (this.onMapClick = void 0),
            (this.onMarkerSelect = void 0),
            (this.onNearbySearchResult = void 0),
            (this.onStatusChange = void 0),
            (this.onViewportChange = void 0),
            this.container.replaceChildren());
        }),
        (e.prototype.initialize = function () {
          return t(this, void 0, void 0, function () {
            var e,
              t,
              r = this;
            return n(this, function (n) {
              switch (n.label) {
                case 0:
                  return (n.trys.push([0, 2, , 3]), [4, v()]);
                case 1:
                  if (((e = n.sent()), this.destroyed)) return [2];
                  if (
                    ((t =
                      _().__OAI_MAPBOX_PUBLIC_ACCESS_TOKEN__ || e.accessToken),
                    typeof t != `string` || t.trim().length === 0)
                  )
                    throw Error(
                      `Mapbox access is not configured by this host.`,
                    );
                  return (
                    (e.accessToken = t),
                    (this.mapbox = e),
                    (this.map = new e.Map({
                      attributionControl: !1,
                      center: [
                        this.viewport.center.longitude,
                        this.viewport.center.latitude,
                      ],
                      container: this.mapContainer,
                      interactive: this.interactive,
                      pitchWithRotate: !1,
                      style: this.mapStyle,
                      touchPitch: !1,
                      zoom: this.viewport.zoom,
                    })),
                    this.map.on(`load`, this.handleMapLoaded),
                    this.map.on(`error`, this.handleMapError),
                    this.map.on(`click`, this.handleMapClicked),
                    this.map.on(`moveend`, this.handleViewportChanged),
                    this.map.on(`styledata`, this.handleStyleChanged),
                    typeof ResizeObserver < `u` &&
                      ((this.resizeObserver = new ResizeObserver(function () {
                        return r.map?.resize();
                      })),
                      this.resizeObserver.observe(this.container)),
                    [3, 3]
                  );
                case 2:
                  return (
                    n.sent(),
                    this.setStatus({
                      status: `unavailable`,
                      message: `Map tiles could not be loaded. Places remain available below.`,
                    }),
                    [3, 3]
                  );
                case 3:
                  return [2];
              }
            });
          });
        }),
        Object.defineProperty(e.prototype, "mapStyle", {
          get: function () {
            return this.darkTheme ? s : o;
          },
          enumerable: !1,
          configurable: !0,
        }),
        (e.prototype.setDarkTheme = function (e) {
          var t;
          this.darkTheme !== e &&
            ((this.darkTheme = e),
            (t = this.map) == null || t.setStyle(this.mapStyle));
        }),
        (e.prototype.renderMarkers = function () {
          var e = this;
          if (this.ready && this.map !== void 0 && this.mapbox !== void 0) {
            for (
              var t = new Set(this.markerViews.keys()),
                n = function (n) {
                  t.delete(n.id);
                  var i = r.markerViews.get(n.id);
                  if (i !== void 0)
                    return (
                      (i.marker.longitude !== n.longitude ||
                        i.marker.latitude !== n.latitude) &&
                        i.nativeMarker.setLngLat([n.longitude, n.latitude]),
                      (i.marker = n),
                      r.updateMarkerElement(i.element, n),
                      `continue`
                    );
                  var a = document.createElement(`button`);
                  (a.setAttribute(`data-map-marker-id`, n.id),
                    a.setAttribute(`type`, `button`),
                    r.updateMarkerElement(a, n),
                    a.addEventListener(`click`, function (t) {
                      var r;
                      (t.stopPropagation(),
                        (r = e.onMarkerSelect) == null || r.call(e, n.id));
                    }));
                  var o = new r.mapbox.Marker({
                    anchor: n.type === `dot` ? `center` : `bottom`,
                    element: a,
                  })
                    .setLngLat([n.longitude, n.latitude])
                    .addTo(r.map);
                  r.markerViews.set(n.id, {
                    element: a,
                    marker: n,
                    nativeMarker: o,
                  });
                },
                r = this,
                i = 0,
                a = this.markers;
              i < a.length;
              i++
            ) {
              var o = a[i];
              n(o);
            }
            t.forEach(function (t) {
              var n;
              ((n = e.markerViews.get(t)) == null || n.nativeMarker.remove(),
                e.markerViews.delete(t));
            });
          }
        }),
        (e.prototype.updateMarkerElement = function (e, t) {
          e.setAttribute(`aria-label`, t.label ?? `Map location`);
          var n = b(this.container, t.color),
            r = t.selected || t.id === this.focusedMarkerId;
          (e.setAttribute(`aria-pressed`, r ? `true` : `false`),
            Object.assign(e.style, {
              alignItems: `center`,
              background: t.type === `dot` ? n : r ? `#0d0d0d` : `#ffffff`,
              border:
                t.type === `dot`
                  ? `2px solid #ffffff`
                  : `1.5px solid ${r ? `#0d0d0d` : `#dedede`}`,
              borderRadius: t.type === `dot` ? `999px` : `14px`,
              boxShadow: `0 3px 10px rgb(0 0 0 / 18%)`,
              color: t.type === `dot` || r ? `#ffffff` : `#0d0d0d`,
              cursor: `pointer`,
              display: `flex`,
              font: `600 12px system-ui, sans-serif`,
              height: t.type === `dot` ? `15px` : `32px`,
              justifyContent: `center`,
              left: `0`,
              minWidth: t.type === `dot` ? `15px` : `36px`,
              padding: t.type === `dot` ? `0` : `0 10px`,
              position: `absolute`,
              top: `0`,
              transition: `background 160ms ease, border-color 160ms ease, color 160ms ease, box-shadow 160ms ease`,
              willChange: `transform`,
            }),
            t.type !== `dot` &&
              (e.textContent =
                t.rating === void 0 ? `●` : t.rating.toFixed(1)));
        }),
        (e.prototype.removeMarkers = function () {
          (this.markerViews.forEach(function (e) {
            return e.nativeMarker.remove();
          }),
            this.markerViews.clear());
        }),
        (e.prototype.renderRoutes = function () {
          var e = this,
            t = this.map;
          if (t !== void 0 && this.ready) {
            var n = {
                features: this.routes.map(function (t) {
                  return {
                    geometry: {
                      coordinates: t.coordinates,
                      type: `LineString`,
                    },
                    properties: { color: b(e.container, t.color) },
                    type: `Feature`,
                  };
                }),
                type: `FeatureCollection`,
              },
              r = t.getSource(c);
            if (r !== void 0) {
              r.setData(n);
              return;
            }
            this.routes.length !== 0 &&
              (t.addSource(c, { data: n, type: `geojson` }),
              t.getLayer(l) === void 0 &&
                t.addLayer({
                  id: l,
                  layout: { "line-cap": `round`, "line-join": `miter` },
                  paint: {
                    "line-color": [`get`, `color`],
                    "line-opacity": 1,
                    "line-width": 4,
                  },
                  source: c,
                  type: `line`,
                }));
          }
        }),
        (e.prototype.applyViewport = function () {
          var e = this.map;
          if (e !== void 0 && this.ready) {
            var t = this.viewport.bounds;
            (this.viewport.fitBounds && t !== void 0
              ? e.fitBounds(
                  [
                    [t.southWest.longitude, t.southWest.latitude],
                    [t.northEast.longitude, t.northEast.latitude],
                  ],
                  {
                    duration: 350,
                    maxZoom: 15,
                    padding: {
                      bottom: this.bottomPadding + 40,
                      left: 36,
                      right: 36,
                      top: 76,
                    },
                  },
                )
              : e.flyTo({
                  center: [
                    this.viewport.center.longitude,
                    this.viewport.center.latitude,
                  ],
                  duration: 350,
                  zoom: this.viewport.zoom,
                }),
              this.focusMarker());
          }
        }),
        (e.prototype.focusMarker = function () {
          var e = this,
            t;
          if (this.ready && this.focusedMarkerId !== void 0) {
            var n = this.markers.find(function (t) {
              return t.id === e.focusedMarkerId;
            });
            n !== void 0 &&
              ((t = this.map) == null ||
                t.flyTo({
                  center: [n.longitude, n.latitude],
                  duration: 450,
                  offset: [0, -this.bottomPadding / 2],
                  zoom: Math.max(this.viewport.zoom, 14),
                }),
              this.renderMarkers());
          }
        }),
        (e.prototype.startNearbySearch = function () {
          var e = this,
            t,
            n = this.nearbySearchRequest,
            r = this.mapbox,
            i = this.onNearbySearchResult;
          if (
            this.ready &&
            n !== void 0 &&
            r !== void 0 &&
            i !== void 0 &&
            n.requestKey !== this.processedNearbySearchKey
          ) {
            ((this.processedNearbySearchKey = n.requestKey),
              (t = this.nearbySearchController) == null || t.abort());
            var a = new AbortController();
            ((this.nearbySearchController = a),
              i({ requestKey: n.requestKey, status: `loading` }),
              h(n, r.accessToken, a.signal)
                .then(function (t) {
                  var r;
                  !e.destroyed &&
                    e.nearbySearchController === a &&
                    ((r = e.onNearbySearchResult) == null ||
                      r.call(e, {
                        places: t,
                        requestKey: n.requestKey,
                        status: `success`,
                      }));
                })
                .catch(function (t) {
                  var r;
                  if (
                    !(
                      a.signal.aborted ||
                      e.destroyed ||
                      e.nearbySearchController !== a
                    )
                  ) {
                    var i =
                      t instanceof Error
                        ? t.message
                        : `Nearby search is unavailable.`;
                    (r = e.onNearbySearchResult) == null ||
                      r.call(e, {
                        message: i,
                        requestKey: n.requestKey,
                        status: `error`,
                      });
                  }
                }));
          }
        }),
        (e.prototype.setStatus = function (e) {
          var t;
          this.destroyed ||
            ((this.status = e),
            this.updateOverlay(),
            (t = this.onStatusChange) == null || t.call(this, e));
        }),
        (e.prototype.updateOverlay = function () {
          ((this.overlay.style.display =
            this.status.status === `ready` ? `none` : `flex`),
            (this.overlay.textContent = this.status.message ?? ``));
        }),
        e
      );
    })();
    function f(e) {
      if (typeof e != `object` || !e) return !1;
      var t = e;
      return (
        typeof t.category == `string` &&
        /^[a-z][a-z_-]*$/.test(t.category) &&
        typeof t.requestKey == `number` &&
        Number.isFinite(t.requestKey) &&
        t.viewport !== void 0 &&
        Number.isFinite(t.viewport.latitude) &&
        Number.isFinite(t.viewport.longitude)
      );
    }
    function p(e, t) {
      return (
        e.length === t.length &&
        e.every(function (e, n) {
          var r = t[n];
          return (
            e.color === r.color &&
            e.id === r.id &&
            e.label === r.label &&
            e.latitude === r.latitude &&
            e.longitude === r.longitude &&
            e.minimized === r.minimized &&
            e.rating === r.rating &&
            e.selected === r.selected &&
            e.type === r.type
          );
        })
      );
    }
    function m(e, t) {
      return (
        e.center.latitude === t.center.latitude &&
        e.center.longitude === t.center.longitude &&
        e.fitBounds === t.fitBounds &&
        e.zoom === t.zoom &&
        e.bounds?.northEast.latitude === t.bounds?.northEast.latitude &&
        e.bounds?.northEast.longitude === t.bounds?.northEast.longitude &&
        e.bounds?.southWest.latitude === t.bounds?.southWest.latitude &&
        e.bounds?.southWest.longitude === t.bounds?.southWest.longitude
      );
    }
    function h(e, r, i) {
      return t(this, void 0, void 0, function () {
        var t, a, o, s, c, l, u, d, f, p, m, h;
        return n(this, function (n) {
          switch (n.label) {
            case 0:
              return (
                (t = new URL(
                  `https://api.mapbox.com/search/searchbox/v1/category/${encodeURIComponent(e.category)}`,
                )),
                t.searchParams.set(
                  `proximity`,
                  `${e.viewport.longitude},${e.viewport.latitude}`,
                ),
                (a = g(e.viewport)),
                a !== void 0 && t.searchParams.set(`bbox`, a),
                t.searchParams.set(`limit`, `8`),
                t.searchParams.set(`access_token`, r),
                [4, fetch(t.toString(), { signal: i })]
              );
            case 1:
              if (((o = n.sent()), !o.ok))
                throw Error(`Nearby search is unavailable (${o.status}).`);
              return [4, o.json()];
            case 2:
              for (
                s = n.sent(), c = [], l = 0, u = s.features ?? [];
                l < u.length;
                l++
              )
                ((d = u[l]),
                  (f = d.geometry?.coordinates?.[0]),
                  (p = d.geometry?.coordinates?.[1]),
                  (m = d.properties),
                  typeof f == `number` &&
                    typeof p == `number` &&
                    Number.isFinite(f) &&
                    Number.isFinite(p) &&
                    typeof m?.name == `string` &&
                    m.name.trim().length !== 0 &&
                    ((h = m.poi_category?.find(function (e) {
                      return typeof e == `string`;
                    })),
                    c.push({
                      address:
                        m.full_address ?? m.place_formatted ?? m.address ?? ``,
                      category: typeof h == `string` ? h : e.category,
                      distanceMeters: Number.isFinite(m.distance)
                        ? m.distance
                        : void 0,
                      id: m.mapbox_id ?? `${f}-${p}`,
                      latitude: p,
                      longitude: f,
                      name: m.name,
                    })));
              return [2, c];
          }
        });
      });
    }
    function g(e) {
      if (
        !(
          !Number.isFinite(e.latitudeSpan) ||
          !Number.isFinite(e.longitudeSpan) ||
          e.latitudeSpan <= 0 ||
          e.longitudeSpan <= 0
        )
      ) {
        var t = Math.max(-180, e.longitude - e.longitudeSpan / 2),
          n = Math.max(-90, e.latitude - e.latitudeSpan / 2),
          r = Math.min(180, e.longitude + e.longitudeSpan / 2),
          i = Math.min(90, e.latitude + e.latitudeSpan / 2);
        if (!(t >= r || n >= i))
          return [t, n, r, i]
            .map(function (e) {
              return e.toFixed(6);
            })
            .join(`,`);
      }
    }
    function _() {
      return globalThis;
    }
    function v() {
      var e = _().mapboxgl;
      return e === void 0
        ? (d === void 0 &&
            (d = new Promise(function (e, t) {
              var n = document.createElement(`link`);
              ((n.href = a),
                (n.rel = `stylesheet`),
                document.head.appendChild(n));
              var r = document.createElement(`script`);
              ((r.async = !0),
                (r.src = i),
                (r.onload = function () {
                  var n = _().mapboxgl;
                  if (n === void 0) {
                    t(Error(`Mapbox script did not initialize.`));
                    return;
                  }
                  e(n);
                }),
                (r.onerror = function () {
                  return t(Error(`Mapbox script could not be loaded.`));
                }),
                document.head.appendChild(r));
            })),
          d)
        : Promise.resolve(e);
    }
    function y(e) {
      if (typeof e != `object` || !e || !(`center` in e) || !(`zoom` in e))
        return !1;
      var t = e;
      return (
        Number.isFinite(t.center.latitude) &&
        Number.isFinite(t.center.longitude) &&
        Number.isFinite(t.zoom)
      );
    }
    function b(e, t) {
      if (t.startsWith(`#`) || t.startsWith(`rgb`)) return t;
      var n = t.startsWith(`--`) ? t : `--${t}`;
      return (
        (typeof getComputedStyle == `function`
          ? getComputedStyle(e).getPropertyValue(n)
          : ``
        ).trim() || x(t)
      );
    }
    function x(e) {
      return e.includes(`red`)
        ? `#ff5a65`
        : e.includes(`green`)
          ? `#37a867`
          : e.includes(`purple`)
            ? `#8b5cf6`
            : e.includes(`orange`)
              ? `#e8904b`
              : `#3483fa`;
    }
  }),
  Nh = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.webPolyglotViews = e.BrowserDILSelectView = void 0));
    var t = Mh(),
      n = (function () {
        function e(e) {
          var t = this;
          ((this.container = e),
            (this.options = []),
            (this.handleChange = function () {
              var e;
              (e = t.onChange) == null || e.call(t, t.select.value);
            }));
          var n = document.createElement(`select`);
          ((this.select = n),
            Object.assign(n.style, {
              appearance: `none`,
              background: `transparent`,
              border: `0`,
              color: `inherit`,
              cursor: `pointer`,
              font: `inherit`,
              height: `100%`,
              outline: `none`,
              padding: `0`,
              width: `100%`,
            }),
            n.addEventListener(`change`, this.handleChange));
          var r = document.createElement(`span`);
          ((this.chevron = r),
            (r.textContent = `⌄`),
            Object.assign(r.style, {
              alignItems: `center`,
              display: `flex`,
              height: `100%`,
              pointerEvents: `none`,
              position: `absolute`,
              right: `0`,
              top: `0`,
            }),
            (e.style.position = `relative`),
            e.append(n, r));
        }
        return (
          (e.prototype.changeAttribute = function (e, t) {
            switch (e) {
              case `options`:
                ((this.options = Array.isArray(t) ? t : []),
                  this.renderOptions());
                return;
              case `placeholder`:
                ((this.placeholder = typeof t == `string` ? t : void 0),
                  this.renderOptions());
                return;
              case `selectedValue`:
                ((this.selectedValue = typeof t == `string` ? t : void 0),
                  this.renderOptions());
                return;
              case `onChange`:
                this.onChange = typeof t == `function` ? t : void 0;
                return;
              case `selectDisabled`:
                ((this.select.disabled = t === !0),
                  (this.select.style.cursor =
                    t === !0 ? `default` : `pointer`));
                return;
              case `showsDropdownIcon`:
                ((this.chevron.style.display = t === !1 ? `none` : `flex`),
                  (this.select.style.paddingRight = t === !1 ? `0` : `18px`));
                return;
            }
          }),
          (e.prototype.destroy = function () {
            (this.select.removeEventListener(`change`, this.handleChange),
              (this.onChange = void 0),
              this.container.replaceChildren());
          }),
          (e.prototype.renderOptions = function () {
            var e = this;
            if ((this.select.replaceChildren(), this.placeholder !== void 0)) {
              var t = document.createElement(`option`);
              ((t.disabled = !0),
                (t.hidden = !0),
                (t.textContent = this.placeholder),
                (t.value = ``),
                this.select.appendChild(t));
            }
            (this.options.forEach(function (t) {
              if (`options` in t) {
                var n = document.createElement(`optgroup`);
                ((n.label = t.label),
                  t.options.forEach(function (t) {
                    return n.appendChild(e.createOption(t));
                  }),
                  e.select.appendChild(n));
              } else e.select.appendChild(e.createOption(t));
            }),
              this.selectedValue === void 0
                ? this.placeholder !== void 0 && (this.select.value = ``)
                : (this.select.value = this.selectedValue));
          }),
          (e.prototype.createOption = function (e) {
            var t = document.createElement(`option`);
            return (
              (t.disabled = e.disabled === !0),
              (t.textContent = e.label),
              (t.value = e.value),
              t
            );
          }),
          e
        );
      })();
    ((e.BrowserDILSelectView = n),
      (e.webPolyglotViews = {
        DILMapView: function (e) {
          return new t.BrowserDILMapView(e);
        },
        DILSelectView: function (e) {
          return new n(e);
        },
      }));
  }),
  Ph = i((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.openDatabase = e.clientSQLNative = void 0));
    function t(e) {
      return e instanceof Error ? e.message : String(e);
    }
    function n(e, n) {
      e.then(
        (e) => n(e, void 0),
        (e) => n(void 0, t(e)),
      );
    }
    var r = class {
        constructor(e, t, n) {
          ((this.bridge = e),
            (this.connectionId = t),
            (this.transactionId = n));
        }
        execute(e, t, r) {
          n(
            this.bridge.execute(
              this.connectionId,
              e,
              t || [],
              this.transactionId,
            ),
            r,
          );
        }
        query(e, t, r) {
          n(
            this.bridge.query(
              this.connectionId,
              e,
              t || [],
              this.transactionId,
            ),
            r,
          );
        }
      },
      i = class {
        constructor(e, t, n, r, i) {
          ((this.bridge = e),
            (this.closed = !1),
            (this.connectionId = e.openDatabase(t, n, r, i)));
        }
        execute(e, t, r) {
          this.rejectIfClosed(r) ||
            n(
              this.connectionId.then((n) =>
                this.bridge.execute(n, e, t || [], void 0),
              ),
              r,
            );
        }
        query(e, t, r) {
          this.rejectIfClosed(r) ||
            n(
              this.connectionId.then((n) =>
                this.bridge.query(n, e, t || [], void 0),
              ),
              r,
            );
        }
        transaction(e, n) {
          this.rejectIfClosed(n) ||
            this.connectionId
              .then((e) =>
                this.bridge
                  .beginTransaction(e)
                  .then((t) => ({ connectionId: e, transactionId: t })),
              )
              .then(
                ({ connectionId: i, transactionId: a }) => {
                  let o = new r(this.bridge, i, a),
                    s = !1,
                    c = (e, r) => {
                      s ||
                        ((s = !0),
                        this.bridge.finishTransaction(i, a, r === void 0).then(
                          () => n(void 0, r),
                          (e) => n(void 0, t(e)),
                        ));
                    };
                  try {
                    e(o, c);
                  } catch (e) {
                    c(void 0, t(e));
                  }
                },
                (e) => n(void 0, t(e)),
              );
        }
        debugInfo(e) {
          this.rejectIfClosed(e) ||
            n(
              this.connectionId.then((e) => this.bridge.debugInfo(e)),
              e,
            );
        }
        close(e) {
          if (this.closed) {
            e(void 0, void 0);
            return;
          }
          ((this.closed = !0),
            n(
              this.connectionId.then((e) => this.bridge.close(e)),
              e,
            ));
        }
        rejectIfClosed(e) {
          return this.closed
            ? (e(void 0, `ClientSQLNative connection is closed`), !0)
            : !1;
        }
      },
      a = class {
        constructor(e, t, n, r) {
          ((this.name = e),
            (this.schemaVersion = t),
            (this.createStatements = n),
            (this.migrations = r));
        }
        execute(e, t, n) {
          n(
            void 0,
            o(
              this.name,
              this.schemaVersion,
              this.createStatements,
              this.migrations,
            ).message,
          );
        }
        query(e, t, n) {
          n(
            void 0,
            o(
              this.name,
              this.schemaVersion,
              this.createStatements,
              this.migrations,
            ).message,
          );
        }
        transaction(e, t) {
          t(
            void 0,
            o(
              this.name,
              this.schemaVersion,
              this.createStatements,
              this.migrations,
            ).message,
          );
        }
        close(e) {
          e(void 0, void 0);
        }
      };
    function o(e, t, n, r) {
      return Error(
        `ClientSQLNative is not implemented for web. Database '${e}' requested schema version ${t} with ${n.length} create statements and ${r.length} migrations.`,
      );
    }
    function s() {
      let e = globalThis.__valdiClientSQL;
      if (typeof e != `object` || !e) return;
      let t = e;
      if (
        typeof t.beginTransaction == `function` &&
        typeof t.close == `function` &&
        typeof t.debugInfo == `function` &&
        typeof t.execute == `function` &&
        typeof t.finishTransaction == `function` &&
        typeof t.openDatabase == `function` &&
        typeof t.query == `function`
      )
        return t;
    }
    e.clientSQLNative = {
      openDatabase(e, t, n, r) {
        let o = s();
        return o ? new i(o, e, t, n, r) : new a(e, t, n, r);
      },
    };
    function c(t, n, r, i) {
      return e.clientSQLNative.openDatabase(t, n, r, i);
    }
    e.openDatabase = c;
  }),
  Fh = i(() => {
    var e = (globalThis.__valdiWebViewClassRegistryCallbacks =
      globalThis.__valdiWebViewClassRegistryCallbacks || []);
    function t(t) {
      var n = globalThis.__valdiWebViewClassRegistry;
      (n instanceof Map ||
        ((n = new Map()),
        (globalThis.__valdiWebViewClassRegistry = n),
        e.splice(0).forEach(function (e) {
          e(n);
        })),
        Object.entries(t).forEach(function (e) {
          n.set(e[0], e[1]);
        }));
    }
    var n = b();
    (globalThis.moduleLoader.registerModule(
      `coreutils/src/Base64Native`,
      () => n,
    ),
      n.webPolyglotViews && t(n.webPolyglotViews));
    var r = Ym();
    (globalThis.moduleLoader.registerModule(
      `coreutils/src/unicode/UnicodeNative`,
      () => r,
    ),
      r.webPolyglotViews && t(r.webPolyglotViews));
    var i = $m();
    i.webPolyglotViews && t(i.webPolyglotViews);
    var a = eh();
    a.webPolyglotViews && t(a.webPolyglotViews);
    var o = th();
    (globalThis.moduleLoader.registerModule(
      `valdi_core/src/ApplicationBridge`,
      () => o,
    ),
      o.webPolyglotViews && t(o.webPolyglotViews));
    var s = nh();
    (globalThis.moduleLoader.registerModule(
      `valdi_core/src/ApplicationStateNative`,
      () => s,
    ),
      s.webPolyglotViews && t(s.webPolyglotViews));
    var c = rh();
    (globalThis.moduleLoader.registerModule(
      `valdi_core/src/DeviceBridge`,
      () => c,
    ),
      c.webPolyglotViews && t(c.webPolyglotViews));
    var l = ih();
    (globalThis.moduleLoader.registerModule(`NumberFormatting`, () => l),
      l.webPolyglotViews && t(l.webPolyglotViews));
    var u = ah();
    (globalThis.moduleLoader.registerModule(`valdi_core/src/Strings`, () => u),
      u.webPolyglotViews && t(u.webPolyglotViews));
    var d = oh();
    (globalThis.moduleLoader.registerModule(
      `audio_player/src/NativeAudioPlayer`,
      () => d,
    ),
      d.webPolyglotViews && t(d.webPolyglotViews));
    var f = sh();
    (globalThis.moduleLoader.registerModule(
      `chatgpt_application/src/NativeChatGPTApplication`,
      () => f,
    ),
      f.webPolyglotViews && t(f.webPolyglotViews));
    var p = ch();
    p.webPolyglotViews && t(p.webPolyglotViews);
    var m = lh();
    (globalThis.moduleLoader.registerModule(`lottie/src/NativeLottie`, () => m),
      m.webPolyglotViews && t(m.webPolyglotViews));
    var h = uh();
    (globalThis.moduleLoader.registerModule(`FileSystem`, () => h),
      h.webPolyglotViews && t(h.webPolyglotViews));
    var g = dh();
    (globalThis.moduleLoader.registerModule(
      `valdi_cli/src/ChildProcessNative`,
      () => g,
    ),
      g.webPolyglotViews && t(g.webPolyglotViews));
    var _ = fh();
    (globalThis.moduleLoader.registerModule(
      `oai_device_integrity/src/NativeDeviceIntegrity`,
      () => _,
    ),
      _.webPolyglotViews && t(_.webPolyglotViews));
    var v = ph();
    v.webPolyglotViews && t(v.webPolyglotViews);
    var y = mh();
    (globalThis.moduleLoader.registerModule(
      `oai_location_service/src/NativeLocationService`,
      () => y,
    ),
      y.webPolyglotViews && t(y.webPolyglotViews));
    var x = hh();
    x.webPolyglotViews && t(x.webPolyglotViews);
    var S = gh();
    (globalThis.moduleLoader.registerModule(
      `oai_voice_service/src/NativeVoiceService`,
      () => S,
    ),
      S.webPolyglotViews && t(S.webPolyglotViews));
    var C = _h();
    C.webPolyglotViews && t(C.webPolyglotViews);
    var w = vh();
    (globalThis.moduleLoader.registerModule(
      `oai_file_picker/src/NativeFilePicker`,
      () => w,
    ),
      w.webPolyglotViews && t(w.webPolyglotViews));
    var T = yh();
    T.webPolyglotViews && t(T.webPolyglotViews);
    var E = bh();
    (globalThis.moduleLoader.registerModule(`PersistentStoreNative`, () => E),
      E.webPolyglotViews && t(E.webPolyglotViews));
    var D = Q();
    D.webPolyglotViews && t(D.webPolyglotViews);
    var O = xh();
    O.webPolyglotViews && t(O.webPolyglotViews);
    var k = Sh();
    (globalThis.moduleLoader.registerModule(`TCPSocket`, () => k),
      k.webPolyglotViews && t(k.webPolyglotViews));
    var A = Ch();
    (globalThis.moduleLoader.registerModule(
      `valdi_http/src/NativeHTTPClient`,
      () => A,
    ),
      A.webPolyglotViews && t(A.webPolyglotViews));
    var j = wh();
    (globalThis.moduleLoader.registerModule(
      `valdi_http/src/NativeStreamingHTTPClient`,
      () => j,
    ),
      j.webPolyglotViews && t(j.webPolyglotViews));
    var M = Th();
    (globalThis.moduleLoader.registerModule(
      `dil_compiler/src/CompressedWidgetStateInflater`,
      () => M,
    ),
      M.webPolyglotViews && t(M.webPolyglotViews));
    var N = Eh();
    (globalThis.moduleLoader.registerModule(
      `oai_metrics_service/src/NativeValdiMetrics`,
      () => N,
    ),
      N.webPolyglotViews && t(N.webPolyglotViews));
    var P = Dh();
    P.webPolyglotViews && t(P.webPolyglotViews);
    var F = Oh();
    (globalThis.moduleLoader.registerModule(
      `mobile_file_saver/src/NativeMobileFileSaver`,
      () => F,
    ),
      F.webPolyglotViews && t(F.webPolyglotViews));
    var I = kh();
    (globalThis.moduleLoader.registerModule(
      `valdi_platform_browser/src/NativePlatformBrowser`,
      () => I,
    ),
      I.webPolyglotViews && t(I.webPolyglotViews));
    var L = Ah();
    (globalThis.moduleLoader.registerModule(
      `valdi_webview/src/WebViewNative`,
      () => L,
    ),
      L.webPolyglotViews && t(L.webPolyglotViews));
    var R = jh();
    (globalThis.moduleLoader.registerModule(
      `valdi_platform_alert/src/NativePlatformAlert`,
      () => R,
    ),
      R.webPolyglotViews && t(R.webPolyglotViews));
    var z = Mh();
    z.webPolyglotViews && t(z.webPolyglotViews);
    var B = Nh();
    B.webPolyglotViews && t(B.webPolyglotViews);
    var V = Ph();
    (globalThis.moduleLoader.registerModule(
      `client_sql/src/ClientSQLNative`,
      () => V,
    ),
      V.webPolyglotViews && t(V.webPolyglotViews));
  }),
  Ih = i((t) => {
    Object.defineProperty(t, "__esModule", { value: !0 });
    var n = $().getValdiRuntime(),
      r = c(),
      i = h(),
      a = g(),
      o = _(),
      l = v(),
      u,
      d,
      p,
      b,
      x,
      C,
      T = globalThis,
      E = Object.freeze({});
    ((T.global = T), (T.describe = function (e, t) {}));
    function D() {
      return u || ((u = m().COLOR_PALETTE_MANAGER), u);
    }
    function O(e) {
      return new TextEncoder().encode(e);
    }
    function k(e) {
      return new TextDecoder().decode(e);
    }
    function A(e) {
      let t = e;
      return t && typeof t == `object` && `default` in t ? t.default : e;
    }
    function j(e) {
      let t = A(e);
      if (t instanceof Uint8Array) return t;
      if (t instanceof ArrayBuffer) return new Uint8Array(t);
    }
    function M() {
      return ((d ||= y()), d);
    }
    function N(e, t) {
      M().registerBundledAssetCatalogEntry(e, t);
    }
    function P(e) {
      return ((p ||= S().Base64.fromByteArray), p(e));
    }
    function F(e) {
      return ((b ||= w().detectImageMimeType), b(e));
    }
    function I(e) {
      return ((x ||= Be().ViewNodeTree.getForContextId), x(e));
    }
    function L(e) {
      return ((C ||= f().createWebCSSRule), C(e));
    }
    function R(e) {
      let t = j(e);
      if (t) return k(t);
      let n = A(e);
      return typeof n == `string` ? n : JSON.stringify(n);
    }
    function z(e) {
      return j(e) ?? O(R(e));
    }
    function B(e, t) {
      let n = T.__valdiModuleEntryRegistry?.[e]?.[t];
      if (n) return n();
      let r = T.__valdiModuleEntryContext;
      if (r) return r(`./` + e + `/` + t);
    }
    T.runtime = new (class {
      constructor() {
        ((this.package = E),
          (this.componentPaths = new Map()),
          (this.isDebugEnabled = !0),
          (this.isLoggingEnabled = !0),
          (this.buildType = `dev`),
          (this.apiVersion =
            typeof __VALDI_API_VERSION__ == `number`
              ? __VALDI_API_VERSION__
              : (He(), e(Ve).default)),
          (this._taskIdCounter = 1),
          (this._scheduledTasks = new Map()));
      }
      get NativeRenderedElementTree() {
        return o.WebRenderedElementTree;
      }
      loadJsModule(e, t, r, i, a) {
        ((t = l.normalize(t)), (i.path = t));
        let o = T.__valdiBootstrapModules;
        if (o?.[t]) {
          i.exports = o[t]();
          return;
        }
        let s = T.moduleLoader;
        if (s?.hasModuleFactory?.call(s, t)) {
          i.exports = s.load(t, !0);
          return;
        }
        let c = T.__valdiNavigationPages;
        if (c?.[t]) {
          i.exports = c[t]();
          return;
        }
        let u = T.__valdiWorkerModules;
        if (u?.[t]) {
          i.exports = u[t]();
          return;
        }
        T.runtime?.isLoggingEnabled &&
          n.isLoggingEnabled &&
          console.warn(`[ValdiWebRuntime] Module not found: ${t}`);
      }
      requireByComponent(e) {
        if (this.componentPaths.has(e)) return this.componentPaths.get(e);
        let t = e.indexOf(`@`);
        if (t >= 0) {
          let n = e.substring(0, t),
            r = e.substring(t + 1),
            i = T.__valdiNavigationPages;
          if (i?.[r])
            try {
              let t = i[r]();
              if (t && t[n]) return (this.componentPaths.set(e, t[n]), t[n]);
            } catch {}
          let a = T.moduleLoader;
          if (a?.hasModuleFactory?.call(a, r)) {
            let t = a.load(r, !0);
            if (t && t[n]) return (this.componentPaths.set(e, t[n]), t[n]);
          }
        }
        T.runtime?.isLoggingEnabled &&
          n.isLoggingEnabled &&
          console.error(`could not find`, e);
      }
      configureColorPalette(e, t) {
        D().configureColorPalette(e, t);
      }
      getColorPalette(e) {
        return D().getColorPalette(e);
      }
      setActiveColorPalette(e) {
        D().setActiveColorPalette(e);
      }
      getCurrentPlatform() {
        return 4;
      }
      submitRawRenderRequest(e) {}
      createContext(e, t) {
        return `contextId`;
      }
      setLayoutSpecs(e, t, n, r) {
        (0, i.setWebRendererLayoutDirection)(e, r);
      }
      setViewNodeAssetTracker(e, t) {
        let n = I(e);
        if (!n) return;
        let r = t
          ? {
              onAssetEvent(e, n, r) {
                t(e, n, r);
              },
              onBeganRequestingLoadedAsset(e) {
                t(1, e, void 0);
              },
              onEndRequestingLoadedAsset(e) {
                t(2, e, void 0);
              },
              onLoadedAssetChanged(e, n) {
                t(3, e, n);
              },
            }
          : void 0;
        n.setAssetTracker(r);
      }
      setAllowedUrlRegexes(e, t) {
        var n;
        (n = I(e)) == null || n.setAllowedUrlRegexes(t);
      }
      postMessage(e, t, n) {}
      makeAssetCatalogEntry(e, t, n) {
        let r = M().resolveBundledAssetSource(n);
        if (typeof r != `string`)
          throw Error(`Expected a bundled asset URL for ${e}/${t}`);
        return (N(`${e}/${t}`, r), { name: t, path: r });
      }
      getAssets(e, t) {
        let n = T.__valdiImageRegistry?.[t];
        if (n)
          return Object.entries(n).map(([e, n]) =>
            this.makeAssetCatalogEntry(t, e, n),
          );
        let r = T.__valdiImageContext;
        if (r) {
          let e = `./${t}/`;
          return r
            .keys()
            .filter((t) => t.startsWith(e))
            .map((e) =>
              this.makeAssetCatalogEntry(
                t,
                l.basename(e).split(`.`).slice(0, -1).join(`.`),
                r(e),
              ),
            );
        }
        return [];
      }
      makeAssetFromUrl(e, t) {
        return { path: t, width: 100, height: 100 };
      }
      pushCurrentContext(e, t) {}
      popCurrentContext() {}
      getFrameForElementId(e, t, n) {
        n(void 0);
      }
      getNativeViewForElementId(e, t, n) {
        n(void 0);
      }
      getNativeNodeForElementId(e, t) {}
      makeOpaque(e) {
        return e;
      }
      configureCallback(e, t) {}
      getViewNodeDebugInfo(e, t, n) {
        n(void 0);
      }
      takeElementSnapshot(e, t, n) {
        n(void 0);
      }
      getLayoutDebugInfo(e, t, n) {
        n(void 0);
      }
      performSyncWithMainThread(e) {
        e();
      }
      createWorker(e, t) {
        return (0, a.createValdiWebWorker)(t);
      }
      destroyContext(e) {}
      measureContext(e, t, n, r, i, a) {
        return [0, 0];
      }
      getCSSModule(e, t) {
        return { getRule(e) {} };
      }
      createCSSRule(e) {
        return L(e);
      }
      internString(e) {
        return 0;
      }
      getAttributeId(e) {
        return 0;
      }
      protectNativeRefs(e, t) {
        return () => {};
      }
      getBackendRenderingTypeForContextId(e, t) {
        return 1;
      }
      isModuleLoaded(e, t) {
        return !0;
      }
      loadModule(e, t, n) {
        n && n();
      }
      getModuleEntry(e, t, n, r) {
        let i = B(t, n);
        if (i === void 0)
          throw Error(`Valdi module entry not found: ${t}/${n}`);
        return r ? R(i) : z(i);
      }
      getModuleJsPaths(e, t) {
        return [``];
      }
      beginTrace(e, t) {
        (0, r.beginValdiWebTrace)(e, t);
      }
      endTrace() {
        (0, r.endValdiWebTrace)();
      }
      instantTrace(e, t) {
        (0, r.instantValdiWebTrace)(e, t);
      }
      makeTraceProxy(e, t) {
        return (0, r.makeValdiWebTraceProxy)(e, t);
      }
      startTraceRecording() {
        return 0;
      }
      stopTraceRecording(e) {
        return { traceData: new Uint8Array(), traceEventCount: 0 };
      }
      callOnMainThread(e, t) {
        e(t);
      }
      onMainThreadIdle(e) {
        typeof globalThis.requestIdleCallback == `function`
          ? globalThis.requestIdleCallback(() => {
              e();
            })
          : globalThis.setTimeout(() => {
              e();
            }, 0);
      }
      makeAssetFromBytes(e, t) {
        let n = t instanceof Uint8Array ? t : new Uint8Array(t),
          r = `data:${F(n)};base64,${P(n)}`;
        return M().createRuntimeByteAsset(r);
      }
      makeThemableAsset(e, t) {
        if (typeof t != `object` || !t || Array.isArray(t))
          throw Error(`Invalid themable assets object specified`);
        let n = Object.keys(t);
        if (n.length === 0)
          throw Error(`Invalid themable assets object specified`);
        let r = Object.create(null),
          i = M();
        for (let e of n) {
          let n = t[e];
          if (i.resolveRenderableAssetSource(n) === void 0)
            throw Error(
              `Themable assets can only be created from URL or Valdi assets`,
            );
          r[e] = n;
        }
        let a = r[n[0]],
          o = typeof a == `string` ? this.makeAssetFromUrl(e, a) : a;
        return {
          path: o.path,
          width: o.width,
          height: o.height,
          __valdiAssetsByColorPalette: r,
        };
      }
      makeDirectionalAsset(e, t, n) {
        return { path: ``, width: 100, height: 100 };
      }
      makePlatformSpecificAsset(e, t, n) {
        return { path: ``, width: 100, height: 100 };
      }
      addAssetLoadObserver(e, t, n, r, i, a) {
        return () => {};
      }
      outputLog(e, t) {}
      scheduleWorkItem(e, t, n) {
        let r = this._taskIdCounter++,
          i = t || 0,
          a = globalThis.setTimeout(() => {
            this._scheduledTasks.delete(r);
            try {
              e();
            } catch (e) {
              this.onUncaughtError(`scheduleWorkItem`, e);
            }
          }, i);
        return (this._scheduledTasks.set(r, a), r);
      }
      unscheduleWorkItem(e) {
        let t = this._scheduledTasks.get(e);
        t !== void 0 &&
          (globalThis.clearTimeout(t), this._scheduledTasks.delete(e));
      }
      getCurrentContext() {
        return ``;
      }
      saveCurrentContext() {
        return 0;
      }
      restoreCurrentContext(e) {}
      onUncaughtError(e, t) {
        T.runtime?.isLoggingEnabled &&
          n.isLoggingEnabled &&
          console.log(`uncaught error`, e, t);
      }
      setUncaughtExceptionHandler(e) {}
      setUnhandledRejectionHandler(e) {}
      dumpMemoryStatistics() {
        return { memoryUsageBytes: 0, objectsCount: 0 };
      }
      performGC() {}
      dumpHeap() {
        return new ArrayBuffer(0);
      }
      bytesToString(e) {
        let t = e instanceof Uint8Array ? e : new Uint8Array(e);
        return new TextDecoder().decode(t);
      }
      submitDebugMessage(e, t) {}
    })();
    try {
      Ue();
    } catch {}
    try {
      Am();
    } catch {}
    if (
      ((T.__valdiBootstrapModules = {
        "valdi_core/src/ModuleLoader": () => jm(),
        "valdi_core/src/Long": () => Mm(),
        "valdi_core/src/tslib": () => s(),
        "valdi_core/src/PostInit": () => Jm(),
        "valdi_core/src/Console": () => Um(),
        "valdi_core/src/PromisePolyfill": () => Km(),
        "valdi_core/src/TsnHelper": () => qm(),
        "coreutils/src/unicode/TextCoding": () => Zm(),
      }),
      Qm(),
      Fh(),
      T.moduleLoader)
    ) {
      let e = T.moduleLoader.onHotReload.bind(T.moduleLoader);
      T.moduleLoader.onHotReload = function (t, n, r) {
        return n ? e(t, n, r) : () => {};
      };
    }
  }),
  $ = i((e, t) => {
    ((t.path = `valdi_core/src/ValdiRuntimeProvider`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getValdiRuntime = void 0));
    function n() {
      return globalThis.runtime;
    }
    ((e.getValdiRuntime = n), globalThis.location !== void 0 && Ih());
  }),
  Lh = i((e, t) => {
    ((t.path = `valdi_core/src/CompilerIntrinsics`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.isVersionAtLeast = void 0));
    var n = (0, $().getValdiRuntime)(),
      r = 2 ** 53 - 1;
    globalThis.__PLACEHOLDER__ = r;
    function i(e) {
      return e === r || n.apiVersion >= e;
    }
    e.isVersionAtLeast = i;
  });
export {
  ra as A,
  h as B,
  Tf as C,
  $s as D,
  kd as E,
  Be as F,
  d as H,
  D as I,
  S as L,
  Tr as M,
  wr as N,
  Go as O,
  $n as P,
  _ as R,
  Jf as S,
  Xd as T,
  c as U,
  m as V,
  s as W,
  km as _,
  Ah as a,
  Pp as b,
  ah as c,
  Xm as d,
  Wm as f,
  Fm as g,
  Bm as h,
  jh as i,
  na as j,
  Wo as k,
  ih as l,
  Vm as m,
  $ as n,
  kh as o,
  Hm as p,
  Ph as r,
  Eh as s,
  Lh as t,
  rh as u,
  Vp as v,
  uf as w,
  Np as x,
  Bp as y,
  g as z,
};
//# sourceMappingURL=CompilerIntrinsics-6c455d02932c.js.map
