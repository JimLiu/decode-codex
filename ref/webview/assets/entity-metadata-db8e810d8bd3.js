import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  GJt as n,
  HMt as r,
  Hpt as i,
  KJt as a,
  ME as o,
  NE as s,
  Nin as c,
  O5t as l,
  Oin as u,
  PE as d,
  Upt as f,
  WMt as ee,
  ZRt as p,
  a9t as m,
  cC as te,
  cdn as h,
  cfn as g,
  eln as _,
  ezt as ne,
  f7t as re,
  ikt as ie,
  ldn as v,
  m7t as ae,
  mkt as y,
  nE as oe,
  nMt as se,
  nzt as b,
  o9t as x,
  oC as S,
  oMt as C,
  pC as w,
  rE as T,
  sfn as E,
  vYt as D,
  y7t as ce,
} from "./app-shared-122c56612a72.js";
import {
  Akn as O,
  Ckn as k,
  Ds as A,
  Es as j,
  FOn as M,
  IOn as N,
  Is as le,
  Kwn as P,
  Ls as F,
  Ovn as ue,
  Ts as I,
  Wxn as L,
  eyn as R,
  ks as z,
  kvn as B,
  qwn as de,
  tkn as fe,
  tyn as pe,
} from "./app-initial-69cd8dbddec5.js";
import { n as me, r as V } from "./chatgpt-ecosystem-widget-3680ccf27680.js";
import {
  c as H,
  f as U,
  i as W,
  l as G,
  n as K,
  s as q,
  t as he,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as J, r as ge, t as Y } from "./engagement-54cf2eb47ec4.js";
