import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  PG as o,
  Y5t as s,
  ajt as c,
  cNt as l,
  cfn as u,
  cjt as d,
  d7t as f,
  dYt as p,
  eln as m,
  jjt as h,
  kjt as g,
  sNt as _,
  sfn as v,
  uYt as y,
} from "./app-shared-122c56612a72.js";
import { n as b, t as x } from "./page-layout-6151cc34cfc5.js";
import { a as S, i as C, n as w, r as T } from "./session-f0cd1a4fc4ca.js";
function E() {
  let e = (0, k.c)(37),
    { userId: i } = t(),
    [a] = f(),
    [o, s] = (0, A.useState)(!1),
    [c, l] = (0, A.useState)(!1),
    u = (0, A.useRef)(null),
    d,
    m;
  (e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = () => () => u.current?.abort()), (m = []), (e[0] = d), (e[1] = m))
    : ((d = e[0]), (m = e[1])),
    (0, A.useEffect)(d, m));
  let h;
  e[2] === i
    ? (h = e[3])
    : ((h = {
        queryKey: [`browser-mfa-token`, i],
        queryFn: D,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
      }),
      (e[2] = i),
      (e[3] = h));
  let { data: _, error: v, isPending: y, refetch: b } = p(h),
    C;
  e[4] !== _?.reauthenticate || e[5] !== v
    ? ((C = _?.reauthenticate === !0 || T(v)),
      (e[4] = _?.reauthenticate),
      (e[5] = v),
      (e[6] = C))
    : (C = e[6]);
  let w = C,
    E = v instanceof g && v.errorCode === `mfa_email_required`,
    M;
  e[7] !== _ || e[8] !== a
    ? ((M = _?.reauthenticate === !1 ? O(_.token, a) : null),
      (e[7] = _),
      (e[8] = a),
      (e[9] = M))
    : (M = e[9]);
  let N = M,
    P;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, j.jsx)(r, {
        id: `browser.auth.mfa.enrollTitle`,
        defaultMessage: `Set up multi-factor authentication`,
        description: `Heading on the browser authentication page before handing off to MFA enrollment`,
      })),
      (e[10] = P))
    : (P = e[10]);
  let F;
  e[11] === N
    ? (F = e[12])
    : ((F =
        N == null
          ? null
          : (0, j.jsx)(`a`, {
              href: N,
              ref: (e) => {
                e && window.location.replace(N);
              },
              children: (0, j.jsx)(r, {
                id: `browser.auth.mfa.continueEnrollment`,
                defaultMessage: `Continue to enrollment`,
                description: `Fallback link to the MFA enrollment service if the browser does not navigate automatically`,
              }),
            })),
      (e[11] = N),
      (e[12] = F));
  let I;
  e[13] === y
    ? (I = e[14])
    : ((I = y
        ? (0, j.jsx)(`p`, {
            role: `status`,
            children: (0, j.jsx)(r, {
              id: `browser.auth.mfa.loading`,
              defaultMessage: `Loading…`,
              description: `Loading status while the browser fetches MFA information or an enrollment token`,
            }),
          })
        : null),
      (e[13] = y),
      (e[14] = I));
  let L;
  e[15] !== c || e[16] !== w
    ? ((L = w
        ? (0, j.jsx)(n, {
            type: `button`,
            color: `primary`,
            size: `auth`,
            loading: c,
            onClick: () => {
              if (u.current) return;
              let e = new AbortController();
              ((u.current = e),
                l(!0),
                S(window.location.href, e.signal).then((t) => {
                  ((u.current = null), e.signal.aborted || (s(!t), l(!1)));
                }));
            },
            children: (0, j.jsx)(r, {
              id: `browser.auth.mfa.reauthenticate`,
              defaultMessage: `Confirm it’s you`,
              description: `Button that asks the user to sign in again before changing multi-factor authentication`,
            }),
          })
        : null),
      (e[15] = c),
      (e[16] = w),
      (e[17] = L))
    : (L = e[17]);
  let R;
  e[18] === E
    ? (R = e[19])
    : ((R = E
        ? (0, j.jsx)(`p`, {
            role: `alert`,
            children: (0, j.jsx)(r, {
              id: `browser.auth.mfa.emailRequired`,
              defaultMessage: `Add an email address to your account before setting up multi-factor authentication`,
              description: `Error when the MFA enrollment API requires an email address on the user's account`,
            }),
          })
        : null),
      (e[18] = E),
      (e[19] = R));
  let z;
  e[20] !== E || e[21] !== v || e[22] !== o || e[23] !== w
    ? ((z =
        o || (v && !w && !E)
          ? (0, j.jsx)(`p`, {
              role: `alert`,
              className: `text-sm text-danger`,
              children: (0, j.jsx)(r, {
                id: `browser.auth.mfa.failed`,
                defaultMessage: `Something went wrong. Please try again`,
                description: `Inline error after an MFA management request fails; no authentication setting has been changed`,
              }),
            })
          : null),
      (e[20] = E),
      (e[21] = v),
      (e[22] = o),
      (e[23] = w),
      (e[24] = z))
    : (z = e[24]);
  let B;
  e[25] !== E || e[26] !== v || e[27] !== b || e[28] !== w
    ? ((B =
        v && !w && !E
          ? (0, j.jsx)(n, {
              type: `button`,
              color: `outlineSurface`,
              size: `auth`,
              onClick: () => {
                b();
              },
              children: (0, j.jsx)(r, {
                id: `browser.auth.mfa.retry`,
                defaultMessage: `Try again`,
                description: `Button to retry loading or updating multi-factor authentication after an error`,
              }),
            })
          : null),
      (e[25] = E),
      (e[26] = v),
      (e[27] = b),
      (e[28] = w),
      (e[29] = B))
    : (B = e[29]);
  let V;
  return (
    e[30] !== z ||
    e[31] !== B ||
    e[32] !== F ||
    e[33] !== I ||
    e[34] !== L ||
    e[35] !== R
      ? ((V = (0, j.jsxs)(x, { title: P, children: [F, I, L, R, z, B] })),
        (e[30] = z),
        (e[31] = B),
        (e[32] = F),
        (e[33] = I),
        (e[34] = L),
        (e[35] = R),
        (e[36] = V))
      : (V = e[36]),
    V
  );
}
async function D(e) {
  let { signal: t } = e;
  return (await C(!1))
    ? { reauthenticate: !0 }
    : {
        reauthenticate: !1,
        token: (
          await c.safePost(`/accounts/mfa/user/request_mfa_token_in_house`, {
            signal: t,
          })
        ).state_token,
      };
}
function O(e, t) {
  let n = t.get(`factor`) === `passkey`,
    r = new URL(n ? `/passkey-enroll` : `/totp_enroll`, _().auth.loginWebUrl);
  r.search = new URLSearchParams({
    origin_app_name: t.get(`app`) ?? `ChatGPT`,
    mfa_token: e,
  }).toString();
  let i = t.get(`redirect_path`);
  i && r.searchParams.set(`redirect_path`, i);
  let a = t.get(`mfa_source`);
  return (!n && a && r.searchParams.set(`mfa_source`, a), r.toString());
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = v()),
      y(),
      (A = u()),
      i(),
      s(),
      o(),
      l(),
      a(),
      d(),
      h(),
      b(),
      w(),
      (j = m()));
  }))();
}
M();
export { E as BrowserMfaEnrollPage };
//# sourceMappingURL=enroll-page-ace893bfdaed.js.map
