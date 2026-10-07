import { n as e, r as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  GJt as r,
  IKt as i,
  KJt as a,
  LKt as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  Rin as d,
  US as f,
  W7t as p,
  YS as m,
  ZRt as h,
  ZS as g,
  Zft as _,
  _7t as v,
  b7t as y,
  cfn as b,
  cft as x,
  eC as S,
  eln as C,
  f7t as w,
  fOt as ee,
  iOt as T,
  m7t as E,
  mkt as D,
  o5 as O,
  oft as k,
  sfn as A,
  stt as j,
  tC as M,
  ukt as N,
  v9t as P,
  vtt as F,
  y7t as te,
} from "./app-shared-122c56612a72.js";
import {
  Cgt as ne,
  Ixn as re,
  Sgt as ie,
  Uln as I,
  Vln as L,
  Vxn as ae,
  ebt as oe,
  tbt as R,
  wgt as z,
  xgt as se,
} from "./app-initial-69cd8dbddec5.js";
import {
  Jn as ce,
  Xn as le,
  Yn as ue,
  dr as B,
  er as de,
  ur as fe,
} from "./app-primary-1a9a7a89414a.js";
import { r as pe, t as V } from "./timing-signals-86861dc5de38.js";
function H(e) {
  let t = (0, W.c)(21),
    { conversationId: n, focusedVoicePicker: r, stepConfig: i, onClose: a } = e,
    o = r !== void 0 && r,
    s = (0, G.useRef)(!1),
    c;
  t[0] !== a || t[1] !== i
    ? ((c = () => {
        (s.current || i.onDismiss?.(), a());
      }),
      (t[0] = a),
      (t[1] = i),
      (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  t[3] === i
    ? (u = t[4])
    : ((u = () => {
        s.current || ((s.current = !0), i.onComplete?.());
      }),
      (t[3] = i),
      (t[4] = u));
  let d = u,
    f;
  t[5] === i
    ? (f = t[6])
    : ((f = (e) => {
        let { from: t, to: n } = e,
          r = i.steps.find((e) => {
            let { id: n } = e;
            return n === t;
          }),
          a = i.steps.find((e) => {
            let { id: t } = e;
            return t === n;
          });
        r != null && a != null && i.onNext?.({ from: r.id, to: a.id });
      }),
      (t[5] = i),
      (t[6] = f));
  let p = f,
    m = o ? `voicePicker` : `chatgpt`,
    h;
  t[7] === l
    ? (h = t[8])
    : ((h = (e) => {
        e || l();
      }),
      (t[7] = l),
      (t[8] = h));
  let _;
  t[9] !== n ||
  t[10] !== o ||
  t[11] !== l ||
  t[12] !== d ||
  t[13] !== p ||
  t[14] !== i.initial ||
  t[15] !== i.steps
    ? ((_ = (0, K.jsx)(U, {
        conversationId: n,
        focusedVoicePicker: o,
        initialStep: i.initial,
        steps: i.steps,
        onNext: p,
        onComplete: d,
        onClose: l,
      })),
      (t[9] = n),
      (t[10] = o),
      (t[11] = l),
      (t[12] = d),
      (t[13] = p),
      (t[14] = i.initial),
      (t[15] = i.steps),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  return (
    t[17] !== m || t[18] !== h || t[19] !== _
      ? ((v = (0, K.jsx)(g, {
          open: !0,
          variant: m,
          onOpenChange: h,
          children: _,
        })),
        (t[17] = m),
        (t[18] = h),
        (t[19] = _),
        (t[20] = v))
      : (v = t[20]),
    v
  );
}
function U(e) {
  let t = (0, W.c)(20),
    {
      conversationId: n,
      focusedVoicePicker: r,
      initialStep: i,
      steps: a,
      onNext: o,
      onComplete: s,
      onClose: c,
    } = e,
    [l, u] = (0, G.useState)(i),
    d;
  t[0] === l
    ? (d = t[1])
    : ((d = (e) => {
        let { id: t } = e;
        return t === l;
      }),
      (t[0] = l),
      (t[1] = d));
  let p = a.findIndex(d),
    m = a[p];
  if (m == null) throw Error(`Unknown new feature dialog step: ${l}`);
  let h;
  t[2] !== l || t[3] !== p || t[4] !== o || t[5] !== a
    ? ((h = () => {
        let e = a[p + 1];
        e != null && (o({ from: l, to: e.id }), u(e.id));
      }),
      (t[2] = l),
      (t[3] = p),
      (t[4] = o),
      (t[5] = a),
      (t[6] = h))
    : (h = t[6]);
  let g = h,
    _;
  t[7] !== c || t[8] !== s
    ? ((_ = () => {
        (s(), c());
      }),
      (t[7] = c),
      (t[8] = s),
      (t[9] = _))
    : (_ = t[9]);
  let v = _,
    y = m.Component,
    b = r ? `chatgpt` : `default`,
    x;
  t[10] !== y ||
  t[11] !== n ||
  t[12] !== l ||
  t[13] !== v ||
  t[14] !== g ||
  t[15] !== c
    ? ((x = (0, K.jsx)(y, {
        conversationId: n,
        currentStep: l,
        next: g,
        dismiss: c,
        complete: v,
      })),
      (t[10] = y),
      (t[11] = n),
      (t[12] = l),
      (t[13] = v),
      (t[14] = g),
      (t[15] = c),
      (t[16] = x))
    : (x = t[16]);
  let S;
  return (
    t[17] !== b || t[18] !== x
      ? ((S = (0, K.jsx)(f, {
          size: `viewport`,
          variant: b,
          "data-testid": `dialog-new-voice-feature`,
          children: x,
        })),
        (t[17] = b),
        (t[18] = x),
        (t[19] = S))
      : (S = t[19]),
    S
  );
}
var W, G, K;
function q() {
  return (q = e(() => {
    ((W = A()), (G = b()), M(), m(), (K = C()));
  }))();
}
function me(e) {
  let t = (0, Y.c)(47),
    { initialVoiceId: n, saveFailed: r, saving: i, voices: a, onSubmit: o } = e,
    l = d(),
    u = (0, X.useId)(),
    f = (0, X.useRef)(null),
    [p, m] = (0, X.useState)(n),
    [h, g] = (0, X.useState)(!1),
    _;
  t[0] !== p || t[1] !== a
    ? ((_ = a.find((e) => e.slug === p) ?? a[0]),
      (t[0] = p),
      (t[1] = a),
      (t[2] = _))
    : (_ = t[2]);
  let v = _,
    y,
    b;
  (t[3] === v
    ? ((y = t[4]), (b = t[5]))
    : ((y = () => {
        let e = f.current;
        if (e != null && v != null)
          return ((e.currentTime = 0), e.play().catch(J), () => e.pause());
      }),
      (b = [v]),
      (t[3] = v),
      (t[4] = y),
      (t[5] = b)),
    (0, X.useEffect)(y, b));
  let x;
  t[6] !== o || t[7] !== v
    ? ((x = (e) => {
        (e.preventDefault(), v != null && o(v.slug));
      }),
      (t[6] = o),
      (t[7] = v),
      (t[8] = x))
    : (x = t[8]);
  let C;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, Z.jsx)(S, {
        className: `text-heading-lg leading-8 font-semibold tracking-normal text-default`,
        children: (0, Z.jsx)(c, {
          id: `choose_your_voice`,
          defaultMessage: `Choose your voice`,
          description: `Short heading in the focused ChatGPT Voice picker modal, shown when a user chooses a voice. Also used as the accessible label for the group of available voice options.`,
        }),
      })),
      (t[9] = C))
    : (C = t[9]);
  let w = h ? 0.48 : 0.08,
    ee = h ? `speaking` : `listening`,
    T;
  t[10] !== w || t[11] !== ee
    ? ((T = (0, Z.jsx)(`div`, {
        className: `size-27 min-h-27 min-w-27`,
        children: (0, Z.jsx)(ne, {
          className: `size-full`,
          glowEnabled: !1,
          phase: `active`,
          placement: `center`,
          presentation: `preview`,
          previewAudioLevel: w,
          voiceActivity: ee,
        }),
      })),
      (t[10] = w),
      (t[11] = ee),
      (t[12] = T))
    : (T = t[12]);
  let E;
  t[13] === v
    ? (E = t[14])
    : ((E =
        v == null
          ? null
          : (0, Z.jsx)(`audio`, {
              ref: f,
              className: `hidden`,
              preload: `auto`,
              src: v.previewUrl,
              onEnded: () => g(!1),
              onPause: () => g(!1),
              onPlay: () => g(!0),
            })),
      (t[13] = v),
      (t[14] = E));
  let D;
  t[15] === l
    ? (D = t[16])
    : ((D = l.formatMessage({
        id: `choose_your_voice`,
        defaultMessage: `Choose your voice`,
        description: `Short heading in the focused ChatGPT Voice picker modal, shown when a user chooses a voice. Also used as the accessible label for the group of available voice options.`,
      })),
      (t[15] = l),
      (t[16] = D));
  let O;
  if (t[17] !== u || t[18] !== l || t[19] !== v?.slug || t[20] !== a) {
    let e;
    (t[22] !== u || t[23] !== l || t[24] !== v?.slug
      ? ((e = (e) =>
          (0, Z.jsxs)(
            `label`,
            {
              className: `relative block cursor-interaction rounded-3xl`,
              children: [
                (0, Z.jsx)(`input`, {
                  "aria-label": l.formatMessage(
                    {
                      id: `choose_your_voice.option_label`,
                      defaultMessage: `{voiceName} {voiceDescription}`,
                      description: `Accessible label for a voice option in the focused ChatGPT Voice picker. Includes the voice name and its short description.`,
                    },
                    { voiceDescription: e.description, voiceName: e.name },
                  ),
                  checked: e.slug === v?.slug,
                  className: `peer absolute inset-0 z-10 size-full cursor-interaction opacity-0`,
                  name: u,
                  type: `radio`,
                  value: e.slug,
                  onChange: () => m(e.slug),
                }),
                (0, Z.jsxs)(`span`, {
                  className: `flex w-full flex-col rounded-3xl border border-default bg-transparent p-5 text-start text-base leading-6 tracking-normal peer-checked:border-text peer-checked:ring-1 peer-checked:ring-text peer-checked:ring-inset peer-hover:bg-primary-ghost-hover peer-focus-visible:bg-primary-ghost-hover peer-focus-visible:outline peer-focus-visible:outline-offset-2 peer-focus-visible:outline-text/12 dark:peer-focus-visible:outline-text/16`,
                  children: [
                    (0, Z.jsx)(`span`, {
                      className: `font-semibold text-default`,
                      children: e.name,
                    }),
                    e.description
                      ? (0, Z.jsx)(`span`, {
                          className: `text-tertiary`,
                          children: e.description,
                        })
                      : null,
                  ],
                }),
              ],
            },
            e.slug,
          )),
        (t[22] = u),
        (t[23] = l),
        (t[24] = v?.slug),
        (t[25] = e))
      : (e = t[25]),
      (O = a.map(e)),
      (t[17] = u),
      (t[18] = l),
      (t[19] = v?.slug),
      (t[20] = a),
      (t[21] = O));
  } else O = t[21];
  let k;
  t[26] !== i || t[27] !== D || t[28] !== O
    ? ((k = (0, Z.jsx)(`div`, {
        role: `radiogroup`,
        "aria-label": D,
        className: `flex w-full flex-col gap-4`,
        inert: i,
        children: O,
      })),
      (t[26] = i),
      (t[27] = D),
      (t[28] = O),
      (t[29] = k))
    : (k = t[29]);
  let A;
  t[30] !== k || t[31] !== T || t[32] !== E
    ? ((A = (0, Z.jsxs)(`div`, {
        className: `flex grow flex-col items-center gap-11 text-center sm:min-w-80`,
        children: [C, T, E, k],
      })),
      (t[30] = k),
      (t[31] = T),
      (t[32] = E),
      (t[33] = A))
    : (A = t[33]);
  let j;
  t[34] === r
    ? (j = t[35])
    : ((j = r
        ? (0, Z.jsx)(`p`, {
            role: `alert`,
            className: `text-center text-sm text-secondary`,
            children: (0, Z.jsx)(c, {
              id: `chatgpt.pepper.personalization.voice.save.error`,
              defaultMessage: `We couldn’t save your voice. Try again`,
              description: `Error after saving the selected account voice fails; the user can retry`,
            }),
          })
        : null),
      (t[34] = r),
      (t[35] = j));
  let M = v == null || i,
    N;
  t[36] === v
    ? (N = t[37])
    : ((N =
        v == null
          ? (0, Z.jsx)(c, {
              id: `choose_your_voice.button_ok_disabled`,
              defaultMessage: `Select a voice`,
              description: `Short label for the disabled primary button in the focused ChatGPT Voice picker modal when no voice is available or selected. Prompts the user to select a voice before continuing.`,
            })
          : (0, Z.jsx)(c, {
              id: `choose_your_voice.button_ok`,
              defaultMessage: `Switch to {voiceName}`,
              description: `Short primary button label in the focused ChatGPT Voice picker modal. Activating the button confirms the selected voice. Placeholder {voiceName} is the display name of the selected voice, such as Rio or Lua.`,
              values: { voiceName: v.name },
            })),
      (t[36] = v),
      (t[37] = N));
  let P;
  t[38] !== i || t[39] !== M || t[40] !== N
    ? ((P = (0, Z.jsx)(s, {
        className: `w-full`,
        autoFocus: !0,
        color: `chatgptPrimary`,
        disabled: M,
        focusRing: `none`,
        loading: i,
        radius: `full`,
        size: `beaconAction`,
        type: `submit`,
        children: N,
      })),
      (t[38] = i),
      (t[39] = M),
      (t[40] = N),
      (t[41] = P))
    : (P = t[41]);
  let F;
  return (
    t[42] !== A || t[43] !== j || t[44] !== P || t[45] !== x
      ? ((F = (0, Z.jsxs)(`form`, {
          className: `relative flex w-full min-w-0 flex-col gap-8 p-6 select-none sm:p-10`,
          onSubmit: x,
          children: [A, j, P],
        })),
        (t[42] = A),
        (t[43] = j),
        (t[44] = P),
        (t[45] = x),
        (t[46] = F))
      : (F = t[46]),
    F
  );
}
function J() {}
var Y, X, Z;
function Q() {
  return (Q = e(() => {
    ((Y = A()), (X = b()), l(), u(), M(), z(), (Z = C()));
  }))();
}
function he(e) {
  return e;
}
var ge = t({ WingmanVoiceNux: () => _e });
function _e(e) {
  let t = (0, xe.c)(11),
    {
      accountId: n,
      focusedPicker: r,
      video: i,
      initialStep: a,
      onClose: o,
      onComplete: s,
    } = e,
    c = a === void 0 ? `intro` : a,
    l;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((l = { accountId: n, focusedPicker: r, video: i }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] !== c || t[5] !== o || t[6] !== s
    ? ((u = (0, $.jsx)(ve, { initialStep: c, onClose: o, onComplete: s })),
      (t[4] = c),
      (t[5] = o),
      (t[6] = s),
      (t[7] = u))
    : (u = t[7]);
  let d;
  return (
    t[8] !== l || t[9] !== u
      ? ((d = (0, $.jsx)(y, { scope: Ce, value: l, children: u })),
        (t[8] = l),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
function ve(e) {
  let t = (0, xe.c)(11),
    { initialStep: n, onClose: r, onComplete: i } = e,
    a = E(Ce),
    o;
  if (t[0] !== n || t[1] !== i || t[2] !== a) {
    let e;
    (t[4] !== i || t[5] !== a
      ? ((e = () => {
          let e = a.get(we);
          e != null && i(e);
        }),
        (t[4] = i),
        (t[5] = a),
        (t[6] = e))
      : (e = t[6]),
      (o = he({
        initial: n,
        steps: [
          { id: `intro`, Component: ye },
          { id: `picker`, Component: ye },
        ],
        onComplete: e,
      })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o));
  } else o = t[3];
  let s = o,
    c = a.value.focusedPicker != null,
    l;
  return (
    t[7] !== r || t[8] !== s || t[9] !== c
      ? ((l = (0, $.jsx)(H, {
          focusedVoicePicker: c,
          stepConfig: s,
          onClose: r,
        })),
        (t[7] = r),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function ye(e) {
  let t = (0, xe.c)(57),
    { currentStep: r, next: i, complete: a } = e,
    l = E(Ce),
    { accountId: u, focusedPicker: d, video: f } = l.value,
    p = te(_),
    { data: m } = te(k),
    h = te(N),
    g = m?.voiceMainLanguage,
    y;
  t[0] === g
    ? (y = t[1])
    : ((y = { voice_mode: `wingman`, spoken_language: g }),
      (t[0] = g),
      (t[1] = y));
  let b = d == null,
    x;
  t[2] === b ? (x = t[3]) : ((x = { enabled: b }), (t[2] = b), (t[3] = x));
  let { data: C, isError: w, refetch: T } = v(ce, y, x),
    [D, A] = (0, Se.useState)(null),
    [M, P] = (0, Se.useState)(!1),
    [F, re] = (0, Se.useState)(!1),
    ie = (0, Se.useRef)(null),
    I = d?.voices ?? C?.voices,
    L;
  t[4] !== d?.initialVoiceId || t[5] !== m?.voiceName || t[6] !== I
    ? ((L =
        I?.find((e) => e.slug === d?.initialVoiceId) ??
        I?.find((e) => e.slug === m?.voiceName) ??
        I?.[2] ??
        I?.[0]),
      (t[4] = d?.initialVoiceId),
      (t[5] = m?.voiceName),
      (t[6] = I),
      (t[7] = L))
    : (L = t[7]);
  let R = L,
    z = d == null && (w || C?.voices.length === 0),
    ue = !z && m != null && R != null,
    B;
  t[8] === h
    ? (B = t[9])
    : ((B = h.status === `allowed` && `plan` in h && ee(h.plan)),
      (t[8] = h),
      (t[9] = B));
  let V = B;
  if (p !== u) return null;
  let H;
  t[10] !== u ||
  t[11] !== a ||
  t[12] !== i ||
  t[13] !== ue ||
  t[14] !== M ||
  t[15] !== l ||
  t[16] !== D ||
  t[17] !== m ||
  t[18] !== R ||
  t[19] !== r
    ? ((H = async (e) => {
        if (!ue || M || R == null || ie.current === r) return;
        ie.current = r;
        let t = oe(l)._interactivePreConnect;
        if (r === `intro`) {
          (t.advancedVoiceDisclosure.end(),
            n(l, de, {
              voiceSessionId: l.get(ae),
              microphoneCacheHit: l.get(pe),
            }),
            t.voicePicker.start(),
            i());
          return;
        }
        let s = e ?? D ?? R.slug;
        (P(!0), re(!1));
        try {
          await le(l, u, s);
        } catch {
          ((ie.current = null), re(!0), P(!1));
          return;
        }
        l.get(_) === u &&
          o(l, _e) &&
          (t.voicePicker.end(),
          n(l, fe, {
            action: s === m.voiceName ? `kept` : `changed`,
            voice: s,
            voiceSessionId: l.get(ae),
            microphoneCacheHit: l.get(pe),
          }),
          l.set(we, s),
          a());
      }),
      (t[10] = u),
      (t[11] = a),
      (t[12] = i),
      (t[13] = ue),
      (t[14] = M),
      (t[15] = l),
      (t[16] = D),
      (t[17] = m),
      (t[18] = R),
      (t[19] = r),
      (t[20] = H))
    : (H = t[20]);
  let U = H,
    W = be;
  if (r === `picker` && d != null) {
    let e = R?.slug ?? d.initialVoiceId,
      n;
    t[21] === U
      ? (n = t[22])
      : ((n = (e) => void U(e)), (t[21] = U), (t[22] = n));
    let r;
    return (
      t[23] !== d.voices ||
      t[24] !== F ||
      t[25] !== M ||
      t[26] !== e ||
      t[27] !== n
        ? ((r = (0, $.jsx)(me, {
            initialVoiceId: e,
            saveFailed: F,
            saving: M,
            voices: d.voices,
            onSubmit: n,
          })),
          (t[23] = d.voices),
          (t[24] = F),
          (t[25] = M),
          (t[26] = e),
          (t[27] = n),
          (t[28] = r))
        : (r = t[28]),
      r
    );
  }
  let G;
  t[29] === U
    ? (G = t[30])
    : ((G = (e) => {
        (e.preventDefault(), U());
      }),
      (t[29] = U),
      (t[30] = G));
  let K;
  t[31] !== V ||
  t[32] !== M ||
  t[33] !== R ||
  t[34] !== r ||
  t[35] !== f ||
  t[36] !== I
    ? ((K =
        r === `intro`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`div`, {
                  className: `relative size-36`,
                  "aria-hidden": `true`,
                  children: (0, $.jsx)(ne, {
                    glowEnabled: !1,
                    phase: `inactive`,
                    placement: `center`,
                    presentation: `preview`,
                    voiceActivity: `listening`,
                  }),
                }),
                (0, $.jsx)(S, {
                  className: `heading-2xl`,
                  children: (0, $.jsx)(c, {
                    id: `voice_wingman_disclosure_title`,
                    defaultMessage: `Meet Voice`,
                    description: `Heading introducing ChatGPT Voice on first use`,
                  }),
                }),
                (0, $.jsxs)(`div`, {
                  className: `flex flex-col gap-6 text-start text-base text-secondary`,
                  children: [
                    (0, $.jsxs)(`div`, {
                      className: `flex items-start gap-4`,
                      children: [
                        (0, $.jsx)(j, {}),
                        (0, $.jsx)(`p`, {
                          children: (0, $.jsx)(c, {
                            id: `voice_wingman_disclosure_description_body_1`,
                            defaultMessage: `Say what's on your mind. ChatGPT listens, responds, and keeps the conversation flowing naturally.`,
                            description: `Explains natural back-and-forth conversation in the first-use Voice introduction`,
                          }),
                        }),
                      ],
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `flex items-start gap-4`,
                      children: [
                        (0, $.jsx)(O, {}),
                        (0, $.jsxs)(`p`, {
                          children: [
                            V &&
                              f &&
                              (0, $.jsx)(c, {
                                id: `voice_wingman_disclosure_description_body_2_enterprise_with_video`,
                                defaultMessage: `Audio and video recordings are saved but not used for training. <link>Learn more</link>.`,
                                description: `Enterprise audio and video recording disclosure; link opens the Voice Mode FAQ`,
                                values: { link: W },
                              }),
                            V &&
                              !f &&
                              (0, $.jsx)(c, {
                                id: `voice_wingman_disclosure_description_body_2_enterprise_no_video`,
                                defaultMessage: `Your audio recordings are saved but not used for training. <link>Learn more</link>.`,
                                description: `Enterprise audio recording disclosure; link opens the Voice Mode FAQ`,
                                values: { link: W },
                              }),
                            !V &&
                              f &&
                              (0, $.jsx)(c, {
                                id: `voice_wingman_disclosure_description_body_2_consumer_with_video`,
                                defaultMessage: `Audio and video recordings are saved, and you can delete them at any time. <link>Learn more</link>.`,
                                description: `Consumer audio and video recording disclosure; link opens the Voice Mode FAQ`,
                                values: { link: W },
                              }),
                            !V &&
                              !f &&
                              (0, $.jsx)(c, {
                                id: `voice_wingman_disclosure_description_body_2_consumer_no_video`,
                                defaultMessage: `Audio recordings are saved, and you can delete them at any time. <link>Learn more</link>.`,
                                description: `Consumer audio recording disclosure; link opens the Voice Mode FAQ`,
                                values: { link: W },
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(S, {
                  className: `sr-only`,
                  children: (0, $.jsx)(c, {
                    id: `voice_onboarding_voice_picker_title`,
                    defaultMessage: `Choose your voice`,
                    description: `Accessible heading for the first-use Voice picker`,
                  }),
                }),
                I != null &&
                  R != null &&
                  (0, $.jsx)(`div`, {
                    className: `w-full`,
                    inert: M,
                    children: (0, $.jsx)(se, {
                      autoFocusSelectedVoice: !0,
                      compactLayout: !0,
                      initialVoice: R,
                      voices: I,
                      onVoiceChange: A,
                    }),
                  }),
              ],
            })),
      (t[31] = V),
      (t[32] = M),
      (t[33] = R),
      (t[34] = r),
      (t[35] = f),
      (t[36] = I),
      (t[37] = K))
    : (K = t[37]);
  let q;
  t[38] !== T || t[39] !== z
    ? ((q =
        z &&
        (0, $.jsx)(s, {
          color: `secondary`,
          type: `button`,
          onClick: () => void T(),
          children: (0, $.jsx)(c, {
            id: `voiceIntroduction.retryVoices`,
            defaultMessage: `Retry loading voices`,
            description: `Retries a failed or empty voice catalog request in the first-use Voice introduction`,
          }),
        })),
      (t[38] = T),
      (t[39] = z),
      (t[40] = q))
    : (q = t[40]);
  let J;
  t[41] === F
    ? (J = t[42])
    : ((J =
        F &&
        (0, $.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-secondary`,
          children: (0, $.jsx)(c, {
            id: `chatgpt.pepper.personalization.voice.save.error`,
            defaultMessage: `We couldn’t save your voice. Try again`,
            description: `Error after saving the selected account voice fails; the user can retry`,
          }),
        })),
      (t[41] = F),
      (t[42] = J));
  let Y = !ue || M,
    X;
  t[43] === r
    ? (X = t[44])
    : ((X =
        r === `intro`
          ? (0, $.jsx)(c, {
              id: `wingmanVoiceNux.continue`,
              defaultMessage: `Continue`,
              description: `Advances from the Voice introduction to voice selection`,
            })
          : (0, $.jsx)(c, {
              id: `wingmanVoiceNux.startVoice`,
              defaultMessage: `Start Voice`,
              description: `Saves the selected voice and starts the Voice session`,
            })),
      (t[43] = r),
      (t[44] = X));
  let Z;
  t[45] !== M || t[46] !== Y || t[47] !== X
    ? ((Z = (0, $.jsx)(s, {
        className: `w-full`,
        type: `submit`,
        color: `primary`,
        radius: `full`,
        size: `panelAction`,
        disabled: Y,
        loading: M,
        children: X,
      })),
      (t[45] = M),
      (t[46] = Y),
      (t[47] = X),
      (t[48] = Z))
    : (Z = t[48]);
  let Q;
  t[49] !== q || t[50] !== J || t[51] !== Z || t[52] !== K
    ? ((Q = (0, $.jsxs)(`div`, {
        className: `flex flex-col items-center gap-8 p-6 text-center`,
        children: [K, q, J, Z],
      })),
      (t[49] = q),
      (t[50] = J),
      (t[51] = Z),
      (t[52] = K),
      (t[53] = Q))
    : (Q = t[53]);
  let he;
  return (
    t[54] !== Q || t[55] !== G
      ? ((he = (0, $.jsx)(`form`, {
          className: `select-none`,
          onSubmit: G,
          children: Q,
        })),
        (t[54] = Q),
        (t[55] = G),
        (t[56] = he))
      : (he = t[56]),
    he
  );
}
function be(e) {
  return (0, $.jsx)(
    L,
    {
      appearance: `secondary`,
      initiator: `open_in_browser_bridge`,
      href: `https://help.openai.com/en/articles/8400625-voice-mode-faq#h_1f4f71399b`,
      openTarget: `external-browser`,
      underline: `always`,
      children: e,
    },
    `voice-recording-faq`,
  );
}
var xe, Se, $, Ce, we;
function Te() {
  return (Te = e(() => {
    ((xe = A()),
      B(),
      w(),
      (Se = b()),
      l(),
      D(),
      x(),
      u(),
      M(),
      I(),
      F(),
      i(),
      h(),
      z(),
      ue(),
      ie(),
      a(),
      T(),
      R(),
      re(),
      V(),
      Q(),
      q(),
      ($ = C()),
      (Ce = P(`WingmanVoiceNuxScope`, { parent: r })),
      (we = p(Ce, () => null)));
  }))();
}
export { ge as n, Te as t };
//# sourceMappingURL=wingman-voice-nux-17a6d71fdc2e.js.map