import {
  n as _e,
  r as ve,
} from "./chatgpt-ecosystem-widget-launch-4c14224201e0.js";
import {
  n as ye,
  t as be,
} from "./use-ecosystem-widget-launch-f5afeab9495b.js";
function X(e, n, r) {
  try {
    let {
        contentReferenceIndex: i,
        entityMetadata: a,
        provider: o,
        shownEvents: s,
        turnContext: c,
      } = r,
      l = c.contentReferenceMessageIds?.[i] ?? c.messageId,
      u = e.get(O, c.browserConversationId ?? c.conversationId);
    if (
      e.get(b) === ne ||
      (n === `shown` && u == null) ||
      l == null ||
      l.startsWith(`WEB:`)
    )
      return;
    let d = xe(r);
    if (n === `shown` && s.current.has(d)) return;
    let f = P(o?.launcherPayload?.appUri);
    (n === `clicked` &&
      r.presentation === `hover` &&
      t(e, q, {
        actionType: he.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
        linkType: G.CHATGPT_LINK_TYPE_LOCAL_BUSINESS_RESERVATION,
        linkAffordance: H.CHATGPT_LINK_AFFORDANCE_BUTTON,
        contentReferenceType: `map`,
        url: f ?? void 0,
        conversationId: u ?? void 0,
        messageId: l,
        assistantMessageId: l,
        turnOrdinal: Y(e, c.browserConversationId ?? c.conversationId, l),
        parentContext: {
          entityId: P(a.entity_data?.id) ?? void 0,
          entityCategory: `local_business`,
          messageId: l,
        },
        surfaceLocation: K.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
      }),
      t(e, A, {
        eventType:
          n === `shown`
            ? j.CHATGPT_CONTENT_REFERENCE_EVENT_TYPE_BUSINESS_CTA_SHOWN
            : j.CHATGPT_CONTENT_REFERENCE_EVENT_TYPE_BUSINESS_CTA_CLICKED,
        action:
          n === `shown`
            ? I.CHATGPT_CONTENT_REFERENCE_ACTION_SHOW
            : I.CHATGPT_CONTENT_REFERENCE_ACTION_CLICK,
        conversationId: u ?? void 0,
        messageId: l,
        contentReferenceType:
          r.presentation === `hover` ? `map` : `entity_metadata`,
        businessId: P(a.entity_data?.id) ?? void 0,
        ctaType: `reserve`,
        linkType: `local_business_reservation`,
        ctaSurface: Se(r),
        sectionLocation: `response`,
        connectorId: f == null ? void 0 : M(void 0, f)?.connectorId,
      }),
      n === `shown` && s.current.add(d));
  } catch {}
}
function xe(e) {
  let {
    contentReferenceIndex: t,
    entityMetadata: n,
    provider: r,
    reservationWebsiteUrl: i,
    turnContext: a,
  } = e;
  return m([
    a.browserConversationId ?? a.conversationId,
    a.contentReferenceMessageIds?.[t] ?? a.messageId,
    P(n.entity_data?.id),
    Se(e),
    r?.provider,
    P(r?.provider_restaurant_id),
    P(r?.launcherPayload?.appUri),
    r?.launcherPayload?.toolInput,
    i,
  ]);
}
function Se(e) {
  return e.presentation === `hover`
    ? `map_card`
    : e.entityMetadata.layout === `two-lines`
      ? `business_metadata`
      : `business_sidebar`;
}
function Ce() {
  return (Ce = e(() => {
    (z(), U(), x(), p(), N(), L(), J());
  }))();
}
function we(e) {
  let t = (0, Z.c)(61),
    {
      children: r,
      contentReferenceIndex: i,
      onReservationPickerOpenChange: a,
      presentation: u,
      reference: d,
      turnContext: p,
    } = e,
    m = u === void 0 ? `metadata` : u,
    h = ae(n),
    g = ce(ie),
    _ = (0, Q.useRef)(new Set()),
    ne = (0, Q.useContext)(le),
    re = ee(`2673474834`),
    v = fe(d),
    y;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = ue()), (t[0] = y))
    : (y = t[0]);
  let b = ee(y),
    x;
  t[1] !== g || t[2] !== b
    ? ((x = (e) => g != null && b && e.launcherPayload != null),
      (t[1] = g),
      (t[2] = b),
      (t[3] = x))
    : (x = t[3]);
  let S = (v?.entity_data?.reservation_providers ?? []).filter(x),
    C;
  t[4] !== i || t[5] !== h || t[6] !== p
    ? ((C = {
        launch: (e) => {
          let t = p.browserConversationId ?? p.conversationId;
          if (f(t))
            throw Error(
              `Wait for this conversation to finish saving, then try again.`,
            );
          return ve({
            scope: h,
            hostId: p.hostId,
            chatGptConversationId: t,
            payload: e,
            sourceMessageId: p.contentReferenceMessageIds?.[i] ?? p.messageId,
          });
        },
        onError: Te,
      }),
      (t[4] = i),
      (t[5] = h),
      (t[6] = p),
      (t[7] = C))
    : (C = t[7]);
  let w = ye(C);
  if (
    v == null ||
    v.layout === `one-line` ||
    p.shouldBlockExternalEgress ||
    ne === `restricted`
  ) {
    let e;
    return (
      t[8] === r
        ? (e = t[9])
        : ((e = r?.(null) ?? null), (t[8] = r), (t[9] = e)),
      e
    );
  }
  let T =
      g != null && m !== `hover` && S.length === 0 && re
        ? Oe(v.entity_data?.reservation_providers)
        : null,
    E = P(v.metadata?.map_url),
    D = P(v.entity_data?.website_url),
    O = P(v.entity_data?.phone),
    k = S.length > 0 || T != null,
    A = O != null && !(k && E != null && D != null),
    j = Number(k) + Number(E != null) + Number(D != null) + Number(A);
  if (j === 0 || (v.layout === `two-lines` && j <= 1)) {
    let e;
    return (
      t[10] === r
        ? (e = t[11])
        : ((e = r?.(null) ?? null), (t[10] = r), (t[11] = e)),
      e
    );
  }
  let M = {
      contentReferenceIndex: i,
      entityMetadata: v,
      reservationWebsiteUrl: T,
      shownEvents: _,
      turnContext: p,
      presentation: m,
    },
    N = (e) => {
      let t = p.contentReferenceMessageIds?.[i] ?? p.messageId;
      ge(h, {
        actionType: he.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
        entityAffordance: e,
        entityId: P(v.entity_data?.id) ?? void 0,
        entityCategory: v.entity_type,
        messageId: t,
        assistantMessageId: t,
        conversationId: p.browserConversationId ?? p.conversationId,
        contentReferenceStartIndex: se(de(d.start_idx)),
        contentReferenceType: m === `hover` ? `entity` : v.type,
        surfaceLocation: (
          m === `hover`
            ? p.conversationType !== `sidebar`
            : v.layout === `two-lines`
        )
          ? K.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE
          : K.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR,
        isGenui: !1,
      });
    },
    F = (e, t) => {
      (m !== `hover` && N(t),
        X(h, `clicked`, { ...M, provider: e }),
        m === `hover` && oe(),
        w.launch(e.launcherPayload));
    },
    I = (e, t, n) => {
      (N(n),
        pe({
          event: e,
          href: t,
          initiator: `markdown_link_click`,
          originHostId: p.hostId,
        }));
    },
    L = null;
  if (S.length > 1) {
    let e = j >= 2 ? `primary` : `outlineSurface`,
      n = m === `hover` ? `cardAction` : `dialog`,
      r;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(c, {
          id: `chatgpt.entityMetadata.reserve`,
          defaultMessage: `Reserve`,
          description: `Action label for making a reservation at a local business`,
        })),
        (t[12] = r))
      : (r = t[12]);
    let i;
    (t[13] !== e || t[14] !== n
      ? ((i = (0, $.jsx)(o, {
          className: `flex-auto justify-center`,
          color: e,
          radius: `full`,
          size: n,
          children: r,
        })),
        (t[13] = e),
        (t[14] = n),
        (t[15] = i))
      : (i = t[15]),
      (L = (0, $.jsx)(De, {
        onReservationPickerOpenChange: a,
        onOpenChange: (e) => {
          e && m !== `hover` && N(W.CHATGPT_ENTITY_AFFORDANCE_RESERVE);
        },
        triggerButton: i,
        children: S.map((e, t) =>
          (0, $.jsxs)(
            te.Item,
            {
              onClick: () => F(e, W.CHATGPT_ENTITY_AFFORDANCE_RESERVE_PROVIDER),
              children: [
                (0, $.jsx)(Ee, { ...M, provider: e }),
                ke(e) ??
                  (0, $.jsx)(c, {
                    id: `chatgpt.entityMetadata.reservationProvider`,
                    defaultMessage: `Reservation`,
                    description: `Fallback label for a reservation provider when its name is unavailable`,
                  }),
              ],
            },
            `${e.provider ?? `reservation`}-${String(t)}`,
          ),
        ),
      })));
  } else if (S[0] != null) {
    let e = j >= 2 ? `primary` : `outlineSurface`,
      n = m === `hover` ? `cardAction` : `dialog`,
      r = () => F(S[0], W.CHATGPT_ENTITY_AFFORDANCE_RESERVE),
      i;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(c, {
          id: `chatgpt.entityMetadata.reserve`,
          defaultMessage: `Reserve`,
          description: `Action label for making a reservation at a local business`,
        })),
        (t[16] = i))
      : (i = t[16]);
    let a;
    (t[17] !== e || t[18] !== n || t[19] !== r
      ? ((a = (0, $.jsx)(o, {
          className: `flex-auto justify-center`,
          color: e,
          radius: `full`,
          size: n,
          onClick: r,
          children: i,
        })),
        (t[17] = e),
        (t[18] = n),
        (t[19] = r),
        (t[20] = a))
      : (a = t[20]),
      (L = a));
  } else if (T != null) {
    let e = j >= 2 ? `primary` : `outlineSurface`,
      n = m === `hover` ? `cardAction` : `dialog`,
      r = (e) => {
        (X(h, `clicked`, { ...M, provider: null }),
          I(e, T, W.CHATGPT_ENTITY_AFFORDANCE_RESERVE));
      },
      i;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(c, {
          id: `chatgpt.entityMetadata.reserveWebsite`,
          defaultMessage: `Reserve`,
          description: `Action label for opening a local business reservation website`,
        })),
        (t[21] = i))
      : (i = t[21]);
    let a;
    (t[22] !== e || t[23] !== n || t[24] !== r
      ? ((a = (0, $.jsx)(o, {
          className: `flex-auto justify-center`,
          color: e,
          radius: `full`,
          size: n,
          onClick: r,
          children: i,
        })),
        (t[22] = e),
        (t[23] = n),
        (t[24] = r),
        (t[25] = a))
      : (a = t[25]),
      (L = a));
  }
  let R =
      L == null
        ? null
        : (0, $.jsxs)($.Fragment, {
            children: [
              L,
              k && S.length <= 1
                ? (0, $.jsx)(Ee, { ...M, provider: S[0] ?? null })
                : null,
            ],
          }),
    z;
  t[26] !== k || t[27] !== E || t[28] !== I || t[29] !== j
    ? ((z =
        E == null
          ? null
          : (0, $.jsx)(o, {
              className: `flex-auto justify-center`,
              color: !k && j >= 2 ? `primary` : `outlineSurface`,
              radius: `full`,
              size: `dialog`,
              onClick: (e) => I(e, E, W.CHATGPT_ENTITY_AFFORDANCE_DIRECTIONS),
              children: (0, $.jsx)(c, {
                id: `chatgpt.entityMetadata.directions`,
                defaultMessage: `Directions`,
                description: `Action label for opening directions to a local business`,
              }),
            })),
      (t[26] = k),
      (t[27] = E),
      (t[28] = I),
      (t[29] = j),
      (t[30] = z))
    : (z = t[30]);
  let B;
  t[31] !== k || t[32] !== E || t[33] !== I || t[34] !== j || t[35] !== D
    ? ((B =
        D == null
          ? null
          : (0, $.jsx)(o, {
              className: `flex-auto justify-center`,
              color: !k && E == null && j >= 2 ? `primary` : `outlineSurface`,
              radius: `full`,
              size: `dialog`,
              onClick: (e) => I(e, D, W.CHATGPT_ENTITY_AFFORDANCE_WEBSITE),
              children: (0, $.jsx)(c, {
                id: `chatgpt.entityMetadata.website`,
                defaultMessage: `Website`,
                description: `Action label for opening a local business website`,
              }),
            })),
      (t[31] = k),
      (t[32] = E),
      (t[33] = I),
      (t[34] = j),
      (t[35] = D),
      (t[36] = B))
    : (B = t[36]);
  let V;
  t[37] !== I || t[38] !== O || t[39] !== A
    ? ((V = A
        ? (0, $.jsx)(s, {
            className: `flex-auto justify-center`,
            color: `outlineSurface`,
            href: `tel:${O}`,
            radius: `full`,
            size: `dialog`,
            onClick: (e) => I(e, `tel:${O}`, W.CHATGPT_ENTITY_AFFORDANCE_CALL),
            children: (0, $.jsx)(c, {
              id: `chatgpt.entityMetadata.call`,
              defaultMessage: `Call`,
              description: `Action label for calling a local business`,
            }),
          })
        : null),
      (t[37] = I),
      (t[38] = O),
      (t[39] = A),
      (t[40] = V))
    : (V = t[40]);
  let H;
  t[41] !== R || t[42] !== z || t[43] !== B || t[44] !== V
    ? ((H = (0, $.jsxs)(`div`, {
        className: `mt-3 flex min-w-0 flex-wrap gap-2 select-none`,
        children: [R, z, B, V],
      })),
      (t[41] = R),
      (t[42] = z),
      (t[43] = B),
      (t[44] = V),
      (t[45] = H))
    : (H = t[45]);
  let U = H,
    G;
  t[46] !== U || t[47] !== r || t[48] !== R
    ? ((G = r ? r(R) : U), (t[46] = U), (t[47] = r), (t[48] = R), (t[49] = G))
    : (G = t[49]);
  let q;
  t[50] !== w.close ||
  t[51] !== w.dialog ||
  t[52] !== p.browserConversationId ||
  t[53] !== p.conversationId ||
  t[54] !== p.hostId
    ? ((q =
        w.dialog == null
          ? null
          : (0, $.jsx)(me, {
              conversationId: l(p.browserConversationId ?? p.conversationId),
              hostId: p.hostId,
              onClose: w.close,
              state: w.dialog,
            })),
      (t[50] = w.close),
      (t[51] = w.dialog),
      (t[52] = p.browserConversationId),
      (t[53] = p.conversationId),
      (t[54] = p.hostId),
      (t[55] = q))
    : (q = t[55]);
  let J;
  t[56] === q
    ? (J = t[57])
    : ((J = (0, $.jsx)($.Fragment, { children: q })), (t[56] = q), (t[57] = J));
  let Y;
  return (
    t[58] !== J || t[59] !== G
      ? ((Y = (0, $.jsxs)($.Fragment, { children: [G, J] })),
        (t[58] = J),
        (t[59] = G),
        (t[60] = Y))
      : (Y = t[60]),
    Y
  );
}
function Te(e) {
  v.error(`ChatGPT entity reservation launch failed`, {
    safe: {},
    sensitive: { error: e },
  });
}
function Ee(e) {
  let t = (0, Z.c)(12),
    r = ae(n),
    i;
  t[0] === e ? (i = t[1]) : ((i = xe(e)), (t[0] = e), (t[1] = i));
  let a = i,
    o = e.turnContext.trackShownImpressions !== !1,
    s;
  t[2] === e
    ? (s = t[3])
    : ((s = (t) => {
        X(t, `shown`, e);
      }),
      (t[2] = e),
      (t[3] = s));
  let c = (0, Q.useEffectEvent)(s),
    l;
  t[4] !== c || t[5] !== r || t[6] !== o
    ? ((l = () => {
        if (o) return r.watch((e) => c(e));
      }),
      (t[4] = c),
      (t[5] = r),
      (t[6] = o),
      (t[7] = l))
    : (l = t[7]);
  let u;
  return (
    t[8] !== a || t[9] !== r || t[10] !== o
      ? ((u = [r, a, o]), (t[8] = a), (t[9] = r), (t[10] = o), (t[11] = u))
      : (u = t[11]),
    (0, Q.useLayoutEffect)(l, u),
    null
  );
}
function De(e) {
  let t = (0, Z.c)(15),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ onReservationPickerOpenChange: r, onOpenChange: n, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a;
  t[4] === r
    ? (a = t[5])
    : ((a = () => {
        r?.(!1);
      }),
      (t[4] = r),
      (t[5] = a));
  let o = (0, Q.useEffectEvent)(a),
    s;
  t[6] === o ? (s = t[7]) : ((s = () => () => o()), (t[6] = o), (t[7] = s));
  let c;
  (t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = []), (t[8] = c))
    : (c = t[8]),
    (0, Q.useLayoutEffect)(s, c));
  let l;
  t[9] !== n || t[10] !== r
    ? ((l = (e) => {
        (r?.(e), n?.(e));
      }),
      (t[9] = n),
      (t[10] = r),
      (t[11] = l))
    : (l = t[11]);
  let u;
  return (
    t[12] !== i || t[13] !== l
      ? ((u = (0, $.jsx)(S, { ...i, onOpenChange: l })),
        (t[12] = i),
        (t[13] = l),
        (t[14] = u))
      : (u = t[14]),
    u
  );
}
function Oe(e) {
  for (let t of e ?? []) {
    let e = P(t.provider_reservation_url);
    if (e != null) return e;
  }
  return null;
}
function ke(e) {
  return (
    P(e.provider_name) ?? (e.provider == null ? null : (Ae[e.provider] ?? null))
  );
}
var Z, Q, $, Ae;
function je() {
  return (je = e(() => {
    ((Z = E()),
      U(),
      C(),
      re(),
      D(),
      k(),
      (Q = g()),
      u(),
      y(),
      d(),
      w(),
      R(),
      T(),
      B(),
      F(),
      a(),
      r(),
      h(),
      V(),
      _e(),
      i(),
      J(),
      be(),
      Ce(),
      ($ = _()),
      (Ae = { opentable: `OpenTable`, resy: `Resy`, yelp: `Yelp` }));
  }))();
}
export { je as n, we as t };
//# sourceMappingURL=entity-metadata-db8e810d8bd3.js.map
