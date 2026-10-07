import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B7t as n,
  BT as r,
  ED as i,
  EU as a,
  FG as o,
  GJt as s,
  HMt as c,
  J7 as l,
  KJt as u,
  KNt as d,
  KTt as f,
  LU as p,
  ME as m,
  MKt as h,
  NE as g,
  Nin as _,
  OS as v,
  OU as y,
  Oin as b,
  P7t as x,
  PE as S,
  PG as C,
  QT as w,
  Qpt as T,
  RU as E,
  Rin as ee,
  UMt as te,
  UTt as D,
  VD as O,
  VV as ne,
  XT as re,
  Y5t as k,
  YH as ie,
  YV as A,
  ZRt as ae,
  ZTt as oe,
  _7t as se,
  _Yt as j,
  eU as M,
  eln as N,
  f7t as P,
  g5 as ce,
  gYt as F,
  i7t as le,
  kS as ue,
  lH as I,
  lS as de,
  m7t as fe,
  n7t as pe,
  nMt as L,
  nYt as R,
  oUt as me,
  pU as z,
  qV as he,
  rYt as B,
  sfn as V,
  t7t as ge,
  tH as _e,
  uS as ve,
  vYt as ye,
  vtt as be,
  y7t as xe,
  zT as Se,
} from "./app-shared-122c56612a72.js";
import {
  Au as H,
  Bjn as Ce,
  Crn as we,
  DZ as U,
  F3 as Te,
  Fnn as Ee,
  Ijn as W,
  J3 as G,
  Kyn as K,
  Lnn as q,
  Mqt as J,
  OLt as De,
  OZ as Y,
  Qyn as Oe,
  Trn as ke,
  Vjn as X,
  Yyn as Ae,
  jqt as Z,
  ju as je,
  kLt as Me,
  oZ as Ne,
  ps as Pe,
  sZ as Fe,
  uZ as Ie,
  yrn as Le,
  zjn as Re,
} from "./app-initial-69cd8dbddec5.js";
import { n as ze, t as Be } from "./team-avatar-fef5b0ac6318.js";
import { n as Ve, t as He } from "./team-settings-link-dfee1de90861.js";
import { n as Ue, t as We } from "./card-tile-51d14c645725.js";
import { n as Ge, t as Ke } from "./permission-dropdown-7ee77a60d140.js";
import {
  a as qe,
  i as Je,
  n as Ye,
  o as Xe,
  r as Ze,
  t as Qe,
} from "./plugin-listings-pagination-3fdd2869b535.js";
import {
  D as $e,
  O as et,
  T as tt,
  n as nt,
  t as rt,
  w as it,
} from "./plugin-origin-badge-d20a5758e732.js";
import { n as at, t as ot } from "./profile-lock-e43af253379a.js";
import { n as st, t as ct } from "./plugin-disabled-reason-5d537fdb666d.js";
import { r as lt, t as ut } from "./messages-f72e9fa3ca82.js";
import { n as dt, r as ft } from "./plugins-query-c10361e9b562.js";
import {
  g as pt,
  h as mt,
  n as ht,
  t as gt,
} from "./installed-plugin-actions-a51b8629fce9.js";
import { t as _t } from "./model-71cc142cf9c6.js";
function vt(e) {
  let t = (0, yt.c)(8),
    { phase: n, progressPercent: r, reducedMotion: i } = e,
    a;
  t[0] !== r || t[1] !== i
    ? ((a = (0, bt.jsx)(v, {
        percent: r,
        reducedMotion: i,
        size: 16,
        transitionDurationMs: 500,
      })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === n
    ? (o = t[4])
    : ((o =
        n === `installing`
          ? (0, bt.jsx)(_, {
              id: `plugins.card.installing`,
              defaultMessage: `Installing`,
              description: `Plugin card action while installation is in progress`,
            })
          : (0, bt.jsx)(_, {
              id: `plugins.card.loading`,
              defaultMessage: `Loading`,
              description: `Plugin card action while plugin setup is loading`,
            })),
      (t[3] = n),
      (t[4] = o));
  let s;
  return (
    t[5] !== a || t[6] !== o
      ? ((s = (0, bt.jsxs)(m, {
          className: `disabled:opacity-100`,
          color: `ghost`,
          disabled: !0,
          size: `toolbar`,
          children: [a, o],
        })),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
var yt, bt;
function xt() {
  return (xt = e(() => {
    ((yt = V()), b(), S(), ue(), I(), (bt = N()));
  }))();
}
var St;
function Ct() {
  return (Ct = e(() => {
    (T(),
      X(),
      P(),
      ae(),
      u(),
      (St = n(
        s,
        (e) => {
          let n = new Map(),
            r = null;
          return {
            register(e, t, i) {
              let a = { placement: i, pluginId: t };
              return (
                n.set(e, a),
                r?.observe(e),
                () => {
                  n.get(e) === a && (n.delete(e), r?.unobserve(e));
                }
              );
            },
            observe(e) {
              let i = new Set(),
                a = !0,
                o = new IntersectionObserver(
                  (r) => {
                    if (a)
                      for (let a of r) {
                        let r = n.get(a.target);
                        if (
                          !a.isIntersecting ||
                          a.intersectionRatio < 0.5 ||
                          r == null
                        )
                          continue;
                        let { placement: s, pluginId: c } = r,
                          l = JSON.stringify(
                            s.kind === `home`
                              ? [s.kind, s.sectionId, c]
                              : [s.kind, c],
                          );
                        (o.unobserve(a.target),
                          !i.has(l) &&
                            (i.add(l),
                            s.kind === `home`
                              ? t(e, Re, {
                                  pluginId: c,
                                  sectionId: s.sectionId,
                                  position: L(s.position),
                                })
                              : t(e, W, {
                                  pluginId: c,
                                  position: L(s.position),
                                })));
                      }
                  },
                  { threshold: 0.5, rootMargin: `0%` },
                );
              r = o;
              for (let e of n.keys()) o.observe(e);
              return () => {
                ((a = !1), o.disconnect(), (r = null));
              };
            },
          };
        },
        { autoDispose: !0 },
      )));
  }))();
}
function wt(e) {
  let t = (0, Dt.c)(138),
    {
      hostId: n,
      impressionPlacement: r,
      placementForAnalytics: i,
      plugin: a,
    } = e,
    o = fe(s),
    { installPlugin: c } = ke(),
    u = xe(ne),
    d = ee(),
    f = pe(),
    h = le(),
    { referrer: v, searchQueryNormalized: b, source: x } = Oe(),
    S = a.pluginId ?? a.id,
    C;
  t[0] !== n || t[1] !== a.remotePluginId || t[2] !== S
    ? ((C = { hostId: n, pluginId: S, remotePluginId: a.remotePluginId }),
      (t[0] = n),
      (t[1] = a.remotePluginId),
      (t[2] = S),
      (t[3] = C))
    : (C = t[3]);
  let w = se(Ot, C),
    T;
  t[4] !== n || t[5] !== f.search || t[6] !== a
    ? ((T = Fe(a, { hostId: n, browseSearch: f.search })),
      (t[4] = n),
      (t[5] = f.search),
      (t[6] = a),
      (t[7] = T))
    : (T = t[7]);
  let E = T,
    te = ge(E),
    D = a.status === `DISABLED_BY_ADMIN`,
    O;
  t[8] !== d || t[9] !== D || t[10] !== a.disabledReason
    ? ((O = D
        ? (0, Q.jsx)(re, {
            tooltipContent: (0, Q.jsx)(ct, {
              disabledReason: a.disabledReason,
              children: (0, Q.jsx)(_, {
                id: `plugins.card.disabledInstallTooltip`,
                defaultMessage: `Access is turned off by your admin`,
                description: `Tooltip shown for the admin-disabled plugin install treatment in the plugins grid.`,
              }),
            }),
            children: (0, Q.jsx)(`span`, {
              role: `img`,
              "aria-label": ut({
                disabledReason: a.disabledReason,
                fallback: d.formatMessage({
                  id: `plugins.card.disabledInstallTooltip`,
                  defaultMessage: `Access is turned off by your admin`,
                  description: `Tooltip shown for the admin-disabled plugin install treatment in the plugins grid.`,
                }),
                intl: d,
              }),
              className: `flex size-token-button-composer shrink-0 items-center justify-center text-tertiary`,
              children: (0, Q.jsx)(ot, { className: `icon-sm` }),
            }),
          })
        : null),
      (t[8] = d),
      (t[9] = D),
      (t[10] = a.disabledReason),
      (t[11] = O))
    : (O = t[11]);
  let k = O,
    ie;
  t[12] !== a.connectionAppId ||
  t[13] !== a.displayName ||
  t[14] !== a.id ||
  t[15] !== a.installedPlugin ||
  t[16] !== a.remotePluginId
    ? ((ie = a.installedPlugin ?? {
        connectionAppId: a.connectionAppId,
        displayName: a.displayName,
        remoteMarketplaceName: `chatgpt-workspace`,
        remotePluginId: a.remotePluginId ?? a.id,
      }),
      (t[12] = a.connectionAppId),
      (t[13] = a.displayName),
      (t[14] = a.id),
      (t[15] = a.installedPlugin),
      (t[16] = a.remotePluginId),
      (t[17] = ie))
    : (ie = t[17]);
  let A = ie,
    ae;
  t[18] !== n || t[19] !== A || t[20] !== o
    ? ((ae = () => {
        we(o, A, n).catch(Tt);
      }),
      (t[18] = n),
      (t[19] = A),
      (t[20] = o),
      (t[21] = ae))
    : (ae = t[21]);
  let j = ae,
    M;
  t[22] !== E ||
  t[23] !== f.state ||
  t[24] !== h ||
  t[25] !== i ||
  t[26] !== a.displayName ||
  t[27] !== a.id ||
  t[28] !== a.pluginId ||
  t[29] !== a.remotePluginId ||
  t[30] !== v ||
  t[31] !== o ||
  t[32] !== x
    ? ((M = (e) => {
        let t = performance.now();
        (Ae(o, {
          placement: i,
          pluginId: a.pluginId ?? a.id,
          remotePluginId: a.remotePluginId ?? void 0,
          source: x,
        }),
          Pe(
            e,
            () =>
              void h(E, {
                state: {
                  ...f.state,
                  ...Te(
                    { navigationStartedAtMs: t, referrer: v, source: x },
                    a.displayName,
                  ),
                },
              }),
          ));
      }),
      (t[22] = E),
      (t[23] = f.state),
      (t[24] = h),
      (t[25] = i),
      (t[26] = a.displayName),
      (t[27] = a.id),
      (t[28] = a.pluginId),
      (t[29] = a.remotePluginId),
      (t[30] = v),
      (t[31] = o),
      (t[32] = x),
      (t[33] = M))
    : (M = t[33]);
  let N = M,
    P;
  if (w != null) {
    let e;
    (t[34] === w
      ? (e = t[35])
      : ((e = (0, Q.jsx)(Et, { activeInstallSession: w })),
        (t[34] = w),
        (t[35] = e)),
      (P = e));
  } else if (je(n, a.requiresLocalExecutor)) {
    let e;
    (t[36] !== te ||
    t[37] !== k ||
    t[38] !== d ||
    t[39] !== N ||
    t[40] !== a.displayName
      ? ((e =
          k ??
          (0, Q.jsx)(re, {
            tooltipContent: (0, Q.jsx)(_, {
              id: `plugins.card.desktopOnly`,
              defaultMessage: `Desktop only`,
              description: `Tooltip on the laptop icon in the browser plugin directory. Open the plugin details for its desktop action.`,
            }),
            children: (0, Q.jsx)(g, {
              href: te,
              "aria-label": d.formatMessage(
                {
                  id: `plugins.card.openDesktopOnlyDetails`,
                  defaultMessage: `Open {pluginName} (desktop only)`,
                  description: `Accessible label for the desktop-only icon that opens plugin details in the browser directory.`,
                },
                { pluginName: a.displayName },
              ),
              color: `ghostMuted`,
              size: `toolbar`,
              uniform: !0,
              onClick: (e) => {
                (e.stopPropagation(), N(e));
              },
              onAuxClick: (e) => {
                e.button === 1 && (e.stopPropagation(), N(e));
              },
              children: (0, Q.jsx)(ce, {}),
            }),
          })),
        (t[36] = te),
        (t[37] = k),
        (t[38] = d),
        (t[39] = N),
        (t[40] = a.displayName),
        (t[41] = e))
      : (e = t[41]),
      (P = e));
  } else if (a.installed && a.installedPlugin != null) {
    let e;
    t[42] !== E ||
    t[43] !== n ||
    t[44] !== f.state ||
    t[45] !== h ||
    t[46] !== a.displayName ||
    t[47] !== a.remotePluginId ||
    t[48] !== v ||
    t[49] !== x
      ? ((e = () => {
          h(E, {
            state: {
              ...f.state,
              ...Te(
                {
                  navigationStartedAtMs: performance.now(),
                  referrer: v,
                  source: x,
                },
                a.displayName,
              ),
            },
          });
        }),
        (t[42] = E),
        (t[43] = n),
        (t[44] = f.state),
        (t[45] = h),
        (t[46] = a.displayName),
        (t[47] = a.remotePluginId),
        (t[48] = v),
        (t[49] = x),
        (t[50] = e))
      : (e = t[50]);
    let r;
    t[51] !== E ||
    t[52] !== n ||
    t[53] !== D ||
    t[54] !== a.installedPlugin ||
    t[55] !== e
      ? ((r = (0, Q.jsx)(gt, {
          manageTo: E,
          hostId: n,
          isDisabledByAdmin: D,
          plugin: a.installedPlugin,
          onManage: e,
        })),
        (t[51] = E),
        (t[52] = n),
        (t[53] = D),
        (t[54] = a.installedPlugin),
        (t[55] = e),
        (t[56] = r))
      : (r = t[56]);
    let i;
    (t[57] !== k || t[58] !== r
      ? ((i = (0, Q.jsxs)(Q.Fragment, { children: [k, r] })),
        (t[57] = k),
        (t[58] = r),
        (t[59] = i))
      : (i = t[59]),
      (P = i));
  } else if (k != null) P = k;
  else if (a.installed === void 0) {
    let e;
    t[60] === d
      ? (e = t[61])
      : ((e = d.formatMessage({
          id: `plugins.card.loading`,
          defaultMessage: `Loading`,
          description: `Plugin card action while plugin setup is loading`,
        })),
        (t[60] = d),
        (t[61] = e));
    let n;
    (t[62] === e
      ? (n = t[63])
      : ((n = (0, Q.jsx)(m, {
          "aria-label": e,
          color: `ghostActive`,
          loading: !0,
          radius: `full`,
          size: `toolbar`,
          uniform: !0,
        })),
        (t[62] = e),
        (t[63] = n)),
      (P = n));
  } else {
    let e;
    t[64] !== d || t[65] !== a.displayName
      ? ((e = d.formatMessage(
          {
            id: `plugins.card.installAriaLabel`,
            defaultMessage: `Install {pluginName}`,
            description: `Accessible label for the icon-only button that installs a plugin from the plugin marketplace. The pluginName placeholder is the plugin's display name.`,
          },
          { pluginName: a.displayName },
        )),
        (t[64] = d),
        (t[65] = a.displayName),
        (t[66] = e))
      : (e = t[66]);
    let r = !u,
      i;
    t[67] !== n ||
    t[68] !== c ||
    t[69] !== A ||
    t[70] !== o ||
    t[71] !== b ||
    t[72] !== x
      ? ((i = (e) => {
          (e.stopPropagation(),
            c(A, {
              activeProject: Ee(o.get(oe)),
              hostId: n,
              marketplaceAnalytics: {
                chatgpt: mt(
                  o,
                  b
                    ? Ce.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY_SEARCH
                    : Ce.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                ),
                source: x,
                surface: me.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
              },
              source: x,
            }));
        }),
        (t[67] = n),
        (t[68] = c),
        (t[69] = A),
        (t[70] = o),
        (t[71] = b),
        (t[72] = x),
        (t[73] = i))
      : (i = t[73]);
    let s;
    t[74] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, Q.jsx)(l, {})), (t[74] = s))
      : (s = t[74]);
    let f;
    (t[75] !== j || t[76] !== i || t[77] !== e || t[78] !== r
      ? ((f = (0, Q.jsx)(m, {
          "aria-label": e,
          color: `ghostActive`,
          disabled: r,
          radius: `full`,
          size: `toolbar`,
          uniform: !0,
          onClick: i,
          onFocus: j,
          onPointerEnter: j,
          children: s,
        })),
        (t[75] = j),
        (t[76] = i),
        (t[77] = e),
        (t[78] = r),
        (t[79] = f))
      : (f = t[79]),
      (P = f));
  }
  let F;
  t[80] !== a.marketplaceName || t[81] !== a.origin || t[82] !== a.scope
    ? ((F =
        a.origin == null
          ? a.scope === `WORKSPACE` ||
            a.scope === `USER` ||
            a.marketplaceName?.startsWith(`workspace-`) ||
            a.marketplaceName === `created-by-me-remote`
          : a.origin === `workspace` || a.origin === `user-cloud`),
      (t[80] = a.marketplaceName),
      (t[81] = a.origin),
      (t[82] = a.scope),
      (t[83] = F))
    : (F = t[83]);
  let ue = F,
    I;
  t[84] !== ue ||
  t[85] !== a.marketplaceName ||
  t[86] !== a.marketplacePath ||
  t[87] !== a.origin
    ? ((I =
        ue ||
        a.origin != null ||
        (a.marketplaceName != null &&
          a.marketplacePath != null &&
          !y(a.marketplaceName))),
      (t[84] = ue),
      (t[85] = a.marketplaceName),
      (t[86] = a.marketplacePath),
      (t[87] = a.origin),
      (t[88] = I))
    : (I = t[88]);
  let L = I,
    R;
  t[89] !== r ||
  t[90] !== f.pathname ||
  t[91] !== f.search ||
  t[92] !== a.remotePluginId ||
  t[93] !== o
    ? ((R = (e) => {
        if (e != null && a.remotePluginId != null && r != null)
          return o
            .get(St, `${f.pathname}${f.search}`)
            .register(e, a.remotePluginId, r);
      }),
      (t[89] = r),
      (t[90] = f.pathname),
      (t[91] = f.search),
      (t[92] = a.remotePluginId),
      (t[93] = o),
      (t[94] = R))
    : (R = t[94]);
  let z;
  t[95] !== L || t[96] !== n || t[97] !== a
    ? ((z = L
        ? [
            (0, Q.jsx)(Q.Fragment, {
              children: (0, Q.jsx)(rt, { hostId: n, plugin: a }),
            }),
          ]
        : void 0),
      (t[95] = L),
      (t[96] = n),
      (t[97] = a),
      (t[98] = z))
    : (z = t[98]);
  let he = D || (a.installed && !a.enabled) ? `opacity-60` : void 0,
    B;
  t[99] !== a.creatorName || t[100] !== a.description
    ? ((B =
        a.description == null && a.creatorName == null
          ? void 0
          : (0, Q.jsxs)(Q.Fragment, {
              children: [
                a.description == null
                  ? null
                  : (0, Q.jsx)(`div`, {
                      className: `line-clamp-1`,
                      children: a.description,
                    }),
                a.creatorName == null
                  ? null
                  : (0, Q.jsx)(`div`, {
                      className: `text-xs text-codex-description`,
                      children: (0, Q.jsx)(_, {
                        id: `plugins.card.sharedBy`,
                        defaultMessage: `Shared by {name}`,
                        description: `Footer label for the person who shared a plugin`,
                        values: { name: a.creatorName },
                      }),
                    }),
              ],
            })),
      (t[99] = a.creatorName),
      (t[100] = a.description),
      (t[101] = B))
    : (B = t[101]);
  let V = a.displayName,
    _e = a.logoDarkPath,
    ve = a.logoPath,
    ye = a.displayName,
    be = a.name,
    Se = a.remotePluginId ?? a.id,
    H;
  t[102] === Se ? (H = t[103]) : ((H = p(Se)), (t[102] = Se), (t[103] = H));
  let U;
  t[104] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, Q.jsx)(de, { className: `icon-md text-secondary` })),
      (t[104] = U))
    : (U = t[104]);
  let W;
  t[105] !== a.displayName || t[106] !== a.name || t[107] !== H
    ? ((W = (0, Q.jsx)(De, {
        alt: ye,
        knownAppId: be,
        logoUrl: H,
        fallback: U,
      })),
      (t[105] = a.displayName),
      (t[106] = a.name),
      (t[107] = H),
      (t[108] = W))
    : (W = t[108]);
  let G;
  t[109] !== a.displayName ||
  t[110] !== a.logoDarkPath ||
  t[111] !== a.logoPath ||
  t[112] !== W
    ? ((G = (0, Q.jsx)(`span`, {
        className: `flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-default bg-surface`,
        children: (0, Q.jsx)(De, {
          alt: V,
          className: `h-full w-full object-contain`,
          logoDarkUrl: _e,
          logoUrl: ve,
          fallback: W,
        }),
      })),
      (t[109] = a.displayName),
      (t[110] = a.logoDarkPath),
      (t[111] = a.logoPath),
      (t[112] = W),
      (t[113] = G))
    : (G = t[113]);
  let K;
  t[114] === a.displayName
    ? (K = t[115])
    : ((K = (0, Q.jsx)(`span`, {
        className: `truncate`,
        children: a.displayName,
      })),
      (t[114] = a.displayName),
      (t[115] = K));
  let q;
  t[116] !== a.id || t[117] !== a.pluginId || t[118] !== a.remotePluginId
    ? ((q = [a.pluginId, a.remotePluginId, a.id]),
      (t[116] = a.id),
      (t[117] = a.pluginId),
      (t[118] = a.remotePluginId),
      (t[119] = q))
    : (q = t[119]);
  let J = b.length > 0 ? `search` : `directory`,
    Y;
  t[120] !== n || t[121] !== a.displayName || t[122] !== q || t[123] !== J
    ? ((Y = (0, Q.jsx)(it, {
        hostId: n,
        pluginIds: q,
        pluginName: a.displayName,
        surface: J,
      })),
      (t[120] = n),
      (t[121] = a.displayName),
      (t[122] = q),
      (t[123] = J),
      (t[124] = Y))
    : (Y = t[124]);
  let X;
  t[125] !== K || t[126] !== Y
    ? ((X = (0, Q.jsxs)(`span`, {
        className: `inline-flex max-w-full flex-wrap items-center gap-2`,
        children: [K, Y],
      })),
      (t[125] = K),
      (t[126] = Y),
      (t[127] = X))
    : (X = t[127]);
  let Z;
  return (
    t[128] !== P ||
    t[129] !== E ||
    t[130] !== N ||
    t[131] !== R ||
    t[132] !== z ||
    t[133] !== he ||
    t[134] !== B ||
    t[135] !== G ||
    t[136] !== X
      ? ((Z = (0, Q.jsx)(We, {
          ref: R,
          actionsPlacement: `center`,
          badges: z,
          className: `group justify-center border-none text-base select-none`,
          contentClassName: he,
          description: B,
          descriptionClassName: `flex flex-col gap-0.5 text-codex-description`,
          icon: G,
          iconContainer: !1,
          title: X,
          to: E,
          onClick: N,
          actions: P,
        })),
        (t[128] = P),
        (t[129] = E),
        (t[130] = N),
        (t[131] = R),
        (t[132] = z),
        (t[133] = he),
        (t[134] = B),
        (t[135] = G),
        (t[136] = X),
        (t[137] = Z))
      : (Z = t[137]),
    Z
  );
}
function Tt() {}
function Et(e) {
  let t = (0, Dt.c)(4),
    { activeInstallSession: n } = e,
    i = r(),
    a;
  return (
    t[0] !== n.phase || t[1] !== n.progressPercent || t[2] !== i
      ? ((a = (0, Q.jsx)(vt, {
          phase: n.phase,
          progressPercent: n.progressPercent,
          reducedMotion: i,
        })),
        (t[0] = n.phase),
        (t[1] = n.progressPercent),
        (t[2] = i),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
var Dt, Q, Ot;
function kt() {
  return (kt = e(() => {
    ((Dt = V()),
      X(),
      h(),
      P(),
      ye(),
      b(),
      k(),
      Me(),
      S(),
      be(),
      w(),
      Se(),
      ve(),
      at(),
      Ue(),
      A(),
      Le(),
      ht(),
      xt(),
      G(),
      st(),
      lt(),
      H(),
      E(),
      pt(),
      K(),
      a(),
      q(),
      u(),
      D(),
      _t(),
      d(),
      tt(),
      Ct(),
      Ie(),
      nt(),
      (Q = N()),
      (Ot = x(
        s,
        ({ hostId: e, pluginId: t, remotePluginId: n }, { get: r }) => {
          let i = r(_e);
          if (i.kind !== `closed` && i.origin === `plugin_creator`) return null;
          let a = he(i);
          if (a == null || a.hostId !== e) return null;
          let o =
            a.plugin.plugin.remotePluginId ??
            (a.kind === `loadingPlugin`
              ? null
              : a.plugin.plugin.shareContext?.remotePluginId);
          return (n == null ? a.plugin.plugin.id !== t : o !== n) ? null : a;
        },
        {
          isEqual: (e, t) =>
            e === t ||
            (e != null &&
              t != null &&
              e.phase === t.phase &&
              e.progressPercent === t.progressPercent),
        },
      )));
  }))();
}
function At(e) {
  let t = (0, jt.c)(6),
    { children: n, id: r, title: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = (0, Mt.jsx)(`div`, {
        className: `flex min-h-0 flex-1 flex-col`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = a));
  let o;
  return (
    t[2] !== r || t[3] !== a || t[4] !== i
      ? ((o = (0, Mt.jsx)($e, {
          id: r,
          title: i,
          showDivider: !1,
          children: a,
        })),
        (t[2] = r),
        (t[3] = a),
        (t[4] = i),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
var jt, Mt;
function Nt() {
  return (Nt = e(() => {
    ((jt = V()), et(), (Mt = N()));
  }))();
}
function Pt(e) {
  let t = (0, Ft.c)(12),
    { error: n } = e,
    r = j(),
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { queryKey: z }), (t[0] = i))
    : (i = t[0]);
  let a = B(i) > 0,
    o;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, It.jsx)(_, {
        id: `plugins.page.loadError.title`,
        defaultMessage: `Failed to load plugins`,
        description: `Title shown when plugins could not be loaded`,
      })),
      (t[1] = o))
    : (o = t[1]);
  let s;
  t[2] !== n || t[3] !== r
    ? ((s = () => {
        r.invalidateQueries({
          predicate: (e) => {
            let { queryKey: t, state: r } = e;
            return t[0] === z[0] || r.error === n;
          },
        });
      }),
      (t[2] = n),
      (t[3] = r),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, It.jsx)(_, {
        id: `plugins.page.loadError.retry`,
        defaultMessage: `Retry`,
        description: `Button in the Plugins Store page error state. Clicking it retries loading the plugin directory after a request fails`,
      })),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] !== a || t[7] !== s
    ? ((l = (0, It.jsx)(m, {
        color: `secondary`,
        loading: a,
        onClick: s,
        children: c,
      })),
      (t[6] = a),
      (t[7] = s),
      (t[8] = l))
    : (l = t[8]);
  let u;
  return (
    t[9] !== n.message || t[10] !== l
      ? ((u = (0, It.jsx)(Z, { title: o, description: n.message, actions: l })),
        (t[9] = n.message),
        (t[10] = l),
        (t[11] = u))
      : (u = t[11]),
    u
  );
}
var Ft, It;
function Lt() {
  return (Lt = e(() => {
    ((Ft = V()), R(), F(), b(), S(), J(), a(), (It = N()));
  }))();
}
function Rt(e) {
  let t = (0, Wt.c)(33),
    { hostId: n, searchQuery: r } = e,
    i = r === void 0 ? `` : r,
    a;
  t[0] === n ? (a = t[1]) : ((a = { hostId: n }), (t[0] = n), (t[1] = a));
  let { data: o, error: s, isLoading: c } = se(f, a),
    l = o?.roots,
    u;
  t[2] !== n || t[3] !== l
    ? ((u = { hostId: n, roots: l }), (t[2] = n), (t[3] = l), (t[4] = u))
    : (u = t[4]);
  let { data: d, error: p, isLoading: m } = M(u),
    {
      data: h,
      error: g,
      fetchNextPage: v,
      hasNextPage: y,
      isFetchingNextPage: b,
      isRefetching: x,
      isLoading: S,
    } = se(ft, n),
    { value: C } = te(`1349514884`),
    w,
    T;
  if (
    t[5] !== m ||
    t[6] !== S ||
    t[7] !== c ||
    t[8] !== y ||
    t[9] !== n ||
    t[10] !== d ||
    t[11] !== p ||
    t[12] !== C ||
    t[13] !== i ||
    t[14] !== h ||
    t[15] !== g ||
    t[16] !== o ||
    t[17] !== s
  ) {
    T = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let { hiddenPluginIds: e } = Y(C),
        r = (o == null ? s : null) ?? p ?? (h == null ? g : null);
      if (r != null) {
        let e;
        (t[20] === r
          ? (e = t[21])
          : ((e = (0, $.jsx)(Pt, { error: r })), (t[20] = r), (t[21] = e)),
          (T = e));
        break bb0;
      }
      if (c || m || S) {
        let e;
        (t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(Ze, {
              loadingLabel: (0, $.jsx)(_, {
                id: `plugins.page.loading`,
                defaultMessage: `Loading plugins…`,
                description: `Loading title on the plugins page`,
              }),
            })),
            (t[22] = e))
          : (e = t[22]),
          (T = e));
        break bb0;
      }
      if (h == null || d == null) {
        T = null;
        break bb0;
      }
      let a = i.trim().toLocaleLowerCase(),
        l = new Map(
          Ne({
            hiddenPluginIds: e,
            installedPlugins: d,
            localPlugins: [],
            remotePlugins: h.filter(Bt),
          })
            .filter(
              (e) =>
                a.length === 0 ||
                e.displayName.toLocaleLowerCase().includes(a) ||
                (e.description?.toLocaleLowerCase().includes(a) ?? !1),
            )
            .map(zt),
        ),
        u = new Map();
      for (let e of h) {
        let t = l.get(e.id);
        if (t != null)
          for (let n of e.teams ?? []) {
            let e = u.get(n.id);
            e == null
              ? u.set(n.id, { name: n.name, plugins: new Map([[t.id, t]]) })
              : e.plugins.set(t.id, t);
          }
      }
      if (u.size === 0 && !y && g == null) {
        let e;
        (t[23] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(Z, {
              title: (0, $.jsx)(_, {
                id: `skills.appsPage.empty.plugins`,
                defaultMessage: `No plugins found`,
                description: `Empty state title when there are no plugins on the Plugins tab`,
              }),
            })),
            (t[23] = e))
          : (e = t[23]),
          (T = e));
        break bb0;
      }
      w = [...u].map((e) => {
        let [t, r] = e,
          { name: i, plugins: a } = r;
        return (0, $.jsx)(
          At,
          {
            id: `team-plugins-${t}`,
            title: (0, $.jsx)(Ut, { name: i, teamId: t }),
            children: (0, $.jsx)(qe, {
              children: [...a.values()].map((e) =>
                (0, $.jsx)(wt, { hostId: n, plugin: e }, e.id),
              ),
            }),
          },
          t,
        );
      });
    }
    ((t[5] = m),
      (t[6] = S),
      (t[7] = c),
      (t[8] = y),
      (t[9] = n),
      (t[10] = d),
      (t[11] = p),
      (t[12] = C),
      (t[13] = i),
      (t[14] = h),
      (t[15] = g),
      (t[16] = o),
      (t[17] = s),
      (t[18] = w),
      (t[19] = T));
  } else ((w = t[18]), (T = t[19]));
  if (T !== Symbol.for(`react.early_return_sentinel`)) return T;
  let E;
  t[24] !== v || t[25] !== y || t[26] !== b || t[27] !== x || t[28] !== g
    ? ((E =
        g == null
          ? (0, $.jsx)(Qe, {
              hasNextPage: y,
              isFetchingNextPage: b,
              isRefetching: x,
              onLoadNextPage: () => {
                v({ cancelRefetch: !1 });
              },
            })
          : (0, $.jsx)(Pt, { error: g })),
      (t[24] = v),
      (t[25] = y),
      (t[26] = b),
      (t[27] = x),
      (t[28] = g),
      (t[29] = E))
    : (E = t[29]);
  let ee;
  return (
    t[30] !== w || t[31] !== E
      ? ((ee = (0, $.jsxs)($.Fragment, { children: [w, E] })),
        (t[30] = w),
        (t[31] = E),
        (t[32] = ee))
      : (ee = t[32]),
    ee
  );
}
function zt(e) {
  return [e.id, e];
}
function Bt(e) {
  return (e.teams?.length ?? 0) > 0;
}
function Vt(e) {
  let t = (0, Wt.c)(5),
    { disabled: n, onRemoveAccess: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = [{ value: `reader` }]), (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(_, {
        id: `plugins.detail.shareDialog.teams.unshare`,
        defaultMessage: `Unshare`,
        description: `Menu item for removing a team's access to a plugin without deleting the shared plugin`,
      })),
      (t[1] = a))
    : (a = t[1]);
  let o;
  return (
    t[2] !== n || t[3] !== r
      ? ((o = (0, $.jsx)(Ke, {
          disabled: n,
          options: i,
          value: `reader`,
          renderLabel: Ht,
          removeLabel: a,
          onRemoveAccess: r,
        })),
        (t[2] = n),
        (t[3] = r),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Ht() {
  return (0, $.jsx)(_, {
    id: `plugins.detail.shareDialog.permission.viewer`,
    defaultMessage: `Can view`,
    description: `Viewer permission label in the plugin sharing dialog`,
  });
}
function Ut(e) {
  let t = (0, Wt.c)(15),
    { name: n, teamId: r } = e,
    { accountId: i } = o(),
    { data: a, error: s } = se(O, i ?? ``),
    c;
  t[0] !== i || t[1] !== s || t[2] !== r || t[3] !== a
    ? ((c =
        s == null
          ? a?.find((e) => e.id === r && e.workspace_id === i)
          : void 0),
      (t[0] = i),
      (t[1] = s),
      (t[2] = r),
      (t[3] = a),
      (t[4] = c))
    : (c = t[4]);
  let l = c,
    u = l?.avatar,
    d;
  t[5] === u
    ? (d = t[6])
    : ((d = (0, $.jsx)(Be, { avatar: u, size: `small` })),
      (t[5] = u),
      (t[6] = d));
  let f = l?.name ?? n,
    p;
  t[7] === f
    ? (p = t[8])
    : ((p = (0, $.jsx)(`span`, {
        className: `min-w-0 break-words`,
        children: f,
      })),
      (t[7] = f),
      (t[8] = p));
  let m;
  t[9] !== p || t[10] !== r
    ? ((m = (0, $.jsx)(He, { teamId: r, children: p })),
      (t[9] = p),
      (t[10] = r),
      (t[11] = m))
    : (m = t[11]);
  let h;
  return (
    t[12] !== d || t[13] !== m
      ? ((h = (0, $.jsxs)($.Fragment, { children: [d, m] })),
        (t[12] = d),
        (t[13] = m),
        (t[14] = h))
      : (h = t[14]),
    h
  );
}
var Wt, $;
function Gt() {
  return (Gt = e(() => {
    ((Wt = V()),
      P(),
      b(),
      C(),
      J(),
      U(),
      dt(),
      kt(),
      Ie(),
      Xe(),
      Ye(),
      Nt(),
      Je(),
      Lt(),
      ie(),
      D(),
      Ge(),
      c(),
      ze(),
      Ve(),
      i(),
      ($ = N()));
  }))();
}
export {
  Lt as a,
  wt as c,
  St as d,
  vt as f,
  Pt as i,
  kt as l,
  Vt as n,
  At as o,
  xt as p,
  Gt as r,
  Nt as s,
  Rt as t,
  Ct as u,
};
//# sourceMappingURL=team-plugins-3a7675395626.js.map
