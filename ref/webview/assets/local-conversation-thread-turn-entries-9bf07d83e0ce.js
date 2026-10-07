import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AZ as n,
  C1 as r,
  CFt as i,
  Dxt as a,
  GRt as o,
  Lun as s,
  Lxt as c,
  O5t as l,
  Oxt as u,
  SFt as d,
  Txt as f,
  Uxt as p,
  Vxt as m,
  WRt as h,
  _xt as g,
  gxt as _,
  jZ as v,
  kZ as y,
  vYt as b,
  wFt as x,
  x1 as S,
  xFt as C,
  zxt as w,
} from "./app-shared-122c56612a72.js";
import { AQ as ee, jQ as T, twn as te } from "./app-initial-69cd8dbddec5.js";
import { a as E, i as ne } from "./timestamps-85bd12c0e1b2.js";
import {
  a as D,
  i as O,
  n as re,
  r as ie,
} from "./project-child-elicitations-c94939f9cc63.js";
import { r as k, t as ae } from "./message-handoff-targets-807e154cd670.js";
import {
  c as oe,
  l as se,
  n as A,
  o as j,
  r as M,
  s as N,
} from "./generated-image-output-visibility-cf8c28582744.js";
import {
  n as P,
  t as F,
} from "./split-items-into-render-groups-2df6825934b5.js";
function ce(e) {
  let t = new Map(),
    n;
  for (let r of e) {
    if (!D(r)) continue;
    let e = r.transcriptBlock;
    if (e?.type !== `user-message` && e?.type !== `assistant-message`) continue;
    let i = e.item.searchItemId,
      a = r.replyChain?.id,
      o = a === n;
    if (((n = a), i == null || a == null)) continue;
    let s = t.get(a);
    s == null
      ? t.set(a, { id: a, rootItemId: i, hasInterspersedMessages: !1 })
      : o || (s.hasInterspersedMessages = !0);
  }
  return t;
}
function I(e, t) {
  let n = new Set(
      e.items.flatMap((e) => {
        let n = _(e);
        return n?.messageThreadId === t ? [n.id] : [];
      }),
    ),
    i = r(e, [], {
      includeAeonProjection: !0,
      includeTurnDiff: !1,
      preserveServerUserMessages: !0,
    }),
    a = (i.transcriptItems ?? i.items).filter(
      (e) =>
        (e.type === `user-message` || e.type === `assistant-message`) &&
        e.searchItemId != null &&
        n.has(e.searchItemId),
    );
  return { ...i, items: a, transcriptItems: a };
}
function L() {
  return (L = e(() => {
    (S(), O(), g());
  }))();
}
function le(e, t) {
  let n = null;
  for (let r of e.messageStates.values())
    typeof r == `object` &&
      r.revealAtMs > t &&
      (n = Math.min(n ?? r.revealAtMs, r.revealAtMs));
  return n;
}
function R(e, t, n, r, i, a) {
  if (n == null) return { items: t, hasPendingReply: !1 };
  let { messageStates: o } = n;
  for (let t of e) {
    if (t.type !== `assistant-message` || t.searchItemId == null) continue;
    let e = t.searchItemId,
      i = o.get(e);
    (!a &&
      (t.delivery === `async` ||
        (`aeonSentMessage` in t &&
          t.aeonSentMessage === !0 &&
          c(t) == null))) ||
    (a && !n.hasSeededInitialSnapshot && i == null)
      ? o.set(e, `revealed`)
      : !t.completed && i == null
        ? o.set(e, `pending`)
        : t.completed &&
          (i === `pending` || i == null) &&
          (i !== `pending` && !r
            ? o.set(e, `revealed`)
            : a
              ? o.set(e, {
                  revealAtMs:
                    Date.now() +
                    Math.min(3e3, Math.max(1e3, t.content.trim().length * 5)),
                })
              : o.set(e, `revealing`));
  }
  let s = !1;
  return {
    items: t.flatMap((e) => {
      if (e.type !== `assistant-message` || e.searchItemId == null) return e;
      let t = e.searchItemId,
        n = o.get(t);
      if (n == null || n === `revealed`) return e;
      if (a && (n === `pending` || (typeof n == `object` && n.revealAtMs > i)))
        return ((s = !0), []);
      if (n === `pending`) return e;
      let r = e.onRevealComplete;
      return {
        ...e,
        isRevealPending: () => o.get(t) !== `revealed`,
        onRevealComplete: () => {
          (o.set(t, `revealed`), r?.());
        },
      };
    }),
    hasPendingReply: s,
  };
}
function z() {
  return (z = e(() => {
    w();
  }))();
}
function ue(e, t, n, r, i) {
  let a = new Map();
  for (let t of e) {
    let e = t.type === `mcp-tool-call` ? m(t, n) : null;
    e?.type === `attached-threads` &&
      a.set(
        t,
        e.threads.map(({ threadId: e }) => e),
      );
  }
  let o = j(e, t, new Set(a.keys()), i),
    s = [],
    c = [],
    l = !1,
    u = (e) => ({
      ...e,
      attachedActivityItems: [
        ...(e.attachedActivityItems ?? []),
        ...c.map(({ block: e, threadIds: t }) => ({
          key: `${e.key}:${t.join(`:`)}`,
          item: e.item,
        })),
      ],
    }),
    d = () => {
      (s.push(...c.map(({ block: e }) => e)), (c = []));
    };
  for (let e of o) {
    if (e.type === `activity-item`) {
      let t = a.get(e.item);
      if (t != null) {
        c.push({ block: { ...e, sentAtMs: r }, threadIds: t });
        continue;
      }
    }
    if (c.length === 0) {
      (s.push(e), (l = !1));
      continue;
    }
    let t = s.at(-1);
    e.type === `assistant-message` && (t?.type !== `assistant-message` || l)
      ? (s.push(u(e)), (c = []), (l = !0))
      : t?.type === `assistant-message`
        ? ((s[s.length - 1] = u(t)), (c = []), s.push(e), (l = !1))
        : (d(), s.push(e), (l = !1));
  }
  if (c.length > 0) {
    let e = s.at(-1);
    e?.type === `assistant-message` ? (s[s.length - 1] = u(e)) : d();
  }
  return s;
}
function B() {
  return (B = e(() => {
    (N(), p());
  }))();
}
function de(e) {
  let t = new Set(),
    n = null;
  for (let r = e.length - 1; r >= 0; --r) {
    let i = e[r];
    if (
      i?.status !== `failed` ||
      i.itemsPagination?.hasLoadedOldest === !1 ||
      (i.diff != null && i.diff.length > 0) ||
      (i.params.input.length > 0 && !d(i))
    ) {
      n = null;
      continue;
    }
    let a = i.items.filter((e) => e.type !== `userMessage` || !x(e.content)),
      o = a.at(-2),
      s = a.at(-1),
      c = o?.type === `error` ? H.exec(o.message.trim()) : null;
    if (
      o?.type !== `error` ||
      !o.willRetry ||
      c == null ||
      Number(c[1]) !== Number(c[2]) ||
      s?.type !== `error` ||
      s.willRetry ||
      a
        .slice(0, -1)
        .some(
          (e) =>
            e.type !== `error` || !e.willRetry || !H.test(e.message.trim()),
        ) ||
      (i.turnId != null && h(l(i.params.threadId), i.turnId).length > 0)
    ) {
      n = null;
      continue;
    }
    if (
      n != null &&
      (0, V.default)({ ...n.reconnect, id: o.id }, o) &&
      (0, V.default)({ ...n.terminal, id: s.id }, s)
    ) {
      t.add(i);
      continue;
    }
    n = { reconnect: o, terminal: s };
  }
  return t;
}
var V, H;
function U() {
  return (U = e(() => {
    (C(),
      (V = t(s(), 1)),
      b(),
      i(),
      o(),
      (H = /^Reconnecting(?:\.\.\.)?\s+(\d+)\/(\d+)$/));
  }))();
}
function fe({ previousMarkerSentAtMs: e, sentAtMs: t }) {
  return Number.isFinite(t)
    ? e == null ||
        !Number.isFinite(e) ||
        !W(new Date(e), new Date(t)) ||
        t - e >= G
    : !1;
}
function W(e, t) {
  return (
    e.getFullYear() === t.getFullYear() &&
    e.getMonth() === t.getMonth() &&
    e.getDate() === t.getDate()
  );
}
var G;
function K() {
  return (K = e(() => {
    G = 18e5;
  }))();
}
function pe(e) {
  let t = -1,
    n = !1;
  for (let [r, i] of e.entries()) {
    if (!D(i)) {
      n = !0;
      continue;
    }
    let e = i.transcriptBlock;
    e?.type === `user-message`
      ? ((t = r), (n = !1))
      : (e?.type === `assistant-message` ||
          (e?.type === `activity-item` && u(e.item)) ||
          (e?.type === `generated-images` &&
            e.items.some((e) => e.src != null))) &&
        (n = !0);
  }
  for (let [r, i] of e.entries()) {
    if (!D(i)) continue;
    let a = i.transcriptBlock;
    if (a?.type !== `user-message`) continue;
    let o,
      s = a.item;
    if (
      r === t &&
      !n &&
      i.historyEntityKey != null &&
      s.externalSurface == null &&
      !s.isToolOutput &&
      s.deliveryStatus !== `not-sent` &&
      (u(s) || s.steeringStatus === `pending`)
    ) {
      let e = i.turn?.items.find(
          (e) =>
            s.searchItemId != null &&
            (e.id === s.searchItemId ||
              (e.type === `steeringUserMessage` &&
                e.serverUserMessageId === s.searchItemId)),
        ),
        t = s.steeringStatus == null ? null : (e?.id ?? a.readReceipt?.itemId);
      t !== void 0 &&
        (o = {
          turnKey: {
            hostId: i.hostId,
            threadId: i.conversationId,
            entityKey: i.historyEntityKey,
          },
          itemId: t,
        });
    }
    (0, q.default)(a.readReceipt, o) ||
      (e[r] = { ...i, transcriptBlock: { ...a, readReceipt: o } });
  }
}
var q;
function me() {
  return (me = e(() => {
    ((q = t(s(), 1)), O(), f());
  }))();
}
function he(e, t) {
  for (let n = e.length - 1; n >= 0; --n) {
    let r = e[n];
    if (!D(r)) continue;
    if (r.turn == null && r.turnItemIds?.includes(t)) return r.turnSearchKey;
    let i = r.turn?.items.find((e) => e.id === t);
    if (
      i != null &&
      (r.activitySummaryWithoutAssistant == null || i.type !== `agentMessage`)
    )
      return r.turnSearchKey;
  }
  return null;
}
function J({
  childElicitations: e = [],
  compactAeonAssistantMessageRevealState: t,
  compactAeonRevealTime: n = Date.now(),
  compactAeonTypingEnabled: r = !1,
  completedThreadGoal: i,
  completedThreadGoalTurnKey: o,
  conversationId: s,
  cwd: c,
  generatedImageTurnEntries: l,
  hasInheritedParentTurns: d,
  hideInitialAeonTimestampMarker: f = !1,
  hostId: p,
  isBackgroundSubagentsEnabled: m,
  requestUserInputAsyncUiEnabled: h,
  openAIFormElicitationsEnabled: g = !1,
  isAeonThread: _,
  isCompactAeonTranscriptReady: v = !1,
  isThreadResuming: y = !1,
  isProjectlessConversation: b,
  isReadOnly: x,
  latestLoadedUserTurnId: S,
  modelProvider: C,
  projectlessOutputDirectory: w = null,
  onEditLastTurnMessage: ee,
  onForkTurnMessage: te,
  previousEntries: E,
  renderMcpApps: O,
  resolvedApps: re,
  showFullTranscript: k,
  showInProgressFixedContent: ae,
  showStrictReviewNotices: oe = !1,
  supersededMcpAppWidgetCallIds: se,
  threadHandoffOperation: A,
  visibleSubagentParentThreadId: j,
  renderEntries: M,
}) {
  let N = _ && !k;
  t != null &&
    !N &&
    ((t.hasSeededInitialSnapshot = !1), t.messageStates.clear());
  let P = new Map(E.map((e) => [e.turnKey, e])),
    F = E.filter(D),
    I =
      A == null
        ? null
        : (F.find((e) => e.threadHandoffOperation?.id === A.id)?.turnKey ??
          null),
    L = M;
  if (_ && k) {
    let e = de(
      M.map((e) =>
        !T(e) && `turn` in e && e.requests.length === 0 ? e.turn : null,
      ),
    );
    e.size > 0 && (L = M.filter((t) => !(`turn` in t) || !e.has(t.turn)));
  }
  let R = L.filter((e) => !T(e)),
    z = R.findLast((e) => e.isLatestTurn) ?? R.at(-1),
    ue =
      !k && R.some((e) => e.preserveServerUserMessages)
        ? (0, xe.default)(F, (e) => e.turnSearchKey)
        : null,
    B = ge({
      isAeonThread: _,
      isBackgroundSubagentsEnabled: m,
      requestUserInputAsyncUiEnabled: h,
      previousEntries: F,
      projectlessOutputDirectory: w,
      visibleTurnEntries: l,
    }),
    V = [],
    H = new Map(),
    U = null,
    W = 0,
    G = 0;
  for (let e of L) {
    if (T(e)) {
      let t = P.get(e.turnKey);
      t != null && T(t) && t.estimatedHeightPx === e.estimatedHeightPx
        ? V.push(t)
        : V.push({ ...e, conversationId: s });
      continue;
    }
    let a = e,
      l = a.turnId,
      u = {
        timestampSeparatorAtMs: null,
        aeonThreadTimestampMarkerSentAtMs: null,
        conversationId: s,
        cwd: c,
        historyEntityKey: a.historyEntityKey,
        hostId: p,
        isAeonThread: _,
        isLatestTurn: a.isLatestTurn,
        isMostRecentTurn: a === z,
        isWorkStatusLoading: y && a === z,
        isReadOnly: x,
        showStrictReviewNotices: oe,
        totalTurnCount: R.length,
        turnNumber: G + 1,
        isProjectlessConversation: b,
        latestLoadedUserTurnId: S,
        modelProvider: C,
        projectlessOutputDirectory: w,
        onEditLastTurnMessage: ee,
        onForkTurnMessage: te,
        completedThreadGoal: o === a.turnSearchKey ? i : null,
        generatedImages: B,
        parentThreadAttachmentSourceConversationId:
          G === 0 && d && j != null ? j : void 0,
        preserveServerUserMessages: a.preserveServerUserMessages,
        renderMcpApps: O,
        requests: a.requests,
        resolvedApps: re,
        showFullTranscript: k,
        showInProgressFixedContent: ae && a === z,
        supersededMcpAppWidgetCallIds: se,
        turnId: l,
        turnKey:
          a.historyPositionKey ??
          (l == null ? a.turnSearchKey : `history-content:turn:${l}`),
        turnSearchKey: a.turnSearchKey,
        turn: `turn` in a ? a.turn : void 0,
        isBackgroundSubagentsEnabled: m,
        requestUserInputAsyncUiEnabled: h,
      },
      f =
        !k && a.preserveServerUserMessages
          ? _e({
              baseTurnEntry: u,
              collapseActivityBeforeAssistant: !1,
              compactAeonAssistantMessageRevealState: t,
              compactAeonRevealTime: n,
              compactAeonTypingEnabled: r,
              openAIFormElicitationsEnabled: g,
              previousEntries: ue?.[u.turnSearchKey],
              hasPreviousBlock: (e) =>
                P.has(`${u.turnSearchKey}:transcript:${e}`),
            })
          : [u];
    f.length > 0 && (W += 1);
    for (let e of f) ((U = e.turnKey), H.set(V.length, W), V.push(e));
    G += 1;
  }
  let K = V.some((e) => D(e) && e.isLatestTurn === !0),
    q = I != null && V.some((e) => D(e) && e.turnKey === I) ? I : U,
    me = ne(
      V.map((e) => {
        if (
          !D(e) ||
          e.isAeonThread ||
          e.preserveServerUserMessages ||
          e.turn == null
        )
          return null;
        let { turn: t } = e,
          n = [];
        return (
          t.params.input.length > 0 &&
            n.push({ role: `user`, sentAtMs: t.turnStartedAtMs }),
          t.items.some((e) => e.type === `agentMessage`) &&
            n.push({
              role: `assistant`,
              sentAtMs: t.finalAssistantStartedAtMs,
            }),
          n
        );
      }),
    ),
    he = _ ? ce(V) : null,
    J = null,
    Y = null,
    X = null,
    be;
  for (let [e, t] of V.entries()) {
    if (T(t)) {
      ((Y = null), (X = null));
      continue;
    }
    if (!D(t)) continue;
    let n = P.get(t.turnKey),
      i = null,
      o = t.transcriptBlock,
      s;
    if (N) {
      let e = X;
      ((o?.type === `user-message` || o?.type === `activity-item`) && u(o.item)
        ? (e =
            o.item.type === `user-message`
              ? (o.item.externalSurface ?? null)
              : null)
        : o?.type === `assistant-message` &&
          (o.item.externalDelivery?.state === `sent` ||
            o.item.externalDelivery?.state === `accepted`) &&
          o.item.externalDelivery.provider !== `tibro` &&
          (e = o.item.externalDelivery.provider),
        (e === `imessage` || e === `rcs`) && (e = `phone`),
        e !== X && ((s = e), (X = e)));
    }
    if (
      _ &&
      (o?.type === `assistant-message` ||
        o?.type === `user-message` ||
        (o?.type === `activity-item` && J == null))
    ) {
      let e =
        o.type === `activity-item`
          ? o.sentAtMs
          : (o.item.sentAtMs ?? t.aeonThreadTimestampFallbackMs);
      if (e != null && Number.isFinite(e)) {
        let t = J == null;
        (t && (J = e),
          (i =
            !(f && t) && fe({ previousMarkerSentAtMs: Y, sentAtMs: e })
              ? e
              : null),
          !(f && t) &&
            i == null &&
            n != null &&
            D(n) &&
            n.aeonThreadTimestampMarkerSentAtMs === e &&
            (i = n.aeonThreadTimestampMarkerSentAtMs),
          (t || i != null) && (Y = e));
      }
    }
    let c = H.get(e);
    if (c == null) continue;
    let l = V[e - 1],
      d = l != null && D(l) ? l.transcriptBlock : void 0,
      p = l != null && D(l) ? l.replyChain?.id : void 0,
      m =
        N && i == null && s === void 0 ? ve(o, t.replyChain?.id, d, p) : void 0;
    N &&
      r &&
      o == null &&
      (t.turnState?.hasPendingAssistantReply || t.turnState?.items.some(a)) &&
      (m = 0);
    let h = t.isLatestTurn === !0 || (!K && c === W),
      g = t.replyChain != null && t.replyChain.id !== be;
    (o?.type === `user-message` || o?.type === `assistant-message`) &&
      (be = t.replyChain?.id);
    let v =
        t.historyEntityKey != null &&
        !t.isAeonThread &&
        !t.preserveServerUserMessages &&
        t.turnState == null &&
        t.transcriptBlock == null,
      y = {
        ...t,
        turn: v ? void 0 : t.turn,
        turnItemIds: v ? t.turn?.items.map((e) => e.id) : void 0,
        turnStatus: v ? t.turn?.status : void 0,
        replyChain: t.replyChain == null ? void 0 : he?.get(t.replyChain.id),
        showReplyQuote: g,
        gapBeforePx: m,
        timestampSeparatorAtMs: me[e] ?? null,
        aeonThreadTimestampMarkerSentAtMs: i,
        aeonChannelChange: s,
        isMostRecentTurn: h,
        showInProgressFixedContent: ae && h,
        threadHandoffOperation: t.turnKey === q ? (A ?? void 0) : void 0,
        totalTurnCount: W,
        turnNumber: c,
      };
    V[e] = n != null && D(n) && ye(n, y) ? n : y;
  }
  N &&
    v &&
    (!r || V.length > 0) &&
    t != null &&
    (t.hasSeededInitialSnapshot = !0);
  let Z = V;
  return (
    _ && (Z = ie(V, E, e, !N || v)),
    N && pe(Z),
    {
      entries: E.length !== Z.length || Z.some((e, t) => E[t] !== e) ? Z : E,
      initialAeonMessageSentAtMs: J,
      latestRenderedTurnKey: U,
      nextCompactAeonRevealAt: r && t != null ? le(t, n) : null,
    }
  );
}
function ge({
  isAeonThread: e,
  isBackgroundSubagentsEnabled: t,
  requestUserInputAsyncUiEnabled: i,
  previousEntries: a,
  projectlessOutputDirectory: o,
  visibleTurnEntries: s,
}) {
  let c = a[0]?.generatedImages,
    l = s.flatMap(({ preserveServerUserMessages: a, requests: s, turn: c }) => {
      if (!c.items.some((e) => e.type === `imageGeneration` && e.src != null))
        return [];
      let l = r(c, s, {
          includeAeonProjection: e || a,
          isBackgroundSubagentsEnabled: t,
          requestUserInputAsyncUiEnabled: i,
          preserveServerUserMessages: a,
        }),
        { assistantItem: u, toolOutputItems: d } = P(l.items, l.status, `all`),
        f = y(
          n({
            assistantContent: u?.content ?? null,
            projectlessOutputDirectory: o,
            turn: l,
          }),
        );
      return (
        A({
          completedImages: d.filter((e) => e.src != null),
          endResourcePaths: f,
          pendingPlaceholderCount: 0,
        })?.images ?? []
      );
    });
  return (0, Z.default)(c, l) ? c : l;
}
function _e({
  baseTurnEntry: e,
  collapseActivityBeforeAssistant: t,
  compactAeonAssistantMessageRevealState: n,
  compactAeonRevealTime: i,
  compactAeonTypingEnabled: o,
  hasPreviousBlock: s,
  openAIFormElicitationsEnabled: c,
  previousEntries: u,
}) {
  let f = { ...e, renderMcpApps: void 0 },
    p = u?.[0];
  if (
    u != null &&
    p != null &&
    !p.turnState?.hasPendingAssistantReply &&
    p.isLatestTurn === e.isLatestTurn &&
    (e.turn == null
      ? e.isAeonThread && u.every((e) => e.transcriptBlock != null)
      : p.turn === e.turn &&
        p.requests === e.requests &&
        p.isAeonThread === e.isAeonThread &&
        p.showFullTranscript === e.showFullTranscript &&
        p.preserveServerUserMessages === e.preserveServerUserMessages &&
        p.isBackgroundSubagentsEnabled === e.isBackgroundSubagentsEnabled &&
        p.requestUserInputAsyncUiEnabled === e.requestUserInputAsyncUiEnabled &&
        p.modelProvider === e.modelProvider &&
        p.showStrictReviewNotices === e.showStrictReviewNotices &&
        !(u.every((e) => e.transcriptBlock == null) && d(e.turn)))
  )
    return u.map((e) => ({
      ...f,
      estimatedHeightPx: e.estimatedHeightPx,
      minHeightPx: e.minHeightPx,
      includeTranscriptTurnExtras: e.includeTranscriptTurnExtras,
      transcriptBlock: e.transcriptBlock,
      replyChain: e.replyChain,
      aeonThreadTimestampFallbackMs: e.aeonThreadTimestampFallbackMs,
      turnKey: e.turnKey,
      turnState: e.turnState,
    }));
  if (e.turn == null) return [e];
  if (e.turn.itemsPagination?.summaryItemIds?.length === 0)
    return [{ ...f, minHeightPx: $ }];
  let m = d(e.turn),
    h = r(e.turn, e.requests, {
      includeAeonProjection: e.isAeonThread || e.preserveServerUserMessages,
      isLatestTurn: e.isLatestTurn,
      isBackgroundSubagentsEnabled: e.isBackgroundSubagentsEnabled,
      openAIFormElicitationsEnabled: c,
      requestUserInputAsyncUiEnabled: e.requestUserInputAsyncUiEnabled,
      preserveServerUserMessages: e.preserveServerUserMessages,
      showStrictReviewNotices: e.showStrictReviewNotices,
    }),
    g = oe(
      h.items,
      e.isAeonThread || (e.preserveServerUserMessages && !t),
      e.showFullTranscript,
      {
        hostId: e.hostId,
        computerHandoffsByItemId: e.isAeonThread
          ? ae(l(e.turn.params.threadId), e.turn.items).byItemId
          : void 0,
        hideIncompleteAeonAssistantMessages:
          e.isAeonThread && !e.showFullTranscript,
        projectAeonUserMessageReactions: !1,
      },
    ),
    { items: v, hasPendingReply: y } =
      e.isAeonThread && !e.showFullTranscript
        ? R(
            h.items,
            g,
            n,
            n?.hasSeededInitialSnapshot === !0 &&
              e.isMostRecentTurn &&
              (u == null || u.some((e) => e.turn?.status === `inProgress`)),
            i,
            o,
          )
        : { items: g, hasPendingReply: !1 },
    b = e.isAeonThread
      ? { ...h, transcriptItems: v, hasPendingAssistantReply: y }
      : h,
    x = e.isAeonThread
      ? ue(v, t, e.hostId, e.turn.turnStartedAtMs, u == null ? void 0 : s)
      : j(v, t, void 0, u == null ? void 0 : s),
    S = e.isAeonThread
      ? new Map(
          e.turn.items.flatMap((e) => {
            let t = _(e);
            return t == null
              ? []
              : [
                  [
                    t.id,
                    {
                      id: t.messageThreadId,
                      rootItemId: t.id,
                      hasInterspersedMessages: !1,
                    },
                  ],
                ];
          }),
        )
      : null;
  if (x.length === 0) {
    if (e.isAeonThread && e.turn.itemsPagination?.hasLoadedOldest === !1)
      return [
        {
          ...f,
          minHeightPx:
            e.turn.itemsPagination.summaryItemIds == null ? void 0 : $,
          turnState: b,
        },
      ];
    if (e.isAeonThread && !e.showFullTranscript && o && (y || h.items.some(a)))
      return [{ ...f, turnState: b }];
    let t =
      e.requests.length > 0 ||
      (e.turn.status === `inProgress` &&
        h.items.some(
          (e) =>
            e.type === `turn-diff` ||
            (e.type === `todo-list` && e.plan.length > 0),
        ));
    return m ||
      (e.isAeonThread &&
        !t &&
        v.every((e) => e.type === `turn-diff`) &&
        (e.turn.params.input.length === 0 ||
          h.items.some(
            (e) => e.type === `external-event` && !e.subscriptionEnded,
          )))
      ? []
      : [{ ...f, turnState: b }];
  }
  let C = x.findIndex(
    (e) => e.type === `assistant-message` || e.type === `user-message`,
  );
  return x.map((t, n) => ({
    ...f,
    replyChain:
      (t.type === `assistant-message` || t.type === `user-message`) &&
      t.item.searchItemId != null
        ? S?.get(t.item.searchItemId)
        : void 0,
    turnKey: `${e.turnSearchKey}:transcript:${t.key}`,
    turnState: b,
    aeonThreadTimestampFallbackMs:
      e.isAeonThread && n === C ? e.turn?.turnStartedAtMs : void 0,
    estimatedHeightPx: be(t),
    transcriptBlock: t,
    includeTranscriptTurnExtras: n === x.length - 1,
  }));
}
function ve(e, t, n, r) {
  if (
    (e?.type !== `assistant-message` && e?.type !== `user-message`) ||
    (n?.type !== `assistant-message` && n?.type !== `user-message`)
  )
    return;
  if ((t == null || t !== r) && e.type !== n.type) return De;
  let i = e.item.sentAtMs,
    a = n.item.sentAtMs;
  if (!(i != null && a != null && i - a > Oe))
    return e.type === `user-message` && e.item.externalSurface != null
      ? Ee
      : Te;
}
function ye(e, t) {
  return (
    e.gapBeforePx === t.gapBeforePx &&
    e.minHeightPx === t.minHeightPx &&
    e.timestampSeparatorAtMs === t.timestampSeparatorAtMs &&
    e.aeonThreadTimestampMarkerSentAtMs ===
      t.aeonThreadTimestampMarkerSentAtMs &&
    e.aeonThreadTimestampFallbackMs === t.aeonThreadTimestampFallbackMs &&
    e.aeonChannelChange === t.aeonChannelChange &&
    (0, Z.default)(e.replyChain, t.replyChain) &&
    e.showReplyQuote === t.showReplyQuote &&
    e.conversationId === t.conversationId &&
    e.activitySummaryWithoutAssistant === t.activitySummaryWithoutAssistant &&
    e.hideUserMessageActions === t.hideUserMessageActions &&
    e.voiceWorkActivity === t.voiceWorkActivity &&
    e.cwd === t.cwd &&
    e.historyEntityKey === t.historyEntityKey &&
    e.hostId === t.hostId &&
    e.isAeonThread === t.isAeonThread &&
    e.isLatestTurn === t.isLatestTurn &&
    e.isMostRecentTurn === t.isMostRecentTurn &&
    e.isWorkStatusLoading === t.isWorkStatusLoading &&
    (e.turnId == null ||
      (e.latestLoadedUserTurnId == null
        ? e.isMostRecentTurn
        : e.turnId === e.latestLoadedUserTurnId) ===
        (t.latestLoadedUserTurnId == null
          ? t.isMostRecentTurn
          : t.turnId === t.latestLoadedUserTurnId)) &&
    e.isReadOnly === t.isReadOnly &&
    e.totalTurnCount === t.totalTurnCount &&
    e.turnNumber === t.turnNumber &&
    e.isProjectlessConversation === t.isProjectlessConversation &&
    e.modelProvider === t.modelProvider &&
    e.onEditLastTurnMessage === t.onEditLastTurnMessage &&
    e.onForkTurnMessage === t.onForkTurnMessage &&
    e.completedThreadGoal === t.completedThreadGoal &&
    e.generatedImages === t.generatedImages &&
    e.parentThreadAttachmentSourceConversationId ===
      t.parentThreadAttachmentSourceConversationId &&
    e.preserveServerUserMessages === t.preserveServerUserMessages &&
    e.renderMcpApps === t.renderMcpApps &&
    e.requests === t.requests &&
    e.resolvedApps === t.resolvedApps &&
    e.showFullTranscript === t.showFullTranscript &&
    e.showInProgressFixedContent === t.showInProgressFixedContent &&
    e.threadHandoffOperation === t.threadHandoffOperation &&
    Y(e.supersededMcpAppWidgetCallIds, t.supersededMcpAppWidgetCallIds) &&
    e.turn?.status === t.turn?.status &&
    e.turnStatus === t.turnStatus &&
    (0, Z.default)(e.turnItemIds, t.turnItemIds) &&
    (e.turn === t.turn ||
      (t.historyEntityKey != null &&
        e.turnState == null &&
        t.turnState == null &&
        e.turn?.items.length === t.turn?.items.length &&
        e.turn?.items.every((e, n) => e.id === t.turn?.items[n]?.id) === !0)) &&
    e.turnId === t.turnId &&
    e.turnKey === t.turnKey &&
    e.turnSearchKey === t.turnSearchKey &&
    e.turnState?.transcriptItems === t.turnState?.transcriptItems &&
    X(e.transcriptBlock, t.transcriptBlock) &&
    e.includeTranscriptTurnExtras === t.includeTranscriptTurnExtras &&
    e.isBackgroundSubagentsEnabled === t.isBackgroundSubagentsEnabled &&
    e.requestUserInputAsyncUiEnabled === t.requestUserInputAsyncUiEnabled
  );
}
function Y(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (let n of e) if (!t.has(n)) return !1;
  return !0;
}
function X(e, t) {
  if (e == null || t == null) return e === t;
  if (e.type !== t.type || e.key !== t.key) return !1;
  if (e.type !== `assistant-message` || t.type !== `assistant-message`)
    return !0;
  if (!(0, Z.default)(e.item.computerHandoff, t.item.computerHandoff))
    return !1;
  let n = e.attachedActivityItems ?? [],
    r = t.attachedActivityItems ?? [];
  return n.length === r.length && n.every(({ key: e }, t) => e === r[t]?.key);
}
function be(e) {
  switch (e.type) {
    case `agent-activity`:
      return Q;
    case `activity-item`:
      return Se;
    case `assistant-message`:
      return $ + (e.attachedActivityItems?.length ?? 0) * Q;
    case `generated-images`:
      return Ce;
    case `user-message`:
      return we;
  }
}
var xe, Z, Q, Se, $, Ce, we, Te, Ee, De, Oe;
function ke() {
  return (ke = e(() => {
    (C(),
      (xe = t(te(), 1)),
      (Z = t(s(), 1)),
      b(),
      E(),
      N(),
      se(),
      z(),
      B(),
      U(),
      K(),
      f(),
      k(),
      me(),
      L(),
      g(),
      re(),
      M(),
      S(),
      v(),
      ee(),
      O(),
      F(),
      (Q = 48),
      (Se = 96),
      ($ = 144),
      (Ce = 180),
      (we = 128),
      (Te = 4),
      (Ee = 12),
      (De = 32),
      (Oe = 6e4));
  }))();
}
export { I as a, ke as i, ge as n, L as o, he as r, J as t };
//# sourceMappingURL=local-conversation-thread-turn-entries-9bf07d83e0ce.js.map
