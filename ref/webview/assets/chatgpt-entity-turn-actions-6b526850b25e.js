import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bvt as n,
  D$ as r,
  Gvt as i,
  ME as a,
  Nin as o,
  Oin as s,
  P$ as c,
  PE as l,
  QT as u,
  Qet as d,
  Rin as f,
  UPt as p,
  W8 as ee,
  XT as m,
  Xet as h,
  YPt as te,
  ZRt as g,
  _7t as ne,
  cC as _,
  cfn as v,
  eln as y,
  f7t as b,
  i3 as x,
  jjt as S,
  kjt as C,
  m7t as re,
  oC as ie,
  pC as w,
  q8 as ae,
  sfn as T,
  vtt as E,
  y7t as oe,
} from "./app-shared-122c56612a72.js";
import {
  Akn as D,
  ES as se,
  TS as O,
  Wxn as k,
} from "./app-initial-69cd8dbddec5.js";
var A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    ((A = (function (e) {
      return (
        (e.CHATGPT_FEEDBACK_ACTION_UNSPECIFIED = `CHATGPT_FEEDBACK_ACTION_UNSPECIFIED`),
        (e.CHATGPT_FEEDBACK_ACTION_REPORT_SUBMITTED = `CHATGPT_FEEDBACK_ACTION_REPORT_SUBMITTED`),
        (e.CHATGPT_FEEDBACK_ACTION_CONTACT_SUPPORT_CLICKED = `CHATGPT_FEEDBACK_ACTION_CONTACT_SUPPORT_CLICKED`),
        (e.CHATGPT_FEEDBACK_ACTION_MESSAGE_RATING_SUBMITTED = `CHATGPT_FEEDBACK_ACTION_MESSAGE_RATING_SUBMITTED`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (j = (function (e) {
        return (
          (e.CHATGPT_FEEDBACK_SURFACE_UNSPECIFIED = `CHATGPT_FEEDBACK_SURFACE_UNSPECIFIED`),
          (e.CHATGPT_FEEDBACK_SURFACE_CHAT_MODAL = `CHATGPT_FEEDBACK_SURFACE_CHAT_MODAL`),
          (e.CHATGPT_FEEDBACK_SURFACE_WORK_MODE_MODAL = `CHATGPT_FEEDBACK_SURFACE_WORK_MODE_MODAL`),
          (e.CHATGPT_FEEDBACK_SURFACE_ENTITY_SIDEBAR = `CHATGPT_FEEDBACK_SURFACE_ENTITY_SIDEBAR`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (M = (function (e) {
        return (
          (e.CHATGPT_FEEDBACK_RATING_UNSPECIFIED = `CHATGPT_FEEDBACK_RATING_UNSPECIFIED`),
          (e.CHATGPT_FEEDBACK_RATING_THUMBS_UP = `CHATGPT_FEEDBACK_RATING_THUMBS_UP`),
          (e.CHATGPT_FEEDBACK_RATING_THUMBS_DOWN = `CHATGPT_FEEDBACK_RATING_THUMBS_DOWN`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (N = {
        $type: `protobuf_analytics_events.v1.ChatgptFeedbackInteraction`,
      }),
      (P = {
        $type: `protobuf_analytics_events.v1.ChatgptSidebarThumbFeedback`,
      }),
      (F = {
        $type: `protobuf_analytics_events.v1.ChatgptSidebarMessageRegenerated`,
      }));
  }))();
}
var L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    ((L = (function (e) {
      return (
        (e.CHATGPT_MESSAGE_FEEDBACK_RATING_UNSPECIFIED = `CHATGPT_MESSAGE_FEEDBACK_RATING_UNSPECIFIED`),
        (e.CHATGPT_MESSAGE_FEEDBACK_RATING_THUMBS_UP = `CHATGPT_MESSAGE_FEEDBACK_RATING_THUMBS_UP`),
        (e.CHATGPT_MESSAGE_FEEDBACK_RATING_THUMBS_DOWN = `CHATGPT_MESSAGE_FEEDBACK_RATING_THUMBS_DOWN`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (R = (function (e) {
        return (
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_TYPE_UNSPECIFIED = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_TYPE_UNSPECIFIED`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_TYPE_THUMB = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_TYPE_THUMB`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_TYPE_DETAILED = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_TYPE_DETAILED`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (z = (function (e) {
        return (
          (e.CHATGPT_MESSAGE_FEEDBACK_ROUTE_UNSPECIFIED = `CHATGPT_MESSAGE_FEEDBACK_ROUTE_UNSPECIFIED`),
          (e.CHATGPT_MESSAGE_FEEDBACK_ROUTE_MESSAGE_FEEDBACK = `CHATGPT_MESSAGE_FEEDBACK_ROUTE_MESSAGE_FEEDBACK`),
          (e.CHATGPT_MESSAGE_FEEDBACK_ROUTE_UNIFIED_USER_SIGNALS = `CHATGPT_MESSAGE_FEEDBACK_ROUTE_UNIFIED_USER_SIGNALS`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (B = (function (e) {
        return (
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_UNSPECIFIED = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_UNSPECIFIED`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_SUCCESS = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_SUCCESS`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_FAILURE = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_FAILURE`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_UNKNOWN = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_UNKNOWN`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (V = (function (e) {
        return (
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_UNSPECIFIED = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_UNSPECIFIED`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_HTTP_REJECTED = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_HTTP_REJECTED`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_TIMEOUT = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_TIMEOUT`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_TRANSPORT_ERROR = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_TRANSPORT_ERROR`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_CANCELLED = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_CANCELLED`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_INVALID_RESPONSE = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_INVALID_RESPONSE`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_OTHER = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_OTHER`),
          (e.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_SERVER_ERROR = `CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_SERVER_ERROR`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (H = {
        $type: `protobuf_analytics_events.v1.ChatgptMessageFeedbackSubmissionAttempted`,
      }),
      (U = {
        $type: `protobuf_analytics_events.v1.ChatgptMessageFeedbackSubmissionResult`,
      }),
      (W = {
        $type: `protobuf_analytics_events.v1.ChatgptMessageFeedbackUndo`,
      }));
  }))();
}
function K(e) {
  let t = (0, q.c)(16),
    n,
    r,
    i,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (o = t[4]))
    : (({ direction: n, selected: o, label: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o));
  let s = o ? d : h,
    c = n === `down` ? `rotate-180` : void 0,
    l;
  t[5] !== s || t[6] !== c
    ? ((l = (0, J.jsx)(`span`, { children: (0, J.jsx)(s, { className: c }) })),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l))
    : (l = t[7]);
  let u;
  t[8] !== r || t[9] !== i || t[10] !== o || t[11] !== l
    ? ((u = (0, J.jsx)(a, {
        ...i,
        color: `ghost`,
        size: `icon`,
        "aria-pressed": o,
        "aria-label": r,
        children: l,
      })),
      (t[8] = r),
      (t[9] = i),
      (t[10] = o),
      (t[11] = l),
      (t[12] = u))
    : (u = t[12]);
  let f;
  return (
    t[13] !== r || t[14] !== u
      ? ((f = (0, J.jsx)(m, { tooltipContent: r, children: u })),
        (t[13] = r),
        (t[14] = u),
        (t[15] = f))
      : (f = t[15]),
    f
  );
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = T()), l(), E(), u(), (J = y()));
  }))();
}
function ce(e) {
  let i = (0, X.c)(33),
    { conversationId: s, message: c, params: l, onRestart: u } = e,
    d = re(r),
    p = f(),
    h = oe(se),
    g = ne(D, s),
    [v, y] = (0, Z.useState)(null),
    [b, S] = (0, Z.useState)(!1),
    w = c.latestMessageId ?? c.messageId,
    T = (c.searchResultSources?.length ?? 0) > 0;
  if (l.extraParams?.disableFooterActions === !0 || g == null || w == null)
    return null;
  let E;
  i[0] !== p ||
  i[1] !== w ||
  i[2] !== l.category ||
  i[3] !== l.sourceConversationId ||
  i[4] !== v ||
  i[5] !== d ||
  i[6] !== g
    ? ((E = async (e) => {
        let r =
          e === `thumbsUp`
            ? L.CHATGPT_MESSAGE_FEEDBACK_RATING_THUMBS_UP
            : L.CHATGPT_MESSAGE_FEEDBACK_RATING_THUMBS_DOWN;
        if (v === e) {
          (t(d, W, { conversationId: g, messageId: w, rating: r }), y(null));
          return;
        }
        S(!0);
        let i = d.get(D, l.sourceConversationId) ?? l.sourceConversationId;
        (t(d, N, {
          action: A.CHATGPT_FEEDBACK_ACTION_MESSAGE_RATING_SUBMITTED,
          surface: j.CHATGPT_FEEDBACK_SURFACE_ENTITY_SIDEBAR,
          rating:
            e === `thumbsUp`
              ? M.CHATGPT_FEEDBACK_RATING_THUMBS_UP
              : M.CHATGPT_FEEDBACK_RATING_THUMBS_DOWN,
          conversationId: g,
          messageId: w,
          originatingConversationId: i,
          category: l.category ?? void 0,
        }),
          t(d, P, {
            conversationId: g,
            messageId: w,
            originatingConversationId: i,
            rating: e,
            category: l.category ?? void 0,
            surface: `web`,
          }));
        let a = {
          conversationId: g,
          messageId: w,
          submissionId: crypto.randomUUID(),
          rating: r,
          submissionType: R.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_TYPE_THUMB,
          route: z.CHATGPT_MESSAGE_FEEDBACK_ROUTE_UNIFIED_USER_SIGNALS,
        };
        t(d, H, a);
        try {
          (await n.safePost(`/unified_user_signals`, {
            requestBody: {
              signal_type: `message_feedback`,
              product_surface: `CHAT`,
              signal_metadata: {},
              user_metadata: {},
              signal_detail: {
                common_metadata: {
                  conversation_id: g,
                  message_id: w,
                  originating_conversation_id: i,
                },
                message_feedback: {
                  rating: e === `thumbsUp` ? `thumbs_up` : `thumbs_down`,
                },
              },
            },
          }),
            t(d, U, {
              ...a,
              outcome: B.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_SUCCESS,
            }),
            y(e));
        } catch (e) {
          let n = e,
            r =
              n instanceof C &&
              n.errorKind !== `network` &&
              n.responseStatus != null &&
              n.responseStatus >= 400,
            i = n instanceof C ? n.diagnosticError : n,
            o =
              (i instanceof Error &&
                (i.name === `AbortError` || i.name === `TimeoutError`)) ||
              (n instanceof C && n.status === 499),
            s =
              V.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_TRANSPORT_ERROR;
          (r
            ? (s =
                V.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_HTTP_REJECTED)
            : o &&
              (s =
                V.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_FAILURE_REASON_TIMEOUT),
            t(d, U, {
              ...a,
              outcome: r
                ? B.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_FAILURE
                : B.CHATGPT_MESSAGE_FEEDBACK_SUBMISSION_OUTCOME_UNKNOWN,
              reason: s,
            }),
            d.get(te).danger(
              p.formatMessage({
                id: `chatgpt.entity.feedback.error`,
                defaultMessage: `Couldn't send feedback. Please try again`,
                description: `Error toast when rating an entity details response fails`,
              }),
              {
                errorAnalytics: { toastId: `chatgpt.entity.feedback.error` },
              },
            ));
        }
        S(!1);
      }),
      (i[0] = p),
      (i[1] = w),
      (i[2] = l.category),
      (i[3] = l.sourceConversationId),
      (i[4] = v),
      (i[5] = d),
      (i[6] = g),
      (i[7] = E))
    : (E = i[7]);
  let O = E,
    k;
  i[8] !== u || i[9] !== l || i[10] !== d
    ? ((k = (e) => {
        let n = `default`;
        (e != null && (n = e ? `enabled` : `disabled`),
          t(d, F, {
            conversationId:
              d.get(D, l.sourceConversationId) ?? l.sourceConversationId,
            messageId: l.messageId,
            category: l.category ?? void 0,
            surface: `web`,
            searchForceStatus: n,
          }),
          u?.({ ...l, forceRegenerate: !0, forceUseSearch: e }, !1));
      }),
      (i[8] = u),
      (i[9] = l),
      (i[10] = d),
      (i[11] = k))
    : (k = i[11]);
  let I = k,
    G;
  i[12] !== h || i[13] !== p || i[14] !== b || i[15] !== O || i[16] !== v
    ? ((G =
        h && v !== `thumbsDown`
          ? (0, Q.jsx)(K, {
              direction: `up`,
              selected: v === `thumbsUp`,
              disabled: b,
              label: p.formatMessage({
                id: `chatgpt.entity.feedback.good`,
                defaultMessage: `Good response`,
                description: `Tooltip for the thumbs up button below an entity details response`,
              }),
              onClick: () => void O(`thumbsUp`),
            })
          : null),
      (i[12] = h),
      (i[13] = p),
      (i[14] = b),
      (i[15] = O),
      (i[16] = v),
      (i[17] = G))
    : (G = i[17]);
  let q;
  i[18] !== h || i[19] !== p || i[20] !== b || i[21] !== O || i[22] !== v
    ? ((q =
        h && v !== `thumbsUp`
          ? (0, Q.jsx)(K, {
              direction: `down`,
              selected: v === `thumbsDown`,
              disabled: b,
              label: p.formatMessage({
                id: `chatgpt.entity.feedback.bad`,
                defaultMessage: `Bad response`,
                description: `Tooltip for the thumbs down button below an entity details response`,
              }),
              onClick: () => void O(`thumbsDown`),
            })
          : null),
      (i[18] = h),
      (i[19] = p),
      (i[20] = b),
      (i[21] = O),
      (i[22] = v),
      (i[23] = q))
    : (q = i[23]);
  let J;
  i[24] !== p || i[25] !== u || i[26] !== I || i[27] !== T
    ? ((J =
        u == null
          ? null
          : (0, Q.jsxs)(ie, {
              side: `top`,
              triggerButton: (0, Q.jsx)(m, {
                cloneCustomTrigger: !0,
                tooltipContent: (0, Q.jsx)(o, {
                  id: `chatgptConversations.regenerate.tooltip`,
                  defaultMessage: `Try again…`,
                  description: `Tooltip for the menu beneath a completed ChatGPT response with options to regenerate it`,
                }),
                children: (0, Q.jsx)(a, {
                  color: `ghost`,
                  size: `icon`,
                  "aria-label": p.formatMessage({
                    id: `chatgptConversations.regenerate.label`,
                    defaultMessage: `Regenerate response`,
                    description: `Accessible label for the retry menu beneath a completed ChatGPT response`,
                  }),
                  children: (0, Q.jsx)(x, {}),
                }),
              }),
              children: [
                (0, Q.jsxs)(_.Item, {
                  onSelect: () => I(),
                  children: [
                    (0, Q.jsx)(_.ItemIcon, { children: (0, Q.jsx)(x, {}) }),
                    (0, Q.jsx)(o, {
                      id: `chatgpt.entity.regenerate.tryAgain`,
                      defaultMessage: `Try again`,
                      description: `Menu option to regenerate an entity details response with default settings`,
                    }),
                  ],
                }),
                (0, Q.jsxs)(_.Item, {
                  onSelect: () => I(!T),
                  children: [
                    (0, Q.jsx)(_.ItemIcon, {
                      children: T ? (0, Q.jsx)(ae, {}) : (0, Q.jsx)(ee, {}),
                    }),
                    T
                      ? (0, Q.jsx)(o, {
                          id: `chatgptConversations.regenerate.withoutSearch`,
                          defaultMessage: `Don't search the web`,
                          description: `Retry menu item that regenerates a ChatGPT response without web search`,
                        })
                      : (0, Q.jsx)(o, {
                          id: `chatgptConversations.regenerate.withSearch`,
                          defaultMessage: `Search the web`,
                          description: `Retry menu item that regenerates a ChatGPT response with web search`,
                        }),
                  ],
                }),
              ],
            })),
      (i[24] = p),
      (i[25] = u),
      (i[26] = I),
      (i[27] = T),
      (i[28] = J))
    : (J = i[28]);
  let Y;
  return (
    i[29] !== G || i[30] !== q || i[31] !== J
      ? ((Y = (0, Q.jsxs)(Q.Fragment, { children: [G, q, J] })),
        (i[29] = G),
        (i[30] = q),
        (i[31] = J),
        (i[32] = Y))
      : (Y = i[32]),
    Y
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = T()),
      I(),
      G(),
      b(),
      (Z = v()),
      s(),
      l(),
      w(),
      E(),
      Y(),
      p(),
      u(),
      O(),
      g(),
      c(),
      S(),
      i(),
      k(),
      (Q = y()));
  }))();
}
export { Y as i, $ as n, K as r, ce as t };
//# sourceMappingURL=chatgpt-entity-turn-actions-6b526850b25e.js.map
