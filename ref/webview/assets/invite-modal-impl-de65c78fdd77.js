import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  BS as n,
  BWt as r,
  Bg as i,
  Cst as a,
  Din as o,
  Ejt as s,
  FG as c,
  GJt as l,
  Hb as u,
  Hcn as d,
  Hdn as f,
  Hg as p,
  Ix as m,
  JJt as h,
  KJt as g,
  L7t as _,
  LE as v,
  Lx as y,
  ME as b,
  MKt as x,
  MS as S,
  Mst as C,
  NS as w,
  Nin as T,
  Nst as E,
  Oin as D,
  PE as O,
  PG as k,
  QJt as A,
  QT as j,
  RE as M,
  RWt as N,
  Rdn as P,
  Rin as ee,
  Ry as F,
  Sdn as I,
  Sst as L,
  UPt as R,
  Ucn as z,
  VS as B,
  VWt as te,
  Vb as V,
  Vg as H,
  Wdn as U,
  XT as W,
  YPt as ne,
  ZJt as re,
  ZRt as ie,
  ZS as ae,
  _7t as oe,
  _E as se,
  _Yt as ce,
  ajt as le,
  cC as ue,
  c_ as de,
  cfn as fe,
  cjt as pe,
  eC as me,
  eln as G,
  f7t as he,
  gYt as K,
  gtt as ge,
  jOt as _e,
  kOt as ve,
  kjt as q,
  m7t as ye,
  mE as be,
  nzt as xe,
  oC as Se,
  pC as Ce,
  qJt as we,
  s_ as Te,
  sfn as Ee,
  tC as De,
  udn as Oe,
  vtt as ke,
  y7t as Ae,
  zWt as J,
  zg as je,
  zy as Me,
} from "./app-shared-122c56612a72.js";
import {
  G2t as Ne,
  IO as Pe,
  LO as Fe,
  LY as Ie,
  Uln as Le,
  Vln as Re,
  aSt as ze,
  iSt as Be,
  nSt as Ve,
  nZt as He,
  oSt as Ue,
  q2t as We,
  sSt as Ge,
  tZt as Ke,
} from "./app-initial-69cd8dbddec5.js";
import { n as qe, t as Je } from "./check-lg-ee2771c993b0.js";
function Ye(e) {
  let t = (0, $e.c)(12),
    { accountId: n, context: r, locale: i, userId: a } = e,
    o = ce(),
    s = _e(),
    c;
  t[0] === r
    ? (c = t[1])
    : ((c = (e) =>
        le.safePost(`/referrals/invite`, {
          requestBody: {
            program_id: r.programId,
            entrypoint: r.entrypoint,
            emails: e,
          },
        })),
      (t[0] = r),
      (t[1] = c));
  let l;
  t[2] !== n ||
  t[3] !== r ||
  t[4] !== s ||
  t[5] !== i ||
  t[6] !== o ||
  t[7] !== a
    ? ((l = () => {
        (o.invalidateQueries({
          queryKey: ze({ accountId: n, context: r, locale: i, userId: a }),
        }),
          o.invalidateQueries({ queryKey: [`referral-invite-tracking`] }),
          s([`rate-limit-status`]));
      }),
      (t[2] = n),
      (t[3] = r),
      (t[4] = s),
      (t[5] = i),
      (t[6] = o),
      (t[7] = a),
      (t[8] = l))
    : (l = t[8]);
  let u;
  return (
    t[9] !== c || t[10] !== l
      ? ((u = { mutationFn: c, onSuccess: l }),
        (t[9] = c),
        (t[10] = l),
        (t[11] = u))
      : (u = t[11]),
    A(u)
  );
}
function Xe({ resendAvailableAt: e, trackedCooldownUntil: t }) {
  let n = e == null ? NaN : Date.parse(e);
  return Number.isNaN(n) ? t : t == null ? n : Math.max(n, t);
}
async function Ze(e, { referralId: t, resendAvailableAt: n }) {
  let r = Date.now(),
    i = Xe({ resendAvailableAt: n, trackedCooldownUntil: e.get(rt, t) });
  if (i != null && i > r) return `cooldown`;
  e.set(nt, t, `pending`);
  try {
    await le.safePost(`/referrals/invite/{referral_id}/send-email`, {
      parameters: { path: { referral_id: t } },
    });
  } catch (n) {
    return n instanceof q && n.status === 429
      ? (e.set(rt, t, r + et), e.set(nt, t, `idle`), Qe(e), `cooldown`)
      : (e.set(nt, t, `error`), Qe(e), `error`);
  }
  return (e.set(rt, t, r + tt), e.set(nt, t, `idle`), Qe(e), `resent`);
}
function Qe(e) {
  e.queryClient
    .invalidateQueries({ queryKey: [`referral-invite-tracking`] })
    .catch(() => void 0);
}
var $e, et, tt, nt, rt;
function it() {
  return (it = e(() => {
    (($e = Ee()),
      re(),
      K(),
      he(),
      ve(),
      g(),
      pe(),
      s(),
      Ve(),
      (et = 6e4),
      (tt = 864e5),
      (nt = _(l, (e) => `idle`)),
      (rt = _(l, (e) => null)));
  }))();
}
var at;
function ot() {
  return (ot = e(() => {
    at =
      `` + new URL(`desktop-app-icon-dc43ed691390.png`, import.meta.url).href;
  }))();
}
var st;
function ct() {
  return (ct = e(() => {
    st =
      `` +
      new URL(
        `referral-modal-flower-background-544d8f799e80.webp`,
        import.meta.url,
      ).href;
  }))();
}
var lt, ut;
function dt() {
  return (dt = e(() => {
    (fe(),
      (lt = G()),
      (ut = (e) =>
        (0, lt.jsx)(`svg`, {
          width: 14,
          height: 14,
          viewBox: `0 0 14 14`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, lt.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M6.51972 0C7.79181 0.000318552 8.86619 0.844616 9.21504 2.00317C9.73847 1.7175 10.3384 1.57462 10.8828 1.55347C11.1383 1.54364 11.3636 1.67703 11.487 1.87793L11.5339 1.96802L11.6804 2.32324C11.9968 3.12322 12.2206 4.00041 11.7705 4.98853L12.2802 5.88867L13.0895 6.25269C13.3358 6.36342 13.4945 6.60819 13.4946 6.87817V9.35596C13.4944 9.66021 13.2936 9.92854 13.0017 10.0144L12.1293 10.27C11.763 11.002 11.0789 11.6698 10.3532 11.9824L10.1284 13.0745C10.0625 13.3932 9.78142 13.6215 9.456 13.6216H8.17426C7.89383 13.6216 7.64138 13.4512 7.53706 13.1909L7.20527 12.3611H6.30659L6.00923 13.1719C5.91016 13.4421 5.65253 13.6215 5.36469 13.6216H3.97602C3.64498 13.6216 3.36073 13.3854 3.30073 13.0598L3.01142 11.4895C1.55543 10.6361 0.877246 8.89876 0.975291 7.25757C1.01256 6.63423 1.1629 6.00824 1.43232 5.43091C0.954781 5.25993 0.537671 4.87481 0.288279 4.42236C-0.1122 3.69563 -0.151129 2.71216 0.530711 1.77832C0.693193 1.55629 1.00494 1.50774 1.22724 1.66992C1.4495 1.83235 1.49862 2.14479 1.33637 2.36719C0.889859 2.97882 0.94248 3.54397 1.16133 3.94116C1.39614 4.36714 1.76933 4.53893 1.99043 4.5249C2.42538 3.97853 3.00338 3.52197 3.73286 3.21973C3.71392 3.08791 3.70358 2.95325 3.70356 2.81616C3.70356 1.26105 4.96461 0 6.51972 0ZM10.7011 2.56714C10.1844 2.62731 9.66579 2.82769 9.31318 3.14575C9.24914 3.69408 9.02894 4.19346 8.69648 4.59888C8.84334 4.68569 8.94256 4.84446 8.94258 5.02734C8.94258 5.30272 8.71914 5.526 8.4438 5.52612H4.70259C4.42713 5.52612 4.20381 5.3028 4.20381 5.02734C4.20382 4.87448 4.27348 4.73871 4.38178 4.64722C4.25549 4.5 4.1448 4.33949 4.05073 4.16821C2.7286 4.74754 2.04942 6.00044 1.97065 7.31689C1.88632 8.72857 2.49804 10.0889 3.61054 10.6824C3.76604 10.7655 3.89182 10.9092 3.94746 11.0889L3.96723 11.168L4.2353 12.6248H5.14717L5.44453 11.8132L5.48847 11.7166C5.60801 11.5009 5.83703 11.3635 6.08906 11.3635H7.41621C7.66149 11.3637 7.88538 11.4942 8.00727 11.7012L8.05342 11.7949L8.3852 12.6248H9.20259L9.40986 11.6199L9.4355 11.5276C9.50886 11.3214 9.67333 11.1718 9.86103 11.105C10.4066 10.9108 11.0097 10.3443 11.2797 9.73682L11.3127 9.67236C11.3978 9.52439 11.5385 9.40422 11.7177 9.35156L12.497 9.12231V7.07959L11.7785 6.75732C11.6454 6.6975 11.5348 6.5964 11.4628 6.46948L10.8249 5.34229C10.7041 5.12891 10.7111 4.87913 10.8146 4.68018C11.177 3.98422 11.0366 3.38878 10.7011 2.56714ZM6.51972 0.997559C5.51552 0.997559 4.70112 1.81195 4.70112 2.81616C4.70127 3.60446 5.20332 4.2769 5.90669 4.52856H7.13203C7.83523 4.2768 8.33745 3.60434 8.33759 2.81616C8.33759 1.81219 7.5236 0.997948 6.51972 0.997559Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function ft(e) {
  let t = (0, ht.c)(93),
    {
      copy: n,
      form: r,
      offerDescription: i,
      offerTitle: a,
      rules: o,
      showRewardOffer: s,
    } = e,
    c = ee(),
    l;
  t[0] === r.input.failedEmails
    ? (l = t[1])
    : ((l = new Set(r.input.failedEmails)),
      (t[0] = r.input.failedEmails),
      (t[1] = l));
  let u = l,
    f = (r.sentInviteCount ?? 0) > 0,
    p = s && (i != null || o.length > 0),
    m;
  t[2] === o
    ? (m = t[3])
    : ((m =
        o.length > 0
          ? (0, Y.jsx)(`ul`, {
              className: `m-0 flex list-disc flex-col gap-1 ps-4`,
              children: o.map(pt),
            })
          : null),
      (t[2] = o),
      (t[3] = m));
  let h = m,
    g;
  t[4] !== i || t[5] !== s
    ? ((g = s && i != null ? (0, Y.jsx)(`span`, { children: i }) : null),
      (t[4] = i),
      (t[5] = s),
      (t[6] = g))
    : (g = t[6]);
  let _;
  t[7] !== h || t[8] !== g
    ? ((_ = (0, Y.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [g, h],
      })),
      (t[7] = h),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let v = _,
    y;
  t[10] === r.actions
    ? (y = t[11])
    : ((y = (e) => {
        (e.preventDefault(), r.actions.submit());
      }),
      (t[10] = r.actions),
      (t[11] = y));
  let x;
  t[12] !== n.eligibility_link_label ||
  t[13] !== h ||
  t[14] !== i ||
  t[15] !== a ||
  t[16] !== p ||
  t[17] !== s
    ? ((x = s
        ? (0, Y.jsx)(`div`, {
            className: `mb-6 select-none`,
            children: (0, Y.jsx)(Ke, {
              content: (0, Y.jsxs)(`div`, {
                className: `flex flex-wrap items-center justify-between gap-2`,
                children: [
                  (0, Y.jsx)(`span`, {
                    className: `min-w-0 wrap-break-word`,
                    children: a,
                  }),
                  (0, Y.jsx)(W, {
                    cloneCustomTrigger: !0,
                    color: `inverse`,
                    disabled: !p,
                    tooltipContent: h ?? i,
                    children: (0, Y.jsx)(Re, {
                      className: `cursor-interaction rounded-sm text-xs font-medium break-words underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
                      appearance: `secondary`,
                      href: gt,
                      initiator: `open_in_browser_bridge`,
                      openTarget: `external-browser`,
                      children: n.eligibility_link_label,
                    }),
                  }),
                ],
              }),
              Icon: mt,
              type: `success`,
              variant: `callout`,
            }),
          })
        : null),
      (t[12] = n.eligibility_link_label),
      (t[13] = h),
      (t[14] = i),
      (t[15] = a),
      (t[16] = p),
      (t[17] = s),
      (t[18] = x))
    : (x = t[18]);
  let S;
  t[19] === n.title
    ? (S = t[20])
    : ((S = (0, Y.jsx)(me, {
        asChild: !0,
        children: (0, Y.jsx)(`h2`, {
          className: `heading-dialog m-0 font-semibold`,
          children: n.title,
        }),
      })),
      (t[19] = n.title),
      (t[20] = S));
  let C;
  t[21] === n.description
    ? (C = t[22])
    : ((C = (0, Y.jsx)(`p`, {
        className: `mt-2 mb-0 text-base leading-normal tracking-normal text-codex-description`,
        children: n.description,
      })),
      (t[21] = n.description),
      (t[22] = C));
  let w;
  t[23] !== S || t[24] !== C
    ? ((w = (0, Y.jsxs)(`div`, { className: `text-center`, children: [S, C] })),
      (t[23] = S),
      (t[24] = C),
      (t[25] = w))
    : (w = t[25]);
  let E;
  t[26] !== v || t[27] !== p
    ? ((E = p
        ? (0, Y.jsx)(`div`, {
            className: `hidden text-sm text-secondary any-pointer-coarse:mt-4 any-pointer-coarse:block`,
            children: v,
          })
        : null),
      (t[26] = v),
      (t[27] = p),
      (t[28] = E))
    : (E = t[28]);
  let D;
  if (
    t[29] !== n.remove_email_label_template ||
    t[30] !== u ||
    t[31] !== r.actions ||
    t[32] !== r.input.emails ||
    t[33] !== r.submission.inactive
  ) {
    let e;
    (t[35] !== n.remove_email_label_template ||
    t[36] !== u ||
    t[37] !== r.actions ||
    t[38] !== r.submission.inactive
      ? ((e = (e) =>
          (0, Y.jsxs)(
            `span`,
            {
              className: d(
                `inline-flex min-h-7 max-w-full items-center gap-1.5 rounded-lg bg-text/10 py-0 ps-2.5 pe-1.5 text-sm`,
                u.has(e) && `bg-text-danger/10 text-danger`,
              ),
              children: [
                (0, Y.jsx)(`span`, { className: `truncate`, children: e }),
                (0, Y.jsx)(b, {
                  uniform: !0,
                  "aria-label": n.remove_email_label_template.replace(
                    `{email}`,
                    () => e,
                  ),
                  color: `ghost`,
                  disabled: r.submission.inactive,
                  onClick: () => {
                    r.actions.removeEmail(e);
                  },
                  radius: `small`,
                  size: `inline`,
                  type: `button`,
                  children: (0, Y.jsx)(ge, {}),
                }),
              ],
            },
            e,
          )),
        (t[35] = n.remove_email_label_template),
        (t[36] = u),
        (t[37] = r.actions),
        (t[38] = r.submission.inactive),
        (t[39] = e))
      : (e = t[39]),
      (D = r.input.emails.map(e)),
      (t[29] = n.remove_email_label_template),
      (t[30] = u),
      (t[31] = r.actions),
      (t[32] = r.input.emails),
      (t[33] = r.submission.inactive),
      (t[34] = D));
  } else D = t[34];
  let O;
  t[40] === r.actions
    ? (O = t[41])
    : ((O = (e) => {
        r.actions.changeInput(e.target.value);
      }),
      (t[40] = r.actions),
      (t[41] = O));
  let k = r.input.emails.length === 0 ? n.email_placeholder : ``,
    A;
  t[42] !== n.email_input_label ||
  t[43] !== r.actions.commitInput ||
  t[44] !== r.actions.handleInputKeyDown ||
  t[45] !== r.actions.handleInputPaste ||
  t[46] !== r.input.describedBy ||
  t[47] !== r.input.hasError ||
  t[48] !== r.input.id ||
  t[49] !== r.input.value ||
  t[50] !== r.submission.inactive ||
  t[51] !== O ||
  t[52] !== k
    ? ((A = (0, Y.jsx)(`input`, {
        autoFocus: !0,
        "aria-describedby": r.input.describedBy,
        "aria-invalid": r.input.hasError,
        "aria-label": n.email_input_label,
        className: `h-8 min-w-[120px] flex-[1_1_140px] border-0 bg-transparent px-1 text-sm !outline-none placeholder:text-tertiary`,
        disabled: r.submission.inactive,
        id: r.input.id,
        inputMode: `email`,
        onBlur: r.actions.commitInput,
        onChange: O,
        onKeyDown: r.actions.handleInputKeyDown,
        onPaste: r.actions.handleInputPaste,
        placeholder: k,
        type: `text`,
        value: r.input.value,
      })),
      (t[42] = n.email_input_label),
      (t[43] = r.actions.commitInput),
      (t[44] = r.actions.handleInputKeyDown),
      (t[45] = r.actions.handleInputPaste),
      (t[46] = r.input.describedBy),
      (t[47] = r.input.hasError),
      (t[48] = r.input.id),
      (t[49] = r.input.value),
      (t[50] = r.submission.inactive),
      (t[51] = O),
      (t[52] = k),
      (t[53] = A))
    : (A = t[53]);
  let j;
  t[54] !== D || t[55] !== A
    ? ((j = (0, Y.jsxs)(`div`, {
        className: `mt-6 flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-lg bg-[var(--referral-rate-limit-input-background)] px-3 py-1 focus-within:ring-1 focus-within:ring-ring`,
        children: [D, A],
      })),
      (t[54] = D),
      (t[55] = A),
      (t[56] = j))
    : (j = t[56]);
  let M;
  t[57] !== r.input.describedBy ||
  t[58] !== r.input.hasError ||
  t[59] !== r.input.statusMessage
    ? ((M =
        r.input.statusMessage == null
          ? null
          : (0, Y.jsx)(`p`, {
              "aria-live": `polite`,
              className: d(
                `mb-0 mt-2 text-xs`,
                r.input.hasError ? `text-danger` : `text-secondary`,
              ),
              id: r.input.describedBy,
              children: r.input.statusMessage,
            })),
      (t[57] = r.input.describedBy),
      (t[58] = r.input.hasError),
      (t[59] = r.input.statusMessage),
      (t[60] = M))
    : (M = t[60]);
  let N;
  t[61] !== n.consent_multiple_label ||
  t[62] !== n.consent_single_label ||
  t[63] !== r.actions.setConsent ||
  t[64] !== r.consent.checked ||
  t[65] !== r.consent.id ||
  t[66] !== r.consent.recipientCount ||
  t[67] !== r.consent.visible ||
  t[68] !== r.submission.inactive
    ? ((N = r.consent.visible
        ? (0, Y.jsxs)(`div`, {
            className: `relative mt-4 flex items-start gap-3`,
            children: [
              (0, Y.jsx)(F, {
                checked: r.consent.checked,
                className: `mt-0.5 cursor-interaction`,
                disabled: r.submission.inactive,
                id: r.consent.id,
                onCheckedChange: r.actions.setConsent,
              }),
              (0, Y.jsx)(`label`, {
                className: `cursor-interaction text-sm leading-5`,
                htmlFor: r.consent.id,
                children:
                  r.consent.recipientCount <= 1
                    ? n.consent_single_label
                    : n.consent_multiple_label,
              }),
            ],
          })
        : null),
      (t[61] = n.consent_multiple_label),
      (t[62] = n.consent_single_label),
      (t[63] = r.actions.setConsent),
      (t[64] = r.consent.checked),
      (t[65] = r.consent.id),
      (t[66] = r.consent.recipientCount),
      (t[67] = r.consent.visible),
      (t[68] = r.submission.inactive),
      (t[69] = N))
    : (N = t[69]);
  let P;
  t[70] !== r.actions.openTracking ||
  t[71] !== r.sentInviteCount ||
  t[72] !== r.submission.inactive ||
  t[73] !== r.trackingLoading ||
  t[74] !== f ||
  t[75] !== c
    ? ((P =
        r.trackingLoading || r.actions.openTracking != null
          ? (0, Y.jsx)(b, {
              "aria-label": f
                ? c.formatMessage(
                    {
                      id: `codex.referralInviteModal.trackInvitesWithSentCount`,
                      defaultMessage: `Track your invites, {count} sent`,
                      description: `Accessible invite tracking button label including the sent invite count`,
                    },
                    { count: r.sentInviteCount },
                  )
                : void 0,
              color: `secondary`,
              disabled: r.submission.inactive,
              loading: r.trackingLoading,
              onClick: r.actions.openTracking,
              size: `large`,
              type: `button`,
              children: (0, Y.jsx)(T, {
                id: `codex.referralInviteModal.trackInvites`,
                defaultMessage: `Track your invites`,
                description: `Button label for opening referral invite tracking`,
              }),
            })
          : null),
      (t[70] = r.actions.openTracking),
      (t[71] = r.sentInviteCount),
      (t[72] = r.submission.inactive),
      (t[73] = r.trackingLoading),
      (t[74] = f),
      (t[75] = c),
      (t[76] = P))
    : (P = t[76]);
  let I;
  t[77] !== n.send_button_label ||
  t[78] !== r.submission.disabled ||
  t[79] !== r.submission.loading
    ? ((I = (0, Y.jsx)(b, {
        disabled: r.submission.disabled,
        loading: r.submission.loading,
        size: `large`,
        type: `submit`,
        children: n.send_button_label,
      })),
      (t[77] = n.send_button_label),
      (t[78] = r.submission.disabled),
      (t[79] = r.submission.loading),
      (t[80] = I))
    : (I = t[80]);
  let L;
  t[81] !== P || t[82] !== I
    ? ((L = (0, Y.jsxs)(`div`, {
        className: `mt-6 flex flex-wrap justify-center gap-3`,
        children: [P, I],
      })),
      (t[81] = P),
      (t[82] = I),
      (t[83] = L))
    : (L = t[83]);
  let R;
  return (
    t[84] !== E ||
    t[85] !== j ||
    t[86] !== M ||
    t[87] !== N ||
    t[88] !== L ||
    t[89] !== y ||
    t[90] !== x ||
    t[91] !== w
      ? ((R = (0, Y.jsxs)(`form`, {
          className: `flex flex-col px-8 pt-6 pb-10`,
          noValidate: !0,
          onSubmit: y,
          children: [x, w, E, j, M, N, L],
        })),
        (t[84] = E),
        (t[85] = j),
        (t[86] = M),
        (t[87] = N),
        (t[88] = L),
        (t[89] = y),
        (t[90] = x),
        (t[91] = w),
        (t[92] = R))
      : (R = t[92]),
    R
  );
}
function pt(e) {
  return (0, Y.jsx)(`li`, { children: e }, e);
}
function mt(e) {
  let t = (0, ht.c)(2),
    { className: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Y.jsx)(ut, { "aria-hidden": !0, className: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var ht, Y, gt;
function _t() {
  return (_t = e(() => {
    ((ht = Ee()),
      z(),
      D(),
      He(),
      O(),
      Me(),
      De(),
      Le(),
      ke(),
      j(),
      dt(),
      (Y = G()),
      (gt = `https://help.openai.com/articles/20001271`));
  }))();
}
function vt(e) {
  let t = (0, yt.c)(19),
    {
      copy: n,
      invites: r,
      onDone: i,
      onOpenTracking: a,
      sentInviteCount: o,
    } = e,
    s = ee(),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, X.jsx)(`div`, {
        className: `flex size-14 items-center justify-center`,
        children: (0, X.jsx)(`div`, {
          className: `flex size-12 items-center justify-center rounded-full bg-[var(--referral-rate-limit-check-background)] text-white`,
          children: (0, X.jsx)(Je, { "aria-hidden": !0, className: `size-6` }),
        }),
      })),
      (t[0] = c))
    : (c = t[0]);
  let l = n.invite_sent_labels[r.length - 1],
    u;
  t[1] === l
    ? (u = t[2])
    : ((u = (0, X.jsx)(me, {
        asChild: !0,
        children: (0, X.jsx)(`h2`, {
          className: `m-0 text-base leading-6 font-medium`,
          children: l,
        }),
      })),
      (t[1] = l),
      (t[2] = u));
  let d = n.success_descriptions[r.length - 1],
    f;
  t[3] === d
    ? (f = t[4])
    : ((f = (0, X.jsx)(`p`, {
        className: `m-0 text-sm leading-5 text-balance text-[var(--referral-rate-limit-secondary)]`,
        children: d,
      })),
      (t[3] = d),
      (t[4] = f));
  let p;
  t[5] !== u || t[6] !== f
    ? ((p = (0, X.jsxs)(`div`, {
        className: `mt-8 flex min-h-[75px] w-full flex-col items-center gap-2`,
        children: [u, f],
      })),
      (t[5] = u),
      (t[6] = f),
      (t[7] = p))
    : (p = t[7]);
  let h;
  t[8] !== n.done_button_label || t[9] !== i
    ? ((h = (0, X.jsx)(b, {
        className: `mt-auto h-[34px] w-full justify-center rounded-full border-0 text-[13px]`,
        onClick: i,
        type: `button`,
        children: n.done_button_label,
      })),
      (t[8] = n.done_button_label),
      (t[9] = i),
      (t[10] = h))
    : (h = t[10]);
  let g;
  t[11] !== s || t[12] !== a || t[13] !== o
    ? ((g =
        a == null
          ? null
          : (0, X.jsxs)(b, {
              "aria-label":
                o == null
                  ? void 0
                  : s.formatMessage(
                      {
                        id: `codex.referralInviteModal.trackInvitesWithSentCount`,
                        defaultMessage: `Track your invites, {count} sent`,
                        description: `Accessible invite tracking button label including the sent invite count`,
                      },
                      { count: o },
                    ),
              className: `referral-track-invites-button mt-6 h-[52px] w-full justify-between !rounded-[16px] !border-[var(--referral-rate-limit-border)] !bg-[var(--referral-rate-limit-tracking-background)] px-4 text-[13px] !text-default shadow-[0_6px_14px_rgba(0,0,0,0.03),inset_0_-1px_4px_rgba(0,0,0,0.03)] enabled:hover:!bg-[var(--referral-rate-limit-tracking-hover-background)]`,
              color: `ghost`,
              onClick: a,
              type: `button`,
              children: [
                (0, X.jsx)(T, {
                  id: `codex.referralInviteModal.trackInvites`,
                  defaultMessage: `Track your invites`,
                  description: `Button label for opening referral invite tracking`,
                }),
                (0, X.jsxs)(`span`, {
                  className: `flex items-center gap-2`,
                  children: [
                    o == null
                      ? null
                      : (0, X.jsx)(`span`, {
                          "aria-hidden": !0,
                          className: `rounded-full bg-[var(--referral-rate-limit-success-background)] px-1.5 py-0.5 text-xs leading-4 font-semibold text-[var(--referral-rate-limit-success-foreground)]`,
                          children: (0, X.jsx)(T, {
                            id: `codex.referralInviteModal.sentInviteCount`,
                            defaultMessage: `{count} sent`,
                            description: `Number of referral invites sent shown in the invite tracking button`,
                            values: { count: o },
                          }),
                        }),
                    (0, X.jsx)(v, { "aria-hidden": !1, asset: m }),
                  ],
                }),
              ],
            })),
      (t[11] = s),
      (t[12] = a),
      (t[13] = o),
      (t[14] = g))
    : (g = t[14]);
  let _;
  return (
    t[15] !== p || t[16] !== h || t[17] !== g
      ? ((_ = (0, X.jsxs)(`div`, {
          "aria-live": `polite`,
          className: `flex min-h-[553px] flex-col items-center px-8 pt-[84px] pb-10 text-center`,
          children: [c, p, h, g],
        })),
        (t[15] = p),
        (t[16] = h),
        (t[17] = g),
        (t[18] = _))
      : (_ = t[18]),
    _
  );
}
var yt, X;
function bt() {
  return (bt = e(() => {
    ((yt = Ee()), y(), D(), O(), De(), M(), qe(), (X = G()));
  }))();
}
var xt, St, Ct;
function wt() {
  return (wt = e(() => {
    ((xt = `_modal_tjkir_2`),
      (St = `_artwork_tjkir_2`),
      (Ct = { modal: xt, artwork: St }));
  }))();
}
function Tt(e) {
  let n = (0, Et.c)(45),
    {
      copy: r,
      form: i,
      hasRewardOffer: a,
      onClose: o,
      onDone: s,
      offerDescription: c,
      offerTitle: l,
      outcome: u,
      rules: f,
      trackingContent: p,
    } = e,
    m = p != null,
    h = a && l != null,
    g = u.type,
    _;
  n[0] === u.type
    ? (_ = n[1])
    : ((_ = (e) => {
        u.type === `sent` &&
          (e.preventDefault(),
          e.currentTarget instanceof HTMLElement && e.currentTarget.focus());
      }),
      (n[0] = u.type),
      (n[1] = _));
  let v;
  n[2] === i.submission.busy
    ? (v = n[3])
    : ((v = (e) => {
        i.submission.busy && e.preventDefault();
      }),
      (n[2] = i.submission.busy),
      (n[3] = v));
  let y = u.type === `sent` ? -1 : void 0,
    b;
  n[4] !== _ || n[5] !== v || n[6] !== y
    ? ((b = { onOpenAutoFocus: _, onEscapeKeyDown: v, tabIndex: y }),
      (n[4] = _),
      (n[5] = v),
      (n[6] = y),
      (n[7] = b))
    : (b = n[7]);
  let x =
      u.type === `editing` && !m
        ? `!text-black/60 hover:!text-black/80`
        : `!text-secondary hover:!text-default`,
    S;
  n[8] === x
    ? (S = n[9])
    : ((S = d(`!top-[22px] !right-[22px] !z-10`, x)), (n[8] = x), (n[9] = S));
  let C;
  n[10] === o
    ? (C = n[11])
    : ((C = (e) => {
        e || o();
      }),
      (n[10] = o),
      (n[11] = C));
  let w = i.submission.busy,
    T = !i.submission.busy,
    E = r.close_button_label,
    D;
  n[12] !== r.invite_dialog_description ||
  n[13] !== r.success_dialog_description ||
  n[14] !== m ||
  n[15] !== u.type
    ? ((D = m
        ? null
        : (0, Z.jsx)(t, {
            className: `sr-only`,
            children:
              u.type === `sent`
                ? r.success_dialog_description
                : r.invite_dialog_description,
          })),
      (n[12] = r.invite_dialog_description),
      (n[13] = r.success_dialog_description),
      (n[14] = m),
      (n[15] = u.type),
      (n[16] = D))
    : (D = n[16]);
  let O = u.type === `sent` && !m && `overflow-x-hidden overflow-y-auto`,
    k;
  n[17] === O
    ? (k = n[18])
    : ((k = d(
        Ct.modal,
        `relative flex max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] flex-col rounded-[inherit] bg-[var(--referral-rate-limit-surface)] text-default`,
        O,
      )),
      (n[17] = O),
      (n[18] = k));
  let A;
  n[19] !== r ||
  n[20] !== i ||
  n[21] !== m ||
  n[22] !== c ||
  n[23] !== l ||
  n[24] !== s ||
  n[25] !== u.invites ||
  n[26] !== u.sentInviteCount ||
  n[27] !== u.type ||
  n[28] !== f ||
  n[29] !== h ||
  n[30] !== p
    ? ((A = m
        ? p
        : u.type === `sent`
          ? (0, Z.jsx)(vt, {
              copy: r,
              invites: u.invites,
              onDone: s,
              onOpenTracking: i.actions.openTracking,
              sentInviteCount: u.sentInviteCount,
            })
          : (0, Z.jsxs)(Z.Fragment, {
              children: [
                (0, Z.jsxs)(`div`, {
                  className: `relative h-[clamp(56px,calc(100dvh/var(--codex-window-zoom)-192px),214px)] shrink-0 overflow-hidden`,
                  "aria-hidden": !0,
                  children: [
                    (0, Z.jsx)(`div`, {
                      className: d(
                        Ct.artwork,
                        `absolute -inset-4 bg-no-repeat blur-[7px]`,
                      ),
                      style: { backgroundImage: `url(${st})` },
                    }),
                    (0, Z.jsx)(`img`, {
                      className: `absolute top-1/2 left-1/2 size-[clamp(24px,calc(100dvh/var(--codex-window-zoom)-224px),120px)] max-w-none -translate-x-1/2 -translate-y-1/2`,
                      alt: ``,
                      src: at,
                    }),
                  ],
                }),
                (0, Z.jsx)(`div`, {
                  className: `min-h-0 overflow-x-hidden overflow-y-auto`,
                  children: (0, Z.jsx)(ft, {
                    copy: r,
                    form: i,
                    offerDescription: c,
                    offerTitle: l,
                    rules: f,
                    showRewardOffer: h,
                  }),
                }),
              ],
            })),
      (n[19] = r),
      (n[20] = i),
      (n[21] = m),
      (n[22] = c),
      (n[23] = l),
      (n[24] = s),
      (n[25] = u.invites),
      (n[26] = u.sentInviteCount),
      (n[27] = u.type),
      (n[28] = f),
      (n[29] = h),
      (n[30] = p),
      (n[31] = A))
    : (A = n[31]);
  let j;
  n[32] !== k || n[33] !== A
    ? ((j = (0, Z.jsx)(`section`, { className: k, children: A })),
      (n[32] = k),
      (n[33] = A),
      (n[34] = j))
    : (j = n[34]);
  let M;
  return (
    n[35] !== r.close_button_label ||
    n[36] !== i.submission.busy ||
    n[37] !== u.type ||
    n[38] !== T ||
    n[39] !== D ||
    n[40] !== j ||
    n[41] !== b ||
    n[42] !== S ||
    n[43] !== C
      ? ((M = (0, Z.jsxs)(
          ae,
          {
            open: !0,
            contentClassName: `max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] !w-[500px] !max-w-[calc(100vw/var(--codex-window-zoom)-2rem)] !rounded-[16px] !bg-transparent !p-0 !shadow-[0_8px_10px_-6px_rgba(0,0,0,0.1),0_20px_25px_-5px_rgba(0,0,0,0.1)] !ring-0 !backdrop-blur-none`,
            contentProps: b,
            dialogCloseClassName: S,
            onOpenChange: C,
            overlayClassName: `!bg-surface-secondary/60`,
            shouldIgnoreClickOutside: w,
            showDialogClose: T,
            dialogCloseLabel: E,
            size: `default`,
            children: [D, j],
          },
          g,
        )),
        (n[35] = r.close_button_label),
        (n[36] = i.submission.busy),
        (n[37] = u.type),
        (n[38] = T),
        (n[39] = D),
        (n[40] = j),
        (n[41] = b),
        (n[42] = S),
        (n[43] = C),
        (n[44] = M))
      : (M = n[44]),
    M
  );
}
var Et, Z;
function Dt() {
  return (Dt = e(() => {
    ((Et = Ee()), z(), ot(), ct(), De(), _t(), bt(), wt(), (Z = G()));
  }))();
}
function Ot(e) {
  let t = (0, kt.c)(24),
    { inviteUrl: r } = e,
    a = ee(),
    o = i(),
    [s, c] = (0, At.useState)(null),
    l = s != null,
    u;
  t[0] !== l || t[1] !== a
    ? ((u = l
        ? a.formatMessage({
            id: `codex.referralInviteModal.tracking.copiedInviteLink`,
            defaultMessage: `Copied`,
            description: `Button label after a referral invite link is copied`,
          })
        : a.formatMessage({
            id: `codex.referralInviteModal.tracking.copyInviteLink`,
            defaultMessage: `Copy invite link`,
            description: `Button label for copying a pending referral invite link`,
          })),
      (t[0] = l),
      (t[1] = a),
      (t[2] = u))
    : (u = t[2]);
  let f = u,
    p = l && `!text-chart-green enabled:hover:!bg-primary-soft-alpha`,
    m;
  t[3] === p
    ? (m = t[4])
    : ((m = d(
        `relative max-w-30 text-xs transition-transform duration-basic ease-out focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 [@container_referral-tracking_(max-width:400px)]:w-token-button-composer [@container_referral-tracking_(max-width:400px)]:justify-center [@container_referral-tracking_(max-width:400px)]:px-0`,
        p,
      )),
      (t[3] = p),
      (t[4] = m));
  let h;
  t[5] !== r || t[6] !== o
    ? ((h = (e) => {
        n(r, e).then((e) => {
          if (!e) return;
          let t = Date.now();
          (c(t),
            setTimeout(() => {
              o() && c((e) => (e === t ? null : e));
            }, 2e3));
        });
      }),
      (t[5] = r),
      (t[6] = o),
      (t[7] = h))
    : (h = t[7]);
  let g;
  t[8] === l
    ? (g = t[9])
    : ((g = l
        ? null
        : (0, jt.jsx)(H, {
            className: `icon-xs hidden [@container_referral-tracking_(max-width:400px)]:block`,
          })),
      (t[8] = l),
      (t[9] = g));
  let _;
  t[10] === f
    ? (_ = t[11])
    : ((_ = (0, jt.jsx)(`span`, {
        className: `min-w-0 truncate [@container_referral-tracking_(max-width:400px)]:hidden`,
        "data-tooltip-visibility-target": !0,
        children: f,
      })),
      (t[10] = f),
      (t[11] = _));
  let y;
  t[12] === l
    ? (y = t[13])
    : ((y = l
        ? (0, jt.jsx)(v, { className: `shrink-0`, "aria-hidden": !1, asset: V })
        : null),
      (t[12] = l),
      (t[13] = y));
  let x;
  t[14] !== f ||
  t[15] !== m ||
  t[16] !== h ||
  t[17] !== g ||
  t[18] !== _ ||
  t[19] !== y
    ? ((x = (0, jt.jsxs)(b, {
        className: m,
        allowShrink: !0,
        "aria-label": f,
        color: `outline`,
        onClick: h,
        size: `toolbar`,
        type: `button`,
        children: [g, _, y],
      })),
      (t[14] = f),
      (t[15] = m),
      (t[16] = h),
      (t[17] = g),
      (t[18] = _),
      (t[19] = y),
      (t[20] = x))
    : (x = t[20]);
  let S;
  return (
    t[21] !== f || t[22] !== x
      ? ((S = (0, jt.jsx)(W, {
          tooltipContent: f,
          openWhen: `visibility-target-hidden`,
          children: x,
        })),
        (t[21] = f),
        (t[22] = x),
        (t[23] = S))
      : (S = t[23]),
    S
  );
}
var kt, At, jt;
function Mt() {
  return (Mt = e(() => {
    ((kt = Ee()),
      u(),
      z(),
      (At = fe()),
      D(),
      O(),
      M(),
      j(),
      p(),
      B(),
      je(),
      (jt = G()));
  }))();
}
function Nt(e) {
  let n = (0, zt.c)(62),
    { embedded: r, onBack: i, onClose: a, programId: o } = e,
    s = ee(),
    { accountId: l, isLoading: u, userId: d } = c(),
    [f, p] = (0, Bt.useState)(`past_90_days`),
    g;
  n[0] !== l || n[1] !== f || n[2] !== o || n[3] !== d
    ? ((g = Ge(f, d, l, o)),
      (n[0] = l),
      (n[1] = f),
      (n[2] = o),
      (n[3] = d),
      (n[4] = g))
    : (g = n[4]);
  let {
      data: _,
      fetchNextPage: y,
      hasNextPage: x,
      isError: w,
      isFetching: E,
      isFetchNextPageError: D,
      isFetchingNextPage: O,
      isPending: k,
    } = h(g),
    A,
    j,
    M,
    N,
    P,
    F;
  if (
    n[5] !== l ||
    n[6] !== _ ||
    n[7] !== x ||
    n[8] !== u ||
    n[9] !== w ||
    n[10] !== k ||
    n[11] !== i ||
    n[12] !== f ||
    n[13] !== d
  ) {
    let e = _?.pages.flatMap(It),
      r = d != null && l != null,
      a = !u && !r;
    (n[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((F = (0, Q.jsx)(t, {
          className: `sr-only`,
          children: (0, Q.jsx)(T, {
            id: `codex.referralInviteModal.tracking.description`,
            defaultMessage: `Review referral invite history and status`,
            description: `Accessible description for the referral invite tracking dialog`,
          }),
        })),
        (n[20] = F))
      : (F = n[20]),
      (M = `@container/referral-tracking flex h-[min(406px,calc(100dvh/var(--codex-window-zoom)-2rem))] flex-col px-6 pb-6 text-default`));
    let o, s;
    (n[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, Q.jsx)(v, {
          className: `rotate-180`,
          "aria-hidden": !1,
          asset: m,
        })),
        (s = (0, Q.jsx)(T, {
          id: `codex.referralInviteModal.tracking.goBack`,
          defaultMessage: `Go back`,
          description: `Button label for returning to the referral invite form`,
        })),
        (n[21] = o),
        (n[22] = s))
      : ((o = n[21]), (s = n[22])),
      n[23] === i
        ? (N = n[24])
        : ((N = (0, Q.jsx)(`div`, {
            className: `flex items-center pt-4`,
            children: (0, Q.jsxs)(b, {
              autoFocus: !0,
              className: `h-[34px] min-w-[86px] gap-1 !rounded-md !px-[7px] text-[13px] leading-[18px]`,
              color: `ghost`,
              onClick: i,
              type: `button`,
              children: [o, s],
            }),
          })),
          (n[23] = i),
          (n[24] = N)));
    let c;
    n[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (0, Q.jsx)(me, {
          asChild: !0,
          children: (0, Q.jsx)(`h2`, {
            className: `m-0 text-base leading-6 font-medium`,
            children: (0, Q.jsx)(T, {
              id: `codex.referralInviteModal.tracking.title`,
              defaultMessage: `Track your invites`,
              description: `Title for the referral invite tracking view`,
            }),
          }),
        })),
        (n[25] = c))
      : (c = n[25]);
    let h = Ht[f],
      g;
    n[26] === h
      ? (g = n[27])
      : ((g = (0, Q.jsx)(T, { ...h })), (n[26] = h), (n[27] = g));
    let y;
    n[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((y = (0, Q.jsx)(be, {
          "aria-hidden": !1,
          legacyIcon: S,
          asset16: L,
          legacyClassName: `icon-2xs`,
        })),
        (n[28] = y))
      : (y = n[28]);
    let E;
    n[29] === g
      ? (E = n[30])
      : ((E = (0, Q.jsxs)(b, {
          className: `h-7 gap-1.5 rounded-lg bg-primary-ghost-hover px-2 text-[13px] text-secondary`,
          color: `ghost`,
          children: [g, y],
        })),
        (n[29] = g),
        (n[30] = E));
    let D;
    (n[31] === f
      ? (D = n[32])
      : ((D = Vt.map((e) =>
          (0, Q.jsx)(
            ue.Item,
            {
              rightIconAsset: e === f ? C : void 0,
              onSelect: () => p(e),
              children: (0, Q.jsx)(T, { ...Ht[e] }),
            },
            e,
          ),
        )),
        (n[31] = f),
        (n[32] = D)),
      n[33] !== E || n[34] !== D
        ? ((P = (0, Q.jsxs)(`div`, {
            className: `mt-5 mb-6 flex h-7 items-center justify-between gap-4`,
            children: [
              c,
              (0, Q.jsx)(Se, {
                align: `end`,
                contentClassName: `min-w-32`,
                triggerButton: E,
                children: D,
              }),
            ],
          })),
          (n[33] = E),
          (n[34] = D),
          (n[35] = P))
        : (P = n[35]),
      (A = `flex scrollbar-on-hover min-h-0 flex-1 flex-col gap-4 overflow-y-auto`),
      (j =
        a || (w && _ == null)
          ? (0, Q.jsx)(`p`, {
              className: `m-0 py-8 text-center text-sm text-secondary`,
              role: `alert`,
              children: (0, Q.jsx)(T, {
                id: `codex.referralInviteModal.tracking.loadError`,
                defaultMessage: `Couldn’t load your invites`,
                description: `Error message shown when referral invite tracking cannot load`,
              }),
            })
          : u || (r && k)
            ? Array.from({ length: 3 }, Ft)
            : e?.length === 0 && !x
              ? (0, Q.jsx)(`p`, {
                  className: `m-0 py-8 text-center text-sm text-secondary`,
                  children: (0, Q.jsx)(T, {
                    id: `codex.referralInviteModal.tracking.empty`,
                    defaultMessage: `No invites in this period`,
                    description: `Empty state shown when no referral invites match the selected period`,
                  }),
                })
              : e?.map(Pt)),
      (n[5] = l),
      (n[6] = _),
      (n[7] = x),
      (n[8] = u),
      (n[9] = w),
      (n[10] = k),
      (n[11] = i),
      (n[12] = f),
      (n[13] = d),
      (n[14] = A),
      (n[15] = j),
      (n[16] = M),
      (n[17] = N),
      (n[18] = P),
      (n[19] = F));
  } else
    ((A = n[14]),
      (j = n[15]),
      (M = n[16]),
      (N = n[17]),
      (P = n[18]),
      (F = n[19]));
  let I;
  n[36] !== y || n[37] !== x || n[38] !== D || n[39] !== E || n[40] !== O
    ? ((I = x
        ? (0, Q.jsxs)(`div`, {
            className: `flex flex-col items-center gap-2`,
            children: [
              D
                ? (0, Q.jsx)(`p`, {
                    className: `m-0 text-center text-sm text-danger`,
                    role: `alert`,
                    children: (0, Q.jsx)(T, {
                      id: `codex.referralInviteModal.tracking.loadMoreError`,
                      defaultMessage: `Couldn’t load more invites`,
                      description: `Error message shown when the next page of referral invite history cannot load`,
                    }),
                  })
                : null,
              (0, Q.jsx)(b, {
                className: `h-7`,
                color: `outline`,
                disabled: E,
                loading: O,
                onClick: () => {
                  E || y();
                },
                type: `button`,
                children: D
                  ? (0, Q.jsx)(T, {
                      id: `codex.referralInviteModal.tracking.retryLoadMore`,
                      defaultMessage: `Try again`,
                      description: `Button label for retrying a failed referral invite history page`,
                    })
                  : (0, Q.jsx)(T, {
                      id: `codex.referralInviteModal.tracking.loadMore`,
                      defaultMessage: `Load more`,
                      description: `Button label for loading more referral invite history`,
                    }),
              }),
            ],
          })
        : null),
      (n[36] = y),
      (n[37] = x),
      (n[38] = D),
      (n[39] = E),
      (n[40] = O),
      (n[41] = I))
    : (I = n[41]);
  let R;
  n[42] !== A || n[43] !== j || n[44] !== I
    ? ((R = (0, Q.jsxs)(`div`, { className: A, children: [j, I] })),
      (n[42] = A),
      (n[43] = j),
      (n[44] = I),
      (n[45] = R))
    : (R = n[45]);
  let z;
  n[46] !== M || n[47] !== N || n[48] !== P || n[49] !== R
    ? ((z = (0, Q.jsxs)(`section`, { className: M, children: [N, P, R] })),
      (n[46] = M),
      (n[47] = N),
      (n[48] = P),
      (n[49] = R),
      (n[50] = z))
    : (z = n[50]);
  let B;
  n[51] !== z || n[52] !== F
    ? ((B = (0, Q.jsxs)(Q.Fragment, { children: [F, z] })),
      (n[51] = z),
      (n[52] = F),
      (n[53] = B))
    : (B = n[53]);
  let te = B;
  if (r) return te;
  let V;
  n[54] === a
    ? (V = n[55])
    : ((V = (e) => {
        e || a();
      }),
      (n[54] = a),
      (n[55] = V));
  let H;
  n[56] === s
    ? (H = n[57])
    : ((H = s.formatMessage({
        id: `codex.referralInviteModal.close`,
        defaultMessage: `Close`,
        description: `Aria label for closing the Codex referral invite modal`,
      })),
      (n[56] = s),
      (n[57] = H));
  let U;
  return (
    n[58] !== te || n[59] !== V || n[60] !== H
      ? ((U = (0, Q.jsx)(ae, {
          open: !0,
          contentClassName: `max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] !w-[480px] !max-w-[calc(100vw/var(--codex-window-zoom)-2rem)] !rounded-[24px] !p-0 !shadow-xl`,
          onOpenChange: V,
          dialogCloseClassName: `top-[21px]`,
          dialogCloseLabel: H,
          size: `default`,
          children: te,
        })),
        (n[58] = te),
        (n[59] = V),
        (n[60] = H),
        (n[61] = U))
      : (U = n[61]),
    U
  );
}
function Pt(e) {
  return (0, Q.jsx)(Lt, { referral: e }, e.referral_id);
}
function Ft(e, t) {
  return (0, Q.jsxs)(
    `div`,
    {
      className: `flex h-10 animate-pulse items-center gap-3`,
      children: [
        (0, Q.jsx)(`span`, {
          className: `size-10 rounded-full bg-primary-ghost-hover`,
        }),
        (0, Q.jsx)(`span`, {
          className: `h-4 w-36 rounded bg-primary-ghost-hover`,
        }),
      ],
    },
    t,
  );
}
function It(e) {
  return e.items;
}
function Lt(e) {
  let t = (0, zt.c)(47),
    { referral: n } = e,
    r = ye(l),
    i = ee(),
    a = oe(nt, n.referral_id),
    o = oe(rt, n.referral_id),
    s = We(),
    c = n.status === `pending` ? n.invite_url : void 0,
    u;
  t[0] !== n.resend_available_at || t[1] !== o
    ? ((u = Xe({
        resendAvailableAt: n.resend_available_at,
        trackedCooldownUntil: o,
      })),
      (t[0] = n.resend_available_at),
      (t[1] = o),
      (t[2] = u))
    : (u = t[2]);
  let f = u,
    p = f != null && f > s.getTime(),
    m = a === `pending`,
    h = a === `error`,
    g;
  t[3] === i
    ? (g = t[4])
    : ((g = i.formatMessage({
        id: `codex.referralInviteModal.tracking.resendEmail`,
        defaultMessage: `Resend email`,
        description: `Button label for resending a pending referral invite email`,
      })),
      (t[3] = i),
      (t[4] = g));
  let _ = g;
  if (p) {
    let e;
    (t[5] === i
      ? (e = t[6])
      : ((e = i.formatMessage({
          id: `codex.referralInviteModal.tracking.resendCooldown`,
          defaultMessage: `Invite sent`,
          description: `Disabled button label while a referral invite email is on cooldown`,
        })),
        (t[5] = i),
        (t[6] = e)),
      (_ = e));
  } else if (h) {
    let e;
    (t[7] === i
      ? (e = t[8])
      : ((e = i.formatMessage({
          id: `codex.referralInviteModal.tracking.retryResendEmail`,
          defaultMessage: `Try again`,
          description: `Button label for retrying a failed referral invite email resend`,
        })),
        (t[7] = i),
        (t[8] = e)),
      (_ = e));
  }
  let y = `referral-invite-row-${n.referral_id}`,
    x;
  t[9] === n.email
    ? (x = t[10])
    : ((x = n.email?.slice(0, 1) ?? (0, Q.jsx)(v, { asset: Te })),
      (t[9] = n.email),
      (t[10] = x));
  let S;
  t[11] === x
    ? (S = t[12])
    : ((S = (0, Q.jsx)(`span`, {
        className: `flex size-10 items-center justify-center rounded-full bg-primary-ghost-hover text-sm font-medium uppercase`,
        children: x,
      })),
      (t[11] = x),
      (t[12] = S));
  let C;
  t[13] === n.email
    ? (C = t[14])
    : ((C =
        n.email ??
        (0, Q.jsx)(T, {
          id: `codex.referralInviteModal.tracking.emailUnavailable`,
          defaultMessage: `Email unavailable`,
          description: `Fallback shown when a referral invite does not have an available email`,
        })),
      (t[13] = n.email),
      (t[14] = C));
  let w;
  t[15] === C
    ? (w = t[16])
    : ((w = (0, Q.jsx)(`span`, {
        className: `min-w-0 truncate text-[13px] leading-5`,
        children: C,
      })),
      (t[15] = C),
      (t[16] = w));
  let E;
  t[17] !== n.email || t[18] !== w
    ? ((E = (0, Q.jsx)(W, {
        tooltipContent: n.email,
        openWhen: `trigger-overflows`,
        children: w,
      })),
      (t[17] = n.email),
      (t[18] = w),
      (t[19] = E))
    : (E = t[19]);
  let D = n.status === `redeemed` && `!text-chart-green`,
    O =
      c != null &&
      `opacity-0 group-focus-within/referral:!opacity-0 group-hover/referral:!opacity-0 [@container_referral-tracking_(min-width:401px)]:[@media(hover:hover)]:opacity-100`,
    k;
  t[20] !== O || t[21] !== D
    ? ((k = d(
        `flex h-8 w-full min-w-0 items-center justify-end truncate text-end text-[13px] leading-5 text-secondary`,
        D,
        O,
      )),
      (t[20] = O),
      (t[21] = D),
      (t[22] = k))
    : (k = t[22]);
  let A = `referral-invite-status-${n.referral_id}`,
    j;
  t[23] === n.status
    ? (j = t[24])
    : ((j = (0, Q.jsx)(Rt, { status: n.status })),
      (t[23] = n.status),
      (t[24] = j));
  let M;
  t[25] !== k || t[26] !== A || t[27] !== j
    ? ((M = (0, Q.jsx)(`span`, {
        className: k,
        "data-testid": A,
        children: j,
      })),
      (t[25] = k),
      (t[26] = A),
      (t[27] = j),
      (t[28] = M))
    : (M = t[28]);
  let N;
  t[29] !== p ||
  t[30] !== i ||
  t[31] !== c ||
  t[32] !== m ||
  t[33] !== n.can_resend ||
  t[34] !== n.referral_id ||
  t[35] !== n.resend_available_at ||
  t[36] !== _ ||
  t[37] !== r
    ? ((N =
        c == null
          ? null
          : (0, Q.jsxs)(`div`, {
              className: `pointer-events-auto absolute inset-y-0 right-0 flex w-max items-center justify-end gap-2 bg-surface-elevated-secondary opacity-100 group-focus-within/referral:!pointer-events-auto group-focus-within/referral:!opacity-100 group-hover/referral:!pointer-events-auto group-hover/referral:!opacity-100 before:pointer-events-none before:absolute before:inset-y-0 before:-left-4 before:w-4 before:bg-linear-to-r before:from-transparent before:to-surface-elevated-secondary before:content-[''] [@container_referral-tracking_(min-width:401px)]:[@media(hover:hover)]:pointer-events-none [@container_referral-tracking_(min-width:401px)]:[@media(hover:hover)]:opacity-0`,
              "data-testid": `referral-invite-actions-${n.referral_id}`,
              children: [
                (0, Q.jsx)(Ot, { inviteUrl: c }),
                n.can_resend === !0
                  ? (0, Q.jsx)(W, {
                      tooltipContent: _,
                      openWhen: `visibility-target-hidden`,
                      children: (0, Q.jsx)(b, {
                        className: `relative max-w-30 text-xs transition-transform duration-basic ease-out focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 [@container_referral-tracking_(max-width:400px)]:w-token-button-composer [@container_referral-tracking_(max-width:400px)]:justify-center [@container_referral-tracking_(max-width:400px)]:px-0`,
                        allowShrink: !0,
                        "aria-label": _,
                        color: `outline`,
                        disabled: p,
                        loading: m,
                        onClick: () => {
                          Ze(r, {
                            referralId: n.referral_id,
                            resendAvailableAt: n.resend_available_at,
                          }).then((e) => {
                            bb45: switch (e) {
                              case `cooldown`:
                                break bb45;
                              case `error`:
                                r.get(ne).danger(
                                  i.formatMessage({
                                    id: `codex.referralInviteModal.tracking.resendError`,
                                    defaultMessage: `Couldn’t resend invite`,
                                    description: `Error shown when a referral invite email could not be resent`,
                                  }),
                                  {
                                    errorAnalytics: {
                                      toastId: `codex.referralInviteModal.tracking.resendError`,
                                    },
                                  },
                                );
                                break bb45;
                              case `resent`:
                                r.get(ne).success(
                                  i.formatMessage({
                                    id: `codex.referralInviteModal.tracking.resendSuccess`,
                                    defaultMessage: `Invite email resent`,
                                    description: `Confirmation shown after a referral invite email is resent`,
                                  }),
                                );
                            }
                          });
                        },
                        size: `toolbar`,
                        type: `button`,
                        children: m
                          ? null
                          : (0, Q.jsxs)(Q.Fragment, {
                              children: [
                                p
                                  ? (0, Q.jsx)(Je, {
                                      className: `icon-xs hidden [@container_referral-tracking_(max-width:400px)]:block`,
                                    })
                                  : (0, Q.jsx)(Pe, {
                                      className: `icon-xs hidden [@container_referral-tracking_(max-width:400px)]:block`,
                                    }),
                                (0, Q.jsx)(`span`, {
                                  className: `min-w-0 truncate [@container_referral-tracking_(max-width:400px)]:hidden`,
                                  "data-tooltip-visibility-target": !0,
                                  children: _,
                                }),
                              ],
                            }),
                      }),
                    })
                  : null,
              ],
            })),
      (t[29] = p),
      (t[30] = i),
      (t[31] = c),
      (t[32] = m),
      (t[33] = n.can_resend),
      (t[34] = n.referral_id),
      (t[35] = n.resend_available_at),
      (t[36] = _),
      (t[37] = r),
      (t[38] = N))
    : (N = t[38]);
  let P;
  t[39] !== M || t[40] !== N
    ? ((P = (0, Q.jsxs)(`div`, {
        className: `relative flex h-8 w-full items-center justify-end`,
        children: [M, N],
      })),
      (t[39] = M),
      (t[40] = N),
      (t[41] = P))
    : (P = t[41]);
  let F;
  return (
    t[42] !== P || t[43] !== y || t[44] !== S || t[45] !== E
      ? ((F = (0, Q.jsxs)(`div`, {
          className: `group/referral grid h-10 shrink-0 grid-cols-[2.5rem_minmax(0,1fr)_4.25rem] items-center gap-3 rounded-lg`,
          "data-testid": y,
          children: [S, E, P],
        })),
        (t[42] = P),
        (t[43] = y),
        (t[44] = S),
        (t[45] = E),
        (t[46] = F))
      : (F = t[46]),
    F
  );
}
function Rt(e) {
  let t = (0, zt.c)(3),
    { status: n } = e;
  switch (n) {
    case `pending`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(T, {
              id: `codex.referralInviteModal.tracking.pending`,
              defaultMessage: `Pending`,
              description: `Status label for a pending referral invite`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `redeemed`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(T, {
              id: `codex.referralInviteModal.tracking.redeemed`,
              defaultMessage: `Accepted`,
              description: `Status label for an accepted referral invite`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `expired`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(T, {
              id: `codex.referralInviteModal.tracking.expired`,
              defaultMessage: `Expired`,
              description: `Status label for an expired referral invite`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
var zt, Bt, Q, Vt, Ht;
function Ut() {
  return (Ut = e(() => {
    ((zt = Ee()),
      E(),
      a(),
      y(),
      de(),
      we(),
      z(),
      he(),
      (Bt = fe()),
      D(),
      k(),
      O(),
      De(),
      Ce(),
      M(),
      se(),
      R(),
      j(),
      Ne(),
      qe(),
      w(),
      Fe(),
      g(),
      it(),
      Mt(),
      Ve(),
      (Q = G()),
      (Vt = [`this_month`, `past_90_days`]),
      (Ht = o({
        this_month: {
          id: `codex.referralInviteModal.tracking.thisMonth`,
          defaultMessage: `This month`,
          description: `Current-month period label for referral invite tracking`,
        },
        past_90_days: {
          id: `codex.referralInviteModal.tracking.past90Days`,
          defaultMessage: `Past 90 days`,
          description: `Past-90-days period label for referral invite tracking`,
        },
      })));
  }))();
}
function Wt({ context: e, eligibility: t, onClose: n }) {
  let r = ee(),
    i = Ae(xe),
    { accountId: a, userId: o } = c(),
    {
      data: s,
      isError: l,
      isFetching: u,
    } = oe(Be, { accountId: a, context: e, locale: r.locale, userId: o }),
    d = (0, $.useRef)(!1),
    f = s ?? t,
    p = (0, $.useId)(),
    m = (0, $.useId)(),
    [h, g] = (0, $.useState)(``),
    [_, v] = (0, $.useState)([]),
    [y, b] = (0, $.useState)([]),
    [x, S] = (0, $.useState)(!1),
    [C, w] = (0, $.useState)(null),
    [E, D] = (0, $.useState)(),
    [O, k] = (0, $.useState)(null),
    [A, j] = (0, $.useState)(null),
    M = Ye({ accountId: a, context: e, locale: r.locale, userId: o }),
    {
      data: P,
      isError: F,
      isPending: I,
    } = oe(Ue, { accountId: a, programId: e.programId, userId: o }),
    L = f.grants ?? [],
    R = L.some((e) => e.amount > 0),
    z =
      L.find(
        (e) =>
          e.recipient === `referrer` &&
          (e.grant_type === `personal_credits` ||
            e.grant_type === `workspace_credits`) &&
          e.amount > 0,
      )?.amount ?? (L.length === 0 ? sn.get(f.offer_id ?? ``) : void 0),
    B = L.length === 0 && f.offer_id != null && f.offer_id !== `none`,
    V = Math.min(
      Ie({
        grants: L,
        remainingRewardCapacity: f.remaining_reward_capacity,
        remainingSendCapacity: f.remaining_send_capacity,
      }),
      B ? (f.remaining_reward_capacity ?? 0) : 1 / 0,
    ),
    H = e.programId === `codex_referral_consumer`,
    U = f.requires_explicit_confirmation !== !1,
    W = h.trim().length > 0,
    ne = _.length > 0 && _.length <= V && _.every((e) => qt(e)),
    re = !(_.length < V),
    ie = l || O?.type === `error`,
    ae = O?.type === `error` && O.reason === `maxEmails`,
    se = M.isPending,
    ce = se || C != null,
    le = o != null && a != null,
    ue = le && I,
    de = le && (F || (P ?? 0) > 0),
    fe = p + `-status`,
    pe = l
      ? Jt(r, H, 0)
      : O?.type === `error`
        ? O.message
        : re && (W || _.length > V || V <= 0)
          ? Jt(r, H, V)
          : null,
    me = pe == null ? void 0 : fe,
    G = Gt(r, H),
    he =
      C == null
        ? {
            entrypoint: e.entrypoint,
            grants: L,
            offerId: f.offer_id,
            programId: e.programId,
          }
        : {
            entrypoint: e.entrypoint,
            grants: C.grants,
            offerId: C.offer_id,
            programId: e.programId,
          },
    K = (e, t = he) => {
      i.logProductEvent(te, {
        ...e,
        entrypoint: t.entrypoint ?? void 0,
        grants: t.grants == null ? void 0 : Zt(t.grants),
        offerId: t.offerId ?? void 0,
        programId: t.programId ?? void 0,
        referralRewardType: t.grants == null ? void 0 : Qt(t.grants, t.offerId),
      });
    },
    ge = (0, $.useEffectEvent)(() => {
      K({ action: N.CODEX_REFERRAL_INVITE_MODAL_ACTION_SHOWN });
    });
  (0, $.useEffect)(() => {
    s == null || l || u || d.current || ((d.current = !0), ge());
  }, [s, l, u]);
  let _e = () => {
      se ||
        (d.current &&
          K({ action: N.CODEX_REFERRAL_INVITE_MODAL_ACTION_CLOSE_CLICKED }),
        n());
    },
    ve = () => {
      (K({ action: N.CODEX_REFERRAL_INVITE_MODAL_ACTION_DONE_CLICKED }), n());
    },
    q = (e) => {
      let t = Kt(e);
      if (t.length === 0) return { blockedByLimit: !1, emails: _ };
      let n = new Set(_.map((e) => e.toLowerCase())),
        i = t.filter((e) => {
          let t = e.toLowerCase();
          return !n.has(t) && (n.add(t), !0);
        }),
        a = Math.max(V - _.length, 0),
        o = i.slice(0, a),
        s = i.slice(a),
        c = [..._, ...o],
        l = c.filter((e) => !qt(e));
      return (
        v(c),
        g(s.join(`, `)),
        S(!1),
        b(l),
        l.length > 0
          ? k({ type: `error`, message: Yt(l, r), reason: `invalidEmails` })
          : s.length > 0
            ? k({ type: `error`, message: Jt(r, H, V), reason: `maxEmails` })
            : k(null),
        { blockedByLimit: s.length > 0, emails: c }
      );
    },
    ye = (e) => {
      let t = _.filter((t) => t !== e),
        n = t.filter((e) => !qt(e));
      (v(t),
        S(!1),
        b(n),
        k(
          n.length > 0
            ? { type: `error`, message: Yt(n, r), reason: `invalidEmails` }
            : null,
        ));
    },
    be = async () => {
      if (l || u || f.should_show !== !0 || (U && !x)) return;
      (k(null), b([]));
      let t = W ? q(h) : { blockedByLimit: !1, emails: _ };
      if (t.blockedByLimit) return;
      let n = t.emails;
      if (n.length === 0 || n.length > V) return;
      let i = n.filter((e) => !qt(e));
      if (i.length > 0) {
        (b(i),
          k({ type: `error`, message: Yt(i, r), reason: `invalidEmails` }));
        return;
      }
      K({
        action: N.CODEX_REFERRAL_INVITE_MODAL_ACTION_SEND_CLICKED,
        emailCount: n.length,
      });
      try {
        let t = await M.mutateAsync(n);
        (K(
          {
            action: N.CODEX_REFERRAL_INVITE_MODAL_ACTION_SEND_SUCCEEDED,
            emailCount: t.invites.length,
          },
          {
            entrypoint: e.entrypoint,
            grants: t.grants,
            offerId: t.offer_id,
            programId: e.programId,
          },
        ),
          D(P == null ? void 0 : P + t.invites.length),
          w(t));
      } catch (e) {
        let t = $t(e),
          i =
            t?.failedEmails != null && t.failedEmails.length > 0
              ? t.failedEmails
              : n;
        (b(i),
          t != null &&
            K({
              action: N.CODEX_REFERRAL_INVITE_MODAL_ACTION_BACKEND_ERROR,
              emailCount: n.length,
              failedEmailCount: i.length,
              errorType: t.backendErrorAnalytics.errorType,
              errorResponsibility: t.backendErrorAnalytics.errorResponsibility,
              httpStatus: t.backendErrorAnalytics.httpStatus,
              hasBackendDetail: t.backendErrorAnalytics.hasBackendDetail,
            }),
          k({
            type: `error`,
            message: Xt(i, r, t?.message),
            reason: `failedInvite`,
          }));
      }
    },
    Se = (e) => {
      if (e.key === `Enter`) {
        if ((e.preventDefault(), Kt(h).length === 0)) {
          be();
          return;
        }
        q(h);
        return;
      }
      if (e.key === `,`) {
        (e.preventDefault(), q(h));
        return;
      }
      if (e.key === `Backspace` && h.length === 0) {
        let e = _[_.length - 1];
        e != null && ye(e);
      }
    },
    Ce = (e) => {
      let t = e.clipboardData.getData(`text`);
      Kt(t).length <= 1 || (e.preventDefault(), q(t));
    },
    we = de || C != null;
  return (0, an.jsx)(Tt, {
    copy: G,
    form: {
      input: {
        describedBy: me,
        emails: _,
        failedEmails: y,
        hasError: ie,
        id: p,
        statusMessage: pe,
        value: h,
      },
      consent: {
        checked: x,
        id: m,
        recipientCount: _.length,
        visible: U && ne,
      },
      submission: {
        busy: se,
        disabled:
          l ||
          u ||
          f.should_show !== !0 ||
          V <= 0 ||
          !ne ||
          W ||
          (U && !x) ||
          ce,
        inactive: ce,
        loading: se,
      },
      sentInviteCount: P,
      trackingLoading: ue,
      actions: {
        changeInput: (e) => {
          (g(e), S(!1), ae && k(null));
        },
        commitInput: () => {
          q(h);
        },
        handleInputKeyDown: Se,
        handleInputPaste: Ce,
        openTracking: we ? () => j(`embedded`) : void 0,
        removeEmail: ye,
        setConsent: S,
        submit: be,
      },
    },
    hasRewardOffer:
      f.should_show === !0 &&
      f.offer_id !== `none` &&
      (f.offer_id != null || R) &&
      (!B || (f.remaining_reward_capacity ?? 0) > 0),
    onClose: _e,
    onDone: ve,
    offerDescription: f.description ?? null,
    offerTitle:
      z == null
        ? (f.title ?? null)
        : (0, an.jsx)(T, {
            id: `codex.referralInviteModal.creditOfferTitle`,
            defaultMessage: `Get {amount, plural, one {# credit} other {# credits}} per invite`,
            description: `Offer shown in the green ChatGPT Desktop referral banner. The amount is the actual number of credits the inviter earns per eligible invitation.`,
            values: { amount: z },
          }),
    outcome:
      C == null
        ? { type: `editing` }
        : { type: `sent`, invites: C.invites, sentInviteCount: E ?? P },
    rules: f.rules ?? [],
    trackingContent:
      A === `embedded`
        ? (0, an.jsx)(Nt, {
            embedded: !0,
            onBack: () => j(null),
            onClose: _e,
            programId: e.programId,
          })
        : void 0,
  });
}
function Gt(e, t) {
  return {
    close_button_label: e.formatMessage({
      id: `codex.referralInviteModal.close`,
      defaultMessage: `Close`,
      description: `Aria label for closing the Codex referral invite modal`,
    }),
    consent_multiple_label: e.formatMessage({
      id: `codex.referralInviteModal.consent.multiple`,
      defaultMessage: `I have the consent of these people to send them this invite`,
      description: `Consent confirmation for sending Codex referral invites to multiple recipients`,
    }),
    consent_single_label: e.formatMessage({
      id: `codex.referralInviteModal.consent.single`,
      defaultMessage: `I have the consent of this person to send them this invite`,
      description: `Consent confirmation for sending a Codex referral invite to one recipient`,
    }),
    description: t
      ? e.formatMessage({
          id: `codex.referralInviteModal.summaryDescription.desktopApp`,
          defaultMessage: `Invite a friend to ChatGPT Desktop: one place to ask questions, get work done, and build with Codex`,
          description: `Body copy beneath the title in the Codex referral invite modal for a personal account. It tells the user they can invite a friend to ChatGPT Desktop.`,
        })
      : e.formatMessage({
          id: `codex.referralInviteModal.summaryDescription.desktopApp.workspace`,
          defaultMessage: `Invite a coworker to ChatGPT Desktop: one place to ask questions, get work done, and build with Codex`,
          description: `Body copy beneath the title in the Codex referral invite modal for a workspace account. It tells the user they can invite a coworker to ChatGPT Desktop.`,
        }),
    done_button_label: e.formatMessage({
      id: `codex.referralInviteModal.done`,
      defaultMessage: `Done`,
      description: `Button label for closing the Codex referral invite success modal`,
    }),
    eligibility_link_label: e.formatMessage({
      id: `codex.referralInviteModal.eligibilityLink`,
      defaultMessage: `View eligibility criteria`,
      description: `Link label for the referral eligibility criteria`,
    }),
    email_input_label: e.formatMessage({
      id: `codex.referralInviteModal.emailLabel`,
      defaultMessage: `Email`,
      description: `Label for the email field in the Codex referral invite modal`,
    }),
    email_placeholder: e.formatMessage({
      id: `codex.referralInviteModal.emailPlaceholder`,
      defaultMessage: `Add emails`,
      description: `Placeholder for the email field in the Codex referral invite modal`,
    }),
    invite_dialog_description: e.formatMessage({
      id: `codex.referralInviteModal.dialogDescription`,
      defaultMessage: `Send referral invites`,
      description: `Accessible description for the Codex referral invite dialog`,
    }),
    invite_sent_labels: Array.from({ length: 5 }, (t, n) =>
      e.formatMessage(
        {
          id: `codex.referralInviteModal.timeline.inviteSent`,
          defaultMessage: `{count, plural, one {Invite sent} other {Invites sent}}`,
          description: `Completed step label in the referral invite timeline`,
        },
        { count: n + 1 },
      ),
    ),
    remove_email_label_template: e.formatMessage(
      {
        id: `codex.referralInviteModal.removeEmail`,
        defaultMessage: `Remove {email}`,
        description: `Aria label for removing an email from the Codex referral invite modal`,
      },
      { email: `{email}` },
    ),
    send_button_label: e.formatMessage({
      id: `codex.referralInviteModal.sendInvite`,
      defaultMessage: `Send`,
      description: `Send button label in the referral invite modal`,
    }),
    success_descriptions: Array.from({ length: 5 }, (n, r) =>
      t
        ? e.formatMessage(
            {
              id: `codex.referralInviteModal.successDescription.desktopApp`,
              defaultMessage: `{count, plural, one {Your friend will receive an invite to use ChatGPT Desktop for questions, work, and code.} other {Your friends will receive invites to use ChatGPT Desktop for questions, work, and code.}}`,
              description: `Body copy in the successful Codex referral invite modal for a personal account. Placeholder {count} is the number of friends invited and selects singular or plural wording.`,
            },
            { count: r + 1 },
          )
        : e.formatMessage(
            {
              id: `codex.referralInviteModal.successDescription.desktopApp.workspace`,
              defaultMessage: `{count, plural, one {Your coworker will receive an invite to use ChatGPT for questions, work, and code} other {Your coworkers will receive invites to use ChatGPT for questions, work, and code}}`,
              description: `Body copy in the successful Codex referral invite modal for a workspace account. Placeholder {count} is the number of coworkers invited and selects singular or plural wording.`,
            },
            { count: r + 1 },
          ),
    ),
    success_dialog_description: e.formatMessage({
      id: `codex.referralInviteModal.successDialogDescription`,
      defaultMessage: `Referral invites sent`,
      description: `Accessible description for the successful Codex referral invite dialog`,
    }),
    title: t
      ? e.formatMessage({
          id: `codex.referralInviteModal.title.desktopApp`,
          defaultMessage: `Invite a friend to ChatGPT Desktop`,
          description: `Short heading in the Codex referral invite modal for a personal account. It tells the user they can invite a friend to ChatGPT Desktop.`,
        })
      : e.formatMessage({
          id: `codex.referralInviteModal.title.desktopApp.workspace`,
          defaultMessage: `Invite a coworker to ChatGPT Desktop`,
          description: `Short heading in the Codex referral invite modal for a workspace account. It tells the user they can invite a coworker to ChatGPT Desktop.`,
        }),
  };
}
function Kt(e) {
  return e
    .split(/[\s,;]+/)
    .map((e) => e.trim())
    .filter((e) => e.length > 0);
}
function qt(e) {
  return on.test(e);
}
function Jt(e, t, n) {
  return n <= 0
    ? e.formatMessage({
        id: `codex.referralInviteModal.invitesUnavailable`,
        defaultMessage: `Invites are unavailable right now`,
        description: `Inline message shown when referral capacity is missing or exhausted`,
      })
    : t
      ? e.formatMessage(
          {
            id: `codex.referralInviteModal.maxEmailsError.personal`,
            defaultMessage: `You can invite up to {maxEmails, plural, one {# friend} other {# friends}} at a time. Remove one to add another`,
            description: `Inline message shown when the Codex referral invite modal reaches the maximum number of emails for a personal account`,
          },
          { maxEmails: n },
        )
      : e.formatMessage(
          {
            id: `codex.referralInviteModal.maxEmailsError.workspace`,
            defaultMessage: `You can invite up to {maxEmails, plural, one {# coworker} other {# coworkers}} at a time. Remove one to add another`,
            description: `Inline message shown when the Codex referral invite modal reaches the maximum number of emails for a workspace account`,
          },
          { maxEmails: n },
        );
}
function Yt(e, t) {
  return t.formatMessage(
    {
      id: `codex.referralInviteModal.invalidEmailsError`,
      defaultMessage: `Fix these emails: {emails}`,
      description: `Error shown when one or more entered referral invite emails are invalid`,
    },
    { emails: e.join(`, `) },
  );
}
function Xt(e, t, n) {
  return n == null
    ? t.formatMessage(
        {
          id: `codex.referralInviteModal.failedEmailsError`,
          defaultMessage: `Couldn’t send invites to: {emails}`,
          description: `Error shown when one or more Codex referral invite emails fail to send`,
        },
        { emails: e.join(`, `) },
      )
    : t.formatMessage(
        {
          id: `codex.referralInviteModal.failedEmailsDetailedError`,
          defaultMessage: `{message}: {emails}`,
          description: `Error shown when the backend returns a specific reason that one or more Codex referral invite emails failed`,
        },
        { message: n, emails: e.join(`, `) },
      );
}
function Zt(e) {
  return e.map((e) => ({
    amount: e.amount,
    grantType: e.grant_type,
    recipient: e.recipient,
  }));
}
function Qt(e, t) {
  return e.some((e) => e.grant_type === `rate_limit_reset_credit`)
    ? `rateLimitReset`
    : e.some(
          (e) =>
            e.grant_type === `workspace_credits` ||
            e.grant_type === `personal_credits`,
        ) ||
        (e.length === 0 && sn.has(t ?? ``))
      ? `credits`
      : `none`;
}
function $t(e) {
  if (!(e instanceof q)) return null;
  try {
    let t = cn.safeParse(JSON.parse(e.message));
    if (!t.success)
      return {
        backendErrorAnalytics: en({ hasBackendDetail: !1, status: e.status }),
        failedEmails: void 0,
        message: void 0,
      };
    let n = t.data.detail != null;
    return typeof t.data.detail == `string`
      ? {
          backendErrorAnalytics: en({
            hasBackendDetail: n,
            message: t.data.detail,
            status: e.status,
          }),
          failedEmails: void 0,
          message: t.data.detail,
        }
      : {
          backendErrorAnalytics: en({
            hasBackendDetail: n,
            message: t.data.detail?.message,
            status: e.status,
          }),
          failedEmails: t.data.detail?.failed_emails,
          message: t.data.detail?.message,
        };
  } catch {
    return {
      backendErrorAnalytics: en({ hasBackendDetail: !1, status: e.status }),
      failedEmails: void 0,
      message: void 0,
    };
  }
}
function en({ hasBackendDetail: e, message: t, status: n }) {
  let r = tn({ message: t, status: n });
  return {
    errorResponsibility: nn(r),
    errorType: r,
    hasBackendDetail: e,
    httpStatus: n,
  };
}
function tn({ message: e, status: t }) {
  return rn(e)
    ? J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_REFERRAL_ALREADY_EXISTS
    : t === 400
      ? J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_VALIDATION_FAILED
      : t === 401
        ? J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_AUTHENTICATION_REQUIRED
        : t === 403
          ? J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_PERMISSION_DENIED
          : t === 409
            ? J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_REFERRAL_ALREADY_EXISTS
            : t === 429
              ? J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_RATE_LIMITED
              : t >= 500 && t < 600
                ? J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_BACKEND_ISSUE
                : J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_UNKNOWN_BACKEND_ERROR;
}
function nn(e) {
  switch (e) {
    case J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_AUTHENTICATION_REQUIRED:
    case J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_PERMISSION_DENIED:
    case J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_RATE_LIMITED:
    case J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_REFERRAL_ALREADY_EXISTS:
    case J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_VALIDATION_FAILED:
      return r.CODEX_REFERRAL_INVITE_MODAL_ERROR_RESPONSIBILITY_USER;
    case J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_BACKEND_ISSUE:
    case J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_UNKNOWN_BACKEND_ERROR:
      return r.CODEX_REFERRAL_INVITE_MODAL_ERROR_RESPONSIBILITY_SYSTEM;
    case J.CODEX_REFERRAL_INVITE_MODAL_BACKEND_ERROR_TYPE_UNSPECIFIED:
    case J.UNRECOGNIZED:
      return r.CODEX_REFERRAL_INVITE_MODAL_ERROR_RESPONSIBILITY_UNSPECIFIED;
  }
}
function rn(e) {
  return e != null && /already/i.test(e) && /(referral|invite)/i.test(e);
}
var $, an, on, sn, cn;
function ln() {
  return (ln = e(() => {
    (x(),
      he(),
      ($ = fe()),
      D(),
      Oe(),
      k(),
      ie(),
      s(),
      it(),
      Dt(),
      Ut(),
      Ve(),
      (an = G()),
      (on = /^[^\s@]+@[^\s@]+\.[^\s@]+$/),
      (sn = new Map([
        [`credits_250`, 250],
        [`credits_500`, 500],
        [`credits_1000`, 1e3],
      ])),
      (cn = P({
        detail: U([
          f(),
          P({ message: f().optional(), failed_emails: I(f()).optional() }),
        ]).optional(),
      })));
  }))();
}
ln();
export { Wt as ReferralInviteModal };
//# sourceMappingURL=invite-modal-impl-de65c78fdd77.js.map
