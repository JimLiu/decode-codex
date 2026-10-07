import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ayt as t,
  D$ as n,
  HMt as r,
  K4 as i,
  ME as a,
  Oin as o,
  P$ as s,
  PE as c,
  QT as l,
  Rin as u,
  Uyt as d,
  X5t as f,
  XT as p,
  Y5t as m,
  YMt as h,
  _7t as g,
  b7t as _,
  cfn as v,
  eln as y,
  f7t as b,
  m7t as x,
  sfn as S,
  vtt as C,
} from "./app-shared-122c56612a72.js";
import {
  Akn as w,
  Is as T,
  Ls as E,
  Wxn as D,
  do as O,
  fo as k,
  mo as A,
  po as j,
} from "./app-initial-69cd8dbddec5.js";
import { n as M, r as N } from "./widget-share-870641ac86cb.js";
function P(e) {
  let r = (0, F.c)(37),
    {
      category: o,
      contentReferenceIndex: s,
      preview: c,
      title: l,
      turn: d,
      widgetName: m,
      disabled: v,
      translation: y,
    } = e,
    b = v !== void 0 && v,
    S = x(n),
    C = A(),
    E = d ?? C,
    D = u(),
    j = g(w, E?.conversationId ?? null),
    M = (0, I.useContext)(T),
    P = h(`2807523224`);
  if (E == null) return null;
  let R;
  r[0] !== s || r[1] !== E
    ? ((R = k(E, s)), (r[0] = s), (r[1] = E), (r[2] = R))
    : (R = r[2]);
  let z = R,
    B,
    V;
  if (
    r[3] !== o ||
    r[4] !== P ||
    r[5] !== M ||
    r[6] !== S ||
    r[7] !== j ||
    r[8] !== z ||
    r[9] !== y?.isOriginalResult ||
    r[10] !== E.isStreaming ||
    r[11] !== E.isTemporaryChat ||
    r[12] !== E.shareEnabled ||
    r[13] !== E.shouldBlockExternalEgress
  ) {
    V = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = P.get(`enabled_categories`, []);
      if (
        E.isStreaming ||
        E.isTemporaryChat ||
        E.shouldBlockExternalEgress ||
        E.shareEnabled !== !0 ||
        M === `restricted` ||
        f(`/s/:postId`, S.value.pathname) != null ||
        f(`/share/:shareId`, S.value.pathname) != null ||
        z == null
      ) {
        V = null;
        break bb0;
      }
      B =
        j != null &&
        y?.isOriginalResult !== !1 &&
        (o === `visualization` || e.includes(o));
    }
    ((r[3] = o),
      (r[4] = P),
      (r[5] = M),
      (r[6] = S),
      (r[7] = j),
      (r[8] = z),
      (r[9] = y?.isOriginalResult),
      (r[10] = E.isStreaming),
      (r[11] = E.isTemporaryChat),
      (r[12] = E.shareEnabled),
      (r[13] = E.shouldBlockExternalEgress),
      (r[14] = B),
      (r[15] = V));
  } else ((B = r[14]), (V = r[15]));
  if (V !== Symbol.for(`react.early_return_sentinel`)) return V;
  let H = B;
  if (
    !H &&
    (y == null ||
      typeof navigator > `u` ||
      typeof navigator.share != `function`)
  )
    return null;
  let U;
  r[16] !== D || r[17] !== H
    ? ((U = H
        ? D.formatMessage({
            id: `chatgptConversations.widget.share`,
            defaultMessage: `Share`,
            description: `Button to open the sharing preview for a single interactive widget in a conversation`,
          })
        : D.formatMessage({
            id: `chatgptConversations.widget.shareTranslationText`,
            defaultMessage: `Share text`,
            description: `Button opening the device's share menu for the currently displayed translation text.`,
          })),
      (r[16] = D),
      (r[17] = H),
      (r[18] = U))
    : (U = r[18]);
  let W = U,
    G;
  r[19] !== o ||
  r[20] !== c ||
  r[21] !== S ||
  r[22] !== H ||
  r[23] !== z ||
  r[24] !== m ||
  r[25] !== l ||
  r[26] !== y ||
  r[27] !== E
    ? ((G = () => {
        y?.onShare?.();
        let e = m;
        return (
          y == null
            ? o === `inline_app_block` && (e = `app_block`)
            : (e = `language_learning_block`),
          H
            ? N(S, E, {
                messageId: z.messageId,
                contentReferenceIndex: z.index,
                metadata: {
                  widgetType: o === `inline_app_block` ? `app_block` : o,
                  widgetName: e,
                },
                preview: (0, L.jsx)(_, {
                  scope: t,
                  value: S.getOwnValue(t),
                  children: (0, L.jsx)(_, {
                    scope: n,
                    value: S.value,
                    children: (0, L.jsx)(O.Provider, {
                      value: { ...E, trackShownImpressions: !1 },
                      children: c,
                    }),
                  }),
                }),
                title: l,
              })
            : y?.onShareText()
        );
      }),
      (r[19] = o),
      (r[20] = c),
      (r[21] = S),
      (r[22] = H),
      (r[23] = z),
      (r[24] = m),
      (r[25] = l),
      (r[26] = y),
      (r[27] = E),
      (r[28] = G))
    : (G = r[28]);
  let K;
  r[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, L.jsx)(i, {})), (r[29] = K))
    : (K = r[29]);
  let q;
  r[30] !== b || r[31] !== W || r[32] !== G
    ? ((q = (0, L.jsx)(a, {
        "aria-label": W,
        color: `ghost`,
        "data-widget-share-button": !0,
        disabled: b,
        size: `compact`,
        uniform: !0,
        onClick: G,
        children: K,
      })),
      (r[30] = b),
      (r[31] = W),
      (r[32] = G),
      (r[33] = q))
    : (q = r[33]);
  let J;
  return (
    r[34] !== W || r[35] !== q
      ? ((J = (0, L.jsx)(p, { tooltipContent: W, children: q })),
        (r[34] = W),
        (r[35] = q),
        (r[36] = J))
      : (J = r[36]),
    J
  );
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = S()),
      b(),
      (I = v()),
      o(),
      m(),
      c(),
      C(),
      l(),
      E(),
      s(),
      d(),
      r(),
      D(),
      j(),
      M(),
      (L = y()));
  }))();
}
export { R as n, P as t };
//# sourceMappingURL=widget-share-button-b195d8baedae.js.map
