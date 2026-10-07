import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import {
  $Pt as i,
  Cbt as a,
  QPt as o,
  SFt as s,
  Sbt as c,
  gFt as l,
  iFt as u,
  qPt as d,
  rFt as f,
} from "./app-initial-69cd8dbddec5.js";
import {
  D_ as p,
  E_ as m,
  S_ as h,
  Sb as g,
  x_ as _,
  xb as v,
} from "./app-primary-1a9a7a89414a.js";
import { r as y, t as b } from "./home-beacon-543b4cc1c426.js";
import { n as x, t as S } from "./workspace-renewal-payment-d17da5ff2ad7.js";
import {
  n as C,
  t as w,
} from "./announcement-modal-source-bridge-295b1ff050c3.js";
import {
  r as T,
  t as E,
} from "./codex-app-home-beacon-announcement-8828de76f128.js";
function D(e) {
  let t = (0, k.c)(52),
    {
      entries: n,
      fallbackContent: r,
      renderCandidates: s,
      product: c,
      shouldHideOnboardingPromos: u,
      startRealtimeVoice: p,
    } = e,
    h = a(),
    v = (0, A.useContext)(_),
    b;
  t[0] === h
    ? (b = t[1])
    : ((b = {
        shouldSuppressFocusedModal: () =>
          h.getText().trim().length > 0 && h.view.hasFocus(),
      }),
      (t[0] = h),
      (t[1] = b));
  let x = y(c, b),
    C,
    T,
    D,
    M,
    N,
    P,
    F,
    I;
  if (
    t[2] !== x.accountId ||
    t[3] !== x.beacon ||
    t[4] !== x.isEligible ||
    t[5] !== x.isLoading ||
    t[6] !== x.shouldSuppressVanillaPromos ||
    t[7] !== v?.actionOverrides ||
    t[8] !== v?.allowExternalActions ||
    t[9] !== v?.allowRemoteImages ||
    t[10] !== v?.getActionOverride ||
    t[11] !== h ||
    t[12] !== n ||
    t[13] !== c ||
    t[14] !== u ||
    t[15] !== p
  ) {
    let e = `homepage`,
      r = `home-chat`;
    c === `codex`
      ? ((e = `codex_home`), (r = `home-codex`))
      : c === `work_tab` && ((e = `work_tab_home`), (r = `home-work`));
    let a;
    (t[24] !== x.shouldSuppressVanillaPromos || t[25] !== n
      ? ((a = x.shouldSuppressVanillaPromos ? n.map(O) : n),
        (t[24] = x.shouldSuppressVanillaPromos),
        (t[25] = n),
        (t[26] = a))
      : (a = t[26]),
      (D = a),
      (M = (t) =>
        x.accountId == null || x.beacon == null || g(x.beacon)
          ? null
          : (0, j.jsx)(E, {
              onModalOpen: t,
              accountId: x.accountId,
              actionAccountId: x.accountId,
              actionOverrides: v?.actionOverrides,
              allowExternalActions: v?.allowExternalActions,
              allowRemoteImages: v?.allowRemoteImages,
              analyticsContext: {
                placement: e,
                productExperience: c === `work_tab` ? `work` : `chat`,
                treatment: f(x.beacon),
              },
              beacon: x.beacon,
              getActionOverride: v?.getActionOverride,
              onComposerText: (e) => {
                (h.focus(), h.setText(e));
              },
              onStartVoice:
                p == null
                  ? void 0
                  : () => {
                      p();
                    },
            })),
      (T = {
        id: `home-beacon`,
        pageContextClaim: l.HomeBeacon,
        content: M(),
        isEligible:
          (!u || x.beacon?.custom_fields?.show_after_onboarding === !0) &&
          x.isEligible,
        isLoading:
          (!u || x.beacon?.custom_fields?.show_after_onboarding === !0) &&
          x.isLoading,
      }));
    let s;
    (t[27] === x.beacon
      ? (s = t[28])
      : ((s =
          x.beacon != null &&
          (d(x.beacon) || g(x.beacon) || i(x.beacon) || o(x.beacon))),
        (t[27] = x.beacon),
        (t[28] = s)),
      (N = s),
      (C = w),
      (I = r),
      (P = `home-beacon:${c}:${x.beacon?.beacon_id ?? `loading`}`),
      (F = m({ isEligible: T.isEligible && !N, isLoading: T.isLoading })),
      (t[2] = x.accountId),
      (t[3] = x.beacon),
      (t[4] = x.isEligible),
      (t[5] = x.isLoading),
      (t[6] = x.shouldSuppressVanillaPromos),
      (t[7] = v?.actionOverrides),
      (t[8] = v?.allowExternalActions),
      (t[9] = v?.allowRemoteImages),
      (t[10] = v?.getActionOverride),
      (t[11] = h),
      (t[12] = n),
      (t[13] = c),
      (t[14] = u),
      (t[15] = p),
      (t[16] = C),
      (t[17] = T),
      (t[18] = D),
      (t[19] = M),
      (t[20] = N),
      (t[21] = P),
      (t[22] = F),
      (t[23] = I));
  } else
    ((C = t[16]),
      (T = t[17]),
      (D = t[18]),
      (M = t[19]),
      (N = t[20]),
      (P = t[21]),
      (F = t[22]),
      (I = t[23]));
  let L;
  t[29] !== M || t[30] !== P || t[31] !== F
    ? ((L = { id: P, status: F, waitsForPresentation: !0, render: M }),
      (t[29] = M),
      (t[30] = P),
      (t[31] = F),
      (t[32] = L))
    : (L = t[32]);
  let R;
  t[33] !== C || t[34] !== I || t[35] !== L
    ? ((R = (0, j.jsx)(C, { source: I, candidate: L })),
      (t[33] = C),
      (t[34] = I),
      (t[35] = L),
      (t[36] = R))
    : (R = t[36]);
  let z = N ? T.content : null,
    B = T.isEligible && N,
    V = T.isLoading || (T.isEligible && !N),
    H;
  t[37] !== T || t[38] !== z || t[39] !== B || t[40] !== V
    ? ((H = { ...T, content: z, isEligible: B, isLoading: V }),
      (t[37] = T),
      (t[38] = z),
      (t[39] = B),
      (t[40] = V),
      (t[41] = H))
    : (H = t[41]);
  let U;
  t[42] !== D || t[43] !== H
    ? ((U = [H, ...D]), (t[42] = D), (t[43] = H), (t[44] = U))
    : (U = t[44]);
  let W;
  t[45] !== r || t[46] !== s || t[47] !== U
    ? ((W = (0, j.jsx)(S, {
        renderCandidates: s,
        fallbackContent: r,
        entries: U,
      })),
      (t[45] = r),
      (t[46] = s),
      (t[47] = U),
      (t[48] = W))
    : (W = t[48]);
  let G;
  return (
    t[49] !== W || t[50] !== R
      ? ((G = (0, j.jsxs)(j.Fragment, { children: [R, W] })),
        (t[49] = W),
        (t[50] = R),
        (t[51] = G))
      : (G = t[51]),
    G
  );
}
function O(e) {
  return { ...e, isEligible: !1, isLoading: !1 };
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = r()),
      (A = t()),
      C(),
      p(),
      b(),
      x(),
      u(),
      v(),
      h(),
      T(),
      c(),
      s(),
      (j = n()));
  }))();
}
export { M as n, D as t };
//# sourceMappingURL=chatgpt-home-beacon-announcement-candidates-96bc04cb04a8.js.map
