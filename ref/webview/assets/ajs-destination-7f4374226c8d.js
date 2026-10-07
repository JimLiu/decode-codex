import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Jon as t,
  Qon as n,
  Yon as r,
  esn as i,
  tsn as a,
} from "./app-shared-122c56612a72.js";
import { n as o, o as s, s as c, t as l } from "./middleware-310dd01b0cc6.js";
import { a as u } from "./helpers-acb0f45721c0.js";
import {
  A as d,
  C as f,
  E as p,
  F as m,
  O as h,
  P as g,
  T as _,
  a as v,
  c as y,
  i as b,
  j as x,
  l as S,
  n as C,
  o as w,
  r as T,
  s as E,
  u as D,
  w as O,
} from "./metric-helpers-8e4a35bc0398.js";
import {
  a as k,
  m as A,
  n as j,
  o as M,
  r as N,
} from "./load-script-d64a1e7ce422.js";
import { n as P } from "./is-plan-event-enabled-edb7e7f2c465.js";
function F(e) {
  return e.toLowerCase().replace(`.`, ``).replace(/\s+/g, `-`);
}
function I(e, t) {
  return (t === void 0 && (t = !1), t ? btoa(e).replace(/=/g, ``) : void 0);
}
function L(e) {
  return (`Integration` in e ? e.Integration : e).prototype.name;
}
function R(e, t, n) {
  try {
    var r = ((window == null ? void 0 : window.performance)?.getEntriesByName(
      e,
      `resource`,
    ) ?? [])[0];
    r &&
      t.stats.gauge(
        `legacy_destination_time`,
        Math.round(r.duration),
        i([n], r.duration < 100 ? [`cached`] : [], !0),
      );
  } catch {}
}
function z(e, t, n) {
  var r;
  `Integration` in e
    ? (e({
        user: function () {
          return n.user();
        },
        addIntegration: function () {},
      }),
      (r = e.Integration))
    : (r = e);
  var i = new r(t);
  return ((i.analytics = n), i);
}
function B(e, t, i, a) {
  return r(this, void 0, void 0, function () {
    var r, o, s, c, l, u;
    return n(this, function (n) {
      switch (n.label) {
        case 0:
          ((r = F(t)),
            (o = I(r, a)),
            (s = k()),
            (c = `${s}/integrations/${o ?? r}/${i}/${o ?? r}.dynamic.js.gz`),
            (n.label = 1));
        case 1:
          return (n.trys.push([1, 3, , 4]), [4, j(c)]);
        case 2:
          return (n.sent(), R(c, e, t), [3, 4]);
        case 3:
          throw (
            (l = n.sent()),
            e.stats.gauge(`legacy_destination_time`, -1, [
              `plugin:${t}`,
              `failed`,
            ]),
            l
          );
        case 4:
          return (
            (u = window[`${r}Deps`]),
            [
              4,
              Promise.all(
                u.map(function (e) {
                  return j(s + e + `.gz`);
                }),
              ),
            ]
          );
        case 5:
          return (
            n.sent(),
            window[`${r}Loader`](),
            [2, window[`${r}Integration`]]
          );
      }
    });
  });
}
function V(e, t, i) {
  return r(this, void 0, void 0, function () {
    var r, a, o, s;
    return n(this, function (n) {
      return (
        (r = k()),
        (a = F(e)),
        (o = I(e, i)),
        (s = `${r}/integrations/${o ?? a}/${t}/${o ?? a}.dynamic.js.gz`),
        [2, N(s)]
      );
    });
  });
}
function H(e) {
  return (
    e?.versionSettings?.override ?? e?.versionSettings?.version ?? `latest`
  );
}
function U() {
  return (U = e(() => {
    (a(), M());
  }))();
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = function (e, t) {
      var n = t.type,
        r = t.bundlingStatus,
        i = t.versionSettings,
        a =
          r !== `unbundled` &&
          (n === `browser` || i?.componentTypes?.includes(`browser`));
      return !e.startsWith(`Segment`) && e !== `Iterable` && a;
    }),
      (G = function (e, t) {
        var n = t.All === !1 && t[e] === void 0;
        return t[e] === !1 || n;
      }));
  }))();
}
function q(e, t) {
  return r(this, void 0, void 0, function () {
    var i,
      a = this;
    return n(this, function (o) {
      switch (o.label) {
        case 0:
          return (
            (i = []),
            O()
              ? [2, t]
              : [
                  4,
                  w(
                    function () {
                      return t.length > 0 && _();
                    },
                    function () {
                      return r(a, void 0, void 0, function () {
                        var r, a, o;
                        return n(this, function (n) {
                          switch (n.label) {
                            case 0:
                              return ((r = t.pop()), r ? [4, p(r, e)] : [2]);
                            case 1:
                              return (
                                (a = n.sent()),
                                (o = a instanceof S),
                                o || i.push(r),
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
            o.sent(),
            i.map(function (e) {
              return t.pushWithBackoff(e);
            }),
            [2, t]
          );
      }
    });
  });
}
function J(e, n, r, a, o, s) {
  if ((r === void 0 && (r = {}), a === void 0 && (a = {}), A())) return [];
  n.plan && ((a ??= {}), (a.plan = n.plan));
  var c = n.middlewareSettings?.routingRules ?? [],
    l = n.integrations,
    d = a.integrations,
    f = b(n, a ?? {}),
    p = s?.reduce(function (e, n) {
      var r;
      return t(t({}, e), ((r = {}), (r[L(n)] = n), r));
    }, {}),
    m = new Set(
      i(
        i(
          [],
          Object.keys(l).filter(function (e) {
            return W(e, l[e]);
          }),
          !0,
        ),
        Object.keys(p || {}).filter(function (e) {
          return u(l[e]) || u(d?.[e]);
        }),
        !0,
      ),
    );
  return Array.from(m)
    .filter(function (e) {
      return !G(e, r);
    })
    .map(function (t) {
      var n = l[t],
        r = new X(t, H(n), e, f[t], a, p?.[t]);
      return (
        c.filter(function (e) {
          return e.destinationName === t;
        }).length > 0 &&
          o &&
          r.addMiddleware(o),
        r
      );
    });
}
var Y, X;
function Z() {
  return (Z = e(() => {
    (a(),
      (Y = s()),
      f(),
      D(),
      h(),
      T(),
      v(),
      x(),
      y(),
      o(),
      U(),
      K(),
      m(),
      (X = (function () {
        function e(e, n, r, i, a, o) {
          i === void 0 && (i = {});
          var s = this;
          ((this.options = {}),
            (this.type = `destination`),
            (this.middleware = []),
            (this.initializePromise = g()),
            (this.flushing = !1),
            (this.name = e),
            (this.version = n),
            (this.settings = t({}, i)),
            (this.disableAutoISOConversion = a.disableAutoISOConversion || !1),
            (this.integrationSource = o),
            this.settings.type &&
              this.settings.type === `browser` &&
              delete this.settings.type,
            this.initializePromise.promise.then(
              function (e) {
                return (s._initialized = e);
              },
              function () {},
            ),
            (this.options = a),
            (this.buffer = a.disableClientPersistence
              ? new d(4, [])
              : new E(4, `${r}:dest-${e}`)),
            this.scheduleFlush());
        }
        return (
          (e.prototype.isLoaded = function () {
            return !!this._ready;
          }),
          (e.prototype.ready = function () {
            var e = this;
            return this.initializePromise.promise.then(function () {
              return e.onReady ?? Promise.resolve();
            });
          }),
          (e.prototype.load = function (e, t) {
            var i;
            return r(this, void 0, void 0, function () {
              var r,
                a,
                o,
                s = this;
              return n(this, function (n) {
                switch (n.label) {
                  case 0:
                    if (this._ready || this.onReady !== void 0) return [2];
                    n.label = 1;
                  case 1:
                    return (
                      n.trys.push([1, 5, , 6]),
                      (i = this.integrationSource) == null
                        ? [3, 2]
                        : ((a = i), [3, 4])
                    );
                  case 2:
                    return [
                      4,
                      B(e, this.name, this.version, this.options.obfuscate),
                    ];
                  case 3:
                    ((a = n.sent()), (n.label = 4));
                  case 4:
                    return (
                      (r = a),
                      (this.integration = z(r, this.settings, t)),
                      [3, 6]
                    );
                  case 5:
                    throw (
                      (o = n.sent()),
                      C(e, {
                        integrationName: this.name,
                        methodName: `load`,
                        type: `classic`,
                        didError: !0,
                      }),
                      o
                    );
                  case 6:
                    ((this.onReady = new Promise(function (e) {
                      s.integration.once(`ready`, function () {
                        ((s._ready = !0), e(!0));
                      });
                    })),
                      this.integration.on(`initialize`, function () {
                        s.initializePromise.resolve(!0);
                      }));
                    try {
                      (C(e, {
                        integrationName: this.name,
                        methodName: `initialize`,
                        type: `classic`,
                      }),
                        this.integration.initialize());
                    } catch (t) {
                      throw (
                        C(e, {
                          integrationName: this.name,
                          methodName: `initialize`,
                          type: `classic`,
                          didError: !0,
                        }),
                        this.initializePromise.resolve(!1),
                        t
                      );
                    }
                    return [2];
                }
              });
            });
          }),
          (e.prototype.unload = function (e, t) {
            return V(this.name, this.version, this.options.obfuscate);
          }),
          (e.prototype.addMiddleware = function () {
            for (var e, t = [], n = 0; n < arguments.length; n++)
              t[n] = arguments[n];
            this.middleware = (e = this.middleware).concat.apply(e, t);
          }),
          (e.prototype.shouldBuffer = function (e) {
            return (
              e.event.type !== `page` &&
              (O() || this._ready !== !0 || this._initialized !== !0)
            );
          }),
          (e.prototype.send = function (e, i, a) {
            return r(this, void 0, void 0, function () {
              var r, o, s, u, d, f;
              return n(this, function (n) {
                switch (n.label) {
                  case 0:
                    return this.shouldBuffer(e)
                      ? (this.buffer.push(e), this.scheduleFlush(), [2, e])
                      : ((r = this.options?.plan?.track),
                        (o = e.event.event),
                        r &&
                          o &&
                          this.name !== `Segment.io` &&
                          ((s = r[o]),
                          P(r, s)
                            ? e.updateEvent(
                                `integrations`,
                                t(t({}, e.event.integrations), s?.integrations),
                              )
                            : (e.updateEvent(
                                `integrations`,
                                t(t({}, e.event.integrations), {
                                  All: !1,
                                  "Segment.io": !0,
                                }),
                              ),
                              e.cancel(
                                new c({
                                  retry: !1,
                                  reason: `Event ${o} disabled for integration ${this.name} in tracking plan`,
                                  type: `Dropped by plan`,
                                }),
                              )),
                          s?.enabled &&
                            s?.integrations[this.name] === !1 &&
                            e.cancel(
                              new c({
                                retry: !1,
                                reason: `Event ${o} disabled for integration ${this.name} in tracking plan`,
                                type: `Dropped by plan`,
                              }),
                            )),
                        [4, l(this.name, e.event, this.middleware)]);
                  case 1:
                    if (((u = n.sent()), u === null)) return [2, e];
                    ((d = new i(u, {
                      traverse: !this.disableAutoISOConversion,
                    })),
                      C(e, {
                        integrationName: this.name,
                        methodName: a,
                        type: `classic`,
                      }),
                      (n.label = 2));
                  case 2:
                    return (
                      n.trys.push([2, 5, , 6]),
                      this.integration
                        ? [
                            4,
                            this.integration.invoke.call(
                              this.integration,
                              a,
                              d,
                            ),
                          ]
                        : [3, 4]
                    );
                  case 3:
                    (n.sent(), (n.label = 4));
                  case 4:
                    return [3, 6];
                  case 5:
                    throw (
                      (f = n.sent()),
                      C(e, {
                        integrationName: this.name,
                        methodName: a,
                        type: `classic`,
                        didError: !0,
                      }),
                      f
                    );
                  case 6:
                    return [2, e];
                }
              });
            });
          }),
          (e.prototype.track = function (e) {
            return r(this, void 0, void 0, function () {
              return n(this, function (t) {
                return [2, this.send(e, Y.Track, `track`)];
              });
            });
          }),
          (e.prototype.page = function (e) {
            return r(this, void 0, void 0, function () {
              return n(this, function (t) {
                switch (t.label) {
                  case 0:
                    return (
                      this.integration?._assumesPageview &&
                        !this._initialized &&
                        this.integration.initialize(),
                      [4, this.initializePromise.promise]
                    );
                  case 1:
                    return (t.sent(), [2, this.send(e, Y.Page, `page`)]);
                }
              });
            });
          }),
          (e.prototype.identify = function (e) {
            return r(this, void 0, void 0, function () {
              return n(this, function (t) {
                return [2, this.send(e, Y.Identify, `identify`)];
              });
            });
          }),
          (e.prototype.alias = function (e) {
            return r(this, void 0, void 0, function () {
              return n(this, function (t) {
                return [2, this.send(e, Y.Alias, `alias`)];
              });
            });
          }),
          (e.prototype.group = function (e) {
            return r(this, void 0, void 0, function () {
              return n(this, function (t) {
                return [2, this.send(e, Y.Group, `group`)];
              });
            });
          }),
          (e.prototype.scheduleFlush = function () {
            var e = this;
            this.flushing ||
              setTimeout(function () {
                return r(e, void 0, void 0, function () {
                  var e;
                  return n(this, function (t) {
                    switch (t.label) {
                      case 0:
                        return O() ||
                          this._ready !== !0 ||
                          this._initialized !== !0
                          ? (this.scheduleFlush(), [2])
                          : ((this.flushing = !0),
                            (e = this),
                            [4, q(this, this.buffer)]);
                      case 1:
                        return (
                          (e.buffer = t.sent()),
                          (this.flushing = !1),
                          this.buffer.todo > 0 && this.scheduleFlush(),
                          [2]
                        );
                    }
                  });
                });
              }, Math.random() * 5e3);
          }),
          e
        );
      })()));
  }))();
}
Z();
export { J as ajsDestinations };
//# sourceMappingURL=ajs-destination-7f4374226c8d.js.map
