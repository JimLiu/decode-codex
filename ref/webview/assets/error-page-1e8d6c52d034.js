import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Ten as s,
  VAt as c,
  Y5t as l,
  ZRt as u,
  _dn as d,
  cfn as f,
  eln as p,
  f7t as m,
  i7t as h,
  m7t as g,
  n7t as _,
  nzt as v,
  sfn as y,
  udn as b,
  wen as x,
} from "./app-shared-122c56612a72.js";
import {
  HT as S,
  UT as C,
  Uln as w,
  Vln as T,
  YT as E,
  eyn as D,
  tyn as O,
} from "./app-initial-69cd8dbddec5.js";
import { n as k, t as A } from "./page-layout-6151cc34cfc5.js";
var j;
function M() {
  return (M = e(() => {
    j = { $type: `protobuf_analytics_events.v1.ChatgptAuthErrorShown` };
  }))();
}
function N() {
  let e = (0, B.c)(22),
    n = g(t),
    a = _(),
    o = h(),
    c = (0, H.useRef)(null),
    l,
    u,
    d;
  if (e[0] !== a.search) {
    let t = new URLSearchParams(a.search);
    ((u = W.safeParse(t.get(`error`)).data),
      (l = u ?? `default`),
      (d = G.safeParse(t.get(`providerId`))),
      (e[0] = a.search),
      (e[1] = l),
      (e[2] = u),
      (e[3] = d));
  } else ((l = e[1]), (u = e[2]), (d = e[3]));
  let f = d.data,
    p = l === `violence_auth_freeze`,
    m = !p,
    y;
  e[4] === p
    ? (y = e[5])
    : ((y = p
        ? (0, U.jsx)(i, {
            id: `browser.auth.error.safetyTitle`,
            defaultMessage: `For safety reasons, we’ve paused your account`,
            description: `Heading for an account temporarily paused because of conversations involving risk of violence or harm to others`,
          })
        : (0, U.jsx)(i, {
            id: `browser.auth.error.title`,
            defaultMessage: `Oops!`,
            description: `Heading on the ChatGPT authentication error recovery page`,
          })),
      (e[4] = p),
      (e[5] = y));
  let b;
  e[6] !== a.key || e[7] !== f || e[8] !== u || e[9] !== n
    ? ((b = (e) => {
        if (e == null || c.current === a.key) return;
        c.current = a.key;
        let t = `missing`;
        try {
          let e = (0, V.getCookie)(`oai-asli`);
          typeof e == `string` && s(e) && (t = e);
        } catch {}
        let r = n.get(v);
        (r.logProductEvent(S, {
          authSessionLoggingId: t,
          page: C.ACCESS_FLOW_PAGE_TYPE_ERROR,
        }),
          r.logProductEvent(j, {
            errorCode: u ?? `unknown`,
            provider: f ?? `unknown`,
          }));
      }),
      (e[6] = a.key),
      (e[7] = f),
      (e[8] = u),
      (e[9] = n),
      (e[10] = b))
    : (b = e[10]);
  let x;
  e[11] !== l || e[12] !== o || e[13] !== p
    ? ((x = p
        ? (0, U.jsx)(L, {})
        : (0, U.jsxs)(U.Fragment, {
            children: [
              (0, U.jsx)(`p`, {
                className: `text-center text-sm text-secondary select-text`,
                role: `alert`,
                children: (0, U.jsx)(P, { errorCode: l }),
              }),
              (0, U.jsx)(r, {
                type: `button`,
                color: `primary`,
                size: `auth`,
                onClick: () => {
                  o(`/auth/login`, { replace: !0 });
                },
                children: (0, U.jsx)(i, {
                  id: `browser.auth.error.goBack`,
                  defaultMessage: `Go back`,
                  description: `Button returning from an authentication error to the ChatGPT login page so the user can choose how to continue`,
                }),
              }),
            ],
          })),
      (e[11] = l),
      (e[12] = o),
      (e[13] = p),
      (e[14] = x))
    : (x = e[14]);
  let w;
  e[15] !== b || e[16] !== x
    ? ((w = (0, U.jsx)(`div`, {
        ref: b,
        className: `flex w-full flex-col gap-5`,
        children: x,
      })),
      (e[15] = b),
      (e[16] = x),
      (e[17] = w))
    : (w = e[17]);
  let T;
  return (
    e[18] !== m || e[19] !== y || e[20] !== w
      ? ((T = (0, U.jsx)(A, { showFooter: m, title: y, children: w })),
        (e[18] = m),
        (e[19] = y),
        (e[20] = w),
        (e[21] = T))
      : (T = e[21]),
    T
  );
}
function P(e) {
  let t = (0, B.c)(8),
    { errorCode: n } = e;
  switch (n) {
    case `RequestTimeout`:
    case `AuthRateLimit`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, U.jsx)(i, {
              id: `browser.auth.error.busy`,
              defaultMessage: `Our systems are a bit busy at the moment. Please take a break and try again soon.`,
              description: `Authentication error when a request times out or is rate limited; ask the user to wait before retrying`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `LogoutFailed`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, U.jsx)(i, {
              id: `browser.auth.error.logoutFailed`,
              defaultMessage: `We couldn’t log you out. Please go back and try again.`,
              description: `Logout failed and must not be presented as a successful sign-out or as a login failure`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `identity_provider_mismatch`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, U.jsx)(i, {
              id: `browser.auth.error.providerMismatch`,
              defaultMessage: `You tried signing in with a different authentication method than the one you used during signup. Please go back and try again using your original authentication method.`,
              description: `Authentication error when the selected sign-in provider differs from the method originally used to create the account`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `account_deactivated`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, U.jsx)(i, {
              id: `browser.auth.error.accountDeactivated`,
              defaultMessage: `Your account has been deleted or deactivated. If you believe this was an error, contact us through our <helpLink>Help Center</helpLink>.`,
              description: `Authentication error for a deleted or deactivated account; helpLink opens OpenAI support`,
              values: { helpLink: I },
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `unsupported_country`:
    case `unsupported_region`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, U.jsx)(i, {
              id: `browser.auth.error.unsupportedRegion`,
              defaultMessage: `Our services are not available in your country or region`,
              description: `Authentication error when OpenAI services do not support the user's country or region`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `unknown_country`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, U.jsx)(i, {
              id: `browser.auth.error.unknownCountry`,
              defaultMessage: `We couldn’t determine your country. Please try again from a different network, or contact us through our <helpLink>Help Center</helpLink>.`,
              description: `Authentication error when the user's country cannot be determined; helpLink opens OpenAI support`,
              values: { helpLink: F },
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    case `sso_required`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, U.jsx)(i, {
              id: `browser.auth.error.ssoRequired`,
              defaultMessage: `Your organization requires you to sign in using Single Sign-On (SSO). Please go back and sign in using your organization’s SSO.`,
              description: `Authentication error directing a user whose organization requires SSO to use their organization's sign-in method`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `AccessDenied`:
    case `Callback`:
    case `Configuration`:
    case `OAuthAccountNotLinked`:
    case `OAuthCallback`:
    case `OAuthCreateAccount`:
    case `OAuthSignin`:
    case `SessionRequired`:
    case `Signin`:
    case `session_expired`:
    case `default`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, U.jsx)(i, {
              id: `browser.auth.error.default`,
              defaultMessage: `Something went wrong while signing you in. Please go back and try again.`,
              description: `Safe fallback for a missing or unrecognized authentication error; no raw provider diagnostic is shown`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
  }
}
function F(e) {
  return (0, U.jsx)(T, {
    href: `https://help.openai.com`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
function I(e) {
  return (0, U.jsx)(T, {
    href: `https://help.openai.com`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
function L() {
  let e = (0, B.c)(5),
    t,
    n,
    a;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, U.jsx)(`p`, {
        children: (0, U.jsx)(i, {
          id: `browser.auth.error.safetyExplanation`,
          defaultMessage: `ChatGPT can’t continue conversations that involve risk of violence or harm to others`,
          description: `Explanation for an account temporarily paused for safety reasons because conversations involved risk of violence or harm to others`,
        }),
      })),
      (n = (0, U.jsx)(`p`, {
        children: (0, U.jsx)(i, {
          id: `browser.auth.error.safetyConversationRemoved`,
          defaultMessage: `We removed the conversation that was flagged by our systems and paused your account for 24 hours`,
          description: `Guidance on the signed-out ChatGPT safety intervention page confirming that the flagged conversation was removed and the user's account is already paused for 24 hours`,
        }),
      })),
      (a = (0, U.jsx)(`p`, {
        children: (0, U.jsx)(i, {
          id: `browser.auth.error.safetySupport`,
          defaultMessage: `For additional support, reach out to someone you trust or a trained professional`,
          description: `Support guidance shown during a temporary account pause for safety reasons`,
        }),
      })),
      (e[0] = t),
      (e[1] = n),
      (e[2] = a))
    : ((t = e[0]), (n = e[1]), (a = e[2]));
  let o;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, U.jsxs)(`div`, {
        className: `flex flex-col gap-3 text-sm text-secondary select-text`,
        role: `alert`,
        children: [
          t,
          n,
          a,
          (0, U.jsx)(`p`, {
            children: (0, U.jsx)(i, {
              id: `browser.auth.error.safetyEmergency`,
              defaultMessage: `If anyone’s safety is at risk, contact local emergency services or a <helplineLink>crisis helpline</helplineLink>`,
              description: `Emergency guidance during a safety intervention; helplineLink opens a directory of crisis helplines`,
              values: { helplineLink: z },
            }),
          }),
        ],
      })),
      (e[3] = o))
    : (o = e[3]);
  let s;
  return (
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, U.jsxs)(U.Fragment, {
          children: [
            o,
            (0, U.jsx)(r, {
              type: `button`,
              color: `primary`,
              size: `auth`,
              onClick: R,
              children: (0, U.jsx)(i, {
                id: `browser.auth.error.safetyLearnMore`,
                defaultMessage: `Learn more`,
                description: `Button opening the OpenAI Help Center article about temporary account pauses for safety reasons`,
              }),
            }),
          ],
        })),
        (e[4] = s))
      : (s = e[4]),
    s
  );
}
function R(e) {
  O({
    event: e,
    href: `https://help.openai.com/articles/20001424`,
    initiator: `open_in_browser_bridge`,
  });
}
function z(e) {
  return (0, U.jsx)(T, {
    href: `https://findahelpline.com/?utm_source=openai&utm_placement=helpcenter`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
var B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    ((B = y()),
      E(),
      M(),
      (V = c()),
      m(),
      (H = f()),
      a(),
      l(),
      x(),
      b(),
      o(),
      w(),
      D(),
      u(),
      n(),
      k(),
      (U = p()),
      (W = d([
        `RequestTimeout`,
        `AuthRateLimit`,
        `LogoutFailed`,
        `identity_provider_mismatch`,
        `account_deactivated`,
        `unsupported_country`,
        `unsupported_region`,
        `unknown_country`,
        `sso_required`,
        `session_expired`,
        `violence_auth_freeze`,
        `OAuthSignin`,
        `OAuthCallback`,
        `OAuthCreateAccount`,
        `OAuthAccountNotLinked`,
        `Callback`,
        `AccessDenied`,
        `Configuration`,
        `Signin`,
        `SessionRequired`,
      ])),
      (G = d([`openai`, `openai-dev`])));
  }))();
}
K();
export { N as BrowserAuthErrorPage };
//# sourceMappingURL=error-page-1e8d6c52d034.js.map
