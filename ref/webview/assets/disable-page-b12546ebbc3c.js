import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  PG as o,
  Y5t as s,
  _Yt as c,
  ajt as l,
  cfn as u,
  cjt as d,
  dYt as f,
  eln as p,
  gYt as m,
  i7t as h,
  sfn as g,
  uYt as _,
} from "./app-shared-122c56612a72.js";
import { n as v, t as y } from "./page-layout-6151cc34cfc5.js";
import {
  a as b,
  i as x,
  n as S,
  r as C,
  t as w,
} from "./session-f0cd1a4fc4ca.js";
function T() {
  let e = (0, E.c)(55),
    { userId: i } = t(),
    a = h(),
    o = c(),
    s;
  e[0] === i ? (s = e[1]) : ((s = w(i)), (e[0] = i), (e[1] = s));
  let u = s,
    { data: d, isPending: p, error: m, refetch: g } = f(u),
    [_, v] = (0, D.useState)(!1),
    [S, T] = (0, D.useState)(!1),
    [k, A] = (0, D.useState)(!1),
    [j, M] = (0, D.useState)(!1),
    N = (0, D.useRef)(null),
    P,
    F;
  (e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = () => () => N.current?.abort()), (F = []), (e[2] = P), (e[3] = F))
    : ((P = e[2]), (F = e[3])),
    (0, D.useEffect)(P, F));
  let I = d?.mfa_enabled_v2 ? d.native_default_factor_id : null,
    L;
  e[4] === m ? (L = e[5]) : ((L = C(m)), (e[4] = m), (e[5] = L));
  let R = L,
    z;
  e[6] !== I || e[7] !== R || e[8] !== u || e[9] !== o || e[10] !== j
    ? ((z = async () => {
        if (N.current || (!I && !R)) return;
        let e = new AbortController();
        ((N.current = e), v(!0), T(!1));
        try {
          R || j || (await x(!0))
            ? (M(!0), (await b(window.location.href, e.signal)) || T(!0))
            : I &&
              !e.signal.aborted &&
              (await l.safePost(`/accounts/mfa/user/disable_in_house`, {
                requestBody: { factor_id: I },
                signal: e.signal,
              }),
              A(!0),
              await o.invalidateQueries({ queryKey: u.queryKey }));
        } catch (t) {
          let n = t;
          if (e.signal.aborted) return;
          C(n) ? M(!0) : T(!0);
        }
        ((N.current = null), e.signal.aborted || v(!1));
      }),
      (e[6] = I),
      (e[7] = R),
      (e[8] = u),
      (e[9] = o),
      (e[10] = j),
      (e[11] = z))
    : (z = e[11]);
  let B = z,
    V;
  e[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, O.jsx)(r, {
        id: `browser.auth.mfa.disableTitle`,
        defaultMessage: `Disable multi-factor authentication?`,
        description: `Heading on the confirmation page for turning off the user's default MFA factor`,
      })),
      (e[12] = V))
    : (V = e[12]);
  let H;
  e[13] === p
    ? (H = e[14])
    : ((H = p
        ? (0, O.jsx)(`p`, {
            role: `status`,
            children: (0, O.jsx)(r, {
              id: `browser.auth.mfa.loading`,
              defaultMessage: `Loading…`,
              description: `Loading status while the browser fetches MFA information or an enrollment token`,
            }),
          })
        : null),
      (e[13] = p),
      (e[14] = H));
  let U;
  e[15] === k
    ? (U = e[16])
    : ((U = k
        ? (0, O.jsx)(`p`, {
            role: `status`,
            children: (0, O.jsx)(r, {
              id: `browser.auth.mfa.disabled`,
              defaultMessage: `Multi-factor authentication is disabled`,
              description: `Success confirmation after the API disables the default MFA factor`,
            }),
          })
        : null),
      (e[15] = k),
      (e[16] = U));
  let W;
  e[17] !== k || e[18] !== I
    ? ((W =
        !k && I
          ? (0, O.jsx)(`p`, {
              className: `text-center text-sm text-secondary`,
              children: (0, O.jsx)(r, {
                id: `browser.auth.mfa.disableDescription`,
                defaultMessage: `You won’t be asked for a verification code when you log in`,
                description: `Explanation of the effect of disabling the default multi-factor authentication method`,
              }),
            })
          : null),
      (e[17] = k),
      (e[18] = I),
      (e[19] = W))
    : (W = e[19]);
  let G;
  e[20] !== k || e[21] !== m || e[22] !== I || e[23] !== p
    ? ((G =
        !k && !I && !p && !m
          ? (0, O.jsx)(`p`, {
              children: (0, O.jsx)(r, {
                id: `browser.auth.mfa.noDefault`,
                defaultMessage: `There is no default authentication factor to disable`,
                description: `Status when the legacy MFA-disable callback has no default factor to remove`,
              }),
            })
          : null),
      (e[20] = k),
      (e[21] = m),
      (e[22] = I),
      (e[23] = p),
      (e[24] = G))
    : (G = e[24]);
  let K;
  e[25] !== m || e[26] !== S || e[27] !== R
    ? ((K =
        S || (m && !R)
          ? (0, O.jsx)(`p`, {
              role: `alert`,
              className: `text-sm text-danger`,
              children: (0, O.jsx)(r, {
                id: `browser.auth.mfa.failed`,
                defaultMessage: `Something went wrong. Please try again`,
                description: `Inline error after an MFA management request fails; no authentication setting has been changed`,
              }),
            })
          : null),
      (e[25] = m),
      (e[26] = S),
      (e[27] = R),
      (e[28] = K))
    : (K = e[28]);
  let q;
  e[29] !== B ||
  e[30] !== k ||
  e[31] !== I ||
  e[32] !== R ||
  e[33] !== _ ||
  e[34] !== j
    ? ((q =
        !k && (I || R)
          ? (0, O.jsx)(`form`, {
              className: `flex w-full flex-col gap-3`,
              onSubmit: (e) => {
                (e.preventDefault(), B());
              },
              children: (0, O.jsx)(n, {
                type: `submit`,
                color: `primary`,
                size: `auth`,
                loading: _,
                children:
                  j || R
                    ? (0, O.jsx)(r, {
                        id: `browser.auth.mfa.reauthenticate`,
                        defaultMessage: `Confirm it’s you`,
                        description: `Button that asks the user to sign in again before changing multi-factor authentication`,
                      })
                    : (0, O.jsx)(r, {
                        id: `browser.auth.mfa.disableConfirm`,
                        defaultMessage: `Disable`,
                        description: `Confirmation button that disables the default multi-factor authentication factor`,
                      }),
              }),
            })
          : null),
      (e[29] = B),
      (e[30] = k),
      (e[31] = I),
      (e[32] = R),
      (e[33] = _),
      (e[34] = j),
      (e[35] = q))
    : (q = e[35]);
  let J;
  e[36] !== m || e[37] !== R || e[38] !== g
    ? ((J =
        m && !R
          ? (0, O.jsx)(n, {
              type: `button`,
              color: `outlineSurface`,
              size: `auth`,
              onClick: () => {
                g();
              },
              children: (0, O.jsx)(r, {
                id: `browser.auth.mfa.retry`,
                defaultMessage: `Try again`,
                description: `Button to retry loading or updating multi-factor authentication after an error`,
              }),
            })
          : null),
      (e[36] = m),
      (e[37] = R),
      (e[38] = g),
      (e[39] = J))
    : (J = e[39]);
  let Y;
  e[40] === a
    ? (Y = e[41])
    : ((Y = () => {
        a(`/settings/security`, { replace: !0 });
      }),
      (e[40] = a),
      (e[41] = Y));
  let X;
  e[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, O.jsx)(r, {
        id: `browser.auth.mfa.return`,
        defaultMessage: `Return to ChatGPT`,
        description: `Button leaving the MFA management page and returning to ChatGPT`,
      })),
      (e[42] = X))
    : (X = e[42]);
  let Z;
  e[43] !== _ || e[44] !== Y
    ? ((Z = (0, O.jsx)(n, {
        type: `button`,
        color: `outlineSurface`,
        size: `auth`,
        disabled: _,
        onClick: Y,
        children: X,
      })),
      (e[43] = _),
      (e[44] = Y),
      (e[45] = Z))
    : (Z = e[45]);
  let Q;
  return (
    e[46] !== K ||
    e[47] !== q ||
    e[48] !== J ||
    e[49] !== Z ||
    e[50] !== H ||
    e[51] !== U ||
    e[52] !== W ||
    e[53] !== G
      ? ((Q = (0, O.jsxs)(y, { title: V, children: [H, U, W, G, K, q, J, Z] })),
        (e[46] = K),
        (e[47] = q),
        (e[48] = J),
        (e[49] = Z),
        (e[50] = H),
        (e[51] = U),
        (e[52] = W),
        (e[53] = G),
        (e[54] = Q))
      : (Q = e[54]),
    Q
  );
}
var E, D, O;
function k() {
  return (k = e(() => {
    ((E = g()),
      _(),
      m(),
      (D = u()),
      i(),
      s(),
      o(),
      a(),
      d(),
      v(),
      S(),
      (O = p()));
  }))();
}
k();
export { T as BrowserMfaDisablePage };
//# sourceMappingURL=disable-page-b12546ebbc3c.js.map
