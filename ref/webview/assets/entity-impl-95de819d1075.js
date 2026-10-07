const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./entity-metadata-afb988ef3dbd.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./entity-metadata-db8e810d8bd3.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./chatgpt-ecosystem-widget-3680ccf27680.js",
      "./mcp-sandbox-rpc-19a7a68f39a9.js",
      "./load-account-linking-6b9be3190a5b.js",
      "./chatgpt_finance-6f5d98dfb009.js",
      "./widget-94a87e9874c1.js",
      "./mcp-app-host-styles-c4dc136c9e91.js",
      "./sandbox-origin-9d63362e01e9.js",
      "./resource-27ea7383abad.js",
      "./mcp-sandbox-element-c1a8ef489f77.js",
      "./mcp-app-follow-up-confirmation-dialog-e1b5ad0e23a5.js",
      "./observe-layout-motion-676fc3410cc0.js",
      "./back-forward-navigation-buttons-6ab07ab47367.js",
      "./inline-height-de22080375ee.js",
      "./widget-e4bfe9e3f201.css",
      "./frame-container-4dec2f67b6d3.js",
      "./open-button-5f6968470a3a.js",
      "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js",
      "./chatgpt-ecosystem-widget-resource-60da0e38a037.js",
      "./chatgpt_engagement-c4bdc2e975a1.js",
      "./engagement-54cf2eb47ec4.js",
      "./chatgpt-ecosystem-widget-launch-4c14224201e0.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./plugin-connected-account-links-adb50c29349b.js",
      "./use-ecosystem-widget-launch-f5afeab9495b.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $St as n,
  $un as r,
  Bdn as i,
  D$ as a,
  Gdn as o,
  Hcn as s,
  Hdn as c,
  Ldn as l,
  ME as ee,
  Oin as u,
  P$ as d,
  PE as f,
  QMt as te,
  QT as p,
  Qun as m,
  Rdn as h,
  Rin as g,
  TE as _,
  Ucn as v,
  XT as y,
  ZRt as b,
  _7t as x,
  cfn as S,
  eln as C,
  ezt as w,
  f7t as T,
  j7 as E,
  m7t as D,
  nE as O,
  nMt as k,
  nzt as A,
  oMt as j,
  rE as M,
  sfn as N,
  udn as P,
  vtt as F,
  wE as I,
} from "./app-shared-122c56612a72.js";
import {
  $at as L,
  Akn as R,
  Ckn as z,
  Gat as ne,
  Ir as B,
  Is as V,
  Jat as re,
  Ls as H,
  Wxn as U,
  XOn as ie,
  YOn as W,
  Zat as ae,
  qat as oe,
  ukn as se,
  zr as ce,
} from "./app-initial-69cd8dbddec5.js";
import { is as G, rs as le } from "./app-primary-1a9a7a89414a.js";
import { c as ue, s as de } from "./optimistic-metadata-b67f99d7f73f.js";
import {
  f as fe,
  i as pe,
  n as me,
  t as he,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as ge, t as K } from "./map.module-83918237c343.js";
