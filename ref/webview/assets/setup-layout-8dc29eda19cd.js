import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Br as t,
  Cin as n,
  D7 as r,
  Din as i,
  FG as a,
  Fr as o,
  Hcn as s,
  Hdn as c,
  Hr as l,
  Ir as ee,
  LE as u,
  Ldn as d,
  Lr as f,
  ME as p,
  Ndn as m,
  Nin as h,
  Oin as g,
  P4 as _,
  PE as v,
  PG as y,
  RE as b,
  Rdn as x,
  Rin as te,
  Rr as ne,
  Sdn as S,
  Tdn as C,
  Ucn as w,
  Vdn as T,
  Vr as re,
  Wdn as E,
  _dn as D,
  a6 as ie,
  cfn as O,
  d8 as k,
  df as ae,
  eln as A,
  ff as j,
  jjt as oe,
  kjt as M,
  r8 as se,
  sfn as N,
  udn as P,
  v0t as F,
  vYt as I,
  vtt as L,
  ydn as ce,
  zr as le,
} from "./app-shared-122c56612a72.js";
import {
  CTn as ue,
  JOn as de,
  Mqt as fe,
  Uln as pe,
  Vln as me,
  XOn as he,
  YOn as ge,
  aTn as _e,
  bX as ve,
  jqt as ye,
  nTn as be,
  nZt as xe,
  tZt as Se,
  wTn as Ce,
  yX as we,
} from "./app-initial-69cd8dbddec5.js";
function Te(e) {
  let t = R(e, z);
  if (t != null) return t;
  let n = R(e, B);
  return n == null
    ? null
    : {
        time_zone: n.time_zone,
        days: z.shape.days.element.shape.day.options.map((e) => {
          let t = n.intervals
            .filter(({ day_of_week: t }) => t === e)
            .map(({ start_local: e, end_local: t }) => ({
              opens: e,
              closes: t,
            }));
          return { day: e, closed: t.length === 0, intervals: t };
        }),
      };
}
function Ee(e, t) {
  if (t == null) return !1;
  if (t.operation === `clear`) return !0;
  if (e.field_key === `hours`) {
    let n = Te(e.editor_value),
      r = Te(t.value ?? null);
    if (n != null && r != null) return JSON.stringify(n) !== JSON.stringify(r);
  }
  return t.value !== e.editor_value;
}
function R(e, t) {
  if (e == null) return null;
  try {
    let n = t.safeParse(JSON.parse(e));
    return n.success ? n.data : null;
  } catch {
    return null;
  }
}
var z, B, De, V, Oe, ke, Ae;
function H() {
  return (H = e(() => {
    (P(),
      (z = x({
        time_zone: c().min(1).nullable().optional(),
        days: S(
          x({
            day: D([
              `monday`,
              `tuesday`,
              `wednesday`,
              `thursday`,
              `friday`,
              `saturday`,
              `sunday`,
            ]),
            closed: C(),
            intervals: S(x({ opens: c(), closes: c() })),
          }),
        ),
      })),
      (B = x({
        time_zone: c().min(1),
        intervals: S(
          x({
            day_of_week: z.shape.days.element.shape.day,
            start_local: c().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/),
            end_local: c().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/),
            end_day_offset: E([m(0), m(1)]),
          }).refine(
            ({ start_local: e, end_local: t, end_day_offset: n }) =>
              e !== t && n === Number(t < e),
          ),
        ),
      })),
      (De = S(
        x({
          id: c(),
          url: c(),
          alt: c(),
          source: D([`owner`, `discovered`]),
          scan_status: D([
            `pending`,
            `passed`,
            `rejected`,
            `unavailable`,
          ]).optional(),
        }),
      )),
      (V = x({
        line1: c(),
        line2: c(),
        city: c(),
        region: c(),
        postal_code: c(),
        country_code: c(),
      })),
      (Oe = S(c())),
      (ke = S(x({ label: c(), url: c() }))),
      (Ae = S(x({ question: c(), answer: c() }))));
  }))();
}
var U, je, W, G, K, q, J, Me, Ne;
function Pe() {
  return (Pe = e(() => {
    (P(),
      (U = T({ version: m(1), delivery: D([`none`, `paid`]) })),
      (je = T({ version: m(1), delivery: m(`free`), scope: m(`all_orders`) })),
      (W = T({
        version: m(1),
        delivery: m(`free`),
        scope: m(`minimum_order`),
        minimum_order_amount: c(),
        currency: c().nullable(),
      })),
      (G = T({ version: m(1), returns: m(`none`) })),
      (K = T({
        version: m(1),
        returns: D([`fees`, `free`]),
        window_days: d().nullable(),
      })),
      (q = E([
        U,
        je,
        W.extend({
          minimum_order_amount: c()
            .regex(/^(?:\d+(?:\.\d*)?|\.\d+)$/)
            .refine((e) => Number.isFinite(Number(e)) && Number(e) > 0),
          currency: c().regex(/^[A-Z]{3}$/),
        }),
      ])),
      (J = E([G, K.extend({ window_days: d().int().positive() })])),
      (Me = E([
        T({ version: m(1), delivery: ce() }),
        U,
        je,
        T({ version: m(1), delivery: m(`free`), scope: ce() }),
        W,
      ])),
      (Ne = E([T({ version: m(1), returns: ce() }), G, K])));
  }))();
}
function Fe(e) {
  let t = (0, Ie.c)(18),
    { fieldKey: n, value: r } = e,
    i = te();
  if (r == null) return null;
  if (n === `delivery_policy`) {
    let e;
    if (t[0] !== i || t[1] !== r) {
      e = Symbol.for(`react.early_return_sentinel`);
      bb0: {
        let n = R(r, q);
        if (n?.delivery === `none`) {
          let n;
          (t[3] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((n = (0, Y.jsx)(h, {
                id: `businessProfiles.policy.preview.noDelivery`,
                defaultMessage: `Delivery unavailable`,
                description: `Business preview summary when delivery is not offered`,
              })),
              (t[3] = n))
            : (n = t[3]),
            (e = n));
          break bb0;
        }
        if (n?.delivery === `paid`) {
          let n;
          (t[4] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((n = (0, Y.jsx)(h, {
                id: `businessProfiles.policy.preview.paidDelivery`,
                defaultMessage: `Paid delivery`,
                description: `Business preview summary when delivery costs are charged at checkout`,
              })),
              (t[4] = n))
            : (n = t[4]),
            (e = n));
          break bb0;
        }
        if (n?.delivery === `free` && n.scope === `all_orders`) {
          let n;
          (t[5] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((n = (0, Y.jsx)(h, {
                id: `businessProfiles.policy.preview.freeDelivery`,
                defaultMessage: `Free delivery on all orders`,
                description: `Business preview summary when all orders qualify for free delivery`,
              })),
              (t[5] = n))
            : (n = t[5]),
            (e = n));
          break bb0;
        }
        if (n?.delivery === `free` && n.scope === `minimum_order`) {
          let r = {
              amount: i.formatNumber(Number(n.minimum_order_amount), {
                style: `currency`,
                currency: n.currency,
                minimumFractionDigits: 0,
                maximumFractionDigits: 20,
              }),
            },
            a;
          (t[6] === r
            ? (a = t[7])
            : ((a = (0, Y.jsx)(h, {
                id: `businessProfiles.policy.preview.deliveryMinimum`,
                defaultMessage: `Free delivery over {amount}`,
                description: `Business preview summary for free delivery above a minimum order amount; amount includes its currency`,
                values: r,
              })),
              (t[6] = r),
              (t[7] = a)),
            (e = a));
          break bb0;
        }
      }
      ((t[0] = i), (t[1] = r), (t[2] = e));
    } else e = t[2];
    if (e !== Symbol.for(`react.early_return_sentinel`)) return e;
    if (R(r, Me) != null) {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(h, {
              id: `businessProfiles.policy.preview.deliveryIncomplete`,
              defaultMessage: `Complete your delivery policy`,
              description: `Preview placeholder while a local delivery policy draft is missing its required selection or amount`,
            })),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
  } else {
    let e;
    t[9] === r ? (e = t[10]) : ((e = R(r, J)), (t[9] = r), (t[10] = e));
    let n = e;
    if (n?.returns === `none`) {
      let e;
      return (
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(h, {
              id: `businessProfiles.policy.preview.noReturns`,
              defaultMessage: `Returns not accepted`,
              description: `Business preview summary when returns are not accepted`,
            })),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
    if (n?.returns === `fees` || n?.returns === `free`) {
      let e;
      return (
        t[12] !== n.returns || t[13] !== n.window_days
          ? ((e = (0, Y.jsx)(h, {
              id: `businessProfiles.policy.preview.returnWindow`,
              defaultMessage: `{kind, select, free {Free returns within {days, plural, one {# day} other {# days}} of delivery} other {Returns within {days, plural, one {# day} other {# days}} of delivery, fees apply}}`,
              description: `Business preview summary of the return window and whether return fees apply`,
              values: { kind: n.returns, days: n.window_days },
            })),
            (t[12] = n.returns),
            (t[13] = n.window_days),
            (t[14] = e))
          : (e = t[14]),
        e
      );
    }
    if (R(r, Ne) != null) {
      let e;
      return (
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(h, {
              id: `businessProfiles.policy.preview.returnsIncomplete`,
              defaultMessage: `Complete your returns policy`,
              description: `Preview placeholder while a local returns policy draft is missing its required selection or return window`,
            })),
            (t[15] = e))
          : (e = t[15]),
        e
      );
    }
  }
  let a;
  return (
    t[16] === r
      ? (a = t[17])
      : ((a = (0, Y.jsx)(`span`, {
          className: `whitespace-pre-wrap`,
          children: r,
        })),
        (t[16] = r),
        (t[17] = a)),
    a
  );
}
var Ie, Y;
function Le() {
  return (Le = e(() => {
    ((Ie = N()), g(), Pe(), H(), (Y = A()));
  }))();
}
function Re(e) {
  let t = (0, ze.c)(20),
    {
      className: n,
      profileId: r,
      photo: i,
      avatarName: o,
      compactAvatar: s,
    } = e,
    c = s !== void 0 && s,
    { accountId: l } = a(),
    ee;
  t[0] === i.url
    ? (ee = t[1])
    : ((ee = i.url === `` ? null : ge(i.url)), (t[0] = i.url), (t[1] = ee));
  let u = ee,
    d = l ?? ``,
    f;
  t[2] !== i.url || t[3] !== r || t[4] !== d
    ? ((f = [`business-profile`, d, r, i.url]),
      (t[2] = i.url),
      (t[3] = r),
      (t[4] = d),
      (t[5] = f))
    : (f = t[5]);
  let p;
  t[6] === u
    ? (p = t[7])
    : ((p = async () => ({
        kind: `available`,
        downloadUrl: u ?? ``,
        requestHeaders: u != null && ue(u) != null ? { [F]: `1` } : void 0,
      })),
      (t[6] = u),
      (t[7] = p));
  let m;
  t[8] !== f || t[9] !== p
    ? ((m = { cacheKey: f, useDownloadUrlAsImageSrc: !0, resolveAsset: p }),
      (t[8] = f),
      (t[9] = p),
      (t[10] = m))
    : (m = t[10]);
  let { src: h } = _e(u == null ? `` : i.id, m);
  if (o != null) {
    let e = c ? `circle` : `square`,
      n = c ? `md` : `lg`,
      r;
    return (
      t[11] !== o || t[12] !== h || t[13] !== e || t[14] !== n
        ? ((r = (0, Be.jsx)(we, {
            alt: ``,
            name: o,
            shape: e,
            src: h,
            size: n,
          })),
          (t[11] = o),
          (t[12] = h),
          (t[13] = e),
          (t[14] = n),
          (t[15] = r))
        : (r = t[15]),
      r
    );
  }
  let g;
  return (
    t[16] !== n || t[17] !== i.alt || t[18] !== h
      ? ((g =
          h == null
            ? null
            : (0, Be.jsx)(`img`, { className: n, src: h, alt: i.alt })),
        (t[16] = n),
        (t[17] = i.alt),
        (t[18] = h),
        (t[19] = g))
      : (g = t[19]),
    g
  );
}
var ze, Be;
function Ve() {
  return (Ve = e(() => {
    ((ze = N()), I(), y(), Ce(), ve(), he(), be(), (Be = A()));
  }))();
}
function He(e) {
  let i = (0, Ze.c)(136),
    { manager: a, inDialog: o, children: c } = e,
    l = o !== void 0 && o,
    d = te(),
    f;
  i[0] === a.fields
    ? (f = i[1])
    : ((f = function (e) {
        return a.fields.find((t) => t.field_key === e)?.preview_value ?? null;
      }),
      (i[0] = a.fields),
      (i[1] = f));
  let p = f,
    m;
  i[2] !== a.profile || i[3] !== p
    ? ((m = p(`name`) || a.profile.display_name),
      (i[2] = a.profile),
      (i[3] = p),
      (i[4] = m))
    : (m = i[4]);
  let g = m,
    _;
  i[5] === p
    ? (_ = i[6])
    : ((_ = R(p(`category`), Oe)), (i[5] = p), (i[6] = _));
  let v = _,
    y;
  i[7] === p ? (y = i[8]) : ((y = R(p(`address`), V)), (i[7] = p), (i[8] = y));
  let b = y,
    x,
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    oe,
    M,
    N,
    P;
  if (
    i[9] !== b ||
    i[10] !== v ||
    i[11] !== c ||
    i[12] !== l ||
    i[13] !== d ||
    i[14] !== a.fields ||
    i[15] !== a.profile ||
    i[16] !== g ||
    i[17] !== p
  ) {
    let e = Te(p(`hours`)),
      o,
      f,
      m,
      _;
    if (i[33] !== a.fields || i[34] !== p) {
      let e = R(p(`photos`), De),
        t;
      (i[39] === p
        ? (t = i[40])
        : ((t = R(p(`cover`), De.element)), (i[39] = p), (i[40] = t)),
        (o = t));
      let n;
      (i[41] === p
        ? (n = i[42])
        : ((n = R(p(`logo`), De.element)), (i[41] = p), (i[42] = n)),
        (m = n));
      let r;
      (i[43] === a.fields
        ? (r = i[44])
        : ((r = a.fields.some(Je)), (i[43] = a.fields), (i[44] = r)),
        (f = !r));
      let s;
      (i[45] === o
        ? (s = i[46])
        : ((s = o == null ? [] : [o]), (i[45] = o), (i[46] = s)),
        (_ = [...s, ...(e?.filter((e) => e.id !== o?.id) ?? [])]),
        (i[33] = a.fields),
        (i[34] = p),
        (i[35] = o),
        (i[36] = f),
        (i[37] = m),
        (i[38] = _));
    } else ((o = i[35]), (f = i[36]), (m = i[37]), (_ = i[38]));
    let y = _,
      te;
    i[47] === b
      ? (te = i[48])
      : ((te =
          b == null
            ? null
            : [
                b.line1,
                b.line2,
                [b.city, b.region, b.postal_code].filter(qe).join(` `),
                b.country_code,
              ]
                .filter(Ke)
                .join(`, `)),
        (i[47] = b),
        (i[48] = te));
    let F = te,
      I;
    i[49] === p ? (I = i[50]) : ((I = p(`phone`)), (i[49] = p), (i[50] = I));
    let L = I,
      ce;
    i[51] === p ? (ce = i[52]) : ((ce = p(`email`)), (i[51] = p), (i[52] = ce));
    let le = ce,
      ue = p(`website`),
      fe;
    i[53] === p
      ? (fe = i[54])
      : ((fe = p(`description`)), (i[53] = p), (i[54] = fe));
    let pe = fe,
      he;
    i[55] === p
      ? (he = i[56])
      : ((he = R(p(`attributes`), Oe)), (i[55] = p), (i[56] = he));
    let ge = he,
      _e;
    i[57] === p
      ? (_e = i[58])
      : ((_e = R(p(`services`), Oe)), (i[57] = p), (i[58] = _e));
    let ve = _e,
      be = R(p(`social_links`), ke),
      xe = R(p(`action_links`), ke),
      Se = R(p(`faqs`), Ae),
      Ce = [
        { key: `reservation`, label: Z.reserve, href: p(`reservation_url`) },
        {
          key: `directions`,
          label: Z.directions,
          href: F
            ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(F)}`
            : null,
        },
        { key: `website`, label: Z.website, href: ue },
        { key: `phone`, label: Z.call, href: L ? `tel:${L}` : null },
        { key: `menu`, label: Z.menu, href: p(`menu_url`) },
        { key: `ordering`, label: Z.order, href: p(`ordering_url`) },
      ].filter(Ge),
      we;
    i[59] === d
      ? (we = i[60])
      : ((we = function (e) {
          let t = new Date(`2000-01-01T${e}:00Z`);
          return Number.isNaN(t.getTime())
            ? e
            : d.formatTime(t, {
                hour: `numeric`,
                minute: `2-digit`,
                timeZone: `UTC`,
              });
        }),
        (i[59] = d),
        (i[60] = we));
    let Ee = we,
      z = f ? `gap-3` : `gap-5`;
    (i[61] === z
      ? (O = i[62])
      : ((O = s(`flex min-w-0 flex-col pb-12`, z)), (i[61] = z), (i[62] = O)),
      i[63] !== o ||
      i[64] !== f ||
      i[65] !== m ||
      i[66] !== a.profile ||
      i[67] !== g
        ? ((k =
            f && (o != null || m != null)
              ? (0, X.jsxs)(`div`, {
                  className: `flex flex-col`,
                  children: [
                    o == null
                      ? null
                      : (0, X.jsx)(`div`, {
                          className: `relative flex h-36 w-full shrink-0 items-center justify-center overflow-hidden bg-surface-secondary/92`,
                          children: (0, X.jsx)(Re, {
                            className: `absolute inset-0 m-0 h-full w-full object-cover`,
                            profileId: a.profile.business_profile_id,
                            photo: o,
                          }),
                        }),
                    m == null
                      ? null
                      : (0, X.jsx)(`div`, {
                          className: `px-6`,
                          children: (0, X.jsx)(`div`, {
                            className: s(`relative`, o != null && `h-10`),
                            children: (0, X.jsx)(`div`, {
                              className:
                                o == null ? void 0 : `absolute bottom-0`,
                              children: (0, X.jsx)(Re, {
                                profileId: a.profile.business_profile_id,
                                photo: m,
                                avatarName: g,
                              }),
                            }),
                          }),
                        }),
                  ],
                })
              : null),
          (i[63] = o),
          (i[64] = f),
          (i[65] = m),
          (i[66] = a.profile),
          (i[67] = g),
          (i[68] = k))
        : (k = i[68]),
      i[69] !== d || i[70] !== f || i[71] !== a.profile || i[72] !== y
        ? ((A =
            !f && y.length > 0
              ? (0, X.jsx)(`div`, {
                  className: `flex h-80 snap-x snap-mandatory gap-1 overflow-x-auto`,
                  role: `region`,
                  tabIndex: 0,
                  "aria-label": d.formatMessage({
                    id: `businessProfiles.preview.photos`,
                    defaultMessage: `Business photos`,
                    description: `Accessible label for the horizontally scrollable business preview photos`,
                  }),
                  children: y.filter(We).map((e) =>
                    (0, X.jsx)(
                      Re,
                      {
                        className: `h-full w-80 shrink-0 snap-start object-cover`,
                        profileId: a.profile.business_profile_id,
                        photo: e,
                      },
                      e.id,
                    ),
                  ),
                })
              : null),
          (i[69] = d),
          (i[70] = f),
          (i[71] = a.profile),
          (i[72] = y),
          (i[73] = A))
        : (A = i[73]),
      i[74] !== f || i[75] !== y
        ? ((j =
            !f && y.length === 0
              ? (0, X.jsx)(ye, {
                  illustration: (0, X.jsx)(r, {}),
                  title: (0, X.jsx)(h, {
                    id: `businessProfiles.preview.noPhotos`,
                    defaultMessage: `No photos yet`,
                    description: `Empty state in the business profile preview when there are no photos`,
                  }),
                })
              : null),
          (i[74] = f),
          (i[75] = y),
          (i[76] = j))
        : (j = i[76]),
      (oe = `flex flex-col gap-5 px-6`));
    let B;
    i[77] !== f || i[78] !== m || i[79] !== a.profile || i[80] !== g
      ? ((B =
          !f && m != null
            ? (0, X.jsx)(Re, {
                profileId: a.profile.business_profile_id,
                photo: m,
                avatarName: g,
                compactAvatar: !0,
              })
            : null),
        (i[77] = f),
        (i[78] = m),
        (i[79] = a.profile),
        (i[80] = g),
        (i[81] = B))
      : (B = i[81]);
    let V;
    i[82] === g
      ? (V = i[83])
      : ((V = (0, X.jsx)(`h2`, {
          className: `text-heading-lg leading-tight font-medium break-words`,
          children: g,
        })),
        (i[82] = g),
        (i[83] = V));
    let H;
    i[84] === v
      ? (H = i[85])
      : ((H =
          v != null && v.length > 0
            ? (0, X.jsx)(`p`, {
                className: `text-base`,
                children: (0, X.jsx)(n, { value: v, type: `unit` }),
              })
            : null),
        (i[84] = v),
        (i[85] = H));
    let U;
    (i[86] !== V || i[87] !== H
      ? ((U = (0, X.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-1`,
          children: [V, H],
        })),
        (i[86] = V),
        (i[87] = H),
        (i[88] = U))
      : (U = i[88]),
      i[89] !== B || i[90] !== U
        ? ((M = (0, X.jsxs)(`div`, {
            className: `flex items-center gap-3`,
            children: [B, U],
          })),
          (i[89] = B),
          (i[90] = U),
          (i[91] = M))
        : (M = i[91]),
      i[92] !== Ce || i[93] !== l
        ? ((N =
            Ce.length > 0
              ? (0, X.jsx)(`div`, {
                  className: `flex gap-2 overflow-x-auto select-none`,
                  children: Ce.map((e, t) =>
                    e.href == null
                      ? null
                      : (0, X.jsx)(
                          me,
                          {
                            className: `flex h-9 shrink-0 cursor-interaction items-center justify-center rounded-full border px-4 text-sm leading-4 font-medium whitespace-nowrap select-none no-drag focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${t === 0 ? `border-transparent bg-primary-solid text-primary-solid hover:bg-text/80` : `border-default bg-transparent text-default hover:bg-primary-ghost-hover`}`,
                            href: e.href,
                            initiator: `external_link`,
                            openTarget: l ? `external-browser` : void 0,
                            children: (0, X.jsx)(h, { ...e.label }),
                          },
                          e.key,
                        ),
                  ),
                })
              : null),
          (i[92] = Ce),
          (i[93] = l),
          (i[94] = N))
        : (N = i[94]));
    let je =
        e != null && e.days.length > 0
          ? (0, X.jsxs)(`details`, {
              className: `group`,
              children: [
                (0, X.jsxs)(`summary`, {
                  className: `flex min-h-11 cursor-interaction list-none items-center gap-4 py-2 select-none`,
                  children: [
                    (0, X.jsx)(u, { asset: ae }),
                    (0, X.jsx)(`span`, {
                      className: `min-w-0 flex-1 text-base font-medium`,
                      children: (0, X.jsx)(h, { ...Z.hours }),
                    }),
                    (0, X.jsx)(ie, { className: `group-open:rotate-180` }),
                  ],
                }),
                (0, X.jsx)(`dl`, {
                  className: `flex flex-col gap-2 py-3`,
                  children: e.days.map((e) =>
                    (0, X.jsxs)(
                      `div`,
                      {
                        className: `flex justify-between gap-4 text-sm`,
                        children: [
                          (0, X.jsx)(`dt`, {
                            children: (0, X.jsx)(h, { ...Z[e.day] }),
                          }),
                          (0, X.jsx)(`dd`, {
                            className: `text-end`,
                            children: e.closed
                              ? (0, X.jsx)(h, { ...Z.closed })
                              : e.intervals.map((e, t) =>
                                  (0, X.jsx)(
                                    `div`,
                                    {
                                      children: (0, X.jsx)(h, {
                                        id: `businessProfiles.preview.hoursInterval`,
                                        defaultMessage: `{opens}–{closes}`,
                                        description: `A business opening and closing time, such as 9:00 AM–5:00 PM`,
                                        values: {
                                          opens: Ee(e.opens),
                                          closes: Ee(e.closes),
                                        },
                                      }),
                                    },
                                    t,
                                  ),
                                ),
                          }),
                        ],
                      },
                      e.day,
                    ),
                  ),
                }),
              ],
            })
          : null,
      W;
    i[95] === F
      ? (W = i[96])
      : ((W = F
          ? (0, X.jsx)(Ye, { icon: (0, X.jsx)(u, { asset: ne }), children: F })
          : null),
        (i[95] = F),
        (i[96] = W));
    let G;
    i[97] === L
      ? (G = i[98])
      : ((G = L
          ? (0, X.jsx)(Ye, { icon: (0, X.jsx)(u, { asset: t }), children: L })
          : null),
        (i[97] = L),
        (i[98] = G));
    let K;
    i[99] === le
      ? (K = i[100])
      : ((K = le
          ? (0, X.jsx)(Ye, { icon: (0, X.jsx)(se, {}), children: le })
          : null),
        (i[99] = le),
        (i[100] = K));
    let q;
    i[101] === p
      ? (q = i[102])
      : ((q = p(`delivery_policy`)
          ? (0, X.jsx)(Ye, {
              icon: (0, X.jsx)(u, { asset: ee }),
              children: (0, X.jsx)(Fe, {
                fieldKey: `delivery_policy`,
                value: p(`delivery_policy`),
              }),
            })
          : null),
        (i[101] = p),
        (i[102] = q));
    let J;
    (i[103] === p
      ? (J = i[104])
      : ((J = p(`returns_policy`)
          ? (0, X.jsx)(Ye, {
              icon: (0, X.jsx)(u, { asset: re }),
              children: (0, X.jsx)(Fe, {
                fieldKey: `returns_policy`,
                value: p(`returns_policy`),
              }),
            })
          : null),
        (i[103] = p),
        (i[104] = J)),
      i[105] !== je ||
      i[106] !== W ||
      i[107] !== G ||
      i[108] !== K ||
      i[109] !== q ||
      i[110] !== J
        ? ((P = (0, X.jsxs)(`div`, {
            className: `divide-y divide-border border-t border-default`,
            children: [je, W, G, K, q, J],
          })),
          (i[105] = je),
          (i[106] = W),
          (i[107] = G),
          (i[108] = K),
          (i[109] = q),
          (i[110] = J),
          (i[111] = P))
        : (P = i[111]),
      i[112] === pe
        ? (x = i[113])
        : ((x = pe
            ? (0, X.jsx)(Xe, {
                title: (0, X.jsx)(h, { ...Z.fromBusiness }),
                children: (0, X.jsx)(`p`, { children: pe }),
              })
            : null),
          (i[112] = pe),
          (i[113] = x)),
      (S = c),
      i[114] === ge
        ? (C = i[115])
        : ((C =
            ge != null && ge.length > 0
              ? (0, X.jsx)(Xe, {
                  title: (0, X.jsx)(h, { ...Z.attributes }),
                  children: (0, X.jsx)(n, { value: ge, type: `unit` }),
                })
              : null),
          (i[114] = ge),
          (i[115] = C)),
      i[116] === ve
        ? (w = i[117])
        : ((w =
            ve != null && ve.length > 0
              ? (0, X.jsx)(Xe, {
                  title: (0, X.jsx)(h, { ...Z.services }),
                  children: (0, X.jsx)(n, { value: ve, type: `unit` }),
                })
              : null),
          (i[116] = ve),
          (i[117] = w)),
      (T =
        be != null && be.length > 0
          ? (0, X.jsx)(Xe, {
              title: (0, X.jsx)(h, { ...Z.social }),
              children: (0, X.jsx)(`div`, {
                className: `flex flex-wrap gap-3`,
                children: be.map((e, t) =>
                  de(e.url)
                    ? (0, X.jsx)(
                        me,
                        {
                          href: e.url,
                          initiator: `external_link`,
                          openTarget: l ? `external-browser` : void 0,
                          underline: `always`,
                          children: e.label || e.url,
                        },
                        t,
                      )
                    : null,
                ),
              }),
            })
          : null),
      (E =
        xe != null && xe.length > 0
          ? (0, X.jsx)(Xe, {
              title: (0, X.jsx)(h, { ...Z.links }),
              children: (0, X.jsx)(`div`, {
                className: `flex flex-wrap gap-3`,
                children: xe.map((e, t) =>
                  de(e.url)
                    ? (0, X.jsx)(
                        me,
                        {
                          href: e.url,
                          initiator: `external_link`,
                          openTarget: l ? `external-browser` : void 0,
                          underline: `always`,
                          children: e.label || e.url,
                        },
                        t,
                      )
                    : null,
                ),
              }),
            })
          : null),
      (D =
        Se != null && Se.length > 0
          ? (0, X.jsx)(Xe, {
              title: (0, X.jsx)(h, { ...Z.faqs }),
              children: (0, X.jsx)(`dl`, {
                className: `flex flex-col gap-4`,
                children: Se.map(Ue),
              }),
            })
          : null),
      (i[9] = b),
      (i[10] = v),
      (i[11] = c),
      (i[12] = l),
      (i[13] = d),
      (i[14] = a.fields),
      (i[15] = a.profile),
      (i[16] = g),
      (i[17] = p),
      (i[18] = x),
      (i[19] = S),
      (i[20] = C),
      (i[21] = w),
      (i[22] = T),
      (i[23] = E),
      (i[24] = D),
      (i[25] = O),
      (i[26] = k),
      (i[27] = A),
      (i[28] = j),
      (i[29] = oe),
      (i[30] = M),
      (i[31] = N),
      (i[32] = P));
  } else
    ((x = i[18]),
      (S = i[19]),
      (C = i[20]),
      (w = i[21]),
      (T = i[22]),
      (E = i[23]),
      (D = i[24]),
      (O = i[25]),
      (k = i[26]),
      (A = i[27]),
      (j = i[28]),
      (oe = i[29]),
      (M = i[30]),
      (N = i[31]),
      (P = i[32]));
  let F;
  i[118] !== x ||
  i[119] !== S ||
  i[120] !== C ||
  i[121] !== w ||
  i[122] !== T ||
  i[123] !== E ||
  i[124] !== D ||
  i[125] !== oe ||
  i[126] !== M ||
  i[127] !== N ||
  i[128] !== P
    ? ((F = (0, X.jsxs)(`div`, {
        className: oe,
        children: [M, N, P, x, S, C, w, T, E, D],
      })),
      (i[118] = x),
      (i[119] = S),
      (i[120] = C),
      (i[121] = w),
      (i[122] = T),
      (i[123] = E),
      (i[124] = D),
      (i[125] = oe),
      (i[126] = M),
      (i[127] = N),
      (i[128] = P),
      (i[129] = F))
    : (F = i[129]);
  let I;
  return (
    i[130] !== O || i[131] !== k || i[132] !== A || i[133] !== j || i[134] !== F
      ? ((I = (0, X.jsxs)(`div`, { className: O, children: [k, A, j, F] })),
        (i[130] = O),
        (i[131] = k),
        (i[132] = A),
        (i[133] = j),
        (i[134] = F),
        (i[135] = I))
      : (I = i[135]),
    I
  );
}
function Ue(e, t) {
  return (0, X.jsxs)(
    `div`,
    {
      className: `flex flex-col gap-1`,
      children: [
        (0, X.jsx)(`dt`, { className: `font-medium`, children: e.question }),
        (0, X.jsx)(`dd`, { children: e.answer }),
      ],
    },
    t,
  );
}
function We(e) {
  return e.url !== ``;
}
function Ge(e) {
  return e.href && de(e.href);
}
function Ke(e) {
  return e !== ``;
}
function qe(e) {
  return e !== ``;
}
function Je(e) {
  return e.field_key === `address` || e.field_key === `hours`;
}
function Ye(e) {
  let t = (0, Ze.c)(7),
    { icon: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, X.jsx)(`span`, {
        className: `flex size-6 shrink-0 items-center justify-center`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, X.jsx)(`span`, {
        className: `min-w-0 flex-1 text-base font-medium select-text`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, X.jsxs)(`div`, {
          className: `flex min-h-11 items-center gap-4 py-2`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function Xe(e) {
  let t = (0, Ze.c)(7),
    { title: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, X.jsx)(`h3`, {
        className: `text-heading-md font-medium`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, X.jsx)(`div`, {
        className: `text-base leading-6 whitespace-pre-wrap`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, X.jsxs)(`section`, {
          className: `flex flex-col gap-2`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
var Ze, X, Z;
function Qe() {
  return (Qe = e(() => {
    ((Ze = N()),
      l(),
      j(),
      le(),
      f(),
      o(),
      w(),
      g(),
      pe(),
      b(),
      L(),
      fe(),
      he(),
      H(),
      Ve(),
      Le(),
      (X = A()),
      (Z = i({
        reserve: {
          id: `businessProfiles.preview.reserve`,
          defaultMessage: `Reserve`,
          description: `Business profile preview action to open the reservation website`,
        },
        directions: {
          id: `businessProfiles.preview.directions`,
          defaultMessage: `Get directions`,
          description: `Business profile preview action to open a map of the business address`,
        },
        website: {
          id: `businessProfiles.preview.website`,
          defaultMessage: `View website`,
          description: `Business profile preview action to open the business website`,
        },
        call: {
          id: `businessProfiles.preview.call`,
          defaultMessage: `Call`,
          description: `Business profile preview action to call the business`,
        },
        menu: {
          id: `businessProfiles.preview.menu`,
          defaultMessage: `View menu`,
          description: `Business profile preview action to open the menu`,
        },
        order: {
          id: `businessProfiles.preview.order`,
          defaultMessage: `Order online`,
          description: `Business profile preview action to order from the business`,
        },
        hours: {
          id: `businessProfiles.preview.hours`,
          defaultMessage: `Hours`,
          description: `Expandable business opening hours in the profile preview`,
        },
        closed: {
          id: `businessProfiles.preview.closed`,
          defaultMessage: `Closed`,
          description: `Business is closed for the day shown in the weekly schedule`,
        },
        monday: {
          id: `businessProfiles.preview.monday`,
          defaultMessage: `Monday`,
          description: `Weekday label in the business hours preview`,
        },
        tuesday: {
          id: `businessProfiles.preview.tuesday`,
          defaultMessage: `Tuesday`,
          description: `Weekday label in the business hours preview`,
        },
        wednesday: {
          id: `businessProfiles.preview.wednesday`,
          defaultMessage: `Wednesday`,
          description: `Weekday label in the business hours preview`,
        },
        thursday: {
          id: `businessProfiles.preview.thursday`,
          defaultMessage: `Thursday`,
          description: `Weekday label in the business hours preview`,
        },
        friday: {
          id: `businessProfiles.preview.friday`,
          defaultMessage: `Friday`,
          description: `Weekday label in the business hours preview`,
        },
        saturday: {
          id: `businessProfiles.preview.saturday`,
          defaultMessage: `Saturday`,
          description: `Weekday label in the business hours preview`,
        },
        sunday: {
          id: `businessProfiles.preview.sunday`,
          defaultMessage: `Sunday`,
          description: `Weekday label in the business hours preview`,
        },
        fromBusiness: {
          id: `businessProfiles.preview.fromBusiness`,
          defaultMessage: `From the business`,
          description: `Heading above the business owner's description in the profile preview`,
        },
        attributes: {
          id: `businessProfiles.preview.attributes`,
          defaultMessage: `Attributes`,
          description: `Heading above the business attributes in the profile preview`,
        },
        services: {
          id: `businessProfiles.preview.services`,
          defaultMessage: `Services`,
          description: `Heading above services offered by the business in the profile preview`,
        },
        social: {
          id: `businessProfiles.preview.social`,
          defaultMessage: `Social profiles`,
          description: `Heading above the business social media links in the profile preview`,
        },
        links: {
          id: `businessProfiles.preview.links`,
          defaultMessage: `More from the business`,
          description: `Heading above additional links from the business in the profile preview`,
        },
        faqs: {
          id: `businessProfiles.preview.faqs`,
          defaultMessage: `Frequently asked questions`,
          description: `Heading above the business questions and answers in the profile preview`,
        },
      })));
  }))();
}
function $e(e) {
  let t = (0, tt.c)(10),
    { error: n, onRetry: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = n instanceof M && [401, 403, 404].includes(n.status)),
      (t[0] = n),
      (t[1] = i));
  let a = i,
    o;
  t[2] === a
    ? (o = t[3])
    : ((o = a
        ? (0, Q.jsx)(h, {
            id: `businessProfiles.feeds.unavailable`,
            defaultMessage: `This feed isn’t available. Check that you’re an owner of the selected profile`,
            description: `An authenticated feed request was denied or the feed no longer exists; does not disclose another profile's data`,
          })
        : (0, Q.jsx)(h, {
            id: `businessProfiles.feeds.requestFailed`,
            defaultMessage: `Couldn’t complete the request. Try again`,
            description: `Recoverable error while managing a business profile's product feeds`,
          })),
      (t[2] = a),
      (t[3] = o));
  let s;
  t[4] === r
    ? (s = t[5])
    : ((s =
        r == null
          ? void 0
          : (0, Q.jsx)(h, {
              id: `businessProfiles.feeds.retry`,
              defaultMessage: `Try again`,
              description: `Retry a failed feed request`,
            })),
      (t[4] = r),
      (t[5] = s));
  let c;
  return (
    t[6] !== r || t[7] !== o || t[8] !== s
      ? ((c = (0, Q.jsx)(Se, {
          role: `alert`,
          type: `error`,
          content: o,
          primaryCtaText: s,
          onPrimaryCtaClick: r,
        })),
        (t[6] = r),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function et(e) {
  let t = (0, tt.c)(11),
    { cursor: n, nextCursor: r, isFetching: i, onNavigate: a } = e,
    o;
  t[0] !== n || t[1] !== i || t[2] !== a
    ? ((o =
        n == null
          ? null
          : (0, Q.jsx)(p, {
              color: `secondary`,
              disabled: i,
              onClick: () => a(null),
              children: (0, Q.jsx)(h, {
                id: `businessProfiles.feeds.firstPage`,
                defaultMessage: `First page`,
                description: `Return to the first page of feed or product results`,
              }),
            })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] !== i || t[5] !== r || t[6] !== a
    ? ((s =
        r == null
          ? null
          : (0, Q.jsx)(p, {
              color: `secondary`,
              disabled: i,
              onClick: () => a(r),
              children: (0, Q.jsx)(h, {
                id: `businessProfiles.feeds.nextPage`,
                defaultMessage: `Next page`,
                description: `Load the next authorized page of feed or product results`,
              }),
            })),
      (t[4] = i),
      (t[5] = r),
      (t[6] = a),
      (t[7] = s))
    : (s = t[7]);
  let c;
  return (
    t[8] !== o || t[9] !== s
      ? ((c = (0, Q.jsxs)(`div`, {
          className: `flex items-center gap-2`,
          children: [o, s],
        })),
        (t[8] = o),
        (t[9] = s),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
var tt, Q;
function nt() {
  return (nt = e(() => {
    ((tt = N()), g(), xe(), v(), oe(), (Q = A()));
  }))();
}
function rt(e) {
  let t = (0, it.c)(33),
    { children: n, preview: r, busy: i, completed: a, onExit: o } = e,
    c = i !== void 0 && i,
    l = a !== void 0 && a,
    ee = te(),
    [u, d] = (0, at.useState)(!1),
    f,
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(_, {})),
      (m = (0, $.jsx)(h, {
        id: `businessProfiles.feeds.businessBack`,
        defaultMessage: `ChatGPT for Business`,
        description: `Return from the file upload flow to the business manager`,
      })),
      (t[0] = f),
      (t[1] = m))
    : ((f = t[0]), (m = t[1]));
  let g;
  t[2] !== c || t[3] !== o
    ? ((g = (0, $.jsxs)(p, {
        color: `ghostActive`,
        size: `dialogGhost`,
        disabled: c,
        onClick: o,
        children: [f, m],
      })),
      (t[2] = c),
      (t[3] = o),
      (t[4] = g))
    : (g = t[4]);
  let v;
  t[5] !== l || t[6] !== u
    ? ((v = l
        ? null
        : (0, $.jsxs)(p, {
            className: `@5xl/business-editor:hidden`,
            color: `ghostSecondary`,
            size: `dialogGhost`,
            onClick: () => d(!u),
            "aria-pressed": u,
            children: [
              (0, $.jsx)(k, {}),
              (0, $.jsx)(h, {
                id: `businessProfiles.feeds.profilePreview`,
                defaultMessage: `Profile preview`,
                description: `Toggle the business profile preview on narrow screens`,
              }),
            ],
          })),
      (t[5] = l),
      (t[6] = u),
      (t[7] = v))
    : (v = t[7]);
  let y;
  t[8] !== g || t[9] !== v
    ? ((y = (0, $.jsxs)(`div`, {
        className: `absolute inset-x-3 top-3 flex items-center justify-between select-none`,
        children: [g, v],
      })),
      (t[8] = g),
      (t[9] = v),
      (t[10] = y))
    : (y = t[10]);
  let b;
  t[11] !== l || t[12] !== r || t[13] !== u
    ? ((b =
        u && !l
          ? (0, $.jsx)(`div`, {
              className: `p-6 @5xl/business-editor:hidden`,
              children: r,
            })
          : null),
      (t[11] = l),
      (t[12] = r),
      (t[13] = u),
      (t[14] = b))
    : (b = t[14]);
  let x;
  t[15] !== n || t[16] !== y || t[17] !== b
    ? ((x = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col overflow-y-auto`,
        children: [y, n, b],
      })),
      (t[15] = n),
      (t[16] = y),
      (t[17] = b),
      (t[18] = x))
    : (x = t[18]);
  let ne = l
      ? `order-first w-1/2 bg-surface-secondary`
      : `w-105 border-s border-default`,
    S;
  t[19] === ne
    ? (S = t[20])
    : ((S = s(
        `hidden h-full shrink-0 overflow-y-auto @5xl/business-editor:block`,
        ne,
      )),
      (t[19] = ne),
      (t[20] = S));
  let C;
  t[21] === ee
    ? (C = t[22])
    : ((C = ee.formatMessage({
        id: `businessProfiles.feeds.previewPanel`,
        defaultMessage: `Business profile preview`,
        description: `Business profile preview shown beside product file upload`,
      })),
      (t[21] = ee),
      (t[22] = C));
  let w;
  t[23] !== l || t[24] !== r
    ? ((w = l
        ? (0, $.jsx)(`div`, {
            inert: !0,
            className: `mx-auto w-full max-w-sm overflow-hidden rounded-3xl opacity-30`,
            children: r,
          })
        : r),
      (t[23] = l),
      (t[24] = r),
      (t[25] = w))
    : (w = t[25]);
  let T;
  t[26] !== S || t[27] !== C || t[28] !== w
    ? ((T = (0, $.jsx)(`aside`, {
        className: S,
        "aria-label": C,
        children: w,
      })),
      (t[26] = S),
      (t[27] = C),
      (t[28] = w),
      (t[29] = T))
    : (T = t[29]);
  let re;
  return (
    t[30] !== T || t[31] !== x
      ? ((re = (0, $.jsxs)(`div`, {
          className: `@container/business-editor relative flex h-full min-h-0 w-full overflow-hidden bg-surface text-default`,
          children: [x, T],
        })),
        (t[30] = T),
        (t[31] = x),
        (t[32] = re))
      : (re = t[32]),
    re
  );
}
var it, at, $;
function ot() {
  return (ot = e(() => {
    ((it = N()), w(), (at = O()), g(), v(), L(), ($ = A()));
  }))();
}
export {
  Te as C,
  Ee as S,
  Ae as _,
  nt as a,
  De as b,
  Fe as c,
  q as d,
  Ne as f,
  Oe as g,
  V as h,
  $e as i,
  Le as l,
  Pe as m,
  ot as n,
  He as o,
  J as p,
  et as r,
  Qe as s,
  rt as t,
  Me as u,
  z as v,
  R as w,
  H as x,
  ke as y,
};
//# sourceMappingURL=setup-layout-8dc29eda19cd.js.map
