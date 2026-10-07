import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DM as n,
  GJt as r,
  Hxt as i,
  Jz as a,
  KJt as o,
  Kz as s,
  Lun as c,
  Ngt as l,
  O5t as u,
  OQt as d,
  P7t as f,
  PA as p,
  Pgt as m,
  Qyt as h,
  TM as g,
  Uxt as _,
  Uyt as v,
  ZA as y,
  f7t as b,
  gM as x,
  hCt as S,
  mCt as C,
  qz as w,
  rB as T,
  tB as E,
  vYt as D,
} from "./app-shared-122c56612a72.js";
import { mNn as O, pin as k } from "./app-initial-69cd8dbddec5.js";
function A(e) {
  if (e.status !== `completed`) return null;
  if (e.type === `dynamicToolCall`) {
    if (
      e.namespace !== `codex_app` ||
      e.tool !== `create_thread` ||
      e.success !== !0
    )
      return null;
    let t = e.contentItems?.find((e) => e.type === `inputText`)?.text;
    return t == null ? null : d(t);
  }
  if (e.server !== `codex_app` || e.tool !== `create_thread` || e.error != null)
    return null;
  let t = e.result?.content.flatMap((e) =>
    typeof e == `object` &&
    e &&
    !Array.isArray(e) &&
    e.type === `text` &&
    typeof e.text == `string`
      ? [e.text]
      : [],
  )[0];
  return t == null ? null : d(t);
}
function j() {
  return (j = e(() => {
    D();
  }))();
}
var M, N, P, F, I;
function L() {
  return (L = e(() => {
    ((M = t(c(), 1)),
      (N = t(k(), 1)),
      (P = t(O(), 1)),
      b(),
      D(),
      y(),
      S(),
      o(),
      v(),
      j(),
      a(),
      _(),
      T(),
      m(),
      (F = f(
        r,
        (e, { get: t }) => {
          let r = t(x, e),
            i = t(g, { hostId: e.hostId, conversationId: e.threadId }),
            a = C(e.hostId) === `durable` || r?.lastTurnId == null,
            { data: o, isLoading: c, isError: l } = t(s, e, { enabled: a }),
            u = a ? o : void 0,
            d = w(
              r?.threadRuntimeStatus ?? i?.threadRuntimeStatus,
              r?.lastTurnId == null ? null : r.lastTurnStatus,
            ),
            f =
              (u?.status === `thinking` ? null : u?.status) ??
              (d === `thinking` ? null : d) ??
              (c || (u?.status === `thinking` && !l)
                ? `loading`
                : `unavailable`);
          return {
            title: t(n, e) ?? u?.title ?? i?.title,
            status: f,
            recencyAt:
              (f === `completed` ? u?.completedAtMs : null) ??
              Math.max(
                (u?.liveTurnStartedAt ?? 0) * 1e3,
                r?.recencyAtMs ?? i?.recencyAt ?? i?.updatedAt ?? 0,
              ),
          };
        },
        { isEqual: M.default, owner: (e) => e.threadId },
      )),
      (I = f(
        r,
        (e, { get: t }) => {
          if (e == null) return null;
          let n = C(e.hostId) === `durable`,
            r = n ? t(E).data : null;
          if (n && r == null) return null;
          let a =
              r == null
                ? t(l)?.[JSON.stringify([e.hostId, e.threadId])]
                : r
                    .filter((t) => t.parent_thread_id === e.threadId)
                    .map((e) => u(e.thread_id)),
            o = n ? null : t(p, e);
          if (a == null && o == null) return null;
          let s = new Map();
          for (let n of a ?? []) {
            let r = t(h, n);
            r != null &&
              s.set(`${e.hostId}:${r}`, { hostId: e.hostId, threadId: r });
          }
          for (let n of Object.values(o ?? {}).flat()) {
            if (n.type === `mcpToolCall` && n.server === `codex_apps`) {
              for (let t of i(n)) {
                let n = u(t);
                s.set(`${e.hostId}:${n}`, { hostId: e.hostId, threadId: n });
              }
              continue;
            }
            let r = A(n);
            if (r == null || r.kind === `chatgpt`) continue;
            let a = `threadId` in r ? u(r.threadId) : t(h, r.clientThreadId);
            if (a != null) {
              let t = r.hostId ?? e.hostId;
              s.set(`${t}:${a}`, { hostId: t, threadId: a });
            }
          }
          let c = (0, N.default)(
              Array.from(s.values()),
              [
                (e) => t(F, e).status === `interrupted`,
                (e) => t(F, e).recencyAt,
              ],
              [`asc`, `desc`],
            ),
            [d, f] = (0, P.default)(c, (e) => {
              let { status: n } = t(F, e);
              return n === `inProgress` || n === `needsInput`;
            }),
            m = f.filter((e) => {
              let { status: n } = t(F, e);
              return n !== `failed` && n !== `interrupted`;
            });
          return { all: [...d, ...f], visible: [...d, ...m.slice(0, 3)] };
        },
        { isEqual: M.default, owner: (e) => e?.threadId },
      )));
  }))();
}
export { A as a, j as i, F as n, I as r, L as t };
//# sourceMappingURL=state-e7ded9175cc2.js.map
