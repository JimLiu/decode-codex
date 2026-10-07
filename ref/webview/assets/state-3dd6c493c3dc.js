import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  B7t as r,
  Bvt as i,
  GJt as a,
  Gvt as o,
  Hpt as s,
  KJt as c,
  L7t as l,
  M7t as u,
  P7t as d,
  R7t as f,
  W7t as p,
  ZRt as m,
  f7t as h,
  ikt as g,
  kAt as _,
  lkt as v,
  mkt as y,
  v9t as b,
  zpt as x,
} from "./app-shared-122c56612a72.js";
import {
  $In as S,
  HIn as C,
  Qcn as w,
  Ucn as T,
  ZDt as E,
  qDt as D,
  vcn as O,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as k,
  f as A,
  r as j,
} from "./chatgpt_image_lightbox-600530866e50.js";
import { n as M, t as N } from "./image-analytics-faa579278a34.js";
function P(e, t) {
  n(e, j, {
    metadata: {
      sessionId: N(),
      generationId: t.transformation_id ?? void 0,
      fileId: t.asset_pointer ?? t.id,
      conversationId: t.conversation_id ?? void 0,
      messageId: t.message_id ?? void 0,
    },
    source: k.CHATGPT_IMAGE_LIGHTBOX_SOURCE_TYPE_IMAGE_HOME_LIBRARY,
  });
}
function F(e) {
  n(e, D, { isSharedPostReceiver: !1 });
}
function I() {
  return (I = e(() => {
    (A(), E(), M(), m());
  }))();
}
var L;
function R() {
  return (R = e(() => {
    (h(),
      y(),
      o(),
      c(),
      (L = u(a, ({ get: e }) => {
        let t = e(g),
          n = e(v);
        return {
          enabled: t != null && n != null,
          queryKey: [`chatgpt-images`, `history`, t, n],
          staleTime: 12e4,
          refetchOnMount: `always`,
          initialPageParam: null,
          getNextPageParam: (e) => e.cursor,
          queryFn: async ({ pageParam: e, signal: n }) => {
            let r = await i.safeGet(`/my/recent/image_gen`, {
              additionalHeaders:
                t == null ? void 0 : { "ChatGPT-Account-ID": t },
              parameters: { query: { limit: e == null ? 25 : 20, after: e } },
              signal: n,
            });
            return { ...r, items: r.items.filter((e) => !e.is_archived) };
          },
        };
      })));
  }))();
}
function z(e) {
  let t = x();
  return (w(e, t, [`picture_v2`]), { conversationId: t });
}
var B, V, H;
function U() {
  return (U = e(() => {
    (h(),
      T(),
      s(),
      c(),
      (B = l(a, (e, { scope: t }) => z(t))),
      (V = d(a, (e, { get: t }) => t(B, e).conversationId)),
      (H = d(a, (e, { get: t }) => t(O, e).length)));
  }))();
}
var W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    ((W = t(_(), 1)),
      h(),
      c(),
      S(),
      R(),
      (G = b(`ImagesHistoryScope`, { parent: C })),
      (K = p(G, () => null)),
      (q = f(a, ({ get: e }) => {
        let { data: t } = e(L);
        return t == null
          ? void 0
          : (0, W.default)(
              t.pages.flatMap((e) => e.items),
              `id`,
            );
      })),
      (J = f(a, ({ get: e }) => {
        let t = e(q);
        return t == null ? void 0 : new Map(t.map((e) => [e.id, e]));
      })),
      (Y = d(a, (e, { get: t }) => t(J)?.get(e))),
      (X = r(
        G,
        (e, { signal: t }) => ({
          prompt$: t(``),
          submitting$: t(!1),
          markupActive$: t(!1),
          manualZoomPercent$: t(null),
          decodeFailed$: t(!1),
        }),
        { autoDispose: !0 },
      )));
  }))();
}
export {
  Z as a,
  H as c,
  U as d,
  R as f,
  P as g,
  F as h,
  X as i,
  B as l,
  I as m,
  Y as n,
  K as o,
  L as p,
  q as r,
  z as s,
  G as t,
  V as u,
};
//# sourceMappingURL=state-3dd6c493c3dc.js.map
