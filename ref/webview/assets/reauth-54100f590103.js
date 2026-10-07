import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  BS as n,
  Bvt as r,
  GS as i,
  Gvt as a,
  HMt as o,
  Hdn as s,
  KS as c,
  LMt as l,
  Ldn as u,
  Lg as d,
  ME as f,
  Ndn as p,
  Nin as m,
  Odn as h,
  Oin as g,
  PE as _,
  Pkt as v,
  QJt as ee,
  Rdn as y,
  Rg as te,
  Rin as ne,
  UMt as re,
  US as ie,
  VS as ae,
  WS as oe,
  Y5t as b,
  YS as se,
  ZJt as x,
  ZS as ce,
  _Yt as le,
  _dn as ue,
  cNt as S,
  cfn as de,
  d7t as fe,
  dYt as pe,
  eC as me,
  eln as C,
  gYt as he,
  jjt as ge,
  kjt as _e,
  qMt as ve,
  sNt as w,
  sfn as ye,
  tC as T,
  uYt as be,
  udn as E,
  zkt as D,
} from "./app-shared-122c56612a72.js";
import { Yln as xe, qln as Se, z as Ce } from "./app-initial-69cd8dbddec5.js";
import { n as we, r as O, t as Te } from "./client-d1fa5314848a.js";
import { n as k, t as Ee } from "./phone-number-input-8bb61c0f730d.js";
import { n as De, t as A } from "./parsePhoneNumber-4ef2d042ec5d.js";
import {
  i as Oe,
  r as ke,
  t as Ae,
} from "./recommendation-status-5237b1b78546.js";
import { i as j, n as je, t as M } from "./shared-34a983e94adb.js";
import { n as N, t as P } from "./session-e9f705bab8a2.js";
import { n as F, t as I } from "./return-url-fc251a8ad74f.js";
async function Me(e) {
  if (e == null) return;
  let t = `unsupported`,
    n = {};
  if (
    typeof PublicKeyCredential < `u` &&
    typeof PublicKeyCredential.signalAllAcceptedCredentials == `function`
  ) {
    n.accepted_credential_count = e.all_accepted_credential_ids.length;
    try {
      (await PublicKeyCredential.signalAllAcceptedCredentials({
        rpId: e.rp_id,
        userId: e.user_id_base64url,
        allAcceptedCredentialIds: e.all_accepted_credential_ids,
      }),
        (t = `success`));
    } catch (e) {
      ((t = `failure`),
        (n.error_name = e instanceof Error ? e.name : `UnknownError`));
    }
  }
  try {
    (await null)?.addBrowserDatadogRumAction(
      `passkey_credential_manager_sync_${t}`,
      n,
    );
  } catch {}
}
function L() {
  return (L = e(() => {}))();
}
function Ne(e) {
  let r = (0, Ie.c)(116),
    { accountId: a, factor: o, email: s, onClose: u, onActivated: p } = e,
    h = ne(),
    [g] = fe();
  g.get(`mfa_source`);
  let _ = `settings`,
    v;
  r[0] === h
    ? (v = r[1])
    : ((v = h.formatMessage({
        id: `settings.chatGpt.security.mfa.copyCode`,
        defaultMessage: `Copy code`,
        description: `Button that copies the secret setup key for manual entry in an authenticator app, not the six-digit verification code.`,
      })),
      (r[0] = h),
      (r[1] = v));
  let y = v,
    te = le(),
    ae = ve(),
    [b, se] = (0, Le.useState)(``),
    [x, ue] = (0, Le.useState)(``),
    [S, de] = (0, Le.useState)(!1),
    [C, he] = (0, Le.useState)(null),
    ge = re(`3685705952`),
    _e = ge.get(`sms`, []),
    w = ge.get(`whatsapp`, []),
    ye = ke(_e, w),
    T = De(x),
    be = T?.country,
    E;
  be != null && w.includes(be)
    ? (E = `whatsapp`)
    : be != null && _e.includes(be) && (E = `sms`);
  let {
      data: D,
      isError: xe,
      refetch: Ce,
    } = pe({
      queryKey: [`chatgpt-security`, a, `totp-enrollment`],
      queryFn: (e) => {
        let { signal: t } = e;
        return O.safePost(`/accounts/mfa/enroll`, {
          additionalHeaders: { "ChatGPT-Account-ID": a },
          requestBody: { factor_type: `totp`, source: _ },
          signal: t,
        });
      },
      enabled: o === `totp`,
      retry: !1,
      staleTime: 1 / 0,
      gcTime: 0,
      refetchOnWindowFocus: !1,
      refetchOnReconnect: !1,
    }),
    Te;
  r[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (e) => he(e)), (r[2] = Te))
    : (Te = r[2]);
  let k = ee({
      mutationFn: async () => {
        if (!T?.isValid() || E == null) return null;
        let e = await O.safePost(`/accounts/mfa/enroll`, {
          additionalHeaders: { "ChatGPT-Account-ID": a },
          requestBody: {
            factor_type: `sms`,
            phone_number: T.number,
            phone_verification_channel: E,
            source: _,
          },
        });
        return Re.parse(e);
      },
      onSuccess: Te,
    }),
    A;
  r[3] !== a || r[4] !== C
    ? ((A = async () => {
        C != null &&
          (await O.safePost(
            `/accounts/mfa/user/sms/resend_otp_for_enrollment`,
            {
              additionalHeaders: { "ChatGPT-Account-ID": a },
              requestBody: { session_id: C.session_id, factor_id: C.factor.id },
            },
          ));
      }),
      (r[3] = a),
      (r[4] = C),
      (r[5] = A))
    : (A = r[5]);
  let Oe;
  r[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = () => se(``)), (r[6] = Oe))
    : (Oe = r[6]);
  let Ae;
  r[7] === A
    ? (Ae = r[8])
    : ((Ae = { mutationFn: A, onSuccess: Oe }), (r[7] = A), (r[8] = Ae));
  let j = ee(Ae),
    M = ee({
      mutationFn: async () => {
        if (o === `push_auth`)
          await O.safePost(`/accounts/mfa/enroll`, {
            additionalHeaders: { "ChatGPT-Account-ID": a },
            requestBody: { factor_type: o, source: _ },
          });
        else {
          let e = o === `totp` ? D?.session_id : C?.session_id;
          if (e == null || !/^\d{6}$/.test(b.trim())) return !1;
          if (
            !(
              await O.safePost(`/accounts/mfa/user/activate_enrollment`, {
                additionalHeaders: { "ChatGPT-Account-ID": a },
                requestBody: {
                  factor_type: o,
                  session_id: e,
                  code: b.trim(),
                  source: _,
                },
              })
            ).success
          )
            throw Error(`MFA activation was not completed`);
        }
        return (
          await te.invalidateQueries({ queryKey: we(a).mfa.queryKey }),
          null
        );
      },
    }),
    N = k.isPending || M.isPending || j.isPending,
    P = o === `sms` && C == null,
    F = D?.secret,
    I = null;
  if (P && k.isError) {
    let e;
    (r[9] === k.error
      ? (e = r[10])
      : ((e = Pe(k.error, `sms-send`)), (r[9] = k.error), (r[10] = e)),
      (I = e));
  } else if (o === `sms` && j.isError) {
    let e;
    (r[11] === j.error
      ? (e = r[12])
      : ((e = Pe(j.error, `sms-send`)), (r[11] = j.error), (r[12] = e)),
      (I = e));
  } else if (M.isError) {
    let e;
    e =
      o === `sms` ? `sms-verify` : o === `totp` ? `totp-verify` : `push-enable`;
    let t;
    (r[13] !== M.error || r[14] !== e
      ? ((t = Pe(M.error, e)), (r[13] = M.error), (r[14] = e), (r[15] = t))
      : (t = r[15]),
      (I = t));
  }
  let Me = ce,
    L;
  r[16] !== u || r[17] !== N
    ? ((L = (e) => {
        !e && !N && u();
      }),
      (r[16] = u),
      (r[17] = N),
      (r[18] = L))
    : (L = r[18]);
  let Ne = ie,
    R;
  r[19] !== M ||
  r[20] !== P ||
  r[21] !== p ||
  r[22] !== u ||
  r[23] !== N ||
  r[24] !== j ||
  r[25] !== k ||
  r[26] !== ae
    ? ((R = (e) => {
        (e.preventDefault(),
          !N &&
            (P
              ? k.mutate()
              : (j.reset(),
                M.mutate(void 0, {
                  onSuccess: (e) => {
                    if (e !== !1) {
                      if (p != null) {
                        p();
                        return;
                      }
                      if (
                        e?.recommended_factors.includes(`sms`) &&
                        l(ae, `618349193`)
                      ) {
                        let e = new URL(window.location.href);
                        (e.searchParams.delete(`view`),
                          e.searchParams.delete(`action`),
                          e.searchParams.delete(`factor`),
                          e.searchParams.delete(`factor_id`),
                          e.searchParams.set(`mfa_sms_enrollment`, `true`),
                          e.searchParams.set(`entry`, `post-totp`),
                          window.location.replace(e.toString()));
                        return;
                      }
                      u();
                    }
                  },
                }))));
      }),
      (r[19] = M),
      (r[20] = P),
      (r[21] = p),
      (r[22] = u),
      (r[23] = N),
      (r[24] = j),
      (r[25] = k),
      (r[26] = ae),
      (r[27] = R))
    : (R = r[27]);
  let z;
  r[28] !== o || r[29] !== P
    ? ((z =
        o === `sms` && !P
          ? (0, B.jsx)(m, {
              id: `settings.chatGpt.security.mfa.smsCodeTitle`,
              defaultMessage: `Enter the code`,
              description: `Title of the text-message MFA verification dialog after a code has been sent to the user's phone.`,
            })
          : ze[o]),
      (r[28] = o),
      (r[29] = P),
      (r[30] = z))
    : (z = r[30]);
  let V;
  r[31] === z
    ? (V = r[32])
    : ((V = (0, B.jsx)(i, { title: (0, B.jsx)(me, { children: z }) })),
      (r[31] = z),
      (r[32] = V));
  let H;
  r[33] === o
    ? (H = r[34])
    : ((H =
        o === `totp`
          ? (0, B.jsx)(t, {
              className: `text-sm text-secondary`,
              children: (0, B.jsx)(m, {
                id: `settings.chatGpt.security.mfa.scanInstructions`,
                defaultMessage: `Scan the QR code using your authenticator app, then enter the 6-digit code from the app`,
                description: `Instructions in authenticator setup. The user scans the displayed QR code and types a one-time six-digit code to activate MFA.`,
              }),
            })
          : null),
      (r[33] = o),
      (r[34] = H));
  let U;
  r[35] !== V || r[36] !== H
    ? ((U = (0, B.jsxs)(c, { children: [V, H] })),
      (r[35] = V),
      (r[36] = H),
      (r[37] = U))
    : (U = r[37]);
  let W;
  r[38] !== o || r[39] !== xe || r[40] !== Ce || r[41] !== F || r[42] !== D
    ? ((W =
        o === `totp` && F == null
          ? (0, B.jsx)(je, {
              isError: xe || D != null,
              onRetry: () => void Ce(),
            })
          : null),
      (r[38] = o),
      (r[39] = xe),
      (r[40] = Ce),
      (r[41] = F),
      (r[42] = D),
      (r[43] = W))
    : (W = r[43]);
  let G;
  r[44] !== y || r[45] !== s || r[46] !== o || r[47] !== F || r[48] !== S
    ? ((G =
        o === `totp` && F != null
          ? (0, B.jsxs)(B.Fragment, {
              children: [
                S
                  ? (0, B.jsxs)(`div`, {
                      className: `flex flex-col items-center gap-3`,
                      children: [
                        (0, B.jsx)(`code`, {
                          className: `break-all select-text`,
                          children: F,
                        }),
                        (0, B.jsx)(d, {
                          ariaLabel: y,
                          buttonText: y,
                          onCopy: (e) => n(F, e),
                        }),
                      ],
                    })
                  : (0, B.jsx)(Fe, { secret: F, email: s }),
                (0, B.jsx)(f, {
                  type: `button`,
                  color: `ghost`,
                  size: `toolbar`,
                  onClick: () => de(!S),
                  children: S
                    ? (0, B.jsx)(m, {
                        id: `settings.chatGpt.security.mfa.showQr`,
                        defaultMessage: `Show QR code`,
                        description: `Switches authenticator setup from the text secret back to the scannable QR code.`,
                      })
                    : (0, B.jsx)(m, {
                        id: `settings.chatGpt.security.mfa.showSecret`,
                        defaultMessage: `Can’t scan? Enter the code manually`,
                        description: `Shows the authenticator setup secret as selectable text when the user cannot scan its QR code.`,
                      }),
                }),
              ],
            })
          : null),
      (r[44] = y),
      (r[45] = s),
      (r[46] = o),
      (r[47] = F),
      (r[48] = S),
      (r[49] = G))
    : (G = r[49]);
  let Be = P
      ? (0, B.jsxs)(`div`, {
          className: `flex flex-col gap-2 text-sm`,
          children: [
            (0, B.jsx)(`label`, {
              htmlFor: `mfa-phone-number`,
              children: (0, B.jsx)(m, {
                id: `settings.chatGpt.security.mfa.phoneLabel`,
                defaultMessage: `Phone number`,
                description: `Label for the national phone number paired with the country selector used to set up text-message MFA.`,
              }),
            }),
            (0, B.jsx)(Ee, {
              id: `mfa-phone-number`,
              name: `phone-number`,
              autoComplete: `tel`,
              required: !0,
              autoFocus: !0,
              value: x,
              onChange: (e) => {
                (ue(e), k.reset());
              },
              countries: ye,
              placeholder: h.formatMessage({
                id: `settings.chatGpt.security.mfa.phonePlaceholder.national`,
                defaultMessage: `Phone number`,
                description: `Neutral placeholder for the national phone-number field in the text-message MFA setup dialog. The separate country selector supplies the international dialing code.`,
              }),
              disabled: N,
            }),
          ],
        })
      : null,
    K;
  r[50] === o
    ? (K = r[51])
    : ((K =
        o === `push_auth`
          ? (0, B.jsx)(t, {
              className: `text-sm text-secondary`,
              children: (0, B.jsx)(m, {
                id: `settings.chatGpt.security.mfa.pushDescription`,
                defaultMessage: `Approve log-ins with a push sent to your trusted device`,
                description: `Explanation of push-notification MFA in Security and login settings.`,
              }),
            })
          : null),
      (r[50] = o),
      (r[51] = K));
  let q;
  r[52] === P
    ? (q = r[53])
    : ((q = P
        ? (0, B.jsx)(t, {
            className: `text-sm text-secondary`,
            children: (0, B.jsx)(m, {
              id: `settings.chatGpt.security.mfa.smsDescription`,
              defaultMessage: `Get 6-digit verification codes by SMS or WhatsApp based on your country code`,
              description: `Description of text-message MFA setup explaining the delivery channel depends on the phone country code.`,
            }),
          })
        : null),
      (r[52] = P),
      (r[53] = q));
  let J;
  r[54] !== M ||
  r[55] !== b ||
  r[56] !== o ||
  r[57] !== P ||
  r[58] !== N ||
  r[59] !== j
    ? ((J =
        !P && o !== `push_auth`
          ? (0, B.jsxs)(`label`, {
              className: `flex flex-col gap-2 text-sm`,
              children: [
                (0, B.jsx)(m, {
                  id: `settings.chatGpt.security.mfa.code`,
                  defaultMessage: `6-digit code`,
                  description: `Label for the one-time verification code used to activate an MFA factor.`,
                }),
                (0, B.jsx)(Se, {
                  name: `verification-code`,
                  inputMode: `numeric`,
                  autoComplete: `one-time-code`,
                  pattern: `[0-9]{6}`,
                  maxLength: 6,
                  required: !0,
                  value: b,
                  onChange: (e) => {
                    (se(e.target.value), M.reset(), j.reset());
                  },
                  disabled: N,
                }),
              ],
            })
          : null),
      (r[54] = M),
      (r[55] = b),
      (r[56] = o),
      (r[57] = P),
      (r[58] = N),
      (r[59] = j),
      (r[60] = J))
    : (J = r[60]);
  let Y;
  r[61] !== M ||
  r[62] !== o ||
  r[63] !== N ||
  r[64] !== x ||
  r[65] !== j ||
  r[66] !== k ||
  r[67] !== C
    ? ((Y =
        o === `sms` && C != null
          ? (0, B.jsxs)(B.Fragment, {
              children: [
                (0, B.jsx)(t, {
                  className: `text-sm text-secondary`,
                  children: (0, B.jsx)(m, {
                    id: `settings.chatGpt.security.mfa.smsSent`,
                    defaultMessage: `Enter the 6-digit code we just sent to {phoneNumber}`,
                    description: `Text-message MFA verification instructions. PhoneNumber is the international phone number the user entered, shown for confirmation.`,
                    values: { phoneNumber: x },
                  }),
                }),
                (0, B.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [
                    (0, B.jsx)(f, {
                      type: `button`,
                      color: `secondary`,
                      size: `toolbar`,
                      disabled: N,
                      onClick: () => {
                        (M.reset(), j.mutate());
                      },
                      children: (0, B.jsx)(m, {
                        id: `settings.chatGpt.security.mfa.resend`,
                        defaultMessage: `Resend code`,
                        description: `Requests another one-time code for the current text-message MFA enrollment challenge.`,
                      }),
                    }),
                    (0, B.jsx)(f, {
                      type: `button`,
                      color: `ghost`,
                      size: `toolbar`,
                      disabled: N,
                      onClick: () => {
                        (he(null), se(``), M.reset(), k.reset(), j.reset());
                      },
                      children: (0, B.jsx)(m, {
                        id: `settings.chatGpt.security.mfa.editPhone`,
                        defaultMessage: `Change phone number`,
                        description: `Returns to phone entry during text-message MFA enrollment without activating the pending authentication factor.`,
                      }),
                    }),
                  ],
                }),
                j.isSuccess
                  ? (0, B.jsx)(`p`, {
                      role: `status`,
                      className: `text-sm text-secondary`,
                      children: (0, B.jsx)(m, {
                        id: `settings.chatGpt.security.mfa.resent`,
                        defaultMessage: `We resent a code to your phone`,
                        description: `Success status after requesting another text-message MFA enrollment code.`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (r[61] = M),
      (r[62] = o),
      (r[63] = N),
      (r[64] = x),
      (r[65] = j),
      (r[66] = k),
      (r[67] = C),
      (r[68] = Y))
    : (Y = r[68]);
  let Ve =
      P && T?.isValid() && E == null
        ? (0, B.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-secondary`,
            children: (0, B.jsx)(m, {
              id: `settings.chatGpt.security.mfa.unsupportedRegion`,
              defaultMessage: `Text message verification isn’t available for this country code`,
              description: `Explains why a valid phone number cannot be submitted for MFA when its country is not enabled for SMS or WhatsApp verification.`,
            }),
          })
        : null,
    X;
  r[69] === I
    ? (X = r[70])
    : ((X =
        I &&
        (0, B.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children: I,
        })),
      (r[69] = I),
      (r[70] = X));
  let Z;
  r[71] !== W ||
  r[72] !== G ||
  r[73] !== Be ||
  r[74] !== K ||
  r[75] !== q ||
  r[76] !== J ||
  r[77] !== Y ||
  r[78] !== Ve ||
  r[79] !== X
    ? ((Z = (0, B.jsxs)(c, {
        className: `gap-4`,
        spacing: `large`,
        children: [W, G, Be, K, q, J, Y, Ve, X],
      })),
      (r[71] = W),
      (r[72] = G),
      (r[73] = Be),
      (r[74] = K),
      (r[75] = q),
      (r[76] = J),
      (r[77] = Y),
      (r[78] = Ve),
      (r[79] = X),
      (r[80] = Z))
    : (Z = r[80]);
  let He = c,
    Ue = oe,
    Q;
  r[81] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Q = (0, B.jsx)(m, {
        id: `settings.chatGpt.security.cancel`,
        defaultMessage: `Cancel`,
        description: `Dismisses an account security confirmation without changing authentication, devices, or app access.`,
      })),
      (r[81] = Q))
    : (Q = r[81]);
  let $;
  r[82] !== u || r[83] !== N
    ? (($ = (0, B.jsx)(f, {
        type: `button`,
        color: `secondary`,
        onClick: u,
        disabled: N,
        children: Q,
      })),
      (r[82] = u),
      (r[83] = N),
      (r[84] = $))
    : ($ = r[84]);
  let We = f,
    Ge =
      N ||
      (P && (!T?.isValid() || E == null)) ||
      (o === `totp` && F == null) ||
      (!P && o !== `push_auth` && !/^\d{6}$/.test(b)),
    Ke;
  r[85] === P
    ? (Ke = r[86])
    : ((Ke = P
        ? (0, B.jsx)(m, {
            id: `settings.chatGpt.security.mfa.sendCode`,
            defaultMessage: `Send code`,
            description: `Requests a verification code at the phone number entered for text-message MFA enrollment.`,
          })
        : null),
      (r[85] = P),
      (r[86] = Ke));
  let qe;
  r[87] === o
    ? (qe = r[88])
    : ((qe =
        o === `push_auth`
          ? (0, B.jsx)(m, {
              id: `settings.chatGpt.security.mfa.enable`,
              defaultMessage: `Enable`,
              description: `Confirms enabling trusted-device push notifications as an MFA factor.`,
            })
          : null),
      (r[87] = o),
      (r[88] = qe));
  let Je;
  r[89] !== o || r[90] !== P
    ? ((Je =
        !P && o !== `push_auth`
          ? (0, B.jsx)(m, {
              id: `settings.chatGpt.security.mfa.verify`,
              defaultMessage: `Verify`,
              description: `Submits the six-digit code to activate the selected MFA factor.`,
            })
          : null),
      (r[89] = o),
      (r[90] = P),
      (r[91] = Je))
    : (Je = r[91]);
  let Ye;
  r[92] !== We ||
  r[93] !== N ||
  r[94] !== Ge ||
  r[95] !== Ke ||
  r[96] !== qe ||
  r[97] !== Je
    ? ((Ye = (0, B.jsxs)(We, {
        type: `submit`,
        color: `primary`,
        loading: N,
        disabled: Ge,
        children: [Ke, qe, Je],
      })),
      (r[92] = We),
      (r[93] = N),
      (r[94] = Ge),
      (r[95] = Ke),
      (r[96] = qe),
      (r[97] = Je),
      (r[98] = Ye))
    : (Ye = r[98]);
  let Xe;
  r[99] !== Ue || r[100] !== $ || r[101] !== Ye
    ? ((Xe = (0, B.jsxs)(Ue, { children: [$, Ye] })),
      (r[99] = Ue),
      (r[100] = $),
      (r[101] = Ye),
      (r[102] = Xe))
    : (Xe = r[102]);
  let Ze;
  r[103] !== He || r[104] !== Xe
    ? ((Ze = (0, B.jsx)(He, { spacing: `large`, children: Xe })),
      (r[103] = He),
      (r[104] = Xe),
      (r[105] = Ze))
    : (Ze = r[105]);
  let Qe;
  r[106] !== Ne || r[107] !== R || r[108] !== U || r[109] !== Z || r[110] !== Ze
    ? ((Qe = (0, B.jsxs)(Ne, {
        as: `form`,
        onSubmit: R,
        children: [U, Z, Ze],
      })),
      (r[106] = Ne),
      (r[107] = R),
      (r[108] = U),
      (r[109] = Z),
      (r[110] = Ze),
      (r[111] = Qe))
    : (Qe = r[111]);
  let $e;
  return (
    r[112] !== Me || r[113] !== Qe || r[114] !== L
      ? (($e = (0, B.jsx)(Me, { open: !0, onOpenChange: L, children: Qe })),
        (r[112] = Me),
        (r[113] = Qe),
        (r[114] = L),
        (r[115] = $e))
      : ($e = r[115]),
    $e
  );
}
function Pe(e, t) {
  let n = e instanceof _e ? e.status : void 0;
  if (t === `sms-send` || t === `sms-verify`) {
    if (n === 409)
      return (0, B.jsx)(m, {
        id: `settings.chatGpt.security.mfa.phoneNumberInUse`,
        defaultMessage: `This phone number is already in use. Try a different number`,
        description: `SMS MFA enrollment error when the phone number is already registered. The user can choose Change phone number.`,
      });
    if (n === 429)
      return t === `sms-send`
        ? (0, B.jsx)(m, {
            id: `settings.chatGpt.security.mfa.smsSendThrottled`,
            defaultMessage: `You’ve sent too many requests. Wait before trying again`,
            description: `SMS MFA enrollment error when requesting or resending a verification code is throttled.`,
          })
        : (0, B.jsx)(m, {
            id: `settings.chatGpt.security.mfa.verifyThrottled`,
            defaultMessage: `You’ve tried too many times. Wait before trying again`,
            description: `MFA setup error when too many verification attempts have been made.`,
          });
    if (t === `sms-send`)
      return n === 403
        ? (0, B.jsx)(m, {
            id: `settings.chatGpt.security.mfa.phoneNumberNotAllowed`,
            defaultMessage: `We couldn’t send a code to this phone number. Try a different number`,
            description: `SMS MFA enrollment error when sending to the chosen phone number is disallowed. The user can edit or change the number.`,
          })
        : (0, B.jsx)(m, {
            id: `settings.chatGpt.security.mfa.smsSendError`,
            defaultMessage: `We couldn’t send a code. Try again`,
            description: `Fallback error when requesting or resending an SMS MFA setup code fails for an unknown reason.`,
          });
    if (n === 403)
      return (0, B.jsx)(m, {
        id: `settings.chatGpt.security.mfa.smsVerifyRejected`,
        defaultMessage: `We couldn’t verify that code. Check the code and try again`,
        description: `SMS MFA setup error when the entered verification code is rejected.`,
      });
  }
  return t === `totp-verify` && n === 429
    ? (0, B.jsx)(m, {
        id: `settings.chatGpt.security.mfa.verifyThrottled`,
        defaultMessage: `You’ve tried too many times. Wait before trying again`,
        description: `MFA setup error when too many verification attempts have been made.`,
      })
    : t === `sms-verify` || t === `totp-verify`
      ? (0, B.jsx)(m, {
          id: `settings.chatGpt.security.mfa.codeVerifyError`,
          defaultMessage: `We couldn’t verify the code. Try again`,
          description: `Fallback error when an SMS or authenticator app MFA setup code cannot be verified.`,
        })
      : (0, B.jsx)(m, {
          id: `settings.chatGpt.security.mfa.verifyError`,
          defaultMessage: `Couldn’t complete setup. Check your details and try again`,
          description: `Inline error after enabling push MFA fails. Setup remains open for correction or cancellation.`,
        });
}
function R(e) {
  let t = (0, Ie.c)(26),
    { accountId: n, action: r, passkeyName: i, onClose: a } = e,
    o = le(),
    s;
  t[0] !== n || t[1] !== r.factorId
    ? ((s = () =>
        O.safePost(`/accounts/mfa/user/disable_in_house`, {
          additionalHeaders: { "ChatGPT-Account-ID": n },
          requestBody: { factor_id: r.factorId },
        })),
      (t[0] = n),
      (t[1] = r.factorId),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] !== n || t[4] !== a || t[5] !== o
    ? ((c = async (e) => {
        (Me(e.passkey_credential_manager_sync),
          await o.invalidateQueries({ queryKey: we(n).mfa.queryKey }),
          a());
      }),
      (t[3] = n),
      (t[4] = a),
      (t[5] = o),
      (t[6] = c))
    : (c = t[6]);
  let l;
  t[7] !== s || t[8] !== c
    ? ((l = { mutationFn: s, onSuccess: c }),
      (t[7] = s),
      (t[8] = c),
      (t[9] = l))
    : (l = t[9]);
  let u = ee(l),
    d;
  if (
    r.factor === `passkey` &&
    u.error instanceof _e &&
    u.error.status === 400
  ) {
    if (
      u.error.errorCode ===
      `advanced_account_security_minimum_passkeys_required`
    ) {
      let e;
      (t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, B.jsx)(m, {
            id: `settings.chatGpt.security.passkeys.removeBlockedByAasMinimum`,
            defaultMessage: `Advanced Account Security requires at least two security keys or passkeys. Add another before removing this one.`,
            description: `Blocking error when removing a security key or passkey would leave fewer than two credentials required by Advanced Account Security. Tell the user to add another credential before retrying.`,
          })),
          (t[10] = e))
        : (e = t[10]),
        (d = e));
    } else if (
      u.error.errorCode ===
      `advanced_account_security_non_device_bound_passkey_required`
    ) {
      let e;
      (t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, B.jsx)(m, {
            id: `settings.chatGpt.security.passkeys.removeBlockedByAasNonDeviceBound`,
            defaultMessage: `Advanced Account Security requires at least one security key or passkey that works across devices. Add another before removing this one.`,
            description: `Blocking error when removing a security key or passkey would leave no credential that works across devices, as required by Advanced Account Security. Avoid technical terms like non-device-bound and tell the user to add another credential before retrying.`,
          })),
          (t[11] = e))
        : (e = t[11]),
        (d = e));
    }
  }
  let f;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, B.jsx)(m, {
        id: `settings.chatGpt.security.mfa.removeTitle`,
        defaultMessage: `Remove authentication method?`,
        description: `Confirmation title before removing the selected authenticator, phone number or push factor from the account.`,
      })),
      (t[12] = f))
    : (f = t[12]);
  let p = f;
  if (r.factor === `passkey`) {
    let e;
    (t[13] === i
      ? (e = t[14])
      : ((e = i
          ? (0, B.jsx)(m, {
              id: `settings.chatGpt.security.passkeys.deleteNamedTitle`,
              defaultMessage: `Delete {name}?`,
              description: `Confirmation title before deleting a passkey or security key. Name is the credential's custom display name or authenticator name, matching the passkey list.`,
              values: { name: i },
            })
          : (0, B.jsx)(m, {
              id: `settings.chatGpt.security.passkeys.deleteTitle`,
              defaultMessage: `Delete passkey?`,
              description: `Confirmation title before deleting a passkey or security key that has no display name.`,
            })),
        (t[13] = i),
        (t[14] = e)),
      (p = e));
  }
  let h;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, B.jsx)(m, {
        id: `settings.chatGpt.security.mfa.remove`,
        defaultMessage: `Remove`,
        description: `Destructive confirmation button removing the selected authentication factor from the account.`,
      })),
      (t[15] = h))
    : (h = t[15]);
  let g;
  t[16] === u
    ? (g = t[17])
    : ((g = () => u.mutate()), (t[16] = u), (t[17] = g));
  let _;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, B.jsx)(m, {
        id: `settings.chatGpt.security.mfa.removeDescription`,
        defaultMessage: `You won’t be able to use this method to sign in to your account anymore`,
        description: `Warning in the MFA removal confirmation explaining that the selected factor will no longer be usable to sign in.`,
      })),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  return (
    t[19] !== d ||
    t[20] !== a ||
    t[21] !== u.isError ||
    t[22] !== u.isPending ||
    t[23] !== g ||
    t[24] !== p
      ? ((v = (0, B.jsx)(M, {
          title: p,
          confirmLabel: h,
          onConfirm: g,
          onClose: a,
          isPending: u.isPending,
          isError: u.isError,
          errorMessage: d,
          children: _,
        })),
        (t[19] = d),
        (t[20] = a),
        (t[21] = u.isError),
        (t[22] = u.isPending),
        (t[23] = g),
        (t[24] = p),
        (t[25] = v))
      : (v = t[25]),
    v
  );
}
function Fe(e) {
  let t = (0, Ie.c)(20),
    { secret: n, email: r } = e,
    i = ne(),
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = new URLSearchParams({ secret: n, issuer: `OpenAI` })),
      (t[0] = n),
      (t[1] = a));
  let o = `otpauth://totp/${encodeURIComponent(`OpenAI:${r}`)}?${a}`,
    s,
    c,
    l;
  t[2] === o
    ? ((s = t[3]), (c = t[4]), (l = t[5]))
    : (({ modules: s } = (0, z.create)(o, { errorCorrectionLevel: `M` })),
      (c = s.size + 8),
      (l = Array.from(s.data)),
      (t[2] = o),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l));
  let u;
  t[6] !== s || t[7] !== l
    ? ((u = l.flatMap((e, t) =>
        e ? [`M${(t % s.size) + 4},${Math.floor(t / s.size) + 4}h1v1h-1z`] : [],
      )),
      (t[6] = s),
      (t[7] = l),
      (t[8] = u))
    : (u = t[8]);
  let d = u.join(``),
    f = `0 0 ${c} ${c}`,
    p;
  t[9] === i
    ? (p = t[10])
    : ((p = i.formatMessage({
        id: `settings.chatGpt.security.mfa.qrLabel`,
        defaultMessage: `QR code for authenticator app setup`,
        description: `Accessible image label for the QR code containing the secret used to connect an authenticator app.`,
      })),
      (t[9] = i),
      (t[10] = p));
  let m;
  t[11] === c
    ? (m = t[12])
    : ((m = (0, B.jsx)(`rect`, { width: c, height: c, fill: `white` })),
      (t[11] = c),
      (t[12] = m));
  let h;
  t[13] === d
    ? (h = t[14])
    : ((h = (0, B.jsx)(`path`, { d, fill: `black` })),
      (t[13] = d),
      (t[14] = h));
  let g;
  return (
    t[15] !== f || t[16] !== p || t[17] !== m || t[18] !== h
      ? ((g = (0, B.jsxs)(`svg`, {
          className: `size-48 self-center`,
          viewBox: f,
          role: `img`,
          "aria-label": p,
          children: [m, h],
        })),
        (t[15] = f),
        (t[16] = p),
        (t[17] = m),
        (t[18] = h),
        (t[19] = g))
      : (g = t[19]),
    g
  );
}
var Ie, z, Le, B, Re, ze;
function V() {
  return (V = e(() => {
    ((Ie = ye()),
      x(),
      be(),
      he(),
      A(),
      (z = Ce()),
      (Le = de()),
      g(),
      b(),
      E(),
      _(),
      te(),
      T(),
      se(),
      xe(),
      o(),
      ae(),
      ge(),
      Oe(),
      k(),
      Te(),
      L(),
      Ae(),
      j(),
      (B = C()),
      (Re = y({ session_id: s().min(1), factor: y({ id: s().min(1) }) })),
      (ze = {
        totp: (0, B.jsx)(m, {
          id: `settings.chatGpt.security.mfa.totpTitle`,
          defaultMessage: `Connect your authenticator app`,
          description: `Title of the authenticator app setup dialog in Security and login settings.`,
        }),
        sms: (0, B.jsx)(m, {
          id: `settings.chatGpt.security.mfa.smsTitle`,
          defaultMessage: `Add your phone number`,
          description: `Title of the text-message MFA setup dialog in Security and login settings.`,
        }),
        push_auth: (0, B.jsx)(m, {
          id: `settings.chatGpt.security.mfa.pushTitle`,
          defaultMessage: `Enable push notifications`,
          description: `Title of the confirmation to use trusted-device push notifications for multi-factor authentication.`,
        }),
      }));
  }))();
}
function H(e) {
  return (
    e.get(`_tm`) === `passkey_created` &&
    e.get(`action`) === `enable` &&
    e.get(`factor`) === `passkey`
  );
}
function U(e, t) {
  let n = Z.safeParse({
    action: e.get(`action`),
    factor: e.get(`factor`),
    factorId: e.get(`factor_id`),
  });
  return n.success
    ? H(e)
      ? { action: `complete`, factor: `passkey` }
      : n.data
    : W(e, t);
}
function W(e, t) {
  let n = e.get(`factor_id`);
  if (
    e.has(`factor`) ||
    e.get(`action`) !== `disable` ||
    n == null ||
    n.length === 0 ||
    t == null
  )
    return null;
  let r = [];
  (t.factors.totp.some(({ id: e }) => e === n) && r.push(`totp`),
    t.factors.sms.some(({ id: e }) => e === n) && r.push(`sms`),
    t.factors.push_auth?.id === n && r.push(`push_auth`));
  let [i, ...a] = r;
  return i == null || a.length > 0
    ? null
    : { action: `disable`, factor: i, factorId: n };
}
function G(e, t, n = Date.now()) {
  try {
    let r = e.split(`.`)[1];
    if (r == null) return !1;
    let i = He.safeParse(
      JSON.parse(atob(r.replace(/-/g, `+`).replace(/_/g, `/`))),
    );
    if (!i.success) return !1;
    let a = n - i.data.pwd_auth_time;
    return (
      a >= 0 &&
      a < 24e4 &&
      (!t || i.data[`https://api.openai.com/mfa`]?.required === `yes`)
    );
  } catch {
    return !1;
  }
}
function Be(e, t = Date.now()) {
  try {
    let n = e.split(`.`)[1];
    if (n == null) return !1;
    let r = He.safeParse(
      JSON.parse(atob(n.replace(/-/g, `+`).replace(/_/g, `/`))),
    );
    if (!r.success) return !1;
    let i =
      t -
      (r.data.pwd_auth_time < 0xe8d4a51000
        ? r.data.pwd_auth_time * 1e3
        : r.data.pwd_auth_time);
    return (
      i >= 0 &&
      i <= $ &&
      r.data[`https://api.openai.com/mfa`]?.required === `yes`
    );
  } catch {
    return !1;
  }
}
function K(e, t) {
  return e.get(Ue) === `true` && e.get(Q) === t;
}
async function q(e, t = !1) {
  let n = await D();
  if (n?.accountId !== e) return `failed`;
  if (!t && Be(n.accessToken)) return `ready`;
  let r = I();
  (r.searchParams.set(`view`, `advanced-protection`),
    r.searchParams.set(Ue, `true`),
    r.searchParams.set(Q, e));
  let i = await N(r.toString(), {
    ...w().auth.reauthenticationParams,
    ...(n.email == null ? {} : { login_hint: n.email }),
  });
  return i.ok ? { redirectUrl: i.url } : `failed`;
}
async function J(e) {
  let t = await D();
  if (t?.accountId !== e) return `failed`;
  let n = I();
  n.searchParams.set(`view`, `advanced-protection`);
  let r = await N(n.toString(), {
    ...w().auth.reauthenticationParams,
    ...(t.email == null ? {} : { login_hint: t.email }),
    post_regenerate_recovery_keys: `true`,
  });
  return r.ok ? { redirectUrl: r.url } : `failed`;
}
async function Y(e, t = I().href) {
  let n = await D();
  if (n == null) return `failed`;
  if (G(n.accessToken, e.action === `disable`)) return `ready`;
  if (X(e)) return `native-handoff`;
  let r = new URL(t);
  (r.searchParams.set(`action`, e.action),
    r.searchParams.set(`factor`, e.factor),
    new URLSearchParams(window.location.search).get(`mfa_source`),
    e.factor === `passkey` && r.searchParams.set(`view`, `passkeys`),
    e.action === `disable` && r.searchParams.set(`factor_id`, e.factorId));
  let i = await N(r.toString(), w().auth.reauthenticationParams);
  return i.ok ? { redirectUrl: i.url } : `failed`;
}
async function Ve(e) {
  if ((await D()) == null) return `failed`;
  let t = {
    ...w().auth.reauthenticationParams,
    [e === `add` ? `post_login_add_password` : `post_login_password_reset`]:
      `true`,
  };
  if (e === `add` && t[`ext-login-allow-phone`] === `true` && !t.login_hint)
    try {
      let e = y({ phone_number: s().min(1) }).safeParse(await r.safeGet(`/me`));
      if (!e.success) return `failed`;
      t.login_hint = e.data.phone_number;
    } catch {
      return `failed`;
    }
  let n = I(),
    i = await N(n.toString(), t);
  return i.ok ? { redirectUrl: i.url } : `failed`;
}
function X(e) {
  if (e.factor === `passkey` || typeof F() != `string`) return !1;
  let t = window,
    n = t.SecurityNative ?? t.webkit?.messageHandlers?.securityNative;
  return n
    ? (n.postMessage(
        btoa(
          JSON.stringify({
            type: `refresh`,
            action: e.action,
            factor: e.factor,
            factorId: e.action === `disable` ? e.factorId : void 0,
          }),
        ),
      ),
      !0)
    : !1;
}
var Z, He, Ue, Q, $;
function We() {
  return (We = e(() => {
    (E(),
      v(),
      a(),
      S(),
      P(),
      (Z = h(`action`, [
        y({
          action: p(`enable`),
          factor: ue([`totp`, `sms`, `push_auth`, `passkey`]),
        }),
        y({
          action: p(`disable`),
          factor: ue([`totp`, `sms`, `push_auth`, `passkey`]),
          factorId: s().min(1),
        }),
      ])),
      (He = y({
        pwd_auth_time: u(),
        "https://api.openai.com/mfa": y({ required: s() }).optional(),
      })),
      (Ue = `apm_disable_confirm`),
      (Q = `apm_account_id`),
      ($ = 3e4));
  }))();
}
export {
  Y as a,
  U as c,
  V as d,
  J as i,
  Ne as l,
  We as n,
  Ve as o,
  q as r,
  K as s,
  Be as t,
  R as u,
};
//# sourceMappingURL=reauth-54100f590103.js.map
