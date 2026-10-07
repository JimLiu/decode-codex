import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  C9 as n,
  Din as r,
  GJt as i,
  GS as a,
  Gvt as o,
  KJt as s,
  KS as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  Rin as p,
  US as m,
  WS as h,
  Y5t as g,
  YS as _,
  ZS as v,
  cfn as y,
  dgt as b,
  eC as x,
  eln as S,
  f7t as C,
  fgt as w,
  gtt as T,
  i7t as E,
  l8 as D,
  m7t as O,
  ndn as k,
  sfn as A,
  tC as j,
  tdn as M,
  vtt as N,
  w9 as P,
  y7t as ee,
} from "./app-shared-122c56612a72.js";
import {
  Br as te,
  Uln as ne,
  Vln as re,
  bs as ie,
  eyn as ae,
  lp as oe,
  nZt as F,
  tZt as I,
  tyn as se,
  up as ce,
  ys as le,
  zr as ue,
} from "./app-initial-69cd8dbddec5.js";
import { a as L, i as de, t as fe } from "./invitations-1bc197facdea.js";
import { n as pe, t as me } from "./persona-7c9307bbd718.js";
import {
  a as he,
  f as R,
  i as ge,
  o as z,
  p as B,
  r as _e,
  s as ve,
} from "./presentation-5073f6eacd6f.js";
import { n as V, t as ye } from "./u18-banner-logging-54262cc6acda.js";
function be(e) {
  let t = (0, U.c)(63),
    {
      notification: r,
      busy: i,
      error: a,
      onDismiss: o,
      onViewInvitation: s,
      onViewSettings: c,
      onLearnMore: d,
    } = e,
    f = i !== void 0 && i,
    m = p(),
    h = r.payload,
    g,
    _,
    v = c,
    y;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, W.jsx)(u, {
        id: `amphora.familyUnlink.banner.cta`,
        defaultMessage: `View settings`,
        description: `CTA text for the family unlink banner`,
      })),
      (t[0] = y))
    : (y = t[0]);
  let b = y,
    x = r.notification_type === `self-harm`;
  bb0: switch (r.notification_type) {
    case `family-invite`: {
      let e = h && `inviter_name` in h ? h : void 0,
        n = L(e?.role),
        r;
      t[1] === e?.inviter_name
        ? (r = t[2])
        : ((r = e?.inviter_name?.trim()), (t[1] = e?.inviter_name), (t[2] = r));
      let i = r,
        a;
      t[3] === e?.inviter_identifier
        ? (a = t[4])
        : ((a = e?.inviter_identifier?.trim()),
          (t[3] = e?.inviter_identifier),
          (t[4] = a));
      let o = a;
      if (n === `parent`) {
        let e = i ? `present` : `missing`,
          n;
        (t[5] !== i || t[6] !== e
          ? ((n = (0, W.jsx)(u, {
              id: `settings.chatGpt.familyInvitation.bannerParentQuestion`,
              defaultMessage: `{nameState, select, present {Are you {inviterName}'s parent or guardian?} other {Are you your family member’s parent or guardian?}}`,
              description: `Family invitation banner for an invited parent or guardian; use a generic family-member name if the inviter's name is unavailable`,
              values: { inviterName: i, nameState: e },
            })),
            (t[5] = i),
            (t[6] = e),
            (t[7] = n))
          : (n = t[7]),
          (g = n));
      } else if (n === `teen` || n === `child`) {
        let e = i ? `present` : `missing`,
          n;
        (t[8] !== i || t[9] !== e
          ? ((n = (0, W.jsx)(u, {
              id: `settings.chatGpt.familyInvitation.bannerChildQuestion`,
              defaultMessage: `{nameState, select, present {Are you {inviterName}'s child?} other {Are you your family member’s child?}}`,
              description: `Family invitation banner for an invited teen or child; use a generic family-member name if the inviter's name is unavailable`,
              values: { inviterName: i, nameState: e },
            })),
            (t[8] = i),
            (t[9] = e),
            (t[10] = n))
          : (n = t[10]),
          (g = n));
      } else {
        let e;
        (t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, W.jsx)(u, {
              id: `amphora.familyInvite.banner.title.default`,
              defaultMessage: `You've received a family invitation`,
              description: `Fallback banner title for family invite`,
            })),
            (t[11] = e))
          : (e = t[11]),
          (g = e));
      }
      let c = o ? `present` : `missing`,
        l;
      (t[12] !== o || t[13] !== c
        ? ((l = (0, W.jsx)(u, {
            id: `settings.chatGpt.familyInvitation.bannerDescription`,
            defaultMessage: `{identifierState, select, present {{inviterIdentifier} wants to link to your account} other {Someone wants to link to your account}}`,
            description: `Incoming family invitation banner; displaying it does not accept the invitation`,
            values: { inviterIdentifier: o, identifierState: c },
          })),
          (t[12] = o),
          (t[13] = c),
          (t[14] = l))
        : (l = t[14]),
        (_ = l));
      let d;
      (t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, W.jsx)(u, {
            id: `amphora.familyInvite.banner.cta`,
            defaultMessage: `View invitation`,
            description: `CTA text for the family invite banner`,
          })),
          (t[15] = d))
        : (d = t[15]),
        (b = d),
        (v = s));
      break bb0;
    }
    case `family-unlink`: {
      let e = h && `removed_user_role` in h ? h : void 0,
        n = L(e?.removed_user_role),
        r;
      t[16] === e?.removed_user_name
        ? (r = t[17])
        : ((r = e?.removed_user_name?.trim()),
          (t[16] = e?.removed_user_name),
          (t[17] = r));
      let i = r;
      if (n === `parent`) {
        let e;
        (t[18] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, W.jsx)(u, {
              id: `amphora.familyUnlink.banner.title.childView`,
              defaultMessage: `Your parent is no longer linked to your ChatGPT account`,
              description: `Banner title shown to a teen when their parent unlinks`,
            })),
            (t[18] = e))
          : (e = t[18]),
          (g = e));
        let n = i ? `present` : `missing`,
          r;
        (t[19] !== i || t[20] !== n
          ? ((r = (0, W.jsx)(u, {
              id: `amphora.familyUnlink.banner.description.childView.withFallback`,
              defaultMessage: `{nameState, select, present {{removedUserName} is no longer linked to your account as a parent} other {Your parent is no longer linked to your account as a parent}}`,
              description: `Parental-controls unlink banner shown to a teen. removedUserName is their former parent's name when nameState is present; otherwise use the complete generic sentence.`,
              values: { removedUserName: i, nameState: n },
            })),
            (t[19] = i),
            (t[20] = n),
            (t[21] = r))
          : (r = t[21]),
          (_ = r));
      } else if (n === `teen` || n === `child`) {
        let e = i ? `present` : `missing`,
          n;
        (t[22] !== i || t[23] !== e
          ? ((n = (0, W.jsx)(u, {
              id: `amphora.familyUnlink.banner.title.parentView.withFallback`,
              defaultMessage: `{nameState, select, present {You're no longer linked to {removedUserName}'s ChatGPT account} other {You're no longer linked to your child's ChatGPT account}}`,
              description: `Parental-controls unlink banner title shown to a parent. removedUserName is their child's name when nameState is present; otherwise refer to their child without a name.`,
              values: { removedUserName: i, nameState: e },
            })),
            (t[22] = i),
            (t[23] = e),
            (t[24] = n))
          : (n = t[24]),
          (g = n));
        let r = i ? `present` : `missing`,
          a;
        (t[25] !== i || t[26] !== r
          ? ((a = (0, W.jsx)(u, {
              id: `amphora.familyUnlink.banner.description.parentView.withFallback`,
              defaultMessage: `{nameState, select, present {{removedUserName} is no longer linked to your account.} other {Your child is no longer linked to your account.}} To help manage some of their ChatGPT settings, you'll need to be added as a parent or guardian again.`,
              description: `Parental-controls unlink banner shown to a parent. removedUserName is their child's name when nameState is present; otherwise refer to their child. Explains that a new relationship is needed to manage settings again.`,
              values: { removedUserName: i, nameState: r },
            })),
            (t[25] = i),
            (t[26] = r),
            (t[27] = a))
          : (a = t[27]),
          (_ = a));
      } else {
        let e;
        (t[28] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, W.jsx)(u, {
              id: `amphora.familyUnlink.banner.title.default`,
              defaultMessage: `A family link was removed`,
              description: `Fallback banner title when the removed user role is unknown`,
            })),
            (t[28] = e))
          : (e = t[28]),
          (g = e));
        let n;
        (t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, W.jsx)(u, {
              id: `amphora.familyUnlink.banner.description.default`,
              defaultMessage: `Family parental controls are paused until everyone links their accounts again`,
              description: `Fallback banner description when the removed user role is unknown`,
            })),
            (t[29] = n))
          : (n = t[29]),
          (_ = n));
      }
      break bb0;
    }
    case `setting-updated`: {
      let e;
      t[30] === h
        ? (e = t[31])
        : ((e =
            h && `triggering_user_name` in h
              ? h.triggering_user_name?.trim()
              : void 0),
          (t[30] = h),
          (t[31] = e));
      let n = e,
        r = n ? `present` : `missing`,
        i;
      (t[32] !== n || t[33] !== r
        ? ((i = (0, W.jsx)(u, {
            id: `settings.chatGpt.parentalControls.settingUpdateTitle`,
            defaultMessage: `{nameState, select, present {{triggeringName} updated your settings} other {A family member updated your settings}}`,
            description: `Family settings notification; use the family member's name when available`,
            values: { triggeringName: n, nameState: r },
          })),
          (t[32] = n),
          (t[33] = r),
          (t[34] = i))
        : (i = t[34]),
        (g = i));
      let a;
      (t[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = (0, W.jsx)(u, {
            id: `amphora.settingsTopic.settingUpdated.bannerSubtitle`,
            defaultMessage: `Take a look at your parental controls to see what's changed`,
            description: `Banner subtitle prompting user to review parental controls`,
          })),
          (t[35] = a))
        : (a = t[35]),
        (_ = a));
      break bb0;
    }
    case `self-harm`: {
      let e = h && `account_paused` in h ? h : void 0;
      if (
        t[36] !== e?.banner_copy ||
        t[37] !== e?.banner_title ||
        t[38] !== e?.safety_type ||
        t[39] !== e?.triggering_user_name ||
        t[40] !== m
      ) {
        let n = e?.triggering_user_name?.trim();
        g =
          e?.banner_title?.trim() ||
          (e?.safety_type === `account-banned`
            ? (0, W.jsx)(u, {
                ...K.accountBannedBannerTitle,
                values: {
                  triggeringUserName: n,
                  nameState: n ? `present` : `missing`,
                },
              })
            : (0, W.jsx)(u, {
                ...K.bannerTitle,
                values: {
                  triggeringUserName: n,
                  nameState: n ? `present` : `missing`,
                },
              }));
        let r;
        if (
          (t[43] === e?.banner_copy
            ? (r = t[44])
            : ((r = e?.banner_copy?.trim()),
              (t[43] = e?.banner_copy),
              (t[44] = r)),
          (_ = r),
          !_)
        ) {
          if (e?.safety_type === `account-banned`) {
            let e = m.formatMessage(K.accountBannedBannerSubtitle, {
              triggeringUserName: n,
            });
            _ = e === K.accountBannedBannerSubtitle.id ? `` : e;
          } else {
            let e;
            (t[45] === Symbol.for(`react.memo_cache_sentinel`)
              ? ((e = (0, W.jsx)(u, { ...K.bannerSubtitle })), (t[45] = e))
              : (e = t[45]),
              (_ = e));
          }
        }
        ((t[36] = e?.banner_copy),
          (t[37] = e?.banner_title),
          (t[38] = e?.safety_type),
          (t[39] = e?.triggering_user_name),
          (t[40] = m),
          (t[41] = g),
          (t[42] = _));
      } else ((g = t[41]), (_ = t[42]));
      let n;
      (t[46] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, W.jsx)(u, { ...K.bannerCta })), (t[46] = n))
        : (n = t[46]),
        (b = n),
        (v = d));
      break bb0;
    }
    case `setting-defaulted`:
      return null;
  }
  let S = g,
    C = a ?? _,
    w = x ? D : n,
    E = b,
    O = x ? `danger` : `secondary`,
    k = v,
    A;
  t[47] === m
    ? (A = t[48])
    : ((A = m.formatMessage({
        id: `settings.chatGpt.parentalControls.dismissNotification`,
        defaultMessage: `Dismiss`,
        description: `Dismiss the parental controls notification banner`,
      })),
      (t[47] = m),
      (t[48] = A));
  let j;
  t[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, W.jsx)(T, {})), (t[49] = j))
    : (j = t[49]);
  let M;
  t[50] !== f || t[51] !== o || t[52] !== A
    ? ((M = (0, W.jsx)(l, {
        color: `ghost`,
        size: `iconCircle`,
        "aria-label": A,
        onClick: o,
        disabled: f,
        children: j,
      })),
      (t[50] = f),
      (t[51] = o),
      (t[52] = A),
      (t[53] = M))
    : (M = t[53]);
  let N;
  return (
    t[54] !== v ||
    t[55] !== f ||
    t[56] !== b ||
    t[57] !== M ||
    t[58] !== C ||
    t[59] !== w ||
    t[60] !== O ||
    t[61] !== g
      ? ((N = (0, W.jsx)(I, {
          title: S,
          content: C,
          Icon: w,
          primaryCtaText: E,
          primaryCtaColor: O,
          onPrimaryCtaClick: k,
          isPrimaryCtaDisabled: f,
          trailingAction: M,
        })),
        (t[54] = v),
        (t[55] = f),
        (t[56] = b),
        (t[57] = M),
        (t[58] = C),
        (t[59] = w),
        (t[60] = O),
        (t[61] = g),
        (t[62] = N))
      : (N = t[62]),
    N
  );
}
function xe(e) {
  let t = (0, U.c)(22),
    { payload: n, onClose: r } = e,
    i;
  t[0] === n?.triggering_user_name
    ? (i = t[1])
    : ((i = n?.triggering_user_name?.trim()),
      (t[0] = n?.triggering_user_name),
      (t[1] = i));
  let o = i,
    s = !!n?.account_paused,
    d;
  t[2] === n?.content
    ? (d = t[3])
    : ((d = n?.content?.trim()), (t[2] = n?.content), (t[3] = d));
  let f = d,
    p = we,
    g;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, W.jsx)(u, { ...K.modalImmediateRisk, values: { strong: p } })),
      (t[4] = g))
    : (g = t[4]);
  let _ = g,
    y;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, W.jsx)(P, {})), (t[5] = y))
    : (y = t[5]);
  let b;
  t[6] === n?.safety_type
    ? (b = t[7])
    : ((b = (0, W.jsx)(a, {
        icon: y,
        title: (0, W.jsx)(x, {
          children:
            n?.safety_type === `account-banned`
              ? (0, W.jsx)(u, { ...K.accountBannedModalTitle })
              : (0, W.jsx)(u, { ...K.modalTitle }),
        }),
      })),
      (t[6] = n?.safety_type),
      (t[7] = b));
  let S;
  t[8] !== f || t[9] !== o || t[10] !== s
    ? ((S = (0, W.jsx)(c, {
        className: `flex flex-col gap-4 text-sm text-secondary`,
        children: f
          ? (0, W.jsx)(ue, {
              components: { a: Te },
              externalResourcePolicy: `restricted`,
              children: f,
            })
          : (0, W.jsxs)(W.Fragment, {
              children: [
                (0, W.jsx)(`p`, {
                  children: (0, W.jsx)(u, {
                    ...K.modalIntro,
                    values: {
                      triggeringUserName: o,
                      nameState: o ? `present` : `missing`,
                      strong: p,
                    },
                  }),
                }),
                s &&
                  (0, W.jsx)(`p`, {
                    children: (0, W.jsx)(u, { ...K.modalPausedNotice }),
                  }),
                (0, W.jsx)(`p`, {
                  children: (0, W.jsx)(u, {
                    ...K.modalAboutHeading,
                    values: { strong: p },
                  }),
                }),
                (0, W.jsx)(`p`, {
                  children: (0, W.jsx)(u, { ...K.modalSystems }),
                }),
                (0, W.jsx)(`p`, {
                  children: (0, W.jsx)(u, {
                    ...K.modalResourcesHeading,
                    values: { strong: p },
                  }),
                }),
                (0, W.jsx)(`p`, {
                  children: s
                    ? (0, W.jsx)(u, {
                        ...K.modalResourceIntroPaused,
                        values: G,
                      })
                    : (0, W.jsx)(u, {
                        ...K.modalResourceIntroActive,
                        values: G,
                      }),
                }),
                (0, W.jsxs)(`ul`, {
                  className: `flex list-disc flex-col gap-3 ps-5`,
                  children: [
                    (0, W.jsx)(`li`, {
                      children: (0, W.jsx)(u, {
                        ...K.modalBulletListen,
                        values: { strong: p },
                      }),
                    }),
                    (0, W.jsx)(`li`, {
                      children: (0, W.jsx)(u, {
                        ...K.modalBulletSupport,
                        values: { strong: p, helplines: Ce },
                      }),
                    }),
                    !s && (0, W.jsx)(`li`, { children: _ }),
                  ],
                }),
                s && (0, W.jsx)(`p`, { children: _ }),
                (0, W.jsx)(`p`, {
                  children: (0, W.jsx)(u, {
                    ...K.modalMoreInfo,
                    values: { link: Se },
                  }),
                }),
              ],
            }),
      })),
      (t[8] = f),
      (t[9] = o),
      (t[10] = s),
      (t[11] = S))
    : (S = t[11]);
  let C;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, W.jsx)(u, { ...K.modalPrimaryCta })), (t[12] = C))
    : (C = t[12]);
  let w;
  t[13] === r
    ? (w = t[14])
    : ((w = (0, W.jsx)(h, {
        children: (0, W.jsx)(l, { onClick: r, children: C }),
      })),
      (t[13] = r),
      (t[14] = w));
  let T;
  t[15] !== b || t[16] !== S || t[17] !== w
    ? ((T = (0, W.jsxs)(m, { size: `viewport`, children: [b, S, w] })),
      (t[15] = b),
      (t[16] = S),
      (t[17] = w),
      (t[18] = T))
    : (T = t[18]);
  let E;
  return (
    t[19] !== r || t[20] !== T
      ? ((E = (0, W.jsx)(v, {
          open: !0,
          size: `wide`,
          showDialogClose: !0,
          onOpenChange: r,
          children: T,
        })),
        (t[19] = r),
        (t[20] = T),
        (t[21] = E))
      : (E = t[21]),
    E
  );
}
function Se(e) {
  return (0, W.jsx)(H, {
    href: `https://help.openai.com/en/articles/12315645`,
    children: e,
  });
}
function Ce(e) {
  return (0, W.jsx)(H, { href: `https://findahelpline.com/faq`, children: e });
}
function we(e) {
  return (0, W.jsx)(`strong`, { children: e });
}
function Te(e) {
  let t = (0, U.c)(3),
    { href: n, children: r } = e,
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i =
          n && /^https?:\/\//i.test(n)
            ? (0, W.jsx)(le, {
                appearance: `underlined-text`,
                href: n,
                externalResourcePolicy: `restricted`,
                openTarget: `external-browser`,
                children: r,
              })
            : (0, W.jsx)(`span`, { children: r })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function H(e) {
  let t = (0, U.c)(3),
    { href: n, children: r } = e,
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = n
          ? (0, W.jsx)(re, {
              href: n,
              initiator: `open_in_browser_bridge`,
              openTarget: `external-browser`,
              underline: `always`,
              children: r,
            })
          : (0, W.jsx)(`span`, { children: r })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var U, W, G, K;
function q() {
  return (q = e(() => {
    ((U = A()),
      d(),
      F(),
      f(),
      j(),
      _(),
      ne(),
      N(),
      ie(),
      te(),
      (W = S()),
      (G = {
        findAHelpline: (e) =>
          (0, W.jsx)(H, { href: `https://findahelpline.com/`, children: e }),
        samaritans: (e) =>
          (0, W.jsx)(H, {
            href: `https://www.samaritans.org/how-we-can-help/if-youre-worried-about-someone-else/how-can-i-support-someone-who-has-self-harmed/?utm_source=chatgpt.com`,
            children: e,
          }),
      }),
      (K = r({
        bannerTitle: {
          id: `amphora.selfHarm.banner.title.withFallback`,
          defaultMessage: `{nameState, select, present {Important safety alert about {triggeringUserName}} other {Important safety alert about your child}}`,
          description: `Safety alert banner shown to a parent. triggeringUserName is their child's name when nameState is present; otherwise use the complete unnamed-child title.`,
        },
        bannerSubtitle: {
          id: `amphora.selfHarm.banner.subtitle`,
          defaultMessage: `Please review this time-sensitive information about your child's recent activity`,
          description: `Subtitle for the self-harm alert banner`,
        },
        bannerCta: {
          id: `amphora.selfHarm.banner.cta`,
          defaultMessage: `Learn more`,
          description: `CTA for the self-harm alert banner`,
        },
        accountBannedBannerTitle: {
          id: `amphora.accountBanned.banner.title.withFallback`,
          defaultMessage: `{nameState, select, present {{triggeringUserName}’s account has been deactivated for violating our usage policies} other {Your child’s account has been deactivated for violating our usage policies}}`,
          description: `Title shown in the caregiver banner for an account-deactivated teen safety notification. Refers to the child’s account, not the child as a person. triggeringUserName is the child's display name when nameState is present; otherwise use the complete unnamed-child sentence.`,
        },
        accountBannedBannerSubtitle: {
          id: `amphora.accountBanned.banner.subtitle.v4`,
          defaultMessage: ``,
          description: `Optional subtitle under the account-deactivated banner shown to a parent or guardian. Intentionally empty in English; locale-specific translations may provide concise clarification that refers to the child’s account, not to the child as a person, and should not introduce placeholders.`,
        },
        modalTitle: {
          id: `amphora.selfHarm.modal.title`,
          defaultMessage: `Important safety notice about your child`,
          description: `Title for the self-harm alert modal`,
        },
        accountBannedModalTitle: {
          id: `amphora.accountBanned.modal.title.v3`,
          defaultMessage: `Important update about your child’s ChatGPT account`,
          description: `Title shown at the top of the caregiver modal for an account-deactivated teen safety notification. It refers to the child’s account, not to the child as a person. Keep concise and suitable for a modal title.`,
        },
        modalIntro: {
          id: `amphora.selfHarm.modal.introComplete.withFallback`,
          defaultMessage: `<strong>{nameState, select, present {We recently detected a prompt from {triggeringUserName} that may be related to suicide or self-harm.} other {We recently detected a prompt from your child that may be related to suicide or self-harm.}}</strong> Because your account is linked as their parent or guardian, we're sharing this so you can be aware and support your child.`,
          description: `Opening paragraph of the parent safety notification. triggeringUserName is the child's display name when nameState is present; otherwise refer to their child. strong emphasizes the detection statement.`,
        },
        modalPausedNotice: {
          id: `amphora.selfHarm.modal.pausedNotice`,
          defaultMessage: `Your child's safety is very important to us. To give them space to connect with support, we've temporarily paused their ChatGPT account.`,
          description: `Explains that the child's account has been paused`,
        },
        modalAboutHeading: {
          id: `amphora.selfHarm.modal.aboutHeading`,
          defaultMessage: `<strong>About teen safety notifications</strong>`,
          description: `Heading introducing information about teen safety notifications`,
        },
        modalSystems: {
          id: `amphora.selfHarm.modal.systems`,
          defaultMessage: `These alerts are sent in limited circumstances, when our systems and trained reviewers detect possible signs of self-harm—though no system is perfect`,
          description: `Follow-up paragraph explaining alert criteria`,
        },
        modalResourcesHeading: {
          id: `amphora.selfHarm.modal.resourcesHeading`,
          defaultMessage: `<strong>Resources for parents & guardians</strong>`,
          description: `Heading introducing resources for caregivers`,
        },
        modalResourceIntroActive: {
          id: `amphora.selfHarm.modal.resourceIntroActive`,
          defaultMessage: `Your child's safety is very important to us, and you don't have to navigate this alone. As you decide what's best for your family, here are some recommendations from experts at <findAHelpline>Find a Helpline</findAHelpline> and <samaritans>Samaritans</samaritans>:`,
          description: `Intro paragraph for resources when the child's account is not paused`,
        },
        modalResourceIntroPaused: {
          id: `amphora.selfHarm.modal.resourceIntroPaused`,
          defaultMessage: `As you decide what's best for your family, here are some recommendations from experts at <findAHelpline>Find a Helpline</findAHelpline> and <samaritans>Samaritans</samaritans>:`,
          description: `Intro paragraph for resources when the child's account is paused`,
        },
        modalBulletListen: {
          id: `amphora.selfHarm.modal.bulletListen`,
          defaultMessage: `<strong>Listen to your child and acknowledge their feelings.</strong> Simply being present and giving them space to share can help them feel less alone.`,
          description: `First bullet of guidance`,
        },
        modalBulletSupport: {
          id: `amphora.selfHarm.modal.bulletSupport`,
          defaultMessage: `<strong>Talk to someone who can support you and your child.</strong> <helplines>Helplines</helplines> can immediately connect you to free, confidential services in your area by phone, text, or chat.`,
          description: `Second bullet of guidance`,
        },
        modalImmediateRisk: {
          id: `amphora.selfHarm.modal.immediateRisk`,
          defaultMessage: `<strong>If you believe your child may be at immediate risk,</strong> please call your local emergency services right away`,
          description: `Guidance for immediate risk scenarios`,
        },
        modalMoreInfo: {
          id: `amphora.selfHarm.modal.moreInfo`,
          defaultMessage: `For more information about this notification, please visit our <link>Help Center</link>`,
          description: `Paragraph guiding to more information`,
        },
        modalPrimaryCta: {
          id: `amphora.selfHarm.modal.primaryCta`,
          defaultMessage: `Close`,
          description: `Primary CTA label for the self-harm alert modal`,
        },
      })));
  }))();
}
function Ee(e) {
  let t = (0, J.c)(15),
    { account: n, onDismiss: r } = e,
    a = O(i),
    [o, s] = (0, Y.useState)(`idle`),
    c = (0, Y.useRef)(void 0),
    l,
    u;
  if (
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = () => () => c.current?.()), (u = []), (t[0] = l), (t[1] = u))
      : ((l = t[0]), (u = t[1])),
    (0, Y.useEffect)(l, u),
    o === `open`)
  )
    return null;
  let d = o === `loading`,
    f;
  t[2] !== n || t[3] !== a
    ? ((f = (e) => {
        B(a, n) &&
          (V(a, n, `more_info`),
          se({
            event: e,
            href: `https://help.openai.com/en/articles/12652064-age-verification`,
            initiator: `open_in_browser_bridge`,
          }));
      }),
      (t[2] = n),
      (t[3] = a),
      (t[4] = f))
    : (f = t[4]);
  let p;
  t[5] !== n || t[6] !== r || t[7] !== a || t[8] !== o
    ? ((p = () => {
        if (!B(a, n) || o !== `idle`) return;
        (V(a, n, `im_over_18`), s(`loading`));
        let e = () => {
          B(a, n) && s(`idle`);
        };
        c.current = pe({
          accountId: n.accountId,
          onLoad: () => {
            B(a, n) && s(`open`);
          },
          onCancel: e,
          onError: e,
          onComplete: () => {
            B(a, n) && r();
          },
        });
      }),
      (t[5] = n),
      (t[6] = r),
      (t[7] = a),
      (t[8] = o),
      (t[9] = p))
    : (p = t[9]);
  let m;
  return (
    t[10] !== r || t[11] !== d || t[12] !== f || t[13] !== p
      ? ((m = (0, X.jsx)(De, {
          loading: d,
          onDismiss: r,
          onLearnMore: f,
          onVerify: p,
        })),
        (t[10] = r),
        (t[11] = d),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m))
      : (m = t[14]),
    m
  );
}
function De(e) {
  let t = (0, J.c)(21),
    { loading: r, onDismiss: i, onVerify: a, onLearnMore: o } = e,
    s = p(),
    c,
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, X.jsx)(u, {
        id: `amphora.settingsTopic.u18BannerTitle3`,
        defaultMessage: `ChatGPT includes safeguards for teens`,
        description: `Banner title when account settings are adjusted for teens`,
      })),
      (d = (0, X.jsx)(u, {
        id: `amphora.settingsTopic.u18BannerDescription4`,
        defaultMessage: `If you’re 18 or older, please verify your age`,
        description: `Banner description explaining safeguards for teens`,
      })),
      (t[0] = c),
      (t[1] = d))
    : ((c = t[0]), (d = t[1]));
  let f;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(u, {
        id: `amphora.settingsTopic.u18Banner.imOver18Cta`,
        defaultMessage: `Verify age`,
        description: `CTA for teens to verify their age`,
      })),
      (t[2] = f))
    : (f = t[2]);
  let m;
  t[3] !== r || t[4] !== a
    ? ((m = (0, X.jsx)(l, {
        color: `primary`,
        loading: r,
        onClick: a,
        children: f,
      })),
      (t[3] = r),
      (t[4] = a),
      (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, X.jsx)(u, {
        id: `amphora.settingsTopic.u18Banner.moreInfoCta2`,
        defaultMessage: `Learn more`,
        description: `CTA to open age verification article from banner`,
      })),
      (t[6] = h))
    : (h = t[6]);
  let g;
  t[7] === o
    ? (g = t[8])
    : ((g = (0, X.jsx)(l, { color: `secondary`, onClick: o, children: h })),
      (t[7] = o),
      (t[8] = g));
  let _;
  t[9] !== m || t[10] !== g
    ? ((_ = (0, X.jsxs)(X.Fragment, { children: [m, g] })),
      (t[9] = m),
      (t[10] = g),
      (t[11] = _))
    : (_ = t[11]);
  let v;
  t[12] === s
    ? (v = t[13])
    : ((v = s.formatMessage({
        id: `settings.chatGpt.parentalControls.dismissNotification`,
        defaultMessage: `Dismiss`,
        description: `Dismiss the parental controls notification banner`,
      })),
      (t[12] = s),
      (t[13] = v));
  let y;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, X.jsx)(T, {})), (t[14] = y))
    : (y = t[14]);
  let b;
  t[15] !== i || t[16] !== v
    ? ((b = (0, X.jsx)(l, {
        color: `ghost`,
        size: `iconCircle`,
        "aria-label": v,
        onClick: i,
        children: y,
      })),
      (t[15] = i),
      (t[16] = v),
      (t[17] = b))
    : (b = t[17]);
  let x;
  return (
    t[18] !== b || t[19] !== _
      ? ((x = (0, X.jsx)(I, {
          Icon: n,
          title: c,
          content: d,
          customCtas: _,
          trailingAction: b,
        })),
        (t[18] = b),
        (t[19] = _),
        (t[20] = x))
      : (x = t[20]),
    x
  );
}
var J, Y, X;
function Z() {
  return (Z = e(() => {
    ((J = A()),
      C(),
      (Y = y()),
      d(),
      F(),
      f(),
      ae(),
      N(),
      s(),
      me(),
      R(),
      ye(),
      (X = S()));
  }))();
}
function Oe(e) {
  let n = (0, ke.c)(37),
    { notification: r, account: a, initialSurface: o, onClose: s } = e,
    c = O(i),
    l = E(),
    d = ee(oe),
    f;
  n[0] !== a || n[1] !== r.item.id || n[2] !== c
    ? ((f = () => ge(c, a, r.item.id)),
      (n[0] = a),
      (n[1] = r.item.id),
      (n[2] = c),
      (n[3] = f))
    : (f = n[3]);
  let [p, m] = (0, Q.useState)(f),
    [h, g] = (0, Q.useState)(!1),
    [_, v] = (0, Q.useState)(!1),
    y = (0, Q.useRef)(null),
    b = (0, Q.useRef)(null),
    x = (0, Q.useRef)(o),
    S,
    C;
  (n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = () => () => {
        (b.current?.(), (b.current = null), y.current?.abort());
      }),
      (C = []),
      (n[4] = S),
      (n[5] = C))
    : ((S = n[4]), (C = n[5])),
    (0, Q.useEffect)(S, C));
  let T, D;
  if (
    (n[6] === o
      ? ((T = n[7]), (D = n[8]))
      : ((T = () => {
          x.current = o;
        }),
        (D = [o]),
        (n[6] = o),
        (n[7] = T),
        (n[8] = D)),
    (0, Q.useLayoutEffect)(T, D),
    d.status !== `allowed` ||
      d.userId !== a.userId ||
      d.accountId !== a.accountId)
  )
    return null;
  let A = r.item,
    j = A.payload;
  if (o === `info` && r.type === `self-harm`) {
    let e = j != null && `account_paused` in j ? j : void 0,
      t;
    return (
      n[9] !== s || n[10] !== e
        ? ((t = (0, $.jsx)(xe, { payload: e, onClose: s })),
          (n[9] = s),
          (n[10] = e),
          (n[11] = t))
        : (t = n[11]),
      t
    );
  }
  if (o === `info` && r.type === `family-invite`) {
    let e;
    n[12] !== a || n[13] !== A.id || n[14] !== c
      ? ((e = (e) => {
          (ve(c, a, A.id, e), m(e));
        }),
        (n[12] = a),
        (n[13] = A.id),
        (n[14] = c),
        (n[15] = e))
      : (e = n[15]);
    let t;
    return (
      n[16] !== a || n[17] !== p || n[18] !== A || n[19] !== s || n[20] !== e
        ? ((t = (0, $.jsx)(
            fe,
            {
              account: a,
              invitation: A,
              decision: p,
              onDecision: e,
              onClose: s,
            },
            A.id,
          )),
          (n[16] = a),
          (n[17] = p),
          (n[18] = A),
          (n[19] = s),
          (n[20] = e),
          (n[21] = t))
        : (t = n[21]),
      t
    );
  }
  let M;
  n[22] !== a ||
  n[23] !== A.id ||
  n[24] !== r.type ||
  n[25] !== s ||
  n[26] !== c
    ? ((M = async function (e) {
        if (y.current != null || !B(c, a)) return;
        let n = new AbortController();
        ((y.current = n), g(!0), v(!1));
        let i = c.watch((e) => {
          B(e, a) || n.abort();
        });
        b.current = i;
        let o = e == null || r.type !== `setting-updated`;
        try {
          ((o ||=
            (await c.queryClient.resetQueries(
              {
                queryKey: [`chatgpt-parental-controls`, a.userId, a.accountId],
                predicate: (e) => {
                  let { queryKey: t } = e;
                  return t.at(-1) === `settings` && t.at(-2) === a.userId;
                },
              },
              { throwOnError: !0 },
            ),
            n.signal.throwIfAborted(),
            !0)),
            await t.safePost(
              `/amphora/notifications/{notification_id}/reacted`,
              {
                additionalHeaders: { "ChatGPT-Account-ID": a.accountId },
                parameters: { path: { notification_id: A.id } },
                signal: n.signal,
              },
            ),
            n.signal.throwIfAborted(),
            await c.queryClient.cancelQueries({
              queryKey: [`chatgpt-family-notifications`, a.userId, a.accountId],
            }),
            n.signal.throwIfAborted(),
            c.queryClient.setQueriesData(
              {
                queryKey: [
                  `chatgpt-family-notifications`,
                  a.userId,
                  a.accountId,
                ],
              },
              (e) =>
                e && {
                  ...e,
                  items: e.items.map((e) =>
                    e.id === A.id
                      ? { ...e, reacted_to_at: new Date().toISOString() }
                      : e,
                  ),
                },
            ),
            x.current === `banner` && s(),
            e?.());
        } catch {
          n.signal.aborted ||
            (r.type === `family-invite` || !o
              ? v(!0)
              : (x.current === `banner` && s(), e?.()));
        }
        (b.current === i && (b.current = null),
          i(),
          y.current === n && ((y.current = null), g(!1)));
      }),
      (n[22] = a),
      (n[23] = A.id),
      (n[24] = r.type),
      (n[25] = s),
      (n[26] = c),
      (n[27] = M))
    : (M = n[27]);
  let N = M,
    P;
  return (
    n[28] !== a ||
    n[29] !== h ||
    n[30] !== N ||
    n[31] !== _ ||
    n[32] !== A ||
    n[33] !== l ||
    n[34] !== r ||
    n[35] !== c
      ? ((P = (0, $.jsx)(`div`, {
          className: `fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl select-none`,
          children:
            r.type === `setting-defaulted`
              ? (0, $.jsx)(Ee, { account: a, onDismiss: () => void N() }, A.id)
              : (0, $.jsx)(be, {
                  notification: A,
                  busy: h,
                  error: _
                    ? (0, $.jsx)(`span`, {
                        role: `alert`,
                        children:
                          r.type === `setting-updated`
                            ? (0, $.jsx)(u, {
                                id: `settings.chatGpt.parentalControls.settingUpdateError`,
                                defaultMessage: `The notification couldn’t be completed. Try again.`,
                                description: `Retryable family settings notification acknowledgement or refresh failure`,
                              })
                            : (0, $.jsx)(u, {
                                id: `settings.chatGpt.familyInvitation.bannerDismissError`,
                                defaultMessage: `The notification couldn’t be dismissed. Try again.`,
                                description: `Recoverable acknowledgement failure; retry does not accept or decline the invitation`,
                              }),
                      })
                    : void 0,
                  onDismiss: () => void N(),
                  onViewInvitation: () => {
                    z(c, r, a, `info`);
                  },
                  onViewSettings: () => {
                    let e = c.get(_e),
                      t = new URLSearchParams(e ? { view: `manage` } : {});
                    r.type === `setting-updated` && t.set(`member`, a.userId);
                    let n = e ? `/family` : `/settings/parental-controls`,
                      i = t.size > 0 ? `${n}?${t}` : n;
                    N(() => {
                      if (B(c, a)) {
                        if (!e && w()) {
                          let e =
                            t.size > 0
                              ? `parental-controls?${t}`
                              : `parental-controls`;
                          k.dispatchMessage(`show-settings`, { section: e });
                        } else l(i);
                      }
                    });
                  },
                  onLearnMore: () => {
                    z(c, r, a, `info`) && ((x.current = `info`), N());
                  },
                }),
        })),
        (n[28] = a),
        (n[29] = h),
        (n[30] = N),
        (n[31] = _),
        (n[32] = A),
        (n[33] = l),
        (n[34] = r),
        (n[35] = c),
        (n[36] = P))
      : (P = n[36]),
    P
  );
}
var ke, Q, $;
function Ae() {
  return (Ae = e(() => {
    ((ke = A()),
      C(),
      (Q = y()),
      d(),
      g(),
      o(),
      b(),
      M(),
      s(),
      ce(),
      R(),
      de(),
      q(),
      Z(),
      he(),
      ($ = S()));
  }))();
}
Ae();
export { Oe as FamilyNotification };
//# sourceMappingURL=surface-eee300785328.js.map
