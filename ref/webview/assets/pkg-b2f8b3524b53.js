const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./auto-track-c4c9b822fca3.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./callback-d3e2038dfd64.js",
      "./middleware-784322495d4e.js",
      "./middleware-310dd01b0cc6.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./metric-helpers-8e4a35bc0398.js",
      "./load-script-d64a1e7ce422.js",
      "./query-string-42880befce75.js",
      "./helpers-acb0f45721c0.js",
      "./gracefulDecodeURIComponent-c5c02606df15.js",
      "./routing-middleware-7ff0d0c09cc6.js",
      "./ajs-destination-7f4374226c8d.js",
      "./is-plan-event-enabled-edb7e7f2c465.js",
      "./legacy-video-plugins-a3eb3fb62192.js",
      "./schema-filter-d75277954a4e.js",
      "./remote-middleware-5394f1d4d2e6.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $on as t,
  $un as n,
  Jon as r,
  Qon as i,
  Qun as a,
  Yon as o,
  Zon as s,
  esn as c,
  tsn as l,
} from "./app-shared-122c56612a72.js";
import {
  a as u,
  c as d,
  f,
  i as p,
  l as m,
  m as h,
  n as g,
  p as _,
  s as v,
  t as y,
} from "./middleware-310dd01b0cc6.js";
import {
  a as b,
  i as x,
  o as S,
  r as C,
  t as ee,
} from "./helpers-acb0f45721c0.js";
import { n as w } from "./callback-d3e2038dfd64.js";
import {
  A as te,
  C as T,
  D as ne,
  E,
  F as re,
  M as ie,
  N as ae,
  O as oe,
  P as se,
  S as ce,
  _ as le,
  a as ue,
  b as de,
  c as fe,
  d as pe,
  f as me,
  g as he,
  h as ge,
  i as _e,
  j as ve,
  k as ye,
  l as D,
  m as be,
  n as O,
  o as xe,
  p as Se,
  r as Ce,
  s as we,
  u as k,
  v as Te,
  w as A,
  x as Ee,
  y as De,
} from "./metric-helpers-8e4a35bc0398.js";
import { t as Oe } from "./gracefulDecodeURIComponent-c5c02606df15.js";
import {
  c as ke,
  d as Ae,
  i as je,
  l as j,
  n as Me,
  o as Ne,
  s as Pe,
  u as Fe,
} from "./load-script-d64a1e7ce422.js";
var Ie;
function Le() {
  return (Le = e(() => {
    Ie = function (e, t) {
      return Object.keys(e)
        .filter(function (n) {
          return t(n, e[n]);
        })
        .reduce(function (t, n) {
          return ((t[n] = e[n]), t);
        }, {});
    };
  }))();
}
var M;
function Re() {
  return (Re = e(() => {
    (l(),
      (M = (function (e) {
        s(t, e);
        function t(t, n) {
          var r = e.call(this, `${t} ${n}`) || this;
          return ((r.field = t), r);
        }
        return t;
      })(Error)));
  }))();
}
function ze(e) {
  if (!ee(e)) throw new M(`Event`, qe);
  if (typeof e != `object`) throw new M(`Event`, N);
}
function Be(e) {
  if (!S(e.type)) throw new M(`.type`, Ke);
}
function Ve(e) {
  if (!S(e.event)) throw new M(`.event`, Ke);
}
function He(e) {
  if (!b(e.properties)) throw new M(`.properties`, N);
}
function Ue(e) {
  if (!b(e.traits)) throw new M(`.traits`, N);
}
function We(e) {
  if (!S(e.messageId)) throw new M(`.messageId`, Ke);
}
function Ge(e) {
  (ze(e),
    Be(e),
    We(e),
    e.type === `track` && (Ve(e), He(e)),
    [`group`, `identify`].includes(e.type) && Ue(e));
}
var Ke, N, qe;
function Je() {
  return (Je = e(() => {
    (Re(), (Ke = `is not a string`), (N = `is not an object`), (qe = `is nil`));
  }))();
}
var Ye, Xe;
function Ze() {
  return (Ze = e(() => {
    (l(),
      Le(),
      Je(),
      (Ye = (function () {
        function e(e) {
          ((this.settings = e),
            (this.createMessageId = e.createMessageId),
            (this.onEventMethodCall = e.onEventMethodCall ?? function () {}),
            (this.onFinishedEvent = e.onFinishedEvent ?? function () {}));
        }
        return e;
      })()),
      (Xe = (function () {
        function e(e) {
          this.settings = new Ye(e);
        }
        return (
          (e.prototype.track = function (e, t, n, i) {
            return (
              this.settings.onEventMethodCall({ type: `track`, options: n }),
              this.normalize(
                r(r({}, this.baseEvent()), {
                  event: e,
                  type: `track`,
                  properties: t ?? {},
                  options: r({}, n),
                  integrations: r({}, i),
                }),
              )
            );
          }),
          (e.prototype.page = function (e, t, n, i, a) {
            this.settings.onEventMethodCall({ type: `page`, options: i });
            var o = {
              type: `page`,
              properties: r({}, n),
              options: r({}, i),
              integrations: r({}, a),
            };
            return (
              e !== null &&
                ((o.category = e),
                (o.properties = o.properties ?? {}),
                (o.properties.category = e)),
              t !== null && (o.name = t),
              this.normalize(r(r({}, this.baseEvent()), o))
            );
          }),
          (e.prototype.screen = function (e, t, n, i, a) {
            this.settings.onEventMethodCall({ type: `screen`, options: i });
            var o = {
              type: `screen`,
              properties: r({}, n),
              options: r({}, i),
              integrations: r({}, a),
            };
            return (
              e !== null && (o.category = e),
              t !== null && (o.name = t),
              this.normalize(r(r({}, this.baseEvent()), o))
            );
          }),
          (e.prototype.identify = function (e, t, n, i) {
            return (
              this.settings.onEventMethodCall({ type: `identify`, options: n }),
              this.normalize(
                r(r({}, this.baseEvent()), {
                  type: `identify`,
                  userId: e,
                  traits: t ?? {},
                  options: r({}, n),
                  integrations: i,
                }),
              )
            );
          }),
          (e.prototype.group = function (e, t, n, i) {
            return (
              this.settings.onEventMethodCall({ type: `group`, options: n }),
              this.normalize(
                r(r({}, this.baseEvent()), {
                  type: `group`,
                  traits: t ?? {},
                  options: r({}, n),
                  integrations: r({}, i),
                  groupId: e,
                }),
              )
            );
          }),
          (e.prototype.alias = function (e, t, n, i) {
            this.settings.onEventMethodCall({ type: `alias`, options: n });
            var a = {
              userId: e,
              type: `alias`,
              options: r({}, n),
              integrations: r({}, i),
            };
            return (
              t !== null && (a.previousId = t),
              e === void 0
                ? this.normalize(r(r({}, a), this.baseEvent()))
                : this.normalize(r(r({}, this.baseEvent()), a))
            );
          }),
          (e.prototype.baseEvent = function () {
            return { integrations: {}, options: {} };
          }),
          (e.prototype.context = function (e) {
            var t = [`userId`, `anonymousId`, `timestamp`, `messageId`];
            delete e.integrations;
            var n = Object.keys(e),
              r = e.context ?? {},
              i = {};
            return (
              n.forEach(function (n) {
                n !== `context` &&
                  (t.includes(n) ? h(i, n, e[n]) : h(r, n, e[n]));
              }),
              [r, i]
            );
          }),
          (e.prototype.normalize = function (e) {
            var n = Object.keys(e.integrations ?? {}).reduce(function (t, n) {
              var i;
              return r(r({}, t), ((i = {}), (i[n] = !!e.integrations?.[n]), i));
            }, {});
            e.options = Ie(e.options || {}, function (e, t) {
              return t !== void 0;
            });
            var i = r(r({}, n), e.options?.integrations),
              a = e.options ? this.context(e.options) : [],
              o = a[0],
              s = a[1],
              c = e.options,
              l = t(e, [`options`]),
              u = r(
                r(
                  r(r({ timestamp: new Date() }, l), {
                    context: o,
                    integrations: i,
                  }),
                  s,
                ),
                { messageId: c.messageId || this.settings.createMessageId() },
              );
            return (this.settings.onFinishedEvent(u), Ge(u), u);
          }),
          e
        );
      })()));
  }))();
}
function Qe(e, t) {
  var n = {};
  return (
    e.forEach(function (e) {
      var r = void 0;
      if (typeof t == `string`) {
        var i = e[t];
        r = typeof i == `string` ? i : JSON.stringify(i);
      } else t instanceof Function && (r = t(e));
      r !== void 0 && (n[r] = c(c([], n[r] ?? [], !0), [e], !1));
    }),
    n
  );
}
function $e() {
  return ($e = e(() => {
    l();
  }))();
}
var et;
function tt() {
  return (tt = e(() => {
    et = function (e) {
      return (
        typeof e == `object` &&
        !!e &&
        `then` in e &&
        typeof e.then == `function`
      );
    };
  }))();
}
var nt;
function rt() {
  return (rt = e(() => {
    (tt(),
      (nt = function () {
        var e,
          t,
          n = 0;
        return {
          done: function () {
            return e;
          },
          run: function (r) {
            var i = r();
            return (
              et(i) &&
                (++n === 1 &&
                  (e = new Promise(function (e) {
                    return (t = e);
                  })),
                i.finally(function () {
                  return --n === 0 && t();
                })),
              i
            );
          },
        };
      }));
  }))();
}
var it;
function at() {
  return (at = e(() => {
    (l(),
      $e(),
      ve(),
      m(),
      ae(),
      rt(),
      oe(),
      (it = (function (e) {
        s(t, e);
        function t(t) {
          var n = e.call(this) || this;
          return (
            (n.criticalTasks = nt()),
            (n.plugins = []),
            (n.failedInitializations = []),
            (n.flushing = !1),
            (n.queue = t),
            n.queue.on(ye, function () {
              n.scheduleFlush(0);
            }),
            n
          );
        }
        return (
          (t.prototype.register = function (e, t, n) {
            return o(this, void 0, void 0, function () {
              var r,
                a,
                o = this;
              return i(this, function (i) {
                switch (i.label) {
                  case 0:
                    return (
                      this.plugins.push(t),
                      (r = function (n) {
                        (o.failedInitializations.push(t.name),
                          o.emit(`initialization_failure`, t),
                          console.warn(t.name, n),
                          e.log(`warn`, `Failed to load destination`, {
                            plugin: t.name,
                            error: n,
                          }),
                          (o.plugins = o.plugins.filter(function (e) {
                            return e !== t;
                          })));
                      }),
                      t.type !== `destination` || t.name === `Segment.io`
                        ? [3, 1]
                        : (t.load(e, n).catch(r), [3, 4])
                    );
                  case 1:
                    return (i.trys.push([1, 3, , 4]), [4, t.load(e, n)]);
                  case 2:
                    return (i.sent(), [3, 4]);
                  case 3:
                    return ((a = i.sent()), r(a), [3, 4]);
                  case 4:
                    return [2];
                }
              });
            });
          }),
          (t.prototype.deregister = function (e, t, n) {
            return o(this, void 0, void 0, function () {
              var r;
              return i(this, function (i) {
                switch (i.label) {
                  case 0:
                    return (
                      i.trys.push([0, 3, , 4]),
                      t.unload ? [4, Promise.resolve(t.unload(e, n))] : [3, 2]
                    );
                  case 1:
                    (i.sent(), (i.label = 2));
                  case 2:
                    return (
                      (this.plugins = this.plugins.filter(function (e) {
                        return e.name !== t.name;
                      })),
                      [3, 4]
                    );
                  case 3:
                    return (
                      (r = i.sent()),
                      e.log(`warn`, `Failed to unload destination`, {
                        plugin: t.name,
                        error: r,
                      }),
                      [3, 4]
                    );
                  case 4:
                    return [2];
                }
              });
            });
          }),
          (t.prototype.dispatch = function (e) {
            return o(this, void 0, void 0, function () {
              var t;
              return i(this, function (n) {
                return (
                  e.log(`debug`, `Dispatching`),
                  e.stats.increment(`message_dispatched`),
                  this.queue.push(e),
                  (t = this.subscribeToDelivery(e)),
                  this.scheduleFlush(0),
                  [2, t]
                );
              });
            });
          }),
          (t.prototype.subscribeToDelivery = function (e) {
            return o(this, void 0, void 0, function () {
              var t = this;
              return i(this, function (n) {
                return [
                  2,
                  new Promise(function (n) {
                    var r = function (i, a) {
                      i.isSame(e) && (t.off(`flush`, r), n(i));
                    };
                    t.on(`flush`, r);
                  }),
                ];
              });
            });
          }),
          (t.prototype.dispatchSingle = function (e) {
            return o(this, void 0, void 0, function () {
              var t = this;
              return i(this, function (n) {
                return (
                  e.log(`debug`, `Dispatching`),
                  e.stats.increment(`message_dispatched`),
                  this.queue.updateAttempts(e),
                  (e.attempts = 1),
                  [
                    2,
                    this.deliver(e).catch(function (n) {
                      return t.enqueuRetry(n, e)
                        ? t.subscribeToDelivery(e)
                        : (e.setFailedDelivery({ reason: n }), e);
                    }),
                  ]
                );
              });
            });
          }),
          (t.prototype.isEmpty = function () {
            return this.queue.length === 0;
          }),
          (t.prototype.scheduleFlush = function (e) {
            var t = this;
            (e === void 0 && (e = 500),
              !this.flushing &&
                ((this.flushing = !0),
                setTimeout(function () {
                  t.flush().then(function () {
                    setTimeout(function () {
                      ((t.flushing = !1), t.queue.length && t.scheduleFlush(0));
                    }, 0);
                  });
                }, e)));
          }),
          (t.prototype.deliver = function (e) {
            return o(this, void 0, void 0, function () {
              var t, n, r, a;
              return i(this, function (i) {
                switch (i.label) {
                  case 0:
                    return [4, this.criticalTasks.done()];
                  case 1:
                    (i.sent(), (t = Date.now()), (i.label = 2));
                  case 2:
                    return (i.trys.push([2, 4, , 5]), [4, this.flushOne(e)]);
                  case 3:
                    return (
                      (e = i.sent()),
                      (n = Date.now() - t),
                      this.emit(`delivery_success`, e),
                      e.stats.gauge(`delivered`, n),
                      e.log(`debug`, `Delivered`, e.event),
                      [2, e]
                    );
                  case 4:
                    throw (
                      (r = i.sent()),
                      (a = r),
                      e.log(`error`, `Failed to deliver`, a),
                      this.emit(`delivery_failure`, e, a),
                      e.stats.increment(`delivery_failed`),
                      r
                    );
                  case 5:
                    return [2];
                }
              });
            });
          }),
          (t.prototype.enqueuRetry = function (e, t) {
            return e instanceof v && !e.retry
              ? !1
              : this.queue.pushWithBackoff(t);
          }),
          (t.prototype.flush = function () {
            return o(this, void 0, void 0, function () {
              var e, t, n;
              return i(this, function (r) {
                switch (r.label) {
                  case 0:
                    if (this.queue.length === 0 || ((e = this.queue.pop()), !e))
                      return [2, []];
                    ((e.attempts = this.queue.getAttempts(e)), (r.label = 1));
                  case 1:
                    return (r.trys.push([1, 3, , 4]), [4, this.deliver(e)]);
                  case 2:
                    return ((e = r.sent()), this.emit(`flush`, e, !0), [3, 4]);
                  case 3:
                    return (
                      (t = r.sent()),
                      (n = this.enqueuRetry(t, e)),
                      n ||
                        (e.setFailedDelivery({ reason: t }),
                        this.emit(`flush`, e, !1)),
                      [2, []]
                    );
                  case 4:
                    return [2, [e]];
                }
              });
            });
          }),
          (t.prototype.isReady = function () {
            return !0;
          }),
          (t.prototype.availableExtensions = function (e) {
            var t = Qe(
                this.plugins.filter(function (t) {
                  var n;
                  if (t.type !== `destination` && t.name !== `Segment.io`)
                    return !0;
                  var r = void 0;
                  return (
                    (n = t.alternativeNames) == null ||
                      n.forEach(function (t) {
                        e[t] !== void 0 && (r = e[t]);
                      }),
                    e[t.name] ?? r ?? (t.name === `Segment.io` || e.All) !== !1
                  );
                }),
                `type`,
              ),
              n = t.before,
              r = n === void 0 ? [] : n,
              i = t.enrichment,
              a = i === void 0 ? [] : i,
              o = t.destination,
              s = o === void 0 ? [] : o,
              c = t.after;
            return {
              before: r,
              enrichment: a,
              destinations: s,
              after: c === void 0 ? [] : c,
            };
          }),
          (t.prototype.flushOne = function (e) {
            return o(this, void 0, void 0, function () {
              var t, n, r, a, o, s, c, l, u, f, c, p, m, h, g;
              return i(this, function (i) {
                switch (i.label) {
                  case 0:
                    if (!this.isReady()) throw Error(`Not ready`);
                    (e.attempts > 1 && this.emit(`delivery_retry`, e),
                      (t = this.availableExtensions(
                        e.event.integrations ?? {},
                      )),
                      (n = t.before),
                      (r = t.enrichment),
                      (a = 0),
                      (o = n),
                      (i.label = 1));
                  case 1:
                    return a < o.length ? ((s = o[a]), [4, ne(e, s)]) : [3, 4];
                  case 2:
                    ((c = i.sent()),
                      c instanceof d && (e = c),
                      this.emit(`message_enriched`, e, s),
                      (i.label = 3));
                  case 3:
                    return (a++, [3, 1]);
                  case 4:
                    ((l = 0), (u = r), (i.label = 5));
                  case 5:
                    return l < u.length ? ((f = u[l]), [4, E(e, f)]) : [3, 8];
                  case 6:
                    ((c = i.sent()),
                      c instanceof d && (e = c),
                      this.emit(`message_enriched`, e, f),
                      (i.label = 7));
                  case 7:
                    return (l++, [3, 5]);
                  case 8:
                    return (
                      (p = this.availableExtensions(
                        e.event.integrations ?? {},
                      )),
                      (m = p.destinations),
                      (h = p.after),
                      [
                        4,
                        new Promise(function (t, n) {
                          setTimeout(function () {
                            var r = m.map(function (t) {
                              return E(e, t);
                            });
                            Promise.all(r).then(t).catch(n);
                          }, 0);
                        }),
                      ]
                    );
                  case 9:
                    return (
                      i.sent(),
                      e.stats.increment(`message_delivered`),
                      this.emit(`message_delivered`, e),
                      (g = h.map(function (t) {
                        return E(e, t);
                      })),
                      [4, Promise.all(g)]
                    );
                  case 10:
                    return (i.sent(), [2, e]);
                }
              });
            });
          }),
          t
        );
      })(ie)));
  }))();
}
function ot(e, t, n, r) {
  return o(this, void 0, void 0, function () {
    var a, o;
    return i(this, function (i) {
      switch (i.label) {
        case 0:
          return (
            n.emit(`dispatch_start`, e),
            (a = Date.now()),
            t.isEmpty() ? [4, t.dispatchSingle(e)] : [3, 2]
          );
        case 1:
          return ((o = i.sent()), [3, 4]);
        case 2:
          return [4, t.dispatch(e)];
        case 3:
          ((o = i.sent()), (i.label = 4));
        case 4:
          return r?.callback ? [4, w(o, r.callback, st(a, r.timeout))] : [3, 6];
        case 5:
          ((o = i.sent()), (i.label = 6));
        case 6:
          return (r?.debug && o.flush(), [2, o]);
      }
    });
  });
}
var st;
function ct() {
  return (ct = e(() => {
    (l(),
      (st = function (e, t) {
        var n = Date.now() - e;
        return Math.max((t ?? 300) - n, 0);
      }));
  }))();
}
function lt(e, t, n, r) {
  var i = [e, t, n, r],
    a = b(e) ? e.event : e;
  if (!a || !S(a)) throw Error(`Event missing`);
  var o = b(e) ? (e.properties ?? {}) : b(t) ? t : {},
    s = {};
  (C(n) || (s = n ?? {}), b(e) && !C(t) && (s = t ?? {}));
  var c = i.find(C);
  return [a, o, s, c];
}
function ut(e, t, n, r, i) {
  var a,
    o,
    s = null,
    c = null,
    l = [e, t, n, r, i],
    u = l.filter(S);
  u.length === 1
    ? S(l[1])
      ? ((c = l[1]), (s = null))
      : ((c = u[0]), (s = null))
    : u.length === 2 &&
      (typeof l[0] == `string` && (s = l[0]),
      typeof l[1] == `string` && (c = l[1]));
  var d = l.find(C),
    f = l.filter(b);
  return (
    f.length === 1
      ? b(l[2])
        ? ((o = {}), (a = l[2]))
        : b(l[3])
          ? ((a = {}), (o = l[3]))
          : ((a = f[0]), (o = {}))
      : f.length === 2 && ((a = f[0]), (o = f[1])),
    [s, c, (a ??= {}), (o ??= {}), d]
  );
}
function dt(e, t, n, r) {
  (x(e) && (e = e.toString()), x(t) && (t = t.toString()));
  var i = [e, t, n, r],
    a = i.filter(S),
    o = a[0],
    s = o === void 0 ? e : o,
    c = a[1],
    l = c === void 0 ? null : c,
    u = i.filter(b)[0];
  return [s, l, u === void 0 ? {} : u, i.find(C)];
}
var P;
function ft() {
  return (ft = e(() => {
    P = function (e) {
      return function () {
        for (
          var t = [...arguments],
            n = {},
            r = [`callback`, `options`, `traits`, `id`],
            i = 0,
            a = t;
          i < a.length;
          i++
        ) {
          var o = a[i],
            s = r.pop();
          if (s === `id`) {
            if (S(o) || x(o)) {
              n.id = o.toString();
              continue;
            }
            if (o == null) continue;
            s = r.pop();
          }
          if (
            ((s === `traits` || s === `options`) &&
              (o == null || b(o)) &&
              (n[s] = o),
            C(o))
          ) {
            n.callback = o;
            break;
          }
        }
        return [n.id ?? e.id(), n.traits ?? {}, n.options ?? {}, n.callback];
      };
    };
  }))();
}
function pt(e) {
  return (
    Object.prototype.toString.call(e).slice(8, -1).toLowerCase() === `object`
  );
}
function mt(e) {
  if (!pt(e) || e.__t !== `bpc`) return !1;
  for (var t in e) if (!gt.includes(t)) return !1;
  return !0;
}
var ht, gt, _t, vt, yt, bt, xt, St;
function Ct() {
  return (Ct = e(() => {
    ((ht = function (e, t, n, r, i, a) {
      return { __t: `bpc`, c: t, p: r, u: e, s: n, t: i, r: a };
    }),
      (gt = Object.keys(ht(``, ``, ``, ``, ``, ``))),
      (_t = function (e, t) {
        return e.indexOf(`?`) > -1 ? e : e + t;
      }),
      (vt = function (e) {
        var t = e.indexOf(`#`);
        return t === -1 ? e : e.slice(0, t);
      }),
      (yt = function (e) {
        try {
          return new URL(e).pathname;
        } catch {
          return e[0] === `/` ? e : `/` + e;
        }
      }),
      (bt = function (e) {
        var t = e.c,
          n = e.p,
          r = e.s,
          i = e.u,
          a = e.r,
          o = e.t;
        return {
          path: t ? yt(t) : n,
          referrer: a,
          search: r,
          title: o,
          url: t ? _t(t, r) : vt(i),
        };
      }),
      (xt = function () {
        var e = document.querySelector(`link[rel='canonical']`);
        return ht(
          location.href,
          (e && e.getAttribute(`href`)) || void 0,
          location.search,
          location.pathname,
          document.title,
          document.referrer,
        );
      }),
      (St = function () {
        return bt(xt());
      }));
  }))();
}
function wt(e, t) {
  return Object.assign.apply(
    Object,
    c(
      [{}],
      t.map(function (t) {
        var n;
        if (e && Object.prototype.hasOwnProperty.call(e, t))
          return ((n = {}), (n[t] = e[t]), n);
      }),
      !1,
    ),
  );
}
function Tt() {
  return (Tt = e(() => {
    l();
  }))();
}
var F;
function Et() {
  return (Et = e(() => {
    (l(),
      Tt(),
      Ct(),
      (F = function (e, t) {
        t === void 0 && (t = St());
        var n = e.context,
          i;
        (e.type === `page` &&
          ((i = e.properties && wt(e.properties, Object.keys(t))),
          (e.properties = r(
            r(r({}, t), e.properties),
            e.name ? { name: e.name } : {},
          ))),
          (n.page = r(r(r({}, t), i), n.page)));
      }));
  }))();
}
var Dt;
function Ot() {
  return (Ot = e(() => {
    (l(),
      f(),
      Et(),
      Ze(),
      (Dt = (function (e) {
        s(t, e);
        function t(t) {
          var n =
            e.call(this, {
              createMessageId: function () {
                return `ajs-next-${Date.now()}-${_()}`;
              },
              onEventMethodCall: function (e) {
                var t = e.options;
                n.maybeUpdateAnonId(t);
              },
              onFinishedEvent: function (e) {
                return (n.addIdentity(e), e);
              },
            }) || this;
          return ((n.user = t), n);
        }
        return (
          (t.prototype.maybeUpdateAnonId = function (e) {
            e != null && e.anonymousId && this.user.anonymousId(e.anonymousId);
          }),
          (t.prototype.addIdentity = function (e) {
            (this.user.id() && (e.userId = this.user.id()),
              this.user.anonymousId() &&
                (e.anonymousId = this.user.anonymousId()));
          }),
          (t.prototype.track = function (t, n, r, i, a) {
            var o = e.prototype.track.call(this, t, n, r, i);
            return (F(o, a), o);
          }),
          (t.prototype.page = function (t, n, r, i, a, o) {
            var s = e.prototype.page.call(this, t, n, r, i, a);
            return (F(s, o), s);
          }),
          (t.prototype.screen = function (t, n, r, i, a, o) {
            var s = e.prototype.screen.call(this, t, n, r, i, a);
            return (F(s, o), s);
          }),
          (t.prototype.identify = function (t, n, r, i, a) {
            var o = e.prototype.identify.call(this, t, n, r, i);
            return (F(o, a), o);
          }),
          (t.prototype.group = function (t, n, r, i, a) {
            var o = e.prototype.group.call(this, t, n, r, i);
            return (F(o, a), o);
          }),
          (t.prototype.alias = function (t, n, r, i, a) {
            var o = e.prototype.alias.call(this, t, n, r, i);
            return (F(o, a), o);
          }),
          t
        );
      })(Xe)));
  }))();
}
var kt;
function At() {
  return (At = e(() => {
    kt = function (e) {
      return `addMiddleware` in e && e.type === `destination`;
    };
  }))();
}
var jt;
function Mt() {
  return (Mt = e(() => {
    (l(),
      fe(),
      at(),
      T(),
      (jt = (function (e) {
        s(t, e);
        function t(t) {
          return e.call(this, typeof t == `string` ? new we(4, t) : t) || this;
        }
        return (
          (t.prototype.flush = function () {
            return o(this, void 0, void 0, function () {
              return i(this, function (t) {
                return A() ? [2, []] : [2, e.prototype.flush.call(this)];
              });
            });
          }),
          t
        );
      })(it)));
  }))();
}
function Nt(e) {
  for (
    var t = e.constructor.prototype, n = 0, r = Object.getOwnPropertyNames(t);
    n < r.length;
    n++
  ) {
    var i = r[n];
    if (i !== `constructor`) {
      var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, i);
      a && typeof a.value == `function` && (e[i] = e[i].bind(e));
    }
  }
  return e;
}
function I(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t];
    for (var r in n) e[r] = n[r];
  }
  return e;
}
function Pt(e, t) {
  function n(n, r, i) {
    if (!(typeof document > `u`)) {
      ((i = I({}, t, i)),
        typeof i.expires == `number` &&
          (i.expires = new Date(Date.now() + i.expires * 864e5)),
        i.expires && (i.expires = i.expires.toUTCString()),
        (n = encodeURIComponent(n)
          .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
          .replace(/[()]/g, escape)));
      var a = ``;
      for (var o in i)
        i[o] &&
          ((a += `; ` + o), i[o] !== !0 && (a += `=` + i[o].split(`;`)[0]));
      return (document.cookie = n + `=` + e.write(r, n) + a);
    }
  }
  function r(t) {
    if (!(typeof document > `u` || (arguments.length && !t))) {
      for (
        var n = document.cookie ? document.cookie.split(`; `) : [],
          r = {},
          i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i].split(`=`),
          o = a.slice(1).join(`=`);
        try {
          var s = decodeURIComponent(a[0]);
          if (((r[s] = e.read(o, s)), t === s)) break;
        } catch {}
      }
      return t ? r[t] : r;
    }
  }
  return Object.create(
    {
      set: n,
      get: r,
      remove: function (e, t) {
        n(e, ``, I({}, t, { expires: -1 }));
      },
      withAttributes: function (e) {
        return Pt(this.converter, I({}, this.attributes, e));
      },
      withConverter: function (e) {
        return Pt(I({}, this.converter, e), this.attributes);
      },
    },
    {
      attributes: { value: Object.freeze(t) },
      converter: { value: Object.freeze(e) },
    },
  );
}
var Ft, L;
function R() {
  return (R = e(() => {
    ((Ft = {
      read: function (e) {
        return (
          e[0] === `"` && (e = e.slice(1, -1)),
          e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent)
        );
      },
      write: function (e) {
        return encodeURIComponent(e).replace(
          /%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,
          decodeURIComponent,
        );
      },
    }),
      (L = Pt(Ft, { path: `/` })));
  }))();
}
function It(e) {
  var t = e.hostname.split(`.`),
    n = t[t.length - 1],
    r = [];
  if ((t.length === 4 && parseInt(n, 10) > 0) || t.length <= 1) return r;
  for (var i = t.length - 2; i >= 0; --i) r.push(t.slice(i).join(`.`));
  return r;
}
function Lt(e) {
  try {
    return new URL(e);
  } catch {
    return;
  }
}
function Rt(e) {
  var t = Lt(e);
  if (t)
    for (var n = It(t), r = 0; r < n.length; ++r) {
      var i = `__tld__`,
        a = n[r],
        o = { domain: `.` + a };
      try {
        if ((L.set(i, `1`, o), L.get(i))) return (L.remove(i, o), a);
      } catch {
        return;
      }
    }
}
function zt() {
  return (zt = e(() => {
    R();
  }))();
}
var Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    (l(),
      R(),
      zt(),
      (Bt = 365),
      (Vt = (function () {
        function e(t) {
          (t === void 0 && (t = e.defaults),
            (this.options = r(r({}, e.defaults), t)));
        }
        return (
          Object.defineProperty(e, "defaults", {
            get: function () {
              return {
                maxage: Bt,
                domain: Rt(window.location.href),
                path: `/`,
                sameSite: `Lax`,
              };
            },
            enumerable: !1,
            configurable: !0,
          }),
          (e.prototype.opts = function () {
            return {
              sameSite: this.options.sameSite,
              expires: this.options.maxage,
              domain: this.options.domain,
              path: this.options.path,
              secure: this.options.secure,
            };
          }),
          (e.prototype.get = function (e) {
            try {
              var t = L.get(e);
              if (t == null) return null;
              try {
                return JSON.parse(t) ?? null;
              } catch {
                return t ?? null;
              }
            } catch {
              return null;
            }
          }),
          (e.prototype.set = function (e, t) {
            typeof t == `string`
              ? L.set(e, t, this.opts())
              : t === null
                ? L.remove(e, this.opts())
                : L.set(e, JSON.stringify(t), this.opts());
          }),
          (e.prototype.remove = function (e) {
            return L.remove(e, this.opts());
          }),
          e
        );
      })()));
  }))();
}
var Ut;
function Wt() {
  return (Wt = e(() => {
    Ut = (function () {
      function e() {}
      return (
        (e.prototype.localStorageWarning = function (e, t) {
          console.warn(`Unable to access ${e}, localStorage may be ${t}`);
        }),
        (e.prototype.get = function (e) {
          try {
            var t = localStorage.getItem(e);
            if (t === null) return null;
            try {
              return JSON.parse(t) ?? null;
            } catch {
              return t ?? null;
            }
          } catch {
            return (this.localStorageWarning(e, `unavailable`), null);
          }
        }),
        (e.prototype.set = function (e, t) {
          try {
            localStorage.setItem(e, JSON.stringify(t));
          } catch {
            this.localStorageWarning(e, `full`);
          }
        }),
        (e.prototype.remove = function (e) {
          try {
            return localStorage.removeItem(e);
          } catch {
            this.localStorageWarning(e, `unavailable`);
          }
        }),
        e
      );
    })();
  }))();
}
var z;
function Gt() {
  return (Gt = e(() => {
    z = (function () {
      function e() {
        this.cache = {};
      }
      return (
        (e.prototype.get = function (e) {
          return this.cache[e] ?? null;
        }),
        (e.prototype.set = function (e, t) {
          this.cache[e] = t;
        }),
        (e.prototype.remove = function (e) {
          delete this.cache[e];
        }),
        e
      );
    })();
  }))();
}
var B;
function Kt() {
  return (Kt = e(() => {
    B = { Cookie: `cookie`, LocalStorage: `localStorage`, Memory: `memory` };
  }))();
}
function qt(e) {
  return (
    e &&
    e.stores &&
    Array.isArray(e.stores) &&
    e.stores.every(function (e) {
      return Object.values(B).includes(e);
    })
  );
}
function Jt(e) {
  return typeof e == `object` && e.name !== void 0;
}
function Yt() {
  return (Yt = e(() => {
    Kt();
  }))();
}
var V, H;
function Xt() {
  return (Xt = e(() => {
    ((V = function (e, t, n, r) {
      console.warn(`${e.constructor.name}: Can't ${t} key "${n}" | Err: ${r}`);
    }),
      (H = (function () {
        function e(e) {
          this.stores = e;
        }
        return (
          (e.prototype.get = function (e) {
            for (var t = null, n = 0, r = this.stores; n < r.length; n++) {
              var i = r[n];
              try {
                if (((t = i.get(e)), t != null)) return t;
              } catch (t) {
                V(i, `get`, e, t);
              }
            }
            return null;
          }),
          (e.prototype.set = function (e, t) {
            this.stores.forEach(function (n) {
              try {
                n.set(e, t);
              } catch (t) {
                V(n, `set`, e, t);
              }
            });
          }),
          (e.prototype.clear = function (e) {
            this.stores.forEach(function (t) {
              try {
                t.remove(e);
              } catch (n) {
                V(t, `remove`, e, n);
              }
            });
          }),
          (e.prototype.getAndSync = function (e) {
            var t = this.get(e),
              n = typeof t == `number` ? t.toString() : t;
            return (this.set(e, n), n);
          }),
          e
        );
      })()));
  }))();
}
function Zt(e) {
  return e.map(function (e) {
    var t, n;
    switch ((Jt(e) ? ((t = e.name), (n = e.settings)) : (t = e), t)) {
      case B.Cookie:
        return new Vt(n);
      case B.LocalStorage:
        return new Ut();
      case B.Memory:
        return new z();
      default:
        throw Error(`Unknown Store Type: ${e}`);
    }
  });
}
function Qt(e, t) {
  return e.map(function (e) {
    return t && e === B.Cookie ? { name: e, settings: t } : e;
  });
}
function U() {
  return (U = e(() => {
    (Ht(), Wt(), Gt(), Yt(), Kt(), Xt());
  }))();
}
var W, G, $t, en;
function tn() {
  return (tn = e(() => {
    (l(),
      f(),
      U(),
      (W = {
        persist: !0,
        cookie: { key: `ajs_user_id`, oldKey: `ajs_user` },
        localStorage: { key: `ajs_user_traits` },
      }),
      (G = (function () {
        function e(e, t) {
          e === void 0 && (e = W);
          var n = this;
          ((this.options = {}),
            (this.id = function (e) {
              if (n.options.disable) return null;
              var t = n.identityStore.getAndSync(n.idKey);
              e !== void 0 &&
                (n.identityStore.set(n.idKey, e),
                e !== t && t !== null && e !== null && n.anonymousId(null));
              var r = n.identityStore.getAndSync(n.idKey);
              if (r) return r;
              var i = n.legacyUserStore.get(W.cookie.oldKey);
              return i ? (typeof i == `object` ? i.id : i) : null;
            }),
            (this.anonymousId = function (e) {
              if (n.options.disable) return null;
              if (e === void 0) {
                var t =
                  n.identityStore.getAndSync(n.anonKey) ?? n.legacySIO()?.[0];
                if (t) return t;
              }
              return e === null
                ? (n.identityStore.set(n.anonKey, null),
                  n.identityStore.getAndSync(n.anonKey))
                : (n.identityStore.set(n.anonKey, e ?? _()),
                  n.identityStore.getAndSync(n.anonKey));
            }),
            (this.traits = function (e) {
              if (!n.options.disable)
                return (
                  e === null && (e = {}),
                  e && n.traitsStore.set(n.traitsKey, e ?? {}),
                  n.traitsStore.get(n.traitsKey) ?? {}
                );
            }),
            (this.options = r(r({}, W), e)),
            (this.cookieOptions = t),
            (this.idKey = e.cookie?.key ?? W.cookie.key),
            (this.traitsKey = e.localStorage?.key ?? W.localStorage.key),
            (this.anonKey = `ajs_anonymous_id`),
            (this.identityStore = this.createStorage(this.options, t)),
            (this.legacyUserStore = this.createStorage(
              this.options,
              t,
              function (e) {
                return e === B.Cookie;
              },
            )),
            (this.traitsStore = this.createStorage(
              this.options,
              t,
              function (e) {
                return e !== B.Cookie;
              },
            )));
          var i = this.legacyUserStore.get(W.cookie.oldKey);
          (i &&
            typeof i == `object` &&
            (i.id && this.id(i.id), i.traits && this.traits(i.traits)),
            Nt(this));
        }
        return (
          (e.prototype.legacySIO = function () {
            var e = this.legacyUserStore.get(`_sio`);
            if (!e) return null;
            var t = e.split(`----`);
            return [t[0], t[1]];
          }),
          (e.prototype.identify = function (e, t) {
            if (!this.options.disable) {
              t ??= {};
              var n = this.id();
              ((n === null || n === e) && (t = r(r({}, this.traits()), t)),
                e && this.id(e),
                this.traits(t));
            }
          }),
          (e.prototype.logout = function () {
            (this.anonymousId(null), this.id(null), this.traits({}));
          }),
          (e.prototype.reset = function () {
            (this.logout(),
              this.identityStore.clear(this.idKey),
              this.identityStore.clear(this.anonKey),
              this.traitsStore.clear(this.traitsKey));
          }),
          (e.prototype.load = function () {
            return new e(this.options, this.cookieOptions);
          }),
          (e.prototype.save = function () {
            return !0;
          }),
          (e.prototype.createStorage = function (e, t, n) {
            var r = [B.LocalStorage, B.Cookie, B.Memory];
            return e.disable
              ? new H([])
              : e.persist
                ? (e.storage !== void 0 &&
                    e.storage !== null &&
                    qt(e.storage) &&
                    (r = e.storage.stores),
                  e.localStorageFallbackDisabled &&
                    (r = r.filter(function (e) {
                      return e !== B.LocalStorage;
                    })),
                  n && (r = r.filter(n)),
                  new H(Zt(Qt(r, t))))
                : new H([new z()]);
          }),
          (e.defaults = W),
          e
        );
      })()),
      ($t = {
        persist: !0,
        cookie: { key: `ajs_group_id` },
        localStorage: { key: `ajs_group_properties` },
      }),
      (en = (function (e) {
        s(t, e);
        function t(t, n) {
          t === void 0 && (t = $t);
          var i = e.call(this, r(r({}, $t), t), n) || this;
          return ((i.anonymousId = function (e) {}), Nt(i), i);
        }
        return t;
      })(G)));
  }))();
}
var nn;
function rn() {
  return (rn = e(() => {
    nn = function (e) {
      return (
        typeof e == `object` &&
        !!e &&
        `then` in e &&
        typeof e.then == `function`
      );
    };
  }))();
}
function K(e, t) {
  return o(this, void 0, void 0, function () {
    var n, r;
    return i(this, function (i) {
      switch (i.label) {
        case 0:
          return (
            i.trys.push([0, 3, , 4]),
            t.called
              ? [2, void 0]
              : ((t.called = !0),
                (n = e[t.method].apply(e, t.args)),
                nn(n) ? [4, n] : [3, 2])
          );
        case 1:
          (i.sent(), (i.label = 2));
        case 2:
          return (t.resolve(n), [3, 4]);
        case 3:
          return ((r = i.sent()), t.reject(r), [3, 4]);
        case 4:
          return [2];
      }
    });
  });
}
var an, on, sn, cn, ln, un, q, dn, J, fn, pn;
function mn() {
  return (mn = e(() => {
    (l(),
      rn(),
      le(),
      j(),
      Ct(),
      he(),
      (an = function (e, t, n) {
        n.getAndRemove(e).forEach(function (e) {
          K(t, e).catch(console.error);
        });
      }),
      (on = function (e, t) {
        return o(void 0, void 0, void 0, function () {
          var n, r, a;
          return i(this, function (i) {
            switch (i.label) {
              case 0:
                ((n = 0),
                  (r = t.getAndRemove(`addSourceMiddleware`)),
                  (i.label = 1));
              case 1:
                return n < r.length
                  ? ((a = r[n]), [4, K(e, a).catch(console.error)])
                  : [3, 4];
              case 2:
                (i.sent(), (i.label = 3));
              case 3:
                return (n++, [3, 1]);
              case 4:
                return [2];
            }
          });
        });
      }),
      (sn = function (e, t) {
        return o(void 0, void 0, void 0, function () {
          var n, r, a;
          return i(this, function (i) {
            switch (i.label) {
              case 0:
                ((n = 0), (r = t.getAndRemove(`register`)), (i.label = 1));
              case 1:
                return n < r.length
                  ? ((a = r[n]), [4, K(e, a).catch(console.error)])
                  : [3, 4];
              case 2:
                (i.sent(), (i.label = 3));
              case 3:
                return (n++, [3, 1]);
              case 4:
                return [2];
            }
          });
        });
      }),
      (cn = an.bind(void 0, `on`)),
      (ln = an.bind(void 0, `setAnonymousId`)),
      (un = function (e, t) {
        Object.keys(t.calls).forEach(function (n) {
          t.getAndRemove(n).forEach(function (t) {
            setTimeout(function () {
              K(e, t).catch(console.error);
            }, 0);
          });
        });
      }),
      (q = function (e) {
        if (dn(e)) {
          var t = e.pop();
          return bt(t);
        }
      }),
      (dn = function (e) {
        var t = e[e.length - 1];
        return mt(t);
      }),
      (J = (function () {
        function e(e, t, n, r) {
          (n === void 0 && (n = function () {}),
            r === void 0 && (r = console.error),
            (this.method = e),
            (this.resolve = n),
            (this.reject = r),
            (this.called = !1),
            (this.args = t));
        }
        return e;
      })()),
      (fn = (function () {
        function e() {
          var e = [...arguments];
          ((this._callMap = {}), this.add.apply(this, e));
        }
        return (
          Object.defineProperty(e.prototype, "calls", {
            get: function () {
              return (this._pushSnippetWindowBuffer(), this._callMap);
            },
            set: function (e) {
              this._callMap = e;
            },
            enumerable: !1,
            configurable: !0,
          }),
          (e.prototype.get = function (e) {
            return this.calls[e] ?? [];
          }),
          (e.prototype.getAndRemove = function (e) {
            var t = this.get(e);
            return ((this.calls[e] = []), t);
          }),
          (e.prototype.add = function () {
            for (var e = this, t = [], n = 0; n < arguments.length; n++)
              t[n] = arguments[n];
            t.forEach(function (t) {
              ([
                `track`,
                `screen`,
                `alias`,
                `group`,
                `page`,
                `identify`,
              ].includes(t.method) &&
                !dn(t.args) &&
                (t.args = c(c([], t.args, !0), [xt()], !1)),
                e.calls[t.method]
                  ? e.calls[t.method].push(t)
                  : (e.calls[t.method] = [t]));
            });
          }),
          (e.prototype.clear = function () {
            (this._pushSnippetWindowBuffer(), (this.calls = {}));
          }),
          (e.prototype.toArray = function () {
            var e;
            return (e = []).concat.apply(e, Object.values(this.calls));
          }),
          (e.prototype._pushSnippetWindowBuffer = function () {
            if (ge() !== `npm`) {
              var e = ke();
              if (Array.isArray(e)) {
                var t = e.splice(0, e.length).map(function (e) {
                  var t = e[0];
                  return new J(t, e.slice(1));
                });
                this.add.apply(this, t);
              }
            }
          }),
          e
        );
      })()),
      (pn = (function () {
        function e(e) {
          var t = this;
          ((this.trackSubmit = this._createMethod(`trackSubmit`)),
            (this.trackClick = this._createMethod(`trackClick`)),
            (this.trackLink = this._createMethod(`trackLink`)),
            (this.pageView = this._createMethod(`pageview`)),
            (this.identify = this._createMethod(`identify`)),
            (this.reset = this._createMethod(`reset`)),
            (this.group = this._createMethod(`group`)),
            (this.track = this._createMethod(`track`)),
            (this.ready = this._createMethod(`ready`)),
            (this.alias = this._createMethod(`alias`)),
            (this.debug = this._createChainableMethod(`debug`)),
            (this.page = this._createMethod(`page`)),
            (this.once = this._createChainableMethod(`once`)),
            (this.off = this._createChainableMethod(`off`)),
            (this.on = this._createChainableMethod(`on`)),
            (this.addSourceMiddleware =
              this._createMethod(`addSourceMiddleware`)),
            (this.setAnonymousId = this._createMethod(`setAnonymousId`)),
            (this.addDestinationMiddleware = this._createMethod(
              `addDestinationMiddleware`,
            )),
            (this.screen = this._createMethod(`screen`)),
            (this.register = this._createMethod(`register`)),
            (this.deregister = this._createMethod(`deregister`)),
            (this.user = this._createMethod(`user`)),
            (this.VERSION = Te),
            (this._preInitBuffer = new fn()),
            (this._promise = e(this._preInitBuffer)),
            this._promise
              .then(function (e) {
                var n = e[0],
                  r = e[1];
                ((t.instance = n), (t.ctx = r));
              })
              .catch(function () {}));
        }
        return (
          (e.prototype.then = function () {
            for (var e, t = [], n = 0; n < arguments.length; n++)
              t[n] = arguments[n];
            return (e = this._promise).then.apply(e, t);
          }),
          (e.prototype.catch = function () {
            for (var e, t = [], n = 0; n < arguments.length; n++)
              t[n] = arguments[n];
            return (e = this._promise).catch.apply(e, t);
          }),
          (e.prototype.finally = function () {
            for (var e, t = [], n = 0; n < arguments.length; n++)
              t[n] = arguments[n];
            return (e = this._promise).finally.apply(e, t);
          }),
          (e.prototype._createMethod = function (e) {
            var t = this;
            return function () {
              for (var n, r = [], i = 0; i < arguments.length; i++)
                r[i] = arguments[i];
              if (t.instance) {
                var a = (n = t.instance)[e].apply(n, r);
                return Promise.resolve(a);
              }
              return new Promise(function (n, i) {
                t._preInitBuffer.add(new J(e, r, n, i));
              });
            };
          }),
          (e.prototype._createChainableMethod = function (e) {
            var t = this;
            return function () {
              for (var n, r = [], i = 0; i < arguments.length; i++)
                r[i] = arguments[i];
              return t.instance
                ? ((n = t.instance)[e].apply(n, r), t)
                : (t._preInitBuffer.add(new J(e, r)), t);
            };
          }),
          e
        );
      })()));
  }))();
}
var hn;
function gn() {
  return (gn = e(() => {
    hn = function (e) {
      var t = !1;
      (window.addEventListener(`pagehide`, function () {
        t || ((t = !0), e(t));
      }),
        document.addEventListener(`visibilitychange`, function () {
          if (document.visibilityState == `hidden`) {
            if (t) return;
            t = !0;
          } else t = !1;
          e(t);
        }));
    };
  }))();
}
var _n;
function vn() {
  return (vn = e(() => {
    (l(),
      (_n = (function (e) {
        s(t, e);
        function t(t, n) {
          var r = e.call(this, t) || this;
          return ((r.retryTimeout = n), (r.name = `RateLimitError`), r);
        }
        return t;
      })(Error)));
  }))();
}
var yn;
function bn() {
  return (bn = e(() => {
    (l(),
      (yn = function (e) {
        return r(
          { "Content-Type": `text/plain` },
          typeof e == `function` ? e() : e,
        );
      }));
  }))();
}
function xn(e) {
  return (encodeURI(JSON.stringify(e)).split(/%..|./).length - 1) / 1024;
}
function Sn(e) {
  return xn(e) >= En - 50;
}
function Cn(e) {
  return xn(e) >= Dn - 10;
}
function wn(e) {
  var t = [],
    n = 0;
  return (
    e.forEach(function (e) {
      (xn(t[n]) >= 64 && n++, t[n] ? t[n].push(e) : (t[n] = [e]));
    }),
    t
  );
}
function Tn(e, n) {
  var a = [],
    s = !1,
    c = n?.size ?? 10,
    l = n?.timeout ?? 5e3,
    u = 0;
  function d(r) {
    if (r.length !== 0) {
      var i = r[0]?.writeKey,
        a = r.map(function (e) {
          var n = e;
          return (n.sentAt, t(n, [`sentAt`]));
        });
      return De(`https://${e}/b`, {
        credentials: n?.credentials,
        keepalive: n?.keepalive || s,
        headers: yn(n?.headers),
        method: `post`,
        body: JSON.stringify({
          writeKey: i,
          batch: a,
          sentAt: new Date().toISOString(),
        }),
        priority: n?.priority,
      }).then(function (e) {
        if (e.status >= 500)
          throw Error(`Bad response from server: ${e.status}`);
        if (e.status === 429) {
          var t = e.headers?.get(`x-ratelimit-reset`),
            n = typeof t == `string` ? parseInt(t) * 1e3 : l;
          throw new _n(`Rate limit exceeded: ${e.status}`, n);
        }
      });
    }
  }
  function f(e) {
    return (
      e === void 0 && (e = 1),
      o(this, void 0, void 0, function () {
        var t;
        return i(this, function (i) {
          return a.length
            ? ((t = a),
              (a = []),
              [
                2,
                d(t)?.catch(function (i) {
                  (D.system().log(`error`, `Error sending batch`, i),
                    e <= (n?.maxRetries ?? 10) &&
                      (i.name === `RateLimitError` && (u = i.retryTimeout),
                      a.push.apply(a, t),
                      a.map(function (t) {
                        if (`_metadata` in t) {
                          var n = t;
                          n._metadata = r(r({}, n._metadata), {
                            retryCount: e,
                          });
                        }
                      }),
                      m(e + 1)));
                }),
              ])
            : [2];
        });
      })
    );
  }
  var p;
  function m(e) {
    (e === void 0 && (e = 1),
      !p &&
        ((p = setTimeout(function () {
          ((p = void 0), f(e).catch(console.error));
        }, u || l)),
        (u = 0)));
  }
  hn(function (e) {
    if (((s = e), s && a.length)) {
      var t = wn(a).map(d);
      Promise.all(t).catch(console.error);
    }
  });
  function h(e, t) {
    return o(this, void 0, void 0, function () {
      var e;
      return i(this, function (r) {
        return (
          a.push(t),
          (e = a.length >= c || Sn(a) || (n?.keepalive && Cn(a))),
          [2, e || s ? f() : m()]
        );
      });
    });
  }
  return { dispatch: h };
}
var En, Dn;
function On() {
  return (On = e(() => {
    (l(), de(), gn(), vn(), k(), bn(), (En = 500), (Dn = 64));
  }))();
}
function kn(e) {
  function t(t, n) {
    return De(t, {
      credentials: e?.credentials,
      keepalive: e?.keepalive,
      headers: yn(e?.headers),
      method: `post`,
      body: JSON.stringify(n),
      priority: e?.priority,
    }).then(function (e) {
      if (e.status >= 500) throw Error(`Bad response from server: ${e.status}`);
      if (e.status === 429) {
        var t = e.headers?.get(`x-ratelimit-reset`),
          n = t ? parseInt(t) * 1e3 : 5e3;
        throw new _n(`Rate limit exceeded: ${e.status}`, n);
      }
    });
  }
  return { dispatch: t };
}
function An() {
  return (An = e(() => {
    (de(), vn(), bn());
  }))();
}
function jn(e, t, n, i, a) {
  var o = e.user();
  (delete t.options,
    (t.writeKey = n?.apiKey),
    (t.userId = t.userId || o.id()),
    (t.anonymousId = t.anonymousId || o.anonymousId()),
    (t.sentAt = new Date()));
  var s = e.queue.failedInitializations || [];
  (s.length > 0 && (t._metadata = { failedInitializations: s }),
    a != null &&
      (a.attempts > 1 &&
        (t._metadata = r(r({}, t._metadata), { retryCount: a.attempts })),
      a.attempts++));
  var c = [],
    l = [];
  for (var u in i) {
    var d = i[u];
    (u === `Segment.io` && c.push(u),
      d.bundlingStatus === `bundled` && c.push(u),
      d.bundlingStatus === `unbundled` && l.push(u));
  }
  for (var f = 0, p = n?.unbundledIntegrations || []; f < p.length; f++) {
    var m = p[f];
    l.includes(m) || l.push(m);
  }
  var h = n?.maybeBundledConfigIds ?? {},
    g = [];
  return (
    c.sort().forEach(function (e) {
      (h[e] ?? []).forEach(function (e) {
        g.push(e);
      });
    }),
    n?.addBundledMetadata !== !1 &&
      (t._metadata = r(r({}, t._metadata), {
        bundled: c.sort(),
        unbundled: l.sort(),
        bundledIds: g,
      })),
    t
  );
}
function Mn() {
  return (Mn = e(() => {
    l();
  }))();
}
function Nn(e, t) {
  return o(this, void 0, void 0, function () {
    var n,
      r = this;
    return i(this, function (a) {
      switch (a.label) {
        case 0:
          return (
            (n = []),
            A()
              ? [2, t]
              : [
                  4,
                  xe(
                    function () {
                      return t.length > 0 && !A();
                    },
                    function () {
                      return o(r, void 0, void 0, function () {
                        var r, a, o;
                        return i(this, function (i) {
                          switch (i.label) {
                            case 0:
                              return ((r = t.pop()), r ? [4, E(r, e)] : [2]);
                            case 1:
                              return (
                                (a = i.sent()),
                                (o = a instanceof D),
                                o || n.push(r),
                                [2]
                              );
                          }
                        });
                      });
                    },
                  ),
                ]
          );
        case 1:
          return (
            a.sent(),
            n.map(function (e) {
              return t.pushWithBackoff(e);
            }),
            [2, t]
          );
      }
    });
  });
}
function Y(e, t, n, r) {
  var a = this;
  e ||
    setTimeout(function () {
      return o(a, void 0, void 0, function () {
        var e, a;
        return i(this, function (i) {
          switch (i.label) {
            case 0:
              return ((e = !0), [4, Nn(n, t)]);
            case 1:
              return (
                (a = i.sent()),
                (e = !1),
                t.todo > 0 && r(e, a, n, r),
                [2]
              );
          }
        });
      });
    }, Math.random() * 5e3);
}
function Pn() {
  return (Pn = e(() => {
    (l(), T(), k(), oe(), ue());
  }))();
}
function Fn(e, t) {
  var n = e.user();
  return (
    (t.previousId = t.previousId ?? t.from ?? n.id() ?? n.anonymousId()),
    (t.userId = t.userId ?? t.to),
    delete t.from,
    delete t.to,
    t
  );
}
function In(e, t, n) {
  window.addEventListener(`pagehide`, function () {
    (a.push.apply(a, Array.from(s)), s.clear());
  });
  var r = t?.apiKey ?? ``,
    a = e.options.disableClientPersistence
      ? new te(e.queue.queue.maxAttempts, [])
      : new we(e.queue.queue.maxAttempts, `${r}:dest-Segment.io`),
    s = new Set(),
    c = !1,
    l = t?.apiHost ?? Se,
    d = t?.protocol ?? `https`,
    f = `${d}://${l}`,
    p = t?.deliveryStrategy,
    m =
      p && `strategy` in p && p.strategy === `batching`
        ? Tn(l, p.config)
        : kn(p?.config);
  function h(r) {
    return o(this, void 0, void 0, function () {
      var o, l;
      return i(this, function (i) {
        return A()
          ? (a.push(r), Y(c, a, g, Y), [2, r])
          : (s.add(r),
            (o = r.event.type.charAt(0)),
            (l = u(r.event).json()),
            r.event.type === `track` && delete l.traits,
            r.event.type === `alias` && (l = Fn(e, l)),
            a.getAttempts(r) >= a.maxAttempts
              ? (s.delete(r), [2, r])
              : [
                  2,
                  m
                    .dispatch(`${f}/${o}`, jn(e, l, t, n, r))
                    .then(function () {
                      return r;
                    })
                    .catch(function (e) {
                      if (
                        (r.log(`error`, `Error sending event`, e),
                        e.name === `RateLimitError`)
                      ) {
                        var t = e.retryTimeout;
                        a.pushWithBackoff(r, t);
                      } else a.pushWithBackoff(r);
                      return (Y(c, a, g, Y), r);
                    })
                    .finally(function () {
                      s.delete(r);
                    }),
                ]);
      });
    });
  }
  var g = {
    metadata: { writeKey: r, apiHost: l, protocol: d },
    name: `Segment.io`,
    type: `destination`,
    version: `0.1.0`,
    isLoaded: function () {
      return !0;
    },
    load: function () {
      return Promise.resolve();
    },
    track: h,
    identify: h,
    page: h,
    alias: h,
    group: h,
    screen: h,
  };
  return (a.todo && Y(c, a, g, Y), g);
}
var Ln;
function X() {
  return (X = e(() => {
    (l(),
      T(),
      ve(),
      fe(),
      p(),
      On(),
      An(),
      Mn(),
      Pn(),
      be(),
      (Ln = function (e) {
        return e.name === `Segment.io`;
      }));
  }))();
}
function Rn(e, t, n) {
  (t === void 0 && (t = !1), n === void 0 && (n = !1));
  var r = t ? 10 : 1,
    i = n ? new te(r, []) : new we(r, e);
  return new jt(i);
}
function Z() {
  console.warn(Q);
}
var Q, zn, Bn, Vn, Hn, Un;
function Wn() {
  return (Wn = e(() => {
    (l(),
      ft(),
      T(),
      k(),
      ct(),
      ae(),
      Ot(),
      At(),
      Mt(),
      tn(),
      fe(),
      le(),
      ve(),
      ce(),
      U(),
      j(),
      mn(),
      X(),
      n(),
      (Q = `This is being deprecated and will be not be available in future releases of Analytics JS`),
      (zn = Ee()),
      (Bn = zn?.analytics),
      (Vn = (function () {
        function e(e, t) {
          ((this.timeout = 300),
            (this._getSegmentPluginMetadata = function () {
              return t.plugins.find(Ln)?.metadata;
            }),
            (this.writeKey = e.writeKey));
          var n = { integrations: { "Segment.io": { apiKey: `` } } };
          ((this.cdnSettings = e.cdnSettings ?? n), (this.cdnURL = e.cdnURL));
        }
        return (
          Object.defineProperty(e.prototype, "apiHost", {
            get: function () {
              return this._getSegmentPluginMetadata?.call(this)?.apiHost;
            },
            enumerable: !1,
            configurable: !0,
          }),
          e
        );
      })()),
      (Hn = (function (e) {
        s(t, e);
        function t(t, n, i, a, o) {
          var s = this;
          ((s = e.call(this) || this),
            (s._debug = !1),
            (s.initialized = !1),
            (s.user = function () {
              return s._user;
            }),
            (s.init = s.initialize.bind(s)),
            (s.log = Z),
            (s.addIntegrationMiddleware = Z),
            (s.listeners = Z),
            (s.addEventListener = Z),
            (s.removeAllListeners = Z),
            (s.removeListener = Z),
            (s.removeEventListener = Z),
            (s.hasListeners = Z),
            (s.add = Z),
            (s.addIntegration = Z));
          var c = n?.cookie,
            l = n?.disableClientPersistence ?? !1;
          ((s.queue = i ?? Rn(`${t.writeKey}:event-queue`, n?.retryQueue, l)),
            (s.settings = new Vn(t, s.queue)));
          var u = n?.storage;
          return (
            (s._universalStorage = s.createStore(l, u, c)),
            (s._user =
              a ??
              new G(
                r({ persist: !l, storage: n?.storage }, n?.user),
                c,
              ).load()),
            (s._group =
              o ??
              new en(
                r({ persist: !l, storage: n?.storage }, n?.group),
                c,
              ).load()),
            (s.eventFactory = new Dt(s._user)),
            (s.integrations = n?.integrations ?? {}),
            (s.options = n ?? {}),
            Nt(s),
            s
          );
        }
        return (
          (t.prototype.createStore = function (e, t, n) {
            return e
              ? new H([new z()])
              : t && qt(t)
                ? new H(Zt(Qt(t.stores, n)))
                : new H(
                    Zt([
                      B.LocalStorage,
                      { name: B.Cookie, settings: n },
                      B.Memory,
                    ]),
                  );
          }),
          Object.defineProperty(t.prototype, "storage", {
            get: function () {
              return this._universalStorage;
            },
            enumerable: !1,
            configurable: !0,
          }),
          (t.prototype.track = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t,
                n,
                r,
                a,
                o,
                s,
                c,
                l = this;
              return i(this, function (i) {
                return (
                  (t = q(e)),
                  (n = lt.apply(void 0, e)),
                  (r = n[0]),
                  (a = n[1]),
                  (o = n[2]),
                  (s = n[3]),
                  (c = this.eventFactory.track(r, a, o, this.integrations, t)),
                  [
                    2,
                    this._dispatch(c, s).then(function (e) {
                      return (
                        l.emit(`track`, r, e.event.properties, e.event.options),
                        e
                      );
                    }),
                  ]
                );
              });
            });
          }),
          (t.prototype.page = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t,
                n,
                r,
                a,
                o,
                s,
                c,
                l,
                u = this;
              return i(this, function (i) {
                return (
                  (t = q(e)),
                  (n = ut.apply(void 0, e)),
                  (r = n[0]),
                  (a = n[1]),
                  (o = n[2]),
                  (s = n[3]),
                  (c = n[4]),
                  (l = this.eventFactory.page(
                    r,
                    a,
                    o,
                    s,
                    this.integrations,
                    t,
                  )),
                  [
                    2,
                    this._dispatch(l, c).then(function (e) {
                      return (
                        u.emit(
                          `page`,
                          r,
                          a,
                          e.event.properties,
                          e.event.options,
                        ),
                        e
                      );
                    }),
                  ]
                );
              });
            });
          }),
          (t.prototype.identify = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t,
                n,
                r,
                a,
                o,
                s,
                c,
                l = this;
              return i(this, function (i) {
                return (
                  (t = q(e)),
                  (n = P(this._user).apply(void 0, e)),
                  (r = n[0]),
                  (a = n[1]),
                  (o = n[2]),
                  (s = n[3]),
                  this._user.identify(r, a),
                  (c = this.eventFactory.identify(
                    this._user.id(),
                    this._user.traits(),
                    o,
                    this.integrations,
                    t,
                  )),
                  [
                    2,
                    this._dispatch(c, s).then(function (e) {
                      return (
                        l.emit(
                          `identify`,
                          e.event.userId,
                          e.event.traits,
                          e.event.options,
                        ),
                        e
                      );
                    }),
                  ]
                );
              });
            });
          }),
          (t.prototype.group = function () {
            for (var e = this, t = [], n = 0; n < arguments.length; n++)
              t[n] = arguments[n];
            var r = q(t);
            if (t.length === 0) return this._group;
            var i = P(this._group).apply(void 0, t),
              a = i[0],
              o = i[1],
              s = i[2],
              c = i[3];
            this._group.identify(a, o);
            var l = this._group.id(),
              u = this._group.traits(),
              d = this.eventFactory.group(l, u, s, this.integrations, r);
            return this._dispatch(d, c).then(function (t) {
              return (
                e.emit(
                  `group`,
                  t.event.groupId,
                  t.event.traits,
                  t.event.options,
                ),
                t
              );
            });
          }),
          (t.prototype.alias = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t,
                n,
                r,
                a,
                o,
                s,
                c,
                l = this;
              return i(this, function (i) {
                return (
                  (t = q(e)),
                  (n = dt.apply(void 0, e)),
                  (r = n[0]),
                  (a = n[1]),
                  (o = n[2]),
                  (s = n[3]),
                  (c = this.eventFactory.alias(r, a, o, this.integrations, t)),
                  [
                    2,
                    this._dispatch(c, s).then(function (e) {
                      return (l.emit(`alias`, r, a, e.event.options), e);
                    }),
                  ]
                );
              });
            });
          }),
          (t.prototype.screen = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t,
                n,
                r,
                a,
                o,
                s,
                c,
                l,
                u = this;
              return i(this, function (i) {
                return (
                  (t = q(e)),
                  (n = ut.apply(void 0, e)),
                  (r = n[0]),
                  (a = n[1]),
                  (o = n[2]),
                  (s = n[3]),
                  (c = n[4]),
                  (l = this.eventFactory.screen(
                    r,
                    a,
                    o,
                    s,
                    this.integrations,
                    t,
                  )),
                  [
                    2,
                    this._dispatch(l, c).then(function (e) {
                      return (
                        u.emit(
                          `screen`,
                          r,
                          a,
                          e.event.properties,
                          e.event.options,
                        ),
                        e
                      );
                    }),
                  ]
                );
              });
            });
          }),
          (t.prototype.trackClick = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t, n;
              return i(this, function (r) {
                switch (r.label) {
                  case 0:
                    return [
                      4,
                      a(
                        () => import(`./auto-track-c4c9b822fca3.js`),
                        __vite__mapDeps([0, 1, 2]),
                        import.meta.url,
                      ),
                    ];
                  case 1:
                    return (
                      (t = r.sent()),
                      [2, (n = t.link).call.apply(n, c([this], e, !1))]
                    );
                }
              });
            });
          }),
          (t.prototype.trackLink = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t, n;
              return i(this, function (r) {
                switch (r.label) {
                  case 0:
                    return [
                      4,
                      a(
                        () => import(`./auto-track-c4c9b822fca3.js`),
                        __vite__mapDeps([0, 1, 2]),
                        import.meta.url,
                      ),
                    ];
                  case 1:
                    return (
                      (t = r.sent()),
                      [2, (n = t.link).call.apply(n, c([this], e, !1))]
                    );
                }
              });
            });
          }),
          (t.prototype.trackSubmit = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t, n;
              return i(this, function (r) {
                switch (r.label) {
                  case 0:
                    return [
                      4,
                      a(
                        () => import(`./auto-track-c4c9b822fca3.js`),
                        __vite__mapDeps([0, 1, 2]),
                        import.meta.url,
                      ),
                    ];
                  case 1:
                    return (
                      (t = r.sent()),
                      [2, (n = t.form).call.apply(n, c([this], e, !1))]
                    );
                }
              });
            });
          }),
          (t.prototype.trackForm = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t, n;
              return i(this, function (r) {
                switch (r.label) {
                  case 0:
                    return [
                      4,
                      a(
                        () => import(`./auto-track-c4c9b822fca3.js`),
                        __vite__mapDeps([0, 1, 2]),
                        import.meta.url,
                      ),
                    ];
                  case 1:
                    return (
                      (t = r.sent()),
                      [2, (n = t.form).call.apply(n, c([this], e, !1))]
                    );
                }
              });
            });
          }),
          (t.prototype.register = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t,
                n,
                r = this;
              return i(this, function (i) {
                switch (i.label) {
                  case 0:
                    return (
                      (t = D.system()),
                      (n = e.map(function (e) {
                        return r.queue.register(t, e, r);
                      })),
                      [4, Promise.all(n)]
                    );
                  case 1:
                    return (i.sent(), [2, t]);
                }
              });
            });
          }),
          (t.prototype.deregister = function () {
            var e = [...arguments];
            return o(this, void 0, void 0, function () {
              var t,
                n,
                r = this;
              return i(this, function (i) {
                switch (i.label) {
                  case 0:
                    return (
                      (t = D.system()),
                      (n = e.map(function (e) {
                        var n = r.queue.plugins.find(function (t) {
                          return t.name === e;
                        });
                        if (n) return r.queue.deregister(t, n, r);
                        t.log(`warn`, `plugin ${e} not found`);
                      })),
                      [4, Promise.all(n)]
                    );
                  case 1:
                    return (i.sent(), [2, t]);
                }
              });
            });
          }),
          (t.prototype.debug = function (e) {
            return (
              e === !1 &&
                localStorage.getItem(`debug`) &&
                localStorage.removeItem(`debug`),
              (this._debug = e),
              this
            );
          }),
          (t.prototype.reset = function () {
            (this._user.reset(), this._group.reset(), this.emit(`reset`));
          }),
          (t.prototype.timeout = function (e) {
            this.settings.timeout = e;
          }),
          (t.prototype._dispatch = function (e, t) {
            return o(this, void 0, void 0, function () {
              var n;
              return i(this, function (r) {
                return (
                  (n = new D(e)),
                  n.stats.increment(`analytics_js.invoke`, 1, [e.type]),
                  A() && !this.options.retryQueue
                    ? [2, n]
                    : [
                        2,
                        ot(n, this.queue, this, {
                          callback: t,
                          debug: this._debug,
                          timeout: this.settings.timeout,
                        }),
                      ]
                );
              });
            });
          }),
          (t.prototype.addSourceMiddleware = function (e) {
            return o(this, void 0, void 0, function () {
              var t = this;
              return i(this, function (n) {
                switch (n.label) {
                  case 0:
                    return [
                      4,
                      this.queue.criticalTasks.run(function () {
                        return o(t, void 0, void 0, function () {
                          var t, n, r;
                          return i(this, function (i) {
                            switch (i.label) {
                              case 0:
                                return [
                                  4,
                                  a(
                                    () =>
                                      import(`./middleware-784322495d4e.js`),
                                    __vite__mapDeps([3, 4, 1, 5, 6, 7, 8]),
                                    import.meta.url,
                                  ),
                                ];
                              case 1:
                                return (
                                  (t = i.sent().sourceMiddlewarePlugin),
                                  (n = {}),
                                  this.queue.plugins.forEach(function (e) {
                                    if (e.type === `destination`)
                                      return (n[e.name] = !0);
                                  }),
                                  (r = t(e, n)),
                                  [4, this.register(r)]
                                );
                              case 2:
                                return (i.sent(), [2]);
                            }
                          });
                        });
                      }),
                    ];
                  case 1:
                    return (n.sent(), [2, this]);
                }
              });
            });
          }),
          (t.prototype.addDestinationMiddleware = function (e) {
            var t = [...arguments].slice(1);
            return (
              this.queue.plugins.filter(kt).forEach(function (n) {
                (e === `*` || n.name.toLowerCase() === e.toLowerCase()) &&
                  n.addMiddleware.apply(n, t);
              }),
              Promise.resolve(this)
            );
          }),
          (t.prototype.setAnonymousId = function (e) {
            return this._user.anonymousId(e);
          }),
          (t.prototype.queryString = function (e) {
            return o(this, void 0, void 0, function () {
              var t;
              return i(this, function (n) {
                switch (n.label) {
                  case 0:
                    return this.options.useQueryString === !1
                      ? [2, []]
                      : [
                          4,
                          a(
                            () => import(`./query-string-42880befce75.js`),
                            __vite__mapDeps([9, 1, 10, 11]),
                            import.meta.url,
                          ),
                        ];
                  case 1:
                    return ((t = n.sent().queryString), [2, t(this, e)]);
                }
              });
            });
          }),
          (t.prototype.use = function (e) {
            return (e(this), this);
          }),
          (t.prototype.ready = function (e) {
            return (
              e === void 0 &&
                (e = function (e) {
                  return e;
                }),
              o(this, void 0, void 0, function () {
                return i(this, function (t) {
                  return [
                    2,
                    Promise.all(
                      this.queue.plugins.map(function (e) {
                        return e.ready ? e.ready() : Promise.resolve();
                      }),
                    ).then(function (t) {
                      return (e(t), t);
                    }),
                  ];
                });
              })
            );
          }),
          (t.prototype.noConflict = function () {
            return (console.warn(Q), Fe(Bn ?? this), this);
          }),
          (t.prototype.normalize = function (e) {
            return (console.warn(Q), this.eventFactory.normalize(e));
          }),
          Object.defineProperty(t.prototype, "failedInitializations", {
            get: function () {
              return (console.warn(Q), this.queue.failedInitializations);
            },
            enumerable: !1,
            configurable: !0,
          }),
          Object.defineProperty(t.prototype, "VERSION", {
            get: function () {
              return Te;
            },
            enumerable: !1,
            configurable: !0,
          }),
          (t.prototype.initialize = function (e, t) {
            return o(this, void 0, void 0, function () {
              return i(this, function (e) {
                return (console.warn(Q), [2, Promise.resolve(this)]);
              });
            });
          }),
          (t.prototype.pageview = function (e) {
            return o(this, void 0, void 0, function () {
              return i(this, function (t) {
                switch (t.label) {
                  case 0:
                    return (console.warn(Q), [4, this.page({ path: e })]);
                  case 1:
                    return (t.sent(), [2, this]);
                }
              });
            });
          }),
          Object.defineProperty(t.prototype, "plugins", {
            get: function () {
              return (console.warn(Q), this._plugins ?? {});
            },
            enumerable: !1,
            configurable: !0,
          }),
          Object.defineProperty(t.prototype, "Integrations", {
            get: function () {
              return (
                console.warn(Q),
                this.queue.plugins
                  .filter(function (e) {
                    return e.type === `destination`;
                  })
                  .reduce(function (e, t) {
                    var n = `${t.name.toLowerCase().replace(`.`, ``).split(` `).join(`-`)}Integration`,
                      r = window[n];
                    if (!r) return e;
                    var i = r.Integration;
                    return i ? ((e[t.name] = i), e) : ((e[t.name] = r), e);
                  }, {})
              );
            },
            enumerable: !1,
            configurable: !0,
          }),
          (t.prototype.push = function (e) {
            var t = this,
              n = e.shift();
            (!n || t[n]) && t[n].apply(this, e);
          }),
          t
        );
      })(ie)),
      (Un = (function (e) {
        s(t, e);
        function t() {
          var t =
            e.call(this, { writeKey: `` }, { disableClientPersistence: !0 }) ||
            this;
          return ((t.initialized = !0), t);
        }
        return t;
      })(Hn)));
  }))();
}
function Gn() {
  return {};
}
function Kn(e) {
  return o(this, void 0, void 0, function () {
    var t;
    return i(this, function (n) {
      return (
        (t = navigator.userAgentData),
        t
          ? e
            ? [
                2,
                t.getHighEntropyValues(e).catch(function () {
                  return t.toJSON();
                }),
              ]
            : [2, t.toJSON()]
          : [2, void 0]
      );
    });
  });
}
function qn() {
  return (qn = e(() => {
    l();
  }))();
}
function Jn() {
  if ($) return $;
  var e = Rt(window.location.href);
  return (
    ($ = { expires: 31536e6, secure: !1, path: `/` }),
    e && ($.domain = e),
    $
  );
}
function Yn(e) {
  var t = { btid: `dataxu`, urid: `millennial-media` };
  (e.startsWith(`?`) && (e = e.substring(1)), (e = e.replace(/\?/g, `&`)));
  for (var n = e.split(`&`), r = 0, i = n; r < i.length; r++) {
    var a = i[r].split(`=`),
      o = a[0],
      s = a[1];
    if (t[o]) return { id: s, type: t[o] };
  }
}
function Xn(e) {
  return (
    e.startsWith(`?`) && (e = e.substring(1)),
    (e = e.replace(/\?/g, `&`)),
    e.split(`&`).reduce(function (e, t) {
      var n = t.split(`=`),
        r = n[0],
        i = n[1],
        a = i === void 0 ? `` : i;
      if (r.includes(`utm_`) && r.length > 4) {
        var o = r.slice(4);
        (o === `campaign` && (o = `name`), (e[o] = Oe(a)));
      }
      return e;
    }, {})
  );
}
function Zn() {
  var e = L.get(`_ga`);
  if (e && e.startsWith(`amp`)) return e;
}
function Qn(e, t, n) {
  var i = new H(n ? [] : [new Vt(Jn())]),
    a = i.get(`s:context.referrer`),
    o = Yn(e) ?? a;
  o &&
    (t && (t.referrer = r(r({}, t.referrer), o)),
    i.set(`s:context.referrer`, o));
}
var $, $n, er, tr;
function nr() {
  return (nr = e(() => {
    (l(),
      R(),
      le(),
      he(),
      zt(),
      U(),
      qn(),
      ($n = function (e) {
        try {
          var t = new URLSearchParams();
          return (
            Object.entries(e).forEach(function (e) {
              var n = e[0],
                r = e[1];
              Array.isArray(r)
                ? r.forEach(function (e) {
                    return t.append(n, e);
                  })
                : t.append(n, r);
            }),
            t.toString()
          );
        } catch {
          return ``;
        }
      }),
      (er = (function () {
        function e() {
          var e = this;
          ((this.name = `Page Enrichment`),
            (this.type = `before`),
            (this.version = `0.1.0`),
            (this.isLoaded = function () {
              return !0;
            }),
            (this.load = function (t, n) {
              return o(e, void 0, void 0, function () {
                var e;
                return i(this, function (t) {
                  switch (t.label) {
                    case 0:
                      ((this.instance = n), (t.label = 1));
                    case 1:
                      return (
                        t.trys.push([1, 3, , 4]),
                        (e = this),
                        [
                          4,
                          Kn(
                            this.instance.options.highEntropyValuesClientHints,
                          ),
                        ]
                      );
                    case 2:
                      return ((e.userAgentData = t.sent()), [3, 4]);
                    case 3:
                      return (t.sent(), [3, 4]);
                    case 4:
                      return [2, Promise.resolve()];
                  }
                });
              });
            }),
            (this.enrich = function (t) {
              var n = t.event.context,
                r = n.page.search || ``,
                i = typeof r == `object` ? $n(r) : r;
              ((n.userAgent = navigator.userAgent),
                (n.userAgentData = e.userAgentData));
              var a = navigator.userLanguage || navigator.language;
              (n.locale === void 0 && a !== void 0 && (n.locale = a),
                (n.library ??= {
                  name: `analytics.js`,
                  version: `${ge() === `web` ? `next` : `npm:next`}-1.82.0`,
                }),
                i && !n.campaign && (n.campaign = Xn(i)));
              var o = Zn();
              (o && (n.amp = { id: o }),
                Qn(i, n, e.instance.options.disableClientPersistence ?? !1));
              try {
                n.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
              } catch {}
              return t;
            }),
            (this.track = this.enrich),
            (this.identify = this.enrich),
            (this.page = this.enrich),
            (this.group = this.enrich),
            (this.alias = this.enrich),
            (this.screen = this.enrich));
        }
        return e;
      })()),
      (tr = new er()));
  }))();
}
function rr(e) {
  if (!Array.isArray(e)) throw Error(`Not a valid list of plugins`);
  var t = [`load`, `isLoaded`, `name`, `version`, `type`];
  return (
    e.forEach(function (e) {
      t.forEach(function (t) {
        if (e[t] === void 0)
          throw Error(
            `Plugin: ${e.name ?? `unknown`} missing required function ${t}`,
          );
      });
    }),
    !0
  );
}
function ir(e, t) {
  var n = e[t.creationName],
    r = e[t.name];
  return (e.All === !1 && !n && !r) || n === !1 || r === !1;
}
function ar(e, t) {
  return o(this, void 0, void 0, function () {
    var n, r, a, o, s, c;
    return i(this, function (i) {
      switch (i.label) {
        case 0:
          if (
            (i.trys.push([0, 9, , 10]),
            (n = RegExp(`https://cdn.segment.(com|build)`)),
            (r = je()),
            !t)
          )
            return [3, 6];
          ((a = e.url.split(`/`)),
            (o = a[a.length - 2]),
            (s = e.url.replace(o, btoa(o).replace(/=/g, ``))),
            (i.label = 1));
        case 1:
          return (i.trys.push([1, 3, , 5]), [4, Me(s.replace(n, r))]);
        case 2:
          return (i.sent(), [3, 5]);
        case 3:
          return (i.sent(), [4, Me(e.url.replace(n, r))]);
        case 4:
          return (i.sent(), [3, 5]);
        case 5:
          return [3, 8];
        case 6:
          return [4, Me(e.url.replace(n, r))];
        case 7:
          (i.sent(), (i.label = 8));
        case 8:
          return typeof window[e.libraryName] == `function`
            ? [2, window[e.libraryName]]
            : [3, 10];
        case 9:
          throw (
            (c = i.sent()),
            console.error(`Failed to create PluginFactory`, e),
            c
          );
        case 10:
          return [2];
      }
    });
  });
}
function or(e, t, n, a, s, c) {
  return o(this, void 0, void 0, function () {
    var l,
      u,
      d,
      f = this;
    return i(this, function (p) {
      switch (p.label) {
        case 0:
          return (
            (l = []),
            (u = e.middlewareSettings?.routingRules ?? []),
            (d = (e.remotePlugins ?? []).map(function (e) {
              return o(f, void 0, void 0, function () {
                var o, d, f, p, m, h, g;
                return i(this, function (i) {
                  switch (i.label) {
                    case 0:
                      if (ir(t, e)) return [2];
                      i.label = 1;
                    case 1:
                      return (
                        i.trys.push([1, 6, , 7]),
                        (d = c?.find(function (t) {
                          return t.pluginName === e.name;
                        })),
                        d ? [3, 3] : [4, ar(e, a?.obfuscate)]
                      );
                    case 2:
                      ((d = i.sent()), (i.label = 3));
                    case 3:
                      return (
                        (o = d),
                        o
                          ? ((f = n[e.name]), [4, o(r(r({}, e.settings), f))])
                          : [3, 5]
                      );
                    case 4:
                      ((p = i.sent()),
                        (m = Array.isArray(p) ? p : [p]),
                        rr(m),
                        (h = u.filter(function (t) {
                          return t.destinationName === e.creationName;
                        })),
                        m.forEach(function (t) {
                          var n = new sr(e.creationName, t);
                          (h.length && s && n.addMiddleware(s), l.push(n));
                        }),
                        (i.label = 5));
                    case 5:
                      return [3, 7];
                    case 6:
                      return (
                        (g = i.sent()),
                        console.warn(`Failed to load Remote Plugin`, g),
                        O(D.system(), {
                          integrationName: e.name,
                          methodName: `load`,
                          type: `action`,
                          didError: !0,
                        }),
                        [3, 7]
                      );
                    case 7:
                      return [2];
                  }
                });
              });
            })),
            [4, Promise.all(d)]
          );
        case 1:
          return (p.sent(), [2, l.filter(Boolean)]);
      }
    });
  });
}
var sr;
function cr() {
  return (cr = e(() => {
    (l(),
      Ne(),
      g(),
      k(),
      re(),
      (sr = (function () {
        function e(e, t) {
          ((this.version = `1.0.0`),
            (this.alternativeNames = []),
            (this.loadPromise = se()),
            (this.middleware = []),
            (this.alias = this._createMethod(`alias`)),
            (this.group = this._createMethod(`group`)),
            (this.identify = this._createMethod(`identify`)),
            (this.page = this._createMethod(`page`)),
            (this.screen = this._createMethod(`screen`)),
            (this.track = this._createMethod(`track`)),
            (this.action = t),
            (this.name = e),
            (this.type = t.type),
            this.alternativeNames.push(t.name));
        }
        return (
          (e.prototype.addMiddleware = function () {
            for (var e, t = [], n = 0; n < arguments.length; n++)
              t[n] = arguments[n];
            this.type === `destination` &&
              (e = this.middleware).push.apply(e, t);
          }),
          (e.prototype.transform = function (e) {
            return o(this, void 0, void 0, function () {
              var t;
              return i(this, function (n) {
                switch (n.label) {
                  case 0:
                    return [4, y(this.name, e.event, this.middleware)];
                  case 1:
                    return (
                      (t = n.sent()),
                      t === null &&
                        e.cancel(
                          new v({
                            retry: !1,
                            reason: `dropped by destination middleware`,
                          }),
                        ),
                      [2, new D(t)]
                    );
                }
              });
            });
          }),
          (e.prototype._createMethod = function (e) {
            var t = this;
            return function (n) {
              return o(t, void 0, void 0, function () {
                var t, r;
                return i(this, function (i) {
                  switch (i.label) {
                    case 0:
                      return this.action[e]
                        ? ((t = n),
                          this.type === `destination`
                            ? [4, this.transform(n)]
                            : [3, 2])
                        : [2, n];
                    case 1:
                      ((t = i.sent()), (i.label = 2));
                    case 2:
                      return (i.trys.push([2, 5, , 6]), [4, this.ready()]);
                    case 3:
                      if (!i.sent())
                        throw Error(
                          `Something prevented the destination from getting ready`,
                        );
                      return (
                        O(n, {
                          integrationName: this.action.name,
                          methodName: e,
                          type: `action`,
                        }),
                        [4, this.action[e](t)]
                      );
                    case 4:
                      return (i.sent(), [3, 6]);
                    case 5:
                      throw (
                        (r = i.sent()),
                        O(n, {
                          integrationName: this.action.name,
                          methodName: e,
                          type: `action`,
                          didError: !0,
                        }),
                        r
                      );
                    case 6:
                      return [2, n];
                  }
                });
              });
            };
          }),
          (e.prototype.isLoaded = function () {
            return this.action.isLoaded();
          }),
          (e.prototype.ready = function () {
            return o(this, void 0, void 0, function () {
              return i(this, function (e) {
                switch (e.label) {
                  case 0:
                    return (
                      e.trys.push([0, 2, , 3]),
                      [4, this.loadPromise.promise]
                    );
                  case 1:
                    return (e.sent(), [2, !0]);
                  case 2:
                    return (e.sent(), [2, !1]);
                  case 3:
                    return [2];
                }
              });
            });
          }),
          (e.prototype.load = function (e, t) {
            return o(this, void 0, void 0, function () {
              var n, r, a, o;
              return i(this, function (i) {
                switch (i.label) {
                  case 0:
                    if (this.loadPromise.isSettled())
                      return [2, this.loadPromise.promise];
                    i.label = 1;
                  case 1:
                    return (
                      i.trys.push([1, 3, , 4]),
                      O(e, {
                        integrationName: this.action.name,
                        methodName: `load`,
                        type: `action`,
                      }),
                      (n = this.action.load(e, t)),
                      (a = (r = this.loadPromise).resolve),
                      [4, n]
                    );
                  case 2:
                    return (a.apply(r, [i.sent()]), [2, n]);
                  case 3:
                    throw (
                      (o = i.sent()),
                      O(e, {
                        integrationName: this.action.name,
                        methodName: `load`,
                        type: `action`,
                        didError: !0,
                      }),
                      this.loadPromise.reject(o),
                      o
                    );
                  case 4:
                    return [2];
                }
              });
            });
          }),
          (e.prototype.unload = function (e, t) {
            var n;
            return (n = this.action).unload?.call(n, e, t);
          }),
          e
        );
      })()));
  }))();
}
var lr, ur, dr;
function fr() {
  return (fr = e(() => {
    (ce(),
      (ur =
        (lr = Ee()).__SEGMENT_INSPECTOR__ ?? (lr.__SEGMENT_INSPECTOR__ = {})),
      (dr = function (e) {
        return ur.attach?.call(ur, e);
      }));
  }))();
}
function pr(e, t) {
  return De(`${t}/v1/projects/${e}/settings`)
    .then(function (e) {
      return e.ok
        ? e.json()
        : e.text().then(function (e) {
            throw Error(e);
          });
    })
    .catch(function (e) {
      throw (console.error(e.message), e);
    });
}
function mr(e) {
  return Gn().NODE_ENV !== `test` && Object.keys(e.integrations).length > 1;
}
function hr(e) {
  return (
    Gn().NODE_ENV !== `test` &&
    (e.middlewareSettings?.routingRules?.length ?? 0) > 0
  );
}
function gr(e, t) {
  (ln(e, t), cn(e, t));
}
function _r(e, t, n) {
  return o(this, void 0, void 0, function () {
    return i(this, function (r) {
      switch (r.label) {
        case 0:
          return [4, xr(e, t)];
        case 1:
          return (r.sent(), un(e, n), [2]);
      }
    });
  });
}
function vr(e, t, n, r, s, l, u) {
  return (
    s === void 0 && (s = []),
    o(this, void 0, void 0, function () {
      var d,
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
        ee,
        w,
        te = this;
      return i(this, function (T) {
        switch (T.label) {
          case 0:
            return (
              gr(n, u),
              (d = s?.filter(function (e) {
                return typeof e == `object`;
              })),
              (f = s?.filter(function (e) {
                return (
                  typeof e == `function` && typeof e.pluginName == `string`
                );
              })),
              hr(t)
                ? [
                    4,
                    a(
                      () =>
                        import(`./routing-middleware-7ff0d0c09cc6.js`).then(
                          function (e) {
                            return e.tsubMiddleware(
                              t.middlewareSettings.routingRules,
                            );
                          },
                        ),
                      __vite__mapDeps([12, 1]),
                      import.meta.url,
                    ),
                  ]
                : [3, 2]
            );
          case 1:
            return ((m = T.sent()), [3, 3]);
          case 2:
            ((m = void 0), (T.label = 3));
          case 3:
            return (
              (p = m),
              mr(t) || l.length > 0
                ? [
                    4,
                    a(
                      () =>
                        import(`./ajs-destination-7f4374226c8d.js`).then(
                          function (i) {
                            return i.ajsDestinations(
                              e,
                              t,
                              n.integrations,
                              r,
                              p,
                              l,
                            );
                          },
                        ),
                      __vite__mapDeps([13, 1, 5, 6, 4, 7, 8, 10, 14]),
                      import.meta.url,
                    ),
                  ]
                : [3, 5]
            );
          case 4:
            return ((g = T.sent()), [3, 6]);
          case 5:
            ((g = []), (T.label = 6));
          case 6:
            return (
              (h = g),
              t.legacyVideoPluginsEnabled
                ? [
                    4,
                    a(
                      () =>
                        import(`./legacy-video-plugins-a3eb3fb62192.js`).then(
                          function (e) {
                            return e.loadLegacyVideoPlugins(n);
                          },
                        ),
                      __vite__mapDeps([15, 1, 5, 6]),
                      import.meta.url,
                    ),
                  ]
                : [3, 8]
            );
          case 7:
            (T.sent(), (T.label = 8));
          case 8:
            return r.plan?.track
              ? [
                  4,
                  a(
                    () =>
                      import(`./schema-filter-d75277954a4e.js`).then(
                        function (e) {
                          return e.schemaFilter(r.plan?.track, t);
                        },
                      ),
                    __vite__mapDeps([16, 1, 5, 6, 14]),
                    import.meta.url,
                  ),
                ]
              : [3, 10];
          case 9:
            return ((v = T.sent()), [3, 11]);
          case 10:
            ((v = void 0), (T.label = 11));
          case 11:
            return (
              (_ = v),
              (y = _e(t, r)),
              [
                4,
                or(t, n.integrations, y, r, p, f).catch(function (e) {
                  return (
                    console.error(`Failed to load remote plugins`, e),
                    []
                  );
                }),
              ]
            );
          case 12:
            return (
              (b = T.sent()),
              (x = c(c([tr], h, !0), b, !0)),
              _ && x.push(_),
              (S =
                (r.integrations?.All === !1 && !r.integrations[`Segment.io`]) ||
                (r.integrations && r.integrations[`Segment.io`] === !1)),
              S
                ? [3, 14]
                : ((ee = (C = x).push),
                  [4, In(n, y[`Segment.io`], t.integrations)])
            );
          case 13:
            (ee.apply(C, [T.sent()]), (T.label = 14));
          case 14:
            return [4, n.register.apply(n, c(c([], x, !1), d, !1))];
          case 15:
            return ((w = T.sent()), [4, sn(n, u)]);
          case 16:
            return (
              T.sent(),
              Object.entries(t.enabledMiddleware ?? {}).some(function (e) {
                return e[1];
              })
                ? [
                    4,
                    a(
                      () =>
                        import(`./remote-middleware-5394f1d4d2e6.js`).then(
                          function (e) {
                            var a = e.remoteMiddlewares;
                            return o(te, void 0, void 0, function () {
                              var e, o;
                              return i(this, function (i) {
                                switch (i.label) {
                                  case 0:
                                    return [4, a(w, t, r.obfuscate)];
                                  case 1:
                                    return (
                                      (e = i.sent()),
                                      (o = e.map(function (e) {
                                        return n.addSourceMiddleware(e);
                                      })),
                                      [2, Promise.all(o)]
                                    );
                                }
                              });
                            });
                          },
                        ),
                      __vite__mapDeps([17, 1, 5, 6, 8]),
                      import.meta.url,
                    ),
                  ]
                : [3, 18]
            );
          case 17:
            (T.sent(), (T.label = 18));
          case 18:
            return [4, on(n, u)];
          case 19:
            return (T.sent(), [2, w]);
        }
      });
    })
  );
}
function yr(e, t, n) {
  var a;
  return (
    t === void 0 && (t = {}),
    o(this, void 0, void 0, function () {
      var o, s, c, l, u, d, f, p, m, h, g;
      return i(this, function (i) {
        switch (i.label) {
          case 0:
            return t.disable === !0
              ? [2, [new Un(), D.system()]]
              : (t.globalAnalyticsKey && Ae(t.globalAnalyticsKey),
                e.cdnURL && Pe(e.cdnURL),
                t.initialPageview && n.add(new J(`page`, [])),
                (o = br()),
                (s = e.cdnURL ?? je()),
                (a = e.cdnSettings) == null ? [3, 1] : ((l = a), [3, 3]));
          case 1:
            return [4, pr(e.writeKey, s)];
          case 2:
            ((l = i.sent()), (i.label = 3));
          case 3:
            return (
              (c = l),
              t.updateCDNSettings && (c = t.updateCDNSettings(c)),
              typeof t.disable == `function` ? [4, t.disable(c)] : [3, 5]
            );
          case 4:
            if (((u = i.sent()), u)) return [2, [new Un(), D.system()]];
            i.label = 5;
          case 5:
            return (
              (d = c.integrations[`Segment.io`]?.retryQueue ?? !0),
              (t = r({ retryQueue: d }, t)),
              (f = new Hn(r(r({}, e), { cdnSettings: c, cdnURL: s }), t)),
              dr(f),
              (p = e.plugins ?? []),
              (m = e.classicIntegrations ?? []),
              (h = t.integrations?.[`Segment.io`]),
              pe.initRemoteMetrics(
                r(r({}, c.metrics), {
                  host: h?.apiHost ?? c.metrics?.host,
                  protocol: h?.protocol,
                }),
              ),
              [4, vr(e.writeKey, c, f, t, p, m, n)]
            );
          case 6:
            return (
              (g = i.sent()),
              (f.initialized = !0),
              f.emit(`initialize`, e, t),
              [4, _r(f, o, n)]
            );
          case 7:
            return (i.sent(), [2, [f, g]]);
        }
      });
    })
  );
}
var br, xr, Sr;
function Cr() {
  return (Cr = e(() => {
    (l(),
      Ne(),
      Wn(),
      k(),
      Ce(),
      re(),
      nr(),
      cr(),
      X(),
      mn(),
      fr(),
      me(),
      j(),
      de(),
      n(),
      (br = function () {
        var e = window.location.hash ?? ``,
          t = window.location.search ?? ``;
        return t.length ? t : e.replace(/(?=#).*(?=\?)/, ``);
      }),
      (xr = function (e, t) {
        return o(void 0, void 0, void 0, function () {
          return i(this, function (n) {
            switch (n.label) {
              case 0:
                return t.includes(`ajs_`)
                  ? [4, e.queryString(t).catch(console.error)]
                  : [3, 2];
              case 1:
                (n.sent(), (n.label = 2));
              case 2:
                return [2];
            }
          });
        });
      }),
      (Sr = (function (e) {
        s(t, e);
        function t() {
          var t = this,
            n = se(),
            r = n.promise,
            i = n.resolve;
          return (
            (t =
              e.call(this, function (e) {
                return r.then(function (t) {
                  var n = t[0],
                    r = t[1];
                  return yr(n, r, e);
                });
              }) || this),
            (t._resolveLoadStart = function (e, t) {
              return i([e, t]);
            }),
            t
          );
        }
        return (
          (t.prototype.load = function (e, t) {
            return (
              t === void 0 && (t = {}),
              this._resolveLoadStart(e, t),
              this
            );
          }),
          (t.load = function (e, n) {
            return (n === void 0 && (n = {}), new t().load(e, n));
          }),
          (t.standalone = function (e, n) {
            return t.load({ writeKey: e }, n).then(function (e) {
              return e[0];
            });
          }),
          t
        );
      })(pn)));
  }))();
}
var wr;
function Tr() {
  return (Tr = e(() => {
    wr = (function () {
      function e() {}
      return (
        (e.load = function () {
          return Promise.reject(
            Error(`AnalyticsNode is not available in browsers.`),
          );
        }),
        e
      );
    })();
  }))();
}
function Er() {
  return (Er = e(() => {
    (Wn(), Cr(), Tr(), k(), Ot(), At(), tn(), j(), U(), X(), ft());
  }))();
}
Er();
export {
  Hn as Analytics,
  Sr as AnalyticsBrowser,
  wr as AnalyticsNode,
  D as Context,
  v as ContextCancelation,
  Dt as EventFactory,
  en as Group,
  H as UniversalStorage,
  G as User,
  ke as getGlobalAnalytics,
  kt as isDestinationPluginWithAddMiddleware,
  dt as resolveAliasArguments,
  lt as resolveArguments,
  ut as resolvePageArguments,
  P as resolveUserArguments,
  In as segmentio,
};
//# sourceMappingURL=pkg-b2f8b3524b53.js.map
