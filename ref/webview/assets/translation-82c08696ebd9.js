const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./server.browser-23008b9ff9d8.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $un as r,
  BS as i,
  Bdn as a,
  Bvt as o,
  FE as s,
  GJt as c,
  Gdn as l,
  Gvt as u,
  Hdn as d,
  IE as f,
  KJt as p,
  LE as m,
  Lg as ee,
  Ls as h,
  ME as g,
  Nin as _,
  Oin as v,
  PE as y,
  Qpt as b,
  Qun as x,
  RE as S,
  Rdn as C,
  Rg as w,
  Rin as te,
  Rs as ne,
  Sdn as T,
  UPt as E,
  Udn as re,
  Umt as ie,
  VS as ae,
  Wmt as oe,
  YPt as se,
  ZRt as ce,
  cC as le,
  cfn as ue,
  eln as D,
  f7t as O,
  i6 as de,
  jjt as k,
  kjt as fe,
  m7t as pe,
  nMt as A,
  oC as me,
  pC as j,
  sfn as M,
  udn as N,
  vtt as he,
} from "./app-shared-122c56612a72.js";
import {
  Hbt as ge,
  Ir as _e,
  Is as ve,
  J1t as ye,
  Kbt as be,
  Kwn as P,
  Ls as F,
  Qbt as xe,
  Ubt as I,
  Zbt as Se,
  fo as Ce,
  mo as we,
  po as Te,
  q1t as Ee,
  qbt as De,
  zr as Oe,
} from "./app-initial-69cd8dbddec5.js";
import { Bn as ke, Un as Ae, Vn as je } from "./app-primary-1a9a7a89414a.js";
import {
  n as Me,
  t as Ne,
} from "./chatgpt-audio-playback-button-7b7ffd5284f2.js";
import { n as Pe, t as Fe } from "./widget-share-button-b195d8baedae.js";
import {
  _ as Ie,
  b as Le,
  c as Re,
  g as ze,
  h as Be,
  i as Ve,
  m as He,
  p as Ue,
  r as We,
  t as Ge,
  v as Ke,
  x as qe,
  y as Je,
} from "./language-learning-synthesis-source-627e27fcf6c8.js";
var Ye;
function Xe() {
  return (Xe = e(() => {
    Ye = {
      $type: `protobuf_analytics_events.v1.ChatgptTranslationBlockRendered`,
    };
  }))();
}
async function Ze(e, n) {
  let { renderToReadableStream: r } = await x(
      async () => {
        let { renderToReadableStream: e } = await import(
          `./server.browser-23008b9ff9d8.js`
        ).then((e) => t(e.default, 1));
        return { renderToReadableStream: e };
      },
      __vite__mapDeps([0, 1, 2, 3]),
      import.meta.url,
    ),
    i = await r(
      (0, L.jsx)(L.Fragment, {
        children: I(oe(e, void 0), {
          renderText: (e) => Se(e),
          components: {
            code: ({ children: e, className: t }) =>
              (0, L.jsx)(`code`, { className: t, children: e }),
            img: ({ alt: e, src: t, title: r }) =>
              n === `restricted` && t != null && De(t)
                ? (0, L.jsx)(L.Fragment, { children: e })
                : (0, L.jsx)(`img`, {
                    alt: e,
                    src: t,
                    title: r,
                    loading: `lazy`,
                  }),
          },
        }),
      }),
    );
  await i.allReady;
  let a = document.implementation.createHTMLDocument();
  a.body.innerHTML = await new Response(i).text();
  let o = Ee(a.body, { includeImages: !0 })?.htmlText;
  return new Blob([o ?? ``], { type: `text/html` });
}
var L;
function Qe() {
  return (Qe = e(() => {
    (ye(), xe(), be(), ie(), ge(), (L = D()), r());
  }))();
}
function $e(e, t, n) {
  let r = tt.safeParse(e);
  if (
    !(
      !r.success ||
      r.data.map((e) => e[1]).join(``) !== t ||
      (n != null && r.data.map((e) => e[0]).join(``) !== n)
    )
  )
    return r.data;
}
function et(e) {
  if (!Array.isArray(e)) return [];
  let t = new Map();
  for (let n of e) {
    let e = nt.safeParse(n);
    if (!e.success) continue;
    let r = (e.data.language_code ?? e.data.value)?.trim().replaceAll(`_`, `-`);
    r && !t.has(r) && t.set(r, { code: r, label: e.data.label?.trim() || r });
  }
  return [...t.values()];
}
function R(e) {
  return e.length < 2 || ![0, 1].some((t) => z(e.map((e) => e[t])))
    ? e
    : [[e.map((e) => e[0]).join(``), e.map((e) => e[1]).join(``)]];
}
function z(e) {
  let t = e.map((e) =>
      e.replace(
        /\r\n?/g,
        `
`,
      ),
    ),
    n = t.join(``);
  if (
    n !==
    e.join(``).replace(
      /\r\n?/g,
      `
`,
    )
  )
    return !0;
  let r = 0,
    i = t.slice(0, -1).map((e) => (r += e.length));
  return a(oe(n, void 0), n, 0);
  function a(e, t, n) {
    if (e.map((e) => e.raw).join(``) !== t) return !0;
    let r = n;
    for (let t of e) {
      let e = r + t.raw.length;
      if (t.type === `def`) return !0;
      let n = t.type === `paragraph` || t.type === `text`;
      if (
        (!n && t.type !== `space` && i.some((t) => r < t && t < e)) ||
        (n &&
          t.tokens != null &&
          a(
            t.tokens,
            t.type === `paragraph` && typeof t.text == `string`
              ? t.text
              : t.raw,
            r,
          ))
      )
        return !0;
      r = e;
    }
    return !1;
  }
}
var tt, nt;
function rt() {
  return (rt = e(() => {
    (N(),
      ie(),
      (tt = T(
        re([
          d().refine((e) => e.trim().length > 0),
          d().refine((e) => e.trim().length > 0),
        ]),
      ).min(1)),
      (nt = C({
        language_code: d()
          .optional()
          .catch(void 0),
        value: d()
          .optional()
          .catch(void 0),
        label: d()
          .optional()
          .catch(void 0),
      })));
  }))();
}
function it(e) {
  let t = (0, at.c)(4),
    { pairs: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = R(n).map(B)), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, H.jsx)(`div`, {
          className: `flex min-w-0 flex-col gap-4`,
          children: r,
        })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function B(e, t) {
  let [n, r] = e;
  return (0, H.jsxs)(
    `div`,
    {
      className: `flex min-w-0 flex-col gap-1`,
      children: [
        (0, H.jsx)(V, { text: r, side: `target`, index: t }, `target:${r}`),
        (0, H.jsx)(V, { text: n, side: `source`, index: t }, `source:${n}`),
      ],
    },
    t,
  );
}
function V(e) {
  let t = (0, at.c)(21),
    { text: n, side: r, index: a } = e,
    o = te(),
    s = (0, ot.useContext)(ve),
    c = (0, ot.useRef)(null),
    l;
  t[0] !== a || t[1] !== o || t[2] !== r
    ? ((l =
        r === `source`
          ? o.formatMessage(
              {
                id: `chatgpt.translation.copySourcePassage`,
                defaultMessage: `Copy original passage {number}`,
                description: `Accessible name for the button copying one original-language passage in a paired translation. Number is its one-based position.`,
              },
              { number: a + 1 },
            )
          : o.formatMessage(
              {
                id: `chatgpt.translation.copyTargetPassage`,
                defaultMessage: `Copy translated passage {number}`,
                description: `Accessible name for the button copying one translated passage in a paired translation. Number is its one-based position.`,
              },
              { number: a + 1 },
            )),
      (t[0] = a),
      (t[1] = o),
      (t[2] = r),
      (t[3] = l))
    : (l = t[3]);
  let u = l,
    d = r === `target` ? `` : void 0,
    f;
  t[4] === r
    ? (f = t[5])
    : ((f =
        r === `source`
          ? { kind: `base`, tone: `tertiary` }
          : { kind: `large` }),
      (t[4] = r),
      (t[5] = f));
  let p;
  t[6] !== s || t[7] !== f || t[8] !== n
    ? ((p = (0, H.jsx)(Oe, {
        allowWideBlocks: !1,
        externalResourcePolicy: s,
        textStyle: f,
        children: n,
      })),
      (t[6] = s),
      (t[7] = f),
      (t[8] = n),
      (t[9] = p))
    : (p = t[9]);
  let m;
  t[10] !== d || t[11] !== p
    ? ((m = (0, H.jsx)(`div`, {
        ref: c,
        className: `min-w-0 flex-1 select-text`,
        dir: `auto`,
        "data-translation-target": d,
        children: p,
      })),
      (t[10] = d),
      (t[11] = p),
      (t[12] = m))
    : (m = t[12]);
  let h;
  t[13] === n
    ? (h = t[14])
    : ((h = (e) => {
        let t = c.current == null ? void 0 : Ee(c.current)?.htmlText;
        return i({ "text/plain": n, ...(t ? { "text/html": t } : {}) }, e);
      }),
      (t[13] = n),
      (t[14] = h));
  let g;
  t[15] !== u || t[16] !== h
    ? ((g = (0, H.jsx)(`div`, {
        className: `shrink-0 opacity-0 group-focus-within/passage:opacity-100 group-hover/passage:opacity-100 pointer-coarse:opacity-100`,
        children: (0, H.jsx)(ee, {
          ariaLabel: u,
          variant: `codeBlock`,
          iconOnly: !0,
          showTooltip: !1,
          onCopy: h,
        }),
      })),
      (t[15] = u),
      (t[16] = h),
      (t[17] = g))
    : (g = t[17]);
  let _;
  return (
    t[18] !== m || t[19] !== g
      ? ((_ = (0, H.jsxs)(`div`, {
          className: `group/passage flex min-w-0 items-start gap-2 rounded-lg focus-within:bg-primary-ghost-hover hover:bg-primary-ghost-hover`,
          dir: `ltr`,
          children: [m, g],
        })),
        (t[18] = m),
        (t[19] = g),
        (t[20] = _))
      : (_ = t[20]),
    _
  );
}
var at, ot, H;
function st() {
  return (st = e(() => {
    ((at = M()), (ot = ue()), v(), w(), _e(), ye(), F(), ae(), rt(), (H = D()));
  }))();
}
function ct(e) {
  let t = (0, mt.c)(20),
    { reference: n, contentReferenceIndex: r, isStreaming: i } = e,
    a,
    o,
    s,
    c,
    l;
  if (
    t[0] !== n.data.content ||
    t[1] !== n.data.pronunciation_language ||
    t[2] !== n.data.target_language ||
    t[3] !== n.data.translation_pairs
  ) {
    l = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (
        ((o =
          n.data.pronunciation_language?.trim() ||
          n.data.target_language?.trim() ||
          null),
        (s = $e(n.data.translation_pairs, n.data.content)),
        !n.data.content.trim())
      ) {
        l = null;
        break bb0;
      }
      ((a = lt), (c = JSON.stringify([n.data.content, o, s])));
    }
    ((t[0] = n.data.content),
      (t[1] = n.data.pronunciation_language),
      (t[2] = n.data.target_language),
      (t[3] = n.data.translation_pairs),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l));
  } else ((a = t[4]), (o = t[5]), (s = t[6]), (c = t[7]), (l = t[8]));
  if (l !== Symbol.for(`react.early_return_sentinel`)) return l;
  let u;
  t[9] !== s || t[10] !== n.data.content
    ? ((u = { text: n.data.content, pairs: s }),
      (t[9] = s),
      (t[10] = n.data.content),
      (t[11] = u))
    : (u = t[11]);
  let d;
  return (
    t[12] !== a ||
    t[13] !== r ||
    t[14] !== i ||
    t[15] !== o ||
    t[16] !== n ||
    t[17] !== c ||
    t[18] !== u
      ? ((d = (0, W.jsx)(
          a,
          {
            reference: n,
            initialResult: u,
            initialLanguage: o,
            contentReferenceIndex: r,
            isStreaming: i,
          },
          c,
        )),
        (t[12] = a),
        (t[13] = r),
        (t[14] = i),
        (t[15] = o),
        (t[16] = n),
        (t[17] = c),
        (t[18] = u),
        (t[19] = d))
      : (d = t[19]),
    d
  );
}
function lt(e) {
  let t = (0, mt.c)(85),
    {
      reference: r,
      initialResult: a,
      initialLanguage: l,
      contentReferenceIndex: u,
      isStreaming: d,
    } = e,
    f = pe(c),
    p = te(),
    h = we(),
    v = (0, U.useContext)(ve),
    y = (0, U.useId)(),
    b;
  t[0] !== l || t[1] !== a
    ? ((b = { language: l, result: a }), (t[0] = l), (t[1] = a), (t[2] = b))
    : (b = t[2]);
  let [x, S] = (0, U.useState)(b),
    [C, w] = (0, U.useState)(null),
    [T, E] = (0, U.useState)(!1),
    [re, ie] = (0, U.useState)(!1),
    ae;
  t[3] !== l || t[4] !== a
    ? ((ae = new Map(l == null ? [] : [[l, a]])),
      (t[3] = l),
      (t[4] = a),
      (t[5] = ae))
    : (ae = t[5]);
  let oe = (0, U.useRef)(ae),
    ce = (0, U.useRef)(null),
    ue = (0, U.useRef)(!1),
    D = (0, U.useRef)(0),
    { result: O, language: k } = x,
    j = O.text.trim(),
    M = [`ar`, `fa`, `he`, `ur`].includes(k?.split(`-`, 1)[0] ?? ``)
      ? `rtl`
      : `auto`,
    N = `translation:${y}:${k ?? `auto`}:${j}`,
    he = et(r.data.language_options),
    ge = he.length > 1 && he.some((e) => e.code === l),
    _e = he.find((e) => e.code === (C ?? k))?.label ?? pt(k, p.locale),
    ye = Ce(h, u),
    be;
  t[6] === a.pairs
    ? (be = t[7])
    : ((be = a.pairs?.map(ft).join(``)), (t[6] = a.pairs), (t[7] = be));
  let P = be,
    F = C != null,
    xe = r.data.max_displayed_translation_pairs ?? 15,
    I = O.pairs != null && O.pairs.length <= xe ? O.pairs : void 0,
    Se = {
      contentTextLength: A(j.length) ?? 0,
      hasPronunciationHint: !1,
      intent: Ue.CHATGPT_LANGUAGE_LEARNING_BLOCK_INTENT_TRANSLATION,
      messageId: ye?.messageId,
      pronunciationLanguage: k ?? void 0,
      surface: Le.CHATGPT_LANGUAGE_LEARNING_BLOCK_SURFACE_CARD,
      version: r.data.version ?? void 0,
      widgetReferenceIndex: A(ye?.index),
    },
    Te = (0, U.useEffectEvent)(() => {
      ue.current ||
        h?.trackShownImpressions === !1 ||
        ((ue.current = !0),
        n(f, Ke, {
          ...Se,
          hasPracticeInVoiceAction: !1,
          hasAddToFlashcardsAction: !1,
        }));
    }),
    Ee;
  t[8] !== d || t[9] !== Te
    ? ((Ee = () => {
        d || Te();
      }),
      (t[8] = d),
      (t[9] = Te),
      (t[10] = Ee))
    : (Ee = t[10]);
  let De;
  (t[11] === d ? (De = t[12]) : ((De = [d]), (t[11] = d), (t[12] = De)),
    (0, U.useEffect)(Ee, De));
  let ke, Me;
  (t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = () => () => {
        ce.current?.abort();
      }),
      (Me = []),
      (t[13] = ke),
      (t[14] = Me))
    : ((ke = t[13]), (Me = t[14])),
    (0, U.useEffect)(ke, Me));
  let Pe, Ve;
  (t[15] !== N || t[16] !== f
    ? ((Pe = () => () => {
        je(f, N);
      }),
      (Ve = [f, N]),
      (t[15] = N),
      (t[16] = f),
      (t[17] = Pe),
      (t[18] = Ve))
    : ((Pe = t[17]), (Ve = t[18])),
    (0, U.useEffect)(Pe, Ve));
  let qe = function (e) {
      if (!ge || ce.current != null || e === k || l == null) return;
      (E(!1), je(f, N));
      let t = oe.current.get(e);
      if (t != null) {
        S({ language: e, result: t });
        return;
      }
      let n = new AbortController();
      ((ce.current = n),
        w(e),
        o
          .safePost(`/language-learning-block/translate`, {
            requestBody:
              P == null
                ? {
                    text: a.text.trim(),
                    sourceLanguageCode: l,
                    targetLanguageCode: e,
                  }
                : {
                    text: P,
                    experimentMode: `line_by_line`,
                    targetLanguageCode: e,
                  },
            signal: n.signal,
          })
          .then((t) => {
            if (n.signal.aborted) return;
            let r = $e(t.translationPairs, t.text, P);
            if (!t.text.trim() || (P != null && r == null))
              throw Error(`Incomplete translation`);
            let i = { text: t.text, pairs: r };
            (oe.current.set(e, i), S({ language: e, result: i }));
          })
          .catch(() => {
            n.signal.aborted ||
              f.get(se).danger(
                p.formatMessage({
                  id: `chatgpt.translation.changeLanguageError`,
                  defaultMessage: `Couldn't change the translation language. Please try again`,
                  description: `Error toast when a translation card cannot load a complete translation in the newly selected language. The previous result stays available.`,
                }),
                {
                  errorAnalytics: {
                    toastId: `chatgpt.translation.changeLanguageError`,
                  },
                },
              );
          })
          .finally(() => {
            n.signal.aborted || ((ce.current = null), w(null));
          }));
    },
    Ye;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ye = (0, W.jsx)(m, { className: `shrink-0`, asset: ne })), (t[19] = Ye))
    : (Ye = t[19]);
  let Xe = ge
      ? (0, W.jsx)(me, {
          disabled: F,
          triggerButton: (0, W.jsxs)(g, {
            "aria-label": p.formatMessage({
              id: `chatgpt.translation.language`,
              defaultMessage: `Translation language`,
              description: `Accessible name of the translation-card menu that changes the translated language or script.`,
            }),
            color: `ghost`,
            size: `compact`,
            disabled: F,
            children: [_e, (0, W.jsx)(de, {})],
          }),
          children: (0, W.jsx)(le.RadioGroup, {
            value: C ?? k ?? ``,
            onValueChange: (e) => {
              qe(e);
            },
            children: he.map(dt),
          }),
        })
      : (_e ??
        (0, W.jsx)(_, {
          id: `chatgpt.contentReferences.translation.title`,
          defaultMessage: `Translation`,
          description: `Visible title in a ChatGPT conversation translation card.`,
        })),
    L;
  t[20] === Xe
    ? (L = t[21])
    : ((L = (0, W.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2 text-sm leading-5 font-medium text-secondary select-none`,
        children: [Ye, Xe],
      })),
      (t[20] = Xe),
      (t[21] = L));
  let Qe = Ne,
    R;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => E(!1)), (t[22] = R))
    : (R = t[22]);
  let z;
  t[23] === p
    ? (z = t[24])
    : ((z = p.formatMessage({
        id: `chatgpt.translation.audio.error`,
        defaultMessage: `Unable to play translation audio`,
        description: `Toast when read-aloud audio for a translation cannot be generated or played.`,
      })),
      (t[23] = p),
      (t[24] = z));
  let tt = p.formatMessage(
      {
        id: `chatgpt.translation.audio.loading`,
        defaultMessage: `Loading audio for {text}`,
        description: `Accessible status for read-aloud on a translation card. Text is the full translated passage.`,
      },
      { text: j },
    ),
    nt = p.formatMessage(
      {
        id: `chatgpt.translation.audio.play`,
        defaultMessage: `Play audio for {text}`,
        description: `Accessible button label for reading a translation aloud. Text is the full translated passage.`,
      },
      { text: j },
    ),
    rt = p.formatMessage(
      {
        id: `chatgpt.translation.audio.stop`,
        defaultMessage: `Stop audio for {text}`,
        description: `Accessible button label for stopping translation audio. Text is the full translated passage.`,
      },
      { text: j },
    ),
    B;
  t[25] !== tt || t[26] !== nt || t[27] !== rt
    ? ((B = { loading: tt, play: nt, stop: rt }),
      (t[25] = tt),
      (t[26] = nt),
      (t[27] = rt),
      (t[28] = B))
    : (B = t[28]);
  let V;
  t[29] !== k || t[30] !== r || t[31] !== j
    ? ((V = (e) =>
        Ae(
          {
            pronunciation_language: k,
            text: j,
            speed: 1,
            source: Ge(r),
            version: r.data.version ?? void 0,
          },
          { signal: e },
        )),
      (t[29] = k),
      (t[30] = r),
      (t[31] = j),
      (t[32] = V))
    : (V = t[32]);
  let at = (e) => {
      e === `loading`
        ? ((D.current += 1),
          n(f, ze, {
            ...Se,
            playbackAttemptIndex: A(D.current),
            isReplay: D.current > 1,
          }))
        : e === `playing` &&
          n(f, Ie, {
            ...Se,
            playbackAttemptIndex: A(D.current),
            isReplay: D.current > 1,
          });
    },
    ot = (e, t) => {
      let r = Be.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_PLAY;
      (t === `request` &&
        (r =
          e instanceof fe && e.responseStatus != null
            ? Be.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_RESPONSE
            : Be.CHATGPT_LANGUAGE_LEARNING_BLOCK_PLAYBACK_FAILURE_STAGE_REQUEST),
        n(f, He, {
          ...Se,
          playbackAttemptIndex: A(D.current),
          isReplay: D.current > 1,
          failureStage: r,
          httpStatus: e instanceof fe ? A(e.responseStatus) : void 0,
          errorCode: e instanceof fe ? e.errorCode : void 0,
        }));
    },
    H;
  t[33] !== Qe ||
  t[34] !== F ||
  t[35] !== N ||
  t[36] !== R ||
  t[37] !== z ||
  t[38] !== B ||
  t[39] !== V ||
  t[40] !== at ||
  t[41] !== ot
    ? ((H = (0, W.jsx)(Qe, {
        className: `shrink-0`,
        buttonColor: `ghostActive`,
        buttonSize: `imageToolbar`,
        disabled: F,
        iconClassName: `size-5 shrink-0`,
        onTogglePlayback: R,
        errorMessage: z,
        labels: B,
        playbackId: N,
        synthesizeAudio: V,
        onStatusChange: at,
        onError: ot,
      })),
      (t[33] = Qe),
      (t[34] = F),
      (t[35] = N),
      (t[36] = R),
      (t[37] = z),
      (t[38] = B),
      (t[39] = V),
      (t[40] = at),
      (t[41] = ot),
      (t[42] = H))
    : (H = t[42]);
  let st =
      h != null &&
      u != null &&
      r.data.disable_share_button !== !0 &&
      (0, W.jsx)(Fe, {
        category: `learning_block`,
        contentReferenceIndex: u,
        disabled: F || re,
        turn: h,
        preview: (0, W.jsx)(ct, {
          reference: { ...r, data: { ...r.data, disable_share_button: !0 } },
          contentReferenceIndex: u,
          isStreaming: !1,
        }),
        translation: {
          isOriginalResult: k === l && O.text === a.text,
          onShare: () => {
            (E(!1), n(f, Je, Se));
          },
          onShareText: () => {
            (ie(!0),
              navigator
                .share({ text: j })
                .catch((e) => {
                  (e instanceof Error && e.name === `AbortError`) ||
                    f.get(se).danger(
                      p.formatMessage({
                        id: `chatgpt.translation.shareError`,
                        defaultMessage: `Couldn't share the translation. Please try again`,
                        description: `Toast shown when the device's text-sharing operation fails for a translation.`,
                      }),
                      {
                        errorAnalytics: {
                          toastId: `chatgpt.translation.shareError`,
                        },
                      },
                    );
                })
                .finally(() => ie(!1)));
          },
        },
      }),
    lt = O.text,
    G;
  t[43] === p
    ? (G = t[44])
    : ((G = p.formatMessage({
        id: `chatgpt.contentReferences.translation.copy.ariaLabel`,
        defaultMessage: `Copy translation`,
        description: `Accessible label for the button that copies the full translated result.`,
      })),
      (t[43] = p),
      (t[44] = G));
  let ht = (e) => {
      n(f, Re, Se);
      let t = Ze(j, v);
      return (t.catch(ut), i({ "text/plain": j, "text/html": t }, e));
    },
    K;
  t[45] !== F || t[46] !== O.text || t[47] !== G || t[48] !== ht
    ? ((K = (0, W.jsx)(
        ee,
        {
          ariaLabel: G,
          buttonText: !0,
          className: `shrink-0`,
          isDisabled: F,
          onCopy: ht,
          variant: `primaryAction`,
        },
        lt,
      )),
      (t[45] = F),
      (t[46] = O.text),
      (t[47] = G),
      (t[48] = ht),
      (t[49] = K))
    : (K = t[49]);
  let q;
  t[50] !== H || t[51] !== st || t[52] !== K
    ? ((q = (0, W.jsxs)(`div`, {
        className: `ms-auto -me-2.5 flex shrink-0 items-center gap-1 max-sm:-me-0.5`,
        children: [H, st, K],
      })),
      (t[50] = H),
      (t[51] = st),
      (t[52] = K),
      (t[53] = q))
    : (q = t[53]);
  let J;
  t[54] !== L || t[55] !== q
    ? ((J = (0, W.jsxs)(`div`, {
        className: `flex flex-wrap items-center`,
        children: [L, q],
      })),
      (t[54] = L),
      (t[55] = q),
      (t[56] = J))
    : (J = t[56]);
  let Y;
  t[57] === F
    ? (Y = t[58])
    : ((Y = F
        ? (0, W.jsxs)(`div`, {
            className: `flex items-center gap-2 text-secondary`,
            role: `status`,
            children: [
              (0, W.jsx)(s, {}),
              (0, W.jsx)(_, {
                id: `chatgpt.translation.changingLanguage`,
                defaultMessage: `Translating…`,
                description: `Status inside a translation card while the user switches languages or scripts.`,
              }),
            ],
          })
        : null),
      (t[57] = F),
      (t[58] = Y));
  let X;
  t[59] !== I || t[60] !== F || t[61] !== v || t[62] !== j || t[63] !== M
    ? ((X =
        !F && I == null
          ? (0, W.jsx)(`div`, {
              className: `min-w-0 select-text`,
              dir: M,
              "data-translation-target": !0,
              children: (0, W.jsx)(Oe, {
                allowWideBlocks: !1,
                direction: M,
                externalResourcePolicy: v,
                textStyle: { kind: `large` },
                children: j,
              }),
            })
          : null),
      (t[59] = I),
      (t[60] = F),
      (t[61] = v),
      (t[62] = j),
      (t[63] = M),
      (t[64] = X))
    : (X = t[64]);
  let gt;
  t[65] !== I || t[66] !== F
    ? ((gt = !F && I != null ? (0, W.jsx)(it, { pairs: I }) : null),
      (t[65] = I),
      (t[66] = F),
      (t[67] = gt))
    : (gt = t[67]);
  let _t;
  t[68] !== F || t[69] !== Y || t[70] !== X || t[71] !== gt
    ? ((_t = (0, W.jsxs)(`div`, {
        className: `mt-2 min-w-0`,
        "aria-busy": F,
        children: [Y, X, gt],
      })),
      (t[68] = F),
      (t[69] = Y),
      (t[70] = X),
      (t[71] = gt),
      (t[72] = _t))
    : (_t = t[72]);
  let vt;
  t[73] !== J || t[74] !== _t
    ? ((vt = (0, W.jsxs)(`div`, {
        className: `relative z-10 flex w-full min-w-0 flex-col rounded-3xl border border-default bg-surface px-5 pt-2.5 pb-4 text-default max-sm:ps-4 max-sm:pe-3 max-sm:pt-2.5 max-sm:pb-3`,
        children: [J, _t],
      })),
      (t[73] = J),
      (t[74] = _t),
      (t[75] = vt))
    : (vt = t[75]);
  let Z;
  t[76] !== u ||
  t[77] !== T ||
  t[78] !== k ||
  t[79] !== r.data.version ||
  t[80] !== j
    ? ((Z =
        u != null &&
        (0, W.jsx)(`div`, {
          className: `mt-1 flex justify-end`,
          children: (0, W.jsx)(We, {
            contentReferenceIndex: u,
            contentTextLength: j.length,
            hasPronunciationHint: !1,
            intent: `translation`,
            isOpen: T,
            onOpenChange: E,
            playbackSpeed: void 0,
            pronunciationLanguage: k,
            version: r.data.version ?? null,
          }),
        })),
      (t[76] = u),
      (t[77] = T),
      (t[78] = k),
      (t[79] = r.data.version),
      (t[80] = j),
      (t[81] = Z))
    : (Z = t[81]);
  let Q;
  return (
    t[82] !== vt || t[83] !== Z
      ? ((Q = (0, W.jsxs)(`div`, {
          className: `not-prose clear-both my-4 w-full min-w-0`,
          children: [vt, Z],
        })),
        (t[82] = vt),
        (t[83] = Z),
        (t[84] = Q))
      : (Q = t[84]),
    Q
  );
}
function ut() {}
function dt(e) {
  return (0, W.jsx)(le.RadioItem, { value: e.code, children: e.label }, e.code);
}
function ft(e) {
  return e[0];
}
function pt(e, t) {
  if (e == null) return null;
  try {
    return new Intl.DisplayNames([t], { type: `language` }).of(e) ?? e;
  } catch {
    return e;
  }
}
var mt, U, W;
function G() {
  return (G = e(() => {
    ((mt = M()),
      b(),
      qe(),
      h(),
      O(),
      (U = ue()),
      v(),
      Me(),
      ke(),
      u(),
      Te(),
      Pe(),
      y(),
      w(),
      j(),
      S(),
      he(),
      f(),
      E(),
      _e(),
      Qe(),
      F(),
      ce(),
      p(),
      ae(),
      k(),
      Ve(),
      st(),
      rt(),
      (W = D()));
  }))();
}
function ht(e, t) {
  let n = {};
  if (typeof e.data.metadata == `string`)
    try {
      n = a(d(), l()).parse(JSON.parse(e.data.metadata));
    } catch {}
  let r = Y.parse({ ...n, ...e.data });
  return {
    destinationLanguage: K(e.data.target_language, `en`),
    entrypoint: r.entrypoint,
    experimentVersion: r.experiment_version ?? r.version,
    messageId: t,
    sourceLanguage: K(e.data.source_language, `auto`),
    sourceTextLength: A(e.data.content.trim().length) ?? A(0),
  };
}
function K(e, t) {
  let n = e?.trim().replaceAll(`_`, `-`);
  if (!n || n.toLocaleLowerCase() === `auto`) return t;
  let r = n.toLocaleLowerCase();
  return (
    J.get(r) ?? J.get(r.replace(/[(),]/g, ` `).replace(/\s+/g, ` `).trim()) ?? n
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    (b(),
      N(),
      (q = {
        arabic: `ar`,
        bengali: `bn`,
        burmese: `my`,
        chinese: `zh-CN`,
        "chinese simplified": `zh-CN`,
        "simplified chinese": `zh-CN`,
        "chinese traditional": `zh-TW`,
        "traditional chinese": `zh-TW`,
        czech: `cs`,
        dutch: `nl`,
        english: `en`,
        farsi: `fa`,
        finnish: `fi`,
        french: `fr`,
        german: `de`,
        gujarati: `gu`,
        hausa: `ha`,
        hebrew: `he`,
        hindi: `hi`,
        hungarian: `hu`,
        igbo: `ig`,
        indonesian: `id`,
        italian: `it`,
        japanese: `ja`,
        javanese: `jv`,
        kannada: `kn`,
        kinyarwanda: `rw`,
        korean: `ko`,
        latin: `la`,
        malay: `ms`,
        malayalam: `ml`,
        marathi: `mr`,
        odia: `or`,
        persian: `fa`,
        polish: `pl`,
        portuguese: `pt-BR`,
        "portuguese brazil": `pt-BR`,
        "brazilian portuguese": `pt-BR`,
        "portuguese portugal": `pt-PT`,
        punjabi: `pa`,
        romanian: `ro`,
        russian: `ru`,
        sinhala: `si`,
        slovak: `sk`,
        spanish: `es`,
        swedish: `sv`,
        tagalog: `tl`,
        tamil: `ta`,
        telugu: `te`,
        thai: `th`,
        turkish: `tr`,
        urdu: `ur`,
        vietnamese: `vi`,
        yoruba: `yo`,
        zulu: `zu`,
        "high valyrian": `hv`,
      }),
      (J = new Map([
        ...Object.entries(q),
        ...[...Object.values(q), `zh-HK`].map((e) => [
          e.toLocaleLowerCase(),
          e,
        ]),
      ])),
      (Y = C({
        entrypoint: d()
          .min(1)
          .optional()
          .catch(void 0),
        experiment_version: d()
          .min(1)
          .optional()
          .catch(void 0),
        version: d()
          .min(1)
          .optional()
          .catch(void 0),
      })));
  }))();
}
function gt(e) {
  let t = (0, Z.c)(36),
    { contentReferenceIndex: r, isStreaming: i, reference: a } = e,
    o = pe(c),
    s = we(),
    l = (0, Q.useRef)(!1),
    u;
  t[0] !== i ||
  t[1] !== a.category ||
  t[2] !== a.data ||
  t[3] !== s?.isStreaming ||
  t[4] !== s?.trackShownImpressions
    ? ((u =
        a.category === `translation_block` &&
        a.data.content.trim().length > 0 &&
        !(i ?? s?.isStreaming) &&
        s?.trackShownImpressions !== !1),
      (t[0] = i),
      (t[1] = a.category),
      (t[2] = a.data),
      (t[3] = s?.isStreaming),
      (t[4] = s?.trackShownImpressions),
      (t[5] = u))
    : (u = t[5]);
  let d = u,
    f;
  t[6] !== r ||
  t[7] !== a ||
  t[8] !== o ||
  t[9] !== s?.contentReferenceMessageIds ||
  t[10] !== s?.messageId
    ? ((f = () => {
        if (l.current || a.category !== `translation_block`) return;
        l.current = !0;
        let e =
          (r == null ? void 0 : s?.contentReferenceMessageIds?.[r]) ??
          s?.messageId;
        n(o, Ye, ht(a, e));
      }),
      (t[6] = r),
      (t[7] = a),
      (t[8] = o),
      (t[9] = s?.contentReferenceMessageIds),
      (t[10] = s?.messageId),
      (t[11] = f))
    : (f = t[11]);
  let p = (0, Q.useEffectEvent)(f),
    m;
  t[12] !== p || t[13] !== d
    ? ((m = () => {
        d && p();
      }),
      (t[12] = p),
      (t[13] = d),
      (t[14] = m))
    : (m = t[14]);
  let ee;
  if (
    (t[15] === d ? (ee = t[16]) : ((ee = [d]), (t[15] = d), (t[16] = ee)),
    (0, Q.useEffect)(m, ee),
    a.category === `language_learning_block`)
  ) {
    let e = i ?? s?.isStreaming ?? !1,
      n;
    return (
      t[17] !== r || t[18] !== a || t[19] !== e
        ? ((n = (0, $.jsx)(ct, {
            reference: a,
            contentReferenceIndex: r,
            isStreaming: e,
          })),
          (t[17] = r),
          (t[18] = a),
          (t[19] = e),
          (t[20] = n))
        : (n = t[20]),
      n
    );
  }
  let h;
  t[21] === a.data.content
    ? (h = t[22])
    : ((h = P(a.data.content)), (t[21] = a.data.content), (t[22] = h));
  let g = h,
    _;
  t[23] === a.data.translated_text
    ? (_ = t[24])
    : ((_ = P(a.data.translated_text)),
      (t[23] = a.data.translated_text),
      (t[24] = _));
  let v = _,
    y = v ?? g;
  if (y == null) return null;
  let b;
  t[25] === a.data.source_language
    ? (b = t[26])
    : ((b = P(a.data.source_language)),
      (t[25] = a.data.source_language),
      (t[26] = b));
  let x = b,
    S;
  t[27] !== a.data.target_language || t[28] !== x || t[29] !== v
    ? ((S = v == null ? x : (P(a.data.target_language) ?? `en`)),
      (t[27] = a.data.target_language),
      (t[28] = x),
      (t[29] = v),
      (t[30] = S))
    : (S = t[30]);
  let C = S,
    w = v == null ? null : g,
    te;
  return (
    t[31] !== y || t[32] !== C || t[33] !== x || t[34] !== w
      ? ((te = (0, $.jsx)(_t, {
          displayText: y,
          pronunciationLanguage: C,
          sourceLanguage: x,
          sourceText: w,
        })),
        (t[31] = y),
        (t[32] = C),
        (t[33] = x),
        (t[34] = w),
        (t[35] = te))
      : (te = t[35]),
    te
  );
}
function _t(e) {
  let t = (0, Z.c)(46),
    {
      displayText: n,
      pronunciationLanguage: r,
      sourceLanguage: a,
      sourceText: o,
    } = e,
    s = te(),
    c;
  t[0] !== s.locale || t[1] !== a
    ? ((c = vt(a, s.locale)), (t[0] = s.locale), (t[1] = a), (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2 text-sm font-medium text-secondary`,
        children: [
          (0, $.jsx)(m, { className: `shrink-0`, asset: ne }),
          (0, $.jsx)(_, {
            id: `chatgpt.contentReferences.translation.title`,
            defaultMessage: `Translation`,
            description: `Visible title in a ChatGPT conversation translation card.`,
          }),
        ],
      })),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === s
    ? (d = t[5])
    : ((d = s.formatMessage({
        id: `codex.chatgpt.contentReferences.translation.audio.error`,
        defaultMessage: `Unable to play translation audio`,
        description: `Error toast shown in Codex when the read-aloud action on a ChatGPT translation card cannot synthesize or play audio for the translated text.`,
      })),
      (t[4] = s),
      (t[5] = d));
  let f;
  t[6] !== n || t[7] !== s
    ? ((f = s.formatMessage(
        {
          id: `codex.chatgpt.contentReferences.translation.audio.loading.ariaLabel`,
          defaultMessage: `Loading audio for {displayText}`,
          description: `Accessible label for the read-aloud button in a ChatGPT translation card shown inside Codex while translated text audio is loading. Placeholder {displayText} is the exact translated text visible in the card and may contain any language or script.`,
        },
        { displayText: n },
      )),
      (t[6] = n),
      (t[7] = s),
      (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] !== n || t[10] !== s
    ? ((p = s.formatMessage(
        {
          id: `codex.chatgpt.contentReferences.translation.audio.play.ariaLabel`,
          defaultMessage: `Play audio for {displayText}`,
          description: `Accessible label for the read-aloud button in a ChatGPT translation card shown inside Codex. Activating it plays synthesized speech for the translated text. Placeholder {displayText} is the exact translated text visible in the card and may contain any language or script.`,
        },
        { displayText: n },
      )),
      (t[9] = n),
      (t[10] = s),
      (t[11] = p))
    : (p = t[11]);
  let h;
  t[12] !== n || t[13] !== s
    ? ((h = s.formatMessage(
        {
          id: `codex.chatgpt.contentReferences.translation.audio.stop.ariaLabel`,
          defaultMessage: `Stop audio for {displayText}`,
          description: `Accessible label for the stop button in a ChatGPT translation card shown inside Codex while translated text audio is playing. Placeholder {displayText} is the exact translated text visible in the card and may contain any language or script.`,
        },
        { displayText: n },
      )),
      (t[12] = n),
      (t[13] = s),
      (t[14] = h))
    : (h = t[14]);
  let g;
  t[15] !== f || t[16] !== p || t[17] !== h
    ? ((g = { loading: f, play: p, stop: h }),
      (t[15] = f),
      (t[16] = p),
      (t[17] = h),
      (t[18] = g))
    : (g = t[18]);
  let v = `translation:${r ?? `auto`}:${n}`,
    y;
  t[19] !== n || t[20] !== r
    ? ((y = (e) =>
        Ae(
          { pronunciation_language: r, source: `translation`, text: n },
          { signal: e },
        )),
      (t[19] = n),
      (t[20] = r),
      (t[21] = y))
    : (y = t[21]);
  let b;
  t[22] !== d || t[23] !== g || t[24] !== v || t[25] !== y
    ? ((b = (0, $.jsx)(Ne, {
        errorMessage: d,
        iconClassName: `icon-sm`,
        labels: g,
        playbackId: v,
        synthesizeAudio: y,
      })),
      (t[22] = d),
      (t[23] = g),
      (t[24] = v),
      (t[25] = y),
      (t[26] = b))
    : (b = t[26]);
  let x;
  t[27] === s
    ? (x = t[28])
    : ((x = s.formatMessage({
        id: `chatgpt.contentReferences.translation.copy.ariaLabel`,
        defaultMessage: `Copy translation`,
        description: `Accessible label for the icon button in a ChatGPT conversation translation card that copies the translated result to the clipboard.`,
      })),
      (t[27] = s),
      (t[28] = x));
  let S;
  t[29] === n
    ? (S = t[30])
    : ((S = (e) => {
        i(n, e);
      }),
      (t[29] = n),
      (t[30] = S));
  let C;
  t[31] !== x || t[32] !== S
    ? ((C = (0, $.jsx)(ee, { ariaLabel: x, iconOnly: !0, onCopy: S })),
      (t[31] = x),
      (t[32] = S),
      (t[33] = C))
    : (C = t[33]);
  let w;
  t[34] !== b || t[35] !== C
    ? ((w = (0, $.jsxs)(`div`, {
        className: `flex items-center gap-3`,
        children: [
          u,
          (0, $.jsxs)(`div`, {
            className: `ms-auto flex shrink-0 items-center gap-1`,
            children: [b, C],
          }),
        ],
      })),
      (t[34] = b),
      (t[35] = C),
      (t[36] = w))
    : (w = t[36]);
  let T;
  t[37] === n
    ? (T = t[38])
    : ((T = (0, $.jsx)(`div`, {
        className: `mt-3 text-lg leading-7 break-words whitespace-pre-wrap`,
        dir: `auto`,
        children: n,
      })),
      (t[37] = n),
      (t[38] = T));
  let E;
  t[39] !== l || t[40] !== o
    ? ((E =
        o == null
          ? null
          : (0, $.jsxs)(`div`, {
              className: `mt-4 border-t border-subtle pt-3`,
              children: [
                (0, $.jsx)(`div`, {
                  className: `text-xs font-medium text-secondary`,
                  children:
                    l ??
                    (0, $.jsx)(_, {
                      id: `chatgpt.contentReferences.translation.sourceLanguage.auto.label`,
                      defaultMessage: `Detect language`,
                      description: `Short source-language label in a translation card shown inside a ChatGPT conversation when the source language was detected automatically.`,
                    }),
                }),
                (0, $.jsx)(`div`, {
                  className: `mt-1 text-sm leading-5 break-words whitespace-pre-wrap text-secondary`,
                  dir: `auto`,
                  children: o,
                }),
              ],
            })),
      (t[39] = l),
      (t[40] = o),
      (t[41] = E))
    : (E = t[41]);
  let re;
  return (
    t[42] !== w || t[43] !== T || t[44] !== E
      ? ((re = (0, $.jsx)(`div`, {
          className: `not-prose clear-both my-4 max-w-2xl`,
          children: (0, $.jsxs)(`div`, {
            className: `rounded-2xl border border-subtle bg-surface px-5 py-4 text-default`,
            children: [w, T, E],
          }),
        })),
        (t[42] = w),
        (t[43] = T),
        (t[44] = E),
        (t[45] = re))
      : (re = t[45]),
    re
  );
}
function vt(e, t) {
  if (e == null || e.toLocaleLowerCase() === `auto`) return null;
  try {
    return (
      new Intl.DisplayNames([t], { type: `language` }).of(
        e.replaceAll(`_`, `-`),
      ) ?? e
    );
  } catch {
    return e;
  }
}
var Z, Q, $;
function yt() {
  return (yt = e(() => {
    ((Z = M()),
      Xe(),
      h(),
      O(),
      (Q = ue()),
      v(),
      Me(),
      ke(),
      w(),
      S(),
      ce(),
      p(),
      ae(),
      Te(),
      G(),
      X(),
      ($ = D()));
  }))();
}
export { yt as n, gt as t };
//# sourceMappingURL=translation-82c08696ebd9.js.map
