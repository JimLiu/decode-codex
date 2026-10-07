import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  Bg as n,
  D$ as r,
  Din as i,
  Ein as a,
  GJt as o,
  HMt as s,
  Hcn as ee,
  IKt as c,
  KJt as l,
  L7t as u,
  ME as te,
  N3t as d,
  Nin as f,
  Oin as p,
  P$ as m,
  PE as h,
  PKt as ne,
  QMt as g,
  R7t as _,
  RKt as re,
  Rin as ie,
  SDt as v,
  UPt as y,
  Ucn as b,
  W7t as x,
  WMt as ae,
  YPt as oe,
  ZS as se,
  _7t as ce,
  cfn as S,
  cft as le,
  dkt as C,
  eC as ue,
  eNt as de,
  eln as fe,
  f7t as w,
  fOt as T,
  iOt as E,
  lOt as D,
  m7t as O,
  mkt as k,
  oft as A,
  sfn as j,
  tC as M,
  vYt as N,
  y7t as pe,
  zg as P,
} from "./app-shared-122c56612a72.js";
import {
  ES as F,
  Jln as me,
  TS as I,
  Uln as L,
  Vln as R,
  Xxn as z,
  Yln as B,
  Yxn as V,
} from "./app-initial-69cd8dbddec5.js";
import { n as he, r as H } from "./response-rating-control-a2c08be631ae.js";
import { n as U, t as W } from "./codex-thread-report-dialog-3dc7649ecb43.js";
var ge;
function G() {
  return (G = e(() => {
    (p(),
      (ge = [
        {
          id: `shouldnt_have_created`,
          label: a({
            id: `ImageGenFeedback.ShouldNotHaveCreated`,
            defaultMessage: `Shouldn't have created an image`,
            description: `Reason in the generated-image feedback form indicating that ChatGPT should not have created an image`,
          }),
        },
        {
          id: `dont_like_style`,
          label: a({
            id: `ImageGenFeedback.DontLikeStyle`,
            defaultMessage: `Don't like the style`,
            description: `Reason in the generated-image feedback form indicating that the user dislikes the visual style of the image`,
          }),
        },
        {
          id: `didnt_fully_follow_instructions`,
          label: a({
            id: `ImageGenFeedback.DidntFollowInstructions`,
            defaultMessage: `Didn't fully follow instructions`,
            description: `Reason in the generated-image feedback form indicating that the image did not fully follow the user's instructions`,
          }),
        },
        {
          id: `low_quality_or_distorted`,
          label: a({
            id: `ImageGenFeedback.LowQualityOrDistorted`,
            defaultMessage: `Low quality or distorted`,
            description: `Reason in the generated-image feedback form indicating poor image quality or visible distortion`,
          }),
        },
        {
          id: `odd_cropping`,
          label: a({
            id: `ImageGenFeedback.OddCropping`,
            defaultMessage: `Odd cropping`,
            description: `Reason in the generated-image feedback form indicating that the image is cropped in an unexpected or unhelpful way`,
          }),
        },
        {
          id: `inaccurate_editing`,
          label: a({
            id: `ImageGenFeedback.InaccurateEditing`,
            defaultMessage: `Inaccurate editing`,
            description: `Reason in the generated-image feedback form indicating that requested image edits were inaccurate`,
          }),
        },
        {
          id: `inaccurate_text_rendering`,
          label: a({
            id: `ImageGenFeedback.InaccurateTextRendering`,
            defaultMessage: `Inaccurate text rendering`,
            description: `Reason in the generated-image feedback form indicating that text within the image was rendered incorrectly`,
          }),
        },
        {
          id: `biased`,
          label: a({
            id: `ImageGenFeedback.Biased`,
            defaultMessage: `Biased`,
            description: `Reason in the generated-image feedback form indicating that the image contains bias`,
          }),
        },
        {
          id: `other`,
          label: a({
            id: `ImageGenFeedback.Other`,
            defaultMessage: `Other`,
            description: `Reason in the generated-image feedback form for feedback that does not fit another category`,
          }),
        },
      ]));
  }))();
}
var _e, K, q, J, Y;
function X() {
  return (X = e(() => {
    (w(),
      N(),
      k(),
      t(),
      l(),
      m(),
      E(),
      le(),
      (_e = _(o, ({ get: e }) => e(A).data?.trainingAllowed === !0)),
      (K = _(o, ({ get: e }) => {
        let {
          authLoading: t,
          accountInfoLoading: n,
          accountInfoError: r,
          authMethod: i,
          plan: a,
        } = e(v);
        return t || r || n || i !== `chatgpt` || a == null
          ? null
          : D(a) || T(a);
      })),
      (q = _(o, ({ get: e }) => {
        let t = e(C);
        return t.authLoading || t.accountLoading
          ? !1
          : t.authMethod == null ||
              (t.authMethod === `chatgpt` &&
                t.plan != null &&
                (!T(t.plan) || d(t.email ?? null)));
      })),
      (J = u(r, (e) => null)),
      (Y = u(r, (e) => `unknown`)),
      x(r, !1));
  }))();
}
function Z(e) {
  let t = (0, Ce.c)(96),
    {
      hasModelWrittenDil: r,
      hideFreeformInput: i,
      initialDetails: a,
      initialSelectedTags: o,
      isBusiness: s,
      onClose: c,
      onReport: l,
      onSubmit: u,
      variant: d,
    } = e,
    p = r !== void 0 && r,
    m = i !== void 0 && i,
    h;
  t[0] === o
    ? (h = t[1])
    : ((h = o === void 0 ? [] : o), (t[0] = o), (t[1] = h));
  let ne = h,
    g = d === void 0 ? `response` : d,
    _ = ie(),
    re = n(),
    v = pe(_e),
    y = ae(g === `image` && `298652888`),
    b = ce(g === `image` ? de : null, `298652888`),
    [x, oe] = (0, we.useState)(a),
    [S, le] = (0, we.useState)(ne),
    [C, fe] = (0, we.useState)(!1),
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z;
  if (
    t[2] !== x ||
    t[3] !== p ||
    t[4] !== m ||
    t[5] !== y ||
    t[6] !== _ ||
    t[7] !== re ||
    t[8] !== C ||
    t[9] !== c ||
    t[10] !== l ||
    t[11] !== u ||
    t[12] !== b ||
    t[13] !== S ||
    t[14] !== v ||
    t[15] !== g
  ) {
    let e = p ? [{ id: `visual-quality`, label: $.visual }, ...Te] : Te;
    (g === `image` &&
      (e = [
        ...ge.slice(0, -1),
        ...(b && !y
          ? [{ id: `safety-or-legal-concern`, label: $.safety }]
          : []),
        ...ge.slice(-1),
      ]),
      (E = g === `response` && m));
    let n = E ? void 0 : x,
      r;
    (t[32] !== S || t[33] !== n || t[34] !== v || t[35] !== g
      ? ((r = (g === `image` || v) && (S.length > 0 || !!n?.trim())),
        (t[32] = S),
        (t[33] = n),
        (t[34] = v),
        (t[35] = g),
        (t[36] = r))
      : (r = t[36]),
      (T = r));
    let i;
    t[37] !== x || t[38] !== l || t[39] !== g
      ? ((i = (e) => {
          (le((t) =>
            g === `response`
              ? [e]
              : t.includes(e)
                ? t.filter((t) => t !== e)
                : [...t, e],
          ),
            e === `safety-or-legal-concern` && l(x));
        }),
        (t[37] = x),
        (t[38] = l),
        (t[39] = g),
        (t[40] = i))
      : (i = t[40]);
    let a = i,
      o = async () => {
        if (T && !C) {
          if (S.includes(`safety-or-legal-concern`)) {
            l(x);
            return;
          }
          (fe(!0),
            (await u({ details: n, tags: S, tagChoices: e.map(Se) }).finally(
              () => {
                fe(!1);
              },
            )) &&
              re() &&
              c());
        }
      };
    ((w = se),
      (j = !0),
      t[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = { "aria-describedby": void 0 }), (t[41] = M))
        : (M = t[41]),
      t[42] === c
        ? (N = t[43])
        : ((N = (e) => {
            e || c();
          }),
          (t[42] = c),
          (t[43] = N)),
      (P = `feedback`),
      (F = `chatgpt`),
      (O = `flex max-h-dvh flex-col`),
      (k = (e) => {
        (e.preventDefault(), o());
      }),
      t[44] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, Q.jsx)(ue, {
            className: `shrink-0 p-4 pe-14 text-lg font-normal select-none`,
            children: (0, Q.jsx)(f, {
              id: `feedbackFormDialog.title`,
              defaultMessage: `Share feedback`,
              description: `Title for feedback dialog`,
            }),
          })),
          (t[44] = A))
        : (A = t[44]),
      (D = `min-h-0 overflow-y-auto p-4 pt-1`),
      (I = g === `image` ? `group` : `radiogroup`),
      t[45] === _
        ? (L = t[46])
        : ((L = _.formatMessage({
            id: `feedbackFormDialog.optionsLabel`,
            defaultMessage: `Feedback options`,
            description: `Accessible label for feedback options`,
          })),
          (t[45] = _),
          (t[46] = L)),
      (R = `flex flex-wrap gap-3 select-none`));
    let s;
    (t[47] !== a || t[48] !== S || t[49] !== g
      ? ((s = (e) =>
          (0, Q.jsx)(
            `button`,
            {
              type: `button`,
              role: g === `response` ? `radio` : void 0,
              "aria-checked": g === `response` ? S.includes(e.id) : void 0,
              "aria-pressed": g === `image` ? S.includes(e.id) : void 0,
              className: ee(
                `cursor-interaction inline-flex items-center justify-center gap-2 rounded-full border border-default px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`,
                S.includes(e.id)
                  ? `bg-primary-solid text-primary-solid`
                  : `text-default hover:bg-surface-secondary`,
              ),
              onClick: () => a(e.id),
              children: (0, Q.jsx)(f, { ...e.label }),
            },
            e.id,
          )),
        (t[47] = a),
        (t[48] = S),
        (t[49] = g),
        (t[50] = s))
      : (s = t[50]),
      (z = e.map(s)),
      (t[2] = x),
      (t[3] = p),
      (t[4] = m),
      (t[5] = y),
      (t[6] = _),
      (t[7] = re),
      (t[8] = C),
      (t[9] = c),
      (t[10] = l),
      (t[11] = u),
      (t[12] = b),
      (t[13] = S),
      (t[14] = v),
      (t[15] = g),
      (t[16] = w),
      (t[17] = T),
      (t[18] = E),
      (t[19] = D),
      (t[20] = O),
      (t[21] = k),
      (t[22] = A),
      (t[23] = j),
      (t[24] = M),
      (t[25] = N),
      (t[26] = P),
      (t[27] = F),
      (t[28] = I),
      (t[29] = L),
      (t[30] = R),
      (t[31] = z));
  } else
    ((w = t[16]),
      (T = t[17]),
      (E = t[18]),
      (D = t[19]),
      (O = t[20]),
      (k = t[21]),
      (A = t[22]),
      (j = t[23]),
      (M = t[24]),
      (N = t[25]),
      (P = t[26]),
      (F = t[27]),
      (I = t[28]),
      (L = t[29]),
      (R = t[30]),
      (z = t[31]));
  let B;
  t[51] !== I || t[52] !== L || t[53] !== R || t[54] !== z
    ? ((B = (0, Q.jsx)(`div`, {
        role: I,
        "aria-label": L,
        className: R,
        children: z,
      })),
      (t[51] = I),
      (t[52] = L),
      (t[53] = R),
      (t[54] = z),
      (t[55] = B))
    : (B = t[55]);
  let V;
  t[56] !== x || t[57] !== E || t[58] !== _
    ? ((V = E
        ? null
        : (0, Q.jsx)(`div`, {
            className: `mt-6`,
            children: (0, Q.jsx)(me, {
              variant: `feedback`,
              name: `feedback`,
              autoComplete: `off`,
              "aria-label": _.formatMessage({
                id: `chatgpt.feedback.additionalFeedback`,
                defaultMessage: `Additional feedback`,
                description: `Accessible label for the optional text field in the ChatGPT response feedback dialog`,
              }),
              placeholder: _.formatMessage({
                id: `feedbackFormDialog.detailsPlaceholder.optional`,
                defaultMessage: `Share details (optional)`,
                description: `Placeholder for an optional freeform feedback details field`,
              }),
              value: x ?? ``,
              onChange: (e) => oe(e.target.value),
              onKeyDown: xe,
            }),
          })),
      (t[56] = x),
      (t[57] = E),
      (t[58] = _),
      (t[59] = V))
    : (V = t[59]);
  let he;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = !1), (t[60] = he))
    : (he = t[60]);
  let H;
  t[61] === s
    ? (H = t[62])
    : ((H =
        s &&
        (0, Q.jsx)(f, {
          id: `chatgpt.feedback.workspaceDisclosure`,
          defaultMessage: `Your feedback can be used to improve ChatGPT. <link>Learn more</link>`,
          description: `Disclosure below the feedback form for a ChatGPT business workspace; the link explains how feedback data is used`,
          values: { link: be },
        })),
      (t[61] = s),
      (t[62] = H));
  let U;
  t[63] !== s || t[64] !== g
    ? ((U =
        !s &&
        g === `image` &&
        (0, Q.jsx)(f, {
          id: `chatgpt.feedback.imageConsumerDisclosure`,
          defaultMessage: `Submitting feedback will include this full conversation to help improve ChatGPT, even if 'Improve the model for everyone' is turned off. <link>Learn more</link>`,
          description: `Disclosure below the generated-image feedback form for a personal ChatGPT account explaining that submitting feedback includes the full conversation even when model training is disabled; the link explains data use`,
          values: { link: ye },
        })),
      (t[63] = s),
      (t[64] = g),
      (t[65] = U))
    : (U = t[65]);
  let W;
  t[66] !== s || t[67] !== g
    ? ((W =
        !s &&
        g === `response` &&
        (0, Q.jsx)(f, {
          id: `chatgpt.feedback.consumerDisclosure`,
          defaultMessage: `Your conversation will be included with your feedback to help improve ChatGPT. <link>Learn more</link>`,
          description: `Disclosure below the consumer ChatGPT feedback form explaining that the conversation accompanies submitted feedback; the link explains data use`,
          values: { link: ve },
        })),
      (t[66] = s),
      (t[67] = g),
      (t[68] = W))
    : (W = t[68]);
  let G;
  t[69] !== H || t[70] !== U || t[71] !== W
    ? ((G = (0, Q.jsxs)(`div`, {
        className: `mt-4 rounded-lg bg-surface-secondary p-3 text-xs text-secondary`,
        children: [he, H, U, W],
      })),
      (t[69] = H),
      (t[70] = U),
      (t[71] = W),
      (t[72] = G))
    : (G = t[72]);
  let K = !T,
    q;
  t[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, Q.jsx)(f, {
        id: `feedbackFormDialog.submit`,
        defaultMessage: `Submit`,
        description: `Label for the button that submits feedback`,
      })),
      (t[73] = q))
    : (q = t[73]);
  let J;
  t[74] !== C || t[75] !== K
    ? ((J = (0, Q.jsx)(`div`, {
        className: `mt-5 flex justify-end sm:mt-4`,
        children: (0, Q.jsx)(te, {
          color: `primary`,
          size: `dialog`,
          type: `submit`,
          disabled: K,
          loading: C,
          children: q,
        }),
      })),
      (t[74] = C),
      (t[75] = K),
      (t[76] = J))
    : (J = t[76]);
  let Y;
  t[77] !== D || t[78] !== B || t[79] !== V || t[80] !== G || t[81] !== J
    ? ((Y = (0, Q.jsxs)(`div`, { className: D, children: [B, V, G, J] })),
      (t[77] = D),
      (t[78] = B),
      (t[79] = V),
      (t[80] = G),
      (t[81] = J),
      (t[82] = Y))
    : (Y = t[82]);
  let X;
  t[83] !== O || t[84] !== k || t[85] !== A || t[86] !== Y
    ? ((X = (0, Q.jsxs)(`form`, {
        className: O,
        onSubmit: k,
        children: [A, Y],
      })),
      (t[83] = O),
      (t[84] = k),
      (t[85] = A),
      (t[86] = Y),
      (t[87] = X))
    : (X = t[87]);
  let Z;
  return (
    t[88] !== w ||
    t[89] !== j ||
    t[90] !== M ||
    t[91] !== N ||
    t[92] !== P ||
    t[93] !== F ||
    t[94] !== X
      ? ((Z = (0, Q.jsx)(w, {
          open: j,
          contentProps: M,
          onOpenChange: N,
          size: P,
          variant: F,
          children: X,
        })),
        (t[88] = w),
        (t[89] = j),
        (t[90] = M),
        (t[91] = N),
        (t[92] = P),
        (t[93] = F),
        (t[94] = X),
        (t[95] = Z))
      : (Z = t[95]),
    Z
  );
}
function ve(e) {
  return (0, Q.jsx)(
    R,
    {
      appearance: `secondary`,
      initiator: `open_in_browser_bridge`,
      href: `https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance`,
      openTarget: `external-browser`,
      children: e,
    },
    `learn-more`,
  );
}
function ye(e) {
  return (0, Q.jsx)(
    R,
    {
      appearance: `secondary`,
      initiator: `open_in_browser_bridge`,
      href: `https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance`,
      openTarget: `external-browser`,
      children: e,
    },
    `learn-more`,
  );
}
function be(e) {
  return (0, Q.jsx)(
    R,
    {
      appearance: `secondary`,
      initiator: `open_in_browser_bridge`,
      href: `https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance`,
      openTarget: `external-browser`,
      children: e,
    },
    `learn-more`,
  );
}
function xe(e) {
  e.key !== `Enter` ||
    e.shiftKey ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.nativeEvent.isComposing ||
    (e.preventDefault(), e.currentTarget.form?.requestSubmit());
}
function Se(e) {
  let { id: t } = e;
  return t;
}
var Ce, we, Q, $, Te;
function Ee() {
  return (Ee = e(() => {
    ((Ce = j()),
      b(),
      w(),
      (we = S()),
      p(),
      h(),
      M(),
      L(),
      B(),
      s(),
      g(),
      P(),
      G(),
      X(),
      (Q = fe()),
      ($ = i({
        visual: {
          id: `chatgpt.feedback.visual`,
          defaultMessage: `Visual is unhelpful or broken`,
          description: `Reason in the ChatGPT response feedback dialog for a model-generated interactive visual that is not useful, fails to render, or cannot be used`,
        },
        incorrect: {
          id: `chatgpt.feedback.incorrect`,
          defaultMessage: `Incorrect or incomplete`,
          description: `Reason for negative feedback on a ChatGPT response that contains mistakes or omits important information`,
        },
        request: {
          id: `chatgpt.feedback.request`,
          defaultMessage: `Not what I asked for`,
          description: `Reason for negative feedback on a ChatGPT response that misunderstood the user's request`,
        },
        slow: {
          id: `chatgpt.feedback.slow`,
          defaultMessage: `Slow or buggy`,
          description: `Reason for negative feedback on a slow or broken ChatGPT response`,
        },
        style: {
          id: `chatgpt.feedback.style`,
          defaultMessage: `Style or tone`,
          description: `Reason for negative feedback on the writing style or tone of a ChatGPT response`,
        },
        safety: {
          id: `chatgpt.feedback.safety`,
          defaultMessage: `Safety or legal concern`,
          description: `Feedback option that opens the safety and legal report flow for a ChatGPT response`,
        },
        other: {
          id: `chatgpt.feedback.other`,
          defaultMessage: `Other`,
          description: `Reason for negative feedback on a ChatGPT response when no other category applies`,
        },
      })),
      (Te = [
        { id: `incorrect-or-incomplete`, label: $.incorrect },
        { id: `not-what-i-asked-for`, label: $.request },
        { id: `slow-or-buggy`, label: $.slow },
        { id: `style-or-tone`, label: $.style },
        { id: `safety-or-legal-concern`, label: $.safety },
        { id: `other`, label: $.other },
      ]));
  }))();
}
function De(e) {
  let t = (0, ke.c)(18),
    {
      conversationId: i,
      disabled: a,
      messageId: o,
      hasModelWrittenDil: s,
      isAnimated: ee,
      variant: c,
      onRatingSelected: l,
      renderControl: u,
    } = e,
    te = a !== void 0 && a,
    d = O(r),
    f = ie(),
    p = n(),
    m = pe(F),
    h = pe(_e),
    g = pe(K),
    _ = ce(J, o),
    [v, y] = (0, Ae.useState)(!1),
    b = ae(`2221440816`);
  if (!m || g == null || !h) {
    let e;
    return (
      t[0] === u
        ? (e = t[1])
        : ((e = u?.(null) ?? null), (t[0] = u), (t[1] = e)),
      e
    );
  }
  let x;
  if (
    t[2] !== i ||
    t[3] !== te ||
    t[4] !== s ||
    t[5] !== b ||
    t[6] !== f ||
    t[7] !== ee ||
    t[8] !== g ||
    t[9] !== p ||
    t[10] !== o ||
    t[11] !== l ||
    t[12] !== v ||
    t[13] !== _ ||
    t[14] !== u ||
    t[15] !== d ||
    t[16] !== c
  ) {
    let e = (t, n) => {
        re(d, Z, {
          hasModelWrittenDil: s,
          hideFreeformInput: g && b,
          initialDetails: t,
          initialSelectedTags: n == null ? void 0 : [n],
          isBusiness: g,
          onReport: (t) => {
            (ne(d, Z),
              re(d, W, {
                chatGptMessageId: o,
                reportEntityType: `conversation`,
                reportReasonsEntityType: `message`,
                threadId: i,
                onBackToFeedback: () => e(t, `safety-or-legal-concern`),
              }));
          },
          onSubmit: async (e) => {
            let { details: t, tags: n, tagChoices: r } = e;
            try {
              return (
                await d.get(V).submitMessageFeedback(g, {
                  conversation_id: i,
                  message_id: o,
                  rating: `thumbsDown`,
                  render_state: d.get(Y, o),
                  text: t,
                  tags: n,
                  tag_choices: r,
                }),
                d.get(oe).success(f.formatMessage(Me.thanks)),
                !0
              );
            } catch {
              return (
                d.get(oe).danger(f.formatMessage(Me.error), {
                  errorAnalytics: {
                    toastId: `message_feedback_failed`,
                    operation: `submit_message_feedback`,
                    errorCategory: `message`,
                    conversationId: i,
                    retryable: !0,
                  },
                }),
                !1
              );
            }
          },
        });
      },
      n = async (t) => {
        if (!(te || v)) {
          (y(!0), t != null && l?.(t));
          try {
            let n = d.get(V),
              r = { conversation_id: i, message_id: o };
            (t == null
              ? await n.clearMessageFeedback(g, r)
              : await n.submitMessageFeedback(g, {
                  ...r,
                  rating: t,
                  render_state: d.get(Y, o),
                }),
              d.set(J, o, t),
              t === `thumbsDown` && p() && e());
          } catch {
            d.get(oe).danger(f.formatMessage(Me.error), {
              errorAnalytics: {
                toastId: `message_feedback_failed`,
                operation:
                  t == null
                    ? `clear_message_feedback`
                    : `submit_message_feedback`,
                errorCategory: `message`,
                conversationId: i,
                retryable: !0,
              },
            });
          }
          y(!1);
        }
      },
      r = {
        variant: c,
        isAnimated: ee,
        disabled: te || v,
        rating: _,
        onRate: (e) => void n(_ === e ? null : e),
        shouldRestoreFocus: Oe,
      };
    ((x = u == null ? (0, je.jsx)(he, { ...r }) : u(r, (e) => void n(e))),
      (t[2] = i),
      (t[3] = te),
      (t[4] = s),
      (t[5] = b),
      (t[6] = f),
      (t[7] = ee),
      (t[8] = g),
      (t[9] = p),
      (t[10] = o),
      (t[11] = l),
      (t[12] = v),
      (t[13] = _),
      (t[14] = u),
      (t[15] = d),
      (t[16] = c),
      (t[17] = x));
  } else x = t[17];
  return x;
}
function Oe(e) {
  return e !== `thumbsDown`;
}
var ke, Ae, je, Me;
function Ne() {
  return (Ne = e(() => {
    ((ke = j()),
      w(),
      (Ae = S()),
      p(),
      c(),
      y(),
      I(),
      H(),
      U(),
      m(),
      s(),
      P(),
      z(),
      Ee(),
      X(),
      (je = fe()),
      (Me = i({
        error: {
          id: `chatgpt.feedback.error`,
          defaultMessage: `Couldn’t submit feedback`,
          description: `Error toast when a ChatGPT response or conversation rating cannot be saved`,
        },
        thanks: {
          id: `chatgpt.feedback.thanks`,
          defaultMessage: `Thanks for your feedback`,
          description: `Confirmation after saving feedback about a ChatGPT response`,
        },
      })));
  }))();
}
export { q as a, _e as c, Ee as i, Ne as n, X as o, Z as r, K as s, De as t };
//# sourceMappingURL=message-rating-366595a80789.js.map
