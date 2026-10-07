import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A1 as n,
  BSt as r,
  GJt as i,
  Jbt as a,
  KJt as o,
  Kbt as s,
  L7t as c,
  LNt as l,
  Lun as u,
  O5t as d,
  P7t as f,
  Qyt as p,
  RNt as m,
  RSt as h,
  Uyt as g,
  Wbt as _,
  ZA as v,
  axt as y,
  f7t as b,
  hln as x,
  k1 as S,
  lj as C,
  mln as w,
  sxt as T,
  uxt as E,
  vYt as D,
  x8t as O,
} from "./app-shared-122c56612a72.js";
import {
  $kn as k,
  Kkn as A,
  Vkn as j,
  Wxn as M,
  byt as N,
  e4 as P,
  l4 as F,
  oAn as I,
  s4 as L,
  t4 as R,
  vyt as z,
  zkn as B,
} from "./app-initial-69cd8dbddec5.js";
function V(e, t, n, r) {
  let i = t?.find(
      (e) => (e.submissionOptions?.clientUserMessageId ?? e.id) === n,
    ),
    a = e.seenQueued || i != null,
    o =
      e.dispatched ||
      r ||
      i?.submission?.status === `sending` ||
      i?.submission?.status === `outcome-unknown`;
  return {
    seenQueued: a,
    dispatched: o,
    canceled: a && i == null && t != null && !o,
  };
}
function H(e, t, n, r) {
  e.set(q, t, (e) => new Map(e).set(r.requestId, { ...r, heading: null }));
  let i = () => {},
    a = { seenQueued: !1, dispatched: !1, canceled: !1 },
    o = () => {
      (i(),
        e.set(q, t, (e) => {
          let t = new Map(e);
          return (t.delete(r.requestId), t);
        }));
    };
  return {
    finish: o,
    accepted: (s, c = !1) => {
      if (s == null) {
        o();
        return;
      }
      ((a.seenQueued = c),
        (i = e.watch(({ get: i }) => {
          let c = { hostId: n, threadId: O(s) ? s : d(s) };
          if (
            !i(j, c.threadId) &&
            ((a = V(
              a,
              i(N, c),
              r.requestId,
              i(J, { ...c, requestId: r.requestId }) != null,
            )),
            a.canceled)
          ) {
            queueMicrotask(o);
            return;
          }
          let l = i(Y, { ...c, requestId: r.requestId });
          l.complete
            ? queueMicrotask(o)
            : e.set(q, t, (e) => {
                let t = e.get(r.requestId);
                return t == null || t.heading === l.heading
                  ? e
                  : new Map(e).set(r.requestId, { ...t, heading: l.heading });
              });
        })));
    },
  };
}
function U(e, t, n) {
  e.set(X, t, (e) => [
    ...e.filter((e) => e.request.annotationId !== n.annotationId),
    { request: n, task: null },
  ]);
}
function W(e, t, n) {
  e.set(X, t, (e) => e.filter(({ request: e }) => e.annotationId !== n));
}
function G(e, t, n, r, i) {
  let a = O(i) ? i : d(i),
    o = e.get(I, a);
  (e.set(X, t, (e) =>
    e.map((e) =>
      e.request.annotationId === n
        ? { ...e, task: { hostId: r, threadId: i, streamRequestId: o } }
        : e,
    ),
  ),
    e
      .when(({ get: e }) => !e(Q, t).some((e) => e.annotationId === n))
      .then(() => W(e, t, n)));
}
var K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((K = t(u(), 1)),
      b(),
      D(),
      x(),
      v(),
      l(),
      z(),
      s(),
      M(),
      R(),
      F(),
      S(),
      o(),
      g(),
      (q = c(i, (e) => new Map(), void 0, { autoDispose: !1 })),
      (J = f(
        i,
        (e, { get: t }) => {
          let r = t(y, { hostId: e.hostId, threadId: e.threadId });
          for (let i of r?.toReversed() ?? []) {
            let r = t(T, i);
            if (r == null) continue;
            let o = r.params.input;
            if (o.length === 0 && !r.params.commentAttachments?.length)
              for (let e of t(E, i) ?? []) {
                let n = t(a, { ...i, itemId: e });
                if (n?.type === `userMessage`) {
                  o = n.content;
                  break;
                }
              }
            if (
              n(w({ input: o }).rawText, {
                commentAttachments: r.params.commentAttachments,
              }).some((t) => t.annotationId === e.requestId)
            )
              return i;
          }
          return null;
        },
        { isEqual: K.default },
      )),
      (Y = f(
        i,
        (e, { get: t }) => {
          if (t(j, e.threadId)) {
            let i = t(A, e.threadId);
            if (i == null) return { complete: !1, heading: null };
            let a = h({ current_node: t(B, e.threadId), mapping: i }),
              o = (t) => n(t).some((t) => t.annotationId === e.requestId),
              s = a.some((e) => e.author.role === `user` && o(r(e))),
              c =
                (s ||
                  Object.values(i).some(
                    ({ message: e }) => e?.author.role === `user` && o(r(e)),
                  )) &&
                (!s || !t(k, e.threadId)),
              l = s
                ? a.findLast(
                    (e) =>
                      e.author.role === `assistant` &&
                      e.channel === `commentary`,
                  )
                : void 0;
            return { complete: c, heading: l == null ? null : L(r(l)) };
          }
          t(_, { hostId: e.hostId, threadId: e.threadId });
          let i = t(J, e),
            o = t(T, i);
          if (i == null || o == null) return { complete: !1, heading: null };
          if (o.status !== `inProgress`) return { complete: !0, heading: null };
          for (let e of t(E, i)?.toReversed() ?? []) {
            let n = { ...i, itemId: e },
              r = t(P, n);
            if (r != null) return { complete: !1, heading: r };
            let o = t(a, n);
            if (o?.type === `agentMessage` && o.phase === `commentary`) {
              let e = L(o.text);
              if (e != null) return { complete: !1, heading: e };
            }
          }
          return { complete: !1, heading: null };
        },
        { isEqual: K.default },
      )),
      (X = c(i, (e) => [], void 0, { autoDispose: !1 })),
      (Z = f(i, ({ annotationId: e, streamRequestId: t, ...i }, { get: o }) => {
        let s = o(N, i);
        if (
          s?.some((t) =>
            t.context.commentAttachments?.some(
              (t) => t.localArtifactAnnotationContext?.annotationId === e,
            ),
          )
        )
          return `queued`;
        if (o(j, i.threadId)) {
          let a = o(A, i.threadId);
          if (a == null) return null;
          if (t != null && o(I, i.threadId) !== t) return `finished`;
          let s = (t) => n(t).some((t) => t.annotationId === e);
          return h({ current_node: o(B, i.threadId), mapping: a }).some(
            (e) => e.author.role === `user` && s(r(e)),
          )
            ? o(k, i.threadId)
              ? `running`
              : `finished`
            : Object.values(a).some(
                  ({ message: e }) => e?.author.role === `user` && s(r(e)),
                )
              ? `finished`
              : `missing`;
        }
        o(_, i);
        let c = o(y, i);
        for (let t of c?.toReversed() ?? []) {
          let r = o(T, t);
          if (r == null) continue;
          let s = r.params.input;
          if (
            s.length === 0 &&
            (r.params.commentAttachments?.length ?? 0) === 0
          )
            for (let e of o(E, t) ?? []) {
              let n = o(a, { ...t, itemId: e });
              if (n?.type === `userMessage`) {
                s = n.content;
                break;
              }
            }
          if (
            n(w({ input: s }).rawText, {
              commentAttachments: r.params.commentAttachments,
            }).some((t) => t.annotationId === e)
          )
            return (r.pendingUserMessageAdmission != null ||
              r.status === `inProgress`) &&
              (r.turnId == null || !o(m, i.threadId).has(r.turnId))
              ? `running`
              : `finished`;
        }
        return c == null || s == null
          ? null
          : o(C, i.threadId)
            ? `running`
            : `missing`;
      })),
      (Q = f(i, (e, { get: t }) =>
        t(X, e).flatMap(({ request: e, task: n }) => {
          if (n == null) return [e];
          let r = t(p, O(n.threadId) ? n.threadId : d(n.threadId)),
            i =
              r == null
                ? null
                : t(Z, {
                    hostId: n.hostId,
                    threadId: r,
                    annotationId: e.annotationId,
                    streamRequestId: n.streamRequestId,
                  });
          return i === `finished` || i === `missing` ? [] : [e];
        }),
      )));
  }))();
}
export { $ as a, G as i, q as n, U as o, W as r, H as s, Q as t };
//# sourceMappingURL=generation-progress-118d7fb30917.js.map
