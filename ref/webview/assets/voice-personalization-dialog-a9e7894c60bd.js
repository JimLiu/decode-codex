import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  R7t as s,
  Rin as ee,
  US as te,
  YS as c,
  ZS as ne,
  Zft as l,
  _7t as re,
  cfn as u,
  cft as d,
  eC as ie,
  eln as f,
  f7t as p,
  m7t as ae,
  oft as oe,
  sfn as se,
  tC as m,
  y7t as h,
} from "./app-shared-122c56612a72.js";
import { Sgt as g, xgt as ce } from "./app-initial-69cd8dbddec5.js";
import { Jn as le, Xn as ue, Yn as _ } from "./app-primary-1a9a7a89414a.js";
import { r as v, t as y } from "./voice-configuration-manager-79167dc4b378.js";
function b(e) {
  let n = (0, x.c)(65),
    { accountId: a, onBack: o, onClose: s, onComplete: c } = e,
    u = ae(t),
    d = ee(),
    f = h(l),
    { data: p, isError: se, refetch: m } = h(oe),
    g = h(de),
    _ = p?.voiceMainLanguage,
    v;
  n[0] !== g || n[1] !== _
    ? ((v = { voice_mode: g, spoken_language: _ }),
      (n[0] = g),
      (n[1] = _),
      (n[2] = v))
    : (v = n[2]);
  let y = p != null && f === a,
    b;
  n[3] === y ? (b = n[4]) : ((b = { enabled: y }), (n[3] = y), (n[4] = b));
  let { data: w, isError: fe, refetch: T } = re(le, v, b),
    [E, pe] = (0, S.useState)(null),
    [D, me] = (0, S.useState)(!1),
    [O, k] = (0, S.useState)(!1),
    A;
  n[5] !== w || n[6] !== E || n[7] !== p?.voiceName
    ? ((A =
        w?.voices.find((e) => e.slug === E) ??
        w?.voices.find((e) => e.slug === p?.voiceName) ??
        w?.voices.find((e) => e.slug === w.selected) ??
        w?.voices[0]),
      (n[5] = w),
      (n[6] = E),
      (n[7] = p?.voiceName),
      (n[8] = A))
    : (A = n[8]);
  let j = A,
    M = se || fe || w?.voices.length === 0,
    N = !M && p != null && j != null;
  if (f !== a) return null;
  let P;
  n[9] !== a ||
  n[10] !== c ||
  n[11] !== N ||
  n[12] !== D ||
  n[13] !== u ||
  n[14] !== j
    ? ((P = async () => {
        if (!D && N && j != null && u.get(l) === a) {
          (me(!0), k(!1));
          try {
            (await ue(u, a, j.slug), u.get(l) === a && c());
          } catch {
            u.get(l) === a && k(!0);
          }
          me(!1);
        }
      }),
      (n[9] = a),
      (n[10] = c),
      (n[11] = N),
      (n[12] = D),
      (n[13] = u),
      (n[14] = j),
      (n[15] = P))
    : (P = n[15]);
  let F = P,
    I;
  n[16] !== s || n[17] !== D
    ? ((I = (e) => {
        !e && !D && s();
      }),
      (n[16] = s),
      (n[17] = D),
      (n[18] = I))
    : (I = n[18]);
  let L = !D,
    R;
  n[19] === d
    ? (R = n[20])
    : ((R = d.formatMessage({
        id: `chatgpt.pepper.personalization.voice.close.button.label`,
        defaultMessage: `Close voice selection`,
        description: `Accessible label for closing teen voice selection without saving the previewed voice`,
      })),
      (n[19] = d),
      (n[20] = R));
  let z;
  n[21] === F
    ? (z = n[22])
    : ((z = (e) => {
        (e.preventDefault(), F());
      }),
      (n[21] = F),
      (n[22] = z));
  let B;
  n[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, C.jsx)(ie, {
        className: `heading-dialog`,
        children: (0, C.jsx)(i, {
          id: `chatgpt.pepper.personalization.voice.title`,
          defaultMessage: `Choose a voice`,
          description: `Heading in teen onboarding where the user previews and selects an existing account voice`,
        }),
      })),
      (n[23] = B))
    : (B = n[23]);
  let V;
  n[24] !== m || n[25] !== T || n[26] !== M
    ? ((V =
        M &&
        (0, C.jsxs)(`div`, {
          role: `alert`,
          className: `flex flex-col gap-2`,
          children: [
            (0, C.jsx)(`p`, {
              className: `text-sm text-secondary`,
              children: (0, C.jsx)(i, {
                id: `chatgpt.pepper.personalization.voice.unavailable.error`,
                defaultMessage: `Voices aren’t available right now. Try again later`,
                description: `Error when saved account voice settings or the available voice catalog cannot load or the catalog is empty`,
              }),
            }),
            (0, C.jsx)(r, {
              type: `button`,
              color: `secondary`,
              onClick: () => {
                Promise.all([m(), T()]);
              },
              children: (0, C.jsx)(i, {
                id: `chatgpt.pepper.personalization.voice.retry`,
                defaultMessage: `Try again`,
                description: `Retries loading the account settings and available voice previews in teen onboarding`,
              }),
            }),
          ],
        })),
      (n[24] = m),
      (n[25] = T),
      (n[26] = M),
      (n[27] = V))
    : (V = n[27]);
  let H;
  n[28] !== N || n[29] !== M
    ? ((H =
        !M &&
        !N &&
        (0, C.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary`,
          children: (0, C.jsx)(i, {
            id: `chatgpt.pepper.personalization.voice.loading.status`,
            defaultMessage: `Loading voices`,
            description: `Loading state while the saved account voice and available previews load in teen onboarding`,
          }),
        })),
      (n[28] = N),
      (n[29] = M),
      (n[30] = H))
    : (H = n[30]);
  let U;
  n[31] !== w ||
  n[32] !== g ||
  n[33] !== N ||
  n[34] !== D ||
  n[35] !== j ||
  n[36] !== M
    ? ((U =
        !M &&
        N &&
        j != null &&
        w != null &&
        (0, C.jsx)(`div`, {
          inert: D,
          children: (0, C.jsx)(
            ce,
            {
              initialVoice: j,
              voices: w.voices,
              onVoiceChange: (e) => {
                (pe(e), k(!1));
              },
            },
            g,
          ),
        })),
      (n[31] = w),
      (n[32] = g),
      (n[33] = N),
      (n[34] = D),
      (n[35] = j),
      (n[36] = M),
      (n[37] = U))
    : (U = n[37]);
  let W;
  n[38] === O
    ? (W = n[39])
    : ((W =
        O &&
        (0, C.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-secondary`,
          children: (0, C.jsx)(i, {
            id: `chatgpt.pepper.personalization.voice.save.error`,
            defaultMessage: `We couldn’t save your voice. Try again`,
            description: `Error after saving the selected account voice fails; the user stays on voice selection and can retry Continue`,
          }),
        })),
      (n[38] = O),
      (n[39] = W));
  let G;
  n[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, C.jsx)(i, {
        id: `chatgpt.pepper.personalization.voice.back.button.label`,
        defaultMessage: `Back to theme color selection`,
        description: `Returns to the previous account accent-color step without saving the previewed voice`,
      })),
      (n[40] = G))
    : (G = n[40]);
  let K;
  n[41] !== o || n[42] !== D
    ? ((K = (0, C.jsx)(r, {
        type: `button`,
        color: `secondary`,
        disabled: D,
        onClick: o,
        children: G,
      })),
      (n[41] = o),
      (n[42] = D),
      (n[43] = K))
    : (K = n[43]);
  let q = !N,
    J;
  n[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, C.jsx)(i, {
        id: `chatgpt.pepper.personalization.voice.continue.button.label`,
        defaultMessage: `Continue`,
        description: `Saves the selected account voice and completes the teen personalization flow`,
      })),
      (n[44] = J))
    : (J = n[44]);
  let Y;
  n[45] !== D || n[46] !== q
    ? ((Y = (0, C.jsx)(r, {
        type: `submit`,
        color: `primary`,
        disabled: q,
        loading: D,
        children: J,
      })),
      (n[45] = D),
      (n[46] = q),
      (n[47] = Y))
    : (Y = n[47]);
  let X;
  n[48] !== K || n[49] !== Y
    ? ((X = (0, C.jsxs)(`div`, {
        className: `flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center`,
        children: [K, Y],
      })),
      (n[48] = K),
      (n[49] = Y),
      (n[50] = X))
    : (X = n[50]);
  let Z;
  n[51] !== V || n[52] !== H || n[53] !== U || n[54] !== W || n[55] !== X
    ? ((Z = (0, C.jsxs)(`div`, {
        className: `flex flex-col gap-6 p-6`,
        children: [B, V, H, U, W, X],
      })),
      (n[51] = V),
      (n[52] = H),
      (n[53] = U),
      (n[54] = W),
      (n[55] = X),
      (n[56] = Z))
    : (Z = n[56]);
  let Q;
  n[57] !== z || n[58] !== Z
    ? ((Q = (0, C.jsx)(te, {
        className: `select-none`,
        as: `form`,
        variant: `chatgpt`,
        onSubmit: z,
        children: Z,
      })),
      (n[57] = z),
      (n[58] = Z),
      (n[59] = Q))
    : (Q = n[59]);
  let $;
  return (
    n[60] !== Q || n[61] !== I || n[62] !== L || n[63] !== R
      ? (($ = (0, C.jsx)(ne, {
          open: !0,
          onOpenChange: I,
          size: `beacon`,
          variant: `chatgpt`,
          shouldIgnoreClickOutside: !0,
          showDialogClose: L,
          dialogCloseLabel: R,
          children: Q,
        })),
        (n[60] = Q),
        (n[61] = I),
        (n[62] = L),
        (n[63] = R),
        (n[64] = $))
      : ($ = n[64]),
    $
  );
}
var x, S, C, de;
function w() {
  return (w = e(() => {
    ((x = se()),
      p(),
      (S = u()),
      a(),
      d(),
      o(),
      m(),
      c(),
      _(),
      g(),
      n(),
      y(),
      (C = f()),
      (de = s(
        t,
        ({ scope: e }) =>
          v.policyResolvedVoice$(e) ?? v.legacyResolvedVoice$(e),
      )));
  }))();
}
w();
export { b as VoicePersonalizationDialog };
//# sourceMappingURL=voice-personalization-dialog-a9e7894c60bd.js.map
