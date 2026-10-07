const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./home-composer-announcement-candidates-9bc2121d821d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./chatgpt-home-beacon-announcement-candidates-96bc04cb04a8.js",
      "./home-beacon-543b4cc1c426.js",
      "./workspace-renewal-payment-d17da5ff2ad7.js",
      "./state-e7bcd7b88868.js",
      "./announcement-modal-source-bridge-295b1ff050c3.js",
      "./codex-app-home-beacon-announcement-8828de76f128.js",
      "./pca-connector-eligibility-62cb9543634a.js",
      "./actions-8e17a2020b24.js",
      "./modal-431ab587c3f8.js",
      "./modal-10f6de5f7194.css",
      "./pca-connector-action-5b619dd5f9f5.js",
      "./codex-app-home-beacon-announcement-d72d69089edd.css",
      "./worktree-onboarding-state-70d31911dfda.js",
      "./use-codex-worktrees-c8780d364ca5.js",
      "./entry-points-9b28b82f9133.js",
      "./computer-history-plugin-icon-316126a86c18.js",
      "./computer-history-suggestion-prompt-7e7eee07d699.js",
      "./computer-history-query-75d4796db2a4.js",
      "./computer-history-suggestions-8f16417229b3.js",
      "./entry-point-availability-4561ccbdd7c0.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  GJt as n,
  KJt as r,
  PG as i,
  QMt as a,
  Qun as o,
  TE as s,
  Y5t as c,
  cfn as l,
  eln as u,
  f7t as d,
  m7t as f,
  mEt as p,
  n7t as m,
  rFt as h,
  rNt as g,
  sfn as _,
  wE as v,
  y7t as y,
} from "./app-shared-122c56612a72.js";
import {
  Fon as b,
  Mon as x,
  PFt as S,
  SFt as C,
  Uon as w,
  YLn as T,
  cgt as ee,
  eFt as te,
  gFt as ne,
  iFt as E,
  ogt as D,
  rFt as O,
  tFt as re,
  xHt as k,
} from "./app-initial-69cd8dbddec5.js";
import {
  D_ as A,
  E_ as ie,
  S_ as j,
  Uy as M,
  Vy as N,
  c_ as P,
  s_ as F,
} from "./app-primary-1a9a7a89414a.js";
import { r as ae, t as I } from "./home-beacon-543b4cc1c426.js";
import { n as L } from "./workspace-renewal-payment-d17da5ff2ad7.js";
import {
  n as R,
  t as oe,
} from "./codex-home-announcement-candidates-bc7ffac32a2f.js";
import {
  n as z,
  t as B,
} from "./announcement-modal-source-bridge-295b1ff050c3.js";
import {
  _ as V,
  a as H,
  c as U,
  d as W,
  f as G,
  g as K,
  h as q,
  i as se,
  l as ce,
  m as J,
  n as le,
  o as ue,
  p as de,
  r as fe,
  s as pe,
  t as me,
  u as he,
  v as ge,
  y as _e,
} from "./home-announcement-state-48a84600a359.js";
import {
  r as ve,
  t as ye,
} from "./codex-app-home-beacon-announcement-8828de76f128.js";
import { n as be } from "./chatgpt-home-beacon-announcement-candidates-96bc04cb04a8.js";
import { r as xe, t as Se } from "./banner-c88dae603796.js";
function Y() {
  return (Y = e(() => {
    (_(), u());
  }))();
}
function Ce(e) {
  let t = (0, X.c)(19),
    {
      renderCandidates: n,
      entryPoint: r,
      homeComposerMode: i,
      homeRunLocationRemoteProject: a,
      includeGitCheckoutWarning: o,
      selectedCustomGptId: s,
    } = e,
    c = a === void 0 ? null : a,
    l = o === void 0 || o,
    u = m(),
    d = y(x) ?? !1,
    f;
  t[0] !== d || t[1] !== u.pathname
    ? ((f = w({ hideFirstNewThreadOnboardingPromos: d, pathname: u.pathname })),
      (t[0] = d),
      (t[1] = u.pathname),
      (t[2] = f))
    : (f = t[2]);
  let p = f,
    h;
  t[3] === i
    ? (h = t[4])
    : (i === `chat` ? (h = `chatgpt`) : i === `work` && (h = `work_tab`),
      (t[3] = i),
      (t[4] = h));
  let g;
  t[5] === s
    ? (g = t[6])
    : ((g = s == null ? null : (0, Z.jsx)(Se, { gizmoId: s })),
      (t[5] = s),
      (t[6] = g));
  let _;
  t[7] !== h || t[8] !== r || t[9] !== c || t[10] !== l || t[11] !== p
    ? ((_ = (e) =>
        (0, Z.jsxs)(Z.Fragment, {
          children: [
            null,
            (0, Z.jsx)(Z.Fragment, {
              children: (0, Z.jsx)(Q, {
                CodexAnnouncements: we,
                renderCandidates: e,
                beaconProduct: h,
                entryPoint: r,
                homeRunLocationRemoteProject: c,
                includeGitCheckoutWarning: l,
                shouldHideOnboardingPromos: p,
              }),
            }),
            null,
            null,
          ],
        })),
      (t[7] = h),
      (t[8] = r),
      (t[9] = c),
      (t[10] = l),
      (t[11] = p),
      (t[12] = _))
    : (_ = t[12]);
  let v;
  return (
    t[13] !== r || t[14] !== n || t[15] !== s || t[16] !== g || t[17] !== _
      ? ((v = (0, Z.jsx)(F, {
          entryPoint: r,
          selectedCustomGptId: s,
          migrationBanner: g,
          renderCandidates: n,
          children: _,
        })),
        (t[13] = r),
        (t[14] = n),
        (t[15] = s),
        (t[16] = g),
        (t[17] = _),
        (t[18] = v))
      : (v = t[18]),
    v
  );
}
function we(e) {
  let t = (0, X.c)(31),
    {
      renderCandidates: r,
      composerEntries: i,
      fallbackContent: a,
      homeRunLocationRemoteProject: o,
      includeGitCheckoutWarning: s,
      shouldHideOnboardingPromos: c,
    } = e,
    l = i === void 0 ? [] : i,
    u = f(n),
    d = le(),
    p = K(),
    m = y(J),
    h = y(g),
    _;
  t[0] !== p.estimatedSavedMs ||
  t[1] !== p.isEligible ||
  t[2] !== p.isSubmitting ||
  t[3] !== p.threadCount ||
  t[4] !== m
    ? ((_ = m
        ? {
            codex_fast_mode_eligible: p.isEligible || p.isSubmitting,
            codex_fast_mode_saved_ms: p.estimatedSavedMs ?? void 0,
            codex_fast_mode_thread_count: p.threadCount ?? void 0,
          }
        : void 0),
      (t[0] = p.estimatedSavedMs),
      (t[1] = p.isEligible),
      (t[2] = p.isSubmitting),
      (t[3] = p.threadCount),
      (t[4] = m),
      (t[5] = _))
    : (_ = t[5]);
  let v = !h && (!m || p.isBeaconContextReady),
    b;
  t[6] !== _ || t[7] !== v
    ? ((b = { clientContext: _, clientContextReady: v }),
      (t[6] = _),
      (t[7] = v),
      (t[8] = b))
    : (b = t[8]);
  let x = ae(`codex`, b),
    S = ee(void 0, `codex`),
    C = he(),
    w = !x.shouldSuppressVanillaPromos,
    T;
  t[9] !== x.accountId ||
  t[10] !== x.beacon ||
  t[11] !== p ||
  t[12] !== m ||
  t[13] !== u ||
  t[14] !== S
    ? ((T = (e) =>
        x.beacon != null && x.accountId != null
          ? (0, Z.jsx)(ye, {
              onModalOpen: e,
              accountId: x.accountId,
              actionAccountId: x.accountId,
              actionOverrides:
                m && (p.isEligible || p.isSubmitting)
                  ? { enable_codex_fast_mode: p.enableFastMode }
                  : void 0,
              analyticsContext: {
                placement: `codex_home`,
                productExperience: `chat`,
                treatment: O(x.beacon),
              },
              beacon: x.beacon,
              onDismiss: () => {
                (x.beacon?.beacon_id === `codex_fast_mode_home_banner` &&
                  p.dismissFastMode(),
                  x.beacon != null &&
                    x.accountId != null &&
                    N(u, x.accountId, x.beacon));
              },
              onStartVoice: S == null ? void 0 : () => void S(),
            })
          : null),
      (t[9] = x.accountId),
      (t[10] = x.beacon),
      (t[11] = p),
      (t[12] = m),
      (t[13] = u),
      (t[14] = S),
      (t[15] = T))
    : (T = t[15]);
  let E = T,
    D = {
      id: `home-beacon`,
      isEligible:
        (!c || x.beacon?.custom_fields?.show_after_onboarding === !0) &&
        x.isEligible,
      isLoading:
        (!c || x.beacon?.custom_fields?.show_after_onboarding === !0) &&
        x.isLoading,
      pageContextClaim: ne.HomeBeacon,
      content: E(),
    },
    k;
  t[16] === x.beacon
    ? (k = t[17])
    : ((k = x.beacon != null && (te(x.beacon) || re(x.beacon))),
      (t[16] = x.beacon),
      (t[17] = k));
  let A = k,
    j;
  t[18] !== d.availableCount || t[19] !== d.dismiss
    ? ((j = (0, Z.jsx)(fe, {
        availableCount: d.availableCount,
        onDismiss: d.dismiss,
      })),
      (t[18] = d.availableCount),
      (t[19] = d.dismiss),
      (t[20] = j))
    : (j = t[20]);
  let M;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Z.jsx)(pe, {})), (t[21] = M))
    : (M = t[21]);
  let P;
  t[22] === p
    ? (P = t[23])
    : ((P = p.content == null ? null : (0, Z.jsx)(V, { ...p })),
      (t[22] = p),
      (t[23] = P));
  let F = [
      {
        id: `rate-limit-reset`,
        isEligible: d.isEligible,
        isLoading: d.isLoading,
        content: j,
      },
      {
        ...D,
        content: A ? null : D.content,
        isEligible: D.isEligible && !A,
        isLoading: D.isLoading || (D.isEligible && A),
      },
      ...(w ? l : l.map(Te)),
      {
        id: `multi-agent`,
        isEligible: !c && w && C.isEligible,
        isLoading: !c && w && C.isLoading,
        content: M,
      },
      {
        id: `fast-mode`,
        isEligible: !c && w && !m && p.isEligible,
        isLoading: !c && w && !m && p.isLoading,
        content: P,
      },
    ],
    I = B,
    L = `home-beacon:codex:${x.beacon?.beacon_id ?? `loading`}`,
    R = ie({ isEligible: D.isEligible && A, isLoading: D.isLoading }),
    z;
  t[24] !== E || t[25] !== L || t[26] !== R
    ? ((z = { id: L, status: R, waitsForPresentation: !0, render: E }),
      (t[24] = E),
      (t[25] = L),
      (t[26] = R),
      (t[27] = z))
    : (z = t[27]);
  let H;
  return (
    t[28] !== I || t[29] !== z
      ? ((H = (0, Z.jsx)(I, { source: `home-codex`, candidate: z })),
        (t[28] = I),
        (t[29] = z),
        (t[30] = H))
      : (H = t[30]),
    (0, Z.jsxs)(Z.Fragment, {
      children: [
        H,
        (0, Z.jsx)(oe, {
          renderCandidates: r,
          entries: F,
          fallbackContent: a,
          homeRunLocationRemoteProject: o,
          includeGitCheckoutWarning: s,
        }),
      ],
    })
  );
}
function Te(e) {
  return { ...e, isEligible: !1, isLoading: !1 };
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = _()),
      d(),
      l(),
      c(),
      z(),
      A(),
      _e(),
      Y(),
      ge(),
      q(),
      I(),
      L(),
      be(),
      R(),
      P(),
      h(),
      k(),
      i(),
      E(),
      de(),
      G(),
      W(),
      j(),
      xe(),
      ve(),
      M(),
      S(),
      T(),
      U(),
      ce(),
      v(),
      ue(),
      H(),
      se(),
      me(),
      b(),
      C(),
      D(),
      r(),
      p(),
      a(),
      (Z = u()),
      t(),
      (Q = s(
        async () =>
          (
            await o(
              async () => {
                let { HomeComposerAnnouncementCandidates: e } = await import(
                  `./home-composer-announcement-candidates-9bc2121d821d.js`
                );
                return { HomeComposerAnnouncementCandidates: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24, 25, 26, 27,
              ]),
              import.meta.url,
            )
          ).HomeComposerAnnouncementCandidates,
        { propagateLoadError: !0, suspendToParent: !0 },
      )));
  }))();
}
$();
export { Ce as HomeComposerAnnouncements };
//# sourceMappingURL=codex-home-announcements-704cdcc09d6e.js.map
