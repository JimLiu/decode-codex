import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Bvt as r,
  Din as i,
  Ejt as a,
  FE as o,
  GJt as s,
  GS as c,
  Gvt as l,
  HMt as u,
  Hcn as ee,
  IE as d,
  KJt as f,
  KMt as p,
  ME as m,
  Nin as h,
  Oin as g,
  PE as _,
  QJt as te,
  Rin as ne,
  US as re,
  Ucn as v,
  WS as y,
  Y5t as b,
  YS as x,
  ZJt as S,
  ZRt as C,
  ZS as w,
  _Yt as T,
  cfn as E,
  dYt as ie,
  eC as D,
  eln as O,
  f7t as k,
  gYt as A,
  gtt as j,
  i7t as ae,
  kjt as M,
  m7t as oe,
  n7t as N,
  q7 as P,
  sfn as F,
  tC as I,
  uYt as L,
  vtt as R,
} from "./app-shared-122c56612a72.js";
import { eyn as z, tyn as B } from "./app-initial-69cd8dbddec5.js";
import {
  a as V,
  c as H,
  l as se,
  m as U,
  o as W,
  s as G,
} from "./chatgpt_trusted_contact-a7fbed382f14.js";
import { n as K, t as ce } from "./trusted-contact-hero-42edc3d8393f.js";
var q, J;
function Y() {
  return (Y = e(() => {
    (g(),
      (q = i({
        loadingTitle: {
          id: `trustedContact.publicLink.loading.title`,
          defaultMessage: `Loading invitation`,
          description: `Title in the public trusted-contact modal while invitation details are loading.`,
        },
        loadingDescription: {
          id: `trustedContact.publicLink.loading.description`,
          defaultMessage: `Getting your trusted contact invitation details.`,
          description: `Body copy in the public trusted-contact modal while invitation details are loading.`,
        },
        acceptTitle: {
          id: `trustedContact.publicLink.accept.title`,
          defaultMessage: `{inviterName} wants to add you as a trusted contact`,
          description: `Headline in the public trusted-contact accept modal opened from the nomination email. Placeholder {inviterName} is the person who invited the recipient to be their trusted contact.`,
        },
        acceptDeadlineHint: {
          id: `trustedContact.publicLink.accept.deadlineHint`,
          defaultMessage: `Choose whether to participate.`,
          description: `Short call to action shown near the top of the public trusted-contact accept modal when no specific response deadline is available.`,
        },
        acceptByDeadlineHint: {
          id: `trustedContact.publicLink.accept.acceptByDeadlineHint`,
          defaultMessage: `Choose whether to participate by {invitationDeadline}.`,
          description: `Short call to action shown near the top of the public trusted-contact accept modal when a specific response deadline is available. Placeholder {invitationDeadline} is a formatted date label.`,
        },
        acceptSummary: {
          id: `trustedContact.publicLink.accept.summary.v2`,
          defaultMessage: `Having a trusted contact can make it easier for someone to connect with a friend, family member, or trusted adult if they ever discuss suicide in a way that indicates a serious safety risk.`,
          description: `Main explanatory paragraph in the public trusted-contact accept modal. It explains why a trusted contact can help if suicide comes up in a way that indicates self-harm or mental-health risk.`,
        },
        acceptSupportSummary: {
          id: `trustedContact.publicLink.accept.supportSummary`,
          defaultMessage: `This can be a meaningful step toward having support in place, in case {inviterName} ever needs it.`,
          description: `Second explanatory paragraph in the public trusted-contact accept modal. 'It' refers to 'support.' 'Support' means personal, emotional, or mental-health support from the person's network, not customer or technical support. Placeholder {inviterName} is the ChatGPT user who nominated the recipient.`,
        },
        whatIsTrustedContactTitle: {
          id: `trustedContact.publicLink.accept.accordion.whatIsTrustedContactTitle`,
          defaultMessage: `What to expect`,
          description: `Accordion title in the public trusted-contact accept modal for the explainer section that tells the nominee what the role involves.`,
        },
        whatToExpectOne: {
          id: `trustedContact.publicLink.accept.accordion.whatToExpectOne.v2`,
          defaultMessage: `As a trusted contact, we may notify you if we detect that {inviterName} has discussed suicide with ChatGPT in a way that indicates a serious safety concern.`,
          description: `First bullet in the 'What to expect' accordion on the public trusted-contact accept modal. Placeholder {inviterName} is the ChatGPT user who nominated the recipient. 'Safety concern' means a self-harm or mental-health concern, not account or data security.`,
        },
        whatToExpectTwo: {
          id: `trustedContact.publicLink.accept.accordion.whatToExpectTwo.v2`,
          defaultMessage: `If we notify you, we'll only share the general reason: that suicide came up in a way that may indicate a serious safety concern. We won't share chat details or transcripts.`,
          description: `Second bullet in the 'What to expect' accordion on the public trusted-contact accept modal. 'Came up' means the user discussed suicide during a ChatGPT chat, not that something appeared automatically. We only share that general reason; we do not share chat details or transcripts.`,
        },
        whatToExpectThree: {
          id: `trustedContact.publicLink.accept.accordion.whatToExpectThree.v2`,
          defaultMessage: `Your role is simply to check in, listen, and help them find additional support if needed. You're not expected to handle emergencies or be their sole support.`,
          description: `Third bullet in the 'What to expect' accordion on the public trusted-contact accept modal. 'Check in' means reach out or contact the person to see how they are doing. 'Sole support' means only source of support. The trusted contact is not expected to handle emergencies.`,
        },
        whatToExpectFour: {
          id: `trustedContact.publicLink.accept.accordion.whatToExpectFour.v2`,
          defaultMessage: `We take care to send these notifications only in specific cases, though we may not always interpret every conversation perfectly. Learn more about how our <safetyReviewProcessLink>safety review process</safetyReviewProcessLink> works.`,
          description: `Fourth bullet in the 'What to expect' accordion on the public trusted-contact accept modal. The <safetyReviewProcessLink> tag renders a link to the Help Center article about OpenAI's safety review process.`,
        },
        participationTitle: {
          id: `trustedContact.publicLink.accept.accordion.participationTitle`,
          defaultMessage: `Choose whether to participate`,
          description: `Accordion title in the public trusted-contact accept modal for the section that helps the nominee decide whether to accept or decline the invitation.`,
        },
        participationEligibilityBody: {
          id: `trustedContact.publicLink.accept.accordion.participationEligibilityBody.v3`,
          defaultMessage: `You must be 18 or older to be a trusted contact. If you aren't able to participate, or were named by mistake, you can <declineAction>decline</declineAction>.`,
          description: `First paragraph in the participation accordion of the public trusted-contact accept modal. 'Named by mistake' means the inviter nominated or selected the recipient as a trusted contact by mistake. The <declineAction> tag renders the inline decline action styled as a link.`,
        },
        participationEligibilityBodyKorea: {
          id: `trustedContact.publicLink.accept.accordion.participationEligibilityBodyKorea.v2`,
          defaultMessage: `You and the person who invited you must be 19 or older to participate. If you aren't able to participate, or were named by mistake, you can <declineAction>decline</declineAction>.`,
          description: `First paragraph in the participation accordion of the public trusted-contact accept modal when the viewer country is South Korea (country code KR). 'Participate' means joining or using the Trusted Contacts feature or program, not joining a chat or event. The recipient and the inviter both need to be 19 or older. 'Named by mistake' means the inviter nominated or selected the recipient as a trusted contact by mistake. The <declineAction> tag renders the inline decline action styled as a link.`,
        },
        participationHelpCenterBody: {
          id: `trustedContact.publicLink.accept.accordion.participationHelpCenterBody.v3`,
          defaultMessage: `To learn more about being a trusted contact and how to have a conversation with your friend or loved one, visit our <helpCenterLink>Help Center</helpCenterLink>.`,
          description: `Second paragraph in the participation accordion of the public trusted-contact accept modal. The <helpCenterLink> tag renders a link to the trusted contact Help Center article.`,
        },
        acceptButton: {
          id: `trustedContact.publicLink.accept.primaryButton`,
          defaultMessage: `Accept`,
          description: `Primary button in the public trusted-contact accept modal that confirms joining as the trusted contact.`,
        },
        closeButton: {
          id: `trustedContact.publicLink.common.closeButton`,
          defaultMessage: `Close`,
          description: `Close button label used across the public trusted-contact accept and result modals.`,
        },
        declineTitle: {
          id: `trustedContact.publicLink.decline.title`,
          defaultMessage: `Are you sure you want to decline?`,
          description: `Title in the public trusted-contact decline confirmation modal.`,
        },
        declineDescription: {
          id: `trustedContact.publicLink.decline.description`,
          defaultMessage: `{ownerName} won't be able to invite you as a trusted contact again, but they can add someone else.`,
          description: `Body copy in the public trusted-contact decline confirmation modal. Placeholder {ownerName} is the ChatGPT user who invited the recipient to be their trusted contact.`,
        },
        declineButton: {
          id: `trustedContact.publicLink.decline.primaryButton`,
          defaultMessage: `Decline`,
          description: `Danger button in the public trusted-contact decline confirmation modal that confirms the decline action.`,
        },
        goBackButton: {
          id: `trustedContact.publicLink.decline.secondaryButton`,
          defaultMessage: `Go back`,
          description: `Secondary button in the public trusted-contact decline confirmation modal that returns to the previous accept modal without declining.`,
        },
        acceptedTitle: {
          id: `trustedContact.publicLink.result.accepted.title`,
          defaultMessage: `Thanks for confirming`,
          description: `Title in the public trusted-contact success modal shown after a nominee accepts the invite.`,
        },
        acceptedDescription: {
          id: `trustedContact.publicLink.result.accepted.description`,
          defaultMessage: `You've been added as a trusted contact for {ownerName}.`,
          description: `Body copy in the public trusted-contact success modal shown after a nominee accepts the invite. Placeholder {ownerName} is the ChatGPT user who invited them.`,
        },
        declinedTitle: {
          id: `trustedContact.publicLink.result.declined.title`,
          defaultMessage: `You've declined`,
          description: `Title in the public trusted-contact success modal shown after a nominee declines the invite.`,
        },
        declinedDescription: {
          id: `trustedContact.publicLink.result.declined.description`,
          defaultMessage: `You won’t be added as {ownerName}’s trusted contact.`,
          description: `Body copy in the public trusted-contact success modal shown after a nominee declines the invite. Placeholder {ownerName} is the ChatGPT user who invited them.`,
        },
        errorTitle: {
          id: `trustedContact.publicLink.result.error.title`,
          defaultMessage: `We couldn't complete that request`,
          description: `Title in the public trusted-contact error modal shown when the accept or decline link cannot be redeemed.`,
        },
        invalidLinkDescription: {
          id: `trustedContact.publicLink.result.error.invalidLinkDescription`,
          defaultMessage: `This link is invalid or has expired.`,
          description: `Body copy in the public trusted-contact error modal shown when the link is invalid, missing, or expired.`,
        },
        genericErrorDescription: {
          id: `trustedContact.publicLink.result.error.genericDescription`,
          defaultMessage: `Please try again.`,
          description: `Fallback body copy in the public trusted-contact error modal shown for unexpected request failures.`,
        },
        iconAltText: {
          id: `trustedContact.publicLink.common.iconAltText`,
          defaultMessage: `Illustration of a trusted contact represented by a person inside a heart`,
          description: `Alternative text for the trusted-contact icon shown in the public accept modal header.`,
        },
        inviterNameFallback: {
          id: `trustedContact.publicLink.common.inviterNameFallback`,
          defaultMessage: `Someone`,
          description: `Fallback inviter label used in public trusted-contact link modals when no inviter name is present in the URL.`,
        },
      })),
      (J = i({
        loadingTitle: {
          id: `trustedContact.publicRemoval.loading.title`,
          defaultMessage: `Removing trusted contact...`,
          description: `Title shown in the public trusted contact removal modal while the browser is redeeming the removal link.`,
        },
        loadingDescription: {
          id: `trustedContact.publicRemoval.loading.description`,
          defaultMessage: `One moment while we update this trusted contact.`,
          description: `Body text shown in the public trusted contact removal modal while the browser is redeeming the removal link.`,
        },
        successTitle: {
          id: `trustedContact.publicRemoval.success.title`,
          defaultMessage: `You've been removed as a trusted contact`,
          description: `Title shown in the public trusted contact removal success modal after a removal link is redeemed on chatgpt.com.`,
        },
        successDescription: {
          id: `trustedContact.publicRemoval.success.description.named`,
          defaultMessage: `We'll let {name} know.`,
          description: `Body text shown in the public trusted contact removal success modal when the trusted contact owner name is available.`,
        },
        successDescriptionFallback: {
          id: `trustedContact.publicRemoval.success.description.fallback`,
          defaultMessage: `We'll let them know.`,
          description: `Fallback body text shown in the public trusted contact removal success modal when the trusted contact owner name is unavailable.`,
        },
        errorTitle: {
          id: `trustedContact.publicRemoval.error.title`,
          defaultMessage: `We couldn't remove you as a trusted contact`,
          description: `Title shown in the public trusted contact removal modal when the removal link fails to redeem.`,
        },
        invalidLinkError: {
          id: `trustedContact.publicRemoval.error.invalidLink`,
          defaultMessage: `This removal link is invalid or has expired.`,
          description: `Body text shown in the public trusted contact removal modal when the removal token is missing, invalid, or already used.`,
        },
        genericError: {
          id: `trustedContact.publicRemoval.error.generic`,
          defaultMessage: `We couldn't complete that request. Please try again.`,
          description: `Fallback body text shown in the public trusted contact removal modal when the removal request fails without a user-specific server message.`,
        },
        closeButton: {
          id: `trustedContact.publicRemoval.closeButton`,
          defaultMessage: `Close`,
          description: `Primary button in the public trusted contact removal modal. It dismisses the modal and returns the user to ChatGPT home.`,
        },
      })));
  }))();
}
function X(e) {
  let t = (0, de.c)(59),
    {
      view: r,
      ownerName: i,
      accountIdentifier: a,
      deadline: s,
      invalidLink: l,
      removal: u,
      pending: d,
      korea: f,
      onClose: p,
      onAccept: g,
      onDecline: _,
      onGoBack: te,
    } = e,
    v = l !== void 0 && l,
    b = u !== void 0 && u,
    x = d !== void 0 && d,
    S = f !== void 0 && f,
    C = ne(),
    [T, E] = (0, fe.useState)(null),
    ie;
  t[0] !== C || t[1] !== i
    ? ((ie = i?.trim() || C.formatMessage(q.inviterNameFallback)),
      (t[0] = C),
      (t[1] = i),
      (t[2] = ie))
    : (ie = t[2]);
  let O = ie,
    k = b ? J.loadingTitle : q.loadingTitle,
    A = b ? J.errorTitle : q.errorTitle,
    ae;
  t[3] !== k || t[4] !== A
    ? ((ae = {
        loading: k,
        accept: q.acceptTitle,
        decline: q.declineTitle,
        accepted: q.acceptedTitle,
        declined: q.declinedTitle,
        removed: J.successTitle,
        error: A,
      }),
      (t[3] = k),
      (t[4] = A),
      (t[5] = ae))
    : (ae = t[5]);
  let M = ae[r],
    oe = v ? q.invalidLinkDescription : q.genericErrorDescription;
  b && (oe = v ? J.invalidLinkError : J.genericError);
  let N;
  t[6] === p
    ? (N = t[7])
    : ((N = (e) => {
        e || p();
      }),
      (t[6] = p),
      (t[7] = N));
  let F = r === `accept` ? `beacon` : `default`,
    I = r === `accept` ? `compact` : void 0,
    L =
      r === `accept`
        ? `max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] overflow-hidden`
        : `gap-5`,
    R = r === `accept` ? `chatgpt` : void 0,
    z = r === `accept` ? void 0 : `viewport`,
    B;
  t[8] !== g || t[9] !== p || t[10] !== _ || t[11] !== x || t[12] !== r
    ? ((B = (e) => {
        (e.preventDefault(),
          x ||
            (r === `accept`
              ? g()
              : r === `decline`
                ? _()
                : r !== `loading` && p()));
      }),
      (t[8] = g),
      (t[9] = p),
      (t[10] = _),
      (t[11] = x),
      (t[12] = r),
      (t[13] = B))
    : (B = t[13]);
  let V;
  t[14] === r
    ? (V = t[15])
    : ((V = r === `accept` ? (0, $.jsx)(ce, {}) : null),
      (t[14] = r),
      (t[15] = V));
  let H =
      r === `accept`
        ? `flex min-h-0 flex-col gap-5 overflow-y-auto p-6`
        : `contents`,
    se = r === `accept` ? void 0 : `items-center text-center`,
    U;
  t[16] === O
    ? (U = t[17])
    : ((U = { inviterName: O }), (t[16] = O), (t[17] = U));
  let W;
  t[18] !== U || t[19] !== M
    ? ((W = (0, $.jsx)(D, { children: (0, $.jsx)(h, { ...M, values: U }) })),
      (t[18] = U),
      (t[19] = M),
      (t[20] = W))
    : (W = t[20]);
  let G;
  t[21] !== se || t[22] !== W
    ? ((G = (0, $.jsx)(c, { className: se, titleSize: `lg`, title: W })),
      (t[21] = se),
      (t[22] = W),
      (t[23] = G))
    : (G = t[23]);
  let K;
  t[24] !== a ||
  t[25] !== s ||
  t[26] !== oe ||
  t[27] !== T ||
  t[28] !== C ||
  t[29] !== S ||
  t[30] !== O ||
  t[31] !== _ ||
  t[32] !== i ||
  t[33] !== x ||
  t[34] !== b ||
  t[35] !== r
    ? ((K =
        r === `accept`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(n, {
                  asChild: !0,
                  children: (0, $.jsxs)(`div`, {
                    className: `space-y-4 text-base text-secondary`,
                    children: [
                      a ? (0, $.jsx)(`p`, { children: a }) : null,
                      (0, $.jsx)(`p`, {
                        children:
                          s == null
                            ? (0, $.jsx)(h, { ...q.acceptDeadlineHint })
                            : (0, $.jsx)(h, {
                                ...q.acceptByDeadlineHint,
                                values: {
                                  invitationDeadline: C.formatDate(
                                    new Date(s * 1e3),
                                    {
                                      month: `long`,
                                      day: `numeric`,
                                      year: `numeric`,
                                    },
                                  ),
                                },
                              }),
                      }),
                      (0, $.jsx)(`p`, {
                        children: (0, $.jsx)(h, { ...q.acceptSummary }),
                      }),
                      (0, $.jsx)(`p`, {
                        children: (0, $.jsx)(h, {
                          ...q.acceptSupportSummary,
                          values: { inviterName: O },
                        }),
                      }),
                    ],
                  }),
                }),
                (0, $.jsxs)(`div`, {
                  className: `divide-primary-outline divide-y border-y border-primary-outline`,
                  children: [
                    (0, $.jsxs)(`details`, {
                      className: `py-3`,
                      open: T === `expect`,
                      children: [
                        (0, $.jsxs)(`summary`, {
                          className: `flex cursor-interaction items-center justify-between gap-3 font-medium`,
                          onClick: (e) => {
                            (e.preventDefault(),
                              E(T === `expect` ? null : `expect`));
                          },
                          children: [
                            (0, $.jsx)(h, { ...q.whatIsTrustedContactTitle }),
                            T === `expect`
                              ? (0, $.jsx)(j, {})
                              : (0, $.jsx)(P, {}),
                          ],
                        }),
                        (0, $.jsxs)(`ul`, {
                          className: `mt-3 list-disc space-y-2 ps-5 text-base text-secondary`,
                          children: [
                            (0, $.jsx)(`li`, {
                              children: (0, $.jsx)(h, {
                                ...q.whatToExpectOne,
                                values: { inviterName: O },
                              }),
                            }),
                            (0, $.jsx)(`li`, {
                              children: (0, $.jsx)(h, { ...q.whatToExpectTwo }),
                            }),
                            (0, $.jsx)(`li`, {
                              children: (0, $.jsx)(h, {
                                ...q.whatToExpectThree,
                              }),
                            }),
                            (0, $.jsx)(`li`, {
                              children: (0, $.jsx)(h, {
                                ...q.whatToExpectFour,
                                values: { safetyReviewProcessLink: ue },
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, $.jsxs)(`details`, {
                      className: `py-3`,
                      open: T === `participation`,
                      children: [
                        (0, $.jsxs)(`summary`, {
                          className: `flex cursor-interaction items-center justify-between gap-3 font-medium`,
                          onClick: (e) => {
                            (e.preventDefault(),
                              E(
                                T === `participation` ? null : `participation`,
                              ));
                          },
                          children: [
                            (0, $.jsx)(h, { ...q.participationTitle }),
                            T === `participation`
                              ? (0, $.jsx)(j, {})
                              : (0, $.jsx)(P, {}),
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `mt-3 space-y-4 text-base text-secondary`,
                          children: [
                            (0, $.jsx)(`p`, {
                              children: (0, $.jsx)(h, {
                                ...(S
                                  ? q.participationEligibilityBodyKorea
                                  : q.participationEligibilityBody),
                                values: {
                                  declineAction: (e) =>
                                    (0, $.jsx)(`em`, {
                                      children: (0, $.jsx)(`button`, {
                                        className: `cursor-interaction underline`,
                                        type: `button`,
                                        disabled: x,
                                        onClick: _,
                                        children: e,
                                      }),
                                    }),
                                },
                              }),
                            }),
                            (0, $.jsx)(`p`, {
                              children: (0, $.jsx)(h, {
                                ...q.participationHelpCenterBody,
                                values: { helpCenterLink: le },
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })
          : (0, $.jsx)(n, {
              asChild: !0,
              children: (0, $.jsxs)(`div`, {
                className: `space-y-4 text-center text-base text-secondary`,
                children: [
                  r === `loading`
                    ? (0, $.jsxs)($.Fragment, {
                        children: [
                          (0, $.jsx)(o, {}),
                          (0, $.jsx)(`p`, {
                            children: (0, $.jsx)(h, {
                              ...(b
                                ? J.loadingDescription
                                : q.loadingDescription),
                            }),
                          }),
                        ],
                      })
                    : null,
                  r === `decline`
                    ? (0, $.jsx)(`p`, {
                        children: (0, $.jsx)(h, {
                          ...q.declineDescription,
                          values: { ownerName: O },
                        }),
                      })
                    : null,
                  r === `accepted`
                    ? (0, $.jsx)(`p`, {
                        children: (0, $.jsx)(h, {
                          ...q.acceptedDescription,
                          values: { ownerName: O },
                        }),
                      })
                    : null,
                  r === `declined`
                    ? (0, $.jsx)(`p`, {
                        children: (0, $.jsx)(h, {
                          ...q.declinedDescription,
                          values: { ownerName: O },
                        }),
                      })
                    : null,
                  r === `removed`
                    ? (0, $.jsx)(`p`, {
                        children: i?.trim()
                          ? (0, $.jsx)(h, {
                              ...J.successDescription,
                              values: { name: i.trim() },
                            })
                          : (0, $.jsx)(h, { ...J.successDescriptionFallback }),
                      })
                    : null,
                  r === `error`
                    ? (0, $.jsx)(`p`, { children: (0, $.jsx)(h, { ...oe }) })
                    : null,
                ],
              }),
            })),
      (t[24] = a),
      (t[25] = s),
      (t[26] = oe),
      (t[27] = T),
      (t[28] = C),
      (t[29] = S),
      (t[30] = O),
      (t[31] = _),
      (t[32] = i),
      (t[33] = x),
      (t[34] = b),
      (t[35] = r),
      (t[36] = K))
    : (K = t[36]);
  let Y;
  t[37] !== H || t[38] !== G || t[39] !== K
    ? ((Y = (0, $.jsxs)(`div`, { className: H, children: [G, K] })),
      (t[37] = H),
      (t[38] = G),
      (t[39] = K),
      (t[40] = Y))
    : (Y = t[40]);
  let X;
  t[41] !== p || t[42] !== te || t[43] !== x || t[44] !== r
    ? ((X =
        r === `loading`
          ? null
          : (0, $.jsxs)(y, {
              className: ee(
                r === `accept` &&
                  `shrink-0 border-t border-primary-outline p-6`,
                r === `decline` && `flex-col`,
              ),
              children: [
                r === `accept`
                  ? (0, $.jsxs)($.Fragment, {
                      children: [
                        (0, $.jsx)(m, {
                          size: `medium`,
                          color: `secondary`,
                          radius: `full`,
                          disabled: x,
                          onClick: p,
                          children: (0, $.jsx)(h, { ...q.closeButton }),
                        }),
                        (0, $.jsx)(m, {
                          size: `medium`,
                          color: `primary`,
                          radius: `full`,
                          type: `submit`,
                          disabled: x,
                          loading: x,
                          children: (0, $.jsx)(h, { ...q.acceptButton }),
                        }),
                      ],
                    })
                  : null,
                r === `decline`
                  ? (0, $.jsxs)($.Fragment, {
                      children: [
                        (0, $.jsx)(m, {
                          className: `w-full`,
                          size: `medium`,
                          color: `danger`,
                          radius: `full`,
                          type: `submit`,
                          disabled: x,
                          loading: x,
                          children: (0, $.jsx)(h, { ...q.declineButton }),
                        }),
                        (0, $.jsx)(m, {
                          className: `w-full`,
                          size: `medium`,
                          color: `secondary`,
                          radius: `full`,
                          disabled: x,
                          onClick: te,
                          children: (0, $.jsx)(h, { ...q.goBackButton }),
                        }),
                      ],
                    })
                  : null,
                r !== `accept` && r !== `decline`
                  ? (0, $.jsx)(m, {
                      color: `primary`,
                      radius: `full`,
                      type: `submit`,
                      children: (0, $.jsx)(h, { ...q.closeButton }),
                    })
                  : null,
              ],
            })),
      (t[41] = p),
      (t[42] = te),
      (t[43] = x),
      (t[44] = r),
      (t[45] = X))
    : (X = t[45]);
  let Z;
  t[46] !== L ||
  t[47] !== R ||
  t[48] !== z ||
  t[49] !== B ||
  t[50] !== V ||
  t[51] !== Y ||
  t[52] !== X
    ? ((Z = (0, $.jsxs)(re, {
        className: L,
        variant: R,
        size: z,
        as: `form`,
        onSubmit: B,
        children: [V, Y, X],
      })),
      (t[46] = L),
      (t[47] = R),
      (t[48] = z),
      (t[49] = B),
      (t[50] = V),
      (t[51] = Y),
      (t[52] = X),
      (t[53] = Z))
    : (Z = t[53]);
  let Q;
  return (
    t[54] !== F || t[55] !== I || t[56] !== Z || t[57] !== N
      ? ((Q = (0, $.jsx)(w, {
          open: !0,
          onOpenChange: N,
          size: F,
          radius: I,
          children: Z,
        })),
        (t[54] = F),
        (t[55] = I),
        (t[56] = Z),
        (t[57] = N),
        (t[58] = Q))
      : (Q = t[58]),
    Q
  );
}
function le(e) {
  return (0, $.jsx)(Z, { children: e });
}
function ue(e) {
  return (0, $.jsx)(Z, { children: e });
}
function Z(e) {
  let t = (0, de.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(`a`, {
          className: `underline`,
          href: pe,
          target: `_blank`,
          rel: `noreferrer`,
          onClick: Q,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Q(e) {
  return B({
    event: e,
    href: pe,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
  });
}
var de, fe, $, pe;
function me() {
  return (me = e(() => {
    ((de = F()),
      v(),
      (fe = E()),
      g(),
      _(),
      I(),
      x(),
      z(),
      R(),
      d(),
      Y(),
      K(),
      ($ = O()),
      (pe = `https://help.openai.com/articles/20001105`));
  }))();
}
function he(e) {
  let t = (0, xe.c)(8),
    { mode: n } = e,
    { search: r } = N(),
    i,
    a;
  if (t[0] !== r) {
    let e = new URLSearchParams(r);
    ((a = e.get(`token`)),
      (i = e.get(`entry_point`)),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a));
  } else ((i = t[1]), (a = t[2]));
  let o = i,
    s =
      n === `decline`
        ? V.CHATGPT_TRUSTED_CONTACT_ENTRY_POINT_PUBLIC_DECLINE_LINK
        : V.CHATGPT_TRUSTED_CONTACT_ENTRY_POINT_PUBLIC_ACCEPT_LINK;
  (o === V.CHATGPT_TRUSTED_CONTACT_ENTRY_POINT_PUBLIC_ACCEPT_LINK ||
    o === V.CHATGPT_TRUSTED_CONTACT_ENTRY_POINT_PUBLIC_DECLINE_LINK) &&
    (s = o);
  let c = `${n}:${a}`,
    l;
  return (
    t[3] !== s || t[4] !== n || t[5] !== c || t[6] !== a
      ? ((l = (0, Ce.jsx)(ge, { mode: n, token: a, entryPoint: s }, c)),
        (t[3] = s),
        (t[4] = n),
        (t[5] = c),
        (t[6] = a),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
function ge(e) {
  let n = (0, xe.c)(60),
    { mode: i, token: a, entryPoint: o } = e,
    c = oe(s),
    l = ae(),
    { client: u } = p(),
    ee = T(),
    d = i === `remove` ? `remove` : `nominee`,
    f;
  n[0] !== d || n[1] !== a
    ? ((f = [`trusted-contact-public-link`, d, a]),
      (n[0] = d),
      (n[1] = a),
      (n[2] = f))
    : (f = n[2]);
  let m = !!a,
    h;
  n[3] !== i || n[4] !== a
    ? ((h = async () => {
        if (!a) return { status: `error`, invalidLink: !0 };
        try {
          return i === `remove`
            ? {
                status: `removed`,
                name:
                  (
                    await r.safePost(`/trusted_contact/removal`, {
                      requestBody: { token: a, trusted_contact_id: a },
                      isExpectedError: ye,
                    })
                  ).user_name ?? null,
              }
            : {
                status: `ready`,
                ...(await r.safeGet(`/trusted_contact/nominee`, {
                  parameters: { query: { token: a } },
                  isExpectedError: ve,
                })),
              };
        } catch (e) {
          return be(e, i === `remove`);
        }
      }),
      (n[3] = i),
      (n[4] = a),
      (n[5] = h))
    : (h = n[5]);
  let g = i === `remove` ? 1 / 0 : 0,
    _ = i === `remove` ? 1 / 0 : 3e5,
    ne = i !== `remove`,
    re = i !== `remove`,
    v = i !== `remove`,
    y;
  n[6] !== f ||
  n[7] !== m ||
  n[8] !== h ||
  n[9] !== g ||
  n[10] !== _ ||
  n[11] !== ne ||
  n[12] !== re ||
  n[13] !== v
    ? ((y = {
        queryKey: f,
        enabled: m,
        queryFn: h,
        staleTime: g,
        gcTime: _,
        retry: !1,
        refetchOnWindowFocus: ne,
        refetchOnReconnect: re,
        refetchOnMount: v,
      }),
      (n[6] = f),
      (n[7] = m),
      (n[8] = h),
      (n[9] = g),
      (n[10] = _),
      (n[11] = ne),
      (n[12] = re),
      (n[13] = v),
      (n[14] = y))
    : (y = n[14]);
  let { data: b, isPending: x } = ie(y),
    S;
  n[15] !== b || n[16] !== i || n[17] !== ee || n[18] !== a
    ? ((S = {
        mutationFn: async () => {
          if (!a) return { status: `error`, invalidLink: !0 };
          try {
            return (
              await r.safePost(
                i === `nominee`
                  ? `/trusted_contact/accept`
                  : `/trusted_contact/removal`,
                {
                  requestBody: { token: a, trusted_contact_id: a },
                  isExpectedError: _e,
                },
              ),
              ee.invalidateQueries({
                queryKey: [`trusted-contact-public-link`, `nominee`, a],
                refetchType: `none`,
              }),
              {
                status: `success`,
                ownerName: b?.status === `ready` ? (b.name ?? null) : null,
              }
            );
          } catch (e) {
            return be(e, !1);
          }
        },
        retry: !1,
      }),
      (n[15] = b),
      (n[16] = i),
      (n[17] = ee),
      (n[18] = a),
      (n[19] = S))
    : (S = n[19]);
  let { mutate: C, data: w, isPending: E } = te(S),
    D = b?.status === `ready` && w == null,
    O,
    k;
  (n[20] !== o || n[21] !== i || n[22] !== D || n[23] !== c
    ? ((O = () => {
        D &&
          t(c, se, {
            entryPoint: o,
            modal:
              i === `nominee`
                ? H.CHATGPT_TRUSTED_CONTACT_NOMINEE_MODAL_ACCEPT
                : H.CHATGPT_TRUSTED_CONTACT_NOMINEE_MODAL_DECLINE,
          });
      }),
      (k = [c, o, i, D]),
      (n[20] = o),
      (n[21] = i),
      (n[22] = D),
      (n[23] = c),
      (n[24] = O),
      (n[25] = k))
    : ((O = n[24]), (k = n[25])),
    (0, Se.useEffect)(O, k));
  let A;
  n[26] === l
    ? (A = n[27])
    : ((A = () => {
        l(`/`, { replace: !0 });
      }),
      (n[26] = l),
      (n[27] = A));
  let j = A,
    M;
  n[28] !== o || n[29] !== l || n[30] !== a
    ? ((M = (e) => {
        l(
          `/trusted-contact/${e}?${new URLSearchParams({ token: a ?? ``, entry_point: o })}`,
        );
      }),
      (n[28] = o),
      (n[29] = l),
      (n[30] = a),
      (n[31] = M))
    : (M = n[31]);
  let N = M,
    P;
  n[32] !== o || n[33] !== i || n[34] !== C || n[35] !== c || n[36] !== E
    ? ((P = () => {
        E ||
          (t(c, G, {
            entryPoint: o,
            action:
              i === `nominee`
                ? W.CHATGPT_TRUSTED_CONTACT_NOMINEE_ACTION_ACCEPT_CLICKED
                : W.CHATGPT_TRUSTED_CONTACT_NOMINEE_ACTION_DECLINE_CLICKED,
          }),
          C());
      }),
      (n[32] = o),
      (n[33] = i),
      (n[34] = C),
      (n[35] = c),
      (n[36] = E),
      (n[37] = P))
    : (P = n[37]);
  let F = P,
    I = null;
  if (a)
    w?.status === `error`
      ? (I = w)
      : w == null && b?.status === `error` && (I = b);
  else {
    let e;
    (n[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = { status: `error`, invalidLink: !0 }), (n[38] = e))
      : (e = n[38]),
      (I = e));
  }
  let L = i === `nominee` ? `accept` : `decline`;
  I
    ? (L = `error`)
    : w?.status === `success`
      ? (L = i === `nominee` ? `accepted` : `declined`)
      : x
        ? (L = `loading`)
        : b?.status === `removed` && (L = `removed`);
  let R =
    b?.status === `ready` || b?.status === `removed` ? (b.name ?? null) : null;
  w?.status === `success` && (R = w.ownerName);
  let z = b?.status === `ready` ? b.account_id : null,
    B = b?.status === `ready` ? b.deadline_timestamp : null,
    V = I?.invalidLink,
    U = i === `remove`,
    K;
  n[39] === u
    ? (K = n[40])
    : ((K = u.getContext().user?.country?.trim().toUpperCase()),
      (n[39] = u),
      (n[40] = K));
  let ce = K === `KR`,
    q;
  n[41] !== N || n[42] !== i || n[43] !== F
    ? ((q = i === `nominee` ? () => N(`decline`) : F),
      (n[41] = N),
      (n[42] = i),
      (n[43] = F),
      (n[44] = q))
    : (q = n[44]);
  let J;
  n[45] === N
    ? (J = n[46])
    : ((J = () => N(`nominee`)), (n[45] = N), (n[46] = J));
  let Y;
  return (
    n[47] !== j ||
    n[48] !== R ||
    n[49] !== F ||
    n[50] !== E ||
    n[51] !== z ||
    n[52] !== B ||
    n[53] !== V ||
    n[54] !== U ||
    n[55] !== ce ||
    n[56] !== q ||
    n[57] !== J ||
    n[58] !== L
      ? ((Y = (0, Ce.jsx)(X, {
          view: L,
          ownerName: R,
          accountIdentifier: z,
          deadline: B,
          invalidLink: V,
          removal: U,
          pending: E,
          korea: ce,
          onClose: j,
          onAccept: F,
          onDecline: q,
          onGoBack: J,
        })),
        (n[47] = j),
        (n[48] = R),
        (n[49] = F),
        (n[50] = E),
        (n[51] = z),
        (n[52] = B),
        (n[53] = V),
        (n[54] = U),
        (n[55] = ce),
        (n[56] = q),
        (n[57] = J),
        (n[58] = L),
        (n[59] = Y))
      : (Y = n[59]),
    Y
  );
}
function _e() {
  return !0;
}
function ve() {
  return !0;
}
function ye() {
  return !0;
}
function be(e, t) {
  return {
    status: `error`,
    invalidLink:
      e instanceof M &&
      (e.status === 400 || e.status === 404 || (!t && e.status === 410)),
  };
}
var xe, Se, Ce;
function we() {
  return (we = e(() => {
    ((xe = F()),
      U(),
      S(),
      L(),
      A(),
      k(),
      (Se = E()),
      b(),
      l(),
      C(),
      f(),
      u(),
      a(),
      me(),
      (Ce = O()));
  }))();
}
we();
export { he as TrustedContactLinkPage };
//# sourceMappingURL=link-page-2c8838741b5a.js.map
