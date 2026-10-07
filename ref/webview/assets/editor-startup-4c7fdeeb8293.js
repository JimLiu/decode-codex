import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B7t as t,
  GJt as n,
  KJt as r,
  ajt as i,
  cjt as a,
  f7t as o,
  hz as s,
  lkt as c,
  mkt as l,
  mz as u,
  okt as d,
  rz as f,
} from "./app-shared-122c56612a72.js";
import {
  $9t as p,
  $en as m,
  A5t as h,
  D5t as g,
  G5t as _,
  Jen as v,
  Q9t as y,
  Qen as b,
  R5t as x,
  Ren as S,
  W5t as C,
  X9t as w,
  Yen as T,
  Z9t as E,
  _7t as D,
  een as O,
  m7t as k,
  p7t as A,
  v7t as j,
  zen as M,
} from "./app-initial-69cd8dbddec5.js";
function N(e, t, n) {
  return e == null && n != null
    ? t === `scratch` && n === `comment`
      ? `read`
      : n
    : e?.can_write === !1
      ? t === `content` && e.can_comment === !0
        ? `comment`
        : `read`
      : `write`;
}
var P;
function F() {
  return (F = e(() => {
    (o(),
      l(),
      b(),
      S(),
      f(),
      w(),
      y(),
      g(),
      r(),
      a(),
      j(),
      A(),
      (P = t(
        n,
        (e, { scope: t, externalSignal: n }) => {
          let r = typeof e == `string` ? e : e.pageId,
            a = typeof e == `string` ? `write` : e.intent,
            o,
            l = () => {},
            f = (e, n, l) => {
              let f = new AbortController(),
                h = T(t, e, n, l),
                g = AbortSignal.any([f.signal, h.signal]);
              E.bindAccount(r, e);
              let _ = E.get(r),
                y = _?.span.trace;
              _?.mark(`token_started`);
              let b = p.getTabRecords(r, e),
                x = O([...(_ == null ? [] : [_.debug]), ...b], `token_fetch`);
              g.addEventListener(`abort`, () => x?.(`cancelled`), { once: !0 });
              let S = {
                  navigationId: _?.attributes.navigationId,
                  tabLoadIds: b.map((e) => e.snapshot.id),
                },
                C = t.get(s) === `enabled`,
                w = {
                  debugToken: S,
                  cancel: () => {
                    (f.abort(), h.stop());
                  },
                  requestedAt: {
                    wallMs: Date.now(),
                    monotonicMs: performance.now(),
                  },
                  response: i
                    .safePost(`/pages/{page_id}/realtime-token`, {
                      parameters: {
                        path: { page_id: r },
                        query: { include_page_metadata: !0 },
                      },
                      requestBody: {
                        requested_scope: a,
                        allow_read_fallback: a === `write`,
                      },
                      onResponseHeaders: (e) => _?.observeBackend(m(e)),
                      additionalHeaders: {
                        ...D,
                        ...(y == null
                          ? {}
                          : {
                              traceparent: y.traceparent,
                              ...(y.tracestate == null
                                ? {}
                                : { tracestate: y.tracestate }),
                            }),
                      },
                      signal: g,
                    })
                    .then((i) => {
                      g.throwIfAborted();
                      let a = k.parse(i);
                      return (
                        _?.observeDocumentType(a.document_type),
                        C &&
                          t.get(s) === `enabled` &&
                          i.page_metadata?.page_id === r &&
                          n != null &&
                          l != null &&
                          t.set(
                            u,
                            {
                              accountId: e,
                              userId: n,
                              accountUserId: l,
                              pageId: r,
                            },
                            i.page_metadata.view_only === !0,
                          ),
                        (S.completedAtMs =
                          performance.timeOrigin + performance.now()),
                        a
                      );
                    })
                    .finally(h.stop),
                };
              return (
                w.response.then(
                  () => {
                    (x?.(g.aborted ? `cancelled` : `complete`),
                      g.aborted || _?.mark(`token_completed`));
                  },
                  () => {
                    (o?.bootstrap === w && !o.transferred && (o = void 0),
                      x?.(g.aborted ? `cancelled` : `failed`),
                      g.aborted || _?.mark(`token_failed`));
                  },
                ),
                {
                  bootstrap: w,
                  observed: !1,
                  prefetched: 0,
                  transferred: !1,
                  isCurrent: () =>
                    !g.aborted &&
                    t.get(v) === e &&
                    t.get(c) === n &&
                    (l === void 0 || t.get(d) === l),
                }
              );
            },
            g = (e) => {
              e.observed ||
                e.prefetched > 0 ||
                (e.transferred || e.bootstrap.cancel(),
                o === e && (o = void 0));
            };
          return {
            state$: n(
              () => null,
              ({ get: e, set: n }) => {
                let i = e(v),
                  a = e(c),
                  s = e(d);
                if ((n(null), i == null || s == null || M(r))) return;
                let u;
                if (o != null && !o.transferred && o.isCurrent()) u = o;
                else {
                  let e =
                    t.query.getData(_, r)?.metadata ??
                    t.get(C, r) ??
                    t.query.getData(x, r)?.metadata;
                  if (
                    e != null &&
                    (e.drive_space_id == null || t.get(h, r) != null)
                  )
                    return;
                  ((u = f(i, a, s)), (o = u));
                }
                let p = !0,
                  m = (e) => {
                    ((e.observed = !0),
                      n({}),
                      e.bootstrap.response.then(
                        (t) => {
                          p &&
                            u === e &&
                            e.isCurrent() &&
                            n({
                              documentType: t.document_type ?? void 0,
                              grantedScope: t.granted_scope ?? void 0,
                            });
                        },
                        (t) => {
                          p && u === e && e.isCurrent() && n({ error: t });
                        },
                      ));
                  };
                return (
                  (l = () => {
                    (u.transferred || u.bootstrap.cancel(),
                      (u.observed = !1),
                      g(u),
                      (u = f(i, a, s)),
                      (o = u),
                      m(u));
                  }),
                  m(u),
                  () => {
                    ((p = !1), (u.observed = !1), g(u), (l = () => {}));
                  }
                );
              },
            ),
            prefetch: (e) => {
              let n = t.get(v),
                i = t.get(c),
                a = t.get(d);
              if (n == null || a == null || M(r) || e?.aborted) return () => {};
              (o == null || !o.isCurrent()) && (o = f(n, i, a));
              let s = o;
              s.prefetched += 1;
              let l = !1,
                u = () => {
                  l ||
                    ((l = !0),
                    e?.removeEventListener(`abort`, p),
                    --s.prefetched,
                    g(s));
                },
                p = () => {
                  (!s.transferred && !s.observed && s.bootstrap.cancel(), u());
                };
              return (
                e?.addEventListener(`abort`, p, { once: !0 }),
                e?.aborted && p(),
                u
              );
            },
            takeBootstrap: ({ createIfMissing: e = !1 } = {}) => {
              if (o == null || o.transferred || !o.isCurrent()) {
                let n = t.get(v);
                if (!e || n == null || M(r)) return;
                o = f(n, t.get(c), t.get(d) ?? void 0);
              }
              return ((o.transferred = !0), o.bootstrap);
            },
            retry: () => l(),
          };
        },
        { autoDispose: !0 },
      )));
  }))();
}
export { F as n, P as r, N as t };
//# sourceMappingURL=editor-startup-4c7fdeeb8293.js.map
