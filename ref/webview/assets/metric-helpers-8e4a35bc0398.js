import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Jon as t,
  Qon as n,
  Yon as r,
  Zon as i,
  esn as a,
  tsn as o,
} from "./app-shared-122c56612a72.js";
import {
  c as s,
  d as c,
  l,
  s as u,
  u as ee,
} from "./middleware-310dd01b0cc6.js";
import { p as d } from "./load-script-d64a1e7ce422.js";
var f;
function p() {
  return (p = e(() => {
    f = function () {
      var e,
        t,
        n = !1,
        r = new Promise(function (r, i) {
          ((e = function () {
            var e = [...arguments];
            ((n = !0), r.apply(void 0, e));
          }),
            (t = function () {
              var e = [...arguments];
              ((n = !0), i.apply(void 0, e));
            }));
        });
      return {
        resolve: e,
        reject: t,
        promise: r,
        isSettled: function () {
          return n;
        },
      };
    };
  }))();
}
var m;
function h() {
  return (h = e(() => {
    m = (function () {
      function e(e) {
        ((this.callbacks = {}),
          (this.warned = !1),
          (this.maxListeners = e?.maxListeners ?? 10));
      }
      return (
        (e.prototype.warnIfPossibleMemoryLeak = function (e) {
          this.warned ||
            (this.maxListeners &&
              this.callbacks[e].length > this.maxListeners &&
              (console.warn(
                `Event Emitter: Possible memory leak detected; ${String(e)} has exceeded ${this.maxListeners} listeners.`,
              ),
              (this.warned = !0)));
        }),
        (e.prototype.on = function (e, t) {
          return (
            this.callbacks[e]
              ? (this.callbacks[e].push(t), this.warnIfPossibleMemoryLeak(e))
              : (this.callbacks[e] = [t]),
            this
          );
        }),
        (e.prototype.once = function (e, t) {
          var n = this,
            r = function () {
              var i = [...arguments];
              (n.off(e, r), t.apply(n, i));
            };
          return (this.on(e, r), this);
        }),
        (e.prototype.off = function (e, t) {
          var n = (this.callbacks[e] ?? []).filter(function (e) {
            return e !== t;
          });
          return ((this.callbacks[e] = n), this);
        }),
        (e.prototype.emit = function (e) {
          for (var t = this, n = [], r = 1; r < arguments.length; r++)
            n[r - 1] = arguments[r];
          return (
            (this.callbacks[e] ?? []).forEach(function (e) {
              e.apply(t, n);
            }),
            this
          );
        }),
        e
      );
    })();
  }))();
}
function te(e) {
  var t = Math.random() + 1,
    n = e.minTimeout,
    r = n === void 0 ? 500 : n,
    i = e.factor,
    a = i === void 0 ? 2 : i,
    o = e.attempt,
    s = e.maxTimeout,
    c = s === void 0 ? 1 / 0 : s;
  return Math.min(t * r * a ** +o, c);
}
var g, _;
function v() {
  return (v = e(() => {
    (o(),
      h(),
      (g = `onRemoveFromFuture`),
      (_ = (function (e) {
        i(t, e);
        function t(t, n, r) {
          var i = e.call(this) || this;
          return (
            (i.future = []),
            (i.maxAttempts = t),
            (i.queue = n),
            (i.seen = r ?? {}),
            i
          );
        }
        return (
          (t.prototype.push = function () {
            for (var e = this, t = [], n = 0; n < arguments.length; n++)
              t[n] = arguments[n];
            var r = t.map(function (t) {
              return e.updateAttempts(t) > e.maxAttempts || e.includes(t)
                ? !1
                : (e.queue.push(t), !0);
            });
            return (
              (this.queue = this.queue.sort(function (t, n) {
                return e.getAttempts(t) - e.getAttempts(n);
              })),
              r
            );
          }),
          (t.prototype.pushWithBackoff = function (e, t) {
            var n = this;
            if ((t === void 0 && (t = 0), t == 0 && this.getAttempts(e) === 0))
              return this.push(e)[0];
            var r = this.updateAttempts(e);
            if (r > this.maxAttempts || this.includes(e)) return !1;
            var i = te({ attempt: r - 1 });
            return (
              t > 0 && i < t && (i = t),
              setTimeout(function () {
                (n.queue.push(e),
                  (n.future = n.future.filter(function (t) {
                    return t.id !== e.id;
                  })),
                  n.emit(g));
              }, i),
              this.future.push(e),
              !0
            );
          }),
          (t.prototype.getAttempts = function (e) {
            return this.seen[e.id] ?? 0;
          }),
          (t.prototype.updateAttempts = function (e) {
            return (
              (this.seen[e.id] = this.getAttempts(e) + 1),
              this.getAttempts(e)
            );
          }),
          (t.prototype.includes = function (e) {
            return (
              this.queue.includes(e) ||
              this.future.includes(e) ||
              !!this.queue.find(function (t) {
                return t.id === e.id;
              }) ||
              !!this.future.find(function (t) {
                return t.id === e.id;
              })
            );
          }),
          (t.prototype.pop = function () {
            return this.queue.shift();
          }),
          Object.defineProperty(t.prototype, "length", {
            get: function () {
              return this.queue.length;
            },
            enumerable: !1,
            configurable: !0,
          }),
          Object.defineProperty(t.prototype, "todo", {
            get: function () {
              return this.queue.length + this.future.length;
            },
            enumerable: !1,
            configurable: !0,
          }),
          t
        );
      })(m)));
  }))();
}
function ne(e) {
  return r(this, void 0, void 0, function () {
    var t;
    return n(this, function (n) {
      switch (n.label) {
        case 0:
          return (n.trys.push([0, 2, , 3]), [4, e()]);
        case 1:
          return [2, n.sent()];
        case 2:
          return ((t = n.sent()), [2, Promise.reject(t)]);
        case 3:
          return [2];
      }
    });
  });
}
function re(e, t) {
  e.log(`debug`, `plugin`, { plugin: t.name });
  var n = new Date().getTime(),
    r = t[e.event.type];
  return r === void 0
    ? Promise.resolve(e)
    : ne(function () {
        return r.apply(t, [e]);
      })
        .then(function (e) {
          var r = new Date().getTime() - n;
          return (e.stats.gauge(`plugin_time`, r, [`plugin:${t.name}`]), e);
        })
        .catch(function (n) {
          if (n instanceof u && n.type === `middleware_cancellation`) throw n;
          return n instanceof u
            ? (e.log(`warn`, n.type, { plugin: t.name, error: n }), n)
            : (e.log(`error`, `plugin Error`, { plugin: t.name, error: n }),
              e.stats.increment(`plugin_error`, 1, [`plugin:${t.name}`]),
              n);
        });
}
function ie(e, t) {
  return re(e, t).then(function (t) {
    if (t instanceof s) return t;
    (e.log(`debug`, `Context canceled`),
      e.stats.increment(`context_canceled`),
      e.cancel(t));
  });
}
function y() {
  return (y = e(() => {
    (o(), l());
  }))();
}
function b() {
  return !d() || window.navigator.onLine;
}
function ae() {
  return !b();
}
function x() {
  return (x = e(() => {}))();
}
function oe(e, t) {
  return (
    (t ||= {}),
    new Promise(function (n, r) {
      var i = new XMLHttpRequest(),
        a = [],
        o = [],
        s = {},
        c = function () {
          return {
            ok: ((i.status / 100) | 0) == 2,
            statusText: i.statusText,
            status: i.status,
            url: i.responseURL,
            text: function () {
              return Promise.resolve(i.responseText);
            },
            json: function () {
              return Promise.resolve(i.responseText).then(JSON.parse);
            },
            blob: function () {
              return Promise.resolve(new Blob([i.response]));
            },
            clone: c,
            headers: {
              keys: function () {
                return a;
              },
              entries: function () {
                return o;
              },
              get: function (e) {
                return s[e.toLowerCase()];
              },
              has: function (e) {
                return e.toLowerCase() in s;
              },
            },
          };
        };
      for (var l in (i.open(t.method || `get`, e, !0),
      (i.onload = function () {
        (i
          .getAllResponseHeaders()
          .replace(/^(.*?):[^\S\n]*([\s\S]*?)$/gm, function (e, t, n) {
            (a.push((t = t.toLowerCase())),
              o.push([t, n]),
              (s[t] = s[t] ? s[t] + `,` + n : n));
          }),
          n(c()));
      }),
      (i.onerror = r),
      (i.withCredentials = t.credentials == `include`),
      t.headers))
        i.setRequestHeader(l, t.headers[l]);
      i.send(t.body || null);
    })
  );
}
var S;
function C() {
  return (C = e(() => {
    S = function () {
      return typeof globalThis < `u`
        ? globalThis
        : typeof self < `u`
          ? self
          : typeof window < `u`
            ? window
            : typeof global < `u`
              ? global
              : null;
    };
  }))();
}
var w;
function T() {
  return (T = e(() => {
    (C(),
      (w = function () {
        var e = [...arguments],
          t = S();
        return ((t && t.fetch) || oe).apply(void 0, e);
      }));
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E = `1.82.0`;
  }))();
}
function O() {
  return k;
}
var k;
function A() {
  return (A = e(() => {
    k = `npm`;
  }))();
}
var j;
function M() {
  return (M = e(() => {
    j = `api.segment.io/v1`;
  }))();
}
function N(e) {
  console.error(`Error sending segment performance metrics`, e);
}
var P, F;
function I() {
  return (I = e(() => {
    (o(),
      T(),
      D(),
      A(),
      M(),
      (P = function (e, n, r) {
        var i = n.reduce(function (e, t) {
          var n = t.split(`:`),
            r = n[0];
          return ((e[r] = n[1]), e);
        }, {});
        return {
          type: `Counter`,
          metric: e,
          value: 1,
          tags: t(t({}, i), {
            library: `analytics.js`,
            library_version: r === `web` ? `next-${E}` : `npm:next-${E}`,
          }),
        };
      }),
      (F = (function () {
        function e(e) {
          var t = this;
          if (
            ((this.host = e?.host ?? j),
            (this.sampleRate = e?.sampleRate ?? 1),
            (this.flushTimer = e?.flushTimer ?? 3e4),
            (this.maxQueueSize = e?.maxQueueSize ?? 20),
            (this.protocol = e?.protocol ?? `https`),
            (this.queue = []),
            this.sampleRate > 0)
          ) {
            var n = !1,
              r = function () {
                n ||
                  ((n = !0),
                  t.flush().catch(N),
                  (n = !1),
                  setTimeout(r, t.flushTimer));
              };
            r();
          }
        }
        return (
          (e.prototype.increment = function (e, t) {
            if (
              e.includes(`analytics_js.`) &&
              t.length !== 0 &&
              !(Math.random() > this.sampleRate) &&
              !(this.queue.length >= this.maxQueueSize)
            ) {
              var n = P(e, t, O());
              (this.queue.push(n),
                e.includes(`error`) && this.flush().catch(N));
            }
          }),
          (e.prototype.flush = function () {
            return r(this, void 0, void 0, function () {
              var e = this;
              return n(this, function (t) {
                switch (t.label) {
                  case 0:
                    return this.queue.length <= 0
                      ? [2]
                      : [
                          4,
                          this.send().catch(function (t) {
                            (N(t), (e.sampleRate = 0));
                          }),
                        ];
                  case 1:
                    return (t.sent(), [2]);
                }
              });
            });
          }),
          (e.prototype.send = function () {
            return r(this, void 0, void 0, function () {
              var e, t, r;
              return n(this, function (n) {
                return (
                  (e = { series: this.queue }),
                  (this.queue = []),
                  (t = { "Content-Type": `text/plain` }),
                  (r = `${this.protocol}://${this.host}/m`),
                  [
                    2,
                    w(r, {
                      headers: t,
                      body: JSON.stringify(e),
                      method: `POST`,
                    }),
                  ]
                );
              });
            });
          }),
          e
        );
      })()));
  }))();
}
var L, R;
function z() {
  return (z = e(() => {
    (o(),
      c(),
      I(),
      (R = (function (e) {
        i(t, e);
        function t() {
          return (e !== null && e.apply(this, arguments)) || this;
        }
        return (
          (t.initRemoteMetrics = function (e) {
            L = new F(e);
          }),
          (t.prototype.increment = function (t, n, r) {
            (e.prototype.increment.call(this, t, n, r),
              L?.increment(t, r ?? []));
          }),
          t
        );
      })(ee)));
  }))();
}
var B;
function V() {
  return (V = e(() => {
    (o(),
      l(),
      z(),
      (B = (function (e) {
        i(t, e);
        function t(t, n) {
          return e.call(this, t, n, new R()) || this;
        }
        return (
          (t.system = function () {
            return new this({ type: `track`, event: `system` });
          }),
          t
        );
      })(s)));
  }))();
}
function H(e) {
  var t = K.getItem(e);
  return (t ? JSON.parse(t) : []).map(function (e) {
    return new B(e.event, e.id);
  });
}
function se(e, n) {
  var r = H(e),
    i = a(a([], n, !0), r, !0).reduce(function (e, n) {
      var r;
      return t(t({}, e), ((r = {}), (r[n.id] = n), r));
    }, {});
  K.setItem(e, JSON.stringify(Object.values(i)));
}
function U(e) {
  var t = K.getItem(e);
  return t ? JSON.parse(t) : {};
}
function ce(e, n) {
  var r = U(e);
  K.setItem(e, JSON.stringify(t(t({}, r), n)));
}
function W(e) {
  K.removeItem(e);
}
function G(e, t, n) {
  n === void 0 && (n = 0);
  var r = 50,
    i = `persisted-queue:v1:${e}:lock`,
    a = function (e) {
      return new Date().getTime() > e;
    },
    o = K.getItem(i),
    s = o ? JSON.parse(o) : null,
    c = s === null || a(s);
  if (c) {
    (K.setItem(i, JSON.stringify(q() + r)), t(), K.removeItem(i));
    return;
  }
  !c && n < 3
    ? setTimeout(function () {
        G(e, t, n + 1);
      }, r)
    : console.error(`Unable to retrieve lock`);
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    (o(),
      v(),
      V(),
      (K = {
        getItem: function () {},
        setItem: function () {},
        removeItem: function () {},
      }));
    try {
      K = d() && window.localStorage ? window.localStorage : K;
    } catch (e) {
      console.warn(`Unable to access localStorage`, e);
    }
    ((q = function () {
      return new Date().getTime();
    }),
      (J = (function (e) {
        i(n, e);
        function n(n, r) {
          var i = e.call(this, n, []) || this,
            o = `persisted-queue:v1:${r}:items`,
            s = `persisted-queue:v1:${r}:seen`,
            c = [],
            l = {};
          return (
            G(r, function () {
              try {
                ((c = H(o)),
                  (l = U(s)),
                  W(o),
                  W(s),
                  (i.queue = a(a([], c, !0), i.queue, !0)),
                  (i.seen = t(t({}, l), i.seen)));
              } catch (e) {
                console.error(e);
              }
            }),
            window.addEventListener(`pagehide`, function () {
              if (i.todo > 0) {
                var e = a(a([], i.queue, !0), i.future, !0);
                try {
                  G(r, function () {
                    (se(o, e), ce(s, i.seen));
                  });
                } catch (e) {
                  console.error(e);
                }
              }
            }),
            i
          );
        }
        return n;
      })(_)));
  }))();
}
var X;
function Z() {
  return (Z = e(() => {
    (o(),
      (X = function (e, t) {
        return r(void 0, void 0, void 0, function () {
          var i;
          return n(this, function (a) {
            return (
              (i = function (a) {
                return r(void 0, void 0, void 0, function () {
                  var r;
                  return n(this, function (n) {
                    switch (n.label) {
                      case 0:
                        return e(a) ? ((r = i), [4, t()]) : [3, 2];
                      case 1:
                        return [2, r.apply(void 0, [n.sent()])];
                      case 2:
                        return [2];
                    }
                  });
                });
              }),
              [2, i(void 0)]
            );
          });
        });
      }));
  }))();
}
function le(e, n) {
  var r = Object.entries(n.integrations ?? {}).reduce(function (e, n) {
    var r,
      i,
      a = n[0],
      o = n[1];
    return typeof o == `object`
      ? t(t({}, e), ((r = {}), (r[a] = o), r))
      : t(t({}, e), ((i = {}), (i[a] = {}), i));
  }, {});
  return Object.entries(e.integrations).reduce(function (e, n) {
    var i,
      a = n[0],
      o = n[1];
    return t(t({}, e), ((i = {}), (i[a] = t(t({}, o), r[a])), i));
  }, {});
}
function Q() {
  return (Q = e(() => {
    o();
  }))();
}
function ue(e, t) {
  var n = t.methodName,
    r = t.integrationName,
    i = t.type,
    a = t.didError,
    o = a !== void 0 && a;
  e.stats.increment(`analytics_js.integration.invoke${o ? `.error` : ``}`, 1, [
    `method:${n}`,
    `integration_name:${r}`,
    `type:${i}`,
  ]);
}
function $() {
  return ($ = e(() => {}))();
}
export {
  _ as A,
  x as C,
  ie as D,
  re as E,
  p as F,
  m as M,
  h as N,
  y as O,
  f as P,
  C as S,
  b as T,
  D as _,
  Z as a,
  T as b,
  Y as c,
  R as d,
  z as f,
  A as g,
  O as h,
  le as i,
  v as j,
  g as k,
  B as l,
  M as m,
  ue as n,
  X as o,
  j as p,
  Q as r,
  J as s,
  $ as t,
  V as u,
  E as v,
  ae as w,
  S as x,
  w as y,
};
//# sourceMappingURL=metric-helpers-8e4a35bc0398.js.map