import { n as _e, r as ve } from "./engagement-54cf2eb47ec4.js";
import { n as ye, t as be } from "./open-status-c9d5e9a64f37.js";
import { a as xe, i as Se, t as q } from "./metadata-5e12b335a2d7.js";
import { n as Ce, t as we } from "./preloaded-business-5775c8271d10.js";
import {
  n as Te,
  t as Ee,
} from "./open-chatgpt-entity-side-panel-21a2942d0fff.js";
function De(e) {
  let t = (0, Y.c)(113),
    {
      reservationAction: n,
      business: r,
      contextLabel: i,
      mapCarouselCard: a,
      mapLabel: o,
      notes: s,
      notesClassName: c,
      onOpenEntity: l,
      presentation: u,
      shouldBlockExternalEgress: d,
    } = e,
    f = u === void 0 ? `hover` : u,
    te = g(),
    p = (0, X.useContext)(V),
    m = !d && p !== `restricted`,
    h,
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w,
    T,
    E,
    D,
    O;
  if (
    t[0] !== m ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== te ||
    t[4] !== a?.hours_label ||
    t[5] !== a?.image_url ||
    t[6] !== a?.known_fields ||
    t[7] !== a?.label ||
    t[8] !== a?.rating_label ||
    t[9] !== a?.title ||
    t[10] !== o ||
    t[11] !== s ||
    t[12] !== l ||
    t[13] !== f
  ) {
    let e = a?.title?.trim() || r.name,
      n;
    t[27] !== a?.label || t[28] !== o
      ? ((n = a?.label?.trim() || o?.trim()),
        (t[27] = a?.label),
        (t[28] = o),
        (t[29] = n))
      : (n = t[29]);
    let c = n,
      u;
    t[30] === a?.rating_label
      ? (u = t[31])
      : ((u = a?.rating_label?.trim()), (t[30] = a?.rating_label), (t[31] = u));
    let d = u,
      p;
    (t[32] === a?.hours_label
      ? (p = t[33])
      : ((p = a?.hours_label?.trim()), (t[32] = a?.hours_label), (t[33] = p)),
      (_ = p));
    let g = a?.known_fields,
      k;
    (t[34] === s ? (k = t[35]) : ((k = s?.trim()), (t[34] = s), (t[35] = k)),
      (D = k));
    let A;
    t[36] !== r || t[37] !== g || t[38] !== d
      ? ((A = !d && (g == null || g.includes(`rating`)) ? r.rating : void 0),
        (t[36] = r),
        (t[37] = g),
        (t[38] = d),
        (t[39] = A))
      : (A = t[39]);
    let j = {
        ...r,
        rating: A,
        categories:
          !c && (g == null || g.includes(`category`)) ? r.categories : [],
      },
      M;
    (t[40] !== r || t[41] !== g
      ? ((M = g == null || g.includes(`price`) ? r.price_str : null),
        (t[40] = r),
        (t[41] = g),
        (t[42] = M))
      : (M = t[42]),
      (v = M));
    let N;
    (t[43] !== r || t[44] !== _ || t[45] !== g
      ? ((N =
          !!_ ||
          ((g == null || g.includes(`hours`)) &&
            (r.is_open != null || r.is_closed_permanently))),
        (t[43] = r),
        (t[44] = _),
        (t[45] = g),
        (t[46] = N))
      : (N = t[46]),
      (h = N));
    let P = W(a?.image_url ?? ``),
      F = [];
    (m && (F = P ? [P] : je(r)),
      (O = te.formatMessage(
        {
          id: `chatgpt.localBusiness.viewDetails`,
          defaultMessage: `View details for {name}`,
          description: `Accessible label for a local business preview button that opens the business details sidebar. The name is the business name`,
        },
        { name: e },
      )));
    let I = F.join(`\0`),
      L;
    (t[47] !== F || t[48] !== I
      ? ((L = (0, Z.jsx)(Ae, { imageUrls: F }, I)),
        (t[47] = F),
        (t[48] = I),
        (t[49] = L))
      : (L = t[49]),
      (E = L));
    let R;
    t[50] !== e || t[51] !== l || t[52] !== f
      ? ((R =
          f === `map-card`
            ? (0, Z.jsx)(`span`, {
                className: `line-clamp-1 text-size-chat-sm leading-tight font-medium`,
                children: e,
              })
            : (0, Z.jsx)(ee, {
                className: `text-start`,
                allowShrink: !0,
                color: `ghostMuted`,
                onClick: l,
                size: `inline`,
                title: e,
                children: (0, Z.jsx)(`span`, {
                  className: `truncate text-size-chat-sm leading-tight font-medium`,
                  children: e,
                }),
              })),
        (t[50] = e),
        (t[51] = l),
        (t[52] = f),
        (t[53] = R))
      : (R = t[53]);
    let z = R;
    ((C = `flex min-w-0 flex-1 flex-col gap-0`),
      t[54] === i
        ? (w = t[55])
        : ((w =
            i != null &&
            (0, Z.jsx)(`span`, {
              className: `line-clamp-1 text-size-chat-sm leading-tight text-secondary`,
              children: i,
            })),
          (t[54] = i),
          (t[55] = w)),
      (T = z),
      (S = `flex min-w-0 items-center text-sm leading-5`),
      t[56] === c
        ? (y = t[57])
        : ((y = c
            ? (0, Z.jsx)(
                `span`,
                { className: `min-w-0 truncate`, children: c },
                `label`,
              )
            : null),
          (t[56] = c),
          (t[57] = y)),
      t[58] === d
        ? (b = t[59])
        : ((b = d
            ? (0, Z.jsx)(
                `span`,
                { className: `min-w-0 truncate`, children: d },
                `rating`,
              )
            : null),
          (t[58] = d),
          (t[59] = b)),
      (x =
        j.rating != null || j.categories?.some(ke)
          ? (0, Z.jsx)(
              Se,
              {
                business: j,
                linkRating: f !== `map-card`,
                shouldBlockExternalEgress: !m,
              },
              `provider`,
            )
          : null),
      (t[0] = m),
      (t[1] = r),
      (t[2] = i),
      (t[3] = te),
      (t[4] = a?.hours_label),
      (t[5] = a?.image_url),
      (t[6] = a?.known_fields),
      (t[7] = a?.label),
      (t[8] = a?.rating_label),
      (t[9] = a?.title),
      (t[10] = o),
      (t[11] = s),
      (t[12] = l),
      (t[13] = f),
      (t[14] = h),
      (t[15] = _),
      (t[16] = v),
      (t[17] = y),
      (t[18] = b),
      (t[19] = x),
      (t[20] = S),
      (t[21] = C),
      (t[22] = w),
      (t[23] = T),
      (t[24] = E),
      (t[25] = D),
      (t[26] = O));
  } else
    ((h = t[14]),
      (_ = t[15]),
      (v = t[16]),
      (y = t[17]),
      (b = t[18]),
      (x = t[19]),
      (S = t[20]),
      (C = t[21]),
      (w = t[22]),
      (T = t[23]),
      (E = t[24]),
      (D = t[25]),
      (O = t[26]));
  let k;
  t[60] !== y || t[61] !== b || t[62] !== x
    ? ((k = [y, b, x].filter(J).map(Oe)),
      (t[60] = y),
      (t[61] = b),
      (t[62] = x),
      (t[63] = k))
    : (k = t[63]);
  let A;
  t[64] !== S || t[65] !== k
    ? ((A = (0, Z.jsx)(`span`, { className: S, children: k })),
      (t[64] = S),
      (t[65] = k),
      (t[66] = A))
    : (A = t[66]);
  let j;
  t[67] === v
    ? (j = t[68])
    : ((j = v
        ? (0, Z.jsx)(`span`, { className: `shrink-0`, children: v })
        : null),
      (t[67] = v),
      (t[68] = j));
  let M;
  t[69] !== h || t[70] !== v
    ? ((M =
        v && h
          ? (0, Z.jsx)(`span`, {
              className: `mx-1 shrink-0`,
              "aria-hidden": !0,
              children: Me,
            })
          : null),
      (t[69] = h),
      (t[70] = v),
      (t[71] = M))
    : (M = t[71]);
  let N;
  t[72] !== r || t[73] !== h || t[74] !== _
    ? ((N =
        h &&
        (0, Z.jsx)(`span`, {
          className: `min-w-0 truncate`,
          children: _ || (0, Z.jsx)(be, { business: r, showHourDetail: !1 }),
        })),
      (t[72] = r),
      (t[73] = h),
      (t[74] = _),
      (t[75] = N))
    : (N = t[75]);
  let P;
  t[76] !== j || t[77] !== M || t[78] !== N
    ? ((P = (0, Z.jsxs)(`span`, {
        className: `flex min-w-0 items-center text-sm leading-5`,
        children: [j, M, N],
      })),
      (t[76] = j),
      (t[77] = M),
      (t[78] = N),
      (t[79] = P))
    : (P = t[79]);
  let F;
  t[80] !== A || t[81] !== P || t[82] !== C || t[83] !== w || t[84] !== T
    ? ((F = (0, Z.jsxs)(`span`, { className: C, children: [w, T, A, P] })),
      (t[80] = A),
      (t[81] = P),
      (t[82] = C),
      (t[83] = w),
      (t[84] = T),
      (t[85] = F))
    : (F = t[85]);
  let I = F,
    L;
  t[86] !== m || t[87] !== c || t[88] !== D
    ? ((L = D
        ? (0, Z.jsx)(ce, {
            className: `min-w-0 text-secondary [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 ${c ?? `line-clamp-3`}`,
            externalResourcePolicy: m ? `allow` : `restricted`,
            textStyle: { kind: `small` },
            children: D,
          })
        : null),
      (t[86] = m),
      (t[87] = c),
      (t[88] = D),
      (t[89] = L))
    : (L = t[89]);
  let R = L;
  if (f === `map-card`) {
    let e;
    t[90] !== I || t[91] !== l || t[92] !== E || t[93] !== O
      ? ((e = (0, Z.jsxs)(`button`, {
          type: `button`,
          "aria-label": O,
          className: `flex w-full min-w-0 cursor-interaction gap-3 text-start select-none focus-visible:outline-2 focus-visible:outline-ring`,
          onClick: l,
          children: [E, I],
        })),
        (t[90] = I),
        (t[91] = l),
        (t[92] = E),
        (t[93] = O),
        (t[94] = e))
      : (e = t[94]);
    let n;
    return (
      t[95] !== R || t[96] !== e
        ? ((n = (0, Z.jsxs)(`div`, {
            className: `flex w-full min-w-0 flex-col gap-3 p-3 text-start text-default`,
            children: [e, R],
          })),
          (t[95] = R),
          (t[96] = e),
          (t[97] = n))
        : (n = t[97]),
      n
    );
  }
  let z;
  t[98] !== l || t[99] !== E || t[100] !== O
    ? ((z = (0, Z.jsx)(`button`, {
        type: `button`,
        "aria-label": O,
        className: `shrink-0 cursor-interaction rounded-xl focus-visible:outline-2 focus-visible:outline-ring`,
        onClick: l,
        children: E,
      })),
      (t[98] = l),
      (t[99] = E),
      (t[100] = O),
      (t[101] = z))
    : (z = t[101]);
  let ne;
  t[102] !== I || t[103] !== z
    ? ((ne = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 gap-3`,
        children: [z, I],
      })),
      (t[102] = I),
      (t[103] = z),
      (t[104] = ne))
    : (ne = t[104]);
  let B;
  t[105] !== m || t[106] !== r || t[107] !== n
    ? ((B = m
        ? (0, Z.jsx)(q, {
            business: r,
            presentation: `hover`,
            reservationAction: n,
          })
        : null),
      (t[105] = m),
      (t[106] = r),
      (t[107] = n),
      (t[108] = B))
    : (B = t[108]);
  let re;
  return (
    t[109] !== R || t[110] !== ne || t[111] !== B
      ? ((re = (0, Z.jsxs)(`div`, {
          className: `flex w-80 max-w-full min-w-0 flex-col gap-3 p-3 text-start text-default`,
          children: [ne, R, B],
        })),
        (t[109] = R),
        (t[110] = ne),
        (t[111] = B),
        (t[112] = re))
      : (re = t[112]),
    re
  );
}
function Oe(e, t) {
  return (0, Z.jsxs)(
    X.Fragment,
    {
      children: [
        t > 0 &&
          (0, Z.jsx)(`span`, {
            className: `mx-1 shrink-0`,
            "aria-hidden": !0,
            children: Me,
          }),
        e,
      ],
    },
    e.key,
  );
}
function J(e) {
  return e != null;
}
function ke(e) {
  return e.trim() && e !== `Point`;
}
function Ae(e) {
  let t = (0, Y.c)(3),
    { imageUrls: n } = e,
    [r, i] = (0, X.useState)(0),
    a = n[r],
    o;
  return (
    t[0] !== r || t[1] !== a
      ? ((o = (0, Z.jsx)(`span`, {
          className: `flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-text/10`,
          children: a
            ? (0, Z.jsx)(`img`, {
                alt: ``,
                className: `size-full object-cover`,
                src: a,
                onError: () => i(r + 1),
              })
            : (0, Z.jsx)(E, { className: `text-tertiary` }),
        })),
        (t[0] = r),
        (t[1] = a),
        (t[2] = o))
      : (o = t[2]),
    o
  );
}
function je(e) {
  let t = [e.image_url];
  return (
    e.reconciled_thumbnails?.length
      ? (t = e.reconciled_thumbnails.map((e) => e.image_url))
      : e.image_urls?.length && (t = [e.image_urls[0]]),
    Array.from(
      new Set(
        t.flatMap((e) => {
          let t = e ? W(e) : null;
          return t ? [t] : [];
        }),
      ),
    )
  );
}
var Y, X, Z, Me;
function Ne() {
  return (Ne = e(() => {
    ((Y = N()),
      (X = S()),
      u(),
      f(),
      F(),
      B(),
      ie(),
      H(),
      xe(),
      ye(),
      (Z = C()),
      (Me = `•`));
  }))();
}
function Pe(e, n, r, i, a, o) {
  try {
    let s = e.get(A);
    if (
      !s.isChatgptBrowserReplacement ||
      !s.logEventWithStatsig ||
      !e.get(t, `1950533395`) ||
      (n === `shown` && a.trackShownImpressions === !1) ||
      (n === `clicked` &&
        r.status === `loading` &&
        r.category !== `product_link`)
    )
      return;
    let c = Ie(r, i, a, e.get(R, a.conversationId) ?? void 0);
    if (!c.message_id || c.message_id.startsWith(`WEB:`)) return;
    if (n === `shown`) {
      let e = JSON.stringify(c);
      if (o.has(e)) return;
      o.add(e);
    }
    s.logEventWithStatsig(
      n === `shown`
        ? `entity_anchor_content_reference_shown`
        : `entity_anchor_content_reference_clicked`,
      c,
    );
  } catch {}
}
function Fe(e, t, n) {
  try {
    return JSON.stringify(Ie(e, t, n));
  } catch {
    return;
  }
}
function Ie(e, t, r, i) {
  let a = r.contentReferenceMessageIds?.[t] ?? r.messageId,
    o =
      r.contentReferenceMessageIds?.[t] == null
        ? t
        : r.contentReferenceMessageIds.slice(0, t).filter((e) => e === a)
            .length,
    s = n(e.metadata)?.location;
  return {
    message_id: a ?? ``,
    type: `entity`,
    content_reference_start_index: String(e.start_idx),
    entity_name: String(e.name),
    category: String(e.category),
    conversation_type: r.conversationType ?? `primary`,
    contentReferenceIndex: String(o),
    metadata_location: String(s ? String(s) : void 0),
    ...(i == null ? {} : { conversation_id: i }),
  };
}
function Le() {
  return (Le = e(() => {
    (b(), te(), U());
  }))();
}
var Re, ze;
function Be() {
  return (Be = e(() => {
    ((Re = `_inline_1fm20_1`), (ze = { inline: Re }));
  }))();
}
function Ve(e) {
  let n = (0, We.c)(119),
    {
      businessPreview: r,
      contentReferenceIndex: i,
      displayName: o,
      mapCarouselCard: c,
      mapContextLabel: l,
      mapLabel: ee,
      mapNotes: u,
      mapNotesClassName: d,
      onOpenEntity: f,
      previewPortalContainer: te,
      reference: p,
      turnContext: m,
      variant: h,
    } = e,
    _ = h === void 0 ? `inline` : h,
    v = D(a),
    b = g(),
    [x, S] = (0, Q.useState)(!1),
    C = (0, Q.useContext)(le),
    T = Ke.safeParse(p),
    E = m.contentReferenceMessageIds?.[i] ?? m.messageId,
    j;
  n[0] === p ? (j = n[1]) : ((j = se(p)), (n[0] = p), (n[1] = j));
  let M = j,
    N;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = new Set()), (n[2] = N))
    : (N = n[2]);
  let P = (0, Q.useRef)(N),
    F;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = new Set()), (n[3] = F))
    : (F = n[3]);
  let I = (0, Q.useRef)(F),
    R;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = []), (n[4] = R))
    : (R = n[4]);
  let z = (0, Q.useRef)(R),
    B = T.success
      ? (T.data.name ?? T.data.alt ?? T.data.prompt_text ?? M?.name)
      : void 0,
    V = T.success ? (T.data.category ?? M?.category ?? null) : null,
    H = T.success ? oe(T.data, V) : null,
    U = H ?? r,
    ie;
  n[5] !== H?.id || n[6] !== r || n[7] !== T.data || n[8] !== T.success
    ? ((ie = T.success
        ? (T.data.entity_data?.id ??
          T.data.entity_data?.business_id ??
          T.data.id ??
          H?.id ??
          ne.safeParse(r).data?.id)
        : void 0),
      (n[5] = H?.id),
      (n[6] = r),
      (n[7] = T.data),
      (n[8] = T.success),
      (n[9] = ie))
    : (ie = n[9]);
  let W = ie,
    ae = T.success && B != null && E != null,
    ce;
  n[10] !== i || n[11] !== p || n[12] !== m
    ? ((ce = Fe(p, i, m)), (n[10] = i), (n[11] = p), (n[12] = m), (n[13] = ce))
    : (ce = n[13]);
  let G = ce,
    ue = m.trackShownImpressions !== !1,
    fe;
  n[14] !== V ||
  n[15] !== T.data ||
  n[16] !== T.success ||
  n[17] !== E ||
  n[18] !== v ||
  n[19] !== m.browserConversationId ||
  n[20] !== m.conversationId ||
  n[21] !== m.conversationType
    ? ((fe = (e, t) => {
        if (!T.success || E == null) return;
        let n = {
          actionType: e,
          entityAffordance: pe.CHATGPT_ENTITY_AFFORDANCE_INLINE,
          entityId: t,
          entityCategory: V ?? void 0,
          messageId: E,
          assistantMessageId: E,
          conversationId: m.browserConversationId ?? m.conversationId,
          contentReferenceStartIndex: k(T.data.start_idx),
          contentReferenceType: `entity`,
          surfaceLocation:
            m.conversationType === `sidebar`
              ? me.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR
              : me.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
          isGenui: !1,
        };
        if (e === he.CHATGPT_ENGAGEMENT_ACTION_TYPE_HOVERED && v.get(A) === w) {
          z.current.push(n);
          return;
        }
        ve(v, n);
      }),
      (n[14] = V),
      (n[15] = T.data),
      (n[16] = T.success),
      (n[17] = E),
      (n[18] = v),
      (n[19] = m.browserConversationId),
      (n[20] = m.conversationId),
      (n[21] = m.conversationType),
      (n[22] = fe))
    : (fe = n[22]);
  let K = fe,
    _e;
  n[23] !== W ||
  n[24] !== i ||
  n[25] !== G ||
  n[26] !== K ||
  n[27] !== E ||
  n[28] !== p ||
  n[29] !== v ||
  n[30] !== m
    ? ((_e = (e) => {
        if (!E || E.startsWith(`WEB:`) || G == null) {
          z.current = [];
          return;
        }
        (e && Pe(v, `shown`, p, i, m, P.current),
          I.current.has(G) ||
            (I.current.add(G), K(he.CHATGPT_ENGAGEMENT_ACTION_TYPE_SHOWN, W)));
        for (let e of z.current.splice(0)) ve(v, e);
      }),
      (n[23] = W),
      (n[24] = i),
      (n[25] = G),
      (n[26] = K),
      (n[27] = E),
      (n[28] = p),
      (n[29] = v),
      (n[30] = m),
      (n[31] = _e))
    : (_e = n[31]);
  let ye = (0, Q.useEffectEvent)(_e),
    be;
  n[32] !== ae ||
  n[33] !== G ||
  n[34] !== ye ||
  n[35] !== v ||
  n[36] !== ue ||
  n[37] !== _
    ? ((be = () => {
        if (_ !== `inline` || !ae || G == null || !ue) return;
        let e = v.watch((e) => {
          let n = e.get(A);
          e.get(t, `1950533395`)
            ? n !== w && ye(n.isChatgptBrowserReplacement)
            : (z.current = []);
        });
        return () => {
          (e(), (z.current = []));
        };
      }),
      (n[32] = ae),
      (n[33] = G),
      (n[34] = ye),
      (n[35] = v),
      (n[36] = ue),
      (n[37] = _),
      (n[38] = be))
    : (be = n[38]);
  let xe;
  if (
    (n[39] !== ae ||
    n[40] !== G ||
    n[41] !== v ||
    n[42] !== ue ||
    n[43] !== m.conversationId ||
    n[44] !== _
      ? ((xe = [v, _, ae, G, ue, m.conversationId]),
        (n[39] = ae),
        (n[40] = G),
        (n[41] = v),
        (n[42] = ue),
        (n[43] = m.conversationId),
        (n[44] = _),
        (n[45] = xe))
      : (xe = n[45]),
    (0, Q.useLayoutEffect)(be, xe),
    !T.success || E == null || B == null)
  )
    return null;
  let Se;
  n[46] !== H ||
  n[47] !== r ||
  n[48] !== V ||
  n[49] !== i ||
  n[50] !== C ||
  n[51] !== T.data.entity_data?.business_id ||
  n[52] !== T.data.entity_data?.id ||
  n[53] !== T.data.extra_params ||
  n[54] !== T.data.id ||
  n[55] !== T.data.start_idx ||
  n[56] !== b.locale ||
  n[57] !== B ||
  n[58] !== K ||
  n[59] !== E ||
  n[60] !== f ||
  n[61] !== U ||
  n[62] !== p ||
  n[63] !== v ||
  n[64] !== m ||
  n[65] !== _
    ? ((Se = () => {
        (_ === `inline` && Pe(v, `clicked`, p, i, m, P.current), O(), f?.());
        let e =
            H ??
            ne.safeParse(r).data ??
            we({
              contentReferences: m.contentReferences.filter(
                (e, t) =>
                  m.contentReferenceMessageIds == null ||
                  m.contentReferenceMessageIds[t] === E,
              ),
              extraParams: T.data.extra_params ?? null,
            }),
          t = e != null && L(v, e, V) ? de(e) : void 0,
          n = {
            businessPreview: e ?? U,
            category: V,
            contentReferenceStartIndex: T.data.start_idx,
            entityId:
              T.data.entity_data?.id ??
              T.data.entity_data?.business_id ??
              T.data.id ??
              e?.id,
            extraParams: T.data.extra_params ?? null,
            locale: b.locale,
            messageId: E,
            query: B,
            shouldBlockExternalEgress: m.shouldBlockExternalEgress,
            sourceConversationId: m.conversationId,
          };
        if (
          (_ === `inline` &&
            K(he.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED, n.entityId),
          C != null)
        ) {
          C.openEntity(n, t);
          return;
        }
        Te(v, n, t);
      }),
      (n[46] = H),
      (n[47] = r),
      (n[48] = V),
      (n[49] = i),
      (n[50] = C),
      (n[51] = T.data.entity_data?.business_id),
      (n[52] = T.data.entity_data?.id),
      (n[53] = T.data.extra_params),
      (n[54] = T.data.id),
      (n[55] = T.data.start_idx),
      (n[56] = b.locale),
      (n[57] = B),
      (n[58] = K),
      (n[59] = E),
      (n[60] = f),
      (n[61] = U),
      (n[62] = p),
      (n[63] = v),
      (n[64] = m),
      (n[65] = _),
      (n[66] = Se))
    : (Se = n[66]);
  let q = Se;
  if (_ === `map-card` && U != null) {
    let e;
    return (
      n[67] !== q ||
      n[68] !== c ||
      n[69] !== l ||
      n[70] !== ee ||
      n[71] !== u ||
      n[72] !== d ||
      n[73] !== U ||
      n[74] !== m.shouldBlockExternalEgress
        ? ((e = (0, $.jsx)(De, {
            business: U,
            contextLabel: l,
            mapCarouselCard: c,
            mapLabel: ee,
            notes: u,
            notesClassName: d,
            onOpenEntity: q,
            presentation: `map-card`,
            shouldBlockExternalEgress: m.shouldBlockExternalEgress,
          })),
          (n[67] = q),
          (n[68] = c),
          (n[69] = l),
          (n[70] = ee),
          (n[71] = u),
          (n[72] = d),
          (n[73] = U),
          (n[74] = m.shouldBlockExternalEgress),
          (n[75] = e))
        : (e = n[75]),
      e
    );
  }
  let Ce;
  n[76] !== o || n[77] !== q || n[78] !== B || n[79] !== _
    ? ((Ce =
        _ === `map-marker`
          ? (0, $.jsx)(`button`, {
              className: s(
                ge.marker,
                `cursor-interaction focus-visible:ring-2 focus-visible:ring-ring`,
              ),
              type: `button`,
              "aria-label": B,
              onClick: q,
              children: o ?? B,
            })
          : (0, $.jsx)(`span`, {
              className: s(
                ze.inline,
                `focus-visible:ring-2 focus-visible:ring-ring`,
              ),
              role: `button`,
              tabIndex: 0,
              onClick: q,
              onKeyDown: He,
              children: o ?? B,
            })),
      (n[76] = o),
      (n[77] = q),
      (n[78] = B),
      (n[79] = _),
      (n[80] = Ce))
    : (Ce = n[80]);
  let Ee = Ce,
    Oe;
  n[81] !== W ||
  n[82] !== V ||
  n[83] !== o ||
  n[84] !== q ||
  n[85] !== B ||
  n[86] !== K ||
  n[87] !== u ||
  n[88] !== E ||
  n[89] !== U ||
  n[90] !== te ||
  n[91] !== p ||
  n[92] !== x ||
  n[93] !== Ee ||
  n[94] !== m.shouldBlockExternalEgress ||
  n[95] !== m.trackShownImpressions ||
  n[96] !== _
    ? ((Oe = (e) => {
        let t =
          U == null
            ? Ee
            : (0, $.jsx)(y, {
                interactive: !0,
                closeOnTriggerClick: !0,
                open: x ? !0 : void 0,
                delayDuration: _ === `map-marker` ? 200 : 150,
                side: `top`,
                sideOffset: 10,
                align: `center`,
                variant: `entityPreview`,
                portalContainer: te,
                onOpenChange: (e) => {
                  e &&
                    _ === `inline` &&
                    m.trackShownImpressions !== !1 &&
                    E !== `` &&
                    !E.startsWith(`WEB:`) &&
                    K(he.CHATGPT_ENGAGEMENT_ACTION_TYPE_HOVERED, W);
                },
                tooltipContent: (0, $.jsx)(De, {
                  reservationAction: e,
                  business: U,
                  notes: u,
                  onOpenEntity: q,
                  shouldBlockExternalEgress: m.shouldBlockExternalEgress,
                }),
                children: Ee,
              });
        return _ === `inline`
          ? (0, $.jsx)(Ue, {
              disabled: p.status === `loading` && V !== `product_link`,
              label: o ?? B,
              children: t,
            })
          : t;
      }),
      (n[81] = W),
      (n[82] = V),
      (n[83] = o),
      (n[84] = q),
      (n[85] = B),
      (n[86] = K),
      (n[87] = u),
      (n[88] = E),
      (n[89] = U),
      (n[90] = te),
      (n[91] = p),
      (n[92] = x),
      (n[93] = Ee),
      (n[94] = m.shouldBlockExternalEgress),
      (n[95] = m.trackShownImpressions),
      (n[96] = _),
      (n[97] = Oe))
    : (Oe = n[97]);
  let J = Oe;
  if (U == null) {
    let e;
    return (
      n[98] === J ? (e = n[99]) : ((e = J()), (n[98] = J), (n[99] = e)),
      e
    );
  }
  let ke;
  n[100] === J ? (ke = n[101]) : ((ke = J()), (n[100] = J), (n[101] = ke));
  let Ae = V === `restaurant` || V === `hotel` ? V : `local_business`,
    je;
  n[102] === U ? (je = n[103]) : ((je = re(U)), (n[102] = U), (n[103] = je));
  let Y;
  n[104] === je
    ? (Y = n[105])
    : ((Y = { map_url: je }), (n[104] = je), (n[105] = Y));
  let X;
  n[106] !== U || n[107] !== p || n[108] !== Ae || n[109] !== Y
    ? ((X = {
        ...p,
        type: `entity_metadata`,
        entity_type: Ae,
        entity_data: U,
        layout: `sidebar`,
        metadata: Y,
      }),
      (n[106] = U),
      (n[107] = p),
      (n[108] = Ae),
      (n[109] = Y),
      (n[110] = X))
    : (X = n[110]);
  let Z;
  n[111] !== i || n[112] !== J || n[113] !== X || n[114] !== m
    ? ((Z = (0, $.jsx)(Ge, {
        contentReferenceIndex: i,
        onReservationPickerOpenChange: S,
        presentation: `hover`,
        reference: X,
        turnContext: m,
        children: J,
      })),
      (n[111] = i),
      (n[112] = J),
      (n[113] = X),
      (n[114] = m),
      (n[115] = Z))
    : (Z = n[115]);
  let Me;
  return (
    n[116] !== ke || n[117] !== Z
      ? ((Me = (0, $.jsx)(Q.Suspense, { fallback: ke, children: Z })),
        (n[116] = ke),
        (n[117] = Z),
        (n[118] = Me))
      : (Me = n[118]),
    Me
  );
}
function He(e) {
  if (e.key === `Enter` || e.key === ` `) {
    if ((e.preventDefault(), e.key === ` ` && e.repeat)) return;
    e.currentTarget.click();
  }
}
function Ue(e) {
  let n = (0, We.c)(5),
    { children: r, disabled: i, label: a } = e,
    o = x(t, `1950533395`),
    s;
  return (
    n[0] !== r || n[1] !== i || n[2] !== o || n[3] !== a
      ? ((s = i || !o ? (0, $.jsx)(`span`, { children: a }) : r),
        (n[0] = r),
        (n[1] = i),
        (n[2] = o),
        (n[3] = a),
        (n[4] = s))
      : (s = n[4]),
    s
  );
}
var We, Q, $, Ge, Ke;
function qe() {
  return (qe = e(() => {
    ((We = N()),
      fe(),
      j(),
      v(),
      T(),
      z(),
      (Q = S()),
      u(),
      P(),
      I(),
      p(),
      M(),
      b(),
      d(),
      te(),
      G(),
      _e(),
      ae(),
      Ne(),
      ue(),
      Ce(),
      Ee(),
      Le(),
      K(),
      Be(),
      ($ = C()),
      r(),
      (Ge = _(
        async () =>
          (
            await m(
              async () => {
                let { ChatGptEntityMetadataActions: e } = await import(
                  `./entity-metadata-afb988ef3dbd.js`
                );
                return { ChatGptEntityMetadataActions: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
              ]),
              import.meta.url,
            )
          ).ChatGptEntityMetadataActions,
        {
          suspendToParent: !0,
          errorFallback: ({ children: e }) => e?.(null) ?? null,
        },
      )),
      (Ke = h({
        alt: c().trim().min(1).nullable().optional(),
        category: c().nullable().optional(),
        entity_data: h({
          id: c()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          business_id: c()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
        })
          .loose()
          .optional()
          .catch(void 0),
        extra_params: i(c(), o()).nullable().optional(),
        id: c()
          .trim()
          .min(1)
          .optional()
          .catch(void 0),
        name: c().trim().min(1).nullable().optional(),
        prompt_text: c().trim().min(1).nullable().optional(),
        start_idx: l()
          .int()
          .nonnegative()
          .optional()
          .catch(void 0),
      }).loose()));
  }))();
}
qe();
export { Ve as ChatGptEntityContentReference };
//# sourceMappingURL=entity-impl-95de819d1075.js.map
