import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Din as n,
  GJt as r,
  GS as ee,
  Gvt as i,
  IKt as a,
  KJt as o,
  KS as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  QT as f,
  R7 as te,
  RKt as p,
  Rin as ne,
  US as re,
  WS as m,
  XT as h,
  YS as g,
  ZS as _,
  _7t as v,
  a3 as y,
  cC as b,
  cfn as x,
  eC as ie,
  eln as ae,
  f7t as S,
  i6 as oe,
  j4 as se,
  m7t as C,
  oC as ce,
  pC as w,
  sfn as T,
  tC as E,
  vtt as D,
  yet as le,
} from "./app-shared-122c56612a72.js";
import {
  Jln as ue,
  Xwn as O,
  Yln as de,
  nZt as fe,
  tZt as pe,
} from "./app-initial-69cd8dbddec5.js";
import {
  Bn as k,
  Vn as A,
  Wn as j,
  zn as me,
} from "./app-primary-1a9a7a89414a.js";
function M(e) {
  let n = (0, he.c)(36),
    { conversationId: ee, onClose: i } = e,
    a = C(r),
    o = (0, P.useId)(),
    s = v(me, o),
    [c, l] = (0, P.useState)(`podcast`),
    [u, d] = (0, P.useState)(``),
    [f, te] = (0, P.useState)(null),
    p,
    ne;
  (n[0] !== o || n[1] !== a
    ? ((p = () => () => A(a, o)),
      (ne = [a, o]),
      (n[0] = o),
      (n[1] = a),
      (n[2] = p),
      (n[3] = ne))
    : ((p = n[2]), (ne = n[3])),
    (0, P.useEffect)(p, ne));
  let re;
  n[4] !== c || n[5] !== u || n[6] !== f
    ? ((re = f?.format === c && f.instructions === u.trim()),
      (n[4] = c),
      (n[5] = u),
      (n[6] = f),
      (n[7] = re))
    : (re = n[7]);
  let m = re,
    h;
  n[8] !== ee ||
  n[9] !== c ||
  n[10] !== u ||
  n[11] !== m ||
  n[12] !== o ||
  n[13] !== s ||
  n[14] !== a ||
  n[15] !== f
    ? ((h = function (e) {
        let n = e !== void 0 && e;
        if ((A(a, o), !n && s !== `idle`)) return;
        let r =
          !n && m && f?.blob != null
            ? { ...f, failed: !1 }
            : {
                id: crypto.randomUUID(),
                format: c,
                instructions: u.trim(),
                blob: null,
                failed: !1,
              };
        (te(r),
          j(a, {
            playbackId: o,
            synthesizeAudio: async (e) =>
              r.blob ??
              t.postResponse(
                `/conversation/{conversation_id}/audio_summary/synthesize`,
                {
                  parameters: { path: { conversation_id: ee } },
                  requestBody: {
                    format: r.format,
                    custom_instructions: r.instructions || null,
                  },
                  signal: e,
                },
              ),
            onAudioBuffered: (e) =>
              te((t) => (t?.id === r.id ? { ...t, blob: e } : t)),
            onError: () =>
              te((e) => (e?.id === r.id ? { ...e, failed: !0 } : e)),
          }));
      }),
      (n[8] = ee),
      (n[9] = c),
      (n[10] = u),
      (n[11] = m),
      (n[12] = o),
      (n[13] = s),
      (n[14] = a),
      (n[15] = f),
      (n[16] = h))
    : (h = n[16]);
  let g = h,
    _;
  n[17] !== i || n[18] !== o || n[19] !== a
    ? ((_ = () => {
        (A(a, o), i());
      }),
      (n[17] = i),
      (n[18] = o),
      (n[19] = a),
      (n[20] = _))
    : (_ = n[20]);
  let y, b;
  n[21] === g
    ? ((y = n[22]), (b = n[23]))
    : ((y = () => g()),
      (b = () => g(!0)),
      (n[21] = g),
      (n[22] = y),
      (n[23] = b));
  let x;
  n[24] !== m || n[25] !== f
    ? ((x = () => {
        if (!m || f?.blob == null) return;
        let e = f.blob.type,
          t = `aac`;
        (e.includes(`mpeg`)
          ? (t = `mp3`)
          : e.includes(`ogg`)
            ? (t = `ogg`)
            : e.includes(`wav`) && (t = `wav`),
          O(f.blob, `chatgpt_audio_summary.${t}`));
      }),
      (n[24] = m),
      (n[25] = f),
      (n[26] = x))
    : (x = n[26]);
  let ie;
  return (
    n[27] !== c ||
    n[28] !== u ||
    n[29] !== s ||
    n[30] !== f ||
    n[31] !== _ ||
    n[32] !== y ||
    n[33] !== b ||
    n[34] !== x
      ? ((ie = (0, F.jsx)(N, {
          format: c,
          instructions: u,
          playbackStatus: s,
          summary: f,
          onClose: _,
          onFormatChange: l,
          onInstructionsChange: d,
          onPlay: y,
          onRegenerate: b,
          onDownload: x,
        })),
        (n[27] = c),
        (n[28] = u),
        (n[29] = s),
        (n[30] = f),
        (n[31] = _),
        (n[32] = y),
        (n[33] = b),
        (n[34] = x),
        (n[35] = ie))
      : (ie = n[35]),
    ie
  );
}
function N(e) {
  let t = (0, he.c)(80),
    {
      format: n,
      instructions: r,
      playbackStatus: i,
      summary: a,
      onClose: o,
      onFormatChange: u,
      onInstructionsChange: d,
      onPlay: f,
      onRegenerate: p,
      onDownload: g,
    } = e,
    v = ne(),
    x = (0, P.useId)(),
    ae;
  t[0] !== n || t[1] !== r || t[2] !== a
    ? ((ae = a?.format === n && a.instructions === r.trim()),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = ae))
    : (ae = t[3]);
  let S = ae,
    C = i === `loading`,
    w = i === `playing`,
    T = I.play;
  C || w
    ? (T = I.stop)
    : S && a?.failed
      ? (T = I.retry)
      : S && a?.blob != null
        ? (T = I.replay)
        : a != null && (T = I.playNew);
  let E;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = { "aria-describedby": void 0 }), (t[4] = E))
    : (E = t[4]);
  let D;
  t[5] === o
    ? (D = t[6])
    : ((D = (e) => {
        e || o();
      }),
      (t[5] = o),
      (t[6] = D));
  let O;
  t[7] === f
    ? (O = t[8])
    : ((O = (e) => {
        (e.preventDefault(), f());
      }),
      (t[7] = f),
      (t[8] = O));
  let de;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, F.jsx)(ee, {
        title: (0, F.jsx)(ie, { children: (0, F.jsx)(l, { ...I.title }) }),
      })),
      (t[9] = de))
    : (de = t[9]);
  let fe;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (0, F.jsx)(l, { ...I.format })), (t[10] = fe))
    : (fe = t[10]);
  let k;
  t[11] === x
    ? (k = t[12])
    : ((k = (0, F.jsx)(`span`, {
        id: x,
        className: `text-sm font-medium`,
        children: fe,
      })),
      (t[11] = x),
      (t[12] = k));
  let A;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, F.jsx)(`span`, {
        className: `text-xs text-secondary`,
        children: (0, F.jsx)(l, { ...I.formatDescription }),
      })),
      (t[13] = A))
    : (A = t[13]);
  let j;
  t[14] === k
    ? (j = t[15])
    : ((j = (0, F.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-1 select-none`,
        children: [k, A],
      })),
      (t[14] = k),
      (t[15] = j));
  let me = ge[n],
    M;
  t[16] === me.label
    ? (M = t[17])
    : ((M = (0, F.jsx)(l, { ...me.label })), (t[16] = me.label), (t[17] = M));
  let N;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, F.jsx)(oe, {})), (t[18] = N))
    : (N = t[18]);
  let L;
  t[19] !== x || t[20] !== C || t[21] !== M
    ? ((L = (0, F.jsxs)(c, {
        color: `ghost`,
        size: `medium`,
        type: `button`,
        disabled: C,
        "aria-labelledby": x,
        children: [M, N],
      })),
      (t[19] = x),
      (t[20] = C),
      (t[21] = M),
      (t[22] = L))
    : (L = t[22]);
  let R;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = Object.entries(ge)), (t[23] = R))
    : (R = t[23]);
  let z;
  t[24] === u
    ? (z = t[25])
    : ((z = R.map((e) => {
        let [t, n] = e;
        return (0, F.jsx)(
          b.RadioItem,
          {
            value: t,
            SubText: (0, F.jsx)(l, { ...n.description }),
            onSelect: () => u(n.value),
            children: (0, F.jsx)(l, { ...n.label }),
          },
          t,
        );
      })),
      (t[24] = u),
      (t[25] = z));
  let B;
  t[26] !== n || t[27] !== z
    ? ((B = (0, F.jsx)(b.RadioGroup, { value: n, children: z })),
      (t[26] = n),
      (t[27] = z),
      (t[28] = B))
    : (B = t[28]);
  let V;
  t[29] !== L || t[30] !== B
    ? ((V = (0, F.jsx)(ce, { align: `end`, triggerButton: L, children: B })),
      (t[29] = L),
      (t[30] = B),
      (t[31] = V))
    : (V = t[31]);
  let H;
  t[32] !== V || t[33] !== j
    ? ((H = (0, F.jsx)(s, {
        spacing: `large`,
        children: (0, F.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3`,
          children: [j, V],
        }),
      })),
      (t[32] = V),
      (t[33] = j),
      (t[34] = H))
    : (H = t[34]);
  let _e;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, F.jsx)(`span`, {
        className: `text-sm font-medium select-none`,
        children: (0, F.jsx)(l, { ...I.instructions }),
      })),
      (t[35] = _e))
    : (_e = t[35]);
  let ve;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, F.jsx)(`span`, {
        className: `text-xs text-secondary select-none`,
        children: (0, F.jsx)(l, { ...I.instructionsDescription }),
      })),
      (t[36] = ve))
    : (ve = t[36]);
  let U;
  t[37] === v
    ? (U = t[38])
    : ((U = v.formatMessage(I.instructionsPlaceholder)),
      (t[37] = v),
      (t[38] = U));
  let W;
  t[39] === d
    ? (W = t[40])
    : ((W = (e) => d(e.currentTarget.value)), (t[39] = d), (t[40] = W));
  let G;
  t[41] !== r || t[42] !== C || t[43] !== U || t[44] !== W
    ? ((G = (0, F.jsx)(s, {
        spacing: `large`,
        children: (0, F.jsxs)(`label`, {
          className: `flex flex-col gap-2`,
          children: [
            _e,
            ve,
            (0, F.jsx)(ue, {
              name: `audio-summary-instructions`,
              value: r,
              maxLength: 4e3,
              rows: 5,
              disabled: C,
              placeholder: U,
              onChange: W,
            }),
          ],
        }),
      })),
      (t[41] = r),
      (t[42] = C),
      (t[43] = U),
      (t[44] = W),
      (t[45] = G))
    : (G = t[45]);
  let K;
  t[46] !== S || t[47] !== a?.failed
    ? ((K =
        S && a?.failed
          ? (0, F.jsx)(s, {
              children: (0, F.jsx)(pe, {
                type: `error`,
                role: `alert`,
                content: (0, F.jsx)(l, { ...I.error }),
              }),
            })
          : null),
      (t[46] = S),
      (t[47] = a?.failed),
      (t[48] = K))
    : (K = t[48]);
  let q;
  t[49] === C
    ? (q = t[50])
    : ((q = C
        ? (0, F.jsx)(s, {
            children: (0, F.jsx)(`span`, {
              className: `text-sm text-secondary`,
              role: `status`,
              children: (0, F.jsx)(l, { ...I.buffering }),
            }),
          })
        : null),
      (t[49] = C),
      (t[50] = q));
  let J;
  t[51] !== v ||
  t[52] !== C ||
  t[53] !== S ||
  t[54] !== g ||
  t[55] !== p ||
  t[56] !== a?.blob
    ? ((J =
        S && a?.blob != null
          ? (0, F.jsxs)(F.Fragment, {
              children: [
                (0, F.jsx)(h, {
                  tooltipContent: (0, F.jsx)(l, { ...I.regenerate }),
                  children: (0, F.jsx)(c, {
                    color: `ghost`,
                    radius: `full`,
                    size: `iconCircle`,
                    type: `button`,
                    disabled: C,
                    "aria-label": v.formatMessage(I.regenerate),
                    onClick: p,
                    children: (0, F.jsx)(y, {}),
                  }),
                }),
                (0, F.jsx)(h, {
                  tooltipContent: (0, F.jsx)(l, { ...I.download }),
                  children: (0, F.jsx)(c, {
                    color: `ghost`,
                    radius: `full`,
                    size: `iconCircle`,
                    type: `button`,
                    disabled: C,
                    "aria-label": v.formatMessage(I.download),
                    onClick: g,
                    children: (0, F.jsx)(se, {}),
                  }),
                }),
              ],
            })
          : null),
      (t[51] = v),
      (t[52] = C),
      (t[53] = S),
      (t[54] = g),
      (t[55] = p),
      (t[56] = a?.blob),
      (t[57] = J))
    : (J = t[57]);
  let ye = w || C ? `secondary` : `primary`,
    Y;
  t[58] !== C || t[59] !== w
    ? ((Y = w || C ? (0, F.jsx)(le, {}) : (0, F.jsx)(te, {})),
      (t[58] = C),
      (t[59] = w),
      (t[60] = Y))
    : (Y = t[60]);
  let X;
  t[61] === T
    ? (X = t[62])
    : ((X = (0, F.jsx)(l, { ...T })), (t[61] = T), (t[62] = X));
  let Z;
  t[63] !== ye || t[64] !== Y || t[65] !== X
    ? ((Z = (0, F.jsxs)(c, { color: ye, type: `submit`, children: [Y, X] })),
      (t[63] = ye),
      (t[64] = Y),
      (t[65] = X),
      (t[66] = Z))
    : (Z = t[66]);
  let Q;
  t[67] !== J || t[68] !== Z
    ? ((Q = (0, F.jsx)(s, {
        spacing: `large`,
        children: (0, F.jsxs)(m, { expandSingleButton: !1, children: [J, Z] }),
      })),
      (t[67] = J),
      (t[68] = Z),
      (t[69] = Q))
    : (Q = t[69]);
  let $;
  t[70] !== H ||
  t[71] !== G ||
  t[72] !== K ||
  t[73] !== q ||
  t[74] !== Q ||
  t[75] !== O
    ? (($ = (0, F.jsxs)(re, {
        as: `form`,
        size: `viewport`,
        onSubmit: O,
        children: [de, H, G, K, q, Q],
      })),
      (t[70] = H),
      (t[71] = G),
      (t[72] = K),
      (t[73] = q),
      (t[74] = Q),
      (t[75] = O),
      (t[76] = $))
    : ($ = t[76]);
  let be;
  return (
    t[77] !== D || t[78] !== $
      ? ((be = (0, F.jsx)(_, {
          open: !0,
          size: `large`,
          variant: `chatgpt`,
          contentProps: E,
          onOpenChange: D,
          children: $,
        })),
        (t[77] = D),
        (t[78] = $),
        (t[79] = be))
      : (be = t[79]),
    be
  );
}
var he, P, F, I, ge;
function L() {
  return (L = e(() => {
    ((he = T()),
      S(),
      (P = x()),
      u(),
      k(),
      i(),
      fe(),
      d(),
      E(),
      g(),
      w(),
      D(),
      de(),
      f(),
      o(),
      (F = ae()),
      (I = n({
        title: {
          id: `GizmoInformation.audioSummary`,
          defaultMessage: `Audio summary`,
          description: `Title of the dialog for listening to a generated summary of the current chat`,
        },
        format: {
          id: `GizmoInformation.audioSummary.formatLabel`,
          defaultMessage: `Audio format`,
          description: `Label for the summary presentation format picker`,
        },
        formatDescription: {
          id: `GizmoInformation.audioSummary.formatDescription`,
          defaultMessage: `Choose how the summary should be presented`,
          description: `Explains the audio summary format picker`,
        },
        podcast: {
          id: `GizmoInformation.audioSummary.podcast`,
          defaultMessage: `Podcast`,
          description: `Audio summary format: a public-radio style recap`,
        },
        podcastDescription: {
          id: `GizmoInformation.audioSummary.podcastDescription`,
          defaultMessage: `Public-radio style recap`,
          description: `Description of the Podcast summary format`,
        },
        briefing: {
          id: `GizmoInformation.audioSummary.executiveBriefing`,
          defaultMessage: `Executive briefing`,
          description: `Audio summary format focused on decisions and next steps`,
        },
        briefingDescription: {
          id: `GizmoInformation.audioSummary.executiveBriefingDescription`,
          defaultMessage: `Decisions, risks, and next steps`,
          description: `Description of the Executive briefing summary format`,
        },
        study: {
          id: `GizmoInformation.audioSummary.studyGuide`,
          defaultMessage: `Study guide`,
          description: `Audio summary format that teaches the material`,
        },
        studyDescription: {
          id: `GizmoInformation.audioSummary.studyGuideDescription`,
          defaultMessage: `Tutor-led explanation`,
          description: `Description of the Study guide summary format`,
        },
        instructions: {
          id: `GizmoInformation.audioSummary.customInstructions`,
          defaultMessage: `Content instructions`,
          description: `Label for optional instructions that steer the audio summary`,
        },
        instructionsDescription: {
          id: `GizmoInformation.audioSummary.customInstructionsDescription`,
          defaultMessage: `Add preferences for what to emphasize, skip, or adjust`,
          description: `Explains what users can enter in the summary instructions field`,
        },
        instructionsPlaceholder: {
          id: `GizmoInformation.audioSummary.customInstructionsPlaceholder`,
          defaultMessage: `For example, focus on decisions and next steps, keep it casual, or avoid implementation details`,
          description: `Example instructions in the empty audio summary text field`,
        },
        play: {
          id: `GizmoInformation.audioSummary.play`,
          defaultMessage: `Play summary`,
          description: `Generates and plays a summary of the current chat`,
        },
        playNew: {
          id: `GizmoInformation.audioSummary.playNew`,
          defaultMessage: `Play new summary`,
          description: `Generates a new summary using changed instructions or format`,
        },
        replay: {
          id: `GizmoInformation.audioSummary.replay`,
          defaultMessage: `Replay`,
          description: `Plays the completed audio summary again`,
        },
        retry: {
          id: `GizmoInformation.audioSummary.retry`,
          defaultMessage: `Retry`,
          description: `Retries a failed audio summary`,
        },
        stop: {
          id: `GizmoInformation.audioSummary.stop`,
          defaultMessage: `Stop`,
          description: `Stops generating or playing the audio summary`,
        },
        buffering: {
          id: `GizmoInformation.audioSummary.buffering`,
          defaultMessage: `Buffering`,
          description: `Status while the audio summary prepares to play`,
        },
        regenerate: {
          id: `GizmoInformation.audioSummary.regenerate`,
          defaultMessage: `Generate again`,
          description: `Generates a new summary with the same format and instructions`,
        },
        download: {
          id: `GizmoInformation.audioSummary.download`,
          defaultMessage: `Download audio`,
          description: `Downloads the completed audio summary`,
        },
        error: {
          id: `GizmoInformation.audioSummary.playbackError`,
          defaultMessage: `Couldn't play audio summary`,
          description: `Error shown when generating or playing the summary failed`,
        },
      })),
      (ge = {
        podcast: {
          value: `podcast`,
          label: I.podcast,
          description: I.podcastDescription,
        },
        executive_briefing: {
          value: `executive_briefing`,
          label: I.briefing,
          description: I.briefingDescription,
        },
        study_guide: {
          value: `study_guide`,
          label: I.study,
          description: I.studyDescription,
        },
      }));
  }))();
}
function R(e, t) {
  p(e, M, { conversationId: t });
}
function z() {
  return (z = e(() => {
    (a(), L());
  }))();
}
z();
export { R as openAudioSummaryDialog };
//# sourceMappingURL=open-944edc91bc6e.js.map
