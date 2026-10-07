import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  CEt as n,
  EEt as ee,
  Ey as r,
  FE as te,
  Fy as i,
  GJt as ne,
  GS as re,
  Gvt as a,
  IE as o,
  KJt as s,
  KS as c,
  ME as l,
  Nin as u,
  Ny as ie,
  Oin as d,
  PE as f,
  QJt as ae,
  Rin as oe,
  Ry as se,
  S0t as ce,
  Ty as le,
  UPt as p,
  US as ue,
  WS as de,
  YPt as fe,
  YS as pe,
  YXt as me,
  ZJt as m,
  ZS as he,
  _Yt as ge,
  cfn as _e,
  dYt as ve,
  eC as ye,
  eln as h,
  f7t as g,
  gYt as _,
  jEt as be,
  jjt as v,
  kjt as xe,
  m7t as Se,
  ntt as Ce,
  sfn as y,
  tC as b,
  uYt as x,
  vYt as S,
  vtt as C,
  wEt as we,
  zy as w,
} from "./app-shared-122c56612a72.js";
import {
  $d as Te,
  Yln as T,
  ef as E,
  qln as Ee,
} from "./app-initial-69cd8dbddec5.js";
function D(e) {
  let n = (0, De.c)(83),
    { accountId: r, userId: i, onClose: a } = e,
    o = Se(ne),
    s = oe(),
    d = ge(),
    f = be(me.dictationDictionary),
    [p, pe] = (0, O.useState)(``),
    [m, _e] = (0, O.useState)(``),
    [h, g] = (0, O.useState)(null),
    _ = (0, O.useRef)(null),
    v,
    y;
  (n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = () => () => _.current?.abort()), (y = []), (n[0] = v), (n[1] = y))
    : ((v = n[0]), (y = n[1])),
    (0, O.useEffect)(v, y));
  let b;
  n[2] !== r || n[3] !== i
    ? ((b = [`dictation-custom-dictionary`, r, i]),
      (n[2] = r),
      (n[3] = i),
      (n[4] = b))
    : (b = n[4]);
  let x = b,
    S;
  n[5] === r
    ? (S = n[6])
    : ((S = { "ChatGPT-Account-ID": r, [ce]: r }), (n[5] = r), (n[6] = S));
  let C = S,
    w;
  n[7] === C
    ? (w = n[8])
    : ((w = (e) => {
        let { signal: n } = e;
        return t.safeGet(`/dictation/custom_dictionary`, {
          additionalHeaders: C,
          signal: n,
          expectedErrorStatuses: [404],
        });
      }),
      (n[7] = C),
      (n[8] = w));
  let T;
  n[9] !== x || n[10] !== w
    ? ((T = {
        queryKey: x,
        queryFn: w,
        staleTime: 5e3,
        refetchOnWindowFocus: `always`,
        retry: !1,
      }),
      (n[9] = x),
      (n[10] = w),
      (n[11] = T))
    : (T = n[11]);
  let {
      data: E,
      isPending: D,
      isError: A,
      isFetching: Oe,
      refetch: ke,
    } = ve(T),
    j;
  n[12] !== C || n[13] !== o
    ? ((j = async (e) => {
        let n = new AbortController();
        _.current = n;
        let r = n.signal;
        if (e.type === `delete`)
          await t.safeDelete(`/dictation/custom_dictionary/words/{word_id}`, {
            parameters: { path: { word_id: e.id } },
            additionalHeaders: C,
            signal: r,
            expectedErrorStatuses: [404],
          });
        else if (e.type === `add`)
          (await t.safePost(`/dictation/custom_dictionary/words`, {
            requestBody: { text: e.text },
            additionalHeaders: C,
            signal: r,
            expectedErrorStatuses: [400, 404, 409, 422],
          }),
            r.throwIfAborted(),
            pe(``));
        else {
          for (let n of e.words) {
            r.throwIfAborted();
            try {
              await t.safePost(`/dictation/custom_dictionary/words`, {
                requestBody: { text: n },
                additionalHeaders: C,
                signal: r,
                expectedErrorStatuses: [400, 404, 409, 422],
              });
            } catch (e) {
              let t = e;
              if (
                !(
                  t instanceof xe &&
                  t.status === 409 &&
                  t.errorCode !== `account_changed`
                )
              )
                throw t;
            }
          }
          r.throwIfAborted();
          let n = await we(me.dictationDictionary);
          (r.throwIfAborted(),
            n != null &&
              (await ee(
                o,
                me.dictationDictionary,
                n.filter((t) => !e.words.includes(t)),
                { optimistic: !1 },
              )),
            g(null));
        }
      }),
      (n[12] = C),
      (n[13] = o),
      (n[14] = j))
    : (j = n[14]);
  let M;
  n[15] !== d || n[16] !== x
    ? ((M = async () => {
        (await d.invalidateQueries({ queryKey: x }), (_.current = null));
      }),
      (n[15] = d),
      (n[16] = x),
      (n[17] = M))
    : (M = n[17]);
  let N;
  n[18] !== s || n[19] !== o
    ? ((N = (e) => {
        e.name === `AbortError` ||
          _.current?.signal.aborted ||
          o.get(fe).danger(
            s.formatMessage({
              id: `settings.voice.dictionary.saveError`,
              defaultMessage: `Couldn’t save dictionary changes. Check the words and try again`,
              description: `Error toast after adding, deleting, or importing vocabulary fails; unsaved input and local words are retained for retry`,
            }),
            {
              errorAnalytics: {
                toastId: `settings.voice.dictionary.saveError`,
              },
            },
          );
      }),
      (n[18] = s),
      (n[19] = o),
      (n[20] = N))
    : (N = n[20]);
  let Ae;
  n[21] !== j || n[22] !== M || n[23] !== N
    ? ((Ae = { mutationFn: j, onSettled: M, onError: N }),
      (n[21] = j),
      (n[22] = M),
      (n[23] = N),
      (n[24] = Ae))
    : (Ae = n[24]);
  let { mutate: P, isPending: F, variables: I } = ae(Ae),
    L = E != null && E.words.length >= Math.min(E.max_words, 200),
    R = D || A || F,
    z,
    B,
    V,
    H,
    U,
    W,
    G,
    K,
    q,
    J,
    Y,
    X;
  if (
    n[25] !== L ||
    n[26] !== E ||
    n[27] !== R ||
    n[28] !== h ||
    n[29] !== s ||
    n[30] !== A ||
    n[31] !== Oe ||
    n[32] !== D ||
    n[33] !== F ||
    n[34] !== f ||
    n[35] !== P ||
    n[36] !== p ||
    n[37] !== a ||
    n[38] !== ke ||
    n[39] !== m ||
    n[40] !== I
  ) {
    let e = E?.words.filter((e) =>
      e.text.toLocaleLowerCase().includes(m.trim().toLocaleLowerCase()),
    );
    ((B = he),
      (q = !0),
      n[53] === a
        ? (J = n[54])
        : ((J = (e) => {
            e || a();
          }),
          (n[53] = a),
          (n[54] = J)),
      (Y = `wide`),
      n[55] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = { "aria-describedby": void 0 }), (n[55] = X))
        : (X = n[55]),
      (z = ue),
      (V = `form`),
      (H = `viewport`),
      (U = `select-none`),
      n[56] !== L || n[57] !== R || n[58] !== h || n[59] !== P || n[60] !== p
        ? ((W = (e) => {
            (e.preventDefault(),
              !R &&
                (h == null
                  ? p.trim() && !L && P({ type: `add`, text: p.trim() })
                  : h.length > 0 && P({ type: `import`, words: h })));
          }),
          (n[56] = L),
          (n[57] = R),
          (n[58] = h),
          (n[59] = P),
          (n[60] = p),
          (n[61] = W))
        : (W = n[61]),
      n[62] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((G = (0, k.jsx)(c, {
            className: `gap-3`,
            children: (0, k.jsx)(re, {
              title: (0, k.jsx)(ye, {
                children: (0, k.jsx)(u, {
                  id: `speechSettings.content.customDictionary.page.title`,
                  defaultMessage: `Voice dictionary`,
                  description: `Title for the voice dictionary settings where users manage words to recognize in their speech`,
                }),
              }),
            }),
          })),
          (n[62] = G))
        : (G = n[62]),
      (K =
        h == null
          ? (0, k.jsxs)(c, {
              className: `gap-3`,
              children: [
                A
                  ? (0, k.jsxs)(Te, {
                      children: [
                        (0, k.jsx)(u, {
                          id: `speechSettings.content.customDictionary.loadError`,
                          defaultMessage: `We couldn’t load your saved words`,
                          description: `Error when Voice dictionary settings cannot load saved words`,
                        }),
                        (0, k.jsx)(l, {
                          type: `button`,
                          color: `secondary`,
                          loading: Oe,
                          onClick: () => void ke(),
                          children: (0, k.jsx)(u, {
                            id: `speechSettings.content.customDictionary.button.retry`,
                            defaultMessage: `Retry`,
                            description: `Button for retrying a failed custom dictionary load`,
                          }),
                        }),
                      ],
                    })
                  : null,
                (0, k.jsx)(`label`, {
                  className: `text-sm font-medium`,
                  htmlFor: `dictionary-new-word`,
                  children: (0, k.jsx)(u, {
                    id: `speechSettings.content.customDictionary.addWord.heading`,
                    defaultMessage: `Add word`,
                    description: `Heading above the input for adding a speech recognition word or short phrase`,
                  }),
                }),
                (0, k.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [
                    (0, k.jsx)(Ee, {
                      id: `dictionary-new-word`,
                      autoFocus: !0,
                      name: `dictation-custom-dictionary-new-word`,
                      value: p,
                      maxLength: 100,
                      disabled: R || L,
                      onChange: (e) => pe(e.target.value),
                      placeholder: s.formatMessage({
                        id: `speechSettings.content.customDictionary.input.add.placeholder`,
                        defaultMessage: `Word ChatGPT should recognize when spoken`,
                        description: `Placeholder for a word or short phrase to recognize during dictation`,
                      }),
                    }),
                    (0, k.jsx)(l, {
                      type: `submit`,
                      disabled: R || L || !p.trim(),
                      loading: F && I?.type === `add`,
                      children: (0, k.jsx)(u, {
                        id: `speechSettings.content.customDictionary.button.add`,
                        defaultMessage: `Add`,
                        description: `Button for adding a word to the voice dictionary`,
                      }),
                    }),
                  ],
                }),
                (0, k.jsx)(ie, {
                  label: (0, k.jsx)(u, {
                    id: `speechSettings.content.customDictionary.savedWords.heading`,
                    defaultMessage: `Words`,
                    description: `Heading above saved voice dictionary entries`,
                  }),
                  control:
                    E == null
                      ? null
                      : (0, k.jsx)(u, {
                          id: `speechSettings.content.customDictionary.wordCount`,
                          defaultMessage: `{wordCount}/{maxWords}`,
                          description: `Saved voice dictionary entry count and maximum, for example 3/200`,
                          values: {
                            wordCount: E.words.length,
                            maxWords: Math.min(E.max_words, 200),
                          },
                        }),
                }),
                (0, k.jsx)(Ee, {
                  "aria-label": s.formatMessage({
                    id: `speechSettings.content.customDictionary.input.search.ariaLabel`,
                    defaultMessage: `Search words`,
                    description: `Accessible label for searching saved speech recognition words`,
                  }),
                  name: `dictation-custom-dictionary-search`,
                  placeholder: s.formatMessage({
                    id: `speechSettings.content.customDictionary.input.search.placeholder`,
                    defaultMessage: `Search`,
                    description: `Placeholder for searching saved voice dictionary words`,
                  }),
                  value: m,
                  onChange: (e) => _e(e.target.value),
                  disabled: D || A,
                }),
                D
                  ? (0, k.jsx)(Te, {
                      children: (0, k.jsx)(u, {
                        id: `settings.voice.dictionary.loading`,
                        defaultMessage: `Loading words…`,
                        description: `Status while saved voice dictionary words load`,
                      }),
                    })
                  : null,
                !D && !A && e != null
                  ? (0, k.jsx)(le, {
                      children:
                        e.length === 0
                          ? (0, k.jsx)(Te, {
                              layout: `settings-row`,
                              children: m.trim()
                                ? (0, k.jsx)(u, {
                                    id: `speechSettings.content.customDictionary.emptySearch`,
                                    defaultMessage: `No matching words`,
                                    description: `Empty state when no saved voice dictionary words match the search`,
                                  })
                                : (0, k.jsx)(u, {
                                    id: `speechSettings.content.customDictionary.empty`,
                                    defaultMessage: `No words yet`,
                                    description: `Empty state before any voice dictionary words have been added`,
                                  }),
                            })
                          : e.map((e) =>
                              (0, k.jsx)(
                                ie,
                                {
                                  size: `compact`,
                                  label: (0, k.jsx)(`span`, {
                                    className: `break-words select-text`,
                                    children: e.text,
                                  }),
                                  control: (0, k.jsx)(l, {
                                    type: `button`,
                                    color: `ghost`,
                                    size: `icon`,
                                    disabled: F,
                                    "aria-label": s.formatMessage(
                                      {
                                        id: `speechSettings.content.customDictionary.button.remove.ariaLabel`,
                                        defaultMessage: `Remove {word}`,
                                        description: `Accessible label for deleting a saved voice dictionary word`,
                                      },
                                      { word: e.text },
                                    ),
                                    onClick: () =>
                                      P({ type: `delete`, id: e.id }),
                                    children:
                                      F && I?.type === `delete` && I.id === e.id
                                        ? (0, k.jsx)(te, {
                                            className: `icon-xs`,
                                          })
                                        : (0, k.jsx)(Ce, {}),
                                  }),
                                },
                                e.id,
                              ),
                            ),
                    })
                  : null,
                f != null && f.length > 0
                  ? (0, k.jsx)(l, {
                      type: `button`,
                      color: `secondary`,
                      disabled: R,
                      onClick: () => g([...new Set(f)]),
                      children: (0, k.jsx)(u, {
                        id: `settings.voice.dictionary.reviewImport`,
                        defaultMessage: `Import words from this device…`,
                        description: `Button to preview existing local dictionary words before importing them into the current account and workspace`,
                      }),
                    })
                  : null,
              ],
            })
          : (0, k.jsxs)(c, {
              className: `gap-3`,
              children: [
                (0, k.jsx)(`p`, {
                  className: `text-sm text-secondary`,
                  children: (0, k.jsx)(u, {
                    id: `settings.voice.dictionary.importDescription`,
                    defaultMessage: `Import these words from this device into your current account and workspace. Saved words will be available on your other devices`,
                    description: `Explains the destination and cross-device availability before importing local dictation vocabulary into the cloud dictionary`,
                  }),
                }),
                (0, k.jsx)(le, {
                  children: [...new Set(f)].map((e) =>
                    (0, k.jsx)(
                      ie,
                      {
                        label: (0, k.jsx)(`span`, {
                          className: `break-words select-text`,
                          children: e,
                        }),
                        control: (0, k.jsx)(`div`, {
                          className: `relative`,
                          children: (0, k.jsx)(se, {
                            "aria-label": e,
                            checked: h.includes(e),
                            disabled: F,
                            onCheckedChange: (t) =>
                              g(t ? [...h, e] : h.filter((t) => t !== e)),
                          }),
                        }),
                      },
                      e,
                    ),
                  ),
                }),
              ],
            })),
      (n[25] = L),
      (n[26] = E),
      (n[27] = R),
      (n[28] = h),
      (n[29] = s),
      (n[30] = A),
      (n[31] = Oe),
      (n[32] = D),
      (n[33] = F),
      (n[34] = f),
      (n[35] = P),
      (n[36] = p),
      (n[37] = a),
      (n[38] = ke),
      (n[39] = m),
      (n[40] = I),
      (n[41] = z),
      (n[42] = B),
      (n[43] = V),
      (n[44] = H),
      (n[45] = U),
      (n[46] = W),
      (n[47] = G),
      (n[48] = K),
      (n[49] = q),
      (n[50] = J),
      (n[51] = Y),
      (n[52] = X));
  } else
    ((z = n[41]),
      (B = n[42]),
      (V = n[43]),
      (H = n[44]),
      (U = n[45]),
      (W = n[46]),
      (G = n[47]),
      (K = n[48]),
      (q = n[49]),
      (J = n[50]),
      (Y = n[51]),
      (X = n[52]));
  let Z;
  n[63] !== R || n[64] !== h || n[65] !== F
    ? ((Z =
        h == null
          ? null
          : (0, k.jsx)(c, {
              className: `gap-3`,
              children: (0, k.jsxs)(de, {
                children: [
                  (0, k.jsx)(l, {
                    type: `button`,
                    color: `secondary`,
                    disabled: F,
                    onClick: () => g(null),
                    children: (0, k.jsx)(u, {
                      id: `settings.voice.dictionary.cancelImport`,
                      defaultMessage: `Cancel`,
                      description: `Cancel the local vocabulary import preview without changing saved words`,
                    }),
                  }),
                  (0, k.jsx)(l, {
                    type: `submit`,
                    loading: F,
                    disabled: R || h.length === 0,
                    children: (0, k.jsx)(u, {
                      id: `settings.voice.dictionary.confirmImport`,
                      defaultMessage: `Import words`,
                      description: `Confirm importing the selected local words into the current account and workspace`,
                    }),
                  }),
                ],
              }),
            })),
      (n[63] = R),
      (n[64] = h),
      (n[65] = F),
      (n[66] = Z))
    : (Z = n[66]);
  let Q;
  n[67] !== z ||
  n[68] !== V ||
  n[69] !== H ||
  n[70] !== U ||
  n[71] !== W ||
  n[72] !== G ||
  n[73] !== K ||
  n[74] !== Z
    ? ((Q = (0, k.jsxs)(z, {
        as: V,
        size: H,
        className: U,
        onSubmit: W,
        children: [G, K, Z],
      })),
      (n[67] = z),
      (n[68] = V),
      (n[69] = H),
      (n[70] = U),
      (n[71] = W),
      (n[72] = G),
      (n[73] = K),
      (n[74] = Z),
      (n[75] = Q))
    : (Q = n[75]);
  let $;
  return (
    n[76] !== B ||
    n[77] !== q ||
    n[78] !== J ||
    n[79] !== Y ||
    n[80] !== X ||
    n[81] !== Q
      ? (($ = (0, k.jsx)(B, {
          open: q,
          onOpenChange: J,
          size: Y,
          contentProps: X,
          children: Q,
        })),
        (n[76] = B),
        (n[77] = q),
        (n[78] = J),
        (n[79] = Y),
        (n[80] = X),
        (n[81] = Q),
        (n[82] = $))
      : ($ = n[82]),
    $
  );
}
var De, O, k;
function A() {
  return (A = e(() => {
    ((De = y()),
      m(),
      x(),
      _(),
      g(),
      S(),
      (O = _e()),
      d(),
      a(),
      f(),
      w(),
      b(),
      pe(),
      C(),
      E(),
      o(),
      T(),
      p(),
      s(),
      n(),
      i(),
      r(),
      v(),
      (k = h()));
  }))();
}
A();
export { D as DictionaryDialog };
//# sourceMappingURL=dictionary-dialog-df0abd7e5b05.js.map
