import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  HE as r,
  HMt as i,
  QMt as a,
  S0t as o,
  VE as s,
  VMt as c,
  ZMt as l,
  Zft as u,
  cft as d,
  jjt as f,
  kjt as p,
  lkt as m,
  mkt as h,
  oft as g,
  tNt as _,
  vYt as v,
} from "./app-shared-122c56612a72.js";
import {
  BSn as y,
  DAt as b,
  Lkn as x,
  QSn as S,
  Ubn as C,
  Ukn as w,
  Wxn as T,
  Xkn as E,
  kbn as D,
  nAn as O,
  vAt as k,
} from "./app-initial-69cd8dbddec5.js";
import { c as A, s as j } from "./placement-policy-228a34131515.js";
async function M(e, { conversationId: n, options: r, signal: i }) {
  let a = e.get(u);
  if (!r.enabled || i.aborted || a == null) return null;
  let s = { "ChatGPT-Account-ID": a, [o]: a };
  (r.useSheepEndpoint && (s[`x-openai-use-sheep`] = `1`),
    r.projectId != null &&
      ((s[`chatgpt-project-id`] = r.projectId),
      r.ownerUserId != null && (s[`chatgpt-conv-owner-id`] = r.ownerUserId)));
  for (let o = 0; o < 3; o += 1) {
    let c = r.rotatingFallbackEnabled ? [`stable`, `rotating`] : [`stable`];
    for (let r of c) {
      if (i.aborted || e.get(u) !== a) return null;
      try {
        let o = await t.safeGet(
          r === `stable`
            ? `/bazaar/conversation/{conversation_id}/ads`
            : `/conversations/{conversation_id}/message_supplements`,
          {
            parameters: { path: { conversation_id: n } },
            additionalHeaders: s,
            signal: i,
          },
        );
        return i.aborted || e.get(u) !== a ? null : o;
      } catch (e) {
        if (
          i.aborted ||
          (e instanceof Error && e.name === `AbortError`) ||
          (e instanceof p && e.errorCode === `account_changed`)
        )
          return null;
      }
    }
    if (o < 2 && !(await N(500 * 2 ** o, i))) return null;
  }
  return null;
}
function N(e, t) {
  return t.aborted
    ? Promise.resolve(!1)
    : new Promise((n) => {
        let r = setTimeout(() => {
            (t.removeEventListener(`abort`, i), n(!0));
          }, e),
          i = () => {
            (clearTimeout(r), n(!1));
          };
        t.addEventListener(`abort`, i, { once: !0 });
      });
}
function P() {
  return (P = e(() => {
    (v(), f(), n(), d());
  }))();
}
async function F(e, t, n) {
  let r = e.get(u),
    i = e.get(m),
    a = () => {
      let a = e.get(x, t),
        o = e.query.getData(D, t);
      return (
        !n.aborted &&
        r != null &&
        e.get(u) === r &&
        e.get(m) === i &&
        a !== `tpp` &&
        a !== `flora` &&
        !e.get(w, t) &&
        e.get(O, t) == null &&
        e.get(s, { name: `chatgpt.ads` }).isCapable &&
        o?.conversation_id === t &&
        o.is_temporary_chat !== !0
      );
    };
  if (!a()) return null;
  try {
    await e.query.snapshot(g).getOrFetch();
  } catch {
    return null;
  }
  if (!a() || !I(e)) return null;
  let o = e.get(E, t),
    c = await M(e, {
      conversationId: t,
      signal: n,
      options: {
        enabled: !0,
        useSheepEndpoint: l(e, `3878139664`),
        rotatingFallbackEnabled: l(e, `3886466923`),
        projectId: S(o) ? (o ?? void 0) : void 0,
        ownerUserId: e.query.getData(D, t)?.owner?.user_id,
      },
    });
  return (c != null && a() && I(e) && k(e, t, c, r), c);
}
function I(e) {
  if (!A(e)) return !1;
  let t = e.get(_);
  return (
    t != null &&
    c(t, `1402002035`).get(`conversation_ads_hydration_enabled`, !1)
  );
}
function L() {
  return (L = e(() => {
    (r(), h(), P(), b(), C(), y(), T(), d(), i(), a(), j());
  }))();
}
L();
export { F as hydrateChatGptAds };
//# sourceMappingURL=hydration-4a76ef50151d.js.map
