import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  FE as n,
  Hcn as r,
  IE as i,
  ME as a,
  Nin as o,
  Oin as s,
  P4 as ee,
  PE as c,
  Rdn as l,
  Rin as te,
  Stn as ne,
  Ucn as u,
  ZS as d,
  _7 as re,
  _Yt as f,
  _dn as p,
  cfn as m,
  dYt as ie,
  eC as ae,
  eln as h,
  g6 as oe,
  gYt as se,
  jjt as ce,
  kjt as g,
  l6 as le,
  sfn as _,
  tC as ue,
  uYt as v,
  udn as de,
  vtt as fe,
  xtn as pe,
  zT as y,
} from "./app-shared-122c56612a72.js";
import {
  Uln as me,
  Vln as b,
  XOn as x,
  YOn as he,
} from "./app-initial-69cd8dbddec5.js";
import { n as S, t as C } from "./radio-group-c6de589910c8.js";
function w(e) {
  return _e.test(e);
}
function ge() {
  if (!(typeof window > `u`))
    try {
      let e = JSON.parse(window.sessionStorage.getItem(T) ?? `null`);
      return typeof e != `object` ||
        !e ||
        !(`phoneNumber` in e) ||
        typeof e.phoneNumber != `string` ||
        !w(e.phoneNumber) ||
        !(`channel` in e) ||
        (e.channel !== `sms` && e.channel !== `phone_voice_call`)
        ? void 0
        : { phoneNumber: e.phoneNumber, channel: e.channel };
    } catch {
      return;
    }
}
var T, _e;
function ve() {
  return (ve = e(() => {
    ((T = `business-profile-verification-debug-override`),
      (_e = /^\+[1-9][0-9]{7,14}$/));
  }))();
}
function E(e) {
  let n = (0, be.c)(21),
    { className: r, order: i, children: a } = e;
  if (t()) {
    let e;
    return (
      n[0] !== a || n[1] !== r
        ? ((e = (0, xe.jsx)(`div`, { className: r, children: a })),
          (n[0] = a),
          (n[1] = r),
          (n[2] = e))
        : (e = n[2]),
      e
    );
  }
  let o = 0.04 + i * 0.05,
    s = 0.25 + i * 0.05,
    ee;
  n[3] !== o || n[4] !== s
    ? ((ee = [0, o, s, 1]), (n[3] = o), (n[4] = s), (n[5] = ee))
    : (ee = n[5]);
  let c = ee,
    l,
    te;
  n[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { opacity: 0, y: 16 }),
      (te = { opacity: [0, 0, 1, 1], y: [16, 16, 0, 0] }),
      (n[6] = l),
      (n[7] = te))
    : ((l = n[6]), (te = n[7]));
  let u;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = [`linear`, `easeOut`, `linear`]), (n[8] = u))
    : (u = n[8]);
  let d;
  n[9] === c
    ? (d = n[10])
    : ((d = { duration: 2, times: c, ease: u }), (n[9] = c), (n[10] = d));
  let re;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = [`linear`, ye, `linear`]), (n[11] = re))
    : (re = n[11]);
  let f;
  n[12] === c
    ? (f = n[13])
    : ((f = { duration: 2, times: c, ease: re }), (n[12] = c), (n[13] = f));
  let p;
  n[14] !== d || n[15] !== f
    ? ((p = { opacity: d, y: f }), (n[14] = d), (n[15] = f), (n[16] = p))
    : (p = n[16]);
  let m;
  return (
    n[17] !== a || n[18] !== r || n[19] !== p
      ? ((m = (0, xe.jsx)(ne.div, {
          className: r,
          initial: l,
          animate: te,
          transition: p,
          children: a,
        })),
        (n[17] = a),
        (n[18] = r),
        (n[19] = p),
        (n[20] = m))
      : (m = n[20]),
    m
  );
}
function ye(e) {
  return (
    1 -
    Math.exp(-e * 7.956) *
      (Math.cos(e * 4.2942) + 1.8527 * Math.sin(e * 4.2942))
  );
}
var be, xe;
function Se() {
  return (Se = e(() => {
    ((be = _()), pe(), y(), (xe = h()));
  }))();
}
function Ce(e) {
  let t = (0, Ae.c)(263),
    {
      business: i,
      businessPreview: s,
      businessHours: c,
      actions: l,
      initialStep: ne,
      onClose: u,
    } = e,
    p = ne === void 0 ? `account` : ne,
    {
      email: m,
      onSwitchAccount: h,
      onSendCode: se,
      onResendCode: ce,
      onStartVerification: g,
      onResumeClaim: _,
      onVerifyCode: ue,
      onCheckClaim: v,
      onCancelClaim: de,
      onManageProfile: fe,
      onEditHours: pe,
    } = l,
    y = te(),
    me;
  t[0] === i.photoUrl
    ? (me = t[1])
    : ((me = i.photoUrl ? he(i.photoUrl) : null),
      (t[0] = i.photoUrl),
      (t[1] = me));
  let b = me,
    x = (0, D.useId)(),
    [C, w] = (0, D.useState)(p),
    [T] = (0, D.useState)(ge),
    [_e, ve] = (0, D.useState)(),
    ye;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = [`sms`, `call`]), (t[2] = ye))
    : (ye = t[2]);
  let [be, xe] = (0, D.useState)(ye),
    [Se, Ce] = (0, D.useState)(),
    [k, je] = (0, D.useState)(``),
    [Me, Ne] = (0, D.useState)(0),
    [A, Pe] = (0, D.useState)(null),
    [Fe, Ie] = (0, D.useState)(),
    [j, Le] = (0, D.useState)(!1),
    Re = (0, D.useRef)(!1),
    [ze, Be] = (0, D.useState)(De),
    [Ve, He] = (0, D.useState)(0),
    [Ue, We] = (0, D.useState)(Ee),
    [M, Ge] = (0, D.useState)(!1),
    [Ke, qe] = (0, D.useState)(!1),
    N = f(),
    Je;
  t[3] !== p || t[4] !== _
    ? ((Je =
        _ != null &&
        [`pending`, `in_progress`, `needs_information`].includes(p)),
      (t[3] = p),
      (t[4] = _),
      (t[5] = Je))
    : (Je = t[5]);
  let Ye = (0, D.useRef)(Je),
    P;
  t[6] === x
    ? (P = t[7])
    : ((P = [`business-claim-preview`, x]), (t[6] = x), (t[7] = P));
  let F;
  t[8] !== v || t[9] !== _
    ? ((F = async () => {
        if (Ye.current && _) {
          let e = await _();
          return ((Ye.current = !1), e);
        }
        return v?.() ?? { step: `review` };
      }),
      (t[8] = v),
      (t[9] = _),
      (t[10] = F))
    : (F = t[10]);
  let I;
  t[11] !== M || t[12] !== v || t[13] !== j || t[14] !== C
    ? ((I = Oe(C) && !M && !j && v != null),
      (t[11] = M),
      (t[12] = v),
      (t[13] = j),
      (t[14] = C),
      (t[15] = I))
    : (I = t[15]);
  let L;
  t[16] === ze
    ? (L = t[17])
    : ((L = (e) =>
        e.state.status === `error` ||
        (e.state.data?.step === `delivery_pending` && Date.now() >= ze) ||
        (e.state.data != null && !Oe(e.state.data.step))
          ? !1
          : 3e3),
      (t[16] = ze),
      (t[17] = L));
  let Xe;
  t[18] !== P || t[19] !== F || t[20] !== I || t[21] !== L
    ? ((Xe = {
        queryKey: P,
        queryFn: F,
        enabled: I,
        staleTime: 0,
        refetchInterval: L,
        retry: !1,
      }),
      (t[18] = P),
      (t[19] = F),
      (t[20] = I),
      (t[21] = L),
      (t[22] = Xe))
    : (Xe = t[22]);
  let { data: Ze, isError: Qe, isFetching: $e, refetch: R } = ie(Xe),
    et;
  t[23] !== Ze || t[24] !== M || t[25] !== C
    ? ((et = Oe(C) && !M ? Ze : void 0),
      (t[23] = Ze),
      (t[24] = M),
      (t[25] = C),
      (t[26] = et))
    : (et = t[26]);
  let z = et,
    B = z?.step ?? C,
    tt = j ? null : Math.min(Me, k.length, 5),
    nt;
  t[27] === B ? (nt = t[28]) : ((nt = Oe(B)), (t[27] = B), (t[28] = nt));
  let V = nt,
    H = V || B === `delivery` || B === `code`,
    rt = z?.destination ?? Se,
    U = T?.phoneNumber ?? rt ?? i.phone,
    it = z?.availableDeliveries ?? be,
    W = _e ?? z?.delivery ?? `sms`,
    G = z?.phoneAttemptUnavailable ?? Ke,
    at;
  t[29] === z?.resendAvailableAt
    ? (at = t[30])
    : ((at = Date.parse(z?.resendAvailableAt ?? ``) || 0),
      (t[29] = z?.resendAvailableAt),
      (t[30] = at));
  let K = Math.max(0, Math.ceil((Math.max(Ve, at) - Ue) / 1e3)),
    ot = K > 0,
    st,
    ct;
  (t[31] === ot
    ? ((st = t[32]), (ct = t[33]))
    : ((st = () => {
        if (!ot) return;
        let e = setInterval(() => We(Date.now()), 1e3);
        return () => clearInterval(e);
      }),
      (ct = [ot]),
      (t[31] = ot),
      (t[32] = st),
      (t[33] = ct)),
    (0, D.useEffect)(st, ct));
  let lt;
  t[34] !== x || t[35] !== N
    ? ((lt = (e) => {
        (Ge(!1),
          qe(e.phoneAttemptUnavailable === !0),
          Ce(e.destination),
          e.availableDeliveries && xe(e.availableDeliveries),
          e.delivery && ve(e.delivery),
          He(Date.parse(e.resendAvailableAt ?? ``) || 0),
          We(Date.now()),
          Be(Date.now() + 6e4),
          N.setQueryData([`business-claim-preview`, x], e),
          w(e.step));
      }),
      (t[34] = x),
      (t[35] = N),
      (t[36] = lt))
    : (lt = t[36]);
  let q = lt,
    ut;
  t[37] !== q ||
  t[38] !== k ||
  t[39] !== M ||
  t[40] !== T ||
  t[41] !== W ||
  t[42] !== x ||
  t[43] !== de ||
  t[44] !== ce ||
  t[45] !== se ||
  t[46] !== g ||
  t[47] !== ue ||
  t[48] !== N ||
  t[49] !== C
    ? ((ut = async function (e, t) {
        let n = t === void 0 ? k : t;
        if (!(Re.current || (M && e !== `cancel`))) {
          ((Re.current = !0), Le(!0), Pe(null), Ie(void 0));
          try {
            if (
              (Oe(C) &&
                (await N.cancelQueries({
                  queryKey: [`business-claim-preview`, x],
                })),
              e === `start` && g)
            )
              q(await g());
            else if (e === `send` || e === `resend`) {
              let t = e === `resend` ? await ce() : await se(W, T?.phoneNumber);
              (je(``), q(t));
            } else if (e === `verify`) {
              let e = await ue(n);
              q({ step: e });
            } else (await de(), Ge(!1), w(`cancelled`));
          } catch (t) {
            ((e === `send` || e === `resend` || e === `start`) && Ie(ke(t)),
              Pe(e === `start` ? `send` : e));
          }
          ((Re.current = !1), Le(!1));
        }
      }),
      (t[37] = q),
      (t[38] = k),
      (t[39] = M),
      (t[40] = T),
      (t[41] = W),
      (t[42] = x),
      (t[43] = de),
      (t[44] = ce),
      (t[45] = se),
      (t[46] = g),
      (t[47] = ue),
      (t[48] = N),
      (t[49] = C),
      (t[50] = ut))
    : (ut = t[50]);
  let J = ut,
    dt;
  t[51] !== k ||
  t[52] !== M ||
  t[53] !== g ||
  t[54] !== j ||
  t[55] !== J ||
  t[56] !== G ||
  t[57] !== B
    ? ((dt = function () {
        j ||
          M ||
          (B === `account`
            ? w(`method`)
            : B === `method`
              ? g
                ? J(`start`)
                : w(`delivery`)
              : B === `delivery` && !G
                ? J(`send`)
                : B === `code` && k.length === 6 && J(`verify`));
      }),
      (t[51] = k),
      (t[52] = M),
      (t[53] = g),
      (t[54] = j),
      (t[55] = J),
      (t[56] = G),
      (t[57] = B),
      (t[58] = dt))
    : (dt = t[58]);
  let ft = dt,
    pt;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pt = { "aria-describedby": void 0 }), (t[59] = pt))
    : (pt = t[59]);
  let Y;
  t[60] !== u || t[61] !== j
    ? ((Y = (e) => {
        !e && !j && u();
      }),
      (t[60] = u),
      (t[61] = j),
      (t[62] = Y))
    : (Y = t[62]);
  let X;
  t[63] === y
    ? (X = t[64])
    : ((X = y.formatMessage({
        id: `chatgpt.localBusiness.claim.backToChat`,
        defaultMessage: `Back to ChatGPT`,
        description: `Closes the business claim flow and returns to the conversation`,
      })),
      (t[63] = y),
      (t[64] = X));
  let mt, ht;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((mt = (0, O.jsx)(ee, {})),
      (ht = (0, O.jsx)(o, {
        id: `chatgpt.localBusiness.claim.chatgpt`,
        defaultMessage: `ChatGPT`,
        description: `Product name beside the back arrow in the business claim page header`,
      })),
      (t[65] = mt),
      (t[66] = ht))
    : ((mt = t[65]), (ht = t[66]));
  let Z;
  t[67] !== u || t[68] !== j || t[69] !== X
    ? ((Z = (0, O.jsx)(`div`, {
        className: `absolute start-6 top-6 z-10`,
        children: (0, O.jsxs)(a, {
          size: `inline`,
          color: `ghostActive`,
          disabled: j,
          onClick: u,
          "aria-label": X,
          children: [mt, ht],
        }),
      })),
      (t[67] = u),
      (t[68] = j),
      (t[69] = X),
      (t[70] = Z))
    : (Z = t[70]);
  let Q;
  t[71] === b
    ? (Q = t[72])
    : ((Q = b
        ? (0, O.jsx)(`img`, {
            src: b,
            alt: ``,
            className: `aspect-video w-full object-cover`,
          })
        : (0, O.jsx)(`div`, {
            className: `flex aspect-video items-center justify-center bg-surface-tertiary text-secondary`,
            children: (0, O.jsx)(o, {
              id: `chatgpt.localBusiness.claim.photo.placeholder`,
              defaultMessage: `Business photo`,
              description: `Placeholder shown when no business photo is supplied in the claim preview`,
            }),
          })),
      (t[71] = b),
      (t[72] = Q));
  let gt = B === `success`,
    _t;
  t[73] !== s || t[74] !== gt
    ? ((_t = s(gt)), (t[73] = s), (t[74] = gt), (t[75] = _t))
    : (_t = t[75]);
  let vt;
  t[76] === _t
    ? (vt = t[77])
    : ((vt = (0, O.jsx)(`div`, { className: `p-6`, children: _t })),
      (t[76] = _t),
      (t[77] = vt));
  let yt;
  t[78] !== Q || t[79] !== vt
    ? ((yt = (0, O.jsx)(`div`, {
        className: `flex items-center justify-center bg-surface-tertiary px-6 py-20 md:px-12`,
        children: (0, O.jsxs)(`div`, {
          className: `w-full max-w-sm overflow-hidden rounded-3xl bg-surface-card`,
          children: [Q, vt],
        }),
      })),
      (t[78] = Q),
      (t[79] = vt),
      (t[80] = yt))
    : (yt = t[80]);
  let bt;
  t[81] === ft
    ? (bt = t[82])
    : ((bt = (e) => {
        (e.preventDefault(), ft());
      }),
      (t[81] = ft),
      (t[82] = bt));
  let xt;
  t[83] !== V || t[84] !== i.name || t[85] !== B
    ? ((xt =
        (B === `account` || (V && B !== `review`)) &&
        (0, O.jsx)(o, {
          id: `chatgpt.localBusiness.claim.account.title`,
          defaultMessage: `Claim {name}’s business profile`,
          description: `Heading of the account confirmation step; name is the business name`,
          values: { name: i.name },
        })),
      (t[83] = V),
      (t[84] = i.name),
      (t[85] = B),
      (t[86] = xt))
    : (xt = t[86]);
  let St;
  t[87] !== i.name || t[88] !== B
    ? ((St =
        B === `method` &&
        (0, O.jsx)(o, {
          id: `chatgpt.localBusiness.claim.method.title`,
          defaultMessage: `Choose how to verify your claim for {name}’s business profile`,
          description: `Heading for choosing a business ownership verification method; name is the business name`,
          values: { name: i.name },
        })),
      (t[87] = i.name),
      (t[88] = B),
      (t[89] = St))
    : (St = t[89]);
  let Ct;
  t[90] !== U || t[91] !== B
    ? ((Ct =
        B === `delivery` &&
        (0, O.jsx)(o, {
          id: `chatgpt.localBusiness.claim.delivery.title`,
          defaultMessage: `How would you like to receive a verification code at {phone}?`,
          description: `Heading for choosing text or phone call delivery in the business claim flow; phone is the verification destination, using the full employee test phone number when configured instead of the business phone number`,
          values: { phone: U },
        })),
      (t[90] = U),
      (t[91] = B),
      (t[92] = Ct))
    : (Ct = t[92]);
  let wt;
  t[93] !== i.phone || t[94] !== rt || t[95] !== B
    ? ((wt =
        B === `code` &&
        (0, O.jsx)(o, {
          id: `chatgpt.localBusiness.claim.code.title`,
          defaultMessage: `Enter the verification code sent to {phone}`,
          description: `Heading above the business verification code input; phone is the server-confirmed destination, which may be masked and may be an employee test phone number instead of the business phone number`,
          values: { phone: rt ?? i.phone },
        })),
      (t[93] = i.phone),
      (t[94] = rt),
      (t[95] = B),
      (t[96] = wt))
    : (wt = t[96]);
  let Tt;
  t[97] !== i.name || t[98] !== B
    ? ((Tt =
        B === `review` &&
        (0, O.jsx)(o, {
          id: `chatgpt.localBusiness.claim.review.title`,
          defaultMessage: `We’re reviewing your claim for {name}`,
          description: `Heading while the verified ownership claim awaits a decision; name is the business name`,
          values: { name: i.name },
        })),
      (t[97] = i.name),
      (t[98] = B),
      (t[99] = Tt))
    : (Tt = t[99]);
  let Et;
  t[100] !== i.name || t[101] !== B
    ? ((Et =
        B === `success` &&
        (0, O.jsx)(o, {
          id: `chatgpt.localBusiness.claim.success.title`,
          defaultMessage: `You’ve claimed {name}’s business profile`,
          description: `Heading after ownership has been approved; name is the business name`,
          values: { name: i.name },
        })),
      (t[100] = i.name),
      (t[101] = B),
      (t[102] = Et))
    : (Et = t[102]);
  let Dt;
  t[103] === B
    ? (Dt = t[104])
    : ((Dt =
        B === `failed` &&
        (0, O.jsx)(o, {
          id: `chatgpt.localBusiness.claim.failed.title`,
          defaultMessage: `This claim could not be approved`,
          description: `Terminal result of business ownership verification when the server rejected, expired, or superseded the claim. The user can return to ChatGPT; successful phone verification alone does not grant ownership.`,
        })),
      (t[103] = B),
      (t[104] = Dt));
  let Ot;
  t[105] === B
    ? (Ot = t[106])
    : ((Ot =
        B === `cancelled` &&
        (0, O.jsx)(o, {
          id: `chatgpt.localBusiness.claim.cancelled.title`,
          defaultMessage: `Your claim has been cancelled`,
          description: `Confirmation that the business ownership request was withdrawn`,
        })),
      (t[105] = B),
      (t[106] = Ot));
  let kt;
  t[107] !== xt ||
  t[108] !== St ||
  t[109] !== Ct ||
  t[110] !== wt ||
  t[111] !== Tt ||
  t[112] !== Et ||
  t[113] !== Dt ||
  t[114] !== Ot
    ? ((kt = (0, O.jsxs)(ae, {
        className: `text-heading-app leading-tight font-normal`,
        children: [xt, St, Ct, wt, Tt, Et, Dt, Ot],
      })),
      (t[107] = xt),
      (t[108] = St),
      (t[109] = Ct),
      (t[110] = wt),
      (t[111] = Tt),
      (t[112] = Et),
      (t[113] = Dt),
      (t[114] = Ot),
      (t[115] = kt))
    : (kt = t[115]);
  let At;
  t[116] === B
    ? (At = t[117])
    : ((At =
        B === `account` &&
        (0, O.jsx)(`p`, {
          className: `text-secondary`,
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.account.description`,
            defaultMessage: `You can manage this profile with your current account or switch to a separate account for your business`,
            description: `Explains the account choice before a business ownership claim`,
          }),
        })),
      (t[116] = B),
      (t[117] = At));
  let jt;
  t[118] !== i.name || t[119] !== B
    ? ((jt =
        B === `success` &&
        (0, O.jsx)(`p`, {
          className: `text-secondary`,
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.success.description`,
            defaultMessage: `Now you can shape how {name} shows up on ChatGPT`,
            description: `Business profile ownership approval message; name is the business name`,
            values: { name: i.name },
          }),
        })),
      (t[118] = i.name),
      (t[119] = B),
      (t[120] = jt))
    : (jt = t[120]);
  let Mt;
  t[121] !== kt || t[122] !== At || t[123] !== jt
    ? ((Mt = (0, O.jsxs)(E, {
        className: `flex flex-col gap-6`,
        order: 0,
        children: [kt, At, jt],
      })),
      (t[121] = kt),
      (t[122] = At),
      (t[123] = jt),
      (t[124] = Mt))
    : (Mt = t[124]);
  let Nt;
  t[125] !== V || t[126] !== m || t[127] !== B
    ? ((Nt =
        (B === `account` || V) &&
        (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsxs)(E, {
              className: `flex w-fit max-w-full items-center gap-3 rounded-xl border border-default p-4 font-medium`,
              order: 1,
              children: [
                (0, O.jsx)(`span`, {
                  className: `flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-secondary`,
                  children: (0, O.jsx)(re, {}),
                }),
                (0, O.jsx)(`span`, { className: `break-all`, children: m }),
              ],
            }),
            B === `account` &&
              (0, O.jsx)(E, {
                order: 2,
                children: (0, O.jsx)(`p`, {
                  className: `text-sm text-secondary`,
                  children: (0, O.jsx)(o, {
                    id: `chatgpt.localBusiness.claim.account.terms`,
                    defaultMessage: `By continuing, you agree to the <terms>Terms of Service</terms> and acknowledge the <privacy>Privacy Policy</privacy>`,
                    description: `Consent text in business claiming; tags are links to legal documents`,
                    values: { terms: Te, privacy: we },
                  }),
                }),
              }),
          ],
        })),
      (t[125] = V),
      (t[126] = m),
      (t[127] = B),
      (t[128] = Nt))
    : (Nt = t[128]);
  let Pt;
  t[129] !== V || t[130] !== B
    ? ((Pt =
        V &&
        B !== `review` &&
        (0, O.jsx)(E, {
          order: 2,
          children: (0, O.jsxs)(`p`, {
            role: `status`,
            className: `text-secondary`,
            children: [
              B === `delivery_pending` &&
                (0, O.jsx)(o, {
                  id: `chatgpt.localBusiness.claim.status.deliveryPending`,
                  defaultMessage: `Your code may still be on its way. Check its status to continue, or request another code if it hasn’t arrived.`,
                  description: `Delivery has not yet been confirmed by the server. The user can check the existing verification without sending another code, or deliberately request another code.`,
                }),
              B === `pending` &&
                (0, O.jsx)(o, {
                  id: `chatgpt.localBusiness.claim.status.pending`,
                  defaultMessage: `Your claim is pending verification`,
                  description: `Status of an existing business claim that has not yet started verification`,
                }),
              B === `in_progress` &&
                (0, O.jsx)(o, {
                  id: `chatgpt.localBusiness.claim.status.inProgress`,
                  defaultMessage: `Your claim verification is in progress`,
                  description: `Status of an existing business claim whose verification workflow is running`,
                }),
              B === `needs_information` &&
                (0, O.jsx)(o, {
                  id: `chatgpt.localBusiness.claim.status.needsInformation`,
                  defaultMessage: `Your claim needs more information`,
                  description: `Status of an existing business claim awaiting additional information from the claimant`,
                }),
            ],
          }),
        })),
      (t[129] = V),
      (t[130] = B),
      (t[131] = Pt))
    : (Pt = t[131]);
  let Ft;
  t[132] !== i.name || t[133] !== y || t[134] !== B
    ? ((Ft =
        B === `method` &&
        (0, O.jsx)(E, {
          className: `rounded-2xl border border-default px-4`,
          order: 1,
          children: (0, O.jsxs)(S, {
            value: `phone`,
            direction: `col`,
            "aria-label": y.formatMessage({
              id: `chatgpt.localBusiness.claim.method.label`,
              defaultMessage: `Verification method`,
              description: `Accessible group label for business ownership verification choices`,
            }),
            children: [
              (0, O.jsx)(`div`, {
                className: `py-5`,
                children: (0, O.jsx)(S.Item, {
                  className: `items-center gap-4`,
                  value: `phone`,
                  block: !0,
                  children: (0, O.jsxs)(`span`, {
                    className: `flex flex-col gap-1 text-base`,
                    children: [
                      (0, O.jsx)(o, {
                        id: `chatgpt.localBusiness.claim.method.phone`,
                        defaultMessage: `Business phone`,
                        description: `Available business claim verification method using a code sent by text or automated phone call`,
                      }),
                      (0, O.jsx)(`span`, {
                        className: `text-sm text-secondary`,
                        children: (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.method.phone.description`,
                          defaultMessage: `Get a code by text or phone call`,
                          description: `Helper text below the phone option on the business claim verification method screen`,
                        }),
                      }),
                    ],
                  }),
                }),
              }),
              (0, O.jsx)(`div`, {
                className: `border-t border-default py-5`,
                children: (0, O.jsx)(S.Item, {
                  className: `items-center gap-4`,
                  value: `email`,
                  block: !0,
                  disabled: !0,
                  children: (0, O.jsxs)(`span`, {
                    className: `flex flex-col gap-1 text-base`,
                    children: [
                      (0, O.jsx)(o, {
                        id: `chatgpt.localBusiness.claim.method.email`,
                        defaultMessage: `Business email`,
                        description: `Disabled future business ownership verification method`,
                      }),
                      (0, O.jsx)(`span`, {
                        className: `text-sm text-secondary`,
                        children: (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.method.email.description`,
                          defaultMessage: `Get a code at an email address associated with {name}`,
                          description: `Description of the unavailable email verification option; name is the business name`,
                          values: { name: i.name },
                        }),
                      }),
                    ],
                  }),
                }),
              }),
              (0, O.jsx)(`div`, {
                className: `border-t border-default py-5`,
                children: (0, O.jsx)(S.Item, {
                  className: `items-center gap-4`,
                  value: `domain`,
                  block: !0,
                  disabled: !0,
                  children: (0, O.jsxs)(`span`, {
                    className: `flex flex-col gap-1 text-base`,
                    children: [
                      (0, O.jsx)(o, {
                        id: `chatgpt.localBusiness.claim.method.domain`,
                        defaultMessage: `Website domain`,
                        description: `Disabled future website ownership verification method`,
                      }),
                      (0, O.jsx)(`span`, {
                        className: `text-sm text-secondary`,
                        children: (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.method.domain.description`,
                          defaultMessage: `Use DNS or your website to verify that you control your business domain`,
                          description: `Description of the unavailable domain verification option on the business claim page`,
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
        })),
      (t[132] = i.name),
      (t[133] = y),
      (t[134] = B),
      (t[135] = Ft))
    : (Ft = t[135]);
  let It;
  t[136] !== M ||
  t[137] !== it ||
  t[138] !== W ||
  t[139] !== y ||
  t[140] !== j ||
  t[141] !== G ||
  t[142] !== B
    ? ((It =
        B === `delivery` &&
        (0, O.jsx)(E, {
          className: `rounded-2xl border border-default px-4`,
          order: 1,
          children: (0, O.jsxs)(S, {
            value: W,
            onChange: ve,
            disabled: j || M || G,
            direction: `col`,
            "aria-label": y.formatMessage({
              id: `chatgpt.localBusiness.claim.delivery.label`,
              defaultMessage: `Code delivery method`,
              description: `Accessible group label for text or phone call business verification delivery`,
            }),
            children: [
              (0, O.jsx)(`div`, {
                className: `py-5`,
                children: (0, O.jsx)(S.Item, {
                  className: `items-center gap-4`,
                  value: `sms`,
                  disabled: !it.includes(`sms`),
                  block: !0,
                  children: (0, O.jsxs)(`span`, {
                    className: `flex flex-col gap-1 text-base`,
                    children: [
                      (0, O.jsx)(o, {
                        id: `chatgpt.localBusiness.claim.delivery.sms`,
                        defaultMessage: `Text message`,
                        description: `Option to send the business verification code by text rather than phone call`,
                      }),
                      (0, O.jsx)(`span`, {
                        className: `text-sm text-secondary`,
                        children: (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.delivery.sms.description`,
                          defaultMessage: `Get a code by SMS`,
                          description: `Helper text for text-message delivery of the business verification code; WhatsApp delivery is not supported`,
                        }),
                      }),
                    ],
                  }),
                }),
              }),
              (0, O.jsx)(`div`, {
                className: `border-t border-default py-5`,
                children: (0, O.jsx)(S.Item, {
                  className: `items-center gap-4`,
                  value: `call`,
                  disabled: !it.includes(`call`),
                  block: !0,
                  children: (0, O.jsxs)(`span`, {
                    className: `flex flex-col gap-1 text-base`,
                    children: [
                      (0, O.jsx)(o, {
                        id: `chatgpt.localBusiness.claim.delivery.call`,
                        defaultMessage: `Phone call`,
                        description: `Option to receive the business verification code in an automated phone call`,
                      }),
                      (0, O.jsx)(`span`, {
                        className: `text-sm text-secondary`,
                        children: (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.delivery.call.description`,
                          defaultMessage: `Get a code through an automated phone call`,
                          description: `Helper text for voice-call delivery of the business verification code`,
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
        })),
      (t[136] = M),
      (t[137] = it),
      (t[138] = W),
      (t[139] = y),
      (t[140] = j),
      (t[141] = G),
      (t[142] = B),
      (t[143] = It))
    : (It = t[143]);
  let Lt;
  t[144] === G
    ? (Lt = t[145])
    : ((Lt =
        G &&
        (0, O.jsx)(`p`, {
          role: `status`,
          className: `text-secondary`,
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.phoneAttemptUnavailable`,
            defaultMessage: `This phone verification attempt has ended without completing your claim. Trying again isn’t supported yet, but you can cancel your claim`,
            description: `Shown for a failed, expired, inconclusive or declined phone verification attempt; the claim remains pending and can be cancelled, but starting another attempt is not supported yet`,
          }),
        })),
      (t[144] = G),
      (t[145] = Lt));
  let Rt;
  t[146] !== tt ||
  t[147] !== k ||
  t[148] !== M ||
  t[149] !== K ||
  t[150] !== A ||
  t[151] !== x ||
  t[152] !== y ||
  t[153] !== j ||
  t[154] !== J ||
  t[155] !== B
    ? ((Rt =
        B === `code` &&
        (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(E, {
              order: 1,
              children: (0, O.jsxs)(`div`, {
                className: `group/verification-code relative w-fit max-w-full`,
                dir: `ltr`,
                children: [
                  (0, O.jsx)(`div`, {
                    "aria-hidden": `true`,
                    className: `flex items-center gap-3`,
                    children: [0, 1].map((e) =>
                      (0, O.jsxs)(
                        `div`,
                        {
                          className: `flex items-center gap-3`,
                          children: [
                            e === 1 &&
                              (0, O.jsx)(`span`, {
                                className: `size-1 rounded-full bg-primary-solid`,
                              }),
                            (0, O.jsx)(`div`, {
                              className: `flex divide-x divide-border overflow-hidden rounded-lg border border-default`,
                              children: [0, 1, 2].map((t) =>
                                (0, O.jsx)(
                                  `span`,
                                  {
                                    className: r(
                                      `flex h-12 w-10 items-center justify-center text-lg first:rounded-l-lg last:rounded-r-lg sm:w-12`,
                                      e * 3 + t === tt &&
                                        `group-focus-within/verification-code:ring-2 group-focus-within/verification-code:ring-ring group-focus-within/verification-code:ring-inset`,
                                    ),
                                    children:
                                      k[e * 3 + t] ??
                                      (e * 3 + t === tt &&
                                        (0, O.jsx)(`span`, {
                                          className: `hidden h-6 w-px bg-current group-focus-within/verification-code:block`,
                                        })),
                                  },
                                  t,
                                ),
                              ),
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, O.jsx)(`input`, {
                    className: `absolute inset-0 size-full rounded-lg bg-transparent text-transparent caret-transparent outline-none`,
                    autoFocus: !0,
                    type: `text`,
                    inputMode: `numeric`,
                    autoComplete: `one-time-code`,
                    maxLength: 6,
                    value: k,
                    disabled: j || M,
                    "aria-invalid": A === `verify`,
                    "aria-describedby": A === `verify` ? `${x}-error` : void 0,
                    "aria-label": y.formatMessage({
                      id: `chatgpt.localBusiness.claim.code.label`,
                      defaultMessage: `Six-digit verification code`,
                      description: `Accessible label for the business ownership OTP input`,
                    }),
                    onSelect: (e) => {
                      Ne(e.currentTarget.selectionStart ?? 0);
                    },
                    onChange: (e) => {
                      let t = e.target.value.replace(/\D/g, ``).slice(0, 6);
                      (je(t), Pe(null), t.length === 6 && J(`verify`, t));
                    },
                  }),
                ],
              }),
            }),
            (0, O.jsxs)(E, {
              className: `flex flex-wrap items-center gap-1 text-sm text-secondary`,
              order: 2,
              children: [
                (0, O.jsx)(o, {
                  id: `chatgpt.localBusiness.claim.code.resendPrompt`,
                  defaultMessage: `Didn’t receive your code?`,
                  description: `Prompt preceding the resend action under the business verification digit boxes`,
                }),
                (0, O.jsx)(a, {
                  size: `inline`,
                  className: `underline underline-offset-4`,
                  color: `ghostSecondary`,
                  disabled: j || M || K > 0,
                  onClick: () => void J(`resend`),
                  children:
                    K > 0
                      ? (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.code.resendCountdown`,
                          defaultMessage: `Resend code in {seconds}s`,
                          description: `Disabled resend action while the OTP cooldown runs; seconds is time remaining`,
                          values: { seconds: K },
                        })
                      : (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.code.resend`,
                          defaultMessage: `Resend code`,
                          description: `Sends a new business ownership verification code using the selected delivery method`,
                        }),
                }),
              ],
            }),
          ],
        })),
      (t[146] = tt),
      (t[147] = k),
      (t[148] = M),
      (t[149] = K),
      (t[150] = A),
      (t[151] = x),
      (t[152] = y),
      (t[153] = j),
      (t[154] = J),
      (t[155] = B),
      (t[156] = Rt))
    : (Rt = t[156]);
  let zt;
  t[157] !== i.name || t[158] !== m || t[159] !== B
    ? ((zt =
        B === `review` &&
        (0, O.jsx)(E, {
          order: 1,
          children: (0, O.jsxs)(`div`, {
            className: `flex flex-col divide-y divide-border rounded-2xl border border-default px-4`,
            role: `status`,
            children: [
              (0, O.jsxs)(`div`, {
                className: `flex items-center gap-4 py-5`,
                children: [
                  (0, O.jsx)(oe, { className: `text-info` }),
                  (0, O.jsxs)(`div`, {
                    className: `flex flex-col gap-1`,
                    children: [
                      (0, O.jsx)(o, {
                        id: `chatgpt.localBusiness.claim.review.received`,
                        defaultMessage: `Claim received`,
                        description: `Completed first item in the business claim review timeline`,
                      }),
                      (0, O.jsx)(`p`, {
                        className: `text-sm text-secondary`,
                        children: (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.review.received.description`,
                          defaultMessage: `We received your claim for {name}`,
                          description: `Explanation of the completed first stage of business claim review; name is the business name`,
                          values: { name: i.name },
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, O.jsxs)(`div`, {
                className: `flex items-center gap-4 py-5`,
                children: [
                  (0, O.jsx)(n, {}),
                  (0, O.jsxs)(`div`, {
                    className: `flex flex-col gap-1`,
                    children: [
                      (0, O.jsx)(o, {
                        id: `chatgpt.localBusiness.claim.review.progress`,
                        defaultMessage: `Review in progress`,
                        description: `Current status of the business ownership claim`,
                      }),
                      (0, O.jsx)(`p`, {
                        className: `text-sm text-secondary`,
                        children: (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.review.progress.description`,
                          defaultMessage: `We’re reviewing your verification details and business information`,
                          description: `Explanation of the in-progress review stage of business ownership verification`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, O.jsxs)(`div`, {
                className: `flex items-center gap-4 py-5 text-tertiary`,
                children: [
                  (0, O.jsx)(`span`, {
                    "aria-hidden": `true`,
                    className: `size-5 shrink-0 rounded-full border-2 border-default`,
                  }),
                  (0, O.jsxs)(`div`, {
                    className: `flex flex-col gap-1`,
                    children: [
                      (0, O.jsx)(o, {
                        id: `chatgpt.localBusiness.claim.review.decision`,
                        defaultMessage: `Decision reached`,
                        description: `Not-yet-completed final stage in the business claim review timeline`,
                      }),
                      (0, O.jsx)(`p`, {
                        className: `text-sm`,
                        children: (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.review.notification`,
                          defaultMessage: `We’ll email {email} with our decision or if we need more information`,
                          description: `Explains how the claim decision will be delivered; email is the claimant account email address`,
                          values: { email: m },
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        })),
      (t[157] = i.name),
      (t[158] = m),
      (t[159] = B),
      (t[160] = zt))
    : (zt = t[160]);
  let Bt;
  t[161] !== V || t[162] !== M || t[163] !== R || t[164] !== Qe
    ? ((Bt =
        V &&
        Qe &&
        !M &&
        (0, O.jsxs)(`div`, {
          role: `alert`,
          children: [
            (0, O.jsx)(o, {
              id: `chatgpt.localBusiness.claim.review.error`,
              defaultMessage: `We couldn’t refresh your claim status`,
              description: `Temporary failure refreshing business claim review status; does not mean the claim was rejected`,
            }),
            (0, O.jsx)(a, {
              color: `ghostActive`,
              onClick: () => void R(),
              children: (0, O.jsx)(o, {
                id: `chatgpt.localBusiness.claim.review.retry`,
                defaultMessage: `Try again`,
                description: `Retries fetching the business claim review status`,
              }),
            }),
          ],
        })),
      (t[161] = V),
      (t[162] = M),
      (t[163] = R),
      (t[164] = Qe),
      (t[165] = Bt))
    : (Bt = t[165]);
  let $;
  t[166] !== i.name ||
  t[167] !== c ||
  t[168] !== pe ||
  t[169] !== fe ||
  t[170] !== B
    ? (($ =
        B === `success` &&
        (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsxs)(E, {
              className: `flex flex-col divide-y divide-border rounded-2xl border border-default px-4`,
              order: 1,
              children: [
                (0, O.jsxs)(`button`, {
                  type: `button`,
                  className: `flex w-full cursor-interaction items-center justify-between gap-4 py-5 text-start focus-visible:outline-ring`,
                  disabled: !pe,
                  onClick: pe,
                  children: [
                    (0, O.jsxs)(`span`, {
                      className: `flex flex-col gap-1`,
                      children: [
                        (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.success.hours`,
                          defaultMessage: `Confirm business hours`,
                          description: `Opens business hours editing after a claim is approved`,
                        }),
                        c &&
                          (0, O.jsx)(`span`, {
                            className: `text-sm text-secondary`,
                            children: c,
                          }),
                      ],
                    }),
                    (0, O.jsx)(le, {}),
                  ],
                }),
                (0, O.jsxs)(`button`, {
                  type: `button`,
                  className: `flex w-full cursor-interaction items-center justify-between gap-4 py-5 text-start focus-visible:outline-ring`,
                  disabled: !0,
                  children: [
                    (0, O.jsxs)(`span`, {
                      className: `flex flex-col gap-1`,
                      children: [
                        (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.success.photos`,
                          defaultMessage: `Add more photos`,
                          description: `Opens photo management after a business claim is approved`,
                        }),
                        (0, O.jsx)(`span`, {
                          className: `text-sm text-secondary`,
                          children: (0, O.jsx)(o, {
                            id: `chatgpt.localBusiness.claim.success.photos.description`,
                            defaultMessage: `Show customers what to expect`,
                            description: `Supporting text for adding business photos after claiming a business`,
                          }),
                        }),
                      ],
                    }),
                    (0, O.jsx)(le, {}),
                  ],
                }),
                (0, O.jsxs)(`button`, {
                  type: `button`,
                  className: `flex w-full cursor-interaction items-center justify-between gap-4 py-5 text-start focus-visible:outline-ring`,
                  disabled: !0,
                  children: [
                    (0, O.jsxs)(`span`, {
                      className: `flex flex-col gap-1`,
                      children: [
                        (0, O.jsx)(o, {
                          id: `chatgpt.localBusiness.claim.success.descriptionAction`,
                          defaultMessage: `Edit your business description`,
                          description: `Opens business description editing after a claim is approved`,
                        }),
                        (0, O.jsx)(`span`, {
                          className: `text-sm text-secondary`,
                          children: (0, O.jsx)(o, {
                            id: `chatgpt.localBusiness.claim.success.description.help`,
                            defaultMessage: `Tell customers what makes {name} unique`,
                            description: `Supporting text for editing a business description after claiming it; name is the business name`,
                            values: { name: i.name },
                          }),
                        }),
                      ],
                    }),
                    (0, O.jsx)(le, {}),
                  ],
                }),
              ],
            }),
            (0, O.jsx)(E, {
              className: `flex flex-col`,
              order: 2,
              children: (0, O.jsx)(a, {
                color: `primary`,
                size: `detailAction`,
                radius: `full`,
                disabled: !fe,
                onClick: () => fe?.(),
                children: (0, O.jsx)(o, {
                  id: `chatgpt.localBusiness.claim.success.manage`,
                  defaultMessage: `Manage profile`,
                  description: `Opens business profile management after ownership approval`,
                }),
              }),
            }),
          ],
        })),
      (t[166] = i.name),
      (t[167] = c),
      (t[168] = pe),
      (t[169] = fe),
      (t[170] = B),
      (t[171] = $))
    : ($ = t[171]);
  let Vt;
  t[172] !== A || t[173] !== x || t[174] !== Fe
    ? ((Vt =
        A != null &&
        (0, O.jsxs)(`p`, {
          id: `${x}-error`,
          role: `alert`,
          className: `text-danger`,
          children: [
            A === `send` &&
              (Fe ??
                (0, O.jsx)(o, {
                  id: `chatgpt.localBusiness.claim.error.send`,
                  defaultMessage: `We couldn’t send your code. Please try again.`,
                  description: `Business verification code delivery failed; retrying is allowed`,
                })),
            A === `resend` &&
              (Fe ??
                (0, O.jsx)(o, {
                  id: `chatgpt.localBusiness.claim.error.resend`,
                  defaultMessage: `We couldn’t request another code. Please try again later.`,
                  description: `A request to resend a business verification code was rejected or could not be started; the previous code delivery may still complete`,
                })),
            A === `verify` &&
              (0, O.jsx)(o, {
                id: `chatgpt.localBusiness.claim.error.verifyRetry`,
                defaultMessage: `We couldn’t verify that code. Check the code and try again`,
                description: `Error beneath the business claim phone code when verification fails. Asks the owner to correct and retry the code, without promising a new code can be sent.`,
              }),
            A === `cancel` &&
              (0, O.jsx)(o, {
                id: `chatgpt.localBusiness.claim.error.cancel`,
                defaultMessage: `We couldn’t cancel your claim. Please try again.`,
                description: `Business claim withdrawal failed`,
              }),
          ],
        })),
      (t[172] = A),
      (t[173] = x),
      (t[174] = Fe),
      (t[175] = Vt))
    : (Vt = t[175]);
  let Ht;
  t[176] === j
    ? (Ht = t[177])
    : ((Ht =
        j &&
        (0, O.jsxs)(`div`, {
          role: `status`,
          children: [
            (0, O.jsx)(n, {}),
            (0, O.jsx)(`span`, {
              className: `sr-only`,
              children: (0, O.jsx)(o, {
                id: `chatgpt.localBusiness.claim.pending`,
                defaultMessage: `Working…`,
                description: `Accessible pending state while a business verification action completes`,
              }),
            }),
          ],
        })),
      (t[176] = j),
      (t[177] = Ht));
  let Ut = B === `account` || B === `code` || V ? 3 : 2,
    Wt;
  t[178] !== h || t[179] !== B
    ? ((Wt =
        B === `account` &&
        (0, O.jsx)(a, {
          size: `detailAction`,
          radius: `full`,
          color: `outlineGhost`,
          onClick: h,
          disabled: !h,
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.account.switch`,
            defaultMessage: `Switch account`,
            description: `Selects a different account before claiming a business profile`,
          }),
        })),
      (t[178] = h),
      (t[179] = B),
      (t[180] = Wt))
    : (Wt = t[180]);
  let Gt;
  t[181] !== M || t[182] !== A || t[183] !== g || t[184] !== j || t[185] !== B
    ? ((Gt =
        (B === `method` ||
          (!g && (B === `delivery` || (B === `code` && A != null)))) &&
        (0, O.jsx)(a, {
          size: `detailAction`,
          radius: `full`,
          color: `outlineGhost`,
          disabled: j || M,
          onClick: () => {
            (Pe(null),
              w(
                B === `method`
                  ? `account`
                  : B === `delivery`
                    ? `method`
                    : `delivery`,
              ));
          },
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.back`,
            defaultMessage: `Back`,
            description: `Returns to the previous business claim step`,
          }),
        })),
      (t[181] = M),
      (t[182] = A),
      (t[183] = g),
      (t[184] = j),
      (t[185] = B),
      (t[186] = Gt))
    : (Gt = t[186]);
  let Kt;
  t[187] === B
    ? (Kt = t[188])
    : ((Kt =
        (B === `account` || B === `method`) &&
        (0, O.jsx)(a, {
          size: `detailAction`,
          radius: `full`,
          color: `primary`,
          type: `submit`,
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.continue`,
            defaultMessage: `Continue`,
            description: `Advances to the next business claim step`,
          }),
        })),
      (t[187] = B),
      (t[188] = Kt));
  let qt;
  t[189] !== M || t[190] !== U || t[191] !== j || t[192] !== G || t[193] !== B
    ? ((qt =
        B === `delivery` &&
        (0, O.jsx)(a, {
          size: `detailAction`,
          radius: `full`,
          color: `primary`,
          type: `submit`,
          disabled: j || M || G || !U,
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.delivery.send`,
            defaultMessage: `Get code`,
            description: `Sends a business verification code using the selected channel`,
          }),
        })),
      (t[189] = M),
      (t[190] = U),
      (t[191] = j),
      (t[192] = G),
      (t[193] = B),
      (t[194] = qt))
    : (qt = t[194]);
  let Jt;
  t[195] !== $e ||
  t[196] !== M ||
  t[197] !== K ||
  t[198] !== v ||
  t[199] !== j ||
  t[200] !== J ||
  t[201] !== R ||
  t[202] !== B
    ? ((Jt =
        B === `delivery_pending` &&
        !M &&
        (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(a, {
              size: `detailAction`,
              radius: `full`,
              color: `primary`,
              disabled: j || $e || !v,
              onClick: () => void R(),
              children: (0, O.jsx)(o, {
                id: `chatgpt.localBusiness.claim.delivery.checkStatus`,
                defaultMessage: `Check status`,
                description: `Reads the existing business phone verification status without sending another code`,
              }),
            }),
            (0, O.jsx)(a, {
              size: `detailAction`,
              radius: `full`,
              color: `outlineGhost`,
              disabled: j || $e || K > 0,
              onClick: () => void J(`resend`),
              children: (0, O.jsx)(o, {
                id: `chatgpt.localBusiness.claim.delivery.retrySending`,
                defaultMessage: `Retry sending`,
                description: `Explicitly requests another business verification code when the previous delivery has not been confirmed`,
              }),
            }),
          ],
        })),
      (t[195] = $e),
      (t[196] = M),
      (t[197] = K),
      (t[198] = v),
      (t[199] = j),
      (t[200] = J),
      (t[201] = R),
      (t[202] = B),
      (t[203] = Jt))
    : (Jt = t[203]);
  let Yt;
  t[204] !== k || t[205] !== M || t[206] !== A || t[207] !== j || t[208] !== B
    ? ((Yt =
        B === `code` &&
        A != null &&
        (0, O.jsx)(a, {
          size: `detailAction`,
          radius: `full`,
          color: `primary`,
          type: `submit`,
          disabled: j || M || k.length !== 6,
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.code.verify`,
            defaultMessage: `Verify`,
            description: `Checks the entered business verification code`,
          }),
        })),
      (t[204] = k),
      (t[205] = M),
      (t[206] = A),
      (t[207] = j),
      (t[208] = B),
      (t[209] = Yt))
    : (Yt = t[209]);
  let Xt;
  t[210] !== q || t[211] !== H || t[212] !== M || t[213] !== j || t[214] !== z
    ? ((Xt =
        H &&
        (0, O.jsx)(a, {
          size: `detailAction`,
          radius: `full`,
          color: `dangerOutline`,
          disabled: j || M,
          onClick: () => {
            (z && q(z), Ge(!0));
          },
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.review.cancel`,
            defaultMessage: `Cancel claim`,
            description: `Opens confirmation to withdraw the business ownership claim`,
          }),
        })),
      (t[210] = q),
      (t[211] = H),
      (t[212] = M),
      (t[213] = j),
      (t[214] = z),
      (t[215] = Xt))
    : (Xt = t[215]);
  let Zt;
  t[216] !== V || t[217] !== u || t[218] !== j || t[219] !== B
    ? ((Zt =
        (V || B === `cancelled` || B === `failed`) &&
        (0, O.jsx)(a, {
          size: `detailAction`,
          radius: `full`,
          color: `primary`,
          disabled: j,
          onClick: u,
          children: (0, O.jsx)(o, {
            id: `chatgpt.localBusiness.claim.done`,
            defaultMessage: `Done`,
            description: `Closes the business claim flow and returns to the conversation`,
          }),
        })),
      (t[216] = V),
      (t[217] = u),
      (t[218] = j),
      (t[219] = B),
      (t[220] = Zt))
    : (Zt = t[220]);
  let Qt;
  t[221] !== Ut ||
  t[222] !== Wt ||
  t[223] !== Gt ||
  t[224] !== Kt ||
  t[225] !== qt ||
  t[226] !== Jt ||
  t[227] !== Yt ||
  t[228] !== Xt ||
  t[229] !== Zt
    ? ((Qt = (0, O.jsxs)(E, {
        className: `flex flex-wrap gap-2`,
        order: Ut,
        children: [Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt],
      })),
      (t[221] = Ut),
      (t[222] = Wt),
      (t[223] = Gt),
      (t[224] = Kt),
      (t[225] = qt),
      (t[226] = Jt),
      (t[227] = Yt),
      (t[228] = Xt),
      (t[229] = Zt),
      (t[230] = Qt))
    : (Qt = t[230]);
  let $t;
  t[231] !== H || t[232] !== M || t[233] !== j || t[234] !== J
    ? (($t =
        M &&
        H &&
        (0, O.jsxs)(`div`, {
          className: `flex flex-col gap-3`,
          role: `group`,
          children: [
            (0, O.jsx)(`p`, {
              children: (0, O.jsx)(o, {
                id: `chatgpt.localBusiness.claim.cancel.confirmation`,
                defaultMessage: `Cancel your claim? You’ll need to verify again if you change your mind.`,
                description: `Confirmation before withdrawing a pending business ownership claim`,
              }),
            }),
            (0, O.jsx)(a, {
              size: `detailAction`,
              radius: `full`,
              color: `danger`,
              disabled: j,
              onClick: () => void J(`cancel`),
              children: (0, O.jsx)(o, {
                id: `chatgpt.localBusiness.claim.cancel.confirm`,
                defaultMessage: `Yes, cancel claim`,
                description: `Confirms withdrawal of the pending business claim`,
              }),
            }),
            (0, O.jsx)(a, {
              size: `detailAction`,
              radius: `full`,
              color: `outlineGhost`,
              disabled: j,
              onClick: () => Ge(!1),
              children: (0, O.jsx)(o, {
                id: `chatgpt.localBusiness.claim.cancel.keep`,
                defaultMessage: `Keep claim`,
                description: `Dismisses withdrawal confirmation without cancelling the business claim`,
              }),
            }),
          ],
        })),
      (t[231] = H),
      (t[232] = M),
      (t[233] = j),
      (t[234] = J),
      (t[235] = $t))
    : ($t = t[235]);
  let en;
  t[236] !== j ||
  t[237] !== bt ||
  t[238] !== Mt ||
  t[239] !== Nt ||
  t[240] !== Pt ||
  t[241] !== Ft ||
  t[242] !== It ||
  t[243] !== Lt ||
  t[244] !== Rt ||
  t[245] !== zt ||
  t[246] !== Bt ||
  t[247] !== $ ||
  t[248] !== Vt ||
  t[249] !== Ht ||
  t[250] !== Qt ||
  t[251] !== $t ||
  t[252] !== B
    ? ((en = (0, O.jsx)(`div`, {
        className: `flex items-center justify-center px-6 py-12 md:px-12 lg:px-20`,
        children: (0, O.jsxs)(
          `form`,
          {
            className: `flex w-full max-w-lg flex-col gap-6`,
            onSubmit: bt,
            "aria-busy": j,
            children: [Mt, Nt, Pt, Ft, It, Lt, Rt, zt, Bt, $, Vt, Ht, Qt, $t],
          },
          B,
        ),
      })),
      (t[236] = j),
      (t[237] = bt),
      (t[238] = Mt),
      (t[239] = Nt),
      (t[240] = Pt),
      (t[241] = Ft),
      (t[242] = It),
      (t[243] = Lt),
      (t[244] = Rt),
      (t[245] = zt),
      (t[246] = Bt),
      (t[247] = $),
      (t[248] = Vt),
      (t[249] = Ht),
      (t[250] = Qt),
      (t[251] = $t),
      (t[252] = B),
      (t[253] = en))
    : (en = t[253]);
  let tn;
  t[254] !== yt || t[255] !== en
    ? ((tn = (0, O.jsxs)(`div`, {
        className: `grid min-h-full grid-cols-1 md:grid-cols-2`,
        children: [yt, en],
      })),
      (t[254] = yt),
      (t[255] = en),
      (t[256] = tn))
    : (tn = t[256]);
  let nn;
  t[257] !== Z || t[258] !== tn
    ? ((nn = (0, O.jsxs)(`div`, {
        className: `relative h-full overflow-y-auto bg-surface-card text-base text-default`,
        children: [Z, tn],
      })),
      (t[257] = Z),
      (t[258] = tn),
      (t[259] = nn))
    : (nn = t[259]);
  let rn;
  return (
    t[260] !== Y || t[261] !== nn
      ? ((rn = (0, O.jsx)(d, {
          open: !0,
          unstyledContent: !0,
          viewportSized: !0,
          showDialogClose: !1,
          contentProps: pt,
          onOpenChange: Y,
          children: nn,
        })),
        (t[260] = Y),
        (t[261] = nn),
        (t[262] = rn))
      : (rn = t[262]),
    rn
  );
}
function we(e) {
  return (0, O.jsx)(
    b,
    {
      appearance: `secondary`,
      underline: `always`,
      href: `https://openai.com/policies/privacy-policy/`,
      initiator: `markdown_link_click`,
      openTarget: `external-browser`,
      children: e,
    },
    `privacy`,
  );
}
function Te(e) {
  return (0, O.jsx)(
    b,
    {
      appearance: `secondary`,
      underline: `always`,
      href: `https://openai.com/policies/terms-of-use/`,
      initiator: `markdown_link_click`,
      openTarget: `external-browser`,
      children: e,
    },
    `terms`,
  );
}
function Ee() {
  return Date.now();
}
function De() {
  return Date.now() + 6e4;
}
function Oe(e) {
  return (
    e === `delivery_pending` ||
    e === `pending` ||
    e === `in_progress` ||
    e === `needs_information` ||
    e === `review`
  );
}
function ke(e) {
  if (e instanceof g && e.status === 409)
    try {
      return l({
        error: l({
          message: p([
            `Phone verification is not available.`,
            `[Internal Only] Set a test phone number in Debug (Ctrl+D) → Local search → Business verification override.`,
          ]),
        }),
      }).safeParse(JSON.parse(e.message)).data?.error.message;
    } catch {
      return;
    }
}
var Ae, D, O;
function k() {
  return (k = e(() => {
    ((Ae = _()),
      C(),
      v(),
      se(),
      u(),
      (D = m()),
      s(),
      de(),
      ve(),
      c(),
      ue(),
      me(),
      fe(),
      i(),
      x(),
      ce(),
      Se(),
      (O = h()));
  }))();
}
export { ve as i, k as n, ge as r, Ce as t };
//# sourceMappingURL=flow-3280852e9ad1.js.map
