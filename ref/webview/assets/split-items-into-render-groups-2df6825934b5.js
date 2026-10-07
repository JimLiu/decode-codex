import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Lun as n,
  Uxt as r,
  Vxt as i,
  WB as a,
  WLt as ee,
  kAt as o,
  vNt as s,
} from "./app-shared-122c56612a72.js";
import { dy as c, fy as te, uy as ne } from "./app-initial-69cd8dbddec5.js";
import { n as l, r as u, t as d } from "./agent-activity-item-110615244d49.js";
function f(e, t, n, r, a) {
  let o = null,
    s = null,
    c = [],
    l = null,
    f = null,
    y = null,
    C = null,
    E = [],
    D = [],
    O = new Set(),
    k = [],
    A = [],
    j = [],
    M = [],
    N = [],
    P = [],
    F = [],
    I = [],
    L = [],
    R = [],
    z = [],
    B = !1,
    V = !1,
    H = null,
    U = new Set(),
    W = new Set(),
    G = null;
  for (let r of e) {
    let e = r.type === `subagent-activity` && !r.isMessage,
      ee = e && !V;
    if (((V = e), r.type === `user-message` && r.heartbeatTrigger != null)) {
      c.push(r);
      continue;
    }
    if (!B && r.type === `user-message`) {
      c.push(r);
      continue;
    }
    if (((B ||= r.type !== `worktree-init`), n === `latest`)) {
      if (
        r.type === `dynamic-tool-call` &&
        te(r.namespace, r.tool) &&
        r.completed &&
        r.success === !0
      ) {
        let e = ne(r.arguments);
        e !== void 0 &&
          ((G = e == null ? null : { type: `up-next-status`, content: e }),
          (H = null));
      }
      if (r.type === `assistant-message`) {
        let e =
          r.content.trim().length > 0 ||
          r.isSkippedCompletion === !0 ||
          r.structuredOutput != null;
        if (
          r.phase === `commentary` &&
          r.delivery !== `async` &&
          r.requestUserInputAsync == null
        ) {
          (k.push(r), U.add(r), (!r.completed || e) && (H = r));
          continue;
        }
        (r.delivery === `async` ||
          r.requestUserInputAsync != null ||
          (r.phase === `final_answer` && e)) &&
          (H = null);
      } else
        ((r.type === `user-message` &&
          r.deliveryStatus !== `not-sent` &&
          r.hookFeedback !== !0 &&
          r.heartbeatTrigger == null &&
          r.codexDelegation == null) ||
          (r.type === `realtime-transcript` &&
            r.entries.some(({ role: e }) => e === `user`))) &&
          ((G = null), (H = null));
    }
    if (
      (r.type === `turn-diff` && (l = r),
      r.type === `todo-list` && (f = r),
      r.type === `proposed-plan`)
    ) {
      y = r;
      continue;
    }
    if (
      (r.type === `remote-task-created` && P.push(r),
      r.type === `personality-changed` && F.push(r),
      r.type === `forked-from-conversation` && I.push(r),
      r.type === `model-changed`)
    ) {
      L.push(r);
      continue;
    }
    if (r.type === `model-rerouted`) {
      R.push(r);
      continue;
    }
    if (r.type === `plan-implementation`) {
      C = r;
      continue;
    }
    if (r.type === `mcp-server-elicitation`) {
      if (r.completed === !0) {
        r.elicitation.kind !== `unsupportedOpenAIForm` && k.push(r);
        continue;
      }
      let e = w(r);
      (e != null && O.add(e), E.push(r));
      continue;
    }
    if (r.type === `permission-request`) {
      D.push(r);
      continue;
    }
    let u = _(r),
      p = !u && v(r);
    if (u || p) {
      o = r;
      continue;
    }
    if (r.type === `userInput` && r.completed !== !0) {
      s = r;
      continue;
    }
    if (r.type === `user-message`) {
      k.push(r);
      continue;
    }
    if (r.type === `generated-image`) {
      let e = b(r);
      (e || M.push(r), (t === `in_progress` || e) && k.push(r));
      continue;
    }
    if (a != null && r.type === `mcp-tool-call`) {
      let e = i(r, a);
      if (e?.type === `chatgpt-automation`) {
        j.push({ callId: r.callId, automation: e });
        continue;
      }
    }
    if (r.type === `automation-update`) {
      A.push(r);
      continue;
    }
    if (r.type === `auto-review-interruption-warning`) {
      N.push(r);
      continue;
    }
    if (r.type === `subagent-activity`) {
      r.isMessage
        ? k.push(r)
        : ee
          ? (k.push(r), z.push([r]))
          : z.at(-1)?.push(r);
      continue;
    }
    (r.type === `reasoning` ||
      r.type === `automatic-approval-review` ||
      d(r) != null) &&
      k.push(r);
  }
  let K = S(k),
    q = n === `latest` ? [] : x(K),
    J = !1,
    Y =
      n === `latest` || O.size > 0
        ? K.filter((e, t) =>
            U.has(e)
              ? ((J = !0), e === H)
              : e.type === `mcp-tool-call` &&
                  !e.completed &&
                  O.has(e.invocation.server)
                ? !1
                : (J &&
                    d(e)?.grouping === `groupable` &&
                    !u(e, K[t + 1]) &&
                    (W.add(e), (J = !1)),
                  !0),
          )
        : K;
  n === `latest` && q.push(...x(Y));
  let X = Y.length - 1;
  for (; Y[X]?.type === `mcp-server-elicitation`; ) --X;
  if (!p(Y[X], r)) {
    let e = X;
    for (;;) {
      let n = Y[e];
      if (
        n?.type !== `mcp-server-elicitation` &&
        n?.type !== `subagent-activity` &&
        (n?.type !== `user-message` ||
          n.steeringStatus !== `accepted` ||
          n.codexDelegation == null) &&
        !b(n) &&
        (n?.type !== `reasoning` || !n.completed) &&
        (n?.type !== `exec` || t !== `complete` || !n.parsedCmd.isFinished) &&
        (n?.type !== `dynamic-tool-call` || t !== `complete` || !n.completed)
      )
        break;
      --e;
    }
    let n = Y[e];
    p(n, r) && n.phase === `final_answer` && (X = e);
  }
  let Z = Y[X],
    Q = p(Z, r) ? Z : null,
    re =
      (Q?.content?.trim().length ?? 0) > 0 ||
      Q?.isSkippedCompletion === !0 ||
      !!Q?.structuredOutput;
  if (Q) {
    for (let e of Y.splice(X + 1))
      e.type === `user-message` ? N.push(e) : Y.push(e);
    Y.splice(X, 1);
    let e = Y[X - 1];
    (Q.phase === `final_answer` &&
      e?.type === `assistant-message` &&
      e.phase === `final_answer` &&
      e.searchItemId != null &&
      e.searchItemId === Q.searchItemId &&
      (0, m.default)(e, Q) &&
      Y.splice(X - 1, 1),
      N.push(...q));
  } else Y.push(...q);
  if (N.length > 1) {
    let t = new Set(N);
    N = e.filter((e) => t.has(e));
  }
  let ie = Y[Y.length - 1],
    ae = t !== `in_progress` && !re && T(ie) ? ie : null;
  ae && Y.pop();
  let $ = (0, h.default)(
      [...A].reverse(),
      (e) => e.result?.automationId ?? e.arguments.id ?? e.callId,
    ).reverse(),
    oe =
      Q != null && Q.completed && $.length > 0
        ? { ...Q, automationCitations: $ }
        : Q;
  return {
    userItems: c,
    agentItems: Y,
    toolGroupStartItems: W,
    upNextStatusItem: n === `latest` && t === `in_progress` ? G : null,
    automationUpdateItems: Q == null ? $ : [],
    cloudAutomationItems: j,
    assistantItem: oe,
    currentCommentaryItem: H === Q ? oe : H,
    toolOutputItems: M,
    postAssistantItems: N,
    systemEventItem: ae,
    unifiedDiffItem: l,
    remoteTaskCreatedItems: P,
    personalityChangedItems: F,
    forkedFromConversationItems: I,
    modelChangedItems: L,
    modelReroutedItems: R,
    subagentActivityItemGroups: z,
    todoListItem: f,
    proposedPlanItem: y,
    planImplementationItem: C,
    mcpServerElicitationItems: (0, g.default)(
      E,
      (e, t) =>
        e.elicitation.kind === `connectorAuth` &&
        t.elicitation.kind === `connectorAuth` &&
        ee(e.elicitation.connector, t.elicitation.connector),
    ),
    permissionRequestItems: D,
    approvalItem: o,
    userInputItem: s,
  };
}
function p(e, t) {
  return (
    y(e) &&
    e.delivery !== `async` &&
    e.requestUserInputAsync == null &&
    t?.(e) !== !0
  );
}
var m, h, g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((m = t(n(), 1)),
      (h = t(o(), 1)),
      (g = t(a(), 1)),
      s(),
      c(),
      r(),
      l(),
      (_ = (e) =>
        e.type === `patch` && e.approvalRequestId != null && e.success == null),
      (v = (e) =>
        e.type === `exec` &&
        e.approvalRequestId != null &&
        e.output?.exitCode === void 0),
      (y = (e) => e?.type === `assistant-message`),
      (b = (e) =>
        e?.type === `generated-image` &&
        e.failure?.type === `usageLimitExceeded` &&
        e.failure.limitId === `image_gen`),
      (x = (e) => {
        let t = [];
        for (;;) {
          let n = e[e.length - 1];
          if (n?.type !== `automatic-approval-review`) break;
          (e.pop(), t.push(n));
        }
        return t.reverse();
      }),
      (S = (e) => {
        let t = new Map(),
          n = new Set(),
          r = new Map();
        for (let t of e) {
          if (
            t.type !== `exec` &&
            t.type !== `patch` &&
            t.type !== `mcp-tool-call`
          )
            continue;
          let e = C(t);
          e != null && r.set(e, t.type);
        }
        for (let i of e) {
          let e =
            i.type === `automatic-approval-review` && i.targetItemId != null
              ? r.get(i.targetItemId)
              : void 0;
          if (
            i.type === `automatic-approval-review` &&
            i.targetItemId != null &&
            e != null &&
            (i.status !== `denied` || e !== `mcp-tool-call`)
          ) {
            n.add(i.id);
            let e = t.get(i.targetItemId);
            if (e == null) {
              t.set(i.targetItemId, [i]);
              continue;
            }
            e.push(i);
          }
        }
        return e.flatMap((e) => {
          if (e.type === `automatic-approval-review` && n.has(e.id)) return [];
          let r = C(e),
            i = r == null ? null : (t.get(r) ?? null);
          return i == null ? [e] : [{ ...e, automaticApprovalReviews: i }];
        });
      }),
      (C = (e) =>
        e.type === `exec` || e.type === `patch` || e.type === `mcp-tool-call`
          ? e.type === `exec`
            ? (e.commandExecutionItemId ?? e.callId)
            : e.callId
          : null),
      (w = (e) => {
        switch (e.elicitation.kind) {
          case `userVerification`:
          case `browserAuth`:
          case `formElicitation`:
          case `openaiForm`:
          case `legacyOpenAIForm`:
          case `generic`:
          case `urlAction`:
            return e.elicitation.serverName.trim() || null;
          case `mcpToolCall`:
            return e.elicitation.approval.connector_id;
          case `connectorAuth`:
            return e.elicitation.connector.connector_id;
          case `toolSuggestion`:
          case `unsupportedOpenAIForm`:
            return null;
        }
      }),
      (T = (e) => e?.type === `system-error`));
  }))();
}
export { f as n, E as t };
//# sourceMappingURL=split-items-into-render-groups-2df6825934b5.js.map
