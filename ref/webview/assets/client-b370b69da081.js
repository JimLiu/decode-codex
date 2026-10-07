import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { mJt as t, pJt as n, qKt as r } from "./app-shared-122c56612a72.js";
import {
  BAn as i,
  FSn as a,
  ISn as o,
  NSn as s,
  PSn as c,
  VAn as l,
  zAn as u,
} from "./app-initial-69cd8dbddec5.js";
function d(e, n, i) {
  if (
    n != null &&
    (localStorage.setItem(c, `1`),
    localStorage.getItem(`codex.conversation_snapshot_cache.persisted`) !== `1`)
  )
    throw Error(`conversation_snapshot_persistence_marker_unavailable`);
  let o = new SharedWorker(
      new URL(
        `` + new URL(`worker-3fe306248590.js`, import.meta.url).href,
        `` + import.meta.url,
      ),
      { type: `module` },
    ),
    s = t(o.port);
  o.addEventListener(`error`, () => s[Symbol.dispose](), { once: !0 });
  async function d(t, n, a) {
    let o = e?.get(u) ?? l,
      c = performance.now(),
      d = a ?? AbortSignal.timeout(t === `write` || t === `clear` ? 2e3 : 1e3),
      f;
    try {
      try {
        var p = r();
        d.throwIfAborted();
        let e = p.u(s.request(n, n.type === `activateScope` ? i : void 0)),
          a = p.u(
            await Promise.race([
              Promise.resolve(e),
              new Promise((e, t) => {
                ((f = () =>
                  t(
                    new DOMException(
                      `Conversation snapshot operation aborted`,
                      `AbortError`,
                    ),
                  )),
                  d.addEventListener(`abort`, f, { once: !0 }));
              }),
            ]),
          );
        return (
          t !== `read` &&
            t !== `write` &&
            o.count(`default`, `conversation_snapshot_cache`, {
              operation: t,
              result: `ok`,
            }),
          o.hist(
            `default`,
            `conversation_snapshot_cache.${t}_ms`,
            {},
            performance.now() - c,
          ),
          a
        );
      } catch (e) {
        p.e = e;
      } finally {
        p.d();
      }
    } catch (e) {
      throw (
        a?.aborted
          ? o.hist(
              `default`,
              `conversation_snapshot_cache.cancelled_ms`,
              {
                operation: t,
                reason: a.reason === `server_won` ? `server_won` : `cancelled`,
              },
              performance.now() - c,
            )
          : t !== `read` &&
            t !== `write` &&
            o.count(`default`, `conversation_snapshot_cache`, {
              operation: t,
              result: `error`,
            }),
        e
      );
    } finally {
      f != null && d.removeEventListener(`abort`, f);
    }
  }
  return (
    n != null &&
      d(`activate`, { type: `activateScope`, scope: n, limits: a }).catch(
        () => {},
      ),
    {
      async read(t, n, r) {
        let i = e?.get(u) ?? l,
          a = await d(
            `read`,
            { type: `readSnapshot`, artifactId: t, includePayload: n },
            r,
          ).catch(() => void 0),
          o =
            a?.status === `hit` || a?.status === `miss`
              ? a
              : { status: `miss`, reason: `worker_failure` };
        return (
          o.status === `miss` &&
            r?.aborted &&
            (o.reason = r.reason === `server_won` ? `server_won` : `cancelled`),
          i.count(`default`, `conversation_snapshot_cache`, {
            operation: `read`,
            result: o.status,
            ...(o.status === `miss` ? { reason: o.reason } : {}),
          }),
          o.status === `hit` &&
            (i.hist(
              `default`,
              `conversation_snapshot_cache.read_bytes`,
              {},
              o.byteLength,
            ),
            i.hist(
              `default`,
              `conversation_snapshot_cache.decode_ms`,
              {},
              o.decodeDurationMs,
            )),
          o
        );
      },
      async write(t, n) {
        let r = await d(`write`, {
            type: `writeSnapshot`,
            artifactId: t.conversation_id,
            payload: t,
            requestStartedAt: n,
          }).catch(() => void 0),
          i =
            r?.status === `written` || r?.status === `rejected`
              ? r
              : { status: `rejected`, reason: `worker_failure` },
          a = e?.get(u) ?? l;
        return (
          a.count(`default`, `conversation_snapshot_cache`, {
            operation: `write`,
            result: i.status,
            ...(i.status === `rejected` ? { reason: i.reason } : {}),
          }),
          i.status === `written` &&
            (localStorage.setItem(c, `1`),
            a.hist(
              `default`,
              `conversation_snapshot_cache.write_bytes`,
              {},
              i.byteLength,
            ),
            a.hist(
              `default`,
              `conversation_snapshot_cache.encode_ms`,
              {},
              i.encodeDurationMs,
            )),
          i
        );
      },
      async delete(e) {
        if (
          (await d(`delete`, { type: `deleteSnapshot`, artifactId: e }))
            ?.status === `rejected`
        )
          throw Error(`conversation_snapshot_delete_failed`);
      },
      async clear() {
        try {
          (await d(`clear`, { type: `clearDatabase` }))?.status !==
            `rejected` && localStorage.removeItem(c);
        } finally {
          (s[Symbol.dispose](), o.port.close());
        }
      },
    }
  );
}
async function f() {
  if (typeof SharedWorker < `u`) return d(void 0).clear();
  await new Promise((e, t) => {
    let n = indexedDB.deleteDatabase(s);
    ((n.onsuccess = () => {
      (localStorage.removeItem(c), e());
    }),
      (n.onerror = () =>
        t(n.error ?? Error(`conversation_snapshot_cleanup_failed`))),
      (n.onblocked = () => t(Error(`conversation_snapshot_cleanup_failed`))));
  });
}
function p() {
  return (p = e(() => {
    (n(), i(), o());
  }))();
}
p();
export {
  f as clearPersistedConversationSnapshots,
  d as createConversationSnapshotClient,
};
//# sourceMappingURL=client-b370b69da081.js.map
