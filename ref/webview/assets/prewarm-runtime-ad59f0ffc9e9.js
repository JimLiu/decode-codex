import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $gt as n,
  Bvt as r,
  Ejt as i,
  GAt as a,
  Gvt as o,
  Igt as s,
  KAt as c,
  Ldn as l,
  QMt as u,
  Rdn as d,
  S0t as f,
  e_t as p,
  ikt as m,
  kjt as h,
  lkt as g,
  mkt as _,
  r_t as v,
  t_t as y,
  udn as b,
  vYt as x,
  x8t as S,
  zgt as C,
} from "./app-shared-122c56612a72.js";
import {
  MP as w,
  NP as T,
  PP as E,
  X2 as D,
  Y2 as O,
  jP as k,
} from "./app-initial-69cd8dbddec5.js";
var A, j;
function M() {
  return (M = e(() => {
    (a(),
      x(),
      b(),
      _(),
      o(),
      u(),
      i(),
      C(),
      p(),
      v(),
      O(),
      k(),
      (A = d({
        exp: l().int().positive(),
        prepared_context_expires_at: l().int().positive(),
      })),
      (j = class {
        selection;
        rooms = new Set();
        preparing = new Set();
        retryAfter = new Map();
        abort = new AbortController();
        stopLiveState;
        liveStateTimeout;
        constructor(e) {
          this.selection = e;
        }
        dispose() {
          (this.abort.abort(), this.releaseLiveState());
        }
        releaseLiveState() {
          (this.stopLiveState?.(),
            (this.stopLiveState = void 0),
            clearTimeout(this.liveStateTimeout));
        }
        thread(e, n) {
          if (
            this.abort.signal.aborted ||
            S(n) ||
            !e.get(y) ||
            !e.get(t, `775990392`)
          )
            return;
          let r = e.get(m),
            i = e.get(g);
          if (r == null || i == null) return;
          let a = e.get(s, n).data;
          if (a !== void 0) {
            this.room(e, a);
            return;
          }
          e.query
            .getOrFetch(s, n)
            .then((t) => {
              e.get(m) === r && e.get(g) === i && this.room(e, t);
            })
            .catch(() => void 0);
        }
        room(e, r) {
          let i = r?.messaging_room_id,
            a = e.get(m),
            o = e.get(g);
          if (
            this.abort.signal.aborted ||
            i == null ||
            r?.aeon_kind === `aeon` ||
            a == null ||
            o == null ||
            !e.get(y) ||
            !e.get(t, `775990392`)
          )
            return;
          let s = JSON.stringify([a, o, i]);
          this.rooms.has(s) ||
            (this.rooms.add(s),
            n(e)
              ?.prefetch(i, this.abort.signal)
              .catch(() => void 0),
            this.releaseLiveState(),
            (this.stopLiveState = e.watch(({ get: e }) => e(D, i))),
            (this.liveStateTimeout = setTimeout(
              () => this.releaseLiveState(),
              3e4,
            )),
            this.prepare(e, i, a, o, s).catch(() => void 0));
        }
        refresh(e, n) {
          let r = e.get(m),
            i = e.get(g);
          if (
            this.abort.signal.aborted ||
            r == null ||
            i == null ||
            !e.get(y) ||
            !e.get(t, `775990392`)
          )
            return;
          let a = JSON.stringify([r, i, n]);
          if (
            this.preparing.has(a) ||
            e.get(T, void 0).isPending(a) ||
            Date.now() < (this.retryAfter.get(a) ?? 0)
          )
            return 3e4;
          let o = e.get(E).get(a);
          if (o) {
            try {
              let e = A.parse(c(o)),
                t =
                  Math.min(e.exp, e.prepared_context_expires_at) * 1e3 -
                  Date.now() -
                  6e4;
              if (t > 0) return t;
            } catch {
              return;
            }
            return (this.prepare(e, n, r, i, a).catch(() => void 0), 3e4);
          }
        }
        async prepare(e, t, n, i, a) {
          let o = () =>
            !this.abort.signal.aborted && e.get(m) === n && e.get(g) === i;
          if (!o()) return;
          this.preparing.add(a);
          let s = e.get(E).get(a),
            c = e.get(T, void 0).begin(a, this.abort.signal),
            l = { route: null };
          try {
            if (
              (await (
                await r
                  .postResponse(`/messaging/rooms/{room_id}/aeon/prepare`, {
                    parameters: { path: { room_id: t } },
                    additionalHeaders: {
                      [f]: n,
                      ...(this.selection
                        ? { "X-OpenAI-Orbit-Selection": this.selection }
                        : {}),
                      ...(s ? { "x-openai-thread-route": s } : {}),
                    },
                    onResponseHeaders: (e) => {
                      l.route = e.get(`x-openai-thread-route`);
                    },
                    assertRequestCurrent: () => {
                      if (!o() || !c.isCurrent())
                        throw new DOMException(
                          `The operation was aborted`,
                          `AbortError`,
                        );
                    },
                    signal: this.abort.signal,
                    retry: !1,
                  })
                  .catch((e) => {
                    if (
                      e instanceof h &&
                      (e.status === 409 || e.status === 503)
                    )
                      return null;
                    throw e;
                  })
              )?.body?.cancel(),
              !l.route || l.route.length > 1024 || !o() || !c.isCurrent())
            )
              return;
            w(e, a, l.route);
          } finally {
            (c.release(),
              this.preparing.delete(a),
              this.retryAfter.set(a, Date.now() + 3e4));
          }
        }
      }));
  }))();
}
export { M as n, j as t };
//# sourceMappingURL=prewarm-runtime-ad59f0ffc9e9.js.map
