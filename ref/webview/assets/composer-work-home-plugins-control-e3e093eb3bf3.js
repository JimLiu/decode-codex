import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  H7 as n,
  MKt as r,
  Oin as i,
  Rin as a,
  V7 as o,
  Y5t as s,
  aR as c,
  bR as l,
  cfn as u,
  dR as d,
  eln as f,
  f7t as p,
  i7t as m,
  m7t as h,
  nUt as g,
  sfn as _,
  vtt as v,
} from "./app-shared-122c56612a72.js";
import {
  $In as y,
  GX as b,
  HIn as x,
  KX as S,
  Sbt as C,
  Tu as w,
  XIn as T,
  bRt as E,
  oyn as D,
  syn as O,
  wbt as k,
  wu as A,
  yRt as j,
} from "./app-initial-69cd8dbddec5.js";
import {
  Bl as M,
  Rl as N,
  Vl as P,
  zl as F,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as I,
  i as L,
  n as R,
  o as z,
  r as B,
  t as V,
} from "./plugin-picker-menu-content-7e753e587f92.js";
function H(e) {
  "use forget";
  let t = (0, U.c)(37),
    {
      connectedPlugins: r,
      defaultConnectedPluginLimit: i,
      featuredPlugins: s,
      hasLoadError: c,
      isLoading: l,
      menuOpen: u,
      onConnectPlugin: d,
      onOpenPluginDirectory: f,
      onOpenChange: p,
      onPluginSelectionChange: m,
      onRequestComposerFocus: h,
      pluginInstallationStatus: g,
      selectedPluginIds: _,
      workRecommendationsHostId: v,
    } = e,
    y = a(),
    b = (0, W.useRef)(!1),
    x;
  t[0] === y
    ? (x = t[1])
    : ((x = y.formatMessage({
        id: `composer.workMode.plugins.label`,
        defaultMessage: `Plugins`,
        description: `Label for the Plugins picker in the Chat home composer utility bar`,
      })),
      (t[0] = y),
      (t[1] = x));
  let S = x,
    C;
  t[2] === y
    ? (C = t[3])
    : ((C = y.formatMessage(K.pluginsTooltip)), (t[2] = y), (t[3] = C));
  let w = C,
    T;
  t[4] !== y || t[5] !== g
    ? ((T =
        g == null
          ? null
          : g.phase === `loading`
            ? y.formatMessage(K.loadingPlugin, {
                pluginName: g.pluginDisplayName,
              })
            : y.formatMessage(K.installingPlugin, {
                pluginName: g.pluginDisplayName,
              })),
      (t[4] = y),
      (t[5] = g),
      (t[6] = T))
    : (T = t[6]);
  let E = T,
    D = E ?? S,
    O;
  t[7] !== E || t[8] !== D
    ? ((O =
        E == null
          ? D
          : (0, G.jsx)(`span`, {
              className: `loading-shimmer-pure-text [--text-primary:var(--color-text)]`,
              children: D,
            })),
      (t[7] = E),
      (t[8] = D),
      (t[9] = O))
    : (O = t[9]);
  let k = O;
  if (l) {
    let e;
    return (
      t[10] !== u || t[11] !== p
        ? ((e = (0, G.jsx)(N, { menuOpen: u, onOpenChange: p })),
          (t[10] = u),
          (t[11] = p),
          (t[12] = e))
        : (e = t[12]),
      e
    );
  }
  let A;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = { 16: o, 20: n }), (t[13] = A))
    : (A = t[13]);
  let j;
  t[14] === h
    ? (j = t[15])
    : ((j = (e) => {
        b.current && ((b.current = !1), e.preventDefault(), h());
      }),
      (t[14] = h),
      (t[15] = j));
  let P;
  t[16] !== p || t[17] !== m
    ? ((P = (e, t) => {
        ((b.current = !0), m(e, t), p(!1));
      }),
      (t[16] = p),
      (t[17] = m),
      (t[18] = P))
    : (P = t[18]);
  let F;
  t[19] !== r ||
  t[20] !== i ||
  t[21] !== s ||
  t[22] !== c ||
  t[23] !== d ||
  t[24] !== f ||
  t[25] !== _ ||
  t[26] !== P ||
  t[27] !== v
    ? ((F = (0, G.jsx)(V, {
        connectedPlugins: r,
        defaultConnectedPluginLimit: i,
        featuredPlugins: s,
        hasLoadError: c,
        onConnectPlugin: d,
        onOpenPluginDirectory: f,
        onPluginSelectionChange: P,
        selectedPluginIds: _,
        workRecommendationsHostId: v,
      })),
      (t[19] = r),
      (t[20] = i),
      (t[21] = s),
      (t[22] = c),
      (t[23] = d),
      (t[24] = f),
      (t[25] = _),
      (t[26] = P),
      (t[27] = v),
      (t[28] = F))
    : (F = t[28]);
  let I;
  return (
    t[29] !== u ||
    t[30] !== p ||
    t[31] !== w ||
    t[32] !== j ||
    t[33] !== F ||
    t[34] !== k ||
    t[35] !== D
      ? ((I = (0, G.jsx)(M, {
          "aria-label": D,
          "data-composer-navigation-target": `plugins`,
          contentClassName: `overflow-hidden!`,
          contentMaxHeight: `composerPlugins`,
          contentSurface: `opaque`,
          contentWidth: `menuWide`,
          foreground: `primary`,
          iconSource: A,
          menuOpen: u,
          tooltipContent: w,
          value: k,
          onOpenChange: p,
          onCloseAutoFocus: j,
          children: F,
        })),
        (t[29] = u),
        (t[30] = p),
        (t[31] = w),
        (t[32] = j),
        (t[33] = F),
        (t[34] = k),
        (t[35] = D),
        (t[36] = I))
      : (I = t[36]),
    I
  );
}
var U, W, G, K;
function q() {
  return (q = e(() => {
    ((U = _()),
      (W = u()),
      i(),
      v(),
      R(),
      F(),
      P(),
      (G = f()),
      (K = t({
        pluginsTooltip: {
          id: `composer.workMode.plugins.tooltip`,
          defaultMessage: `Work with ChatGPT across your favorite tools`,
          description: `Tooltip for the Plugins picker in the Chat home composer utility bar`,
        },
        installingPlugin: {
          id: `composer.workMode.plugins.installing`,
          defaultMessage: `Installing {pluginName}`,
          description: `Label for the Plugins picker while installing a named plugin`,
        },
        loadingPlugin: {
          id: `composer.workMode.plugins.loading`,
          defaultMessage: `Loading {pluginName}`,
          description: `Label for the Plugins picker while loading a named plugin installation`,
        },
      })));
  }))();
}
function J(e) {
  "use forget";
  let t = (0, X.c)(41),
    {
      composerController: n,
      cwd: r,
      hostId: i,
      menuOpen: o,
      onOpenChange: s,
      pluginHostId: l,
      onRequestComposerFocus: u,
    } = e,
    f = h(x),
    p = a(),
    _ = m(),
    v,
    y;
  t[0] === f
    ? ((v = t[1]), (y = t[2]))
    : ((v = () => T(f)),
      (y = () => (f.value.kind === `chatgpt` ? f.value.conversationId : null)),
      (t[0] = f),
      (t[1] = v),
      (t[2] = y));
  let b;
  t[3] === f
    ? (b = t[4])
    : ((b = (e) => E({ scope: f, path: e })), (t[3] = f), (t[4] = b));
  let C;
  t[5] !== i || t[6] !== v || t[7] !== y || t[8] !== b
    ? ((C = {
        getLocalConversationId: v,
        getChatGptConversationId: y,
        hostId: i,
        marketplaceAnalytics: O.workComposer,
        onMentionInserted: b,
      }),
      (t[5] = i),
      (t[6] = v),
      (t[7] = y),
      (t[8] = b),
      (t[9] = C))
    : (C = t[9]);
  let D = w(C),
    A = k(n, Y, `document`),
    j;
  t[10] !== r || t[11] !== i || t[12] !== l
    ? ((j = {
        cwd: r,
        hostId: i,
        pluginHostId: l,
        marketplaceAnalytics: O.workComposer,
        workComposer: !0,
      }),
      (t[10] = r),
      (t[11] = i),
      (t[12] = l),
      (t[13] = j))
    : (j = t[13]);
  let {
    connectedPlugins: M,
    defaultConnectedPluginLimit: N,
    featuredPlugins: P,
    hasLoadError: F,
    isLoading: I,
    openPluginInstall: R,
    pluginsFeatureEnabled: B,
    pluginInstallationStatus: V,
  } = L(j);
  if (!B) return null;
  let U;
  t[14] !== i || t[15] !== _ || t[16] !== B || t[17] !== f
    ? ((U = () => {
        S(f, _, B, g.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_OTHER, i);
      }),
      (t[14] = i),
      (t[15] = _),
      (t[16] = B),
      (t[17] = f),
      (t[18] = U))
    : (U = t[18]);
  let W;
  t[19] !== n || t[20] !== p || t[21] !== D || t[22] !== f
    ? ((W = (e, t) => {
        if (t) {
          (z(f, e), n.insertMentionAtSelection(c(e, d(p))), D(e));
          return;
        }
        n.removePluginMentions(e.plugin.id);
      }),
      (t[19] = n),
      (t[20] = p),
      (t[21] = D),
      (t[22] = f),
      (t[23] = W))
    : (W = t[23]);
  let G;
  t[24] === A
    ? (G = t[25])
    : ((G = A === `` ? [] : A.split(`\0`)), (t[24] = A), (t[25] = G));
  let K = l ?? i,
    q;
  return (
    t[26] !== M ||
    t[27] !== N ||
    t[28] !== P ||
    t[29] !== F ||
    t[30] !== I ||
    t[31] !== o ||
    t[32] !== s ||
    t[33] !== u ||
    t[34] !== R ||
    t[35] !== V ||
    t[36] !== U ||
    t[37] !== W ||
    t[38] !== G ||
    t[39] !== K
      ? ((q = (0, Z.jsx)(H, {
          connectedPlugins: M,
          defaultConnectedPluginLimit: N,
          featuredPlugins: P,
          hasLoadError: F,
          isLoading: I,
          menuOpen: o,
          onOpenChange: s,
          onConnectPlugin: R,
          onOpenPluginDirectory: U,
          onPluginSelectionChange: W,
          onRequestComposerFocus: u,
          pluginInstallationStatus: V,
          selectedPluginIds: G,
          workRecommendationsHostId: K,
        })),
        (t[26] = M),
        (t[27] = N),
        (t[28] = P),
        (t[29] = F),
        (t[30] = I),
        (t[31] = o),
        (t[32] = s),
        (t[33] = u),
        (t[34] = R),
        (t[35] = V),
        (t[36] = U),
        (t[37] = W),
        (t[38] = G),
        (t[39] = K),
        (t[40] = q))
      : (q = t[40]),
    q
  );
}
function Y(e) {
  return e.getMentionedPluginIdsKey();
}
var X, Z;
function Q() {
  return (Q = e(() => {
    ((X = _()),
      r(),
      p(),
      i(),
      s(),
      j(),
      I(),
      D(),
      B(),
      y(),
      b(),
      q(),
      l(),
      C(),
      A(),
      (Z = f()));
  }))();
}
Q();
export { J as ComposerWorkHomePluginsControl };
//# sourceMappingURL=composer-work-home-plugins-control-e3e093eb3bf3.js.map
