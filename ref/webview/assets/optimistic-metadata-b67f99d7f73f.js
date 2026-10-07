import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  L7t as r,
  O5t as i,
  P7t as a,
  _7t as o,
  cfn as s,
  eln as c,
  f7t as l,
  m7t as u,
  sfn as d,
  vYt as f,
} from "./app-shared-122c56612a72.js";
import {
  Ckn as p,
  IAn as m,
  Is as h,
  Kat as g,
  Kbt as _,
  Kkn as v,
  Ls as y,
  MCn as b,
  NCn as x,
  RAn as S,
  SQ as C,
  Wxn as w,
  Yat as ee,
  Zat as T,
  avn as E,
  dkn as D,
  ivn as O,
  qbt as k,
  wQ as A,
} from "./app-initial-69cd8dbddec5.js";
import { f as j, n as M, t as N } from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as P, r as F } from "./engagement-54cf2eb47ec4.js";
import { n as I, t as te } from "./image-group-carousel-b1afad6f6d96.js";
import { a as ne, n as re } from "./metadata-5e12b335a2d7.js";
var L, R;
function z() {
  return (z = e(() => {
    ((L = s()), (R = (0, L.createContext)(null)));
  }))();
}
function B(e) {
  return (t, n) =>
    A(t, n, {
      onCancel: (e) => {
        t.set(V, e, null);
      },
      onError: (e) => {
        t.set(V, e, null);
      },
      onStart: (r) => {
        t.set(V, r, {
          business: e,
          category: n.category,
          messageId: n.messageId,
          sourceConversationId: n.sourceConversationId,
        });
      },
    });
}
var V, H;
function U() {
  return (U = e(() => {
    (l(),
      n(),
      x(),
      C(),
      w(),
      T(),
      (V = r(t, (e) => null)),
      (H = a(t, (e, { get: t }) => {
        let n = t(V, e);
        if (n == null) return null;
        let r = t(v, e);
        return r != null &&
          Object.values(r).some(
            (e) =>
              e.message != null &&
              b(e.message).some((e) => {
                let t = g(e);
                if (t == null) return !1;
                let r = (typeof e.name == `string` ? e.name : t.name)
                  .trim()
                  .toLowerCase();
                return (
                  t.id === n.business.id ||
                  (r !== `` && r === n.business.name.trim().toLowerCase())
                );
              }),
          )
          ? null
          : n.business;
      })));
  }))();
}
var W, G, K;
function q() {
  return (q = e(() => {
    (l(),
      p(),
      _(),
      n(),
      S(),
      x(),
      w(),
      E(),
      T(),
      U(),
      (W = a(t, (e, { get: t }) => {
        let n = t(v, e);
        return (
          n != null &&
          Object.values(n).some(
            (n) =>
              n.message != null &&
              b(n.message).some(
                (n, r) =>
                  n.type === `image_group` &&
                  n.layout === `full_width` &&
                  (!t(O, e) || D(n, r).some((e) => !k(e.src))),
              ),
          )
        );
      })),
      (G = a(t, (e, { get: t }) => {
        if (e == null) return null;
        let n = t(V, e);
        if (
          n == null ||
          ![`local_business`, `restaurant`, `hotel`].includes(
            n.category ?? ``,
          ) ||
          t(O, e)
        )
          return null;
        let r = ee(n.business);
        if (r == null) return null;
        let i = t(m).data?.age_status;
        return i === `over_18` || i === `unsure` ? r : null;
      })),
      (K = a(t, (e, { get: t }) => t(W, e) || t(G, e) != null)));
  }))();
}
function J(e) {
  let t = (0, X.c)(13),
    { conversationId: n, isTranscriptPending: r } = e,
    a = r !== void 0 && r,
    s = (0, Z.useContext)(h),
    c = o(G, n),
    l = o(W, n);
  if (l && !a) return null;
  let u = c != null && s !== `restricted`,
    d;
  t[0] !== n || t[1] !== c || t[2] !== u
    ? ((d = u
        ? (0, Q.jsx)(te, {
            conversationId: i(`chatgpt:${n}`),
            images: [
              { id: c, src: c, status: `completed`, type: `generated-image` },
            ],
          })
        : null),
      (t[0] = n),
      (t[1] = c),
      (t[2] = u),
      (t[3] = d))
    : (d = t[3]);
  let f = a && l && !u ? `pt-14` : void 0,
    p;
  t[4] !== n || t[5] !== a
    ? ((p = (0, Q.jsx)(Y, { conversationId: n, isTranscriptPending: a })),
      (t[4] = n),
      (t[5] = a),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] !== f || t[8] !== p
    ? ((m = (0, Q.jsx)(`div`, { className: f, children: p })),
      (t[7] = f),
      (t[8] = p),
      (t[9] = m))
    : (m = t[9]);
  let g;
  return (
    t[10] !== d || t[11] !== m
      ? ((g = (0, Q.jsxs)(Q.Fragment, { children: [d, m] })),
        (t[10] = d),
        (t[11] = m),
        (t[12] = g))
      : (g = t[12]),
    g
  );
}
function Y(e) {
  let n = (0, X.c)(12),
    { conversationId: r, isTranscriptPending: i } = e,
    a = i !== void 0 && i,
    s = u(t),
    c = (0, Z.useContext)(h),
    l = o(O, r),
    d = o(V, r),
    f = o(H, r),
    p = a ? d?.business : f;
  if (p == null) return null;
  let m = l ? `restricted` : c,
    g;
  n[0] !== p.id ||
  n[1] !== d?.category ||
  n[2] !== d?.messageId ||
  n[3] !== d?.sourceConversationId ||
  n[4] !== s
    ? ((g = (e) => {
        F(s, {
          actionType: N.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
          entityAffordance: e,
          entityId: p.id.trim() || void 0,
          entityCategory: d?.category ?? void 0,
          messageId: d?.messageId,
          assistantMessageId: d?.messageId,
          conversationId: d?.sourceConversationId,
          contentReferenceType: `entity_metadata`,
          surfaceLocation: M.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR,
          isGenui: !1,
        });
      }),
      (n[0] = p.id),
      (n[1] = d?.category),
      (n[2] = d?.messageId),
      (n[3] = d?.sourceConversationId),
      (n[4] = s),
      (n[5] = g))
    : (g = n[5]);
  let _;
  n[6] !== p || n[7] !== g
    ? ((_ = (0, Q.jsx)(re, { business: p, isOptimistic: !0, onAction: g })),
      (n[6] = p),
      (n[7] = g),
      (n[8] = _))
    : (_ = n[8]);
  let v;
  return (
    n[9] !== m || n[10] !== _
      ? ((v = (0, Q.jsx)(h, { value: m, children: _ })),
        (n[9] = m),
        (n[10] = _),
        (n[11] = v))
      : (v = n[11]),
    v
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = d()),
      j(),
      l(),
      f(),
      (Z = s()),
      y(),
      n(),
      I(),
      E(),
      P(),
      ne(),
      U(),
      q(),
      (Q = c()));
  }))();
}
export {
  q as a,
  U as c,
  z as d,
  K as i,
  V as l,
  J as n,
  G as o,
  $ as r,
  B as s,
  Y as t,
  R as u,
};
//# sourceMappingURL=optimistic-metadata-b67f99d7f73f.js.map
