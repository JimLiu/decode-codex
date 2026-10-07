import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bvt as ee,
  Ein as n,
  GJt as te,
  Gvt as r,
  KJt as ne,
  ME as re,
  Nin as ie,
  Oin as i,
  PE as a,
  Qpt as o,
  Rin as ae,
  Ry as oe,
  UPt as se,
  YPt as ce,
  ZRt as s,
  aS as le,
  cfn as ue,
  eln as c,
  f7t as de,
  iS as fe,
  m7t as pe,
  nMt as l,
  oS as me,
  rS as he,
  sfn as u,
  tS as ge,
  ttt as _e,
  vtt as d,
  zy as f,
} from "./app-shared-122c56612a72.js";
import {
  Jln as ve,
  Yln as p,
  fo as ye,
  mo as be,
  po as m,
} from "./app-initial-69cd8dbddec5.js";
var h, xe, g, _, v, Se, y, b, Ce, x, we, S, C, w, Te, Ee, T, E;
function D() {
  return (D = e(() => {
    ((h = (function (e) {
      return (
        (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_UNSPECIFIED = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_UNSPECIFIED`),
        (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_PRONUNCIATION = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_PRONUNCIATION`),
        (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_TRANSLATION = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_TRANSLATION`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (xe = (function (e) {
        return (
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_UNSPECIFIED = `CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_UNSPECIFIED`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_CARD = `CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_CARD`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_INLINE_POPOVER = `CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_INLINE_POPOVER`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (g = (function (e) {
        return (
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_UNSPECIFIED = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_UNSPECIFIED`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_HOVER = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_HOVER`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_TOUCH = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_TOUCH`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_CLICK = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_CLICK`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_FOCUS = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_FOCUS`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (_ = (function (e) {
        return (
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_UNSPECIFIED = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_UNSPECIFIED`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_POINTER_EXIT = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_POINTER_EXIT`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_OUTSIDE_PRESS = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_OUTSIDE_PRESS`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_TRIGGER_TOGGLE = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_TRIGGER_TOGGLE`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_SWITCHED_ANCHOR = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_SWITCHED_ANCHOR`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_ACTION_LAUNCH = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_ACTION_LAUNCH`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_ESCAPE = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_ESCAPE`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_OTHER_POPOVER_OPENED = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_OTHER_POPOVER_OPENED`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_PAGE_HIDDEN = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_PAGE_HIDDEN`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_UNMOUNTED = `CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_UNMOUNTED`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (v = (function (e) {
        return (
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_UNSPECIFIED = `CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_UNSPECIFIED`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_REQUEST = `CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_REQUEST`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_RESPONSE = `CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_RESPONSE`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_STREAMING = `CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_STREAMING`),
          (e.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_PLAY = `CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_PLAY`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (Se = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockRendered`,
      }),
      (y = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockAddToFlashcardsButtonRendered`,
      }),
      (b = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockAddToFlashcardsButtonTapped`,
      }),
      (Ce = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockAddToFlashcardsSucceeded`,
      }),
      (x = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockPlaybackRequested`,
      }),
      (we = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockPlaybackStarted`,
      }),
      (S = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockPlaybackFailed`,
      }),
      (C = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockCopyButtonTapped`,
      }),
      (w = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockShareButtonTapped`,
      }),
      (Te = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockFeedbackOpened`,
      }),
      (Ee = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockFeedbackSubmitted`,
      }),
      (T = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockInlinePopoverOpened`,
      }),
      (E = {
        $type: `protobuf_analytics_events.v1.ChatgptLanguageLearningBlockInlinePopoverClosed`,
      }));
  }))();
}
function O(e) {
  let n = (0, De.c)(109),
    {
      contentTextLength: r,
      contentReferenceIndex: ne,
      hasPronunciationHint: i,
      isOpen: a,
      intent: o,
      onBeforeOpen: se,
      onOpenChange: s,
      playbackSpeed: ue,
      pronunciationLanguage: c,
      surface: de,
      variant: me,
      version: u,
    } = e,
    d = de === void 0 ? xe.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_CARD : de,
    f = me === void 0 ? `card` : me,
    p = pe(te),
    m = be(),
    g = ae(),
    _ = (0, k.useId)(),
    [v, Se] = (0, k.useState)(``),
    y;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = []), (n[0] = y))
    : (y = n[0]);
  let [b, Ce] = (0, k.useState)(y),
    [x, we] = (0, k.useState)(!1),
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    j,
    M,
    N,
    P;
  if (
    n[1] !== ne ||
    n[2] !== r ||
    n[3] !== i ||
    n[4] !== o ||
    n[5] !== c ||
    n[6] !== d ||
    n[7] !== m ||
    n[8] !== u
  ) {
    E = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (((C = ye(m, ne)), m == null || C == null)) {
        E = null;
        break bb0;
      }
      ((S = C.messageId),
        n[20] === r ? (D = n[21]) : ((D = l(r) ?? 0), (n[20] = r), (n[21] = D)),
        (O = i),
        (j =
          o === `translation`
            ? h.CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_TRANSLATION
            : h.CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_PRONUNCIATION),
        (M = S),
        (N = c ?? void 0),
        (P = d),
        (w = u ?? void 0),
        (T = l(C.index)));
    }
    ((n[1] = ne),
      (n[2] = r),
      (n[3] = i),
      (n[4] = o),
      (n[5] = c),
      (n[6] = d),
      (n[7] = m),
      (n[8] = u),
      (n[9] = S),
      (n[10] = C),
      (n[11] = w),
      (n[12] = T),
      (n[13] = E),
      (n[14] = D),
      (n[15] = O),
      (n[16] = j),
      (n[17] = M),
      (n[18] = N),
      (n[19] = P));
  } else
    ((S = n[9]),
      (C = n[10]),
      (w = n[11]),
      (T = n[12]),
      (E = n[13]),
      (D = n[14]),
      (O = n[15]),
      (j = n[16]),
      (M = n[17]),
      (N = n[18]),
      (P = n[19]));
  if (E !== Symbol.for(`react.early_return_sentinel`)) return E;
  let F;
  n[22] !== w ||
  n[23] !== T ||
  n[24] !== D ||
  n[25] !== O ||
  n[26] !== j ||
  n[27] !== M ||
  n[28] !== N ||
  n[29] !== P
    ? ((F = {
        contentTextLength: D,
        hasPronunciationHint: O,
        intent: j,
        messageId: M,
        pronunciationLanguage: N,
        surface: P,
        version: w,
        widgetReferenceIndex: T,
      }),
      (n[22] = w),
      (n[23] = T),
      (n[24] = D),
      (n[25] = O),
      (n[26] = j),
      (n[27] = M),
      (n[28] = N),
      (n[29] = P),
      (n[30] = F))
    : (F = n[30]);
  let I = F,
    L;
  n[31] === g
    ? (L = n[32])
    : ((L = g.formatMessage({
        id: `codex.chatgpt.contentReferences.pronunciation.feedback.open`,
        defaultMessage: `Give feedback`,
        description: `Visible label and accessible name for the feedback button below a ChatGPT pronunciation card displayed in Codex`,
      })),
      (n[31] = g),
      (n[32] = L));
  let R = L,
    z;
  n[33] === v ? (z = n[34]) : ((z = v.trim()), (n[33] = v), (n[34] = z));
  let B = z,
    V = b.length === 0 || B === ``,
    Ae;
  n[35] !== g || n[36] !== b.length
    ? ((Ae =
        b.length === 0
          ? g.formatMessage({
              id: `codex.chatgpt.contentReferences.pronunciation.feedback.placeholder`,
              defaultMessage: `What would you like us to know?`,
              description: `Placeholder in the pronunciation-card feedback text area before the user selects a reason`,
            })
          : g.formatMessage({
              id: `codex.chatgpt.contentReferences.pronunciation.feedback.placeholder.withReasons`,
              defaultMessage: `Tell our team why…`,
              description: `Placeholder in the pronunciation-card feedback text area after the user selects one or more reasons`,
            })),
      (n[35] = g),
      (n[36] = b.length),
      (n[37] = Ae))
    : (Ae = n[37]);
  let je = Ae,
    H;
  n[38] !== I || n[39] !== a || n[40] !== se || n[41] !== s || n[42] !== p
    ? ((H = (e) => {
        (e && !a && (se?.(), t(p, Te, I)), s(e));
      }),
      (n[38] = I),
      (n[39] = a),
      (n[40] = se),
      (n[41] = s),
      (n[42] = p),
      (n[43] = H))
    : (H = n[43]);
  let Me =
      f === `menu`
        ? `w-full justify-start gap-2 px-2 py-1.5 text-base font-normal`
        : `text-sm`,
    Ne = f === `menu` ? `ghostActive` : `ghostTertiary`,
    Pe = f === `menu` ? `extraLarge` : void 0,
    Fe = f === `menu` ? `inline` : void 0,
    U;
  n[44] === f
    ? (U = n[45])
    : ((U = f === `menu` ? (0, A.jsx)(_e, {}) : null),
      (n[44] = f),
      (n[45] = U));
  let W;
  n[46] === R
    ? (W = n[47])
    : ((W = (0, A.jsx)(`span`, { "aria-hidden": `true`, children: R })),
      (n[46] = R),
      (n[47] = W));
  let G;
  n[48] !== R ||
  n[49] !== Me ||
  n[50] !== Ne ||
  n[51] !== Pe ||
  n[52] !== Fe ||
  n[53] !== U ||
  n[54] !== W
    ? ((G = (0, A.jsx)(le, {
        asChild: !0,
        children: (0, A.jsxs)(re, {
          "aria-label": R,
          className: Me,
          color: Ne,
          radius: Pe,
          size: Fe,
          children: [U, W],
        }),
      })),
      (n[48] = R),
      (n[49] = Me),
      (n[50] = Ne),
      (n[51] = Pe),
      (n[52] = Fe),
      (n[53] = U),
      (n[54] = W),
      (n[55] = G))
    : (G = n[55]);
  let Ie;
  n[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (0, A.jsx)(fe, {
        children: (0, A.jsx)(ie, {
          id: `codex.chatgpt.contentReferences.pronunciation.feedback.title`,
          defaultMessage: `Help our team improve language learning in ChatGPT`,
          description: `Heading in the pronunciation-card feedback popover displayed in Codex`,
        }),
      })),
      (n[56] = Ie))
    : (Ie = n[56]);
  let Le;
  n[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = (0, A.jsx)(`p`, {
        className: `mt-2 text-xs text-secondary`,
        children: (0, A.jsx)(ie, {
          id: `codex.chatgpt.contentReferences.pronunciation.feedback.description`,
          defaultMessage: `Tell us what's working and what's not. The more specific the feedback, the better.`,
          description: `Supporting text in the pronunciation-card feedback popover displayed in Codex`,
        }),
      })),
      (n[57] = Le))
    : (Le = n[57]);
  let K;
  n[58] !== r ||
  n[59] !== I ||
  n[60] !== i ||
  n[61] !== o ||
  n[62] !== g ||
  n[63] !== V ||
  n[64] !== x ||
  n[65] !== S ||
  n[66] !== s ||
  n[67] !== ue ||
  n[68] !== c ||
  n[69] !== b ||
  n[70] !== p ||
  n[71] !== C ||
  n[72] !== d ||
  n[73] !== B ||
  n[74] !== m ||
  n[75] !== u
    ? ((K = (e) => {
        (e.preventDefault(),
          !(V || x) &&
            (we(!0),
            ee
              .safePost(
                `/conversation/message/language-learning-blocks/feedback`,
                {
                  requestBody: {
                    checked_reasons: b,
                    content_text_length: r,
                    conversation_id:
                      m.browserConversationId ?? m.conversationId,
                    feedback: B,
                    has_pronunciation_hint: i,
                    intent: o,
                    message_id: S,
                    playback_speed: ue,
                    pronunciation_language: c,
                    surface:
                      d ===
                      xe.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_INLINE_POPOVER
                        ? `inline_popover`
                        : `card`,
                    version: u,
                    widget_reference_index: C.index,
                  },
                },
              )
              .then(() => {
                (t(p, Ee, {
                  ...I,
                  checkedReasonCount: l(b.length),
                  checkedReasons: b.join(`,`),
                  feedbackCharacterCount: l(B.length),
                  hasFeedbackText: B.length > 0,
                }),
                  Se(``),
                  Ce([]),
                  s(!1),
                  p.get(ce).success(
                    g.formatMessage({
                      id: `codex.chatgpt.contentReferences.pronunciation.feedback.success`,
                      defaultMessage: `Your feedback has been submitted`,
                      description: `Toast shown after pronunciation-card feedback is submitted in Codex`,
                    }),
                  ));
              })
              .catch(() => {
                p.get(ce).danger(
                  g.formatMessage({
                    id: `codex.chatgpt.contentReferences.pronunciation.feedback.error`,
                    defaultMessage: `Couldn't submit feedback. Please try again…`,
                    description: `Toast shown when pronunciation-card feedback cannot be submitted in Codex`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `codex.chatgpt.contentReferences.pronunciation.feedback.error`,
                    },
                  },
                );
              })
              .finally(() => {
                we(!1);
              })));
      }),
      (n[58] = r),
      (n[59] = I),
      (n[60] = i),
      (n[61] = o),
      (n[62] = g),
      (n[63] = V),
      (n[64] = x),
      (n[65] = S),
      (n[66] = s),
      (n[67] = ue),
      (n[68] = c),
      (n[69] = b),
      (n[70] = p),
      (n[71] = C),
      (n[72] = d),
      (n[73] = B),
      (n[74] = m),
      (n[75] = u),
      (n[76] = K))
    : (K = n[76]);
  let Re = o === `translation` ? ke : Oe,
    q;
  if (n[77] !== g || n[78] !== b || n[79] !== Re) {
    let e;
    (n[81] !== g || n[82] !== b
      ? ((e = (e) => {
          let t = b.includes(e.reason);
          return (0, A.jsxs)(
            `label`,
            {
              className: `flex cursor-interaction items-center justify-between gap-3 text-sm`,
              children: [
                (0, A.jsx)(`span`, {
                  children: g.formatMessage(e.labelMessage),
                }),
                (0, A.jsx)(`div`, {
                  className: `relative`,
                  children: (0, A.jsx)(oe, {
                    checked: t,
                    onCheckedChange: (t) => {
                      Ce((ee) =>
                        t
                          ? [...ee, e.reason]
                          : ee.filter((t) => t !== e.reason),
                      );
                    },
                  }),
                }),
              ],
            },
            e.reason,
          );
        }),
        (n[81] = g),
        (n[82] = b),
        (n[83] = e))
      : (e = n[83]),
      (q = Re.map(e)),
      (n[77] = g),
      (n[78] = b),
      (n[79] = Re),
      (n[80] = q));
  } else q = n[80];
  let J;
  n[84] === q
    ? (J = n[85])
    : ((J = (0, A.jsx)(`fieldset`, {
        className: `flex flex-col gap-3`,
        children: q,
      })),
      (n[84] = q),
      (n[85] = J));
  let ze;
  n[86] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = (0, A.jsx)(ie, {
        id: `codex.chatgpt.contentReferences.pronunciation.feedback.additionalFeedback`,
        defaultMessage: `Additional feedback`,
        description: `Screen-reader label for the pronunciation-card feedback text area displayed in Codex`,
      })),
      (n[86] = ze))
    : (ze = n[86]);
  let Y;
  n[87] === _
    ? (Y = n[88])
    : ((Y = (0, A.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: _,
        children: ze,
      })),
      (n[87] = _),
      (n[88] = Y));
  let Be;
  n[89] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = (e) => {
        Se(e.currentTarget.value);
      }),
      (n[89] = Be))
    : (Be = n[89]);
  let X;
  n[90] !== v || n[91] !== je || n[92] !== _
    ? ((X = (0, A.jsx)(ve, {
        id: _,
        maxLength: 1600,
        onChange: Be,
        placeholder: je,
        rows: 3,
        value: v,
        variant: `feedback`,
      })),
      (n[90] = v),
      (n[91] = je),
      (n[92] = _),
      (n[93] = X))
    : (X = n[93]);
  let Ve;
  n[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = (0, A.jsx)(ie, {
        id: `codex.chatgpt.contentReferences.pronunciation.feedback.submit`,
        defaultMessage: `Send feedback`,
        description: `Submit button in the pronunciation-card feedback popover displayed in Codex`,
      })),
      (n[94] = Ve))
    : (Ve = n[94]);
  let Z;
  n[95] !== V || n[96] !== x
    ? ((Z = (0, A.jsx)(re, {
        className: `self-center px-4`,
        color: `primary`,
        disabled: V,
        loading: x,
        size: `dialog`,
        type: `submit`,
        children: Ve,
      })),
      (n[95] = V),
      (n[96] = x),
      (n[97] = Z))
    : (Z = n[97]);
  let Q;
  n[98] !== K || n[99] !== J || n[100] !== Y || n[101] !== X || n[102] !== Z
    ? ((Q = (0, A.jsx)(he, {
        align: `end`,
        side: `top`,
        size: `large`,
        children: (0, A.jsxs)(`div`, {
          className: `flex flex-col p-3`,
          children: [
            Ie,
            Le,
            (0, A.jsxs)(`form`, {
              className: `mt-3 flex flex-col gap-3 border-t border-subtle pt-3`,
              onSubmit: K,
              children: [J, Y, X, Z],
            }),
          ],
        }),
      })),
      (n[98] = K),
      (n[99] = J),
      (n[100] = Y),
      (n[101] = X),
      (n[102] = Z),
      (n[103] = Q))
    : (Q = n[103]);
  let $;
  return (
    n[104] !== a || n[105] !== H || n[106] !== G || n[107] !== Q
      ? (($ = (0, A.jsxs)(ge, { open: a, onOpenChange: H, children: [G, Q] })),
        (n[104] = a),
        (n[105] = H),
        (n[106] = G),
        (n[107] = Q),
        (n[108] = $))
      : ($ = n[108]),
    $
  );
}
var De, k, A, Oe, ke;
function j() {
  return (j = e(() => {
    ((De = u()),
      o(),
      D(),
      de(),
      (k = ue()),
      i(),
      r(),
      m(),
      a(),
      f(),
      d(),
      me(),
      p(),
      se(),
      s(),
      ne(),
      (A = c()),
      (Oe = [
        {
          reason: `helpful`,
          labelMessage: n({
            id: `codex.chatgpt.contentReferences.pronunciation.feedback.helpful`,
            defaultMessage: `A. This pronunciation is helpful`,
            description: `Checkbox label in the pronunciation-card feedback popover. Keep the A. prefix as an ordered option marker.`,
          }),
        },
        {
          reason: `data_is_incorrect`,
          labelMessage: n({
            id: `codex.chatgpt.contentReferences.pronunciation.feedback.incorrect`,
            defaultMessage: `B. This pronunciation looks incorrect`,
            description: `Checkbox label in the pronunciation-card feedback popover. Keep the B. prefix as an ordered option marker.`,
          }),
        },
        {
          reason: `not_relevant_to_question`,
          labelMessage: n({
            id: `codex.chatgpt.contentReferences.pronunciation.feedback.notUseful`,
            defaultMessage: `C. I prefer not to see this pronunciation widget`,
            description: `Checkbox label in the pronunciation-card feedback popover. Keep the C. prefix as an ordered option marker.`,
          }),
        },
      ]),
      (ke = [
        {
          reason: `helpful`,
          labelMessage: n({
            id: `chatgpt.translation.feedback.helpful`,
            defaultMessage: `A. This translation is helpful`,
            description: `Reason in a translation-card feedback form; preserve the A. option prefix.`,
          }),
        },
        {
          reason: `data_is_incorrect`,
          labelMessage: n({
            id: `chatgpt.translation.feedback.incorrect`,
            defaultMessage: `B. This translation looks incorrect`,
            description: `Reason in a translation-card feedback form; preserve the B. option prefix.`,
          }),
        },
        {
          reason: `not_relevant_to_question`,
          labelMessage: n({
            id: `chatgpt.translation.feedback.notUseful`,
            defaultMessage: `C. I prefer not to see this translation`,
            description: `Reason in a translation-card feedback form; preserve the C. option prefix.`,
          }),
        },
      ]));
  }))();
}
function M(e) {
  return e.data.intent === `translation`
    ? `translation_card`
    : e.data.presentation === `inline_anchor`
      ? `inline_pronunciation`
      : `pronunciation_card`;
}
function N() {
  return (N = e(() => {}))();
}
export {
  we as _,
  y as a,
  xe as b,
  C as c,
  g as d,
  T as f,
  x as g,
  v as h,
  j as i,
  _ as l,
  S as m,
  N as n,
  b as o,
  h as p,
  O as r,
  Ce as s,
  M as t,
  E as u,
  Se as v,
  D as x,
  w as y,
};
//# sourceMappingURL=language-learning-synthesis-source-627e27fcf6c8.js.map
