import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Din as n,
  FG as r,
  Hdn as i,
  LE as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  PG as u,
  RE as d,
  Rdn as f,
  Rin as p,
  Uz as m,
  Y5t as h,
  _7t as g,
  _Yt as _,
  ajt as ee,
  cNt as v,
  cdn as y,
  cfn as b,
  cjt as te,
  dYt as ne,
  eln as re,
  f7t as ie,
  gYt as x,
  gn as ae,
  hn as oe,
  i7t as se,
  jjt as ce,
  kjt as le,
  ldn as ue,
  n7t as de,
  njt as fe,
  sNt as pe,
  sfn as me,
  uYt as S,
  udn as C,
} from "./app-shared-122c56612a72.js";
import { Yln as w, qln as he } from "./app-initial-69cd8dbddec5.js";
import { n as ge, t as _e } from "./client-d1fa5314848a.js";
import { n as ve, t as ye } from "./phone-number-input-8bb61c0f730d.js";
import {
  i as be,
  n as xe,
  r as Se,
  t as Ce,
} from "./recommendation-status-5237b1b78546.js";
import { n as we, t as Te } from "./page-layout-6151cc34cfc5.js";
import { n as Ee, t as De } from "./parsePhoneNumber-1c038b3a80d8.js";
import { a as Oe, n as ke, r as Ae, t as je } from "./session-f0cd1a4fc4ca.js";
function Me(e) {
  let t = new URLSearchParams(e.search),
    n = T(t.get(`entry`));
  (t.delete(`mfa_sms_enrollment`), n != null && t.delete(`entry`));
  let r = t.toString();
  return {
    source: n,
    returnTo: {
      pathname:
        n === `security-recommendations` || n === `post-totp`
          ? `/settings/security`
          : e.pathname,
      search: r ? `?${r}` : ``,
      hash: e.hash,
    },
  };
}
function Ne(e) {
  return e?.mfa_enabled_v2 === !0 && e.show_sms && e.factors.sms.length === 0;
}
function Pe(e, t, n) {
  if (!e?.trim() || !t || !Ne(t) || n?.advanced_protection_mode_enabled !== !1)
    return !1;
  let { totp: r, passkeys: i, push_auth: a } = t.factors;
  return r.length === 1 && i.length === 0 && a == null;
}
function T(e) {
  switch (e) {
    case `beacon`:
    case `security-recommendations`:
    case `post-totp`:
      return e;
    case null:
      return null;
    default:
      return null;
  }
}
function E(e) {
  let t = (0, Ie.c)(12),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let {
      initialStep: i,
      initialChallenge: a,
      initialReauthenticationReason: o,
    } = n,
    s = r(),
    c = de(),
    l;
  t[2] === c ? (l = t[3]) : ((l = Me(c)), (t[2] = c), (t[3] = l));
  let u = l,
    d = `${s.accountId}:${s.userId}:${u.source ?? `legacy`}`,
    f;
  return (
    t[4] !== s ||
    t[5] !== u ||
    t[6] !== a ||
    t[7] !== o ||
    t[8] !== i ||
    t[9] !== c ||
    t[10] !== d
      ? ((f = (0, O.jsx)(
          Fe,
          {
            auth: s,
            entry: u,
            location: c,
            initialStep: i,
            initialChallenge: a,
            initialReauthenticationReason: o,
          },
          d,
        )),
        (t[4] = s),
        (t[5] = u),
        (t[6] = a),
        (t[7] = o),
        (t[8] = i),
        (t[9] = c),
        (t[10] = d),
        (t[11] = f))
      : (f = t[11]),
    f
  );
}
function Fe(e) {
  let n = (0, Ie.c)(93),
    {
      auth: r,
      entry: i,
      location: c,
      initialStep: l,
      initialChallenge: u,
      initialReauthenticationReason: d,
    } = e,
    f = u === void 0 ? null : u,
    m = d === void 0 ? null : d,
    h = p(),
    v = se(),
    y = _(),
    { accountId: b, email: te, isLoading: re, userId: ie } = r,
    { data: x, isPending: oe, error: ce } = g(fe, b),
    de = je(ie),
    me = ge(b ?? ``),
    S = i.source != null,
    C;
  i.source === `beacon`
    ? (C = `sms_homepage_beacon`)
    : i.source === `security-recommendations`
      ? (C = `security_recommendations`)
      : i.source === `post-totp`
        ? (C = `post_totp`)
        : new URLSearchParams(c.search).has(`entry`) ||
          (C = `email_mfa_sms_nudge`);
  let w;
  n[0] === x?.features
    ? (w = n[1])
    : ((w = x?.features?.includes(`mfa`)), (n[0] = x?.features), (n[1] = w));
  let _e = w === !0,
    {
      data: ve,
      isPending: be,
      isFetchedAfterMount: Ce,
      error: we,
    } = ne({
      ...de,
      staleTime: 0,
      refetchOnMount: S ? `always` : void 0,
      enabled: _e,
    }),
    {
      data: De,
      isFetchedAfterMount: ke,
      error: Me,
    } = ne({
      ...me.protection,
      staleTime: 0,
      refetchOnMount: `always`,
      refetchOnWindowFocus: !1,
      enabled: S && b != null,
    }),
    [T, E] = (0, D.useState)(
      l ?? (i.source === `security-recommendations` ? `phone` : `intro`),
    ),
    [Fe, Re] = (0, D.useState)(``),
    [A, ze] = (0, D.useState)(``),
    [j, Be] = (0, D.useState)(f),
    [M, Ve] = (0, D.useState)(m),
    [N, P] = (0, D.useState)(null),
    [He, Ue] = (0, D.useState)(!1),
    [F, We] = (0, D.useState)(!1),
    I = (0, D.useRef)(null),
    L,
    R;
  (n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = () => () => I.current?.abort()), (R = []), (n[2] = L), (n[3] = R))
    : ((L = n[2]), (R = n[3])),
    (0, D.useEffect)(L, R));
  let z = i.returnTo,
    B = Ee(Fe),
    V = T === `phone` ? pe().auth.smsMfaRegions : null,
    Ge = V == null ? [] : Se(V.sms, V.whatsapp),
    H = Ge.length === 0,
    U = B?.country,
    W = U && V?.whatsapp.includes(U) ? `whatsapp` : `sms`,
    Ke =
      B?.isValid() &&
      U != null &&
      (V?.sms.includes(U) || V?.whatsapp.includes(U)),
    qe;
  n[4] !== z || n[5] !== v
    ? ((qe = () => {
        v(z, { replace: !0 });
      }),
      (n[4] = z),
      (n[5] = v),
      (n[6] = qe))
    : (qe = n[6]);
  let G = qe,
    Je;
  n[7] !== G || n[8] !== T
    ? ((Je = () => {
        (ue.info(`email_mfa_sms_enrollment.dismissed`, {
          safe: { reason: `user`, step: T },
        }),
          G());
      }),
      (n[7] = G),
      (n[8] = T),
      (n[9] = Je))
    : (Je = n[9]);
  let K = Je,
    Ye = (e) => {
      if (I.current) return Promise.resolve();
      let t = new AbortController();
      return (
        (I.current = t),
        We(!0),
        P(null),
        Ue(!1),
        (async () => {
          try {
            if (e === `reauthenticate`)
              (ue.info(`email_mfa_sms_enrollment.reauthentication_started`, {
                safe: { reason: M },
              }),
                (await Oe(window.location.href, t.signal)) || P(0));
            else if (e === `enroll`) {
              if (!Ke || !B) return;
              let e = await ee.safePost(`/accounts/mfa/enroll`, {
                  requestBody: {
                    factor_type: `sms`,
                    phone_number: B.number,
                    phone_verification_channel: W,
                    source: C,
                  },
                  signal: t.signal,
                }),
                n = Le.safeParse(e);
              if (!n.success) {
                P(0);
                return;
              }
              (Be({
                phoneNumber: B.number,
                sessionId: n.data.session_id,
                factorId: n.data.factor.id,
              }),
                ze(``),
                E(`verification`));
            } else if (j != null && e === `activate`) {
              if (!/^\d{6}$/.test(A)) return;
              (await ee.safePost(`/accounts/mfa/user/activate_enrollment`, {
                requestBody: {
                  factor_type: `sms`,
                  session_id: j.sessionId,
                  code: A,
                  source: C,
                },
                signal: t.signal,
              }),
                E(`success`),
                await Promise.all([
                  y.invalidateQueries({ queryKey: de.queryKey }),
                  y.invalidateQueries({ queryKey: me.mfa.queryKey }),
                  y.invalidateQueries({ queryKey: xe(b ?? ``, ie).queryKey }),
                ]));
            } else
              j != null &&
                e === `resend` &&
                (await ee.safePost(
                  `/accounts/mfa/user/sms/resend_otp_for_enrollment`,
                  {
                    requestBody: {
                      factor_id: j.factorId,
                      session_id: j.sessionId,
                    },
                    signal: t.signal,
                  },
                ),
                Ue(!0));
          } catch (n) {
            let r = n;
            if (t.signal.aborted) return;
            r instanceof le &&
            r.status === 400 &&
            r.message.includes(`No pwd_auth_time claim in jwt`)
              ? (ue.info(`email_mfa_sms_enrollment.dismissed`, {
                  safe: { reason: `missing_recent_login_claim`, step: T },
                }),
                G())
              : Ae(r)
                ? Ve(e === `resend` ? `resend` : `enrollment`)
                : P(r instanceof le ? r.status : 0);
          }
        })().finally(() => {
          (I.current === t && (I.current = null), t.signal.aborted || We(!1));
        })
      );
    };
  if (b == null) {
    let e = `/auth/login?next=${encodeURIComponent(c.pathname + c.search + c.hash)}`,
      r;
    return (
      n[10] === e
        ? (r = n[11])
        : ((r = (0, O.jsx)(t, { to: e, replace: !0 })),
          (n[10] = e),
          (n[11] = r)),
      r
    );
  }
  let Xe =
      T !== `success` && (oe || (S && (re || !ke)) || (_e && (S ? !Ce : be))),
    Ze = ce != null || we != null || (S && Me != null),
    Qe = S ? Pe(te, ve, De) : Ne(ve);
  if (T !== `success` && !Xe && (Ze || !_e || !Qe)) {
    let e;
    return (
      n[12] === z
        ? (e = n[13])
        : ((e = (0, O.jsx)(t, { to: z, replace: !0 })),
          (n[12] = z),
          (n[13] = e)),
      e
    );
  }
  let q = i.source === `post-totp`,
    J = k.introTitle,
    Y = k.introDescription;
  (i.source === `beacon`
    ? ((J = k.beaconIntroTitle), (Y = k.beaconIntroDescription))
    : q && ((J = k.postTotpIntroTitle), (Y = k.postTotpIntroDescription)),
    M
      ? ((J = k.confirmIdentityTitle),
        (Y =
          M === `resend`
            ? k.confirmIdentityForResendDescription
            : k.confirmIdentityForEnrollmentDescription))
      : T === `success`
        ? ((J = k.successTitle), (Y = k.successDescription))
        : T === `verification`
          ? ((J = k.verificationTitle), (Y = k.verificationDescription))
          : T === `phone` && ((J = k.phoneTitle), (Y = k.phoneDescription)));
  let X;
  if (M) {
    let e;
    n[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(s, { ...k.confirmIdentity })), (n[14] = e))
      : (e = n[14]);
    let t;
    n[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, O.jsx)(s, { ...k.notNow })), (n[15] = t))
      : (t = n[15]);
    let r;
    (n[16] !== K || n[17] !== F
      ? ((r = (0, O.jsx)(o, {
          type: `button`,
          color: `outlineSurface`,
          size: `auth`,
          disabled: F,
          onClick: K,
          children: t,
        })),
        (n[16] = K),
        (n[17] = F),
        (n[18] = r))
      : (r = n[18]),
      (X = (0, O.jsxs)(`div`, {
        className: `flex w-full flex-col gap-3`,
        children: [
          (0, O.jsx)(o, {
            autoFocus: !0,
            type: `button`,
            color: `primary`,
            size: `auth`,
            disabled: F,
            onClick: () => {
              Ye(`reauthenticate`);
            },
            children: e,
          }),
          r,
        ],
      })));
  } else if (T === `success`) {
    let e;
    n[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(s, { ...k.continueToChatGpt })), (n[19] = e))
      : (e = n[19]);
    let t;
    (n[20] === G
      ? (t = n[21])
      : ((t = (0, O.jsx)(o, {
          autoFocus: !0,
          type: `button`,
          color: `primary`,
          size: `auth`,
          onClick: G,
          children: e,
        })),
        (n[20] = G),
        (n[21] = t)),
      (X = t));
  } else if (T === `phone`) {
    let e;
    n[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(`label`, {
          className: `sr-only`,
          htmlFor: `browser-mfa-phone-number`,
          children: (0, O.jsx)(s, { ...k.phoneNumber }),
        })),
        (n[22] = e))
      : (e = n[22]);
    let t;
    n[23] === h
      ? (t = n[24])
      : ((t = h.formatMessage({
          id: `browser.auth.mfa.phonePlaceholder.national`,
          defaultMessage: `Phone number`,
          description: `Neutral placeholder for the national phone-number field on the fullscreen text-message MFA enrollment step. The separate country selector supplies the international dialing code.`,
        })),
        (n[23] = h),
        (n[24] = t));
    let r;
    n[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (e) => {
          (Re(e), P(null));
        }),
        (n[25] = r))
      : (r = n[25]);
    let i;
    n[26] === H
      ? (i = n[27])
      : ((i = H
          ? (0, O.jsx)(`p`, {
              role: `alert`,
              className: `text-sm text-danger`,
              children: (0, O.jsx)(s, {
                id: `browser.auth.mfa.smsUnavailable`,
                defaultMessage: `Text-message setup is unavailable right now. Please return to ChatGPT and try again later`,
                description: `Error when no SMS or WhatsApp delivery regions are available for MFA enrollment`,
              }),
            })
          : null),
        (n[26] = H),
        (n[27] = i));
    let a;
    n[28] === W
      ? (a = n[29])
      : ((a =
          W === `whatsapp`
            ? (0, O.jsx)(`p`, {
                className: `text-sm text-secondary`,
                children: (0, O.jsx)(s, { ...k.whatsAppOnly }),
              })
            : null),
        (n[28] = W),
        (n[29] = a));
    let c = F || !Ke,
      l = W === `whatsapp` ? k.sendCodeViaWhatsApp : k.continue,
      u;
    n[30] === l
      ? (u = n[31])
      : ((u = (0, O.jsx)(s, { ...l })), (n[30] = l), (n[31] = u));
    let d;
    n[32] !== c || n[33] !== u
      ? ((d = (0, O.jsx)(o, {
          type: `submit`,
          color: `primary`,
          size: `auth`,
          disabled: c,
          children: u,
        })),
        (n[32] = c),
        (n[33] = u),
        (n[34] = d))
      : (d = n[34]);
    let f;
    n[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, O.jsx)(s, { ...k.cancel })), (n[35] = f))
      : (f = n[35]);
    let p;
    (n[36] !== K || n[37] !== F
      ? ((p = (0, O.jsx)(o, {
          type: `button`,
          color: `outlineSurface`,
          size: `auth`,
          disabled: F,
          onClick: K,
          children: f,
        })),
        (n[36] = K),
        (n[37] = F),
        (n[38] = p))
      : (p = n[38]),
      (X = (0, O.jsxs)(`form`, {
        className: `flex w-full flex-col gap-3`,
        onSubmit: (e) => {
          (e.preventDefault(), Ye(`enroll`));
        },
        children: [
          (0, O.jsxs)(`div`, {
            children: [
              e,
              (0, O.jsx)(
                ye,
                {
                  id: `browser-mfa-phone-number`,
                  autoFocus: !0,
                  variant: `auth`,
                  name: `phone_number`,
                  autoComplete: `tel`,
                  countries: Ge,
                  placeholder: t,
                  value: Fe,
                  disabled: F,
                  onChange: r,
                },
                `phone`,
              ),
            ],
          }),
          i,
          !H && B?.isValid() && !Ke
            ? (0, O.jsx)(`p`, {
                role: `alert`,
                className: `text-sm text-danger`,
                children: (0, O.jsx)(s, {
                  id: `browser.auth.mfa.smsRegionUnsupported`,
                  defaultMessage: `Text-message setup isn’t available for this country code`,
                  description: `Error when a valid phone number is outside the configured SMS and WhatsApp MFA delivery regions`,
                }),
              })
            : null,
          a,
          d,
          p,
        ],
      })));
  } else if (T === `verification`) {
    let e = (e) => {
        (e.preventDefault(), Ye(`activate`));
      },
      t;
    n[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, O.jsx)(`span`, {
          className: `sr-only`,
          children: (0, O.jsx)(s, { ...k.verificationCode }),
        })),
        (n[39] = t))
      : (t = n[39]);
    let r = N != null,
      i;
    n[40] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (e) => {
          (ze(e.target.value.replace(/\D/g, ``).slice(0, 6)), P(null));
        }),
        (n[40] = i))
      : (i = n[40]);
    let a;
    n[41] !== A || n[42] !== F || n[43] !== r
      ? ((a = (0, O.jsxs)(`label`, {
          children: [
            t,
            (0, O.jsx)(
              he,
              {
                autoFocus: !0,
                variant: `auth`,
                name: `verification_code`,
                autoComplete: `one-time-code`,
                inputMode: `numeric`,
                value: A,
                disabled: F,
                "aria-invalid": r,
                onChange: i,
              },
              `verification`,
            ),
          ],
        })),
        (n[41] = A),
        (n[42] = F),
        (n[43] = r),
        (n[44] = a))
      : (a = n[44]);
    let c = F || A.length !== 6,
      l;
    n[45] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, O.jsx)(s, { ...k.continue })), (n[45] = l))
      : (l = n[45]);
    let u;
    n[46] === c
      ? (u = n[47])
      : ((u = (0, O.jsx)(o, {
          type: `submit`,
          color: `primary`,
          size: `auth`,
          disabled: c,
          children: l,
        })),
        (n[46] = c),
        (n[47] = u));
    let d = () => {
        Ye(`resend`);
      },
      f;
    n[48] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, O.jsx)(s, { ...k.resendCode })), (n[48] = f))
      : (f = n[48]);
    let p;
    n[49] !== F || n[50] !== d
      ? ((p = (0, O.jsx)(o, {
          type: `button`,
          color: `outlineSurface`,
          size: `auth`,
          disabled: F,
          onClick: d,
          children: f,
        })),
        (n[49] = F),
        (n[50] = d),
        (n[51] = p))
      : (p = n[51]);
    let m, h;
    n[52] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = () => {
          (E(`phone`), P(null), Ue(!1));
        }),
        (h = (0, O.jsx)(s, { ...k.back })),
        (n[52] = m),
        (n[53] = h))
      : ((m = n[52]), (h = n[53]));
    let g;
    n[54] === F
      ? (g = n[55])
      : ((g = (0, O.jsx)(o, {
          type: `button`,
          color: `outlineSurface`,
          size: `auth`,
          disabled: F,
          onClick: m,
          children: h,
        })),
        (n[54] = F),
        (n[55] = g));
    let _;
    (n[56] !== a || n[57] !== u || n[58] !== p || n[59] !== g || n[60] !== e
      ? ((_ = (0, O.jsxs)(`form`, {
          className: `flex w-full flex-col gap-3`,
          onSubmit: e,
          children: [a, u, p, g],
        })),
        (n[56] = a),
        (n[57] = u),
        (n[58] = p),
        (n[59] = g),
        (n[60] = e),
        (n[61] = _))
      : (_ = n[61]),
      (X = _));
  } else {
    let e;
    n[62] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = () => E(`phone`)), (n[62] = e))
      : (e = n[62]);
    let t;
    n[63] === q
      ? (t = n[64])
      : ((t = (0, O.jsx)(o, {
          type: `button`,
          color: `primary`,
          size: `auth`,
          onClick: e,
          children: q
            ? (0, O.jsx)(s, { ...k.addBackupMethod })
            : (0, O.jsx)(s, { ...k.setupTextMessages }),
        })),
        (n[63] = q),
        (n[64] = t));
    let r;
    n[65] === q
      ? (r = n[66])
      : ((r = q
          ? (0, O.jsx)(s, { ...k.notNow })
          : (0, O.jsx)(s, { ...k.continueToChatGpt })),
        (n[65] = q),
        (n[66] = r));
    let i;
    n[67] !== K || n[68] !== r
      ? ((i = (0, O.jsx)(o, {
          type: `button`,
          color: `outlineSurface`,
          size: `auth`,
          onClick: K,
          children: r,
        })),
        (n[67] = K),
        (n[68] = r),
        (n[69] = i))
      : (i = n[69]);
    let a;
    (n[70] !== t || n[71] !== i
      ? ((a = (0, O.jsxs)(`div`, {
          className: `flex w-full flex-col gap-3`,
          children: [t, i],
        })),
        (n[70] = t),
        (n[71] = i),
        (n[72] = a))
      : (a = n[72]),
      (X = a));
  }
  let Z;
  if (N === 429) {
    let e;
    (n[73] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(s, {
          id: `mfa.sms.tooManyRequests`,
          defaultMessage: `You’ve sent too many requests. Please try again later`,
          description: `Error when the SMS MFA service limits verification attempts or messages`,
        })),
        (n[73] = e))
      : (e = n[73]),
      (Z = e));
  } else if (N === 409) {
    let e;
    (n[74] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(s, {
          id: `mfa.sms.phoneNumberInUse`,
          defaultMessage: `This phone number is already in use`,
          description: `Error when an MFA enrollment phone number is already attached to an account`,
        })),
        (n[74] = e))
      : (e = n[74]),
      (Z = e));
  } else if (N === 403 && T !== `verification`) {
    let e;
    (n[75] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(s, {
          id: `mfa.sms.phoneNumberNotAllowed`,
          defaultMessage: `You’re not allowed to send a code to this phone number. Please try a different phone number`,
          description: `Error when the SMS MFA service refuses delivery to the selected phone number`,
        })),
        (n[75] = e))
      : (e = n[75]),
      (Z = e));
  } else {
    let e;
    (n[76] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(s, {
          id: `browser.auth.mfa.smsFailed`,
          defaultMessage: `We couldn’t complete that request. Check your details and try again`,
          description: `Inline error after an SMS MFA enrollment, verification, resend, or reauthentication request fails`,
        })),
        (n[76] = e))
      : (e = n[76]),
      (Z = e));
  }
  let Q;
  n[77] !== q || n[78] !== M || n[79] !== T || n[80] !== J
    ? ((Q =
        q && T === `intro` && !M
          ? (0, O.jsxs)(`span`, {
              className: `flex flex-col items-center gap-5`,
              children: [(0, O.jsx)(a, { asset: ae }), (0, O.jsx)(s, { ...J })],
            })
          : (0, O.jsx)(s, { ...J })),
      (n[77] = q),
      (n[78] = M),
      (n[79] = T),
      (n[80] = J),
      (n[81] = Q))
    : (Q = n[81]);
  let $;
  n[82] !== j?.phoneNumber ||
  n[83] !== X ||
  n[84] !== Y ||
  n[85] !== Xe ||
  n[86] !== Z ||
  n[87] !== N ||
  n[88] !== He
    ? (($ = Xe
        ? (0, O.jsx)(`p`, {
            role: `status`,
            children: (0, O.jsx)(s, {
              id: `browser.auth.mfa.loading`,
              defaultMessage: `Loading…`,
              description: `Loading status while the browser fetches MFA information or an enrollment token`,
            }),
          })
        : (0, O.jsxs)(O.Fragment, {
            children: [
              (0, O.jsx)(`p`, {
                className: `text-center text-sm text-secondary`,
                children: (0, O.jsx)(s, {
                  ...Y,
                  values: { phoneNumber: j?.phoneNumber ?? `` },
                }),
              }),
              X,
              He
                ? (0, O.jsx)(`p`, {
                    role: `status`,
                    children: (0, O.jsx)(s, { ...k.resendSuccess }),
                  })
                : null,
              N == null
                ? null
                : (0, O.jsx)(`p`, {
                    role: `alert`,
                    className: `text-sm text-danger`,
                    children: Z,
                  }),
            ],
          })),
      (n[82] = j?.phoneNumber),
      (n[83] = X),
      (n[84] = Y),
      (n[85] = Xe),
      (n[86] = Z),
      (n[87] = N),
      (n[88] = He),
      (n[89] = $))
    : ($ = n[89]);
  let $e;
  return (
    n[90] !== $ || n[91] !== Q
      ? (($e = (0, O.jsx)(Te, { title: Q, children: $ })),
        (n[90] = $),
        (n[91] = Q),
        (n[92] = $e))
      : ($e = n[92]),
    $e
  );
}
var Ie, D, O, Le, k;
function Re() {
  return (Re = e(() => {
    ((Ie = me()),
      oe(),
      S(),
      x(),
      De(),
      ie(),
      (D = b()),
      c(),
      h(),
      C(),
      u(),
      m(),
      v(),
      l(),
      d(),
      w(),
      be(),
      ve(),
      _e(),
      Ce(),
      y(),
      te(),
      ce(),
      we(),
      ke(),
      (O = re()),
      (Le = f({ session_id: i().min(1), factor: f({ id: i().min(1) }) })),
      (k = n({
        introTitle: {
          id: `emailMfaSmsEnrollment.introTitle`,
          defaultMessage: `You’re logged in`,
          description: `Short, reassuring plain-text heading for signed-in ChatGPT users on the fullscreen email multi-factor authentication transition screen; confirms their login succeeded before offering text-message authentication enrollment.`,
        },
        introDescription: {
          id: `emailMfaSmsEnrollment.introDescription`,
          defaultMessage: `Now, set up text messages as a backup authentication method before your email backup method goes away. This will allow you to still log into your account if you lose access to your authenticator app.`,
          description: `Clear, reassuring plain-text body copy for signed-in ChatGPT users on the fullscreen email multi-factor authentication transition screen; explains that text messages replace email as a backup authentication method and preserve account access if the user loses access to their authenticator app.`,
        },
        beaconIntroTitle: {
          id: `emailMfaSmsEnrollment.beaconIntroTitle`,
          defaultMessage: `Add a backup authentication method`,
          description: `Headline on the fullscreen text-message authentication enrollment screen opened from a ChatGPT homepage security banner. Shown to signed-in users whose only authentication factor is an authenticator app and who need a phone-based backup sign-in method.`,
        },
        beaconIntroDescription: {
          id: `emailMfaSmsEnrollment.beaconIntroDescription`,
          defaultMessage: `Set up text messages so you can still log in if you lose access to your authenticator app.`,
          description: `Reassuring body copy on the fullscreen text-message authentication enrollment screen opened from a ChatGPT homepage security banner. Explains to signed-in users that a phone-based backup method preserves account access if their authenticator app becomes unavailable.`,
        },
        postTotpIntroTitle: {
          id: `emailMfaSmsEnrollment.postTotpIntroTitle`,
          defaultMessage: `Authenticator app added`,
          description: `Short, reassuring heading on the fullscreen text-message MFA enrollment prompt shown to signed-in users immediately after they successfully add an authenticator app. Confirms that authenticator setup is complete before offering a backup method.`,
        },
        postTotpIntroDescription: {
          id: `emailMfaSmsEnrollment.postTotpIntroDescription`,
          defaultMessage: `Now, set up text messages as a backup MFA method. This will ensure you can still log into your account if you lose access to your authenticator app.`,
          description: `Reassuring plain-text body copy on the fullscreen text-message MFA enrollment prompt shown to signed-in users immediately after they add an authenticator app. Explains that text messages provide a backup sign-in method if the authenticator app becomes unavailable. MFA means multi-factor authentication.`,
        },
        addBackupMethod: {
          id: `emailMfaSmsEnrollment.addBackupMethod`,
          defaultMessage: `Add backup method`,
          description: `Short primary button label on the fullscreen text-message MFA enrollment prompt shown after a signed-in user adds an authenticator app. Advances to phone-number entry so the user can add text messages as a backup authentication method.`,
        },
        setupTextMessages: {
          id: `emailMfaSmsEnrollment.setupTextMessages`,
          defaultMessage: `Set up text messages`,
          description: `Short, encouraging plain-text primary button label for signed-in ChatGPT users on the fullscreen email multi-factor authentication transition screen; opens phone-number enrollment for text-message authentication.`,
        },
        continueToChatGpt: {
          id: `emailMfaSmsEnrollment.continueToChatGpt`,
          defaultMessage: `Continue to ChatGPT`,
          description: `Short, neutral plain-text secondary button label for signed-in ChatGPT users on the fullscreen email multi-factor authentication transition screen; skips text-message enrollment and returns to the originally requested ChatGPT page.`,
        },
        phoneTitle: {
          id: `emailMfaSmsEnrollment.phoneTitle`,
          defaultMessage: `Enter your phone number`,
          description: `Short, direct plain-text heading for signed-in ChatGPT users on the fullscreen phone-number entry step of text-message multi-factor authentication enrollment after email authentication.`,
        },
        phoneDescription: {
          id: `emailMfaSmsEnrollment.phoneDescription`,
          defaultMessage: `We’ll send you a code to confirm it’s really you.`,
          description: `Brief, reassuring plain-text instruction for signed-in ChatGPT users above the fullscreen phone-number field; explains that a verification code confirms their identity during text-message multi-factor authentication enrollment.`,
        },
        phoneNumber: {
          id: `emailMfaSmsEnrollment.phoneNumber`,
          defaultMessage: `Phone number`,
          description: `Short, clear plain-text accessible label for the phone number a signed-in ChatGPT user is enrolling on the fullscreen text-message multi-factor authentication setup screen.`,
        },
        continue: {
          id: `emailMfaSmsEnrollment.continue`,
          defaultMessage: `Continue`,
          description: `Short, action-oriented plain-text primary button label for signed-in ChatGPT users setting up text-message multi-factor authentication; advances from phone-number entry or submits the six-digit verification code.`,
        },
        sendCodeViaWhatsApp: {
          id: `emailMfaSmsEnrollment.sendCodeViaWhatsApp`,
          defaultMessage: `Send code via WhatsApp`,
          description: `Primary button label shown when the selected country only supports WhatsApp delivery for phone-number multi-factor authentication enrollment.`,
        },
        whatsAppOnly: {
          id: `emailMfaSmsEnrollment.whatsAppOnly`,
          defaultMessage: `Based on your country code, only WhatsApp is available.`,
          description: `Explanation shown below the phone-number field when the selected country only supports WhatsApp delivery for multi-factor authentication verification codes.`,
        },
        cancel: {
          id: `emailMfaSmsEnrollment.cancel`,
          defaultMessage: `Cancel`,
          description: `Short, neutral plain-text secondary button label for signed-in ChatGPT users on the fullscreen phone-number entry step; exits text-message multi-factor authentication enrollment without saving a phone number.`,
        },
        verificationTitle: {
          id: `emailMfaSmsEnrollment.verificationTitle`,
          defaultMessage: `Enter the code`,
          description: `Heading on the fullscreen SMS verification step where the user enters the one-time code sent during text-message MFA enrollment.`,
        },
        verificationDescription: {
          id: `emailMfaSmsEnrollment.verificationDescription`,
          defaultMessage: `Enter the 6-digit code we just sent to {phoneNumber}`,
          description: `Instruction on the fullscreen SMS verification screen. The phoneNumber placeholder is the phone number being enrolled for text-message MFA.`,
        },
        verificationCode: {
          id: `emailMfaSmsEnrollment.verificationCode`,
          defaultMessage: `Verification code`,
          description: `Accessible label for the six-digit SMS verification-code input on the fullscreen text-message MFA enrollment screen.`,
        },
        resendCode: {
          id: `emailMfaSmsEnrollment.resendCode`,
          defaultMessage: `Resend code`,
          description: `Full-width secondary button on the fullscreen text-message multi-factor authentication verification screen; sends another verification code to the enrolled phone number.`,
        },
        back: {
          id: `emailMfaSmsEnrollment.back`,
          defaultMessage: `Back`,
          description: `Short, neutral button label on the fullscreen text-message multi-factor authentication verification screen; returns to phone-number entry so the signed-in user can edit the number.`,
        },
        resendSuccess: {
          id: `emailMfaSmsEnrollment.resendSuccess`,
          defaultMessage: `We resent a code to your phone`,
          description: `Success toast displayed after another SMS verification code is sent during fullscreen text-message MFA enrollment.`,
        },
        confirmIdentityTitle: {
          id: `emailMfaSmsEnrollment.confirmIdentityTitle`,
          defaultMessage: `Confirm it’s you to continue`,
          description: `Heading shown after a signed-in user tries to continue text-message MFA enrollment or resend a code after the recent-authentication window has passed. Reassures the user that they are still signed in while asking them to verify their identity again.`,
        },
        confirmIdentityForEnrollmentDescription: {
          id: `emailMfaSmsEnrollment.confirmIdentityForEnrollmentDescription`,
          defaultMessage: `Before you set up text messages, we need to confirm it’s you.`,
          description: `Body copy shown after a signed-in user tries to begin or continue text-message MFA enrollment after the recent-authentication window has passed. Explains why identity confirmation is required without implying that the user's session expired.`,
        },
        confirmIdentityForResendDescription: {
          id: `emailMfaSmsEnrollment.confirmIdentityForResendDescription`,
          defaultMessage: `Before we send another code, we need to confirm it’s you.`,
          description: `Body copy shown after a signed-in user tries to resend a text-message MFA enrollment code after the recent-authentication window has passed. Explains why identity confirmation is required without implying that the user's session expired.`,
        },
        confirmIdentity: {
          id: `emailMfaSmsEnrollment.confirmIdentity`,
          defaultMessage: `Confirm it’s you`,
          description: `Primary button label that starts re-authentication for a signed-in user who tried to continue text-message MFA enrollment after the recent-authentication window passed.`,
        },
        notNow: {
          id: `emailMfaSmsEnrollment.notNow`,
          defaultMessage: `Not now`,
          description: `Short secondary button label on the fullscreen text-message MFA enrollment prompt or identity-confirmation screen. Dismisses the optional backup enrollment flow and returns the signed-in user to ChatGPT without adding a phone number.`,
        },
        successTitle: {
          id: `emailMfaSmsEnrollment.successTitle`,
          defaultMessage: `You’re all set!`,
          description: `Heading on the fullscreen success screen after the user's phone number has been enrolled for text-message MFA.`,
        },
        successDescription: {
          id: `emailMfaSmsEnrollment.successDescription`,
          defaultMessage: `Your account now has text messages enabled as a backup authentication method. You can use this to log into your account if you lose access to your authenticator app.`,
          description: `Confirmation on the fullscreen success screen that text messages are now enabled as a backup authentication method and can preserve account access if the user loses access to their authenticator app.`,
        },
      })));
  }))();
}
Re();
export { E as BrowserMfaSmsEnrollment };
//# sourceMappingURL=sms-enrollment-9f96f64eb582.js.map
