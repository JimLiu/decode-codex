import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  D$ as n,
  Dqt as r,
  Hpt as i,
  Iit as a,
  KNt as o,
  Lit as s,
  MKt as c,
  Nin as l,
  Oin as u,
  P$ as d,
  Rin as f,
  SG as p,
  Upt as m,
  Y5t as h,
  ZRt as g,
  btt as _,
  cC as v,
  cfn as y,
  dUt as b,
  eln as x,
  f7t as S,
  hct as C,
  i7t as w,
  m7t as T,
  mct as ee,
  nUt as E,
  oC as D,
  oUt as O,
  pC as k,
  q7 as A,
  sfn as te,
  vtt as ne,
  xG as re,
  ytt as ie,
} from "./app-shared-122c56612a72.js";
import {
  Bjn as j,
  Cjn as M,
  Fjn as N,
  GX as P,
  JY as F,
  KX as I,
  Lkn as L,
  Njn as R,
  Pjn as z,
  Vjn as B,
  Wxn as V,
  YY as H,
  brn as U,
  mln as W,
  vln as G,
  wjn as K,
  yln as q,
  yrn as J,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as ae,
  t as oe,
} from "./connect-plugins-submenu-item-2d453b38c115.js";
function se(e) {
  let t = (0, X.c)(26),
    {
      composerActions: n,
      conversationId: r,
      defaultOpen: i,
      shouldBlockExternalEgress: a,
    } = e,
    o = i !== void 0 && i,
    c = f(),
    u = G(),
    d = q(),
    [p, m] = (0, Z.useState)(o),
    h = (0, Z.useRef)(!1),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (e) => {
        h.current &&= (e.preventDefault(), !1);
      }),
      (t[0] = g))
    : (g = t[0]);
  let y;
  t[1] === c
    ? (y = t[2])
    : ((y = c.formatMessage({
        id: `chatgptConversations.summaryPanel.sources.add`,
        defaultMessage: `Add source`,
        description: `Accessible label for the plus button in the Work task Sources heading. Opens a menu for connecting apps or attaching files to the conversation.`,
      })),
      (t[1] = c),
      (t[2] = y));
  let b;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Q.jsx)(A, {})), (t[3] = b))
    : (b = t[3]);
  let x;
  t[4] === y
    ? (x = t[5])
    : ((x = (0, Q.jsx)(F.IconButton, {
        disableTooltip: !0,
        label: y,
        children: b,
      })),
      (t[4] = y),
      (t[5] = x));
  let S;
  t[6] !== r || t[7] !== p || t[8] !== a
    ? ((S = p && !a ? (0, Q.jsx)(ce, { conversationId: r }) : null),
      (t[6] = r),
      (t[7] = p),
      (t[8] = a),
      (t[9] = S))
    : (S = t[9]);
  let C = !n.canOpenFileDialog,
    w;
  t[10] === n
    ? (w = t[11])
    : ((w = () => {
        h.current = n.openFileDialog();
      }),
      (t[10] = n),
      (t[11] = w));
  let T;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Q.jsx)(l, {
        id: `chatgptConversations.summaryPanel.sources.upload`,
        defaultMessage: `Add photos & files`,
        description: `Menu item in the Work task Sources section that opens the existing conversation file picker`,
      })),
      (t[12] = T))
    : (T = t[12]);
  let E;
  t[13] !== C || t[14] !== w
    ? ((E = (0, Q.jsx)(v.Item, {
        disabled: C,
        leftIconAsset: s,
        onSelect: w,
        children: T,
      })),
      (t[13] = C),
      (t[14] = w),
      (t[15] = E))
    : (E = t[15]);
  let O;
  t[16] !== n || t[17] !== u || t[18] !== d
    ? ((O = n.canOpenLibraryPicker
        ? (0, Q.jsx)(v.Item, {
            leftIconAsset: d(ee, _),
            onSelect: () => {
              h.current = n.openLibraryPicker();
            },
            children: u
              ? (0, Q.jsx)(l, {
                  id: `chatgptConversations.summaryPanel.sources.library.space`,
                  defaultMessage: `Add from Space`,
                  description: `Menu item in the Work task Sources section that opens the user's ChatGPT File Space to attach existing files. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                })
              : (0, Q.jsx)(l, {
                  id: `chatgptConversations.summaryPanel.sources.library`,
                  defaultMessage: `Add from Library`,
                  description: `Menu item in the Work task Sources section that opens the user's ChatGPT File Library to attach existing files`,
                }),
          })
        : null),
      (t[16] = n),
      (t[17] = u),
      (t[18] = d),
      (t[19] = O))
    : (O = t[19]);
  let k;
  return (
    t[20] !== p || t[21] !== E || t[22] !== O || t[23] !== x || t[24] !== S
      ? ((k = (0, Q.jsxs)(D, {
          align: `end`,
          contentWidth: `sm`,
          open: p,
          onOpenChange: m,
          onCloseAutoFocus: g,
          triggerButton: x,
          children: [S, E, O],
        })),
        (t[20] = p),
        (t[21] = E),
        (t[22] = O),
        (t[23] = x),
        (t[24] = S),
        (t[25] = k))
      : (k = t[25]),
    k
  );
}
function ce(e) {
  let i = (0, X.c)(16),
    { conversationId: a } = e,
    o = T(n),
    s = w(),
    c;
  if (
    (i[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = { hostId: r }), (i[0] = c))
      : (c = i[0]),
    !p(c))
  )
    return null;
  let u, d;
  i[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = []),
      (d = (0, Q.jsx)(l, {
        id: `chatgptConversations.summaryPanel.sources.connect`,
        defaultMessage: `Connect plugins`,
        description: `Submenu in the Work task Sources section for connecting an available plugin as a conversation source`,
      })),
      (i[1] = u),
      (i[2] = d))
    : ((u = i[1]), (d = i[2]));
  let f;
  i[3] !== a || i[4] !== o
    ? ((f = (e) => {
        e.installedPlugin != null &&
          U(o, e.installedPlugin, {
            hostId: r,
            conversation: { type: `chatgpt`, conversationId: a },
            marketplaceAnalytics: {
              source: b.CODEX_PLUGIN_SOURCE_OTHER,
              surface: O.CODEX_PLUGIN_MARKETPLACE_SURFACE_COMPOSER,
              chatgpt: { conversationId: m(a) ? void 0 : a, ...Y(o, a) },
            },
          });
      }),
      (i[3] = a),
      (i[4] = o),
      (i[5] = f))
    : (f = i[5]);
  let h;
  i[6] !== s || i[7] !== o
    ? ((h = () => I(o, s, !0, E.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_OTHER, r)),
      (i[6] = s),
      (i[7] = o),
      (i[8] = h))
    : (h = i[8]);
  let g;
  i[9] !== a || i[10] !== o
    ? ((g = (e, n) => {
        let r = Y(o, a);
        for (let i of n)
          t(o, R, {
            action: N.CHATGPT_PLUGIN_ACTION_TYPE_IMPRESSION,
            pluginId: i,
            pluginIds: e,
            result: z.CHATGPT_PLUGIN_ACTION_RESULT_SUCCESS,
            ...r,
          });
      }),
      (i[9] = a),
      (i[10] = o),
      (i[11] = g))
    : (g = i[11]);
  let _;
  return (
    i[12] !== f || i[13] !== h || i[14] !== g
      ? ((_ = (0, Q.jsx)(oe, {
          featuredPlugins: u,
          label: d,
          onConnectPlugin: f,
          onOpenPluginDirectory: h,
          onPluginImpressions: g,
          workRecommendationsHostId: r,
        })),
        (i[12] = f),
        (i[13] = h),
        (i[14] = g),
        (i[15] = _))
      : (_ = i[15]),
    _
  );
}
function Y(e, t) {
  let n = e.get(L, t),
    r = n === `tpp` || n === `flora`;
  return {
    productExperience: r
      ? M.CHATGPT_PRODUCT_EXPERIENCE_WORK
      : M.CHATGPT_PRODUCT_EXPERIENCE_CHAT,
    surface: r
      ? j.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_TASK_SIDEBAR
      : j.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_UNSPECIFIED,
  };
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = te()),
      B(),
      K(),
      c(),
      C(),
      a(),
      S(),
      (Z = y()),
      u(),
      h(),
      i(),
      V(),
      k(),
      ne(),
      ie(),
      re(),
      W(),
      ae(),
      J(),
      g(),
      d(),
      o(),
      P(),
      H(),
      (Q = x()));
  }))();
}
$();
export { se as ChatGptAddSourceMenu };
//# sourceMappingURL=add-source-menu-7520cb873533.js.map
