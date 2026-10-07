const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./registry-6e36af5fb14e.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  Bvt as r,
  Ez as i,
  GJt as a,
  Gvt as o,
  Hdn as s,
  KJt as c,
  Ldn as l,
  Lun as u,
  M_t as d,
  P_t as f,
  Qun as p,
  Rdn as m,
  S0t as h,
  SP as g,
  YAt as _,
  _dn as v,
  ajt as y,
  cdn as b,
  cfn as x,
  cjt as ee,
  f7t as te,
  jjt as ne,
  kjt as S,
  lA as re,
  ldn as C,
  lkt as w,
  m7t as ie,
  mkt as T,
  okt as ae,
  pz as oe,
  qAt as se,
  rz as ce,
  sA as le,
  sfn as ue,
  uV as E,
  udn as de,
  vYt as fe,
  wz as pe,
  xP as me,
} from "./app-shared-122c56612a72.js";
import {
  Aen as D,
  D5t as O,
  Den as k,
  EH as he,
  Een as ge,
  G9t as A,
  Hen as _e,
  Jen as ve,
  K9t as j,
  L5t as M,
  Len as ye,
  Men as be,
  Q5t as N,
  S7t as xe,
  Sen as Se,
  TH as Ce,
  Uen as we,
  W9t as Te,
  XV as Ee,
  Y9t as P,
  ZV as F,
  jen as De,
  s7t as I,
  w7t as Oe,
  wH as L,
  x5t as ke,
  xen as Ae,
} from "./app-initial-69cd8dbddec5.js";
import { r as je } from "./query-92ef5007aed3.js";
function Me(e) {
  let t = e.getQueryCache(),
    n = { predicate: (e) => e.meta?.pageFilePreview === !0 },
    r = null,
    i = (n) => {
      if (n.getObserversCount() !== 0) return;
      let i = e.getQueryData(n.queryKey);
      if (
        i?.status !== `ready` ||
        !i.isComplete ||
        i.bytes.buffer.byteLength > 16777216 ||
        n.state.isInvalidated ||
        n.state.status === `error`
      ) {
        n.state.fetchStatus === `idle` && t.remove(n);
        return;
      }
      if (r != null && r !== n.queryHash) {
        let e = t.get(r);
        e?.getObserversCount() === 0 && t.remove(e);
      }
      r = n.queryHash;
    },
    a = t.subscribe((e) => {
      if (e.type === `removed`) {
        r === e.query.queryHash && t.get(r) == null && (r = null);
        return;
      }
      let n = t.get(e.query.queryHash);
      if (n === e.query && n.meta?.pageFilePreview === !0) {
        if (e.type === `observerAdded`) {
          if (r != null && r !== n.queryHash) {
            let e = t.get(r);
            e?.getObserversCount() === 0 && t.remove(e);
          }
          r = null;
        } else
          (e.type === `observerRemoved` ||
            (e.type === `updated` &&
              (e.action.type === `success` ||
                e.action.type === `error` ||
                e.action.type === `invalidate`))) &&
            i(n);
      }
    });
  for (let e of t.findAll(n)) i(e);
  return () => {
    (a(), e.cancelQueries(n), e.setQueriesData(n, null), e.removeQueries(n));
  };
}
function R() {
  return (R = e(() => {
    je();
  }))();
}
function Ne(e) {
  let t = e.getQueryCache(),
    n = { predicate: (e) => e.meta?.pageHoverPreviewImage === !0 },
    r = new Map(),
    i = (n) => {
      if ((r.delete(n.queryHash), n.getObserversCount() !== 0)) return;
      let i = e.getQueryData(n.queryKey);
      if (i == null || n.state.isInvalidated || n.state.status === `error`) {
        n.state.fetchStatus === `idle` && t.remove(n);
        return;
      }
      r.set(n.queryHash, i.blob.size);
      let a = 0;
      for (let e of r.values()) a += e;
      for (let [e, n] of r) {
        if (r.size <= z && a <= B) break;
        (r.delete(e), (a -= n));
        let i = t.get(e);
        i != null && t.remove(i);
      }
    },
    a = (t) => {
      (e.cancelQueries(t), e.setQueriesData(t, null), e.removeQueries(t));
    },
    o = t.subscribe((e) => {
      if (e.type === `removed`) {
        t.get(e.query.queryHash) ?? r.delete(e.query.queryHash);
        return;
      }
      let o = t.get(e.query.queryHash);
      o != null &&
        o === e.query &&
        (o.meta?.pageHoverPreviewImage === !0
          ? e.type === `observerAdded`
            ? r.delete(o.queryHash)
            : (e.type === `observerRemoved` ||
                (e.type === `updated` &&
                  (e.action.type === `success` ||
                    e.action.type === `error` ||
                    e.action.type === `invalidate`))) &&
              i(o)
          : o.meta?.pageHoverPreview === !0 &&
            e.type === `updated` &&
            e.action.type === `success` &&
            o.state.data == null &&
            a({ ...n, queryKey: o.queryKey.slice(0, -2) }));
    });
  for (let e of t.findAll(n)) i(e);
  return () => {
    (o(), a(n), r.clear());
  };
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = 32), (B = 33554432));
  }))();
}
var H;
function U() {
  return (U = e(() => {
    (b(),
      (H = class {
        metrics;
        constructor(e) {
          this.metrics = e;
        }
        recordMessageReceived(e, t, n, r) {
          let i = Date.now(),
            a = { object_type: t, update_type: e };
          return (
            this.metrics.count(`codex_pages`, `update_message_received`, a),
            r != null &&
              this.metrics.hist(
                `codex_pages`,
                `update_delivery_latency_ms`,
                a,
                Math.max(0, i - r),
              ),
            C.info(`pages_update_message_received`, {
              safe: {
                deliveryLatencyMs: r == null ? null : Math.max(0, i - r),
                objectType: t,
                updateId: n ?? null,
                updateType: e,
              },
            }),
            { publishedAtMs: r, receivedAtMs: i, updateId: n }
          );
        }
        recordInvalidMessage() {
          (this.metrics.count(`codex_pages`, `update_message_rejected`, {
            reason: `invalid_schema`,
          }),
            C.warning(`pages_update_message_rejected`, {
              safe: { reason: `invalid_schema` },
            }));
        }
        recordReconcile(e) {
          (this.metrics.count(`codex_pages`, `update_reconcile_started`, {
            reason: e,
          }),
            C.info(`pages_update_reconcile_started`, { safe: { reason: e } }));
        }
        recordCoalesced() {
          this.metrics.count(`codex_pages`, `update_message_coalesced`, {});
        }
        recordPendingOverflow() {
          (this.metrics.count(`codex_pages`, `update_pending_overflow`, {}),
            C.warning(`pages_update_pending_overflow`, {
              safe: { action: `refresh_all` },
            }));
        }
        recordBatchResult(e, t, n) {
          let r = { outcome: t, scope: e };
          (this.metrics.count(`codex_pages`, `update_refresh_batch_result`, r),
            this.metrics.hist(
              `codex_pages`,
              `update_refresh_batch_latency_ms`,
              r,
              Math.max(0, performance.now() - n),
            ),
            t === `failure` &&
              C.warning(`pages_update_refresh_batch_failed`, {
                safe: { scope: e },
              }));
        }
        recordPageRevalidationStarted(e) {
          let t = e == null ? `reconcile` : `message`;
          this.metrics.count(`codex_pages`, `update_revalidation_started`, {
            source: t,
          });
          let n = e == null ? null : Math.max(0, Date.now() - e.receivedAtMs);
          (n != null &&
            this.metrics.hist(
              `codex_pages`,
              `update_received_to_revalidation_ms`,
              { source: t },
              n,
            ),
            C.info(`pages_update_revalidation_started`, {
              safe: {
                receivedToRevalidationMs: n,
                source: t,
                updateId: e?.updateId ?? null,
              },
            }));
        }
        recordPageRevalidation(e, t, n, r) {
          let i = Date.now(),
            a = n == null ? `reconcile` : `message`,
            o = { outcome: e, source: a },
            s = Math.max(0, performance.now() - t);
          (this.metrics.count(`codex_pages`, `update_revalidation_result`, o),
            this.metrics.hist(
              `codex_pages`,
              `update_revalidation_latency_ms`,
              o,
              s,
            ),
            n != null &&
              (this.metrics.hist(
                `codex_pages`,
                `update_received_to_cache_ms`,
                o,
                Math.max(0, i - n.receivedAtMs),
              ),
              n.publishedAtMs != null &&
                this.metrics.hist(
                  `codex_pages`,
                  `update_published_to_cache_ms`,
                  o,
                  Math.max(0, i - n.publishedAtMs),
                )));
          let c = {
            outcome: e,
            publishedToCacheMs:
              n?.publishedAtMs == null
                ? null
                : Math.max(0, i - n.publishedAtMs),
            receivedToCacheMs:
              n == null ? null : Math.max(0, i - n.receivedAtMs),
            revalidationLatencyMs: s,
            source: a,
            updateId: n?.updateId ?? null,
            ...(r == null
              ? {}
              : {
                  cacheCatalogsUpdated: r.catalogs,
                  cacheChildListsUpdated: r.childLists,
                  cacheCollectionsUpdated: r.collections,
                  cacheDetailsUpdated: r.details,
                  metadataAdvanced: r.metadataAdvanced,
                  pinned: r.pinned,
                }),
          };
          e === `fetch_failed`
            ? C.warning(`pages_update_revalidation_completed`, { safe: c })
            : C.info(`pages_update_revalidation_completed`, { safe: c });
        }
      }));
  }))();
}
function Pe(e, t) {
  return (
    e.title !== t.title ||
    e.updated_at !== t.updated_at ||
    e.current_sequence !== t.current_sequence ||
    e.projection_through_sequence !== t.projection_through_sequence ||
    e.deleted_at !== t.deleted_at ||
    e.position !== t.position
  );
}
var W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    ((W = t(u(), 1)),
      fe(),
      de(),
      le(),
      T(),
      f(),
      o(),
      De(),
      Ee(),
      pe(),
      Ae(),
      _e(),
      ge(),
      Ce(),
      Te(),
      se(),
      O(),
      me(),
      ee(),
      ne(),
      U(),
      n(),
      (G = {
        AccessGranted: `pages-access-granted`,
        AccessRevoked: `pages-access-revoked`,
        Deleted: `pages-deleted`,
        Updated: `pages-updated`,
      }),
      (K = { Page: `Page`, Space: `Space` }),
      (q = m({
        type: v(G),
        payload: m({
          object_id: s().min(1),
          object_type: v(K),
          published_at_ms: l().int().positive().optional(),
          update_id: s().min(1).optional(),
        }),
      })),
      (J = 1e3),
      (Y = 256),
      (X = 4),
      (Z = class {
        scope;
        accountId;
        pageIds = new Set();
        pageObservations = new Map();
        pagesToRevalidate = new Set();
        removedSpaceIds = new Set();
        abortController = new AbortController();
        cleanup;
        refreshAll = !1;
        timer = null;
        refreshing = !1;
        fullInvalidationsInFlight = 0;
        disposed = !1;
        metrics;
        userId;
        constructor(e, t) {
          ((this.scope = e),
            (this.accountId = t),
            (this.userId = e.get(w)),
            (this.metrics = new H(re(e))));
          let n = d(
              `pages`,
              () =>
                r
                  .safeGet(`/celsius/ws/user`, {
                    additionalHeaders: { [h]: t },
                  })
                  .then((e) => e.websocket_url),
              t,
            ),
            i = (e) => {
              (this.metrics.recordReconcile(e),
                (this.refreshAll = !0),
                this.schedule());
            };
          ((this.cleanup = [
            n.onMessage((e) => this.handleMessage(e)),
            n.onSubscribed(() => i(`subscribed`)),
            n.onPotentialMissedMessages(() => i(`potential_missed_messages`)),
            () => n.unsubscribe(),
          ]),
            n.subscribe());
        }
        dispose() {
          ((this.disposed = !0),
            this.abortController.abort(),
            this.timer != null && clearTimeout(this.timer));
          for (let e of this.cleanup) e();
        }
        handleMessage(e) {
          let t = q.safeParse(e);
          if (this.disposed) return;
          if (!t.success) {
            this.metrics.recordInvalidMessage();
            return;
          }
          let { type: n, payload: r } = t.data,
            i = this.metrics.recordMessageReceived(
              n,
              r.object_type,
              r.update_id,
              r.published_at_ms,
            );
          ((this.refreshAll =
            this.refreshAll || r.object_type === K.Space || n !== G.Updated),
            r.object_type === K.Space &&
              (n === G.AccessRevoked || n === G.Deleted) &&
              (this.removedSpaceIds.add(r.object_id),
              this.queuePinnedDescendants(r.object_id)),
            r.object_type === K.Page &&
              (this.pageIds.has(r.object_id) || this.pageIds.size < Y
                ? (this.pageObservations.has(r.object_id) &&
                    this.metrics.recordCoalesced(),
                  this.pageIds.add(r.object_id),
                  this.pagesToRevalidate.add(r.object_id),
                  this.pageObservations.set(r.object_id, i))
                : (this.metrics.recordPendingOverflow(),
                  (this.refreshAll = !0),
                  (n === G.AccessRevoked || n === G.Deleted) &&
                    (this.pagesToRevalidate.add(r.object_id),
                    this.pageObservations.set(r.object_id, i)))),
            this.schedule());
        }
        queuePinnedDescendants(e) {
          let t = this.scope.get(A)?.[this.accountId]?.[E(this.accountId, e)],
            n =
              this.scope.query.getData(F, e) ??
              this.scope.query.getData(I)?.items.find((t) => t.id === e) ??
              (t != null && `space_id` in t ? t : void 0);
          if (n == null) return;
          let r = L(this.scope);
          for (let t of this.scope.get(P)) {
            let i = new Set(),
              a = t;
            for (; a != null && !i.has(a); ) {
              i.add(a);
              let o = r.get(a);
              if (a === n.root_page_id || o?.drive_space_id === e) {
                this.pagesToRevalidate.add(t);
                break;
              }
              a =
                o?.parent != null && `page_id` in o.parent
                  ? o.parent.page_id
                  : void 0;
            }
          }
        }
        schedule() {
          this.disposed ||
            this.refreshing ||
            this.timer != null ||
            (this.timer = setTimeout(() => {
              ((this.timer = null), this.refresh());
            }, J));
        }
        async refresh() {
          this.refreshing = !0;
          let e = new Set(this.pageIds),
            t = new Map(this.pageObservations),
            n = [...this.pagesToRevalidate],
            r = [...this.removedSpaceIds],
            i = this.refreshAll,
            a = new Set(),
            o = new Map(),
            s = L(this.scope),
            c = new Map(n.map((e) => [e, s.get(e)]));
          (this.pageIds.clear(),
            this.pageObservations.clear(),
            this.pagesToRevalidate.clear(),
            this.removedSpaceIds.clear(),
            (this.refreshAll = !1));
          let l = performance.now();
          try {
            let s = await Promise.allSettled([
              this.revalidatePages(n, c, t, a, i ? void 0 : o),
              g(r, 4, (e) => this.revalidateSpace(e)),
            ]);
            if (this.disposed) return;
            let u = s[0].status === `fulfilled` && s[0].value,
              d =
                !i && this.fullInvalidationsInFlight > 0 && a.size === 0
                  ? Promise.resolve()
                  : this.scope.queryClient.invalidateQueries(
                      {
                        predicate: (t) => {
                          let { queryKey: n } = t;
                          if (
                            (u &&
                              t.meta?.pageMetadataOnly === !0 &&
                              o.get(t) === t.state) ||
                            (!u &&
                              n[0] === `space` &&
                              n[2] === this.accountId &&
                              (n[1] === `pages` || n[1] === `page-explorer`
                                ? n[3] === this.userId
                                : (n[1] === `collection` ||
                                    n[1] === `page-children`) &&
                                  n[4] === this.userId))
                          )
                            return !1;
                          if (a.has(t)) return !0;
                          if (n[0] === `space` && n[1] === `library-shares`)
                            return (
                              i &&
                              n[2] === this.userId &&
                              n[3] === this.accountId
                            );
                          let r =
                              n[1] === `detail-v2` ||
                              (n[1] === `page` && n[2] === `visualization`)
                                ? 3
                                : 2,
                            s = n[r + 1];
                          return (
                            n[0] === `space` &&
                            n[r] === this.accountId &&
                            (i || (typeof s == `string` && e.has(s)))
                          );
                        },
                      },
                      { cancelRefetch: !1 },
                    );
            (i && (this.fullInvalidationsInFlight += 1),
              d
                .then(
                  () => {
                    this.metrics.recordBatchResult(
                      i ? `full` : `targeted`,
                      s.some((e) => e.status === `rejected`)
                        ? `failure`
                        : `success`,
                      l,
                    );
                  },
                  () =>
                    this.metrics.recordBatchResult(
                      i ? `full` : `targeted`,
                      `failure`,
                      l,
                    ),
                )
                .finally(() => {
                  i && --this.fullInvalidationsInFlight;
                }));
          } finally {
            ((this.refreshing = !1),
              (this.refreshAll ||
                this.pageIds.size > 0 ||
                this.pagesToRevalidate.size > 0 ||
                this.removedSpaceIds.size > 0) &&
                this.schedule());
          }
        }
        async revalidatePages(e, t, n, r, i) {
          let a = 0,
            o = !0,
            s = async () => {
              let c = e[a];
              if (((a += 1), c == null)) return;
              let l = await this.readPage(c, t.get(c), n.get(c));
              return (
                l.result.type !== `available` &&
                  l.result.type !== `fetch_failed` &&
                  l.result.type !== `disposed` &&
                  (o = !1),
                await this.commitPage(l, r, i),
                s()
              );
            };
          return (
            await Promise.all(Array.from({ length: Math.min(X, e.length) }, s)),
            o
          );
        }
        async readPage(e, t, n) {
          let r = performance.now();
          if (this.disposed)
            return {
              cachedMetadata: t,
              observation: n,
              pageId: e,
              result: { type: `disposed` },
              startedAtMs: r,
            };
          this.metrics.recordPageRevalidationStarted(n);
          try {
            let { metadata: i } = await y.safeGet(`/pages/{page_id}`, {
              parameters: {
                path: { page_id: e },
                query: {
                  include_content: !1,
                  include_document_bootstrap: !1,
                  include_block_attributions: !1,
                  include_checkpoint: !1,
                },
              },
              signal: this.abortController.signal,
            });
            return this.disposed
              ? {
                  cachedMetadata: t,
                  observation: n,
                  pageId: e,
                  result: { type: `disposed` },
                  startedAtMs: r,
                }
              : i.deleted_at != null || !i.access.can_read
                ? {
                    cachedMetadata: t,
                    observation: n,
                    pageId: e,
                    result: {
                      type:
                        i.deleted_at == null
                          ? `page_read_forbidden`
                          : `page_deleted`,
                    },
                    startedAtMs: r,
                  }
                : {
                    cachedMetadata: t,
                    observation: n,
                    pageId: e,
                    result: { metadata: i, type: `available` },
                    startedAtMs: r,
                  };
          } catch (i) {
            if (this.disposed)
              return {
                cachedMetadata: t,
                observation: n,
                pageId: e,
                result: { type: `disposed` },
                startedAtMs: r,
              };
            if (!(i instanceof S) || ![403, 404, 410].includes(i.status))
              return {
                cachedMetadata: t,
                observation: n,
                pageId: e,
                result: { type: `fetch_failed` },
                startedAtMs: r,
              };
            let a = `page_read_forbidden`;
            return (
              i.status === 410
                ? (a = `page_deleted`)
                : i.status === 404 && (a = `page_not_found`),
              {
                cachedMetadata: t,
                observation: n,
                pageId: e,
                result: { type: a },
                startedAtMs: r,
              }
            );
          }
        }
        async commitPage(e, t, n) {
          let {
            cachedMetadata: r,
            observation: a,
            pageId: o,
            result: s,
            startedAtMs: c,
          } = e;
          if (this.disposed || s.type === `disposed`) {
            this.metrics.recordPageRevalidation(`disposed`, c, a);
            return;
          }
          if (s.type !== `available`) {
            (s.type !== `fetch_failed` &&
              (ke(this.scope, [o], this.accountId, { unavailablePageIds: [o] }),
              _(this.scope, this.accountId, o, s.type)),
              this.metrics.recordPageRevalidation(s.type, c, a));
            return;
          }
          let { metadata: l } = s,
            u =
              n == null
                ? []
                : this.scope.queryClient.getQueryCache().findAll({
                    queryKey: [`space`, `page`, this.accountId, o],
                    predicate: (e) => e.meta?.pageMetadataOnly === !0,
                  }),
            d =
              l.site_project_id == null &&
              i(l) === `page` &&
              u.some((e) => e.queryKey.length === 4 && e.isActive())
                ? await p(
                    () => import(`./registry-6e36af5fb14e.js`),
                    __vite__mapDeps([0, 1, 2, 3, 4, 5]),
                    import.meta.url,
                  )
                : void 0;
          if (this.disposed) return;
          let f = L(this.scope).get(o),
            m = f != null && !Se(l, f) ? f : l;
          if (this.hasNewerDriveSpaceName(m)) {
            (a != null && this.pagesToRevalidate.add(o),
              this.metrics.recordPageRevalidation(`cache_unchanged`, c, a));
            return;
          }
          let h = new Map(u.map((e) => [e, e.state.dataUpdateCount])),
            g = this.scope.queryClient.getQueryCache().findAll({
              queryKey: [`space`],
              fetchStatus: `fetching`,
              predicate: ({ queryKey: e }) =>
                e[2] === this.accountId &&
                (e[1] === `pages` || e[1] === `page-explorer`
                  ? e[3] === this.userId
                  : (e[1] === `collection` || e[1] === `page-children`) &&
                    e[4] === this.userId),
            });
          this.scope.queryClient
            .cancelQueries({
              queryKey: [`space`, `page`, this.accountId, o],
              fetchStatus: `fetching`,
              predicate: ({ queryKey: e }) =>
                e.length === 4 || (e[4] === `ancestry` && e[5] === this.userId),
            })
            .catch(() => {});
          let v = he(
            this.scope,
            this.accountId,
            (e) => {
              if (e.page_id !== o) return e;
              let t = { ...ye(m), has_children: e.has_children },
                n = we([t], [m], [e])[0] ?? t;
              return (0, W.default)(n, e) ? e : n;
            },
            m,
          );
          if (m === l) {
            for (let [e, t] of h)
              e.state.dataUpdateCount > t && n?.set(e, e.state);
            d?.applyPageRealtimeMetadata(this.scope, l);
          }
          for (let e of g) e.state.fetchStatus === `idle` && t.add(e);
          await this.updateDriveSpaceName(m, t);
          let y = this.scope.get(P).includes(o);
          y &&
            (j(this.scope, this.accountId, [
              { ...m, site_project_id: m.site_project_id ?? null },
            ]),
            await this.probePinnedPageChildren(o));
          let b = r == null ? null : Pe(r, m),
            x = `cache_updated`;
          (v.catalogs + v.childLists + v.collections + v.details === 0 &&
          !y &&
          b !== !0
            ? (x = `cache_miss`)
            : b === !1 && (x = `cache_unchanged`),
            this.metrics.recordPageRevalidation(x, c, a, {
              ...v,
              metadataAdvanced: b,
              pinned: y,
            }),
            b === !1 && a != null && this.pagesToRevalidate.add(o));
        }
        hasNewerDriveSpaceName(e) {
          let t = this.scope.query
              .getData(I)
              ?.items.find(
                (t) =>
                  t.backing_type === `drive` && t.root_page_id === e.page_id,
              ),
            n = t?.id ?? e.drive_space_id;
          if (n == null || e.title == null) return !1;
          let r = this.scope.get(w);
          return [
            t,
            this.scope.query.getData(N, n),
            this.scope.query.getData(F, n),
            this.scope.query.getData(M, n)?.space,
            ...D(this.scope, this.accountId, r)
              .filter((e) => e.spaceId === n)
              .map((e) => e.space),
          ].some(
            (t) =>
              t?.backing_type === `drive` &&
              t.root_page_id === e.page_id &&
              t.name !== e.title &&
              Date.parse(t.updated_at) > Date.parse(e.updated_at),
          );
        }
        async updateDriveSpaceName(e, t) {
          let n = this.scope.query
              .getData(I)
              ?.items.find(
                (t) =>
                  t.backing_type === `drive` && t.root_page_id === e.page_id,
              ),
            r = n?.id ?? e.drive_space_id;
          if (r == null) return;
          let i = this.scope.get(w),
            a = this.scope.query.getData(N, r),
            o = this.scope.query.getData(F, r),
            s = this.scope.query.getData(M, r),
            c = {
              accountId: this.accountId,
              userId: i,
              branchId: r,
              kind: `space`,
            },
            l = this.scope.get(k, c),
            u = D(this.scope, this.accountId, i).filter((e) => e.spaceId === r),
            d = this.scope.get(A)?.[this.accountId]?.[E(this.accountId, r)],
            f =
              n ??
              a ??
              o ??
              s?.space ??
              l?.space ??
              u.find((e) => e.space != null)?.space ??
              (d != null && `space_id` in d ? d : void 0),
            p =
              f === d &&
              d != null &&
              `space_id` in d &&
              d.backing_type == null &&
              e.drive_space_id === r;
          if (
            f == null ||
            (f.backing_type !== `drive` && !p) ||
            f.root_page_id !== e.page_id
          )
            return;
          let m = e.title;
          if (
            m == null ||
            ![
              n,
              a,
              o,
              s?.space,
              l?.space,
              ...u.map((e) => e.space),
              d != null && `space_id` in d ? d : void 0,
            ].some((e) => e != null && e.name !== m)
          )
            return;
          let h = this.scope.queryClient.getQueryCache().find({
              exact: !0,
              queryKey: this.scope.query.getOptions(I).queryKey,
            }),
            g = h?.state.fetchStatus === `fetching`,
            _ = this.scope.queryClient.getQueryCache().find({
              exact: !0,
              queryKey: this.scope.query.getOptions(M, r).queryKey,
            }),
            v = _?.state.fetchStatus === `fetching`;
          (g &&
            (await this.scope.query.cancel(I).catch(() => {}),
            h.state.fetchStatus === `idle` && t.add(h)),
            v &&
              (await this.scope.query.cancel(M, r).catch(() => {}),
              _.state.fetchStatus === `idle` && t.add(_)),
            !this.disposed &&
              (n != null &&
                n.name !== m &&
                this.scope.query.setData(I, (t) =>
                  t == null
                    ? t
                    : {
                        ...t,
                        items: t.items.map((t) =>
                          t.id === r &&
                          t.backing_type === `drive` &&
                          t.root_page_id === e.page_id &&
                          Date.parse(t.updated_at) <= Date.parse(e.updated_at)
                            ? { ...t, name: m }
                            : t,
                        ),
                      },
                ),
              a?.backing_type === `drive` &&
                a.root_page_id === e.page_id &&
                a.name !== m &&
                (this.scope.query.cancel(N, r).catch(() => {}),
                this.scope.query.setData(N, r, (t) =>
                  t?.backing_type !== `drive` ||
                  t.root_page_id !== e.page_id ||
                  Date.parse(t.updated_at) > Date.parse(e.updated_at)
                    ? t
                    : { ...t, name: m },
                )),
              o?.backing_type === `drive` &&
                o.root_page_id === e.page_id &&
                o.name !== m &&
                this.scope.query.invalidate(F, r).catch(() => {}),
              s?.space.backing_type === `drive` &&
                s.space.root_page_id === e.page_id &&
                s.space.name !== m &&
                this.scope.query.setData(M, r, (t) =>
                  t?.space.backing_type !== `drive` ||
                  t.space.root_page_id !== e.page_id ||
                  Date.parse(t.space.updated_at) > Date.parse(e.updated_at)
                    ? t
                    : { ...t, space: { ...t.space, name: m } },
                ),
              l?.space?.backing_type === `drive` &&
                l.space.root_page_id === e.page_id &&
                l.space.name !== m &&
                this.scope.set(k, c, (t) =>
                  t?.space?.backing_type !== `drive` ||
                  t.space.root_page_id !== e.page_id
                    ? t
                    : { ...t, space: { ...t.space, name: m } },
                ),
              u.some((e) => e.space != null && e.space.name !== m) &&
                be(this.scope, this.accountId, i, r, e.page_id, m),
              d != null &&
                `space_id` in d &&
                d.root_page_id === e.page_id &&
                d.name !== m &&
                j(this.scope, this.accountId, [{ ...d, name: m }])));
        }
        async probePinnedPageChildren(e) {
          let t = await y
            .safeGet(`/pages`, {
              parameters: {
                query: { parent_page_id: e, surface: `library`, limit: 1 },
              },
              signal: this.abortController.signal,
            })
            .catch(() => null);
          if (
            this.disposed ||
            t == null ||
            !this.scope.get(P).includes(e) ||
            this.scope.get(A)?.[this.accountId]?.[e] == null
          )
            return;
          let n = t.items.some(
            (e) => e.access.can_read && e.deleted_at == null,
          );
          (n || t.next_cursor == null) &&
            j(this.scope, this.accountId, [{ page_id: e, has_children: n }]);
        }
        async revalidateSpace(e) {
          if (!this.disposed)
            try {
              await y.safeGet(`/spaces/v2/{space_id}`, {
                parameters: { path: { space_id: e } },
                signal: this.abortController.signal,
              });
            } catch (t) {
              if (
                this.disposed ||
                !(t instanceof S) ||
                ![403, 404, 410].includes(t.status) ||
                (await this.scope.query.cancel(I), this.disposed)
              )
                return;
              (this.scope.query.setData(I, (t) =>
                t == null
                  ? t
                  : { ...t, items: t.items.filter((t) => t.id !== e) },
              ),
                this.scope.queryClient.removeQueries({
                  queryKey: [`space`, `collection`, this.accountId, e],
                }),
                j(this.scope, this.accountId, [], [E(this.accountId, e)]));
            }
        }
      }));
  }))();
}
function Fe(e) {
  let t = (0, Ie.c)(3),
    n = ie(a),
    r,
    i;
  return (
    t[0] === n
      ? ((r = t[1]), (i = t[2]))
      : ((r = () =>
          n.watch((e) => {
            let { get: t } = e;
            t(ae);
            let r = t(ve);
            if (!t(oe) || r == null || t(w) == null) return;
            let i = Oe(n),
              a = new Z(n, r),
              o = Ne(n.queryClient),
              s = Me(n.queryClient);
            return () => {
              (i(), a.dispose(), o(), s());
            };
          })),
        (i = [n]),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i)),
    (0, Le.useEffect)(r, i),
    null
  );
}
var Ie, Le;
function $() {
  return ($ = e(() => {
    ((Ie = ue()), te(), (Le = x()), T(), ce(), R(), V(), O(), c(), xe(), Q());
  }))();
}
$();
export { Fe as PagesUpdatesBridge };
//# sourceMappingURL=bridge-1e286f943baf.js.map
