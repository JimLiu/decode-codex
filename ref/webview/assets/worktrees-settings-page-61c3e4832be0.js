const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./local-environments-settings-content-6bdf61f15c0e.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./local-environments-settings-content-6297e7f6dc28.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./local-environment-workflow-messages-9c5a8278d544.js",
      "./local-environment-editor-916e99452bd3.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./play-outline-80efb436f013.js",
      "./useForm-d80c6fb11719.js",
      "./with-selector-f51d80b6561f.js",
      "./toolbar-breadcrumb-fa1d5e0274d8.js",
      "./settings-row-disclosure-e498c3db5b64.js",
      "./settings-tabs-4f2f329f86b3.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  $un as r,
  A1t as i,
  CEt as a,
  EEt as o,
  EJt as s,
  EOt as c,
  Ey as l,
  FE as u,
  Fct as d,
  Fy as f,
  GJt as p,
  GS as m,
  Gjt as h,
  HMt as g,
  IE as _,
  Imt as v,
  KJt as y,
  KNt as b,
  KS as x,
  KTt as S,
  Krt as C,
  L7t as w,
  LE as T,
  Lmt as E,
  ME as D,
  Nin as O,
  Ny as k,
  O5t as A,
  Oin as j,
  PE as M,
  Pct as N,
  QG as P,
  QJt as F,
  Qun as I,
  RE as L,
  RK as ee,
  Rin as te,
  SOt as ne,
  TE as re,
  Ty as R,
  UJt as ie,
  UPt as z,
  US as ae,
  UTt as oe,
  W$t as se,
  WJt as ce,
  WMt as B,
  WS as V,
  Wjt as H,
  X_t as le,
  Y5t as ue,
  YPt as U,
  YS as W,
  YYt as G,
  ZJt as de,
  ZS as K,
  Z_t as q,
  _7t as fe,
  aEt as J,
  bJt as pe,
  cdn as me,
  cfn as Y,
  dYt as he,
  eA as ge,
  eC as _e,
  eK as ve,
  eln as ye,
  f7t as be,
  fN as xe,
  g4t as Se,
  gC as Ce,
  gP as we,
  h4t as Te,
  hP as Ee,
  j1t as De,
  jEt as Oe,
  jJt as ke,
  l$t as Ae,
  lQt as je,
  ldn as Me,
  m7t as Ne,
  mC as Pe,
  n7t as Fe,
  p4t as Ie,
  pFt as Le,
  pN as Re,
  qNt as ze,
  qYt as Be,
  qrt as Ve,
  sfn as He,
  tC as Ue,
  u4t as We,
  uYt as Ge,
  vYt as Ke,
  wE as qe,
  y7t as Je,
  zK as Ye,
} from "./app-shared-122c56612a72.js";
import {
  $d as Xe,
  Aht as Ze,
  BSn as Qe,
  D3 as $e,
  GD as et,
  GU as tt,
  Hpt as nt,
  KU as rt,
  Oht as it,
  QSn as at,
  T3 as ot,
  Vpt as st,
  WD as ct,
  XS as X,
  Yln as lt,
  ZS as ut,
  aO as dt,
  aUt as ft,
  bvt as pt,
  ef as mt,
  iO as ht,
  kht as gt,
  kyt as _t,
  nUt as vt,
  qln as yt,
  rO as bt,
  sO as xt,
  vvt as St,
  xvt as Ct,
  yvt as wt,
} from "./app-initial-69cd8dbddec5.js";
import { n as Tt, t as Et } from "./use-codex-worktrees-c8780d364ca5.js";
import { n as Dt, t as Ot } from "./settings-tabs-4f2f329f86b3.js";
function kt(e) {
  let t = (0, At.c)(40),
    { hostId: n } = e,
    r = Ne(p),
    i = te(),
    { data: a } = ve(n),
    o = a?.codexHome,
    s = B(`4059753351`) ? a?.workspacesRoot : o,
    c = fe(Ze, n)?.worktreesRoot,
    [l, u] = (0, Mt.useState)(null),
    d;
  t[0] !== n || t[1] !== r
    ? ((d = (e) => gt(r, n, De.worktreeRoot, e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = d))
    : (d = t[2]);
  let f, m;
  t[3] !== i || t[4] !== r
    ? ((f = () => {
        (u(null),
          r.get(U).success(
            i.formatMessage({
              id: `settings.git.worktreeRoot.save.success`,
              defaultMessage: `Saved worktree root`,
              description: `Toast shown when git worktree root is saved`,
            }),
          ));
      }),
      (m = () => {
        r.get(U).danger(
          i.formatMessage({
            id: `settings.git.worktreeRoot.save.error`,
            defaultMessage: `Failed to save worktree root`,
            description: `Toast shown when git worktree root save fails`,
          }),
          {
            errorAnalytics: { toastId: `settings.git.worktreeRoot.save.error` },
          },
        );
      }),
      (t[3] = i),
      (t[4] = r),
      (t[5] = f),
      (t[6] = m))
    : ((f = t[5]), (m = t[6]));
  let h;
  t[7] !== d || t[8] !== f || t[9] !== m
    ? ((h = { mutationFn: d, onSuccess: f, onError: m }),
      (t[7] = d),
      (t[8] = f),
      (t[9] = m),
      (t[10] = h))
    : (h = t[10]);
  let g = F(h),
    _ = c ?? ``,
    v = l ?? _,
    y = l != null && l !== _,
    b = g.isPending,
    x;
  t[11] === o
    ? (x = t[12])
    : ((x = o == null ? null : jt.default.posix),
      o != null && (Te(o) || Se(o)) && (x = jt.default.win32),
      (t[11] = o),
      (t[12] = x));
  let S;
  t[13] !== x || t[14] !== b || t[15] !== y || t[16] !== g || t[17] !== v
    ? ((S = () => {
        if (!y || b) return;
        let e = v.trim();
        (e === `` || (Ie(e) && x?.isAbsolute(e))) && g.mutate(e);
      }),
      (t[13] = x),
      (t[14] = b),
      (t[15] = y),
      (t[16] = g),
      (t[17] = v),
      (t[18] = S))
    : (S = t[18]);
  let C = S,
    w = y && !b,
    T;
  t[19] === C
    ? (T = t[20])
    : ((T = (e) => {
        (e.preventDefault(), C());
      }),
      (t[19] = C),
      (t[20] = T));
  let E;
  (t[21] !== w || t[22] !== T
    ? ((E = { accelerator: `CmdOrCtrl+S`, enabled: w, onKeyDown: T }),
      (t[21] = w),
      (t[22] = T),
      (t[23] = E))
    : (E = t[23]),
    ft(E));
  let D, A;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Nt.jsx)(O, {
        id: `settings.git.worktreeRoot.label`,
        defaultMessage: `Worktree root`,
        description: `Label for git worktree root setting`,
      })),
      (D = (0, Nt.jsx)(O, {
        id: `settings.git.worktreeRoot.description`,
        defaultMessage: `Directory where ChatGPT creates managed worktrees. Leave blank to use the default location`,
        description: `Description for git worktree root setting`,
      })),
      (t[24] = D),
      (t[25] = A))
    : ((D = t[24]), (A = t[25]));
  let j;
  t[26] !== b || t[27] !== _
    ? ((j = (e) => {
        if (b) return;
        let t = e.target.value;
        u(t === _ ? null : t);
      }),
      (t[26] = b),
      (t[27] = _),
      (t[28] = j))
    : (j = t[28]);
  let M;
  t[29] === s
    ? (M = t[30])
    : ((M = s == null ? void 0 : je(s)), (t[29] = s), (t[30] = M));
  let N;
  t[31] === i
    ? (N = t[32])
    : ((N = i.formatMessage({
        id: `settings.git.worktreeRoot.ariaLabel`,
        defaultMessage: `Worktree root`,
        description: `Aria label for git worktree root input`,
      })),
      (t[31] = i),
      (t[32] = N));
  let P;
  return (
    t[33] !== C ||
    t[34] !== b ||
    t[35] !== j ||
    t[36] !== M ||
    t[37] !== N ||
    t[38] !== v
      ? ((P = (0, Nt.jsx)(k, {
          label: A,
          description: D,
          control: (0, Nt.jsx)(`div`, {
            className: `w-72 max-w-full`,
            children: (0, Nt.jsx)(yt, {
              value: v,
              onChange: j,
              onBlur: C,
              placeholder: M,
              "aria-label": N,
              disabled: b,
            }),
          }),
        })),
        (t[33] = C),
        (t[34] = b),
        (t[35] = j),
        (t[36] = M),
        (t[37] = N),
        (t[38] = v),
        (t[39] = P))
      : (P = t[39]),
    P
  );
}
var At, jt, Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    ((At = He()),
      de(),
      be(),
      (jt = t(Ae(), 1)),
      Ke(),
      (Mt = Y()),
      j(),
      lt(),
      z(),
      P(),
      vt(),
      y(),
      f(),
      g(),
      it(),
      (Nt = ye()));
  }))();
}
function Ft(e) {
  let t = (0, Lt.c)(90),
    { hostId: n } = e,
    r = Ne(p),
    a = te(),
    [s, c] = (0, Rt.useState)(!1),
    [l, u] = (0, Rt.useState)(null),
    d = Oe(i.upstreamRefreshMode),
    f = fe(Ze, n),
    m = f?.autoCleanupEnabled ?? i.autoCleanupEnabled.default,
    h = f?.keepCount ?? i.keepCount.default,
    g;
  t[0] === r
    ? (g = t[1])
    : ((g = (e) => o(r, i.upstreamRefreshMode, e)), (t[0] = r), (t[1] = g));
  let _, v;
  t[2] !== a || t[3] !== r
    ? ((_ = (e, t) => {
        switch (t) {
          case `best-effort`:
            r.get(U).success(
              a.formatMessage({
                id: `settings.worktrees.upstreamRefresh.save.enabled`,
                defaultMessage: `Upstream refresh enabled`,
                description: `Toast shown when upstream refresh before worktree creation is enabled`,
              }),
            );
            return;
          case `never`:
            r.get(U).success(
              a.formatMessage({
                id: `settings.worktrees.upstreamRefresh.save.disabled`,
                defaultMessage: `Upstream refresh disabled`,
                description: `Toast shown when upstream refresh before worktree creation is disabled`,
              }),
            );
            return;
        }
      }),
      (v = () => {
        r.get(U).danger(
          a.formatMessage({
            id: `settings.worktrees.upstreamRefresh.save.error`,
            defaultMessage: `Failed to save upstream refresh setting`,
            description: `Toast shown when saving the upstream refresh setting fails`,
          }),
          {
            errorAnalytics: {
              toastId: `settings.worktrees.upstreamRefresh.save.error`,
            },
          },
        );
      }),
      (t[2] = a),
      (t[3] = r),
      (t[4] = _),
      (t[5] = v))
    : ((_ = t[4]), (v = t[5]));
  let y;
  t[6] !== g || t[7] !== _ || t[8] !== v
    ? ((y = { mutationFn: g, onSuccess: _, onError: v }),
      (t[6] = g),
      (t[7] = _),
      (t[8] = v),
      (t[9] = y))
    : (y = t[9]);
  let b = F(y),
    x;
  t[10] !== n || t[11] !== r
    ? ((x = (e) => gt(r, n, i.autoCleanupEnabled, e)),
      (t[10] = n),
      (t[11] = r),
      (t[12] = x))
    : (x = t[12]);
  let S, C;
  t[13] !== a || t[14] !== r
    ? ((S = (e, t) => {
        if (t) {
          r.get(U).success(
            a.formatMessage({
              id: `settings.worktrees.autoCleanup.save.enabled`,
              defaultMessage: `Automatic deletion enabled`,
              description: `Toast shown when automatic worktree deletion is enabled`,
            }),
          );
          return;
        }
        r.get(U).success(
          a.formatMessage({
            id: `settings.worktrees.autoCleanup.save.disabled`,
            defaultMessage: `Automatic deletion disabled`,
            description: `Toast shown when automatic worktree deletion is disabled`,
          }),
        );
      }),
      (C = () => {
        r.get(U).danger(
          a.formatMessage({
            id: `settings.worktrees.autoCleanup.save.error`,
            defaultMessage: `Failed to save automatic deletion setting`,
            description: `Toast shown when saving the automatic worktree deletion setting fails`,
          }),
          {
            errorAnalytics: {
              toastId: `settings.worktrees.autoCleanup.save.error`,
            },
          },
        );
      }),
      (t[13] = a),
      (t[14] = r),
      (t[15] = S),
      (t[16] = C))
    : ((S = t[15]), (C = t[16]));
  let w;
  t[17] !== x || t[18] !== S || t[19] !== C
    ? ((w = { mutationFn: x, onSuccess: S, onError: C }),
      (t[17] = x),
      (t[18] = S),
      (t[19] = C),
      (t[20] = w))
    : (w = t[20]);
  let T = F(w),
    E;
  t[21] !== n || t[22] !== r
    ? ((E = (e) => gt(r, n, i.keepCount, e)),
      (t[21] = n),
      (t[22] = r),
      (t[23] = E))
    : (E = t[23]);
  let D, A;
  t[24] !== a || t[25] !== r
    ? ((D = () => {
        (u(null),
          r.get(U).success(
            a.formatMessage({
              id: `settings.worktrees.keepCount.save.success`,
              defaultMessage: `Saved auto-delete limit`,
              description: `Toast shown when the worktree auto-delete limit is saved`,
            }),
          ));
      }),
      (A = () => {
        r.get(U).danger(
          a.formatMessage({
            id: `settings.worktrees.keepCount.save.error`,
            defaultMessage: `Failed to save auto-delete limit`,
            description: `Toast shown when saving the worktree auto-delete limit fails`,
          }),
          {
            errorAnalytics: {
              toastId: `settings.worktrees.keepCount.save.error`,
            },
          },
        );
      }),
      (t[24] = a),
      (t[25] = r),
      (t[26] = D),
      (t[27] = A))
    : ((D = t[26]), (A = t[27]));
  let j;
  t[28] !== D || t[29] !== A || t[30] !== E
    ? ((j = { mutationFn: E, onSuccess: D, onError: A }),
      (t[28] = D),
      (t[29] = A),
      (t[30] = E),
      (t[31] = j))
    : (j = t[31]);
  let M = F(j),
    N = String(h),
    P = l ?? N,
    I = T.isPending,
    L = M.isPending || I || !m,
    ee;
  t[32] !== I || t[33] !== T
    ? ((ee = (e) => {
        if (!I) {
          if (e) {
            T.mutate(!0);
            return;
          }
          c(!0);
        }
      }),
      (t[32] = I),
      (t[33] = T),
      (t[34] = ee))
    : (ee = t[34]);
  let ne = ee,
    re;
  t[35] === T
    ? (re = t[36])
    : ((re = () => {
        (u(null), c(!1), T.mutate(!1));
      }),
      (t[35] = T),
      (t[36] = re));
  let R = re,
    ie;
  t[37] !== L || t[38] !== h || t[39] !== l || t[40] !== M
    ? ((ie = () => {
        if (L || l == null) return;
        let e = l.trim(),
          t = Number.parseInt(e, 10);
        if (e.length === 0 || Number.isNaN(t)) {
          u(null);
          return;
        }
        let n = Math.max(1, Math.trunc(t));
        if (n === h) {
          u(null);
          return;
        }
        M.mutate(n);
      }),
      (t[37] = L),
      (t[38] = h),
      (t[39] = l),
      (t[40] = M),
      (t[41] = ie))
    : (ie = t[41]);
  let z = ie,
    ae,
    oe;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, Z.jsx)(O, {
        id: `settings.worktrees.upstreamRefresh.label`,
        defaultMessage: `Always fetch upstream before creating worktrees`,
        description: `Label for the worktree upstream refresh toggle`,
      })),
      (oe = (0, Z.jsx)(O, {
        id: `settings.worktrees.upstreamRefresh.description`,
        defaultMessage: `Codex normally picks up branch updates during regular Git activity. This also fetches before each new worktree.`,
        description: `Description for the worktree upstream refresh toggle`,
      })),
      (t[42] = ae),
      (t[43] = oe))
    : ((ae = t[42]), (oe = t[43]));
  let se = d === `best-effort`,
    ce = b.isPending,
    B;
  t[44] === b
    ? (B = t[45])
    : ((B = (e) => {
        b.mutate(e ? `best-effort` : `never`);
      }),
      (t[44] = b),
      (t[45] = B));
  let V;
  t[46] === a
    ? (V = t[47])
    : ((V = a.formatMessage({
        id: `settings.worktrees.upstreamRefresh.ariaLabel`,
        defaultMessage: `Always fetch upstream before creating worktrees`,
        description: `Aria label for the worktree upstream refresh toggle`,
      })),
      (t[46] = a),
      (t[47] = V));
  let H;
  t[48] !== b.isPending || t[49] !== se || t[50] !== B || t[51] !== V
    ? ((H = (0, Z.jsx)(k, {
        label: ae,
        description: oe,
        control: (0, Z.jsx)(Pe, {
          checked: se,
          disabled: ce,
          onChange: B,
          ariaLabel: V,
        }),
      })),
      (t[48] = b.isPending),
      (t[49] = se),
      (t[50] = B),
      (t[51] = V),
      (t[52] = H))
    : (H = t[52]);
  let le, ue;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = (0, Z.jsx)(O, {
        id: `settings.worktrees.autoCleanup.label`,
        defaultMessage: `Automatically delete old worktrees`,
        description: `Label for the automatic worktree deletion toggle`,
      })),
      (ue = (0, Z.jsx)(O, {
        id: `settings.worktrees.autoCleanup.description`,
        defaultMessage: `Recommended for most users. Turn this off only if you want to manage old worktrees and disk usage yourself.`,
        description: `Description for the automatic worktree deletion toggle`,
      })),
      (t[53] = le),
      (t[54] = ue))
    : ((le = t[53]), (ue = t[54]));
  let W;
  t[55] === a
    ? (W = t[56])
    : ((W = a.formatMessage({
        id: `settings.worktrees.autoCleanup.ariaLabel`,
        defaultMessage: `Automatically delete old worktrees`,
        description: `Aria label for the automatic worktree deletion toggle`,
      })),
      (t[55] = a),
      (t[56] = W));
  let G;
  t[57] !== m || t[58] !== ne || t[59] !== I || t[60] !== W
    ? ((G = (0, Z.jsx)(k, {
        label: le,
        description: ue,
        control: (0, Z.jsx)(Pe, {
          checked: m,
          disabled: I,
          onChange: ne,
          ariaLabel: W,
        }),
      })),
      (t[57] = m),
      (t[58] = ne),
      (t[59] = I),
      (t[60] = W),
      (t[61] = G))
    : (G = t[61]);
  let de;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, Z.jsx)(O, {
        id: `settings.worktrees.keepCount.label`,
        defaultMessage: `Auto-delete limit`,
        description: `Label for the worktree auto-delete limit setting`,
      })),
      (t[62] = de))
    : (de = t[62]);
  let K;
  t[63] === m
    ? (K = t[64])
    : ((K = m
        ? (0, Z.jsx)(O, {
            id: `settings.worktrees.keepCount.description`,
            defaultMessage: `Number of managed worktrees to keep before older ones are pruned automatically. ChatGPT snapshots worktrees before deleting, so pruned worktrees should always be restorable.`,
            description: `Description for the worktree keep count setting`,
          })
        : (0, Z.jsx)(O, {
            id: `settings.worktrees.keepCount.description.disabled`,
            defaultMessage: `Automatic deletion is disabled. ChatGPT will not prune old worktrees automatically. Re-enable it to use this saved limit again.`,
            description: `Description for the worktree keep count setting when automatic deletion is disabled`,
          })),
      (t[63] = m),
      (t[64] = K));
  let q;
  t[65] !== L || t[66] !== N
    ? ((q = (e) => {
        if (L) return;
        let t = e.target.value;
        u(t === N ? null : t);
      }),
      (t[65] = L),
      (t[66] = N),
      (t[67] = q))
    : (q = t[67]);
  let J;
  t[68] === z
    ? (J = t[69])
    : ((J = (e) => {
        e.key === `Enter` && (e.preventDefault(), z());
      }),
      (t[68] = z),
      (t[69] = J));
  let pe;
  t[70] === a
    ? (pe = t[71])
    : ((pe = a.formatMessage({
        id: `settings.worktrees.keepCount.ariaLabel`,
        defaultMessage: `Auto-delete limit`,
        description: `Aria label for the worktree auto-delete limit input`,
      })),
      (t[70] = a),
      (t[71] = pe));
  let me;
  t[72] !== z ||
  t[73] !== L ||
  t[74] !== P ||
  t[75] !== q ||
  t[76] !== J ||
  t[77] !== pe
    ? ((me = (0, Z.jsx)(`div`, {
        className: `ms-6 w-24`,
        children: (0, Z.jsx)(yt, {
          variant: `compact`,
          value: P,
          onChange: q,
          onBlur: z,
          onKeyDown: J,
          type: `number`,
          inputMode: `numeric`,
          min: 1,
          step: 1,
          "aria-label": pe,
          disabled: L,
        }),
      })),
      (t[72] = z),
      (t[73] = L),
      (t[74] = P),
      (t[75] = q),
      (t[76] = J),
      (t[77] = pe),
      (t[78] = me))
    : (me = t[78]);
  let Y;
  t[79] !== K || t[80] !== me
    ? ((Y = (0, Z.jsx)(k, { label: de, description: K, control: me })),
      (t[79] = K),
      (t[80] = me),
      (t[81] = Y))
    : (Y = t[81]);
  let he;
  t[82] !== R || t[83] !== s
    ? ((he = (0, Z.jsx)(It, { open: s, onOpenChange: c, onConfirm: R })),
      (t[82] = R),
      (t[83] = s),
      (t[84] = he))
    : (he = t[84]);
  let ge;
  return (
    t[85] !== H || t[86] !== G || t[87] !== Y || t[88] !== he
      ? ((ge = (0, Z.jsxs)(Z.Fragment, { children: [H, G, Y, he] })),
        (t[85] = H),
        (t[86] = G),
        (t[87] = Y),
        (t[88] = he),
        (t[89] = ge))
      : (ge = t[89]),
    ge
  );
}
function It(e) {
  let t = (0, Lt.c)(19),
    { open: n, onOpenChange: r, onConfirm: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Z.jsx)(x, {
        children: (0, Z.jsx)(m, {
          title: (0, Z.jsx)(_e, {
            children: (0, Z.jsx)(O, {
              id: `settings.worktrees.autoCleanup.confirm.title`,
              defaultMessage: `Disable automatic worktree deletion?`,
              description: `Title for the automatic worktree deletion disable confirmation dialog`,
            }),
          }),
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Z.jsx)(x, {
        className: `text-codex-description`,
        children: (0, Z.jsx)(`p`, {
          children: (0, Z.jsx)(O, {
            id: `settings.worktrees.autoCleanup.confirm.body`,
            defaultMessage: `We highly recommend keeping automatic deletion on so old worktrees do not build up and use unnecessary disk space. If you prefer to manage old worktrees yourself, you can turn this off and ChatGPT will stop deleting them automatically.`,
            description: `Body copy in the automatic worktree deletion disable confirmation dialog`,
          }),
        }),
      })),
      (t[1] = o))
    : (o = t[1]);
  let s;
  t[2] === r
    ? (s = t[3])
    : ((s = () => {
        r(!1);
      }),
      (t[2] = r),
      (t[3] = s));
  let c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Z.jsx)(O, {
        id: `settings.worktrees.autoCleanup.confirm.cancel`,
        defaultMessage: `Keep automatic deletion`,
        description: `Cancel button label for the automatic worktree deletion disable confirmation dialog`,
      })),
      (t[4] = c))
    : (c = t[4]);
  let l;
  t[5] === s
    ? (l = t[6])
    : ((l = (0, Z.jsx)(D, { color: `ghost`, onClick: s, children: c })),
      (t[5] = s),
      (t[6] = l));
  let u;
  t[7] === i
    ? (u = t[8])
    : ((u = () => {
        i();
      }),
      (t[7] = i),
      (t[8] = u));
  let d;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Z.jsx)(O, {
        id: `settings.worktrees.autoCleanup.confirm.confirm`,
        defaultMessage: `Disable automatic deletion`,
        description: `Confirm button label for the automatic worktree deletion disable confirmation dialog`,
      })),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] === u
    ? (f = t[11])
    : ((f = (0, Z.jsx)(D, { color: `danger`, onClick: u, children: d })),
      (t[10] = u),
      (t[11] = f));
  let p;
  t[12] !== l || t[13] !== f
    ? ((p = (0, Z.jsxs)(ae, {
        children: [
          a,
          o,
          (0, Z.jsx)(x, { children: (0, Z.jsxs)(V, { children: [l, f] }) }),
        ],
      })),
      (t[12] = l),
      (t[13] = f),
      (t[14] = p))
    : (p = t[14]);
  let h;
  return (
    t[15] !== r || t[16] !== n || t[17] !== p
      ? ((h = (0, Z.jsx)(K, {
          open: n,
          showDialogClose: !1,
          onOpenChange: r,
          children: p,
        })),
        (t[15] = r),
        (t[16] = n),
        (t[17] = p),
        (t[18] = h))
      : (h = t[18]),
    h
  );
}
var Lt, Rt, Z;
function zt() {
  return (zt = e(() => {
    ((Lt = He()),
      de(),
      be(),
      Ke(),
      (Rt = Y()),
      j(),
      M(),
      Ue(),
      W(),
      lt(),
      z(),
      Ce(),
      y(),
      a(),
      f(),
      it(),
      (Z = ye()));
  }))();
}
function Bt(e) {
  let t = (0, Vt.c)(2),
    { hostId: n } = e;
  if (fe(Ze, n) == null) return null;
  let r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Ht.jsx)(Ht.Fragment, {
          children: (0, Ht.jsxs)(R, {
            children: [
              (0, Ht.jsx)(kt, { hostId: n }),
              (0, Ht.jsx)(Ft, { hostId: n }),
            ],
          }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var Vt, Ht;
function Ut() {
  return (Ut = e(() => {
    ((Vt = He()), be(), Pt(), zt(), l(), it(), (Ht = ye()));
  }))();
}
function Wt(e) {
  return e.ephemeral !== !0 && e.threadSource !== `ambient_suggestions`;
}
function Gt() {
  return (Gt = e(() => {
    Ke();
  }))();
}
function Kt(e, t) {
  return [`settings-worktree-conversations`, e, t];
}
function qt(e, t) {
  let n = (0, Zt.c)(10),
    r = Ne(p),
    i;
  n[0] !== e || n[1] !== t
    ? ((i = Kt(e, t)), (n[0] = e), (n[1] = t), (n[2] = i))
    : (i = n[2]);
  let a;
  n[3] !== e || n[4] !== t || n[5] !== r
    ? ((a = () => Jt(r, e, t)), (n[3] = e), (n[4] = t), (n[5] = r), (n[6] = a))
    : (a = n[6]);
  let o;
  return (
    n[7] !== i || n[8] !== a
      ? ((o = {
          queryKey: i,
          queryFn: a,
          refetchInterval: H.ONE_MINUTE,
          retry: !1,
          staleTime: H.ONE_MINUTE,
        }),
        (n[7] = i),
        (n[8] = a),
        (n[9] = o))
      : (o = n[9]),
    he(o)
  );
}
async function Jt(e, t, n) {
  let r = n ? [Be, G] : [Be],
    [i, a] = await Promise.all([
      Promise.all(r.map((n) => Xt(e, t, n))),
      Yt(e, t),
    ]),
    o = new Set(a.map((e) => e.id)),
    s = new Map(
      i
        .flat()
        .filter(Wt)
        .map((e) => [e.id, e]),
    );
  for (let e of a) s.set(e.id, e);
  return Array.from(s.values())
    .sort((e, t) => (t.recencyAt ?? t.updatedAt) - (e.recencyAt ?? e.updatedAt))
    .map((e) => {
      let t = Re(e.name?.trim() || e.preview);
      return {
        id: A(e.id),
        cwd: e.cwd,
        isSubagent: le(e),
        isPinned: o.has(e.id),
        title: t || null,
      };
    });
}
async function Yt(e, t) {
  if (n?.pinnedThreads == null)
    throw Error(`Pinned thread service is unavailable`);
  let { threadIds: r } = await ke(
    n.pinnedThreads.list({ hostId: t, useAppServerPins: e.get(Ee) }),
  );
  return Promise.all(
    r.map(async (n) => {
      let { thread: r } = await ie(e, t).sendRequest(`thread/read`, {
        threadId: n,
        includeTurns: !1,
      });
      return r;
    }),
  );
}
async function Xt(e, t, n) {
  let r = [],
    i = new Set(),
    a = null;
  do {
    let o = await ie(e, t).sendRequest(
      `thread/list`,
      {
        archived: !1,
        cursor: a,
        limit: 100,
        modelProviders: null,
        sortKey: `updated_at`,
        sourceKinds: n,
        useStateDbOnly: !0,
      },
      { priority: `background`, source: `thread_list` },
    );
    r.push(...o.data);
    let s = o.nextCursor;
    if (s != null && i.has(s))
      throw Error(`App Server repeated a worktree conversation cursor`);
    (s != null && i.add(s), (a = s));
  } while (a != null);
  return r;
}
var Zt;
function Qt() {
  return (Qt = e(() => {
    ((Zt = He()),
      Ge(),
      Le(),
      be(),
      Ke(),
      ce(),
      q(),
      Gt(),
      xe(),
      we(),
      ge(),
      y(),
      h());
  }))();
}
async function $t(e, t, n) {
  if (!e.get(tn, t)) {
    e.set(tn, t, !0);
    try {
      if (
        (await Yt(e, t.hostId)).some((e) => pe([t.worktree], e.cwd) != null)
      ) {
        e.get(U).warning(
          (0, en.jsx)(O, {
            id: `settings.worktrees.delete.pinned`,
            defaultMessage: `Unpin the chats in this worktree before deleting it`,
            description: `Explains why deleting a worktree with a pinned chat was blocked`,
          }),
        );
        return;
      }
      (await Promise.all(
        n.map((n) =>
          ie(e, t.hostId).archiveConversation(n.id, {
            useAppServerPins: e.get(Ee),
            cleanupWorktree: !1,
            source: `worktree_delete`,
          }),
        ),
      ),
        await ne(`worktree-delete`, {
          params: { ...t, reason: `settings-delete-targeted` },
        }),
        await e.queryClient.invalidateQueries({ queryKey: St(t.hostId) }),
        e.get(U).success(
          (0, en.jsx)(O, {
            id: `settings.worktrees.delete.success`,
            defaultMessage: `Worktree deleted`,
            description: `Confirmation shown after deleting a worktree from settings, even when the user has navigated away`,
          }),
        ));
    } catch (t) {
      (Me.error(`Failed to delete worktree`, {
        safe: {},
        sensitive: { error: se(t) },
      }),
        e.get(U).danger(
          (0, en.jsx)(O, {
            id: `settings.worktrees.delete.error`,
            defaultMessage: `Failed to delete worktree`,
            description: `Error message when deleting a worktree from settings`,
          }),
          { errorAnalytics: { toastId: `settings.worktrees.delete.error` } },
        ));
    } finally {
      e.set(tn, t, !1);
    }
  }
}
var en, tn;
function nn() {
  return (nn = e(() => {
    (be(),
      Ke(),
      j(),
      ce(),
      z(),
      we(),
      y(),
      me(),
      s(),
      c(),
      wt(),
      Qt(),
      (en = ye()),
      (tn = w(p, (e) => !1)));
  }))();
}
function rn() {
  let e = (0, hn.c)(5),
    t = Fe(),
    { selectedHostId: n } = $e(),
    r = B(`375130565`);
  if (r && new URLSearchParams(t.search).get(`tab`) === `environments`) {
    let r = `${n}:${t.key}`,
      i;
    return (
      e[0] !== n || e[1] !== r
        ? ((i = (0, $.jsx)(_n, { settingsHostId: n }, r)),
          (e[0] = n),
          (e[1] = r),
          (e[2] = i))
        : (i = e[2]),
      i
    );
  }
  let i;
  return (
    e[3] === r
      ? (i = e[4])
      : ((i = (0, $.jsx)(an, { showEnvironmentTabs: r })),
        (e[3] = r),
        (e[4] = i)),
    i
  );
}
function an(e) {
  let t = (0, hn.c)(67),
    { showEnvironmentTabs: n } = e,
    r = te(),
    { selectedHostId: i } = $e(),
    a = ze(i),
    o = _t(),
    {
      data: s,
      isLoading: c,
      isFetching: l,
      error: u,
      refetch: d,
    } = Tt(a, `worktrees_settings_page`),
    f;
  t[0] === i ? (f = t[1]) : ((f = { hostId: i }), (t[0] = i), (t[1] = f));
  let { data: p, isLoading: m, error: h } = fe(S, f),
    { data: g, error: _, isFetching: v, isLoading: y, refetch: b } = qt(i, o),
    x,
    C;
  if (
    t[2] !== g ||
    t[3] !== _ ||
    t[4] !== r ||
    t[5] !== v ||
    t[6] !== y ||
    t[7] !== m ||
    t[8] !== l ||
    t[9] !== c ||
    t[10] !== b ||
    t[11] !== d ||
    t[12] !== i ||
    t[13] !== n ||
    t[14] !== p?.roots ||
    t[15] !== h ||
    t[16] !== s?.worktrees ||
    t[17] !== u
  ) {
    C = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = fn(s?.worktrees ?? [], p?.roots ?? []),
        a = pn(e, g ?? []),
        o = dn(e),
        f;
      t[20] === r
        ? (f = t[21])
        : ((f = r.formatMessage({
            id: `settings.worktrees.refresh`,
            defaultMessage: `Refresh`,
            description: `Button label to refresh the worktree list`,
          })),
          (t[20] = r),
          (t[21] = f));
      let S = f,
        w = l || v,
        E;
      t[22] !== b || t[23] !== d
        ? ((E = () => {
            Promise.all([d(), b()]);
          }),
          (t[22] = b),
          (t[23] = d),
          (t[24] = E))
        : (E = t[24]);
      let k;
      t[25] !== v || t[26] !== l
        ? ((k = l || v ? null : (0, $.jsx)(T, { "aria-hidden": !1, asset: N })),
          (t[25] = v),
          (t[26] = l),
          (t[27] = k))
        : (k = t[27]);
      let A;
      t[28] !== S || t[29] !== w || t[30] !== E || t[31] !== k
        ? ((A = (0, $.jsx)(D, {
            "aria-label": S,
            className: `shrink-0`,
            color: `ghost`,
            loading: w,
            onClick: E,
            size: `toolbar`,
            title: S,
            uniform: !0,
            children: k,
          })),
          (t[28] = S),
          (t[29] = w),
          (t[30] = E),
          (t[31] = k),
          (t[32] = A))
        : (A = t[32]);
      let j = A,
        M = u ?? h ?? _;
      if (c || m) {
        let e;
        t[33] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(ct, { slug: `worktrees` })), (t[33] = e))
          : (e = t[33]);
        let r;
        t[34] === n
          ? (r = t[35])
          : ((r = n ? (0, $.jsx)(Ot, { selectedTab: `general` }) : null),
            (t[34] = n),
            (t[35] = r));
        let a;
        t[36] === i
          ? (a = t[37])
          : ((a = (0, $.jsx)(Bt, { hostId: i }, i)), (t[36] = i), (t[37] = a));
        let o;
        t[38] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((o = (0, $.jsx)(bt, {
              children: (0, $.jsx)(O, {
                id: `settings.worktrees.loading.body`,
                defaultMessage: `Fetching worktree details…`,
                description: `Loading state body for worktrees settings`,
              }),
            })),
            (t[38] = o))
          : (o = t[38]);
        let s;
        (t[39] !== r || t[40] !== a
          ? ((s = (0, $.jsxs)(dt, {
              title: e,
              stickyControls: r,
              children: [a, o],
            })),
            (t[39] = r),
            (t[40] = a),
            (t[41] = s))
          : (s = t[41]),
          (C = s));
        break bb0;
      }
      if (M) {
        let e;
        t[42] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(ct, { slug: `worktrees` })), (t[42] = e))
          : (e = t[42]);
        let a;
        t[43] === n
          ? (a = t[44])
          : ((a = n ? (0, $.jsx)(Ot, { selectedTab: `general` }) : null),
            (t[43] = n),
            (t[44] = a));
        let o;
        t[45] === i
          ? (o = t[46])
          : ((o = (0, $.jsx)(Bt, { hostId: i }, i)), (t[45] = i), (t[46] = o));
        let s;
        t[47] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((s = (0, $.jsx)(O, {
              id: `settings.worktrees.error.title`,
              defaultMessage: `Unable to load worktrees`,
              description: `Error state title for worktrees settings`,
            })),
            (t[47] = s))
          : (s = t[47]);
        let c;
        t[48] === j
          ? (c = t[49])
          : ((c = (0, $.jsx)(X.Header, { title: s, actions: j })),
            (t[48] = j),
            (t[49] = c));
        let l;
        t[50] !== r || t[51] !== M.message
          ? ((l =
              M.message ||
              r.formatMessage({
                id: `settings.worktrees.error.body`,
                defaultMessage: `Something went wrong while loading worktrees.`,
                description: `Error body for worktrees settings`,
              })),
            (t[50] = r),
            (t[51] = M.message),
            (t[52] = l))
          : (l = t[52]);
        let u;
        t[53] === l
          ? (u = t[54])
          : ((u = (0, $.jsx)(X.Content, {
              children: (0, $.jsx)(R, {
                children: (0, $.jsx)(Xe, {
                  layout: `settings-row`,
                  children: l,
                }),
              }),
            })),
            (t[53] = l),
            (t[54] = u));
        let d;
        t[55] !== c || t[56] !== u
          ? ((d = (0, $.jsxs)(X, { children: [c, u] })),
            (t[55] = c),
            (t[56] = u),
            (t[57] = d))
          : (d = t[57]);
        let f;
        (t[58] !== a || t[59] !== o || t[60] !== d
          ? ((f = (0, $.jsxs)(dt, {
              title: e,
              stickyControls: a,
              children: [o, d],
            })),
            (t[58] = a),
            (t[59] = o),
            (t[60] = d),
            (t[61] = f))
          : (f = t[61]),
          (C = f));
        break bb0;
      }
      let P;
      t[62] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, $.jsx)(ct, { slug: `worktrees` })), (t[62] = P))
        : (P = t[62]);
      let F;
      t[63] === n
        ? (F = t[64])
        : ((F = n ? (0, $.jsx)(Ot, { selectedTab: `general` }) : null),
          (t[63] = n),
          (t[64] = F));
      let I;
      (t[65] === i
        ? (I = t[66])
        : ((I = (0, $.jsx)(Bt, { hostId: i }, i)), (t[65] = i), (t[66] = I)),
        (x = (0, $.jsxs)(dt, {
          title: P,
          stickyControls: F,
          children: [
            I,
            o.length === 0
              ? (0, $.jsxs)(X, {
                  children: [
                    (0, $.jsx)(X.Header, {
                      title: (0, $.jsx)(O, {
                        id: `settings.worktrees.empty.title`,
                        defaultMessage: `No worktrees yet`,
                        description: `Empty state title for worktrees settings`,
                      }),
                      actions: j,
                    }),
                    (0, $.jsx)(X.Content, {
                      children: (0, $.jsx)(R, {
                        children: (0, $.jsx)(Xe, {
                          layout: `settings-row`,
                          children: (0, $.jsx)(O, {
                            id: `settings.worktrees.empty.body`,
                            defaultMessage: `Worktrees created by ChatGPT will appear here`,
                            description: `Empty state body for worktrees settings`,
                          }),
                        }),
                      }),
                    }),
                  ],
                })
              : o.map((e, t) =>
                  (0, $.jsx)(
                    on,
                    {
                      action: t === 0 ? j : null,
                      conversationsByWorktree: a,
                      hostId: i,
                      isConversationsLoading: y,
                      repoRoot: e.repoRoot,
                      worktrees: e.worktrees,
                    },
                    e.key,
                  ),
                ),
          ],
        })));
    }
    ((t[2] = g),
      (t[3] = _),
      (t[4] = r),
      (t[5] = v),
      (t[6] = y),
      (t[7] = m),
      (t[8] = l),
      (t[9] = c),
      (t[10] = b),
      (t[11] = d),
      (t[12] = i),
      (t[13] = n),
      (t[14] = p?.roots),
      (t[15] = h),
      (t[16] = s?.worktrees),
      (t[17] = u),
      (t[18] = x),
      (t[19] = C));
  } else ((x = t[18]), (C = t[19]));
  return C === Symbol.for(`react.early_return_sentinel`) ? x : C;
}
function on(e) {
  let t = (0, hn.c)(32),
    {
      action: n,
      repoRoot: r,
      worktrees: i,
      conversationsByWorktree: a,
      hostId: o,
      isConversationsLoading: s,
    } = e,
    c = ze(o),
    l = Je(Ye),
    u;
  t[0] !== c || t[1] !== r
    ? ((u = r == null ? null : { cwd: r, hostConfig: c }),
      (t[0] = c),
      (t[1] = r),
      (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] === l
    ? (d = t[4])
    : ((d = { retainRepoWatch: l }), (t[3] = l), (t[4] = d));
  let { data: f, isLoading: p } = E(u, `worktree_restore_banner`, d),
    m = f?.root ?? r ?? i[0]?.dir ?? null,
    h;
  t[5] === m
    ? (h = t[6])
    : ((h = m
        ? (0, $.jsx)(`span`, { className: `truncate text-sm`, children: m })
        : (0, $.jsx)(O, {
            id: `settings.worktrees.repository.unknown`,
            defaultMessage: `Unknown repository`,
            description: `Fallback label when worktree repository cannot be resolved`,
          })),
      (t[5] = m),
      (t[6] = h));
  let g = h,
    _ = p && m == null,
    v;
  t[7] === g
    ? (v = t[8])
    : ((v = (0, $.jsx)(`div`, {
        className: `min-w-0 truncate text-sm text-default`,
        children: g,
      })),
      (t[7] = g),
      (t[8] = v));
  let y;
  t[9] === _
    ? (y = t[10])
    : ((y = _
        ? (0, $.jsx)(`div`, {
            className: `text-xs text-secondary`,
            children: (0, $.jsx)(O, {
              id: `settings.worktrees.repository.loading`,
              defaultMessage: `Loading repository metadata…`,
              description: `Subtitle while repository metadata is loading`,
            }),
          })
        : null),
      (t[9] = _),
      (t[10] = y));
  let b;
  t[11] !== v || t[12] !== y
    ? ((b = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-col`,
        children: [v, y],
      })),
      (t[11] = v),
      (t[12] = y),
      (t[13] = b))
    : (b = t[13]);
  let x;
  t[14] !== n || t[15] !== b
    ? ((x = (0, $.jsx)(X.Header, { title: b, actions: n })),
      (t[14] = n),
      (t[15] = b),
      (t[16] = x))
    : (x = t[16]);
  let S;
  if (t[17] !== a || t[18] !== o || t[19] !== s || t[20] !== i) {
    let e;
    t[22] === a
      ? (e = t[23])
      : ((e = (e) => {
          let t = a.get(Q(e.dir)) ?? [];
          return {
            worktree: e,
            allConversations: t,
            visibleConversations: t.filter(cn),
          };
        }),
        (t[22] = a),
        (t[23] = e));
    let n;
    (t[24] !== o || t[25] !== s
      ? ((n = (e) => {
          let { worktree: t, allConversations: n, visibleConversations: r } = e;
          return (0, $.jsx)(
            ln,
            {
              allConversations: n,
              hostId: o,
              visibleConversations: r,
              isConversationsLoading: s,
              worktree: t,
            },
            t.dir,
          );
        }),
        (t[24] = o),
        (t[25] = s),
        (t[26] = n))
      : (n = t[26]),
      (S = i.map(e).sort(sn).map(n)),
      (t[17] = a),
      (t[18] = o),
      (t[19] = s),
      (t[20] = i),
      (t[21] = S));
  } else S = t[21];
  let C;
  t[27] === S
    ? (C = t[28])
    : ((C = (0, $.jsx)(X.Content, {
        children: (0, $.jsx)(R, { children: S }),
      })),
      (t[27] = S),
      (t[28] = C));
  let w;
  return (
    t[29] !== x || t[30] !== C
      ? ((w = (0, $.jsxs)(X, { children: [x, C] })),
        (t[29] = x),
        (t[30] = C),
        (t[31] = w))
      : (w = t[31]),
    w
  );
}
function sn(e, t) {
  return t.visibleConversations.length - e.visibleConversations.length;
}
function cn(e) {
  return e.isPinned || !e.isSubagent;
}
function ln(e) {
  let t = (0, hn.c)(49),
    {
      worktree: n,
      allConversations: r,
      visibleConversations: i,
      hostId: a,
      isConversationsLoading: o,
    } = e,
    s = Ne(p),
    c = nt(),
    l;
  t[0] !== a || t[1] !== n.dir
    ? ((l = { hostId: a, worktree: n.dir }),
      (t[0] = a),
      (t[1] = n.dir),
      (t[2] = l))
    : (l = t[2]);
  let d = l,
    f = fe(tn, d),
    m;
  t[3] === r ? (m = t[4]) : ((m = r.some(un)), (t[3] = r), (t[4] = m));
  let h = m,
    g = ze(a),
    _ = Je(J)?.[i[0]?.id ?? ``],
    v;
  t[5] !== g.kind || t[6] !== _
    ? ((v =
        g.kind === `local` && !(_?.projectKind === `local` && at(_.projectId))),
      (t[5] = g.kind),
      (t[6] = _),
      (t[7] = v))
    : (v = t[7]);
  let y = v,
    b;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, $.jsx)(`div`, {
        className: `text-sm font-medium text-default`,
        children: (0, $.jsx)(O, {
          id: `settings.worktrees.row.title`,
          defaultMessage: `Worktree`,
          description: `Label for a worktree row`,
        }),
      })),
      (t[8] = b))
    : (b = t[8]);
  let x;
  t[9] === n.dir
    ? (x = t[10])
    : ((x = (0, $.jsx)(`div`, {
        className: `mt-1 truncate text-xs text-secondary`,
        children: n.dir,
      })),
      (t[9] = n.dir),
      (t[10] = x));
  let S;
  t[11] === h
    ? (S = t[12])
    : ((S = h
        ? (0, $.jsx)(`div`, {
            className: `text-xs text-secondary`,
            children: (0, $.jsx)(O, {
              id: `settings.worktrees.row.pinned`,
              defaultMessage: `Unpin the chats in this worktree before deleting it`,
              description: `Explains why the Delete button is disabled for a worktree with pinned chats`,
            }),
          })
        : null),
      (t[11] = h),
      (t[12] = S));
  let C;
  t[13] === y
    ? (C = t[14])
    : ((C = y
        ? (0, $.jsx)(`div`, {
            className: `text-xs text-secondary`,
            children: (0, $.jsx)(O, {
              id: `settings.worktrees.row.newChatDescription`,
              defaultMessage: `Starts a fresh chat using the same files and branch`,
              description: `Explanation that starting a chat from Worktrees settings reuses this worktree without carrying over conversation history`,
            }),
          })
        : null),
      (t[13] = y),
      (t[14] = C));
  let w;
  t[15] !== x || t[16] !== S || t[17] !== C
    ? ((w = (0, $.jsxs)(`div`, {
        className: `min-w-0`,
        children: [b, x, S, C],
      })),
      (t[15] = x),
      (t[16] = S),
      (t[17] = C),
      (t[18] = w))
    : (w = t[18]);
  let E;
  t[19] !== y || t[20] !== f || t[21] !== s || t[22] !== i || t[23] !== n.dir
    ? ((E = y
        ? (0, $.jsxs)(D, {
            className: `shrink-0`,
            color: `secondary`,
            disabled: f,
            onClick: () => {
              rt(s, { sourceConversationId: i[0]?.id, workspaceRoot: n.dir });
            },
            size: `toolbar`,
            children: [
              (0, $.jsx)(T, { "aria-hidden": !1, asset: Ve }),
              (0, $.jsx)(O, {
                id: `settings.worktrees.row.newChat`,
                defaultMessage: `New chat in this worktree`,
                description: `Button to start a fresh chat in this existing worktree without carrying over conversation history`,
              }),
            ],
          })
        : null),
      (t[19] = y),
      (t[20] = f),
      (t[21] = s),
      (t[22] = i),
      (t[23] = n.dir),
      (t[24] = E))
    : (E = t[24]);
  let k = o || h,
    A;
  t[25] !== r || t[26] !== d || t[27] !== s
    ? ((A = () => {
        $t(s, d, r);
      }),
      (t[25] = r),
      (t[26] = d),
      (t[27] = s),
      (t[28] = A))
    : (A = t[28]);
  let j;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, $.jsx)(O, {
        id: `settings.worktrees.row.delete`,
        defaultMessage: `Delete`,
        description: `Delete button label for a worktree row`,
      })),
      (t[29] = j))
    : (j = t[29]);
  let M;
  t[30] !== f || t[31] !== k || t[32] !== A
    ? ((M = (0, $.jsx)(D, {
        className: `shrink-0`,
        color: `danger`,
        disabled: k,
        loading: f,
        onClick: A,
        size: `toolbar`,
        children: j,
      })),
      (t[30] = f),
      (t[31] = k),
      (t[32] = A),
      (t[33] = M))
    : (M = t[33]);
  let N;
  t[34] !== M || t[35] !== E
    ? ((N = (0, $.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [E, M],
      })),
      (t[34] = M),
      (t[35] = E),
      (t[36] = N))
    : (N = t[36]);
  let P;
  t[37] !== N || t[38] !== w
    ? ((P = (0, $.jsxs)(`div`, {
        className: `flex items-start justify-between gap-3`,
        children: [w, N],
      })),
      (t[37] = N),
      (t[38] = w),
      (t[39] = P))
    : (P = t[39]);
  let F;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, $.jsx)(`div`, {
        className: `text-xs text-secondary`,
        children: (0, $.jsx)(O, {
          id: `settings.worktrees.row.conversations`,
          defaultMessage: `Conversations`,
          description: `Label for conversations list within a worktree row`,
        }),
      })),
      (t[40] = F))
    : (F = t[40]);
  let I;
  t[41] !== a || t[42] !== o || t[43] !== c || t[44] !== i
    ? ((I = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [
          F,
          o
            ? (0, $.jsxs)(`div`, {
                className: `flex items-center gap-2 text-xs text-secondary`,
                children: [
                  (0, $.jsx)(u, { className: `icon-xxs` }),
                  (0, $.jsx)(O, {
                    id: `settings.worktrees.row.conversations.loading`,
                    defaultMessage: `Loading conversations…`,
                    description: `Loading label for conversations list`,
                  }),
                ],
              })
            : i.length === 0
              ? (0, $.jsx)(`div`, {
                  className: `text-xs text-secondary`,
                  children: (0, $.jsx)(O, {
                    id: `settings.worktrees.row.conversations.empty`,
                    defaultMessage: `No conversations linked to this worktree.`,
                    description: `Empty state for conversations list in worktree row`,
                  }),
                })
              : (0, $.jsx)(`div`, {
                  className: `flex flex-col gap-1`,
                  children: i.map((e) => {
                    let t = e.title;
                    return (0, $.jsx)(
                      `button`,
                      {
                        className: `flex w-full items-center justify-between gap-2 rounded-lg px-row-x py-row-y text-start text-sm text-default hover:bg-primary-ghost-hover hover:text-text/80 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
                        onClick: () => {
                          c(e.id, a);
                        },
                        type: `button`,
                        children: (0, $.jsx)(`span`, {
                          className: `truncate`,
                          children:
                            t ||
                            (0, $.jsx)(O, {
                              id: `settings.worktrees.conversation.untitled`,
                              defaultMessage: `Untitled conversation`,
                              description: `Fallback title for a conversation`,
                            }),
                        }),
                      },
                      e.id,
                    );
                  }),
                }),
        ],
      })),
      (t[41] = a),
      (t[42] = o),
      (t[43] = c),
      (t[44] = i),
      (t[45] = I))
    : (I = t[45]);
  let L;
  return (
    t[46] !== P || t[47] !== I
      ? ((L = (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-2 p-3`,
          children: [P, I],
        })),
        (t[46] = P),
        (t[47] = I),
        (t[48] = L))
      : (L = t[48]),
    L
  );
}
function un(e) {
  return e.isPinned;
}
function dn(e) {
  let t = new Map();
  for (let n of e) {
    let e = Ct(n.gitDir),
      r = Q(e ?? n.dir),
      i = t.get(r);
    if (i) {
      i.worktrees.push(n);
      continue;
    }
    t.set(r, { key: r, repoRoot: e, worktrees: [n] });
  }
  return Array.from(t.values());
}
function fn(e, t) {
  return t.length === 0 ? e : e.filter((e) => !t.some((t) => mn(t, e.dir)));
}
function pn(e, t) {
  let n = new Map(e.map((e) => [Q(e.dir), []]));
  for (let e of t) {
    if (!e.cwd) continue;
    let t = Q(e.cwd);
    for (;;) {
      n.get(t)?.push(e);
      let r = gn.default.posix.dirname(t);
      if (r === t || (r === `.` && !t.includes(`/`))) break;
      t = Q(r);
    }
  }
  return n;
}
function Q(e) {
  return We(e).replace(/\/+$/, ``);
}
function mn(e, t) {
  let n = Q(e),
    r = Q(t);
  return n === r || n.startsWith(`${r}/`);
}
var hn, gn, $, _n;
function vn() {
  return (vn = e(() => {
    ((hn = He()),
      d(),
      C(),
      be(),
      (gn = t(Ae(), 1)),
      j(),
      ue(),
      Qe(),
      M(),
      L(),
      mt(),
      qe(),
      _(),
      Et(),
      v(),
      ee(),
      y(),
      oe(),
      xt(),
      Ut(),
      Qt(),
      ut(),
      ot(),
      ht(),
      et(),
      l(),
      b(),
      tt(),
      g(),
      s(),
      st(),
      pt(),
      Dt(),
      nn(),
      ($ = ye()),
      r(),
      (_n = re(
        async () =>
          (
            await I(
              async () => {
                let { LocalEnvironmentsSettingsContent: e } = await import(
                  `./local-environments-settings-content-6bdf61f15c0e.js`
                );
                return { LocalEnvironmentsSettingsContent: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
              ]),
              import.meta.url,
            )
          ).LocalEnvironmentsSettingsContent,
      )));
  }))();
}
vn();
export { rn as WorktreesSettingsPage };
//# sourceMappingURL=worktrees-settings-page-61c3e4832be0.js.map
