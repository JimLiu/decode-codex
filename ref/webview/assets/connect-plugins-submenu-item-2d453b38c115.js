import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  EU as n,
  GJt as r,
  Gct as i,
  Gjt as a,
  Hdn as o,
  KJt as s,
  Nin as c,
  Oin as l,
  QMt as u,
  Rrt as d,
  Sdn as f,
  Wct as p,
  Wjt as m,
  Xft as h,
  Xrt as g,
  YH as _,
  ZG as v,
  Zrt as y,
  _7t as b,
  cC as x,
  cfn as S,
  cjt as C,
  eln as w,
  f7t as T,
  k7t as E,
  lS as D,
  o9t as O,
  pC as k,
  pU as A,
  sfn as j,
  u9t as M,
  uS as N,
  udn as P,
  wH as F,
  zrt as I,
} from "./app-shared-122c56612a72.js";
import {
  OLt as L,
  iZ as R,
  kLt as z,
  uZ as B,
} from "./app-initial-69cd8dbddec5.js";
var V;
function H() {
  return (H = e(() => {
    (O(),
      v(),
      F(),
      T(),
      P(),
      t(),
      _(),
      n(),
      s(),
      u(),
      a(),
      C(),
      f(o().trim().catch(``)).catch([]),
      (V = E(r, (e, { get: t }) => {
        let n = t(h);
        return {
          enabled: !1,
          queryKey: [...A, `work-composer-featured`, n, e, !1, void 0],
          queryFn: M,
          retry: !1,
          staleTime: m.ONE_MINUTE,
        };
      })));
  }))();
}
function U(e, t, n, r) {
  let i = [...new Set(t)],
    a = new Set(),
    o = new IntersectionObserver(
      (e) => {
        for (let t of e) {
          let e =
            t.target instanceof HTMLElement
              ? t.target.dataset.pluginImpressionId
              : void 0;
          e != null &&
            (t.isIntersecting && t.intersectionRatio >= 0.5
              ? a.add(e)
              : a.delete(e));
        }
        let t = i.filter((e) => a.has(e)),
          o = t.filter((e) => !n.has(e));
        if (o.length > 0) {
          for (let e of o) n.add(e);
          r(t, o);
        }
      },
      { root: e.parentElement, threshold: 0.5 },
    );
  for (let t of e.querySelectorAll(`[data-plugin-impression-id]`)) o.observe(t);
  return () => o.disconnect();
}
function W(e) {
  "use forget";
  let t = (0, K.c)(19),
    {
      featuredPlugins: n,
      label: r,
      onConnectPlugin: i,
      onOpenPluginDirectory: a,
      onPluginImpressions: o,
      workRecommendationsHostId: s,
    } = e,
    { data: l, isLoading: u } = b(V, s),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = new Set()), (t[0] = d))
    : (d = t[0]);
  let f = (0, q.useRef)(d),
    m;
  t[1] !== n || t[2] !== l
    ? ((m = l?.map(R) ?? n), (t[1] = n), (t[2] = l), (t[3] = m))
    : (m = t[3]);
  let h = m,
    g;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (e) => {
        e || f.current.clear();
      }),
      (t[4] = g))
    : (g = t[4]);
  let _;
  t[5] === u
    ? (_ = t[6])
    : ((_ = u
        ? (0, J.jsx)(x.Message, {
            compact: !0,
            role: `status`,
            children: (0, J.jsx)(`span`, {
              className: `loading-shimmer-pure-text select-none`,
              children: (0, J.jsx)(c, {
                id: `composer.workMode.plugins.loadingRecommendations`,
                defaultMessage: `Loading plugins…`,
                description: `Status in the Connect plugins submenu while recommended plugins load. Installed plugins and the Browse all plugins action remain available.`,
              }),
            }),
          })
        : null),
      (t[5] = u),
      (t[6] = _));
  let v;
  t[7] !== i || t[8] !== o || t[9] !== h
    ? ((v =
        h.length > 0
          ? (0, J.jsxs)(J.Fragment, {
              children: [
                (0, J.jsx)(`div`, {
                  ref: (e) => {
                    if (e != null && o != null)
                      return U(e, h.map(G), f.current, o);
                  },
                  className: `flex flex-col`,
                  children: h.map((e) =>
                    (0, J.jsxs)(
                      x.Item,
                      {
                        "data-plugin-impression-id": e.remotePluginId ?? e.id,
                        rightIconAsset: I,
                        onSelect: () => i(e),
                        children: [
                          (0, J.jsx)(x.ItemIcon, {
                            size: `xs`,
                            children: (0, J.jsx)(L, {
                              alt: ``,
                              className: `size-full object-contain`,
                              knownAppId: e.name ?? void 0,
                              logoDarkUrl: e.logoDarkPath,
                              logoUrl: e.logoPath,
                              fallback: (0, J.jsx)(D, {
                                className: `size-full text-secondary`,
                              }),
                            }),
                          }),
                          (0, J.jsx)(`span`, { children: e.displayName }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
                (0, J.jsx)(x.Separator, {}),
              ],
            })
          : null),
      (t[7] = i),
      (t[8] = o),
      (t[9] = h),
      (t[10] = v))
    : (v = t[10]);
  let S;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, J.jsx)(c, {
        id: `composer.workMode.plugins.browseAll`,
        defaultMessage: `Browse all plugins`,
        description: `Action that opens the full plugin directory from a plugin picker`,
      })),
      (t[11] = S))
    : (S = t[11]);
  let C;
  t[12] === a
    ? (C = t[13])
    : ((C = (0, J.jsx)(x.Section, {
        className: `flex flex-col`,
        children: (0, J.jsx)(x.Item, {
          allowWrap: !0,
          rightIconAsset: p,
          onSelect: a,
          children: S,
        }),
      })),
      (t[12] = a),
      (t[13] = C));
  let w;
  return (
    t[14] !== r || t[15] !== _ || t[16] !== v || t[17] !== C
      ? ((w = (0, J.jsxs)(x.FlyoutSubmenuItem, {
          allowWrap: !0,
          leftIconAsset: y,
          contentSurface: `opaque`,
          contentWidth: `menuWide`,
          label: r,
          onOpenChange: g,
          children: [_, v, C],
        })),
        (t[14] = r),
        (t[15] = _),
        (t[16] = v),
        (t[17] = C),
        (t[18] = w))
      : (w = t[18]),
    w
  );
}
function G(e) {
  return e.remotePluginId ?? e.id;
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = j()),
      i(),
      g(),
      d(),
      T(),
      (q = S()),
      l(),
      z(),
      k(),
      N(),
      H(),
      B(),
      (J = w()));
  }))();
}
export { Y as n, W as t };
//# sourceMappingURL=connect-plugins-submenu-item-2d453b38c115.js.map
