import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  D$ as n,
  GJt as r,
  JB as i,
  KJt as a,
  NPt as o,
  O$ as s,
  O6t as c,
  P$ as l,
  XB as u,
  YB as ee,
  cdn as te,
  cfn as ne,
  eln as re,
  f7t as ie,
  fV as d,
  ikt as f,
  ldn as p,
  m7t as m,
  mkt as h,
  nbt as g,
  sfn as _,
  skt as ae,
  tbt as oe,
  vYt as se,
} from "./app-shared-122c56612a72.js";
import {
  BI as ce,
  Gan as v,
  HPn as y,
  Ian as b,
  KPn as x,
  QN as S,
  Wan as C,
  ZN as w,
  _in as T,
  aon as E,
  ban as D,
  bin as O,
  gan as k,
  gin as A,
  iFn as j,
  jan as M,
  lon as N,
  mon as le,
  pan as P,
  son as F,
  vin as I,
  yin as L,
  zan as R,
} from "./app-initial-69cd8dbddec5.js";
function z() {
  let e = (0, J.c)(2),
    t = (0, Y.useContext)(oe),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = t ? (0, X.jsx)(B, {}) : null), (e[0] = t), (e[1] = n)),
    n
  );
}
function B() {
  let e = (0, J.c)(8),
    t = m(r),
    n;
  e[0] === t ? (n = e[1]) : ((n = () => new Z(t)), (e[0] = t), (e[1] = n));
  let [i] = (0, Y.useState)(n),
    a = (0, Y.useSyncExternalStore)(
      i.subscribe,
      i.getSnapshot,
      i.getServerSnapshot,
    ),
    o;
  e[2] === a
    ? (o = e[3])
    : ((o = a == null ? null : G(a.pin)), (e[2] = a), (e[3] = o));
  let s = o,
    c;
  return (
    e[4] !== a || e[5] !== s || e[6] !== i
      ? ((c =
          a == null || s == null
            ? null
            : (0, X.jsx)(
                w,
                {
                  route: s,
                  children: (0, X.jsx)(V, { pin: a.pin, scheduler: i }),
                },
                a.key,
              )),
        (e[4] = a),
        (e[5] = s),
        (e[6] = i),
        (e[7] = c))
      : (c = e[7]),
    c
  );
}
function V(e) {
  let t = (0, J.c)(4),
    { pin: r, scheduler: i } = e,
    a = m(n),
    o;
  t[0] !== r || t[1] !== i || t[2] !== a
    ? ((o = () => new Q(a, r, i)),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o))
    : (o = t[3]);
  let [s] = (0, Y.useState)(o);
  return (0, Y.useSyncExternalStore)(
    s.subscribe,
    s.getSnapshot,
    s.getServerSnapshot,
  );
}
function H(e, t) {
  let n = e.get(u, t.id),
    r = e.get(I);
  return (
    n != null &&
    q(n) === q(t) &&
    e.get(T).includes(t.id) &&
    r?.accountId === t.accountId &&
    r.hostId === t.hostId &&
    r.threadId === t.threadId &&
    r.clientThreadId === t.clientThreadId
  );
}
function U(e, n) {
  return (e.get(L, n) != null || K(e.get(t), n)) && e.get(le);
}
function W(e, n) {
  return (
    K(e.get(t), n) &&
    ((e.get(x) && e.get(D.activeTab$)?.tabId === n.tabId) ||
      (e.get(y) && e.get(P.activeTab$)?.tabId === n.tabId))
  );
}
function G(e) {
  let t = s({ pathname: e.routePath, routeTemplate: c, search: e.routeSearch });
  return t.routeKind === `local-thread` &&
    t.conversationId === e.threadId &&
    (t.hostId == null || t.hostId === e.hostId)
    ? t
    : null;
}
function K(e, t) {
  return (
    e?.pathname === t.routePath &&
    new URLSearchParams(e.search).get(`hostId`) ===
      new URLSearchParams(t.routeSearch).get(`hostId`)
  );
}
function q(e) {
  return JSON.stringify([
    e.id,
    e.accountId,
    e.hostId,
    e.threadId,
    e.clientThreadId,
    e.tabId,
    e.tabKind,
    e.routePath,
    e.routeSearch,
  ]);
}
var J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((J = _()),
      ce(),
      ie(),
      se(),
      (Y = ne()),
      d(),
      O(),
      C(),
      k(),
      b(),
      j(),
      h(),
      o(),
      a(),
      l(),
      S(),
      E(),
      te(),
      g(),
      A(),
      i(),
      (X = re()),
      (Z = class {
        scope;
        accountId;
        completedKeys = new Set();
        reportedErrors = new Set();
        retryByKey = new Map();
        listeners = new Set();
        pending = null;
        stopWatch = null;
        cancelIdle = null;
        retryTimer = null;
        constructor(e) {
          this.scope = e;
        }
        getSnapshot = () => this.pending;
        getServerSnapshot = () => null;
        subscribe = (e) => (
          this.listeners.add(e),
          this.listeners.size === 1 &&
            (this.stopWatch = this.scope.watch((e) => this.schedule(e))),
          () => {
            (this.listeners.delete(e),
              this.listeners.size === 0 &&
                (this.stopWatch?.(),
                (this.stopWatch = null),
                this.cancelScheduled(),
                (this.pending = null)));
          }
        );
        finish(e, t) {
          if (this.pending?.key === e) {
            if (((this.pending = null), t === `deferred`)) {
              let t = (this.retryByKey.get(e)?.attempts ?? 0) + 1;
              this.retryByKey.set(e, {
                attempts: t,
                at: Date.now() + Math.min(6e4, 1e3 * 5 ** (t - 1)),
              });
            } else (this.completedKeys.add(e), this.retryByKey.delete(e));
            this.emit();
          }
        }
        continue() {
          this.schedule();
        }
        reportError(e, t, n) {
          this.reportedErrors.has(e) ||
            (this.reportedErrors.add(e),
            p.error(`Failed to preload pinned content tab`, {
              safe: { kind: t },
              sensitive: { error: n },
            }));
        }
        schedule(e = this.scope) {
          if (
            (this.cancelScheduled(),
            this.listeners.size === 0 ||
              (this.accountId === void 0 && !e.get(ae)))
          )
            return;
          let t = e.get(ee),
            n = new Set(e.get(T)),
            r = e.get(f);
          if (this.accountId !== r) {
            ((this.accountId = r),
              this.pending != null && this.completedKeys.add(this.pending.key));
            for (let e of this.retryByKey.keys()) this.completedKeys.add(e);
            (this.retryByKey.clear(), (this.pending = null), this.emit());
          }
          let i = new Set(t.map(q));
          for (let e of this.completedKeys)
            i.has(e) || this.completedKeys.delete(e);
          for (let e of this.retryByKey.keys())
            i.has(e) || this.retryByKey.delete(e);
          let a = t.filter((e) => n.has(e.id) && G(e) != null);
          if (
            this.pending != null &&
            !a.some((e) => q(e) === this.pending?.key)
          ) {
            ((this.pending = null), this.emit());
            return;
          }
          if (this.pending != null) return;
          let o = Date.now(),
            s = a.find(
              (e) =>
                !this.completedKeys.has(q(e)) &&
                (this.retryByKey.get(q(e))?.at ?? 0) <= o,
            );
          if (s != null) {
            let e = () => {
                this.cancelIdle = null;
                let e = this.scope.get(u, s.id);
                this.listeners.size !== 0 &&
                this.scope.get(f) === r &&
                e != null &&
                q(e) === q(s) &&
                this.scope.get(T).includes(s.id) &&
                G(s) != null
                  ? ((this.pending = { key: q(s), pin: s }), this.emit())
                  : this.schedule();
              },
              t = window.requestIdleCallback?.(e, { timeout: 2e3 });
            if (t == null) {
              let t = globalThis.setTimeout(e, 0);
              this.cancelIdle = () => globalThis.clearTimeout(t);
            } else this.cancelIdle = () => window.cancelIdleCallback?.(t);
            return;
          }
          let c = a.flatMap((e) => {
            let t = q(e),
              n = this.retryByKey.get(t);
            return !this.completedKeys.has(t) && n != null ? [n.at] : [];
          });
          c.length > 0 &&
            (this.retryTimer = globalThis.setTimeout(
              () => this.schedule(),
              Math.max(0, Math.min(...c) - o),
            ));
        }
        cancelScheduled() {
          (this.cancelIdle?.(),
            (this.cancelIdle = null),
            this.retryTimer != null &&
              (globalThis.clearTimeout(this.retryTimer),
              (this.retryTimer = null)));
        }
        emit() {
          for (let e of this.listeners) e();
        }
      }),
      (Q = class {
        scope;
        pin;
        scheduler;
        accountId;
        listeners = new Set();
        content = null;
        stopWatch = null;
        abort = null;
        timeout = null;
        constructor(e, t, n) {
          ((this.scope = e),
            (this.pin = t),
            (this.scheduler = n),
            (this.accountId = e.get(f)));
        }
        getSnapshot = () => this.content;
        getServerSnapshot = () => null;
        subscribe = (e) => {
          if ((this.listeners.add(e), this.listeners.size === 1)) {
            let t = new AbortController();
            if (((this.abort = t), !this.isCurrent()))
              return (
                t.abort(),
                this.scheduler.finish(q(this.pin), `deferred`),
                () => {
                  (this.listeners.delete(e), this.scheduler.continue());
                }
              );
            ((this.stopWatch = this.scope.watch((e) => {
              e.get(f) !== this.accountId || !H(e, this.pin) || U(e, this.pin)
                ? (t.abort(), this.scheduler.finish(q(this.pin), `deferred`))
                : v(e, this.pin.tabId)
                  ? (t.abort(),
                    this.scheduler.finish(q(this.pin), `ineligible`))
                  : W(e, this.pin) &&
                    (t.abort(), this.scheduler.finish(q(this.pin), `prepared`));
            })),
              t.signal.aborted && (this.stopWatch(), (this.stopWatch = null)),
              t.signal.aborted ||
                ((this.timeout = globalThis.setTimeout(() => {
                  (t.abort(), this.scheduler.finish(q(this.pin), `deferred`));
                }, 2e4)),
                this.prepare(t)
                  .catch(
                    (e) => (
                      !t.signal.aborted &&
                        this.isCurrent() &&
                        this.scheduler.reportError(
                          q(this.pin),
                          this.pin.tabKind,
                          e,
                        ),
                      `deferred`
                    ),
                  )
                  .then((e) => {
                    !t.signal.aborted &&
                      this.isCurrent() &&
                      this.scheduler.finish(q(this.pin), e);
                  })));
          }
          return () => {
            (this.listeners.delete(e),
              this.listeners.size === 0 &&
                (this.timeout != null &&
                  (globalThis.clearTimeout(this.timeout),
                  (this.timeout = null)),
                this.abort?.abort(),
                (this.abort = null),
                this.stopWatch?.(),
                (this.stopWatch = null),
                this.scheduler.continue()));
          };
        };
        render(e) {
          this.content = e;
          for (let e of this.listeners) e();
        }
        isCurrent() {
          return (
            this.scope.get(f) === this.accountId && H(this.scope, this.pin)
          );
        }
        async prepare(e) {
          let { scope: n, pin: r } = this,
            i = () => e.signal.aborted || !this.isCurrent() || v(n, r.tabId);
          if (i() || n.value.routeKind !== `local-thread`) return `deferred`;
          let a = n.value.conversationId;
          if (U(n, r)) return `deferred`;
          let o = F(n.get(N, a)),
            s = o?.routes.find(
              (e) => e.tabId === r.tabId && e.kind === r.tabKind,
            ),
            c = null;
          if (
            (o?.topology.right.tabIds.includes(r.tabId)
              ? (c = `right`)
              : o?.topology.bottom.tabIds.includes(r.tabId) && (c = `bottom`),
            o == null || s == null || c == null)
          )
            return `deferred`;
          if (v(n, r.tabId) || !R(n, s)) return `ineligible`;
          let l = M(s.kind);
          return l == null
            ? `deferred`
            : l.durableRoute?.preload == null ||
                l.durableRoute.version !== s.payloadVersion
              ? `ineligible`
              : l.isAvailable(n) === !0
                ? l.durableRoute.preload({
                    scope: n,
                    descriptor: s,
                    target: c,
                    revealAndFocus: !1,
                    insertPosition: void 0,
                    reason: `pinned-tab-preload`,
                    isDisconnected: i,
                    signal: e.signal,
                    render: (e) => {
                      i() || this.render(e);
                    },
                    shouldDisposeOnUnmount: () => !H(n, r) && !K(n.get(t), r),
                  })
                : `deferred`;
        }
      }));
  }))();
}
$();
export { z as PinnedContentTabPreloadBridge };
//# sourceMappingURL=preload-bridge-31b15a421600.js.map
