import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  KJt as i,
  KS as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Rin as ee,
  Ry as u,
  S0t as d,
  UPt as f,
  US as p,
  WS as m,
  YPt as h,
  YS as g,
  ZS as _,
  cfn as v,
  cft as y,
  eC as te,
  eln as b,
  f7t as x,
  m7t as ne,
  oft as re,
  sfn as S,
  tC as C,
  vYt as w,
  y7t as T,
  zy as E,
} from "./app-shared-122c56612a72.js";
import { lp as D, up as O } from "./app-initial-69cd8dbddec5.js";
function k(e) {
  let t = (0, M.c)(2),
    n = T(D);
  if (!e.open || n.status !== `allowed`) return null;
  let r;
  return (
    t[0] === e
      ? (r = t[1])
      : ((r = (0, P.jsx)(A, { ...e })), (t[0] = e), (t[1] = r)),
    r
  );
}
function A(e) {
  let r = (0, M.c)(49),
    {
      open: i,
      onClose: c,
      onDone: l,
      onOpenSettings: f,
      dismissOnDoneWithoutOptOut: g,
    } = e,
    v = g !== void 0 && g,
    y = ne(n),
    b = ee(),
    x = (0, N.useId)(),
    [S, C] = (0, N.useState)(!1),
    [w, E] = (0, N.useState)(!1),
    O = T(D),
    [k] = (0, N.useState)(O),
    A;
  r[0] !== k.accountId || r[1] !== k.status || r[2] !== k.userId || r[3] !== y
    ? ((A = function () {
        let e = y.get(D);
        return (
          k.status === `allowed` &&
          e.status === `allowed` &&
          k.userId === e.userId &&
          k.accountId === e.accountId
        );
      }),
      (r[0] = k.accountId),
      (r[1] = k.status),
      (r[2] = k.userId),
      (r[3] = y),
      (r[4] = A))
    : (A = r[4]);
  let F = A,
    I;
  r[5] === c
    ? (I = r[6])
    : ((I = function () {
        (C(!1), c());
      }),
      (r[5] = c),
      (r[6] = I));
  let L = I,
    R;
  r[7] !== L ||
  r[8] !== v ||
  r[9] !== S ||
  r[10] !== b ||
  r[11] !== F ||
  r[12] !== l ||
  r[13] !== k ||
  r[14] !== w ||
  r[15] !== y
    ? ((R = async function () {
        if (w || !F()) return;
        if (!S) {
          v ? l() : L();
          return;
        }
        if (k.status !== `allowed`) return;
        let { accountId: e } = k,
          n = y.query.snapshot(re);
        E(!0);
        try {
          if ((await n.cancel(), !F())) {
            E(!1);
            return;
          }
          let r = e == null ? void 0 : { "ChatGPT-Account-ID": e, [d]: e };
          if (
            (await t.safePatch(`/settings/account_user_setting`, {
              additionalHeaders: r,
              parameters: {
                query: { feature: `trusted_contacts_opted_out_at`, value: !0 },
              },
            }),
            !F())
          ) {
            (n.invalidate(), E(!1));
            return;
          }
          (n.setData(j), n.invalidate(), C(!1), l());
        } catch {
          if (!F()) {
            E(!1);
            return;
          }
          y.get(h).danger(
            b.formatMessage({
              id: `codex.chatgpt.trustedContactDisclaimer.optOutError`,
              defaultMessage: `Could not update trusted contact settings`,
              description: `Error toast shown when saving the Don't ask me again choice for trusted-contact prompts fails. The confirmation remains open so the user can retry.`,
            }),
            {
              errorAnalytics: {
                toastId: `codex.chatgpt.trustedContactDisclaimer.optOutError`,
              },
            },
          );
        }
        E(!1);
      }),
      (r[7] = L),
      (r[8] = v),
      (r[9] = S),
      (r[10] = b),
      (r[11] = F),
      (r[12] = l),
      (r[13] = k),
      (r[14] = w),
      (r[15] = y),
      (r[16] = R))
    : (R = r[16]);
  let z = R,
    B =
      i &&
      k.status === `allowed` &&
      O.status === `allowed` &&
      O.userId === k.userId &&
      O.accountId === k.accountId,
    V;
  r[17] === L
    ? (V = r[18])
    : ((V = (e) => {
        e || L();
      }),
      (r[17] = L),
      (r[18] = V));
  let H;
  r[19] === z
    ? (H = r[20])
    : ((H = (e) => {
        (e.preventDefault(), z());
      }),
      (r[19] = z),
      (r[20] = H));
  let U;
  r[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, P.jsx)(te, {
        children: (0, P.jsx)(s, {
          id: `message.trustedContactNoThanksModal.title`,
          defaultMessage: `Thanks for letting us know`,
          description: `Title of the modal shown after a user declines the trusted-contact disclaimer.`,
        }),
      })),
      (r[21] = U))
    : (U = r[21]);
  let W;
  r[22] !== L || r[23] !== f
    ? ((W = (0, P.jsx)(`p`, {
        children: (0, P.jsx)(s, {
          id: `message.trustedContactNoThanksModal.body`,
          defaultMessage: `If you change your mind, you can add a trusted contact from your <settingsLink>settings</settingsLink>.`,
          description: `Body copy in the decline modal. The settingsLink opens Trusted contact settings.`,
          values: {
            settingsLink: (e) =>
              (0, P.jsx)(`button`, {
                className: `cursor-interaction underline`,
                type: `button`,
                onClick: () => {
                  (L(), f());
                },
                children: e,
              }),
          },
        }),
      })),
      (r[22] = L),
      (r[23] = f),
      (r[24] = W))
    : (W = r[24]);
  let G;
  r[25] !== x || r[26] !== S || r[27] !== w
    ? ((G = (0, P.jsx)(u, {
        id: x,
        checked: S,
        disabled: w,
        onCheckedChange: C,
      })),
      (r[25] = x),
      (r[26] = S),
      (r[27] = w),
      (r[28] = G))
    : (G = r[28]);
  let K;
  r[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, P.jsx)(s, {
        id: `message.trustedContactNoThanksModal.checkboxLabel`,
        defaultMessage: `Don't ask me again`,
        description: `Checkbox label in the trusted-contact decline modal. When checked, future trusted-contact prompts are disabled.`,
      })),
      (r[29] = K))
    : (K = r[29]);
  let q;
  r[30] === x
    ? (q = r[31])
    : ((q = (0, P.jsx)(`label`, {
        className: `select-none`,
        htmlFor: x,
        children: K,
      })),
      (r[30] = x),
      (r[31] = q));
  let J;
  r[32] !== G || r[33] !== q
    ? ((J = (0, P.jsxs)(`div`, {
        className: `relative flex items-center gap-3`,
        children: [G, q],
      })),
      (r[32] = G),
      (r[33] = q),
      (r[34] = J))
    : (J = r[34]);
  let Y;
  r[35] !== J || r[36] !== W
    ? ((Y = (0, P.jsxs)(a, { children: [U, W, J] })),
      (r[35] = J),
      (r[36] = W),
      (r[37] = Y))
    : (Y = r[37]);
  let X;
  r[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, P.jsx)(s, {
        id: `message.trustedContactNoThanksModal.done`,
        defaultMessage: `Done`,
        description: `Primary action button in the trusted-contact decline modal. Confirms the dismissal flow.`,
      })),
      (r[38] = X))
    : (X = r[38]);
  let Z;
  r[39] === w
    ? (Z = r[40])
    : ((Z = (0, P.jsx)(a, {
        children: (0, P.jsx)(m, {
          children: (0, P.jsx)(o, {
            type: `submit`,
            radius: `full`,
            loading: w,
            children: X,
          }),
        }),
      })),
      (r[39] = w),
      (r[40] = Z));
  let Q;
  r[41] !== Y || r[42] !== Z || r[43] !== H
    ? ((Q = (0, P.jsxs)(p, { as: `form`, onSubmit: H, children: [Y, Z] })),
      (r[41] = Y),
      (r[42] = Z),
      (r[43] = H),
      (r[44] = Q))
    : (Q = r[44]);
  let $;
  return (
    r[45] !== Q || r[46] !== B || r[47] !== V
      ? (($ = (0, P.jsx)(_, {
          open: B,
          size: `wide`,
          onOpenChange: V,
          children: Q,
        })),
        (r[45] = Q),
        (r[46] = B),
        (r[47] = V),
        (r[48] = $))
      : ($ = r[48]),
    $
  );
}
function j(e) {
  return e == null ? e : { ...e, trustedContactsOptedOutAt: !0 };
}
var M, N, P;
function F() {
  return (F = e(() => {
    ((M = S()),
      x(),
      w(),
      (N = v()),
      c(),
      r(),
      y(),
      l(),
      E(),
      C(),
      g(),
      f(),
      i(),
      O(),
      (P = b()));
  }))();
}
export { F as n, k as t };
//# sourceMappingURL=trusted-contact-no-thanks-dialog-f005606b676e.js.map
