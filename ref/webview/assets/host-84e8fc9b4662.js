import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  Bvt as r,
  Ey as i,
  Fy as a,
  GJt as o,
  GS as s,
  Gvt as c,
  H7t as l,
  HMt as u,
  JS as d,
  KJt as f,
  KS as p,
  KT as m,
  LE as h,
  ME as g,
  Nin as _,
  Ny as v,
  Oin as y,
  PE as b,
  QMt as x,
  Qcn as S,
  R7t as C,
  RE as w,
  Rin as T,
  Ry as E,
  S0t as D,
  Ty as O,
  US as k,
  W7t as A,
  WMt as j,
  YS as M,
  ZRt as N,
  ZS as P,
  Zft as F,
  _st as I,
  _tt as L,
  aAt as R,
  cAt as z,
  cNt as B,
  cfn as V,
  cft as H,
  eC as ee,
  eln as U,
  f7t as W,
  gC as te,
  gst as G,
  lAt as K,
  lkt as q,
  m7t as J,
  mC as ne,
  mkt as Y,
  o6 as re,
  oAt as ie,
  pkt as ae,
  qMt as oe,
  qT as se,
  rNt as ce,
  rkt as le,
  sAt as ue,
  sNt as de,
  sfn as fe,
  skt as pe,
  tC as me,
  tNt as he,
  uAt as ge,
  vYt as _e,
  vtt as ve,
  y7t as ye,
  zy as be,
} from "./app-shared-122c56612a72.js";
import {
  bGt as xe,
  nZt as Se,
  tZt as Ce,
  vGt as we,
} from "./app-initial-69cd8dbddec5.js";
import { D_ as Te, E_ as Ee } from "./app-primary-1a9a7a89414a.js";
import {
  n as De,
  t as Oe,
} from "./announcement-modal-source-bridge-295b1ff050c3.js";
import {
  a as ke,
  c as Ae,
  d as je,
  f as Me,
  i as Ne,
  l as Pe,
  n as Fe,
  o as Ie,
  p as Le,
  r as Re,
  s as ze,
  t as Be,
  u as Ve,
} from "./chatgpt-user-granular-consent-59f8f0d85999.js";
var He, Ue, We, Ge;
function Ke() {
  return (Ke = e(() => {
    ((He = (function (e) {
      return (
        (e.CHATGPT_COOKIE_CONSENT_BANNER_ACTION_UNSPECIFIED = `CHATGPT_COOKIE_CONSENT_BANNER_ACTION_UNSPECIFIED`),
        (e.CHATGPT_COOKIE_CONSENT_BANNER_ACTION_SHOWN = `CHATGPT_COOKIE_CONSENT_BANNER_ACTION_SHOWN`),
        (e.CHATGPT_COOKIE_CONSENT_BANNER_ACTION_ACCEPTED = `CHATGPT_COOKIE_CONSENT_BANNER_ACTION_ACCEPTED`),
        (e.CHATGPT_COOKIE_CONSENT_BANNER_ACTION_REJECTED = `CHATGPT_COOKIE_CONSENT_BANNER_ACTION_REJECTED`),
        (e.CHATGPT_COOKIE_CONSENT_BANNER_ACTION_IGNORED = `CHATGPT_COOKIE_CONSENT_BANNER_ACTION_IGNORED`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (Ue = (function (e) {
        return (
          (e.CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_UNSPECIFIED = `CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_UNSPECIFIED`),
          (e.CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_CLOSED = `CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_CLOSED`),
          (e.CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_ANALYTICS_TOGGLED = `CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_ANALYTICS_TOGGLED`),
          (e.CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_MARKETING_TOGGLED = `CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_MARKETING_TOGGLED`),
          (e.CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_SHOWN = `CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_SHOWN`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (We = {
        $type: `protobuf_analytics_events.v1.ChatgptCookieConsentBannerInteraction`,
      }),
      (Ge = {
        $type: `protobuf_analytics_events.v1.ChatgptCookieConsentPreferencesInteraction`,
      }));
  }))();
}
function qe(e) {
  let t = (0, Ze.c)(57),
    {
      acceptButtonRef: n,
      mobile: r,
      compact: i,
      copyRefresh: a,
      personalizationEnabled: o,
      preferencesOpen: c,
      onAccept: l,
      onReject: u,
      onIgnore: d,
      onManage: f,
    } = e,
    m = c !== void 0 && c,
    h = i || a || o,
    v;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, X.jsx)(_, {
        id: `cookie-consent-banner.title`,
        defaultMessage: `We use cookies`,
        description: `Title used for the consent banner that shows to users who need to explicitly consent to marketing/analytics cookies`,
      })),
      (t[0] = v))
    : (v = t[0]);
  let y = v,
    b;
  t[1] !== i || t[2] !== a || t[3] !== f
    ? ((b = (0, X.jsx)(Ye, { compact: i, copyRefresh: a, onManage: f })),
      (t[1] = i),
      (t[2] = a),
      (t[3] = f),
      (t[4] = b))
    : (b = t[4]);
  let x = b,
    S;
  t[5] !== i || t[6] !== h || t[7] !== f
    ? ((S =
        !h &&
        (0, X.jsx)(g, {
          className: `justify-center`,
          size: i ? `dialogAction` : `dialog`,
          color: `outlineSurface`,
          onClick: f,
          children: (0, X.jsx)(_, {
            id: `cookie-consent-banner.manage-cookies`,
            defaultMessage: `Manage Cookies`,
            description: `Manage cookies button text for the consent banner that opens cookie preferences modal`,
          }),
        })),
      (t[5] = i),
      (t[6] = h),
      (t[7] = f),
      (t[8] = S))
    : (S = t[8]);
  let C = S,
    w = r || i || o ? `outlineSurface` : `primary`,
    T = i ? `dialogAction` : `dialog`,
    E;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, X.jsx)(_, {
        id: `cookie-consent-banner.accept`,
        defaultMessage: `Accept all`,
        description: `Accept all button text for the consent banner that shows to users who need to explicitly consent to marketing/analytics cookies`,
      })),
      (t[9] = E))
    : (E = t[9]);
  let D;
  t[10] !== n || t[11] !== l || t[12] !== w || t[13] !== T
    ? ((D = (0, X.jsx)(g, {
        ref: n,
        color: w,
        className: `justify-center`,
        size: T,
        onClick: l,
        children: E,
      })),
      (t[10] = n),
      (t[11] = l),
      (t[12] = w),
      (t[13] = T),
      (t[14] = D))
    : (D = t[14]);
  let O = D,
    A = i ? `dialogAction` : `dialog`,
    j;
  t[15] === i
    ? (j = t[16])
    : ((j = i
        ? (0, X.jsx)(_, {
            id: `cookie-consent-banner.reject-optional`,
            defaultMessage: `Reject optional`,
            description: `Short button label in the redesigned desktop cookie consent banner. Clicking rejects optional cookies.`,
          })
        : (0, X.jsx)(_, {
            id: `cookie-consent-banner.reject`,
            defaultMessage: `Reject non-essential`,
            description: `Reject non-essential button text for the consent banner that shows to users who need to explicitly consent to marketing/analytics cookies`,
          })),
      (t[15] = i),
      (t[16] = j));
  let M;
  t[17] !== u || t[18] !== j || t[19] !== A
    ? ((M = (0, X.jsx)(g, {
        className: `justify-center`,
        size: A,
        color: `outlineSurface`,
        onClick: u,
        children: j,
      })),
      (t[17] = u),
      (t[18] = j),
      (t[19] = A),
      (t[20] = M))
    : (M = t[20]);
  let N = M;
  if (r) {
    let e = !m,
      n = !a,
      r;
    t[21] !== a || t[22] !== d
      ? ((r = (e) => {
          !e && a && d();
        }),
        (t[21] = a),
        (t[22] = d),
        (t[23] = r))
      : (r = t[23]);
    let i;
    t[24] === a
      ? (i = t[25])
      : ((i = {
          "aria-describedby": void 0,
          onEscapeKeyDown: (e) => {
            a || e.preventDefault();
          },
        }),
        (t[24] = a),
        (t[25] = i));
    let o;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, X.jsx)(s, { title: (0, X.jsx)(ee, { children: y }) })),
        (t[26] = o))
      : (o = t[26]);
    let c;
    t[27] === d
      ? (c = t[28])
      : ((c = (0, X.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3`,
          children: [o, (0, X.jsx)(Je, { onClick: d })],
        })),
        (t[27] = d),
        (t[28] = c));
    let l;
    t[29] === x
      ? (l = t[30])
      : ((l = (0, X.jsx)(p, {
          children: (0, X.jsx)(`p`, {
            className: `text-sm text-secondary`,
            children: x,
          }),
        })),
        (t[29] = x),
        (t[30] = l));
    let u;
    t[31] !== O || t[32] !== C || t[33] !== N
      ? ((u = (0, X.jsx)(p, {
          children: (0, X.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [C, O, N],
          }),
        })),
        (t[31] = O),
        (t[32] = C),
        (t[33] = N),
        (t[34] = u))
      : (u = t[34]);
    let f;
    t[35] !== c || t[36] !== l || t[37] !== u
      ? ((f = (0, X.jsxs)(k, { size: `viewport`, children: [c, l, u] })),
        (t[35] = c),
        (t[36] = l),
        (t[37] = u),
        (t[38] = f))
      : (f = t[38]);
    let h;
    return (
      t[39] !== e || t[40] !== n || t[41] !== r || t[42] !== i || t[43] !== f
        ? ((h = (0, X.jsx)(P, {
            open: e,
            variant: `chatgpt`,
            size: `feature`,
            showDialogClose: !1,
            shouldIgnoreClickOutside: n,
            onOpenChange: r,
            contentProps: i,
            children: f,
          })),
          (t[39] = e),
          (t[40] = n),
          (t[41] = r),
          (t[42] = i),
          (t[43] = f),
          (t[44] = h))
        : (h = t[44]),
      h
    );
  }
  let F = i ? `announcement` : `announcementInset`,
    I;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, X.jsx)(`span`, {
        id: `cookie-consent-banner-title`,
        children: y,
      })),
      (t[45] = I))
    : (I = t[45]);
  let L;
  t[46] !== O || t[47] !== C || t[48] !== N
    ? ((L = (0, X.jsxs)(X.Fragment, { children: [C, N, O] })),
      (t[46] = O),
      (t[47] = C),
      (t[48] = N),
      (t[49] = L))
    : (L = t[49]);
  let R;
  t[50] === d
    ? (R = t[51])
    : ((R = (0, X.jsx)(Je, { onClick: d })), (t[50] = d), (t[51] = R));
  let z;
  return (
    t[52] !== x || t[53] !== F || t[54] !== L || t[55] !== R
      ? ((z = (0, X.jsx)(`div`, {
          role: `dialog`,
          "aria-modal": `true`,
          "aria-labelledby": `cookie-consent-banner-title`,
          className: `w-full select-none`,
          children: (0, X.jsx)(Ce, {
            variant: F,
            ariaLive: `polite`,
            title: I,
            content: x,
            customCtas: L,
            wrapCtas: !0,
            trailingAction: R,
          }),
        })),
        (t[52] = x),
        (t[53] = F),
        (t[54] = L),
        (t[55] = R),
        (t[56] = z))
      : (z = t[56]),
    z
  );
}
function Je(e) {
  let t = (0, Ze.c)(6),
    { onClick: n } = e,
    r = T(),
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r.formatMessage({
        id: `cookieConsent.close`,
        defaultMessage: `Close`,
        description: `Close the cookie consent banner without accepting or rejecting cookies`,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, X.jsx)(L, {})), (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] !== n || t[4] !== i
      ? ((o = (0, X.jsx)(g, {
          color: `ghostActive`,
          size: `iconCircle`,
          onClick: n,
          "aria-label": i,
          children: a,
        })),
        (t[3] = n),
        (t[4] = i),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function Ye(e) {
  let t = (0, Ze.c)(8),
    { compact: n, copyRefresh: r, onManage: i } = e,
    a = Xe,
    o;
  t[0] === i
    ? (o = t[1])
    : ((o = (e) =>
        (0, X.jsx)(`button`, {
          type: `button`,
          onClick: i,
          className: `cursor-interaction underline underline-offset-2`,
          children: e,
        })),
      (t[0] = i),
      (t[1] = o));
  let s = o;
  if (n) {
    let e;
    return (
      t[2] === s
        ? (e = t[3])
        : ((e = (0, X.jsx)(_, {
            id: `cookie-consent-banner.description.v4`,
            defaultMessage: `Cookies help this site work, measure usage, and support marketing. <manageCookiesLink>Manage preferences</manageCookiesLink> anytime. <cookiePolicyLink>Learn more</cookiePolicyLink>.`,
            description: `Body copy in the redesigned desktop cookie consent banner. Inline links open cookie preferences and the cookie policy.`,
            values: { cookiePolicyLink: a, manageCookiesLink: s },
          })),
          (t[2] = s),
          (t[3] = e)),
      e
    );
  }
  if (r) {
    let e;
    return (
      t[4] === s
        ? (e = t[5])
        : ((e = (0, X.jsx)(_, {
            id: `cookie-consent-banner.description.v3`,
            defaultMessage: `Cookies help this site function, measure usage, and support marketing. <manageCookiesLink>Manage</manageCookiesLink> your cookie preferences anytime. Learn more about our <cookiePolicyLink>cookie policy</cookiePolicyLink>.`,
            description: `Body copy in the refreshed cookie consent banner. Inline links open cookie preferences and the cookie policy.`,
            values: { cookiePolicyLink: a, manageCookiesLink: s },
          })),
          (t[4] = s),
          (t[5] = e)),
      e
    );
  }
  let c;
  return (
    t[6] === s
      ? (c = t[7])
      : ((c = (0, X.jsx)(_, {
          id: `cookie-consent-banner.description.v2`,
          defaultMessage: `We use cookies to help this site function, understand service usage, and support marketing efforts. Visit <manageCookiesLink>Manage Cookies</manageCookiesLink> to change preferences anytime. View our <cookiePolicyLink>Cookie Policy</cookiePolicyLink> for more info.`,
          description: `Description used for the consent banner that shows to users who need to explicitly consent to marketing/analytics cookies`,
          values: { cookiePolicyLink: a, manageCookiesLink: s },
        })),
        (t[6] = s),
        (t[7] = c)),
    c
  );
}
function Xe(e) {
  return (0, X.jsx)(`a`, {
    className: `text-secondary underline underline-offset-2`,
    href: `https://openai.com/policies/cookie-policy/`,
    target: `_blank`,
    rel: `noreferrer`,
    children: e,
  });
}
var Ze, X;
function Qe() {
  return (Qe = e(() => {
    ((Ze = fe()), y(), Se(), b(), me(), M(), ve(), (X = U()));
  }))();
}
function $e(e) {
  let t = (0, nt.c)(82),
    {
      open: n,
      onClose: r,
      onShown: i,
      onCloseAutoFocus: a,
      onRetry: o,
      consent: c,
      personalizationEnabled: l,
      isLoading: u,
      onChange: d,
    } = e,
    f = se(`(min-width: 768px)`),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = {
        essential: !1,
        analytics: !1,
        marketing: !1,
        personalization: !1,
      }),
      (t[0] = m))
    : (m = t[0]);
  let [h, y] = (0, rt.useState)(m),
    b = !(c?.isConsentRequired ?? !0),
    x = et,
    S;
  t[1] === r
    ? (S = t[2])
    : ((S = (e) => {
        e || r();
      }),
      (t[1] = r),
      (t[2] = S));
  let C;
  t[3] === a
    ? (C = t[4])
    : ((C = { "aria-describedby": void 0, onCloseAutoFocus: a }),
      (t[3] = a),
      (t[4] = C));
  let w;
  t[5] === l
    ? (w = t[6])
    : ((w = (0, Z.jsx)(s, {
        titleClassName: `break-words pe-8`,
        title: (0, Z.jsx)(ee, {
          className: `select-none`,
          children: l
            ? (0, Z.jsx)(_, {
                id: `settingsModal.privacy.cookieConsent.header.v2`,
                defaultMessage: `Cookie preferences`,
                description: `Header for the refreshed cookie settings section on the privacy modal`,
              })
            : (0, Z.jsx)(_, {
                id: `settingsModal.privacy.cookieConsent.header`,
                defaultMessage: `Cookie Preference Center`,
                description: `Header for the cookie settings section on the privacy modal`,
              }),
        }),
      })),
      (t[5] = l),
      (t[6] = w));
  let T;
  t[7] === i
    ? (T = t[8])
    : ((T = (e) => {
        e != null && i?.();
      }),
      (t[7] = i),
      (t[8] = T));
  let E;
  t[9] === l
    ? (E = t[10])
    : ((E = l
        ? (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.description.revamp`,
            defaultMessage: `Websites and apps use cookies and other identifiers to store and retrieve information on your device. Some of this information may be shared with third parties for different purposes. Use the tool below to manage your preferences. You can change them anytime. <learnMore>Learn more</learnMore>`,
            description: `Revamped description for the cookie settings section on the privacy modal`,
            values: { learnMore: x },
          })
        : (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.description.v2`,
            defaultMessage: `Using websites and apps involves storing and retrieving information from your device, including cookies and other identifiers, which can be shared with third parties, for various activities. We provide a simple tool below allowing you to tailor your choices as you deem fit. You can change your consent at any time. <learnMore>Learn more.</learnMore>`,
            description: `Description for the cookie settings section on the privacy modal`,
            values: { learnMore: x },
          })),
      (t[9] = l),
      (t[10] = E));
  let D;
  t[11] !== T || t[12] !== E
    ? ((D = (0, Z.jsx)(p, {
        children: (0, Z.jsx)(`p`, {
          ref: T,
          className: `text-sm text-secondary`,
          children: E,
        }),
      })),
      (t[11] = T),
      (t[12] = E),
      (t[13] = D))
    : (D = t[13]);
  let A;
  t[14] === o
    ? (A = t[15])
    : ((A =
        o != null &&
        (0, Z.jsx)(v, {
          label: (0, Z.jsx)(`span`, {
            role: `alert`,
            children: (0, Z.jsx)(_, {
              id: `cookieConsent.preferencesLoadError`,
              defaultMessage: `Couldn’t load cookie preferences`,
              description: `Error in the cookie preferences dialog when the user's current consent choices cannot be loaded`,
            }),
          }),
          control: (0, Z.jsx)(g, {
            color: `secondary`,
            size: `toolbar`,
            onClick: o,
            children: (0, Z.jsx)(_, {
              id: `common.retry`,
              defaultMessage: `Retry`,
              description: `Button to retry an operation after an error`,
            }),
          }),
        })),
      (t[14] = o),
      (t[15] = A));
  let j;
  t[16] === h
    ? (j = t[17])
    : ((j = () => y({ ...h, essential: !h.essential })),
      (t[16] = h),
      (t[17] = j));
  let M, N;
  t[18] === l
    ? ((M = t[19]), (N = t[20]))
    : ((M = l
        ? (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.essentialCookiesLabel.v2`,
            defaultMessage: `Strictly necessary`,
            description: `Label for the essential cookies toggle in the refreshed cookie preferences modal`,
          })
        : (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.essentialCookiesLabel`,
            defaultMessage: `Strictly Necessary Cookies (always active)`,
            description: `Label for the essential cookies toggle`,
          })),
      (N = l
        ? (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.essentialCookiesDescription.v2`,
            defaultMessage: `These cookies are required for the site to work and can’t be turned off. They support essential functions like security, user authentication, and customer support.`,
            description: `Description for the essential cookies toggle in the refreshed cookie preferences modal`,
          })
        : (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.essentialCookiesDescription`,
            defaultMessage: `These cookies are essential for the site to function and cannot be toggled off. They assist with security, user authentication, customer support, etc.`,
            description: `Description for the essential cookies toggle`,
          })),
      (t[18] = l),
      (t[19] = M),
      (t[20] = N));
  let F;
  t[21] !== h.essential ||
  t[22] !== f ||
  t[23] !== M ||
  t[24] !== N ||
  t[25] !== j
    ? ((F = (0, Z.jsx)(tt, {
        isDesktop: f,
        expanded: h.essential,
        onExpand: j,
        checked: !0,
        disabled: !0,
        label: M,
        description: N,
      })),
      (t[21] = h.essential),
      (t[22] = f),
      (t[23] = M),
      (t[24] = N),
      (t[25] = j),
      (t[26] = F))
    : (F = t[26]);
  let I;
  t[27] === h
    ? (I = t[28])
    : ((I = () => y({ ...h, analytics: !h.analytics })),
      (t[27] = h),
      (t[28] = I));
  let L = c?.analytics ?? b,
    R = u || c == null,
    z;
  t[29] === d
    ? (z = t[30])
    : ((z = (e) => d(`analytics`, e)), (t[29] = d), (t[30] = z));
  let B, V;
  t[31] === l
    ? ((B = t[32]), (V = t[33]))
    : ((B = l
        ? (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.analyticsCookiesLabel.v2`,
            defaultMessage: `Analytics`,
            description: `Label for the analytics cookies toggle in the refreshed cookie preferences modal`,
          })
        : (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.analyticsCookiesLabel`,
            defaultMessage: `Analytics Cookies`,
            description: `Label for the analytics cookies toggle`,
          })),
      (V = l
        ? (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.analyticsCookiesDescription.v2`,
            defaultMessage: `These cookies help us understand how visitors use our site. They allow us to measure traffic and improve site performance.`,
            description: `Description for the analytics cookies toggle in the refreshed cookie preferences modal`,
          })
        : (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.analyticsCookiesDescription`,
            defaultMessage: `These cookies help us understand how visitors interact with our site. They allow us to measure traffic and improve site performance.`,
            description: `Description for the analytics cookies toggle`,
          })),
      (t[31] = l),
      (t[32] = B),
      (t[33] = V));
  let H;
  t[34] !== h.analytics ||
  t[35] !== f ||
  t[36] !== I ||
  t[37] !== L ||
  t[38] !== R ||
  t[39] !== z ||
  t[40] !== B ||
  t[41] !== V
    ? ((H = (0, Z.jsx)(tt, {
        isDesktop: f,
        expanded: h.analytics,
        onExpand: I,
        checked: L,
        disabled: R,
        onChange: z,
        label: B,
        description: V,
      })),
      (t[34] = h.analytics),
      (t[35] = f),
      (t[36] = I),
      (t[37] = L),
      (t[38] = R),
      (t[39] = z),
      (t[40] = B),
      (t[41] = V),
      (t[42] = H))
    : (H = t[42]);
  let U;
  t[43] === h
    ? (U = t[44])
    : ((U = () => y({ ...h, marketing: !h.marketing })),
      (t[43] = h),
      (t[44] = U));
  let W = c?.marketing ?? b,
    te = u || c == null,
    G;
  t[45] === d
    ? (G = t[46])
    : ((G = (e) => d(`marketing`, e)), (t[45] = d), (t[46] = G));
  let K, q;
  t[47] === l
    ? ((K = t[48]), (q = t[49]))
    : ((K = l
        ? (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.marketingMeasurementCookiesLabel`,
            defaultMessage: `Marketing measurement`,
            description: `Label for the marketing measurement cookies toggle`,
          })
        : (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.marketingCookiesLabel`,
            defaultMessage: `Marketing Performance Cookies`,
            description: `Label for the marketing performance cookies toggle`,
          })),
      (q = l
        ? (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.marketingMeasurementCookiesDescription`,
            defaultMessage: `These cookies help us measure the effectiveness of our marketing campaigns.`,
            description: `Description for the marketing measurement cookies toggle`,
          })
        : (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.marketingCookiesDescription`,
            defaultMessage: `These cookies help us measure the effectiveness of our marketing campaigns.`,
            description: `Description for the marketing performance cookies toggle`,
          })),
      (t[47] = l),
      (t[48] = K),
      (t[49] = q));
  let J;
  t[50] !== h.marketing ||
  t[51] !== f ||
  t[52] !== U ||
  t[53] !== W ||
  t[54] !== te ||
  t[55] !== G ||
  t[56] !== K ||
  t[57] !== q
    ? ((J = (0, Z.jsx)(tt, {
        isDesktop: f,
        expanded: h.marketing,
        onExpand: U,
        checked: W,
        disabled: te,
        onChange: G,
        label: K,
        description: q,
      })),
      (t[50] = h.marketing),
      (t[51] = f),
      (t[52] = U),
      (t[53] = W),
      (t[54] = te),
      (t[55] = G),
      (t[56] = K),
      (t[57] = q),
      (t[58] = J))
    : (J = t[58]);
  let ne;
  t[59] !== c ||
  t[60] !== b ||
  t[61] !== h ||
  t[62] !== f ||
  t[63] !== u ||
  t[64] !== d ||
  t[65] !== l
    ? ((ne =
        l &&
        (0, Z.jsx)(tt, {
          isDesktop: f,
          expanded: h.personalization,
          onExpand: () => y({ ...h, personalization: !h.personalization }),
          checked: c?.personalization ?? b,
          disabled: u || c == null,
          onChange: (e) => d(`personalization`, e),
          label: (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.personalizedMarketingLabel`,
            defaultMessage: `Personalized marketing`,
            description: `Label for the personalized marketing cookies toggle`,
          }),
          description: (0, Z.jsx)(_, {
            id: `settingsModal.privacy.cookieConsent.personalizedMarketingDescription`,
            defaultMessage: `This helps us personalize and measure OpenAI’s own marketing on third-party platforms.`,
            description: `Description for the personalized marketing cookies toggle`,
          }),
        })),
      (t[59] = c),
      (t[60] = b),
      (t[61] = h),
      (t[62] = f),
      (t[63] = u),
      (t[64] = d),
      (t[65] = l),
      (t[66] = ne))
    : (ne = t[66]);
  let Y;
  t[67] !== F || t[68] !== H || t[69] !== J || t[70] !== ne || t[71] !== A
    ? ((Y = (0, Z.jsx)(p, {
        children: (0, Z.jsxs)(O, { children: [A, F, H, J, ne] }),
      })),
      (t[67] = F),
      (t[68] = H),
      (t[69] = J),
      (t[70] = ne),
      (t[71] = A),
      (t[72] = Y))
    : (Y = t[72]);
  let re;
  t[73] !== Y || t[74] !== w || t[75] !== D
    ? ((re = (0, Z.jsxs)(k, {
        size: `viewport`,
        "data-testid": `modal-cookie-preferences`,
        children: [w, D, Y],
      })),
      (t[73] = Y),
      (t[74] = w),
      (t[75] = D),
      (t[76] = re))
    : (re = t[76]);
  let ie;
  return (
    t[77] !== n || t[78] !== S || t[79] !== re || t[80] !== C
      ? ((ie = (0, Z.jsx)(P, {
          autoFocusCloseButton: !0,
          open: n,
          onOpenChange: S,
          variant: `chatgpt`,
          contentProps: C,
          children: re,
        })),
        (t[77] = n),
        (t[78] = S),
        (t[79] = re),
        (t[80] = C),
        (t[81] = ie))
      : (ie = t[81]),
    ie
  );
}
function et(e) {
  return (0, Z.jsx)(`a`, {
    className: `text-secondary underline`,
    href: `https://openai.com/policies/cookie-policy/`,
    target: `_blank`,
    rel: `noreferrer`,
    children: e,
  });
}
function tt(e) {
  let t = (0, nt.c)(24),
    {
      isDesktop: n,
      expanded: r,
      onExpand: i,
      label: a,
      description: o,
      checked: s,
      disabled: c,
      onChange: l,
    } = e,
    u = (0, rt.useId)(),
    f;
  t[0] !== s ||
  t[1] !== c ||
  t[2] !== u ||
  t[3] !== n ||
  t[4] !== a ||
  t[5] !== l
    ? ((f = n
        ? (0, Z.jsx)(`span`, {
            id: `${u}-label`,
            className: `select-none`,
            children: a,
          })
        : (0, Z.jsxs)(d, {
            children: [
              (0, Z.jsx)(E, {
                id: u,
                checked: s,
                disabled: c,
                onCheckedChange: l,
              }),
              (0, Z.jsx)(`label`, {
                id: `${u}-label`,
                htmlFor: u,
                className: `select-none`,
                children: a,
              }),
            ],
          })),
      (t[0] = s),
      (t[1] = c),
      (t[2] = u),
      (t[3] = n),
      (t[4] = a),
      (t[5] = l),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] !== o || t[8] !== r || t[9] !== u || t[10] !== n
    ? ((p =
        (n || r) && (0, Z.jsx)(`p`, { id: `${u}-description`, children: o })),
      (t[7] = o),
      (t[8] = r),
      (t[9] = u),
      (t[10] = n),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] !== s ||
  t[13] !== c ||
  t[14] !== r ||
  t[15] !== u ||
  t[16] !== n ||
  t[17] !== l ||
  t[18] !== i
    ? ((m = n
        ? (0, Z.jsx)(ne, {
            id: u,
            checked: s,
            disabled: c,
            "aria-labelledby": `${u}-label`,
            "aria-describedby": `${u}-description`,
            onChange: (e) => l?.(e),
          })
        : (0, Z.jsx)(g, {
            color: `ghost`,
            size: `iconCircle`,
            type: `button`,
            "aria-labelledby": `${u}-label`,
            "aria-expanded": r,
            "aria-controls": `${u}-description`,
            onClick: i,
            children: r ? (0, Z.jsx)(h, { asset: G }) : (0, Z.jsx)(re, {}),
          })),
      (t[12] = s),
      (t[13] = c),
      (t[14] = r),
      (t[15] = u),
      (t[16] = n),
      (t[17] = l),
      (t[18] = i),
      (t[19] = m))
    : (m = t[19]);
  let _;
  return (
    t[20] !== f || t[21] !== p || t[22] !== m
      ? ((_ = (0, Z.jsx)(v, { label: f, description: p, control: m })),
        (t[20] = f),
        (t[21] = p),
        (t[22] = m),
        (t[23] = _))
      : (_ = t[23]),
    _
  );
}
var nt, rt, Z;
function it() {
  return (it = e(() => {
    ((nt = fe()),
      I(),
      (rt = V()),
      y(),
      b(),
      be(),
      me(),
      M(),
      w(),
      ve(),
      te(),
      m(),
      a(),
      i(),
      (Z = U()));
  }))();
}
async function at(e, n) {
  let i = {
      personalizationEnabled: e.get(t, `3157804138`),
      globalPrivacyControlEnabled: e.get(t, `500337272`),
    },
    a = Re(n, i.globalPrivacyControlEnabled);
  if ((je(a, i), e.get(q) == null)) {
    Pe();
    return;
  }
  let o = e.get(F),
    s = e.get(q);
  if (o == null) return;
  let c = e.query.snapshot(Be),
    l = z(`oai-logged-out-consent-chosen`);
  await c.cancel();
  let u = c.setData((e) =>
    e == null
      ? e
      : {
          ...e,
          ...a,
          personalization: i.personalizationEnabled
            ? (a.personalization ?? e.personalization)
            : e.personalization,
          isConsentRequired: Ae(i.globalPrivacyControlEnabled)
            ? !0
            : e.isConsentRequired,
        },
  );
  try {
    let t = await r.safePost(`/user_granular_consent`, {
      requestBody: {
        granular_consent: {
          analytics: a.analytics,
          marketing: a.marketing,
          personalization: i.personalizationEnabled
            ? a.personalization
            : void 0,
        },
      },
      additionalHeaders: { "ChatGPT-Account-ID": o, [D]: o },
    });
    (c.setData((e) =>
      e == null ||
      e !== u ||
      t.granular_consent == null ||
      Ae(i.globalPrivacyControlEnabled)
        ? e
        : {
            analytics: t.granular_consent.analytics ?? e.analytics,
            marketing: t.granular_consent.marketing ?? e.marketing,
            personalization:
              t.granular_consent.personalization ?? e.personalization,
            isConsentRequired: e.isConsentRequired,
          },
    ),
      o === e.get(F) &&
        s === e.get(q) &&
        l === z(`oai-logged-out-consent-chosen`) &&
        R(`oai-logged-out-consent-chosen`) === `true` &&
        (R(`oai_consent_personalization`) == null ||
          (i.personalizationEnabled && a.personalization != null)) &&
        (ue(`oai-logged-out-consent-chosen`, void 0),
        ue(`oai-logged-out-consent-chosen`, void 0, {
          domain: `.chatgpt.com`,
        })));
  } catch {}
}
function ot({
  authenticated: e,
  closed: t,
  consent: n,
  location: r,
  suppressed: i,
}) {
  return (
    !e &&
    !t &&
    !i &&
    n != null &&
    (n.isConsentRequired || Le(r.country)) &&
    (n.analytics == null || n.marketing == null || n.personalization === null)
  );
}
var st, ct, lt;
function ut() {
  return (ut = e(() => {
    (W(),
      _e(),
      Y(),
      c(),
      Fe(),
      H(),
      B(),
      f(),
      x(),
      ie(),
      K(),
      Me(),
      Ie(),
      (st = C(o, () => {
        let { country: e, region: t, regionCode: n } = de().statsigContext;
        return { country: e ?? null, region: t, regionCode: n };
      })),
      (ct = l(
        o,
        () => void 0,
        ({ get: e, set: n }) => {
          let r = {
            location: e(st),
            personalizationEnabled: e(t, `3157804138`),
            globalPrivacyControlEnabled: e(t, `500337272`),
          };
          Ae(r.globalPrivacyControlEnabled) &&
            je({ analytics: !1, marketing: !1, personalization: !1 }, r);
          let i = Ve(r);
          return (
            i.analytics != null &&
              i.marketing != null &&
              (!r.personalizationEnabled || i.personalization != null) &&
              Ne(i, r.personalizationEnabled),
            n(i),
            ge((e) => {
              (e == null || e.startsWith(`oai_consent_`)) && n(Ve(r));
            })
          );
        },
      )),
      (lt = C(o, ({ get: e }) => {
        if (!e(pe) || e(ce))
          return { data: void 0, isPending: !0, isError: !1 };
        if (e(q) == null) {
          let t = e(ct);
          return { data: t, isPending: t == null, isError: !1 };
        }
        let { data: n, isPending: r, isError: i } = e(Be),
          a = e(t, `3157804138`);
        return {
          data:
            n == null
              ? void 0
              : { ...n, personalization: a ? n.personalization : void 0 },
          isPending: r,
          isError: i,
        };
      })));
  }))();
}
var dt, ft, pt, mt;
function ht() {
  return (ht = e(() => {
    ((dt = `_stageCompact_pbsdc_1`),
      (ft = `_stageCompactGutter_pbsdc_12`),
      (pt = `_stageCompactBanner_pbsdc_24`),
      (mt = {
        stageCompact: dt,
        stageCompactGutter: ft,
        stageCompactBanner: pt,
      }));
  }))();
}
function gt(e) {
  let t = (0, bt.c)(3),
    { placement: n } = e,
    r = n === void 0 ? `stage` : n,
    i = ye(le),
    a = ye(q);
  if (
    (i.status === `loaded` && i.structure === `workspace`) ||
    (i.status === `loading` && i.structureAtLogin === `workspace`)
  )
    return null;
  let o;
  return (
    t[0] !== r || t[1] !== a
      ? ((o = (0, $.jsx)(_t, { placement: r }, a)),
        (t[0] = r),
        (t[1] = a),
        (t[2] = o))
      : (o = t[2]),
    o
  );
}
function _t(e) {
  let t = (0, bt.c)(72),
    { placement: r } = e,
    i = J(o),
    [a, s] = (0, Q.useState)(null),
    c = ye(St),
    [l, u] = (0, Q.useState)(!1),
    d = (0, Q.useRef)(!1),
    f = (0, Q.useRef)(null),
    p = (0, Q.useRef)(!1),
    { data: m, isPending: h, isError: y } = ye(lt),
    b = ye(q),
    x = ye(ae),
    S = j(`3157804138`),
    C = oe(),
    w;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = de()), (t[0] = w))
    : (w = t[0]);
  let T = w,
    E = ye(st),
    D,
    O,
    k,
    A,
    M,
    N,
    P,
    F;
  if (
    t[1] !== x ||
    t[2] !== C ||
    t[3] !== c ||
    t[4] !== m ||
    t[5] !== y ||
    t[6] !== h ||
    t[7] !== E ||
    t[8] !== S ||
    t[9] !== r ||
    t[10] !== l ||
    t[11] !== i ||
    t[12] !== b
  ) {
    F = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e =
        ot({
          authenticated: T.authStatus === `logged_in`,
          closed: c,
          consent: m,
          location: E,
          suppressed: !1,
        }) && !C.getLayer(`1284787341`).get(`suppress_banner`, !1);
      if (r !== `settings` && b != null && x) {
        F = null;
        break bb0;
      }
      let a;
      t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = () => {
            ((p.current = !1),
              (f.current =
                document.activeElement instanceof HTMLElement
                  ? document.activeElement
                  : null),
              u(!0));
          }),
          (t[21] = a))
        : (a = t[21]);
      let o = a,
        w =
          e && m != null && r !== `settings`
            ? (0, $.jsx)(vt, {
                placement: r,
                preferencesOpen: l,
                isConsentRequired: m.isConsentRequired,
                personalizationEnabled: S,
                onManage: o,
                onChoice: (e) => {
                  (at(i, {
                    analytics: e,
                    marketing: e,
                    personalization: S ? e : void 0,
                  }),
                    i.set(St, !0),
                    n(i, We, {
                      action: e
                        ? He.CHATGPT_COOKIE_CONSENT_BANNER_ACTION_ACCEPTED
                        : He.CHATGPT_COOKIE_CONSENT_BANNER_ACTION_REJECTED,
                    }));
                },
                onIgnore: () => {
                  (ke(),
                    i.set(St, !0),
                    n(i, We, {
                      action: He.CHATGPT_COOKIE_CONSENT_BANNER_ACTION_IGNORED,
                    }));
                },
              })
            : null,
        j;
      t[22] !== l || t[23] !== i
        ? ((j = () => {
            l &&
              !d.current &&
              ((d.current = !0),
              n(i, Ge, {
                action: Ue.CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_SHOWN,
              }));
          }),
          (t[22] = l),
          (t[23] = i),
          (t[24] = j))
        : (j = t[24]);
      let I;
      t[25] === i
        ? (I = t[26])
        : ((I = () => {
            ((p.current = !0),
              (d.current = !1),
              u(!1),
              n(i, Ge, {
                action: Ue.CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_CLOSED,
              }));
          }),
          (t[25] = i),
          (t[26] = I));
      let L;
      t[27] !== y || t[28] !== i
        ? ((L = y ? () => void i.get(Be).refetch() : void 0),
          (t[27] = y),
          (t[28] = i),
          (t[29] = L))
        : (L = t[29]);
      let R;
      t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (e) => {
            p.current &&
              f.current?.isConnected &&
              (e.preventDefault(), f.current.focus());
          }),
          (t[30] = R))
        : (R = t[30]);
      let z;
      t[31] !== m?.analytics ||
      t[32] !== m?.isConsentRequired ||
      t[33] !== m?.marketing ||
      t[34] !== m?.personalization ||
      t[35] !== S ||
      t[36] !== i
        ? ((z = (e, t) => {
            let r = !(m?.isConsentRequired ?? !0),
              a = e === `personalization` ? t : (m?.personalization ?? r);
            (at(i, {
              analytics: e === `analytics` ? t : (m?.analytics ?? r),
              marketing: e === `marketing` ? t : (m?.marketing ?? r),
              personalization: S ? a : void 0,
            }),
              (e === `analytics` || e === `marketing`) &&
                n(i, Ge, {
                  action:
                    e === `analytics`
                      ? Ue.CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_ANALYTICS_TOGGLED
                      : Ue.CHATGPT_COOKIE_CONSENT_PREFERENCES_ACTION_MARKETING_TOGGLED,
                  enabled: t,
                }));
          }),
          (t[31] = m?.analytics),
          (t[32] = m?.isConsentRequired),
          (t[33] = m?.marketing),
          (t[34] = m?.personalization),
          (t[35] = S),
          (t[36] = i),
          (t[37] = z))
        : (z = t[37]);
      let B;
      t[38] !== m ||
      t[39] !== h ||
      t[40] !== S ||
      t[41] !== l ||
      t[42] !== j ||
      t[43] !== I ||
      t[44] !== L ||
      t[45] !== z
        ? ((B = (0, $.jsx)($e, {
            open: l,
            onShown: j,
            onClose: I,
            consent: m,
            personalizationEnabled: S,
            isLoading: h,
            onRetry: L,
            onCloseAutoFocus: R,
            onChange: z,
          })),
          (t[38] = m),
          (t[39] = h),
          (t[40] = S),
          (t[41] = l),
          (t[42] = j),
          (t[43] = I),
          (t[44] = L),
          (t[45] = z),
          (t[46] = B))
        : (B = t[46]);
      let V;
      (t[47] !== B || t[48] !== w
        ? ((V = (0, $.jsxs)($.Fragment, { children: [w, B] })),
          (t[47] = B),
          (t[48] = w),
          (t[49] = V))
        : (V = t[49]),
        (O = V));
      let H;
      t[50] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, $.jsx)(_, {
            id: `cookieConsent.preferencesButton`,
            defaultMessage: `Cookie preferences`,
            description: `Label for reopening browser cookie settings to change consent choices, in Data controls or the signed-out footer`,
          })),
          (t[50] = H))
        : (H = t[50]);
      let ee = H,
        U;
      t[51] === r
        ? (U = t[52])
        : ((U =
            r === `settings`
              ? (0, $.jsx)(v, {
                  label: ee,
                  control: (e) =>
                    (0, $.jsx)(g, {
                      ...e,
                      color: `secondary`,
                      size: `toolbar`,
                      onClick: o,
                      children: (0, $.jsx)(_, {
                        id: `settings.chatGpt.dataControls.manage`,
                        defaultMessage: `Manage`,
                        description: `Button to manage ChatGPT data`,
                      }),
                    }),
                })
              : (0, $.jsx)(`div`, {
                  className: `flex w-full shrink-0 justify-center p-4`,
                  children: (0, $.jsx)(g, {
                    color: `ghostSecondary`,
                    size: `compact`,
                    type: `button`,
                    onClick: o,
                    children: ee,
                  }),
                })),
          (t[51] = r),
          (t[52] = U));
      let W = U;
      if (r !== `stage`) {
        let e;
        (t[53] !== O || t[54] !== W
          ? ((e = (0, $.jsxs)($.Fragment, { children: [W, O] })),
            (t[53] = O),
            (t[54] = W),
            (t[55] = e))
          : (e = t[55]),
          (F = e));
        break bb0;
      }
      ((N = W),
        t[56] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((P = (0, $.jsx)(`div`, { ref: s, className: `w-full shrink-0` })),
            (t[56] = P))
          : (P = t[56]),
        (D = Oe),
        (M = `cookie-consent`),
        (k = `cookie-consent`),
        (A = Ee({
          isEligible: e || l,
          isLoading: T.authStatus !== `logged_in` && !c && h,
        })));
    }
    ((t[1] = x),
      (t[2] = C),
      (t[3] = c),
      (t[4] = m),
      (t[5] = y),
      (t[6] = h),
      (t[7] = E),
      (t[8] = S),
      (t[9] = r),
      (t[10] = l),
      (t[11] = i),
      (t[12] = b),
      (t[13] = D),
      (t[14] = O),
      (t[15] = k),
      (t[16] = A),
      (t[17] = M),
      (t[18] = N),
      (t[19] = P),
      (t[20] = F));
  } else
    ((D = t[13]),
      (O = t[14]),
      (k = t[15]),
      (A = t[16]),
      (M = t[17]),
      (N = t[18]),
      (P = t[19]),
      (F = t[20]));
  if (F !== Symbol.for(`react.early_return_sentinel`)) return F;
  let I;
  t[57] !== O || t[58] !== a
    ? ((I = () => (a == null ? null : (0, xt.createPortal)(O, a))),
      (t[57] = O),
      (t[58] = a),
      (t[59] = I))
    : (I = t[59]);
  let L;
  t[60] !== k || t[61] !== A || t[62] !== I
    ? ((L = { id: k, status: A, render: I }),
      (t[60] = k),
      (t[61] = A),
      (t[62] = I),
      (t[63] = L))
    : (L = t[63]);
  let R;
  t[64] !== D || t[65] !== M || t[66] !== L
    ? ((R = (0, $.jsx)(D, { source: M, candidate: L })),
      (t[64] = D),
      (t[65] = M),
      (t[66] = L),
      (t[67] = R))
    : (R = t[67]);
  let z;
  return (
    t[68] !== R || t[69] !== N || t[70] !== P
      ? ((z = (0, $.jsxs)($.Fragment, { children: [N, P, R] })),
        (t[68] = R),
        (t[69] = N),
        (t[70] = P),
        (t[71] = z))
      : (z = t[71]),
    z
  );
}
function vt(e) {
  let t = (0, bt.c)(41),
    {
      placement: r,
      preferencesOpen: i,
      isConsentRequired: a,
      personalizationEnabled: s,
      onManage: c,
      onChoice: l,
      onIgnore: u,
    } = e,
    d = J(o),
    f = (0, Q.useContext)(we),
    p = (0, Q.useRef)(!1),
    m = (0, Q.useRef)(!1),
    h = oe(),
    g = !se(`(min-width: 768px)`),
    _;
  t[0] !== h || t[1] !== a || t[2] !== g
    ? ((_ = !g && a && h.getLayer(`2836287178`).get(`enabled`, !1)),
      (t[0] = h),
      (t[1] = a),
      (t[2] = g),
      (t[3] = _))
    : (_ = t[3]);
  let v = _,
    y;
  t[4] === h
    ? (y = t[5])
    : ((y = h
        .getLayer(`2118136551`)
        .get(`show_cookie_banner_copy_refresh`, !1)),
      (t[4] = h),
      (t[5] = y));
  let b = y,
    x;
  t[6] !== a || t[7] !== g || t[8] !== d
    ? ((x = () => {
        !g && a && d.get(he)?.flush().catch(yt);
      }),
      (t[6] = a),
      (t[7] = g),
      (t[8] = d),
      (t[9] = x))
    : (x = t[9]);
  let S;
  (t[10] !== h || t[11] !== a || t[12] !== g || t[13] !== d
    ? ((S = [d, h, g, a]),
      (t[10] = h),
      (t[11] = a),
      (t[12] = g),
      (t[13] = d),
      (t[14] = S))
    : (S = t[14]),
    (0, Q.useEffect)(x, S));
  let C, w;
  (t[15] === d
    ? ((C = t[16]), (w = t[17]))
    : ((C = () => {
        m.current ||
          ((m.current = !0),
          n(d, We, { action: He.CHATGPT_COOKIE_CONSENT_BANNER_ACTION_SHOWN }));
      }),
      (w = [d]),
      (t[15] = d),
      (t[16] = C),
      (t[17] = w)),
    (0, Q.useEffect)(C, w));
  let T;
  t[18] === g
    ? (T = t[19])
    : ((T = (e) => {
        !g && e != null && !p.current && ((p.current = !0), e.focus());
      }),
      (t[18] = g),
      (t[19] = T));
  let E, D;
  t[20] === l
    ? ((E = t[21]), (D = t[22]))
    : ((E = () => l(!0)),
      (D = () => l(!1)),
      (t[20] = l),
      (t[21] = E),
      (t[22] = D));
  let O;
  t[23] !== v ||
  t[24] !== b ||
  t[25] !== g ||
  t[26] !== u ||
  t[27] !== c ||
  t[28] !== s ||
  t[29] !== i ||
  t[30] !== T ||
  t[31] !== E ||
  t[32] !== D
    ? ((O = (0, $.jsx)(qe, {
        acceptButtonRef: T,
        mobile: g,
        preferencesOpen: i,
        compact: v,
        copyRefresh: b,
        personalizationEnabled: s,
        onManage: c,
        onAccept: E,
        onReject: D,
        onIgnore: u,
      })),
      (t[23] = v),
      (t[24] = b),
      (t[25] = g),
      (t[26] = u),
      (t[27] = c),
      (t[28] = s),
      (t[29] = i),
      (t[30] = T),
      (t[31] = E),
      (t[32] = D),
      (t[33] = O))
    : (O = t[33]);
  let k = O;
  if (g) return k;
  if (!v) {
    let e;
    return (
      t[34] === k
        ? (e = t[35])
        : ((e = (0, $.jsx)(`div`, {
            className: `w-full shrink-0 p-4`,
            children: k,
          })),
          (t[34] = k),
          (t[35] = e)),
      e
    );
  }
  if (r === `inline`) {
    let e;
    return (
      t[36] === k
        ? (e = t[37])
        : ((e = (0, $.jsx)(`div`, {
            className: `flex w-full shrink-0 justify-center p-4`,
            children: (0, $.jsx)(`div`, {
              className: `w-full max-w-3xl`,
              children: k,
            }),
          })),
          (t[36] = k),
          (t[37] = e)),
      e
    );
  }
  let A;
  return (
    t[38] !== k || t[39] !== f
      ? ((A =
          f == null
            ? null
            : (0, xt.createPortal)(
                (0, $.jsx)(`div`, {
                  className: mt.stageCompact,
                  children: (0, $.jsx)(`div`, {
                    className: mt.stageCompactGutter,
                    children: (0, $.jsx)(`div`, {
                      className: mt.stageCompactBanner,
                      children: k,
                    }),
                  }),
                }),
                f,
              )),
        (t[38] = k),
        (t[39] = f),
        (t[40] = A))
      : (A = t[40]),
    A
  );
}
function yt() {}
var bt, Q, xt, $, St;
function Ct() {
  return (Ct = e(() => {
    ((bt = fe()),
      Ke(),
      W(),
      (Q = V()),
      (xt = S()),
      y(),
      De(),
      Te(),
      xe(),
      Y(),
      Fe(),
      B(),
      b(),
      m(),
      N(),
      f(),
      a(),
      u(),
      x(),
      Qe(),
      it(),
      ut(),
      ht(),
      ($ = U()),
      (St = A(o, () => ze(), { getServerSnapshot: () => !1 })));
  }))();
}
Ct();
export { gt as CookieConsentHost };
//# sourceMappingURL=host-84e8fc9b4662.js.map
