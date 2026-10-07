import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  P$ as a,
  Rin as o,
  Ucn as s,
  Y5t as c,
  Zft as l,
  _7t as u,
  cfn as d,
  cft as f,
  eln as p,
  f7t as m,
  i7t as h,
  m7t as g,
  sfn as _,
  y7t as v,
} from "./app-shared-122c56612a72.js";
import {
  Akn as y,
  DZt as b,
  ES as x,
  Eot as S,
  OZt as C,
  Qat as w,
  TS as T,
  Ukn as E,
  Wxn as D,
  Zat as O,
  lot as k,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as A,
  d as j,
  i as M,
  u as N,
} from "./optimistic-metadata-b67f99d7f73f.js";
import { i as P, r as F } from "./chatgpt-entity-turn-actions-6b526850b25e.js";
import {
  n as I,
  r as L,
  t as R,
} from "./chatgpt-memory-source-feedback-3f73d84e955d.js";
import {
  r as z,
  t as B,
} from "./library-view-original-chat-menu-item-7bd3483a83fa.js";
import { n as V, t as H } from "./entity-sheet-header-24163a1f2132.js";
import { n as U, t as W } from "./entity-actions-a60a31674655.js";
function G(e) {
  let n = (0, K.c)(26),
    { sourceAccountId: r, source: i, sources: a, turn: s } = e,
    c = g(t),
    d = o(),
    f = v(l),
    p = v(x),
    m = u(y, s.conversationId),
    h = u(E, s.conversationId),
    _ = i.messageId ?? s.messageId,
    b;
  n[0] !== f || n[1] !== m || n[2] !== i.citationUuid || n[3] !== _
    ? ((b = {
        accountId: f,
        conversationId: m,
        messageId: _,
        citationUuid: i.citationUuid,
      }),
      (n[0] = f),
      (n[1] = m),
      (n[2] = i.citationUuid),
      (n[3] = _),
      (n[4] = b))
    : (b = n[4]);
  let S = b,
    C = u(R, S),
    w = C == null ? i.feedback : C.feedback;
  if (f !== r || !p || h || m == null || i.citationUuid == null) return null;
  let T;
  n[5] !== d ||
  n[6] !== c ||
  n[7] !== w ||
  n[8] !== i ||
  n[9] !== a ||
  n[10] !== C?.pending ||
  n[11] !== S ||
  n[12] !== s
    ? ((T =
        w === `negative`
          ? null
          : (0, q.jsx)(F, {
              direction: `up`,
              selected: w === `positive`,
              label: d.formatMessage({
                id: `chatgptConversations.summaryPanel.sources.memory.feedback.relevant`,
                defaultMessage: `Relevant`,
                description: `Feedback menu option indicating a memory source was relevant`,
              }),
              disabled: C?.pending === !0,
              onClick: () =>
                void L(c, {
                  target: S,
                  source: i,
                  sources: a,
                  turn: s,
                  feedback: `positive`,
                  surface: `explainer`,
                }),
            })),
      (n[5] = d),
      (n[6] = c),
      (n[7] = w),
      (n[8] = i),
      (n[9] = a),
      (n[10] = C?.pending),
      (n[11] = S),
      (n[12] = s),
      (n[13] = T))
    : (T = n[13]);
  let D;
  n[14] !== d ||
  n[15] !== c ||
  n[16] !== w ||
  n[17] !== i ||
  n[18] !== a ||
  n[19] !== C?.pending ||
  n[20] !== S ||
  n[21] !== s
    ? ((D =
        w === `positive`
          ? null
          : (0, q.jsx)(F, {
              direction: `down`,
              selected: w === `negative`,
              label: d.formatMessage({
                id: `chatgptConversations.summaryPanel.sources.memory.feedback.notRelevant`,
                defaultMessage: `Not relevant`,
                description: `Feedback menu option indicating a memory source was not relevant`,
              }),
              disabled: C?.pending === !0,
              onClick: () =>
                void L(c, {
                  target: S,
                  source: i,
                  sources: a,
                  turn: s,
                  feedback: `negative`,
                  surface: `explainer`,
                }),
            })),
      (n[14] = d),
      (n[15] = c),
      (n[16] = w),
      (n[17] = i),
      (n[18] = a),
      (n[19] = C?.pending),
      (n[20] = S),
      (n[21] = s),
      (n[22] = D))
    : (D = n[22]);
  let O;
  return (
    n[23] !== T || n[24] !== D
      ? ((O = (0, q.jsxs)(`div`, {
          className: `flex items-center gap-1 text-secondary`,
          children: [T, D],
        })),
        (n[23] = T),
        (n[24] = D),
        (n[25] = O))
      : (O = n[25]),
    O
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = _()), m(), i(), P(), T(), a(), I(), D(), f(), (q = p()));
  }))();
}
function Y(e) {
  let t = (0, X.c)(33),
    { conversationId: i, params: a, onOpenLibrary: o, onClose: s } = e,
    c = h(),
    l =
      ((0, Z.useContext)(N) ?? !0) ||
      a.extraParams?.sensitive_values_hidden === !0,
    d = u(M, i),
    f;
  t[0] === a.category
    ? (f = t[1])
    : ((f = w(a.category)), (t[0] = a.category), (t[1] = f));
  let p = f,
    m = a.clientParams?.entitySidebarPresentation,
    g = m?.titlePlacement === `chrome`,
    _ = g && (!m?.titleSuffix?.isSensitive || !l) ? m?.titleSuffix : void 0,
    v =
      g &&
      typeof a.extraParams?.displayTitle == `string` &&
      a.extraParams.displayTitle.trim().length > 0
        ? a.extraParams.displayTitle
        : a.query;
  if (!p && !g && s == null && a.libraryOrigin == null) return null;
  let y = m?.contentOwnedHorizontalInset == null && `-mx-6`,
    x = d ? `h-0` : `h-14`,
    C;
  t[2] !== y || t[3] !== x
    ? ((C = n(`pointer-events-none sticky top-0 z-10`, y, x)),
      (t[2] = y),
      (t[3] = x),
      (t[4] = C))
    : (C = t[4]);
  let T;
  t[5] !== v ||
  t[6] !== g ||
  t[7] !== p ||
  t[8] !== m?.titlePlacement ||
  t[9] !== _
    ? ((T =
        !p && m?.titlePlacement !== `content`
          ? (0, Q.jsx)(`div`, {
              className: n(
                `min-w-0 flex-1 text-default`,
                _ == null ? `truncate` : `flex items-center gap-1`,
                g
                  ? `text-base leading-6 font-semibold`
                  : `ps-1 text-sm font-medium`,
              ),
              children:
                _ == null
                  ? v
                  : (0, Q.jsx)(r, {
                      id: `chatgpt.entitySidebar.titleWithStatus`,
                      defaultMessage: `<title>{titleText}</title> · <status>{statusText}</status>`,
                      description: `Entity details header containing the entity title and a short colored status, separated by a middle dot`,
                      values: {
                        titleText: v,
                        statusText: _.text,
                        title: ee,
                        status: (e) =>
                          (0, Q.jsx)(`span`, {
                            className: n(`shrink-0`, {
                              "text-success": _.tone === `success`,
                              "text-caution": _.tone === `caution`,
                              "text-warning": _.tone === `warning`,
                              "text-danger": _.tone === `danger`,
                              "text-secondary": _.tone === `secondary`,
                            }),
                            children: e,
                          }),
                      },
                    }),
            })
          : void 0),
      (t[5] = v),
      (t[6] = g),
      (t[7] = p),
      (t[8] = m?.titlePlacement),
      (t[9] = _),
      (t[10] = T))
    : (T = t[10]);
  let E = m?.leadingBarBorder,
    D;
  t[11] !== p ||
  t[12] !== c ||
  t[13] !== s ||
  t[14] !== o ||
  t[15] !== a.businessPreview ||
  t[16] !== a.category ||
  t[17] !== a.extraParams ||
  t[18] !== a.libraryOrigin ||
  t[19] !== a.messageId ||
  t[20] !== a.query ||
  t[21] !== a.shouldBlockExternalEgress ||
  t[22] !== a.sourceConversationId
    ? ((D =
        p || a.libraryOrigin != null
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                p
                  ? (0, Q.jsx)(W, {
                      conversationId: a.sourceConversationId,
                      messageId: a.messageId,
                      place: {
                        ...a.businessPreview,
                        name: a.query,
                        category: a.category,
                        extra_params: a.extraParams,
                      },
                      shouldBlockExternalEgress: a.shouldBlockExternalEgress,
                      surface: `entity_sidebar`,
                      onOpenLibrary: (e) => {
                        (c(
                          b(
                            S({
                              basePath: `/library`,
                              directoryId: e,
                              tab: e == null ? `favorites` : `all`,
                              search: ``,
                              categories: [],
                              sources: [],
                            }),
                            `banner`,
                          ),
                        ),
                          o?.());
                      },
                    })
                  : null,
                (0, Q.jsx)(
                  B,
                  { origin: a.libraryOrigin, onNavigate: s },
                  a.libraryOrigin?.message_id,
                ),
              ],
            })
          : void 0),
      (t[11] = p),
      (t[12] = c),
      (t[13] = s),
      (t[14] = o),
      (t[15] = a.businessPreview),
      (t[16] = a.category),
      (t[17] = a.extraParams),
      (t[18] = a.libraryOrigin),
      (t[19] = a.messageId),
      (t[20] = a.query),
      (t[21] = a.shouldBlockExternalEgress),
      (t[22] = a.sourceConversationId),
      (t[23] = D))
    : (D = t[23]);
  let O;
  t[24] !== d || t[25] !== s || t[26] !== T || t[27] !== E || t[28] !== D
    ? ((O = (0, Q.jsx)(`div`, {
        className: `absolute inset-x-0 top-0`,
        children: (0, Q.jsx)(H, {
          title: T,
          isTransparent: d,
          border: E,
          onClose: s,
          autoFocusClose: !0,
          actions: D,
        }),
      })),
      (t[24] = d),
      (t[25] = s),
      (t[26] = T),
      (t[27] = E),
      (t[28] = D),
      (t[29] = O))
    : (O = t[29]);
  let k;
  return (
    t[30] !== C || t[31] !== O
      ? ((k = (0, Q.jsx)(`div`, { className: C, children: O })),
        (t[30] = C),
        (t[31] = O),
        (t[32] = k))
      : (k = t[32]),
    k
  );
}
function ee(e) {
  return (0, Q.jsx)(`span`, { className: `min-w-0 truncate`, children: e });
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = _()),
      s(),
      m(),
      (Z = d()),
      i(),
      c(),
      j(),
      k(),
      C(),
      z(),
      V(),
      O(),
      U(),
      A(),
      (Q = p()));
  }))();
}
export { J as i, $ as n, G as r, Y as t };
//# sourceMappingURL=sidebar-actions-798ae82f5479.js.map
