import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  D$ as n,
  DT as r,
  Din as i,
  GJt as a,
  Gj as o,
  HMt as s,
  Hcn as c,
  IKt as l,
  IT as u,
  Jy as d,
  KJt as f,
  LE as ee,
  Lg as p,
  ME as m,
  MS as h,
  NS as g,
  Nin as _,
  Oin as v,
  P$ as y,
  PE as b,
  PKt as te,
  QT as ne,
  RE as re,
  RKt as ie,
  Rg as ae,
  Rin as oe,
  Stn as se,
  Ucn as x,
  VS as S,
  WMt as C,
  XT as ce,
  Yy as le,
  ZA as ue,
  ZRt as de,
  _7t as w,
  cfn as T,
  d_ as fe,
  eln as pe,
  f7t as E,
  f_ as me,
  m7t as D,
  nzt as he,
  sfn as ge,
  tM as _e,
  xtn as ve,
  y7t as O,
} from "./app-shared-122c56612a72.js";
import {
  ES as ye,
  Ggn as be,
  KPn as xe,
  TS as Se,
  bC as Ce,
  ban as k,
  e_n as we,
  gan as A,
  iFn as Te,
  vC as Ee,
} from "./app-initial-69cd8dbddec5.js";
import {
  Bc as De,
  Vc as Oe,
  nh as ke,
  th as Ae,
} from "./app-primary-1a9a7a89414a.js";
import { n as je, t as Me } from "./feedback-legal-notice-85c1b33cf6c2.js";
import { i as Ne, n as Pe, r as Fe } from "./surface-741f49179d52.js";
import { a as Ie, r as Le } from "./editable-plan-tab-9b9e32ef08b4.js";
import { n as j, t as M } from "./plan-side-panel-adbb91eb00b9.js";
import { n as Re, t as N } from "./feedback-form-dialog-6f910adabaa9.js";
import { n as P, r as F } from "./response-rating-control-a2c08be631ae.js";
import { n as I, t as ze } from "./codex-thread-report-dialog-3dc7649ecb43.js";
function Be(e) {
  let t = (0, z.c)(15),
    {
      hasArtifacts: n,
      reportEntityType: r,
      renderControl: i,
      threadId: s,
      turnId: c,
    } = e,
    l = n !== void 0 && n,
    u = r === void 0 ? `thread` : r,
    d = D(a),
    [f, ee] = (0, B.useState)(null),
    p = O(he),
    m = C(`584954669`),
    h;
  if (
    t[0] !== l ||
    t[1] !== p ||
    t[2] !== i ||
    t[3] !== u ||
    t[4] !== m ||
    t[5] !== d ||
    t[6] !== f ||
    t[7] !== s ||
    t[8] !== c
  ) {
    let e = (e, t, r) => {
        let i = t === void 0 ? `` : t,
          a = l ? G[e] : Ve[e],
          o = m ? a : a.filter(R);
        ie(d, N, {
          belowFreeformContent: (0, V.jsx)(Me, {}),
          freeformFeedbackRequired: !1,
          initialDetails: i,
          initialSelectedOptionId: r,
          onOptionSelect: (t) => {
            let { details: r, selectedOptionId: i } = t;
            i === H && (te(d, N), n(r, e));
          },
          onSubmit: (t) => {
            let { details: r, selectedOptionId: i } = t;
            if (i === H) {
              n(r, e);
              return;
            }
            return p.submitCodexAnalyticsEvent?.({
              action: `submit_turn_feedback`,
              eventKind: `action`,
              threadId: s,
              turnId: c,
              metadata: { details: r, has_artifacts: l, selected_option: i },
            });
          },
          options: o,
        });
      },
      n = (t, n) => {
        ie(d, ze, {
          onBackToFeedback: () => {
            e(n, t, H);
          },
          reportEntityType: u,
          threadId: s,
        });
      },
      r;
    t[10] !== p || t[11] !== d || t[12] !== s || t[13] !== c
      ? ((r = (e) => {
          if ((ee(e), e == null)) return;
          let t = d.get(o, s);
          p.submitCodexAnalyticsEvent?.({
            eventKind: `turn_rating`,
            threadId: s,
            turnId: c,
            sessionId: t === s && d.get(_e, s) != null ? null : t,
            rating: e,
          });
        }),
        (t[10] = p),
        (t[11] = d),
        (t[12] = s),
        (t[13] = c),
        (t[14] = r))
      : (r = t[14]);
    let a = r,
      g = {
        rating: f == null ? null : U[f],
        onRate: (t) => {
          let n = t === `thumbsUp` ? `thumbs_up` : `thumbs_down`,
            r = f === n ? null : n;
          (a(r), r != null && e(r));
        },
        shouldRestoreFocus: L,
      };
    ((h =
      i == null
        ? (0, V.jsx)(P, { ...g })
        : i(g, (e) => a(e === `thumbsUp` ? `thumbs_up` : null))),
      (t[0] = l),
      (t[1] = p),
      (t[2] = i),
      (t[3] = u),
      (t[4] = m),
      (t[5] = d),
      (t[6] = f),
      (t[7] = s),
      (t[8] = c),
      (t[9] = h));
  } else h = t[9];
  return h;
}
function L(e) {
  return e == null;
}
function R(e) {
  return e.id !== H;
}
var z, B, V, H, U, W, G, Ve;
function K() {
  return (K = e(() => {
    ((z = ge()),
      E(),
      (B = T()),
      v(),
      ue(),
      l(),
      Re(),
      je(),
      F(),
      de(),
      f(),
      s(),
      I(),
      (V = pe()),
      (H = `safety_or_legal_concern`),
      (U = { thumbs_down: `thumbsDown`, thumbs_up: `thumbsUp` }),
      (W = i({
        wrongPresentationLength: {
          id: `turnRatingControls.artifactFeedback.wrongPresentationLength`,
          defaultMessage: `Wrong presentation length`,
          description: `Feedback option for an artifact with the wrong presentation length`,
        },
        poorWriting: {
          id: `turnRatingControls.artifactFeedback.poorWriting`,
          defaultMessage: `Poor writing`,
          description: `Feedback option for an artifact with poor writing`,
        },
        poorStyleFormatOrVisuals: {
          id: `turnRatingControls.artifactFeedback.poorStyleFormatOrVisuals`,
          defaultMessage: `Poor style, format, or visuals`,
          description: `Feedback option for an artifact with poor style, formatting, or visuals`,
        },
        wrongTopicsOrSubtopics: {
          id: `turnRatingControls.artifactFeedback.wrongTopicsOrSubtopics`,
          defaultMessage: `Wrong topics or subtopics`,
          description: `Feedback option for an artifact with incorrect topic coverage`,
        },
        didntFollowMyInstructions: {
          id: `turnRatingControls.artifactFeedback.didntFollowMyInstructions`,
          defaultMessage: `Didn't follow my instructions`,
          description: `Feedback option for an artifact that missed instructions`,
        },
        didntFollowMyTemplate: {
          id: `turnRatingControls.artifactFeedback.didntFollowMyTemplate`,
          defaultMessage: `Didn't follow my template`,
          description: `Feedback option for an artifact that missed the template`,
        },
        incorrectContent: {
          id: `turnRatingControls.artifactFeedback.incorrectContent`,
          defaultMessage: `Incorrect content`,
          description: `Feedback option for an artifact with incorrect content`,
        },
        goodContent: {
          id: `turnRatingControls.artifactFeedback.goodContent`,
          defaultMessage: `Good content`,
          description: `Positive feedback option for artifact content`,
        },
        goodWritingQuality: {
          id: `turnRatingControls.artifactFeedback.goodWritingQuality`,
          defaultMessage: `Good writing quality`,
          description: `Positive feedback option for artifact writing quality`,
        },
        goodStyleFormatOrVisuals: {
          id: `turnRatingControls.artifactFeedback.goodStyleFormatOrVisuals`,
          defaultMessage: `Good style, format, or visuals`,
          description: `Positive feedback option for artifact style, formatting, or visuals`,
        },
        followedMyInstructionsWell: {
          id: `turnRatingControls.artifactFeedback.followedMyInstructionsWell`,
          defaultMessage: `Followed my instructions well`,
          description: `Positive feedback option for following instructions`,
        },
        generatedQuickly: {
          id: `turnRatingControls.artifactFeedback.generatedQuickly`,
          defaultMessage: `Generated quickly`,
          description: `Positive feedback option for fast artifact generation`,
        },
        solvedMyTask: {
          id: `turnRatingControls.feedback.solvedMyTask`,
          defaultMessage: `Solved my task`,
          description: `Positive feedback option for a turn that solved the task`,
        },
        followedMyInstructions: {
          id: `turnRatingControls.feedback.followedMyInstructions`,
          defaultMessage: `Followed my instructions`,
          description: `Positive feedback option for following instructions`,
        },
        goodCodeOrOutputQuality: {
          id: `turnRatingControls.feedback.goodCodeOrOutputQuality`,
          defaultMessage: `Good code / output quality`,
          description: `Positive feedback option for good code or output quality`,
        },
        fastAndEfficient: {
          id: `turnRatingControls.feedback.fastAndEfficient`,
          defaultMessage: `Fast and efficient`,
          description: `Positive feedback option for fast and efficient work`,
        },
        usefulAutonomy: {
          id: `turnRatingControls.feedback.usefulAutonomy`,
          defaultMessage: `Useful autonomy`,
          description: `Positive feedback option for useful autonomous behavior`,
        },
        incorrectOrIncomplete: {
          id: `turnRatingControls.feedback.incorrectOrIncomplete`,
          defaultMessage: `Incorrect or incomplete`,
          description: `Negative feedback option for incorrect or incomplete work`,
        },
        offTrackOrWrongScope: {
          id: `turnRatingControls.feedback.offTrackOrWrongScope`,
          defaultMessage: `Off track / wrong scope`,
          description: `Negative feedback option for going off track or out of scope`,
        },
        lostContext: {
          id: `turnRatingControls.feedback.lostContext`,
          defaultMessage: `Lost context`,
          description: `Negative feedback option for losing context`,
        },
        slowOrBuggy: {
          id: `turnRatingControls.feedback.slowOrBuggy`,
          defaultMessage: `Slow or buggy`,
          description: `Negative feedback option for slow or buggy behavior`,
        },
        safetyOrLegalConcern: {
          id: `turnRatingControls.feedback.safetyOrLegalConcern`,
          defaultMessage: `Safety or legal concern`,
          description: `Negative feedback option that opens a safety or legal report flow`,
        },
        other: {
          id: `turnRatingControls.feedback.other`,
          defaultMessage: `Other`,
          description: `Feedback option for other feedback`,
        },
      })),
      (G = {
        thumbs_down: [
          { id: `wrong_presentation_length`, label: W.wrongPresentationLength },
          { id: `poor_writing`, label: W.poorWriting },
          {
            id: `poor_style_format_or_visuals`,
            label: W.poorStyleFormatOrVisuals,
          },
          { id: `wrong_topics_or_subtopics`, label: W.wrongTopicsOrSubtopics },
          {
            id: `didnt_follow_my_instructions`,
            label: W.didntFollowMyInstructions,
          },
          { id: `didnt_follow_my_template`, label: W.didntFollowMyTemplate },
          { id: `incorrect_content`, label: W.incorrectContent },
          { id: H, label: W.safetyOrLegalConcern },
        ],
        thumbs_up: [
          { id: `good_content`, label: W.goodContent },
          { id: `good_writing_quality`, label: W.goodWritingQuality },
          {
            id: `good_style_format_or_visuals`,
            label: W.goodStyleFormatOrVisuals,
          },
          {
            id: `followed_my_instructions_well`,
            label: W.followedMyInstructionsWell,
          },
          { id: `generated_quickly`, label: W.generatedQuickly },
        ],
      }),
      (Ve = {
        thumbs_down: [
          { id: `incorrect_or_incomplete`, label: W.incorrectOrIncomplete },
          {
            id: `didnt_follow_my_instructions`,
            label: W.didntFollowMyInstructions,
          },
          { id: `off_track_or_wrong_scope`, label: W.offTrackOrWrongScope },
          { id: `lost_context`, label: W.lostContext },
          { id: `slow_or_buggy`, label: W.slowOrBuggy },
          { id: H, label: W.safetyOrLegalConcern },
          { id: `other`, label: W.other },
        ],
        thumbs_up: [
          { id: `solved_my_task`, label: W.solvedMyTask },
          { id: `followed_my_instructions`, label: W.followedMyInstructions },
          {
            id: `good_code_or_output_quality`,
            label: W.goodCodeOrOutputQuality,
          },
          { id: `fast_and_efficient`, label: W.fastAndEfficient },
          { id: `useful_autonomy`, label: W.usefulAutonomy },
          { id: `other`, label: W.other },
        ],
      }));
  }))();
}
var q, He;
function J() {
  return (J = e(() => {
    (T(),
      (q = pe()),
      (He = (e) =>
        (0, q.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, q.jsx)(`path`, {
            d: `M7.33496 16V12.665H4C3.63273 12.665 3.33496 12.3673 3.33496 12C3.33496 11.6327 3.63273 11.335 4 11.335H8C8.36727 11.335 8.66504 11.6327 8.66504 12V16C8.66504 16.3673 8.36727 16.665 8 16.665C7.63273 16.665 7.33496 16.3673 7.33496 16ZM11.335 4C11.335 3.63273 11.6327 3.33496 12 3.33496C12.3673 3.33496 12.665 3.63273 12.665 4V7.33496H16L16.1338 7.34863C16.4369 7.41057 16.665 7.67857 16.665 8C16.665 8.32143 16.4369 8.58943 16.1338 8.65137L16 8.66504H12C11.6327 8.66504 11.335 8.36727 11.335 8V4Z`,
          }),
        })));
  }))();
}
function Y(e) {
  let t = (0, Ge.c)(4);
  if (e.showOpenButton === !1) {
    let n;
    return (
      t[0] === e
        ? (n = t[1])
        : ((n = (0, Z.jsx)(X, { ...e })), (t[0] = e), (t[1] = n)),
      n
    );
  }
  let n;
  return (
    t[2] === e
      ? (n = t[3])
      : ((n = (0, Z.jsxs)(Z.Fragment, {
          children: [
            (0, Z.jsx)(Z.Fragment, { children: (0, Z.jsx)(Ue, { ...e }) }),
            null,
          ],
        })),
        (t[2] = e),
        (t[3] = n)),
    n
  );
}
function Ue(e) {
  let t = (0, Ge.c)(25),
    r = D(n),
    i = O(k.activeTab$),
    a = O(Le),
    o = O(xe),
    s = (0, Ke.useId)(),
    c = e.turnId ?? s,
    l = O(we),
    u = w(Ie, `${l}:${e.conversationId}:${c}`),
    d = oe(),
    f;
  t[0] === d
    ? (f = t[1])
    : ((f = d.formatMessage({
        id: `localConversation.planSummary.title`,
        defaultMessage: `Plan`,
        description: `Title for the plan summary card header`,
      })),
      (t[0] = d),
      (t[1] = f));
  let ee = f,
    p;
  t[2] !== u ||
  t[3] !== c ||
  t[4] !== e.conversationId ||
  t[5] !== e.cwd ||
  t[6] !== e.hideCodeBlocks ||
  t[7] !== e.item.content ||
  t[8] !== e.turnId ||
  t[9] !== r ||
  t[10] !== ee
    ? ((p = () => {
        j(r, {
          content: u ?? e.item.content,
          conversationId: e.conversationId,
          cwd: e.cwd,
          hideCodeBlocks: e.hideCodeBlocks,
          key: c,
          planKey: e.turnId,
          title: ee,
        });
      }),
      (t[2] = u),
      (t[3] = c),
      (t[4] = e.conversationId),
      (t[5] = e.cwd),
      (t[6] = e.hideCodeBlocks),
      (t[7] = e.item.content),
      (t[8] = e.turnId),
      (t[9] = r),
      (t[10] = ee),
      (t[11] = p))
    : (p = t[11]);
  let m = p,
    h = e.item.completed && o && a?.key === c && i?.tabId === a.tabId,
    g;
  t[12] !== i || t[13] !== h || t[14] !== m || t[15] !== r
    ? ((g = () => {
        if (h && i != null) {
          k.closeTab(r, i.tabId);
          return;
        }
        m();
      }),
      (t[12] = i),
      (t[13] = h),
      (t[14] = m),
      (t[15] = r),
      (t[16] = g))
    : (g = t[16]);
  let _ = g,
    v;
  t[17] !== u || t[18] !== e.item
    ? ((v = u == null ? e.item : { ...e.item, content: u }),
      (t[17] = u),
      (t[18] = e.item),
      (t[19] = v))
    : (v = t[19]);
  let y = e.item.completed ? _ : void 0,
    b;
  return (
    t[20] !== h || t[21] !== e || t[22] !== v || t[23] !== y
      ? ((b = (0, Z.jsx)(X, {
          ...e,
          item: v,
          isThreadPreview: !0,
          isThreadPreviewCollapsed: h,
          onOpenInSidePanel: y,
        })),
        (t[20] = h),
        (t[21] = e),
        (t[22] = v),
        (t[23] = y),
        (t[24] = b))
      : (b = t[24]),
    b
  );
}
function X(e) {
  let n = (0, Ge.c)(106),
    {
      item: i,
      conversationId: a,
      cwd: o,
      hideCodeBlocks: s,
      defaultCollapsed: l,
      hasArtifacts: u,
      reportEntityType: d,
      showOpenButton: f,
      turnId: g,
      isThreadPreview: v,
      isThreadPreviewCollapsed: y,
      onOpenInSidePanel: b,
    } = e,
    te = s !== void 0 && s,
    ne = l !== void 0 && l,
    re = u !== void 0 && u,
    ie = d === void 0 ? `thread` : d,
    ae = f === void 0 || f,
    x = v !== void 0 && v,
    S = y !== void 0 && y,
    [C, ue] = (0, Ke.useState)(ne),
    de = O(we),
    w = oe(),
    T = O(he),
    pe = O(ye);
  ae && i.completed;
  let E;
  n[0] !== i.completed || n[1] !== i.content
    ? ((E = i.completed && i.content.trim().length > 0),
      (n[0] = i.completed),
      (n[1] = i.content),
      (n[2] = E))
    : (E = n[2]);
  let me = E,
    D;
  n[3] !== i.completed || n[4] !== i.content
    ? ((D = i.completed && i.content.trim().length > 0),
      (n[3] = i.completed),
      (n[4] = i.content),
      (n[5] = D))
    : (D = n[5]);
  let ge = D,
    _e = me && !0,
    ve = ge && !0,
    be = pe && g != null && T.submitCodexAnalyticsEvent != null && !0,
    xe;
  n[6] === w
    ? (xe = n[7])
    : ((xe = w.formatMessage({
        id: `localConversation.planSummary.download`,
        defaultMessage: `Download plan`,
        description: `Tooltip text for button that downloads the plan markdown`,
      })),
      (n[6] = w),
      (n[7] = xe));
  let Se = xe,
    Ce;
  n[8] === w
    ? (Ce = n[9])
    : ((Ce = w.formatMessage({
        id: `localConversation.planSummary.openInSidePanel`,
        defaultMessage: `Open plan in side panel`,
        description: `Tooltip text for button that opens the plan in the side panel`,
      })),
      (n[8] = w),
      (n[9] = Ce));
  let k = Ce,
    A;
  n[10] === w
    ? (A = n[11])
    : ((A = w.formatMessage({
        id: `localConversation.planSummary.closeSidePanel`,
        defaultMessage: `Close plan side panel`,
        description: `Accessible label for the collapsed plan card that closes the plan side panel`,
      })),
      (n[10] = w),
      (n[11] = A));
  let Te = A,
    Oe;
  n[12] !== w || n[13] !== C
    ? ((Oe = C
        ? w.formatMessage({
            id: `localConversation.planSummary.expand`,
            defaultMessage: `Expand plan summary`,
            description: `Aria label for button that expands a collapsed plan summary`,
          })
        : w.formatMessage({
            id: `localConversation.planSummary.collapse`,
            defaultMessage: `Collapse plan summary`,
            description: `Aria label for button that collapses the plan summary content`,
          })),
      (n[12] = w),
      (n[13] = C),
      (n[14] = Oe))
    : (Oe = n[14]);
  let ke = Oe,
    je;
  n[15] === i.content
    ? (je = n[16])
    : ((je = () => {
        let e = new Blob([i.content], { type: `text/markdown;charset=utf-8` }),
          t = URL.createObjectURL(e),
          n = document.createElement(`a`);
        ((n.href = t), (n.download = Je), n.click(), URL.revokeObjectURL(t));
      }),
      (n[15] = i.content),
      (n[16] = je));
  let Me = je,
    Ne;
  n[17] !== a || n[18] !== i.content || n[19] !== T || n[20] !== g
    ? ((Ne = (e) => {
        (g != null &&
          T.submitCodexAnalyticsEvent?.({
            action: `copy`,
            eventKind: `action`,
            metadata: { surface: `plan_summary` },
            threadId: a,
            turnId: g,
          }),
          t(i.content, e));
      }),
      (n[17] = a),
      (n[18] = i.content),
      (n[19] = T),
      (n[20] = g),
      (n[21] = Ne))
    : (Ne = n[21]);
  let Ie = Ne,
    Le = x
      ? `max-h-[200px] cursor-default border border-default !bg-surface-elevated-secondary/50 select-none extension:!bg-background-primary-soft/50`
      : void 0,
    j;
  n[22] !== x || n[23] !== S || n[24] !== b
    ? ((j =
        x && !S && b != null
          ? (0, Z.jsx)(`button`, {
              type: `button`,
              "aria-hidden": !0,
              tabIndex: -1,
              className: `absolute inset-0 z-10 cursor-interaction`,
              onClick: b,
            })
          : null),
      (n[22] = x),
      (n[23] = S),
      (n[24] = b),
      (n[25] = j))
    : (j = n[25]);
  let M;
  n[26] !== Te || n[27] !== S || n[28] !== b
    ? ((M =
        S && b != null
          ? (0, Z.jsx)(`button`, {
              type: `button`,
              "aria-label": Te,
              className: `absolute inset-0 z-10 flex cursor-interaction items-center justify-end px-3 text-tertiary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
              onClick: b,
              children: (0, Z.jsx)(`span`, {
                className: `flex size-6 items-center justify-center rounded-full hover:bg-primary-ghost-hover electron:rounded-md`,
                children: (0, Z.jsx)(He, {
                  className: `icon-sm`,
                  "aria-hidden": !0,
                }),
              }),
            })
          : null),
      (n[26] = Te),
      (n[27] = S),
      (n[28] = b),
      (n[29] = M))
    : (M = n[29]);
  let Re = x
      ? `inline-flex items-center gap-2 font-normal text-tertiary`
      : `font-semibold text-default`,
    N;
  n[30] === Re
    ? (N = n[31])
    : ((N = c(`text-base leading-tight`, Re)), (n[30] = Re), (n[31] = N));
  let P;
  n[32] === x
    ? (P = n[33])
    : ((P = x ? (0, Z.jsx)(ee, { className: `shrink-0`, asset: le }) : null),
      (n[32] = x),
      (n[33] = P));
  let F;
  n[34] === i.completed
    ? (F = n[35])
    : ((F = i.completed
        ? (0, Z.jsx)(_, {
            id: `localConversation.planSummary.title`,
            defaultMessage: `Plan`,
            description: `Title for the plan summary card header`,
          })
        : (0, Z.jsx)(Ee, {
            children: (0, Z.jsx)(_, {
              id: `localConversation.planSummary.titleWriting`,
              defaultMessage: `Writing plan`,
              description: `Title for the plan summary card header while the plan is still being written`,
            }),
          })),
      (n[34] = i.completed),
      (n[35] = F));
  let I;
  n[36] !== N || n[37] !== P || n[38] !== F
    ? ((I = (0, Z.jsxs)(`span`, { className: N, children: [P, F] })),
      (n[36] = N),
      (n[37] = P),
      (n[38] = F),
      (n[39] = I))
    : (I = n[39]);
  let ze = S && `hidden`,
    L;
  n[40] === ze
    ? (L = n[41])
    : ((L = c(`relative z-20 flex items-center gap-1`, ze)),
      (n[40] = ze),
      (n[41] = L));
  let R;
  n[42] !== Se || n[43] !== Me || n[44] !== ve
    ? ((R = ve
        ? (0, Z.jsx)(ce, {
            tooltipContent: Se,
            children: (0, Z.jsx)(m, {
              color: `ghost`,
              size: `icon`,
              "aria-label": Se,
              onClick: Me,
              children: (0, Z.jsx)(fe, { className: `icon-2xs` }),
            }),
          })
        : null),
      (n[42] = Se),
      (n[43] = Me),
      (n[44] = ve),
      (n[45] = R))
    : (R = n[45]);
  let z;
  n[46] !== Ie || n[47] !== _e
    ? ((z = _e
        ? (0, Z.jsx)(p, { iconOnly: !0, iconClassName: `icon-2xs`, onCopy: Ie })
        : null),
      (n[46] = Ie),
      (n[47] = _e),
      (n[48] = z))
    : (z = n[48]);
  let B;
  n[49] !== a || n[50] !== re || n[51] !== ie || n[52] !== be || n[53] !== g
    ? ((B = be
        ? (0, Z.jsx)(Be, {
            hasArtifacts: re,
            reportEntityType: ie,
            threadId: a,
            turnId: g,
          })
        : null),
      (n[49] = a),
      (n[50] = re),
      (n[51] = ie),
      (n[52] = be),
      (n[53] = g),
      (n[54] = B))
    : (B = n[54]);
  let V;
  n[55] !== b || n[56] !== k
    ? ((V =
        b == null
          ? null
          : (0, Z.jsx)(ce, {
              tooltipContent: k,
              children: (0, Z.jsx)(m, {
                color: `ghost`,
                size: `icon`,
                "aria-label": k,
                onClick: b,
                children: (0, Z.jsx)(Ae, { className: `icon-2xs` }),
              }),
            })),
      (n[55] = b),
      (n[56] = k),
      (n[57] = V))
    : (V = n[57]);
  let H;
  n[58] !== ke || n[59] !== C || n[60] !== x
    ? ((H = x
        ? null
        : (0, Z.jsx)(ce, {
            tooltipContent: C
              ? (0, Z.jsx)(_, {
                  id: `localConversation.planSummary.expandTooltip`,
                  defaultMessage: `Expand`,
                  description: `Tooltip text for button that expands a collapsed plan summary`,
                })
              : (0, Z.jsx)(_, {
                  id: `localConversation.planSummary.collapseTooltip`,
                  defaultMessage: `Collapse`,
                  description: `Tooltip text for button that collapses the plan summary content`,
                }),
            children: (0, Z.jsx)(m, {
              color: `ghost`,
              size: `icon`,
              "aria-label": ke,
              onClick: () => {
                ue(We);
              },
              children: (0, Z.jsx)(h, {
                className: c(
                  `icon-2xs transition-transform`,
                  C ? `rotate-180` : `rotate-0`,
                ),
              }),
            }),
          })),
      (n[58] = ke),
      (n[59] = C),
      (n[60] = x),
      (n[61] = H))
    : (H = n[61]);
  let U;
  n[62] !== S ||
  n[63] !== L ||
  n[64] !== null ||
  n[65] !== R ||
  n[66] !== z ||
  n[67] !== B ||
  n[68] !== V ||
  n[69] !== H
    ? ((U = (0, Z.jsxs)(`div`, {
        "aria-hidden": S,
        className: L,
        children: [null, R, z, B, V, H],
      })),
      (n[62] = S),
      (n[63] = L),
      (n[64] = null),
      (n[65] = R),
      (n[66] = z),
      (n[67] = B),
      (n[68] = V),
      (n[69] = H),
      (n[70] = U))
    : (U = n[70]);
  let W;
  n[71] !== M || n[72] !== I || n[73] !== U
    ? ((W = (0, Z.jsxs)(`div`, {
        className: `relative flex h-10 flex-wrap items-center justify-between gap-2 px-3 py-2`,
        children: [M, I, U],
      })),
      (n[71] = M),
      (n[72] = I),
      (n[73] = U),
      (n[74] = W))
    : (W = n[74]);
  let G;
  n[75] === a ? (G = n[76]) : ((G = { [De]: a }), (n[75] = a), (n[76] = G));
  let Ve = S || void 0,
    K =
      x &&
      !S &&
      `[mask-image:linear-gradient(to_bottom,black_calc(100%_-_4rem),transparent)]`,
    q;
  n[77] === K
    ? (q = n[78])
    : ((q = c(`relative overflow-hidden`, K)), (n[77] = K), (n[78] = q));
  let J = S || void 0,
    Y;
  n[79] !== C || n[80] !== x || n[81] !== S
    ? ((Y = x
        ? { maxHeight: S ? 0 : 160, opacity: +!S }
        : {
            height: C ? qe : `auto`,
            ...(C
              ? { overflow: `hidden` }
              : { transitionEnd: { overflow: `visible` } }),
          }),
      (n[79] = C),
      (n[80] = x),
      (n[81] = S),
      (n[82] = Y))
    : (Y = n[82]);
  let Ue = !i.completed,
    X;
  n[83] !== a ||
  n[84] !== o ||
  n[85] !== te ||
  n[86] !== de ||
  n[87] !== i.content ||
  n[88] !== Ue
    ? ((X = (0, Z.jsx)(Fe, {
        markdown: i.content,
        conversationId: a,
        hostId: de,
        hideCodeBlocks: te,
        isStreaming: Ue,
        cwd: o,
      })),
      (n[83] = a),
      (n[84] = o),
      (n[85] = te),
      (n[86] = de),
      (n[87] = i.content),
      (n[88] = Ue),
      (n[89] = X))
    : (X = n[89]);
  let Q;
  n[90] !== C || n[91] !== x
    ? ((Q =
        !x && C
          ? (0, Z.jsxs)(Z.Fragment, {
              children: [
                (0, Z.jsx)(`div`, {
                  className: `pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background-primary-soft to-transparent`,
                }),
                (0, Z.jsx)(`div`, {
                  className: `pointer-events-none absolute inset-x-0 bottom-3 flex justify-center`,
                  children: (0, Z.jsx)(m, {
                    className: `pointer-events-auto`,
                    color: `primary`,
                    onClick: () => {
                      ue(!1);
                    },
                    children: (0, Z.jsx)(_, {
                      id: `localConversation.planSummary.viewPlan`,
                      defaultMessage: `Expand plan`,
                      description: `Button label to expand a collapsed plan summary`,
                    }),
                  }),
                }),
              ],
            })
          : null),
      (n[90] = C),
      (n[91] = x),
      (n[92] = Q))
    : (Q = n[92]);
  let $;
  n[93] !== G ||
  n[94] !== Ve ||
  n[95] !== q ||
  n[96] !== J ||
  n[97] !== Y ||
  n[98] !== X ||
  n[99] !== Q
    ? (($ = (0, Z.jsxs)(se.div, {
        ...G,
        "aria-hidden": Ve,
        className: q,
        inert: J,
        initial: !1,
        animate: Y,
        transition: r,
        children: [X, Q],
      })),
      (n[93] = G),
      (n[94] = Ve),
      (n[95] = q),
      (n[96] = J),
      (n[97] = Y),
      (n[98] = X),
      (n[99] = Q),
      (n[100] = $))
    : ($ = n[100]);
  let Ye;
  return (
    n[101] !== Le || n[102] !== j || n[103] !== W || n[104] !== $
      ? ((Ye = (0, Z.jsxs)(Pe, { className: Le, children: [j, W, $] })),
        (n[101] = Le),
        (n[102] = j),
        (n[103] = W),
        (n[104] = $),
        (n[105] = Ye))
      : (Ye = n[105]),
    Ye
  );
}
function We(e) {
  return !e;
}
var Ge, Ke, Z, qe, Je;
function Q() {
  return (Q = e(() => {
    ((Ge = ge()),
      d(),
      x(),
      ve(),
      E(),
      (Ke = T()),
      v(),
      A(),
      Te(),
      b(),
      ae(),
      re(),
      ne(),
      Se(),
      g(),
      J(),
      me(),
      ke(),
      Ne(),
      de(),
      y(),
      be(),
      u(),
      S(),
      Oe(),
      M(),
      Ce(),
      K(),
      (Z = pe()),
      (qe = 320),
      (Je = `PLAN.md`));
  }))();
}
export { K as i, Q as n, Be as r, Y as t };
//# sourceMappingURL=plan-summary-item-content-27a311755796.js.map
