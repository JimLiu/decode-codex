import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dqt as ee,
  GJt as t,
  Hcn as n,
  KJt as r,
  KNt as te,
  Nin as ne,
  Oin as i,
  QRt as a,
  Rin as re,
  Ucn as o,
  _7t as s,
  cfn as ie,
  eln as c,
  f7t as ae,
  g7t as oe,
  m7t as se,
  nzt as ce,
  sfn as l,
  y7t as u,
} from "./app-shared-122c56612a72.js";
import {
  $qt as d,
  Akn as le,
  Bkn as ue,
  Dcn as de,
  FOt as fe,
  Kkn as pe,
  Lkn as me,
  NCn as f,
  NOt as p,
  Qqt as he,
  Ubn as ge,
  Ucn as m,
  Wxn as h,
  bDt as g,
  cDt as _e,
  eAn as ve,
  hDt as _,
  iAn as ye,
  jCn as be,
  kbn as xe,
  mDt as Se,
  qkn as Ce,
  uAn as we,
  uDt as v,
  vDt as Te,
  yDt as Ee,
  zkn as De,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ei as Oe,
  Ti as ke,
  my as Ae,
  py as je,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as y,
  o as Me,
  r as Ne,
  s as b,
} from "./chatgpt-assistant-message-content-f85537112985.js";
import { n as Pe, r as Fe } from "./timestamp-separator-e40c4e25d609.js";
import {
  g as Ie,
  h as x,
  n as S,
  t as Le,
} from "./chatgpt-conversation-turn-content-89b0b01b4e85.js";
import {
  a as Re,
  c as ze,
  i as C,
  l as w,
  n as T,
  o as Be,
  r as Ve,
  s as He,
  t as Ue,
} from "./suggestion-bindings-99ae7bc4e6a2.js";
function E(e) {
  let r = (0, We.c)(30),
    {
      browserConversationId: te,
      conversationId: i,
      emptyState: a,
      flushTop: o,
      imageEngagementContext: ie,
      loadHistory: c,
      onHandoffSuccess: ae,
      onRetry: l,
      pendingSubmission: d,
      pendingState: f,
      paragenEnabled: p,
      paragenPortalContainer: ge,
      renderInitialContentAsComplete: m,
      renderMode: h,
      showRequestUserInputStatus: g,
      trackShownImpressions: _,
      turnActions: v,
      renderAdditionalTurnActions: Oe,
    } = e,
    je = o !== void 0 && o,
    y = c === void 0 || c,
    b = d === void 0 ? null : d,
    Fe = p === void 0 || p,
    x = m !== void 0 && m,
    S = h === void 0 ? `sidebar` : h,
    C = g !== void 0 && g,
    w = _ === void 0 || _,
    T = se(t),
    Be = s(Ae, i),
    E = re(),
    A = s(_e, i),
    Ge = s(de, i),
    j = Fe && S === `conversation` ? A : null,
    M = s(le, i);
  s(Re, y ? M : null);
  let Ke = s(De, i),
    N = s(me, i),
    P = s(ue, i),
    qe = s(pe, i),
    Je = s(Ce, i),
    Ye = s(ye, i),
    Xe = s(ve, i),
    Ze = oe(xe, y ? M : null),
    F = u(Ze),
    Qe = qe != null,
    $e = we(Ye),
    et = F.data?.conversation_origin ?? N,
    I = et === `tpp` || !1,
    L = I || S === `conversation` ? `primary` : `sidebar`,
    tt = u(I ? null : Ee) === !0,
    nt = u(I ? null : Te) === !0,
    R;
  r[0] === T ? (R = r[1]) : ((R = (e) => Se(T.get, e)), (r[0] = T), (r[1] = R));
  let {
      renderedConversation: rt,
      renderedTurns: it,
      showPendingLoadingMessage: z,
    } = He({
      conversation: F.data,
      clinicalSearchEnabled: tt,
      clinicalCitationsEnabled: nt,
      conversationOrigin: et,
      getRenderTelemetry: R,
      isStreaming: $e,
      isWorkConversation: I,
      mode: I ? `conversation` : S,
      moderationDisclaimersByMessageId: Je,
      pendingSubmission: b == null ? null : { ...b, renderMarkdown: Ge },
      threadCurrentNode: Ke,
      threadMapping: qe,
    }),
    B = it.length > 0,
    V;
  r[2] !== B || r[3] !== x
    ? ((V = () => !x || !B), (r[2] = B), (r[3] = x), (r[4] = V))
    : (V = r[4]);
  let [at] = (0, D.useState)(V),
    H = ze({
      paragen: j,
      browserConversationId: te,
      conversationId: i,
      errorMessage: P,
      isReadOnly: S === `sidebar`,
      isWorkConversation: I,
      onEditUserMessage: void 0,
      onFork: void 0,
      renderedTurns:
        j == null || rt == null
          ? it
          : be(
              { ...rt, current_node: j.promptMessageId },
              {
                clinicalSearchEnabled: tt,
                clinicalCitationsEnabled: nt,
                isWorkConversation: I,
                getRenderTelemetry: (e) => Se(T.get, e),
              },
            ),
      safetyReview: Xe,
      showPendingLoadingMessage: z,
      showRequestUserInputStatus: C,
    }),
    ot = s(Ie, i),
    U;
  r[5] === E
    ? (U = r[6])
    : ((U = E.formatMessage({
        id: `chatgptConversations.loadingConversation`,
        defaultMessage: `Loading ChatGPT conversation`,
        description: `Accessible loading status shown while a ChatGPT conversation is loading in Codex Desktop`,
      })),
      (r[5] = E),
      (r[6] = U));
  let st = U,
    ct = M != null && F.isLoading && !Qe,
    W = F.isError && !Qe,
    G;
  r[7] !== F.data ||
  r[8] !== F.error ||
  r[9] !== W ||
  r[10] !== T ||
  r[11] !== M ||
  r[12] !== N ||
  r[13] !== w
    ? ((G = () => {
        if (!W || !w || F.error == null || k.has(F.error)) return;
        k.add(F.error);
        let e = F.data?.conversation_origin ?? N;
        fe(T.get(ce).logProductEvent, {
          conversationId: M,
          error: F.error,
          isWorkConversation:
            e == null && F.data == null ? null : e === `tpp` || e === `flora`,
        });
      }),
      (r[7] = F.data),
      (r[8] = F.error),
      (r[9] = W),
      (r[10] = T),
      (r[11] = M),
      (r[12] = N),
      (r[13] = w),
      (r[14] = G))
    : (G = r[14]);
  let K = (0, D.useEffectEvent)(G),
    q;
  r[15] === K
    ? (q = r[16])
    : ((q = () => {
        K();
      }),
      (r[15] = K),
      (r[16] = q));
  let J;
  (r[17] !== i || r[18] !== F.error || r[19] !== W || r[20] !== w
    ? ((J = [i, F.error, W, w]),
      (r[17] = i),
      (r[18] = F.error),
      (r[19] = W),
      (r[20] = w),
      (r[21] = J))
    : (J = r[21]),
    (0, D.useEffect)(q, J));
  let Y = L === `primary` ? `gap-3` : `gap-1.5`,
    X;
  r[22] === Y
    ? (X = r[23])
    : ((X = n(`flex min-h-full flex-1 flex-col`, Y)), (r[22] = Y), (r[23] = X));
  let Z;
  r[24] === i
    ? (Z = r[25])
    : ((Z = (0, O.jsx)(Ne, { conversationId: i })), (r[24] = i), (r[25] = Z));
  let Q = W
      ? (0, O.jsx)(`div`, {
          className: `rounded-xl border border-default bg-surface-secondary/92 p-4 text-sm text-default`,
          children: (0, O.jsx)(ne, {
            id: `chatgptConversations.loadError`,
            defaultMessage: `Could not load this ChatGPT conversation`,
            description: `Error state when a ChatGPT conversation fetch fails`,
          }),
        })
      : ct
        ? (0, O.jsx)(`div`, {
            "aria-busy": `true`,
            "aria-label": st,
            className: `relative min-h-0 flex-1`,
            role: `status`,
            children: (0, O.jsx)(he, {
              debugName: `ChatGptConversationTranscript`,
              fillParent: !0,
            }),
          })
        : !B && $e && P == null && f !== void 0
          ? f
          : !B && !z && P == null
            ? a === void 0
              ? !Be &&
                (0, O.jsx)(`div`, {
                  className: `rounded-xl border border-default bg-surface-secondary/92 p-4 text-sm text-codex-description`,
                  children: (0, O.jsx)(ne, {
                    id: `chatgptConversations.emptyConversation`,
                    defaultMessage: `No renderable ChatGPT messages were found in this conversation`,
                    description: `Empty state when a ChatGPT conversation has no user or assistant text messages`,
                  }),
                })
              : a
            : (0, O.jsxs)(O.Fragment, {
                children: [
                  Ue(H, ot, i).map((e, t) =>
                    (0, O.jsxs)(
                      `div`,
                      {
                        className: n(
                          `flex flex-col`,
                          L === `sidebar` && `gap-1.5`,
                        ),
                        "data-chatgpt-conversation-turn": `true`,
                        "data-chatgpt-conversation-turn-id": e.id,
                        children: [
                          e.timestampSeparatorAtMs == null
                            ? null
                            : (0, O.jsx)(Pe, {
                                sentAtMs: e.timestampSeparatorAtMs,
                              }),
                          (0, O.jsxs)(`div`, {
                            className: `flex flex-col gap-1.5`,
                            children: [
                              (0, O.jsxs)(Me, {
                                value: at,
                                children: [
                                  (0, O.jsx)(Le, {
                                    browserConversationId:
                                      e.browserConversationId,
                                    conversationId: e.conversationId,
                                    conversationType: L,
                                    flushTop: je && t === 0,
                                    hasLaterSitesPreview:
                                      e.hasLaterSitesPreview,
                                    hostId: ee,
                                    imageEngagementContext: ie,
                                    isMostRecentTurn: e.isMostRecentTurn,
                                    isReadOnly: e.isReadOnly,
                                    isTemporaryChat: e.isTemporaryChat,
                                    isParagen: e.paragen != null,
                                    isWorkConversation: e.isWorkConversation,
                                    readAloudEnabled: e.readAloudEnabled,
                                    onEditUserMessage: e.onEditUserMessage,
                                    onFork: e.onFork,
                                    onHandoffSuccess: ae,
                                    pendingSubmissionAttachments:
                                      e.isMostRecentTurn
                                        ? b?.attachments
                                        : void 0,
                                    referenceImageSuggestionActionInput:
                                      e.referenceImageSuggestionActionInput,
                                    safetyReview: e.safetyReview,
                                    trackShownImpressions: w,
                                    renderAdditionalTurnActions:
                                      e.isMostRecentTurn ? Oe : void 0,
                                    turnActions:
                                      v === void 0 || t === H.length - 1
                                        ? v
                                        : null,
                                    turn: e.turn,
                                    turnId: e.id,
                                  }),
                                  e.paragen == null
                                    ? null
                                    : (0, O.jsx)(
                                        Ve,
                                        {
                                          compact: !0,
                                          comparison: e.paragen,
                                          conversationId: e.conversationId,
                                          hostId: ee,
                                          isTemporaryChat: e.isTemporaryChat,
                                          isWorkConversation:
                                            e.isWorkConversation,
                                          portalContainer: ge,
                                          trackTaskViews: w,
                                        },
                                        e.paragen.promptMessageId,
                                      ),
                                ],
                              }),
                              e.isMostRecentTurn
                                ? (0, O.jsx)(ke, {
                                    conversationId: i,
                                    errorMessage: e.errorMessage,
                                    onRetry: l,
                                    isWorkConversation: e.isWorkConversation,
                                    showPendingLoadingMessage:
                                      e.showPendingLoadingMessage,
                                    showRequestUserInputStatus:
                                      e.showRequestUserInputStatus,
                                    trackShownImpressions: w,
                                  })
                                : null,
                            ],
                          }),
                        ],
                      },
                      e.turnKey,
                    ),
                  ),
                  B
                    ? null
                    : (0, O.jsx)(ke, {
                        conversationId: i,
                        errorMessage: P,
                        onRetry: l,
                        isWorkConversation: I,
                        showPendingLoadingMessage: z,
                        showRequestUserInputStatus: C,
                        trackShownImpressions: w,
                      }),
                ],
              }),
    $;
  return (
    r[26] !== X || r[27] !== Z || r[28] !== Q
      ? (($ = (0, O.jsxs)(`div`, { className: X, children: [Z, Q] })),
        (r[26] = X),
        (r[27] = Z),
        (r[28] = Q),
        (r[29] = $))
      : ($ = r[29]),
    $
  );
}
var We, D, O, k;
function A() {
  return (A = e(() => {
    ((We = l()),
      o(),
      ae(),
      (D = ie()),
      i(),
      Fe(),
      d(),
      a(),
      g(),
      r(),
      te(),
      je(),
      m(),
      f(),
      ge(),
      w(),
      Oe(),
      Be(),
      S(),
      p(),
      b(),
      h(),
      C(),
      v(),
      T(),
      x(),
      y(),
      _(),
      (O = c()),
      (k = new WeakSet()));
  }))();
}
export { A as n, E as t };
//# sourceMappingURL=chatgpt-conversation-transcript-bc27a3ace85b.js.map
