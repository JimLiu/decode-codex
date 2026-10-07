import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hut as t,
  Lut as n,
  O5t as r,
  RSt as i,
  UJt as a,
  Uut as o,
  WJt as s,
  Zjt as c,
  cdn as l,
  ckt as u,
  hA as d,
  ikt as f,
  iwt as p,
  jjt as m,
  kjt as h,
  ldn as g,
  lkt as _,
  mA as v,
  mkt as y,
  oA as b,
  pz as x,
  qjt as S,
  rwt as C,
  rz as w,
  sA as T,
  ukt as E,
  vYt as D,
} from "./app-shared-122c56612a72.js";
import {
  Kkn as O,
  Lkn as k,
  Wxn as A,
  fAn as j,
  iAn as M,
  pAn as N,
  uAn as P,
  zkn as F,
} from "./app-initial-69cd8dbddec5.js";
async function I({
  scope: e,
  hostId: i,
  params: o,
  signal: s,
  requireActiveLocalTurn: c = !1,
}) {
  if (!p(i) || !e.get(x)) throw Error(`Pages are not available to this task.`);
  if (s?.aborted === !0) throw Error(`The Page request was canceled.`);
  let l = L(e);
  if (l == null)
    throw Error(`Pages require the current authenticated ChatGPT account.`);
  let d = e.get(_),
    f = e.get(u),
    { threadId: m, turnId: h } = o,
    g = r(m),
    y = new v(e),
    b = y.getForHostId(i),
    S = y.getImplForHostId(i),
    C = b?.getConversation(g),
    w = e.get(k, m) === `tpp`,
    T = () => {
      let r = y.getForHostId(i),
        a = r?.getConversation(g);
      if (
        s?.aborted === !0 ||
        !e.get(x) ||
        L(e) !== l ||
        r !== b ||
        y.getImplForHostId(i) !== S ||
        (w ? !R(e, m, h) : a?.id !== g || n(a, h) == null)
      )
        throw Error(
          `The Page request does not belong to an active authorized task.`,
        );
      if (c) {
        let n = a == null ? null : t(a).at(-1);
        if (
          w ||
          f == null ||
          e.get(_) !== d ||
          e.get(u) !== f ||
          n?.turnId !== h ||
          n.status !== `inProgress`
        )
          throw Error(`Artifact creation requires an active local Codex turn.`);
      }
    };
  return (
    !w &&
      b != null &&
      n(C, h) == null &&
      (await a(e, i).ensureConversationHistoryLoaded(g, [], { force: !0 })),
    T(),
    {
      accountId: l,
      expectedIdentity: f == null ? void 0 : { accountId: l, userId: f },
      assertTaskAuthorized: T,
    }
  );
}
function L(e) {
  let t = e.get(E),
    n = e.get(f);
  return t.status !== `allowed` ||
    n == null ||
    (`accountId` in t && t.accountId !== n)
    ? null
    : n;
}
function R(e, t, n) {
  if (e.get(k, t) !== `tpp` || !P(e.get(M, t))) return !1;
  let r = e.get(O, t);
  if (r == null) return !1;
  let a = i({ current_node: e.get(F, t), mapping: r });
  for (let e of a.reverse()) {
    let t = j(e);
    if (t != null) return t === n;
  }
  return !1;
}
function z() {
  return (z = e(() => {
    (D(), s(), d(), o(), y(), C(), A(), N(), w());
  }))();
}
function B(e, t, n) {
  try {
    n.assertTaskAuthorized();
  } catch {
    return;
  }
  let r = n.error,
    i = r instanceof h ? r : void 0,
    a = i?.diagnosticError,
    o = i?.responseStatus,
    s = r == null ? `none` : `other`;
  i?.errorKind === `network`
    ? (s = `network_error`)
    : i?.errorCode != null &&
      [
        `edit_conflict`,
        `page_limit_exceeded`,
        `invalid_page_schema`,
        `native_artifact_unavailable`,
        `rate_limit_exceeded`,
      ].includes(i.errorCode) &&
      (s = i.errorCode);
  let c = {
      tool: n.operation === `creation` ? `create_spaces_artifact` : n.tool,
      artifact_type: n.artifactType,
      outcome: n.outcome,
      reason: n.reason,
      error_code: s,
      http_status:
        o != null && Number.isInteger(o) && o >= 100 && o <= 599
          ? String(o)
          : `none`,
    },
    l = performance.now() - n.startedAt,
    u = `local_artifact_${n.operation}`;
  try {
    let t = e.get(b);
    (t.count(`codex_pages`, `${u}_result`, c),
      t.hist(`codex_pages`, `${u}_duration_ms`, c, l));
  } catch {}
  try {
    (n.outcome === `saved` || n.outcome === `connected` ? g.info : g.warning)(
      `Pages local artifact ${n.operation} result`,
      {
        safe: { event_name: `pages_${u}_result`, ...c, duration_ms: l },
        sensitive: {
          task_thread_id: t.threadId,
          turn_id: t.turnId,
          tool_call_id: t.callId,
          artifact_request_id:
            n.operation === `creation` ? n.artifactRequestId : void 0,
          page_id: n.pageId,
          backend_request_id:
            a instanceof S ? (a.requestId ?? a.xOaiRequestId) : void 0,
        },
      },
    );
  } catch {}
}
function V() {
  return (V = e(() => {
    (T(), c(), l(), m());
  }))();
}
export { z as i, B as n, I as r, V as t };
//# sourceMappingURL=artifact-tool-metrics-3d89d5eb584b.js.map
