import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BS as n,
  Bs as r,
  Bvt as i,
  FE as a,
  GJt as o,
  Gvt as s,
  IE as c,
  KJt as l,
  LE as u,
  Lg as d,
  ME as f,
  Nin as p,
  Oin as m,
  PE as h,
  QT as g,
  Qpt as _,
  RE as v,
  Rg as y,
  Rin as ee,
  UPt as b,
  VS as x,
  XT as S,
  YPt as C,
  ZRt as w,
  aS as T,
  cfn as E,
  eln as D,
  f7t as O,
  ikt as te,
  m7t as ne,
  mkt as k,
  nMt as re,
  oS as A,
  rS as j,
  sfn as M,
  tS as N,
  zs as ie,
} from "./app-shared-122c56612a72.js";
import {
  AAn as ae,
  Ju as oe,
  Kwn as P,
  jAn as se,
  mo as ce,
  po as le,
  qu as ue,
} from "./app-initial-69cd8dbddec5.js";
import { Bn as F, Un as de, Vn as fe } from "./app-primary-1a9a7a89414a.js";
import {
  i as pe,
  n as me,
  r as I,
  t as he,
} from "./inline-popover-provider-b4356dead3b5.js";
import {
  n as L,
  t as ge,
} from "./chatgpt-audio-playback-button-7b7ffd5284f2.js";
import {
  _ as _e,
  a as ve,
  b as ye,
  d as R,
  f as be,
  g as xe,
  h as Se,
  i as z,
  l as B,
  m as Ce,
  o as we,
  p as Te,
  r as Ee,
  s as De,
  t as Oe,
  u as ke,
  v as Ae,
  x as V,
} from "./language-learning-synthesis-source-627e27fcf6c8.js";
function H(e) {
  let t = (0, U.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, W.jsx)(`div`, {
          className: `relative z-0 mx-3 -mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 overflow-hidden rounded-b-3xl bg-secondary-soft-alpha px-3 pt-7 pb-2.5 text-default max-sm:mx-0 max-sm:-mt-3 max-sm:bg-transparent max-sm:px-0 max-sm:pt-4 max-sm:pb-0`,
          "data-testid": `language-learning-followup-platter`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var U, W;
function G() {
  return (G = e(() => {
    ((U = M()), (W = D()));
  }))();
}
function je(e) {
  let t = (0, Me.c)(2),
    { flashcardAction: n, variant: r } = e;
  if (n == null || (r === void 0 ? `card` : r) === `menu`) return n;
  let i;
  return (
    t[0] === n
      ? (i = t[1])
      : ((i = (0, Ne.jsx)(H, { children: n })), (t[0] = n), (t[1] = i)),
    i
  );
}
var Me, Ne;
function K() {
  return (K = e(() => {
    ((Me = M()), G(), (Ne = D()));
  }))();
}
function Pe(e) {
  let t = (0, Le.c)(16),
    { contentReferenceIndex: n, isStreaming: r, reference: i } = e,
    a = pe(),
    o;
  t[0] === i.data.content
    ? (o = t[1])
    : ((o = P(i.data.content)), (t[0] = i.data.content), (t[1] = o));
  let s = o,
    c;
  t[2] !== s || t[3] !== i.data.source_text
    ? ((c = P(i.data.source_text) ?? s),
      (t[2] = s),
      (t[3] = i.data.source_text),
      (t[4] = c))
    : (c = t[4]);
  let l = c;
  if (s == null || l == null) return null;
  if (r) {
    let e;
    return (
      t[5] === s
        ? (e = t[6])
        : ((e = (0, J.jsx)(J.Fragment, { children: s })),
          (t[5] = s),
          (t[6] = e)),
      e
    );
  }
  if (a == null) {
    let e;
    return (
      t[7] !== n || t[8] !== i
        ? ((e = (0, J.jsx)(he, {
            children: (0, J.jsx)(Pe, {
              contentReferenceIndex: n,
              isStreaming: !1,
              reference: i,
            }),
          })),
          (t[7] = n),
          (t[8] = i),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let u;
  return (
    t[10] !== s || t[11] !== n || t[12] !== a || t[13] !== i || t[14] !== l
      ? ((u = (0, J.jsx)(Fe, {
          content: s,
          contentReferenceIndex: n,
          popoverContext: a,
          reference: i,
          sourceText: l,
        })),
        (t[10] = s),
        (t[11] = n),
        (t[12] = a),
        (t[13] = i),
        (t[14] = l),
        (t[15] = u))
      : (u = t[15]),
    u
  );
}
function Fe(e) {
  let n = (0, Le.c)(190),
    {
      content: r,
      contentReferenceIndex: s,
      popoverContext: c,
      reference: l,
      sourceText: d,
    } = e,
    p = ne(o),
    m = ee(),
    h = ce(),
    g = (0, q.useId)(),
    _ = (0, q.useRef)(null),
    v = (0, q.useRef)(null),
    y = (0, q.useRef)(0),
    b = (0, q.useRef)(!1),
    x = (0, q.useRef)(null),
    S = (0, q.useRef)(!1),
    w = (0, q.useRef)(!1),
    [T, E] = (0, q.useState)(!1),
    [D, O] = (0, q.useState)(!1),
    {
      activatePopover: k,
      closePopover: A,
      isPopoverOpen: j,
      registerPopover: M,
      setPopoverHeldOpen: N,
      subscribeToPopoverOpenState: oe,
    } = c,
    se;
  n[0] !== g || n[1] !== oe
    ? ((se = (e) => oe(g, e)), (n[0] = g), (n[1] = oe), (n[2] = se))
    : (se = n[2]);
  let le = se,
    ue;
  n[3] !== j || n[4] !== g
    ? ((ue = () => j(g)), (n[3] = j), (n[4] = g), (n[5] = ue))
    : (ue = n[5]);
  let F = (0, q.useSyncExternalStore)(le, ue, Ie),
    pe;
  n[6] === l.data.speaking_tip
    ? (pe = n[7])
    : ((pe = P(l.data.speaking_tip)),
      (n[6] = l.data.speaking_tip),
      (n[7] = pe));
  let me = pe,
    I = P(l.data.pronunciation_audio_text),
    he;
  n[8] === l.data.pronunciation_hint
    ? (he = n[9])
    : ((he = P(l.data.pronunciation_hint)),
      (n[8] = l.data.pronunciation_hint),
      (n[9] = he));
  let L = he,
    ye;
  n[10] === l.data.pronunciation_language
    ? (ye = n[11])
    : ((ye = P(l.data.pronunciation_language)),
      (n[10] = l.data.pronunciation_language),
      (n[11] = ye));
  let R = ye,
    z;
  n[12] === l ? (z = n[13]) : ((z = Oe(l)), (n[12] = l), (n[13] = z));
  let B = z,
    V;
  n[14] === l.data.version
    ? (V = n[15])
    : ((V = P(l.data.version)), (n[14] = l.data.version), (n[15] = V));
  let H = V,
    U;
  n[16] === l.data.voice_practice_version
    ? (U = n[17])
    : ((U = P(l.data.voice_practice_version)),
      (n[16] = l.data.voice_practice_version),
      (n[17] = U));
  let W = U,
    G =
      s == null
        ? h?.messageId
        : (h?.contentReferenceMessageIds?.[s] ?? h?.messageId),
    Me;
  n[18] === s ? (Me = n[19]) : ((Me = re(s)), (n[18] = s), (n[19] = Me));
  let Ne = Me,
    K = l.data.add_to_flashcards_enabled === !0 && s != null && G != null,
    Pe;
  n[20] === d?.length
    ? (Pe = n[21])
    : ((Pe = re(d?.length ?? 0) ?? 0), (n[20] = d?.length), (n[21] = Pe));
  let Fe = R ?? void 0,
    Ve = H ?? void 0,
    He;
  n[22] !== G || n[23] !== Pe || n[24] !== Fe || n[25] !== Ve || n[26] !== Ne
    ? ((He = {
        contentTextLength: Pe,
        messageId: G,
        pronunciationLanguage: Fe,
        version: Ve,
        widgetReferenceIndex: Ne,
      }),
      (n[22] = G),
      (n[23] = Pe),
      (n[24] = Fe),
      (n[25] = Ve),
      (n[26] = Ne),
      (n[27] = He))
    : (He = n[27]);
  let Y = He,
    Ue = L != null,
    X;
  n[28] !== Y || n[29] !== Ue
    ? ((X = {
        ...Y,
        hasPronunciationHint: Ue,
        intent: Te.CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_PRONUNCIATION,
        surface: Re,
      }),
      (n[28] = Y),
      (n[29] = Ue),
      (n[30] = X))
    : (X = n[30]);
  let Z = X,
    We;
  n[31] !== Y || n[32] !== p
    ? ((We = (e) => {
        let n = _.current;
        if (n == null) return;
        let r = performance.now();
        (t(p, ke, {
          ...Y,
          closeReason: Be[e],
          hadAction: n.firstActionAtMs != null,
          openAction: ze[n.openAction],
          timeToFirstActionMs:
            n.firstActionAtMs == null
              ? void 0
              : re(Math.round(n.firstActionAtMs - n.openedAtMs)),
          visibleDurationMs: re(Math.round(r - n.openedAtMs)),
        }),
          (_.current = null));
      }),
      (n[31] = Y),
      (n[32] = p),
      (n[33] = We))
    : (We = n[33]);
  let Ge = We,
    Ke;
  n[34] !== Y || n[35] !== p
    ? ((Ke = (e) => {
        _.current ??
          ((_.current = {
            firstActionAtMs: null,
            openAction: e,
            openedAtMs: performance.now(),
          }),
          t(p, be, { ...Y, openAction: ze[e] }));
      }),
      (n[34] = Y),
      (n[35] = p),
      (n[36] = Ke))
    : (Ke = n[36]);
  let qe = Ke,
    Q;
  n[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Q = () => {
        let e = _.current;
        e != null &&
          e.firstActionAtMs == null &&
          (e.firstActionAtMs = performance.now());
      }),
      (n[37] = Q))
    : (Q = n[37]);
  let $ = Q,
    Je;
  n[38] !== Z ||
  n[39] !== K ||
  n[40] !== l.data.continue_in_voice_enabled ||
  n[41] !== p ||
  n[42] !== W
    ? ((Je = () => {
        S.current ||
          ((S.current = !0),
          t(p, Ae, {
            ...Z,
            hasAddToFlashcardsAction: K,
            hasPracticeInVoiceAction: l.data.continue_in_voice_enabled === !0,
            voicePracticeVersion: W ?? void 0,
          }));
      }),
      (n[38] = Z),
      (n[39] = K),
      (n[40] = l.data.continue_in_voice_enabled),
      (n[41] = p),
      (n[42] = W),
      (n[43] = Je))
    : (Je = n[43]);
  let Ye;
  (n[44] !== Z ||
  n[45] !== r ||
  n[46] !== K ||
  n[47] !== l.data.continue_in_voice_enabled ||
  n[48] !== p ||
  n[49] !== d ||
  n[50] !== W
    ? ((Ye = [Z, r, K, l.data.continue_in_voice_enabled, p, d, W]),
      (n[44] = Z),
      (n[45] = r),
      (n[46] = K),
      (n[47] = l.data.continue_in_voice_enabled),
      (n[48] = p),
      (n[49] = d),
      (n[50] = W),
      (n[51] = Ye))
    : (Ye = n[51]),
    (0, q.useEffect)(Je, Ye));
  let Xe, Ze;
  (n[52] !== Z || n[53] !== K || n[54] !== F || n[55] !== p
    ? ((Xe = () => {
        F && K && !w.current && ((w.current = !0), t(p, ve, Z));
      }),
      (Ze = [Z, K, F, p]),
      (n[52] = Z),
      (n[53] = K),
      (n[54] = F),
      (n[55] = p),
      (n[56] = Xe),
      (n[57] = Ze))
    : ((Xe = n[56]), (Ze = n[57])),
    (0, q.useEffect)(Xe, Ze));
  let Qe, $e;
  (n[58] !== Ge || n[59] !== p
    ? ((Qe = () => () => {
        (_.current != null && Ge(`unmounted`), b.current && fe(p));
      }),
      ($e = [Ge, p]),
      (n[58] = Ge),
      (n[59] = p),
      (n[60] = Qe),
      (n[61] = $e))
    : ((Qe = n[60]), ($e = n[61])),
    (0, q.useEffect)(Qe, $e));
  let et;
  n[62] === m
    ? (et = n[63])
    : ((et = m.formatMessage({
        id: `codex.chatgpt.contentReferences.pronunciation.audio.error`,
        defaultMessage: `Unable to play pronunciation audio`,
        description: `Error toast shown in Codex when a ChatGPT pronunciation widget cannot synthesize or play spoken audio for the displayed word or phrase.`,
      })),
      (n[62] = m),
      (n[63] = et));
  let tt = et,
    nt;
  n[64] === m
    ? (nt = n[65])
    : ((nt = m.formatMessage({
        id: `codex.chatgpt.contentReferences.pronunciation.card.addToFlashcards`,
        defaultMessage: `Add to flashcards`,
        description: `Visible label and accessible name for a pronunciation action that saves the displayed item to flashcards`,
      })),
      (n[64] = m),
      (n[65] = nt));
  let rt = nt,
    it = `inline-pronunciation:${JSON.stringify([R, d, I, L, H])}`,
    at;
  n[66] === Z
    ? (at = n[67])
    : ((at = () => ({
        ...Z,
        isReplay: x.current?.isReplay ?? !1,
        playbackAttemptIndex: re(x.current?.attemptIndex ?? 1),
      })),
      (n[66] = Z),
      (n[67] = at));
  let ot = at,
    st;
  n[68] !== r || n[69] !== m
    ? ((st = m.formatMessage(
        {
          id: `codex.chatgpt.contentReferences.pronunciation.inline.menu`,
          defaultMessage: `Pronunciation help for {content}`,
          description: `Accessible label for the menu containing pronunciation guidance and actions.`,
        },
        { content: r },
      )),
      (n[68] = r),
      (n[69] = m),
      (n[70] = st))
    : (st = n[70]);
  let ct = st,
    lt;
  n[71] !== r || n[72] !== m
    ? ((lt = m.formatMessage(
        {
          id: `codex.chatgpt.contentReferences.pronunciation.inline.open`,
          defaultMessage: `Hear how to pronounce {content}`,
          description: `Accessible label for an inline phrase that opens pronunciation help. The content placeholder is the pronunciation text.`,
        },
        { content: r },
      )),
      (n[71] = r),
      (n[72] = m),
      (n[73] = lt))
    : (lt = n[73]);
  let ut = lt,
    dt;
  n[74] === m
    ? (dt = n[75])
    : ((dt = m.formatMessage({
        id: `codex.chatgpt.contentReferences.pronunciation.inline.play.visibleLabel`,
        defaultMessage: `Play`,
        description: `Visible label for playing inline pronunciation audio`,
      })),
      (n[74] = m),
      (n[75] = dt));
  let ft = dt,
    pt;
  n[76] === m
    ? (pt = n[77])
    : ((pt = m.formatMessage({
        id: `codex.chatgpt.contentReferences.pronunciation.inline.stop.visibleLabel`,
        defaultMessage: `Stop`,
        description: `Visible label for stopping inline pronunciation audio`,
      })),
      (n[76] = m),
      (n[77] = pt));
  let mt = pt,
    ht;
  n[78] === me
    ? (ht = n[79])
    : ((ht =
        me == null
          ? null
          : (0, J.jsx)(`div`, {
              className: `px-3 py-2.5 text-sm leading-5 break-words whitespace-normal`,
              dir: `auto`,
              children: me,
            })),
      (n[78] = me),
      (n[79] = ht));
  let gt = me == null ? `p-1` : `border-t border-default p-1`,
    _t;
  n[80] !== ft || n[81] !== mt
    ? ((_t = { loading: ft, play: ft, stop: mt }),
      (n[80] = ft),
      (n[81] = mt),
      (n[82] = _t))
    : (_t = n[82]);
  let vt, yt;
  n[83] !== ot || n[84] !== p
    ? ((vt = (e, n) => {
        t(p, Ce, {
          ...ot(),
          errorCode: e instanceof Error ? e.name : `unknown_error`,
          failureStage:
            n === `request`
              ? Se.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_REQUEST
              : Se.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_PLAY,
        });
      }),
      (yt = (e) => {
        ((b.current = e !== `idle`),
          e === `loading`
            ? ((y.current += 1),
              (x.current = {
                attemptIndex: y.current,
                isReplay: y.current > 1,
              }),
              t(p, xe, ot()))
            : e === `playing` && t(p, _e, ot()));
      }),
      (n[83] = ot),
      (n[84] = p),
      (n[85] = vt),
      (n[86] = yt))
    : ((vt = n[85]), (yt = n[86]));
  let bt;
  n[87] !== I ||
  n[88] !== L ||
  n[89] !== R ||
  n[90] !== d ||
  n[91] !== B ||
  n[92] !== H
    ? ((bt = (e) =>
        de(
          {
            pronunciation_audio_text: I ?? void 0,
            pronunciation_hint: L ?? void 0,
            pronunciation_language: R,
            source: B,
            version: H,
            speed: 1,
            text: d,
          },
          { signal: e },
        )),
      (n[87] = I),
      (n[88] = L),
      (n[89] = R),
      (n[90] = d),
      (n[91] = B),
      (n[92] = H),
      (n[93] = bt))
    : (bt = n[93]);
  let xt;
  n[94] !== ft || n[95] !== mt
    ? ((xt = { play: ft, stop: mt }), (n[94] = ft), (n[95] = mt), (n[96] = xt))
    : (xt = n[96]);
  let St;
  n[97] !== tt ||
  n[98] !== $ ||
  n[99] !== it ||
  n[100] !== _t ||
  n[101] !== vt ||
  n[102] !== yt ||
  n[103] !== bt ||
  n[104] !== xt
    ? ((St = (0, J.jsx)(ge, {
        buttonColor: `ghostActive`,
        buttonRadius: `extraLarge`,
        buttonSize: `inline`,
        className: `w-full justify-start gap-2 px-2 py-1.5 text-base font-normal`,
        cacheAudio: !0,
        errorMessage: tt,
        iconClassName: `size-5 shrink-0`,
        labels: _t,
        onError: vt,
        onStatusChange: yt,
        onTogglePlayback: $,
        playbackId: it,
        showTooltip: !1,
        synthesizeAudio: bt,
        visibleLabels: xt,
      })),
      (n[97] = tt),
      (n[98] = $),
      (n[99] = it),
      (n[100] = _t),
      (n[101] = vt),
      (n[102] = yt),
      (n[103] = bt),
      (n[104] = xt),
      (n[105] = St))
    : (St = n[105]);
  let Ct;
  n[106] !== Z ||
  n[107] !== rt ||
  n[108] !== s ||
  n[109] !== K ||
  n[110] !== m ||
  n[111] !== D ||
  n[112] !== $ ||
  n[113] !== G ||
  n[114] !== L ||
  n[115] !== p ||
  n[116] !== d
    ? ((Ct = K
        ? (0, J.jsxs)(f, {
            "aria-busy": D || void 0,
            "aria-label": rt,
            className: `w-full justify-start gap-2 px-2 py-1.5 text-base font-normal`,
            color: `ghostActive`,
            disabled: D,
            onClick: () => {
              if (s == null || G == null || D) return;
              ($(), fe(p), t(p, we, Z));
              let e = p.get(te);
              (O(!0),
                i
                  .safePost(`/learning/flashcards/pronunciation`, {
                    additionalHeaders: {
                      ...(e == null ? {} : { "ChatGPT-Account-ID": e }),
                      "x-openai-use-sheep": `1`,
                    },
                    requestBody: {
                      pronunciation: L ?? d,
                      sourceId: `${G}:${s}`,
                      text: d,
                    },
                  })
                  .then((e) => {
                    let { libraryFileName: n } = e;
                    (t(p, De, Z),
                      p.get(C).success(
                        m.formatMessage(
                          {
                            id: `codex.chatgpt.contentReferences.pronunciation.card.addToFlashcards.success`,
                            defaultMessage: `Saved to {deckName}`,
                            description: `Toast shown after a pronunciation item is saved to a flashcard deck.`,
                          },
                          { deckName: n },
                        ),
                      ));
                  })
                  .catch((e) => {
                    p.get(C).danger(
                      (e instanceof Error ? ae(e) : null) ??
                        m.formatMessage({
                          id: `codex.chatgpt.contentReferences.pronunciation.card.addToFlashcards.error`,
                          defaultMessage: `Unable to add to flashcards`,
                          description: `Toast shown when a pronunciation item cannot be saved to flashcards`,
                        }),
                      {
                        errorAnalytics: {
                          toastId: `codex.chatgpt.contentReferences.pronunciation.card.addToFlashcards.error`,
                        },
                      },
                    );
                  })
                  .finally(() => {
                    O(!1);
                  }));
            },
            radius: `extraLarge`,
            size: `inline`,
            children: [
              (0, J.jsx)(`span`, {
                className: `flex size-5 shrink-0 items-center justify-center`,
                children: D
                  ? (0, J.jsx)(a, { as: `span`, className: `size-5` })
                  : (0, J.jsx)(u, {
                      "aria-hidden": `true`,
                      asset: ie,
                      className: `size-5`,
                    }),
              }),
              (0, J.jsx)(`span`, { "aria-hidden": `true`, children: rt }),
            ],
          })
        : null),
      (n[106] = Z),
      (n[107] = rt),
      (n[108] = s),
      (n[109] = K),
      (n[110] = m),
      (n[111] = D),
      (n[112] = $),
      (n[113] = G),
      (n[114] = L),
      (n[115] = p),
      (n[116] = d),
      (n[117] = Ct))
    : (Ct = n[117]);
  let wt;
  n[118] !== A ||
  n[119] !== s ||
  n[120] !== $ ||
  n[121] !== G ||
  n[122] !== L ||
  n[123] !== R ||
  n[124] !== l.data.continue_in_voice_enabled ||
  n[125] !== p ||
  n[126] !== d ||
  n[127] !== h ||
  n[128] !== H ||
  n[129] !== W
    ? ((wt =
        l.data.continue_in_voice_enabled === !0 && h != null && G != null
          ? {
              contentReferenceIndex: s,
              conversationId: h.conversationId,
              hasPronunciationHint: L != null,
              isTemporarilyDisabled: h.isStreaming,
              messageId: G,
              onBeforeStart: () => {
                ($(), E(!1), fe(p), A(`action_launch`));
              },
              pronunciationLanguage: R,
              speakableText: d,
              surface: Re,
              version: H,
              voicePracticeVersion: W,
            }
          : null),
      (n[118] = A),
      (n[119] = s),
      (n[120] = $),
      (n[121] = G),
      (n[122] = L),
      (n[123] = R),
      (n[124] = l.data.continue_in_voice_enabled),
      (n[125] = p),
      (n[126] = d),
      (n[127] = h),
      (n[128] = H),
      (n[129] = W),
      (n[130] = wt))
    : (wt = n[130]);
  let Tt;
  n[131] !== Ct || n[132] !== wt
    ? ((Tt = (0, J.jsx)(je, {
        variant: `menu`,
        flashcardAction: Ct,
        voiceAction: wt,
      })),
      (n[131] = Ct),
      (n[132] = wt),
      (n[133] = Tt))
    : (Tt = n[133]);
  let Et;
  n[134] !== s ||
  n[135] !== T ||
  n[136] !== $ ||
  n[137] !== L ||
  n[138] !== R ||
  n[139] !== d ||
  n[140] !== H
    ? ((Et =
        s == null
          ? null
          : (0, J.jsx)(Ee, {
              intent: `pronunciation`,
              contentReferenceIndex: s,
              contentTextLength: d.length,
              hasPronunciationHint: L != null,
              isOpen: T,
              onBeforeOpen: $,
              onOpenChange: E,
              playbackSpeed: 1,
              pronunciationLanguage: R,
              surface: Re,
              variant: `menu`,
              version: H,
            })),
      (n[134] = s),
      (n[135] = T),
      (n[136] = $),
      (n[137] = L),
      (n[138] = R),
      (n[139] = d),
      (n[140] = H),
      (n[141] = Et))
    : (Et = n[141]);
  let Dt;
  n[142] !== gt || n[143] !== St || n[144] !== Tt || n[145] !== Et
    ? ((Dt = (0, J.jsxs)(`div`, { className: gt, children: [St, Tt, Et] })),
      (n[142] = gt),
      (n[143] = St),
      (n[144] = Tt),
      (n[145] = Et),
      (n[146] = Dt))
    : (Dt = n[146]);
  let Ot;
  n[147] !== ht || n[148] !== Dt
    ? ((Ot = (0, J.jsxs)(J.Fragment, { children: [ht, Dt] })),
      (n[147] = ht),
      (n[148] = Dt),
      (n[149] = Ot))
    : (Ot = n[149]);
  let kt = Ot,
    At,
    jt;
  (n[150] !== Ge ||
  n[151] !== qe ||
  n[152] !== ct ||
  n[153] !== kt ||
  n[154] !== g ||
  n[155] !== M
    ? ((At = () =>
        M({
          ariaLabel: ct,
          content: kt,
          onClose: Ge,
          onOpen: qe,
          popoverId: g,
        })),
      (jt = [Ge, qe, ct, kt, g, M]),
      (n[150] = Ge),
      (n[151] = qe),
      (n[152] = ct),
      (n[153] = kt),
      (n[154] = g),
      (n[155] = M),
      (n[156] = At),
      (n[157] = jt))
    : ((At = n[156]), (jt = n[157])),
    (0, q.useEffect)(At, jt));
  let Mt, Nt;
  (n[158] !== T || n[159] !== g || n[160] !== N
    ? ((Mt = () => (
        N(g, T),
        () => {
          N(g, !1);
        }
      )),
      (Nt = [T, g, N]),
      (n[158] = T),
      (n[159] = g),
      (n[160] = N),
      (n[161] = Mt),
      (n[162] = Nt))
    : ((Mt = n[161]), (Nt = n[162])),
    (0, q.useEffect)(Mt, Nt));
  let Pt;
  n[163] !== k || n[164] !== A || n[165] !== F || n[166] !== g
    ? ((Pt = (e) => {
        let t = e.detail === 0,
          n = v.current;
        if (((v.current = null), F))
          (t || n === `touch`) && A(`trigger_toggle`);
        else {
          let r = `click`;
          (t ? (r = `focus`) : n === `touch` && (r = `touch`),
            k(g, e.currentTarget, r));
        }
      }),
      (n[163] = k),
      (n[164] = A),
      (n[165] = F),
      (n[166] = g),
      (n[167] = Pt))
    : (Pt = n[167]);
  let Ft;
  n[168] !== k || n[169] !== g
    ? ((Ft = (e) => {
        k(g, e.currentTarget, `focus`);
      }),
      (n[168] = k),
      (n[169] = g),
      (n[170] = Ft))
    : (Ft = n[170]);
  let It;
  n[171] !== k || n[172] !== F || n[173] !== g
    ? ((It = (e) => {
        e.key === `ArrowDown` &&
          !F &&
          (e.preventDefault(), k(g, e.currentTarget, `focus`));
      }),
      (n[171] = k),
      (n[172] = F),
      (n[173] = g),
      (n[174] = It))
    : (It = n[174]);
  let Lt;
  n[175] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Lt = (e) => {
        v.current = e.pointerType;
      }),
      (n[175] = Lt))
    : (Lt = n[175]);
  let Rt, zt;
  n[176] !== k || n[177] !== g
    ? ((Rt = (e) => {
        e.pointerType !== `touch` && k(g, e.currentTarget, `hover`);
      }),
      (zt = (e) => {
        e.pointerType !== `touch` && k(g, e.currentTarget, `hover`);
      }),
      (n[176] = k),
      (n[177] = g),
      (n[178] = Rt),
      (n[179] = zt))
    : ((Rt = n[178]), (zt = n[179]));
  let Bt;
  return (
    n[180] !== ut ||
    n[181] !== r ||
    n[182] !== F ||
    n[183] !== g ||
    n[184] !== Pt ||
    n[185] !== Ft ||
    n[186] !== It ||
    n[187] !== Rt ||
    n[188] !== zt
      ? ((Bt = (0, J.jsx)(`button`, {
          "aria-expanded": F,
          "aria-haspopup": `dialog`,
          "aria-label": ut,
          className: `font-inherit inline cursor-interaction rounded-xs border-0 bg-transparent p-0 text-start align-baseline text-inherit underline decoration-dotted underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2`,
          "data-inline-pronunciation-trigger": g,
          "data-testid": `inline-pronunciation-anchor`,
          dir: `auto`,
          type: `button`,
          onClick: Pt,
          onFocus: Ft,
          onKeyDown: It,
          onPointerDown: Lt,
          onPointerEnter: Rt,
          onPointerMove: zt,
          children: r,
        })),
        (n[180] = ut),
        (n[181] = r),
        (n[182] = F),
        (n[183] = g),
        (n[184] = Pt),
        (n[185] = Ft),
        (n[186] = It),
        (n[187] = Rt),
        (n[188] = zt),
        (n[189] = Bt))
      : (Bt = n[189]),
    Bt
  );
}
function Ie() {
  return !1;
}
var Le, q, J, Re, ze, Be;
function Ve() {
  return (Ve = e(() => {
    ((Le = M()),
      _(),
      V(),
      r(),
      O(),
      (q = E()),
      m(),
      k(),
      se(),
      L(),
      F(),
      s(),
      le(),
      h(),
      v(),
      c(),
      b(),
      w(),
      l(),
      z(),
      K(),
      I(),
      me(),
      (J = D()),
      (Re = ye.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_INLINE_POPOVER),
      (ze = {
        click:
          R.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_CLICK,
        focus:
          R.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_FOCUS,
        hover:
          R.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_HOVER,
        touch:
          R.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_OPEN_ACTION_TOUCH,
      }),
      (Be = {
        action_launch:
          B.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_ACTION_LAUNCH,
        escape:
          B.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_ESCAPE,
        other_popover_opened:
          B.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_OTHER_POPOVER_OPENED,
        outside_press:
          B.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_OUTSIDE_PRESS,
        page_hidden:
          B.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_PAGE_HIDDEN,
        pointer_exit:
          B.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_POINTER_EXIT,
        trigger_toggle:
          B.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_TRIGGER_TOGGLE,
        unmounted:
          B.CHATGPT_LANGUAGE_LEARNING_BLOCK_INLINE_POPOVER_CLOSE_REASON_UNMOUNTED,
      }));
  }))();
}
function He(e) {
  let t = (0, Y.c)(28),
    { onChange: n, value: r } = e,
    i = ee(),
    [a, o] = (0, Ue.useState)(!1),
    s,
    c;
  t[0] !== i || t[1] !== r
    ? ((s = Z.find((e) => e.value === r) ?? Z[2]),
      (c = i.formatMessage(
        {
          id: `codex.chatgpt.contentReferences.pronunciation.card.playbackSpeed.ariaLabel`,
          defaultMessage: `Playback speed: {speed}`,
          description: `Accessible label for the compact playback-speed button in a ChatGPT pronunciation card shown in Codex. Placeholder {speed} is the currently selected visible multiplier, such as ½×, 1×, or 2×, and must be preserved verbatim.`,
        },
        { speed: s.label },
      )),
      (t[0] = i),
      (t[1] = r),
      (t[2] = s),
      (t[3] = c))
    : ((s = t[2]), (c = t[3]));
  let l = c,
    u;
  t[4] === s.label
    ? (u = t[5])
    : ((u = (0, X.jsx)(`span`, { "aria-hidden": `true`, children: s.label })),
      (t[4] = s.label),
      (t[5] = u));
  let d;
  t[6] !== l || t[7] !== u
    ? ((d = (0, X.jsx)(f, {
        className: `text-sm font-normal`,
        "aria-label": l,
        color: `ghostActive`,
        size: `imageToolbar`,
        uniform: !0,
        children: u,
      })),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d))
    : (d = t[8]);
  let p;
  t[9] !== a || t[10] !== l || t[11] !== d
    ? ((p = (0, X.jsx)(T, {
        asChild: !0,
        children: (0, X.jsx)(S, {
          cloneCustomTrigger: !0,
          tooltipContent: l,
          triggerPopupOpen: a,
          children: d,
        }),
      })),
      (t[9] = a),
      (t[10] = l),
      (t[11] = d),
      (t[12] = p))
    : (p = t[12]);
  let m;
  t[13] === i
    ? (m = t[14])
    : ((m = i.formatMessage({
        id: `codex.chatgpt.contentReferences.pronunciation.card.playbackSpeed.options.ariaLabel`,
        defaultMessage: `Playback speed options`,
        description: `Accessible label for the horizontally scrollable group of pronunciation playback-speed choices in a ChatGPT language-learning card popover shown in Codex.`,
      })),
      (t[13] = i),
      (t[14] = m));
  let h;
  t[15] === n
    ? (h = t[16])
    : ((h = (e) => {
        let t = Z.find((t) => t.id === e);
        t != null && (n(t.value), o(!1));
      }),
      (t[15] = n),
      (t[16] = h));
  let g;
  t[17] === i
    ? (g = t[18])
    : ((g = Z.map((e) => ({
        id: e.id,
        label: e.label,
        ariaLabel: i.formatMessage(
          {
            id: `codex.chatgpt.contentReferences.pronunciation.card.playbackSpeed.option.ariaLabel`,
            defaultMessage: `Set playback speed to {speed}`,
            description: `Accessible label for one choice in the pronunciation playback-speed popover on a ChatGPT language-learning card shown in Codex. Placeholder {speed} is a visible multiplier such as ½×, 1×, or 2× and must be preserved verbatim.`,
          },
          { speed: e.label },
        ),
      }))),
      (t[17] = i),
      (t[18] = g));
  let _;
  t[19] !== s.id || t[20] !== m || t[21] !== h || t[22] !== g
    ? ((_ = (0, X.jsx)(j, {
        align: `end`,
        side: `top`,
        size: `content`,
        children: (0, X.jsx)(ue, {
          ariaLabel: m,
          buttonClassName: `text-sm font-normal`,
          onSelect: h,
          options: g,
          selectedColor: `composerPrimary`,
          selectedId: s.id,
          size: `imageToolbar`,
          uniform: !0,
          unselectedColor: `ghostActive`,
        }),
      })),
      (t[19] = s.id),
      (t[20] = m),
      (t[21] = h),
      (t[22] = g),
      (t[23] = _))
    : (_ = t[23]);
  let v;
  return (
    t[24] !== a || t[25] !== p || t[26] !== _
      ? ((v = (0, X.jsxs)(N, { open: a, onOpenChange: o, children: [p, _] })),
        (t[24] = a),
        (t[25] = p),
        (t[26] = _),
        (t[27] = v))
      : (v = t[27]),
    v
  );
}
var Y, Ue, X, Z;
function We() {
  return (We = e(() => {
    ((Y = M()),
      (Ue = E()),
      m(),
      h(),
      A(),
      oe(),
      g(),
      (X = D()),
      (Z = [
        { id: `one-third`, label: `⅓×`, value: 0.3333333333333333 },
        { id: `one-half`, label: `½×`, value: 0.5 },
        { id: `normal`, label: `1×`, value: 1 },
        { id: `double`, label: `2×`, value: 2 },
        { id: `triple`, label: `3×`, value: 3 },
      ]));
  }))();
}
function Ge(e) {
  let t = (0, qe.c)(62),
    { contentReferenceIndex: n, isStreaming: r, reference: i } = e,
    a = r !== void 0 && r,
    o = ee(),
    [s, c] = (0, Q.useState)(1),
    l,
    u,
    d,
    f,
    m,
    h,
    g,
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w,
    T,
    E;
  if (t[0] !== n || t[1] !== o || t[2] !== a || t[3] !== s || t[4] !== i) {
    g = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (((h = P(i.data.content)), h == null)) {
        g = null;
        break bb0;
      }
      if (i.data.presentation === `inline_anchor`) {
        let e;
        (t[22] !== n || t[23] !== a || t[24] !== i
          ? ((e = (0, $.jsx)(Pe, {
              contentReferenceIndex: n,
              isStreaming: a,
              reference: i,
            })),
            (t[22] = n),
            (t[23] = a),
            (t[24] = i),
            (t[25] = e))
          : (e = t[25]),
          (g = e));
        break bb0;
      }
      ((d = P(i.data.pronunciation_audio_text)),
        (f = P(i.data.pronunciation_hint)),
        (m = P(i.data.pronunciation_language)),
        (T = P(i.data.version)));
      let e;
      (t[26] === i.data.voice_practice_version
        ? (e = t[27])
        : ((e = P(i.data.voice_practice_version)),
          (t[26] = i.data.voice_practice_version),
          (t[27] = e)),
        (E = e),
        (u = f != null && f !== h ? `${h} (${f})` : h),
        (l = ge),
        (v = `gap-1.5`),
        (y = `composerPrimary`),
        (b = `dialog`),
        (x = !0),
        t[28] === o
          ? (S = t[29])
          : ((S = o.formatMessage({
              id: `codex.chatgpt.contentReferences.pronunciation.audio.error`,
              defaultMessage: `Unable to play pronunciation audio`,
              description: `Error toast shown in Codex when a ChatGPT pronunciation widget cannot synthesize or play spoken audio for the displayed word or phrase.`,
            })),
            (t[28] = o),
            (t[29] = S)),
        (C = `size-5 shrink-0`),
        (w = {
          loading: o.formatMessage(
            {
              id: `codex.chatgpt.contentReferences.pronunciation.card.loading.ariaLabel`,
              defaultMessage: `Loading audio for {displayText}`,
              description: `Accessible label for a ChatGPT language-learning pronunciation card in Codex while audio is loading. Placeholder {displayText} is the displayed word or phrase, optionally followed by its phonetic hint in parentheses.`,
            },
            { displayText: u },
          ),
          play: o.formatMessage(
            {
              id: `codex.chatgpt.contentReferences.pronunciation.card.play.ariaLabel`,
              defaultMessage: `Play audio for {displayText}`,
              description: `Accessible label for a ChatGPT language-learning pronunciation card in Codex. Activating it plays synthesized speech. Placeholder {displayText} is the displayed word or phrase, optionally followed by its phonetic hint in parentheses.`,
            },
            { displayText: u },
          ),
          stop: o.formatMessage(
            {
              id: `codex.chatgpt.contentReferences.pronunciation.card.stop.ariaLabel`,
              defaultMessage: `Stop audio for {displayText}`,
              description: `Accessible label for a ChatGPT language-learning pronunciation card in Codex while speech is playing. Activating it stops playback. Placeholder {displayText} is the displayed word or phrase, optionally followed by its phonetic hint in parentheses.`,
            },
            { displayText: u },
          ),
        }),
        (_ = JSON.stringify([m, h, d, f, s, T])));
    }
    ((t[0] = n),
      (t[1] = o),
      (t[2] = a),
      (t[3] = s),
      (t[4] = i),
      (t[5] = l),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f),
      (t[9] = m),
      (t[10] = h),
      (t[11] = g),
      (t[12] = _),
      (t[13] = v),
      (t[14] = y),
      (t[15] = b),
      (t[16] = x),
      (t[17] = S),
      (t[18] = C),
      (t[19] = w),
      (t[20] = T),
      (t[21] = E));
  } else
    ((l = t[5]),
      (u = t[6]),
      (d = t[7]),
      (f = t[8]),
      (m = t[9]),
      (h = t[10]),
      (g = t[11]),
      (_ = t[12]),
      (v = t[13]),
      (y = t[14]),
      (b = t[15]),
      (x = t[16]),
      (S = t[17]),
      (C = t[18]),
      (w = t[19]),
      (T = t[20]),
      (E = t[21]));
  if (g !== Symbol.for(`react.early_return_sentinel`)) return g;
  let D = `pronunciation:${_}`,
    O;
  t[30] !== s ||
  t[31] !== d ||
  t[32] !== f ||
  t[33] !== m ||
  t[34] !== i ||
  t[35] !== h ||
  t[36] !== T
    ? ((O = (e) =>
        de(
          {
            pronunciation_hint: f ?? void 0,
            pronunciation_audio_text: d ?? void 0,
            pronunciation_language: m,
            source: Oe(i),
            speed: s,
            version: T,
            text: h,
          },
          { signal: e },
        )),
      (t[30] = s),
      (t[31] = d),
      (t[32] = f),
      (t[33] = m),
      (t[34] = i),
      (t[35] = h),
      (t[36] = T),
      (t[37] = O))
    : (O = t[37]);
  let te;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = {
        play: (0, $.jsx)(p, {
          id: `codex.chatgpt.contentReferences.pronunciation.card.play.visibleLabel`,
          defaultMessage: `Play`,
          description: `Visible label on the primary button that plays pronunciation audio`,
        }),
        stop: (0, $.jsx)(p, {
          id: `codex.chatgpt.contentReferences.pronunciation.card.stop.visibleLabel`,
          defaultMessage: `Stop`,
          description: `Visible label on the primary button that stops pronunciation audio`,
        }),
      }),
      (t[38] = te))
    : (te = t[38]);
  let ne;
  t[39] !== l ||
  t[40] !== D ||
  t[41] !== O ||
  t[42] !== v ||
  t[43] !== y ||
  t[44] !== b ||
  t[45] !== x ||
  t[46] !== S ||
  t[47] !== C ||
  t[48] !== w
    ? ((ne = (0, $.jsx)(l, {
        className: v,
        buttonColor: y,
        buttonSize: b,
        cacheAudio: x,
        errorMessage: S,
        iconClassName: C,
        labels: w,
        playbackId: D,
        showTooltip: !1,
        synthesizeAudio: O,
        visibleLabels: te,
      })),
      (t[39] = l),
      (t[40] = D),
      (t[41] = O),
      (t[42] = v),
      (t[43] = y),
      (t[44] = b),
      (t[45] = x),
      (t[46] = S),
      (t[47] = C),
      (t[48] = w),
      (t[49] = ne))
    : (ne = t[49]);
  let k = ne,
    re = i.data.add_to_flashcards_enabled === !0,
    A = i.data.continue_in_voice_enabled === !0,
    j;
  return (
    t[50] !== n ||
    t[51] !== u ||
    t[52] !== k ||
    t[53] !== s ||
    t[54] !== f ||
    t[55] !== m ||
    t[56] !== h ||
    t[57] !== re ||
    t[58] !== A ||
    t[59] !== T ||
    t[60] !== E
      ? ((j = (0, $.jsx)(Ke, {
          addToFlashcardsEnabled: re,
          contentReferenceIndex: n,
          continueInVoiceEnabled: A,
          displayText: u,
          playbackButton: k,
          playbackSpeed: s,
          pronunciationHint: f,
          pronunciationLanguage: m,
          speakableText: h,
          onPlaybackSpeedChange: c,
          version: T,
          voicePracticeVersion: E,
        })),
        (t[50] = n),
        (t[51] = u),
        (t[52] = k),
        (t[53] = s),
        (t[54] = f),
        (t[55] = m),
        (t[56] = h),
        (t[57] = re),
        (t[58] = A),
        (t[59] = T),
        (t[60] = E),
        (t[61] = j))
      : (j = t[61]),
    j
  );
}
function Ke(e) {
  let r = (0, qe.c)(88),
    {
      addToFlashcardsEnabled: a,
      contentReferenceIndex: s,
      continueInVoiceEnabled: c,
      displayText: l,
      playbackButton: m,
      playbackSpeed: h,
      pronunciationHint: g,
      pronunciationLanguage: _,
      speakableText: v,
      onPlaybackSpeedChange: y,
      version: b,
      voicePracticeVersion: x,
    } = e,
    S = ne(o),
    w = ee(),
    T = ce(),
    [E, D] = (0, Q.useState)(!1),
    [O, k] = (0, Q.useState)(!1),
    A = (0, Q.useRef)(!1),
    j =
      s == null
        ? T?.messageId
        : (T?.contentReferenceMessageIds?.[s] ?? T?.messageId),
    M = a && s != null && j != null,
    N;
  r[0] === v.length
    ? (N = r[1])
    : ((N = re(v.length)), (r[0] = v.length), (r[1] = N));
  let oe = g != null,
    P = _ ?? void 0,
    se = b ?? void 0,
    le;
  r[2] === s ? (le = r[3]) : ((le = re(s)), (r[2] = s), (r[3] = le));
  let ue;
  r[4] !== j ||
  r[5] !== N ||
  r[6] !== oe ||
  r[7] !== P ||
  r[8] !== se ||
  r[9] !== le
    ? ((ue = {
        contentTextLength: N,
        hasPronunciationHint: oe,
        intent: Te.CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_PRONUNCIATION,
        messageId: j,
        pronunciationLanguage: P,
        surface: ye.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_CARD,
        version: se,
        widgetReferenceIndex: le,
      }),
      (r[4] = j),
      (r[5] = N),
      (r[6] = oe),
      (r[7] = P),
      (r[8] = se),
      (r[9] = le),
      (r[10] = ue))
    : (ue = r[10]);
  let F = ue,
    de;
  r[11] !== F || r[12] !== M || r[13] !== S
    ? ((de = function () {
        M && !A.current && ((A.current = !0), t(S, ve, F));
      }),
      (r[11] = F),
      (r[12] = M),
      (r[13] = S),
      (r[14] = de))
    : (de = r[14]);
  let pe = de,
    me = (0, Q.useEffectEvent)(pe),
    I = T?.isStreaming === !0,
    he;
  r[15] !== M || r[16] !== I || r[17] !== me
    ? ((he = () => {
        M && !I && me();
      }),
      (r[15] = M),
      (r[16] = I),
      (r[17] = me),
      (r[18] = he))
    : (he = r[18]);
  let L;
  (r[19] !== M || r[20] !== I
    ? ((L = [M, I]), (r[19] = M), (r[20] = I), (r[21] = L))
    : (L = r[21]),
    (0, Q.useEffect)(he, L));
  let ge;
  r[22] === w
    ? (ge = r[23])
    : ((ge = w.formatMessage({
        id: `codex.chatgpt.contentReferences.pronunciation.card.addToFlashcards`,
        defaultMessage: `Add to flashcards`,
        description: `Visible label and accessible name for a pronunciation-card action that saves the displayed item to flashcards`,
      })),
      (r[22] = w),
      (r[23] = ge));
  let _e = ge,
    R;
  r[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, $.jsx)(`div`, {
        className: `text-sm leading-5 font-medium text-secondary select-none`,
        children: (0, $.jsx)(p, {
          id: `codex.chatgpt.contentReferences.pronunciation.card.title`,
          defaultMessage: `Pronunciation`,
          description: `Visible header on a ChatGPT language-learning pronunciation card displayed in Codex. The card contains a word or phrase, an optional phonetic pronunciation hint, and playback controls.`,
        }),
      })),
      (r[24] = R))
    : (R = r[24]);
  let be;
  r[25] === w
    ? (be = r[26])
    : ((be = w.formatMessage({
        id: `codex.chatgpt.contentReferences.pronunciation.card.copy.ariaLabel`,
        defaultMessage: `Copy pronunciation`,
        description: `Accessible label for the icon button on a ChatGPT language-learning pronunciation card in Codex. Activating it copies the displayed word or phrase and its optional phonetic hint.`,
      })),
      (r[25] = w),
      (r[26] = be));
  let xe;
  r[27] === l
    ? (xe = r[28])
    : ((xe = (e) => {
        n(l, e);
      }),
      (r[27] = l),
      (r[28] = xe));
  let Se;
  r[29] !== be || r[30] !== xe
    ? ((Se = (0, $.jsx)(d, {
        ariaLabel: be,
        className: `shrink-0`,
        iconOnly: !0,
        onCopy: xe,
        variant: `toolbar`,
      })),
      (r[29] = be),
      (r[30] = xe),
      (r[31] = Se))
    : (Se = r[31]);
  let z;
  r[32] !== y || r[33] !== S
    ? ((z = (e) => {
        (fe(S), y(e));
      }),
      (r[32] = y),
      (r[33] = S),
      (r[34] = z))
    : (z = r[34]);
  let B;
  r[35] !== h || r[36] !== z
    ? ((B = (0, $.jsx)(He, { onChange: z, value: h })),
      (r[35] = h),
      (r[36] = z),
      (r[37] = B))
    : (B = r[37]);
  let Ce;
  r[38] !== m || r[39] !== Se || r[40] !== B
    ? ((Ce = (0, $.jsxs)(`div`, {
        className: `flex items-center`,
        children: [
          R,
          (0, $.jsxs)(`div`, {
            className: `ms-auto -me-2.5 flex shrink-0 items-center gap-1 max-sm:-me-0.5`,
            children: [Se, B, m],
          }),
        ],
      })),
      (r[38] = m),
      (r[39] = Se),
      (r[40] = B),
      (r[41] = Ce))
    : (Ce = r[41]);
  let Oe;
  r[42] === v
    ? (Oe = r[43])
    : ((Oe = (0, $.jsx)(`div`, {
        className: `mt-2 min-h-7 text-lg leading-6 font-normal break-words whitespace-pre-wrap`,
        dir: `auto`,
        children: v,
      })),
      (r[42] = v),
      (r[43] = Oe));
  let ke;
  r[44] === g
    ? (ke = r[45])
    : ((ke =
        g == null
          ? null
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`div`, {
                  className: `my-3 border-t border-default`,
                }),
                (0, $.jsx)(`div`, {
                  className: `min-h-7 text-lg leading-6 font-normal whitespace-pre-wrap text-secondary`,
                  dir: `auto`,
                  children: g,
                }),
              ],
            })),
      (r[44] = g),
      (r[45] = ke));
  let Ae;
  r[46] !== Ce || r[47] !== Oe || r[48] !== ke
    ? ((Ae = (0, $.jsxs)(`div`, {
        className: `relative z-10 flex flex-col rounded-3xl border border-default bg-surface px-5 pt-2.5 pb-4 text-default max-sm:ps-4 max-sm:pe-3 max-sm:pt-2.5 max-sm:pb-3`,
        children: [Ce, Oe, ke],
      })),
      (r[46] = Ce),
      (r[47] = Oe),
      (r[48] = ke),
      (r[49] = Ae))
    : (Ae = r[49]);
  let V;
  r[50] !== _e ||
  r[51] !== s ||
  r[52] !== F ||
  r[53] !== M ||
  r[54] !== w ||
  r[55] !== O ||
  r[56] !== pe ||
  r[57] !== j ||
  r[58] !== g ||
  r[59] !== S ||
  r[60] !== v
    ? ((V = M
        ? (0, $.jsxs)(f, {
            "aria-label": _e,
            className: `gap-1.5 text-base leading-relaxed font-normal`,
            color: `ghostMuted`,
            disabled: O,
            onClick: () => {
              if (s == null || j == null || O) return;
              let e = S.get(te);
              (pe(),
                t(S, we, F),
                k(!0),
                i
                  .safePost(`/learning/flashcards/pronunciation`, {
                    additionalHeaders: {
                      ...(e == null ? {} : { "ChatGPT-Account-ID": e }),
                      "x-openai-use-sheep": `1`,
                    },
                    requestBody: {
                      pronunciation: g ?? v,
                      sourceId: `${j}:${s}`,
                      text: v,
                    },
                  })
                  .then((e) => {
                    let { libraryFileId: n, libraryFileName: r } = e;
                    (typeof n == `string` &&
                      typeof r == `string` &&
                      t(S, De, F),
                      S.get(C).success(
                        w.formatMessage(
                          {
                            id: `codex.chatgpt.contentReferences.pronunciation.card.addToFlashcards.success`,
                            defaultMessage: `Saved to {deckName}`,
                            description: `Toast shown after a pronunciation item is saved to a flashcard deck. The deckName placeholder is the visible deck name returned by ChatGPT.`,
                          },
                          { deckName: r },
                        ),
                      ));
                  })
                  .catch((e) => {
                    S.get(C).danger(
                      (e instanceof Error ? ae(e) : null) ??
                        w.formatMessage({
                          id: `codex.chatgpt.contentReferences.pronunciation.card.addToFlashcards.error`,
                          defaultMessage: `Unable to add to flashcards`,
                          description: `Toast shown when a pronunciation item cannot be saved to flashcards`,
                        }),
                      {
                        errorAnalytics: {
                          toastId: `codex.chatgpt.contentReferences.pronunciation.card.addToFlashcards.error`,
                        },
                      },
                    );
                  })
                  .finally(() => {
                    k(!1);
                  }));
            },
            size: `inline`,
            children: [
              (0, $.jsx)(u, { "aria-hidden": `true`, asset: ie }),
              (0, $.jsx)(`span`, { "aria-hidden": `true`, children: _e }),
            ],
          })
        : null),
      (r[50] = _e),
      (r[51] = s),
      (r[52] = F),
      (r[53] = M),
      (r[54] = w),
      (r[55] = O),
      (r[56] = pe),
      (r[57] = j),
      (r[58] = g),
      (r[59] = S),
      (r[60] = v),
      (r[61] = V))
    : (V = r[61]);
  let H;
  r[62] !== s ||
  r[63] !== c ||
  r[64] !== j ||
  r[65] !== g ||
  r[66] !== _ ||
  r[67] !== S ||
  r[68] !== v ||
  r[69] !== T ||
  r[70] !== b ||
  r[71] !== x
    ? ((H =
        c && T != null && j != null
          ? {
              contentReferenceIndex: s,
              conversationId: T.conversationId,
              hasPronunciationHint: g != null,
              isTemporarilyDisabled: T.isStreaming,
              messageId: j,
              onBeforeStart: () => {
                (D(!1), fe(S));
              },
              pronunciationLanguage: _,
              speakableText: v,
              surface: ye.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_CARD,
              version: b,
              voicePracticeVersion: x,
            }
          : null),
      (r[62] = s),
      (r[63] = c),
      (r[64] = j),
      (r[65] = g),
      (r[66] = _),
      (r[67] = S),
      (r[68] = v),
      (r[69] = T),
      (r[70] = b),
      (r[71] = x),
      (r[72] = H))
    : (H = r[72]);
  let U;
  r[73] !== V || r[74] !== H
    ? ((U = (0, $.jsx)(je, { flashcardAction: V, voiceAction: H })),
      (r[73] = V),
      (r[74] = H),
      (r[75] = U))
    : (U = r[75]);
  let W;
  r[76] !== s ||
  r[77] !== E ||
  r[78] !== h ||
  r[79] !== g ||
  r[80] !== _ ||
  r[81] !== v.length ||
  r[82] !== b
    ? ((W =
        s == null
          ? null
          : (0, $.jsx)(`div`, {
              className: `mt-1 flex justify-end`,
              children: (0, $.jsx)(Ee, {
                intent: `pronunciation`,
                contentReferenceIndex: s,
                contentTextLength: v.length,
                hasPronunciationHint: g != null,
                isOpen: E,
                onOpenChange: D,
                playbackSpeed: h,
                pronunciationLanguage: _,
                surface: ye.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_CARD,
                version: b,
              }),
            })),
      (r[76] = s),
      (r[77] = E),
      (r[78] = h),
      (r[79] = g),
      (r[80] = _),
      (r[81] = v.length),
      (r[82] = b),
      (r[83] = W))
    : (W = r[83]);
  let G;
  return (
    r[84] !== Ae || r[85] !== U || r[86] !== W
      ? ((G = (0, $.jsxs)(`div`, {
          className: `not-prose clear-both my-4 w-full`,
          "data-language-learning-intent": `pronunciation`,
          "data-language-learning-ui-variant": `v1-card`,
          "data-testid": `language-learning-card-surface`,
          children: [Ae, U, W],
        })),
        (r[84] = Ae),
        (r[85] = U),
        (r[86] = W),
        (r[87] = G))
      : (G = r[87]),
    G
  );
}
var qe, Q, $;
function Je() {
  return (Je = e(() => {
    ((qe = M()),
      _(),
      V(),
      r(),
      O(),
      (Q = E()),
      m(),
      k(),
      se(),
      L(),
      F(),
      s(),
      le(),
      h(),
      y(),
      v(),
      b(),
      w(),
      l(),
      x(),
      Ve(),
      z(),
      K(),
      We(),
      ($ = D()));
  }))();
}
Je();
export { Ge as ChatGptPronunciationContentReference };
//# sourceMappingURL=pronunciation-bec6fcbde853.js.map
