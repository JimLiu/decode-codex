import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  Bg as n,
  Bvt as r,
  GJt as i,
  Gs as a,
  Gvt as o,
  KJt as s,
  Ks as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  Rin as p,
  UPt as m,
  YPt as h,
  cC as g,
  dDt as _,
  eln as v,
  f7t as y,
  ikt as b,
  lkt as x,
  m7t as S,
  mkt as C,
  oC as w,
  pC as T,
  pDt as E,
  rFt as D,
  sfn as O,
  t8 as k,
  tFt as A,
  vtt as j,
  zPt as M,
  zg as N,
} from "./app-shared-122c56612a72.js";
async function P(e, n, i, a) {
  let o = e.get(b),
    s = e.get(x),
    c = e.get(A),
    l = () => i() && o === e.get(b) && s === e.get(x) && c === e.get(A),
    u = () => {
      l() &&
        e.get(h).danger(
          e.get(t).formatMessage({
            id: `library.entity.originalChatUnavailable`,
            defaultMessage: `Original chat is no longer available`,
            description: `Error when the original chat for a saved Library entity is deleted, archived, or cannot be loaded`,
          }),
          { errorAnalytics: { toastId: `unknown` } },
        );
    },
    d = F(n);
  if (d == null) {
    u();
    return;
  }
  try {
    let e = await r.safeGet(`/conversation/{conversation_id}`, {
      parameters: { path: { conversation_id: n.conversation_id.trim() } },
      additionalHeaders: o == null ? void 0 : { "ChatGPT-Account-ID": o },
    });
    if (!l()) return;
    if (e.is_archived) {
      u();
      return;
    }
    c.navigate(d) && a?.();
  } catch {
    u();
  }
}
function F(e) {
  let t = e?.conversation_id.trim();
  if (!t) return null;
  let n = _(t),
    r = e?.message_id.trim();
  return r ? `${n}?${new URLSearchParams({ messageId: r })}` : n;
}
function I() {
  return (I = e(() => {
    (D(), C(), o(), E(), m(), M());
  }))();
}
function L(e) {
  let t = (0, z.c)(12),
    { origin: r, onNavigate: i } = e,
    a = p(),
    o = n();
  if (!r?.conversation_id.trim()) return null;
  let s;
  t[0] === a
    ? (s = t[1])
    : ((s = a.formatMessage({
        id: `library.entity.moreActions`,
        defaultMessage: `More actions`,
        description: `Accessible label for the menu of a saved Library entity in the details sidebar`,
      })),
      (t[0] = a),
      (t[1] = s));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, B.jsx)(k, {})), (t[2] = c))
    : (c = t[2]);
  let u;
  t[3] === s
    ? (u = t[4])
    : ((u = (0, B.jsx)(l, {
        color: `ghostActive`,
        size: `entityHeader`,
        "aria-label": s,
        children: c,
      })),
      (t[3] = s),
      (t[4] = u));
  let d;
  t[5] !== o || t[6] !== i || t[7] !== r
    ? ((d = (0, B.jsx)(R, { origin: r, isCurrent: o, onNavigate: i })),
      (t[5] = o),
      (t[6] = i),
      (t[7] = r),
      (t[8] = d))
    : (d = t[8]);
  let f;
  return (
    t[9] !== u || t[10] !== d
      ? ((f = (0, B.jsx)(w, {
          side: `bottom`,
          align: `start`,
          triggerButton: u,
          children: d,
        })),
        (t[9] = u),
        (t[10] = d),
        (t[11] = f))
      : (f = t[11]),
    f
  );
}
function R(e) {
  let t = (0, z.c)(11),
    { origin: n, isCurrent: r, onNavigate: o } = e,
    s = S(i),
    c;
  t[0] === n ? (c = t[1]) : ((c = F(n)), (t[0] = n), (t[1] = c));
  let l = c;
  if (n == null || l == null) return null;
  let d;
  t[2] !== r || t[3] !== o || t[4] !== n || t[5] !== s
    ? ((d = (e) => {
        e.button !== 0 ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey ||
          (e.preventDefault(), e.stopPropagation(), P(s, n, r, o));
      }),
      (t[2] = r),
      (t[3] = o),
      (t[4] = n),
      (t[5] = s),
      (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, B.jsx)(u, {
        id: `library.entity.viewOriginalChat`,
        defaultMessage: `View original chat`,
        description: `Menu item that opens the chat where a saved Library entity was first saved`,
      })),
      (t[7] = f))
    : (f = t[7]);
  let p;
  return (
    t[8] !== d || t[9] !== l
      ? ((p = (0, B.jsx)(g.Item, {
          href: l,
          leftIconAsset: a,
          onClick: d,
          children: f,
        })),
        (t[8] = d),
        (t[9] = l),
        (t[10] = p))
      : (p = t[10]),
    p
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = O()), c(), y(), d(), f(), T(), j(), s(), N(), I(), (B = v()));
  }))();
}
export { F as a, I as i, R as n, V as r, L as t };
//# sourceMappingURL=library-view-original-chat-menu-item-7bd3483a83fa.js.map
