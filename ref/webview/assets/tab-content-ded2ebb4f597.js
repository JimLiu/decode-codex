import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  CDt as n,
  Dqt as r,
  GJt as i,
  KJt as a,
  ME as o,
  MKt as s,
  Nin as c,
  Oin as l,
  PE as u,
  Rin as d,
  SG as f,
  Y5t as p,
  _7t as m,
  bL as h,
  cfn as g,
  eln as _,
  f7t as v,
  i7t as y,
  kqt as b,
  m7t as x,
  nUt as S,
  sfn as C,
  vL as w,
  vtt as T,
  w6 as E,
  xG as D,
  y7t as O,
  yL as k,
} from "./app-shared-122c56612a72.js";
import {
  $d as A,
  GX as j,
  JY as M,
  KX as N,
  OLt as P,
  OO as F,
  X7 as I,
  YY as L,
  Z7 as R,
  a9 as z,
  ef as B,
  kLt as V,
  kO as H,
  nZt as U,
  s9 as W,
  tZt as G,
} from "./app-initial-69cd8dbddec5.js";
function K(e) {
  let t = (0, J.c)(54),
    { conversationId: a } = e,
    s = x(i),
    l = d(),
    u = y(),
    p = O(n),
    g;
  t[0] === p
    ? (g = t[1])
    : ((g = { enabled: p, hostId: r }), (t[0] = p), (t[1] = g));
  let _ = f(g),
    v = (0, Y.useId)(),
    [b, C] = (0, Y.useState)(``),
    { data: T, error: E, isPending: D, isFetching: k, refetch: j } = m(w, a),
    P,
    F,
    L,
    R,
    B,
    V;
  if (
    t[2] !== a ||
    t[3] !== T ||
    t[4] !== E ||
    t[5] !== l ||
    t[6] !== k ||
    t[7] !== D ||
    t[8] !== j ||
    t[9] !== s ||
    t[10] !== b
  ) {
    let e = T?.plugins.filter((e) => {
      let { name: t } = e;
      return t.toLocaleLowerCase().includes(b.trim().toLocaleLowerCase());
    });
    ((F = T != null && T.plugins.length > 0),
      (L = T?.pendingScans != null && T.pendingScans.length > 0));
    let n;
    (t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, X.jsx)(c, {
          id: `restricted.aeon.plugins.loading`,
          defaultMessage: `Loading used plugins`,
          description: `Accessible announcement while loading plugins used by this dot`,
        })),
        (t[17] = n))
      : (n = t[17]),
      (B = n));
    let r;
    (t[18] === l
      ? (r = t[19])
      : ((r = l.formatMessage({
          id: `restricted.aeon.plugins.search`,
          defaultMessage: `Search used plugins`,
          description: `Accessible label and placeholder for searching plugins used by this dot and its subtasks`,
        })),
        (t[18] = l),
        (t[19] = r)),
      (V = r));
    let i;
    if (
      (t[20] !== a || t[21] !== E || t[22] !== L || t[23] !== j || t[24] !== s
        ? ((i =
            E == null
              ? null
              : (0, X.jsx)(G, {
                  type: `error`,
                  content: (0, X.jsx)(c, {
                    id: `restricted.aeon.plugins.loadError`,
                    defaultMessage: `Used plugins could not be loaded`,
                    description: `Error shown when loading the plugins used by a dot fails`,
                  }),
                  primaryCtaText: (0, X.jsx)(c, {
                    id: `restricted.aeon.plugins.retry`,
                    defaultMessage: `Try again`,
                    description: `Button to retry loading plugins used by this dot`,
                  }),
                  onPrimaryCtaClick: () => {
                    L ? h(s, a) : j();
                  },
                })),
          (t[20] = a),
          (t[21] = E),
          (t[22] = L),
          (t[23] = j),
          (t[24] = s),
          (t[25] = i))
        : (i = t[25]),
      (R = i),
      (P = null),
      !F && (D || k))
    ) {
      let e;
      (t[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(I, { loadingLabel: B })), (t[26] = e))
        : (e = t[26]),
        (P = e));
    } else if (e != null && e.length > 0)
      P = (0, X.jsx)(`div`, {
        className: `flex flex-col gap-0.5 select-none`,
        role: `list`,
        children: e.map(q),
      });
    else if (E == null || F) {
      let e;
      (t[27] === F
        ? (e = t[28])
        : ((e = (0, X.jsx)(A, {
            children: F
              ? (0, X.jsx)(c, {
                  id: `restricted.aeon.plugins.noSearchResults`,
                  defaultMessage: `No used plugins match your search`,
                  description: `Empty state when this dot has used plugins but none match the current search`,
                })
              : (0, X.jsx)(c, {
                  id: `restricted.aeon.plugins.empty`,
                  defaultMessage: `No used plugins found`,
                  description: `Empty state when no plugin usage was found in the activity loaded so far for this dot; keep dot untranslated`,
                }),
          })),
          (t[27] = F),
          (t[28] = e)),
        (P = e));
    }
    ((t[2] = a),
      (t[3] = T),
      (t[4] = E),
      (t[5] = l),
      (t[6] = k),
      (t[7] = D),
      (t[8] = j),
      (t[9] = s),
      (t[10] = b),
      (t[11] = P),
      (t[12] = F),
      (t[13] = L),
      (t[14] = R),
      (t[15] = B),
      (t[16] = V));
  } else
    ((P = t[11]),
      (F = t[12]),
      (L = t[13]),
      (R = t[14]),
      (B = t[15]),
      (V = t[16]));
  let H;
  t[29] !== u || t[30] !== _ || t[31] !== s
    ? ((H = _
        ? (0, X.jsx)(o, {
            color: `ghost`,
            size: `toolbar`,
            onClick: () =>
              N(s, u, _, S.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_OTHER, r),
            children: (0, X.jsx)(c, {
              id: `restricted.aeon.plugins.connect`,
              defaultMessage: `Connect`,
              description: `Button that opens the plugin directory to connect more plugins from a dot's used plugins pane`,
            }),
          })
        : null),
      (t[29] = u),
      (t[30] = _),
      (t[31] = s),
      (t[32] = H))
    : (H = t[32]);
  let U;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, X.jsx)(c, {
        id: `restricted.aeon.plugins.tabTitle`,
        defaultMessage: `Used plugins`,
        description: `Title of the tab listing plugins used by this dot and its subtasks`,
      })),
      (t[33] = U))
    : (U = t[33]);
  let W;
  t[34] !== v || t[35] !== V || t[36] !== b
    ? ((W = {
        id: v,
        label: V,
        placeholder: V,
        searchQuery: b,
        onSearchQueryChange: C,
      }),
      (t[34] = v),
      (t[35] = V),
      (t[36] = b),
      (t[37] = W))
    : (W = t[37]);
  let K;
  t[38] !== a || t[39] !== L || t[40] !== k || t[41] !== s
    ? ((K = L
        ? (0, X.jsx)(o, {
            color: `ghost`,
            disabled: k,
            onClick: () => h(s, a),
            children: (0, X.jsx)(c, {
              id: `restricted.aeon.plugins.loadMoreHistory`,
              defaultMessage: `Search older activity`,
              description: `Button to continue searching older activity for additional plugins used by this dot and its subtasks; keep dot untranslated`,
            }),
          })
        : null),
      (t[38] = a),
      (t[39] = L),
      (t[40] = k),
      (t[41] = s),
      (t[42] = K))
    : (K = t[42]);
  let Z;
  t[43] !== F || t[44] !== k || t[45] !== B
    ? ((Z =
        k && F
          ? (0, X.jsx)(M.Item, {
              tone: `muted`,
              role: `status`,
              children: (0, X.jsx)(M.ItemLabel, { children: B }),
            })
          : null),
      (t[43] = F),
      (t[44] = k),
      (t[45] = B),
      (t[46] = Z))
    : (Z = t[46]);
  let Q;
  return (
    t[47] !== P ||
    t[48] !== R ||
    t[49] !== H ||
    t[50] !== W ||
    t[51] !== K ||
    t[52] !== Z
      ? ((Q = (0, X.jsx)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface`,
          children: (0, X.jsxs)(z, {
            headerPlacement: `toolbar`,
            searchToolbar: H,
            title: U,
            search: W,
            children: [R, P, K, Z],
          }),
        })),
        (t[47] = P),
        (t[48] = R),
        (t[49] = H),
        (t[50] = W),
        (t[51] = K),
        (t[52] = Z),
        (t[53] = Q))
      : (Q = t[53]),
    Q
  );
}
function q(e) {
  return (0, X.jsx)(
    `div`,
    {
      role: `listitem`,
      children: (0, X.jsxs)(M.Item, {
        children: [
          (0, X.jsx)(M.ItemLeading, {
            children: (0, X.jsx)(P, {
              className: `icon-sm shrink-0 object-contain`,
              alt: e.name,
              knownAppId: F({ ...e, pluginDisplayNames: [] }),
              fallback: (0, X.jsx)(E, {}),
            }),
          }),
          (0, X.jsx)(M.ItemLabel, { children: e.name }),
        ],
      }),
    },
    e.id,
  );
}
var J, Y, X;
function Z() {
  return (Z = e(() => {
    ((J = C()),
      s(),
      v(),
      (Y = g()),
      l(),
      p(),
      t(),
      V(),
      U(),
      u(),
      T(),
      B(),
      W(),
      R(),
      D(),
      a(),
      b(),
      j(),
      H(),
      L(),
      k(),
      (X = _()));
  }))();
}
Z();
export { K as AeonPluginsTabContent };
//# sourceMappingURL=tab-content-ded2ebb4f597.js.map
