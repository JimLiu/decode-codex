const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./host-84e8fc9b4662.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./announcement-modal-source-bridge-295b1ff050c3.js",
      "./chatgpt-user-granular-consent-59f8f0d85999.js",
      "./host-2fbd8af1f95b.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  Din as r,
  FG as i,
  GJt as a,
  HMt as o,
  Hdn as s,
  JT as c,
  KJt as l,
  ME as ee,
  MKt as u,
  Nin as d,
  Oin as te,
  PE as ne,
  PG as f,
  Qun as p,
  Rdn as m,
  Rin as re,
  TE as h,
  VMt as ie,
  X5t as ae,
  Y5t as g,
  YT as _,
  ZRt as oe,
  cNt as se,
  cfn as ce,
  eln as v,
  f7t as y,
  iWt as le,
  m4 as b,
  m7t as ue,
  n7t as de,
  nzt as fe,
  qMt as pe,
  r8 as x,
  rWt as me,
  sNt as he,
  sfn as S,
  t7t as ge,
  udn as C,
  vtt as w,
  w7 as T,
  wE as E,
} from "./app-shared-122c56612a72.js";
import {
  FD as D,
  FT as O,
  GT as k,
  IT as _e,
  NA as ve,
  UT as ye,
  VT as be,
  WT as xe,
  YT as A,
  Yln as j,
  qln as Se,
} from "./app-initial-69cd8dbddec5.js";
import { Ip as Ce, Lp as M, qs as N } from "./app-primary-1a9a7a89414a.js";
import { n as we, t as P } from "./session-e9f705bab8a2.js";
import { n as F, t as Te } from "./page-layout-6151cc34cfc5.js";
import { a as Ee, n as De, r as I } from "./login-analytics-26eda34b7181.js";
import { n as L, t as R } from "./google-logo-3abe106e650a.js";
import { n as Oe, t as z } from "./auth-session-cookie-f5a68a4e1bfd.js";
import { n as B } from "./login-handoff-page-9e2a297a0bda.js";
function V(e) {
  return _() ? (0, H.jsx)(U, { ...e }) : null;
}
var H, U;
function W() {
  return (W = e(() => {
    (E(),
      c(),
      (H = v()),
      n(),
      (U = h(
        async () =>
          (
            await p(
              async () => {
                let { CookieConsentHost: e } = await import(
                  `./host-84e8fc9b4662.js`
                );
                return { CookieConsentHost: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
              import.meta.url,
            )
          ).CookieConsentHost,
      )));
  }))();
}
function ke(e, t, n) {
  let r =
      e.get(`ext-web-mobile-direct-phone-login`) === `true` &&
      e.get(`usernameKind`) === `phone_number`,
    i =
      e.get(`ext-web-mobile-login-continuation`) === `true` &&
      e.get(`mweb_fallback`) === `1` &&
      [
        `ext-web-mobile-login-continuation`,
        `mweb_fallback`,
        `auth_session_logging_id`,
        `ext-oai-did`,
      ].every((t) => e.getAll(t).length === 1);
  if (!r && !i) return;
  let a = G.safeParse({ authSessionLoggingId: t, deviceId: n }).data;
  if (
    a != null &&
    e.get(`auth_session_logging_id`) === a.authSessionLoggingId &&
    e.get(`ext-oai-did`) === a.deviceId
  )
    return {
      authSessionLoggingId: a.authSessionLoggingId,
      usernameKind:
        e.get(`usernameKind`) === `phone_number` ? `phone_number` : `email`,
    };
}
var G;
function K() {
  return (K = e(() => {
    (C(),
      (G = m({
        authSessionLoggingId: s().regex(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        ),
        deviceId: s().min(1),
      })));
  }))();
}
function Ae(e, t) {
  let n = e.getDynamicConfig(`489084288`).get(`options`, J),
    r = ie(e, `3233347819`).get(`should_hide_microsoft_sso`, !1);
  return J.flatMap((i) => {
    let a = e.getDynamicConfig(q[i]);
    return !n.includes(i) ||
      !a.get(`enabled`, !0) ||
      (i === `microsoft` &&
        r &&
        new URLSearchParams(t).get(`microsoft_sso`) !== `1`)
      ? []
      : [{ method: i, disabled: a.get(`tempDisabled`, !1) }];
  }).sort((e, t) => n.indexOf(e.method) - n.indexOf(t.method));
}
var q, J;
function Y() {
  return (Y = e(() => {
    (o(),
      (q = {
        google: `1341269548`,
        apple: `730493191`,
        microsoft: `111706139`,
        email: `734083401`,
        phone_number: `1165494509`,
      }),
      (J = [`google`, `apple`, `microsoft`, `email`, `phone_number`]));
  }))();
}
function X(e) {
  let n = (0, Pe.c)(44),
    {
      initialAuthSessionLoggingId: r,
      presentation: o,
      description: s,
      callbackPath: c,
      screenHint: l,
    } = e,
    u = ue(a),
    { authMethod: te, isLoading: ne } = i(),
    f = re(),
    p = de(),
    m = new URLSearchParams(p.search),
    h = pe(),
    g = Ae(h, p.search),
    _ = o !== `dialog` && ae(`/auth/login`, p.pathname) != null ? he() : void 0,
    oe =
      _ == null
        ? void 0
        : ke(m, _.authSessionLoggingId, _.statsigContext.deviceId),
    [se, ce] = (0, Z.useState)(oe?.usernameKind ?? `email`),
    [v, y] = (0, Z.useState)(!1),
    b = (0, Z.useRef)(null),
    [x, S] = (0, Z.useState)(m.has(`error`)),
    [C] = (0, Z.useState)(
      () => r ?? oe?.authSessionLoggingId ?? crypto.randomUUID(),
    ),
    w = (0, Z.useRef)(!1),
    T = g.filter(Me),
    E =
      T.find((e) => {
        let { method: t } = e;
        return t === se;
      }) ?? T[0],
    D = E?.method === `phone_number`,
    O = Ne(
      c == null ? m.get(`next`) : null,
      c ?? m.get(`callbackUrl`),
      c == null ? p.hash : ``,
    ),
    k = new URL(O),
    ve = /^\/refer\/[^/]+\/?$/.test(k.pathname),
    A = De(k),
    j =
      A != null &&
      !m.has(`sso`) &&
      ie(h, `3233347819`).get(`show_selected_plan_intent`, !1),
    Ce = ge(`/u/:username`),
    M = !ne && te == null && o !== `dialog` && ae(Ce, k.pathname) != null,
    N = (0, Z.useRef)(null),
    P;
  n[0] !== M || n[1] !== p.key || n[2] !== u
    ? ((P = () => {
        M &&
          document.visibilityState === `visible` &&
          N.current !== p.key &&
          ((N.current = p.key),
          t(u, me, {
            action: le.CODEX_PROFILE_SIGNED_OUT_ACTION_TYPE_LOGIN_PROMPT_SHOWN,
          }));
      }),
      (n[0] = M),
      (n[1] = p.key),
      (n[2] = u),
      (n[3] = P))
    : (P = n[3]);
  let F = (0, Z.useEffectEvent)(P),
    I;
  n[4] === F
    ? (I = n[5])
    : ((I = () => {
        F();
        let e = () => F();
        return (
          document.addEventListener(`visibilitychange`, e),
          () => document.removeEventListener(`visibilitychange`, e)
        );
      }),
      (n[4] = F),
      (n[5] = I));
  let L;
  (n[6] !== M || n[7] !== p.key
    ? ((L = [M, p.key]), (n[6] = M), (n[7] = p.key), (n[8] = L))
    : (L = n[8]),
    (0, Z.useEffect)(I, L));
  let R, z;
  (n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => {
        let e = (e) => {
            e.persisted && ((b.current = null), y(!1));
          },
          t = () => {
            b.current?.abort();
          };
        return (
          window.addEventListener(`pageshow`, e),
          window.addEventListener(`pagehide`, t),
          () => {
            (window.removeEventListener(`pageshow`, e),
              window.removeEventListener(`pagehide`, t),
              t());
          }
        );
      }),
      (z = []),
      (n[9] = R),
      (n[10] = z))
    : ((R = n[9]), (z = n[10])),
    (0, Z.useEffect)(R, z));
  let B;
  n[11] !== M || n[12] !== u
    ? ((B = () => {
        M &&
          t(u, me, {
            action: le.CODEX_PROFILE_SIGNED_OUT_ACTION_TYPE_LOGIN_CLICKED,
          });
      }),
      (n[11] = M),
      (n[12] = u),
      (n[13] = B))
    : (B = n[13]);
  let V = B,
    H = async (e) => {
      if (b.current != null) return;
      let n = new AbortController();
      ((b.current = n), y(!0), S(!1));
      let r;
      (e.method === `email` && (r = be.ACCESS_FLOW_FIELD_EMAIL),
        e.method === `phone_number` && (r = be.ACCESS_FLOW_FIELD_PHONE),
        t(u, xe, {
          authSessionLoggingId: C,
          actionType: Le[e.method],
          page: ye.ACCESS_FLOW_PAGE_TYPE_CHATGPT_WEB_LOGIN_PAGE,
          field: r,
        }));
      try {
        await u.get(fe).flush(1e3).catch(je);
        let t =
            `username` in e
              ? { login_hint: e.username }
              : { connection: Fe[e.method] },
          r = await we(
            O,
            {
              auth_session_logging_id: C,
              ...(l == null ? {} : { screen_hint: l }),
              ...t,
            },
            n.signal,
          );
        if (n.signal.aborted) return;
        if (r.ok) {
          (_e(M ? C : null), window.location.assign(r.url));
          return;
        }
      } catch {}
      n.signal.aborted || ((b.current = null), S(!0), y(!1));
    },
    U;
  if (ve) {
    let e;
    (n[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(d, {
          id: `browser.auth.login.referralTitle`,
          defaultMessage: `Accept this referral`,
          description: `Heading on the ChatGPT sign-in page when the user is accepting a referral link`,
        })),
        (n[14] = e))
      : (e = n[14]),
      (U = e));
  } else if (j && A === `go`) {
    let e;
    (n[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(d, {
          id: `browser.auth.login.selectedPlanTitle.go`,
          defaultMessage: `Sign in to continue with Go`,
          description: `Full heading on the ChatGPT browser sign-in page for a signed-out user who selected ChatGPT Go before signing in. Related headings name Plus and Pro.`,
        })),
        (n[15] = e))
      : (e = n[15]),
      (U = e));
  } else if (j && A === `plus`) {
    let e;
    (n[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(d, {
          id: `browser.auth.login.selectedPlanTitle.plus`,
          defaultMessage: `Sign in to continue with Plus`,
          description: `Full heading on the ChatGPT browser sign-in page for a signed-out user who selected ChatGPT Plus before signing in. Related headings name Go and Pro.`,
        })),
        (n[16] = e))
      : (e = n[16]),
      (U = e));
  } else if (j && (A === `pro` || A === `pro5x`)) {
    let e;
    (n[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(d, {
          id: `browser.auth.login.selectedPlanTitle.pro`,
          defaultMessage: `Sign in to continue with Pro`,
          description: `Full heading on the ChatGPT browser sign-in page for a signed-out user who selected ChatGPT Pro or the Pro 5x purchase option before signing in. The visible plan name is Pro. Related headings name Go and Plus.`,
        })),
        (n[17] = e))
      : (e = n[17]),
      (U = e));
  } else {
    let e;
    (n[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(d, {
          id: `browser.auth.login.title`,
          defaultMessage: `Log in or sign up`,
          description: `Heading on the ChatGPT browser login page where users choose a sign-in method or create an account`,
        })),
        (n[18] = e))
      : (e = n[18]),
      (U = e));
  }
  let W = Te,
    G = (e) => {
      e == null ||
        w.current ||
        (Oe(C), (w.current = !0), Ee(u, C, A ?? void 0));
    },
    K;
  n[19] === x
    ? (K = n[20])
    : ((K = x
        ? (0, Q.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-danger`,
            children: (0, Q.jsx)(d, {
              id: `browser.auth.login.failed`,
              defaultMessage: `We couldn’t sign you in. Please try again`,
              description: `Inline error on the ChatGPT browser login page after an authentication request fails; the user can retry with any available method`,
            }),
          })
        : null),
      (n[19] = x),
      (n[20] = K));
  let q = g.some((e) => {
      let { method: t } = e;
      return t !== E?.method;
    })
      ? (0, Q.jsx)(`div`, {
          className: `flex flex-col gap-3`,
          children: g.map((e) => {
            let { method: t, disabled: n } = e;
            return t === E?.method
              ? null
              : (0, Q.jsxs)(
                  ee,
                  {
                    type: `button`,
                    color: `outlineSurface`,
                    size: `auth`,
                    disabled: v || n,
                    onClick: () => {
                      t === `email` || t === `phone_number`
                        ? ce(t)
                        : (V(), H({ method: t }));
                    },
                    children: [Ie[t], (0, Q.jsx)(d, { ...Re[t] })],
                  },
                  t,
                );
          }),
        })
      : null,
    J;
  n[21] !== g || n[22] !== E
    ? ((J =
        E != null && g.length > 1
          ? (0, Q.jsxs)(`div`, {
              className: `flex items-center gap-6 py-1 text-xs text-secondary`,
              children: [
                (0, Q.jsx)(`div`, { className: `h-px flex-1 bg-border` }),
                (0, Q.jsx)(d, {
                  id: `browser.auth.login.or`,
                  defaultMessage: `OR`,
                  description: `Short separator between provider sign-in buttons and the email or phone input on the browser login page; use uppercase where applicable`,
                }),
                (0, Q.jsx)(`div`, { className: `h-px flex-1 bg-border` }),
              ],
            })
          : null),
      (n[21] = g),
      (n[22] = E),
      (n[23] = J))
    : (J = n[23]);
  let Y;
  n[24] !== f ||
  n[25] !== D ||
  n[26] !== v ||
  n[27] !== V ||
  n[28] !== H ||
  n[29] !== E
    ? ((Y =
        E == null
          ? null
          : (0, Q.jsxs)(`form`, {
              className: `flex w-full flex-col gap-5`,
              onSubmit: (e) => {
                e.preventDefault();
                let t = new FormData(e.currentTarget).get(`username`);
                typeof t == `string` &&
                  H({
                    method: D ? `phone_number` : `email`,
                    username: D ? t.replace(/[\s()-]/g, ``) : t.trim(),
                  });
              },
              children: [
                (0, Q.jsxs)(`label`, {
                  children: [
                    (0, Q.jsx)(`span`, {
                      className: `sr-only`,
                      children: D
                        ? (0, Q.jsx)(d, {
                            id: `browser.auth.login.phoneLabel`,
                            defaultMessage: `Phone number`,
                            description: `Label for the phone number input on the ChatGPT browser login page`,
                          })
                        : (0, Q.jsx)(d, {
                            id: `browser.auth.login.emailLabel`,
                            defaultMessage: `Email address`,
                            description: `Label for the email input on the ChatGPT browser login page`,
                          }),
                    }),
                    (0, Q.jsx)(
                      Se,
                      {
                        variant: `auth`,
                        name: `username`,
                        type: D ? `tel` : `email`,
                        autoComplete: D ? `tel` : `email`,
                        required: !0,
                        disabled: v || E.disabled,
                        placeholder: D
                          ? f.formatMessage({
                              id: `browser.auth.login.phonePlaceholder`,
                              defaultMessage: `+1 555 123 4567`,
                              description: `Example international phone number, including country code, for the phone input on the ChatGPT browser login page`,
                            })
                          : f.formatMessage({
                              id: `browser.auth.login.emailPlaceholder`,
                              defaultMessage: `Email address`,
                              description: `Placeholder in the email address input on the browser login page`,
                            }),
                      },
                      E.method,
                    ),
                  ],
                }),
                (0, Q.jsx)(ee, {
                  type: `submit`,
                  color: `primary`,
                  size: `auth`,
                  disabled: v || E.disabled,
                  onClick: V,
                  children: v
                    ? (0, Q.jsx)(d, {
                        id: `browser.auth.login.pending`,
                        defaultMessage: `Connecting…`,
                        description: `Label while the ChatGPT browser login page waits for the selected authentication provider`,
                      })
                    : (0, Q.jsx)(d, {
                        id: `browser.auth.login.continue`,
                        defaultMessage: `Continue`,
                        description: `Submit button beneath the email or phone input on the ChatGPT browser login page`,
                      }),
                }),
              ],
            })),
      (n[24] = f),
      (n[25] = D),
      (n[26] = v),
      (n[27] = V),
      (n[28] = H),
      (n[29] = E),
      (n[30] = Y))
    : (Y = n[30]);
  let X;
  n[31] !== v ||
  n[32] !== K ||
  n[33] !== q ||
  n[34] !== J ||
  n[35] !== Y ||
  n[36] !== G
    ? ((X = (0, Q.jsxs)(`div`, {
        ref: G,
        className: `flex w-full flex-col gap-5`,
        "aria-busy": v,
        children: [K, q, J, Y],
      })),
      (n[31] = v),
      (n[32] = K),
      (n[33] = q),
      (n[34] = J),
      (n[35] = Y),
      (n[36] = G),
      (n[37] = X))
    : (X = n[37]);
  let $;
  return (
    n[38] !== W || n[39] !== s || n[40] !== o || n[41] !== X || n[42] !== U
      ? (($ = (0, Q.jsx)(W, {
          presentation: o,
          description: s,
          title: U,
          children: X,
        })),
        (n[38] = W),
        (n[39] = s),
        (n[40] = o),
        (n[41] = X),
        (n[42] = U),
        (n[43] = $))
      : ($ = n[43]),
    $
  );
}
function je() {}
function Me(e) {
  let { method: t } = e;
  return t === `email` || t === `phone_number`;
}
function Ne(e, t, n) {
  let r = D(e, t);
  return n && !r.includes(`#`) ? `${r}${n}` : r;
}
var Pe, Z, Q, Fe, Ie, Le, Re;
function $() {
  return ($ = e(() => {
    ((Pe = S()),
      A(),
      u(),
      y(),
      (Z = ce()),
      te(),
      g(),
      ve(),
      f(),
      se(),
      W(),
      ne(),
      w(),
      j(),
      L(),
      M(),
      N(),
      oe(),
      l(),
      o(),
      c(),
      z(),
      K(),
      I(),
      B(),
      Y(),
      F(),
      O(),
      P(),
      (Q = v()),
      (Fe = {
        google: `google-oauth2`,
        microsoft: `windowslive`,
        apple: `apple`,
      }),
      (Ie = {
        google: (0, Q.jsx)(R, {
          "aria-hidden": `true`,
          className: `size-5 shrink-0`,
        }),
        apple: (0, Q.jsx)(b, {}),
        microsoft: (0, Q.jsx)(Ce, {
          "aria-hidden": `true`,
          className: `size-5 shrink-0`,
        }),
        phone_number: (0, Q.jsx)(T, {}),
        email: (0, Q.jsx)(x, {}),
      }),
      (Le = {
        google: k.ACCESS_FLOW_USER_ACTION_TYPE_CONTINUE_WITH_GOOGLE,
        apple: k.ACCESS_FLOW_USER_ACTION_TYPE_CONTINUE_WITH_APPLE,
        microsoft: k.ACCESS_FLOW_USER_ACTION_TYPE_CONTINUE_WITH_MICROSOFT,
        email: k.ACCESS_FLOW_USER_ACTION_TYPE_CONTINUE,
        phone_number: k.ACCESS_FLOW_USER_ACTION_TYPE_CONTINUE,
      }),
      (Re = r({
        google: {
          id: `browser.auth.login.google`,
          defaultMessage: `Continue with Google`,
          description: `Button on the ChatGPT browser login page that starts Google sign-in`,
        },
        apple: {
          id: `browser.auth.login.apple`,
          defaultMessage: `Continue with Apple`,
          description: `Button on the ChatGPT browser login page that starts Apple sign-in`,
        },
        microsoft: {
          id: `browser.auth.login.microsoft`,
          defaultMessage: `Continue with Microsoft`,
          description: `Button on the ChatGPT browser login page that starts Microsoft sign-in`,
        },
        email: {
          id: `browser.auth.login.continueWithEmail`,
          defaultMessage: `Continue with email`,
          description: `Button switching the browser login form from phone number entry to email address entry`,
        },
        phone_number: {
          id: `browser.auth.login.continueWithPhone`,
          defaultMessage: `Continue with phone`,
          description: `Button switching the browser login form from email address entry to phone number entry`,
        },
      })));
  }))();
}
export { W as i, $ as n, V as r, X as t };
//# sourceMappingURL=login-page-c671339faac6.js.map
