import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Din as n,
  FG as r,
  Gvt as i,
  H2 as a,
  HMt as o,
  LE as s,
  M5 as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  PG as p,
  R5t as m,
  RE as h,
  Rin as g,
  U2 as _,
  WMt as v,
  Y5t as y,
  Y8 as b,
  cfn as x,
  dYt as S,
  eln as C,
  get as w,
  i7t as T,
  m4 as E,
  mu as D,
  n7t as O,
  pu as k,
  sfn as A,
  t7t as ee,
  uYt as j,
  vtt as M,
} from "./app-shared-122c56612a72.js";
import { r as N } from "./datadog-rum.browser-cfc6ec0948ab.js";
import {
  $qt as P,
  B0t as F,
  Qqt as I,
  V0t as L,
  Yln as R,
  qln as te,
} from "./app-initial-69cd8dbddec5.js";
import { Ip as z, Lp as B } from "./app-primary-1a9a7a89414a.js";
import { n as V, t as H } from "./google-logo-3abe106e650a.js";
import { n as U, t as W } from "./messages-e40b97c4f8f8.js";
var G;
function K() {
  return (K = e(() => {
    G =
      `` +
      new URL(`cfc-plan-background-23b83c67733c.png`, import.meta.url).href;
  }))();
}
function q(e) {
  let t = (0, J.c)(40),
    {
      isLoggedIn: n,
      email: r,
      currentAccountCta: i,
      currentAccountHeading: o,
    } = e,
    d = g(),
    f = O(),
    p = T(),
    h = ee(`/cfc-verification${f.search}`),
    [_, v] = (0, Y.useState)(!1),
    [y, x] = (0, Y.useState)(``),
    [S, C] = (0, Y.useState)(),
    E;
  t[0] !== h || t[1] !== y || t[2] !== d || t[3] !== p
    ? ((E = function (e) {
        let t = new URLSearchParams({
          callback_path: h,
          screen_hint: e == null ? `login_or_signup` : `login`,
        });
        if (e != null) t.set(`connection`, e);
        else {
          let e;
          if (
            (y.trim() === ``
              ? (e = d.formatMessage({
                  id: `medicalProfessionalPurchaseInterstitialPage.errors.emailRequired`,
                  defaultMessage: `Email is required`,
                  description: `Error beneath the clinician plan sign-in email field when submitted empty`,
                }))
              : ie.test(y) ||
                (e = d.formatMessage({
                  id: `medicalProfessionalPurchaseInterstitialPage.errors.emailInvalid`,
                  defaultMessage: `Email is invalid.`,
                  description: `Error beneath the clinician plan sign-in email field when the address is invalid`,
                })),
            C(e),
            e != null)
          )
            return;
          t.set(`login_hint`, y);
        }
        p(`/auth/login_with?${t}`);
      }),
      (t[0] = h),
      (t[1] = y),
      (t[2] = d),
      (t[3] = p),
      (t[4] = E))
    : (E = t[4]);
  let D = E,
    A;
  t[5] === d
    ? (A = t[6])
    : ((A = d.formatMessage({
        id: `createAccount.businessHomeButtonAriaLabel`,
        defaultMessage: `Click here to go to the home page`,
        description: `Accessible name for the home link on the clinician plan page`,
      })),
      (t[5] = d),
      (t[6] = A));
  let j;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, X.jsx)(a, { "aria-hidden": `true`, className: `size-8` })),
      (t[7] = j))
    : (j = t[7]);
  let M;
  t[8] === A
    ? (M = t[9])
    : ((M = (0, X.jsx)(m, {
        className: `mb-6 cursor-interaction md:fixed md:start-4 md:top-4`,
        to: `/`,
        "aria-label": A,
        children: j,
      })),
      (t[8] = A),
      (t[9] = M));
  let N;
  t[10] !== o || t[11] !== n || t[12] !== _
    ? ((N =
        n && !_ && o
          ? o
          : (0, X.jsx)(u, {
              id: `medicalProfessionalPurchaseInterstitialPage.title`,
              defaultMessage: `Sign in to get verified for a secure ChatGPT workspace for Clinicians`,
              description: `Heading on the clinician plan page inviting clinicians to sign in and verify their eligibility`,
            })),
      (t[10] = o),
      (t[11] = n),
      (t[12] = _),
      (t[13] = N))
    : (N = t[13]);
  let P;
  t[14] === N
    ? (P = t[15])
    : ((P = (0, X.jsx)(`h1`, {
        className: `mb-5 text-center text-2xl font-normal md:text-3xl`,
        children: N,
      })),
      (t[14] = N),
      (t[15] = P));
  let F;
  t[16] !== h ||
  t[17] !== i ||
  t[18] !== r ||
  t[19] !== S ||
  t[20] !== y ||
  t[21] !== d ||
  t[22] !== n ||
  t[23] !== _ ||
  t[24] !== D
    ? ((F =
        n && !_
          ? (0, X.jsxs)(`div`, {
              className: `flex w-full flex-col items-center gap-3 text-center`,
              children: [
                (0, X.jsx)(`p`, {
                  className: `text-base text-secondary`,
                  children:
                    r == null
                      ? (0, X.jsx)(u, {
                          id: `cfcPlan.loggedInWithoutEmail`,
                          defaultMessage: `You are currently logged in as your current account`,
                          description: `Account summary on the clinician plan page when the signed-in account has no email available`,
                        })
                      : (0, X.jsx)(u, {
                          id: `medicalProfessionalPurchaseInterstitialPage.loggedInAs`,
                          defaultMessage: `You are currently logged in as {email}`,
                          description: `Account summary on the clinician plan page; email is the current signed-in account's email address`,
                          values: { email: r },
                        }),
                }),
                i ??
                  (0, X.jsx)(l, {
                    className: `w-full`,
                    type: `button`,
                    size: `beaconAction`,
                    radius: `full`,
                    onClick: () => window.location.assign(h),
                    children: (0, X.jsx)(u, {
                      id: `medicalProfessionalPurchaseInterstitialPage.getVerifiedButton`,
                      defaultMessage: `Get verified`,
                      description: `Continue to clinician verification using the signed-in account`,
                    }),
                  }),
                (0, X.jsx)(`button`, {
                  className: `cursor-interaction font-medium text-secondary no-underline select-none hover:underline`,
                  type: `button`,
                  onClick: () => v(!0),
                  children: (0, X.jsx)(u, {
                    id: `medicalProfessionalPurchaseInterstitialPage.loginAsDifferentAccount`,
                    defaultMessage: `Log in as a different account`,
                    description: `Show sign-in options to choose a different account on the clinician plan page`,
                  }),
                }),
              ],
            })
          : (0, X.jsxs)(X.Fragment, {
              children: [
                (0, X.jsxs)(`form`, {
                  className: `flex w-full flex-col gap-3`,
                  noValidate: !0,
                  onSubmit: (e) => {
                    (e.preventDefault(), D());
                  },
                  children: [
                    (0, X.jsx)(te, {
                      variant: `rounded`,
                      name: `email`,
                      type: `email`,
                      autoComplete: `email`,
                      value: y,
                      onChange: (e) => x(e.target.value),
                      "aria-label": d.formatMessage(Z.email),
                      placeholder: d.formatMessage(Z.email),
                      "aria-invalid": S != null,
                      "aria-describedby":
                        S == null ? void 0 : `cfc-plan-email-error`,
                    }),
                    S == null
                      ? null
                      : (0, X.jsx)(`p`, {
                          id: `cfc-plan-email-error`,
                          className: `text-sm text-danger`,
                          role: `alert`,
                          children: S,
                        }),
                    (0, X.jsx)(l, {
                      type: `submit`,
                      size: `beaconAction`,
                      radius: `full`,
                      children: (0, X.jsx)(u, {
                        id: `medicalProfessionalPurchaseInterstitialPage.continueButton`,
                        defaultMessage: `Continue`,
                        description: `Continue from the clinician plan email form to authentication`,
                      }),
                    }),
                  ],
                }),
                (0, X.jsx)(`p`, {
                  className: `py-1.5 text-center`,
                  children: (0, X.jsx)(u, {
                    id: `medicalProfessionalPurchaseInterstitialPage.alreadyHaveAccount`,
                    defaultMessage: `<content>Already have an account?</content> <login>Log in</login>`,
                    description: `Prompt beneath the clinician plan email form; login is a link to sign in to an existing account`,
                    values: {
                      content: re,
                      login: (e) =>
                        (0, X.jsx)(m, {
                          className: `font-medium no-underline hover:underline`,
                          to: `/auth/login_with?${new URLSearchParams({ callback_path: h, screen_hint: `login_or_signup` })}`,
                          children: e,
                        }),
                    },
                  }),
                }),
                (0, X.jsx)(`div`, {
                  className: `relative my-6 w-full border-b border-default`,
                  children: (0, X.jsx)(`span`, {
                    className: `absolute start-1/2 -top-2 -translate-x-1/2 bg-surface px-2 text-xs font-medium text-secondary`,
                    children: (0, X.jsx)(u, {
                      id: `medicalProfessionalPurchaseInterstitialPage.or`,
                      defaultMessage: `OR`,
                      description: `Separator between email and social sign-in on the clinician plan page`,
                    }),
                  }),
                }),
                ae.map((e) => {
                  let { name: t, action: n, connection: r, icon: i } = e;
                  return (0, X.jsxs)(
                    l,
                    {
                      className: `w-full`,
                      type: `button`,
                      color: `outlineSurface`,
                      size: `beaconAction`,
                      radius: `full`,
                      onClick: () => {
                        D(r);
                      },
                      children: [i, (0, X.jsx)(u, { ...Z[t] })],
                    },
                    t,
                  );
                }),
              ],
            })),
      (t[16] = h),
      (t[17] = i),
      (t[18] = r),
      (t[19] = S),
      (t[20] = y),
      (t[21] = d),
      (t[22] = n),
      (t[23] = _),
      (t[24] = D),
      (t[25] = F))
    : (F = t[25]);
  let I;
  t[26] !== M || t[27] !== P || t[28] !== F
    ? ((I = (0, X.jsxs)(`main`, {
        className: `flex w-full max-w-90 grow flex-col items-center justify-center gap-3`,
        children: [M, P, F],
      })),
      (t[26] = M),
      (t[27] = P),
      (t[28] = F),
      (t[29] = I))
    : (I = t[29]);
  let L, R;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, X.jsx)(`a`, {
        href: `https://openai.com/policies/terms-of-use`,
        target: `_blank`,
        rel: `noreferrer`,
        children: (0, X.jsx)(u, {
          id: `medicalProfessionalPurchaseInterstitialPage.termsOfUse`,
          defaultMessage: `Terms of Use`,
          description: `Footer link to the terms of use on the clinician plan page`,
        }),
      })),
      (L = (0, X.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `mx-2 h-4 border-s border-default`,
      })),
      (t[30] = L),
      (t[31] = R))
    : ((L = t[30]), (R = t[31]));
  let z;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, X.jsxs)(`footer`, {
        className: `flex h-8 shrink-0 items-center gap-2 text-sm font-medium text-secondary`,
        children: [
          R,
          L,
          (0, X.jsx)(`a`, {
            href: `https://openai.com/policies/privacy-policy`,
            target: `_blank`,
            rel: `noreferrer`,
            children: (0, X.jsx)(u, {
              id: `medicalProfessionalPurchaseInterstitialPage.privacyPolicy`,
              defaultMessage: `Privacy Policy`,
              description: `Footer link to the privacy policy on the clinician plan page`,
            }),
          }),
        ],
      })),
      (t[32] = z))
    : (z = t[32]);
  let B;
  t[33] === I
    ? (B = t[34])
    : ((B = (0, X.jsxs)(`div`, {
        className: `flex min-w-80 flex-1 flex-col items-center px-4 py-9`,
        children: [I, z],
      })),
      (t[33] = I),
      (t[34] = B));
  let V;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, X.jsx)(`img`, {
        alt: ``,
        src: G,
        className: `absolute inset-0 h-full w-full object-cover`,
      })),
      (t[35] = V))
    : (V = t[35]);
  let H;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, X.jsx)(`h2`, {
        className: `mb-2 text-3xl font-medium`,
        children: (0, X.jsx)(u, {
          id: `medicalProfessionalPurchaseInterstitialPage.valueTitle`,
          defaultMessage: `ChatGPT for Clinicians`,
          description: `Product name above the clinician plan benefits`,
        }),
      })),
      (t[36] = H))
    : (H = t[36]);
  let U;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, X.jsxs)(`aside`, {
        className: `relative hidden min-h-140 flex-1 items-center justify-center overflow-hidden p-4 md:flex`,
        children: [
          V,
          (0, X.jsxs)(`div`, {
            className: `relative z-10 mt-16 flex w-full max-w-117 flex-col items-start rounded-[40px] border border-default bg-surface px-10 py-8 shadow-xl`,
            children: [
              (0, X.jsxs)(`div`, {
                className: `mb-2 flex flex-col`,
                children: [
                  H,
                  (0, X.jsx)(`p`, {
                    className: `mb-2 text-xl font-medium`,
                    children: (0, X.jsx)(u, {
                      id: `medicalProfessionalPurchaseInterstitialPage.valueTitle2`,
                      defaultMessage: `Free for verified clinicians`,
                      description: `Pricing statement above the clinician plan benefits`,
                    }),
                  }),
                ],
              }),
              [
                { icon: (0, X.jsx)(w, {}), message: Z.evidence },
                {
                  icon: (0, X.jsx)(s, { asset: k, className: `shrink-0` }),
                  message: Z.documentation,
                },
                { icon: (0, X.jsx)(b, {}), message: Z.cme },
                { icon: (0, X.jsx)(c, {}), message: Z.privacy },
              ].map(ne),
            ],
          }),
        ],
      })),
      (t[37] = U))
    : (U = t[37]);
  let W;
  return (
    t[38] === B
      ? (W = t[39])
      : ((W = (0, X.jsxs)(`div`, {
          className: `flex h-full w-full gap-8 overflow-y-auto bg-surface text-default`,
          children: [B, U],
        })),
        (t[38] = B),
        (t[39] = W)),
    W
  );
}
function ne(e) {
  let { icon: t, message: n } = e;
  return (0, X.jsxs)(
    `div`,
    {
      className: `flex items-start gap-3 py-2`,
      children: [
        t,
        (0, X.jsx)(`span`, {
          className: `text-sm tracking-[-0.18px]`,
          children: (0, X.jsx)(u, { ...n }),
        }),
      ],
    },
    n.id,
  );
}
function re(e) {
  return (0, X.jsx)(`span`, { className: `text-secondary`, children: e });
}
var J, Y, X, ie, ae, Z;
function oe() {
  return (oe = e(() => {
    ((J = A()),
      D(),
      (Y = x()),
      d(),
      y(),
      K(),
      N(),
      f(),
      h(),
      M(),
      R(),
      V(),
      B(),
      _(),
      (X = C()),
      (ie =
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/),
      (ae = [
        {
          name: `google`,
          action: `login-form.continue_with_google`,
          connection: `google-oauth2`,
          icon: (0, X.jsx)(H, {
            "aria-hidden": `true`,
            className: `size-5 shrink-0`,
          }),
        },
        {
          name: `microsoft`,
          action: `login-form.continue_with_microsoft`,
          connection: `windowslive`,
          icon: (0, X.jsx)(z, {
            "aria-hidden": `true`,
            className: `size-5 shrink-0`,
          }),
        },
        {
          name: `apple`,
          action: `login-form.continue_with_apple`,
          connection: `apple`,
          icon: (0, X.jsx)(E, {}),
        },
      ]),
      (Z = n({
        email: {
          id: `medicalProfessionalPurchaseInterstitialPage.emailInputPlaceholder`,
          defaultMessage: `Email address`,
          description: `Label and placeholder for the clinician plan sign-in email field`,
        },
        google: {
          id: `login.google`,
          defaultMessage: `Continue with Google`,
          description: `Button for using a Google account to log in or sign up`,
        },
        microsoft: {
          id: `login.microsoft`,
          defaultMessage: `Continue with Microsoft`,
          description: `Button for using a Microsoft account to log in or sign up`,
        },
        apple: {
          id: `socialLogin.apple`,
          defaultMessage: `Continue with Apple`,
          description: `Button for using an Apple account to log in or sign up`,
        },
        evidence: {
          id: `medicalProfessionalPurchaseInterstitialPage.benefits.trustedMedicalEvidence`,
          defaultMessage: `Bring trusted medical evidence into the moment of care`,
          description: `Clinician plan benefit about using trusted medical evidence during patient care`,
        },
        documentation: {
          id: `medicalProfessionalPurchaseInterstitialPage.benefits.documentationBurden`,
          defaultMessage: `Reduce documentation burden`,
          description: `Clinician plan benefit about reducing documentation workload`,
        },
        cme: {
          id: `medicalProfessionalPurchaseInterstitialPage.benefits.cmeCredits`,
          defaultMessage: `Earn CME credits`,
          description: `Clinician plan benefit about earning Continuing Medical Education credits`,
        },
        privacy: {
          id: `medicalProfessionalPurchaseInterstitialPage.benefits.modelTrainingPrivacy`,
          defaultMessage: `Your content is not used to train our models`,
          description: `Clinician plan benefit reassuring users that their content is excluded from model training`,
        },
      })));
  }))();
}
function se() {
  let e = (0, Q.c)(4),
    { authMethod: t, email: n, isLoading: i } = r();
  if (i) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(I, {})), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let a;
  return (
    e[1] !== t || e[2] !== n
      ? ((a =
          t === `chatgpt`
            ? (0, $.jsx)(ce, {})
            : (0, $.jsx)(q, { isLoggedIn: !1, email: n })),
        (e[1] = t),
        (e[2] = n),
        (e[3] = a))
      : (a = e[3]),
    a
  );
}
function ce() {
  let e = (0, Q.c)(23),
    { accountId: t, userId: n, email: i } = r(),
    a = T(),
    o = v(`2369709783`),
    s;
  e[0] !== t || e[1] !== n
    ? ((s = {
        queryKey: [`cfc-plan-enrollment`, t, n],
        queryFn: de,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (e[0] = t),
      (e[1] = n),
      (e[2] = s))
    : (s = e[2]);
  let { data: c, isError: d } = S(s),
    f = d ? null : c?.metadata,
    p =
      f?.eligibility_source === `allowlist` ||
      f?.verification_status === `verified`,
    { data: m } = L(),
    h;
  e[3] === m?.accounts
    ? (h = e[4])
    : ((h = m?.accounts?.some(ue)), (e[3] = m?.accounts), (e[4] = h));
  let g = h,
    _;
  e[5] !== t || e[6] !== n
    ? ((_ = [`cfc-verification-accounts`, t, n]),
      (e[5] = t),
      (e[6] = n),
      (e[7] = _))
    : (_ = e[7]);
  let y = p && !o && !!g,
    b;
  e[8] !== _ || e[9] !== y
    ? ((b = {
        queryKey: _,
        queryFn: le,
        enabled: y,
        staleTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (e[8] = _),
      (e[9] = y),
      (e[10] = b))
    : (b = e[10]);
  let { data: x, isError: C } = S(b),
    w;
  e[11] !== x?.accounts || e[12] !== m?.accounts
    ? ((w = m?.accounts?.some(
        (e) =>
          e.plan_type === `quorum` &&
          e.can_access_with_session !== !1 &&
          !e.is_deactivated &&
          x?.accounts[e.id]?.account?.quorum_deferred_persona_verification,
      )),
      (e[11] = x?.accounts),
      (e[12] = m?.accounts),
      (e[13] = w))
    : (w = e[13]);
  let E = p && g && !o && x != null && !C && !w,
    D;
  e[14] === E
    ? (D = e[15])
    : ((D = E ? (0, $.jsx)(u, { ...U.existingWorkspaceDescription }) : void 0),
      (e[14] = E),
      (e[15] = D));
  let O;
  e[16] !== E || e[17] !== a
    ? ((O = E
        ? (0, $.jsx)(l, {
            className: `w-full`,
            type: `button`,
            size: `beaconAction`,
            radius: `full`,
            onClick: () => void a(`/`),
            children: (0, $.jsx)(u, { ...U.existingWorkspaceCta }),
          })
        : void 0),
      (e[16] = E),
      (e[17] = a),
      (e[18] = O))
    : (O = e[18]);
  let k;
  return (
    e[19] !== i || e[20] !== D || e[21] !== O
      ? ((k = (0, $.jsx)(q, {
          isLoggedIn: !0,
          email: i,
          currentAccountHeading: D,
          currentAccountCta: O,
        })),
        (e[19] = i),
        (e[20] = D),
        (e[21] = O),
        (e[22] = k))
      : (k = e[22]),
    k
  );
}
function le(e) {
  let { signal: n } = e;
  return t.safeGet(`/accounts/check/{version}`, {
    parameters: { path: { version: `v4-2023-04-27` } },
    signal: n,
  });
}
function ue(e) {
  return e.plan_type === `quorum`;
}
function de(e) {
  let { signal: n } = e;
  return t.safePost(`/quorum/refresh_enrollment_status`, { signal: n });
}
var Q, $;
function fe() {
  return (fe = e(() => {
    ((Q = A()),
      j(),
      d(),
      y(),
      p(),
      i(),
      F(),
      f(),
      P(),
      o(),
      oe(),
      W(),
      ($ = C()));
  }))();
}
fe();
export { se as CfcPlanPage };
//# sourceMappingURL=cfc-plan-page-748a106661b1.js.map
