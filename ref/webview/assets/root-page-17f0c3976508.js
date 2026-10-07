import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bgt as t,
  Dqt as n,
  Ejt as r,
  GJt as i,
  HE as a,
  J_t as o,
  KJt as s,
  L_t as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  R_t as p,
  UJt as m,
  VE as h,
  WJt as g,
  Z_t as _,
  Zjt as v,
  _7t as y,
  dYt as b,
  eln as x,
  f7t as S,
  ikt as C,
  kjt as w,
  kqt as T,
  lkt as E,
  m7t as D,
  mkt as O,
  okt as k,
  qjt as A,
  sfn as j,
  skt as M,
  uYt as N,
  zgt as P,
} from "./app-shared-122c56612a72.js";
import {
  AP as F,
  Umt as I,
  Wmt as L,
  kP as R,
} from "./app-initial-69cd8dbddec5.js";
import { n as z, t as B } from "./status-8681de474177.js";
import { n as V, t as H } from "./page-layout-7737b945e937.js";
import { n as U, t as W } from "./page-490666f35d12.js";
function G(e) {
  let r = (0, K.c)(33),
    {
      accountId: a,
      accountUserId: s,
      userId: d,
      threadId: f,
      requestId: p,
      fallback: g,
    } = e,
    _ = D(i),
    v;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { name: `codex.browser.execution` }), (r[0] = v))
    : (v = r[0]);
  let x = y(h, v),
    S;
  r[1] !== a || r[2] !== s || r[3] !== p || r[4] !== f || r[5] !== d
    ? ((S = [`root-messaging-elicitation-page`, a, s, d, f, p]),
      (r[1] = a),
      (r[2] = s),
      (r[3] = p),
      (r[4] = f),
      (r[5] = d),
      (r[6] = S))
    : (S = r[6]);
  let T;
  r[7] !== a ||
  r[8] !== s ||
  r[9] !== p ||
  r[10] !== _ ||
  r[11] !== f ||
  r[12] !== d
    ? ((T = async (e) => {
        let { signal: r } = e,
          i = () => {
            if (
              (r.throwIfAborted(),
              !_.get(M) || _.get(C) !== a || _.get(k) !== s || _.get(E) !== d)
            )
              throw new DOMException(`Messaging account changed`, `AbortError`);
          },
          l = (e) => {
            if ((i(), e instanceof w || e instanceof I)) {
              if ([401, 403, 404].includes(e.status ?? 0)) throw e;
              if (
                (e.status ?? 0) >= 500 ||
                (e instanceof w ? e.errorKind === `network` : e.deliveryUnknown)
              )
                return null;
            }
            throw e;
          };
        i();
        let u = f,
          h = null,
          g = new Set();
        for (let e = 0; e <= J; e += 1) {
          if (
            (i(),
            g.add(u),
            (h = await c(u, r).catch((e) =>
              e instanceof w &&
              e.status === 403 &&
              e.diagnosticError instanceof A &&
              e.diagnosticError.detail === `orbit_access_denied`
                ? (i(), null)
                : l(e),
            )),
            i(),
            h != null && h.status !== `active`)
          )
            throw Error(`Your dot’s request is no longer available`);
          if (h != null && t(h, u)) break;
          if (e === J) return null;
          let a;
          try {
            let { thread: e } = await m(_, n).readThread(u, {
              includeTurns: !1,
              requestOptions: {
                priority: `background`,
                source: `thread_hydration`,
                timeoutMs: 1e4,
              },
            });
            (i(), (a = e.id === u ? o(e) : null));
          } catch {
            return (i(), null);
          }
          if (a == null || g.has(a)) return null;
          u = a;
        }
        if (!h?.messaging_room_id?.trim()) return null;
        let v = h.messaging_room_id,
          { client: y, elicitations: b } = R({
            scope: _,
            accountId: a,
            accountUserId: s,
            userId: d,
            signal: r,
          }),
          x = new Set(),
          S;
        for (let e = 0; e < 10; e += 1) {
          let e = await y.messages(v, { before: S, limit: 32 }).catch(l);
          if ((i(), e == null)) return null;
          for (let t of e.messages) {
            let e = b.get(t.id);
            if (e?.thread_id === f && e.request_id === p) {
              if (t.deletedAt)
                throw Error(`Your dot’s request is no longer available`);
              return { roomId: v, messageId: t.id };
            }
          }
          if (e.before == null || x.has(e.before)) break;
          (x.add(e.before), (S = e.before));
        }
        return null;
      }),
      (r[7] = a),
      (r[8] = s),
      (r[9] = p),
      (r[10] = _),
      (r[11] = f),
      (r[12] = d),
      (r[13] = T))
    : (T = r[13]);
  let O = !x.isLoading && !x.isError,
    j;
  r[14] !== S || r[15] !== T || r[16] !== O
    ? ((j = {
        queryKey: S,
        queryFn: T,
        enabled: O,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (r[14] = S),
      (r[15] = T),
      (r[16] = O),
      (r[17] = j))
    : (j = r[17]);
  let {
    data: N,
    isPending: P,
    isError: F,
    isSuccess: L,
    isFetching: z,
    refetch: V,
  } = b(j);
  if (L && N == null) return g;
  if (!F && N != null) {
    let e;
    return (
      r[18] !== a ||
      r[19] !== s ||
      r[20] !== N.messageId ||
      r[21] !== N.roomId ||
      r[22] !== p ||
      r[23] !== f ||
      r[24] !== d
        ? ((e = (0, q.jsx)(W, {
            accountId: a,
            accountUserId: s,
            userId: d,
            threadId: f,
            requestId: p,
            roomId: N.roomId,
            messageId: N.messageId,
          })),
          (r[18] = a),
          (r[19] = s),
          (r[20] = N.messageId),
          (r[21] = N.roomId),
          (r[22] = p),
          (r[23] = f),
          (r[24] = d),
          (r[25] = e))
        : (e = r[25]),
      e
    );
  }
  let U = P && !x.isError ? `connecting` : `unavailable`,
    G;
  r[26] !== F || r[27] !== z || r[28] !== V
    ? ((G = F
        ? (0, q.jsx)(l, {
            color: `secondary`,
            disabled: z,
            onClick: () => void V(),
            children: (0, q.jsx)(u, {
              id: `elicitation.page.retry`,
              defaultMessage: `Check again`,
              description: `Button to reconnect and look for the same pending request without starting a new agent turn`,
            }),
          })
        : null),
      (r[26] = F),
      (r[27] = z),
      (r[28] = V),
      (r[29] = G))
    : (G = r[29]);
  let Y;
  return (
    r[30] !== U || r[31] !== G
      ? ((Y = (0, q.jsx)(H, {
          children: (0, q.jsx)(B, { status: U, children: G }),
        })),
        (r[30] = U),
        (r[31] = G),
        (r[32] = Y))
      : (Y = r[32]),
    Y
  );
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = j()),
      N(),
      S(),
      d(),
      a(),
      g(),
      _(),
      O(),
      v(),
      f(),
      V(),
      z(),
      L(),
      s(),
      T(),
      r(),
      p(),
      P(),
      F(),
      U(),
      (q = x()),
      (J = 32));
  }))();
}
Y();
export { G as RootMessagingElicitationPage };
//# sourceMappingURL=root-page-17f0c3976508.js.map
