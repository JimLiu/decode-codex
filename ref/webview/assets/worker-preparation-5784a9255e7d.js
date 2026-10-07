import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FGn as t,
  LGn as n,
  YGn as r,
  jGn as i,
  oKn as a,
  sKn as o,
  vKn as s,
  yKn as c,
} from "./app-initial-69cd8dbddec5.js";
function l(e) {
  let a = {
      capturedAt: Date.now(),
      entries: [],
      omittedEntries: 0,
      byteLimitExceeded: !1,
    },
    o = new t();
  try {
    r(o, e);
    for (let e of o.store.clients.values())
      for (let t of e) {
        if (
          !(t instanceof n) ||
          t.deleted ||
          t.parentSub == null ||
          (t.parentSub !== `schemaVersion` &&
            !t.parentSub.endsWith(`.schemaVersion`))
        )
          continue;
        let e = t.content.getContent()[0];
        if (typeof e != `number` && typeof e != `string`) continue;
        if (a.entries.length === 500) {
          a.omittedEntries++;
          continue;
        }
        let r = [t.parentSub],
          o = t.parent;
        for (; o instanceof i; ) {
          let e = o._item;
          if (e == null) {
            r.unshift(s(o));
            break;
          }
          if (e.parentSub != null) r.unshift(e.parentSub);
          else if (e.parent instanceof i) {
            let t = 0;
            for (let n = e.parent._start; n != null && n !== e; n = n.right)
              !n.deleted && n.countable && (t += n.length);
            r.unshift(t);
          }
          o = e.parent;
        }
        a.entries.push({
          path: r,
          version: e,
          itemId: `${t.id.client}:${t.id.clock}`,
        });
      }
    return a;
  } finally {
    o.destroy();
  }
}
function u() {
  return (u = e(() => {
    c();
  }))();
}
function d() {
  return !1;
}
function f(e, t) {}
function p(e, t) {
  return t.structs.length === 0 && t.ds.clients.size === 0
    ? !1
    : t.structs.every((t) =>
        e.structs.some(
          (e) =>
            e.id.client === t.id.client &&
            e.id.clock <= t.id.clock &&
            e.id.clock + e.length >= t.id.clock + t.length,
        ),
      ) &&
        [...t.ds.clients].every(([t, n]) =>
          n.every((n) =>
            e.ds.clients
              .get(t)
              ?.some(
                (e) => e.clock <= n.clock && e.clock + e.len >= n.clock + n.len,
              ),
          ),
        );
}
function m(e, t) {
  if (/token|authorization|cookie|credential|secret|biscuit/i.test(e))
    return `[redacted]`;
  if (t instanceof Uint8Array) {
    if (t.byteLength > _) return { byteLength: t.byteLength, omitted: !0 };
    let e = ``;
    for (let n = 0; n < t.length; n += 8192)
      e += String.fromCharCode(...t.subarray(n, n + 8192));
    return { byteLength: t.byteLength, base64: btoa(e) };
  }
  return t instanceof Error
    ? { name: t.name, message: t.message, stack: t.stack }
    : t;
}
var h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (c(),
      u(),
      (h = 12),
      (g = 300),
      (_ = 2097152),
      (v = 4194304),
      (y = new Map()),
      (b = new Set()),
      (x = !1),
      (S = class {
        #e = performance.now();
        #t;
        #n = 0;
        #r = new Map();
        #i = new Map();
        #a;
        #o = new Map();
        #s = new Map();
        #c = !1;
        constructor(e, t, n) {
          ((this.#a = n),
            (this.#t = {
              id: e,
              kind: t,
              metadata: {},
              events: [],
              closed: !1,
              omittedEvents: 0,
              schemaSnapshot: null,
              pendingReceipts: [],
            }));
        }
        #l() {
          if (!this.#c)
            for (this.#c = !0, y.set(this.#t.id, this); y.size > h; ) {
              let e =
                [...y.values()].find((e) => e.snapshot.closed)?.snapshot.id ??
                y.keys().next().value;
              if (e == null) break;
              y.delete(e);
            }
        }
        get snapshot() {
          return this.#t;
        }
        get enabled() {
          return d();
        }
        get observed() {
          return b.size > 0;
        }
        resetReceiptTracking() {
          this.#t = { ...this.#t, pendingReceipts: [] };
        }
        clear() {
          ((this.#t = {
            ...this.#t,
            events: [],
            omittedEvents: 0,
            schemaSnapshot: null,
            pendingReceipts: [],
          }),
            (this.#n = 0),
            this.#r.clear(),
            this.#i.clear(),
            this.#s.clear(),
            this.#o.clear());
        }
        generated(e, t) {
          if (x) {
            try {
              if (t.byteLength > _)
                throw Error(`Update exceeds diagnostic correlation budget`);
              let n = o(t),
                r = this.#r.get(e);
              if (r)
                for (let [e, t] of r.ds.clients)
                  n.ds.clients.set(e, [...(n.ds.clients.get(e) ?? []), ...t]);
              (this.#r.set(e, {
                structs: [
                  ...n.structs.map(({ id: e, length: t }) => ({
                    id: e,
                    length: t,
                  })),
                  ...(r?.structs ?? []),
                ],
                ds: n.ds,
              }),
                this.#r.size > g &&
                  this.#r.delete(this.#r.keys().next().value));
            } catch {}
            this.record({
              operationId: e,
              stage: `CRDT generated`,
              status: `info`,
              data: { encoding: `v2`, bytes: t },
            });
          }
        }
        applicationOperation(e) {
          if (!(!x || e.byteLength > _))
            try {
              let t = o(e),
                n = [...this.#o].filter(([, e]) => p(t, e));
              if (n.length === 0) return;
              let r = n[0][0],
                i = new Set(n.map(([e]) => e));
              this.#t = {
                ...this.#t,
                events: this.#t.events.map((e) =>
                  i.has(e.operationId) ? { ...e, operationId: r } : e,
                ),
              };
              for (let e of i) this.#o.delete(e);
              return r;
            } catch {
              return;
            }
        }
        persistence(e) {
          if (!x) return;
          let t =
              /^(incoming: (committed_update|document_update)|Canonical update received)$/.test(
                e.stage,
              ),
            n = e.updateId ? this.#s.get(e.updateId) : void 0;
          if (e.bytes != null)
            try {
              if (e.bytes.byteLength > _)
                throw Error(`Update exceeds diagnostic correlation budget`);
              let r = e.encoding === `v2` ? o(e.bytes) : a(e.bytes);
              ((n = [...this.#r, ...(t ? this.#i : [])]
                .filter(([, e]) => p(r, e))
                .map(([e]) => e)),
                e.updateId &&
                  n.length > 0 &&
                  (this.#s.set(e.updateId, n),
                  this.#s.size > g &&
                    this.#s.delete(this.#s.keys().next().value)));
            } catch {}
          if (this.#t.closed && !n?.length) return;
          if (e.updateId != null && e.delivery != null) {
            let t = [...this.#t.pendingReceipts],
              n = t.findIndex((t) => t.updateId === e.updateId),
              r = t[n];
            if (e.delivery === `sent`) {
              let i = {
                updateId: e.updateId,
                sentAt: r?.sentAt ?? Date.now(),
                attempts: (r?.attempts ?? 0) + 1,
                accepted: !1,
              };
              n < 0 ? t.push(i) : (t[n] = i);
            } else
              r != null &&
                (e.delivery === `accepted`
                  ? (t[n] = { ...r, accepted: !0 })
                  : t.splice(n, 1));
            this.#t = { ...this.#t, pendingReceipts: t.slice(-300) };
          }
          let r = n?.length ? n : [e.updateId ?? crypto.randomUUID()];
          if (e.bytes != null && e.bytes.byteLength <= _ && r.length === 1 && t)
            try {
              let t = e.encoding === `v2` ? o(e.bytes) : a(e.bytes);
              (this.#o.set(r[0], {
                structs: t.structs.map(({ id: e, length: t }) => ({
                  id: e,
                  length: t,
                })),
                ds: t.ds,
              }),
                this.#o.size > g &&
                  this.#o.delete(this.#o.keys().next().value));
            } catch {}
          for (let n of r) {
            if (
              (this.record({
                operationId: n,
                stage: e.stage,
                status: e.status,
                updateId: e.updateId,
                delivery: e.delivery,
                detail:
                  e.detail ??
                  (e.data instanceof Error ? e.data.message : void 0),
                data: {
                  encoding: e.encoding,
                  bytes: e.bytes,
                  updateId: e.updateId,
                  response: e.data,
                },
              }),
              e.status === `success`)
            ) {
              let e = this.#r.get(n);
              (e != null &&
                (this.#i.set(n, e),
                this.#i.size > g &&
                  this.#i.delete(this.#i.keys().next().value)),
                this.#r.delete(n));
            }
            t && this.#i.delete(n);
          }
        }
        update(e) {}
        record(e) {
          if (!x) return;
          this.#l();
          let { data: t, ...n } = e,
            r,
            i = !1;
          if (t !== void 0)
            try {
              ((r = JSON.stringify(t, m, 2)),
                r.length > _ && ((r = void 0), (i = !0)));
            } catch {
              i = !0;
            }
          this.#n += r?.length ?? 0;
          let a = [
              ...this.#t.events,
              {
                ...n,
                detail: n.detail ?? (t instanceof Error ? t.message : void 0),
                id: crypto.randomUUID(),
                timestamp: Date.now(),
                elapsedMs: performance.now() - this.#e,
                payload: r,
                payloadOmitted: i,
              },
            ],
            o = this.#t.omittedEvents;
          for (; a.length > g || this.#n > v; ) {
            let e = a.shift();
            if (e == null) break;
            ((this.#n -= e.payload?.length ?? 0), (o += 1));
          }
          this.#t = { ...this.#t, events: a, omittedEvents: o };
        }
        async captureSnapshot() {
          if (!this.enabled)
            throw Error(`Start capture before capturing a snapshot`);
          let e = crypto.randomUUID(),
            t = performance.now();
          try {
            if (this.#a == null) throw Error(`Editor is closed`);
            let n = await this.#a();
            if (!this.enabled)
              throw Error(`Capture stopped before the snapshot completed`);
            return (
              this.record({
                operationId: e,
                stage: `Document snapshot`,
                status: `info`,
                durationMs: performance.now() - t,
                data: { encoding: `v2`, bytes: n },
              }),
              (this.#t = {
                ...this.#t,
                schemaSnapshot:
                  n.byteLength <= _
                    ? l(n)
                    : {
                        capturedAt: Date.now(),
                        entries: [],
                        omittedEntries: 0,
                        byteLimitExceeded: !0,
                      },
              }),
              n
            );
          } catch (t) {
            throw (
              this.record({
                operationId: e,
                stage: `Snapshot failed`,
                status: `error`,
                data: t,
              }),
              t
            );
          }
        }
        close() {
          ((this.#a = void 0), (this.#t = { ...this.#t, closed: !0 }));
        }
      }));
  }))();
}
function w(e) {
  let t = null,
    n = !1,
    r = (e) => {
      (e.preventDefault(), i()?.terminate());
    },
    i = () => {
      let e = t;
      return (
        (t = null),
        e?.removeEventListener(`error`, r),
        e?.removeEventListener(`messageerror`, r),
        e
      );
    };
  try {
    ((t = e()),
      t.addEventListener(`error`, r),
      t.addEventListener(`messageerror`, r));
  } catch {}
  return {
    workerFactory: () => {
      if (n) throw Error(`Worker preparation is disposed.`);
      return i() ?? e();
    },
    dispose: () => {
      ((n = !0), i()?.terminate());
    },
  };
}
function T() {
  return (T = e(() => {}))();
}
export { d as a, C as i, w as n, f as o, S as r, T as t };
//# sourceMappingURL=worker-preparation-5784a9255e7d.js.map
