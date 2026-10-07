const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./worktree-onboarding-banner-controller-e170c91de8c8.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./worktree-onboarding-state-70d31911dfda.js",
      "./use-codex-worktrees-c8780d364ca5.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  GJt as n,
  Hcn as r,
  KJt as i,
  PG as a,
  QMt as o,
  Qcn as s,
  Qun as c,
  TE as l,
  Ucn as u,
  Y5t as d,
  cfn as f,
  eln as p,
  f7t as m,
  m7t as h,
  mEt as g,
  n7t as _,
  rFt as v,
  rNt as y,
  sfn as b,
  wE as x,
  y7t as S,
} from "./app-shared-122c56612a72.js";
import {
  $Pt as C,
  Cbt as w,
  Fon as T,
  Hpt as E,
  Mon as D,
  PFt as O,
  QPt as k,
  SFt as A,
  Sbt as j,
  Trn as M,
  Uon as N,
  Vpt as ee,
  YLn as te,
  cgt as ne,
  eFt as P,
  gFt as F,
  gIn as I,
  iFt as L,
  mIn as R,
  ogt as z,
  qPt as re,
  rFt as B,
  tFt as V,
  xFt as ie,
  xHt as H,
  yrn as U,
} from "./app-initial-69cd8dbddec5.js";
import {
  D_ as W,
  E_ as G,
  Ky as K,
  S_ as q,
  Sb as J,
  Uy as ae,
  Vy as Y,
  bf as oe,
  x_ as X,
  xb as se,
  xf as ce,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as le,
  t as ue,
} from "./announcement-modal-source-bridge-295b1ff050c3.js";
import {
  _ as de,
  a as fe,
  c as pe,
  d as me,
  f as he,
  g as ge,
  h as _e,
  i as ve,
  l as ye,
  m as be,
  n as xe,
  o as Se,
  p as Ce,
  r as we,
  s as Te,
  t as Ee,
  u as De,
  v as Oe,
  y as ke,
} from "./home-announcement-state-48a84600a359.js";
import {
  r as Ae,
  t as je,
} from "./codex-app-home-beacon-announcement-8828de76f128.js";
import { n as Me, r as Ne } from "./banner-c88dae603796.js";
import { n as Pe, t as Fe } from "./worktree-onboarding-state-70d31911dfda.js";
import {
  _ as Ie,
  a as Le,
  c as Re,
  d as ze,
  f as Be,
  g as Ve,
  h as He,
  i as Ue,
  l as We,
  m as Ge,
  n as Ke,
  o as qe,
  p as Je,
  r as Ye,
  s as Xe,
  t as Ze,
  u as Qe,
  v as $e,
  y as et,
} from "./entry-points-9b28b82f9133.js";
import { n as tt } from "./home-announcement-slot-3d96dbc08657.js";
import { n as nt, t as rt } from "./codex-announcement-slot-815cdb50f952.js";
function it(e) {
  let t = (0, ot.c)(51),
    {
      announcementKey: n,
      entries: r,
      product: i,
      shouldHideOnboardingPromos: a,
      startRealtimeVoice: o,
    } = e,
    s = w(),
    c = (0, st.useContext)(X),
    l;
  t[0] === s
    ? (l = t[1])
    : ((l = {
        shouldSuppressFocusedModal: () =>
          s.getText().trim().length > 0 && s.view.hasFocus(),
      }),
      (t[0] = s),
      (t[1] = l));
  let u = K(i, l),
    d,
    f,
    p,
    m,
    h,
    g,
    _,
    v;
  if (
    t[2] !== u.accountId ||
    t[3] !== u.beacon ||
    t[4] !== u.isEligible ||
    t[5] !== u.isLoading ||
    t[6] !== u.shouldSuppressVanillaPromos ||
    t[7] !== c?.actionOverrides ||
    t[8] !== c?.allowExternalActions ||
    t[9] !== c?.allowRemoteImages ||
    t[10] !== c?.getActionOverride ||
    t[11] !== s ||
    t[12] !== r ||
    t[13] !== i ||
    t[14] !== a ||
    t[15] !== o
  ) {
    let e = `homepage`,
      n = `home-chat`;
    i === `codex`
      ? ((e = `codex_home`), (n = `home-codex`))
      : i === `work_tab` && ((e = `work_tab_home`), (n = `home-work`));
    let l;
    (t[24] !== u.shouldSuppressVanillaPromos || t[25] !== r
      ? ((l = u.shouldSuppressVanillaPromos ? r.map(at) : r),
        (t[24] = u.shouldSuppressVanillaPromos),
        (t[25] = r),
        (t[26] = l))
      : (l = t[26]),
      (p = l),
      (m = (t) =>
        u.accountId == null || u.beacon == null || J(u.beacon)
          ? null
          : (0, Z.jsx)(je, {
              onModalOpen: t,
              accountId: u.accountId,
              actionAccountId: u.accountId,
              actionOverrides: c?.actionOverrides,
              allowExternalActions: c?.allowExternalActions,
              allowRemoteImages: c?.allowRemoteImages,
              analyticsContext: {
                placement: e,
                productExperience: i === `work_tab` ? `work` : `chat`,
                treatment: B(u.beacon),
              },
              beacon: u.beacon,
              getActionOverride: c?.getActionOverride,
              onComposerText: (e) => {
                (s.focus(), s.setText(e));
              },
              onStartVoice:
                o == null
                  ? void 0
                  : () => {
                      o();
                    },
            })),
      (f = {
        pageContextClaim: F.HomeBeacon,
        content: m(),
        isEligible:
          (!a || u.beacon?.custom_fields?.show_after_onboarding === !0) &&
          u.isEligible,
        isLoading:
          (!a || u.beacon?.custom_fields?.show_after_onboarding === !0) &&
          u.isLoading,
      }));
    let y;
    (t[27] === u.beacon
      ? (y = t[28])
      : ((y =
          u.beacon != null &&
          (re(u.beacon) || J(u.beacon) || C(u.beacon) || k(u.beacon))),
        (t[27] = u.beacon),
        (t[28] = y)),
      (h = y),
      (d = ue),
      (v = n),
      (g = `home-beacon:${i}:${u.beacon?.beacon_id ?? `loading`}`),
      (_ = G({ isEligible: f.isEligible && !h, isLoading: f.isLoading })),
      (t[2] = u.accountId),
      (t[3] = u.beacon),
      (t[4] = u.isEligible),
      (t[5] = u.isLoading),
      (t[6] = u.shouldSuppressVanillaPromos),
      (t[7] = c?.actionOverrides),
      (t[8] = c?.allowExternalActions),
      (t[9] = c?.allowRemoteImages),
      (t[10] = c?.getActionOverride),
      (t[11] = s),
      (t[12] = r),
      (t[13] = i),
      (t[14] = a),
      (t[15] = o),
      (t[16] = d),
      (t[17] = f),
      (t[18] = p),
      (t[19] = m),
      (t[20] = h),
      (t[21] = g),
      (t[22] = _),
      (t[23] = v));
  } else
    ((d = t[16]),
      (f = t[17]),
      (p = t[18]),
      (m = t[19]),
      (h = t[20]),
      (g = t[21]),
      (_ = t[22]),
      (v = t[23]));
  let y;
  t[29] !== m || t[30] !== g || t[31] !== _
    ? ((y = { id: g, status: _, waitsForPresentation: !0, render: m }),
      (t[29] = m),
      (t[30] = g),
      (t[31] = _),
      (t[32] = y))
    : (y = t[32]);
  let b;
  t[33] !== d || t[34] !== v || t[35] !== y
    ? ((b = (0, Z.jsx)(d, { source: v, candidate: y })),
      (t[33] = d),
      (t[34] = v),
      (t[35] = y),
      (t[36] = b))
    : (b = t[36]);
  let x = h ? f.content : null,
    S = f.isEligible && h,
    T = f.isLoading || (f.isEligible && !h),
    E;
  t[37] !== f || t[38] !== x || t[39] !== S || t[40] !== T
    ? ((E = { ...f, content: x, isEligible: S, isLoading: T }),
      (t[37] = f),
      (t[38] = x),
      (t[39] = S),
      (t[40] = T),
      (t[41] = E))
    : (E = t[41]);
  let D;
  t[42] !== p || t[43] !== E
    ? ((D = [E, ...p]), (t[42] = p), (t[43] = E), (t[44] = D))
    : (D = t[44]);
  let O;
  t[45] !== n || t[46] !== D
    ? ((O = (0, Z.jsx)(oe, { entries: D, trackVisibility: !1 }, n)),
      (t[45] = n),
      (t[46] = D),
      (t[47] = O))
    : (O = t[47]);
  let A;
  return (
    t[48] !== O || t[49] !== b
      ? ((A = (0, Z.jsxs)(Z.Fragment, { children: [b, O] })),
        (t[48] = O),
        (t[49] = b),
        (t[50] = A))
      : (A = t[50]),
    A
  );
}
function at(e) {
  return { ...e, isEligible: !1, isLoading: !1 };
}
var ot, st, Z;
function ct() {
  return (ct = e(() => {
    ((ot = b()),
      (st = f()),
      le(),
      W(),
      ce(),
      L(),
      se(),
      q(),
      Ae(),
      ae(),
      j(),
      A(),
      (Z = p()));
  }))();
}
function lt(e) {
  let t = (0, dt.c)(72),
    {
      beaconProduct: r,
      entryPoint: i,
      isLocalModeRemote: a,
      shouldHideOnboardingPromos: o,
    } = e,
    s = h(n),
    c = w(),
    l = S(ie),
    u = !l && !o,
    d;
  t[0] === u ? (d = t[1]) : ((d = { enabled: u }), (t[0] = u), (t[1] = d));
  let f = Ue(d),
    p = S(Ve),
    m = ne(void 0, r === `work_tab` ? `work` : i),
    g = !l,
    _;
  t[2] === g ? (_ = t[3]) : ((_ = { enabled: g }), (t[2] = g), (t[3] = _));
  let v = Be(_),
    { showPluginInstallDetails: y } = M(),
    b = E(),
    x = !l,
    C;
  t[4] === x ? (C = t[5]) : ((C = { enabled: x }), (t[4] = x), (t[5] = C));
  let T = qe(C),
    D =
      !l &&
      !o &&
      !f.isEligible &&
      !f.isLoading &&
      !T.isEligible &&
      !T.isLoading,
    O;
  t[6] !== i || t[7] !== a || t[8] !== D
    ? ((O = { enabled: D, entryPoint: i, isLocalModeRemote: a }),
      (t[6] = i),
      (t[7] = a),
      (t[8] = D),
      (t[9] = O))
    : (O = t[9]);
  let k = Pe(O);
  if (l) return null;
  let A;
  t[10] === k.isEligible
    ? (A = t[11])
    : ((A = k.isEligible ? (0, Q.jsx)(pt, {}) : null),
      (t[10] = k.isEligible),
      (t[11] = A));
  let j;
  t[12] !== A || t[13] !== k.isEligible
    ? ((j = { isEligible: k.isEligible, isLoading: !1, content: A }),
      (t[12] = A),
      (t[13] = k.isEligible),
      (t[14] = j))
    : (j = t[14]);
  let N = j,
    ee = !o && !a && r !== `chatgpt` && p === `eligible`,
    te = !o && !a && r !== `chatgpt` && p === `loading`,
    P;
  t[15] === s
    ? (P = t[16])
    : ((P = () => {
        s.set(He, !0);
      }),
      (t[15] = s),
      (t[16] = P));
  let F;
  t[17] !== c || t[18] !== s
    ? ((F = (e) => {
        (s.set(He, !0),
          (0, ft.flushSync)(() => {
            c.setPromptText(e);
          }),
          c.eventEmitter.emit(`submit`));
      }),
      (t[17] = c),
      (t[18] = s),
      (t[19] = F))
    : (F = t[19]);
  let I;
  t[20] !== P || t[21] !== F
    ? ((I = (0, Q.jsx)($e, { onDismiss: P, onViewRecap: F })),
      (t[20] = P),
      (t[21] = F),
      (t[22] = I))
    : (I = t[22]);
  let L;
  t[23] !== ee || t[24] !== te || t[25] !== I
    ? ((L = { isEligible: ee, isLoading: te, content: I }),
      (t[23] = ee),
      (t[24] = te),
      (t[25] = I),
      (t[26] = L))
    : (L = t[26]);
  let R = L,
    z = !o && f.isEligible,
    re = !o && f.isLoading,
    B;
  t[27] !== f.dismiss || t[28] !== f.isEligible || t[29] !== f.openGiftCredits
    ? ((B = f.isEligible
        ? (0, Q.jsx)(Ze, {
            onDismiss: f.dismiss,
            onOpenGiftCredits: f.openGiftCredits,
          })
        : null),
      (t[27] = f.dismiss),
      (t[28] = f.isEligible),
      (t[29] = f.openGiftCredits),
      (t[30] = B))
    : (B = t[30]);
  let V;
  t[31] !== z || t[32] !== re || t[33] !== B
    ? ((V = { isEligible: z, isLoading: re, content: B }),
      (t[31] = z),
      (t[32] = re),
      (t[33] = B),
      (t[34] = V))
    : (V = t[34]);
  let H;
  t[35] !== T.dismiss ||
  t[36] !== T.markShown ||
  t[37] !== T.openImport ||
  t[38] !== T.providerId
    ? ((H = (0, Q.jsx)(Xe, {
        onDismiss: T.dismiss,
        onImport: T.openImport,
        onShown: T.markShown,
        providerId: T.providerId,
      })),
      (t[35] = T.dismiss),
      (t[36] = T.markShown),
      (t[37] = T.openImport),
      (t[38] = T.providerId),
      (t[39] = H))
    : (H = t[39]);
  let U;
  t[40] !== T.isEligible || t[41] !== T.isLoading || t[42] !== H
    ? ((U = { isEligible: T.isEligible, isLoading: T.isLoading, content: H }),
      (t[40] = T.isEligible),
      (t[41] = T.isLoading),
      (t[42] = H),
      (t[43] = U))
    : (U = t[43]);
  let W;
  t[44] !== v.replay || t[45] !== b || t[46] !== s || t[47] !== y
    ? ((W = () =>
        void Qe({
          scope: s,
          navigateToLocalConversation: b,
          onReplay: v.replay,
          showPluginInstallDetails: y,
        })),
      (t[44] = v.replay),
      (t[45] = b),
      (t[46] = s),
      (t[47] = y),
      (t[48] = W))
    : (W = t[48]);
  let G;
  t[49] !== v.dismiss || t[50] !== v.markShown || t[51] !== W
    ? ((G = (0, Q.jsx)(Je, {
        onDismiss: v.dismiss,
        onReplay: W,
        onShown: v.markShown,
      })),
      (t[49] = v.dismiss),
      (t[50] = v.markShown),
      (t[51] = W),
      (t[52] = G))
    : (G = t[52]);
  let K;
  t[53] !== v.isEligible || t[54] !== v.isLoading || t[55] !== G
    ? ((K = { isEligible: v.isEligible, isLoading: v.isLoading, content: G }),
      (t[53] = v.isEligible),
      (t[54] = v.isLoading),
      (t[55] = G),
      (t[56] = K))
    : (K = t[56]);
  let q;
  t[57] !== R || t[58] !== V || t[59] !== U || t[60] !== K || t[61] !== N
    ? ((q = [V, U, N, R, K]),
      (t[57] = R),
      (t[58] = V),
      (t[59] = U),
      (t[60] = K),
      (t[61] = N),
      (t[62] = q))
    : (q = t[62]);
  let J = q,
    ae = J.find(ut),
    Y = `default`;
  if (
    (ae === N
      ? (Y = `worktree`)
      : ae === R && (Y = `computer-history-weekly-insights`),
    r == null)
  ) {
    let e;
    return (
      t[63] !== J || t[64] !== Y
        ? ((e = (0, Q.jsx)(oe, { entries: J, trackVisibility: !1 }, Y)),
          (t[63] = J),
          (t[64] = Y),
          (t[65] = e))
        : (e = t[65]),
      e
    );
  }
  let X;
  return (
    t[66] !== r || t[67] !== J || t[68] !== Y || t[69] !== o || t[70] !== m
      ? ((X = (0, Q.jsx)(
          it,
          {
            announcementKey: Y,
            entries: J,
            product: r,
            shouldHideOnboardingPromos: o,
            startRealtimeVoice: m,
          },
          r,
        )),
        (t[66] = r),
        (t[67] = J),
        (t[68] = Y),
        (t[69] = o),
        (t[70] = m),
        (t[71] = X))
      : (X = t[71]),
    X
  );
}
function ut(e) {
  return e.isEligible || e.isLoading;
}
var dt, ft, Q, pt;
function mt() {
  return (mt = e(() => {
    ((dt = b()),
      m(),
      (ft = s()),
      ce(),
      ct(),
      j(),
      Fe(),
      et(),
      Ie(),
      x(),
      Ge(),
      We(),
      ze(),
      Re(),
      Le(),
      Ke(),
      Ye(),
      A(),
      U(),
      z(),
      i(),
      ee(),
      (Q = p()),
      t(),
      (pt = l(
        async () =>
          (
            await c(
              async () => {
                let { WorktreeOnboardingBannerController: e } = await import(
                  `./worktree-onboarding-banner-controller-e170c91de8c8.js`
                );
                return { WorktreeOnboardingBannerController: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
              import.meta.url,
            )
          ).WorktreeOnboardingBannerController,
        { propagateLoadError: !0 },
      )));
  }))();
}
function ht(e) {
  let t = (0, vt.c)(15),
    {
      entryPoint: n,
      hasSeparateCodexAnnouncements: i,
      homeComposerMode: a,
      isLocalModeRemote: o,
      selectedCustomGptId: s,
    } = e,
    c = o !== void 0 && o,
    l = (0, yt.useContext)(R),
    u = _(),
    d = S(D) ?? !1,
    f;
  t[0] !== d || t[1] !== u.pathname
    ? ((f = N({ hideFirstNewThreadOnboardingPromos: d, pathname: u.pathname })),
      (t[0] = d),
      (t[1] = u.pathname),
      (t[2] = f))
    : (f = t[2]);
  let p = f,
    m;
  a === `chat` ? (m = `chatgpt`) : a === `work` && (m = `work_tab`);
  let h;
  t[3] !== n || t[4] !== s
    ? ((h = s == null ? null : (0, $.jsx)(Me, { entryPoint: n, gizmoId: s })),
      (t[3] = n),
      (t[4] = s),
      (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] !== m || t[7] !== n || t[8] !== c || t[9] !== l || t[10] !== p
    ? ((g =
        l === "default"
          ? (0, $.jsxs)(`div`, {
              className: r(
                `not-has-[>:not([hidden])]:hidden`,
                n === `codex` &&
                  `electron:mx-[var(--home-composer-inline-inset)] electron:has-[[data-home-beacon-banner]]:mx-0`,
              ),
              children: [
                null,
                (0, $.jsx)($.Fragment, {
                  children: (0, $.jsx)(lt, {
                    beaconProduct: m,
                    entryPoint: n,
                    isLocalModeRemote: c,
                    shouldHideOnboardingPromos: p,
                  }),
                }),
              ],
            })
          : null),
      (t[6] = m),
      (t[7] = n),
      (t[8] = c),
      (t[9] = l),
      (t[10] = p),
      (t[11] = g))
    : (g = t[11]);
  let v;
  return (
    t[12] !== h || t[13] !== g
      ? ((v = (0, $.jsxs)($.Fragment, { children: [h, g] })),
        (t[12] = h),
        (t[13] = g),
        (t[14] = v))
      : (v = t[14]),
    v
  );
}
function gt(e) {
  let t = (0, vt.c)(7),
    { homeRunLocationRemoteProject: n, includeGitCheckoutWarning: r } = e,
    i = n === void 0 ? null : n,
    a = r === void 0 || r,
    o = _(),
    s = S(D) ?? !1,
    c;
  t[0] !== s || t[1] !== o.pathname
    ? ((c = N({ hideFirstNewThreadOnboardingPromos: s, pathname: o.pathname })),
      (t[0] = s),
      (t[1] = o.pathname),
      (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  return (
    t[3] !== i || t[4] !== a || t[5] !== l
      ? ((u = (0, $.jsxs)($.Fragment, {
          children: [
            null,
            (0, $.jsx)($.Fragment, {
              children: (0, $.jsx)(_t, {
                homeRunLocationRemoteProject: i,
                includeGitCheckoutWarning: a,
                shouldHideOnboardingPromos: l,
              }),
            }),
            null,
          ],
        })),
        (t[3] = i),
        (t[4] = a),
        (t[5] = l),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
function _t(e) {
  let t = (0, vt.c)(57),
    {
      homeRunLocationRemoteProject: r,
      includeGitCheckoutWarning: i,
      shouldHideOnboardingPromos: a,
    } = e,
    o = h(n),
    s = xe(),
    c = ge(),
    l = S(be),
    u = S(y),
    d;
  t[0] !== c.estimatedSavedMs ||
  t[1] !== c.isEligible ||
  t[2] !== c.isSubmitting ||
  t[3] !== c.threadCount ||
  t[4] !== l
    ? ((d = l
        ? {
            codex_fast_mode_eligible: c.isEligible || c.isSubmitting,
            codex_fast_mode_saved_ms: c.estimatedSavedMs ?? void 0,
            codex_fast_mode_thread_count: c.threadCount ?? void 0,
          }
        : void 0),
      (t[0] = c.estimatedSavedMs),
      (t[1] = c.isEligible),
      (t[2] = c.isSubmitting),
      (t[3] = c.threadCount),
      (t[4] = l),
      (t[5] = d))
    : (d = t[5]);
  let f = !u && (!l || c.isBeaconContextReady),
    p;
  t[6] !== d || t[7] !== f
    ? ((p = { clientContext: d, clientContextReady: f }),
      (t[6] = d),
      (t[7] = f),
      (t[8] = p))
    : (p = t[8]);
  let m = K(`codex`, p),
    g = ne(void 0, `codex`),
    _ = De(),
    v = !m.shouldSuppressVanillaPromos,
    b;
  t[9] !== m.accountId ||
  t[10] !== m.beacon ||
  t[11] !== c ||
  t[12] !== l ||
  t[13] !== o ||
  t[14] !== g
    ? ((b = (e) =>
        m.beacon != null && m.accountId != null
          ? (0, $.jsx)(je, {
              onModalOpen: e,
              accountId: m.accountId,
              actionAccountId: m.accountId,
              actionOverrides:
                l && (c.isEligible || c.isSubmitting)
                  ? { enable_codex_fast_mode: c.enableFastMode }
                  : void 0,
              analyticsContext: {
                placement: `codex_home`,
                productExperience: `chat`,
                treatment: B(m.beacon),
              },
              beacon: m.beacon,
              onDismiss: () => {
                (m.beacon?.beacon_id === `codex_fast_mode_home_banner` &&
                  c.dismissFastMode(),
                  m.beacon != null &&
                    m.accountId != null &&
                    Y(o, m.accountId, m.beacon));
              },
              onStartVoice: g == null ? void 0 : () => void g(),
            })
          : null),
      (t[9] = m.accountId),
      (t[10] = m.beacon),
      (t[11] = c),
      (t[12] = l),
      (t[13] = o),
      (t[14] = g),
      (t[15] = b))
    : (b = t[15]);
  let x = b,
    C =
      (!a || m.beacon?.custom_fields?.show_after_onboarding === !0) &&
      m.isEligible,
    w =
      (!a || m.beacon?.custom_fields?.show_after_onboarding === !0) &&
      m.isLoading,
    T,
    E,
    D,
    O,
    k;
  if (
    t[16] !== m.beacon ||
    t[17] !== c ||
    t[18] !== l ||
    t[19] !== _ ||
    t[20] !== s.availableCount ||
    t[21] !== s.dismiss ||
    t[22] !== s.isEligible ||
    t[23] !== s.isLoading ||
    t[24] !== x ||
    t[25] !== a ||
    t[26] !== v ||
    t[27] !== C ||
    t[28] !== w
  ) {
    let e = {
        isEligible: C,
        isLoading: w,
        pageContextClaim: F.HomeBeacon,
        content: x(),
      },
      n;
    t[34] === m.beacon
      ? (n = t[35])
      : ((n = m.beacon != null && (P(m.beacon) || V(m.beacon))),
        (t[34] = m.beacon),
        (t[35] = n));
    let r = n,
      i;
    t[36] !== s.availableCount || t[37] !== s.dismiss
      ? ((i = (0, $.jsx)(we, {
          availableCount: s.availableCount,
          onDismiss: s.dismiss,
        })),
        (t[36] = s.availableCount),
        (t[37] = s.dismiss),
        (t[38] = i))
      : (i = t[38]);
    let o;
    t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, $.jsx)(Te, {})), (t[39] = o))
      : (o = t[39]);
    let u;
    (t[40] === c
      ? (u = t[41])
      : ((u = c.content == null ? null : (0, $.jsx)(de, { ...c })),
        (t[40] = c),
        (t[41] = u)),
      (E = [
        { isEligible: s.isEligible, isLoading: s.isLoading, content: i },
        {
          ...e,
          content: r ? null : e.content,
          isEligible: e.isEligible && !r,
          isLoading: e.isLoading || (e.isEligible && r),
        },
        {
          isEligible: !a && v && _.isEligible,
          isLoading: !a && v && _.isLoading,
          content: o,
        },
        {
          isEligible: !a && v && !l && c.isEligible,
          isLoading: !a && v && !l && c.isLoading,
          content: u,
        },
      ]),
      (T = ue),
      (k = `home-codex`),
      (D = `home-beacon:codex:${m.beacon?.beacon_id ?? `loading`}`),
      (O = G({ isEligible: e.isEligible && r, isLoading: e.isLoading })),
      (t[16] = m.beacon),
      (t[17] = c),
      (t[18] = l),
      (t[19] = _),
      (t[20] = s.availableCount),
      (t[21] = s.dismiss),
      (t[22] = s.isEligible),
      (t[23] = s.isLoading),
      (t[24] = x),
      (t[25] = a),
      (t[26] = v),
      (t[27] = C),
      (t[28] = w),
      (t[29] = T),
      (t[30] = E),
      (t[31] = D),
      (t[32] = O),
      (t[33] = k));
  } else ((T = t[29]), (E = t[30]), (D = t[31]), (O = t[32]), (k = t[33]));
  let A;
  t[42] !== x || t[43] !== D || t[44] !== O
    ? ((A = { id: D, status: O, waitsForPresentation: !0, render: x }),
      (t[42] = x),
      (t[43] = D),
      (t[44] = O),
      (t[45] = A))
    : (A = t[45]);
  let j;
  t[46] !== T || t[47] !== A || t[48] !== k
    ? ((j = (0, $.jsx)(T, { source: k, candidate: A })),
      (t[46] = T),
      (t[47] = A),
      (t[48] = k),
      (t[49] = j))
    : (j = t[49]);
  let M;
  t[50] !== E || t[51] !== r || t[52] !== i
    ? ((M = (0, $.jsx)(rt, {
        entries: E,
        homeRunLocationRemoteProject: r,
        includeGitCheckoutWarning: i,
      })),
      (t[50] = E),
      (t[51] = r),
      (t[52] = i),
      (t[53] = M))
    : (M = t[53]);
  let N;
  return (
    t[54] !== j || t[55] !== M
      ? ((N = (0, $.jsxs)($.Fragment, { children: [j, M] })),
        (t[54] = j),
        (t[55] = M),
        (t[56] = N))
      : (N = t[56]),
    N
  );
}
var vt, yt, $;
function bt() {
  return (bt = e(() => {
    ((vt = b()),
      u(),
      m(),
      (yt = f()),
      d(),
      le(),
      W(),
      ke(),
      ce(),
      Oe(),
      _e(),
      v(),
      H(),
      a(),
      L(),
      Ce(),
      he(),
      me(),
      q(),
      Ne(),
      ct(),
      Ae(),
      ae(),
      O(),
      te(),
      pe(),
      ye(),
      Se(),
      fe(),
      ve(),
      Ee(),
      tt(),
      mt(),
      nt(),
      T(),
      A(),
      z(),
      i(),
      g(),
      o(),
      I(),
      ($ = p()));
  }))();
}
export { ct as i, ht as n, bt as r, gt as t };
//# sourceMappingURL=codex-home-announcements-1e65050c244b.js.map
