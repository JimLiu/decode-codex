import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Bvt as n,
  D$ as r,
  FG as i,
  Gvt as a,
  L7t as o,
  ME as s,
  Nin as c,
  Oin as l,
  P$ as u,
  PE as d,
  PG as f,
  Y5t as p,
  Zft as m,
  _7t as h,
  cdn as g,
  cft as _,
  ckt as v,
  eln as y,
  f7t as b,
  i7t as x,
  ldn as S,
  mkt as C,
  sfn as w,
  y7t as T,
} from "./app-shared-122c56612a72.js";
import { IAn as E, RAn as D } from "./app-initial-69cd8dbddec5.js";
import { n as O, t as k } from "./page-layout-6151cc34cfc5.js";
import { n as A, t as j } from "./age-verification-session-cf1c5dae800e.js";
var M;
function N() {
  return (N = e(() => {
    (b(),
      C(),
      D(),
      a(),
      _(),
      u(),
      A(),
      g(),
      (M = o(r, (e) => ({ phase: `loading` }), {
        onMount: (e, t) => {
          let r = t.key,
            i = t.get(v),
            a = new AbortController(),
            o = t.query.snapshot(E),
            s = !1,
            c = !1,
            l,
            u = () => !s && t.get(v) === i && t.get(m) === r.accountId;
          async function d() {
            if (!u() || c) return;
            ((c = !0), e({ phase: `loading` }));
            let i = !1;
            try {
              i = (
                await n.safeGet(`/settings/age_verification_enabled`, {
                  additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
                  signal: a.signal,
                })
              ).enabled;
            } catch (e) {
              u() &&
                S.error(`Failed to fetch age verification feature status`, {
                  safe: {},
                  sensitive: { error: e },
                });
            }
            if (!u()) {
              c = !1;
              return;
            }
            if (!i) {
              (e({ phase: `redirect` }), (c = !1));
              return;
            }
            let s = !1;
            try {
              if (
                (await o.cancel(),
                await o.invalidate({ refetchType: `none` }),
                !u())
              ) {
                c = !1;
                return;
              }
              s = (await o.fetch()).has_verified_age_or_dob === !0;
            } catch (e) {
              u() &&
                S.error(`Failed to fetch age verification status`, {
                  safe: {},
                  sensitive: { error: e },
                });
            }
            if (!u()) {
              c = !1;
              return;
            }
            if (s) {
              (e({ phase: `redirect` }), (c = !1));
              return;
            }
            ((c = !1),
              l?.dispose(),
              (l = j(t, r, (t) => {
                t.phase === `loading`
                  ? e({ phase: `active` })
                  : t.phase === `canceled` || t.phase === `error`
                    ? e({
                        ...t,
                        retry: () => {
                          d();
                        },
                      })
                    : e(t);
              })),
              l.start(),
              S.info(`chatgpt.web.verifyAge.startPersonaAgeVerificationFlow`));
          }
          let f = () => {
              ((s = !0),
                a.abort(),
                o.cancel(),
                l?.dispose(),
                (l = void 0),
                e({ phase: `loading` }));
            },
            p = t.watch((e) => {
              e.get(v) !== i && f();
            });
          return (
            d(),
            () => {
              (p(), f());
            }
          );
        },
      })));
  }))();
}
function P() {
  let e = (0, R.c)(3),
    { userId: t } = i(),
    n = T(m),
    r;
  return (
    e[0] !== n || e[1] !== t
      ? ((r =
          t == null || n == null
            ? (0, z.jsx)(I, { state: { phase: `loading` } })
            : (0, z.jsx)(F, { accountId: n, userId: t }, `${t}:${n}`)),
        (e[0] = n),
        (e[1] = t),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
function F(e) {
  let n = (0, R.c)(5),
    { accountId: r, userId: i } = e,
    a;
  n[0] !== r || n[1] !== i
    ? ((a = { accountId: r, userId: i }), (n[0] = r), (n[1] = i), (n[2] = a))
    : (a = n[2]);
  let o = h(M, a),
    s;
  return (
    n[3] === o
      ? (s = n[4])
      : ((s =
          o.phase === `redirect`
            ? (0, z.jsx)(t, { to: `/settings/account`, replace: !0 })
            : (0, z.jsx)(I, { state: o })),
        (n[3] = o),
        (n[4] = s)),
    s
  );
}
function I(e) {
  let t = (0, R.c)(18),
    { state: n } = e,
    r = x(),
    i = n.phase === `error` || n.phase === `refresh-error`,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, z.jsx)(c, {
        id: `ageVerification.title`,
        defaultMessage: `Verify your age`,
        description: `Heading of the authenticated age verification page that opens Persona to verify a ChatGPT user's age`,
      })),
      (t[0] = a))
    : (a = t[0]);
  let o = i ? `alert` : `status`,
    l;
  t[1] === n.phase
    ? (l = t[2])
    : ((l = (0, z.jsx)(L, { phase: n.phase })), (t[1] = n.phase), (t[2] = l));
  let u;
  t[3] !== o || t[4] !== l
    ? ((u = (0, z.jsx)(`p`, { role: o, children: l })),
      (t[3] = o),
      (t[4] = l),
      (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] !== n.phase || t[7] !== n.retry
    ? ((d = n.retry
        ? (0, z.jsx)(s, {
            color: `primary`,
            onClick: n.retry,
            size: `auth`,
            type: `button`,
            children:
              n.phase === `pending`
                ? (0, z.jsx)(c, {
                    id: `ageVerification.checkAgain`,
                    defaultMessage: `Check again`,
                    description: `Button on the age verification page that checks the server for a submitted Persona verification result without opening another verification`,
                  })
                : (0, z.jsx)(c, {
                    id: `ageVerification.retry`,
                    defaultMessage: `Try again`,
                    description: `Button on the age verification page that retries a failed or canceled verification step, or retries refreshing the account after submission`,
                  }),
          })
        : null),
      (t[6] = n.phase),
      (t[7] = n.retry),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === r
    ? (f = t[10])
    : ((f = () => {
        r(`/settings/account`, { replace: !0 });
      }),
      (t[9] = r),
      (t[10] = f));
  let p;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, z.jsx)(c, {
        id: `ageVerification.returnToAccount`,
        defaultMessage: `Return to Account settings`,
        description: `Button on the authenticated age verification page that closes any active Persona session and returns to the user's Account settings`,
      })),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] === f
    ? (m = t[13])
    : ((m = (0, z.jsx)(s, {
        onClick: f,
        type: `button`,
        color: `secondary`,
        size: `auth`,
        children: p,
      })),
      (t[12] = f),
      (t[13] = m));
  let h;
  return (
    t[14] !== u || t[15] !== d || t[16] !== m
      ? ((h = (0, z.jsxs)(k, {
          showFooter: !1,
          title: a,
          children: [u, d, m],
        })),
        (t[14] = u),
        (t[15] = d),
        (t[16] = m),
        (t[17] = h))
      : (h = t[17]),
    h
  );
}
function L(e) {
  let t = (0, R.c)(6),
    { phase: n } = e;
  switch (n) {
    case `error`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, z.jsx)(c, {
              id: `ageVerification.failed`,
              defaultMessage: `We couldn’t start age verification`,
              description: `Retryable error on the authenticated age verification page when opening Persona fails; no age verification is claimed to have completed`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `refresh-error`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, z.jsx)(c, {
              id: `ageVerification.refreshFailed`,
              defaultMessage: `Your verification was submitted, but we couldn’t refresh your account`,
              description: `Retryable error after Persona submission when ChatGPT could not refresh age status; retry checks the account without starting another verification`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `canceled`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, z.jsx)(c, {
              id: `ageVerification.canceled`,
              defaultMessage: `Age verification was canceled`,
              description: `Status on the authenticated age verification page after the user closes Persona without submitting; the user can retry or return to Account settings`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `pending`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, z.jsx)(c, {
              id: `ageVerification.pending`,
              defaultMessage: `Your verification was submitted. Check again for an updated account status`,
              description: `Status after Persona submission when the server has not yet confirmed verified age; this does not promise approval or an account status change`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `active`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, z.jsx)(c, {
              id: `ageVerification.active`,
              defaultMessage: `Complete your age verification with Persona`,
              description: `Instruction on the authenticated age verification page while the Persona identity verification dialog is open or loading; Persona is the provider name`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `loading`:
    case `refreshing`:
    case `redirect`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, z.jsx)(c, {
              id: `ageVerification.checking`,
              defaultMessage: `Checking your account…`,
              description: `Loading status while the age verification page checks server eligibility or refreshes the account after Persona submission`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
  }
}
var R, z;
function B() {
  return (B = e(() => {
    ((R = w()), b(), l(), p(), f(), _(), d(), O(), N(), (z = y()));
  }))();
}
B();
export { P as VerifyAgePage };
//# sourceMappingURL=verify-age-page-2719bc47e352.js.map
