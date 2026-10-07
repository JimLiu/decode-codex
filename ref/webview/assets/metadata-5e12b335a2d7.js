import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  Aw as n,
  Hcn as r,
  Hdn as i,
  LE as a,
  Nin as o,
  Oin as s,
  QMt as c,
  RE as l,
  Rdn as u,
  Rin as d,
  TE as f,
  Ucn as p,
  _7t as m,
  _dn as h,
  af as g,
  bE as _,
  cf as v,
  cfn as y,
  d6 as b,
  df as x,
  eln as S,
  f7t as C,
  ff as w,
  gf as T,
  hf as E,
  jw as D,
  lf as O,
  of as k,
  sf as A,
  sfn as j,
  udn as M,
  uf as N,
  vtt as P,
  w7 as ee,
  wE as F,
  xE as I,
} from "./app-shared-122c56612a72.js";
import {
  Det as te,
  Is as ne,
  JOn as L,
  Jat as re,
  Kat as R,
  Ls as z,
  Oet as B,
  XOn as V,
  Xat as H,
  YOn as U,
  Yat as ie,
  Zat as ae,
  ket as oe,
  mo as se,
  po as ce,
} from "./app-initial-69cd8dbddec5.js";
import { ns as W, ts as le } from "./app-primary-1a9a7a89414a.js";
import { n as ue, t as de } from "./parsePhoneNumber-4ef2d042ec5d.js";
import { f as G, i as K } from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as q, t as fe } from "./open-status-c9d5e9a64f37.js";
function J(e) {
  let t = (0, Z.c)(12),
    { reference: n, actions: r, claimActions: i } = e,
    a;
  t[0] === n ? (a = t[1]) : ((a = R(n)), (t[0] = n), (t[1] = a));
  let o = a,
    s;
  t[2] === n ? (s = t[3]) : ((s = Oe.safeParse(n)), (t[2] = n), (t[3] = s));
  let c = s;
  if (o == null) {
    let e;
    return (
      t[4] === r
        ? (e = t[5])
        : ((e = r == null ? null : (0, $.jsx)($.Fragment, { children: r })),
          (t[4] = r),
          (t[5] = e)),
      e
    );
  }
  let l = c.success ? c.data.metadata?.map_url : null,
    u = (c.success ? c.data.layout : null) ?? `sidebar`,
    d;
  return (
    t[6] !== r || t[7] !== o || t[8] !== i || t[9] !== l || t[10] !== u
      ? ((d = (0, $.jsx)(pe, {
          actions: r,
          business: o,
          directionsUrl: l,
          layout: u,
          renderActions: !1,
          claimActions: i,
        })),
        (t[6] = r),
        (t[7] = o),
        (t[8] = i),
        (t[9] = l),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
function pe(e) {
  let n = (0, Z.c)(16);
  if (
    m(t, `2789236610`) &&
    !e.readOnly &&
    !e.claimActions &&
    (e.layout == null || e.layout === `sidebar`)
  ) {
    let t;
    n[0] === e
      ? (t = n[1])
      : ((t = (0, $.jsx)(X, { ...e })), (n[0] = e), (n[1] = t));
    let r;
    n[2] === e
      ? (r = n[3])
      : ((r = (t, n) => (0, $.jsx)(X, { ...e, verified: t, claimAction: n })),
        (n[2] = e),
        (n[3] = r));
    let i;
    n[4] !== e.business || n[5] !== e.onAction
      ? ((i = (t) =>
          (0, $.jsx)(X, {
            business: e.business,
            onAction: e.onAction,
            verified: t,
            readOnly: !0,
          })),
        (n[4] = e.business),
        (n[5] = e.onAction),
        (n[6] = i))
      : (i = n[6]);
    let a;
    n[7] !== e.business || n[8] !== r || n[9] !== i
      ? ((a = (0, $.jsx)(Ee, {
          business: e.business,
          renderMetadata: r,
          renderClaimButton: Y,
          businessPreview: i,
        })),
        (n[7] = e.business),
        (n[8] = r),
        (n[9] = i),
        (n[10] = a))
      : (a = n[10]);
    let o;
    return (
      n[11] !== t || n[12] !== a
        ? ((o = (0, $.jsx)(Q.Suspense, { fallback: t, children: a })),
          (n[11] = t),
          (n[12] = a),
          (n[13] = o))
        : (o = n[13]),
      o
    );
  }
  let r;
  return (
    n[14] === e
      ? (r = n[15])
      : ((r = (0, $.jsx)(X, { ...e })), (n[14] = e), (n[15] = r)),
    r
  );
}
function Y(e, t) {
  return (0, $.jsx)(me, { onClick: e, request: t });
}
function X(e) {
  let t = (0, Z.c)(61),
    {
      actions: n,
      business: i,
      directionsUrl: o,
      isOptimistic: s,
      layout: c,
      onAction: l,
      claimActions: u,
      renderActions: f,
      readOnly: p,
      fullWidth: m,
      showTitle: h,
      verified: g,
      claimAction: _,
    } = e,
    y = s !== void 0 && s,
    b = c === void 0 ? `sidebar` : c,
    S = f === void 0 || f,
    C = p !== void 0 && p,
    w = m !== void 0 && m,
    T = h === void 0 || h,
    E = g !== void 0 && g,
    [D, O] = (0, Q.useState)(!1),
    [A, j] = (0, Q.useState)(!1),
    M = se(),
    N = (0, Q.useContext)(ne),
    P = d(),
    F;
  t[0] !== i || t[1] !== o
    ? ((F = L(o ?? re(i) ?? ``) || null), (t[0] = i), (t[1] = o), (t[2] = F))
    : (F = t[2]);
  let I = F,
    te;
  t[3] === i.phone
    ? (te = t[4])
    : ((te = i.phone?.trim() ? L(`tel:${i.phone.trim()}`) : null),
      (t[3] = i.phone),
      (t[4] = te));
  let R = te,
    z;
  t[5] === i.phone
    ? (z = t[6])
    : ((z = i.phone ? ue(i.phone, `US`)?.formatNational() : null),
      (t[5] = i.phone),
      (t[6] = z));
  let B = z,
    V;
  t[7] === i.address
    ? (V = t[8])
    : ((V = i.address?.trim()), (t[7] = i.address), (t[8] = V));
  let H = V,
    U = b === `sidebar`,
    ae;
  t[9] !== H || t[10] !== i.name
    ? ((ae = [i.name, H].filter(Boolean)),
      (t[9] = H),
      (t[10] = i.name),
      (t[11] = ae))
    : (ae = t[11]);
  let oe = ae.join(`, `),
    ce = !w && `max-w-md`,
    W;
  t[12] === ce
    ? (W = t[13])
    : ((W = r(`not-prose mb-4 text-base text-default`, ce)),
      (t[12] = ce),
      (t[13] = W));
  let de = y ? `status` : void 0,
    G;
  t[14] !== i.name ||
  t[15] !== A ||
  t[16] !== P ||
  t[17] !== U ||
  t[18] !== T ||
  t[19] !== E
    ? ((G =
        U && T
          ? (0, $.jsxs)(`h2`, {
              className: `mb-1 text-heading-lg leading-tight font-semibold break-words`,
              children: [
                i.name,
                (E || A) &&
                  (0, $.jsx)(`span`, {
                    role: `img`,
                    "aria-label": P.formatMessage({
                      id: `chatgpt.localBusiness.claim.verified.label`,
                      defaultMessage: `Verified business`,
                      description: `Accessible label for the blue badge beside a business name after ownership approval`,
                    }),
                    className: `ms-2 inline-flex align-middle text-info`,
                    children: (0, $.jsx)(a, { asset: k }),
                  }),
              ],
            })
          : null),
      (t[14] = i.name),
      (t[15] = A),
      (t[16] = P),
      (t[17] = U),
      (t[18] = T),
      (t[19] = E),
      (t[20] = G))
    : (G = t[20]);
  let K = !C,
    q;
  t[21] !== i || t[22] !== U || t[23] !== K
    ? ((q = (0, $.jsx)(he, {
        business: i,
        showPrice: U,
        linkRating: K,
        wrap: U,
      })),
      (t[21] = i),
      (t[22] = U),
      (t[23] = K),
      (t[24] = q))
    : (q = t[24]);
  let J;
  t[25] !== i ||
  t[26] !== o ||
  t[27] !== b ||
  t[28] !== l ||
  t[29] !== C ||
  t[30] !== S
    ? ((J =
        S && b !== `one-line`
          ? (0, $.jsx)(`div`, {
              className: `mt-3`,
              children: (0, $.jsx)(ye, {
                business: i,
                directionsUrl: o,
                onAction: l,
                openTarget: C ? `external-browser` : void 0,
              }),
            })
          : null),
      (t[25] = i),
      (t[26] = o),
      (t[27] = b),
      (t[28] = l),
      (t[29] = C),
      (t[30] = S),
      (t[31] = J))
    : (J = t[31]);
  let Y;
  t[32] !== H ||
  t[33] !== i ||
  t[34] !== _ ||
  t[35] !== u ||
  t[36] !== A ||
  t[37] !== B ||
  t[38] !== y ||
  t[39] !== U ||
  t[40] !== C ||
  t[41] !== I ||
  t[42] !== R
    ? ((Y = U
        ? (0, $.jsxs)(`div`, {
            className: `mt-3 divide-y divide-border border-t border-default`,
            children: [
              i.is_open != null || i.is_closed_permanently
                ? (0, $.jsx)(Se, {
                    icon: (0, $.jsx)(a, { asset: x }),
                    children: (0, $.jsx)(fe, {
                      business: i,
                      showHourDetail: !0,
                    }),
                  })
                : null,
              H
                ? (0, $.jsx)(Se, {
                    truncate: !C,
                    icon: (0, $.jsx)(a, { asset: v }),
                    children:
                      I == null
                        ? H
                        : (0, $.jsx)(le, {
                            className: `cursor-interaction hover:underline`,
                            href: I,
                            initiator: `markdown_link_click`,
                            openTarget: C ? `external-browser` : void 0,
                            children: H,
                          }),
                  })
                : null,
              R != null && B != null
                ? (0, $.jsx)(Se, {
                    icon: (0, $.jsx)(ee, {}),
                    children: (0, $.jsx)(le, {
                      className: `cursor-interaction hover:underline`,
                      href: R,
                      initiator: `markdown_link_click`,
                      openTarget: C ? `external-browser` : void 0,
                      children: B,
                    }),
                  })
                : null,
              _,
              !y && !C && !A && u != null && i.phone
                ? (0, $.jsx)(me, { onClick: () => O(!0) })
                : null,
            ],
          })
        : null),
      (t[32] = H),
      (t[33] = i),
      (t[34] = _),
      (t[35] = u),
      (t[36] = A),
      (t[37] = B),
      (t[38] = y),
      (t[39] = U),
      (t[40] = C),
      (t[41] = I),
      (t[42] = R),
      (t[43] = Y))
    : (Y = t[43]);
  let X;
  t[44] !== i ||
  t[45] !== u ||
  t[46] !== D ||
  t[47] !== N ||
  t[48] !== l ||
  t[49] !== M
    ? ((X =
        D &&
        u != null &&
        i.phone &&
        (0, $.jsx)(Te, {
          business: {
            ...i,
            phone: i.phone,
            photoUrl:
              N === `restricted` || M?.shouldBlockExternalEgress
                ? void 0
                : (ie(
                    i,
                    M?.conversationType === `sidebar`
                      ? M.contentReferences
                      : void 0,
                  ) ?? void 0),
          },
          businessPreview: (e) =>
            (0, $.jsx)(pe, {
              business: i,
              onAction: l,
              verified: e,
              readOnly: !0,
            }),
          businessHours: (0, $.jsx)(fe, { business: i, showHourDetail: !0 }),
          actions: {
            ...u,
            onCheckClaim: u.onCheckClaim
              ? async () => {
                  let e = (await u.onCheckClaim?.()) ?? { step: `review` };
                  return (e.step === `success` && j(!0), e);
                }
              : void 0,
            onManageProfile: u.onManageProfile
              ? () => {
                  (O(!1), u.onManageProfile?.());
                }
              : void 0,
            onEditHours: u.onEditHours
              ? () => {
                  (O(!1), u.onEditHours?.());
                }
              : void 0,
          },
          onClose: () => O(!1),
        })),
      (t[44] = i),
      (t[45] = u),
      (t[46] = D),
      (t[47] = N),
      (t[48] = l),
      (t[49] = M),
      (t[50] = X))
    : (X = t[50]);
  let ge;
  return (
    t[51] !== n ||
    t[52] !== oe ||
    t[53] !== W ||
    t[54] !== de ||
    t[55] !== G ||
    t[56] !== q ||
    t[57] !== J ||
    t[58] !== Y ||
    t[59] !== X
      ? ((ge = (0, $.jsxs)(`section`, {
          "aria-label": oe,
          className: W,
          role: de,
          children: [G, q, n, J, Y, X],
        })),
        (t[51] = n),
        (t[52] = oe),
        (t[53] = W),
        (t[54] = de),
        (t[55] = G),
        (t[56] = q),
        (t[57] = J),
        (t[58] = Y),
        (t[59] = X),
        (t[60] = ge))
      : (ge = t[60]),
    ge
  );
}
function me(e) {
  let t = (0, Z.c)(14),
    { onClick: i, request: s } = e,
    c =
      !s || s.status === `in_progress` ? `text-business-claim` : `text-default`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = r(
        `flex min-h-12 w-full cursor-interaction items-center gap-4 py-3 text-start text-base font-medium select-none hover:underline focus-visible:outline-ring`,
        c,
      )),
      (t[0] = c),
      (t[1] = l));
  let u = s?.status === `needs_information` ? `text-warning` : void 0,
    d;
  t[2] === s
    ? (d = t[3])
    : ((d = s
        ? { pending: x, in_progress: k, needs_information: O, under_review: n }[
            s.status
          ]
        : k),
      (t[2] = s),
      (t[3] = d));
  let f;
  t[4] !== u || t[5] !== d
    ? ((f = (0, $.jsx)(`span`, {
        className: `flex size-6 shrink-0 items-center justify-center`,
        children: (0, $.jsx)(a, { className: u, asset: d }),
      })),
      (t[4] = u),
      (t[5] = d),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === s
    ? (p = t[8])
    : ((p = s
        ? (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsxs)(`span`, {
                className: `min-w-0 flex-1`,
                children: [
                  (0, $.jsx)(`span`, {
                    className: `block`,
                    children: (0, $.jsx)(o, {
                      id: `chatgpt.localBusiness.claim.status.title`,
                      defaultMessage: `{status, select, in_progress {Finish verifying your business} needs_information {Your claim needs more information} under_review {Claim under review} other {Claim started}}`,
                      description: `Claim status row in the business sidebar. Status is pending, in_progress, needs_information or under_review. Opens the existing claim.`,
                      values: { status: s.status },
                    }),
                  }),
                  (0, $.jsx)(`span`, {
                    className: `block text-sm font-normal text-secondary`,
                    children: (0, $.jsx)(o, {
                      id: `chatgpt.localBusiness.claim.status.subtitle`,
                      defaultMessage: `{status, select, in_progress {Continue your business verification} needs_information {Review what’s needed to continue} under_review {Your claim is being reviewed} other {View your claim and next steps}}`,
                      description: `Supporting text beneath the business sidebar claim status. Status is pending, in_progress, needs_information or under_review.`,
                      values: { status: s.status },
                    }),
                  }),
                ],
              }),
              (0, $.jsx)(b, {}),
            ],
          })
        : (0, $.jsx)(o, {
            id: `chatgpt.localBusiness.claim.button.label`,
            defaultMessage: `Claim this profile`,
            description: `Action below the phone number in the business sidebar that starts ownership verification`,
          })),
      (t[7] = s),
      (t[8] = p));
  let m;
  return (
    t[9] !== i || t[10] !== l || t[11] !== f || t[12] !== p
      ? ((m = (0, $.jsxs)(`button`, {
          className: l,
          type: `button`,
          onClick: i,
          children: [f, p],
        })),
        (t[9] = i),
        (t[10] = l),
        (t[11] = f),
        (t[12] = p),
        (t[13] = m))
      : (m = t[13]),
    m
  );
}
function he(e) {
  let t = (0, Z.c)(23),
    {
      business: n,
      showPrice: i,
      linkRating: a,
      shouldBlockExternalEgress: o,
      wrap: s,
    } = e,
    c = i !== void 0 && i,
    l = a === void 0 || a,
    u = o !== void 0 && o,
    d = s !== void 0 && s,
    f;
  t[0] === n.categories
    ? (f = t[1])
    : ((f = n.categories?.find(ve)), (t[0] = n.categories), (t[1] = f));
  let p = f,
    m;
  t[2] !== n || t[3] !== l || t[4] !== u
    ? ((m =
        n.rating == null
          ? null
          : (0, $.jsx)(
              xe,
              { business: n, linkRating: l, shouldBlockExternalEgress: u },
              `rating`,
            )),
      (t[2] = n),
      (t[3] = l),
      (t[4] = u),
      (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] === p
    ? (h = t[7])
    : ((h = p
        ? (0, $.jsx)(
            `span`,
            { className: `min-w-0 truncate`, children: p },
            `category`,
          )
        : null),
      (t[6] = p),
      (t[7] = h));
  let g;
  t[8] !== n.price_str || t[9] !== c
    ? ((g =
        c && n.price_str
          ? (0, $.jsx)(`span`, { children: n.price_str }, `price`)
          : null),
      (t[8] = n.price_str),
      (t[9] = c),
      (t[10] = g))
    : (g = t[10]);
  let _;
  t[11] !== m || t[12] !== h || t[13] !== g
    ? ((_ = [m, h, g].filter(_e)),
      (t[11] = m),
      (t[12] = h),
      (t[13] = g),
      (t[14] = _))
    : (_ = t[14]);
  let v = _,
    y = d ? `text-base` : `text-sm`,
    b = d ? `flex-wrap` : `flex-nowrap`,
    x;
  t[15] !== y || t[16] !== b
    ? ((x = r(
        `flex min-w-0 items-center leading-5 font-normal text-default`,
        y,
        b,
      )),
      (t[15] = y),
      (t[16] = b),
      (t[17] = x))
    : (x = t[17]);
  let S;
  t[18] === v ? (S = t[19]) : ((S = v.map(ge)), (t[18] = v), (t[19] = S));
  let C;
  return (
    t[20] !== x || t[21] !== S
      ? ((C = (0, $.jsx)(`span`, { className: x, children: S })),
        (t[20] = x),
        (t[21] = S),
        (t[22] = C))
      : (C = t[22]),
    C
  );
}
function ge(e, t) {
  return (0, $.jsxs)(
    Q.Fragment,
    {
      children: [
        t === 0
          ? null
          : (0, $.jsx)(`span`, {
              className: `mx-1 shrink-0`,
              "aria-hidden": !0,
              children: we,
            }),
        e,
      ],
    },
    e.key,
  );
}
function _e(e) {
  return e != null;
}
function ve(e) {
  return e.trim().length > 0 && e !== `Point`;
}
function ye(e) {
  let n = (0, Z.c)(39),
    {
      business: i,
      directionsUrl: a,
      onAction: s,
      openTarget: c,
      presentation: l,
      reservationAction: u,
    } = e,
    d = l === void 0 ? `sidebar` : l,
    f = m(t, Ce),
    p;
  n[0] !== i || n[1] !== d || n[2] !== f
    ? ((p = L(f && d === `sidebar` ? (H(i) ?? ``) : ``) || null),
      (n[0] = i),
      (n[1] = d),
      (n[2] = f),
      (n[3] = p))
    : (p = n[3]);
  let h = p,
    g;
  n[4] !== i || n[5] !== a
    ? ((g = L(a ?? re(i) ?? ``) || null), (n[4] = i), (n[5] = a), (n[6] = g))
    : (g = n[6]);
  let _ = g,
    v;
  n[7] === i.website_url
    ? (v = n[8])
    : ((v = L(i.website_url?.trim() ?? ``) || null),
      (n[7] = i.website_url),
      (n[8] = v));
  let y = v,
    b;
  n[9] === i.phone
    ? (b = n[10])
    : ((b = i.phone?.trim() ? L(`tel:${i.phone.trim()}`) : null),
      (n[9] = i.phone),
      (n[10] = b));
  let x = b,
    S;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, $.jsx)(o, {
        id: `chatgpt.localBusiness.reserve`,
        defaultMessage: `Reserve`,
        description: `Short button label in a local restaurant sidebar that opens the reservation provider website`,
      })),
      (n[11] = S))
    : (S = n[11]);
  let C;
  n[12] === h
    ? (C = n[13])
    : ((C = { key: K.CHATGPT_ENTITY_AFFORDANCE_RESERVE, href: h, label: S }),
      (n[12] = h),
      (n[13] = C));
  let w;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, $.jsx)(o, {
        id: `chatgpt.localBusiness.directions`,
        defaultMessage: `Directions`,
        description: `Short button label in a local business sidebar that opens directions to the business`,
      })),
      (n[14] = w))
    : (w = n[14]);
  let T;
  n[15] === _
    ? (T = n[16])
    : ((T = { key: K.CHATGPT_ENTITY_AFFORDANCE_DIRECTIONS, href: _, label: w }),
      (n[15] = _),
      (n[16] = T));
  let E;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, $.jsx)(o, {
        id: `chatgpt.localBusiness.website`,
        defaultMessage: `Website`,
        description: `Short button label in a local business sidebar that opens the business website`,
      })),
      (n[17] = E))
    : (E = n[17]);
  let D;
  n[18] === y
    ? (D = n[19])
    : ((D = { key: K.CHATGPT_ENTITY_AFFORDANCE_WEBSITE, href: y, label: E }),
      (n[18] = y),
      (n[19] = D));
  let O;
  n[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, $.jsx)(o, {
        id: `chatgpt.localBusiness.call`,
        defaultMessage: `Call`,
        description: `Short button label in a local business sidebar that calls the business phone number`,
      })),
      (n[20] = O))
    : (O = n[20]);
  let k;
  n[21] === x
    ? (k = n[22])
    : ((k = { key: K.CHATGPT_ENTITY_AFFORDANCE_CALL, href: x, label: O }),
      (n[21] = x),
      (n[22] = k));
  let A;
  n[23] !== D || n[24] !== k || n[25] !== C || n[26] !== T
    ? ((A = [C, T, D, k].filter(be)),
      (n[23] = D),
      (n[24] = k),
      (n[25] = C),
      (n[26] = T),
      (n[27] = A))
    : (A = n[27]);
  let j;
  n[28] !== u || n[29] !== A
    ? ((j = A.slice(0, u ? 2 : 3)), (n[28] = u), (n[29] = A), (n[30] = j))
    : (j = n[30]);
  let M = j;
  if (M.length === 0 && !u) return null;
  let N;
  n[31] !== M || n[32] !== s || n[33] !== c || n[34] !== d
    ? ((N = M.map((e, t) =>
        (0, $.jsx)(
          le,
          {
            className: r(
              `no-drag relative flex cursor-interaction items-center justify-center rounded-full border after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] hover:after:bg-media-background/5 text-sm leading-4 font-medium whitespace-nowrap select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring`,
              d === `sidebar` ? `h-9 px-5` : `h-7.5 flex-auto px-4`,
              d === `sidebar` && M.length >= 2 && t === 0
                ? `border-transparent bg-primary-solid text-primary-solid`
                : `border-default bg-transparent text-default`,
            ),
            href: e.href,
            initiator: `markdown_link_click`,
            openTarget: c,
            onClick: () => s?.(e.key),
            children: e.label,
          },
          e.key,
        ),
      )),
      (n[31] = M),
      (n[32] = s),
      (n[33] = c),
      (n[34] = d),
      (n[35] = N))
    : (N = n[35]);
  let P;
  return (
    n[36] !== u || n[37] !== N
      ? ((P = (0, $.jsxs)(`div`, {
          className: `flex min-w-0 flex-wrap gap-2`,
          children: [u, N],
        })),
        (n[36] = u),
        (n[37] = N),
        (n[38] = P))
      : (P = n[38]),
    P
  );
}
function be(e) {
  return e.href != null;
}
function xe(e) {
  let t = (0, Z.c)(30),
    { business: n, linkRating: i, shouldBlockExternalEgress: o } = e,
    s = d(),
    c = I(),
    l = se(),
    u = (0, Q.useContext)(ne),
    f = !o && l?.shouldBlockExternalEgress !== !0 && u !== `restricted`,
    p,
    m,
    h,
    g;
  if (
    t[0] !== f ||
    t[1] !== n.provider ||
    t[2] !== n.provider_logo_dark_url ||
    t[3] !== n.provider_logo_dark_url_short ||
    t[4] !== n.provider_logo_url ||
    t[5] !== n.provider_logo_url_short ||
    t[6] !== n.provider_url ||
    t[7] !== n.rating ||
    t[8] !== s ||
    t[9] !== c ||
    t[10] !== i
  ) {
    let e = n.provider_logo_url_short?.trim() || n.provider_logo_url?.trim(),
      o =
        (c &&
          (n.provider_logo_dark_url_short?.trim() ||
            n.provider_logo_dark_url?.trim())) ||
        e,
      l = f && o ? U(o) : null,
      u;
    (t[15] !== f || t[16] !== n.provider_url || t[17] !== i
      ? ((u = (i && f && L(n.provider_url?.trim() ?? ``)) || null),
        (t[15] = f),
        (t[16] = n.provider_url),
        (t[17] = i),
        (t[18] = u))
      : (u = t[18]),
      (p = u));
    let d = De[n.provider ?? ``] ?? n.provider ?? ``;
    (t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, $.jsx)(a, { asset: T, className: `shrink-0` })), (t[19] = m))
      : (m = t[19]),
      t[20] !== n.rating || t[21] !== s
        ? ((h =
            n.rating == null
              ? null
              : s.formatNumber(n.rating, {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })),
          (t[20] = n.rating),
          (t[21] = s),
          (t[22] = h))
        : (h = t[22]),
      (g = l
        ? (0, $.jsx)(`img`, {
            alt: d,
            className: r(
              `w-auto max-w-18 shrink-0 object-contain`,
              l.toLowerCase().includes(`tripadvisor_ollie`) ? `h-3` : `h-3.5`,
            ),
            src: l,
          })
        : (De[n.provider ?? ``] ?? null)),
      (t[0] = f),
      (t[1] = n.provider),
      (t[2] = n.provider_logo_dark_url),
      (t[3] = n.provider_logo_dark_url_short),
      (t[4] = n.provider_logo_url),
      (t[5] = n.provider_logo_url_short),
      (t[6] = n.provider_url),
      (t[7] = n.rating),
      (t[8] = s),
      (t[9] = c),
      (t[10] = i),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g));
  } else ((p = t[11]), (m = t[12]), (h = t[13]), (g = t[14]));
  let _;
  t[23] !== m || t[24] !== h || t[25] !== g
    ? ((_ = (0, $.jsxs)($.Fragment, { children: [m, h, g] })),
      (t[23] = m),
      (t[24] = h),
      (t[25] = g),
      (t[26] = _))
    : (_ = t[26]);
  let v = _,
    y;
  return (
    t[27] !== v || t[28] !== p
      ? ((y =
          p == null
            ? (0, $.jsx)(`span`, {
                className: `inline-flex shrink-0 items-center gap-1`,
                children: v,
              })
            : (0, $.jsx)(le, {
                className: `inline-flex shrink-0 cursor-interaction items-center gap-1 hover:text-secondary`,
                href: p,
                initiator: `markdown_link_click`,
                children: v,
              })),
        (t[27] = v),
        (t[28] = p),
        (t[29] = y))
      : (y = t[29]),
    y
  );
}
function Se(e) {
  let t = (0, Z.c)(10),
    { icon: n, children: i, truncate: a } = e,
    o = a !== void 0 && a,
    s;
  t[0] === n
    ? (s = t[1])
    : ((s = (0, $.jsx)(`span`, {
        className: `flex size-6 shrink-0 items-center justify-center`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = s));
  let c = o && `truncate`,
    l;
  t[2] === c
    ? (l = t[3])
    : ((l = r(`min-w-0 flex-1 text-base font-normal select-text`, c)),
      (t[2] = c),
      (t[3] = l));
  let u;
  t[4] !== i || t[5] !== l
    ? ((u = (0, $.jsx)(`span`, { className: l, children: i })),
      (t[4] = i),
      (t[5] = l),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== s || t[8] !== u
      ? ((d = (0, $.jsxs)(`div`, {
          className: `flex min-h-11 items-center gap-4 py-2`,
          children: [s, u],
        })),
        (t[7] = s),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
var Z, Q, $, Ce, we, Te, Ee, De, Oe;
function ke() {
  return (ke = e(() => {
    ((Z = j()),
      te(),
      G(),
      w(),
      D(),
      N(),
      A(),
      E(),
      g(),
      p(),
      de(),
      C(),
      (Q = y()),
      s(),
      M(),
      l(),
      P(),
      F(),
      V(),
      z(),
      c(),
      _(),
      W(),
      ce(),
      ae(),
      q(),
      ($ = S()),
      (Ce = `2673474834`),
      (we = `•`),
      (Te = f(B)),
      (Ee = f(oe, {
        suspendToParent: !0,
        errorFallback: ({ renderMetadata: e }) => e(!1, null),
      })),
      (De = {
        yelp: `Yelp`,
        "yelp-feed": `Yelp`,
        "tripadvisor-feed": `Tripadvisor`,
        "opentable-feed": `OpenTable`,
      }),
      (Oe = u({
        layout: h([`one-line`, `two-lines`]).nullable().optional(),
        metadata: u({ map_url: i().nullable().optional() })
          .nullable()
          .optional(),
      }).loose()));
  }))();
}
export { ke as a, he as i, pe as n, J as r, ye as t };
//# sourceMappingURL=metadata-5e12b335a2d7.js.map
