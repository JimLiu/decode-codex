import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Bvt as r,
  Din as i,
  Ejt as a,
  Ey as o,
  FE as s,
  Fy as c,
  GJt as l,
  GS as ee,
  Gvt as u,
  HMt as d,
  IE as f,
  J7 as p,
  KJt as m,
  KMt as h,
  ME as g,
  Nin as _,
  Ny as v,
  Oin as y,
  PE as b,
  QJt as x,
  Rin as te,
  Ry as S,
  Ty as C,
  UPt as w,
  US as ne,
  WS as re,
  Y5t as T,
  YPt as E,
  YS as D,
  ZJt as O,
  ZRt as k,
  ZS as A,
  _Yt as j,
  cfn as M,
  dYt as N,
  eC as ie,
  eln as P,
  f7t as F,
  gYt as I,
  gtt as L,
  i7t as R,
  kjt as ae,
  m7t as oe,
  q7 as se,
  sfn as z,
  tC as ce,
  uYt as le,
  vtt as ue,
  x7 as de,
  y7t as B,
  zy as V,
} from "./app-shared-122c56612a72.js";
import {
  GD as fe,
  Uln as H,
  Vln as U,
  WD as pe,
  XFt as W,
  XS as me,
  YFt as he,
  Yln as ge,
  ZS as G,
  aO as _e,
  eyn as ve,
  lp as K,
  qln as ye,
  sO as be,
  tyn as xe,
  up as Se,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as Ce,
  n as we,
  r as Te,
  t as Ee,
} from "./phone-number-input-8bb61c0f730d.js";
import { n as De, t as Oe } from "./parsePhoneNumber-4ef2d042ec5d.js";
import {
  a as ke,
  f as Ae,
  i as je,
  m as Me,
  n as Ne,
  p as Pe,
  r as q,
  t as Fe,
} from "./chatgpt_trusted_contact-a7fbed382f14.js";
import { i as Ie, n as Le, r as Re, t as ze } from "./client-f2e077159650.js";
import { n as Be, t as Ve } from "./trusted-contact-hero-42edc3d8393f.js";
function He(e) {
  let t = (0, J.c)(48),
    { open: r, onClose: i, onContinue: a, korea: o } = e,
    [s, c] = (0, Y.useState)(null),
    l;
  t[0] === i
    ? (l = t[1])
    : ((l = (e) => {
        e || i();
      }),
      (t[0] = i),
      (t[1] = l));
  let u;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, X.jsx)(Ve, {})), (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, X.jsx)(ee, {
        title: (0, X.jsx)(ie, { children: (0, X.jsx)(_, { ...Z.introTitle }) }),
      })),
      (t[3] = d))
    : (d = t[3]);
  let f;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(n, {
        asChild: !0,
        children: (0, X.jsxs)(`div`, {
          className: `space-y-4 text-sm text-secondary`,
          children: [
            (0, X.jsx)(`p`, {
              children: (0, X.jsx)(_, { ...Z.introOne, values: { bold: Ge } }),
            }),
            (0, X.jsx)(`p`, { children: (0, X.jsx)(_, { ...Z.introTwo }) }),
          ],
        }),
      })),
      (t[4] = f))
    : (f = t[4]);
  let p = s === `expect`,
    m,
    h;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (e) => {
        (e.preventDefault(), c(We));
      }),
      (h = (0, X.jsx)(_, { ...Z.expect })),
      (t[5] = m),
      (t[6] = h))
    : ((m = t[5]), (h = t[6]));
  let v;
  t[7] === s
    ? (v = t[8])
    : ((v = (0, X.jsxs)(`summary`, {
        className: `flex cursor-interaction items-center justify-between gap-3 text-sm font-semibold`,
        onClick: m,
        children: [h, s === `expect` ? (0, X.jsx)(L, {}) : (0, X.jsx)(se, {})],
      })),
      (t[7] = s),
      (t[8] = v));
  let y;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, X.jsxs)(`ul`, {
        className: `mt-3 list-disc space-y-2 ps-5 text-sm text-secondary`,
        children: [
          (0, X.jsx)(`li`, { children: (0, X.jsx)(_, { ...Z.expectOne }) }),
          (0, X.jsx)(`li`, { children: (0, X.jsx)(_, { ...Z.expectTwo }) }),
          (0, X.jsx)(`li`, { children: (0, X.jsx)(_, { ...Z.expectThree }) }),
        ],
      })),
      (t[9] = y))
    : (y = t[9]);
  let b;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, X.jsx)(U, {
        className: `mt-3 inline-block text-sm`,
        appearance: `secondary`,
        href: Ze,
        initiator: `open_in_browser_bridge`,
        openTarget: `external-browser`,
        children: (0, X.jsx)(_, { ...Z.learn }),
      })),
      (t[10] = b))
    : (b = t[10]);
  let x;
  t[11] !== p || t[12] !== v
    ? ((x = (0, X.jsxs)(`details`, {
        className: `py-3`,
        open: p,
        children: [v, y, b],
      })),
      (t[11] = p),
      (t[12] = v),
      (t[13] = x))
    : (x = t[13]);
  let te = s === `who`,
    S,
    C;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (e) => {
        (e.preventDefault(), c(Ue));
      }),
      (C = (0, X.jsx)(_, { ...Z.who })),
      (t[14] = S),
      (t[15] = C))
    : ((S = t[14]), (C = t[15]));
  let w;
  t[16] === s
    ? (w = t[17])
    : ((w = (0, X.jsxs)(`summary`, {
        className: `flex cursor-interaction items-center justify-between gap-3 text-sm font-semibold`,
        onClick: S,
        children: [C, s === `who` ? (0, X.jsx)(L, {}) : (0, X.jsx)(se, {})],
      })),
      (t[16] = s),
      (t[17] = w));
  let T = o ? Z.whoOneKorea : Z.whoOne,
    E;
  t[18] === T
    ? (E = t[19])
    : ((E = (0, X.jsx)(`li`, { children: (0, X.jsx)(_, { ...T }) })),
      (t[18] = T),
      (t[19] = E));
  let D, O;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, X.jsx)(`li`, { children: (0, X.jsx)(_, { ...Z.whoTwo }) })),
      (O = (0, X.jsx)(`li`, { children: (0, X.jsx)(_, { ...Z.whoThree }) })),
      (t[20] = D),
      (t[21] = O))
    : ((D = t[20]), (O = t[21]));
  let k;
  t[22] === E
    ? (k = t[23])
    : ((k = (0, X.jsxs)(`ul`, {
        className: `mt-3 list-disc space-y-2 ps-5 text-sm text-secondary`,
        children: [E, D, O],
      })),
      (t[22] = E),
      (t[23] = k));
  let j;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, X.jsx)(U, {
        className: `mt-3 inline-block text-sm`,
        appearance: `secondary`,
        href: $e,
        initiator: `open_in_browser_bridge`,
        openTarget: `external-browser`,
        children: (0, X.jsx)(_, { ...Z.learn }),
      })),
      (t[24] = j))
    : (j = t[24]);
  let M;
  t[25] !== te || t[26] !== w || t[27] !== k
    ? ((M = (0, X.jsxs)(`details`, {
        className: `py-3`,
        open: te,
        children: [w, k, j],
      })),
      (t[25] = te),
      (t[26] = w),
      (t[27] = k),
      (t[28] = M))
    : (M = t[28]);
  let N;
  t[29] !== x || t[30] !== M
    ? ((N = (0, X.jsxs)(`div`, {
        className: `flex min-h-0 flex-col gap-5 overflow-y-auto p-6`,
        children: [
          d,
          f,
          (0, X.jsxs)(`div`, {
            className: `divide-primary-outline divide-y border-y border-primary-outline`,
            children: [x, M],
          }),
        ],
      })),
      (t[29] = x),
      (t[30] = M),
      (t[31] = N))
    : (N = t[31]);
  let P;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, X.jsx)(_, { ...Z.close })), (t[32] = P))
    : (P = t[32]);
  let F;
  t[33] === i
    ? (F = t[34])
    : ((F = (0, X.jsx)(g, {
        color: `secondary`,
        radius: `full`,
        onClick: i,
        children: P,
      })),
      (t[33] = i),
      (t[34] = F));
  let I;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, X.jsx)(_, { ...Z.continue })), (t[35] = I))
    : (I = t[35]);
  let R;
  t[36] === a
    ? (R = t[37])
    : ((R = (0, X.jsx)(g, {
        radius: `full`,
        onClick: a,
        "data-testid": `trusted-contact-intro-continue`,
        children: I,
      })),
      (t[36] = a),
      (t[37] = R));
  let ae;
  t[38] !== F || t[39] !== R
    ? ((ae = (0, X.jsxs)(re, { className: `shrink-0 p-6`, children: [F, R] })),
      (t[38] = F),
      (t[39] = R),
      (t[40] = ae))
    : (ae = t[40]);
  let oe;
  t[41] !== N || t[42] !== ae
    ? ((oe = (0, X.jsxs)(ne, {
        variant: `chatgpt`,
        className: `max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] overflow-hidden`,
        children: [u, N, ae],
      })),
      (t[41] = N),
      (t[42] = ae),
      (t[43] = oe))
    : (oe = t[43]);
  let z;
  return (
    t[44] !== r || t[45] !== l || t[46] !== oe
      ? ((z = (0, X.jsx)(A, {
          open: r,
          onOpenChange: l,
          size: `beacon`,
          radius: `compact`,
          overlayClassName: `bg-text/5 backdrop-blur-sm`,
          children: oe,
        })),
        (t[44] = r),
        (t[45] = l),
        (t[46] = oe),
        (t[47] = z))
      : (z = t[47]),
    z
  );
}
function Ue(e) {
  return e === `who` ? null : `who`;
}
function We(e) {
  return e === `expect` ? null : `expect`;
}
function Ge(e) {
  return (0, X.jsx)(
    `strong`,
    { className: `text-default`, children: e },
    `trusted-contact`,
  );
}
function Ke(e) {
  let t = (0, J.c)(72),
    {
      open: r,
      onClose: i,
      onSubmit: a,
      pending: o,
      korea: s,
      defaultPhoneCountry: c,
    } = e,
    l = c === void 0 ? `US` : c,
    u = te(),
    [d, f] = (0, Y.useState)(``),
    [p, m] = (0, Y.useState)(``),
    [h, v] = (0, Y.useState)(``),
    [y, b] = (0, Y.useState)(!1),
    [x, C] = (0, Y.useState)(!1),
    w = (0, Y.useRef)(!1),
    T;
  t[0] !== y ||
  t[1] !== h ||
  t[2] !== d ||
  t[3] !== a ||
  t[4] !== o ||
  t[5] !== p
    ? ((T = (e) => {
        e.preventDefault();
        let t = et.test(h.trim());
        (C(!t),
          d.trim() &&
            y &&
            t &&
            !o &&
            !w.current &&
            ((w.current = !0),
            a({
              name: d.trim(),
              email: h.trim(),
              phone_number: p.trim() || null,
              relationship: null,
            }).finally(() => {
              w.current = !1;
            })));
      }),
      (t[0] = y),
      (t[1] = h),
      (t[2] = d),
      (t[3] = a),
      (t[4] = o),
      (t[5] = p),
      (t[6] = T))
    : (T = t[6]);
  let E = T,
    D;
  t[7] === i
    ? (D = t[8])
    : ((D = (e) => {
        e || i();
      }),
      (t[7] = i),
      (t[8] = D));
  let O;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, X.jsx)(ee, {
        title: (0, X.jsx)(ie, {
          children: (0, X.jsx)(_, { ...Z.inviteTitle }),
        }),
      })),
      (t[9] = O))
    : (O = t[9]);
  let k;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, X.jsx)(n, {
        asChild: !0,
        children: (0, X.jsx)(`p`, {
          className: `text-sm`,
          children: (0, X.jsx)(_, {
            ...Z.inviteDescription,
            values: { learnMoreLink: qe },
          }),
        }),
      })),
      (t[10] = k))
    : (k = t[10]);
  let j;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, X.jsx)(`span`, { children: (0, X.jsx)(_, { ...Z.name }) })),
      (t[11] = j))
    : (j = t[11]);
  let M;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (e) => f(e.target.value)), (t[12] = M))
    : (M = t[12]);
  let N;
  t[13] === u
    ? (N = t[14])
    : ((N = u.formatMessage(Z.namePlaceholder)), (t[13] = u), (t[14] = N));
  let P;
  t[15] !== d || t[16] !== N
    ? ((P = (0, X.jsxs)(`label`, {
        className: `block space-y-2 text-sm font-medium`,
        htmlFor: `trusted-contact-name`,
        children: [
          j,
          (0, X.jsx)(ye, {
            id: `trusted-contact-name`,
            name: `trusted-contact-name`,
            value: d,
            onChange: M,
            placeholder: N,
            "data-testid": `trusted-contact-name-input`,
            autoComplete: `name`,
          }),
        ],
      })),
      (t[15] = d),
      (t[16] = N),
      (t[17] = P))
    : (P = t[17]);
  let F;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, X.jsx)(`label`, {
        htmlFor: `trusted-contact-phone`,
        children: (0, X.jsx)(_, { ...Z.phone }),
      })),
      (t[18] = F))
    : (F = t[18]);
  let I;
  t[19] === u
    ? (I = t[20])
    : ((I = u.formatMessage(Z.phonePlaceholder)), (t[19] = u), (t[20] = I));
  let L;
  t[21] !== l || t[22] !== p || t[23] !== I
    ? ((L = (0, X.jsxs)(`div`, {
        className: `space-y-2 text-sm font-medium`,
        children: [
          F,
          (0, X.jsx)(Ee, {
            id: `trusted-contact-phone`,
            name: `trusted-contact-phone`,
            value: p,
            onChange: m,
            placeholder: I,
            defaultCountry: l,
            "data-testid": `trusted-contact-phone-input`,
            autoComplete: `tel`,
          }),
        ],
      })),
      (t[21] = l),
      (t[22] = p),
      (t[23] = I),
      (t[24] = L))
    : (L = t[24]);
  let R;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, X.jsx)(`label`, {
        htmlFor: `trusted-contact-email`,
        children: (0, X.jsx)(_, { ...Z.email }),
      })),
      (t[25] = R))
    : (R = t[25]);
  let ae;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (e) => {
        (v(e.target.value), C(!1));
      }),
      (t[26] = ae))
    : (ae = t[26]);
  let oe = x ? `trusted-contact-email-error` : void 0,
    se;
  t[27] === u
    ? (se = t[28])
    : ((se = u.formatMessage(Z.emailPlaceholder)), (t[27] = u), (t[28] = se));
  let z;
  t[29] !== h || t[30] !== x || t[31] !== oe || t[32] !== se
    ? ((z = (0, X.jsx)(ye, {
        id: `trusted-contact-email`,
        name: `trusted-contact-email`,
        type: `email`,
        value: h,
        onChange: ae,
        "aria-invalid": x,
        "aria-describedby": oe,
        placeholder: se,
        "data-testid": `trusted-contact-email-input`,
        autoComplete: `email`,
      })),
      (t[29] = h),
      (t[30] = x),
      (t[31] = oe),
      (t[32] = se),
      (t[33] = z))
    : (z = t[33]);
  let ce;
  t[34] === x
    ? (ce = t[35])
    : ((ce = x
        ? (0, X.jsx)(`span`, {
            id: `trusted-contact-email-error`,
            className: `text-danger`,
            role: `alert`,
            children: (0, X.jsx)(_, { ...Z.invalidEmail }),
          })
        : null),
      (t[34] = x),
      (t[35] = ce));
  let le;
  t[36] !== z || t[37] !== ce
    ? ((le = (0, X.jsxs)(`div`, {
        className: `space-y-2 text-sm font-medium`,
        children: [R, z, ce],
      })),
      (t[36] = z),
      (t[37] = ce),
      (t[38] = le))
    : (le = t[38]);
  let ue;
  t[39] !== u || t[40] !== s
    ? ((ue = u.formatMessage(s ? Z.consentKorea : Z.consent)),
      (t[39] = u),
      (t[40] = s),
      (t[41] = ue))
    : (ue = t[41]);
  let de;
  t[42] !== y || t[43] !== ue
    ? ((de = (0, X.jsx)(S, {
        id: `trusted-contact-consent-checkbox`,
        checked: y,
        onCheckedChange: b,
        "aria-label": ue,
      })),
      (t[42] = y),
      (t[43] = ue),
      (t[44] = de))
    : (de = t[44]);
  let B = s ? Z.consentKorea : Z.consent,
    V;
  t[45] === B
    ? (V = t[46])
    : ((V = (0, X.jsx)(`label`, {
        htmlFor: `trusted-contact-consent-checkbox`,
        className: `cursor-interaction`,
        children: (0, X.jsx)(_, { ...B }),
      })),
      (t[45] = B),
      (t[46] = V));
  let fe;
  t[47] !== de || t[48] !== V
    ? ((fe = (0, X.jsxs)(`div`, {
        className: `relative flex items-start gap-3 text-sm leading-5`,
        children: [de, V],
      })),
      (t[47] = de),
      (t[48] = V),
      (t[49] = fe))
    : (fe = t[49]);
  let H;
  t[50] !== L || t[51] !== le || t[52] !== fe || t[53] !== P
    ? ((H = (0, X.jsxs)(`div`, {
        className: `space-y-4`,
        children: [P, L, le, fe],
      })),
      (t[50] = L),
      (t[51] = le),
      (t[52] = fe),
      (t[53] = P),
      (t[54] = H))
    : (H = t[54]);
  let U;
  t[55] !== y || t[56] !== h || t[57] !== d || t[58] !== o
    ? ((U = !d.trim() || !h.trim() || !y || o),
      (t[55] = y),
      (t[56] = h),
      (t[57] = d),
      (t[58] = o),
      (t[59] = U))
    : (U = t[59]);
  let pe;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, X.jsx)(_, { ...Z.send })), (t[60] = pe))
    : (pe = t[60]);
  let W;
  t[61] !== o || t[62] !== U
    ? ((W = (0, X.jsx)(re, {
        expandSingleButton: !1,
        children: (0, X.jsx)(g, {
          radius: `full`,
          type: `submit`,
          disabled: U,
          loading: o,
          "data-testid": `trusted-contact-save-button`,
          children: pe,
        }),
      })),
      (t[61] = o),
      (t[62] = U),
      (t[63] = W))
    : (W = t[63]);
  let me;
  t[64] !== E || t[65] !== H || t[66] !== W
    ? ((me = (0, X.jsxs)(ne, {
        as: `form`,
        onSubmit: E,
        className: `gap-5`,
        size: `viewport`,
        noValidate: !0,
        children: [O, k, H, W],
      })),
      (t[64] = E),
      (t[65] = H),
      (t[66] = W),
      (t[67] = me))
    : (me = t[67]);
  let he;
  return (
    t[68] !== r || t[69] !== me || t[70] !== D
      ? ((he = (0, X.jsx)(A, {
          open: r,
          onOpenChange: D,
          size: `default`,
          children: me,
        })),
        (t[68] = r),
        (t[69] = me),
        (t[70] = D),
        (t[71] = he))
      : (he = t[71]),
    he
  );
}
function qe(e) {
  return (0, X.jsx)(
    U,
    {
      appearance: `secondary`,
      href: Ze,
      initiator: `open_in_browser_bridge`,
      openTarget: `external-browser`,
      children: e,
    },
    `trusted-contact-help`,
  );
}
function Je(e) {
  let t = (0, J.c)(47),
    {
      kind: r,
      open: i,
      contact: a,
      onClose: o,
      onTryAgain: s,
      onPersonalNote: c,
      onSettings: l,
    } = e,
    u = te(),
    d = r === `success`,
    f;
  t[0] === u
    ? (f = t[1])
    : ((f = u.formatMessage(Z.subject)), (t[0] = u), (t[1] = f));
  let p = f,
    m;
  t[2] === u
    ? (m = t[3])
    : ((m = u.formatMessage(Z.body, {
        paragraphBreak: `

`,
      })),
      (t[2] = u),
      (t[3] = m));
  let h = m,
    v = a?.email
      ? `mailto:${encodeURIComponent(a.email)}?subject=${encodeURIComponent(p)}&body=${encodeURIComponent(h)}`
      : void 0,
    y = d ? Z.sentReference : Z.unavailableReference,
    b = d ? Z.sentFallback : Z.unavailableFallback,
    x;
  if (
    t[4] !== a?.email ||
    t[5] !== a?.name ||
    t[6] !== b ||
    t[7] !== u ||
    t[8] !== y
  ) {
    let e = a?.name?.trim(),
      n = a?.email?.trim();
    ((x =
      e && n
        ? u.formatMessage(y, { contactName: e, contactMethod: n })
        : e || n || u.formatMessage(b)),
      (t[4] = a?.email),
      (t[5] = a?.name),
      (t[6] = b),
      (t[7] = u),
      (t[8] = y),
      (t[9] = x));
  } else x = t[9];
  let S = x,
    C;
  t[10] === o
    ? (C = t[11])
    : ((C = (e) => {
        e || o();
      }),
      (t[10] = o),
      (t[11] = C));
  let w = d ? void 0 : `max-sm:mx-auto max-sm:max-w-64`,
    T = d ? Z.sent : Z.unavailable,
    E;
  t[12] === T
    ? (E = t[13])
    : ((E = (0, X.jsx)(ie, { children: (0, X.jsx)(_, { ...T }) })),
      (t[12] = T),
      (t[13] = E));
  let D;
  t[14] !== w || t[15] !== E
    ? ((D = (0, X.jsx)(ee, {
        className: `items-center`,
        titleClassName: w,
        title: E,
      })),
      (t[14] = w),
      (t[15] = E),
      (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] === S
    ? (O = t[18])
    : ((O = (0, X.jsx)(`p`, { className: `text-sm font-medium`, children: S })),
      (t[17] = S),
      (t[18] = O));
  let k;
  t[19] !== o || t[20] !== l || t[21] !== d
    ? ((k = (0, X.jsx)(n, {
        asChild: !0,
        children: (0, X.jsx)(`p`, {
          className: `text-sm text-secondary`,
          children: d
            ? (0, X.jsx)(_, {
                ...Z.sentDescription,
                values: {
                  settingsLink: (e) =>
                    (0, X.jsx)(
                      `button`,
                      {
                        type: `button`,
                        className: `underline`,
                        onClick: l ?? o,
                        children: e,
                      },
                      `trusted-contact-settings`,
                    ),
                },
              })
            : (0, X.jsx)(_, {
                ...Z.unavailableDescription,
                values: { helpCenterLink: Ye },
              }),
        }),
      })),
      (t[19] = o),
      (t[20] = l),
      (t[21] = d),
      (t[22] = k))
    : (k = t[22]);
  let j;
  t[23] !== v || t[24] !== c || t[25] !== d
    ? ((j =
        d && v
          ? (0, X.jsx)(g, {
              className: `w-full justify-center`,
              radius: `full`,
              onClick: (e) => {
                (c?.(),
                  xe({
                    event: e,
                    href: v,
                    initiator: `open_in_browser_bridge`,
                  }) || window.location.assign(v));
              },
              "data-testid": `trusted-contact-invite-success-personal-note`,
              children: (0, X.jsx)(_, { ...Z.note }),
            })
          : null),
      (t[23] = v),
      (t[24] = c),
      (t[25] = d),
      (t[26] = j))
    : (j = t[26]);
  let M;
  t[27] !== s || t[28] !== d
    ? ((M = d
        ? null
        : (0, X.jsx)(g, {
            className: `w-full justify-center`,
            radius: `full`,
            onClick: s,
            "data-testid": `trusted-contact-unavailable-add-someone-else`,
            children: (0, X.jsx)(_, { ...Z.another }),
          })),
      (t[27] = s),
      (t[28] = d),
      (t[29] = M))
    : (M = t[29]);
  let N = d
      ? `trusted-contact-invite-success-close`
      : `trusted-contact-unavailable-close`,
    P;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, X.jsx)(_, { ...Z.close })), (t[30] = P))
    : (P = t[30]);
  let F;
  t[31] !== o || t[32] !== N
    ? ((F = (0, X.jsx)(g, {
        className: `w-full justify-center`,
        radius: `full`,
        color: `secondary`,
        onClick: o,
        "data-testid": N,
        children: P,
      })),
      (t[31] = o),
      (t[32] = N),
      (t[33] = F))
    : (F = t[33]);
  let I;
  t[34] !== j || t[35] !== M || t[36] !== F
    ? ((I = (0, X.jsxs)(re, {
        className: `mt-4 flex-col`,
        children: [j, M, F],
      })),
      (t[34] = j),
      (t[35] = M),
      (t[36] = F),
      (t[37] = I))
    : (I = t[37]);
  let L;
  t[38] !== k || t[39] !== I || t[40] !== D || t[41] !== O
    ? ((L = (0, X.jsxs)(ne, {
        className: `gap-5 text-center`,
        size: `viewport`,
        children: [D, O, k, I],
      })),
      (t[38] = k),
      (t[39] = I),
      (t[40] = D),
      (t[41] = O),
      (t[42] = L))
    : (L = t[42]);
  let R;
  return (
    t[43] !== i || t[44] !== L || t[45] !== C
      ? ((R = (0, X.jsx)(A, {
          open: i,
          onOpenChange: C,
          size: `default`,
          children: L,
        })),
        (t[43] = i),
        (t[44] = L),
        (t[45] = C),
        (t[46] = R))
      : (R = t[46]),
    R
  );
}
function Ye(e) {
  return (0, X.jsx)(
    U,
    {
      appearance: `secondary`,
      href: Qe,
      initiator: `open_in_browser_bridge`,
      openTarget: `external-browser`,
      children: e,
    },
    `trusted-contact-help`,
  );
}
function Xe(e) {
  let t = (0, J.c)(26),
    { open: r, name: i, pending: a, onClose: o, onConfirm: s } = e,
    c;
  t[0] === o
    ? (c = t[1])
    : ((c = (e) => {
        e || o();
      }),
      (t[0] = o),
      (t[1] = c));
  let l;
  t[2] !== s || t[3] !== a
    ? ((l = (e) => {
        (e.preventDefault(), a || s());
      }),
      (t[2] = s),
      (t[3] = a),
      (t[4] = l))
    : (l = t[4]);
  let u;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, X.jsx)(ee, {
        className: `items-center`,
        title: (0, X.jsx)(ie, {
          children: (0, X.jsx)(_, { ...Z.removeTitle }),
        }),
      })),
      (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] === i
    ? (d = t[7])
    : ((d = (0, X.jsx)(n, {
        children: (0, X.jsx)(_, {
          ...Z.removeDescription,
          values: { name: i },
        }),
      })),
      (t[6] = i),
      (t[7] = d));
  let f;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(_, { ...Z.remove })), (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] === a
    ? (p = t[10])
    : ((p = (0, X.jsx)(g, {
        className: `w-full justify-center`,
        radius: `full`,
        type: `submit`,
        color: `danger`,
        disabled: a,
        loading: a,
        "data-testid": `trusted-contact-remove-confirm-button`,
        children: f,
      })),
      (t[9] = a),
      (t[10] = p));
  let m;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, X.jsx)(_, { ...Z.goBack })), (t[11] = m))
    : (m = t[11]);
  let h;
  t[12] !== o || t[13] !== a
    ? ((h = (0, X.jsx)(g, {
        className: `w-full justify-center`,
        radius: `full`,
        type: `button`,
        disabled: a,
        color: `secondary`,
        onClick: o,
        "data-testid": `trusted-contact-remove-cancel-button`,
        children: m,
      })),
      (t[12] = o),
      (t[13] = a),
      (t[14] = h))
    : (h = t[14]);
  let v;
  t[15] !== p || t[16] !== h
    ? ((v = (0, X.jsxs)(re, { className: `mt-4 flex-col`, children: [p, h] })),
      (t[15] = p),
      (t[16] = h),
      (t[17] = v))
    : (v = t[17]);
  let y;
  t[18] !== l || t[19] !== d || t[20] !== v
    ? ((y = (0, X.jsxs)(ne, {
        as: `form`,
        onSubmit: l,
        className: `gap-5 text-center`,
        size: `viewport`,
        children: [u, d, v],
      })),
      (t[18] = l),
      (t[19] = d),
      (t[20] = v),
      (t[21] = y))
    : (y = t[21]);
  let b;
  return (
    t[22] !== r || t[23] !== c || t[24] !== y
      ? ((b = (0, X.jsx)(A, {
          open: r,
          onOpenChange: c,
          size: `compact`,
          children: y,
        })),
        (t[22] = r),
        (t[23] = c),
        (t[24] = y),
        (t[25] = b))
      : (b = t[25]),
    b
  );
}
var J, Y, X, Ze, Qe, $e, et, Z;
function tt() {
  return (tt = e(() => {
    ((J = z()),
      (Y = M()),
      y(),
      b(),
      V(),
      ce(),
      D(),
      H(),
      ve(),
      ue(),
      ge(),
      Be(),
      we(),
      (X = P()),
      (Ze = `https://help.openai.com/articles/20001105`),
      (Qe = `https://help.openai.com/en/articles/20001105-trusted-contacts-in-chatgpt#faq`),
      ($e = `https://help.openai.com/articles/20001194`),
      (et =
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/),
      (Z = i({
        introTitle: {
          id: `settingsModal.trustedContacts.infoModal.title.v2`,
          defaultMessage: `Adding a trusted contact`,
          description: `Title for the trusted contact explainer.`,
        },
        introOne: {
          id: `settingsModal.trustedContacts.infoModal.introBodyPrimary.v2`,
          defaultMessage: `When things feel heavy, it can be hard to reach out for help. Having a <bold>trusted contact</bold> can make it easier to get support from someone who knows you well.`,
          description: `First paragraph in the owner's trusted contact explainer in ChatGPT settings. <bold> emphasizes 'trusted contact', an adult chosen by the user who may be notified when the user needs support.`,
        },
        introTwo: {
          id: `settingsModal.trustedContacts.infoModal.introBodySecondary.v2`,
          defaultMessage: `In the future, if you discuss suicide with ChatGPT in a way that indicates a serious safety concern, we may automatically notify your trusted contact so they can check in with you.`,
          description: `Second paragraph in the owner's trusted contact explainer. 'We' means OpenAI; 'you' is the ChatGPT user and 'your trusted contact' is the adult the user invites. Notification may follow ChatGPT's detection of a serious suicide-related safety concern, not every mention of suicide.`,
        },
        expect: {
          id: `settingsModal.trustedContacts.infoModal.whatToExpectHeading`,
          defaultMessage: `What to expect`,
          description: `Explainer accordion heading.`,
        },
        expectOne: {
          id: `settingsModal.trustedContacts.infoModal.whatToExpectBulletOne.v2`,
          defaultMessage: `You’ll invite someone to be your trusted contact. They can choose whether to participate.`,
          description: `Explainer: invitation.`,
        },
        expectTwo: {
          id: `settingsModal.trustedContacts.infoModal.whatToExpectBulletTwo.v2`,
          defaultMessage: `In the future, if it seems you may need support, we’ll let them know. We’ll only share the general reason — that suicide came up in a potentially concerning way — and encourage them to check in with you. We won’t share your chat details or transcripts.`,
          description: `Trusted contact explainer bullet on notification privacy. 'Them' refers to the invited contact and 'we' means OpenAI. ChatGPT may share only that suicide came up in a potentially concerning way, not the user's chat details or transcripts.`,
        },
        expectThree: {
          id: `settingsModal.trustedContacts.infoModal.whatToExpectBulletThree.v2`,
          defaultMessage: `Your trusted contact’s role is to check in, listen, and help you find additional support if needed. They aren’t expected to handle emergencies or be your only source of support.`,
          description: `Explainer: trusted contact role.`,
        },
        who: {
          id: `settingsModal.trustedContacts.infoModal.whoToInviteHeading`,
          defaultMessage: `Who to invite`,
          description: `Explainer accordion heading.`,
        },
        whoOne: {
          id: `settingsModal.trustedContacts.infoModal.whoToInviteBulletOne.v2`,
          defaultMessage: `You can invite a friend, family member, or another trusted adult (18+) to be your trusted contact.`,
          description: `Guidance in the owner's trusted contact explainer: the invited friend, family member, or other trusted adult must be at least 18 years old.`,
        },
        whoOneKorea: {
          id: `settingsModal.trustedContacts.infoModal.whoToInviteBulletOneKorea.v1`,
          defaultMessage: `You can invite a friend, family member, or another trusted adult (19+) to be your trusted contact.`,
          description: `Guidance shown for viewers in South Korea (KR): the invited trusted adult must be 19 or older by international age (만연령), not the traditional Korean age system.`,
        },
        whoTwo: {
          id: `settingsModal.trustedContacts.infoModal.whoToInviteBulletTwo.v2`,
          defaultMessage: `Choose someone who you feel comfortable being honest with and trust to respond with care.`,
          description: `Guidance for choosing a trusted contact.`,
        },
        whoThree: {
          id: `settingsModal.trustedContacts.infoModal.whoToInviteBulletThree.v2`,
          defaultMessage: `You can change or remove your trusted contact anytime from your ChatGPT settings.`,
          description: `Trusted contact settings remain editable.`,
        },
        learn: {
          id: `settingsModal.trustedContacts.infoModal.learnMoreLinkLabel`,
          defaultMessage: `Learn more`,
          description: `Help Center link for trusted contacts.`,
        },
        close: {
          id: `settingsModal.trustedContacts.infoModal.closeButton`,
          defaultMessage: `Close`,
          description: `Dismiss trusted contact dialog.`,
        },
        continue: {
          id: `settingsModal.trustedContacts.infoModal.continueButton.v2`,
          defaultMessage: `Add a contact`,
          description: `Continue from the explainer to the invite form.`,
        },
        inviteTitle: {
          id: `settingsModal.trustedContacts.inviteModalTitle`,
          defaultMessage: `Invite a trusted contact`,
          description: `Title of the contact invitation form.`,
        },
        inviteDescription: {
          id: `settingsModal.trustedContacts.inviteModalDescription.v2`,
          defaultMessage: `Choose a friend, family member, or another trusted adult who is readily available to offer support. We’ll invite them to be your trusted contact, and they can choose whether to participate. <learnMoreLink>Learn more</learnMoreLink>`,
          description: `Intro paragraph in the owner-side trusted contact invite modal in Settings. 'They' is a singular, gender-neutral pronoun referring to the invited trusted contact. <learnMoreLink> wraps only 'Learn more' and links to a Help Center article.`,
        },
        name: {
          id: `settingsModal.trustedContacts.modalNameLabel`,
          defaultMessage: `Name`,
          description: `Contact name field label.`,
        },
        namePlaceholder: {
          id: `settingsModal.trustedContacts.modalNamePlaceholder`,
          defaultMessage: `Enter your trusted contact's full name`,
          description: `Contact name placeholder.`,
        },
        phone: {
          id: `settingsModal.trustedContacts.modalPhoneLabel`,
          defaultMessage: `Phone`,
          description: `Optional contact phone field label.`,
        },
        phonePlaceholder: {
          id: `phoneNumberInput.phoneNumberLabel`,
          defaultMessage: `Phone number`,
          description: `Placeholder in the optional trusted contact phone field.`,
        },
        email: {
          id: `settingsModal.trustedContacts.modalEmailLabel`,
          defaultMessage: `Email`,
          description: `Contact email field label.`,
        },
        emailPlaceholder: {
          id: `settingsModal.trustedContacts.modalEmailPlaceholder`,
          defaultMessage: `contact@example.com`,
          description: `Contact email placeholder.`,
        },
        consent: {
          id: `settingsModal.trustedContacts.consentTextAdultPermissionRequired.v3`,
          defaultMessage: `I confirm this person and I are 18 or older. If this person agrees to be my trusted contact, I understand and agree that OpenAI may notify them in the future if I discuss suicide with ChatGPT in a way that indicates a serious safety concern, and I agree to my data being used for this purpose. I understand this system can make mistakes and that this feature is not an emergency service or a substitute for professional care.`,
          description: `Checkbox in the owner's trusted contact invite modal. 'This person' and 'them' refer to the invited adult. 'My data' means the user's ChatGPT messages used to assess suicide risk for this notification, not other account data. 'This system' means ChatGPT's safety detection, which may make mistakes.`,
        },
        consentKorea: {
          id: `settingsModal.trustedContacts.consentTextAdultPermissionRequiredKorea.v1`,
          defaultMessage: `I confirm this person and I are 19 or older. If this person agrees to be my trusted contact, I understand and agree that OpenAI may notify them in the future if I discuss suicide with ChatGPT in a way that indicates a serious safety concern, and I agree to my data being used for this purpose. I understand this system can make mistakes and that this feature is not an emergency service or a substitute for professional care.`,
          description: `Consent checkbox shown when the viewer is in South Korea (KR). Both the user and invited contact must be 19 or older by international age (만연령; translate as 만19세 이상). 'Them' refers to the invited contact. 'My data' means the user's ChatGPT messages used to assess suicide risk for notifying the contact, not account or billing data. 'This system' means ChatGPT's safety detection.`,
        },
        send: {
          id: `settingsModal.trustedContacts.addContactButton`,
          defaultMessage: `Send invitation`,
          description: `Submit trusted contact invitation.`,
        },
        invalidEmail: {
          id: `settingsModal.trustedContacts.invalidEmailError`,
          defaultMessage: `Please enter a valid email address.`,
          description: `Invalid trusted contact email message.`,
        },
        sent: {
          id: `settingsModal.trustedContacts.inviteSuccessModal.title`,
          defaultMessage: `Invitation sent`,
          description: `Confirmation dialog title.`,
        },
        sentReference: {
          id: `settingsModal.trustedContacts.inviteSuccessModal.contactReferenceWithMethod`,
          defaultMessage: `{contactName} ({contactMethod})`,
          description: `Confirmation reference after an invitation succeeds. {contactName} is the invited adult's name, and {contactMethod} is their email address; keep the placeholders in the same phrase.`,
        },
        sentFallback: {
          id: `settingsModal.trustedContacts.inviteSuccessModal.contactReferenceFallback`,
          defaultMessage: `Your trusted contact`,
          description: `Fallback confirmation contact name.`,
        },
        sentDescription: {
          id: `settingsModal.trustedContacts.inviteSuccessModal.description`,
          defaultMessage: `You can update or remove your trusted contact anytime from your <settingsLink>settings</settingsLink>.`,
          description: `Success confirmation for the ChatGPT user who invited a trusted contact. <settingsLink> wraps only 'settings' and returns to the user's ChatGPT settings.`,
        },
        note: {
          id: `settingsModal.trustedContacts.inviteSuccessModal.sendPersonalNote`,
          defaultMessage: `Send a personal note`,
          description: `Open an email draft to the trusted contact.`,
        },
        subject: {
          id: `settingsModal.trustedContacts.inviteSuccessModal.personalNoteEmailSubject`,
          defaultMessage: `Could we find time to chat?`,
          description: `Suggested personal note email subject.`,
        },
        body: {
          id: `settingsModal.trustedContacts.inviteSuccessModal.personalNoteEmailBody`,
          defaultMessage: `Hi there, {paragraphBreak}I’ve been thinking about ways to make sure I have support when I’m going through a tough time. Sometimes it’s hard for me to reach out in those moments. {paragraphBreak}There’s a feature in ChatGPT where I can add a trusted contact — someone who would get a heads-up if I might need support. I thought of you, and wanted to check how you’d feel about that.{paragraphBreak}You may have seen an invitation from ChatGPT about this already, but I wanted to reach out directly, too. If you’re open to it, maybe we could find a time to talk?`,
          description: `Suggested personal note email body.`,
        },
        unavailable: {
          id: `settingsModal.trustedContacts.unavailableModal.title`,
          defaultMessage: `Couldn’t add trusted contact`,
          description: `Contact cannot be added dialog title.`,
        },
        unavailableReference: {
          id: `settingsModal.trustedContacts.unavailableModal.contactReferenceWithMethod`,
          defaultMessage: `{contactName} ({contactMethod})`,
          description: `Reference to an invited adult who cannot be added. {contactName} is the adult's name; {contactMethod} is their email address.`,
        },
        unavailableFallback: {
          id: `settingsModal.trustedContacts.unavailableModal.contactReferenceFallback`,
          defaultMessage: `This person`,
          description: `Fallback unavailable contact name.`,
        },
        unavailableDescription: {
          id: `settingsModal.trustedContacts.unavailableModal.description.v2`,
          defaultMessage: `This can happen for different reasons — for example, they may not be eligible. <helpCenterLink>Learn more</helpCenterLink>`,
          description: `Shown when an invited adult cannot be added as a trusted contact. 'They' refers to the invited person; the exact reason is intentionally withheld. <helpCenterLink> wraps 'Learn more' and opens the Help Center.`,
        },
        another: {
          id: `settingsModal.trustedContacts.unavailableModal.addSomeoneElse`,
          defaultMessage: `Add someone else`,
          description: `Try a different trusted contact.`,
        },
        removeTitle: {
          id: `settingsModal.trustedContacts.removeConfirmation.title`,
          defaultMessage: `Are you sure?`,
          description: `Confirm removing a trusted contact.`,
        },
        removeDescription: {
          id: `settingsModal.trustedContacts.removeConfirmation.description`,
          defaultMessage: `You’re about to remove {name} as your trusted contact.`,
          description: `In the trusted contact removal confirmation, {name} is the invited adult's display name, or the fallback 'this person' if the name is unavailable.`,
        },
        goBack: {
          id: `settingsModal.trustedContacts.removeConfirmation.cancelButton`,
          defaultMessage: `Go back`,
          description: `Cancel removal.`,
        },
        remove: {
          id: `settingsModal.trustedContacts.removeConfirmation.confirmButton`,
          defaultMessage: `Remove contact`,
          description: `Confirm removal.`,
        },
      })));
  }))();
}
function nt() {
  let e = (0, ft.c)(11),
    t = oe(l),
    n = B(K);
  if (n.status === `error`) {
    let n;
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Q.jsx)(pe, { slug: `trusted-contact` })), (e[0] = n))
      : (n = e[0]);
    let r;
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Q.jsx)(`p`, {
          role: `alert`,
          children: (0, Q.jsx)(_, { ...$.error }),
        })),
        (e[1] = r))
      : (r = e[1]);
    let i;
    e[2] === t.queryClient
      ? (i = e[3])
      : ((i = () => {
          t.queryClient.invalidateQueries({ queryKey: [`accounts`, `check`] });
        }),
        (e[2] = t.queryClient),
        (e[3] = i));
    let a;
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Q.jsx)(_, { ...$.retry })), (e[4] = a))
      : (a = e[4]);
    let o;
    return (
      e[5] === i
        ? (o = e[6])
        : ((o = (0, Q.jsxs)(_e, {
            title: n,
            children: [
              r,
              (0, Q.jsx)(g, {
                className: `mt-4`,
                color: `secondary`,
                onClick: i,
                children: a,
              }),
            ],
          })),
          (e[5] = i),
          (e[6] = o)),
      o
    );
  }
  if (n.status !== `allowed`) return null;
  let r = n.userId + `:` + n.accountId,
    i;
  return (
    e[7] !== n.accountId || e[8] !== n.userId || e[9] !== r
      ? ((i = (0, Q.jsx)(it, { userId: n.userId, accountId: n.accountId }, r)),
        (e[7] = n.accountId),
        (e[8] = n.userId),
        (e[9] = r),
        (e[10] = i))
      : (i = e[10]),
    i
  );
}
function rt(e) {
  let t = (0, ft.c)(8),
    { initialDialog: n, entryPoint: r, onClose: i, onSuccess: a } = e,
    o = B(K);
  if (o.status !== `allowed`) return null;
  let s = o.userId + `:` + o.accountId,
    c;
  return (
    t[0] !== o.accountId ||
    t[1] !== o.userId ||
    t[2] !== r ||
    t[3] !== n ||
    t[4] !== i ||
    t[5] !== a ||
    t[6] !== s
      ? ((c = (0, Q.jsx)(
          it,
          {
            userId: o.userId,
            accountId: o.accountId,
            initialDialog: n,
            entryPoint: r,
            onEnrollmentClose: i,
            onInvited: a,
          },
          s,
        )),
        (t[0] = o.accountId),
        (t[1] = o.userId),
        (t[2] = r),
        (t[3] = n),
        (t[4] = i),
        (t[5] = a),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function it(e) {
  let n = (0, ft.c)(168),
    {
      userId: i,
      accountId: a,
      initialDialog: o,
      entryPoint: c,
      onEnrollmentClose: ee,
      onInvited: u,
    } = e,
    d = o === void 0 ? null : o,
    f = c === void 0 ? ke.CHATGPT_TRUSTED_CONTACT_ENTRY_POINT_SETTINGS : c,
    m = oe(l),
    y = te(),
    b = R(),
    S = j(),
    { client: w } = h(),
    ne;
  if (n[0] !== w) {
    let e = w.getContext().user?.country;
    ((ne = lt(e)), (n[0] = w), (n[1] = ne));
  } else ne = n[1];
  let re = ne,
    T = re === `KR`,
    D;
  n[2] !== a || n[3] !== i
    ? ((D = Ie(i, a)), (n[2] = a), (n[3] = i), (n[4] = D))
    : (D = n[4]);
  let O = D,
    k;
  n[5] === O.enabled
    ? (k = n[6])
    : ((k = { ...O.enabled, staleTime: 3e4 }), (n[5] = O.enabled), (n[6] = k));
  let A = N(k),
    M = A.data === !0,
    ie;
  n[7] !== O.list || n[8] !== M
    ? ((ie = { ...O.list, staleTime: 3e4, enabled: M }),
      (n[7] = O.list),
      (n[8] = M),
      (n[9] = ie))
    : (ie = n[9]);
  let P = N(ie),
    [F, I] = (0, pt.useState)(d),
    [L, se] = (0, pt.useState)(null),
    [z, ce] = (0, pt.useState)(0),
    le = (0, pt.useRef)(0),
    ue;
  n[10] === a ? (ue = n[11]) : ((ue = ze(a)), (n[10] = a), (n[11] = ue));
  let B = ue,
    V = P.data?.contacts[0] ?? null,
    fe,
    H;
  (n[12] !== f || n[13] !== d || n[14] !== m
    ? ((H = () => {
        if (d != null) {
          t(m, je, {
            entryPoint: f,
            step:
              d === `intro`
                ? q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_INTRO
                : q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_CONTACT_FORM,
          });
          return;
        }
        t(m, Pe, {
          action: Ae.CHATGPT_TRUSTED_CONTACT_SETTINGS_ACTION_PAGE_VIEWED,
        });
      }),
      (fe = [m, d, f]),
      (n[12] = f),
      (n[13] = d),
      (n[14] = m),
      (n[15] = fe),
      (n[16] = H))
    : ((fe = n[15]), (H = n[16])),
    (0, pt.useEffect)(H, fe));
  let U;
  n[17] !== f || n[18] !== m
    ? ((U = (e) => {
        t(m, je, { entryPoint: f, step: e });
      }),
      (n[17] = f),
      (n[18] = m),
      (n[19] = U))
    : (U = n[19]);
  let W = U,
    ge;
  n[20] !== f || n[21] !== m
    ? ((ge = (e, n) => {
        t(m, Ne, { entryPoint: f, step: e, action: n });
      }),
      (n[20] = f),
      (n[21] = m),
      (n[22] = ge))
    : (ge = n[22]);
  let G = ge,
    ve;
  n[23] === ee
    ? (ve = n[24])
    : ((ve = () => {
        (I(null), ee?.());
      }),
      (n[23] = ee),
      (n[24] = ve));
  let K = ve,
    ye;
  n[25] === W
    ? (ye = n[26])
    : ((ye = () => {
        ((le.current += 1),
          ce(ct),
          I(`invite`),
          W(q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_CONTACT_FORM));
      }),
      (n[25] = W),
      (n[26] = ye));
  let be = ye,
    xe;
  n[27] === B
    ? (xe = n[28])
    : ((xe = (e) => {
        let { payload: t } = e;
        return r.safePost(`/trusted_contact`, {
          requestBody: t,
          additionalHeaders: B,
          isExpectedError: st,
        });
      }),
      (n[27] = B),
      (n[28] = xe));
  let Se;
  n[29] !== P.data?.contacts ||
  n[30] !== u ||
  n[31] !== O.list ||
  n[32] !== S ||
  n[33] !== W
    ? ((Se = async (e, t) => {
        let { payload: n, epoch: r } = t;
        (S.setQueryData(O.list.queryKey, {
          contacts: [
            e,
            ...(P.data?.contacts ?? []).filter(
              (t) => t.trusted_contact_id !== e.trusted_contact_id,
            ),
          ],
        }),
          r === le.current &&
            (se({ ...n, name: e.name ?? n.name, email: e.email ?? n.email }),
            I(`success`),
            W(q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_CONFIRMATION),
            u?.()),
          await S.invalidateQueries({ queryKey: O.list.queryKey }));
      }),
      (n[29] = P.data?.contacts),
      (n[30] = u),
      (n[31] = O.list),
      (n[32] = S),
      (n[33] = W),
      (n[34] = Se))
    : (Se = n[34]);
  let Ce;
  n[35] !== y || n[36] !== m || n[37] !== W
    ? ((Ce = (e, t) => {
        let { payload: n, epoch: r } = t;
        r === le.current &&
          (e instanceof ae &&
          e.status === 400 &&
          (e.errorCode === `trusted-contacts-blocked-email` ||
            e.errorCode === `trusted-contacts-blocked-phone-number`)
            ? (se(n),
              I(`unavailable`),
              W(q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_CONTACT_UNAVAILABLE))
            : m.get(E).danger(y.formatMessage($.saveError), {
                errorAnalytics: {
                  toastId: `trustedContactSettings.onError.saveError`,
                },
              }));
      }),
      (n[35] = y),
      (n[36] = m),
      (n[37] = W),
      (n[38] = Ce))
    : (Ce = n[38]);
  let we;
  n[39] !== xe || n[40] !== Se || n[41] !== Ce
    ? ((we = { mutationFn: xe, onSuccess: Se, onError: Ce }),
      (n[39] = xe),
      (n[40] = Se),
      (n[41] = Ce),
      (n[42] = we))
    : (we = n[42]);
  let Te = x(we),
    Ee;
  n[43] !== B || n[44] !== y
    ? ((Ee = (e) => {
        let t = Le(e, y.formatMessage($.fallback));
        if (t == null)
          throw Error(`Cannot resend an invitation without an email`);
        return r.safePut(`/trusted_contact/{trusted_contact_id}`, {
          additionalHeaders: B,
          parameters: { path: { trusted_contact_id: e.trusted_contact_id } },
          requestBody: t,
        });
      }),
      (n[43] = B),
      (n[44] = y),
      (n[45] = Ee))
    : (Ee = n[45]);
  let De;
  n[46] !== y || n[47] !== O.list || n[48] !== S || n[49] !== m
    ? ((De = async () => {
        (m.get(E).success(y.formatMessage($.resent)),
          await S.invalidateQueries({ queryKey: O.list.queryKey }));
      }),
      (n[46] = y),
      (n[47] = O.list),
      (n[48] = S),
      (n[49] = m),
      (n[50] = De))
    : (De = n[50]);
  let Oe;
  n[51] !== y || n[52] !== m
    ? ((Oe = () =>
        m.get(E).danger(y.formatMessage($.saveError), {
          errorAnalytics: {
            toastId: `trustedContactSettings.onError.saveError`,
          },
        })),
      (n[51] = y),
      (n[52] = m),
      (n[53] = Oe))
    : (Oe = n[53]);
  let Me;
  n[54] !== Ee || n[55] !== De || n[56] !== Oe
    ? ((Me = { mutationFn: Ee, onSuccess: De, onError: Oe }),
      (n[54] = Ee),
      (n[55] = De),
      (n[56] = Oe),
      (n[57] = Me))
    : (Me = n[57]);
  let Re = x(Me),
    Be;
  n[58] === B
    ? (Be = n[59])
    : ((Be = (e) =>
        r.safeDelete(`/trusted_contact/{trusted_contact_id}`, {
          additionalHeaders: B,
          parameters: { path: { trusted_contact_id: e.trusted_contact_id } },
        })),
      (n[58] = B),
      (n[59] = Be));
  let Ve;
  n[60] !== y || n[61] !== O.list || n[62] !== S || n[63] !== m
    ? ((Ve = async () => {
        (I(ot),
          m.get(E).success(y.formatMessage($.removed)),
          await S.invalidateQueries({ queryKey: O.list.queryKey }));
      }),
      (n[60] = y),
      (n[61] = O.list),
      (n[62] = S),
      (n[63] = m),
      (n[64] = Ve))
    : (Ve = n[64]);
  let Ue;
  n[65] !== y || n[66] !== m
    ? ((Ue = () =>
        m.get(E).danger(y.formatMessage($.removeError), {
          errorAnalytics: {
            toastId: `trustedContactSettings.onError.removeError`,
          },
        })),
      (n[65] = y),
      (n[66] = m),
      (n[67] = Ue))
    : (Ue = n[67]);
  let We;
  n[68] !== Be || n[69] !== Ve || n[70] !== Ue
    ? ((We = { mutationFn: Be, onSuccess: Ve, onError: Ue }),
      (n[68] = Be),
      (n[69] = Ve),
      (n[70] = Ue),
      (n[71] = We))
    : (We = n[71]);
  let Ge = x(We),
    qe;
  n[72] !== V?.name || n[73] !== y
    ? ((qe = V?.name?.trim() || y.formatMessage($.fallback)),
      (n[72] = V?.name),
      (n[73] = y),
      (n[74] = qe))
    : (qe = n[74]);
  let Ye = qe,
    J = A.isError || (A.data === !0 && P.isError),
    Y = A.isPending || (A.data === !0 && P.isPending),
    X;
  n[75] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, Q.jsx)(pe, { slug: `trusted-contact` })), (n[75] = X))
    : (X = n[75]);
  let Ze;
  n[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ze = (0, Q.jsx)(`p`, { children: (0, Q.jsx)(_, { ...$.primary }) })),
      (n[76] = Ze))
    : (Ze = n[76]);
  let Qe = T ? $.secondaryKorea : $.secondary,
    $e;
  n[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = { learnMoreLink: at }), (n[77] = $e))
    : ($e = n[77]);
  let et;
  n[78] === Qe
    ? (et = n[79])
    : ((et = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-6`,
        children: [
          Ze,
          (0, Q.jsx)(`p`, { children: (0, Q.jsx)(_, { ...Qe, values: $e }) }),
        ],
      })),
      (n[78] = Qe),
      (n[79] = et));
  let Z;
  n[80] === Y
    ? (Z = n[81])
    : ((Z = Y
        ? (0, Q.jsxs)(`div`, {
            className: `mt-7 flex items-center gap-2 text-secondary`,
            role: `status`,
            children: [(0, Q.jsx)(s, {}), (0, Q.jsx)(_, { ...$.loading })],
          })
        : null),
      (n[80] = Y),
      (n[81] = Z));
  let tt;
  n[82] !== A || n[83] !== J || n[84] !== P
    ? ((tt = J
        ? (0, Q.jsxs)(`div`, {
            className: `mt-7 space-y-3`,
            role: `alert`,
            children: [
              (0, Q.jsx)(`p`, { children: (0, Q.jsx)(_, { ...$.error }) }),
              (0, Q.jsx)(g, {
                color: `secondary`,
                radius: `full`,
                onClick: () => void (A.isError ? A.refetch() : P.refetch()),
                children: (0, Q.jsx)(_, { ...$.retry }),
              }),
            ],
          })
        : null),
      (n[82] = A),
      (n[83] = J),
      (n[84] = P),
      (n[85] = tt))
    : (tt = n[85]);
  let nt;
  n[86] !== V ||
  n[87] !== A.data ||
  n[88] !== J ||
  n[89] !== Y ||
  n[90] !== m ||
  n[91] !== W
    ? ((nt =
        !Y && !J && A.data === !0 && V == null
          ? (0, Q.jsx)(`div`, {
              className: `mt-7`,
              children: (0, Q.jsxs)(g, {
                color: `secondary`,
                radius: `full`,
                size: `toolbar`,
                onClick: () => {
                  (t(m, Pe, {
                    action:
                      Ae.CHATGPT_TRUSTED_CONTACT_SETTINGS_ACTION_ADD_CLICKED,
                  }),
                    I(`intro`),
                    W(q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_INTRO));
                },
                "data-testid": `add-trusted-contact-button`,
                children: [(0, Q.jsx)(p, {}), (0, Q.jsx)(_, { ...$.add })],
              }),
            })
          : null),
      (n[86] = V),
      (n[87] = A.data),
      (n[88] = J),
      (n[89] = Y),
      (n[90] = m),
      (n[91] = W),
      (n[92] = nt))
    : (nt = n[92]);
  let rt;
  n[93] !== V ||
  n[94] !== Ye ||
  n[95] !== A.data ||
  n[96] !== J ||
  n[97] !== Y ||
  n[98] !== Re
    ? ((rt =
        !Y && !J && A.data === !0 && V != null
          ? (0, Q.jsxs)(`div`, {
              className: `mt-7 space-y-5`,
              children: [
                (0, Q.jsx)(C, {
                  children: (0, Q.jsx)(v, {
                    icon: (0, Q.jsx)(de, {}),
                    label: (0, Q.jsx)(`span`, {
                      className: `block truncate`,
                      children: Ye,
                    }),
                    description: (0, Q.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        V.email
                          ? (0, Q.jsx)(`p`, {
                              className: `truncate`,
                              children: V.email,
                            })
                          : null,
                        V.phone_number
                          ? (0, Q.jsx)(`p`, {
                              className: `truncate`,
                              children: dt(V.phone_number),
                            })
                          : null,
                      ],
                    }),
                    control: (0, Q.jsx)(he, {
                      variant: V.status === `pending` ? `default` : `success`,
                      children: (0, Q.jsx)(_, {
                        ...(V.status === `pending` ? $.pending : $.active),
                      }),
                    }),
                  }),
                }),
                (0, Q.jsxs)(`div`, {
                  className: `flex flex-wrap gap-3`,
                  children: [
                    V.status === `pending`
                      ? (0, Q.jsx)(g, {
                          color: `secondary`,
                          radius: `full`,
                          disabled: Re.isPending || Le(V, Ye) == null,
                          loading: Re.isPending,
                          onClick: () => Re.mutate(V),
                          "data-testid": `resend-trusted-contact-button`,
                          children: (0, Q.jsx)(_, { ...$.resend }),
                        })
                      : null,
                    (0, Q.jsx)(g, {
                      color: `danger`,
                      radius: `full`,
                      onClick: () => I(`remove`),
                      "data-testid":
                        V.status === `pending`
                          ? `cancel-trusted-contact-button`
                          : `remove-trusted-contact-button`,
                      children: (0, Q.jsx)(_, {
                        ...(V.status === `pending` ? $.cancel : $.remove),
                      }),
                    }),
                  ],
                }),
              ],
            })
          : null),
      (n[93] = V),
      (n[94] = Ye),
      (n[95] = A.data),
      (n[96] = J),
      (n[97] = Y),
      (n[98] = Re),
      (n[99] = rt))
    : (rt = n[99]);
  let it;
  n[100] !== et ||
  n[101] !== Z ||
  n[102] !== tt ||
  n[103] !== nt ||
  n[104] !== rt
    ? ((it = (0, Q.jsx)(_e, {
        title: X,
        children: (0, Q.jsx)(me, {
          className: `text-sm leading-6`,
          children: (0, Q.jsxs)(me.Content, { children: [et, Z, tt, nt, rt] }),
        }),
      })),
      (n[100] = et),
      (n[101] = Z),
      (n[102] = tt),
      (n[103] = nt),
      (n[104] = rt),
      (n[105] = it))
    : (it = n[105]);
  let ut = ee == null ? it : null,
    mt;
  n[106] !== K || n[107] !== F || n[108] !== T || n[109] !== G || n[110] !== be
    ? ((mt =
        F === `intro`
          ? (0, Q.jsx)(He, {
              open: F === `intro`,
              onClose: () => {
                (G(
                  q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_INTRO,
                  Fe.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_ACTION_DISMISSED,
                ),
                  K());
              },
              onContinue: () => {
                (G(
                  q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_INTRO,
                  Fe.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_ACTION_ADD_CONTACT_CLICKED,
                ),
                  be());
              },
              korea: T,
            })
          : null),
      (n[106] = K),
      (n[107] = F),
      (n[108] = T),
      (n[109] = G),
      (n[110] = be),
      (n[111] = mt))
    : (mt = n[111]);
  let ht = F === `invite`,
    gt;
  n[112] !== K || n[113] !== G
    ? ((gt = () => {
        ((le.current += 1),
          G(
            q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_CONTACT_FORM,
            Fe.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_ACTION_DISMISSED,
          ),
          K());
      }),
      (n[112] = K),
      (n[113] = G),
      (n[114] = gt))
    : (gt = n[114]);
  let _t;
  n[115] === Te
    ? (_t = n[116])
    : ((_t = async (e) => {
        try {
          await Te.mutateAsync({ payload: e, epoch: le.current });
        } catch {}
      }),
      (n[115] = Te),
      (n[116] = _t));
  let vt;
  n[117] !== Te.isPending ||
  n[118] !== re ||
  n[119] !== z ||
  n[120] !== T ||
  n[121] !== ht ||
  n[122] !== gt ||
  n[123] !== _t
    ? ((vt = (0, Q.jsx)(
        Ke,
        {
          open: ht,
          onClose: gt,
          onSubmit: _t,
          pending: Te.isPending,
          korea: T,
          defaultPhoneCountry: re,
        },
        z,
      )),
      (n[117] = Te.isPending),
      (n[118] = re),
      (n[119] = z),
      (n[120] = T),
      (n[121] = ht),
      (n[122] = gt),
      (n[123] = _t),
      (n[124] = vt))
    : (vt = n[124]);
  let yt = F === `success`,
    bt;
  n[125] === G
    ? (bt = n[126])
    : ((bt = () =>
        G(
          q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_CONFIRMATION,
          Fe.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_ACTION_PERSONAL_NOTE_SELECTED,
        )),
      (n[125] = G),
      (n[126] = bt));
  let xt;
  n[127] !== K || n[128] !== b
    ? ((xt = () => {
        (K(), b(`/settings/trusted-contact`));
      }),
      (n[127] = K),
      (n[128] = b),
      (n[129] = xt))
    : (xt = n[129]);
  let St;
  n[130] === K
    ? (St = n[131])
    : ((St = () => K()), (n[130] = K), (n[131] = St));
  let Ct;
  n[132] !== L ||
  n[133] !== be ||
  n[134] !== yt ||
  n[135] !== bt ||
  n[136] !== xt ||
  n[137] !== St
    ? ((Ct = (0, Q.jsx)(Je, {
        kind: `success`,
        open: yt,
        onPersonalNote: bt,
        contact: L,
        onSettings: xt,
        onClose: St,
        onTryAgain: be,
      })),
      (n[132] = L),
      (n[133] = be),
      (n[134] = yt),
      (n[135] = bt),
      (n[136] = xt),
      (n[137] = St),
      (n[138] = Ct))
    : (Ct = n[138]);
  let wt = F === `unavailable`,
    Tt;
  n[139] !== K || n[140] !== G
    ? ((Tt = () => {
        (G(
          q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_CONTACT_UNAVAILABLE,
          Fe.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_ACTION_DISMISSED,
        ),
          K());
      }),
      (n[139] = K),
      (n[140] = G),
      (n[141] = Tt))
    : (Tt = n[141]);
  let Et;
  n[142] !== G || n[143] !== be
    ? ((Et = () => {
        (G(
          q.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_STEP_CONTACT_UNAVAILABLE,
          Fe.CHATGPT_TRUSTED_CONTACT_ENROLLMENT_ACTION_ADD_SOMEONE_ELSE_CLICKED,
        ),
          be());
      }),
      (n[142] = G),
      (n[143] = be),
      (n[144] = Et))
    : (Et = n[144]);
  let Dt;
  n[145] !== L || n[146] !== wt || n[147] !== Tt || n[148] !== Et
    ? ((Dt = (0, Q.jsx)(Je, {
        kind: `unavailable`,
        open: wt,
        contact: L,
        onClose: Tt,
        onTryAgain: Et,
      })),
      (n[145] = L),
      (n[146] = wt),
      (n[147] = Tt),
      (n[148] = Et),
      (n[149] = Dt))
    : (Dt = n[149]);
  let Ot = F === `remove`,
    kt;
  n[150] === K
    ? (kt = n[151])
    : ((kt = () => K()), (n[150] = K), (n[151] = kt));
  let At;
  n[152] !== V || n[153] !== Ge
    ? ((At = () => {
        V != null && !Ge.isPending && Ge.mutate(V);
      }),
      (n[152] = V),
      (n[153] = Ge),
      (n[154] = At))
    : (At = n[154]);
  let jt;
  n[155] !== Ye ||
  n[156] !== Ge.isPending ||
  n[157] !== Ot ||
  n[158] !== kt ||
  n[159] !== At
    ? ((jt = (0, Q.jsx)(Xe, {
        open: Ot,
        name: Ye,
        pending: Ge.isPending,
        onClose: kt,
        onConfirm: At,
      })),
      (n[155] = Ye),
      (n[156] = Ge.isPending),
      (n[157] = Ot),
      (n[158] = kt),
      (n[159] = At),
      (n[160] = jt))
    : (jt = n[160]);
  let Mt;
  return (
    n[161] !== ut ||
    n[162] !== mt ||
    n[163] !== vt ||
    n[164] !== Ct ||
    n[165] !== Dt ||
    n[166] !== jt
      ? ((Mt = (0, Q.jsxs)(Q.Fragment, { children: [ut, mt, vt, Ct, Dt, jt] })),
        (n[161] = ut),
        (n[162] = mt),
        (n[163] = vt),
        (n[164] = Ct),
        (n[165] = Dt),
        (n[166] = jt),
        (n[167] = Mt))
      : (Mt = n[167]),
    Mt
  );
}
function at(e) {
  return (0, Q.jsx)(
    U,
    {
      appearance: `secondary`,
      href: mt,
      initiator: `open_in_browser_bridge`,
      children: e,
    },
    `trusted-contact-help`,
  );
}
function ot(e) {
  return e === `remove` ? null : e;
}
function st(e) {
  return (
    e.status === 400 &&
    (e.errorCode === `trusted-contacts-blocked-email` ||
      e.errorCode === `trusted-contacts-blocked-phone-number`)
  );
}
function ct(e) {
  return e + 1;
}
function lt(e) {
  let t = e?.trim().toUpperCase();
  return t != null && ut(t) ? t : `US`;
}
function ut(e) {
  return ht.has(e);
}
function dt(e) {
  let t = De(e);
  return t
    ? `+${t.countryCallingCode} ${t.formatNational().replaceAll(`-`, ` `)}`
    : e;
}
var ft, pt, Q, mt, ht, $;
function gt() {
  return (gt = e(() => {
    ((ft = z()),
      Me(),
      O(),
      le(),
      I(),
      Ce(),
      Oe(),
      F(),
      (pt = M()),
      y(),
      T(),
      u(),
      W(),
      b(),
      H(),
      ue(),
      f(),
      w(),
      k(),
      m(),
      be(),
      G(),
      c(),
      fe(),
      o(),
      d(),
      a(),
      Se(),
      Re(),
      tt(),
      (Q = P()),
      (mt = `https://help.openai.com/articles/20001105`),
      (ht = new Set(Te())),
      ($ = i({
        primary: {
          id: `settingsModal.trustedContacts.sectionDescriptionPrimary.v2`,
          defaultMessage: `Having a trusted contact can make it easier to get support from someone who knows you well.`,
          description: `Introduction to Trusted contact settings.`,
        },
        secondary: {
          id: `settingsModal.trustedContacts.sectionDescriptionSecondary.v2`,
          defaultMessage: `In the future, if you discuss suicide with ChatGPT in a way that indicates a serious safety concern, we may automatically notify your trusted contact so they can check in with you. They must be 18+ to participate. <learnMoreLink>Learn more</learnMoreLink>`,
          description: `Safety notification and age requirement for the trusted contact.`,
        },
        secondaryKorea: {
          id: `settingsModal.trustedContacts.sectionDescriptionSecondaryKorea.v1`,
          defaultMessage: `In the future, if you discuss suicide with ChatGPT in a way that indicates a serious safety concern, we may automatically notify your trusted contact so they can check in with you. You and they must be 19+ to participate. <learnMoreLink>Learn more</learnMoreLink>`,
          description: `Safety notification and age requirement in South Korea.`,
        },
        add: {
          id: `settingsModal.trustedContacts.addTrustedContact`,
          defaultMessage: `Add contact`,
          description: `Starts Trusted contact enrollment.`,
        },
        pending: {
          id: `settingsModal.trustedContacts.pendingStatus`,
          defaultMessage: `Pending`,
          description: `Status of an unaccepted trusted contact invitation.`,
        },
        active: {
          id: `settingsModal.trustedContacts.activeStatus`,
          defaultMessage: `Active`,
          description: `Status of an accepted trusted contact.`,
        },
        resend: {
          id: `settingsModal.trustedContacts.resendInvitation`,
          defaultMessage: `Resend invitation`,
          description: `Resends a pending trusted contact invitation.`,
        },
        cancel: {
          id: `settingsModal.trustedContacts.cancelInvitation`,
          defaultMessage: `Cancel invitation`,
          description: `Cancels a pending trusted contact invitation.`,
        },
        remove: {
          id: `settingsModal.trustedContacts.removeTrustedContact`,
          defaultMessage: `Remove contact`,
          description: `Removes an active trusted contact.`,
        },
        fallback: {
          id: `settingsModal.trustedContacts.trustedContactFallbackName`,
          defaultMessage: `Trusted contact`,
          description: `Fallback when a contact has no name.`,
        },
        loading: {
          id: `settingsModal.trustedContacts.loading`,
          defaultMessage: `Loading trusted contact...`,
          description: `Trusted contact loading status.`,
        },
        error: {
          id: `settings.chatGpt.trustedContact.loadError`,
          defaultMessage: `Couldn't load trusted contact. Please try again.`,
          description: `Trusted contact load error.`,
        },
        retry: {
          id: `settings.chatGpt.trustedContact.retry`,
          defaultMessage: `Retry`,
          description: `Retry loading Trusted contact settings.`,
        },
        saveError: {
          id: `settingsModal.trustedContacts.savedError`,
          defaultMessage: `Unable to save trusted contact. Please try again.`,
          description: `Trusted contact save error.`,
        },
        removeError: {
          id: `settingsModal.trustedContacts.removedError`,
          defaultMessage: `Unable to remove trusted contact. Please try again.`,
          description: `Trusted contact removal error.`,
        },
        removed: {
          id: `settingsModal.trustedContacts.removedSuccess`,
          defaultMessage: `Trusted contact removed`,
          description: `Successful trusted contact removal.`,
        },
        resent: {
          id: `settingsModal.trustedContacts.invitationResentSuccess`,
          defaultMessage: `Invitation resent.`,
          description: `Successful invitation resend.`,
        },
      })));
  }))();
}
gt();
export { nt as ChatGptTrustedContactSettings, rt as TrustedContactEnrollment };
//# sourceMappingURL=trusted-contact-settings-63b7682a9d40.js.map
