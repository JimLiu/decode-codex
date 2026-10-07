import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  Ao as r,
  BS as i,
  BT as a,
  CEt as o,
  CG as s,
  Ckt as c,
  Co as l,
  DCt as u,
  DG as d,
  Do as f,
  Dqt as p,
  EEt as m,
  EU as h,
  Eo as g,
  Ey as _,
  FE as v,
  FU as y,
  Fl as b,
  Fy as x,
  GJt as S,
  HMt as C,
  Hcn as w,
  IE as T,
  IU as E,
  Il as D,
  KJt as O,
  KNt as k,
  LE as A,
  Lg as ee,
  ME as te,
  MKt as ne,
  Nin as j,
  Ny as re,
  O2 as M,
  OCt as ie,
  OG as ae,
  Oin as N,
  Oo as oe,
  PE as P,
  QJt as se,
  QT as ce,
  QU as le,
  RE as F,
  Rg as I,
  Rin as ue,
  S4t as L,
  SG as de,
  So as fe,
  To as pe,
  Ty as R,
  Ucn as z,
  VS as me,
  WMt as he,
  XT as ge,
  YH as B,
  YWt as _e,
  YXt as ve,
  ZJt as ye,
  ZRt as be,
  ZS as xe,
  ZU as V,
  _7t as Se,
  _U as Ce,
  a5t as we,
  bE as H,
  bo as Te,
  cfn as U,
  eC as Ee,
  eU as De,
  eln as W,
  f7t as Oe,
  gC as ke,
  gU as Ae,
  h5t as je,
  jEt as Me,
  kAt as Ne,
  ko as Pe,
  m7t as Fe,
  mC as Ie,
  s2t as Le,
  sfn as G,
  tC as Re,
  v5t as ze,
  vYt as Be,
  wG as Ve,
  wo as He,
  xE as Ue,
  xG as We,
  xo as Ge,
  y7t as Ke,
  yo as qe,
  zT as Je,
} from "./app-shared-122c56612a72.js";
import {
  Arn as Ye,
  Ayn as Xe,
  DLt as Ze,
  ELt as Qe,
  Fyn as $e,
  Igt as et,
  Ju as tt,
  Lgt as nt,
  QWt as rt,
  Trn as it,
  _Mn as at,
  aGt as ot,
  bLt as st,
  d_n as ct,
  eyn as lt,
  gMn as ut,
  hC as dt,
  jrn as ft,
  mC as pt,
  m_n as mt,
  oyn as ht,
  qu as gt,
  syn as _t,
  tyn as vt,
  u_n as yt,
  v_n as bt,
  xrn as xt,
  yLt as St,
  yrn as Ct,
  z as wt,
} from "./app-initial-69cd8dbddec5.js";
import { Gt as Tt, Kt as Et } from "./app-primary-1a9a7a89414a.js";
import {
  _ as Dt,
  d as Ot,
  g as kt,
  i as At,
  r as jt,
} from "./computer-use-app-approvals-query-24d042e23f51.js";
var Mt;
function Nt() {
  return (Nt = e(() => {
    (u(), (Mt = ie(`electron:codex-mobile-setup-step-debug-override`, `auto`)));
  }))();
}
var Pt;
function Ft() {
  return (Ft = e(() => {
    Pt =
      `` +
      new URL(`dialog-artwork-allow-host-746dc2210e2f.png`, import.meta.url)
        .href;
  }))();
}
var It;
function Lt() {
  return (Lt = e(() => {
    It =
      `` +
      new URL(`dialog-artwork-connected-d64a0a5b3ba4.png`, import.meta.url)
        .href;
  }))();
}
var Rt;
function zt() {
  return (zt = e(() => {
    Rt =
      `` +
      new URL(`dialog-artwork-initial-cc0c0bc433b6.png`, import.meta.url).href;
  }))();
}
var Bt;
function Vt() {
  return (Vt = e(() => {
    Bt =
      `` + new URL(`dialog-artwork-mfa-1ef45c7be7ea.png`, import.meta.url).href;
  }))();
}
var Ht;
function Ut() {
  return (Ut = e(() => {
    Ht =
      `` +
      new URL(
        `dialog-artwork-waiting-computer-4f22cf5e295b.png`,
        import.meta.url,
      ).href;
  }))();
}
var Wt;
function Gt() {
  return (Gt = e(() => {
    Wt =
      `` +
      new URL(`dialog-artwork-waiting-phone-144d899f2c7b.png`, import.meta.url)
        .href;
  }))();
}
var Kt;
function qt() {
  return (qt = e(() => {
    Kt =
      `` +
      new URL(`page-artwork-allow-host-8f9bb7894769.png`, import.meta.url).href;
  }))();
}
var Jt;
function Yt() {
  return (Yt = e(() => {
    Jt =
      `` + new URL(`page-artwork-mfa-1ee94c4e76aa.png`, import.meta.url).href;
  }))();
}
var Xt;
function Zt() {
  return (Zt = e(() => {
    Xt =
      `` +
      new URL(`page-artwork-waiting-29ce3f3904f9.png`, import.meta.url).href;
  }))();
}
var Qt;
function $t() {
  return ($t = e(() => {
    Qt =
      `` +
      new URL(`page-artwork-shared-effc640bfe3e.png`, import.meta.url).href;
  }))();
}
function en(e) {
  let t = (0, tn.c)(21),
    {
      children: n,
      description: r,
      headerAdornment: i,
      heading: a,
      variant: o,
    } = e,
    s = o === `page` && `max-w-[400px]`,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = w(`flex w-full flex-col gap-2 text-center`, s)),
      (t[0] = s),
      (t[1] = c));
  let l =
      o === `dialog`
        ? `heading-dialog text-pretty`
        : `text-xl leading-tight font-normal text-pretty`,
    u;
  t[2] !== a || t[3] !== l
    ? ((u = (0, nn.jsx)(`div`, { className: l, children: a })),
      (t[2] = a),
      (t[3] = l),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] !== r || t[6] !== o
    ? ((d =
        r == null
          ? null
          : (0, nn.jsx)(`div`, {
              className: w(
                o === `dialog` ? `text-base` : `text-lg`,
                `leading-normal tracking-normal text-pretty text-codex-description`,
              ),
              children: r,
            })),
      (t[5] = r),
      (t[6] = o),
      (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] !== c || t[9] !== u || t[10] !== d
    ? ((f = (0, nn.jsxs)(`div`, { className: c, children: [u, d] })),
      (t[8] = c),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f))
    : (f = t[11]);
  let p;
  t[12] !== i || t[13] !== f
    ? ((p = (0, nn.jsxs)(nn.Fragment, { children: [i, f] })),
      (t[12] = i),
      (t[13] = f),
      (t[14] = p))
    : (p = t[14]);
  let m = p;
  if (o === `dialog`) {
    let e;
    return (
      t[15] !== n || t[16] !== m
        ? ((e = (0, nn.jsxs)(`div`, {
            className: `flex w-full flex-col items-center gap-6 px-6 py-6 select-none`,
            children: [m, n],
          })),
          (t[15] = n),
          (t[16] = m),
          (t[17] = e))
        : (e = t[17]),
      e
    );
  }
  let h;
  return (
    t[18] !== n || t[19] !== m
      ? ((h = (0, nn.jsxs)(`div`, {
          className: `flex w-full max-w-[640px] flex-col items-center gap-6 px-6 text-center select-none`,
          children: [m, n],
        })),
        (t[18] = n),
        (t[19] = m),
        (t[20] = h))
      : (h = t[20]),
    h
  );
}
var tn, nn;
function rn() {
  return (rn = e(() => {
    ((tn = G()), z(), (nn = W()));
  }))();
}
var an;
function on() {
  return (on = e(() => {
    an =
      `` +
      new URL(`page-artwork-background-cf341cdf032f.png`, import.meta.url).href;
  }))();
}
function sn(e) {
  let t = (0, un.c)(13),
    { artworkAlignment: n, artworkSrc: r, children: i, footer: a } = e,
    o = n === void 0 ? `center` : n,
    s;
  t[0] === i
    ? (s = t[1])
    : ((s = (0, K.jsx)(`div`, {
        className: `flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-6 py-12`,
        children: i,
      })),
      (t[0] = i),
      (t[1] = s));
  let c;
  t[2] === a
    ? (c = t[3])
    : ((c =
        a == null
          ? null
          : (0, K.jsx)(`div`, {
              className: `flex shrink-0 justify-center px-6 pb-6`,
              children: a,
            })),
      (t[2] = a),
      (t[3] = c));
  let l;
  t[4] !== s || t[5] !== c
    ? ((l = (0, K.jsxs)(`div`, {
        className: `relative flex min-w-0 flex-1 basis-0 flex-col overflow-hidden`,
        children: [s, c],
      })),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] !== o || t[8] !== r
    ? ((u =
        r == null
          ? null
          : (0, K.jsx)(`div`, {
              className: `hidden min-h-0 min-w-0 flex-1 basis-0 p-3 lg:block`,
              children: (0, K.jsx)(`div`, {
                className: `relative h-full w-full overflow-hidden rounded-xl bg-cover bg-center`,
                style: { backgroundImage: `url(${an})` },
                children: (0, K.jsx)(`img`, {
                  alt: ``,
                  "aria-hidden": !0,
                  className: w(
                    `absolute inset-0 h-full w-full object-contain`,
                    o === `bottom-right` && `object-right-bottom`,
                    o === `center` && `object-center`,
                    o === `right` && `object-right`,
                  ),
                  src: r,
                }),
              }),
            })),
      (t[7] = o),
      (t[8] = r),
      (t[9] = u))
    : (u = t[9]);
  let d;
  return (
    t[10] !== l || t[11] !== u
      ? ((d = (0, K.jsxs)(`div`, {
          className: `flex h-full min-h-0 w-full overflow-hidden bg-surface`,
          children: [l, u],
        })),
        (t[10] = l),
        (t[11] = u),
        (t[12] = d))
      : (d = t[12]),
    d
  );
}
function cn(e) {
  let t = (0, un.c)(2),
    { artworkSrc: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, K.jsx)(`div`, {
          className: `relative h-[214px] overflow-hidden`,
          children: (0, K.jsx)(`img`, {
            alt: ``,
            "aria-hidden": !0,
            className: `h-full w-full object-cover`,
            src: n,
          }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function ln(e) {
  let t = (0, un.c)(6),
    { className: n, onManageConnections: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = w(`justify-center`, n)), (t[0] = n), (t[1] = i));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, K.jsx)(j, {
        id: `codexMobile.setupPage.connected.manageConnections`,
        defaultMessage: `Manage connections`,
        description: `Secondary action on the Codex mobile connected page that opens connection settings`,
      })),
      (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] !== r || t[4] !== i
      ? ((o = (0, K.jsx)(te, {
          color: `ghost`,
          size: `large`,
          className: i,
          onClick: r,
          children: a,
        })),
        (t[3] = r),
        (t[4] = i),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
var un, K;
function dn() {
  return (dn = e(() => {
    ((un = G()), z(), N(), on(), P(), (K = W()));
  }))();
}
function fn() {
  let e = (0, _n.c)(72),
    t = Fe(S),
    { platform: n } = ae(),
    r = Et(p),
    i = he(`410065390`),
    a;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { hostId: p }), (e[0] = a))
    : (a = e[0]);
  let o = Ve(a),
    s = o.available,
    l = Me(ve.keepRemoteControlAwakeWhilePluggedIn),
    u = Se(kt, p),
    d = Ke(At),
    f;
  e[1] === t.query
    ? (f = e[2])
    : ((f = t.query.snapshot(At)), (e[1] = t.query), (e[2] = f));
  let h = f,
    g = he(`3350594701`),
    _;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = []), (e[3] = _))
    : (_ = e[3]);
  let v = !g,
    b;
  e[4] === v ? (b = e[5]) : ((b = { enabled: v }), (e[4] = v), (e[5] = b));
  let { availablePlugins: x, isLoading: C, reload: w } = y(p, _, b),
    T;
  e[6] === g
    ? (T = e[7])
    : ((T = { hostId: p, enabled: g }), (e[6] = g), (e[7] = T));
  let D = de(T),
    O;
  e[8] === D
    ? (O = e[9])
    : ((O = { hostId: p, enabled: D }), (e[8] = D), (e[9] = O));
  let k = le(O),
    A;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = []), (e[10] = A))
    : (A = e[10]);
  let ee;
  e[11] === D
    ? (ee = e[12])
    : ((ee = { hostId: p, roots: A, enabled: D }), (e[11] = D), (e[12] = ee));
  let { data: te, isLoading: ne, refetch: j } = De(ee),
    re;
  e[13] === D
    ? (re = e[14])
    : ((re = { hostId: p, marketplaceKind: `local`, enabled: D }),
      (e[13] = D),
      (e[14] = re));
  let { data: M, isLoading: ie, refetch: N } = E(re),
    oe;
  e[15] !== x ||
  e[16] !== o.available ||
  e[17] !== k ||
  e[18] !== te ||
  e[19] !== D ||
  e[20] !== M ||
  e[21] !== g
    ? ((oe = g
        ? Ae({
            plugins: D
              ? Ce({
                  buildFlavor: c(),
                  plugins: (0, vn.default)([...(te ?? []), ...(M ?? [])], mn),
                })
              : [],
            isComputerUseAvailable: o.available,
            isExternalBrowserUseAvailable: k.available,
            isInAppBrowserUseAvailable: !1,
            isMessagesAvailable: !1,
          })
        : x),
      (e[15] = x),
      (e[16] = o.available),
      (e[17] = k),
      (e[18] = te),
      (e[19] = D),
      (e[20] = M),
      (e[21] = g),
      (e[22] = oe))
    : (oe = e[22]);
  let P = oe,
    ce = g ? ne || ie || o.isLoading || k.isLoading : C,
    F;
  e[23] !== j || e[24] !== N || e[25] !== w || e[26] !== g
    ? ((F = async () => {
        if (!g) {
          await w();
          return;
        }
        await Promise.all([j(), N()]);
      }),
      (e[23] = j),
      (e[24] = N),
      (e[25] = w),
      (e[26] = g),
      (e[27] = F))
    : (F = e[27]);
  let I = F,
    ue;
  e[28] !== P || e[29] !== r || e[30] !== g
    ? ((ue = g ? (P.find(pn) ?? null) : gn(P, yn, r)),
      (e[28] = P),
      (e[29] = r),
      (e[30] = g),
      (e[31] = ue))
    : (ue = e[31]);
  let L = ue,
    fe = L?.plugin.installed === !0 && L.plugin.enabled,
    pe;
  e[32] !== P || e[33] !== r || e[34] !== g
    ? ((pe = hn(P, r, g)), (e[32] = P), (e[33] = r), (e[34] = g), (e[35] = pe))
    : (pe = e[35]);
  let R = pe,
    z;
  e[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = { hostId: p }), (e[36] = z))
    : (z = e[36]);
  let { pendingPluginId: me, setPluginEnabled: ge } = $e(z),
    { installPlugin: B, status: _e } = it(),
    ye;
  e[37] === _e
    ? (ye = e[38])
    : ((ye = xt(_e, { hostId: p })), (e[37] = _e), (e[38] = ye));
  let be = ye,
    xe;
  e[39] === h
    ? (xe = e[40])
    : ((xe = {
        mutationFn: Ot,
        onSuccess: (e) => {
          h.setData((t) => ({
            computerIconDataURL: t?.computerIconDataURL ?? null,
            enabled: e,
            lockIconDataURL: t?.lockIconDataURL ?? null,
          }));
        },
      }),
      (e[39] = h),
      (e[40] = xe));
  let V = se(xe),
    we = n === `macOS` && fe && u && d.data?.enabled != null,
    H;
  e[41] !== L ||
  e[42] !== B ||
  e[43] !== d.data?.enabled ||
  e[44] !== I ||
  e[45] !== ge ||
  e[46] !== V
    ? ((H = (e) => {
        if (L != null) {
          if (!L.plugin.installed) {
            e &&
              B(L, {
                hostId: p,
                marketplaceAnalytics: _t.settings,
                onSuccess: I,
              });
            return;
          }
          if (!e && d.data?.enabled) {
            V.mutate(!1, {
              onSuccess: (e) => {
                e === !1 &&
                  ge({
                    enabled: !1,
                    pluginDisplayName: Ye(L),
                    pluginId: L.plugin.id,
                  });
              },
            });
            return;
          }
          ge({ enabled: e, pluginDisplayName: Ye(L), pluginId: L.plugin.id });
        }
      }),
      (e[41] = L),
      (e[42] = B),
      (e[43] = d.data?.enabled),
      (e[44] = I),
      (e[45] = ge),
      (e[46] = V),
      (e[47] = H))
    : (H = e[47]);
  let Te = H,
    U;
  e[48] !== R || e[49] !== B || e[50] !== I || e[51] !== ge
    ? ((U = (e) => {
        if (R != null) {
          if (!R.plugin.installed) {
            e &&
              B(R, {
                hostId: p,
                marketplaceAnalytics: _t.settings,
                onSuccess: I,
              });
            return;
          }
          ge({ enabled: e, pluginDisplayName: Ye(R), pluginId: R.plugin.id });
        }
      }),
      (e[48] = R),
      (e[49] = B),
      (e[50] = I),
      (e[51] = ge),
      (e[52] = U))
    : (U = e[52]);
  let Ee = U,
    W = R?.plugin.installed === !0 && R.plugin.enabled,
    Oe = ce || R == null || be || me === R.plugin.id,
    ke = ce || L == null || be || V.isPending || me === L.plugin.id,
    je = l ?? !1,
    Ne = d.data?.enabled ?? !1,
    Pe = !fe || d.isLoading || V.isPending,
    Ie;
  e[53] === t
    ? (Ie = e[54])
    : ((Ie = (e) => {
        m(t, ve.keepRemoteControlAwakeWhilePluggedIn, e);
      }),
      (e[53] = t),
      (e[54] = Ie));
  let Le;
  e[55] === V
    ? (Le = e[56])
    : ((Le = (e) => {
        V.mutate(e);
      }),
      (e[55] = V),
      (e[56] = Le));
  let G;
  return (
    e[57] !== fe ||
    e[58] !== Ee ||
    e[59] !== Te ||
    e[60] !== i ||
    e[61] !== s ||
    e[62] !== we ||
    e[63] !== W ||
    e[64] !== Oe ||
    e[65] !== ke ||
    e[66] !== je ||
    e[67] !== Ne ||
    e[68] !== Pe ||
    e[69] !== Ie ||
    e[70] !== Le
      ? ((G = {
          chromeExtensionEnabled: W,
          chromeExtensionToggleDisabled: Oe,
          computerUseEnabled: fe,
          computerUseToggleDisabled: ke,
          keepComputerAwake: je,
          keepComputerAwakeToggleDisabled: !1,
          lockedComputerUseEnabled: Ne,
          lockedComputerUseToggleDisabled: Pe,
          onChromeExtensionEnabledChange: Ee,
          onComputerUseEnabledChange: Te,
          onKeepComputerAwakeChange: Ie,
          onLockedComputerUseEnabledChange: Le,
          showChromeExtensionSetup: i,
          showComputerUseSetup: s,
          showKeepComputerAwake: !0,
          showLockedComputerUse: we,
        }),
        (e[57] = fe),
        (e[58] = Ee),
        (e[59] = Te),
        (e[60] = i),
        (e[61] = s),
        (e[62] = we),
        (e[63] = W),
        (e[64] = Oe),
        (e[65] = ke),
        (e[66] = je),
        (e[67] = Ne),
        (e[68] = Pe),
        (e[69] = Ie),
        (e[70] = Le),
        (e[71] = G))
      : (G = e[71]),
    G
  );
}
function pn(e) {
  let { plugin: t } = e;
  return t.id === we;
}
function mn(e) {
  let { plugin: t } = e;
  return t.id;
}
function hn(e, t, n) {
  return n
    ? ((L.isInternal(c())
        ? [Le.chromeInternal, Le.chromeDev, Le.chrome]
        : [Le.chrome]
      )
        .map((t) => e.find(({ plugin: e }) => e.id === t))
        .find((e) => e != null) ?? null)
    : L.isInternal(c())
      ? (gn(e, Sn, t) ?? gn(e, xn, t) ?? gn(e, bn, t))
      : gn(e, bn, t);
}
function gn(e, t, n) {
  let r = e.filter(
      (e) => e.plugin.name === t || e.plugin.id.split(`@`)[0] === t,
    ),
    i = je(c());
  return (
    (i == null ? void 0 : r.find((e) => e.marketplaceName === i)) ??
    r.find((e) => ze(e.marketplaceName)) ??
    r.find((e) => e.marketplaceName === `openai-curated`) ??
    r.find((e) => at(n, e.marketplacePath)) ??
    null
  );
}
var _n, vn, yn, bn, xn, Sn;
function Cn() {
  return (Cn = e(() => {
    ((_n = G()),
      ye(),
      (vn = t(Ne(), 1)),
      Oe(),
      Be(),
      ft(),
      Dt(),
      s(),
      V(),
      Tt(),
      We(),
      d(),
      ht(),
      Ct(),
      ut(),
      Xe(),
      B(),
      h(),
      O(),
      jt(),
      o(),
      k(),
      C(),
      (yn = `computer-use`),
      (bn = `chrome`),
      (xn = `chrome-dev`),
      (Sn = `chrome-internal`));
  }))();
}
function wn(e) {
  let t = (0, Dn.c)(54),
    { onFinishSetup: n, onManageConnections: r, variant: i } = e,
    a = ue(),
    { platform: o } = ae(),
    s = fn(),
    c = i === `page` ? R : `div`,
    l;
  t[0] === i
    ? (l = t[1])
    : ((l =
        i === `page`
          ? (0, q.jsx)(pt, { className: `size-11 text-default` })
          : void 0),
      (t[0] = i),
      (t[1] = l));
  let u, d;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, q.jsx)(j, {
        id: `codexMobile.setupDialog.connected.heading`,
        defaultMessage: `You’re connected`,
        description: `Heading for the Codex mobile setup connected state`,
      })),
      (d = (0, q.jsx)(j, {
        id: `codexMobile.setupDialog.connected.description`,
        defaultMessage: `Make the most out of your new connection. You can change these later in Settings.`,
        description: `Description for the Codex mobile setup connected state`,
      })),
      (t[2] = u),
      (t[3] = d))
    : ((u = t[2]), (d = t[3]));
  let p =
      i === `dialog`
        ? `flex w-full flex-col gap-2`
        : `w-full max-w-[400px] text-start`,
    m;
  t[4] !== s.keepComputerAwake ||
  t[5] !== s.keepComputerAwakeToggleDisabled ||
  t[6] !== s.onKeepComputerAwakeChange ||
  t[7] !== s.showKeepComputerAwake ||
  t[8] !== a ||
  t[9] !== o ||
  t[10] !== i
    ? ((m = s.showKeepComputerAwake
        ? (0, q.jsx)(En, {
            icon: s.keepComputerAwake
              ? (0, q.jsx)(A, { "aria-hidden": !1, asset: fe })
              : (0, q.jsx)(A, { "aria-hidden": !1, asset: He }),
            variant: i,
            title:
              o === `macOS`
                ? (0, q.jsx)(j, {
                    id: `codexMobile.setupDialog.connected.keepAwake.title`,
                    defaultMessage: `Keep this Mac awake`,
                    description: `Title for keeping the computer awake after mobile setup`,
                  })
                : (0, q.jsx)(j, {
                    id: `codexMobile.setupDialog.connected.keepAwake.title.windows`,
                    defaultMessage: `Keep this PC awake`,
                    description: `Title for keeping the computer awake after mobile setup on Windows or Linux`,
                  }),
            description: (0, q.jsx)(j, {
              id: `codexMobile.setupDialog.connected.keepAwake.description`,
              defaultMessage: `Prevent sleep when this computer is plugged in and remote access is enabled`,
              description: `Description for keeping the computer awake after mobile setup`,
            }),
            trailing: (0, q.jsx)(Ie, {
              checked: s.keepComputerAwake,
              disabled: s.keepComputerAwakeToggleDisabled,
              ariaLabel:
                o === `macOS`
                  ? a.formatMessage({
                      id: `codexMobile.setupDialog.connected.keepAwake.toggle`,
                      defaultMessage: `Keep this Mac awake`,
                      description: `Accessible label for keeping the computer awake toggle`,
                    })
                  : a.formatMessage({
                      id: `codexMobile.setupDialog.connected.keepAwake.toggle.windows`,
                      defaultMessage: `Keep this PC awake`,
                      description: `Accessible label for keeping the computer awake toggle on Windows or Linux`,
                    }),
              onChange: s.onKeepComputerAwakeChange,
            }),
          })
        : null),
      (t[4] = s.keepComputerAwake),
      (t[5] = s.keepComputerAwakeToggleDisabled),
      (t[6] = s.onKeepComputerAwakeChange),
      (t[7] = s.showKeepComputerAwake),
      (t[8] = a),
      (t[9] = o),
      (t[10] = i),
      (t[11] = m))
    : (m = t[11]);
  let h;
  t[12] !== s.computerUseEnabled ||
  t[13] !== s.computerUseToggleDisabled ||
  t[14] !== s.lockedComputerUseEnabled ||
  t[15] !== s.lockedComputerUseToggleDisabled ||
  t[16] !== s.onComputerUseEnabledChange ||
  t[17] !== s.onLockedComputerUseEnabledChange ||
  t[18] !== s.showComputerUseSetup ||
  t[19] !== s.showLockedComputerUse ||
  t[20] !== a ||
  t[21] !== o ||
  t[22] !== i
    ? ((h =
        s.showComputerUseSetup && s.showLockedComputerUse
          ? (0, q.jsx)(En, {
              icon: (0, q.jsx)(A, { "aria-hidden": !1, asset: pe }),
              variant: i,
              title: (0, q.jsx)(j, {
                id: `codexMobile.setupDialog.connected.lockedComputerUse.title`,
                defaultMessage: `Use your Mac apps while locked`,
                description: `Title for enabling Locked Computer Use after mobile setup`,
              }),
              description: (0, q.jsx)(j, {
                id: `codexMobile.setupDialog.connected.lockedComputerUse.description`,
                defaultMessage: `Control Mac apps from your phone. <a>Learn more</a>`,
                description: `Description for enabling Locked Computer Use after mobile setup`,
                values: {
                  a: (e) =>
                    (0, q.jsx)(`a`, {
                      className: `inline-flex text-info`,
                      href: rt,
                      target: `_blank`,
                      rel: `noreferrer`,
                      onClick: i === `dialog` ? Tn : void 0,
                      children: e,
                    }),
                },
              }),
              trailing: (0, q.jsx)(Ie, {
                checked: s.lockedComputerUseEnabled,
                disabled: s.lockedComputerUseToggleDisabled,
                ariaLabel: a.formatMessage({
                  id: `codexMobile.setupDialog.connected.lockedComputerUse.toggle`,
                  defaultMessage: `Use your Mac apps while locked`,
                  description: `Accessible label for the Locked Computer Use setup toggle`,
                }),
                onChange: s.onLockedComputerUseEnabledChange,
              }),
            })
          : s.showComputerUseSetup
            ? (0, q.jsx)(En, {
                icon: (0, q.jsx)(A, { "aria-hidden": !1, asset: f }),
                variant: i,
                title: (0, q.jsx)(j, {
                  id: `codexMobile.setupDialog.connected.computerUse.title`,
                  defaultMessage: `Enable computer use`,
                  description: `Title for enabling Computer Use after mobile setup`,
                }),
                description:
                  o === `macOS`
                    ? (0, q.jsx)(j, {
                        id: `codexMobile.setupDialog.connected.computerUse.description`,
                        defaultMessage: `Let ChatGPT control apps on your Mac`,
                        description: `Description for enabling Computer Use after mobile setup`,
                      })
                    : (0, q.jsx)(j, {
                        id: `codexMobile.setupDialog.connected.computerUse.description.windows`,
                        defaultMessage: `Let ChatGPT control apps on your PC`,
                        description: `Description for enabling Computer Use after mobile setup on Windows or Linux`,
                      }),
                trailing: (0, q.jsx)(Ie, {
                  checked: s.computerUseEnabled,
                  disabled: s.computerUseToggleDisabled,
                  ariaLabel: a.formatMessage({
                    id: `codexMobile.setupDialog.connected.computerUse.toggle`,
                    defaultMessage: `Enable computer use`,
                    description: `Accessible label for the Computer Use setup toggle`,
                  }),
                  onChange: s.onComputerUseEnabledChange,
                }),
              })
            : null),
      (t[12] = s.computerUseEnabled),
      (t[13] = s.computerUseToggleDisabled),
      (t[14] = s.lockedComputerUseEnabled),
      (t[15] = s.lockedComputerUseToggleDisabled),
      (t[16] = s.onComputerUseEnabledChange),
      (t[17] = s.onLockedComputerUseEnabledChange),
      (t[18] = s.showComputerUseSetup),
      (t[19] = s.showLockedComputerUse),
      (t[20] = a),
      (t[21] = o),
      (t[22] = i),
      (t[23] = h))
    : (h = t[23]);
  let g;
  t[24] !== s.chromeExtensionEnabled ||
  t[25] !== s.chromeExtensionToggleDisabled ||
  t[26] !== s.onChromeExtensionEnabledChange ||
  t[27] !== s.showChromeExtensionSetup ||
  t[28] !== a ||
  t[29] !== i
    ? ((g = s.showChromeExtensionSetup
        ? (0, q.jsx)(En, {
            icon: (0, q.jsx)(A, { "aria-hidden": !1, asset: Pe }),
            variant: i,
            title: (0, q.jsx)(j, {
              id: `codexMobile.setupDialog.connected.chromeExtension.title`,
              defaultMessage: `Set up Chrome extension`,
              description: `Title for setting up the Chrome extension after mobile setup`,
            }),
            description: (0, q.jsx)(j, {
              id: `codexMobile.setupDialog.connected.chromeExtension.description`,
              defaultMessage: `Let ChatGPT navigate websites and fill out forms`,
              description: `Description for installing the Chrome extension after mobile setup`,
            }),
            trailing: (0, q.jsx)(Ie, {
              checked: s.chromeExtensionEnabled,
              disabled: s.chromeExtensionToggleDisabled,
              ariaLabel: a.formatMessage({
                id: `codexMobile.setupDialog.connected.chromeExtension.toggle`,
                defaultMessage: `Set up Chrome extension`,
                description: `Accessible label for the Chrome extension setup toggle`,
              }),
              onChange: s.onChromeExtensionEnabledChange,
            }),
          })
        : null),
      (t[24] = s.chromeExtensionEnabled),
      (t[25] = s.chromeExtensionToggleDisabled),
      (t[26] = s.onChromeExtensionEnabledChange),
      (t[27] = s.showChromeExtensionSetup),
      (t[28] = a),
      (t[29] = i),
      (t[30] = g))
    : (g = t[30]);
  let _;
  t[31] !== c || t[32] !== p || t[33] !== m || t[34] !== h || t[35] !== g
    ? ((_ = (0, q.jsxs)(c, { className: p, children: [m, h, g] })),
      (t[31] = c),
      (t[32] = p),
      (t[33] = m),
      (t[34] = h),
      (t[35] = g),
      (t[36] = _))
    : (_ = t[36]);
  let v = i === `page` && `w-[256px]`,
    y;
  t[37] === v
    ? (y = t[38])
    : ((y = w(`justify-center`, v)), (t[37] = v), (t[38] = y));
  let b;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, q.jsx)(j, {
        id: `codexMobile.setupDialog.connected.finish`,
        defaultMessage: `Done`,
        description: `Primary action for the Codex mobile setup connected state`,
      })),
      (t[39] = b))
    : (b = t[39]);
  let x;
  t[40] !== n || t[41] !== y
    ? ((x = (0, q.jsx)(`div`, {
        className: `flex flex-wrap items-center justify-center gap-3`,
        children: (0, q.jsx)(te, {
          size: `large`,
          className: y,
          onClick: n,
          children: b,
        }),
      })),
      (t[40] = n),
      (t[41] = y),
      (t[42] = x))
    : (x = t[42]);
  let S;
  t[43] !== r || t[44] !== i
    ? ((S =
        i === `page` && r != null
          ? (0, q.jsx)(ln, { className: `w-[256px]`, onManageConnections: r })
          : null),
      (t[43] = r),
      (t[44] = i),
      (t[45] = S))
    : (S = t[45]);
  let C;
  t[46] !== x || t[47] !== S
    ? ((C = (0, q.jsxs)(`div`, {
        className: `flex w-full flex-col items-center gap-3`,
        children: [x, S],
      })),
      (t[46] = x),
      (t[47] = S),
      (t[48] = C))
    : (C = t[48]);
  let T;
  return (
    t[49] !== l || t[50] !== C || t[51] !== _ || t[52] !== i
      ? ((T = (0, q.jsx)(q.Fragment, {
          children: (0, q.jsxs)(en, {
            variant: i,
            headerAdornment: l,
            heading: u,
            description: d,
            children: [_, C],
          }),
        })),
        (t[49] = l),
        (t[50] = C),
        (t[51] = _),
        (t[52] = i),
        (t[53] = T))
      : (T = t[53]),
    T
  );
}
function Tn(e) {
  vt({
    event: e,
    href: rt,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
  });
}
function En(e) {
  let t = (0, Dn.c)(22),
    { description: n, icon: r, title: i, trailing: a, variant: o } = e;
  if (o === `page`) {
    let e;
    return (
      t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
        ? ((e = (0, q.jsx)(re, {
            controlSizing: `content`,
            description: n,
            icon: r,
            label: i,
            control: a,
          })),
          (t[0] = n),
          (t[1] = r),
          (t[2] = i),
          (t[3] = a),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let s;
  t[5] === r
    ? (s = t[6])
    : ((s = (0, q.jsx)(`div`, {
        className: `flex size-11 shrink-0 items-center justify-center text-default`,
        children: r,
      })),
      (t[5] = r),
      (t[6] = s));
  let c;
  t[7] === i
    ? (c = t[8])
    : ((c = (0, q.jsx)(`div`, {
        className: `text-sm text-default`,
        children: i,
      })),
      (t[7] = i),
      (t[8] = c));
  let l;
  t[9] === n
    ? (l = t[10])
    : ((l = (0, q.jsx)(`div`, {
        className: `text-xs text-codex-description`,
        children: n,
      })),
      (t[9] = n),
      (t[10] = l));
  let u;
  t[11] !== c || t[12] !== l
    ? ((u = (0, q.jsxs)(`div`, {
        className: `min-w-0 flex-1`,
        children: [c, l],
      })),
      (t[11] = c),
      (t[12] = l),
      (t[13] = u))
    : (u = t[13]);
  let d;
  t[14] !== s || t[15] !== u
    ? ((d = (0, q.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-center gap-3 text-start`,
        children: [s, u],
      })),
      (t[14] = s),
      (t[15] = u),
      (t[16] = d))
    : (d = t[16]);
  let f;
  t[17] === a
    ? (f = t[18])
    : ((f = (0, q.jsx)(`div`, {
        className: `shrink-0 text-codex-description`,
        children: a,
      })),
      (t[17] = a),
      (t[18] = f));
  let p;
  return (
    t[19] !== d || t[20] !== f
      ? ((p = (0, q.jsxs)(`div`, {
          className: `flex items-center justify-between gap-4 px-[14px] py-2 text-start`,
          children: [d, f],
        })),
        (t[19] = d),
        (t[20] = f),
        (t[21] = p))
      : (p = t[21]),
    p
  );
}
var Dn, q;
function On() {
  return (On = e(() => {
    ((Dn = G()),
      r(),
      oe(),
      g(),
      l(),
      Ge(),
      z(),
      N(),
      ot(),
      P(),
      lt(),
      F(),
      ke(),
      d(),
      dt(),
      x(),
      _(),
      rn(),
      dn(),
      Cn(),
      (q = W()));
  }))();
}
var kn;
function An() {
  return (An = e(() => {
    kn = `<?xml version="1.0" encoding="utf-8"?>
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1000" height="1000" viewBox="0 0 1000 1000" enable-background="new 0 0 1000 1000" xml:space="preserve"><g transform="translate(0,0) scale(1.0,1.0)"><svg width="1000" height="1000" viewBox="0 0 740 740" enable-background="new 0 0 1000 1000" xml:space="preserve"><rect x="0" y="0" width="740" height="740" fill="var(--color-surface)" opacity="1.0" /><circle cx="270.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="110.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="110.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><path d="M80 80 H192.0 A28.0 28.0 0 0 1 220 108.0 V192.0 A28.0 28.0 0 0 1 192.0 220 H108.0 A28.0 28.0 0 0 1 80 192.0 V108.0 A28.0 28.0 0 0 1 108 80 Z M100.0 100.0 H180.0 A20.0 20.0 0 0 1 200.0 120.0 V180.0 A20.0 20.0 0 0 1 180.0 200.0 H120.0 A20.0 20.0 0 0 1 100.0 180.0 V120.0 A20.0 20.0 0 0 1 120.0 100.0 Z" fill-rule="evenodd" fill="currentColor" opacity="1.0" /><path d="M520 80 H632.0 A28.0 28.0 0 0 1 660 108.0 V192.0 A28.0 28.0 0 0 1 632.0 220 H548.0 A28.0 28.0 0 0 1 520 192.0 V108.0 A28.0 28.0 0 0 1 548 80 Z M540.0 100.0 H620.0 A20.0 20.0 0 0 1 640.0 120.0 V180.0 A20.0 20.0 0 0 1 620.0 200.0 H560.0 A20.0 20.0 0 0 1 540.0 180.0 V120.0 A20.0 20.0 0 0 1 560.0 100.0 Z" fill-rule="evenodd" fill="currentColor" opacity="1.0" /><rect x="120" y="120" rx="20.0" ry="20.0" width="60" height="60" fill="currentColor" opacity="1.0" /><rect x="560" y="120" rx="20.0" ry="20.0" width="60" height="60" fill="currentColor" opacity="1.0" /><path d="M80 520 H192.0 A28.0 28.0 0 0 1 220 548.0 V632.0 A28.0 28.0 0 0 1 192.0 660 H108.0 A28.0 28.0 0 0 1 80 632.0 V548.0 A28.0 28.0 0 0 1 108 520 Z M100.0 540.0 H180.0 A20.0 20.0 0 0 1 200.0 560.0 V620.0 A20.0 20.0 0 0 1 180.0 640.0 H120.0 A20.0 20.0 0 0 1 100.0 620.0 V560.0 A20.0 20.0 0 0 1 120.0 540.0 Z" fill-rule="evenodd" fill="currentColor" opacity="1.0" /><rect x="120" y="560" rx="20.0" ry="20.0" width="60" height="60" fill="currentColor" opacity="1.0" /></svg></g></svg>`;
  }))();
}
var jn;
function Mn() {
  return (Mn = e(() => {
    jn = {
      androidDots: new URL(
        `` + new URL(`android_dots-d1c933e95c03.svg`, import.meta.url).href,
        `` + import.meta.url,
      ).href,
      corners: new URL(
        `` + new URL(`corners-8e459ab5a395.svg`, import.meta.url).href,
        `` + import.meta.url,
      ).href,
      iosDots: new URL(
        `` + new URL(`dots-bf4432a1fba5.svg`, import.meta.url).href,
        `` + import.meta.url,
      ).href,
    };
  }))();
}
function Nn({ onArtworkReady: e, svgMarkup: t }) {
  let n = a(),
    r = (0, J.useId)().replaceAll(`:`, ``),
    i = (0, J.useRef)(null),
    o = (0, J.useRef)(null),
    s = (0, J.useRef)(null),
    c = (0, J.useRef)({ current: null, lastSampledAt: 0, trail: [] }),
    l = (0, J.useRef)(null),
    u = (0, J.useRef)(null),
    d = (0, J.useRef)(null),
    f = (0, J.useCallback)(function e(t) {
      let n = s.current,
        r = o.current,
        i = l.current;
      if (((l.current = null), n != null && r != null && i != null)) {
        let e = r.createSVGPoint();
        ((e.x = i.x), (e.y = i.y));
        let a = r.getScreenCTM();
        if (a != null) {
          let r = e.matrixTransform(a.inverse()),
            i = c.current;
          (i.current != null && t - i.lastSampledAt >= Qn
            ? (i.trail.unshift({
                sampledAt: t,
                x: i.current.x,
                y: i.current.y,
              }),
              i.trail.length > Xn && i.trail.pop(),
              (i.lastSampledAt = t))
            : (i.current ?? (i.lastSampledAt = t)),
            (i.current = r),
            Un(n.brushSpot, r, 1),
            n.brushOverlay.setAttribute(`opacity`, `1`));
        }
      }
      if (n != null) {
        let e = c.current.trail;
        for (; e.length > 0 && t - e[e.length - 1].sampledAt >= Yn; ) e.pop();
        for (let [r, i] of n.trailSpots.entries()) {
          let n = e[r];
          if (n == null) {
            i.maskRect.setAttribute(`opacity`, `0`);
            continue;
          }
          Un(i, n, (1 - (t - n.sampledAt) / Yn) * (1 - r / Xn) * Zn);
        }
      }
      let a = d.current;
      if (n != null && a != null) {
        let e = Math.min(1, (t - a.startedAt) / $n),
          r = a.maxRadius * e,
          i = Math.max(0, r - tr),
          o = Math.min(a.maxRadius, r + tr),
          [s, c, l] = n.rippleStops;
        (s.setAttribute(`offset`, String(i / a.maxRadius)),
          c.setAttribute(`offset`, String(r / a.maxRadius)),
          l.setAttribute(`offset`, String(o / a.maxRadius)),
          n.rippleOverlay.setAttribute(`opacity`, String(1 - e * 0.18)),
          e >= 1 &&
            ((d.current = null), n.rippleOverlay.setAttribute(`opacity`, `0`)));
      }
      u.current =
        d.current != null ||
        l.current != null ||
        (n != null && c.current.trail.length > 0)
          ? requestAnimationFrame(e)
          : null;
    }, []),
    p = (0, J.useCallback)(() => {
      u.current ??= requestAnimationFrame(f);
    }, [f]);
  ((0, J.useEffect)(() => {
    n &&
      ((d.current = null),
      (l.current = null),
      Wn(c.current, s.current),
      s.current?.rippleOverlay.setAttribute(`opacity`, `0`),
      u.current != null &&
        (cancelAnimationFrame(u.current), (u.current = null)));
  }, [n]),
    (0, J.useEffect)(() => {
      let t = i.current?.querySelector(`svg`);
      if (t == null) return;
      let n = c.current,
        a = Pn(t, r);
      return (
        (o.current = t),
        (s.current = a),
        (l.current = null),
        Wn(n, a),
        e?.(),
        () => {
          ((o.current = null),
            (s.current = null),
            (d.current = null),
            (l.current = null),
            Wn(n, null),
            u.current != null &&
              (cancelAnimationFrame(u.current), (u.current = null)),
            Gn(t, a));
        }
      );
    }, [e, r, t]));
  let m = (0, J.useCallback)(() => {
    if (n) return;
    let e = o.current;
    if (e == null) return;
    let t = e.viewBox.baseVal;
    ((d.current = {
      maxRadius: Math.hypot(t.width / 2, t.height / 2),
      startedAt: performance.now(),
    }),
      p());
  }, [p, n]);
  function h(e) {
    n || ((l.current = { x: e.clientX, y: e.clientY }), p());
  }
  function g() {
    ((l.current = null), Wn(c.current, s.current));
  }
  return { clearPaint: g, paintDots: h, rootRef: i, triggerRipple: m };
}
function Pn(e, t) {
  let n = Kn(`g`),
    r = `interactive-dots-${t}`;
  n.id = r;
  let i = Array.from(e.querySelectorAll(`:scope > path`)).map((e) => {
      let t = e.getAttribute(`fill`);
      return (
        e.removeAttribute(`fill`),
        n.appendChild(e),
        { fill: t, path: e }
      );
    }),
    a = Kn(`defs`),
    o = Fn(e, `interactive-brush-${t}`),
    s = Array.from({ length: Xn }, (n, r) =>
      Fn(e, `interactive-brush-trail-${r}-${t}`),
    ),
    c = Bn(e, `interactive-brush-${t}-mask`);
  c.append(o.maskRect, ...s.map(({ maskRect: e }) => e));
  let { gradient: l, stops: u } = Ln(e, `interactive-ripple-${t}`),
    d = zn(e, l);
  (a.append(n, o.gradient, ...s.map(({ gradient: e }) => e), c, l, d),
    e.prepend(a));
  let f = Hn(r, `currentColor`, `1`),
    p = Hn(r, `var(--color-chart-blue)`, `0`, c.id, Jn),
    m = Hn(r, `var(--color-chart-blue)`, `0`, d.id, er);
  return (
    e.append(f, p, m),
    {
      baseOverlay: f,
      brushOverlay: p,
      brushSpot: o,
      defs: a,
      originalPathFills: i,
      rippleOverlay: m,
      rippleStops: u,
      trailSpots: s,
    }
  );
}
function Fn(e, t) {
  let n = In(t),
    r = Vn(e);
  return (
    r.setAttribute(`fill`, `url(#${n.id})`),
    r.setAttribute(`opacity`, `0`),
    { gradient: n, maskRect: r }
  );
}
function In(e) {
  let t = Kn(`radialGradient`);
  return (
    (t.id = e),
    t.setAttribute(`gradientUnits`, `userSpaceOnUse`),
    t.setAttribute(`cx`, `-72`),
    t.setAttribute(`cy`, `-72`),
    t.setAttribute(`r`, String(qn)),
    t.append(
      Rn(`0`, `1`),
      Rn(`0.58`, `0.61`),
      Rn(`0.99`, `0.23`),
      Rn(`1`, `0`),
    ),
    t
  );
}
function Ln(e, t) {
  let n = Kn(`radialGradient`),
    r = e.viewBox.baseVal,
    i = [Rn(`0`, `0`), Rn(`0`, `1`), Rn(`0`, `0`)];
  return (
    (n.id = t),
    n.setAttribute(`gradientUnits`, `userSpaceOnUse`),
    n.setAttribute(`cx`, String(r.x + r.width / 2)),
    n.setAttribute(`cy`, String(r.y + r.height / 2)),
    n.setAttribute(`r`, String(Math.hypot(r.width / 2, r.height / 2))),
    n.append(...i),
    { gradient: n, stops: i }
  );
}
function Rn(e, t) {
  let n = Kn(`stop`);
  return (
    n.setAttribute(`offset`, e),
    n.setAttribute(`stop-color`, `white`),
    n.setAttribute(`stop-opacity`, t),
    n
  );
}
function zn(e, t) {
  let n = Bn(e, `${t.id}-mask`),
    r = Vn(e);
  return (r.setAttribute(`fill`, `url(#${t.id})`), n.appendChild(r), n);
}
function Bn(e, t) {
  let n = Kn(`mask`),
    r = e.viewBox.baseVal;
  return (
    (n.id = t),
    n.setAttribute(`maskUnits`, `userSpaceOnUse`),
    n.setAttribute(`x`, String(r.x)),
    n.setAttribute(`y`, String(r.y)),
    n.setAttribute(`width`, String(r.width)),
    n.setAttribute(`height`, String(r.height)),
    n
  );
}
function Vn(e) {
  let t = Kn(`rect`),
    n = e.viewBox.baseVal;
  return (
    t.setAttribute(`x`, String(n.x)),
    t.setAttribute(`y`, String(n.y)),
    t.setAttribute(`width`, String(n.width)),
    t.setAttribute(`height`, String(n.height)),
    t
  );
}
function Hn(e, t, n, r, i) {
  let a = Kn(`use`);
  return (
    a.setAttribute(`href`, `#${e}`),
    a.setAttribute(`fill`, t),
    a.setAttribute(`opacity`, n),
    a.setAttribute(`pointer-events`, `none`),
    r != null && a.setAttribute(`mask`, `url(#${r})`),
    i != null &&
      (a.setAttribute(`stroke`, t), a.setAttribute(`stroke-width`, String(i))),
    a
  );
}
function Un(e, t, n) {
  (e.gradient.setAttribute(`cx`, String(t.x)),
    e.gradient.setAttribute(`cy`, String(t.y)),
    e.maskRect.setAttribute(`opacity`, String(n)));
}
function Wn(e, t) {
  ((e.current = null),
    (e.lastSampledAt = 0),
    (e.trail.length = 0),
    t?.brushOverlay.setAttribute(`opacity`, `0`));
}
function Gn(e, t) {
  if (t.defs.parentNode === e) {
    for (let { fill: n, path: r } of t.originalPathFills)
      (n == null ? r.removeAttribute(`fill`) : r.setAttribute(`fill`, n),
        e.insertBefore(r, t.baseOverlay));
    (t.baseOverlay.remove(),
      t.brushOverlay.remove(),
      t.rippleOverlay.remove(),
      t.defs.remove());
  }
}
function Kn(e) {
  return document.createElementNS(nr, e);
}
var J, qn, Jn, Yn, Xn, Zn, Qn, $n, er, tr, nr;
function rr() {
  return (rr = e(() => {
    ((J = U()),
      Je(),
      (qn = 72),
      (Jn = 1),
      (Yn = 720),
      (Xn = 8),
      (Zn = 0.75),
      (Qn = 55),
      ($n = 760),
      (er = 1.4),
      (tr = 42),
      (nr = `http://www.w3.org/2000/svg`));
  }))();
}
function ir(e) {
  let t = (0, ar.c)(13),
    { onArtworkReady: n, ref: r, svgMarkup: i } = e,
    a;
  t[0] !== n || t[1] !== i
    ? ((a = { onArtworkReady: n, svgMarkup: i }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let { clearPaint: o, paintDots: s, rootRef: c, triggerRipple: l } = Nn(a),
    u,
    d;
  (t[3] === l
    ? ((u = t[4]), (d = t[5]))
    : ((u = () => ({ triggerRipple: l })),
      (d = [l]),
      (t[3] = l),
      (t[4] = u),
      (t[5] = d)),
    (0, or.useImperativeHandle)(r, u, d));
  let f;
  t[6] === i ? (f = t[7]) : ((f = { __html: i }), (t[6] = i), (t[7] = f));
  let p;
  return (
    t[8] !== o || t[9] !== s || t[10] !== c || t[11] !== f
      ? ((p = (0, sr.jsx)(`div`, {
          ref: c,
          "aria-hidden": `true`,
          className: `absolute inset-0 h-full w-full text-default [&_svg]:block [&_svg]:size-full [&_svg>path]:fill-current`,
          onPointerLeave: o,
          onPointerMove: s,
          dangerouslySetInnerHTML: f,
        })),
        (t[8] = o),
        (t[9] = s),
        (t[10] = c),
        (t[11] = f),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
var ar, or, sr;
function cr() {
  return (cr = e(() => {
    ((ar = G()), (or = U()), rr(), (sr = W()));
  }))();
}
var lr;
function ur() {
  return (ur = e(() => {
    lr =
      `` +
      new URL(`codex-home-hero-dark-still-38dcfbc5c531.png`, import.meta.url)
        .href;
  }))();
}
var dr;
function fr() {
  return (fr = e(() => {
    dr =
      `` +
      new URL(`codex-home-hero-dark-3f0460c4764f.mp4`, import.meta.url).href;
  }))();
}
var pr;
function mr() {
  return (mr = e(() => {
    pr =
      `` +
      new URL(`codex-home-hero-light-still-90edccb8aa07.png`, import.meta.url)
        .href;
  }))();
}
var hr;
function gr() {
  return (gr = e(() => {
    hr =
      `` +
      new URL(`codex-home-hero-light-b28a9df8176a.mp4`, import.meta.url).href;
  }))();
}
var _r;
function vr() {
  return (vr = e(() => {
    _r = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M5.80156 -4.86374e-05C6.69258 0.000117442 7.50897 0.323687 8.13906 0.857764C8.34796 0.820083 8.56404 0.799179 8.78359 0.79917C10.781 0.799774 12.4005 2.41954 12.4008 4.41714C12.4007 4.6366 12.3791 4.85173 12.3414 5.06011C12.8758 5.69048 13.1999 6.50778 13.2 7.39917C13.1997 8.96866 12.1997 10.3027 10.8039 10.8039C10.3028 12.1998 8.96867 13.1997 7.39922 13.2C6.50789 13.1999 5.69129 12.8758 5.06094 12.3414C4.8524 12.3791 4.63674 12.4007 4.41719 12.4007C2.41956 12.4005 0.80032 10.7805 0.8 8.78276C0.800026 8.56309 0.820863 8.34776 0.858594 8.13901C0.361897 7.55298 0.0471584 6.80587 0.00546875 5.98745L0 5.80073C0.000176183 4.23141 0.999616 2.89589 2.39531 2.39448C2.89683 0.998761 4.23227 -3.48408e-05 5.80156 -4.86374e-05Z" fill="white"/>
</svg>
`;
  }))();
}
function yr(e) {
  let t = (0, xr.c)(35),
    { ariaLabel: n, className: r, onClick: i } = e,
    o = a(),
    s = (0, Sr.useRef)(null),
    c = Ue() === !0,
    [l, u] = (0, Sr.useState)(null),
    d = c ? `dark` : `light`,
    { stillSrc: f, videoSrc: p } = wr[d],
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = () => {
        let e = s.current;
        e != null && (e.pause(), (e.currentTime = 0));
      }),
      (t[0] = m))
    : (m = t[0]);
  let h = m,
    g;
  t[1] !== o || t[2] !== d || t[3] !== l
    ? ((g = () => {
        if (o || l === d) return;
        let e = s.current;
        e != null && e.paused && ((e.currentTime = 0), e.play()?.catch(br));
      }),
      (t[1] = o),
      (t[2] = d),
      (t[3] = l),
      (t[4] = g))
    : (g = t[4]);
  let _ = g,
    v;
  t[5] === r
    ? (v = t[6])
    : ((v = w(`size-full shrink-0 object-contain`, r)), (t[5] = r), (t[6] = v));
  let y = v;
  if (o || l === d) {
    let e;
    t[7] === r
      ? (e = t[8])
      : ((e = w(`cursor-interaction overflow-hidden`, r)),
        (t[7] = r),
        (t[8] = e));
    let a;
    t[9] !== y || t[10] !== f
      ? ((a = (0, Cr.jsx)(`img`, {
          alt: ``,
          "aria-hidden": `true`,
          className: y,
          src: f,
        })),
        (t[9] = y),
        (t[10] = f),
        (t[11] = a))
      : (a = t[11]);
    let o;
    return (
      t[12] !== n || t[13] !== i || t[14] !== e || t[15] !== a
        ? ((o = (0, Cr.jsx)(`button`, {
            type: `button`,
            "aria-label": n,
            className: e,
            style: Er,
            onClick: i,
            children: a,
          })),
          (t[12] = n),
          (t[13] = i),
          (t[14] = e),
          (t[15] = a),
          (t[16] = o))
        : (o = t[16]),
      o
    );
  }
  let b;
  t[17] === r
    ? (b = t[18])
    : ((b = w(`cursor-interaction overflow-hidden`, r)),
      (t[17] = r),
      (t[18] = b));
  let x;
  t[19] === _
    ? (x = t[20])
    : ((x = (e) => {
        e.pointerType === `mouse` && _();
      }),
      (t[19] = _),
      (t[20] = x));
  let S;
  t[21] === d
    ? (S = t[22])
    : ((S = () => {
        u(d);
      }),
      (t[21] = d),
      (t[22] = S));
  let C;
  t[23] !== y ||
  t[24] !== f ||
  t[25] !== x ||
  t[26] !== S ||
  t[27] !== d ||
  t[28] !== p
    ? ((C = (0, Cr.jsx)(
        `video`,
        {
          ref: s,
          "aria-hidden": `true`,
          className: y,
          muted: !0,
          playsInline: !0,
          poster: f,
          preload: `auto`,
          src: p,
          onPointerEnter: x,
          onEnded: h,
          onError: S,
        },
        d,
      )),
      (t[23] = y),
      (t[24] = f),
      (t[25] = x),
      (t[26] = S),
      (t[27] = d),
      (t[28] = p),
      (t[29] = C))
    : (C = t[29]);
  let T;
  return (
    t[30] !== n || t[31] !== i || t[32] !== b || t[33] !== C
      ? ((T = (0, Cr.jsx)(`button`, {
          type: `button`,
          "aria-label": n,
          className: b,
          style: Er,
          onClick: i,
          children: C,
        })),
        (t[30] = n),
        (t[31] = i),
        (t[32] = b),
        (t[33] = C),
        (t[34] = T))
      : (T = t[34]),
    T
  );
}
function br() {}
var xr, Sr, Cr, wr, Tr, Er;
function Dr() {
  return (Dr = e(() => {
    ((xr = G()),
      z(),
      (Sr = U()),
      ur(),
      fr(),
      mr(),
      gr(),
      vr(),
      Je(),
      H(),
      (Cr = W()),
      (wr = {
        dark: { stillSrc: lr, videoSrc: dr },
        light: { stillSrc: pr, videoSrc: hr },
      }),
      (Tr = `url(${M(_r)})`),
      (Er = {
        maskImage: Tr,
        maskMode: `alpha`,
        maskPosition: `calc(50% + 1px) calc(50% + 1px)`,
        maskRepeat: `no-repeat`,
        maskSize: `90% 90%`,
        WebkitMaskImage: Tr,
        WebkitMaskPosition: `calc(50% + 1px) calc(50% + 1px)`,
        WebkitMaskRepeat: `no-repeat`,
        WebkitMaskSize: `90% 90%`,
      }));
  }))();
}
function Or(e) {
  let t = Mr.get(e);
  if (t != null) return t;
  let n = fetch(e).then((e) => {
    if (!e.ok) throw Error(`Failed to load QR dots artwork.`);
    return e.text();
  });
  return (Mr.set(e, n), n);
}
function kr(e) {
  let t = (0, Ar.c)(5),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = { markup: ``, src: e }), (t[0] = e), (t[1] = n));
  let [r, i] = (0, jr.useState)(n),
    a,
    o;
  return (
    t[2] === e
      ? ((a = t[3]), (o = t[4]))
      : ((a = () => {
          let t = !0;
          return (
            Or(e)
              .then((n) => {
                t && i({ markup: n, src: e });
              })
              .catch(() => {
                Mr.delete(e);
              }),
            () => {
              t = !1;
            }
          );
        }),
        (o = [e]),
        (t[2] = e),
        (t[3] = a),
        (t[4] = o)),
    (0, jr.useEffect)(a, o),
    r.src === e ? r.markup : ``
  );
}
var Ar, jr, Mr;
function Nr() {
  return (Nr = e(() => {
    ((Ar = G()), (jr = U()), (Mr = new Map()));
  }))();
}
function Pr(e) {
  let t = (0, ti.c)(11),
    {
      ariaLabel: n,
      centerLogoAriaLabel: r,
      fullscreen: i,
      pairingCode: a,
      platform: o,
      size: s,
    } = e,
    c = i !== void 0 && i,
    l = s === void 0 ? `default` : s;
  if (a != null) {
    let e;
    return (
      t[0] !== n || t[1] !== r || t[2] !== c || t[3] !== a || t[4] !== l
        ? ((e = (0, X.jsx)(Fr, {
            ariaLabel: n,
            centerLogoAriaLabel: r,
            fullscreen: c,
            pairingCode: a,
            size: l,
          })),
          (t[0] = n),
          (t[1] = r),
          (t[2] = c),
          (t[3] = a),
          (t[4] = l),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let u;
  return (
    t[6] !== n || t[7] !== r || t[8] !== o || t[9] !== l
      ? ((u = (0, X.jsx)(Lr, {
          ariaLabel: n,
          centerLogoAriaLabel: r,
          platform: o,
          size: l,
        })),
        (t[6] = n),
        (t[7] = r),
        (t[8] = o),
        (t[9] = l),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
function Fr(e) {
  let t = (0, ti.c)(11),
    {
      ariaLabel: n,
      centerLogoAriaLabel: r,
      fullscreen: i,
      pairingCode: a,
      size: o,
    } = e,
    s = o === void 0 ? `default` : o,
    c;
  if (t[0] !== i || t[1] !== a) {
    let e = new URL(`https://chatgpt.com/codex/pair`);
    (e.searchParams.set(`pairing_code`, a),
      (c = Vr(e.toString(), i ? `L` : `M`, !i)),
      (t[0] = i),
      (t[1] = a),
      (t[2] = c));
  } else c = t[2];
  let l = c;
  if (i) {
    let e;
    return (
      t[3] !== n || t[4] !== l
        ? ((e = (0, X.jsx)(Ir, { ariaLabel: n, ...l })),
          (t[3] = n),
          (t[4] = l),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let u;
  return (
    t[6] !== n || t[7] !== r || t[8] !== l || t[9] !== s
      ? ((u = (0, X.jsx)(Br, {
          ariaLabel: n,
          centerLogoAriaLabel: r,
          size: s,
          ...l,
        })),
        (t[6] = n),
        (t[7] = r),
        (t[8] = l),
        (t[9] = s),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
function Ir(e) {
  let t = (0, ti.c)(8),
    { ariaLabel: n, cornersMarkup: r, dotsMarkup: i } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = (0, X.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `absolute inset-0 [&>svg]:block [&>svg]:h-full [&>svg]:w-full`,
        dangerouslySetInnerHTML: { __html: r },
      })),
      (t[0] = r),
      (t[1] = a));
  let o;
  t[2] === i
    ? (o = t[3])
    : ((o = (0, X.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `absolute inset-0 [&>svg]:block [&>svg]:h-full [&>svg]:w-full`,
        dangerouslySetInnerHTML: { __html: i },
      })),
      (t[2] = i),
      (t[3] = o));
  let s;
  return (
    t[4] !== n || t[5] !== a || t[6] !== o
      ? ((s = (0, X.jsxs)(`div`, {
          "aria-label": n,
          className: `relative size-[min(640px,calc(100vw-48px),calc(100dvh-96px))] overflow-hidden rounded-[48px] bg-surface-elevated-secondary text-default`,
          role: `img`,
          children: [a, o],
        })),
        (t[4] = n),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function Lr(e) {
  let t = (0, ti.c)(7),
    { ariaLabel: n, centerLogoAriaLabel: r, platform: i, size: a } = e,
    o = a === void 0 ? `default` : a;
  if (i === `android`) {
    let e;
    return (
      t[0] !== n || t[1] !== o
        ? ((e = (0, X.jsx)(Rr, { ariaLabel: n, size: o })),
          (t[0] = n),
          (t[1] = o),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let s;
  return (
    t[3] !== n || t[4] !== r || t[5] !== o
      ? ((s = (0, X.jsx)(zr, {
          ariaLabel: n,
          centerLogoAriaLabel: r,
          size: o,
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function Rr(e) {
  let t = (0, ti.c)(6),
    { ariaLabel: n, size: r } = e,
    i =
      r === `compact`
        ? `size-[180px] rounded-[24px]`
        : `size-[270px] rounded-[32px]`,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = w(`relative overflow-hidden bg-surface`, i)),
      (t[0] = i),
      (t[1] = a));
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, X.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `h-full w-full text-default [&>svg]:block [&>svg]:h-full [&>svg]:w-full`,
        dangerouslySetInnerHTML: { __html: kn },
      })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  return (
    t[3] !== n || t[4] !== a
      ? ((s = (0, X.jsx)(`div`, {
          "aria-label": n,
          className: a,
          role: `img`,
          children: o,
        })),
        (t[3] = n),
        (t[4] = a),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function zr(e) {
  let t = (0, ti.c)(6),
    { ariaLabel: n, centerLogoAriaLabel: r, size: i } = e,
    a = kr(jn.corners),
    o = kr(jn.iosDots),
    s;
  return (
    t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== o || t[4] !== i
      ? ((s = (0, X.jsx)(Br, {
          ariaLabel: n,
          centerLogoAriaLabel: r,
          cornersMarkup: a,
          dotsMarkup: o,
          size: i,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = a),
        (t[3] = o),
        (t[4] = i),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function Br(e) {
  let t = (0, ti.c)(18),
    {
      ariaLabel: n,
      centerLogoAriaLabel: r,
      cornersMarkup: i,
      dotsMarkup: a,
      size: o,
    } = e,
    s = (0, ri.useRef)(null),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = () => {
        s.current?.triggerRipple();
      }),
      (t[0] = c))
    : (c = t[0]);
  let l = c,
    u =
      o === `compact`
        ? `size-[180px] rounded-[24px]`
        : `size-[270px] rounded-[32px]`,
    d;
  t[1] === u
    ? (d = t[2])
    : ((d = w(`relative overflow-hidden bg-surface`, u)),
      (t[1] = u),
      (t[2] = d));
  let f;
  t[3] === i
    ? (f = t[4])
    : ((f = (0, X.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute inset-0 z-10 h-full w-full text-default [&_path]:fill-current [&_svg]:block [&_svg]:size-full`,
        dangerouslySetInnerHTML: { __html: i },
      })),
      (t[3] = i),
      (t[4] = f));
  let p;
  t[5] === a
    ? (p = t[6])
    : ((p = (0, X.jsx)(ir, { ref: s, onArtworkReady: l, svgMarkup: a })),
      (t[5] = a),
      (t[6] = p));
  let m = o === `compact` ? `w-10` : `w-14`,
    h;
  t[7] === m
    ? (h = t[8])
    : ((h = w(`pointer-events-auto aspect-square`, m)), (t[7] = m), (t[8] = h));
  let g;
  t[9] !== r || t[10] !== h
    ? ((g = (0, X.jsx)(`div`, {
        className: `pointer-events-none absolute inset-0 z-20 grid place-items-center`,
        children: (0, X.jsx)(yr, { ariaLabel: r, className: h, onClick: l }),
      })),
      (t[9] = r),
      (t[10] = h),
      (t[11] = g))
    : (g = t[11]);
  let _;
  return (
    t[12] !== n || t[13] !== d || t[14] !== f || t[15] !== p || t[16] !== g
      ? ((_ = (0, X.jsxs)(`div`, {
          "aria-label": n,
          className: d,
          role: `img`,
          children: [f, p, g],
        })),
        (t[12] = n),
        (t[13] = d),
        (t[14] = f),
        (t[15] = p),
        (t[16] = g),
        (t[17] = _))
      : (_ = t[17]),
    _
  );
}
function Vr(e, t, n) {
  let r = (0, ni.create)(e, { errorCorrectionLevel: t }).modules,
    i = ii / (r.size + 8);
  return { cornersMarkup: Ur(r.size, i), dotsMarkup: Hr(r, i, n) };
}
function Hr(e, t, n) {
  let r = [];
  for (let i = 0; i < e.size; i += 1)
    for (let a = 0; a < e.size; a += 1)
      !Zr(e, i, a) ||
        Qr(e.size, i, a) ||
        (n && Xr(e.size, t, i, a)) ||
        r.push(Gr(a, t, i));
  return qr(r.join(``));
}
function Ur(e, t) {
  return qr([Wr(0, 0, t), Wr(e - si, 0, t), Wr(0, e - si, t)].join(``));
}
function Wr(e, t, n) {
  let r = Yr(e, n),
    i = Yr(t, n),
    a = n * si,
    o = n,
    s = n * 2;
  return `<path fill-rule="evenodd" clip-rule="evenodd" d="${Kr(r, i, a, n * 1.6)} ${Kr(r + o, i + o, a - o * 2, n)}" fill="currentColor"/><rect x="${Y(r + s)}" y="${Y(i + s)}" width="${Y(a - s * 2)}" height="${Y(a - s * 2)}" rx="${Y(n)}" fill="currentColor"/>`;
}
function Gr(e, t, n) {
  let r = t * oi,
    i = Jr(e, t),
    a = Jr(n, t);
  return `<path d="M ${Y(i)} ${Y(a - r)} A ${Y(r)} ${Y(r)} 0 1 1 ${Y(i)} ${Y(a + r)} A ${Y(r)} ${Y(r)} 0 1 1 ${Y(i)} ${Y(a - r)} Z" fill="currentColor"/>`;
}
function Kr(e, t, n, r) {
  let i = e + n,
    a = t + n;
  return `M ${Y(e + r)} ${Y(t)} H ${Y(i - r)} A ${Y(r)} ${Y(r)} 0 0 1 ${Y(i)} ${Y(t + r)} V ${Y(a - r)} A ${Y(r)} ${Y(r)} 0 0 1 ${Y(i - r)} ${Y(a)} H ${Y(e + r)} A ${Y(r)} ${Y(r)} 0 0 1 ${Y(e)} ${Y(a - r)} V ${Y(t + r)} A ${Y(r)} ${Y(r)} 0 0 1 ${Y(e + r)} ${Y(t)} Z`;
}
function qr(e) {
  return `<svg width="${ii}" height="${ii}" viewBox="0 0 ${ii} ${ii}" fill="none" xmlns="${li}">${e}</svg>`;
}
function Jr(e, t) {
  return Yr(e, t) + t / 2;
}
function Yr(e, t) {
  return (e + ci) * t;
}
function Xr(e, t, n, r) {
  let i = (e - 1) / 2,
    a = (ei(Math.ceil(ai / t)) - 1) / 2;
  return Math.abs(n - i) <= a && Math.abs(r - i) <= a;
}
function Zr(e, t, n) {
  return e.data[t * e.size + n] === 1;
}
function Qr(e, t, n) {
  return $r(t, n, 0, 0) || $r(t, n, 0, e - si) || $r(t, n, e - si, 0);
}
function $r(e, t, n, r) {
  return e >= n && e < n + si && t >= r && t < r + si;
}
function ei(e) {
  return e % 2 == 0 ? e + 1 : e;
}
function Y(e) {
  return Number(e.toFixed(4));
}
var ti, ni, ri, X, ii, ai, oi, si, ci, li;
function ui() {
  return (ui = e(() => {
    ((ti = G()),
      z(),
      (ni = wt()),
      (ri = U()),
      An(),
      Mn(),
      cr(),
      Dr(),
      Nr(),
      (X = W()),
      (ii = 330),
      (ai = 70),
      (oi = 0.42),
      (si = 7),
      (ci = 4),
      (li = `http://www.w3.org/2000/svg`));
  }))();
}
function di(e) {
  let t = (0, wi.c)(82),
    {
      deviceType: n,
      hostId: r,
      onDeviceTypeChange: a,
      showDeviceTypeSelector: o,
      size: s,
    } = e,
    c = r === void 0 ? p : r,
    l = o === void 0 || o,
    u = s === void 0 ? `default` : s,
    d = ue(),
    f = he(yt),
    m = he(ct),
    [h, g] = (0, Ti.useState)(`ios`),
    [_, v] = (0, Ti.useState)(!1),
    [y, x] = (0, Ti.useState)(`phone`),
    S = l ? (n ?? y) : `phone`,
    [C] = (0, Ti.useState)(fi),
    T;
  t[0] !== c || t[1] !== C
    ? ((T = { hostId: c, openId: C }), (t[0] = c), (t[1] = C), (t[2] = T))
    : (T = t[2]);
  let E = Se(bt, T),
    D = f && !m,
    O = D && E.error == null ? (E.data ?? null) : null,
    k = O?.manualPairingCode ?? null,
    ne = D && O == null && (E.error == null || E.isFetching),
    re = !f || O?.pairingCode != null,
    M = S === `phone` && !f && !m,
    ie = l && !m,
    ae = D && S === `computer` && !ne,
    N;
  t[3] !== n || t[4] !== a
    ? ((N = (e) => {
        (n ?? x(e), a?.(e));
      }),
      (t[3] = n),
      (t[4] = a),
      (t[5] = N))
    : (N = t[5]);
  let oe = N,
    P;
  t[6] === d
    ? (P = t[7])
    : ((P = d.formatMessage({
        id: `codexMobile.setupPage.waiting.pairing.refresh`,
        defaultMessage: `Refresh pairing code`,
        description: `Accessible label for refreshing the remote-control pairing code`,
      })),
      (t[6] = d),
      (t[7] = P));
  let se = P,
    ce;
  t[8] === d
    ? (ce = t[9])
    : ((ce = d.formatMessage({
        id: `codexMobile.setupPage.waiting.pairing.showQrCodeFullscreen`,
        defaultMessage: `Show QR code fullscreen`,
        description: `Accessible label for showing the remote-control pairing QR code fullscreen`,
      })),
      (t[8] = d),
      (t[9] = ce));
  let le = ce,
    F;
  t[10] === d
    ? (F = t[11])
    : ((F = d.formatMessage({
        id: `codexMobile.setupPage.waiting.phoneDeepLink.qrCode`,
        defaultMessage: `QR code to continue setup in ChatGPT`,
        description: `Accessible label for the QR code that opens Codex in ChatGPT`,
      })),
      (t[10] = d),
      (t[11] = F));
  let I = F,
    L;
  t[12] === d
    ? (L = t[13])
    : ((L = d.formatMessage({
        id: `codexMobile.setupPage.waiting.phoneDeepLink.animateQrCode`,
        defaultMessage: `Animate QR code`,
        description: `Accessible label for the button that replays the Codex mobile QR code animation`,
      })),
      (t[12] = d),
      (t[13] = L));
  let de = L,
    fe;
  t[14] === d
    ? (fe = t[15])
    : ((fe = d.formatMessage({
        id: `codexMobile.setupPage.waiting.pairing.copy`,
        defaultMessage: `Copy pairing code`,
        description: `Accessible label for copying the remote-control pairing code`,
      })),
      (t[14] = d),
      (t[15] = fe));
  let pe = fe,
    R;
  if (m) {
    let e;
    (t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(`div`, {
          className: `max-w-[280px] text-base leading-normal text-secondary`,
          children: (0, Z.jsx)(j, {
            id: `codexMobile.setupPage.waiting.upgradeMessage`,
            defaultMessage: `Please upgrade to the latest version of the ChatGPT app to pair`,
            description: `Message shown instead of remote-control pairing controls when the desktop app must be upgraded`,
          }),
        })),
        (t[16] = e))
      : (e = t[16]),
      (R = e));
  } else if (ne) {
    let e;
    t[17] === d
      ? (e = t[18])
      : ((e = d.formatMessage({
          id: `codexMobile.setupPage.waiting.pairing.loading`,
          defaultMessage: `Loading pairing code`,
          description: `Accessible label for the loading indicator shown while a remote-control pairing code is requested`,
        })),
        (t[17] = d),
        (t[18] = e));
    let n;
    (t[19] === e
      ? (n = t[20])
      : ((n = (0, Z.jsx)(mi, { ariaLabel: e })), (t[19] = e), (t[20] = n)),
      (R = n));
  } else if (S === `phone` && re) {
    let e = O?.pairingCode,
      n;
    (t[21] !== de || t[22] !== I || t[23] !== h || t[24] !== u || t[25] !== e
      ? ((n = (0, Z.jsx)(Pr, {
          ariaLabel: I,
          centerLogoAriaLabel: de,
          pairingCode: e,
          platform: h,
          size: u,
        })),
        (t[21] = de),
        (t[22] = I),
        (t[23] = h),
        (t[24] = u),
        (t[25] = e),
        (t[26] = n))
      : (n = t[26]),
      (R = n));
  } else if (S === `phone`) {
    let e;
    (t[27] === E.error
      ? (e = t[28])
      : ((e = (0, Z.jsx)(Ci, { error: E.error })),
        (t[27] = E.error),
        (t[28] = e)),
      (R = e));
  } else if (f) {
    let e;
    (t[29] !== k || t[30] !== E.error || t[31] !== u
      ? ((e = (0, Z.jsx)(hi, {
          error: E.error,
          manualPairingCode: k,
          size: u,
        })),
        (t[29] = k),
        (t[30] = E.error),
        (t[31] = u),
        (t[32] = e))
      : (e = t[32]),
      (R = e));
  } else {
    let e;
    (t[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(gi, {})), (t[33] = e))
      : (e = t[33]),
      (R = e));
  }
  let z = u === `compact` && ie && `min-h-[300px]`,
    me = u !== `compact` && `mt-3`,
    B;
  t[34] !== z || t[35] !== me
    ? ((B = w(`flex w-full flex-col items-center gap-4`, z, me)),
      (t[34] = z),
      (t[35] = me),
      (t[36] = B))
    : (B = t[36]);
  let _e;
  t[37] !== d || t[38] !== oe || t[39] !== S || t[40] !== ie
    ? ((_e = ie
        ? (0, Z.jsx)(`div`, {
            className: `w-full rounded-full bg-text/5 p-1`,
            children: (0, Z.jsx)(gt, {
              buttonClassName: w(
                `!rounded-full !border-transparent !bg-transparent !py-1`,
                `!text-secondary`,
                `[&[aria-pressed=true]]:!bg-surface-elevated-secondary`,
                `[&[aria-pressed=true]]:!text-default`,
              ),
              ariaLabel: d.formatMessage({
                id: `codexMobile.setupDialog.waiting.deviceType`,
                defaultMessage: `Device type`,
                description: `Accessible label for choosing which device type the approval steps target`,
              }),
              options: [
                {
                  id: `phone`,
                  label: (0, Z.jsx)(j, {
                    id: `codexMobile.setupDialog.waiting.deviceType.phone`,
                    defaultMessage: `Phone`,
                    description: `Label for phone approval instructions`,
                  }),
                },
                {
                  id: `computer`,
                  label: (0, Z.jsx)(j, {
                    id: `codexMobile.setupDialog.waiting.deviceType.computer`,
                    defaultMessage: `Computer`,
                    description: `Label for computer approval instructions`,
                  }),
                },
              ],
              selectedId: S,
              onSelect: oe,
              fullWidth: !0,
            }),
          })
        : null),
      (t[37] = d),
      (t[38] = oe),
      (t[39] = S),
      (t[40] = ie),
      (t[41] = _e))
    : (_e = t[41]);
  let ve = u === `compact` ? `bg-transparent` : `bg-surface-secondary`,
    ye = M ? null : `justify-center`,
    be =
      S === `computer`
        ? u === `compact`
          ? `min-h-[200px] gap-3 p-4`
          : `min-h-[300px] gap-5 p-7`
        : u === `compact`
          ? `min-h-[248px] gap-3 p-4`
          : `min-h-[360px] gap-5 p-7`,
    V;
  t[42] !== ve || t[43] !== ye || t[44] !== be
    ? ((V = w(
        `relative flex w-full flex-col items-center rounded-[24px] border border-border/70 text-center`,
        ve,
        ye,
        be,
      )),
      (t[42] = ve),
      (t[43] = ye),
      (t[44] = be),
      (t[45] = V))
    : (V = t[45]);
  let Ce;
  t[46] !== R || t[47] !== M
    ? ((Ce = M
        ? (0, Z.jsx)(`div`, {
            className: `flex flex-1 items-center justify-center`,
            children: R,
          })
        : R),
      (t[46] = R),
      (t[47] = M),
      (t[48] = Ce))
    : (Ce = t[48]);
  let we;
  t[49] !== d || t[50] !== h || t[51] !== M
    ? ((we = M
        ? (0, Z.jsx)(pi, {
            ariaLabel: d.formatMessage({
              id: `codexMobile.setupPage.ready.phoneDeepLink.deviceType`,
              defaultMessage: `Phone type`,
              description: `Accessible label for choosing which animated Codex mobile QR code to show`,
            }),
            platform: h,
            onPlatformChange: g,
          })
        : null),
      (t[49] = d),
      (t[50] = h),
      (t[51] = M),
      (t[52] = we))
    : (we = t[52]);
  let H;
  t[53] !== re ||
  t[54] !== pe ||
  t[55] !== k ||
  t[56] !== E ||
  t[57] !== se ||
  t[58] !== S ||
  t[59] !== D ||
  t[60] !== le
    ? ((H = D
        ? (0, Z.jsxs)(`div`, {
            className: `absolute right-3 bottom-3 flex items-center gap-1`,
            children: [
              S === `computer` && k != null
                ? (0, Z.jsx)(ee, {
                    buttonText: pe,
                    iconClassName: `icon-xs`,
                    iconOnly: !0,
                    onCopy: (e) => {
                      i(k, e);
                    },
                  })
                : null,
              S === `phone` && re
                ? (0, Z.jsx)(ge, {
                    tooltipContent: le,
                    children: (0, Z.jsx)(te, {
                      "aria-label": le,
                      color: `ghost`,
                      onClick: () => v(!0),
                      size: `icon`,
                      children: (0, Z.jsx)(A, { "aria-hidden": !1, asset: b }),
                    }),
                  })
                : null,
              (0, Z.jsx)(ge, {
                tooltipContent: se,
                children: (0, Z.jsx)(te, {
                  "aria-label": se,
                  color: `ghost`,
                  disabled: E.isFetching,
                  onClick: () => {
                    E.refetch();
                  },
                  size: `icon`,
                  children: (0, Z.jsx)(St, {
                    className: w(
                      `icon-xs`,
                      E.isFetching ? `animate-spin` : null,
                    ),
                  }),
                }),
              }),
            ],
          })
        : null),
      (t[53] = re),
      (t[54] = pe),
      (t[55] = k),
      (t[56] = E),
      (t[57] = se),
      (t[58] = S),
      (t[59] = D),
      (t[60] = le),
      (t[61] = H))
    : (H = t[61]);
  let Te;
  t[62] !== V || t[63] !== Ce || t[64] !== we || t[65] !== H
    ? ((Te = (0, Z.jsxs)(`div`, { className: V, children: [Ce, we, H] })),
      (t[62] = V),
      (t[63] = Ce),
      (t[64] = we),
      (t[65] = H),
      (t[66] = Te))
    : (Te = t[66]);
  let U;
  t[67] === ae
    ? (U = t[68])
    : ((U = ae ? (0, Z.jsx)(xi, {}) : null), (t[67] = ae), (t[68] = U));
  let De;
  t[69] !== de ||
  t[70] !== d ||
  t[71] !== _ ||
  t[72] !== O ||
  t[73] !== I ||
  t[74] !== h
    ? ((De =
        O?.pairingCode == null
          ? null
          : (0, Z.jsxs)(xe, {
              open: _,
              onOpenChange: v,
              contentClassName: `fixed inset-0 !left-0 !top-0 grid h-[100dvh] w-screen max-w-none !translate-x-0 !translate-y-0 place-items-center overflow-visible rounded-none bg-transparent p-0 shadow-none ring-0 backdrop-blur-none`,
              contentProps: {
                "aria-describedby": void 0,
                onClick: (e) => {
                  e.target === e.currentTarget && v(!1);
                },
              },
              dialogCloseClassName: `!top-4 !right-4 bg-black/20 text-white hover:bg-white/10`,
              dialogCloseLabel: d.formatMessage({
                id: `codexMobile.setupPage.waiting.pairing.closeFullscreenQrCode`,
                defaultMessage: `Close fullscreen QR code`,
                description: `Accessible label for closing the fullscreen remote-control pairing QR code`,
              }),
              overlayClassName: `!bg-black/75 backdrop-blur-sm`,
              unstyledContent: !0,
              viewportSized: !0,
              children: [
                (0, Z.jsx)(Ee, {
                  className: `sr-only`,
                  children: (0, Z.jsx)(j, {
                    id: `codexMobile.setupPage.waiting.pairing.fullscreenQrCodeTitle`,
                    defaultMessage: `Pairing QR code`,
                    description: `Title for the fullscreen remote-control pairing QR code dialog`,
                  }),
                }),
                (0, Z.jsx)(Pr, {
                  ariaLabel: I,
                  centerLogoAriaLabel: de,
                  fullscreen: !0,
                  pairingCode: O.pairingCode,
                  platform: h,
                }),
              ],
            })),
      (t[69] = de),
      (t[70] = d),
      (t[71] = _),
      (t[72] = O),
      (t[73] = I),
      (t[74] = h),
      (t[75] = De))
    : (De = t[75]);
  let W;
  return (
    t[76] !== B || t[77] !== _e || t[78] !== Te || t[79] !== U || t[80] !== De
      ? ((W = (0, Z.jsxs)(`div`, { className: B, children: [_e, Te, U, De] })),
        (t[76] = B),
        (t[77] = _e),
        (t[78] = Te),
        (t[79] = U),
        (t[80] = De),
        (t[81] = W))
      : (W = t[81]),
    W
  );
}
function fi() {
  return crypto.randomUUID();
}
function pi(e) {
  let t = (0, wi.c)(22),
    { ariaLabel: n, onPlatformChange: r, platform: i } = e,
    a = i === `ios`,
    o = i === `ios` ? `text-default` : `text-tertiary`,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = w(
        `cursor-interaction rounded px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring`,
        o,
      )),
      (t[0] = o),
      (t[1] = s));
  let c;
  t[2] === r ? (c = t[3]) : ((c = () => r(`ios`)), (t[2] = r), (t[3] = c));
  let l;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Z.jsx)(j, {
        id: `codexMobile.setupPage.waiting.phoneDeepLink.deviceType.ios`,
        defaultMessage: `iPhone`,
        description: `Label for the iPhone Codex mobile QR code option`,
      })),
      (t[4] = l))
    : (l = t[4]);
  let u;
  t[5] !== a || t[6] !== s || t[7] !== c
    ? ((u = (0, Z.jsx)(`button`, {
        "aria-pressed": a,
        className: s,
        onClick: c,
        type: `button`,
        children: l,
      })),
      (t[5] = a),
      (t[6] = s),
      (t[7] = c),
      (t[8] = u))
    : (u = t[8]);
  let d = i === `android`,
    f = i === `android` ? `text-default` : `text-tertiary`,
    p;
  t[9] === f
    ? (p = t[10])
    : ((p = w(
        `cursor-interaction rounded px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring`,
        f,
      )),
      (t[9] = f),
      (t[10] = p));
  let m;
  t[11] === r
    ? (m = t[12])
    : ((m = () => r(`android`)), (t[11] = r), (t[12] = m));
  let h;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Z.jsx)(j, {
        id: `codexMobile.setupPage.waiting.phoneDeepLink.deviceType.android`,
        defaultMessage: `Android`,
        description: `Label for the Android Codex mobile QR code option`,
      })),
      (t[13] = h))
    : (h = t[13]);
  let g;
  t[14] !== m || t[15] !== d || t[16] !== p
    ? ((g = (0, Z.jsx)(`button`, {
        "aria-pressed": d,
        className: p,
        onClick: m,
        type: `button`,
        children: h,
      })),
      (t[14] = m),
      (t[15] = d),
      (t[16] = p),
      (t[17] = g))
    : (g = t[17]);
  let _;
  return (
    t[18] !== n || t[19] !== g || t[20] !== u
      ? ((_ = (0, Z.jsxs)(`div`, {
          "aria-label": n,
          className: `flex items-center justify-center gap-2 text-base font-medium`,
          role: `group`,
          children: [u, g],
        })),
        (t[18] = n),
        (t[19] = g),
        (t[20] = u),
        (t[21] = _))
      : (_ = t[21]),
    _
  );
}
function mi(e) {
  let t = (0, wi.c)(3),
    { ariaLabel: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Z.jsx)(v, { className: `size-7 text-secondary` })), (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, Z.jsx)(`div`, {
          "aria-label": n,
          className: `grid place-items-center`,
          role: `status`,
          children: r,
        })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function hi(e) {
  let t = (0, wi.c)(4),
    { error: n, manualPairingCode: r, size: i } = e,
    a;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i
      ? ((a = (0, Z.jsx)(Z.Fragment, {
          children:
            r == null
              ? (0, Z.jsx)(Ci, { error: n })
              : (0, Z.jsx)(`div`, {
                  className: w(
                    `cursor-text font-semibold tracking-[0.18em] text-default lining-nums tabular-nums select-text [font-feature-settings:'cv08'_on]`,
                    i === `compact` ? `text-2xl` : `text-3xl`,
                  ),
                  children: r,
                }),
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function gi() {
  let e = (0, wi.c)(3),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, Z.jsx)(bi, {
        index: 1,
        children: (0, Z.jsx)(j, {
          id: `codexMobile.setupDialog.waiting.computer.step.openDesktopApp`,
          defaultMessage: `Open the <strong>ChatGPT desktop app</strong> on the computer you want to authorize`,
          description: `First computer approval instruction for adding another device`,
          values: { strong: yi },
        }),
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, Z.jsx)(bi, {
        index: 2,
        children: (0, Z.jsx)(j, {
          id: `codexMobile.setupDialog.waiting.computer.step.settingsConnections`,
          defaultMessage: `Go to <strong>Connections</strong> tab in settings`,
          description: `Second computer approval instruction for adding another device`,
          values: { strong: vi },
        }),
      })),
      (e[1] = n))
    : (n = e[1]);
  let r;
  return (
    e[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Z.jsxs)(`div`, {
          className: `flex w-full flex-col gap-3`,
          children: [
            t,
            n,
            (0, Z.jsx)(bi, {
              index: 3,
              children: (0, Z.jsx)(j, {
                id: `codexMobile.setupDialog.waiting.computer.step.allow`,
                defaultMessage: `Click <strong>Set up</strong> in the <strong>Control other devices</strong> tab`,
                description: `Third computer approval instruction for adding another device`,
                values: { strong: _i },
              }),
            }),
          ],
        })),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
function _i(e) {
  return (0, Z.jsx)(`span`, {
    className: `font-semibold text-default`,
    children: e,
  });
}
function vi(e) {
  return (0, Z.jsx)(`span`, {
    className: `font-semibold text-default`,
    children: e,
  });
}
function yi(e) {
  return (0, Z.jsx)(`span`, {
    className: `font-semibold text-default`,
    children: e,
  });
}
function bi(e) {
  let t = (0, wi.c)(7),
    { children: n, index: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (0, Z.jsx)(`span`, {
        className: `inline-flex size-6 shrink-0 translate-y-[1px] items-center justify-center rounded-full bg-text/70 text-base leading-normal tracking-normal text-inverse`,
        children: r,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === n
    ? (a = t[3])
    : ((a = (0, Z.jsx)(`div`, {
        className: `text-start text-base leading-normal tracking-normal text-secondary`,
        children: n,
      })),
      (t[2] = n),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, Z.jsxs)(`div`, {
          className: `flex items-baseline gap-4 px-[10px] py-2`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function xi() {
  let e = (0, wi.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(`div`, {
          className: `w-full px-2 text-center text-sm leading-normal text-secondary`,
          children: (0, Z.jsx)(j, {
            id: `codexMobile.setupPage.waiting.computerPairingCode.caption`,
            defaultMessage: `Click <strong>Add</strong> in the <strong>Settings > Connections > Control other devices</strong> tab on your other computer and enter this code`,
            description: `Caption shown below the remote-control manual pairing code`,
            values: { strong: Si },
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Si(e) {
  return (0, Z.jsx)(`strong`, {
    className: `font-semibold text-default`,
    children: e,
  });
}
function Ci(e) {
  let t = (0, wi.c)(2),
    { error: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(`div`, {
          className: `text-sm leading-normal text-secondary`,
          role: `alert`,
          children:
            n == null
              ? (0, Z.jsx)(j, {
                  id: `codexMobile.setupPage.waiting.pairing.unavailable`,
                  defaultMessage: `Pairing code unavailable`,
                  description: `Message shown when the remote-control pairing code cannot be loaded`,
                })
              : (0, Z.jsx)(j, {
                  id: `codexMobile.setupPage.waiting.pairing.unavailableWithError`,
                  defaultMessage: `Pairing code unavailable: {error}`,
                  description: `Message shown when the remote-control pairing code cannot be loaded, including the app-server error detail`,
                  values: { error: n.message },
                }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var wi, Ti, Z;
function Ei() {
  return (Ei = e(() => {
    ((wi = G()),
      D(),
      z(),
      Oe(),
      (Ti = U()),
      N(),
      P(),
      I(),
      Re(),
      F(),
      tt(),
      T(),
      ce(),
      st(),
      k(),
      C(),
      me(),
      mt(),
      ui(),
      (Z = W()));
  }))();
}
function Di(e) {
  let t = (0, Pi.c)(34),
    {
      onSkip: n,
      onStartSetup: r,
      showStartSetupError: i,
      setupInProgress: a,
      variant: o,
    } = e,
    { platform: s } = ae(),
    c;
  t[0] !== s || t[1] !== o
    ? ((c = Mi(o, s)), (t[0] = s), (t[1] = o), (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Q.jsx)(j, {
        id: `codexMobile.setupDialog.initial.description`,
        defaultMessage: `Continue chats from the ChatGPT desktop app on your phone or another device`,
        description: `Description for the Codex mobile setup dialog`,
      })),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === o
    ? (d = t[5])
    : ((d = (0, Q.jsx)(ji, { variant: o })), (t[4] = o), (t[5] = d));
  let f = o === `page` && `w-full max-w-[400px]`,
    p;
  t[6] === f
    ? (p = t[7])
    : ((p = w(`flex flex-wrap items-center justify-center gap-3`, f)),
      (t[6] = f),
      (t[7] = p));
  let m;
  t[8] !== n || t[9] !== a || t[10] !== o
    ? ((m =
        o === `dialog`
          ? (0, Q.jsx)(te, {
              color: `secondary`,
              onClick: n,
              size: `large`,
              className: `justify-center`,
              disabled: a,
              children: (0, Q.jsx)(j, {
                id: `codexMobile.setupDialog.initial.skip`,
                defaultMessage: `Later`,
                description: `Secondary action for the Codex mobile setup dialog`,
              }),
            })
          : null),
      (t[8] = n),
      (t[9] = a),
      (t[10] = o),
      (t[11] = m))
    : (m = t[11]);
  let h = o === `page` && `w-full`,
    g;
  t[12] === h
    ? (g = t[13])
    : ((g = w(`justify-center`, h)), (t[12] = h), (t[13] = g));
  let _;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Q.jsx)(j, {
        id: `codexMobile.setupDialog.initial.primary`,
        defaultMessage: `Get started`,
        description: `Primary action for the Codex mobile setup dialog`,
      })),
      (t[14] = _))
    : (_ = t[14]);
  let v;
  t[15] !== r || t[16] !== a || t[17] !== g
    ? ((v = (0, Q.jsx)(te, {
        onClick: r,
        size: `large`,
        className: g,
        loading: a,
        children: _,
      })),
      (t[15] = r),
      (t[16] = a),
      (t[17] = g),
      (t[18] = v))
    : (v = t[18]);
  let y;
  t[19] !== v || t[20] !== p || t[21] !== m
    ? ((y = (0, Q.jsxs)(`div`, { className: p, children: [m, v] })),
      (t[19] = v),
      (t[20] = p),
      (t[21] = m),
      (t[22] = y))
    : (y = t[22]);
  let b;
  t[23] === o
    ? (b = t[24])
    : ((b =
        o === `page`
          ? (0, Q.jsx)(`div`, {
              className: `w-full max-w-[400px] text-center text-xs leading-normal text-codex-description`,
              children: (0, Q.jsx)(j, {
                id: `codexMobile.setupPage.initial.securityNotice`,
                defaultMessage: `ChatGPT can access your desktop—including files, apps, and your browser—to complete tasks you send from your phone. This can introduce security risks. Only connect devices that you own and trust.`,
                description: `Security notice shown on the Codex mobile setup page`,
              }),
            })
          : null),
      (t[23] = o),
      (t[24] = b));
  let x;
  t[25] === i
    ? (x = t[26])
    : ((x = i
        ? (0, Q.jsx)(`div`, {
            className: `text-sm text-danger`,
            children: (0, Q.jsx)(j, {
              id: `codexMobile.setupDialog.initial.startSetupError`,
              defaultMessage: `Couldn’t check security requirements. Try again`,
              description: `Error shown when Codex mobile setup cannot check the MFA requirement`,
            }),
          })
        : null),
      (t[25] = i),
      (t[26] = x));
  let S;
  return (
    t[27] !== l ||
    t[28] !== y ||
    t[29] !== b ||
    t[30] !== x ||
    t[31] !== d ||
    t[32] !== o
      ? ((S = (0, Q.jsxs)(en, {
          variant: o,
          heading: l,
          description: u,
          children: [d, y, b, x],
        })),
        (t[27] = l),
        (t[28] = y),
        (t[29] = b),
        (t[30] = x),
        (t[31] = d),
        (t[32] = o),
        (t[33] = S))
      : (S = t[33]),
    S
  );
}
function Oi(e) {
  let t = (0, Pi.c)(12),
    {
      onAllowHost: n,
      setupInProgress: r,
      showAllowHostError: i,
      variant: a,
    } = e,
    o,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(j, {
        id: `codexMobile.setupDialog.allowHost.heading`,
        defaultMessage: `Allow devices to control this computer?`,
        description: `Heading for the Codex mobile allow host dialog state`,
      })),
      (s = (0, Q.jsx)(j, {
        id: `codexMobile.setupDialog.allowHost.description`,
        defaultMessage: `This lets authorized devices, such as your phone, connect to ChatGPT and control this computer remotely`,
        description: `Description for the Codex mobile allow host dialog state`,
      })),
      (t[0] = o),
      (t[1] = s))
    : ((o = t[0]), (s = t[1]));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsx)(j, {
        id: `codexMobile.setupDialog.allowHost.primary`,
        defaultMessage: `Allow`,
        description: `Primary action for the Codex mobile allow host dialog state`,
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] !== n || t[4] !== r
    ? ((l = (0, Q.jsx)(te, {
        size: `large`,
        className: `justify-center`,
        loading: r,
        onClick: n,
        children: c,
      })),
      (t[3] = n),
      (t[4] = r),
      (t[5] = l))
    : (l = t[5]);
  let u;
  t[6] === i
    ? (u = t[7])
    : ((u = i
        ? (0, Q.jsx)(`div`, {
            className: `text-sm text-danger`,
            children: (0, Q.jsx)(j, {
              id: `codexMobile.setupDialog.allowHost.error`,
              defaultMessage: `Couldn’t enable remote control. Try again`,
              description: `Error shown when Codex mobile setup cannot enable remote control`,
            }),
          })
        : null),
      (t[6] = i),
      (t[7] = u));
  let d;
  return (
    t[8] !== l || t[9] !== u || t[10] !== a
      ? ((d = (0, Q.jsxs)(en, {
          variant: a,
          heading: o,
          description: s,
          children: [l, u],
        })),
        (t[8] = l),
        (t[9] = u),
        (t[10] = a),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
function ki(e) {
  let t = (0, Pi.c)(8),
    { onContinueOnChatGPT: n, variant: r } = e,
    i,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsx)(j, {
        id: `codexMobile.setupDialog.mfaRequired.heading`,
        defaultMessage: `Turn on Multi-Factor Authentication`,
        description: `Heading for the Codex mobile MFA required dialog state`,
      })),
      (a = (0, Q.jsx)(j, {
        id: `codexMobile.setupDialog.mfaRequired.description`,
        defaultMessage: `To enable this feature, you’ll need to turn on Multi-Factor Authentication for your ChatGPT account`,
        description: `Description for the Codex mobile MFA required dialog state`,
      })),
      (t[0] = i),
      (t[1] = a))
    : ((i = t[0]), (a = t[1]));
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(j, {
        id: `codexMobile.setupDialog.mfaRequired.primary`,
        defaultMessage: `Continue on chatgpt.com`,
        description: `Primary action for the Codex mobile MFA required dialog state`,
      })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === n
    ? (s = t[4])
    : ((s = (0, Q.jsx)(te, {
        size: `large`,
        className: `justify-center`,
        onClick: n,
        children: o,
      })),
      (t[3] = n),
      (t[4] = s));
  let c;
  return (
    t[5] !== s || t[6] !== r
      ? ((c = (0, Q.jsx)(en, {
          variant: r,
          heading: i,
          description: a,
          children: s,
        })),
        (t[5] = s),
        (t[6] = r),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function Ai(e) {
  let t = (0, Pi.c)(5),
    { onManageConnections: n } = e,
    r,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Q.jsx)(j, {
        id: `codexMobile.setupPage.ready.remoteHeading`,
        defaultMessage: `Remote`,
        description: `Heading for the Remote page shown after setup has already completed`,
      })),
      (i = (0, Q.jsx)(j, {
        id: `codexMobile.setupPage.ready.description`,
        defaultMessage: `Scan QR code to set up a new phone or manage existing connections`,
        description: `Description for the Codex mobile page shown after setup has already completed`,
      })),
      (t[0] = r),
      (t[1] = i))
    : ((r = t[0]), (i = t[1]));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Q.jsx)(di, { showDeviceTypeSelector: !1 })), (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] === n
      ? (o = t[4])
      : ((o = (0, Q.jsx)(en, {
          variant: `page`,
          heading: r,
          description: i,
          children: (0, Q.jsxs)(`div`, {
            className: `flex w-full max-w-[460px] flex-col items-center gap-6`,
            children: [a, (0, Q.jsx)(ln, { onManageConnections: n })],
          }),
        })),
        (t[3] = n),
        (t[4] = o)),
    o
  );
}
function ji(e) {
  let t = (0, Pi.c)(7),
    { variant: n } = e,
    r =
      n === `dialog`
        ? `w-[380px] gap-4`
        : `w-full max-w-[400px] divide-y-[0.5px] divide-border overflow-hidden rounded-2xl border border-default`,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = w(`flex flex-col`, r)), (t[0] = r), (t[1] = i));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Q.jsx)(Ni, {
        icon: (0, Q.jsx)(A, { asset: Te }),
        title: (0, Q.jsx)(j, {
          id: `codexMobile.setupDialog.initial.feature.threads.title`,
          defaultMessage: `Pick up where you left off`,
          description: `Title for the first Codex mobile feature in the setup dialog`,
        }),
        children: (0, Q.jsx)(j, {
          id: `codexMobile.setupDialog.initial.feature.threads.description`,
          defaultMessage: `Continue any chat or project from the ChatGPT desktop app`,
          description: `Description for the first Codex mobile feature in the setup dialog`,
        }),
      })),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(Ni, {
        icon: (0, Q.jsx)(Qe, { "aria-hidden": !0, className: `size-5` }),
        title: (0, Q.jsx)(j, {
          id: `codexMobile.setupDialog.initial.feature.notifications.title`,
          defaultMessage: `Stay in the loop`,
          description: `Title for the second Codex mobile feature in the setup dialog`,
        }),
        children: (0, Q.jsx)(j, {
          id: `codexMobile.setupDialog.initial.feature.notifications.description`,
          defaultMessage: `Get notified when ChatGPT finishes a task or needs your attention`,
          description: `Description for the second Codex mobile feature in the setup dialog`,
        }),
      })),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Q.jsx)(Ni, {
        icon: (0, Q.jsx)(et, { "aria-hidden": !0, className: `size-5` }),
        title: (0, Q.jsx)(j, {
          id: `codexMobile.setupDialog.initial.feature.actions.title`,
          defaultMessage: `Start something new`,
          description: `Title for the third Codex mobile feature in the setup dialog`,
        }),
        children: (0, Q.jsx)(j, {
          id: `codexMobile.setupDialog.initial.feature.actions.description`,
          defaultMessage: `Just send a message to start a task on your desktop`,
          description: `Description for the third Codex mobile feature in the setup dialog`,
        }),
      })),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] === i
      ? (c = t[6])
      : ((c = (0, Q.jsxs)(`div`, { className: i, children: [a, o, s] })),
        (t[5] = i),
        (t[6] = c)),
    c
  );
}
function Mi(e, t) {
  return e === `dialog`
    ? t === `macOS`
      ? (0, Q.jsx)(j, {
          id: `codexMobile.setupDialog.initial.heading.desktop`,
          defaultMessage: `Connect a device to this Mac`,
          description: `Heading for the Codex mobile setup dialog on macOS`,
        })
      : (0, Q.jsx)(j, {
          id: `codexMobile.setupDialog.initial.heading.windows`,
          defaultMessage: `Connect a device to this PC`,
          description: `Heading for the Codex mobile setup dialog on Windows or Linux`,
        })
    : t === `macOS`
      ? (0, Q.jsx)(j, {
          id: `codexMobile.setupDialog.initial.heading`,
          defaultMessage: `Connect your phone to this Mac`,
          description: `Heading for the Codex mobile setup page on macOS`,
        })
      : (0, Q.jsx)(j, {
          id: `codexMobile.setupPage.initial.heading.windows`,
          defaultMessage: `Connect your phone to this PC`,
          description: `Heading for the Codex mobile setup page on Windows or Linux`,
        });
}
function Ni(e) {
  let t = (0, Pi.c)(12),
    { children: n, icon: r, title: i } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = (0, Q.jsx)(`div`, {
        className: `flex h-8 w-8 shrink-0 items-center justify-center text-default`,
        children: r,
      })),
      (t[0] = r),
      (t[1] = a));
  let o;
  t[2] === i
    ? (o = t[3])
    : ((o = (0, Q.jsx)(`div`, {
        className: `text-base leading-normal tracking-normal text-default`,
        children: i,
      })),
      (t[2] = i),
      (t[3] = o));
  let s;
  t[4] === n
    ? (s = t[5])
    : ((s = (0, Q.jsx)(`div`, {
        className: `text-sm leading-normal tracking-normal text-codex-description`,
        children: n,
      })),
      (t[4] = n),
      (t[5] = s));
  let c;
  t[6] !== o || t[7] !== s
    ? ((c = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-1 text-start`,
        children: [o, s],
      })),
      (t[6] = o),
      (t[7] = s),
      (t[8] = c))
    : (c = t[8]);
  let l;
  return (
    t[9] !== a || t[10] !== c
      ? ((l = (0, Q.jsxs)(`div`, {
          className: `flex items-center gap-4 px-[14px] py-2`,
          children: [a, c],
        })),
        (t[9] = a),
        (t[10] = c),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
var Pi, Q;
function Fi() {
  return (Fi = e(() => {
    ((Pi = G()),
      qe(),
      z(),
      N(),
      P(),
      F(),
      d(),
      Ze(),
      nt(),
      rn(),
      dn(),
      Ei(),
      (Q = W()));
  }))();
}
function Ii(e) {
  let t = (0, Li.c)(16),
    {
      approvalDeviceMode: n,
      heading: r,
      hostId: i,
      onApprovalDeviceModeChange: a,
      variant: o,
    } = e,
    s = i === void 0 ? p : i,
    { platform: c } = ae(),
    l;
  t[0] !== r || t[1] !== c
    ? ((l =
        r ??
        (c === `macOS`
          ? (0, Ri.jsx)(j, {
              id: `codexMobile.setupDialog.waiting.heading.mac`,
              defaultMessage: `Approve on your device to control this Mac remotely`,
              description: `Heading for the Codex mobile setup waiting state on macOS`,
            })
          : (0, Ri.jsx)(j, {
              id: `codexMobile.setupDialog.waiting.heading.pc`,
              defaultMessage: `Approve on your device to control this computer remotely`,
              description: `Heading for the Codex mobile setup waiting state on non-macOS platforms`,
            }))),
      (t[0] = r),
      (t[1] = c),
      (t[2] = l))
    : (l = t[2]);
  let u = l;
  if (o === `page`) {
    let e;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Ri.jsx)(j, {
          id: `codexMobile.setupPage.waiting.phoneDeepLink.caption`,
          defaultMessage: `Scan to continue setup in ChatGPT`,
          description: `Caption shown below the Codex mobile deep link QR code`,
        })),
        (t[3] = e))
      : (e = t[3]);
    let n;
    t[4] === s
      ? (n = t[5])
      : ((n = (0, Ri.jsx)(`div`, {
          className: `flex w-full max-w-[460px] flex-col items-center gap-6`,
          children: (0, Ri.jsx)(di, { hostId: s, showDeviceTypeSelector: !1 }),
        })),
        (t[4] = s),
        (t[5] = n));
    let r;
    return (
      t[6] !== u || t[7] !== n
        ? ((r = (0, Ri.jsx)(en, {
            variant: `page`,
            heading: u,
            description: e,
            children: n,
          })),
          (t[6] = u),
          (t[7] = n),
          (t[8] = r))
        : (r = t[8]),
      r
    );
  }
  let d;
  t[9] !== n || t[10] !== s || t[11] !== a
    ? ((d = (0, Ri.jsx)(`div`, {
        className: `flex w-full justify-center`,
        children: (0, Ri.jsx)(di, {
          deviceType: n,
          hostId: s,
          onDeviceTypeChange: a,
          size: `compact`,
        }),
      })),
      (t[9] = n),
      (t[10] = s),
      (t[11] = a),
      (t[12] = d))
    : (d = t[12]);
  let f;
  return (
    t[13] !== u || t[14] !== d
      ? ((f = (0, Ri.jsx)(en, { variant: `dialog`, heading: u, children: d })),
        (t[13] = u),
        (t[14] = d),
        (t[15] = f))
      : (f = t[15]),
    f
  );
}
var Li, Ri;
function zi() {
  return (zi = e(() => {
    ((Li = G()), N(), d(), k(), rn(), Ei(), (Ri = W()));
  }))();
}
function Bi(e) {
  let t = (0, Ki.c)(31),
    {
      hostId: n,
      onAllowHost: r,
      onContinueOnChatGPT: i,
      onFinishSetup: a,
      onManageConnections: o,
      onSkip: s,
      onStartSetup: c,
      setupInProgress: l,
      showAllowHostError: u,
      showStartSetupError: d,
      step: f,
      variant: p,
      waitingHeading: m,
    } = e,
    h = u !== void 0 && u,
    [g, _] = (0, qi.useState)(`phone`),
    v;
  t[0] !== g ||
  t[1] !== n ||
  t[2] !== r ||
  t[3] !== i ||
  t[4] !== a ||
  t[5] !== o ||
  t[6] !== s ||
  t[7] !== c ||
  t[8] !== l ||
  t[9] !== h ||
  t[10] !== d ||
  t[11] !== f ||
  t[12] !== p ||
  t[13] !== m
    ? ((v = (0, $.jsx)(Hi, {
        approvalDeviceMode: g,
        hostId: n,
        onAllowHost: r,
        onApprovalDeviceModeChange: _,
        onContinueOnChatGPT: i,
        onFinishSetup: a,
        onManageConnections: o,
        onSkip: s,
        onStartSetup: c,
        setupInProgress: l,
        showAllowHostError: h,
        showStartSetupError: d,
        step: f,
        variant: p,
        waitingHeading: m,
      })),
      (t[0] = g),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = h),
      (t[10] = d),
      (t[11] = f),
      (t[12] = p),
      (t[13] = m),
      (t[14] = v))
    : (v = t[14]);
  let y = v;
  if (p === `dialog`) {
    let e;
    t[15] !== g || t[16] !== f
      ? ((e = Ui(f, g)), (t[15] = g), (t[16] = f), (t[17] = e))
      : (e = t[17]);
    let n;
    t[18] === e
      ? (n = t[19])
      : ((n = (0, $.jsx)(cn, { artworkSrc: e })), (t[18] = e), (t[19] = n));
    let r;
    return (
      t[20] !== y || t[21] !== n
        ? ((r = (0, $.jsxs)(`div`, {
            className: `pointer-events-auto flex w-full flex-col overflow-hidden`,
            children: [n, y],
          })),
          (t[20] = y),
          (t[21] = n),
          (t[22] = r))
        : (r = t[22]),
      r
    );
  }
  let b;
  t[23] === f ? (b = t[24]) : ((b = Gi(f)), (t[23] = f), (t[24] = b));
  let x;
  t[25] === f ? (x = t[26]) : ((x = Wi(f)), (t[25] = f), (t[26] = x));
  let S;
  return (
    t[27] !== y || t[28] !== b || t[29] !== x
      ? ((S = (0, $.jsx)(sn, {
          artworkAlignment: b,
          artworkSrc: x,
          children: y,
        })),
        (t[27] = y),
        (t[28] = b),
        (t[29] = x),
        (t[30] = S))
      : (S = t[30]),
    S
  );
}
function Vi(e) {
  let t = (0, Ki.c)(2),
    { onManageConnections: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(sn, {
          children: (0, $.jsx)(Ai, { onManageConnections: n }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Hi(e) {
  let t = (0, Ki.c)(24),
    {
      approvalDeviceMode: n,
      hostId: r,
      onAllowHost: i,
      onApprovalDeviceModeChange: a,
      onContinueOnChatGPT: o,
      onFinishSetup: s,
      onManageConnections: c,
      onSkip: l,
      onStartSetup: u,
      setupInProgress: d,
      showAllowHostError: f,
      showStartSetupError: p,
      step: m,
      variant: h,
      waitingHeading: g,
    } = e;
  switch (m) {
    case `allow-host`: {
      let e;
      return (
        t[0] !== i || t[1] !== d || t[2] !== f || t[3] !== h
          ? ((e = (0, $.jsx)(Oi, {
              onAllowHost: i,
              setupInProgress: d,
              showAllowHostError: f,
              variant: h,
            })),
            (t[0] = i),
            (t[1] = d),
            (t[2] = f),
            (t[3] = h),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `connected`: {
      let e;
      return (
        t[5] !== s || t[6] !== c || t[7] !== h
          ? ((e = (0, $.jsx)(wn, {
              onFinishSetup: s,
              onManageConnections: c,
              variant: h,
            })),
            (t[5] = s),
            (t[6] = c),
            (t[7] = h),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    case `initial`: {
      let e;
      return (
        t[9] !== l || t[10] !== u || t[11] !== d || t[12] !== p || t[13] !== h
          ? ((e = (0, $.jsx)(Di, {
              onSkip: l,
              onStartSetup: u,
              showStartSetupError: p,
              setupInProgress: d,
              variant: h,
            })),
            (t[9] = l),
            (t[10] = u),
            (t[11] = d),
            (t[12] = p),
            (t[13] = h),
            (t[14] = e))
          : (e = t[14]),
        e
      );
    }
    case `mfa-required`: {
      let e;
      return (
        t[15] !== o || t[16] !== h
          ? ((e = (0, $.jsx)(ki, { onContinueOnChatGPT: o, variant: h })),
            (t[15] = o),
            (t[16] = h),
            (t[17] = e))
          : (e = t[17]),
        e
      );
    }
    case `waiting`: {
      let e;
      return (
        t[18] !== n || t[19] !== r || t[20] !== a || t[21] !== h || t[22] !== g
          ? ((e = (0, $.jsx)(Ii, {
              approvalDeviceMode: n,
              heading: g,
              hostId: r,
              onApprovalDeviceModeChange: a,
              variant: h,
            })),
            (t[18] = n),
            (t[19] = r),
            (t[20] = a),
            (t[21] = h),
            (t[22] = g),
            (t[23] = e))
          : (e = t[23]),
        e
      );
    }
  }
}
function Ui(e, t) {
  switch (e) {
    case `allow-host`:
      return Pt;
    case `connected`:
      return It;
    case `initial`:
      return Rt;
    case `mfa-required`:
      return Bt;
    case `waiting`:
      return t === `phone` ? Wt : Ht;
  }
}
function Wi(e) {
  switch (e) {
    case `allow-host`:
      return Kt;
    case `connected`:
    case `initial`:
      return Qt;
    case `mfa-required`:
      return Jt;
    case `waiting`:
      return Xt;
  }
}
function Gi(e) {
  switch (e) {
    case `allow-host`:
      return `bottom-right`;
    case `mfa-required`:
      return `right`;
    case `connected`:
    case `initial`:
    case `waiting`:
      return `center`;
  }
}
var Ki, qi, $;
function Ji() {
  return (Ji = e(() => {
    ((Ki = G()),
      (qi = U()),
      Ft(),
      Lt(),
      zt(),
      Vt(),
      Ut(),
      Gt(),
      qt(),
      Yt(),
      Zt(),
      $t(),
      On(),
      Fi(),
      dn(),
      zi(),
      ($ = W()));
  }))();
}
function Yi(e) {
  let t = (0, Zi.c)(31),
    {
      hostId: r,
      onAllowHost: i,
      onOpenChange: a,
      onSkip: o,
      onStartSetup: s,
      open: c,
      showAllowHostError: l,
      showStartSetupError: u,
      setupInProgress: d,
      step: f,
      waitingHeading: p,
    } = e,
    m = l !== void 0 && l,
    h = Fe(S),
    g = ue(),
    { platform: _ } = ae(),
    v;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { "aria-describedby": void 0 }), (t[0] = v))
    : (v = t[0]);
  let y;
  t[1] !== g || t[2] !== _ || t[3] !== f
    ? ((y = Xi(g, _, f)), (t[1] = g), (t[2] = _), (t[3] = f), (t[4] = y))
    : (y = t[4]);
  let b;
  t[5] === y
    ? (b = t[6])
    : ((b = (0, Qi.jsx)(Ee, { className: `sr-only`, children: y })),
      (t[5] = y),
      (t[6] = b));
  let x;
  t[7] !== h || t[8] !== f
    ? ((x = (e) => {
        (n(h, _e, {
          action: `continue_on_chatgpt`,
          step: f,
          surface: `dialog`,
        }),
          vt({
            event: e,
            href: `https://chatgpt.com/#settings/Security?mfa_source=codex_remote`,
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          }));
      }),
      (t[7] = h),
      (t[8] = f),
      (t[9] = x))
    : (x = t[9]);
  let C;
  t[10] !== a || t[11] !== h || t[12] !== f
    ? ((C = () => {
        (n(h, _e, { action: `finish_setup`, step: f, surface: `dialog` }),
          a(!1));
      }),
      (t[10] = a),
      (t[11] = h),
      (t[12] = f),
      (t[13] = C))
    : (C = t[13]);
  let w;
  t[14] !== r ||
  t[15] !== i ||
  t[16] !== o ||
  t[17] !== s ||
  t[18] !== d ||
  t[19] !== m ||
  t[20] !== u ||
  t[21] !== f ||
  t[22] !== x ||
  t[23] !== C ||
  t[24] !== p
    ? ((w = (0, Qi.jsx)(Bi, {
        hostId: r,
        onAllowHost: i,
        onContinueOnChatGPT: x,
        onFinishSetup: C,
        onSkip: o,
        onStartSetup: s,
        setupInProgress: d,
        showAllowHostError: m,
        showStartSetupError: u,
        step: f,
        variant: `dialog`,
        waitingHeading: p,
      })),
      (t[14] = r),
      (t[15] = i),
      (t[16] = o),
      (t[17] = s),
      (t[18] = d),
      (t[19] = m),
      (t[20] = u),
      (t[21] = f),
      (t[22] = x),
      (t[23] = C),
      (t[24] = p),
      (t[25] = w))
    : (w = t[25]);
  let T;
  return (
    t[26] !== a || t[27] !== c || t[28] !== b || t[29] !== w
      ? ((T = (0, Qi.jsxs)(xe, {
          open: c,
          onOpenChange: a,
          contentProps: v,
          contentClassName: `max-h-[calc(100vh-32px)] overflow-y-auto`,
          size: `compact`,
          children: [b, w],
        })),
        (t[26] = a),
        (t[27] = c),
        (t[28] = b),
        (t[29] = w),
        (t[30] = T))
      : (T = t[30]),
    T
  );
}
function Xi(e, t, n) {
  switch (n) {
    case `allow-host`:
      return e.formatMessage({
        id: `codexMobile.setupDialog.allowHost.title`,
        defaultMessage: `Allow devices to control this computer?`,
        description: `Title for the Codex mobile allow host dialog state`,
      });
    case `connected`:
      return e.formatMessage({
        id: `codexMobile.setupDialog.connected.title`,
        defaultMessage: `You’re connected`,
        description: `Title for the Codex mobile setup dialog connected state`,
      });
    case `initial`:
      return t === `macOS`
        ? e.formatMessage({
            id: `codexMobile.setupDialog.initial.title.desktop`,
            defaultMessage: `Connect a device to this Mac`,
            description: `Title for the Codex mobile setup dialog on macOS`,
          })
        : e.formatMessage({
            id: `codexMobile.setupDialog.initial.title.windows`,
            defaultMessage: `Connect a device to this PC`,
            description: `Title for the Codex mobile setup dialog on Windows or Linux`,
          });
    case `mfa-required`:
      return e.formatMessage({
        id: `codexMobile.setupDialog.mfaRequired.title`,
        defaultMessage: `Turn on Multi-Factor Authentication`,
        description: `Title for the Codex mobile MFA required dialog state`,
      });
    case `waiting`:
      return e.formatMessage({
        id: `codexMobile.setupDialog.waiting.title`,
        defaultMessage: `Approve on your device`,
        description: `Title for the Codex mobile setup dialog waiting state`,
      });
  }
}
var Zi, Qi;
function $i() {
  return ($i = e(() => {
    ((Zi = G()), ne(), Oe(), N(), Re(), lt(), d(), be(), O(), Ji(), (Qi = W()));
  }))();
}
export {
  Ji as a,
  Mt as c,
  Bi as i,
  Nt as l,
  $i as n,
  ji as o,
  Vi as r,
  Fi as s,
  Yi as t,
};
//# sourceMappingURL=codex-mobile-setup-dialog-bdb46f38556e.js.map
