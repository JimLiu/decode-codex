import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $ft as n,
  BH as r,
  CEt as i,
  Dqt as a,
  EEt as o,
  EOt as s,
  EU as c,
  Ey as l,
  Fct as u,
  Fy as d,
  GJt as f,
  GS as p,
  Gct as m,
  Gq as h,
  HH as g,
  HMt as _,
  Hcn as v,
  I1t as y,
  KJt as b,
  KNt as x,
  KS as S,
  LE as C,
  ME as w,
  MKt as T,
  Nin as E,
  Nq as D,
  Ny as O,
  Oin as k,
  PE as A,
  Pct as j,
  Q9 as M,
  QMt as N,
  QT as P,
  RE as F,
  Rin as I,
  SOt as L,
  Stn as R,
  Ty as z,
  UJt as B,
  UK as V,
  UPt as H,
  US as U,
  UT as W,
  Ucn as G,
  Uq as K,
  VXt as q,
  WJt as ee,
  WK as te,
  WMt as ne,
  WT as re,
  Wct as ie,
  XH as ae,
  XMt as oe,
  XT as se,
  YH as ce,
  YPt as J,
  YS as le,
  ZRt as ue,
  ZS as de,
  _7t as fe,
  _E as pe,
  a6 as me,
  cC as he,
  cdn as ge,
  cfn as _e,
  eC as ve,
  eln as ye,
  ept as be,
  f7t as xe,
  fBt as Se,
  gBt as Ce,
  gEt as we,
  jEt as Te,
  jOt as Ee,
  kOt as De,
  kq as Oe,
  ldn as ke,
  m7t as Ae,
  mE as je,
  mEt as Me,
  mU as Ne,
  ndn as Pe,
  nzt as Fe,
  oC as Ie,
  ott as Le,
  pBt as Re,
  pC as ze,
  sfn as Be,
  tC as Ve,
  tdn as He,
  uEt as Ue,
  vYt as We,
  vtt as Ge,
  xEt as Ke,
  xtn as qe,
  y7t as Je,
} from "./app-shared-122c56612a72.js";
import {
  $4 as Ye,
  $Ft as Xe,
  A4 as Ze,
  Arn as Qe,
  Ayn as $e,
  Bzt as et,
  C4 as tt,
  D4 as nt,
  Dht as rt,
  Fyn as it,
  G4 as at,
  GD as ot,
  HD as st,
  J4 as ct,
  LKt as lt,
  PKt as ut,
  Q4 as dt,
  R4 as ft,
  S4 as pt,
  TZ as mt,
  Tht as ht,
  Trn as gt,
  WD as _t,
  XS as Y,
  Y4 as vt,
  YS as yt,
  ZS as bt,
  _E as xt,
  aO as St,
  dl as Ct,
  e3 as wt,
  fE as Tt,
  hE as Et,
  j4 as Dt,
  jrn as Ot,
  mE as kt,
  oyn as At,
  q4 as jt,
  r3 as Mt,
  rIt as Nt,
  sO as Pt,
  syn as Ft,
  ul as It,
  vbn as Lt,
  wZ as Rt,
  ybn as zt,
  yrn as Bt,
  zzt as Vt,
} from "./app-initial-69cd8dbddec5.js";
import { n as Ht, t as Ut } from "./use-avatar-options-9bafc55f700c.js";
import { n as Wt, t as Gt } from "./settings-loading-row-6008cab4f8c4.js";
import {
  A as Kt,
  G as qt,
  O as Jt,
  Y as Yt,
  k as Xt,
  n as Zt,
  t as Qt,
} from "./controls-ac298e90a09b.js";
import {
  f as $t,
  r as en,
  t as tn,
  u as nn,
} from "./avatar-mascot-button-ca321ff79dff.js";
import {
  n as rn,
  r as an,
  t as on,
} from "./recommended-skill-statsig-overrides-f378fd5e9ef9.js";
function sn(e) {
  let t = (0, cn.c)(13),
    { avatar: n, className: r, size: i, source: a } = e,
    o = i === void 0 ? `md` : i,
    s = o === `sm` ? `size-8` : `size-16`,
    c;
  t[0] !== r || t[1] !== s
    ? ((c = v(
        `flex shrink-0 items-center justify-center overflow-hidden rounded-lg`,
        s,
        r,
      )),
      (t[0] = r),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let l = n?.id ?? `default`,
    u = o === `sm` ? `scale-[0.42]` : `scale-75`,
    d;
  t[3] !== n || t[4] !== a
    ? ((d = a ?? (n == null ? { assetRef: `codex` } : jt(n))),
      (t[3] = n),
      (t[4] = a),
      (t[5] = d))
    : (d = t[5]);
  let f;
  t[6] !== u || t[7] !== d
    ? ((f = (0, ln.jsx)(Mt, { assetMap: dt, className: u, source: d })),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f))
    : (f = t[8]);
  let p;
  return (
    t[9] !== c || t[10] !== l || t[11] !== f
      ? ((p = (0, ln.jsx)(`div`, {
          className: c,
          "data-avatar-id": l,
          children: f,
        })),
        (t[9] = c),
        (t[10] = l),
        (t[11] = f),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
var cn, ln;
function un() {
  return (un = e(() => {
    ((cn = Be()), wt(), G(), Ye(), ct(), (ln = ye()));
  }))();
}
function dn(e) {
  let t = (0, fn.c)(17),
    { avatarDirectory: n } = e,
    r = Ae(f),
    i = I(),
    a;
  t[0] !== i || t[1] !== r
    ? ((a = () => {
        r.get(J).danger(
          i.formatMessage({
            id: `settings.pets.custom.openFolderError`,
            defaultMessage: `Unable to open pet folder`,
            description: `Toast shown when opening the custom pet folder fails`,
          }),
          {
            errorAnalytics: { toastId: `settings.pets.custom.openFolderError` },
          },
        );
      }),
      (t[0] = i),
      (t[1] = r),
      (t[2] = a))
    : (a = t[2]);
  let o = a,
    s;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, pn.jsx)(E, {
        id: `settings.pets.custom.title`,
        defaultMessage: `Custom pets`,
        description: `Heading for custom pet settings`,
      })),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] === n
    ? (c = t[5])
    : ((c = (0, pn.jsx)(`span`, {
        className: `font-mono text-xs [text-wrap:wrap] break-all`,
        children: n,
      })),
      (t[4] = n),
      (t[5] = c));
  let l;
  t[6] !== n || t[7] !== r || t[8] !== o
    ? ((l = () => {
        r.get(et).mutate(
          { path: n, cwd: null, target: `fileManager`, openMode: `workspace` },
          {
            onSuccess: (e) => {
              e.success || o();
            },
            onError: o,
          },
        );
      }),
      (t[6] = n),
      (t[7] = r),
      (t[8] = o),
      (t[9] = l))
    : (l = t[9]);
  let u, d;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, pn.jsx)(E, {
        id: `settings.pets.custom.openFolder`,
        defaultMessage: `Open folder`,
        description: `Button label to open the local custom pet folder`,
      })),
      (d = (0, pn.jsx)(je, {
        "aria-hidden": !1,
        legacyIcon: It,
        asset16: ie,
        legacyClassName: `icon-2xs`,
      })),
      (t[10] = u),
      (t[11] = d))
    : ((u = t[10]), (d = t[11]));
  let p;
  t[12] === l
    ? (p = t[13])
    : ((p = (0, pn.jsxs)(w, {
        color: `ghost`,
        onClick: l,
        size: `toolbar`,
        children: [u, d],
      })),
      (t[12] = l),
      (t[13] = p));
  let m;
  return (
    t[14] !== c || t[15] !== p
      ? ((m = (0, pn.jsx)(O, { label: s, description: c, control: p })),
        (t[14] = c),
        (t[15] = p),
        (t[16] = m))
      : (m = t[16]),
    m
  );
}
var fn, pn;
function mn() {
  return (mn = e(() => {
    ((fn = Be()),
      m(),
      xe(),
      k(),
      A(),
      pe(),
      H(),
      Vt(),
      Ct(),
      b(),
      d(),
      (pn = ye()));
  }))();
}
function hn(e) {
  let t = (0, bn.c)(9),
    {
      avatarDirectory: n,
      avatarOptions: r,
      isCreatingCustomAvatar: i,
      isCustomAvatarLoadError: a,
      isLoadingCustomAvatars: o,
      onCreateCustomAvatar: s,
      onRefreshCustomAvatars: c,
      onUpgradeCustomAvatar: l,
    } = e,
    u = r === void 0 ? at : r,
    d = i !== void 0 && i,
    f = a !== void 0 && a,
    p = o !== void 0 && o,
    m;
  return (
    t[0] !== n ||
    t[1] !== u ||
    t[2] !== d ||
    t[3] !== f ||
    t[4] !== p ||
    t[5] !== s ||
    t[6] !== c ||
    t[7] !== l
      ? ((m = (0, X.jsx)(X.Fragment, {
          children: (0, X.jsx)(gn, {
            avatarDirectory: n,
            avatarOptions: u,
            isCreatingCustomAvatar: d,
            isCustomAvatarLoadError: f,
            isLoadingCustomAvatars: p,
            onCreateCustomAvatar: s,
            onRefreshCustomAvatars: c,
            onUpgradeCustomAvatar: l,
          }),
        })),
        (t[0] = n),
        (t[1] = u),
        (t[2] = d),
        (t[3] = f),
        (t[4] = p),
        (t[5] = s),
        (t[6] = c),
        (t[7] = l),
        (t[8] = m))
      : (m = t[8]),
    m
  );
}
function gn(e) {
  let t = (0, bn.c)(95),
    {
      avatarDirectory: n,
      avatarOptions: r,
      isCreatingCustomAvatar: i,
      isCustomAvatarLoadError: a,
      isLoadingCustomAvatars: s,
      onCreateCustomAvatar: c,
      onRefreshCustomAvatars: l,
      onUpgradeCustomAvatar: u,
    } = e,
    d = Ae(f),
    p = I(),
    m = Je(V),
    h = ne(`188145323`),
    g = Je(Fe),
    _ = Te(q.petSize),
    { selectedAvatar: v, setSelectedAvatarId: y } = kt(r),
    b = ((_ - 80) / 144) * 100,
    x,
    S,
    T,
    D,
    k,
    A,
    M;
  if (
    t[0] !== r ||
    t[1] !== m ||
    t[2] !== p ||
    t[3] !== i ||
    t[4] !== h ||
    t[5] !== a ||
    t[6] !== s ||
    t[7] !== c ||
    t[8] !== l ||
    t[9] !== u ||
    t[10] !== g ||
    t[11] !== v ||
    t[12] !== y
  ) {
    let e = r.filter(vn),
      n = r.filter(_n),
      o;
    t[20] === p
      ? (o = t[21])
      : ((o = p.formatMessage({
          id: `settings.pets.custom.create.label`,
          defaultMessage: `Create your own pet`,
          description: `Accessible label for creating a custom Codex pet from settings`,
        })),
        (t[20] = p),
        (t[21] = o));
    let d = o,
      f;
    t[22] === p
      ? (f = t[23])
      : ((f = p.formatMessage({
          id: `settings.pets.refresh`,
          defaultMessage: `Refresh`,
          description: `Button label to refresh custom pets from local manifests`,
        })),
        (t[22] = p),
        (t[23] = f));
    let _ = f,
      b;
    t[24] === g
      ? (b = t[25])
      : ((b = (e, t) => {
          g.logProductEvent(
            Re,
            Et({
              action: e,
              selectedAvatar: t,
              source: Ce.CODEX_AVATAR_OVERLAY_SOURCE_SETTINGS,
            }),
          );
        }),
        (t[24] = g),
        (t[25] = b));
    let N = b,
      P;
    t[26] !== y || t[27] !== N
      ? ((P = (e) => {
          (y(e.id), N(Se.CODEX_AVATAR_OVERLAY_ACTION_PET_SELECTED, e));
        }),
        (t[26] = y),
        (t[27] = N),
        (t[28] = P))
      : (P = t[28]);
    let F = P;
    T = Y;
    let I;
    t[29] !== l || t[30] !== _
      ? ((I = l
          ? (0, X.jsx)(se, {
              tooltipContent: _,
              children: (0, X.jsx)(w, {
                "aria-label": _,
                color: `ghost`,
                onClick: l,
                size: `icon`,
                children: (0, X.jsx)(C, { "aria-hidden": !1, asset: j }),
              }),
            })
          : null),
        (t[29] = l),
        (t[30] = _),
        (t[31] = I))
      : (I = t[31]);
    let L;
    t[32] !== d || t[33] !== i || t[34] !== c || t[35] !== v || t[36] !== N
      ? ((L = c
          ? (0, X.jsx)(w, {
              "aria-label": d,
              color: `secondary`,
              loading: i,
              onClick: () => {
                (N(Se.CODEX_AVATAR_OVERLAY_ACTION_CUSTOM_PET_CREATE_STARTED, v),
                  c());
              },
              size: `toolbar`,
              children: (0, X.jsx)(E, {
                id: `settings.pets.custom.create.title`,
                defaultMessage: `Create`,
                description: `Button label for creating a custom Codex pet from settings`,
              }),
            })
          : null),
        (t[32] = d),
        (t[33] = i),
        (t[34] = c),
        (t[35] = v),
        (t[36] = N),
        (t[37] = L))
      : (L = t[37]);
    let R;
    t[38] !== m || t[39] !== v || t[40] !== N
      ? ((R = () => {
          (N(
            m
              ? Se.CODEX_AVATAR_OVERLAY_ACTION_CLOSE_REQUESTED
              : Se.CODEX_AVATAR_OVERLAY_ACTION_OPEN_REQUESTED,
            v,
          ),
            Pe.dispatchMessage(`avatar-overlay-open`, {}));
        }),
        (t[38] = m),
        (t[39] = v),
        (t[40] = N),
        (t[41] = R))
      : (R = t[41]);
    let B;
    t[42] === m
      ? (B = t[43])
      : ((B = m
          ? (0, X.jsx)(E, {
              id: `settings.personalization.mini.tuckAway`,
              defaultMessage: `Tuck Away Mini`,
              description: `Button that closes Mini, the floating compact panel`,
            })
          : (0, X.jsx)(E, {
              id: `settings.personalization.mini.wake`,
              defaultMessage: `Wake Mini`,
              description: `Button that opens Mini, the floating compact Codex panel`,
            })),
        (t[42] = m),
        (t[43] = B));
    let V;
    t[44] !== R || t[45] !== B
      ? ((V = (0, X.jsx)(w, {
          color: `secondary`,
          onClick: R,
          size: `toolbar`,
          children: B,
        })),
        (t[44] = R),
        (t[45] = B),
        (t[46] = V))
      : (V = t[46]);
    let H;
    t[47] !== L || t[48] !== V || t[49] !== I
      ? ((H = (0, X.jsxs)(X.Fragment, { children: [I, L, V] })),
        (t[47] = L),
        (t[48] = V),
        (t[49] = I),
        (t[50] = H))
      : (H = t[50]);
    let U, W;
    (t[51] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((U = (0, X.jsx)(E, {
          id: `settings.pets.pickPet.title`,
          defaultMessage: `Pick a pet`,
          description: `Title inviting the user to select the optional character shown with Mini`,
        })),
        (W = (0, X.jsx)(E, {
          id: `settings.pets.pickPet.miniDescription`,
          defaultMessage: `Mini manages threads and surfaces what needs attention`,
          description: `Description explaining in settings what Mini, the floating compact Codex panel, does`,
        })),
        (t[51] = U),
        (t[52] = W))
      : ((U = t[51]), (W = t[52])),
      t[53] === H
        ? (M = t[54])
        : ((M = (0, X.jsx)(Y.Header, { actions: H, title: U, subtitle: W })),
          (t[53] = H),
          (t[54] = M)),
      (S = Y.Content),
      (x = z),
      t[55] !== a || t[56] !== s
        ? ((D = s
            ? (0, X.jsx)(Gt, {
                children: (0, X.jsx)(E, {
                  id: `settings.pets.loadingCustom`,
                  defaultMessage: `Loading custom pets…`,
                  description: `Message shown while loading custom pet manifests`,
                }),
              })
            : a
              ? (0, X.jsx)(O, {
                  label: (0, X.jsx)(E, {
                    id: `settings.pets.loadCustomError`,
                    defaultMessage: `Unable to load custom pets`,
                    description: `Message shown when custom pet manifests fail to load`,
                  }),
                  control: null,
                })
              : null),
          (t[55] = a),
          (t[56] = s),
          (t[57] = D))
        : (D = t[57]));
    let G;
    (t[58] !== h || t[59] !== u || t[60] !== F || t[61] !== v
      ? ((G = (e) =>
          (0, X.jsx)(
            yn,
            {
              avatar: e,
              isSelected: e.id === v.id,
              onSelectAvatar: F,
              onUpgradeAvatar: h ? u : void 0,
            },
            e.id,
          )),
        (t[58] = h),
        (t[59] = u),
        (t[60] = F),
        (t[61] = v),
        (t[62] = G))
      : (G = t[62]),
      (k = n.map(G)));
    let K;
    (t[63] !== F || t[64] !== v
      ? ((K = (e) =>
          (0, X.jsx)(
            yn,
            { avatar: e, isSelected: e.id === v.id, onSelectAvatar: F },
            e.id,
          )),
        (t[63] = F),
        (t[64] = v),
        (t[65] = K))
      : (K = t[65]),
      (A = e.map(K)),
      (t[0] = r),
      (t[1] = m),
      (t[2] = p),
      (t[3] = i),
      (t[4] = h),
      (t[5] = a),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = g),
      (t[11] = v),
      (t[12] = y),
      (t[13] = x),
      (t[14] = S),
      (t[15] = T),
      (t[16] = D),
      (t[17] = k),
      (t[18] = A),
      (t[19] = M));
  } else
    ((x = t[13]),
      (S = t[14]),
      (T = t[15]),
      (D = t[16]),
      (k = t[17]),
      (A = t[18]),
      (M = t[19]));
  let N;
  t[66] === n
    ? (N = t[67])
    : ((N = n == null ? null : (0, X.jsx)(dn, { avatarDirectory: n })),
      (t[66] = n),
      (t[67] = N));
  let P;
  t[68] !== x || t[69] !== D || t[70] !== k || t[71] !== A || t[72] !== N
    ? ((P = (0, X.jsxs)(x, { children: [D, k, A, N] })),
      (t[68] = x),
      (t[69] = D),
      (t[70] = k),
      (t[71] = A),
      (t[72] = N),
      (t[73] = P))
    : (P = t[73]);
  let F;
  t[74] !== S || t[75] !== P
    ? ((F = (0, X.jsx)(S, { children: P })),
      (t[74] = S),
      (t[75] = P),
      (t[76] = F))
    : (F = t[76]);
  let L;
  t[77] !== T || t[78] !== M || t[79] !== F
    ? ((L = (0, X.jsxs)(T, { children: [M, F] })),
      (t[77] = T),
      (t[78] = M),
      (t[79] = F),
      (t[80] = L))
    : (L = t[80]);
  let R;
  t[81] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, X.jsx)(Y.Header, {
        title: (0, X.jsx)(E, {
          id: `settings.pets.appearance.title`,
          defaultMessage: `Appearance`,
          description: `Heading above pet appearance settings`,
        }),
      })),
      (t[81] = R))
    : (R = t[81]);
  let B, H;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, X.jsx)(`label`, {
        htmlFor: `pet-size`,
        children: (0, X.jsx)(E, {
          id: `settings.pets.size`,
          defaultMessage: `Pet size`,
          description: `Label for the floating pet size setting`,
        }),
      })),
      (H = (0, X.jsx)(E, {
        id: `settings.pets.size.description`,
        defaultMessage: `Adjust the size of your pet`,
        description: `Description for the floating pet size setting`,
      })),
      (t[82] = B),
      (t[83] = H))
    : ((B = t[82]), (H = t[83]));
  let U;
  t[84] === d
    ? (U = t[85])
    : ((U = (e) => {
        o(d, q.petSize, Number(e.currentTarget.value));
      }),
      (t[84] = d),
      (t[85] = U));
  let W = `linear-gradient(to right, var(--color-text-info) ${b}%, var(--color-border-subtle) ${b}%)`,
    G;
  t[86] === W
    ? (G = t[87])
    : ((G = { background: W }), (t[86] = W), (t[87] = G));
  let K;
  t[88] !== _ || t[89] !== U || t[90] !== G
    ? ((K = (0, X.jsxs)(Y, {
        children: [
          R,
          (0, X.jsx)(Y.Content, {
            children: (0, X.jsx)(z, {
              children: (0, X.jsx)(O, {
                label: B,
                description: H,
                control: (0, X.jsx)(`input`, {
                  id: `pet-size`,
                  className: `h-0.5 w-40 cursor-interaction appearance-none rounded-full [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:cursor-interaction [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-strong [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-sm-stronger [&::-moz-range-track]:h-0.5 [&::-moz-range-track]:rounded-full [&::-webkit-slider-runnable-track]:h-0.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-thumb]:mt-[-9px] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:cursor-interaction [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-strong [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm-stronger`,
                  max: 224,
                  min: 80,
                  onInput: U,
                  style: G,
                  type: `range`,
                  value: _,
                }),
              }),
            }),
          }),
        ],
      })),
      (t[88] = _),
      (t[89] = U),
      (t[90] = G),
      (t[91] = K))
    : (K = t[91]);
  let ee;
  return (
    t[92] !== K || t[93] !== L
      ? ((ee = (0, X.jsxs)(X.Fragment, { children: [L, K] })),
        (t[92] = K),
        (t[93] = L),
        (t[94] = ee))
      : (ee = t[94]),
    ee
  );
}
function _n(e) {
  return vt(e.id);
}
function vn(e) {
  return !vt(e.id);
}
function yn(e) {
  let t = (0, bn.c)(22),
    { avatar: n, isSelected: r, onSelectAvatar: i, onUpgradeAvatar: a } = e,
    o = I(),
    s = n.upgradeDirectoryPath,
    c;
  t[0] !== n.displayName || t[1] !== o
    ? ((c = o.formatMessage(
        {
          id: `settings.pets.custom.update.accessibleLabel`,
          defaultMessage: `Update {petName}`,
          description: `Accessible label for updating an outdated custom pet`,
        },
        { petName: n.displayName },
      )),
      (t[0] = n.displayName),
      (t[1] = o),
      (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  t[3] === n
    ? (u = t[4])
    : ((u = (0, X.jsx)(sn, { avatar: n })), (t[3] = n), (t[4] = u));
  let d;
  t[5] !== n.displayName || t[6] !== a || t[7] !== l || t[8] !== s
    ? ((d =
        s != null && a != null
          ? (0, X.jsx)(se, {
              tooltipContent: l,
              children: (0, X.jsx)(w, {
                "aria-label": l,
                color: `accent`,
                onClick: () => {
                  a(n.displayName, s);
                },
                size: `toolbar`,
                children: (0, X.jsx)(E, {
                  id: `settings.pets.custom.update`,
                  defaultMessage: `Update`,
                  description: `Button label for updating an outdated custom pet`,
                }),
              }),
            })
          : null),
      (t[5] = n.displayName),
      (t[6] = a),
      (t[7] = l),
      (t[8] = s),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] !== n || t[11] !== r || t[12] !== i
    ? ((f = r
        ? (0, X.jsx)(w, {
            color: `secondary`,
            disabled: !0,
            size: `toolbar`,
            children: (0, X.jsx)(E, {
              id: `settings.personalization.avatars.selected`,
              defaultMessage: `Selected`,
              description: `Label for the selected avatar`,
            }),
          })
        : (0, X.jsx)(w, {
            color: `secondary`,
            size: `toolbar`,
            onClick: () => {
              i(n);
            },
            children: (0, X.jsx)(E, {
              id: `settings.personalization.avatars.select`,
              defaultMessage: `Select`,
              description: `Button label to select an avatar`,
            }),
          })),
      (t[10] = n),
      (t[11] = r),
      (t[12] = i),
      (t[13] = f))
    : (f = t[13]);
  let p;
  t[14] !== d || t[15] !== f
    ? ((p = (0, X.jsxs)(X.Fragment, { children: [d, f] })),
      (t[14] = d),
      (t[15] = f),
      (t[16] = p))
    : (p = t[16]);
  let m;
  return (
    t[17] !== n.description ||
    t[18] !== n.displayName ||
    t[19] !== u ||
    t[20] !== p
      ? ((m = (0, X.jsx)(O, {
          icon: u,
          label: n.displayName,
          description: n.description,
          control: p,
        })),
        (t[17] = n.description),
        (t[18] = n.displayName),
        (t[19] = u),
        (t[20] = p),
        (t[21] = m))
      : (m = t[21]),
    m
  );
}
var bn, X;
function xn() {
  return (xn = e(() => {
    ((bn = Be()),
      T(),
      u(),
      xe(),
      We(),
      k(),
      un(),
      xt(),
      Kt(),
      te(),
      A(),
      F(),
      P(),
      He(),
      ue(),
      b(),
      i(),
      bt(),
      Wt(),
      d(),
      l(),
      _(),
      ct(),
      Tt(),
      mn(),
      (X = ye()));
  }))();
}
async function Sn(e) {
  return `pluginId` in e
    ? ht({
        defaultPrompt: `Use your create-pet skill to create and select a pet based on what you know about me`,
        pluginDisplayName: e.pluginDisplayName,
        pluginId: e.pluginId,
      })
    : `${await wn(e)} create a pet based on what you know about me`;
}
async function Cn({
  scope: e,
  forceReloadSkills: t,
  petDirectoryPath: n,
  petName: r,
  skillStatsigOverride: i,
}) {
  return `${await wn({ scope: e, forceReloadSkills: t, skillStatsigOverride: i })} upgrade the existing pet at ${h(r.replaceAll(/[\r\n]+/g, ` `), n)} to the latest pet version with looking directions`;
}
async function wn({ scope: e, forceReloadSkills: t, skillStatsigOverride: n }) {
  let r = await L(`install-recommended-skill`, {
    params: {
      forceReinstall: !0,
      hostId: a,
      installRoot: null,
      repoPath: En,
      skillId: Tn,
      skillStatsigOverride: n,
      source: `bundled`,
    },
  });
  if (!r.success || r.destination == null)
    throw Error(r.error ?? `Unable to install Hatch Pet`);
  let i = yt(r.destination, `SKILL.md`),
    { effectiveEnabled: o } = await B(e, a).sendRequest(`skills/config/write`, {
      enabled: !0,
      path: i,
    });
  if (!o) throw Error(`Hatch Pet is disabled`);
  return (await t(), Oe({ name: Tn, path: i }));
}
var Tn, En;
function Dn() {
  return (Dn = e(() => {
    (ee(),
      K(),
      rt(),
      x(),
      D(),
      s(),
      (Tn = `hatch-pet`),
      (En = `skills/.curated/hatch-pet`));
  }))();
}
function On(e) {
  let t = (0, jn.c)(6),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { collectionSection: r, onCreateStart: i, onCreateCloudPet: a } = n,
    o = r === void 0 ? hn : r,
    s;
  return (
    t[2] !== o || t[3] !== a || t[4] !== i
      ? ((s = (0, Nn.jsx)(Nn.Fragment, {
          children: (0, Nn.jsx)(kn, {
            CollectionSection: o,
            onCreateStart: i,
            onCreateCloudPet: a,
          }),
        })),
        (t[2] = o),
        (t[3] = a),
        (t[4] = i),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function kn(e) {
  let n = (0, jn.c)(44),
    { CollectionSection: r, onCreateStart: i, onCreateCloudPet: o } = e,
    s = Ae(f),
    [c, l] = (0, Mn.useState)(!1),
    { avatarDirectory: u, avatarOptions: d, isError: p, isLoading: m } = Ht(),
    h = fe(t, `1655510532`),
    _ = o == null ? a : y,
    { installPlugin: v } = gt(),
    b;
  n[0] === _ ? (b = n[1]) : ((b = { hostId: _ }), (n[0] = _), (n[1] = b));
  let { setPluginEnabled: x } = it(b),
    S = Ee(),
    C = Nt(),
    { forceReload: w } = zt(void 0, a),
    T = an(),
    D;
  n[2] === T ? (D = n[3]) : ((D = on(T, `hatch-pet`)), (n[2] = T), (n[3] = D));
  let O = D,
    k;
  n[4] === w
    ? (k = n[5])
    : ((k = async () => {
        await w();
      }),
      (n[4] = w),
      (n[5] = k));
  let A = k,
    j;
  n[6] === s
    ? (j = n[7])
    : ((j = () => {
        s.get(J).danger(
          (0, Nn.jsx)(E, {
            id: `settings.pets.createCustom.error`,
            defaultMessage: `Unable to start pet creation`,
            description: `Toast shown when the pet creation skill or plugin cannot be prepared`,
          }),
          { errorAnalytics: { toastId: `settings.pets.createCustom.error` } },
        );
      }),
      (n[6] = s),
      (n[7] = j));
  let M = j,
    N;
  n[8] !== A ||
  n[9] !== O ||
  n[10] !== v ||
  n[11] !== h ||
  n[12] !== o ||
  n[13] !== _ ||
  n[14] !== s ||
  n[15] !== x ||
  n[16] !== M ||
  n[17] !== C
    ? ((N = async () => {
        (l(!0),
          await (async () => {
            try {
              let e = o == null ? null : s.get(be);
              if (o != null && e == null) {
                M();
                return;
              }
              let t = h
                  ? (
                      await s.queryClient.fetchQuery({
                        ...s.query.getOptions(ae, {
                          accountId: e,
                          hostId: _,
                          roots: [],
                        }),
                        staleTime: 0,
                        retry: !1,
                      })
                    ).find(An)
                  : void 0,
                n = h
                  ? (t ??
                    Ne(
                      await s.queryClient.fetchQuery({
                        ...s.query.getOptions(g, {
                          hostId: _,
                          marketplacePath: null,
                          pluginName: Pn,
                          remoteMarketplaceName: `openai-curated-remote`,
                        }),
                        staleTime: 0,
                        retry: !1,
                      }),
                    ))
                  : void 0;
              if (n != null && mt(n.plugin)) {
                M();
                return;
              }
              let r = await Sn(
                n == null
                  ? { scope: s, forceReloadSkills: A, skillStatsigOverride: O }
                  : { pluginDisplayName: Qe(n), pluginId: n.plugin.id },
              );
              if (o != null && s.get(be) !== e) return;
              if ((o ?? (await we(s, Ue)), n != null && !n.plugin.installed)) {
                v(n, {
                  hostId: _,
                  hostedAccountId: e ?? void 0,
                  marketplaceAnalytics: Ft.settings,
                  postInstallComposerPrefill: o == null ? r : void 0,
                  postInstallNewConversation:
                    o == null ? { activeProject: null } : void 0,
                  onSuccess: o == null ? void 0 : () => o(r),
                }) || M();
                return;
              }
              if (
                (n != null &&
                  !n.plugin.enabled &&
                  (await x({
                    enabled: !0,
                    plugin: n.plugin,
                    pluginDisplayName: Qe(n),
                    pluginId: n.plugin.id,
                  })),
                o != null)
              ) {
                if (s.get(be) !== e) return;
                o(r);
              } else
                C({
                  activeProject: null,
                  prefillComposerMode: n == null ? `local` : void 0,
                  prefillPrompt: r,
                });
            } catch (e) {
              let t = e;
              (ke.warning(`[pets] Unable to start pet creation`, {
                safe: { cloudPetCreationEnabled: h },
                sensitive: { error: t },
              }),
                M());
            }
          })().finally(() => {
            l(!1);
          }));
      }),
      (n[8] = A),
      (n[9] = O),
      (n[10] = v),
      (n[11] = h),
      (n[12] = o),
      (n[13] = _),
      (n[14] = s),
      (n[15] = x),
      (n[16] = M),
      (n[17] = C),
      (n[18] = N))
    : (N = n[18]);
  let P = N,
    F;
  n[19] !== A || n[20] !== O || n[21] !== s || n[22] !== C
    ? ((F = async (e, t) => {
        try {
          C({
            prefillPrompt: await Cn({
              scope: s,
              forceReloadSkills: A,
              petDirectoryPath: t,
              petName: e,
              skillStatsigOverride: O,
            }),
          });
        } catch {
          s.get(J).danger(
            (0, Nn.jsx)(E, {
              id: `settings.pets.upgradeCustom.error`,
              defaultMessage: `Unable to start pet upgrade`,
              description: `Toast shown when the Hatch Pet skill cannot be installed for a pet upgrade`,
            }),
            {
              errorAnalytics: { toastId: `settings.pets.upgradeCustom.error` },
            },
          );
        }
      }),
      (n[19] = A),
      (n[20] = O),
      (n[21] = s),
      (n[22] = C),
      (n[23] = F))
    : (F = n[23]);
  let I = F,
    L = h ? null : u,
    R;
  n[24] !== P || n[25] !== h || n[26] !== o || n[27] !== i
    ? ((R =
        o != null && !h
          ? void 0
          : () => {
              (i?.(), P());
            }),
      (n[24] = P),
      (n[25] = h),
      (n[26] = o),
      (n[27] = i),
      (n[28] = R))
    : (R = n[28]);
  let z;
  n[29] === S
    ? (z = n[30])
    : ((z = () => {
        (S(nt), S(Dt), S(pt));
      }),
      (n[29] = S),
      (n[30] = z));
  let B;
  n[31] !== h || n[32] !== I
    ? ((B = h
        ? void 0
        : (e, t) => {
            I(e, t);
          }),
      (n[31] = h),
      (n[32] = I),
      (n[33] = B))
    : (B = n[33]);
  let V;
  return (
    n[34] !== r ||
    n[35] !== d ||
    n[36] !== c ||
    n[37] !== p ||
    n[38] !== m ||
    n[39] !== B ||
    n[40] !== L ||
    n[41] !== R ||
    n[42] !== z
      ? ((V = (0, Nn.jsx)(r, {
          avatarDirectory: L,
          avatarOptions: d,
          isCreatingCustomAvatar: c,
          isCustomAvatarLoadError: p,
          isLoadingCustomAvatars: m,
          onCreateCustomAvatar: R,
          onRefreshCustomAvatars: z,
          onUpgradeCustomAvatar: B,
        })),
        (n[34] = r),
        (n[35] = d),
        (n[36] = c),
        (n[37] = p),
        (n[38] = m),
        (n[39] = B),
        (n[40] = L),
        (n[41] = R),
        (n[42] = z),
        (n[43] = V))
      : (V = n[43]),
    V
  );
}
function An(e) {
  let { marketplaceName: t, plugin: n } = e;
  return (
    n.installed &&
    n.name === `work-pets` &&
    (t === `openai-curated` || t === `openai-curated-remote`)
  );
}
var jn, Mn, Nn, Pn;
function Fn() {
  return (Fn = e(() => {
    ((jn = Be()),
      xe(),
      We(),
      Ot(),
      (Mn = _e()),
      k(),
      n(),
      H(),
      Xe(),
      Rt(),
      At(),
      Bt(),
      $e(),
      r(),
      ce(),
      c(),
      De(),
      b(),
      Me(),
      x(),
      rn(),
      Lt(),
      N(),
      ge(),
      xn(),
      tt(),
      ft(),
      Dn(),
      Ze(),
      Ut(),
      (Nn = ye()),
      (Pn = `plugin_connector_1p_bccf6c8660c08191ae4470d9ae4877fa`));
  }))();
}
function In() {
  let e = (0, Ln.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Rn.jsx)(St, {
          title: (0, Rn.jsx)(_t, { slug: `pets` }),
          children: (0, Rn.jsx)(On, {}),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var Ln, Rn;
function zn() {
  return (zn = e(() => {
    ((Ln = Be()), Fn(), Pt(), ot(), (Rn = ye()));
  }))();
}
function Bn(e) {
  let t = (0, Vn.c)(45),
    { petSize: n, petSizeSetting: r, selectedAvatar: i } = e,
    a = Je(re),
    [o, s] = (0, Hn.useState)(!1),
    c = n / Jt,
    l = c + 40,
    u = (o ? 224 / Jt : c) + 40,
    d = (Un - n) / 2,
    f;
  t[0] !== c || t[1] !== n || t[2] !== d
    ? ((f = { height: c, left: d, top: 0, width: n }),
      (t[0] = c),
      (t[1] = n),
      (t[2] = d),
      (t[3] = f))
    : (f = t[3]);
  let m = f,
    h,
    g;
  t[4] === l
    ? ((h = t[5]), (g = t[6]))
    : ((h = { height: l, left: 0, top: 0, width: Un }),
      (g = { height: l, width: Un }),
      (t[4] = l),
      (t[5] = h),
      (t[6] = g));
  let _;
  t[7] !== m || t[8] !== h || t[9] !== g
    ? ((_ = {
        mascot: m,
        placement: `bottom-end`,
        tray: null,
        visibleBounds: h,
        viewport: g,
      }),
      (t[7] = m),
      (t[8] = h),
      (t[9] = g),
      (t[10] = _))
    : (_ = t[10]);
  let v = _,
    y;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Z.jsx)(w, {
        className: `absolute right-4 bottom-4`,
        color: `outline`,
        size: `medium`,
        children: (0, Z.jsx)(E, {
          id: `settings.pets.preview.customize`,
          defaultMessage: `Customize`,
          description: `Button that opens floating Codex pet customization options`,
        }),
      })),
      (t[11] = y))
    : (y = t[11]);
  let b = y,
    x;
  t[12] === u ? (x = t[13]) : ((x = { height: u }), (t[12] = u), (t[13] = x));
  let C;
  t[14] === a
    ? (C = t[15])
    : ((C = a ? { duration: 0 } : nn), (t[14] = a), (t[15] = C));
  let T;
  t[16] === l ? (T = t[17]) : ((T = { height: l }), (t[16] = l), (t[17] = T));
  let D;
  t[18] === i ? (D = t[19]) : ((D = jt(i)), (t[18] = i), (t[19] = D));
  let O;
  t[20] === n ? (O = t[21]) : ((O = Xt(n)), (t[20] = n), (t[21] = O));
  let k;
  t[22] !== D || t[23] !== O
    ? ((k = (0, Z.jsx)(tn, {
        className: `pointer-events-none`,
        source: D,
        state: `idle`,
        style: O,
      })),
      (t[22] = D),
      (t[23] = O),
      (t[24] = k))
    : (k = t[24]);
  let A;
  t[25] !== m || t[26] !== k
    ? ((A = (0, Z.jsx)(`div`, {
        className: `absolute`,
        style: m,
        children: k,
      })),
      (t[25] = m),
      (t[26] = k),
      (t[27] = A))
    : (A = t[27]);
  let j;
  t[28] !== v || t[29] !== A
    ? ((j = (0, Z.jsx)(Qt, {
        areActivityPillsVisible: !0,
        canStartVoice: !0,
        draft: ``,
        hasNotifications: !0,
        isExpanded: !1,
        isVoiceSelected: !1,
        layout: v,
        petAccessory: A,
      })),
      (t[28] = v),
      (t[29] = A),
      (t[30] = j))
    : (j = t[30]);
  let M;
  t[31] !== j || t[32] !== T
    ? ((M = (0, Z.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none relative w-96 max-w-full select-none`,
        inert: !0,
        style: T,
        children: j,
      })),
      (t[31] = j),
      (t[32] = T),
      (t[33] = M))
    : (M = t[33]);
  let N;
  t[34] !== M || t[35] !== x || t[36] !== C
    ? ((N = (0, Z.jsx)(R.div, {
        animate: x,
        className: `flex items-center justify-center`,
        initial: !1,
        transition: C,
        children: M,
      })),
      (t[34] = M),
      (t[35] = x),
      (t[36] = C),
      (t[37] = N))
    : (N = t[37]);
  let P;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = { "aria-describedby": void 0 }), (t[38] = P))
    : (P = t[38]);
  let F;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, Z.jsx)(S, {
        children: (0, Z.jsx)(p, {
          className: `pe-8`,
          title: (0, Z.jsx)(ve, {
            children: (0, Z.jsx)(E, {
              id: `settings.pets.preview.customize.title`,
              defaultMessage: `Customize pet`,
              description: `Title of the dialog for customizing the selected floating Codex pet`,
            }),
          }),
        }),
      })),
      (t[39] = F))
    : (F = t[39]);
  let I;
  t[40] === r
    ? (I = t[41])
    : ((I = (0, Z.jsx)(de, {
        contentProps: P,
        onOpenChange: s,
        size: `compact`,
        triggerContent: b,
        children: (0, Z.jsxs)(U, {
          className: `select-none`,
          children: [F, (0, Z.jsx)(S, { children: r })],
        }),
      })),
      (t[40] = r),
      (t[41] = I));
  let L;
  return (
    t[42] !== N || t[43] !== I
      ? ((L = (0, Z.jsx)(Y, {
          className: `select-none`,
          children: (0, Z.jsx)(Y.Content, {
            children: (0, Z.jsx)(z, {
              children: (0, Z.jsxs)(`div`, {
                className: `relative p-6`,
                children: [N, I],
              }),
            }),
          }),
        })),
        (t[42] = N),
        (t[43] = I),
        (t[44] = L))
      : (L = t[44]),
    L
  );
}
var Vn, Hn, Z, Un;
function Wn() {
  return (Wn = e(() => {
    ((Vn = Be()),
      qe(),
      xe(),
      (Hn = _e()),
      k(),
      $t(),
      en(),
      Kt(),
      Zt(),
      A(),
      Ve(),
      le(),
      W(),
      bt(),
      l(),
      ct(),
      (Z = ye()),
      (Un = 384));
  }))();
}
function Gn(e) {
  let t = (0, Xn.c)(8),
    {
      avatarOptions: n,
      isCreatingCustomAvatar: r,
      isCustomAvatarLoadError: i,
      isLoadingCustomAvatars: a,
      onCreateCustomAvatar: o,
      onRefreshCustomAvatars: s,
      onUpgradeCustomAvatar: c,
    } = e,
    l = n === void 0 ? at : n,
    u = r !== void 0 && r,
    d = i !== void 0 && i,
    f = a !== void 0 && a,
    p;
  return (
    t[0] !== l ||
    t[1] !== u ||
    t[2] !== d ||
    t[3] !== f ||
    t[4] !== o ||
    t[5] !== s ||
    t[6] !== c
      ? ((p = (0, Q.jsx)(Q.Fragment, {
          children: (0, Q.jsx)(Kn, {
            avatarOptions: l,
            isCreatingCustomAvatar: u,
            isCustomAvatarLoadError: d,
            isLoadingCustomAvatars: f,
            onCreateCustomAvatar: o,
            onRefreshCustomAvatars: s,
            onUpgradeCustomAvatar: c,
          }),
        })),
        (t[0] = l),
        (t[1] = u),
        (t[2] = d),
        (t[3] = f),
        (t[4] = o),
        (t[5] = s),
        (t[6] = c),
        (t[7] = p))
      : (p = t[7]),
    p
  );
}
function Kn(e) {
  let t = (0, Xn.c)(83),
    {
      avatarOptions: n,
      isCreatingCustomAvatar: r,
      isCustomAvatarLoadError: i,
      isLoadingCustomAvatars: a,
      onCreateCustomAvatar: s,
      onRefreshCustomAvatars: c,
      onUpgradeCustomAvatar: l,
    } = e,
    u = Ae(f),
    d = I(),
    p = ne(`188145323`),
    m = Je(Fe),
    h = Te(q.petSize),
    g = Te(q.petVisible),
    { selectedAvatar: _, setSelectedAvatarId: v } = kt(n),
    y = g,
    b = ((h - 80) / 144) * 100,
    x;
  t[0] === d
    ? (x = t[1])
    : ((x = d.formatMessage({
        id: `settings.mini.pets.create.accessibleLabel`,
        defaultMessage: `Create pet`,
        description: `Accessible label for creating a custom pet from Mini & Pets settings`,
      })),
      (t[0] = d),
      (t[1] = x));
  let S = x,
    T;
  t[2] === d
    ? (T = t[3])
    : ((T = d.formatMessage({
        id: `settings.pets.refresh`,
        defaultMessage: `Refresh`,
        description: `Button label to refresh custom pets from local manifests`,
      })),
      (t[2] = d),
      (t[3] = T));
  let D = T,
    k;
  t[4] === m
    ? (k = t[5])
    : ((k = (e, t) => {
        m.logProductEvent(
          Re,
          Et({
            action: e,
            selectedAvatar: t,
            source: Ce.CODEX_AVATAR_OVERLAY_SOURCE_SETTINGS,
          }),
        );
      }),
      (t[4] = m),
      (t[5] = k));
  let A = k,
    M;
  t[6] !== y || t[7] !== u || t[8] !== _ || t[9] !== v || t[10] !== A
    ? ((M = (e) => {
        (y && e.id === _.id) ||
          (v(e.id),
          y || o(u, q.petVisible, !0),
          A(Se.CODEX_AVATAR_OVERLAY_ACTION_PET_SELECTED, e));
      }),
      (t[6] = y),
      (t[7] = u),
      (t[8] = _),
      (t[9] = v),
      (t[10] = A),
      (t[11] = M))
    : (M = t[11]);
  let N = M,
    P;
  t[12] !== y || t[13] !== u
    ? ((P = () => {
        y && o(u, q.petVisible, !1);
      }),
      (t[12] = y),
      (t[13] = u),
      (t[14] = P))
    : (P = t[14]);
  let F = P,
    L,
    R;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Q.jsx)(`label`, {
        htmlFor: `pet-size`,
        children: (0, Q.jsx)(E, {
          id: `settings.pets.size`,
          defaultMessage: `Pet size`,
          description: `Label for the floating pet size setting`,
        }),
      })),
      (R = (0, Q.jsx)(E, {
        id: `settings.pets.size.description`,
        defaultMessage: `Adjust the size of your pet`,
        description: `Description for the floating pet size setting`,
      })),
      (t[15] = L),
      (t[16] = R))
    : ((L = t[15]), (R = t[16]));
  let z;
  t[17] === u
    ? (z = t[18])
    : ((z = (e) => {
        o(u, q.petSize, Number(e.currentTarget.value));
      }),
      (t[17] = u),
      (t[18] = z));
  let B = `linear-gradient(to right, var(--color-text-info) ${b}%, var(--color-border-subtle) ${b}%)`,
    V;
  t[19] === B
    ? (V = t[20])
    : ((V = { background: B }), (t[19] = B), (t[20] = V));
  let H;
  t[21] !== h || t[22] !== V || t[23] !== z
    ? ((H = (0, Q.jsx)(`input`, {
        id: `pet-size`,
        className: `h-0.5 w-40 cursor-interaction appearance-none rounded-full [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:cursor-interaction [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-strong [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-sm-stronger [&::-moz-range-track]:h-0.5 [&::-moz-range-track]:rounded-full [&::-webkit-slider-runnable-track]:h-0.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-thumb]:mt-[-9px] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:cursor-interaction [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-strong [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm-stronger`,
        max: 224,
        min: 80,
        onInput: z,
        style: V,
        type: `range`,
        value: h,
      })),
      (t[21] = h),
      (t[22] = V),
      (t[23] = z),
      (t[24] = H))
    : (H = t[24]);
  let U = h === q.petSize.default,
    W;
  t[25] === u
    ? (W = t[26])
    : ((W = () => {
        o(u, q.petSize, q.petSize.default);
      }),
      (t[25] = u),
      (t[26] = W));
  let G;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, Q.jsx)(E, {
        id: `settings.pets.size.reset`,
        defaultMessage: `Reset`,
        description: `Button that restores the floating pet to its default size`,
      })),
      (t[27] = G))
    : (G = t[27]);
  let K;
  t[28] !== U || t[29] !== W
    ? ((K = (0, Q.jsx)(w, {
        type: `button`,
        color: `ghost`,
        size: `toolbar`,
        disabled: U,
        onClick: W,
        children: G,
      })),
      (t[28] = U),
      (t[29] = W),
      (t[30] = K))
    : (K = t[30]);
  let ee;
  t[31] !== H || t[32] !== K
    ? ((ee = (0, Q.jsx)(O, {
        label: L,
        description: R,
        control: (0, Q.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-2`,
          children: [H, K],
        }),
      })),
      (t[31] = H),
      (t[32] = K),
      (t[33] = ee))
    : (ee = t[33]);
  let te = ee,
    re;
  t[34] !== y || t[35] !== h || t[36] !== te || t[37] !== _
    ? ((re = y
        ? (0, Q.jsx)(Bn, { petSize: h, petSizeSetting: te, selectedAvatar: _ })
        : null),
      (t[34] = y),
      (t[35] = h),
      (t[36] = te),
      (t[37] = _),
      (t[38] = re))
    : (re = t[38]);
  let ie;
  t[39] !== c || t[40] !== D
    ? ((ie = c
        ? (0, Q.jsx)(se, {
            tooltipContent: D,
            children: (0, Q.jsx)(w, {
              "aria-label": D,
              color: `ghost`,
              onClick: c,
              size: `icon`,
              children: (0, Q.jsx)(C, { "aria-hidden": !1, asset: j }),
            }),
          })
        : null),
      (t[39] = c),
      (t[40] = D),
      (t[41] = ie))
    : (ie = t[41]);
  let ae;
  t[42] !== S || t[43] !== r || t[44] !== s || t[45] !== _ || t[46] !== A
    ? ((ae = s
        ? (0, Q.jsx)(w, {
            "aria-label": S,
            color: `secondary`,
            loading: r,
            onClick: () => {
              (A(Se.CODEX_AVATAR_OVERLAY_ACTION_CUSTOM_PET_CREATE_STARTED, _),
                s());
            },
            size: `toolbar`,
            children: (0, Q.jsx)(E, {
              id: `settings.mini.pets.create.title`,
              defaultMessage: `Create pet`,
              description: `Button label for creating a custom Codex pet from Mini & Pets settings`,
            }),
          })
        : null),
      (t[42] = S),
      (t[43] = r),
      (t[44] = s),
      (t[45] = _),
      (t[46] = A),
      (t[47] = ae))
    : (ae = t[47]);
  let oe;
  t[48] !== ie || t[49] !== ae
    ? ((oe = (0, Q.jsxs)(Q.Fragment, { children: [ie, ae] })),
      (t[48] = ie),
      (t[49] = ae),
      (t[50] = oe))
    : (oe = t[50]);
  let ce;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (0, Q.jsx)(E, {
        id: `settings.mini.pets.title`,
        defaultMessage: `My pets`,
        description: `Title above the pet selection grid in Mini & Pets settings`,
      })),
      (t[51] = ce))
    : (ce = t[51]);
  let J;
  t[52] === oe
    ? (J = t[53])
    : ((J = (0, Q.jsx)(Y.Header, { actions: oe, title: ce })),
      (t[52] = oe),
      (t[53] = J));
  let le = !y,
    ue;
  t[54] !== F || t[55] !== le
    ? ((ue = (0, Q.jsx)(qn, { isSelected: le, onSelect: F })),
      (t[54] = F),
      (t[55] = le),
      (t[56] = ue))
    : (ue = t[56]);
  let de;
  t[57] !== i || t[58] !== a
    ? ((de = a
        ? (0, Q.jsx)(`div`, {
            className: `col-span-full`,
            children: (0, Q.jsx)(Gt, {
              children: (0, Q.jsx)(E, {
                id: `settings.pets.loadingCustom`,
                defaultMessage: `Loading custom pets…`,
                description: `Message shown while loading custom pet manifests`,
              }),
            }),
          })
        : i
          ? (0, Q.jsx)(O, {
              className: `col-span-full`,
              label: (0, Q.jsx)(E, {
                id: `settings.pets.loadCustomError`,
                defaultMessage: `Unable to load custom pets`,
                description: `Message shown when custom pet manifests fail to load`,
              }),
              control: null,
            })
          : null),
      (t[57] = i),
      (t[58] = a),
      (t[59] = de))
    : (de = t[59]);
  let fe;
  if (
    t[60] !== n ||
    t[61] !== p ||
    t[62] !== y ||
    t[63] !== l ||
    t[64] !== N ||
    t[65] !== _
  ) {
    let e;
    (t[67] !== p || t[68] !== y || t[69] !== l || t[70] !== N || t[71] !== _
      ? ((e = (e) =>
          (0, Q.jsx)(
            Jn,
            {
              avatar: e,
              isSelected: y && e.id === _.id,
              onSelectAvatar: N,
              onUpgradeAvatar: p ? l : void 0,
            },
            e.id,
          )),
        (t[67] = p),
        (t[68] = y),
        (t[69] = l),
        (t[70] = N),
        (t[71] = _),
        (t[72] = e))
      : (e = t[72]),
      (fe = n.map(e)),
      (t[60] = n),
      (t[61] = p),
      (t[62] = y),
      (t[63] = l),
      (t[64] = N),
      (t[65] = _),
      (t[66] = fe));
  } else fe = t[66];
  let pe;
  t[73] !== ue || t[74] !== de || t[75] !== fe
    ? ((pe = (0, Q.jsx)(Y.Content, {
        children: (0, Q.jsxs)(`div`, {
          className: `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`,
          children: [ue, de, fe],
        }),
      })),
      (t[73] = ue),
      (t[74] = de),
      (t[75] = fe),
      (t[76] = pe))
    : (pe = t[76]);
  let me;
  t[77] !== J || t[78] !== pe
    ? ((me = (0, Q.jsx)(`fieldset`, {
        className: `m-0 min-w-0 border-0 p-0`,
        children: (0, Q.jsxs)(Y, { children: [J, pe] }),
      })),
      (t[77] = J),
      (t[78] = pe),
      (t[79] = me))
    : (me = t[79]);
  let he;
  return (
    t[80] !== re || t[81] !== me
      ? ((he = (0, Q.jsxs)(Q.Fragment, { children: [re, me] })),
        (t[80] = re),
        (t[81] = me),
        (t[82] = he))
      : (he = t[82]),
    he
  );
}
function qn(e) {
  let t = (0, Xn.c)(10),
    { isSelected: n, onSelect: r } = e,
    i,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsx)(`span`, {
        className: `flex flex-1 items-center justify-center`,
        children: (0, Q.jsx)(M, {}),
      })),
      (a = (0, Q.jsx)(`span`, { className: `h-5 w-px bg-border` })),
      (t[0] = i),
      (t[1] = a))
    : ((i = t[0]), (a = t[1]));
  let o, s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(`span`, {
        className: `flex flex-1 items-center justify-center`,
        children: (0, Q.jsx)(Le, {}),
      })),
      (s = (0, Q.jsx)(`span`, { className: `h-5 w-px bg-border` })),
      (t[2] = o),
      (t[3] = s))
    : ((o = t[2]), (s = t[3]));
  let c, l;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none flex h-24 w-30 items-center`,
        children: (0, Q.jsxs)(qt, {
          className: `flex items-center`,
          nativeSurfaceId: `mini-tile-preview`,
          variant: `quick-chat-voice`,
          children: [
            i,
            a,
            o,
            s,
            (0, Q.jsx)(`span`, {
              className: `flex flex-1 items-center justify-center`,
              children: (0, Q.jsx)(me, {}),
            }),
          ],
        }),
      })),
      (l = (0, Q.jsx)(E, {
        id: `settings.mini.pets.barOnly.description`,
        defaultMessage: `The lightweight codex companion`,
        description: `Subtitle for the bar-only Mini option in the pet selection grid`,
      })),
      (t[4] = c),
      (t[5] = l))
    : ((c = t[4]), (l = t[5]));
  let u;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Q.jsx)(E, {
        id: `settings.mini.pets.none.title`,
        defaultMessage: `None`,
        description: `Label for selecting the bar-only Mini mode without a pet`,
      })),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== n || t[8] !== r
      ? ((d = (0, Q.jsx)(Yn, {
          artwork: c,
          description: l,
          isSelected: n,
          label: u,
          onSelect: r,
        })),
        (t[7] = n),
        (t[8] = r),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function Jn(e) {
  let t = (0, Xn.c)(20),
    { avatar: n, isSelected: r, onSelectAvatar: i, onUpgradeAvatar: a } = e,
    o = n.upgradeDirectoryPath,
    s = I(),
    c;
  t[0] !== n.displayName || t[1] !== s
    ? ((c = s.formatMessage(
        {
          id: `settings.pets.custom.update.accessibleLabel`,
          defaultMessage: `Update {petName}`,
          description: `Accessible label for updating an outdated custom pet`,
        },
        { petName: n.displayName },
      )),
      (t[0] = n.displayName),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  t[3] !== n.displayName || t[4] !== a || t[5] !== l || t[6] !== o
    ? ((u =
        o != null && a != null
          ? (0, Q.jsx)(se, {
              tooltipContent: l,
              children: (0, Q.jsx)(w, {
                "aria-label": l,
                color: `accent`,
                onClick: () => {
                  a(n.displayName, o);
                },
                size: `toolbar`,
                children: (0, Q.jsx)(E, {
                  id: `settings.pets.custom.update`,
                  defaultMessage: `Update`,
                  description: `Button label for updating an outdated custom pet`,
                }),
              }),
            })
          : null),
      (t[3] = n.displayName),
      (t[4] = a),
      (t[5] = l),
      (t[6] = o),
      (t[7] = u))
    : (u = t[7]);
  let d;
  t[8] === n
    ? (d = t[9])
    : ((d = (0, Q.jsx)(sn, { className: `size-24 rounded-none`, avatar: n })),
      (t[8] = n),
      (t[9] = d));
  let f;
  t[10] !== n || t[11] !== i
    ? ((f = () => {
        i(n);
      }),
      (t[10] = n),
      (t[11] = i),
      (t[12] = f))
    : (f = t[12]);
  let p;
  return (
    t[13] !== n.description ||
    t[14] !== n.displayName ||
    t[15] !== r ||
    t[16] !== u ||
    t[17] !== d ||
    t[18] !== f
      ? ((p = (0, Q.jsx)(Yn, {
          actions: u,
          artwork: d,
          description: n.description,
          isSelected: r,
          label: n.displayName,
          onSelect: f,
        })),
        (t[13] = n.description),
        (t[14] = n.displayName),
        (t[15] = r),
        (t[16] = u),
        (t[17] = d),
        (t[18] = f),
        (t[19] = p))
      : (p = t[19]),
    p
  );
}
function Yn(e) {
  let t = (0, Xn.c)(20),
    {
      actions: n,
      artwork: r,
      description: i,
      isSelected: a,
      label: o,
      onSelect: s,
    } = e,
    c = a ? `border-strong ring-1 ring-border-strong` : `border-default`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = v(
        `relative flex min-h-56 flex-col items-center justify-center rounded-2xl border bg-surface text-center`,
        c,
      )),
      (t[0] = c),
      (t[1] = l));
  let u;
  t[2] === o
    ? (u = t[3])
    : ((u = (0, Q.jsx)(`div`, {
        className: `text-sm font-medium text-default`,
        children: o,
      })),
      (t[2] = o),
      (t[3] = u));
  let d;
  t[4] === i
    ? (d = t[5])
    : ((d = (0, Q.jsx)(`div`, {
        className: `text-sm text-secondary`,
        children: i,
      })),
      (t[4] = i),
      (t[5] = d));
  let f;
  t[6] !== u || t[7] !== d
    ? ((f = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [u, d],
      })),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] !== r || t[10] !== a || t[11] !== s || t[12] !== f
    ? ((p = (0, Q.jsxs)(`button`, {
        "aria-pressed": a,
        className: `flex size-full min-h-56 cursor-interaction flex-col items-center justify-center gap-3 rounded-2xl p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring`,
        onClick: s,
        type: `button`,
        children: [r, f],
      })),
      (t[9] = r),
      (t[10] = a),
      (t[11] = s),
      (t[12] = f),
      (t[13] = p))
    : (p = t[13]);
  let m;
  t[14] === n
    ? (m = t[15])
    : ((m =
        n == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `absolute top-3 right-3`,
              children: n,
            })),
      (t[14] = n),
      (t[15] = m));
  let h;
  return (
    t[16] !== l || t[17] !== p || t[18] !== m
      ? ((h = (0, Q.jsxs)(`div`, { className: l, children: [p, m] })),
        (t[16] = l),
        (t[17] = p),
        (t[18] = m),
        (t[19] = h))
      : (h = t[19]),
    h
  );
}
var Xn, Q;
function Zn() {
  return (Zn = e(() => {
    ((Xn = Be()),
      T(),
      u(),
      G(),
      xe(),
      We(),
      k(),
      un(),
      xt(),
      Kt(),
      Yt(),
      A(),
      F(),
      Ge(),
      P(),
      ue(),
      b(),
      i(),
      bt(),
      Wt(),
      d(),
      _(),
      ct(),
      Wn(),
      Tt(),
      (Q = ye()));
  }))();
}
function Qn() {
  let e = (0, er.c)(14),
    t = Ae(f),
    n = ne(`2635985366`),
    r = oe(),
    i = Te(q.petVisibility),
    a = fe(ut, `openAvatarOverlay`),
    s;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)($n, {})), (e[0] = s))
    : (s = e[0]);
  let c;
  e[1] === a
    ? (c = e[2])
    : ((c =
        a == null
          ? (0, $.jsx)(E, {
              id: `settings.mini.descriptionWithoutShortcut`,
              defaultMessage: `Pets give you quick access to ChatGPT`,
              description: `Description below the Mini & Pets settings page title when no keyboard shortcut is assigned`,
            })
          : (0, $.jsx)(E, {
              id: `settings.mini.descriptionWithShortcut`,
              defaultMessage: `Pets give you quick access to ChatGPT. Show and focus your pet by pressing {shortcut}`,
              description: `Description below the Mini & Pets settings page title. The shortcut is the user's current keyboard shortcut for showing and focusing the floating Mini panel.`,
              values: { shortcut: a },
            })),
      (e[1] = a),
      (e[2] = c));
  let l;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(_t, { slug: `pets` })), (e[3] = l))
    : (l = e[3]);
  let u;
  e[4] !== r || e[5] !== n || e[6] !== t || e[7] !== a || e[8] !== i
    ? ((u =
        n &&
        !r &&
        (0, $.jsx)($.Fragment, {
          children: (0, $.jsx)(z, {
            children: (0, $.jsx)(O, {
              label: (0, $.jsx)(E, {
                id: `settings.pets.visibility`,
                defaultMessage: `Visibility`,
                description: `Label for how the floating Mini panel appears on the desktop`,
              }),
              description: (0, $.jsx)(E, {
                id: `settings.pets.visibility.description`,
                defaultMessage: `Choose whether your Mini stays on your desktop or appears on demand`,
                description: `Description for the Mini visibility preference`,
              }),
              control: (0, $.jsx)(Ie, {
                align: `end`,
                triggerButton: (0, $.jsx)(st, {
                  children:
                    i === `on-demand`
                      ? (0, $.jsx)(E, {
                          id: `settings.pets.visibility.onDemand`,
                          defaultMessage: `On demand`,
                          description: `Mini visibility option that hides the panel after an outside click`,
                        })
                      : (0, $.jsx)(E, {
                          id: `settings.pets.visibility.alwaysVisible`,
                          defaultMessage: `Always visible`,
                          description: `Mini visibility option that keeps the panel on the desktop`,
                        }),
                }),
                children: (0, $.jsxs)(he.RadioGroup, {
                  value: i,
                  onValueChange: (e) => {
                    let n = q.petVisibility.schema.parse(e);
                    o(t, q.petVisibility, n);
                  },
                  children: [
                    (0, $.jsx)(he.RadioItem, {
                      value: `always-visible`,
                      children: (0, $.jsxs)(`div`, {
                        children: [
                          (0, $.jsx)(E, {
                            id: `settings.pets.visibility.alwaysVisible`,
                            defaultMessage: `Always visible`,
                            description: `Mini visibility option that keeps the panel on the desktop`,
                          }),
                          (0, $.jsx)(`div`, {
                            className: `text-sm text-secondary`,
                            children: (0, $.jsx)(E, {
                              id: `settings.pets.visibility.alwaysVisible.description`,
                              defaultMessage: `Keep your Mini on your desktop`,
                              description: `Description of the always visible Mini option`,
                            }),
                          }),
                        ],
                      }),
                    }),
                    (0, $.jsx)(he.RadioItem, {
                      value: `on-demand`,
                      children: (0, $.jsxs)(`div`, {
                        children: [
                          (0, $.jsx)(E, {
                            id: `settings.pets.visibility.onDemand`,
                            defaultMessage: `On demand`,
                            description: `Mini visibility option that hides the panel after an outside click`,
                          }),
                          (0, $.jsx)(`div`, {
                            className: `text-sm text-secondary`,
                            children:
                              a == null
                                ? (0, $.jsx)(E, {
                                    id: `settings.pets.visibility.onDemand.descriptionWithoutShortcut`,
                                    defaultMessage: `Show from the menu. Hide when you click away.`,
                                    description: `Description of on demand Mini visibility when the user has no assigned shortcut`,
                                  })
                                : (0, $.jsx)(E, {
                                    id: `settings.pets.visibility.onDemand.descriptionWithShortcut`,
                                    defaultMessage: `Show with {shortcut}. Hide when you click away.`,
                                    description: `Description of on demand Mini visibility using the user's configured shortcut`,
                                    values: { shortcut: a },
                                  }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
            }),
          }),
        })),
      (e[4] = r),
      (e[5] = n),
      (e[6] = t),
      (e[7] = a),
      (e[8] = i),
      (e[9] = u))
    : (u = e[9]);
  let d;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, $.jsx)(On, { collectionSection: Gn })), (e[10] = d))
    : (d = e[10]);
  let p;
  return (
    e[11] !== c || e[12] !== u
      ? ((p = (0, $.jsxs)(St, {
          action: s,
          subtitle: c,
          title: l,
          children: [u, d],
        })),
        (e[11] = c),
        (e[12] = u),
        (e[13] = p))
      : (p = e[13]),
    p
  );
}
function $n() {
  let e = (0, er.c)(8),
    t = Ae(f),
    n = Je(V),
    r;
  e[0] !== n || e[1] !== t
    ? ((r = () => {
        (t.get(Fe).logProductEvent(
          Re,
          Et({
            action: n
              ? Se.CODEX_AVATAR_OVERLAY_ACTION_CLOSE_REQUESTED
              : Se.CODEX_AVATAR_OVERLAY_ACTION_OPEN_REQUESTED,
            selectedAvatar: { id: Ke(t.get, q.selectedAvatarId) ?? at[0].id },
            source: Ce.CODEX_AVATAR_OVERLAY_SOURCE_SETTINGS,
          }),
        ),
          Pe.dispatchMessage(`avatar-overlay-open`, {}));
      }),
      (e[0] = n),
      (e[1] = t),
      (e[2] = r))
    : (r = e[2]);
  let i;
  e[3] === n
    ? (i = e[4])
    : ((i = n
        ? (0, $.jsx)(E, {
            id: `settings.mini.hide`,
            defaultMessage: `Hide mini`,
            description: `Button that hides Mini, the floating compact panel`,
          })
        : (0, $.jsx)(E, {
            id: `settings.mini.show`,
            defaultMessage: `Show mini`,
            description: `Button that shows Mini, the floating compact panel`,
          })),
      (e[3] = n),
      (e[4] = i));
  let a;
  return (
    e[5] !== r || e[6] !== i
      ? ((a = (0, $.jsx)(w, {
          color: `secondary`,
          onClick: r,
          size: `toolbar`,
          children: i,
        })),
        (e[5] = r),
        (e[6] = i),
        (e[7] = a))
      : (a = e[7]),
    a
  );
}
var er, $;
function tr() {
  return (tr = e(() => {
    ((er = Be()),
      T(),
      xe(),
      We(),
      k(),
      xt(),
      te(),
      ct(),
      Fn(),
      Zn(),
      lt(),
      A(),
      ze(),
      He(),
      ue(),
      b(),
      i(),
      Pt(),
      d(),
      ot(),
      l(),
      _(),
      ($ = ye()));
  }))();
}
function nr() {
  return ne(`1532120159`) ? (0, rr.jsx)(Qn, {}) : (0, rr.jsx)(In, {});
}
var rr;
function ir() {
  return (ir = e(() => {
    (_(), zn(), tr(), (rr = ye()));
  }))();
}
ir();
export { nr as PetsSettingsRoute };
//# sourceMappingURL=pets-settings-route-8bd6cfca1ee1.js.map
