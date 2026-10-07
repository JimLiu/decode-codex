import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { c as t } from "./expand-f3906952405c.js";
function n(e, n) {
  if ((a = e.length) > 0) {
    for (var r = 0, i = e[n[0]], a, o = i.length; r < o; ++r) {
      for (var s = 0, c = 0; s < a; ++s) c += e[s][r][1] || 0;
      i[r][1] += i[r][0] = -c / 2;
    }
    t(e, n);
  }
}
function r() {
  return (r = e(() => {}))();
}
function i(e, n) {
  if ((s = e.length) > 0 && (o = (a = e[n[0]]).length) > 0) {
    for (var r = 0, i = 1, a, o, s; i < o; ++i) {
      for (var c = 0, l = 0, u = 0; c < s; ++c) {
        for (
          var d = e[n[c]],
            f = d[i][1] || 0,
            p = (f - (d[i - 1][1] || 0)) / 2,
            m = 0;
          m < c;
          ++m
        ) {
          var h = e[n[m]],
            g = h[i][1] || 0,
            _ = h[i - 1][1] || 0;
          p += g - _;
        }
        ((l += f), (u += p * f));
      }
      ((a[i - 1][1] += a[i - 1][0] = r), l && (r -= u / l));
    }
    ((a[i - 1][1] += a[i - 1][0] = r), t(e, n));
  }
}
function a() {
  return (a = e(() => {}))();
}
function o(e) {
  return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
function s(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; ) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function c(e, t, n) {
  if (typeof e != `function`) throw Error(o(2));
  if (
    (typeof t == `function` && typeof n == `function`) ||
    (typeof n == `function` && typeof arguments[3] == `function`)
  )
    throw Error(o(0));
  if (
    (typeof t == `function` && n === void 0 && ((n = t), (t = void 0)),
    n !== void 0)
  ) {
    if (typeof n != `function`) throw Error(o(1));
    return n(c)(e, t);
  }
  let r = e,
    i = t,
    a = new Map(),
    l = a,
    u = 0,
    d = !1;
  function f() {
    l === a &&
      ((l = new Map()),
      a.forEach((e, t) => {
        l.set(t, e);
      }));
  }
  function p() {
    if (d) throw Error(o(3));
    return i;
  }
  function h(e) {
    if (typeof e != `function`) throw Error(o(4));
    if (d) throw Error(o(5));
    let t = !0;
    f();
    let n = u++;
    return (
      l.set(n, e),
      function () {
        if (t) {
          if (d) throw Error(o(6));
          ((t = !1), f(), l.delete(n), (a = null));
        }
      }
    );
  }
  function _(e) {
    if (!s(e)) throw Error(o(7));
    if (e.type === void 0) throw Error(o(8));
    if (typeof e.type != `string`) throw Error(o(17));
    if (d) throw Error(o(9));
    try {
      ((d = !0), (i = r(i, e)));
    } finally {
      d = !1;
    }
    return (
      (a = l).forEach((e) => {
        e();
      }),
      e
    );
  }
  function v(e) {
    if (typeof e != `function`) throw Error(o(10));
    ((r = e), _({ type: g.REPLACE }));
  }
  function y() {
    let e = h;
    return {
      subscribe(t) {
        if (typeof t != `object` || !t) throw Error(o(11));
        function n() {
          let e = t;
          e.next && e.next(p());
        }
        return (n(), { unsubscribe: e(n) });
      },
      [m]() {
        return this;
      },
    };
  }
  return (
    _({ type: g.INIT }),
    { dispatch: _, subscribe: h, getState: p, replaceReducer: v, [m]: y }
  );
}
function l(e) {
  Object.keys(e).forEach((t) => {
    let n = e[t];
    if (n(void 0, { type: g.INIT }) === void 0) throw Error(o(12));
    if (n(void 0, { type: g.PROBE_UNKNOWN_ACTION() }) === void 0)
      throw Error(o(13));
  });
}
function u(e) {
  let t = Object.keys(e),
    n = {};
  for (let r = 0; r < t.length; r++) {
    let i = t[r];
    typeof e[i] == `function` && (n[i] = e[i]);
  }
  let r = Object.keys(n),
    i;
  try {
    l(n);
  } catch (e) {
    i = e;
  }
  return function (e = {}, t) {
    if (i) throw i;
    let a = !1,
      s = {};
    for (let i = 0; i < r.length; i++) {
      let c = r[i],
        l = n[c],
        u = e[c],
        d = l(u, t);
      if (d === void 0) throw (t && t.type, Error(o(14)));
      ((s[c] = d), (a ||= d !== u));
    }
    return ((a ||= r.length !== Object.keys(e).length), a ? s : e);
  };
}
function d(...e) {
  return e.length === 0
    ? (e) => e
    : e.length === 1
      ? e[0]
      : e.reduce(
          (e, t) =>
            (...n) =>
              e(t(...n)),
        );
}
function f(...e) {
  return (t) => (n, r) => {
    let i = t(n, r),
      a = () => {
        throw Error(o(15));
      },
      s = { getState: i.getState, dispatch: (e, ...t) => a(e, ...t) };
    return ((a = d(...e.map((e) => e(s)))(i.dispatch)), { ...i, dispatch: a });
  };
}
function p(e) {
  return s(e) && `type` in e && typeof e.type == `string`;
}
var m, h, g;
function _() {
  return (_ = e(() => {
    ((m = (typeof Symbol == `function` && Symbol.observable) || `@@observable`),
      (h = () => Math.random().toString(36).substring(7).split(``).join(`.`)),
      (g = {
        INIT: `@@redux/INIT${h()}`,
        REPLACE: `@@redux/REPLACE${h()}`,
        PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${h()}`,
      }));
  }))();
}
function v(e, ...t) {
  throw Error(
    `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`,
  );
}
function y(e) {
  return e ? ee(e) || P(e) || !!e[je] || !!e[T]?.[je] || F(e) || I(e) : !1;
}
function ee(e) {
  if (!e || !L(e)) return !1;
  let t = w(e);
  if (t === null || t === C[E]) return !0;
  let n = C.hasOwnProperty.call(t, T) && t[T];
  if (n === Object) return !0;
  if (!R(n)) return !1;
  let r = Ne.get(n);
  return (
    r === void 0 && ((r = Function.toString.call(n)), Ne.set(n, r)),
    r === Me
  );
}
function te(e, t, n = !0) {
  b(e) === 0
    ? (n ? Reflect.ownKeys(e) : C.keys(e)).forEach((n) => {
        t(n, e[n], e);
      })
    : e.forEach((n, r) => t(r, n, e));
}
function b(e) {
  let t = e[S];
  return t ? t.type_ : P(e) ? 1 : F(e) ? 2 : I(e) ? 3 : 0;
}
function ne(e, t) {
  return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function re(e) {
  let t = +e;
  return Number.isInteger(t) && String(t) === e;
}
function ie(e, t) {
  if (F(e)) return new Map(e);
  if (I(e)) return new Set(e);
  if (P(e)) return Array[E].slice.call(e);
  let n = ee(e);
  if (t === !0 || (t === `class_only` && !n)) {
    let t = C.getOwnPropertyDescriptors(e);
    delete t[S];
    let n = Reflect.ownKeys(t);
    for (let r = 0; r < n.length; r++) {
      let i = n[r],
        a = t[i];
      (a[k] === !1 && ((a[k] = !0), (a[D] = !0)),
        (a.get || a.set) &&
          (t[i] = { [D]: !0, [k]: !0, [O]: a[O], [A]: e[i] }));
    }
    return C.create(w(e), t);
  }
  {
    let t = w(e);
    if (t !== null && n) return { ...e };
    let r = C.create(t);
    return C.assign(r, e);
  }
}
function ae(e, t = !1) {
  return se(e) || j(e) || !y(e)
    ? e
    : (b(e) > 1 &&
        C.defineProperties(e, { set: B, add: B, clear: B, delete: B }),
      C.freeze(e),
      t &&
        te(
          e,
          (e, t) => {
            ae(t, !0);
          },
          !1,
        ),
      e);
}
function oe() {
  v(2);
}
function se(e) {
  return e === null || !L(e) || C.isFrozen(e);
}
function x(e) {
  let t = ze[e];
  return (t || v(0, e), t);
}
function ce(e, t) {
  t &&
    ((e.patchPlugin_ = x(Le)),
    (e.patches_ = []),
    (e.inversePatches_ = []),
    (e.patchListener_ = t));
}
function le(e) {
  (ue(e), e.drafts_.forEach(de), (e.drafts_ = null));
}
function ue(e) {
  e === H && (H = e.parent_);
}
function de(e) {
  let t = e[S];
  t.type_ === 0 || t.type_ === 1 ? t.revoke_() : (t.revoked_ = !0);
}
function fe(e, t) {
  t.unfinalizedDrafts_ = t.drafts_.length;
  let n = t.drafts_[0];
  if (e !== void 0 && e !== n) {
    (n[S].modified_ && (le(t), v(4)), y(e) && (e = pe(t, e)));
    let { patchPlugin_: r } = t;
    r && r.generateReplacementPatches_(n[S].base_, e, t);
  } else e = pe(t, n);
  return (
    me(t, e, !0),
    le(t),
    t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
    e === Ae ? void 0 : e
  );
}
function pe(e, t) {
  if (se(t)) return t;
  let n = t[S];
  if (!n) return be(t, e.handledSet_, e);
  if (!U(n, e)) return t;
  if (!n.modified_) return n.base_;
  if (!n.finalized_) {
    let { callbacks_: t } = n;
    if (t) for (; t.length > 0; ) t.pop()(e);
    ve(n, e);
  }
  return n.copy_;
}
function me(e, t, n = !1) {
  !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && ae(t, n);
}
function he(e) {
  ((e.finalized_ = !0), e.scope_.unfinalizedDrafts_--);
}
function ge(e, t, n, r) {
  let i = z(e),
    a = e.type_;
  if (r !== void 0 && Pe(i, r, a) === t) {
    N(i, r, n, a);
    return;
  }
  if (!e.draftLocations_) {
    let t = (e.draftLocations_ = new Map());
    te(i, (e, n) => {
      if (j(n)) {
        let r = t.get(n) || [];
        (r.push(e), t.set(n, r));
      }
    });
  }
  let o = e.draftLocations_.get(t) ?? We;
  for (let e of o) N(i, e, n, a);
}
function _e(e, t, n) {
  e.callbacks_.push(function (r) {
    let i = t;
    if (!i || !U(i, r)) return;
    r.mapSetPlugin_?.fixSetContents(i);
    let a = Ie(i);
    (ge(e, i.draft_ ?? i, a, n), ve(i, r));
  });
}
function ve(e, t) {
  if (
    e.modified_ &&
    !e.finalized_ &&
    (e.type_ === 3 ||
      (e.type_ === 1 && e.allIndicesReassigned_) ||
      (e.assigned_?.size ?? 0) > 0)
  ) {
    let { patchPlugin_: n } = t;
    if (n) {
      let r = n.getPath(e);
      r && n.generatePatches_(e, r, t);
    }
    he(e);
  }
}
function ye(e, t, n) {
  let { scope_: r } = e;
  if (j(n)) {
    let i = n[S];
    U(i, r) &&
      i.callbacks_.push(function () {
        (Ee(e), ge(e, n, Ie(i), t));
      });
  } else
    y(n) &&
      e.callbacks_.push(function () {
        let i = z(e);
        e.type_ === 3
          ? i.has(n) && be(n, r.handledSet_, r)
          : Pe(i, t, e.type_) === n &&
            r.drafts_.length > 1 &&
            (e.assigned_.get(t) ?? !1) === !0 &&
            e.copy_ &&
            be(Pe(e.copy_, t, e.type_), r.handledSet_, r);
      });
}
function be(e, t, n) {
  return (!n.immer_.autoFreeze_ && n.unfinalizedDrafts_ < 1) ||
    j(e) ||
    t.has(e) ||
    !y(e) ||
    se(e)
    ? e
    : (t.add(e),
      te(e, (r, i) => {
        if (j(i)) {
          let t = i[S];
          U(t, n) && (N(e, r, Ie(t), e.type_), he(t));
        } else y(i) && be(i, t, n);
      }),
      e);
}
function xe(e, t) {
  let n = P(e),
    r = {
      type_: +!!n,
      scope_: t ? t.scope_ : Ve(),
      modified_: !1,
      finalized_: !1,
      assigned_: void 0,
      parent_: t,
      base_: e,
      draft_: null,
      copy_: null,
      revoke_: null,
      isManual_: !1,
      callbacks_: void 0,
    },
    i = r,
    a = W;
  n && ((i = [r]), (a = G));
  let { revoke: o, proxy: s } = Proxy.revocable(i, a);
  return ((r.draft_ = s), (r.revoke_ = o), [s, r]);
}
function Se(e, t) {
  let n = e[S];
  return (n ? z(n) : e)[t];
}
function Ce(e, t, n) {
  let r = we(t, n);
  return r ? (A in r ? r[A] : r.get?.call(e.draft_)) : void 0;
}
function we(e, t) {
  if (!(t in e)) return;
  let n = w(e);
  for (; n; ) {
    let e = Object.getOwnPropertyDescriptor(n, t);
    if (e) return e;
    n = w(n);
  }
}
function Te(e) {
  e.modified_ || ((e.modified_ = !0), e.parent_ && Te(e.parent_));
}
function Ee(e) {
  e.copy_ ||=
    ((e.assigned_ = new Map()),
    ie(e.base_, e.scope_.immer_.useStrictShallowCopy_));
}
function De(e, t, n, r) {
  let [i, a] = F(t)
    ? x(V).proxyMap_(t, n)
    : I(t)
      ? x(V).proxySet_(t, n)
      : xe(t, n);
  return (
    (n?.scope_ ?? Ve()).drafts_.push(i),
    (a.callbacks_ = n?.callbacks_ ?? []),
    (a.key_ = r),
    n && r !== void 0
      ? _e(n, a, r)
      : a.callbacks_.push(function (e) {
          e.mapSetPlugin_?.fixSetContents(a);
          let { patchPlugin_: t } = e;
          a.modified_ && t && t.generatePatches_(a, [], e);
        }),
    i
  );
}
function Oe(e) {
  return (j(e) || v(10, e), ke(e));
}
function ke(e) {
  if (!y(e) || se(e)) return e;
  let t = e[S],
    n,
    r = !0;
  if (t) {
    if (!t.modified_) return t.base_;
    ((t.finalized_ = !0),
      (n = ie(e, t.scope_.immer_.useStrictShallowCopy_)),
      (r = t.scope_.immer_.shouldUseStrictIteration()));
  } else n = ie(e, !0);
  return (
    te(
      n,
      (e, t) => {
        N(n, e, ke(t));
      },
      r,
    ),
    t && (t.finalized_ = !1),
    n
  );
}
var Ae,
  je,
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
  Me,
  Ne,
  M,
  Pe,
  N,
  P,
  F,
  I,
  L,
  R,
  Fe,
  z,
  Ie,
  B,
  V,
  Le,
  Re,
  ze,
  Be,
  H,
  Ve,
  He,
  Ue,
  U,
  We,
  W,
  G,
  Ge,
  Ke,
  qe,
  Je;
function Ye() {
  return (Ye = e(() => {
    ((Ae = Symbol.for(`immer-nothing`)),
      (je = Symbol.for(`immer-draftable`)),
      (S = Symbol.for(`immer-state`)),
      (C = Object),
      (w = C.getPrototypeOf),
      (T = `constructor`),
      (E = `prototype`),
      (D = `configurable`),
      (O = `enumerable`),
      (k = `writable`),
      (A = `value`),
      (j = (e) => !!e && !!e[S]),
      (Me = C[E][T].toString()),
      (Ne = new WeakMap()),
      (M = (e, t, n = b(e)) =>
        n === 2 ? e.has(t) : C[E].hasOwnProperty.call(e, t)),
      (Pe = (e, t, n = b(e)) => (n === 2 ? e.get(t) : e[t])),
      (N = (e, t, n, r = b(e)) => {
        r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : (e[t] = n);
      }),
      (P = Array.isArray),
      (F = (e) => e instanceof Map),
      (I = (e) => e instanceof Set),
      (L = (e) => typeof e == `object`),
      (R = (e) => typeof e == `function`),
      (Fe = (e) => typeof e == `boolean`),
      (z = (e) => e.copy_ || e.base_),
      (Ie = (e) => (e.modified_ ? e.copy_ : e.base_)),
      (B = { [A]: oe }),
      (V = `MapSet`),
      (Le = `Patches`),
      (Re = `ArrayMethods`),
      (ze = {}),
      (Be = (e) => !!ze[e]),
      (Ve = () => H),
      (He = (e, t) => ({
        drafts_: [],
        parent_: e,
        immer_: t,
        canAutoFreeze_: !0,
        unfinalizedDrafts_: 0,
        handledSet_: new Set(),
        processedForPatches_: new Set(),
        mapSetPlugin_: Be(V) ? x(V) : void 0,
        arrayMethodsPlugin_: Be(Re) ? x(Re) : void 0,
      })),
      (Ue = (e) => (H = He(H, e))),
      (U = (e, t) => e.scope_ === t),
      (We = []),
      (W = {
        get(e, t) {
          if (t === S) return e;
          if (t === `constructor` || t === `__proto__`) {
            let n = z(e)[t];
            return new Proxy(n || {}, {
              get: (e, t) =>
                t === `__proto__` || t === `prototype`
                  ? Object.freeze(Object.create(null))
                  : Reflect.get(e, t),
              set: () => !0,
              apply: (e, t, n) => Reflect.apply(e, t, n),
            });
          }
          let n = e.scope_.arrayMethodsPlugin_,
            r = e.type_ === 1 && typeof t == `string`;
          if (r && n?.isArrayOperationMethod(t))
            return n.createMethodInterceptor(e, t);
          let i = z(e);
          if (!M(i, t, e.type_)) return Ce(e, i, t);
          let a = i[t];
          if (
            e.finalized_ ||
            !y(a) ||
            (r &&
              e.operationMethod &&
              n?.isMutatingArrayMethod(e.operationMethod) &&
              re(t))
          )
            return a;
          if (a === Se(e.base_, t)) {
            Ee(e);
            let n = e.type_ === 1 ? +t : t,
              r = De(e.scope_, a, e, n);
            return (e.copy_[n] = r);
          }
          return a;
        },
        has(e, t) {
          return t === `constructor` || t === `__proto__` || t === `prototype`
            ? !1
            : t in z(e);
        },
        ownKeys(e) {
          return Reflect.ownKeys(z(e));
        },
        set(e, t, n) {
          if (t === `constructor` || t === `__proto__` || t === `prototype`)
            return !0;
          let r = we(z(e), t);
          if (r?.set) return (r.set.call(e.draft_, n), !0);
          if (!e.modified_) {
            let r = Se(z(e), t),
              i = r?.[S];
            if (i && i.base_ === n)
              return ((e.copy_[t] = n), e.assigned_.set(t, !1), !0);
            if (ne(n, r) && (n !== void 0 || M(e.base_, t, e.type_))) return !0;
            (Ee(e), Te(e));
          }
          return (e.copy_[t] === n &&
            (n !== void 0 || M(e.copy_, t, e.type_))) ||
            (Number.isNaN(n) && Number.isNaN(e.copy_[t]))
            ? !0
            : ((e.copy_[t] = n), e.assigned_.set(t, !0), ye(e, t, n), !0);
        },
        deleteProperty(e, t) {
          return (
            Ee(e),
            Se(e.base_, t) !== void 0 || t in e.base_
              ? (e.assigned_.set(t, !1), Te(e))
              : e.assigned_.delete(t),
            e.copy_ && delete e.copy_[t],
            !0
          );
        },
        getOwnPropertyDescriptor(e, t) {
          let n = z(e),
            r = Reflect.getOwnPropertyDescriptor(n, t);
          return (
            r && {
              [k]: !0,
              [D]: e.type_ !== 1 || t !== `length`,
              [O]: r[O],
              [A]: n[t],
            }
          );
        },
        defineProperty() {
          v(11);
        },
        getPrototypeOf(e) {
          return w(e.base_);
        },
        setPrototypeOf() {
          v(12);
        },
      }),
      (G = {}));
    for (let e in W) {
      let t = W[e];
      G[e] = function () {
        let e = arguments;
        return ((e[0] = e[0][0]), t.apply(this, e));
      };
    }
    ((G.deleteProperty = function (e, t) {
      return G.set.call(this, e, t, void 0);
    }),
      (G.set = function (e, t, n) {
        return W.set.call(this, e[0], t, n, e[0]);
      }),
      (Ge = class {
        constructor(e) {
          ((this.autoFreeze_ = !0),
            (this.useStrictShallowCopy_ = !1),
            (this.useStrictIteration_ = !1),
            (this.produce = (e, t, n) => {
              if (R(e) && !R(t)) {
                let n = t;
                t = e;
                let r = this;
                return function (e = n, ...i) {
                  return r.produce(e, (e) => t.call(this, e, ...i));
                };
              }
              (R(t) || v(6), n !== void 0 && !R(n) && v(7));
              let r;
              if (y(e)) {
                let i = Ue(this),
                  a = De(i, e, void 0),
                  o = !0;
                try {
                  ((r = t(a)), (o = !1));
                } finally {
                  o ? le(i) : ue(i);
                }
                return (ce(i, n), fe(r, i));
              }
              if (!e || !L(e)) {
                if (
                  ((r = t(e)),
                  r === void 0 && (r = e),
                  r === Ae && (r = void 0),
                  this.autoFreeze_ && ae(r, !0),
                  n)
                ) {
                  let t = [],
                    i = [];
                  (x(Le).generateReplacementPatches_(e, r, {
                    patches_: t,
                    inversePatches_: i,
                  }),
                    n(t, i));
                }
                return r;
              }
              v(1, e);
            }),
            (this.produceWithPatches = (e, t) => {
              if (R(e))
                return (t, ...n) =>
                  this.produceWithPatches(t, (t) => e(t, ...n));
              let n, r;
              return [
                this.produce(e, t, (e, t) => {
                  ((n = e), (r = t));
                }),
                n,
                r,
              ];
            }),
            Fe(e?.autoFreeze) && this.setAutoFreeze(e.autoFreeze),
            Fe(e?.useStrictShallowCopy) &&
              this.setUseStrictShallowCopy(e.useStrictShallowCopy),
            Fe(e?.useStrictIteration) &&
              this.setUseStrictIteration(e.useStrictIteration));
        }
        createDraft(e) {
          (y(e) || v(8), j(e) && (e = Oe(e)));
          let t = Ue(this),
            n = De(t, e, void 0);
          return ((n[S].isManual_ = !0), ue(t), n);
        }
        finishDraft(e, t) {
          let n = e && e[S];
          (!n || !n.isManual_) && v(9);
          let { scope_: r } = n;
          return (ce(r, t), fe(void 0, r));
        }
        setAutoFreeze(e) {
          this.autoFreeze_ = e;
        }
        setUseStrictShallowCopy(e) {
          this.useStrictShallowCopy_ = e;
        }
        setUseStrictIteration(e) {
          this.useStrictIteration_ = e;
        }
        shouldUseStrictIteration() {
          return this.useStrictIteration_;
        }
        applyPatches(e, t) {
          let n;
          for (n = t.length - 1; n >= 0; n--) {
            let r = t[n];
            if (r.path.length === 0 && r.op === `replace`) {
              e = r.value;
              break;
            }
          }
          n > -1 && (t = t.slice(n + 1));
          let r = x(Le).applyPatches_;
          return j(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
        }
      }),
      (Ke = new Ge()),
      (qe = Ke.produce),
      (Je = (e) => e));
  }))();
}
function Xe(e) {
  return ({ dispatch: t, getState: n }) =>
    (r) =>
    (i) =>
      typeof i == `function` ? i(t, n, e) : r(i);
}
var Ze, Qe;
function $e() {
  return ($e = e(() => {
    ((Ze = Xe()), (Qe = Xe));
  }))();
}
function K(e, t) {
  function n(...n) {
    if (t) {
      let r = t(...n);
      if (!r) throw Error(q(0));
      return {
        type: e,
        payload: r.payload,
        ...(`meta` in r && { meta: r.meta }),
        ...(`error` in r && { error: r.error }),
      };
    }
    return { type: e, payload: n[0] };
  }
  return (
    (n.toString = () => `${e}`),
    (n.type = e),
    (n.match = (t) => p(t) && t.type === e),
    n
  );
}
function et(e) {
  return y(e) ? qe(e, () => {}) : e;
}
function tt(e, t, n) {
  return e.has(t) ? e.get(t) : e.set(t, n(t)).get(t);
}
function nt(e) {
  return typeof e == `boolean`;
}
function rt(e) {
  let t = yt(),
    {
      reducer: n = void 0,
      middleware: r,
      devTools: i = !0,
      duplicateMiddlewareCheck: a = !0,
      preloadedState: o = void 0,
      enhancers: l = void 0,
    } = e || {},
    p;
  if (typeof n == `function`) p = n;
  else if (s(n)) p = u(n);
  else throw Error(q(1));
  let m;
  m = typeof r == `function` ? r(t) : t();
  let h = d;
  i && (h = _t({ trace: !1, ...(typeof i == `object` && i) }));
  let g = Tt(f(...m)),
    _ = typeof l == `function` ? l(g) : g(),
    v = h(..._);
  return c(p, o, v);
}
function it(e) {
  let t = {},
    n = [],
    r,
    i = {
      addCase(e, n) {
        let r = typeof e == `string` ? e : e.type;
        if (!r) throw Error(q(28));
        if (r in t) throw Error(q(29));
        return ((t[r] = n), i);
      },
      addAsyncThunk(e, r) {
        return (
          r.pending && (t[e.pending.type] = r.pending),
          r.rejected && (t[e.rejected.type] = r.rejected),
          r.fulfilled && (t[e.fulfilled.type] = r.fulfilled),
          r.settled && n.push({ matcher: e.settled, reducer: r.settled }),
          i
        );
      },
      addMatcher(e, t) {
        return (n.push({ matcher: e, reducer: t }), i);
      },
      addDefaultCase(e) {
        return ((r = e), i);
      },
    };
  return (e(i), [t, n, r]);
}
function at(e) {
  return typeof e == `function`;
}
function ot(e, t) {
  let [n, r, i] = it(t),
    a;
  if (at(e)) a = () => et(e());
  else {
    let t = et(e);
    a = () => t;
  }
  function o(e = a(), t) {
    let o = [
      n[t.type],
      ...r.filter(({ matcher: e }) => e(t)).map(({ reducer: e }) => e),
    ];
    return (
      o.filter((e) => !!e).length === 0 && (o = [i]),
      o.reduce((e, n) => {
        if (n) {
          if (j(e)) {
            let r = n(e, t);
            return r === void 0 ? e : r;
          }
          if (y(e)) return qe(e, (e) => n(e, t));
          {
            let r = n(e, t);
            if (r === void 0) {
              if (e === null) return e;
              throw Error(
                `A case reducer on a non-draftable value must not return undefined`,
              );
            }
            return r;
          }
        }
        return e;
      }, e)
    );
  }
  return ((o.getInitialState = a), o);
}
function st(e, t) {
  return `${e}/${t}`;
}
function ct({ creators: e } = {}) {
  let t = e?.asyncThunk?.[Ot];
  return function (e) {
    let { name: n, reducerPath: r = n } = e;
    if (!n) throw Error(q(11));
    let i =
        (typeof e.reducers == `function` ? e.reducers(ut()) : e.reducers) || {},
      a = Object.keys(i),
      o = {
        sliceCaseReducersByName: {},
        sliceCaseReducersByType: {},
        actionCreators: {},
        sliceMatchers: [],
      },
      s = {
        addCase(e, t) {
          let n = typeof e == `string` ? e : e.type;
          if (!n) throw Error(q(12));
          if (n in o.sliceCaseReducersByType) throw Error(q(13));
          return ((o.sliceCaseReducersByType[n] = t), s);
        },
        addMatcher(e, t) {
          return (o.sliceMatchers.push({ matcher: e, reducer: t }), s);
        },
        exposeAction(e, t) {
          return ((o.actionCreators[e] = t), s);
        },
        exposeCaseReducer(e, t) {
          return ((o.sliceCaseReducersByName[e] = t), s);
        },
      };
    a.forEach((r) => {
      let a = i[r],
        o = {
          reducerName: r,
          type: st(n, r),
          createNotation: typeof e.reducers == `function`,
        };
      ft(a) ? mt(o, a, s, t) : dt(o, a, s);
    });
    function c() {
      let [t = {}, n = [], r = void 0] =
          typeof e.extraReducers == `function`
            ? it(e.extraReducers)
            : [e.extraReducers],
        i = { ...t, ...o.sliceCaseReducersByType };
      return ot(e.initialState, (e) => {
        for (let t in i) e.addCase(t, i[t]);
        for (let t of o.sliceMatchers) e.addMatcher(t.matcher, t.reducer);
        for (let t of n) e.addMatcher(t.matcher, t.reducer);
        r && e.addDefaultCase(r);
      });
    }
    let l = (e) => e,
      u = new Map(),
      d = new WeakMap(),
      f;
    function p(e, t) {
      return ((f ||= c()), f(e, t));
    }
    function m() {
      return ((f ||= c()), f.getInitialState());
    }
    function h(t, n = !1) {
      function r(e) {
        let i = e[t];
        return (i === void 0 && n && (i = tt(d, r, m)), i);
      }
      function i(t = l) {
        return tt(
          tt(u, n, () => new WeakMap()),
          t,
          () => {
            let r = {};
            for (let [i, a] of Object.entries(e.selectors ?? {}))
              r[i] = lt(a, t, () => tt(d, t, m), n);
            return r;
          },
        );
      }
      return {
        reducerPath: t,
        getSelectors: i,
        get selectors() {
          return i(r);
        },
        selectSlice: r,
      };
    }
    let g = {
      name: n,
      reducer: p,
      actions: o.actionCreators,
      caseReducers: o.sliceCaseReducersByName,
      getInitialState: m,
      ...h(r),
      injectInto(e, { reducerPath: t, ...n } = {}) {
        let i = t ?? r;
        return (
          e.inject({ reducerPath: i, reducer: p }, n),
          { ...g, ...h(i, !0) }
        );
      },
    };
    return g;
  };
}
function lt(e, t, n, r) {
  function i(i, ...a) {
    let o = t(i);
    return (o === void 0 && r && (o = n()), e(o, ...a));
  }
  return ((i.unwrapped = e), i);
}
function ut() {
  function e(e, t) {
    return { _reducerDefinitionType: `asyncThunk`, payloadCreator: e, ...t };
  }
  return (
    (e.withTypes = () => e),
    {
      reducer(e) {
        return Object.assign(
          {
            [e.name](...t) {
              return e(...t);
            },
          }[e.name],
          { _reducerDefinitionType: `reducer` },
        );
      },
      preparedReducer(e, t) {
        return {
          _reducerDefinitionType: `reducerWithPrepare`,
          prepare: e,
          reducer: t,
        };
      },
      asyncThunk: e,
    }
  );
}
function dt({ type: e, reducerName: t, createNotation: n }, r, i) {
  let a, o;
  if (`reducer` in r) {
    if (n && !pt(r)) throw Error(q(17));
    ((a = r.reducer), (o = r.prepare));
  } else a = r;
  i.addCase(e, a)
    .exposeCaseReducer(t, a)
    .exposeAction(t, o ? K(e, o) : K(e));
}
function ft(e) {
  return e._reducerDefinitionType === `asyncThunk`;
}
function pt(e) {
  return e._reducerDefinitionType === `reducerWithPrepare`;
}
function mt({ type: e, reducerName: t }, n, r, i) {
  if (!i) throw Error(q(18));
  let {
      payloadCreator: a,
      fulfilled: o,
      pending: s,
      rejected: c,
      settled: l,
      options: u,
    } = n,
    d = i(e, a, u);
  (r.exposeAction(t, d),
    o && r.addCase(d.fulfilled, o),
    s && r.addCase(d.pending, s),
    c && r.addCase(d.rejected, c),
    l && r.addMatcher(d.settled, l),
    r.exposeCaseReducer(t, {
      fulfilled: o || ht,
      pending: s || ht,
      rejected: c || ht,
      settled: l || ht,
    }));
}
function ht() {}
function gt(e, t) {
  let n = Y;
  return new Promise((r, i) => {
    let a = () => i(new J(e.reason));
    if (e.aborted) {
      a();
      return;
    }
    ((n = Bt(e, a)), t.finally(() => n()).then(r, i));
  }).finally(() => {
    n = Y;
  });
}
function q(e) {
  return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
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
  J,
  Rt,
  Y,
  zt,
  Bt,
  X,
  Vt,
  Z,
  Ht,
  Q,
  Ut,
  $,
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
  nn;
function rn() {
  return (rn = e(() => {
    (_(),
      Ye(),
      $e(),
      (_t =
        typeof window < `u` && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
          ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
          : function () {
              if (arguments.length !== 0)
                return typeof arguments[0] == `object`
                  ? d
                  : d.apply(null, arguments);
            }),
      typeof window < `u` &&
        window.__REDUX_DEVTOOLS_EXTENSION__ &&
        window.__REDUX_DEVTOOLS_EXTENSION__,
      (vt = class e extends Array {
        constructor(...t) {
          (super(...t), Object.setPrototypeOf(this, e.prototype));
        }
        static get [Symbol.species]() {
          return e;
        }
        concat(...e) {
          return super.concat.apply(this, e);
        }
        prepend(...t) {
          return t.length === 1 && Array.isArray(t[0])
            ? new e(...t[0].concat(this))
            : new e(...t.concat(this));
        }
      }),
      (yt = () =>
        function (e) {
          let {
              thunk: t = !0,
              immutableCheck: n = !0,
              serializableCheck: r = !0,
              actionCreatorCheck: i = !0,
            } = e ?? {},
            a = new vt();
          return (t && (nt(t) ? a.push(Ze) : a.push(Qe(t.extraArgument))), a);
        }),
      (bt = `RTK_autoBatch`),
      (xt = () => (e) => ({ payload: e, meta: { [bt]: !0 } })),
      (St = (e) => (t) => {
        setTimeout(t, e);
      }),
      (Ct = (e, t) => (n) => {
        let r = !1,
          i = () => {
            r || ((r = !0), cancelAnimationFrame(a), clearTimeout(o), n());
          },
          a = e(i),
          o = setTimeout(i, t);
      }),
      (wt =
        (e = { type: `raf` }) =>
        (t) =>
        (...n) => {
          let r = t(...n),
            i = !0,
            a = !1,
            o = !1,
            s = new Set(),
            c =
              e.type === `tick`
                ? queueMicrotask
                : e.type === `raf`
                  ? typeof window < `u` && window.requestAnimationFrame
                    ? Ct(window.requestAnimationFrame, 100)
                    : St(10)
                  : e.type === `callback`
                    ? e.queueNotification
                    : St(e.timeout),
            l = () => {
              ((o = !1), a && ((a = !1), s.forEach((e) => e())));
            };
          return Object.assign({}, r, {
            subscribe(e) {
              let t = r.subscribe(() => i && e());
              return (
                s.add(e),
                () => {
                  (t(), s.delete(e));
                }
              );
            },
            dispatch(e) {
              try {
                return (
                  (i = !e?.meta?.[bt]),
                  (a = !i),
                  a && (o || ((o = !0), c(l))),
                  r.dispatch(e)
                );
              } finally {
                i = !0;
              }
            },
          });
        }),
      (Tt = (e) =>
        function (t) {
          let { autoBatch: n = !0 } = t ?? {},
            r = new vt(e);
          return (n && r.push(wt(typeof n == `object` ? n : void 0)), r);
        }),
      (Et = `ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW`),
      (Dt = (e = 21) => {
        let t = ``,
          n = e;
        for (; n--; ) t += Et[(Math.random() * 64) | 0];
        return t;
      }),
      (Ot = Symbol.for(`rtk-slice-createasyncthunk`)),
      (kt = ct()),
      (At = `task`),
      (jt = `listener`),
      (Mt = `completed`),
      (Nt = `cancelled`),
      (Pt = `task-${Nt}`),
      (Ft = `task-${Mt}`),
      (It = `${jt}-${Nt}`),
      (Lt = `${jt}-${Mt}`),
      (J = class {
        constructor(e) {
          ((this.code = e), (this.message = `${At} ${Nt} (reason: ${e})`));
        }
        code;
        name = `TaskAbortError`;
        message;
      }),
      (Rt = (e, t) => {
        if (typeof e != `function`) throw TypeError(q(32));
      }),
      (Y = () => {}),
      (zt = (e, t = Y) => (e.catch(t), e)),
      (Bt = (e, t) => (
        e.addEventListener(`abort`, t, { once: !0 }),
        () => e.removeEventListener(`abort`, t)
      )),
      (X = (e) => {
        if (e.aborted) throw new J(e.reason);
      }),
      (Vt = async (e, t) => {
        try {
          return (await Promise.resolve(), { status: `ok`, value: await e() });
        } catch (e) {
          return {
            status: e instanceof J ? `cancelled` : `rejected`,
            error: e,
          };
        } finally {
          t?.();
        }
      }),
      (Z = (e) => (t) => zt(gt(e, t).then((t) => (X(e), t)))),
      (Ht = (e) => {
        let t = Z(e);
        return (e) => t(new Promise((t) => setTimeout(t, e)));
      }),
      ({ assign: Q } = Object),
      (Ut = {}),
      ($ = `listenerMiddleware`),
      (Wt = (e, t) => {
        let n = (t) => Bt(e, () => t.abort(e.reason));
        return (r, i) => {
          Rt(r, `taskExecutor`);
          let a = new AbortController();
          n(a);
          let o = Vt(
            async () => {
              (X(e), X(a.signal));
              let t = await r({
                pause: Z(a.signal),
                delay: Ht(a.signal),
                signal: a.signal,
              });
              return (X(a.signal), t);
            },
            () => a.abort(Ft),
          );
          return (
            i?.autoJoin && t.push(o.catch(Y)),
            {
              result: Z(e)(o),
              cancel() {
                a.abort(Pt);
              },
            }
          );
        };
      }),
      (Gt = (e, t) => {
        let n = async (n, r) => {
          X(t);
          let i = () => {},
            a = [
              new Promise((t, r) => {
                let a = e({
                  predicate: n,
                  effect: (e, n) => {
                    (n.unsubscribe(),
                      t([e, n.getState(), n.getOriginalState()]));
                  },
                });
                i = () => {
                  (a(), r());
                };
              }),
            ];
          r != null && a.push(new Promise((e) => setTimeout(e, r, null)));
          try {
            let e = await gt(t, Promise.race(a));
            return (X(t), e);
          } finally {
            i();
          }
        };
        return (e, t) => zt(n(e, t));
      }),
      (Kt = (e) => {
        let {
          type: t,
          actionCreator: n,
          matcher: r,
          predicate: i,
          effect: a,
        } = e;
        if (t) i = K(t).match;
        else if (n) ((t = n.type), (i = n.match));
        else if (r) i = r;
        else if (!i) throw Error(q(21));
        return (
          Rt(a, `options.listener`),
          { predicate: i, type: t, effect: a }
        );
      }),
      (qt = Q(
        (e) => {
          let { type: t, predicate: n, effect: r } = Kt(e);
          return {
            id: Dt(),
            effect: r,
            type: t,
            predicate: n,
            pending: new Set(),
            unsubscribe: () => {
              throw Error(q(22));
            },
          };
        },
        { withTypes: () => qt },
      )),
      (Jt = (e, t) => {
        let { type: n, effect: r, predicate: i } = Kt(t);
        return Array.from(e.values()).find(
          (e) =>
            (typeof n == `string` ? e.type === n : e.predicate === i) &&
            e.effect === r,
        );
      }),
      (Yt = (e) => {
        e.pending.forEach((e) => {
          e.abort(It);
        });
      }),
      (Xt = (e, t) => () => {
        for (let e of t.keys()) Yt(e);
        e.clear();
      }),
      (Zt = (e, t, n) => {
        try {
          e(t, n);
        } catch (e) {
          setTimeout(() => {
            throw e;
          }, 0);
        }
      }),
      (Qt = Q(K(`${$}/add`), { withTypes: () => Qt })),
      ($t = K(`${$}/removeAll`)),
      (en = Q(K(`${$}/remove`), { withTypes: () => en })),
      (tn = (...e) => {
        console.error(`${$}/error`, ...e);
      }),
      (nn = (e = {}) => {
        let t = new Map(),
          n = new Map(),
          r = (e) => {
            let t = n.get(e) ?? 0;
            n.set(e, t + 1);
          },
          i = (e) => {
            let t = n.get(e) ?? 1;
            t === 1 ? n.delete(e) : n.set(e, t - 1);
          },
          { extra: a, onError: o = tn } = e;
        Rt(o, `onError`);
        let s = (e) => (
            (e.unsubscribe = () => t.delete(e.id)),
            t.set(e.id, e),
            (t) => {
              (e.unsubscribe(), t?.cancelActive && Yt(e));
            }
          ),
          c = (e) => {
            let n = Jt(t, e) ?? qt(e);
            return s(n);
          };
        Q(c, { withTypes: () => c });
        let l = (e) => {
          let n = Jt(t, e);
          return (n && (n.unsubscribe(), e.cancelActive && Yt(n)), !!n);
        };
        Q(l, { withTypes: () => l });
        let u = async (e, n, s, l) => {
            let u = new AbortController(),
              d = Gt(c, u.signal),
              f = [];
            try {
              (e.pending.add(u),
                r(e),
                await Promise.resolve(
                  e.effect(
                    n,
                    Q({}, s, {
                      getOriginalState: l,
                      condition: (e, t) => d(e, t).then(Boolean),
                      take: d,
                      delay: Ht(u.signal),
                      pause: Z(u.signal),
                      extra: a,
                      signal: u.signal,
                      fork: Wt(u.signal, f),
                      unsubscribe: e.unsubscribe,
                      subscribe: () => {
                        t.set(e.id, e);
                      },
                      cancelActiveListeners: () => {
                        e.pending.forEach((e, t, n) => {
                          e !== u && (e.abort(It), n.delete(e));
                        });
                      },
                      cancel: () => {
                        (u.abort(It), e.pending.delete(u));
                      },
                      throwIfCancelled: () => {
                        X(u.signal);
                      },
                    }),
                  ),
                ));
            } catch (e) {
              e instanceof J || Zt(o, e, { raisedBy: `effect` });
            } finally {
              (await Promise.all(f), u.abort(Lt), i(e), e.pending.delete(u));
            }
          },
          d = Xt(t, n);
        return {
          middleware: (e) => (n) => (r) => {
            if (!p(r)) return n(r);
            if (Qt.match(r)) return c(r.payload);
            if ($t.match(r)) {
              d();
              return;
            }
            if (en.match(r)) return l(r.payload);
            let i = e.getState(),
              a = () => {
                if (i === Ut) throw Error(q(23));
                return i;
              },
              s;
            try {
              if (((s = n(r)), t.size > 0)) {
                let n = e.getState(),
                  s = Array.from(t.values());
                for (let t of s) {
                  let s = !1;
                  try {
                    s = t.predicate(r, n, i);
                  } catch (e) {
                    ((s = !1), Zt(o, e, { raisedBy: `predicate` }));
                  }
                  s && u(t, r, e, a);
                }
              }
            } finally {
              i = Ut;
            }
            return s;
          },
          startListening: c,
          stopListening: l,
          clearListeners: d,
        };
      }));
  }))();
}
export {
  kt as a,
  Je as c,
  u as d,
  _ as f,
  n as g,
  r as h,
  nn as i,
  Oe as l,
  i as m,
  rt as n,
  rn as o,
  a as p,
  K as r,
  xt as s,
  wt as t,
  Ye as u,
};
//# sourceMappingURL=redux-toolkit.modern-ba209a7ecb4a.js.map
