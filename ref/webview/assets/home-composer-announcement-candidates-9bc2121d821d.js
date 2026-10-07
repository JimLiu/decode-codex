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
  GJt as ee,
  KJt as n,
  Qcn as r,
  Qun as i,
  TE as a,
  eln as o,
  f7t as s,
  m7t as te,
  sfn as c,
  wE as l,
  y7t as ne,
} from "./app-shared-122c56612a72.js";
import {
  Cbt as re,
  Hpt as ie,
  Sbt as u,
  Trn as ae,
  Vpt as d,
  cgt as oe,
  ogt as f,
  yrn as p,
} from "./app-initial-69cd8dbddec5.js";
import { O_ as se, k_ as m } from "./app-primary-1a9a7a89414a.js";
import {
  n as h,
  t as ce,
} from "./chatgpt-home-beacon-announcement-candidates-96bc04cb04a8.js";
import { n as le, t as g } from "./worktree-onboarding-state-70d31911dfda.js";
import {
  _,
  a as v,
  c as y,
  d as b,
  f as ue,
  g as de,
  h as x,
  i as fe,
  l as S,
  m as C,
  n as w,
  o as pe,
  p as me,
  r as T,
  s as he,
  t as ge,
  u as _e,
  v as ve,
  y as E,
} from "./entry-points-9b28b82f9133.js";
function D(e) {
  let t = (0, O.c)(75),
    {
      CodexAnnouncements: n,
      renderCandidates: r,
      beaconProduct: i,
      entryPoint: a,
      homeRunLocationRemoteProject: o,
      includeGitCheckoutWarning: s,
      shouldHideOnboardingPromos: c,
    } = e,
    l = te(ee),
    u = o != null,
    d = re(),
    f = !c,
    p;
  t[0] === f ? (p = t[1]) : ((p = { enabled: f }), (t[0] = f), (t[1] = p));
  let m = fe(p),
    h = ne(de),
    g = oe(void 0, i === `work_tab` ? `work` : a),
    _;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = { enabled: !0 }), (t[2] = _))
    : (_ = t[2]);
  let v = ue(_),
    { showPluginInstallDetails: y } = ae(),
    b = ie(),
    S;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = { enabled: !0 }), (t[3] = S))
    : (S = t[3]);
  let C = pe(S),
    w = !c && !m.isEligible && !m.isLoading && !C.isEligible && !C.isLoading,
    T;
  t[4] !== a || t[5] !== u || t[6] !== w
    ? ((T = { enabled: w, entryPoint: a, isLocalModeRemote: u }),
      (t[4] = a),
      (t[5] = u),
      (t[6] = w),
      (t[7] = T))
    : (T = t[7]);
  let E = le(T),
    D;
  t[8] === E.isEligible
    ? (D = t[9])
    : ((D = E.isEligible ? (0, A.jsx)(j, {}) : null),
      (t[8] = E.isEligible),
      (t[9] = D));
  let M;
  t[10] !== D || t[11] !== E.isEligible
    ? ((M = {
        id: `worktree-onboarding`,
        isEligible: E.isEligible,
        isLoading: !1,
        content: D,
      }),
      (t[10] = D),
      (t[11] = E.isEligible),
      (t[12] = M))
    : (M = t[12]);
  let N = M,
    P = !c && !u && i !== `chatgpt` && h === `eligible`,
    F = !c && !u && i !== `chatgpt` && h === `loading`,
    I;
  t[13] === l
    ? (I = t[14])
    : ((I = () => {
        l.set(x, !0);
      }),
      (t[13] = l),
      (t[14] = I));
  let L;
  t[15] !== d || t[16] !== l
    ? ((L = (e) => {
        (l.set(x, !0),
          (0, k.flushSync)(() => {
            d.setPromptText(e);
          }),
          d.eventEmitter.emit(`submit`));
      }),
      (t[15] = d),
      (t[16] = l),
      (t[17] = L))
    : (L = t[17]);
  let R;
  t[18] !== I || t[19] !== L
    ? ((R = (0, A.jsx)(ve, { onDismiss: I, onViewRecap: L })),
      (t[18] = I),
      (t[19] = L),
      (t[20] = R))
    : (R = t[20]);
  let z;
  t[21] !== F || t[22] !== R || t[23] !== P
    ? ((z = {
        id: `computer-history`,
        isEligible: P,
        isLoading: F,
        content: R,
      }),
      (t[21] = F),
      (t[22] = R),
      (t[23] = P),
      (t[24] = z))
    : (z = t[24]);
  let B = z,
    V = !c && m.isEligible,
    H = !c && m.isLoading,
    U;
  t[25] !== m.dismiss || t[26] !== m.isEligible || t[27] !== m.openGiftCredits
    ? ((U = m.isEligible
        ? (0, A.jsx)(ge, {
            onDismiss: m.dismiss,
            onOpenGiftCredits: m.openGiftCredits,
          })
        : null),
      (t[25] = m.dismiss),
      (t[26] = m.isEligible),
      (t[27] = m.openGiftCredits),
      (t[28] = U))
    : (U = t[28]);
  let W;
  t[29] !== V || t[30] !== H || t[31] !== U
    ? ((W = { id: `gift-credits`, isEligible: V, isLoading: H, content: U }),
      (t[29] = V),
      (t[30] = H),
      (t[31] = U),
      (t[32] = W))
    : (W = t[32]);
  let G;
  t[33] !== C.dismiss ||
  t[34] !== C.markShown ||
  t[35] !== C.openImport ||
  t[36] !== C.providerId
    ? ((G = (0, A.jsx)(he, {
        onDismiss: C.dismiss,
        onImport: C.openImport,
        onShown: C.markShown,
        providerId: C.providerId,
      })),
      (t[33] = C.dismiss),
      (t[34] = C.markShown),
      (t[35] = C.openImport),
      (t[36] = C.providerId),
      (t[37] = G))
    : (G = t[37]);
  let K;
  t[38] !== C.isEligible || t[39] !== C.isLoading || t[40] !== G
    ? ((K = {
        id: `external-agent-import`,
        isEligible: C.isEligible,
        isLoading: C.isLoading,
        content: G,
      }),
      (t[38] = C.isEligible),
      (t[39] = C.isLoading),
      (t[40] = G),
      (t[41] = K))
    : (K = t[41]);
  let q;
  t[42] !== v.replay || t[43] !== b || t[44] !== l || t[45] !== y
    ? ((q = () =>
        void _e({
          scope: l,
          navigateToLocalConversation: b,
          onReplay: v.replay,
          showPluginInstallDetails: y,
        })),
      (t[42] = v.replay),
      (t[43] = b),
      (t[44] = l),
      (t[45] = y),
      (t[46] = q))
    : (q = t[46]);
  let J;
  t[47] !== v.dismiss || t[48] !== v.markShown || t[49] !== q
    ? ((J = (0, A.jsx)(me, {
        onDismiss: v.dismiss,
        onReplay: q,
        onShown: v.markShown,
      })),
      (t[47] = v.dismiss),
      (t[48] = v.markShown),
      (t[49] = q),
      (t[50] = J))
    : (J = t[50]);
  let Y;
  t[51] !== v.isEligible || t[52] !== v.isLoading || t[53] !== J
    ? ((Y = {
        id: `codex-replay`,
        isEligible: v.isEligible,
        isLoading: v.isLoading,
        content: J,
      }),
      (t[51] = v.isEligible),
      (t[52] = v.isLoading),
      (t[53] = J),
      (t[54] = Y))
    : (Y = t[54]);
  let X;
  t[55] !== B || t[56] !== W || t[57] !== K || t[58] !== Y || t[59] !== N
    ? ((X = [W, K, N, B, Y]),
      (t[55] = B),
      (t[56] = W),
      (t[57] = K),
      (t[58] = Y),
      (t[59] = N),
      (t[60] = X))
    : (X = t[60]);
  let Z = X,
    Q;
  t[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Q = (0, A.jsx)(se, {})), (t[61] = Q))
    : (Q = t[61]);
  let ye = Q;
  if (i == null) {
    let e;
    return (
      t[62] !== n ||
      t[63] !== Z ||
      t[64] !== o ||
      t[65] !== s ||
      t[66] !== r ||
      t[67] !== c
        ? ((e = (0, A.jsx)(n, {
            renderCandidates: r,
            composerEntries: Z,
            fallbackContent: ye,
            homeRunLocationRemoteProject: o,
            includeGitCheckoutWarning: s,
            shouldHideOnboardingPromos: c,
          })),
          (t[62] = n),
          (t[63] = Z),
          (t[64] = o),
          (t[65] = s),
          (t[66] = r),
          (t[67] = c),
          (t[68] = e))
        : (e = t[68]),
      e
    );
  }
  let $;
  return (
    t[69] !== i || t[70] !== Z || t[71] !== r || t[72] !== c || t[73] !== g
      ? (($ = (0, A.jsx)(
          ce,
          {
            renderCandidates: r,
            entries: Z,
            fallbackContent: ye,
            product: i,
            shouldHideOnboardingPromos: c,
            startRealtimeVoice: g,
          },
          i,
        )),
        (t[69] = i),
        (t[70] = Z),
        (t[71] = r),
        (t[72] = c),
        (t[73] = g),
        (t[74] = $))
      : ($ = t[74]),
    $
  );
}
var O, k, A, j;
function M() {
  return (M = e(() => {
    ((O = c()),
      s(),
      (k = r()),
      h(),
      m(),
      u(),
      g(),
      E(),
      _(),
      l(),
      C(),
      S(),
      b(),
      y(),
      v(),
      w(),
      T(),
      p(),
      f(),
      n(),
      d(),
      (A = o()),
      t(),
      (j = a(
        async () =>
          (
            await i(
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
M();
export { D as HomeComposerAnnouncementCandidates };
//# sourceMappingURL=home-composer-announcement-candidates-9bc2121d821d.js.map
