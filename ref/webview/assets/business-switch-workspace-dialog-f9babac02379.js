import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  GJt as n,
  GS as r,
  KJt as i,
  LG as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  PG as u,
  Rin as d,
  UPt as f,
  US as p,
  W$t as m,
  WS as h,
  YPt as g,
  YS as _,
  ZS as v,
  cfn as y,
  eC as b,
  eln as x,
  f7t as S,
  m7t as ee,
  sfn as C,
  tC as w,
  vYt as T,
} from "./app-shared-122c56612a72.js";
import {
  N7 as E,
  P7 as D,
  eyn as O,
  nyn as k,
} from "./app-initial-69cd8dbddec5.js";
import { n as A, t as j } from "./building-1a66fe9c77bb.js";
import {
  n as M,
  r as N,
  t as P,
} from "./chatgpt-desktop-auth-url-e57ba8ab3ea6.js";
function F(e) {
  let i = (0, I.c)(42),
    { onClose: c, startLogin: l, workspaceId: u } = e,
    f = l === void 0 ? D : l,
    _ = ee(n),
    y = t(),
    x = a(),
    S = d(),
    [C, w] = (0, L.useState)(null),
    T = C != null,
    E,
    O;
  (i[0] === C
    ? ((E = i[1]), (O = i[2]))
    : ((E = () => () => {
        C?.abort();
      }),
      (O = [C]),
      (i[0] = C),
      (i[1] = E),
      (i[2] = O)),
    (0, L.useEffect)(E, O));
  let A;
  i[3] !== C || i[4] !== c
    ? ((A = () => {
        (C?.abort(), c());
      }),
      (i[3] = C),
      (i[4] = c),
      (i[5] = A))
    : (A = i[5]);
  let N = A,
    F;
  i[6] !== S || i[7] !== _
    ? ((F = (e) => {
        _.get(g).warning(
          S.formatMessage(
            {
              id: `checkout.business.switchWorkspace.error`,
              defaultMessage: `Couldn’t switch workspaces: {error}`,
              description: `Toast shown when opening or completing the workspace selector after Business checkout fails`,
            },
            { error: m(e) },
          ),
        );
      }),
      (i[6] = S),
      (i[7] = _),
      (i[8] = F))
    : (F = i[8]);
  let z = F,
    B;
  i[9] !== C ||
  i[10] !== y ||
  i[11] !== c ||
  i[12] !== _ ||
  i[13] !== z ||
  i[14] !== f ||
  i[15] !== x ||
  i[16] !== u
    ? ((B = async () => {
        if (C != null) return;
        let e = new AbortController(),
          t = !1;
        (w(e),
          await (async () => {
            try {
              let { authUrl: n, completion: r } = await f({
                scope: _,
                signal: e.signal,
                useStreamlinedLogin: !0,
              });
              n &&
                k({
                  href: P({
                    allowedWorkspaceId: u,
                    authUrl: n,
                    codexAppVersion: M(_),
                    currentWorkspaceId: u,
                    loginHint: y.email ?? void 0,
                    useDesktopAuth: !1,
                    useStreamlinedLoginUx: !0,
                  }),
                  initiator: `open_in_browser_bridge`,
                  openTarget: `external-browser`,
                });
              let i = await r;
              if (!i.success) {
                z(i.error ?? `Unknown error`);
                return;
              }
              ((t = !0), c(), x());
            } catch (e) {
              let t = e;
              if (t instanceof Error && t.name === `AbortError`) return;
              z(t);
            }
          })().finally(() => {
            !t && !e.signal.aborted && w(null);
          }));
      }),
      (i[9] = C),
      (i[10] = y),
      (i[11] = c),
      (i[12] = _),
      (i[13] = z),
      (i[14] = f),
      (i[15] = x),
      (i[16] = u),
      (i[17] = B))
    : (B = i[17]);
  let V = B,
    H;
  i[18] === N
    ? (H = i[19])
    : ((H = (e) => {
        e || N();
      }),
      (i[18] = N),
      (i[19] = H));
  let U;
  i[20] === V
    ? (U = i[21])
    : ((U = (e) => {
        (e.preventDefault(), V());
      }),
      (i[20] = V),
      (i[21] = U));
  let W;
  i[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, R.jsx)(j, { className: `icon-sm` })), (i[22] = W))
    : (W = i[22]);
  let G;
  i[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, R.jsx)(r, {
        icon: W,
        iconBackgroundClassName: `bg-text/10`,
        title: (0, R.jsx)(b, {
          asChild: !0,
          children: (0, R.jsx)(`span`, {
            children: (0, R.jsx)(s, {
              id: `checkout.business.switchWorkspace.title`,
              defaultMessage: `Switch to your new workspace?`,
              description: `Title of the modal shown after a user completes Business checkout and onboarding`,
            }),
          }),
        }),
        subtitle: (0, R.jsx)(s, {
          id: `checkout.business.switchWorkspace.subtitle`,
          defaultMessage: `Your new workspace is ready. Do you want to switch over?`,
          description: `Subtitle of the modal shown after a user completes Business checkout and onboarding`,
        }),
      })),
      (i[23] = G))
    : (G = i[23]);
  let K;
  i[24] === T
    ? (K = i[25])
    : ((K = T
        ? (0, R.jsx)(`p`, {
            className: `text-sm text-codex-description`,
            children: (0, R.jsx)(s, {
              id: `checkout.business.switchWorkspace.waiting`,
              defaultMessage: `Waiting for workspace selection in your browser…`,
              description: `Status shown while the user is choosing a workspace in the browser after Business checkout`,
            }),
          })
        : null),
      (i[24] = T),
      (i[25] = K));
  let q;
  i[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, R.jsx)(s, {
        id: `checkout.business.switchWorkspace.notNow`,
        defaultMessage: `Not now`,
        description: `Dismiss button in the workspace switch prompt shown after Business checkout`,
      })),
      (i[26] = q))
    : (q = i[26]);
  let J;
  i[27] === N
    ? (J = i[28])
    : ((J = (0, R.jsx)(o, {
        color: `ghost`,
        type: `button`,
        onClick: N,
        children: q,
      })),
      (i[27] = N),
      (i[28] = J));
  let Y;
  i[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, R.jsx)(s, {
        id: `checkout.business.switchWorkspace.confirm`,
        defaultMessage: `Switch workspace`,
        description: `Confirm button in the workspace switch prompt shown after Business checkout`,
      })),
      (i[29] = Y))
    : (Y = i[29]);
  let X;
  i[30] === T
    ? (X = i[31])
    : ((X = (0, R.jsx)(o, {
        color: `primary`,
        loading: T,
        type: `submit`,
        children: Y,
      })),
      (i[30] = T),
      (i[31] = X));
  let Z;
  i[32] !== J || i[33] !== X
    ? ((Z = (0, R.jsxs)(h, { className: `gap-2`, children: [J, X] })),
      (i[32] = J),
      (i[33] = X),
      (i[34] = Z))
    : (Z = i[34]);
  let Q;
  i[35] !== K || i[36] !== Z || i[37] !== U
    ? ((Q = (0, R.jsxs)(p, {
        as: `form`,
        className: `gap-5`,
        onSubmit: U,
        children: [G, K, Z],
      })),
      (i[35] = K),
      (i[36] = Z),
      (i[37] = U),
      (i[38] = Q))
    : (Q = i[38]);
  let $;
  return (
    i[39] !== Q || i[40] !== H
      ? (($ = (0, R.jsx)(v, {
          open: !0,
          onOpenChange: H,
          size: `compact`,
          children: Q,
        })),
        (i[39] = Q),
        (i[40] = H),
        (i[41] = $))
      : ($ = i[41]),
    $
  );
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = C()),
      S(),
      T(),
      (L = y()),
      c(),
      E(),
      u(),
      l(),
      w(),
      _(),
      O(),
      f(),
      A(),
      i(),
      N(),
      (R = x()));
  }))();
}
z();
export { F as BusinessCheckoutSwitchWorkspaceDialog };
//# sourceMappingURL=business-switch-workspace-dialog-f9babac02379.js.map
