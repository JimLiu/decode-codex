import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ay as t,
  Ey as n,
  FE as r,
  FG as i,
  Fy as a,
  H2 as o,
  IE as s,
  M5 as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  PG as p,
  QJt as m,
  Ty as h,
  U2 as g,
  US as _,
  YS as v,
  ZJt as y,
  ZS as b,
  cfn as x,
  dYt as S,
  eC as C,
  eln as w,
  p6 as T,
  sfn as E,
  tC as D,
  uYt as O,
  vtt as k,
  w7 as A,
} from "./app-shared-122c56612a72.js";
import { n as j, t as M } from "./client-d1fa5314848a.js";
import { a as N, d as P, l as F, n as I } from "./reauth-54100f590103.js";
function L(e) {
  let n = (0, R.c)(41),
    {
      accountId: a,
      initialFactor: s,
      onPrepareReauthentication: d,
      onActivated: f,
      onClose: p,
    } = e,
    { email: g } = i(),
    [v, y] = (0, z.useState)(s),
    x;
  n[0] === a ? (x = n[1]) : ((x = j(a)), (n[0] = a), (n[1] = x));
  let w;
  n[2] === x.mfa
    ? (w = n[3])
    : ((w = { ...x.mfa, staleTime: 0, refetchOnMount: `always` }),
      (n[2] = x.mfa),
      (n[3] = w));
  let { data: E, isFetching: D, isError: O } = S(w),
    k;
  n[4] === d
    ? (k = n[5])
    : ((k = {
        mutationFn: async (e) => {
          let t = await N({ action: `enable`, factor: e }, d());
          if (t === `failed`) throw Error(`MFA reauthentication failed`);
          return t;
        },
      }),
      (n[4] = d),
      (n[5] = k));
  let M = m(k);
  if (v != null) {
    let e = g ?? ``,
      t;
    n[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = () => y(void 0)), (n[6] = t))
      : (t = n[6]);
    let r;
    return (
      n[7] !== a || n[8] !== v || n[9] !== f || n[10] !== e
        ? ((r = (0, B.jsx)(F, {
            accountId: a,
            email: e,
            factor: v,
            onActivated: f,
            onClose: t,
          })),
          (n[7] = a),
          (n[8] = v),
          (n[9] = f),
          (n[10] = e),
          (n[11] = r))
        : (r = n[11]),
      r
    );
  }
  let P;
  n[12] === M
    ? (P = n[13])
    : ((P = (e) => {
        M.mutate(e, {
          onSuccess: (t) => {
            t === `ready`
              ? y(e)
              : typeof t == `object` && window.location.assign(t.redirectUrl);
          },
        });
      }),
      (n[12] = M),
      (n[13] = P));
  let I = P,
    L;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = { "aria-describedby": void 0 }), (n[14] = L))
    : (L = n[14]);
  let V;
  n[15] === p
    ? (V = n[16])
    : ((V = (e) => {
        e || p();
      }),
      (n[15] = p),
      (n[16] = V));
  let H;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, B.jsxs)(`span`, {
        className: `flex items-center gap-1`,
        children: [
          (0, B.jsx)(`span`, { className: `size-1.5 rounded-full bg-border` }),
          (0, B.jsx)(`span`, { className: `size-1.5 rounded-full bg-border` }),
          (0, B.jsx)(`span`, { className: `size-1.5 rounded-full bg-border` }),
        ],
      })),
      (n[17] = H))
    : (H = n[17]);
  let U;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, B.jsx)(`span`, {
        className: `flex size-14 shrink-0 items-center justify-center rounded-xl border border-default shadow-sm`,
        children: (0, B.jsx)(o, { className: `size-12` }),
      })),
      (n[18] = U))
    : (U = n[18]);
  let W;
  n[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, B.jsxs)(`div`, {
        className: `flex items-center justify-center gap-4`,
        "aria-hidden": !0,
        children: [
          H,
          U,
          (0, B.jsxs)(`span`, {
            className: `flex items-center gap-1`,
            children: [
              (0, B.jsx)(`span`, {
                className: `size-1.5 rounded-full bg-border`,
              }),
              (0, B.jsx)(`span`, {
                className: `size-1.5 rounded-full bg-border`,
              }),
              (0, B.jsx)(`span`, {
                className: `size-1.5 rounded-full bg-border`,
              }),
            ],
          }),
        ],
      })),
      (n[19] = W))
    : (W = n[19]);
  let G;
  n[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, B.jsx)(C, {
        className: `heading-lg text-center font-semibold`,
        children: (0, B.jsx)(u, {
          id: `apps.connectMfa.title`,
          defaultMessage: `Enable a second factor to continue`,
          description: `Title when connecting an app requires enabling multi-factor authentication on the user's ChatGPT account`,
        }),
      })),
      (n[20] = G))
    : (G = n[20]);
  let K;
  n[21] === D
    ? (K = n[22])
    : ((K = D ? (0, B.jsx)(r, {}) : null), (n[21] = D), (n[22] = K));
  let q;
  n[23] !== O ||
  n[24] !== D ||
  n[25] !== E?.mfa_enabled_v2 ||
  n[26] !== E?.show_sms ||
  n[27] !== f ||
  n[28] !== M.isPending ||
  n[29] !== M.variables ||
  n[30] !== I
    ? ((q =
        !D &&
        (!O && E?.mfa_enabled_v2
          ? (0, B.jsx)(l, {
              color: `primary`,
              size: `large`,
              className: `w-full justify-center`,
              onClick: f,
              children: (0, B.jsx)(u, {
                id: `apps.connectMfa.continue`,
                defaultMessage: `Continue`,
                description: `Continues connecting the app after ChatGPT MFA has been enabled`,
              }),
            })
          : (0, B.jsxs)(h, {
              variant: `outlined`,
              children: [
                (0, B.jsx)(t, {
                  icon: (0, B.jsx)(c, {}),
                  label: (0, B.jsx)(u, {
                    id: `apps.connectMfa.authenticator`,
                    defaultMessage: `Authenticator App`,
                    description: `Starts authenticator-app MFA enrollment while connecting an app`,
                  }),
                  disabled: M.isPending,
                  onClick: () => I(`totp`),
                  trailing:
                    M.isPending && M.variables === `totp`
                      ? (0, B.jsx)(r, { className: `size-4` })
                      : (0, B.jsx)(T, {}),
                }),
                E?.show_sms
                  ? (0, B.jsx)(t, {
                      icon: (0, B.jsx)(A, {}),
                      label: (0, B.jsx)(u, {
                        id: `apps.connectMfa.sms`,
                        defaultMessage: `Text a code to your phone number`,
                        description: `Starts text-message MFA enrollment while connecting an app`,
                      }),
                      disabled: M.isPending,
                      onClick: () => I(`sms`),
                      trailing:
                        M.isPending && M.variables === `sms`
                          ? (0, B.jsx)(r, { className: `size-4` })
                          : (0, B.jsx)(T, {}),
                    })
                  : null,
              ],
            }))),
      (n[23] = O),
      (n[24] = D),
      (n[25] = E?.mfa_enabled_v2),
      (n[26] = E?.show_sms),
      (n[27] = f),
      (n[28] = M.isPending),
      (n[29] = M.variables),
      (n[30] = I),
      (n[31] = q))
    : (q = n[31]);
  let J;
  n[32] === M.isError
    ? (J = n[33])
    : ((J = M.isError
        ? (0, B.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-danger`,
            children: (0, B.jsx)(u, {
              id: `apps.connectMfa.failed`,
              defaultMessage: `Couldn’t start MFA setup. Please try again`,
              description: `Error when preparing MFA enrollment or preserving the pending app connection fails`,
            }),
          })
        : null),
      (n[32] = M.isError),
      (n[33] = J));
  let Y;
  n[34] !== K || n[35] !== q || n[36] !== J
    ? ((Y = (0, B.jsxs)(_, {
        className: `gap-6 px-6 pt-8 pb-6 select-none`,
        children: [W, G, K, q, J],
      })),
      (n[34] = K),
      (n[35] = q),
      (n[36] = J),
      (n[37] = Y))
    : (Y = n[37]);
  let X;
  return (
    n[38] !== Y || n[39] !== V
      ? ((X = (0, B.jsx)(b, {
          autoFocusCloseButton: !0,
          open: !0,
          size: `medium`,
          variant: `chatgpt`,
          contentProps: L,
          onOpenChange: V,
          children: Y,
        })),
        (n[38] = Y),
        (n[39] = V),
        (n[40] = X))
      : (X = n[40]),
    X
  );
}
var R, z, B;
function V() {
  return (V = e(() => {
    ((R = E()),
      y(),
      O(),
      (z = x()),
      d(),
      p(),
      f(),
      D(),
      v(),
      k(),
      s(),
      g(),
      M(),
      P(),
      I(),
      a(),
      n(),
      (B = w()));
  }))();
}
V();
export { L as AppConnectMfaDialog };
//# sourceMappingURL=app-connect-mfa-dialog-b458e6bc12af.js.map
