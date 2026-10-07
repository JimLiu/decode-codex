import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  BMt as n,
  HMt as r,
  Hdn as i,
  KMt as a,
  Nin as o,
  Oin as s,
  QMt as c,
  Rdn as l,
  Rin as u,
  UMt as d,
  UPt as f,
  VMt as p,
  YPt as m,
  _7t as h,
  b7t as g,
  eln as _,
  f7t as v,
  ikt as y,
  lkt as b,
  m7t as x,
  mkt as S,
  sfn as C,
  udn as w,
  y7t as T,
} from "./app-shared-122c56612a72.js";
import {
  Wat as E,
  Zat as D,
  fot as O,
  lot as k,
  tot as A,
} from "./app-initial-69cd8dbddec5.js";
import { n as j, t as M } from "./link-copied-toast-6adfe4dfed19.js";
import { n as N, t as P } from "./entity-share-button-84a6728e26fb.js";
import {
  n as F,
  t as I,
} from "./saved-entity-folder-menu-action-78e6683b3d8d.js";
function L(e) {
  let t = z.safeParse({
    entity_key: e.entity_key ?? e.extra_params?.entity_key,
    entity_lookup_id: e.entity_lookup_id ?? e.extra_params?.entity_lookup_id,
  });
  return t.success ? t.data : null;
}
function R(e) {
  let t = L(e),
    n =
      t?.entity_lookup_id == null
        ? (e.extra_params ?? null)
        : { ...e.extra_params, ...t },
    r = B.safeParse(n ?? {}),
    i = r.success ? r.data : null,
    a = null;
  i?.entity_lookup_id == null
    ? i?.provider != null &&
      i.business_id != null &&
      (a = { namespace: i.provider, key: i.business_id })
    : (a = { namespace: `local_business`, key: i.entity_lookup_id });
  let o = E.pick({
      reconciled_thumbnails: !0,
      image_urls: !0,
      image_url: !0,
    }).safeParse(e),
    s = o.success ? o.data : null,
    c = s?.reconciled_thumbnails,
    l =
      c?.find((e) => e.image_url && e.obfuscated_provider === `image-places`)
        ?.image_url ??
      c?.find(
        (e) =>
          e.image_url &&
          e.obfuscated_provider !== `image-places` &&
          e.obfuscated_provider !== `yelp-feed`,
      )?.image_url ??
      s?.image_urls?.find((e) => e.length > 0) ??
      c?.find((e) => e.image_url && e.obfuscated_provider === `yelp-feed`)
        ?.image_url ??
      s?.image_url ??
      null;
  return {
    saved_target: {
      identity: a,
      sidebar_params: {
        name: e.name,
        category: e.category ?? `local_business`,
        extra_params: n,
        multi_message_mode: !0,
      },
    },
    display_data: { name: e.name, image_url: l },
  };
}
var z, B;
function V() {
  return (V = e(() => {
    (w(),
      D(),
      (z = l({
        entity_key: i().refine((e) => e.trim().length > 0),
        entity_lookup_id: i()
          .regex(/^lbe1_[A-Za-z0-9_-]{24}$/)
          .nullish(),
      })),
      (B = l({
        entity_lookup_id: i().trim().min(1).nullish(),
        provider: i().trim().min(1).nullish(),
        business_id: i().trim().min(1).nullish(),
      })));
  }))();
}
function H(e) {
  let t = (0, q.c)(24),
    {
      conversationId: n,
      messageId: r,
      place: i,
      shouldBlockExternalEgress: a,
      surface: o,
      onOpenLibrary: s,
      sharedEntityId: c,
      allowSavedEntitiesLayerFallback: l,
    } = e,
    u = l !== void 0 && l,
    d = T(y),
    f = T(b);
  if (i == null || d == null || a) return null;
  let p;
  t[0] === i
    ? (p = t[1])
    : ((p = JSON.stringify(R(i).saved_target)), (t[0] = i), (t[1] = p));
  let m;
  t[2] !== u ||
  t[3] !== n ||
  t[4] !== r ||
  t[5] !== s ||
  t[6] !== i ||
  t[7] !== o ||
  t[8] !== p
    ? ((m = (0, J.jsx)(
        K,
        {
          conversationId: n,
          messageId: r,
          place: i,
          surface: o,
          allowSavedEntitiesLayerFallback: u,
          onOpenLibrary: s,
        },
        p,
      )),
      (t[2] = u),
      (t[3] = n),
      (t[4] = r),
      (t[5] = s),
      (t[6] = i),
      (t[7] = o),
      (t[8] = p),
      (t[9] = m))
    : (m = t[9]);
  let h = m,
    _;
  t[10] !== d || t[11] !== f
    ? ((_ = { accountId: d, userId: f }), (t[10] = d), (t[11] = f), (t[12] = _))
    : (_ = t[12]);
  let v;
  t[13] === i
    ? (v = t[14])
    : ((v = JSON.stringify(L(i))), (t[13] = i), (t[14] = v));
  let x;
  t[15] !== i || t[16] !== c || t[17] !== o || t[18] !== v
    ? ((x = (0, J.jsx)(U, { place: i, surface: o, sharedEntityId: c }, v)),
      (t[15] = i),
      (t[16] = c),
      (t[17] = o),
      (t[18] = v),
      (t[19] = x))
    : (x = t[19]);
  let S;
  return (
    t[20] !== h || t[21] !== _ || t[22] !== x
      ? ((S = (0, J.jsxs)(g, { scope: A, value: _, children: [h, x] })),
        (t[20] = h),
        (t[21] = _),
        (t[22] = x),
        (t[23] = S))
      : (S = t[23]),
    S
  );
}
function U(e) {
  let n = (0, q.c)(21),
    { place: r, surface: i, sharedEntityId: a } = e,
    s = x(A),
    c = u(),
    l = h(t, `4006626389`),
    d;
  n[0] === r ? (d = n[1]) : ((d = L(r)), (n[0] = r), (n[1] = d));
  let f = d,
    p;
  n[2] === a
    ? (p = n[3])
    : ((p = a != null && /^lbe1_[A-Za-z0-9_-]{24}$/.test(a) ? G(a, W()) : null),
      (n[2] = a),
      (n[3] = p));
  let g = p;
  if (!l || (f == null && g == null)) return null;
  let _;
  n[4] === c
    ? (_ = n[5])
    : ((_ = c.formatMessage({
        id: `chatgpt.immersiveMap.sharePlace`,
        defaultMessage: `Share place`,
        description: `Accessible label and tooltip for creating and copying a public link to the selected place in a local business sidebar or fullscreen Maps`,
      })),
      (n[4] = c),
      (n[5] = _));
  let v = _,
    y = i === `entity_sidebar` ? `ghostActive` : `mapSurface`,
    b = i === `entity_sidebar` ? `default` : `full`,
    S = i === `entity_sidebar` ? `entityHeader` : `inputIcon`,
    C;
  n[6] !== g || n[7] !== f || n[8] !== s
    ? ((C = async () => {
        if (g != null) return g;
        if (f == null) throw Error(`Place sharing identity is unavailable`);
        let e = await s.get(O).safePost(`/local/entity-shares`, {
            requestBody: { entity_key: f.entity_key },
          }),
          t = G(e.entity_id);
        if (
          !/^lbe1_[A-Za-z0-9_-]{24}$/.test(e.entity_id) ||
          (f.entity_lookup_id != null && f.entity_lookup_id !== e.entity_id) ||
          e.url !== t
        )
          throw Error(`Local entity sharing identity does not match`);
        return G(e.entity_id, W());
      }),
      (n[6] = g),
      (n[7] = f),
      (n[8] = s),
      (n[9] = C))
    : (C = n[9]);
  let w, T;
  n[10] === s
    ? ((w = n[11]), (T = n[12]))
    : ((w = () => j(s)),
      (T = () => {
        s.get(m).danger(
          (0, J.jsx)(o, {
            id: `chatgpt.immersiveMap.shareFailed`,
            defaultMessage: `Couldn’t share this place. Try again`,
            description: `Error message when creating or copying a place share link fails in a local business sidebar or fullscreen Maps`,
          }),
          { errorAnalytics: { toastId: `chatgpt.immersiveMap.shareFailed` } },
        );
      }),
      (n[10] = s),
      (n[11] = w),
      (n[12] = T));
  let E;
  return (
    n[13] !== v ||
    n[14] !== y ||
    n[15] !== b ||
    n[16] !== S ||
    n[17] !== C ||
    n[18] !== w ||
    n[19] !== T
      ? ((E = (0, J.jsx)(P, {
          label: v,
          color: y,
          radius: b,
          size: S,
          getUrl: C,
          onCopied: w,
          onCopyFailed: T,
        })),
        (n[13] = v),
        (n[14] = y),
        (n[15] = b),
        (n[16] = S),
        (n[17] = C),
        (n[18] = w),
        (n[19] = T),
        (n[20] = E))
      : (E = n[20]),
    E
  );
}
function W() {
  return Y;
}
function G(e, t = Y) {
  return new URL(`/maps/${e}`, t).toString();
}
function K(e) {
  let t = (0, q.c)(16),
    {
      conversationId: r,
      messageId: i,
      place: o,
      surface: s,
      allowSavedEntitiesLayerFallback: c,
      onOpenLibrary: l,
    } = e,
    { client: u } = a(),
    f = d(`2347841422`),
    m = o.category ?? `local_business`,
    h;
  t[0] !== m || t[1] !== f
    ? ((h = f.get(`enabled_entity_categories`, []).includes(m)),
      (t[0] = m),
      (t[1] = f),
      (t[2] = h))
    : (h = t[2]);
  let g = h,
    _;
  t[3] !== c || t[4] !== g || t[5] !== u || t[6] !== s
    ? ((_ =
        n(u, `3333071866`, { disableExposureLog: !g }).get(`enabled`, !1) ===
          !0 ||
        ((s === `entity_sidebar` || c) &&
          p(u, `2534086513`, { disableExposureLog: !g }).get(
            `enable-saved-entities`,
            !1,
          ))),
      (t[3] = c),
      (t[4] = g),
      (t[5] = u),
      (t[6] = s),
      (t[7] = _))
    : (_ = t[7]);
  let v = _,
    y;
  return (
    t[8] !== g ||
    t[9] !== r ||
    t[10] !== v ||
    t[11] !== i ||
    t[12] !== l ||
    t[13] !== o ||
    t[14] !== s
      ? ((y =
          !g || !v
            ? null
            : (0, J.jsx)(I, {
                appearance: `entity-header`,
                conversationId: r,
                messageId: i,
                request: R(o),
                surface: s,
                onOpenLibrary: l,
              })),
        (t[8] = g),
        (t[9] = r),
        (t[10] = v),
        (t[11] = i),
        (t[12] = l),
        (t[13] = o),
        (t[14] = s),
        (t[15] = y))
      : (y = t[15]),
    y
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = C()),
      v(),
      s(),
      S(),
      f(),
      k(),
      N(),
      M(),
      r(),
      c(),
      F(),
      V(),
      (J = _()),
      (Y = `https://chatgpt.com`));
  }))();
}
export { X as n, H as t };
//# sourceMappingURL=entity-actions-a60a31674655.js.map
