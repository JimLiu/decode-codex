import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $St as r,
  BPt as i,
  Bvt as a,
  Cen as o,
  EAt as s,
  Fpt as ee,
  GJt as c,
  Gjt as l,
  Gvt as te,
  HE as u,
  KJt as d,
  KSt as ne,
  Kjt as re,
  RSt as f,
  Rpt as p,
  Sen as m,
  T0t as ie,
  V0t as ae,
  VE as oe,
  Wjt as h,
  YSt as se,
  Yjt as ce,
  ZRt as g,
  Zft as _,
  Zjt as v,
  cdn as y,
  cft as b,
  dkt as x,
  f7t as le,
  ikt as ue,
  jjt as S,
  k7t as C,
  kjt as w,
  ldn as de,
  lkt as T,
  m9t as fe,
  mkt as pe,
  vYt as E,
  zPt as D,
} from "./app-shared-122c56612a72.js";
import {
  $Et as me,
  $bn as he,
  AAt as ge,
  AOt as _e,
  BAn as O,
  BEt as ve,
  BOt as ye,
  C6t as be,
  CDn as k,
  COt as xe,
  DAt as A,
  DDn as Se,
  GOt as Ce,
  HOt as we,
  Hcn as Te,
  IDt as j,
  JOt as Ee,
  Jkt as De,
  Jxn as Oe,
  KOt as ke,
  Kkn as M,
  LDt as Ae,
  Lkn as je,
  NOt as Me,
  Nbn as Ne,
  Nkn as N,
  ODn as P,
  QEt as Pe,
  SAn as F,
  SDn as Fe,
  SDt as I,
  SOt as L,
  SSn as Ie,
  Sfn as R,
  T6t as Le,
  TSn as Re,
  UEt as z,
  UOt as B,
  Ubn as V,
  Ucn as H,
  VOt as U,
  Vkn as ze,
  WOt as Be,
  Wxn as W,
  XAt as G,
  XEt as Ve,
  Xbn as He,
  Xkt as Ue,
  YOt as K,
  Ykt as q,
  ZEt as We,
  Zkt as Ge,
  _An as Ke,
  _At as qe,
  _xn as Je,
  bAn as Ye,
  bOt as J,
  bcn as Xe,
  cSn as Ze,
  dSn as Qe,
  dbt as $e,
  dcn as et,
  dkt as tt,
  eAt as nt,
  eDt as rt,
  fSn as it,
  fbt as at,
  fcn as ot,
  gAt as st,
  gDn as Y,
  gSn as ct,
  hAt as lt,
  hDn as ut,
  hxn as dt,
  iAn as ft,
  jAn as pt,
  kAn as mt,
  kbn as ht,
  lSn as gt,
  lpn as _t,
  mAt as vt,
  mSn as yt,
  mpn as bt,
  nAt as xt,
  ngn as St,
  oAn as X,
  oDt as Ct,
  p8t as wt,
  pSn as Tt,
  pxn as Et,
  qOt as Dt,
  sDt as Ot,
  sSn as kt,
  tAt as At,
  tDt as jt,
  tgn as Mt,
  uAn as Nt,
  uSn as Z,
  ukt as Pt,
  upn as Ft,
  v3t as It,
  vAn as Lt,
  vSn as Rt,
  vxn as zt,
  w6t as Bt,
  wSn as Vt,
  wfn as Ht,
  xDt as Ut,
  xOt as Wt,
  y3t as Q,
  yAn as Gt,
  zAn as Kt,
  zEt as qt,
  zkn as $,
} from "./app-initial-69cd8dbddec5.js";
async function Jt(e, t, n) {
  let r = ae(),
    i = () => r.resolve(!1),
    a = e.get(x),
    o = e.watch((i) => {
      let o = i.get(x),
        s =
          o.userId !== a.userId ||
          o.accountId !== a.accountId ||
          o.authenticatedAccountId !== a.authenticatedAccountId ||
          o.authMethod !== a.authMethod,
        ee = i.get(X, t) != null || i.get(Xe, t) || i.get(F, t) || i.get(N, t);
      s || n.aborted
        ? r.resolve(!1)
        : ee
          ? (Pe(e, t, null), r.resolve(!1))
          : Yt(i, t) && r.resolve(!0);
    });
  n.addEventListener(`abort`, i, { once: !0 });
  try {
    return await r.promise;
  } finally {
    (o(), n.removeEventListener(`abort`, i));
  }
}
function Yt(e, t) {
  let n = e.get(M, t),
    r = e.get($, t);
  if (n == null || r == null) return !1;
  let i = f({ mapping: n, current_node: r })[0];
  return i?.author.role === `user` && i.id != null;
}
function Xt() {
  return (Xt = e(() => {
    (E(), pe(), H(), W(), jt());
  }))();
}
async function Zt(e, t, n, r = new AbortController().signal) {
  if (
    (!Yt(e, t) &&
      !(await Jt(e, t, AbortSignal.any([r, AbortSignal.timeout(tn)])))) ||
    r.aborted ||
    e.get(Xe, t)
  )
    return;
  let i = e.get(M, t),
    a = e.get($, t);
  i != null &&
    a != null &&
    (await Qt(
      e,
      {
        ...e.query.getData(ht, t),
        conversation_id: t,
        current_node: a,
        mapping: i,
        conversation_origin: e.get(je, t),
      },
      r,
      n,
    ));
}
async function Qt(e, t, s, c) {
  let l = e.get(_),
    te = e.get(ue),
    u = e.get(T),
    d = t.conversation_id;
  if ($t(e, d) || (c == null && Ft(e, d))) return t;
  let p = Ve(e, t.is_temporary_chat === !0),
    m = f(t),
    h = m[0];
  if (
    h?.author.role !== `user` ||
    h.id == null ||
    t.is_read_only === !0 ||
    s.aborted
  )
    return t;
  let g = rt(e, d, h.id, t.is_temporary_chat === !0),
    v = c ?? g?.voiceContinuation,
    y = new Set(Object.keys(t.mapping));
  for (let e of m) e.id != null && e !== h && !e.end_turn && y.delete(e.id);
  if (
    v == null &&
    t.async_status !== Ke.STREAMING &&
    m.at(-1)?.author.role !== `user` &&
    (t.async_status === Ke.UNREAD || m.at(-1)?.end_turn === !0)
  )
    return t;
  let b = g?.turnTraceId ?? o(),
    le = me(e, h.id, t.is_temporary_chat === !0, b),
    S = e.get(Fe);
  if (v == null) {
    let n = new AbortController(),
      r = AbortSignal.any([s, n.signal, AbortSignal.timeout(tn)]),
      i = e.watch((e) => {
        let { get: r } = e,
          i = r(M, d),
          a = i == null ? null : f({ mapping: i, current_node: r($, d) });
        (r(ue) !== te ||
          r(T) !== u ||
          r(Xe, d) ||
          $t(e, d) ||
          r(ft, d) === `streaming` ||
          Ft(e, d) ||
          a?.[0]?.id !== h.id ||
          !a?.some(({ id: e }) => e === t.current_node)) &&
          n.abort();
      });
    try {
      if (r.aborted) return t;
      let { status: n } = await a.safeGet(
        `/conversation/{conversation_id}/stream_status`,
        {
          parameters: { path: { conversation_id: d } },
          additionalHeaders: b == null ? void 0 : { "x-oai-turn-trace-id": b },
          signal: r,
        },
      );
      if (r.aborted) return t;
      if (n === `COMPLETE`) {
        let n = await He(e, d, {
          additionalHeaders: b == null ? void 0 : { "x-oai-turn-trace-id": b },
          signal: r,
        });
        if (!r.aborted) {
          (kt(e, n, { mergeActiveBranch: !0 }), tt(e, d));
          let t = f(n);
          !r.aborted &&
            t[0]?.id === h.id &&
            xe({
              scope: e,
              conversationOrigin: n.conversation_origin,
              isTemporaryChat: n.is_temporary_chat === !0,
              messages: t,
              threadId: d,
            });
          let i = n.mapping[n.current_node]?.message;
          return (
            !r.aborted &&
              i?.id === h.id &&
              i.author.role === `user` &&
              i.status != null &&
              !se(i) &&
              !Object.hasOwn(i.metadata ?? {}, `voice_mode_message`) &&
              !Je(e).getState().isVoiceModeActive &&
              n.is_read_only !== !0 &&
              n.conversation_origin !== `tpp` &&
              n.conversation_origin !== `flora` &&
              !Gt(n.async_status) &&
              e.get($, d) === n.current_node &&
              !Nt(e.get(ft, d)) &&
              ct(e, d, h.id),
            n
          );
        }
        return t;
      }
      if (n !== `IS_STREAMING` && n !== `FAILURE`) return t;
    } catch (e) {
      return (
        r.aborted ||
          de.debug(`chatgpt_conversation_resume_status_unavailable`, {
            safe: {},
            sensitive: { conversationId: d, error: e },
          }),
        t
      );
    } finally {
      i();
    }
  }
  let C = ae(),
    pe = performance.now(),
    E = o();
  Et(e, d, E);
  let D = t.default_model_slug,
    he = D == null ? void 0 : e.query.getData(Ne)?.modelConfigBySlug?.[D],
    O = {
      conversationId: d,
      id: h.id,
      isTemporaryChat: t.is_temporary_chat === !0,
      model: t.default_model_slug ?? `auto`,
      requestProductExperience:
        v?.requestProductExperience ??
        Dt(t.conversation_origin, he?.isWorkModeModel),
      resumeAttemptCount: 0,
      serverConversationId: d,
      serverMetadata: null,
      systemHints: ne(h.metadata?.system_hints),
      successfulResumeCount: 0,
      totalResumeAttemptCount: 0,
      turnSessionId: o(),
      turnTraceId: b,
    },
    k = !1,
    A,
    j = {},
    je = 0,
    Me = new Set(),
    N = null,
    P = !1,
    F = !1,
    I = !1,
    L = t.current_node,
    R = new Ut(
      e,
      d,
      h.id,
      O.turnSessionId,
      async () => {
        if (e.get(X, d) != null)
          throw Error(
            e.get(i).formatMessage({
              id: `chatgpt.editParagen.waitForResponse`,
              defaultMessage: `Wait for this response to finish before sending another message`,
              description: `Composer error when the current response cannot be stopped for a follow-up because its original request identity is unavailable`,
            }),
          );
      },
      t.conversation_origin !== `tpp` && t.conversation_origin !== `flora`,
    ),
    z,
    B = () => !P && e.get(X, d) === N,
    V = !1,
    H = new Map(),
    U = (t) => {
      n(e, It, {
        conversationId: d,
        turnTraceId: b,
        requestId: Ee(O, j),
        result: t,
        isResume: !0,
      });
    },
    W = (t) => {
      n(
        e,
        Bt,
        Ce({
          isResume: O.totalResumeAttemptCount > 0,
          record: O,
          streamProtocol: `sse`,
          turnCompletionStatus: t,
        }),
      );
    },
    G = (t) => {
      let r = t.responseStatus,
        i = ye(t, r);
      n(
        e,
        Le,
        ke({
          errorCode: r != null && r >= 300 ? r : void 0,
          errorMessage: i.errorReason,
          errorReason: i.errorReason,
          errorType: i.errorType,
          offset: je,
          record: O,
        }),
      );
    },
    K = (0, en.default)(
      () => {
        ((!P || R.acceptsFinalMetadata()) &&
          fe(e, () => {
            for (let { update: t, isInput: n } of H.values()) {
              let r = R.messagePlacement(t, n);
              R.accepts(t) &&
                r != null &&
                (Ze({
                  scope: e,
                  conversationId: d,
                  message: t.message,
                  preserveCurrentTurn:
                    r.keepCurrentNode || (!B() && !R.acceptsFinalMetadata()),
                  fallbackParentId:
                    B() || R.acceptsFinalMetadata() ? void 0 : L,
                }),
                (L = t.message.id ?? L),
                R.messageApplied(t.message));
            }
          }),
          H.clear());
      },
      50,
      { leading: !0, maxWait: 50 },
    ),
    q = () => {
      if ((K.flush(), K.cancel(), z?.(), P)) return;
      let n = B();
      (n && tt(e, d),
        (P = !0),
        Y(),
        C.resolve(void 0),
        R.finish(!0),
        Z(e, d, b),
        N != null && Ge(N),
        k ||
          G({
            result: `error`,
            error: `empty_response`,
            errorReason: `empty_response`,
          }),
        U(
          k
            ? Q.CHATGPT_CONVERSATION_STREAM_COMPLETION_RESULT_SUCCESS
            : Q.CHATGPT_CONVERSATION_STREAM_COMPLETION_RESULT_ERROR,
        ),
        k && W(be.CHATGPT_TURN_COMPLETION_STATUS_SUCCESS),
        n &&
          (k &&
            xe({
              scope: e,
              conversationOrigin: t.conversation_origin,
              isTemporaryChat: t.is_temporary_chat === !0,
              messages: f({
                current_node: L,
                mapping: e.get(M, d) ?? t.mapping,
              }),
              threadId: d,
              turnId: O.serverMetadata?.turn_exchange_id ?? void 0,
            }),
          Qe({ scope: e, conversationId: d, markUnread: !F }),
          F ||
            e.get(et)?.complete({
              conversationId: d,
              isTemporaryChat: t.is_temporary_chat === !0,
            }),
          p(d),
          yt(e, d, E)));
    },
    We = () =>
      v != null &&
      !I &&
      nt(e.get(Mt, d), h.id ?? null, y)?.outcome !== `success`,
    qe = (t, n = !1) => {
      e.get(Kt).log(
        we({
          diagnostics: t.diagnostics ?? ce(t.error),
          record: O,
          isAuthenticated: e.get(x).authMethod === `chatgpt`,
          isTerminalPollingError: n,
        }),
      );
    },
    J = (t, n = !1, r) => {
      if ((K.flush(), K.cancel(), z?.(), P)) return;
      let i = B();
      (i && tt(e, d),
        (P = !0),
        Y(),
        C.resolve(void 0),
        R.finish(!1),
        Z(e, d, b),
        N != null && Ge(N));
      let a = {
        result: `error`,
        error: t.error,
        isNetworkError: t.errorKind === `network`,
        responseStatus: t.responseStatus,
      };
      if (
        (r != null &&
          (a.errorReason =
            r === `unconfirmed` ? `recovery_unconfirmed` : `recovery_terminal`),
        G(a),
        U(Q.CHATGPT_CONVERSATION_STREAM_COMPLETION_RESULT_ERROR),
        qe(t, n),
        !i)
      )
        return;
      let o = Ct(t);
      (o != null && Ht(e, d, o),
        Tt({
          scope: e,
          conversationId: d,
          error: mt(t.error, `Unknown error`),
          canRetry: t.canRetry,
          isTerminalPollingError: n,
          recoveryOutcome: r,
          paragenPromptMessageId: A,
          errorMetadata: _e({
            completion: a,
            errorCode: t.errorCode,
            messageId: e.get($, d),
            record: O,
            responseHeaders: j,
          }),
        }),
        yt(e, d, E));
    },
    $e = (n) => {
      if ((K.flush(), !B())) {
        J(n);
        return;
      }
      (qe(n),
        xt({
          scope: e,
          productExperience: O.serverMetadata?.product_experience,
          conversationOrigin: t.conversation_origin,
          isCurrent: B,
          conversationId: d,
          error: n,
          expectedMessageId: h.id ?? null,
          previousMessageIds: y,
          requireWorkFinal: v != null && !I,
          messages: f({
            current_node: e.get($, d),
            mapping: e.get(M, d) ?? t.mapping,
          }),
          model: t.default_model_slug ?? `auto`,
          turnTraceId: b,
          onRecoveredMessage: (e) => {
            L = e.id ?? L;
          },
          onComplete: (e) => {
            e === `success` ? ((k = !0), q()) : J(n, !0, e);
          },
          onError: (e) => J(e, !0),
        }));
    },
    ot = () => {
      (Y(!0),
        (c == null || !s.aborted) && K.flush(),
        K.cancel(),
        H.clear(),
        (P = !0),
        C.resolve(void 0),
        R.finish(!1),
        Z(e, d, b),
        z?.());
    };
  Vt(e, d, b);
  let Y = ve(e, d, O.turnSessionId, {
    promptSentAtMs: pe,
    submitSurface: qt.ROOT,
  });
  (Re({ scope: e, conversationId: d, streamRequestId: null }),
    R.start(),
    gt(e, {
      conversationId: d,
      isTemporaryChat: t.is_temporary_chat === !0,
      promptMessageId: h.id,
      requestId: E,
      requestModel: t.default_model_slug ?? `auto`,
      systemHints: Te(e.get, d),
    }));
  try {
    (Pe(e, d, h.id),
      (N = S.resumeCompletionStream({
        topicId: v?.topicId,
        conduitToken:
          v?.resumeToken ?? rt(e, d, h.id, t.is_temporary_chat === !0)?.token,
        turnTraceId: b,
        onResumeToken: (e) => {
          B() && le?.(e);
        },
        request: { conversation_id: d, offset: 0 },
        onComplete: (e) => {
          if ((K.flush(), !P && B() && We())) {
            $e({
              type: `fetch-stream-error`,
              requestId: e.requestId,
              error: re,
              errorCode: `incomplete_work_continuation`,
              canRetry: !0,
            });
            return;
          }
          q();
        },
        onTransportClose: () => {
          (K.flush(), R.transportClosed());
        },
        onDecodedPayload: (t) => {
          V = r(t)?.type === `input_message`;
          let n = ut(t);
          if (n == null) return;
          let i = Se(t);
          !R.accepts(i) ||
            (i?.type === `message` && R.messagePlacement(i, V) == null) ||
            ((!P || R.acceptsFinalMetadata()) &&
              Rt({ scope: e, conversationId: d, ...n }));
        },
        onError: J,
        onResponse: (e) => {
          B() && (j = e.headers);
        },
        onStreamData: ({ eventCount: e }) => {
          je += e;
        },
        onResume: (e) => {
          P ||
            (e.type === `attempted`
              ? ((O.resumeAttemptCount = e.attemptCount),
                (O.totalResumeAttemptCount += 1))
              : e.type === `succeeded`
                ? ((O.resumeAttemptCount = 0), (O.successfulResumeCount += 1))
                : e.type === `response` && (j = e.response.headers));
        },
        onRecoverableError: $e,
        onUpdate: (n) => {
          let r = n.type === `ads` && n.response.visibility.status === `hidden`;
          if (
            (n.type === `paragen` && R.accepts(n),
            (P && !r && !R.acceptsFinalMetadata()) ||
              (!P && n.type !== `message` && K.flush(), !r && !R.accepts(n)))
          )
            return;
          let i = n.type === `message` ? R.messagePlacement(n, V) : void 0;
          if (n?.type !== `message` || i != null)
            switch (
              (((n.type === `message` &&
                n.message.metadata?.trigger_async_ux) ||
                (n.type === `async-status` &&
                  (Ye(n.asyncStatus) ||
                    n.asyncStatus === Ke.REALTIME_BACKGROUND))) &&
                (I = !0),
              n.type)
            ) {
              case `ads`:
                if (
                  l !== e.get(_) ||
                  u !== e.get(T) ||
                  !e.get(ze, d) ||
                  (n.conversationId != null && n.conversationId !== d)
                )
                  break;
                st(e, n.response, {
                  conversationId: d,
                  userMessageId: h.id,
                  accountId: l,
                  userId: u,
                  canApplyContent: !P,
                  isTemporaryChat: t.is_temporary_chat === !0,
                  conversationOrigin: t.conversation_origin,
                  requestId: Ee(O, j),
                  analyticsConversationId: d,
                  analyticsMessageId: h.id,
                  loggedRequestKeys: Me,
                });
                break;
              case `instant-answer-debug`:
                break;
              case `main-stream-complete`:
                R.mainComplete(n);
                break;
              case `message`:
                if (
                  (v != null &&
                    !V &&
                    n.message.id != null &&
                    y.delete(n.message.id),
                  B() &&
                    l === e.get(_) &&
                    !V &&
                    (n.message.id == null ||
                      e.get(M, d)?.[n.message.id]?.message?.metadata
                        ?.memory_percentage_used !==
                        n.message.metadata?.memory_percentage_used) &&
                    Ae(e, l, n.message),
                  Be.has(n.message.author.role) || (k = !0),
                  n.message.id != null && e.get(M, d)?.[n.message.id] != null)
                ) {
                  (H.set(n.message.id, { update: n, isInput: V }), K());
                  break;
                }
                (K.flush(),
                  Ze({
                    scope: e,
                    conversationId: d,
                    message: n.message,
                    preserveCurrentTurn:
                      i?.keepCurrentNode || (!B() && !R.acceptsFinalMetadata()),
                    fallbackParentId:
                      B() || R.acceptsFinalMetadata() ? void 0 : L,
                  }),
                  (L = n.message.id ?? L),
                  R.messageApplied(n.message));
                break;
              case `paragen`:
                ((A = h.id), h.id != null && Oe(e, d, h.id, n.info));
                break;
              case `safety-access-block`:
                Wt(e, d, n.domain, n.structuredCopy);
                let r = e.get(ee, d);
                r != null && Wt(e, r, n.domain, n.structuredCopy);
                break;
              case `server-ste-metadata`:
                O.serverMetadata = n.serverSteMetadata.metadata;
                break;
              case `complete`:
                if (We()) break;
                (N != null &&
                  it(e, d, N) &&
                  !Nt(e.get(ft, d)) &&
                  ((F = !0),
                  Z(e, d, b),
                  e.get(et)?.complete({
                    conversationId: d,
                    isTemporaryChat: t.is_temporary_chat === !0,
                  }),
                  yt(e, d, E)),
                  B() &&
                    h.id != null &&
                    l === e.get(_) &&
                    t.is_temporary_chat !== !0 &&
                    t.conversation_origin !== `tpp` &&
                    t.conversation_origin !== `flora` &&
                    e.get(oe, { name: `chatgpt.ads` }).isCapable &&
                    ge(
                      e,
                      { conversationId: d, userMessageId: h.id },
                      Date.now(),
                      l,
                    ));
                break;
              case `message-marker`:
              case `perf-stats`:
                break;
              case `title`:
              case `content-references-patch`:
              case `writing-blocks-metadata-patch`:
              case `conversation-details`:
              case `async-status`:
              case `beacon`:
              case `rejected-beacon`:
              case `safety-review`:
              case `toast`:
                vt(n, {
                  scope: e,
                  conversationId: d,
                  conversationOrigin: t.conversation_origin,
                  requestId: E,
                  ownsStream: B(),
                  recordSearchConversation: p,
                });
            }
        },
      })),
      P ||
        ((z = Ue(N, {
          conduitToken: null,
          logCancellation: () => {
            (U(Q.CHATGPT_CONVERSATION_STREAM_COMPLETION_RESULT_CANCELED),
              W(be.CHATGPT_TURN_COMPLETION_STATUS_CANCELED));
          },
          markTerminal: ot,
          refetchAfterStop: !1,
        })),
        v != null && at(e, d, N),
        Ie({ scope: e, conversationId: d, streamRequestId: N })));
  } catch (e) {
    let t = e instanceof Error ? e.message : String(e);
    J({
      error: t,
      canRetry: ie(t),
      errorCode: e instanceof w ? e.errorCode : void 0,
      responseStatus: e instanceof w ? (e.responseStatus ?? void 0) : void 0,
      diagnostics: ce(e instanceof w ? (e.diagnosticError ?? e) : e),
      requestId: N ?? ``,
      type: `fetch-stream-error`,
    });
  }
  if (v != null) {
    let t = () => {
      P || N == null || (B() ? De(e, d) : (ot(), Ge(N), S.cancelStream(N)));
    };
    c != null &&
      (s.addEventListener(`abort`, t, { once: !0 }), s.aborted && t());
    try {
      await C.promise;
    } finally {
      s.removeEventListener(`abort`, t);
    }
  }
  return t;
}
function $t(e, t) {
  return e.get(X, t) != null || e.get(F, t) || e.get(N, t);
}
var en, tn, nn;
function rn() {
  return (rn = e(() => {
    (wt(),
      (en = t(bt(), 1)),
      le(),
      E(),
      m(),
      O(),
      u(),
      pe(),
      te(),
      v(),
      G(),
      D(),
      g(),
      d(),
      y(),
      l(),
      $e(),
      zt(),
      _t(),
      S(),
      A(),
      qe(),
      lt(),
      pt(),
      q(),
      At(),
      P(),
      Lt(),
      k(),
      H(),
      St(),
      V(),
      Me(),
      L(),
      s(),
      J(),
      p(),
      W(),
      U(),
      K(),
      b(),
      dt(),
      Y(),
      j(),
      Pt(),
      ot(),
      he(),
      I(),
      R(),
      Ot(),
      jt(),
      We(),
      z(),
      B(),
      Xt(),
      (tn = 3e4),
      (nn = C(c, (e, { get: t, scope: n }) => {
        let { data: r } = t(ht, e, { enabled: !1 });
        return {
          enabled: r != null,
          queryFn: async ({ signal: t }) => {
            if (r != null) {
              let i = await Qt(n, r, t);
              i !== r && n.query.setData(ht, e, i);
            }
            return null;
          },
          queryKey: [`chatgpt-completion-resume`, e, r?.current_node],
          retry: !1,
          staleTime: h.ONE_MINUTE,
        };
      })));
  }))();
}
export { rn as n, Zt as r, nn as t };
//# sourceMappingURL=resume-chatgpt-completion-ab9048ed024e.js.map
