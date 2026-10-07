import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  M5 as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  UPt as c,
  Y5t as l,
  YPt as u,
  _7t as d,
  cfn as f,
  eln as p,
  f7t as m,
  m7t as h,
  n7t as g,
  sfn as _,
  vtt as v,
  y7t as y,
} from "./app-shared-122c56612a72.js";
import {
  Gkt as b,
  Kkt as x,
  Ukt as S,
  Wkt as C,
  nZt as w,
  qkt as T,
  tZt as E,
} from "./app-initial-69cd8dbddec5.js";
import { n as D, t as O } from "./persona-15c8dee345c3.js";
function k() {
  let e = (0, M.c)(7),
    n = h(t),
    r = y(C),
    { pathname: i } = g();
  if (!r?.required || r.loading || i === `/onboarding`) return null;
  if (r.accountError) {
    let t, r;
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, P.jsx)(a, {
          id: `healthcareVerificationPage.workspaceVerificationStatusError`,
          defaultMessage: `We couldn’t check your verification status`,
          description: `Error shown when the clinician workspace verification requirements cannot be loaded`,
        })),
        (r = (0, P.jsx)(a, {
          id: `healthcareVerificationPage.workspaceVerificationStatusRetry`,
          defaultMessage: `Retry`,
          description: `Button to retry loading clinician workspace verification requirements`,
        })),
        (e[0] = t),
        (e[1] = r))
      : ((t = e[0]), (r = e[1]));
    let i;
    return (
      e[2] === n
        ? (i = e[3])
        : ((i = (0, P.jsx)(E, {
            type: `error`,
            content: t,
            primaryCtaText: r,
            onPrimaryCtaClick: () => T(n),
          })),
          (e[2] = n),
          (e[3] = i)),
      i
    );
  }
  let o = `${r.identity.accountId}:${r.identity.userId}`,
    s;
  return (
    e[4] !== o || e[5] !== r.identity
      ? ((s = (0, P.jsx)(A, { identity: r.identity }, o)),
        (e[4] = o),
        (e[5] = r.identity),
        (e[6] = s))
      : (s = e[6]),
    s
  );
}
function A(e) {
  let n = (0, M.c)(13),
    { identity: r } = e,
    i = h(t),
    o = d(b, r),
    { refetch: s } = d(S, r),
    { accountId: c, userId: l } = r,
    f = o !== `closed`,
    p,
    m;
  (n[0] !== c || n[1] !== f || n[2] !== s || n[3] !== i || n[4] !== l
    ? ((p = () => {
        if (!f) return;
        let e = !1,
          t = () => {
            i.set(b, { accountId: c, userId: l }, `closed`);
          },
          n = () => {
            e ||
              (t(),
              i.get(u).danger(
                (0, P.jsx)(a, {
                  id: `healthcareVerificationPage.workspaceVerificationStartError`,
                  defaultMessage: `We couldn’t start identity verification. Please try again.`,
                  description: `Error shown when Persona identity verification cannot start inside a provisional clinician workspace`,
                }),
                {
                  errorAnalytics: {
                    toastId: `healthcareVerificationPage.workspaceVerificationStartError`,
                  },
                },
              ));
          };
        i.set(b, { accountId: c, userId: l }, `loading`);
        let r = D({
          accountId: c,
          onLoad: () => {
            i.set(b, { accountId: c, userId: l }, `open`);
          },
          onComplete: () => {
            (t(), s());
          },
          onCancel: t,
          onError: n,
        });
        return () => {
          ((e = !0), r(), t());
        };
      }),
      (m = [c, f, s, i, l]),
      (n[0] = c),
      (n[1] = f),
      (n[2] = s),
      (n[3] = i),
      (n[4] = l),
      (n[5] = p),
      (n[6] = m))
    : ((p = n[5]), (m = n[6])),
    (0, N.useEffect)(p, m));
  let g = o === `loading`,
    _;
  n[7] === i ? (_ = n[8]) : ((_ = () => T(i)), (n[7] = i), (n[8] = _));
  let v;
  return (
    n[9] !== f || n[10] !== g || n[11] !== _
      ? ((v = (0, P.jsx)(j, { isOpen: f, isLoading: g, onVerify: _ })),
        (n[9] = f),
        (n[10] = g),
        (n[11] = _),
        (n[12] = v))
      : (v = n[12]),
    v
  );
}
function j(e) {
  let t = (0, M.c)(8),
    { isOpen: n, isLoading: o, onVerify: s } = e,
    c,
    l,
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, P.jsx)(r, {})),
      (l = (0, P.jsx)(a, {
        id: `healthcareVerificationPage.workspaceVerificationTitle`,
        defaultMessage: `Verify your identity to start chatting`,
        description: `Heading above the composer explaining identity verification is required in a provisional clinician workspace`,
      })),
      (u = (0, P.jsx)(a, {
        id: `healthcareVerificationPage.workspaceVerificationDescription`,
        defaultMessage: `Complete verification with Persona before sending your first message.`,
        description: `Explains that Persona verification must complete before a clinician can send a message`,
      })),
      (t[0] = c),
      (t[1] = l),
      (t[2] = u))
    : ((c = t[0]), (l = t[1]), (u = t[2]));
  let d;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, P.jsx)(a, {
        id: `healthcareVerificationPage.workspaceVerificationCta`,
        defaultMessage: `Verify`,
        description: `Button that opens Persona verification to unlock a clinician's message composer`,
      })),
      (t[3] = d))
    : (d = t[3]);
  let f;
  return (
    t[4] !== o || t[5] !== n || t[6] !== s
      ? ((f = (0, P.jsx)(E, {
          variant: `announcement`,
          icon: c,
          title: l,
          content: u,
          customCtas: (0, P.jsx)(i, {
            type: `button`,
            size: `dialog`,
            disabled: n,
            loading: o,
            onClick: s,
            children: d,
          }),
        })),
        (t[4] = o),
        (t[5] = n),
        (t[6] = s),
        (t[7] = f))
      : (f = t[7]),
    f
  );
}
var M, N, P;
function F() {
  return (F = e(() => {
    ((M = _()),
      m(),
      (N = f()),
      o(),
      l(),
      w(),
      s(),
      v(),
      c(),
      n(),
      x(),
      O(),
      (P = p()));
  }))();
}
F();
export { k as DeferredClinicianVerificationBanner };
//# sourceMappingURL=deferred-verification-banner-f56e3e485212.js.map
