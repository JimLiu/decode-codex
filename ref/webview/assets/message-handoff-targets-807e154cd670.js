import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Fxt as t,
  Hdn as n,
  Ixt as r,
  Ldn as i,
  MSt as a,
  Ndn as o,
  O5t as s,
  Pxt as c,
  Rdn as l,
  SSt as u,
  Sdn as d,
  Tdn as f,
  Xz as p,
  Yz as m,
  Zz as h,
  _dn as g,
  fMt as _,
  jSt as v,
  pMt as y,
  udn as b,
  vYt as x,
  xSt as S,
  ySt as C,
  ydn as w,
} from "./app-shared-122c56612a72.js";
function T(e) {
  let t = new Map();
  return (n) => {
    if (
      n.type !== `mcpToolCall` ||
      n.status !== `completed` ||
      n.error != null ||
      n.result == null ||
      !y(n.server) ||
      n.tool !== `cloud_threads.read` ||
      n.appContext?.connectorId !== `connector_openai_threads` ||
      n.appContext.actionName !== `read` ||
      u({
        isCodexAppsServer: !0,
        result: {
          type: `success`,
          structuredContent: n.result.structuredContent,
        },
      })
    )
      return null;
    let r = O.safeParse(n.arguments),
      i = k.safeParse(
        C({ isCodexAppsServer: !0, toolResult: n.result }).structuredContent,
      );
    if (
      !r.success ||
      !i.success ||
      i.data.threadId !== r.data.threadId ||
      i.data.turnId !== r.data.turnId ||
      i.data.parentThreadId !== e ||
      i.data.threadId === e ||
      i.data.page.hasMore !== (i.data.page.nextCursor != null)
    )
      return null;
    let { threadId: a, turnId: o, items: c, page: l } = i.data,
      d = JSON.stringify([a, o]),
      f = t.get(d);
    if (
      ((f == null || r.data.cursor == null) &&
        ((f = { nextCursor: null, pendingItem: null, foundHandoff: !1 }),
        t.set(d, f)),
      f.foundHandoff)
    )
      return null;
    ((r.data.cursor ?? null) !== f.nextCursor && (f.pendingItem = null),
      (f.nextCursor = l.nextCursor));
    for (let e of c) {
      if (e.itemType !== `mcpToolCall`) {
        f.pendingItem = null;
        continue;
      }
      e.chunkIndex === 0 &&
        (f.pendingItem = { id: e.itemId, nextChunkIndex: 0, content: `` });
      let t = f.pendingItem;
      if (
        t == null ||
        t.id !== e.itemId ||
        t.nextChunkIndex !== e.chunkIndex ||
        t.content.length + e.content.length > D
      ) {
        f.pendingItem = null;
        continue;
      }
      if (((t.content += e.content), (t.nextChunkIndex += 1), !e.isLastChunk))
        continue;
      f.pendingItem = null;
      let n = E(t.content);
      if (n != null)
        return (
          (f.foundHandoff = !0),
          { requestId: e.itemId, threadId: s(a), tabId: n.tabId }
        );
    }
    return (l.hasMore || (f.pendingItem = null), null);
  };
}
function E(e) {
  try {
    let t = A.safeParse(JSON.parse(e));
    return t.success ? t.data.browserHandoff : null;
  } catch {
    return null;
  }
}
var D, O, k, A;
function j() {
  return (j = e(() => {
    (x(),
      b(),
      _(),
      S(),
      (D = 1048576),
      (O = l({
        threadId: n().min(1),
        turnId: n().min(1),
        cursor: n().min(1).nullish(),
      })),
      (k = l({
        schemaVersion: o(2),
        threadId: n().min(1),
        turnId: n().min(1),
        parentThreadId: n().nullable(),
        items: d(
          l({
            itemId: n().min(1),
            itemType: n(),
            chunkIndex: i().int().nonnegative(),
            isLastChunk: f(),
            content: n(),
          }),
        ),
        page: l({ hasMore: f(), nextCursor: n().min(1).nullable() }),
      })),
      (A = l({
        server: g([`node_repl`, `cua_repl`]),
        tool: o(`js`),
        status: o(`completed`),
        error: w().optional(),
        result: l({}),
        browserHandoff: l({
          tabId: n()
            .regex(/^[1-9]\d{0,15}$/)
            .refine((e) => Number.isSafeInteger(Number(e))),
          status: o(`requested`),
          resolution: o(`unknown`),
        }),
      })));
  }))();
}
function M(e, t) {
  let n = new Map(),
    r = [],
    i = T(e),
    a = null;
  for (let o of t) {
    if (o.type !== `mcpToolCall` && o.type !== `agentMessage`) continue;
    let t = m(e, o) ?? i(o);
    if (t != null) {
      a = t;
      continue;
    }
    let s = N(o);
    if (s != null) {
      let e =
        s.message_metadata?.cloud_browser_handoff === void 0
          ? a
          : p(o.id, s.message_metadata);
      (e != null &&
        (n.set(o.id, e),
        r.push({ roomId: s.roomId, messageId: s.messageId, handoff: e })),
        (a = null));
    } else
      a != null &&
        o.type === `agentMessage` &&
        (o.phase !== `commentary` || o.delivery === `async`) &&
        v(o.text, !1, {
          unwrapPaddedCdataEnvelope: o.phase === `final_answer`,
        }).content.trim().length > 0 &&
        (n.set(o.id, a), (a = null));
  }
  return { byItemId: n, sentMessages: r };
}
function N(e) {
  if (
    e.type !== `mcpToolCall` ||
    e.status !== `completed` ||
    e.error != null ||
    e.result == null ||
    !t(e.server, e.appContext, e.arguments) ||
    u({
      isCodexAppsServer: !0,
      result: {
        type: `success`,
        structuredContent: e.result.structuredContent,
      },
    })
  )
    return null;
  let n = C({ isCodexAppsServer: !0, toolResult: e.result });
  return r(e.appContext, n.structuredContent);
}
function P() {
  return (P = e(() => {
    (a(), S(), c(), h(), j());
  }))();
}
export { N as n, P as r, M as t };
//# sourceMappingURL=message-handoff-targets-807e154cd670.js.map
