import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  GJt as n,
  IE as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  P7t as c,
  PE as l,
  Rdn as u,
  Rin as d,
  Sdn as f,
  _7t as p,
  _dn as m,
  cfn as h,
  eln as g,
  f7t as _,
  fTt as v,
  jTt as y,
  m7t as b,
  sfn as x,
  udn as S,
  yTt as C,
} from "./app-shared-122c56612a72.js";
import { Yln as w, qln as T } from "./app-initial-69cd8dbddec5.js";
var E, D;
function O() {
  return (O = e(() => {
    (_(),
      S(),
      C(),
      i(),
      (E = u({ allowedLoginMethods: f(m([`api`, `chatgpt`])).nullable() })),
      (D = c(n, (e, { get: t }) => {
        let { data: n, isError: r, isPending: i } = t(v, { hostId: e });
        if (i) return { status: `loading` };
        if (r || n?.requirements === void 0) return { status: `error` };
        if (n.requirements == null) {
          let { data: n, isPending: r, isError: i } = t(y, e);
          if (r) return { status: `loading` };
          if (i || !n?.configReadSucceeded) return { status: `error` };
          let a = n.config.forced_login_method;
          return {
            status: `ready`,
            api: a == null || a === `api`,
            chatgpt: a == null || a === `chatgpt`,
          };
        }
        if (!(`allowedLoginMethods` in n.requirements))
          return { status: `unsupported` };
        let a = E.safeParse(n.requirements);
        if (!a.success) return { status: `error` };
        let o = a.data.allowedLoginMethods;
        return {
          status: `ready`,
          api: o == null || o.includes(`api`),
          chatgpt: o == null || o.includes(`chatgpt`),
        };
      })));
  }))();
}
function k(e) {
  let r = (0, A.c)(4),
    { hostId: i } = e,
    s = b(n),
    c = p(D, i),
    l;
  return (
    r[0] !== i || r[1] !== c.status || r[2] !== s
      ? ((l = (0, j.jsx)(`div`, {
          className: `flex h-full w-full flex-col items-center justify-center gap-3 text-codex-description select-none`,
          children:
            c.status === `loading`
              ? (0, j.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  role: `status`,
                  children: [
                    (0, j.jsx)(t, { className: `h-4 w-4 text-default` }),
                    (0, j.jsx)(o, {
                      id: `electron.loginMethods.loading`,
                      defaultMessage: `Loading sign-in requirements…`,
                      description: `Loading message while reading managed sign-in requirements from the machine being authenticated`,
                    }),
                  ],
                })
              : (0, j.jsxs)(j.Fragment, {
                  children: [
                    (0, j.jsxs)(`div`, {
                      role: `alert`,
                      children: [
                        c.status === `unsupported`
                          ? (0, j.jsx)(o, {
                              id: `electron.loginMethods.unsupported`,
                              defaultMessage: `Update Codex on this machine to read its managed sign-in requirements`,
                              description: `An older app-server cannot expose configured managed login restrictions, so sign-in options are hidden`,
                            })
                          : null,
                        c.status === `ready`
                          ? (0, j.jsx)(o, {
                              id: `electron.loginMethods.noneAllowed`,
                              defaultMessage: `Your administrator has disabled all available sign-in methods`,
                              description: `No Desktop login method is permitted by managed requirements`,
                            })
                          : null,
                        c.status === `error`
                          ? (0, j.jsx)(o, {
                              id: `electron.loginMethods.error`,
                              defaultMessage: `Unable to load sign-in requirements`,
                              description: `Managed sign-in requirements could not be read; sign-in options remain hidden until retry succeeds`,
                            })
                          : null,
                      ],
                    }),
                    (0, j.jsx)(a, {
                      color: `secondary`,
                      onClick: () => {
                        (s.get(v, { hostId: i }).refetch(),
                          s.get(y, i).refetch());
                      },
                      children: (0, j.jsx)(o, {
                        id: `electron.loginMethods.retry`,
                        defaultMessage: `Retry`,
                        description: `Retry reading managed sign-in requirements`,
                      }),
                    }),
                  ],
                }),
        })),
        (r[0] = i),
        (r[1] = c.status),
        (r[2] = s),
        (r[3] = l))
      : (l = r[3]),
    l
  );
}
var A, j;
function M() {
  return (M = e(() => {
    ((A = x()), _(), s(), l(), r(), C(), i(), O(), (j = g()));
  }))();
}
function N(e) {
  let t = (0, P.c)(42),
    {
      allowApiKey: n,
      allowChatGpt: r,
      apiKeyHelp: i,
      apiKeyValue: s,
      isApiKeyEntryVisible: c,
      isApiKeySignInPending: l,
      isChatGptSignInPending: u,
      onApiKeySecondaryAction: f,
      onApiKeySubmit: p,
      onApiKeyValueChange: m,
      onChatGptSignIn: h,
      onShowApiKeyEntry: g,
      apiKeySecondaryActionLabel: _,
    } = e,
    v = d(),
    y = (0, F.useId)();
  if (n && c) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, I.jsx)(o, {
          id: `electron.onboarding.login.apikey.label`,
          defaultMessage: `OpenAI API key`,
          description: `Label for API key input on desktop onboarding`,
        })),
        (t[0] = e))
      : (e = t[0]);
    let n = i == null ? void 0 : y,
      r;
    t[1] === v
      ? (r = t[2])
      : ((r = v.formatMessage({
          id: `electron.onboarding.login.apikey.placeholder`,
          defaultMessage: `sk-…`,
          description: `Placeholder for API key input on desktop onboarding`,
        })),
        (t[1] = v),
        (t[2] = r));
    let c;
    t[3] === m
      ? (c = t[4])
      : ((c = (e) => m(e.target.value)), (t[3] = m), (t[4] = c));
    let u;
    t[5] !== s || t[6] !== n || t[7] !== r || t[8] !== c
      ? ((u = (0, I.jsxs)(`label`, {
          className: `flex flex-col gap-2 text-base font-medium text-default`,
          children: [
            e,
            (0, I.jsx)(T, {
              "aria-describedby": n,
              autoFocus: !0,
              placeholder: r,
              value: s,
              onChange: c,
            }),
          ],
        })),
        (t[5] = s),
        (t[6] = n),
        (t[7] = r),
        (t[8] = c),
        (t[9] = u))
      : (u = t[9]);
    let d;
    t[10] !== i || t[11] !== y
      ? ((d = i == null ? null : (0, I.jsx)(`div`, { id: y, children: i })),
        (t[10] = i),
        (t[11] = y),
        (t[12] = d))
      : (d = t[12]);
    let h;
    t[13] !== _ || t[14] !== f
      ? ((h = (0, I.jsx)(a, {
          className: `flex-1 justify-center`,
          color: `secondary`,
          size: `large`,
          onClick: f,
          children: _,
        })),
        (t[13] = _),
        (t[14] = f),
        (t[15] = h))
      : (h = t[15]);
    let g;
    t[16] !== s || t[17] !== l
      ? ((g = s.trim().length === 0 || l),
        (t[16] = s),
        (t[17] = l),
        (t[18] = g))
      : (g = t[18]);
    let b;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((b = (0, I.jsx)(o, {
          id: `electron.onboarding.login.apikey.continue`,
          defaultMessage: `Continue`,
          description: `Continue button label for API key sign-in on desktop onboarding`,
        })),
        (t[19] = b))
      : (b = t[19]);
    let x;
    t[20] !== l || t[21] !== p || t[22] !== g
      ? ((x = (0, I.jsx)(a, {
          className: `flex-1 justify-center`,
          onClick: p,
          disabled: g,
          loading: l,
          size: `large`,
          children: b,
        })),
        (t[20] = l),
        (t[21] = p),
        (t[22] = g),
        (t[23] = x))
      : (x = t[23]);
    let S;
    t[24] !== x || t[25] !== h
      ? ((S = (0, I.jsxs)(`div`, {
          className: `flex items-center gap-2`,
          children: [h, x],
        })),
        (t[24] = x),
        (t[25] = h),
        (t[26] = S))
      : (S = t[26]);
    let C;
    return (
      t[27] !== S || t[28] !== u || t[29] !== d
        ? ((C = (0, I.jsxs)(`div`, {
            className: `flex w-full flex-col gap-3`,
            children: [u, d, S],
          })),
          (t[27] = S),
          (t[28] = u),
          (t[29] = d),
          (t[30] = C))
        : (C = t[30]),
      C
    );
  }
  let b;
  t[31] !== r || t[32] !== u || t[33] !== h
    ? ((b = r
        ? (0, I.jsx)(a, {
            color: `primary`,
            className: `w-full justify-center py-2.5`,
            onClick: h,
            children: u
              ? (0, I.jsx)(o, {
                  id: `electron.onboarding.login.chatgpt.cancel`,
                  defaultMessage: `Cancel sign-in`,
                  description: `Cancel button label while ChatGPT sign-in is in progress on desktop onboarding`,
                })
              : (0, I.jsx)(o, {
                  id: `electron.onboarding.login.chatgpt.continue`,
                  defaultMessage: `Continue with ChatGPT`,
                  description: `Button label to sign in with ChatGPT on desktop onboarding`,
                }),
          })
        : null),
      (t[31] = r),
      (t[32] = u),
      (t[33] = h),
      (t[34] = b))
    : (b = t[34]);
  let x;
  t[35] !== n || t[36] !== u || t[37] !== g
    ? ((x =
        n && !u
          ? (0, I.jsx)(a, {
              color: `outline`,
              className: `w-full justify-center py-2.5`,
              onClick: g,
              children: (0, I.jsx)(o, {
                id: `electron.onboarding.login.apikey.open`,
                defaultMessage: `Enter API key`,
                description: `Button label to open API key entry on desktop onboarding`,
              }),
            })
          : null),
      (t[35] = n),
      (t[36] = u),
      (t[37] = g),
      (t[38] = x))
    : (x = t[38]);
  let S;
  return (
    t[39] !== b || t[40] !== x
      ? ((S = (0, I.jsxs)(`div`, {
          className: `flex w-full max-w-[200px] flex-col gap-3`,
          children: [b, x],
        })),
        (t[39] = b),
        (t[40] = x),
        (t[41] = S))
      : (S = t[41]),
    S
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = x()), (F = h()), s(), l(), w(), (I = g()));
  }))();
}
export { O as a, M as i, L as n, D as o, k as r, N as t };
//# sourceMappingURL=onboarding-login-content-9524fbe72dfb.js.map
