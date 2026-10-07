import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as r } from "./app-shared-122c56612a72.js";
import { Hxn as i } from "./app-initial-69cd8dbddec5.js";
var a = n((e) => {
    var t = Symbol.for(`react.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.provider`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.server_context`),
      l = Symbol.for(`react.forward_ref`),
      u = Symbol.for(`react.suspense`),
      d = Symbol.for(`react.suspense_list`),
      f = Symbol.for(`react.memo`),
      p = Symbol.for(`react.lazy`);
    function m(e) {
      if (typeof e == `object` && e) {
        var m = e.$$typeof;
        switch (m) {
          case t:
            switch (((e = e.type), e)) {
              case r:
              case a:
              case i:
              case u:
              case d:
                return e;
              default:
                switch (((e &&= e.$$typeof), e)) {
                  case c:
                  case s:
                  case l:
                  case p:
                  case f:
                  case o:
                    return e;
                  default:
                    return m;
                }
            }
          case n:
            return m;
        }
      }
    }
    e.isFragment = function (e) {
      return m(e) === r;
    };
  }),
  o = n((e, t) => {
    t.exports = a();
  });
function s(e) {
  e();
}
function c() {
  let e = null,
    t = null;
  return {
    clear() {
      ((e = null), (t = null));
    },
    notify() {
      s(() => {
        let t = e;
        for (; t; ) (t.callback(), (t = t.next));
      });
    },
    get() {
      let t = [],
        n = e;
      for (; n; ) (t.push(n), (n = n.next));
      return t;
    },
    subscribe(n) {
      let r = !0,
        i = (t = { callback: n, next: null, prev: t });
      return (
        i.prev ? (i.prev.next = i) : (e = i),
        function () {
          r &&
            e !== null &&
            ((r = !1),
            i.next ? (i.next.prev = i.prev) : (t = i.prev),
            i.prev ? (i.prev.next = i.next) : (e = i.next));
        }
      );
    },
  };
}
function l(e, t) {
  let n,
    r = h,
    i = 0,
    a = !1;
  function o(e) {
    d();
    let t = r.subscribe(e),
      n = !1;
    return () => {
      n || ((n = !0), t(), f());
    };
  }
  function s() {
    r.notify();
  }
  function l() {
    g.onStateChange && g.onStateChange();
  }
  function u() {
    return a;
  }
  function d() {
    (i++, n || ((n = t ? t.addNestedSub(l) : e.subscribe(l)), (r = c())));
  }
  function f() {
    (i--, n && i === 0 && (n(), (n = void 0), r.clear(), (r = h)));
  }
  function p() {
    a || ((a = !0), d());
  }
  function m() {
    a && ((a = !1), f());
  }
  let g = {
    addNestedSub: o,
    notifyNestedSubs: s,
    handleChangeWrapper: l,
    isSubscribed: u,
    trySubscribe: p,
    tryUnsubscribe: m,
    getListeners: () => r,
  };
  return g;
}
function u(e, t) {
  return e === t ? e !== 0 || t !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function d(e, t) {
  if (u(e, t)) return !0;
  if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
  let n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (let r = 0; r < n.length; r++)
    if (!Object.prototype.hasOwnProperty.call(t, n[r]) || !u(e[n[r]], t[n[r]]))
      return !1;
  return !0;
}
function f() {
  if (!m.createContext) return {};
  let e = (C[S] ??= new Map()),
    t = e.get(m.createContext);
  return (t || ((t = m.createContext(null)), e.set(m.createContext, t)), t);
}
function p(e) {
  let { children: t, context: n, serverState: r, store: i } = e,
    a = m.useMemo(() => {
      let e = l(i);
      return {
        store: i,
        subscription: e,
        getServerState: r ? () => r : void 0,
      };
    }, [i, r]),
    o = m.useMemo(() => i.getState(), [i]);
  x(() => {
    let { subscription: e } = a;
    return (
      (e.onStateChange = e.notifyNestedSubs),
      e.trySubscribe(),
      o !== i.getState() && e.notifyNestedSubs(),
      () => {
        (e.tryUnsubscribe(), (e.onStateChange = void 0));
      }
    );
  }, [a, o]);
  let s = n || w;
  return m.createElement(s.Provider, { value: a }, t);
}
var m, h, g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((m = t(r(), 1)),
      i(),
      (h = { notify() {}, get: () => [] }),
      (g = () =>
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0),
      (_ = g()),
      (v = () => typeof navigator < `u` && navigator.product === `ReactNative`),
      (y = v()),
      (b = () => (_ || y ? m.useLayoutEffect : m.useEffect)),
      (x = b()),
      (S = Symbol.for(`react-redux-context`)),
      (C = typeof globalThis < `u` ? globalThis : {}),
      (w = f()),
      (T = p));
  }))();
}
export { o as i, E as n, d as r, T as t };
//# sourceMappingURL=react-redux-8835673e9568.js.map
