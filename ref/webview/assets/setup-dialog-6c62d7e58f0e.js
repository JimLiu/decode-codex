import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Ejt as n,
  GS as r,
  Hcn as i,
  KS as a,
  ME as o,
  Nin as s,
  O5t as c,
  Oin as l,
  PE as u,
  Rin as ee,
  US as te,
  Ucn as d,
  WS as ne,
  YS as f,
  ZS as p,
  cfn as m,
  eC as re,
  eln as h,
  kjt as g,
  sfn as _,
  tC as v,
  vYt as y,
} from "./app-shared-122c56612a72.js";
import {
  Chn as b,
  Fhn as x,
  Ihn as ie,
  Shn as ae,
  Uln as oe,
  Vln as S,
  Yln as se,
  bhn as C,
  qln as ce,
  xhn as le,
  yhn as ue,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as w,
  n as de,
  r as fe,
  t as T,
} from "./formatIncompletePhoneNumber-64e801fcc109.js";
import {
  n as pe,
  o as me,
  r as he,
  s as ge,
  t as _e,
} from "./text-message-instructions-8432c08d3ac5.js";
import {
  i as E,
  n as ve,
  r as D,
  t as O,
} from "./withMetadataArgument-66f337837d55.js";
import { n as ye, t as be } from "./parsePhoneNumber-1c038b3a80d8.js";
import { n as k, t as xe } from "./text-unavailable-5def44563931.js";
function Se(e) {
  return fe.call(this, e, E);
}
function Ce() {
  return (Ce = e(() => {
    (D(),
      w(),
      (Se.prototype = Object.create(fe.prototype, {})),
      (Se.prototype.constructor = Se));
  }))();
}
function we() {
  return ve(T, arguments);
}
function Te() {
  return (Te = e(() => {
    (O(), de());
  }))();
}
function A(e) {
  let n = (0, Le.c)(202),
    {
      accountId: l,
      atCapacity: u,
      canStartSetup: d,
      initialBinding: f,
      initialStep: m,
      orbitName: h,
      presentation: g,
      ensureCurrentOrbitIsPrimary: _,
      onBindingChange: v,
      onActivated: y,
      onClose: x,
      onCloseAutoFocus: oe,
      onRefresh: S,
    } = e,
    se = u !== void 0 && u,
    C = d === void 0 ? Ne : d,
    w = (g === void 0 ? `dialog` : g) === `embedded`,
    de = ee(),
    fe = (0, j.useId)(),
    T = f?.state === `active` || f?.state === `pending` ? f : null,
    he = T?.phone_number ?? ``,
    ge;
  n[0] === he ? (ge = n[1]) : ((ge = ye(he)), (n[0] = he), (n[1] = ge));
  let E = ge,
    ve;
  n[2] !== m || n[3] !== T?.state
    ? ((ve = () =>
        T?.state === `active`
          ? (m ?? `removal`)
          : T?.state === `pending`
            ? `verification`
            : `phone`),
      (n[2] = m),
      (n[3] = T?.state),
      (n[4] = ve))
    : (ve = n[4]);
  let [D, O] = (0, j.useState)(ve),
    be;
  n[5] !== w || n[6] !== T?.phone_number || n[7] !== E
    ? ((be = () =>
        w ? (E?.formatNational() ?? ``) : we(T?.phone_number ?? `+1`, `US`)),
      (n[5] = w),
      (n[6] = T?.phone_number),
      (n[7] = E),
      (n[8] = be))
    : (be = n[8]);
  let [k, Ce] = (0, j.useState)(be),
    Te;
  n[9] === E?.countryCallingCode
    ? (Te = n[10])
    : ((Te = () => `+${E?.countryCallingCode ?? `1`}`),
      (n[9] = E?.countryCallingCode),
      (n[10] = Te));
  let [A, Be] = (0, j.useState)(Te),
    [N, Ve] = (0, j.useState)(T),
    [He, Ue] = (0, j.useState)(f),
    [P, We] = (0, j.useState)(``),
    [F, Ge] = (0, j.useState)(null),
    [I, L] = (0, j.useState)(null),
    [Ke, qe] = (0, j.useState)(!1),
    [R, Je] = (0, j.useState)(null),
    z = (0, j.useRef)(null),
    Ye;
  n[11] === S ? (Ye = n[12]) : ((Ye = () => S?.()), (n[11] = S), (n[12] = Ye));
  let Xe = (0, j.useEffectEvent)(Ye),
    Ze;
  n[13] === Xe
    ? (Ze = n[14])
    : ((Ze = () => () => {
        z.current == null ? Xe() : z.current.abort();
      }),
      (n[13] = Xe),
      (n[14] = Ze));
  let Qe;
  if (
    (n[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Qe = []), (n[15] = Qe))
      : (Qe = n[15]),
    (0, j.useEffect)(Ze, Qe),
    f !== He)
  ) {
    Ue(f);
    let e =
      f?.state === `revoked` &&
      N?.state === `pending` &&
      (f.generation === N.generation || He?.generation === N.generation);
    F == null &&
      (T != null || e) &&
      (N?.state !== T?.state ||
        N?.generation !== T?.generation ||
        N?.challenge_id !== T?.challenge_id) &&
      (Ve(T),
      T == null
        ? O(`phone`)
        : (Ce(w ? (E?.formatNational() ?? ``) : we(T.phone_number, `US`)),
          Be(`+${E?.countryCallingCode ?? `1`}`),
          O(T.state === `pending` ? `verification` : (m ?? `removal`))),
      We(``),
      L(null),
      qe(!1),
      Je(null));
  }
  let $e, et, B, V, H, tt, U, W, G, K, q, J, Y, X, Z, nt, rt, it, at, Q, ot;
  if (
    n[16] !== l ||
    n[17] !== se ||
    n[18] !== N ||
    n[19] !== A ||
    n[20] !== C ||
    n[21] !== P ||
    n[22] !== w ||
    n[23] !== _ ||
    n[24] !== I ||
    n[25] !== fe ||
    n[26] !== f ||
    n[27] !== y ||
    n[28] !== v ||
    n[29] !== x ||
    n[30] !== S ||
    n[31] !== h ||
    n[32] !== F ||
    n[33] !== k ||
    n[34] !== D
  ) {
    let e = ye(w ? `${A}${k}` : k, `US`);
    ((ot = e?.isValid() === !0),
      (K = N?.state === `active` && e?.number === N.phone_number),
      (W = F != null),
      (q =
        I === `refresh-required` ||
        (D === `success` &&
          (f?.state !== `active` || f.generation !== N?.generation))),
      (Y = q ? `refresh-required` : I),
      (V = Y == null ? void 0 : `${fe}-aeon-phone-setup-error`),
      (G =
        I === `already-bound` ||
        I === `invalid-phone` ||
        I === `verification-not-allowed`),
      (B = I === `invalid-code`),
      (H = e?.formatInternational() ?? k),
      (X = `primary`),
      D === `removal` && !q
        ? (X = `danger`)
        : D === `success` && (X = `secondary`));
    let i;
    n[56] !== l || n[57] !== C || n[58] !== _ || n[59] !== y || n[60] !== x
      ? ((i = async (e, t) => {
          if (!C()) {
            L(`unavailable`);
            return;
          }
          let n = await _();
          if ((t.throwIfAborted(), !C())) {
            L(`unavailable`);
            return;
          }
          let r = await ue(l, n, e.generation);
          (t.throwIfAborted(),
            r.binding?.generation === e.generation
              ? r.texting?.destination_phone_number
                ? (Je(r.texting), O(`success`), y?.(r))
                : x()
              : L(`refresh-required`));
        }),
        (n[56] = l),
        (n[57] = C),
        (n[58] = _),
        (n[59] = y),
        (n[60] = x),
        (n[61] = i))
      : (i = n[61]);
    let a = i;
    ((J = (t, n) => {
      let r = n === void 0 ? P : n;
      if (z.current != null) return;
      let i = K && (t === `send` || t === `verify`) ? `activate` : t;
      if (i !== `remove` && (se || !C())) {
        L(`unavailable`);
        return;
      }
      let o = new AbortController();
      ((z.current = o), Ge(i), L(null), qe(!1));
      let s = i,
        c = !1;
      (async () => {
        if (i === `send`) {
          if (e?.isValid() !== !0) return;
          let t = await ae(l, e.number);
          (o.signal.throwIfAborted(), Ve(t.binding), O(`verification`));
          return;
        }
        if (i === `resend`) {
          if (N?.state !== `pending`) return;
          let e = await ae(l, N.phone_number);
          (o.signal.throwIfAborted(), Ve(e.binding), We(``), qe(!0));
          return;
        }
        if (i === `activate`) {
          if (N?.state !== `active`) return;
          await a(N, o.signal);
          return;
        }
        if (i === `remove`) {
          if (N?.state !== `active`) return;
          let e = await le(l, N.generation);
          (o.signal.throwIfAborted(), v(e), x());
          return;
        }
        let t = N?.challenge_id;
        if (t == null || !/^\d{6}$/.test(r)) return;
        let n = await b(l, t, r);
        o.signal.throwIfAborted();
        let c = n.binding;
        if (c?.state !== `active`)
          return Promise.reject(
            Error(`Phone verification did not activate the binding`),
          );
        (Ve(c), v(n), (s = `activate`), await a(c, o.signal));
      })()
        .catch((e) => {
          o.signal.aborted ||
            ((i === `send` || i === `resend`) && (Ve(null), O(`phone`), We(``)),
            s === `activate` && (O(`phone`), We(``)),
            (c = !0),
            L(Ie(e, s)));
        })
        .finally(() => {
          (z.current === o && (z.current = null),
            o.signal.aborted || Ge(null),
            (o.signal.aborted || c) && S?.());
        });
    }),
      (tt = (e) => {
        if ((e.preventDefault(), q || D === `success`)) {
          x();
          return;
        }
        J(ze[D]);
      }));
    let c = w ? `h3` : re,
      u = w ? `div` : t;
    ((U = D === `phone` || D === `verification`),
      (et = r),
      (rt = w ? `base` : void 0),
      (it = w ? `sm` : void 0),
      (at = w ? `secondary` : void 0),
      n[62] !== c || n[63] !== w || n[64] !== U || n[65] !== D
        ? ((Q =
            w && U
              ? null
              : (0, M.jsxs)(c, {
                  children: [
                    D === `phone`
                      ? (0, M.jsx)(s, {
                          id: `restricted.aeon.messaging.phone.title`,
                          defaultMessage: `What’s your number?`,
                          description: `Title of the first step for connecting a phone number to a dot`,
                        })
                      : null,
                    D === `verification`
                      ? (0, M.jsx)(s, {
                          id: `restricted.aeon.messaging.verification.title`,
                          defaultMessage: `Enter verification code`,
                          description: `Title of the phone verification step for connecting text messages to a dot`,
                        })
                      : null,
                    D === `success`
                      ? (0, M.jsx)(s, {
                          id: `restricted.aeon.messaging.success.sendFirstText`,
                          defaultMessage: `Send your first text`,
                          description: `Title prompting the user to initiate the conversation after their phone is connected`,
                        })
                      : null,
                    D === `removal`
                      ? (0, M.jsx)(s, {
                          id: `restricted.aeon.messaging.removal.title`,
                          defaultMessage: `Remove phone number?`,
                          description: `Title of the confirmation dialog for removing a phone number from a dot`,
                        })
                      : null,
                  ],
                })),
          (n[62] = c),
          (n[63] = w),
          (n[64] = U),
          (n[65] = D),
          (n[66] = Q))
        : (Q = n[66]),
      ($e = u),
      n[67] !== h || n[68] !== D
        ? ((Z =
            D === `phone`
              ? (0, M.jsx)(s, {
                  id: `restricted.aeon.messaging.phone.description.namedDot`,
                  defaultMessage: `Enter your phone number to start texting {hasOrbitName, select, true {<b>{orbitName}</b>} other {your <b>dot</b>}}`,
                  description: `Instructions for entering the user's phone number. Use the private nickname when present; dot is the untranslated term for the user's agent. The b tag makes the name bold.`,
                  values: { orbitName: h, hasOrbitName: !ie(h), b: Me },
                })
              : null),
          (n[67] = h),
          (n[68] = D),
          (n[69] = Z))
        : (Z = n[69]),
      (nt =
        D === `verification` && w
          ? (0, M.jsx)(s, {
              id: `restricted.aeon.messaging.verification.inlineDescription`,
              defaultMessage: `Enter the code we sent to {phoneNumber}. <resend>Resend</resend>`,
              description: `Instructions below the six-digit verification code. phoneNumber is the user’s formatted phone number; resend is the inline action for requesting another code.`,
              values: {
                phoneNumber: e?.country === `US` ? e.formatNational() : H,
                resend: (e) =>
                  (0, M.jsx)(o, {
                    className: `inline-flex align-baseline underline`,
                    color: `ghostSecondary`,
                    size: `inline`,
                    type: `button`,
                    disabled: W,
                    loading: F === `resend`,
                    onClick: () => J(`resend`),
                    children: e,
                  }),
              },
            })
          : null),
      (n[16] = l),
      (n[17] = se),
      (n[18] = N),
      (n[19] = A),
      (n[20] = C),
      (n[21] = P),
      (n[22] = w),
      (n[23] = _),
      (n[24] = I),
      (n[25] = fe),
      (n[26] = f),
      (n[27] = y),
      (n[28] = v),
      (n[29] = x),
      (n[30] = S),
      (n[31] = h),
      (n[32] = F),
      (n[33] = k),
      (n[34] = D),
      (n[35] = $e),
      (n[36] = et),
      (n[37] = B),
      (n[38] = V),
      (n[39] = H),
      (n[40] = tt),
      (n[41] = U),
      (n[42] = W),
      (n[43] = G),
      (n[44] = K),
      (n[45] = q),
      (n[46] = J),
      (n[47] = Y),
      (n[48] = X),
      (n[49] = Z),
      (n[50] = nt),
      (n[51] = rt),
      (n[52] = it),
      (n[53] = at),
      (n[54] = Q),
      (n[55] = ot));
  } else
    (($e = n[35]),
      (et = n[36]),
      (B = n[37]),
      (V = n[38]),
      (H = n[39]),
      (tt = n[40]),
      (U = n[41]),
      (W = n[42]),
      (G = n[43]),
      (K = n[44]),
      (q = n[45]),
      (J = n[46]),
      (Y = n[47]),
      (X = n[48]),
      (Z = n[49]),
      (nt = n[50]),
      (rt = n[51]),
      (it = n[52]),
      (at = n[53]),
      (Q = n[54]),
      (ot = n[55]));
  let st;
  n[70] !== w || n[71] !== H || n[72] !== F || n[73] !== J || n[74] !== D
    ? ((st =
        D === `verification` && !w
          ? (0, M.jsxs)(M.Fragment, {
              children: [
                (0, M.jsx)(`span`, {
                  className: `block`,
                  children: (0, M.jsx)(s, {
                    id: `restricted.aeon.messaging.verification.description`,
                    defaultMessage: `Enter the code we texted to {phoneNumber}.`,
                    description: `Instructions for entering the verification code sent to the user's formatted phone number`,
                    values: { phoneNumber: H },
                  }),
                }),
                (0, M.jsx)(`span`, {
                  className: `block`,
                  children:
                    F === `resend`
                      ? (0, M.jsx)(s, {
                          id: `restricted.aeon.messaging.verification.resendingPrompt`,
                          defaultMessage: `Didn’t get it? <resend>Resending…</resend>`,
                          description: `Prompt and disabled action shown while requesting another dot phone verification code`,
                          values: { resend: je },
                        })
                      : (0, M.jsx)(s, {
                          id: `restricted.aeon.messaging.verification.resendPrompt`,
                          defaultMessage: `Didn’t get it? <resend>Resend code</resend>`,
                          description: `Prompt and action to resend a dot phone verification code`,
                          values: {
                            resend: (e) =>
                              (0, M.jsx)(o, {
                                className: `inline-flex`,
                                color: `ghostAccent`,
                                size: `inline`,
                                type: `button`,
                                onClick: () => J(`resend`),
                                children: e,
                              }),
                          },
                        }),
                }),
              ],
            })
          : null),
      (n[70] = w),
      (n[71] = H),
      (n[72] = F),
      (n[73] = J),
      (n[74] = D),
      (n[75] = st))
    : (st = n[75]);
  let ct;
  n[76] !== H || n[77] !== h || n[78] !== D
    ? ((ct =
        D === `removal`
          ? (0, M.jsx)(s, {
              id: `restricted.aeon.messaging.removal.description.phoneLine`,
              defaultMessage: `{hasOrbitName, select, true {<b>{orbitName}</b>} other {Your <b>dot</b>}} will no longer be able to text you at <number>{phoneNumber}</number>`,
              description: `Removal description. Use the private nickname when present; dot is the untranslated term for the user's agent. phoneNumber is the number being disconnected. The b tag makes the name bold. The number tag puts the phone number on its own line.`,
              values: {
                orbitName: h,
                hasOrbitName: !ie(h),
                b: Ae,
                phoneNumber: H,
                number: ke,
              },
            })
          : null),
      (n[76] = H),
      (n[77] = h),
      (n[78] = D),
      (n[79] = ct))
    : (ct = n[79]);
  let lt;
  n[80] !== $e || n[81] !== Z || n[82] !== nt || n[83] !== st || n[84] !== ct
    ? ((lt = (0, M.jsxs)($e, { children: [Z, nt, st, ct] })),
      (n[80] = $e),
      (n[81] = Z),
      (n[82] = nt),
      (n[83] = st),
      (n[84] = ct),
      (n[85] = lt))
    : (lt = n[85]);
  let ut;
  n[86] !== et ||
  n[87] !== rt ||
  n[88] !== it ||
  n[89] !== at ||
  n[90] !== Q ||
  n[91] !== lt
    ? ((ut = (0, M.jsx)(et, {
        titleSize: rt,
        subtitleSize: it,
        subtitleTone: at,
        title: Q,
        subtitle: lt,
      })),
      (n[86] = et),
      (n[87] = rt),
      (n[88] = it),
      (n[89] = at),
      (n[90] = Q),
      (n[91] = lt),
      (n[92] = ut))
    : (ut = n[92]);
  let dt = ut,
    ft;
  n[93] !== V || n[94] !== Ke || n[95] !== Y || n[96] !== D
    ? ((ft =
        (D === `verification` && Ke) || Y != null
          ? (0, M.jsxs)(`div`, {
              className: `flex w-full items-start justify-center`,
              children: [
                D === `verification` && Ke
                  ? (0, M.jsx)(`p`, {
                      role: `status`,
                      className: `text-sm text-secondary`,
                      children: (0, M.jsx)(s, {
                        id: `restricted.aeon.messaging.verification.resent`,
                        defaultMessage: `We sent you a new code`,
                        description: `Confirmation that another dot phone verification code was sent`,
                      }),
                    })
                  : null,
                !Ke && Y != null ? (0, M.jsx)(Fe, { error: Y, id: V }) : null,
              ],
            })
          : null),
      (n[93] = V),
      (n[94] = Ke),
      (n[95] = Y),
      (n[96] = D),
      (n[97] = ft))
    : (ft = n[97]);
  let pt = ft,
    mt = w && `items-center`,
    ht;
  n[98] === mt
    ? (ht = n[99])
    : ((ht = i(`flex w-full flex-col gap-3`, mt)), (n[98] = mt), (n[99] = ht));
  let gt;
  n[100] !== A ||
  n[101] !== w ||
  n[102] !== V ||
  n[103] !== de ||
  n[104] !== W ||
  n[105] !== G ||
  n[106] !== k ||
  n[107] !== D
    ? ((gt =
        D === `phone`
          ? (0, M.jsxs)(`div`, {
              className: w
                ? `flex w-full min-w-0 flex-wrap items-center justify-center gap-2`
                : `w-full max-w-xs text-center`,
              children: [
                w
                  ? (0, M.jsx)(`div`, {
                      className: `shrink-0`,
                      children: (0, M.jsx)(ce, {
                        "aria-label": de.formatMessage({
                          id: `restricted.aeon.messaging.phone.countryCode`,
                          defaultMessage: `Country code`,
                          description: `Accessible label for the international dialing prefix beside the national phone number in dot text setup`,
                        }),
                        "aria-describedby": G ? V : void 0,
                        "aria-invalid": G,
                        autoComplete: `tel-country-code`,
                        disabled: W,
                        maxLength: 4,
                        name: `country-code`,
                        autoSize: !0,
                        required: !0,
                        type: `tel`,
                        value: A,
                        variant: `inline`,
                        onChange: (e) => {
                          (Be(`+${e.currentTarget.value.replace(/\D/g, ``)}`),
                            L(null));
                        },
                      }),
                    })
                  : null,
                (0, M.jsx)(`div`, {
                  className: w ? `max-w-60 min-w-0` : void 0,
                  children: (0, M.jsx)(ce, {
                    "aria-label": de.formatMessage({
                      id: `restricted.aeon.messaging.phone.inputLabel`,
                      defaultMessage: `Phone number`,
                      description: `Accessible label for the phone number used to receive text messages from a dot`,
                    }),
                    "aria-describedby": G ? V : void 0,
                    "aria-invalid": G,
                    autoComplete: w ? `tel-national` : `tel`,
                    autoFocus: !0,
                    disabled: W,
                    name: `phone-number`,
                    placeholder: de.formatMessage({
                      id: `restricted.aeon.messaging.phone.placeholder`,
                      defaultMessage: `(555) 555-5555`,
                      description: `Example US phone number formatted with its area code`,
                    }),
                    required: !0,
                    type: `tel`,
                    value: k,
                    variant: w ? `inline` : `default`,
                    onChange: (e) => {
                      let t = e.currentTarget.value;
                      if (w) {
                        let e = new Se(),
                          n = t.trimStart().startsWith(`+`),
                          r = e.input(n ? t : `${A}${t}`);
                        (n &&
                          e.getCallingCode() != null &&
                          Be(`+${e.getCallingCode()}`),
                          Ce(
                            e.getNumber()?.formatNational() ??
                              (n ? r.replace(/^\+\d+\s*/, ``) : t),
                          ));
                      } else Ce(we(t, `US`));
                      L(null);
                    },
                  }),
                }),
              ],
            })
          : null),
      (n[100] = A),
      (n[101] = w),
      (n[102] = V),
      (n[103] = de),
      (n[104] = W),
      (n[105] = G),
      (n[106] = k),
      (n[107] = D),
      (n[108] = gt))
    : (gt = n[108]);
  let _t;
  n[109] !== P ||
  n[110] !== B ||
  n[111] !== w ||
  n[112] !== V ||
  n[113] !== W ||
  n[114] !== J ||
  n[115] !== D
    ? ((_t =
        D === `verification`
          ? (0, M.jsx)(Pe, {
              code: P,
              compact: w,
              disabled: W,
              errorId: B ? V : void 0,
              invalid: B,
              onChange: (e) => {
                (We(e), L(null), !w && e.length === Re && J(`verify`, e));
              },
            })
          : null),
      (n[109] = P),
      (n[110] = B),
      (n[111] = w),
      (n[112] = V),
      (n[113] = W),
      (n[114] = J),
      (n[115] = D),
      (n[116] = _t))
    : (_t = n[116]);
  let vt;
  n[117] !== h || n[118] !== q || n[119] !== D || n[120] !== R
    ? ((vt =
        D === `success` && !q && R != null
          ? (0, M.jsx)(pe, {
              destination: R.destination_phone_number,
              conversationId: c(R.thread_id),
              orbitName: h,
            })
          : null),
      (n[117] = h),
      (n[118] = q),
      (n[119] = D),
      (n[120] = R),
      (n[121] = vt))
    : (vt = n[121]);
  let yt = !w || !U ? pt : null,
    bt;
  n[122] !== D ||
  n[123] !== ht ||
  n[124] !== gt ||
  n[125] !== _t ||
  n[126] !== vt ||
  n[127] !== yt
    ? ((bt = (0, M.jsxs)(
        `div`,
        { className: ht, children: [gt, _t, vt, yt] },
        D,
      )),
      (n[122] = D),
      (n[123] = ht),
      (n[124] = gt),
      (n[125] = _t),
      (n[126] = vt),
      (n[127] = yt),
      (n[128] = bt))
    : (bt = n[128]);
  let xt = bt,
    St = D !== `success`,
    Ct;
  n[129] !== w || n[130] !== W || n[131] !== D
    ? ((Ct =
        D === `verification`
          ? (0, M.jsx)(o, {
              className: w ? `flex-1` : void 0,
              color: `secondary`,
              size: w ? `detailAction` : void 0,
              disabled: W,
              type: `button`,
              onClick: () => {
                (O(`phone`), We(``), L(null), qe(!1));
              },
              children: (0, M.jsx)(s, {
                id: `restricted.aeon.messaging.phone.back`,
                defaultMessage: `Back`,
                description: `Back button in the dot phone setup dialog. Returns from code verification to phone number entry so the user can choose another number.`,
              }),
            })
          : null),
      (n[129] = w),
      (n[130] = W),
      (n[131] = D),
      (n[132] = Ct))
    : (Ct = n[132]);
  let wt;
  n[133] !== w || n[134] !== h || n[135] !== q || n[136] !== D || n[137] !== R
    ? ((wt =
        D === `success` && !q && R != null
          ? (0, M.jsx)(_e, {
              destination: R.destination_phone_number,
              conversationId: c(R.thread_id),
              orbitName: h,
              color: w ? `accent` : `primary`,
              size: `dialogAction`,
            })
          : null),
      (n[133] = w),
      (n[134] = h),
      (n[135] = q),
      (n[136] = D),
      (n[137] = R),
      (n[138] = wt))
    : (wt = n[138]);
  let Tt = w && D === `verification` ? `flex-1` : void 0,
    Et =
      W || (D === `phone` && !ot) || (D === `verification` && P.length !== Re),
    Dt = F === `activate` || F === `remove` || F === `send` || F === `verify`,
    Ot = w ? `detailAction` : `dialogAction`,
    kt;
  n[139] !== q || n[140] !== D
    ? ((kt =
        D === `success` || q
          ? (0, M.jsx)(s, {
              id: `restricted.aeon.messaging.success.close`,
              defaultMessage: `Close`,
              description: `Closes the dot texting setup result`,
            })
          : null),
      (n[139] = q),
      (n[140] = D),
      (n[141] = kt))
    : (kt = n[141]);
  let $;
  n[142] !== w || n[143] !== K || n[144] !== q || n[145] !== D
    ? (($ =
        w && D === `phone` && !K && !q
          ? (0, M.jsx)(s, {
              id: `restricted.aeon.messaging.phone.sendConfirmation`,
              defaultMessage: `Send confirmation text`,
              description: `Sends a verification code to the phone number entered in dot contact setup`,
            })
          : null),
      (n[142] = w),
      (n[143] = K),
      (n[144] = q),
      (n[145] = D),
      (n[146] = $))
    : ($ = n[146]);
  let At;
  n[147] !== w || n[148] !== q || n[149] !== D
    ? ((At =
        w && D === `verification` && !q
          ? (0, M.jsx)(s, {
              id: `restricted.aeon.messaging.phone.verifyNumber`,
              defaultMessage: `Verify phone number`,
              description: `Verifies the code entered in dot contact setup`,
            })
          : null),
      (n[147] = w),
      (n[148] = q),
      (n[149] = D),
      (n[150] = At))
    : (At = n[150]);
  let jt;
  n[151] !== w || n[152] !== U || n[153] !== K || n[154] !== q || n[155] !== D
    ? ((jt =
        U && !q && (!w || (D === `phone` && K))
          ? (0, M.jsx)(s, {
              id: `restricted.aeon.messaging.phone.continue`,
              defaultMessage: `Continue`,
              description: `Advances dot phone setup after entering a phone number or verification code`,
            })
          : null),
      (n[151] = w),
      (n[152] = U),
      (n[153] = K),
      (n[154] = q),
      (n[155] = D),
      (n[156] = jt))
    : (jt = n[156]);
  let Mt;
  n[157] !== q || n[158] !== D
    ? ((Mt =
        D === `removal` && !q
          ? (0, M.jsx)(s, {
              id: `restricted.aeon.messaging.removal.confirm`,
              defaultMessage: `Remove`,
              description: `Confirms removing a phone number from a dot`,
            })
          : null),
      (n[157] = q),
      (n[158] = D),
      (n[159] = Mt))
    : (Mt = n[159]);
  let Nt;
  n[160] !== X ||
  n[161] !== Tt ||
  n[162] !== Et ||
  n[163] !== Dt ||
  n[164] !== Ot ||
  n[165] !== kt ||
  n[166] !== $ ||
  n[167] !== At ||
  n[168] !== jt ||
  n[169] !== Mt
    ? ((Nt = (0, M.jsxs)(o, {
        className: Tt,
        color: X,
        disabled: Et,
        loading: Dt,
        size: Ot,
        type: `submit`,
        children: [kt, $, At, jt, Mt],
      })),
      (n[160] = X),
      (n[161] = Tt),
      (n[162] = Et),
      (n[163] = Dt),
      (n[164] = Ot),
      (n[165] = kt),
      (n[166] = $),
      (n[167] = At),
      (n[168] = jt),
      (n[169] = Mt),
      (n[170] = Nt))
    : (Nt = n[170]);
  let Pt;
  n[171] !== St || n[172] !== Ct || n[173] !== wt || n[174] !== Nt
    ? ((Pt = (0, M.jsxs)(ne, {
        expandSingleButton: St,
        children: [Ct, wt, Nt],
      })),
      (n[171] = St),
      (n[172] = Ct),
      (n[173] = wt),
      (n[174] = Nt),
      (n[175] = Pt))
    : (Pt = n[175]);
  let Ft = Pt,
    It;
  n[176] !== w || n[177] !== D
    ? ((It =
        D !== `removal` && D !== `success`
          ? (0, M.jsx)(`p`, {
              className: w
                ? `text-center text-xs leading-tight text-secondary select-text`
                : `mt-4 text-center text-sm text-secondary select-text`,
              children: (0, M.jsx)(s, {
                id: `restricted.aeon.messaging.phone.consent`,
                defaultMessage: `By continuing, you agree to automated and AI voice calls and texts to and from OpenAI at this number. Your texts go through a third-party provider. Message & data rates may apply. Text STOP to stop. <learnMore>Learn more</learnMore> · <privacy>Privacy Policy</privacy> · <terms>Terms</terms>`,
                description: `Legal consent shown before setting up texting for a dot. Users agree to automated and AI voice calls and texts with OpenAI and see third-party, rates, and opt-out disclosures. STOP is the literal SMS opt-out keyword. The three rich-text tags link to the Help Center, Privacy Policy, and Terms.`,
                values: { learnMore: Oe, privacy: De, terms: Ee },
              }),
            })
          : null),
      (n[176] = w),
      (n[177] = D),
      (n[178] = It))
    : (It = n[178]);
  let Lt = It,
    Rt = se && D !== `removal`,
    zt;
  n[179] !== Ft ||
  n[180] !== Lt ||
  n[181] !== w ||
  n[182] !== pt ||
  n[183] !== xt ||
  n[184] !== tt ||
  n[185] !== dt ||
  n[186] !== U ||
  n[187] !== Rt ||
  n[188] !== D
    ? ((zt = Rt
        ? (0, M.jsx)(te, {
            variant: w ? `chatgpt` : `default`,
            children: (0, M.jsx)(xe, {
              atCapacity: !0,
              titleAs: w ? `h3` : re,
            }),
          })
        : (0, M.jsx)(te, {
            as: `form`,
            className: `text-center`,
            size: w ? void 0 : `viewport`,
            variant: w ? `chatgpt` : `default`,
            onSubmit: tt,
            children: w
              ? (0, M.jsxs)(M.Fragment, {
                  children: [
                    (0, M.jsx)(me, {
                      description: null,
                      disclaimer: Lt,
                      children: U
                        ? (0, M.jsxs)(`div`, {
                            className: `flex w-full flex-col items-center gap-9`,
                            children: [
                              xt,
                              (0, M.jsxs)(`div`, {
                                className: `flex flex-col gap-2`,
                                children: [dt, pt],
                              }),
                            ],
                          })
                        : (0, M.jsxs)(M.Fragment, { children: [dt, xt] }),
                    }),
                    (0, M.jsx)(`div`, {
                      className: `mt-6 shrink-0`,
                      children: Ft,
                    }),
                  ],
                })
              : (0, M.jsxs)(M.Fragment, {
                  children: [
                    (0, M.jsx)(a, { children: dt }),
                    D !== `removal` || pt != null
                      ? (0, M.jsx)(a, { children: xt })
                      : null,
                    (0, M.jsxs)(a, { children: [Ft, Lt] }),
                  ],
                }),
          })),
      (n[179] = Ft),
      (n[180] = Lt),
      (n[181] = w),
      (n[182] = pt),
      (n[183] = xt),
      (n[184] = tt),
      (n[185] = dt),
      (n[186] = U),
      (n[187] = Rt),
      (n[188] = D),
      (n[189] = zt))
    : (zt = n[189]);
  let Bt = zt;
  if (w) return Bt;
  let Vt = D === `removal`,
    Ht;
  n[190] === oe
    ? (Ht = n[191])
    : ((Ht = {
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), oe());
        },
      }),
      (n[190] = oe),
      (n[191] = Ht));
  let Ut = !W,
    Wt;
  n[192] !== x || n[193] !== W
    ? ((Wt = (e) => {
        !e && !W && x();
      }),
      (n[192] = x),
      (n[193] = W),
      (n[194] = Wt))
    : (Wt = n[194]);
  let Gt;
  return (
    n[195] !== Bt ||
    n[196] !== W ||
    n[197] !== Vt ||
    n[198] !== Ht ||
    n[199] !== Ut ||
    n[200] !== Wt
      ? ((Gt = (0, M.jsx)(p, {
          autoFocusCloseButton: Vt,
          contentProps: Ht,
          open: !0,
          size: `compact`,
          shouldIgnoreClickOutside: W,
          showDialogClose: Ut,
          onOpenChange: Wt,
          children: Bt,
        })),
        (n[195] = Bt),
        (n[196] = W),
        (n[197] = Vt),
        (n[198] = Ht),
        (n[199] = Ut),
        (n[200] = Wt),
        (n[201] = Gt))
      : (Gt = n[201]),
    Gt
  );
}
function Ee(e) {
  return (0, M.jsx)(S, {
    appearance: `secondary`,
    href: `https://openai.com/policies/row-terms-of-use/`,
    initiator: `side_panel_menu`,
    isBrowserEnabled: !1,
    openTarget: `external-browser`,
    children: e,
  });
}
function De(e) {
  return (0, M.jsx)(S, {
    appearance: `secondary`,
    href: `https://openai.com/policies/row-privacy-policy/`,
    initiator: `side_panel_menu`,
    isBrowserEnabled: !1,
    openTarget: `external-browser`,
    children: e,
  });
}
function Oe(e) {
  return (0, M.jsx)(S, {
    appearance: `secondary`,
    href: `https://help.openai.com/articles/20001530`,
    initiator: `side_panel_menu`,
    isBrowserEnabled: !1,
    openTarget: `external-browser`,
    children: e,
  });
}
function ke(e) {
  return (0, M.jsx)(`span`, {
    className: `block whitespace-nowrap`,
    children: e,
  });
}
function Ae(e) {
  return (0, M.jsx)(`strong`, { children: e });
}
function je(e) {
  return (0, M.jsx)(o, {
    className: `inline-flex`,
    color: `ghostSecondary`,
    size: `inline`,
    disabled: !0,
    type: `button`,
    children: e,
  });
}
function Me(e) {
  return (0, M.jsx)(`strong`, { children: e });
}
function Ne() {
  return !0;
}
function Pe(e) {
  let t = (0, Le.c)(32),
    {
      code: n,
      compact: r,
      disabled: a,
      errorId: o,
      invalid: c,
      onChange: l,
    } = e,
    u = ee(),
    te;
  t[0] === n.length
    ? (te = t[1])
    : ((te = { start: n.length, end: n.length }),
      (t[0] = n.length),
      (t[1] = te));
  let [d, ne] = (0, j.useState)(te),
    f = r ? `w-52` : `w-full max-w-xs`,
    p;
  t[2] === f
    ? (p = t[3])
    : ((p = i(`m-0 flex max-w-full border-0 p-0`, f)), (t[2] = f), (t[3] = p));
  let m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, M.jsx)(`legend`, {
        className: `sr-only`,
        children: (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.verification.codeLabel`,
          defaultMessage: `Verification code`,
          description: `Accessible label for the code sent while connecting a dot phone number`,
        }),
      })),
      (t[4] = m))
    : (m = t[4]);
  let re = r ? `gap-1.5` : `gap-2.5`,
    h;
  t[5] === re
    ? (h = t[6])
    : ((h = i(`group relative flex w-full items-center justify-between`, re)),
      (t[5] = re),
      (t[6] = h));
  let g;
  t[7] === u
    ? (g = t[8])
    : ((g = u.formatMessage({
        id: `restricted.aeon.messaging.verification.codeInput`,
        defaultMessage: `Verification code`,
        description: `Accessible label for entering the code sent while connecting a dot phone number`,
      })),
      (t[7] = u),
      (t[8] = g));
  let _;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (e) => {
        ne({
          start: e.currentTarget.selectionStart ?? 0,
          end: e.currentTarget.selectionEnd ?? 0,
        });
      }),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] === l
    ? (v = t[11])
    : ((v = (e) => l(e.currentTarget.value.replace(/\D/g, ``).slice(0, Re))),
      (t[10] = l),
      (t[11] = v));
  let y;
  t[12] !== n ||
  t[13] !== a ||
  t[14] !== o ||
  t[15] !== c ||
  t[16] !== g ||
  t[17] !== v
    ? ((y = (0, M.jsx)(`input`, {
        className: `absolute inset-0 z-10 cursor-interaction opacity-0 outline-none disabled:cursor-not-allowed`,
        "aria-describedby": o,
        "aria-invalid": c,
        "aria-label": g,
        autoComplete: `one-time-code`,
        autoFocus: !0,
        disabled: a,
        inputMode: `numeric`,
        pattern: `[0-9]*`,
        type: `text`,
        value: n,
        onSelect: _,
        onChange: v,
      })),
      (t[12] = n),
      (t[13] = a),
      (t[14] = o),
      (t[15] = c),
      (t[16] = g),
      (t[17] = v),
      (t[18] = y))
    : (y = t[18]);
  let b;
  t[19] !== n || t[20] !== r || t[21] !== a || t[22] !== c || t[23] !== d
    ? ((b = Array.from({ length: Re }, (e, t) =>
        (0, M.jsxs)(
          j.Fragment,
          {
            children: [
              r && t === 3
                ? (0, M.jsx)(`span`, {
                    "aria-hidden": !0,
                    className: `text-secondary`,
                    children: `-`,
                  })
                : null,
              (0, M.jsx)(`span`, {
                "aria-hidden": !0,
                className: i(
                  `flex min-w-0 flex-1 items-center justify-center rounded-md border border-transparent leading-normal font-normal tracking-normal text-default group-has-[:disabled]:cursor-not-allowed`,
                  r
                    ? `h-9 bg-surface text-heading-lg leading-7 shadow-sm`
                    : `h-12 bg-secondary-soft text-heading-md group-has-[:disabled]:opacity-40`,
                  !a &&
                    t === Math.min(d.start, 5) &&
                    `group-focus-within:ring-1 group-focus-within:ring-ring`,
                  c && `ring-1 ring-text-danger`,
                ),
                children: (0, M.jsx)(`span`, {
                  className: i(
                    t >= d.start &&
                      t < d.end &&
                      `group-focus-within:bg-info-solid group-focus-within:text-info-solid`,
                    !n[t] && `text-tertiary`,
                  ),
                  children: n[t] ?? (r ? `0` : ``),
                }),
              }),
            ],
          },
          `aeon-phone-code-${t}`,
        ),
      )),
      (t[19] = n),
      (t[20] = r),
      (t[21] = a),
      (t[22] = c),
      (t[23] = d),
      (t[24] = b))
    : (b = t[24]);
  let x;
  t[25] !== y || t[26] !== b || t[27] !== h
    ? ((x = (0, M.jsxs)(`label`, { className: h, children: [y, b] })),
      (t[25] = y),
      (t[26] = b),
      (t[27] = h),
      (t[28] = x))
    : (x = t[28]);
  let ie;
  return (
    t[29] !== x || t[30] !== p
      ? ((ie = (0, M.jsxs)(`fieldset`, { className: p, children: [m, x] })),
        (t[29] = x),
        (t[30] = p),
        (t[31] = ie))
      : (ie = t[31]),
    ie
  );
}
function Fe(e) {
  let t = (0, Le.c)(4),
    { error: n, id: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = {
        activation: (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.activation`,
          defaultMessage: `Your number is verified, but texting couldn’t be enabled. Try again`,
          description: `Error shown when a dot phone number was verified but its texting connection could not be enabled`,
        }),
        "already-bound": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.alreadyBound`,
          defaultMessage: `This phone number is already linked to another account`,
          description: `Error shown when a dot phone number belongs to another account`,
        }),
        "challenge-changed": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.challengeChanged`,
          defaultMessage: `This verification session changed. Request a new code and try again`,
          description: `Error shown when a dot phone verification challenge is no longer current`,
        }),
        "expired-code": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.expiredCode`,
          defaultMessage: `That code expired. Resend the code and try again`,
          description: `Error shown when a dot phone verification code expired`,
        }),
        generic: (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.generic`,
          defaultMessage: `Couldn’t complete phone setup. Try again`,
          description: `Generic error shown when dot phone setup fails`,
        }),
        "invalid-code": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.invalidCode`,
          defaultMessage: `That code isn’t right. Check it and try again`,
          description: `Error shown when the dot phone verification code is incorrect`,
        }),
        "imessage-not-supported": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.imessageNotSupported`,
          defaultMessage: `iMessage isn’t available for this phone number. Turn on iMessage for this number in your iPhone’s Settings and try again, or use a different number`,
          description: `Error in the dot phone setup dialog after a verified phone number fails the iMessage reachability check. The user can enable Apple's iMessage service for this number and retry enabling texting without requesting another verification code.`,
        }),
        "rcs-not-supported": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.rcsNotSupported`,
          defaultMessage: `RCS isn’t available for this phone number. Turn on RCS in your phone’s messaging settings and try again, or use a different number`,
          description: `Error in the dot phone setup dialog when the user's verified phone number cannot receive RCS messages. RCS is a messaging service enabled in the phone's messaging settings. The user can enable it and retry, or choose another number.`,
        }),
        "messaging-not-supported": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.messagingNotSupported`,
          defaultMessage: `This phone number can’t receive iMessage or RCS messages. Check your phone’s messaging settings and try again, or use a different number`,
          description: `Error in the dot phone setup dialog when the user's verified phone number cannot receive either iMessage or RCS messages. The user can check their phone's messaging settings and retry without requesting another verification code, or choose another number.`,
        }),
        "verification-not-allowed": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.verificationNotAllowed`,
          defaultMessage: `We couldn’t send a verification code to this number. Try a different number`,
          description: `Error in the dot phone setup dialog when the verification provider rejects sending a code to this number, for example because of fraud protection or a geographic restriction. The user can enter a different number. This error does not indicate whether iMessage or RCS is supported.`,
        }),
        "messaging-check-unavailable": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.messagingCheckUnavailable`,
          defaultMessage: `Couldn’t check whether texting is available for this number. Try again in a moment`,
          description: `Temporary error in the dot phone setup dialog when the iMessage or RCS capability check fails or is rate limited. The phone is already verified; retrying checks messaging support again without sending another verification code.`,
        }),
        "invalid-phone": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.invalidPhone`,
          defaultMessage: `Enter a valid phone number with its country code`,
          description: `Error shown when a phone number cannot be used for the dot phone setup`,
        }),
        "rate-limited": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.rateLimited`,
          defaultMessage: `Too many attempts. Try again later`,
          description: `Error shown when dot phone verification is temporarily rate limited`,
        }),
        removal: (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.removal`,
          defaultMessage: `Couldn’t remove phone number. Try again`,
          description: `Error shown when a dot phone number could not be removed`,
        }),
        "refresh-required": (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.refreshRequired`,
          defaultMessage: `Your verified phone number changed. Close this window and try again`,
          description: `Error shown when dot phone setup needs to reload the latest verified phone number before texting can be enabled`,
        }),
        unavailable: (0, M.jsx)(s, {
          id: `restricted.aeon.messaging.error.unavailable`,
          defaultMessage: `Phone setup isn’t available for this account right now`,
          description: `Error shown when dot phone messaging is unavailable for the current account`,
        }),
      }),
      (t[0] = i))
    : (i = t[0]);
  let a = i[n],
    o;
  return (
    t[1] !== r || t[2] !== a
      ? ((o = (0, M.jsx)(`p`, {
          id: r,
          role: `alert`,
          className: `text-sm text-danger`,
          children: a,
        })),
        (t[1] = r),
        (t[2] = a),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function Ie(e, t) {
  let n = `generic`;
  if (
    (t === `activate` ? (n = `activation`) : t === `remove` && (n = `removal`),
    !(e instanceof g))
  )
    return n;
  switch (e.errorCode) {
    case `imessage_not_supported`:
      return `imessage-not-supported`;
    case `rcs_not_supported`:
      return `rcs-not-supported`;
    case `messaging_not_supported`:
      return `messaging-not-supported`;
    case `messaging_capability_unavailable`:
      return `messaging-check-unavailable`;
    case `invalid_phone_number`:
      return `invalid-phone`;
    case `phone_already_bound`:
      return `already-bound`;
    case `phone_binding_changed`:
      return t === `activate` || t === `remove`
        ? `refresh-required`
        : `challenge-changed`;
    case `verified_phone_required`:
      return `refresh-required`;
    case `invalid_verification_code`:
      return `invalid-code`;
    case `phone_verification_expired`:
      return `expired-code`;
    case `phone_verification_rate_limited`:
      return `rate-limited`;
    case `phone_verification_not_allowed`:
      return `verification-not-allowed`;
    case `aeon_messaging_unavailable`:
    case `phone_verification_unavailable`:
    case `texting_enrollment_closed`:
      return `unavailable`;
    case `connector_link_unavailable`:
    case `primary_aeon_required`:
      return `activation`;
    case void 0:
  }
  return e.status === 429
    ? `rate-limited`
    : e.status === 410
      ? `expired-code`
      : e.status === 403
        ? t === `verify`
          ? `invalid-code`
          : t === `activate` || t === `remove`
            ? t === `activate`
              ? `activation`
              : `removal`
            : `unavailable`
        : e.status === 503
          ? `unavailable`
          : n;
}
var Le, j, M, Re, ze;
function Be() {
  return (Be = e(() => {
    ((Le = _()),
      d(),
      Ce(),
      Te(),
      be(),
      y(),
      (j = m()),
      l(),
      u(),
      v(),
      f(),
      oe(),
      se(),
      n(),
      x(),
      C(),
      ge(),
      he(),
      k(),
      (M = h()),
      (Re = 6),
      (ze = { phone: `send`, removal: `remove`, verification: `verify` }));
  }))();
}
Be();
export { A as AeonMessagingPhoneSetupDialog };
//# sourceMappingURL=setup-dialog-6c62d7e58f0e.js.map
