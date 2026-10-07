import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AS as t,
  Bvt as n,
  Etn as r,
  FE as i,
  FS as a,
  GJt as o,
  Gvt as s,
  IE as c,
  Jo as l,
  KJt as u,
  LE as d,
  ME as f,
  Nin as p,
  Oin as m,
  PE as h,
  PS as g,
  RE as _,
  Rin as ee,
  S0t as v,
  Stn as y,
  Ttn as b,
  ZS as x,
  _s as S,
  _tt as C,
  cfn as w,
  dYt as te,
  dtn as T,
  eC as ne,
  eln as E,
  f7t as D,
  ftn as O,
  g7t as re,
  h7 as k,
  ikt as ie,
  jS as A,
  lkt as j,
  m7t as ae,
  mkt as oe,
  qo as M,
  sfn as N,
  tC as P,
  uYt as F,
  vYt as I,
  vs as se,
  vtt as L,
  xtn as ce,
  y7t as le,
} from "./app-shared-122c56612a72.js";
import {
  a as ue,
  c as R,
  d as z,
  f as de,
  i as B,
  l as V,
  n as fe,
  o as pe,
  r as me,
  s as he,
  t as ge,
  u as _e,
} from "./persistence-7e0befd25eff.js";
var ve, H, U, ye, be, W;
function xe() {
  return (xe = e(() => {
    ((ve = `_Grid_1bzfs_3`),
      (H = `_Card_1bzfs_7`),
      (U = `_EditorContents_1bzfs_11`),
      (ye = `_EditorFields_1bzfs_15`),
      (be = `_EditorCard_1bzfs_21`),
      (W = {
        Grid: ve,
        Card: H,
        EditorContents: U,
        EditorFields: ye,
        EditorCard: be,
      }));
  }))();
}
function Se(e) {
  let t = (0, Ce.c)(13),
    { label: n, name: r, value: i, autoFocus: a, errorId: o, onChange: s } = e,
    c = (0, we.useRef)(null),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = () => {
        let e = c.current,
          t = e?.parentElement;
        if (!e || !t) return;
        let n = () => {
          if (!e.clientWidth) return;
          let n = getComputedStyle(t),
            r =
              t.clientHeight -
              parseFloat(n.paddingTop) -
              parseFloat(n.paddingBottom);
          if (r <= 0) return;
          ((e.style.fontSize = ``),
            (e.style.lineHeight = ``),
            (e.style.height = `${r}px`));
          let i = getComputedStyle(e),
            a = parseFloat(i.fontSize),
            o = parseFloat(i.lineHeight) / a,
            s = 0,
            c = a,
            l = () =>
              e.scrollHeight <= e.clientHeight &&
              e.scrollWidth <= e.clientWidth;
          if (!l()) {
            for (; c - s > 0.1; ) {
              let t = (s + c) / 2;
              ((e.style.fontSize = `${t}px`),
                (e.style.lineHeight = `${t * o}px`),
                l() ? (s = t) : (c = t));
            }
            ((e.style.fontSize = `${s}px`),
              (e.style.lineHeight = `${s * o}px`));
          }
          ((e.style.height = `0px`),
            (e.style.height = `${Math.min(e.scrollHeight, r)}px`),
            (e.scrollTop = 0),
            (e.scrollLeft = 0));
        };
        n();
        let r = new ResizeObserver(n);
        return (
          r.observe(t),
          document.fonts?.addEventListener(`loadingdone`, n),
          () => {
            (r.disconnect(),
              document.fonts?.removeEventListener(`loadingdone`, n));
          }
        );
      }),
      (t[0] = l))
    : (l = t[0]);
  let u;
  (t[1] === i ? (u = t[2]) : ((u = [i]), (t[1] = i), (t[2] = u)),
    (0, we.useLayoutEffect)(l, u));
  let d = o != null || void 0,
    f;
  t[3] === s
    ? (f = t[4])
    : ((f = (e) => s(e.target.value)), (t[3] = s), (t[4] = f));
  let p;
  return (
    t[5] !== a ||
    t[6] !== o ||
    t[7] !== n ||
    t[8] !== r ||
    t[9] !== d ||
    t[10] !== f ||
    t[11] !== i
      ? ((p = (0, G.jsx)(`label`, {
          className: `${W.EditorCard} pointer-events-auto flex min-h-0 w-full items-center justify-center overflow-hidden rounded-3xl border border-primary-outline bg-surface px-5 py-5 shadow-card sm:px-6 sm:py-8 dark:bg-surface-secondary`,
          children: (0, G.jsx)(`textarea`, {
            ref: c,
            className: `min-h-0 w-full resize-none appearance-none overflow-hidden border-0 bg-transparent p-0 text-center text-2xl leading-8 text-default shadow-none ring-0 outline-none placeholder:text-tertiary focus:border-0 focus:ring-0 focus:outline-none focus-visible:outline-none sm:text-3xl sm:leading-10`,
            "aria-label": n,
            "aria-describedby": o,
            "aria-invalid": d,
            name: r,
            autoFocus: a,
            value: i,
            placeholder: n,
            required: !0,
            onChange: f,
          }),
        })),
        (t[5] = a),
        (t[6] = o),
        (t[7] = n),
        (t[8] = r),
        (t[9] = d),
        (t[10] = f),
        (t[11] = i),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
var Ce, we, G;
function Te() {
  return (Te = e(() => {
    ((Ce = N()), (we = w()), xe(), (G = E()));
  }))();
}
function Ee(e) {
  let t = (0, K.c)(26),
    {
      cards: n,
      canAdd: r,
      readOnly: i,
      gridRef: a,
      previousVisibleCardIds: o,
      onAdd: s,
      onEdit: c,
    } = e,
    u = ee(),
    f = O(),
    m = n.length + Number(r),
    h = `justify-start`;
  m < 2
    ? (h = `justify-center`)
    : m < 3
      ? (h = `justify-start @[680px]/flashcards:justify-center`)
      : m < 4 && (h = `justify-start @[900px]/flashcards:justify-center`);
  let _;
  t[0] === f
    ? (_ = t[1])
    : ((_ = f
        ? { duration: 0 }
        : { layout: { duration: 0.32, ease: [0.22, 0.61, 0.36, 1] } }),
      (t[0] = f),
      (t[1] = _));
  let v = _,
    x = `${W.Grid} mx-auto flex w-full flex-wrap gap-(--flashcard-gap) [--flashcard-columns:1] [--flashcard-gap:--spacing(2.5)] *:w-[calc((100%-(var(--flashcard-columns)-1)*var(--flashcard-gap))/var(--flashcard-columns))] *:min-w-0 sm:[--flashcard-gap:--spacing(3)] @[420px]/flashcards:[--flashcard-columns:2] @[680px]/flashcards:[--flashcard-columns:3] @[900px]/flashcards:[--flashcard-columns:4] ${h}`,
    S;
  if (
    t[2] !== n ||
    t[3] !== u ||
    t[4] !== c ||
    t[5] !== o ||
    t[6] !== i ||
    t[7] !== v
  ) {
    let e;
    (t[9] !== u || t[10] !== c || t[11] !== o || t[12] !== i || t[13] !== v
      ? ((e = (e) =>
          (0, q.jsxs)(
            y.section,
            {
              layout: !0,
              transition: v,
              "data-flashcard-id": e.id,
              style: { zIndex: +!!o.includes(e.id) },
              className: `${W.Card} group relative flex flex-col items-center justify-center rounded-2xl border border-primary-outline bg-surface px-3 text-center text-default shadow-card sm:rounded-3xl sm:px-6 dark:bg-surface-secondary`,
              children: [
                e.outcome != null &&
                  !i &&
                  (0, q.jsxs)(`span`, {
                    className: `absolute end-2 top-2 flex size-5 items-center justify-center rounded-full ${e.outcome === `known` ? `bg-success-solid text-success-solid` : `bg-warning-solid text-warning-solid`}`,
                    children: [
                      (0, q.jsx)(d, { asset: e.outcome === `known` ? g : A }),
                      (0, q.jsx)(`span`, {
                        className: `sr-only`,
                        children: (0, q.jsx)(p, {
                          id: `libraryNext.flashcards.outcome`,
                          defaultMessage: `{outcome, select, missed {Missed} known {Known} other {Not reviewed}}`,
                          description: `Private review-status badge on a saved flashcard. outcome is missed, known, or unreviewed, based on the latest recorded review for that card.`,
                          values: { outcome: e.outcome },
                        }),
                      }),
                    ],
                  }),
                (0, q.jsx)(`p`, {
                  className: `line-clamp-3 max-w-full overflow-hidden text-base leading-5 text-ellipsis select-text sm:text-xl sm:leading-7`,
                  dir: `auto`,
                  children: e.front,
                }),
                !i &&
                  (0, q.jsx)(`button`, {
                    className: `absolute end-1 bottom-1 z-10 flex size-8 cursor-interaction items-center justify-center rounded-full bg-surface focus-visible:outline focus-visible:outline-ring sm:end-2 sm:bottom-2 sm:size-7 sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100 dark:bg-surface-secondary`,
                    "aria-label": u.formatMessage({
                      id: `libraryNext.flashcards.edit`,
                      defaultMessage: `Edit card`,
                      description: `Button beneath one card in the saved flashcard grid that opens that card’s front and back for editing.`,
                    }),
                    type: `button`,
                    onClick: (t) =>
                      c(
                        { id: e.id, front: e.front, back: e.back },
                        t.currentTarget,
                      ),
                    children: (0, q.jsx)(k, {}),
                  }),
              ],
            },
            e.id,
          )),
        (t[9] = u),
        (t[10] = c),
        (t[11] = o),
        (t[12] = i),
        (t[13] = v),
        (t[14] = e))
      : (e = t[14]),
      (S = n.map(e)),
      (t[2] = n),
      (t[3] = u),
      (t[4] = c),
      (t[5] = o),
      (t[6] = i),
      (t[7] = v),
      (t[8] = S));
  } else S = t[8];
  let C;
  t[15] !== r || t[16] !== u || t[17] !== s || t[18] !== v
    ? ((C =
        r &&
        (0, q.jsx)(y.button, {
          layout: !0,
          transition: v,
          className: `${W.Card} flex cursor-interaction items-center justify-center rounded-2xl border border-primary-outline bg-surface text-default shadow-card focus-visible:outline focus-visible:outline-ring sm:rounded-3xl dark:bg-surface-secondary`,
          "aria-label": u.formatMessage({
            id: `libraryNext.flashcards.add`,
            defaultMessage: `Add card`,
            description: `Button in the saved flashcard grid that opens an empty front-and-back editor for a new card.`,
          }),
          onClick: s,
          type: `button`,
          children: (0, q.jsx)(d, { asset: l }),
        })),
      (t[15] = r),
      (t[16] = u),
      (t[17] = s),
      (t[18] = v),
      (t[19] = C))
    : (C = t[19]);
  let w;
  return (
    t[20] !== a || t[21] !== x || t[22] !== S || t[23] !== C || t[24] !== v
      ? ((w = (0, q.jsx)(b, {
          children: (0, q.jsxs)(y.div, {
            ref: a,
            layout: !0,
            transition: v,
            className: x,
            children: [S, C],
          }),
        })),
        (t[20] = a),
        (t[21] = x),
        (t[22] = S),
        (t[23] = C),
        (t[24] = v),
        (t[25] = w))
      : (w = t[25]),
    w
  );
}
var K, q;
function De() {
  return (De = e(() => {
    ((K = N()), a(), M(), t(), r(), ce(), T(), m(), _(), L(), xe(), (q = E()));
  }))();
}
function J(e) {
  let t = (0, Pe.c)(14),
    n = le(ie),
    r = le(j),
    i;
  t[0] !== n || t[1] !== r
    ? ((i = { accountId: n, userId: r }), (t[0] = n), (t[1] = r), (t[2] = i))
    : (i = t[2]);
  let [a] = (0, Y.useState)(i);
  if (n == null || r == null) return null;
  let o;
  t[3] !== n ||
  t[4] !== e.libraryFileId ||
  t[5] !== e.previewVersion?.version_number ||
  t[6] !== r
    ? ((o = JSON.stringify([
        n,
        r,
        e.libraryFileId,
        e.previewVersion?.version_number,
      ])),
      (t[3] = n),
      (t[4] = e.libraryFileId),
      (t[5] = e.previewVersion?.version_number),
      (t[6] = r),
      (t[7] = o))
    : (o = t[7]);
  let s = a.accountId === n && a.userId === r ? e.initialCard : void 0,
    c;
  return (
    t[8] !== n || t[9] !== e || t[10] !== o || t[11] !== s || t[12] !== r
      ? ((c = (0, X.jsx)(
          Oe,
          { ...e, initialCard: s, accountId: n, userId: r },
          o,
        )),
        (t[8] = n),
        (t[9] = e),
        (t[10] = o),
        (t[11] = s),
        (t[12] = r),
        (t[13] = c))
      : (c = t[13]),
    c
  );
}
function Oe(e) {
  let t = (0, Pe.c)(61),
    {
      libraryFileId: n,
      previewVersion: r,
      initialCardId: a,
      initialCard: o,
      analyticsContext: s,
      readOnly: c,
      onSaved: l,
      onCardsChanged: u,
      onEditorClose: m,
      onViewerClose: h,
      onRecoverDraft: g,
      accountId: _,
      userId: v,
    } = e,
    y = ee(),
    b = r?.is_current === !1 ? r : void 0,
    x;
  t[0] === b
    ? (x = t[1])
    : ((x = b == null ? [] : [b.version_number]), (t[0] = b), (t[1] = x));
  let w;
  t[2] !== _ || t[3] !== n || t[4] !== x || t[5] !== v
    ? ((w = [`library-flashcards`, _, v, n, ...x]),
      (t[2] = _),
      (t[3] = n),
      (t[4] = x),
      (t[5] = v),
      (t[6] = w))
    : (w = t[6]);
  let T;
  t[7] !== _ || t[8] !== b || t[9] !== n
    ? ((T = (e) => {
        let { signal: t } = e;
        return ue(n, t, _, b);
      }),
      (t[7] = _),
      (t[8] = b),
      (t[9] = n),
      (t[10] = T))
    : (T = t[10]);
  let ne;
  t[11] !== w || t[12] !== T
    ? ((ne = {
        queryKey: w,
        queryFn: T,
        staleTime: 0,
        gcTime: 3e5,
        refetchOnWindowFocus: !1,
      }),
      (t[11] = w),
      (t[12] = T),
      (t[13] = ne))
    : (ne = t[13]);
  let { data: E, isError: D, isFetchedAfterMount: O, refetch: re } = te(ne),
    k = r?.is_current === !0 && (!O || D) ? void 0 : E,
    ie = b == null,
    A;
  t[14] !== _ || t[15] !== n || t[16] !== v
    ? ((A = [`library-flashcards-access`, _, v, n]),
      (t[14] = _),
      (t[15] = n),
      (t[16] = v),
      (t[17] = A))
    : (A = t[17]);
  let j;
  t[18] !== _ || t[19] !== n || t[20] !== c
    ? ((j = (e) => {
        let { signal: t } = e;
        return c == null
          ? V(n, t, _)
          : Promise.resolve({ readOnly: c, version: null });
      }),
      (t[18] = _),
      (t[19] = n),
      (t[20] = c),
      (t[21] = j))
    : (j = t[21]);
  let ae;
  t[22] !== ie || t[23] !== A || t[24] !== j
    ? ((ae = {
        enabled: ie,
        queryKey: A,
        queryFn: j,
        staleTime: 0,
        gcTime: 3e5,
        refetchOnWindowFocus: !1,
      }),
      (t[22] = ie),
      (t[23] = A),
      (t[24] = j),
      (t[25] = ae))
    : (ae = t[25]);
  let { data: oe, isError: M } = te(ae),
    N = b == null ? (c ?? (M ? !0 : oe?.readOnly)) : !0,
    P;
  if (k || o) {
    let e;
    t[26] === re
      ? (e = t[27])
      : ((e = () => void re()), (t[26] = re), (t[27] = e));
    let r;
    (t[28] !== _ ||
    t[29] !== s ||
    t[30] !== k ||
    t[31] !== o ||
    t[32] !== a ||
    t[33] !== D ||
    t[34] !== N ||
    t[35] !== n ||
    t[36] !== u ||
    t[37] !== m ||
    t[38] !== g ||
    t[39] !== l ||
    t[40] !== e ||
    t[41] !== v
      ? ((r = (0, X.jsx)(ke, {
          snapshot: k,
          libraryFileId: n,
          initialCardId: a,
          seededCard: o,
          analyticsContext: s,
          readOnly: N,
          accountId: _,
          userId: v,
          onSaved: l,
          onCardsChanged: u,
          onEditorClose: m,
          onRecoverDraft: g,
          loadFailed: D,
          onRetryLoad: e,
        })),
        (t[28] = _),
        (t[29] = s),
        (t[30] = k),
        (t[31] = o),
        (t[32] = a),
        (t[33] = D),
        (t[34] = N),
        (t[35] = n),
        (t[36] = u),
        (t[37] = m),
        (t[38] = g),
        (t[39] = l),
        (t[40] = e),
        (t[41] = v),
        (t[42] = r))
      : (r = t[42]),
      (P = r));
  } else if (D) {
    let e;
    t[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(p, {
          id: `libraryNext.flashcards.loadError`,
          defaultMessage: `This flashcard deck couldn’t be loaded`,
          description: `Error in the saved flashcard preview when the current Library deck is unavailable or invalid.`,
        })),
        (t[43] = e))
      : (e = t[43]);
    let n;
    t[44] === re
      ? (n = t[45])
      : ((n = () => void re()), (t[44] = re), (t[45] = n));
    let r;
    t[46] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, X.jsx)(p, {
          id: `libraryNext.flashcards.retry`,
          defaultMessage: `Retry`,
          description: `Button in the saved flashcard preview that retries loading the current Library deck.`,
        })),
        (t[46] = r))
      : (r = t[46]);
    let i;
    (t[47] === n
      ? (i = t[48])
      : ((i = (0, X.jsxs)(`div`, {
          className: `flex flex-col gap-4 p-6`,
          role: `alert`,
          children: [e, (0, X.jsx)(f, { onClick: n, children: r })],
        })),
        (t[47] = n),
        (t[48] = i)),
      (P = i));
  } else {
    let e;
    (t[49] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(`div`, {
          className: `flex min-h-0 flex-1 items-center justify-center`,
          children: (0, X.jsx)(i, {}),
        })),
        (t[49] = e))
      : (e = t[49]),
      (P = e));
  }
  let F;
  t[50] !== k ||
  t[51] !== o ||
  t[52] !== a ||
  t[53] !== y ||
  t[54] !== N ||
  t[55] !== m ||
  t[56] !== h
    ? ((F =
        h &&
        (!m ||
          N === !0 ||
          (!o &&
            (!k ||
              !k.artifact.cards.some((e) => {
                let { id: t } = e;
                return t === a;
              })))) &&
        (0, X.jsxs)(`header`, {
          className: `sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b border-subtle bg-surface px-2 select-none md:px-4`,
          children: [
            (0, X.jsx)(`button`, {
              type: `button`,
              className: `flex size-9 cursor-interaction items-center justify-center rounded-lg text-default hover:bg-primary-ghost-hover focus-visible:outline focus-visible:outline-ring pointer-coarse:size-10`,
              "aria-label": y.formatMessage({
                id: `libraryNext.flashcards.closeFullscreen`,
                defaultMessage: `Close fullscreen view`,
                description: `Accessible label for the close button in the full-screen saved flashcard viewer header.`,
              }),
              onClick: h,
              children: (0, X.jsx)(C, {}),
            }),
            (0, X.jsx)(d, { asset: S, className: `shrink-0` }),
            (0, X.jsx)(`span`, {
              className: `truncate text-base font-medium text-default`,
              children:
                k?.artifact.title ??
                (0, X.jsx)(p, {
                  id: `libraryNext.flashcards.dialogTitle`,
                  defaultMessage: `Flashcards`,
                  description: `Accessible dialog title for viewing and editing a saved flashcard deck opened from a conversation.`,
                }),
            }),
          ],
        })),
      (t[50] = k),
      (t[51] = o),
      (t[52] = a),
      (t[53] = y),
      (t[54] = N),
      (t[55] = m),
      (t[56] = h),
      (t[57] = F))
    : (F = t[57]);
  let I;
  return (
    t[58] !== P || t[59] !== F
      ? ((I = (0, X.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [F, P],
        })),
        (t[58] = P),
        (t[59] = F),
        (t[60] = I))
      : (I = t[60]),
    I
  );
}
function ke(e) {
  let t = (0, Pe.c)(143),
    {
      snapshot: r,
      libraryFileId: i,
      initialCardId: a,
      seededCard: s,
      analyticsContext: c,
      readOnly: l,
      accountId: u,
      userId: d,
      onSaved: m,
      onCardsChanged: h,
      onEditorClose: g,
      onRecoverDraft: _,
      loadFailed: y,
      onRetryLoad: b,
    } = e,
    S = ae(o),
    [C, w] = (0, Y.useState)(null),
    T = (0, Y.useRef)(null),
    E = (0, Y.useId)(),
    D;
  t[0] !== u || t[1] !== i || t[2] !== d
    ? ((D = { accountId: u, userId: d, libraryFileId: i }),
      (t[0] = u),
      (t[1] = i),
      (t[2] = d),
      (t[3] = D))
    : (D = t[3]);
  let O = re(fe, D),
    k = le(O.pending$),
    A = le(O.failed$),
    oe;
  t[4] !== k || t[5] !== l || t[6] !== r
    ? ((oe = r && (l === !1 ? k.reduce(ge, r.artifact) : r.artifact)),
      (t[4] = k),
      (t[5] = l),
      (t[6] = r),
      (t[7] = oe))
    : (oe = t[7]);
  let M = oe,
    N;
  t[8] !== M?.cards || t[9] !== a || t[10] !== s
    ? ((N =
        s ??
        M?.cards.find((e) => {
          let { id: t } = e;
          return t === a;
        })),
      (t[8] = M?.cards),
      (t[9] = a),
      (t[10] = s),
      (t[11] = N))
    : (N = t[11]);
  let P = N,
    F;
  t[12] === A ? (F = t[13]) : ((F = A.at(-1)), (t[12] = A), (t[13] = F));
  let I = F,
    se;
  t[14] !== A || t[15] !== a || t[16] !== I
    ? ((se = a == null ? I : A.find((e) => e.card.id === a)),
      (t[14] = A),
      (t[15] = a),
      (t[16] = I),
      (t[17] = se))
    : (se = t[17]);
  let L = se,
    ce = ee(),
    ue;
  t[18] !== P || t[19] !== L
    ? ((ue = () =>
        L
          ? { card: L.card, previousCard: L.previousCard }
          : P
            ? { card: P, previousCard: P }
            : null),
      (t[18] = P),
      (t[19] = L),
      (t[20] = ue))
    : (ue = t[20]);
  let [R, B] = (0, Y.useState)(ue),
    [V, pe] = (0, Y.useState)(`all`),
    me;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = []), (t[21] = me))
    : (me = t[21]);
  let [_e, ve] = (0, Y.useState)(me),
    [H, U] = (0, Y.useState)(!!L && l === !1),
    [ye, be] = (0, Y.useState)(!1),
    [xe, Ce] = (0, Y.useState)(L?.id ?? null),
    we;
  t[22] === R
    ? (we = t[23])
    : ((we = R != null && (he(R.card.front.trim()) || he(R.card.back.trim()))),
      (t[22] = R),
      (t[23] = we));
  let G = we,
    Te;
  t[24] !== M?.cards || t[25] !== R || t[26] !== r
    ? ((Te =
        r != null &&
        R?.previousCard != null &&
        !M?.cards.some((e) => {
          let { id: t } = e;
          return t === R.card.id;
        })),
      (t[24] = M?.cards),
      (t[25] = R),
      (t[26] = r),
      (t[27] = Te))
    : (Te = t[27]);
  let K = Te;
  I &&
    I.id !== xe &&
    !R &&
    l === !1 &&
    (g == null || I.card.id === a) &&
    (Ce(I.id),
    B({ card: I.card, previousCard: I.previousCard }),
    U(!0),
    be(!1));
  let q =
      c?.surface === `chat_grid` || c?.surface === `chat_editor`
        ? `chat_grid`
        : `library_grid`,
    De;
  t[28] !== c || t[29] !== i || t[30] !== q
    ? ((De = { ...c, libraryFileId: i, surface: q }),
      (t[28] = c),
      (t[29] = i),
      (t[30] = q),
      (t[31] = De))
    : (De = t[31]);
  let J = De,
    Oe = J.surface === `chat_grid` ? `chat_editor` : `library_editor`,
    ke;
  t[32] !== J || t[33] !== Oe
    ? ((ke = { ...J, surface: Oe }), (t[32] = J), (t[33] = Oe), (t[34] = ke))
    : (ke = t[34]);
  let Z = ke,
    Fe;
  t[35] !== u || t[36] !== i || t[37] !== d
    ? ((Fe = [`learning-flashcards-progress`, u, d, i]),
      (t[35] = u),
      (t[36] = i),
      (t[37] = d),
      (t[38] = Fe))
    : (Fe = t[38]);
  let Ie;
  t[39] !== u || t[40] !== i
    ? ((Ie = (e) => {
        let { signal: t } = e;
        return n.safeGet(`/learning/flashcards/{library_file_id}/progress`, {
          additionalHeaders: { "x-openai-use-sheep": `1`, [v]: u },
          parameters: { path: { library_file_id: i } },
          signal: t,
        });
      }),
      (t[39] = u),
      (t[40] = i),
      (t[41] = Ie))
    : (Ie = t[41]);
  let Le = l === !1 && g == null,
    Re;
  t[42] !== Fe || t[43] !== Ie || t[44] !== Le
    ? ((Re = { queryKey: Fe, queryFn: Ie, enabled: Le, staleTime: 0 }),
      (t[42] = Fe),
      (t[43] = Ie),
      (t[44] = Le),
      (t[45] = Re))
    : (Re = t[45]);
  let { data: ze, isError: Be } = te(Re),
    Ve;
  t[46] !== u || t[47] !== S || t[48] !== d
    ? ((Ve = () => S.get(ie) === u && S.get(j) === d),
      (t[46] = u),
      (t[47] = S),
      (t[48] = d),
      (t[49] = Ve))
    : (Ve = t[49]);
  let He = Ve,
    Ue;
  t[50] !== R ||
  t[51] !== K ||
  t[52] !== G ||
  t[53] !== Z ||
  t[54] !== O ||
  t[55] !== He ||
  t[56] !== h ||
  t[57] !== g ||
  t[58] !== _ ||
  t[59] !== m ||
  t[60] !== l ||
  t[61] !== S ||
  t[62] !== r
    ? ((Ue = () => {
        if (!R || !r || l !== !1 || K || !He()) return;
        let e = { id: crypto.randomUUID(), ...R },
          t = {
            edit_id: e.id,
            card_id: R.card.id,
            change_type: R.previousCard == null ? `add` : `edit`,
          };
        if (
          (z(S, `edit_save_attempt`, Z, t),
          !R.card.front.trim() || !R.card.back.trim())
        ) {
          z(S, `edit_save_result`, Z, {
            ...t,
            outcome: `invalid`,
            acknowledged: !1,
            failure_reason: `empty`,
          });
          return;
        }
        if (G) {
          (z(S, `edit_save_result`, Z, {
            ...t,
            outcome: `invalid`,
            acknowledged: !1,
            failure_reason: `length`,
          }),
            U(!0));
          return;
        }
        if (
          R.previousCard?.front === R.card.front &&
          R.previousCard.back === R.card.back
        ) {
          (z(S, `edit_save_result`, Z, {
            ...t,
            outcome: `unchanged`,
            acknowledged: !1,
          }),
            O.clearFailure(S, R.card.id),
            B(null),
            U(!1),
            g?.());
          return;
        }
        (O.enqueue(
          S,
          r,
          {
            ...e,
            card: {
              ...R.card,
              front: R.card.front.trim(),
              back: R.card.back.trim(),
            },
          },
          Z,
          m,
          h,
          _,
        ),
          B(null),
          U(!1),
          be(!0),
          g?.());
      }),
      (t[50] = R),
      (t[51] = K),
      (t[52] = G),
      (t[53] = Z),
      (t[54] = O),
      (t[55] = He),
      (t[56] = h),
      (t[57] = g),
      (t[58] = _),
      (t[59] = m),
      (t[60] = l),
      (t[61] = S),
      (t[62] = r),
      (t[63] = Ue))
    : (Ue = t[63]);
  let We = Ue,
    Ge;
  t[64] !== M?.cards || t[65] !== V || t[66] !== ze?.card_progress
    ? ((Ge = M?.cards.filter(
        (e) =>
          V === `all` ||
          ze?.card_progress[e.id]?.reviews.at(-1)?.outcome ===
            (V === `reviewed` ? `known` : V),
      )),
      (t[64] = M?.cards),
      (t[65] = V),
      (t[66] = ze?.card_progress),
      (t[67] = Ge))
    : (Ge = t[67]);
  let Q = Ge,
    Ke = (0, Y.useRef)(null),
    qe = (0, Y.useRef)(null),
    Je;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Je = new Set()), (t[68] = Je))
    : (Je = t[68]);
  let Ye = (0, Y.useRef)(Je),
    Xe = (0, Y.useRef)(!1),
    Ze;
  t[69] !== V || t[70] !== J || t[71] !== S || t[72] !== Q
    ? ((Ze = (e) => {
        if (!Q) return;
        Xe.current ||
          ((Xe.current = !0),
          z(S, `grid_opened`, J, { card_count: Q.length, filter: V }));
        let t = Q.findIndex(
            (t) => t.id === e.getAttribute(`data-flashcard-id`),
          ),
          n = Q[t];
        n &&
          !Ye.current.has(n.id) &&
          (Ye.current.add(n.id),
          z(S, `card_viewed`, J, {
            card_id: n.id,
            card_position: t + 1,
            card_count: Q.length,
            card_face: `front`,
            filter: V,
          }));
      }),
      (t[69] = V),
      (t[70] = J),
      (t[71] = S),
      (t[72] = Q),
      (t[73] = Ze))
    : (Ze = t[73]);
  let Qe = (0, Y.useEffectEvent)(Ze),
    $ = l === !0 ? void 0 : R?.card.id,
    $e;
  t[74] !== $ || t[75] !== Qe
    ? (($e = () => {
        let e = Ke.current;
        if (e && $ == null)
          return de([e, ...e.querySelectorAll(`[data-flashcard-id]`)], Qe);
      }),
      (t[74] = $),
      (t[75] = Qe),
      (t[76] = $e))
    : ($e = t[76]);
  let et;
  (t[77] !== $ || t[78] !== Q
    ? ((et = [$, Q]), (t[77] = $), (t[78] = Q), (t[79] = et))
    : (et = t[79]),
    (0, Y.useEffect)($e, et));
  let tt;
  t[80] !== R || t[81] !== Z || t[82] !== S
    ? ((tt = () => {
        R &&
          z(S, `editor_opened`, Z, {
            card_id: R.card.id,
            change_type: R.previousCard == null ? `add` : `edit`,
          });
      }),
      (t[80] = R),
      (t[81] = Z),
      (t[82] = S),
      (t[83] = tt))
    : (tt = t[83]);
  let nt = (0, Y.useEffectEvent)(tt),
    rt;
  t[84] !== $ || t[85] !== nt
    ? ((rt = () => {
        let e = qe.current;
        if (!e || $ == null) return;
        let t = !1;
        return de([e], () => {
          t || ((t = !0), nt());
        });
      }),
      (t[84] = $),
      (t[85] = nt),
      (t[86] = rt))
    : (rt = t[86]);
  let it;
  (t[87] !== $ || t[88] !== C
    ? ((it = [$, C]), (t[87] = $), (t[88] = C), (t[89] = it))
    : (it = t[89]),
    (0, Y.useEffect)(rt, it));
  let at;
  t[90] !== R || t[91] !== Z || t[92] !== O || t[93] !== g || t[94] !== S
    ? ((at = () => {
        R &&
          (z(S, `editor_cancelled`, Z, {
            card_id: R.card.id,
            change_type: R.previousCard == null ? `add` : `edit`,
          }),
          O.clearFailure(S, R.card.id),
          B(null),
          U(!1),
          g?.());
      }),
      (t[90] = R),
      (t[91] = Z),
      (t[92] = O),
      (t[93] = g),
      (t[94] = S),
      (t[95] = at))
    : (at = t[95]);
  let ot = at,
    st = `relative flex min-h-0 flex-1 flex-col overflow-hidden ${g == null ? `bg-surface` : `bg-transparent`}`,
    ct;
  t[96] !== R || t[97] !== P || t[98] !== a || t[99] !== r
    ? ((ct =
        r &&
        a &&
        !P &&
        !R &&
        (0, X.jsx)(`p`, {
          role: `status`,
          children: (0, X.jsx)(p, {
            id: `libraryNext.flashcards.missingCard`,
            defaultMessage: `This card is no longer in the deck`,
            description: `Notice in the saved flashcard preview when an inline Edit action refers to a card removed from the current saved deck. The remaining deck can still be viewed.`,
          }),
        })),
      (t[96] = R),
      (t[97] = P),
      (t[98] = a),
      (t[99] = r),
      (t[100] = ct))
    : (ct = t[100]);
  let lt;
  t[101] === l
    ? (lt = t[102])
    : ((lt =
        l === !0 &&
        (0, X.jsx)(`p`, {
          className: `text-secondary select-none`,
          children: (0, X.jsx)(p, {
            id: `libraryNext.flashcards.readOnly`,
            defaultMessage: `View only`,
            description: `Short notice in a saved flashcard preview when editing is unavailable, including historical versions.`,
          }),
        })),
      (t[101] = l),
      (t[102] = lt));
  let ut;
  t[103] === Be
    ? (ut = t[104])
    : ((ut =
        Be &&
        (0, X.jsx)(`p`, {
          role: `status`,
          children: (0, X.jsx)(p, {
            id: `libraryNext.flashcards.progressError`,
            defaultMessage: `Review progress couldn’t be loaded`,
            description: `Notice in a saved flashcard preview when private review history is unavailable. The deck content remains visible.`,
          }),
        })),
      (t[103] = Be),
      (t[104] = ut));
  let dt;
  t[105] !== H || t[106] !== k || t[107] !== ye
    ? ((dt =
        ye &&
        k.length === 0 &&
        !H &&
        (0, X.jsx)(`p`, {
          className: `sr-only`,
          role: `status`,
          children: (0, X.jsx)(p, {
            id: `libraryNext.flashcards.saved`,
            defaultMessage: `Changes saved`,
            description: `Confirmation in the saved flashcard editor after the server accepts the new Library version.`,
          }),
        })),
      (t[105] = H),
      (t[106] = k),
      (t[107] = ye),
      (t[108] = dt))
    : (dt = t[108]);
  let ft;
  t[109] !== M?.title ||
  t[110] !== ot ||
  t[111] !== R ||
  t[112] !== K ||
  t[113] !== G ||
  t[114] !== E ||
  t[115] !== H ||
  t[116] !== ce ||
  t[117] !== y ||
  t[118] !== b ||
  t[119] !== We ||
  t[120] !== l ||
  t[121] !== r ||
  t[122] !== C
    ? ((ft =
        R &&
        l !== !0 &&
        C &&
        (0, X.jsxs)(x, {
          open: !0,
          modal: !1,
          unstyledContent: !0,
          portalContainer: C,
          contentClassName: `@container/flashcard-editor flex h-full w-full items-center justify-center overflow-hidden bg-surface/70 backdrop-blur-sm`,
          showDialogClose: !1,
          onOpenChange: (e) => {
            e || ot();
          },
          contentProps: {
            onInteractOutside: Ne,
            onEscapeKeyDown: Me,
            onCloseAutoFocus: (e) => {
              (e.preventDefault(), T.current?.focus());
            },
          },
          children: [
            (0, X.jsx)(ne, {
              className: `sr-only`,
              children:
                M?.title ??
                (0, X.jsx)(p, {
                  id: `libraryNext.flashcards.dialogTitle`,
                  defaultMessage: `Flashcards`,
                  description: `Accessible dialog title for viewing and editing a saved flashcard deck opened from a conversation.`,
                }),
            }),
            (0, X.jsx)(`button`, {
              className: `absolute inset-0`,
              "aria-label": ce.formatMessage({
                id: `libraryNext.flashcards.editor.close`,
                defaultMessage: `Close editor`,
                description: `Accessible label for the backdrop behind the two editable card faces. Clicking it cancels the current flashcard edit and returns to the saved deck or conversation without saving.`,
              }),
              tabIndex: -1,
              onClick: ot,
            }),
            (0, X.jsxs)(`form`, {
              ref: qe,
              noValidate: !0,
              className: `${W.EditorContents} pointer-events-none relative z-10 my-auto flex max-h-full w-full flex-col items-center gap-4 px-4 py-6 sm:gap-6 sm:px-0`,
              onKeyDown: je,
              onSubmit: (e) => {
                (e.preventDefault(), We());
              },
              children: [
                (0, X.jsxs)(`div`, {
                  className: `${W.EditorFields} grid min-h-0 w-full justify-items-center gap-4 sm:gap-6`,
                  children: [
                    (0, X.jsx)(Se, {
                      name: `front`,
                      autoFocus: !0,
                      label: ce.formatMessage({
                        id: `libraryNext.flashcards.front`,
                        defaultMessage: `Front`,
                        description: `Label for the editable question or prompt side of a saved flashcard.`,
                      }),
                      value: R.card.front,
                      errorId: H ? E : void 0,
                      onChange: (e) =>
                        B({ ...R, card: { ...R.card, front: e } }),
                    }),
                    (0, X.jsx)(Se, {
                      name: `back`,
                      label: ce.formatMessage({
                        id: `libraryNext.flashcards.back`,
                        defaultMessage: `Back`,
                        description: `Label for the editable answer side of a saved flashcard.`,
                      }),
                      value: R.card.back,
                      errorId: H ? E : void 0,
                      onChange: (e) =>
                        B({ ...R, card: { ...R.card, back: e } }),
                    }),
                  ],
                }),
                K &&
                  (0, X.jsx)(`p`, {
                    className: `pointer-events-auto`,
                    role: `alert`,
                    children: (0, X.jsx)(p, {
                      id: `libraryNext.flashcards.missingCard`,
                      defaultMessage: `This card is no longer in the deck`,
                      description: `Notice in the saved flashcard preview when an inline Edit action refers to a card removed from the current saved deck. The remaining deck can still be viewed.`,
                    }),
                  }),
                H &&
                  (0, X.jsx)(`div`, {
                    id: E,
                    className: `pointer-events-auto flex flex-col gap-2`,
                    role: `alert`,
                    children: G
                      ? (0, X.jsx)(p, {
                          id: `libraryNext.flashcards.editorSideLengthError`,
                          defaultMessage: `Use {limit, number} characters or fewer on each side`,
                          description: `Validation error when the front or back of a flashcard exceeds the editor's character limit. Existing card text remains intact so the user can shorten it before saving.`,
                          values: { limit: 400 },
                        })
                      : (0, X.jsx)(p, {
                          id: `libraryNext.flashcards.saveError`,
                          defaultMessage: `Changes weren’t saved. The deck may have changed or editing may be unavailable. Your draft is still here.`,
                          description: `Error in the saved flashcard editor after a rejected write, conflict, or network failure. Draft text is retained so the user can copy it before reloading.`,
                        }),
                  }),
                y &&
                  (0, X.jsxs)(`div`, {
                    className: `pointer-events-auto flex flex-col gap-2`,
                    role: `alert`,
                    children: [
                      (0, X.jsx)(p, {
                        id: `libraryNext.flashcards.loadError`,
                        defaultMessage: `This flashcard deck couldn’t be loaded`,
                        description: `Error in the saved flashcard preview when the current Library deck is unavailable or invalid.`,
                      }),
                      (0, X.jsx)(f, {
                        type: `button`,
                        onClick: b,
                        children: (0, X.jsx)(p, {
                          id: `libraryNext.flashcards.retry`,
                          defaultMessage: `Retry`,
                          description: `Button in the saved flashcard preview that retries loading the current Library deck.`,
                        }),
                      }),
                    ],
                  }),
                (0, X.jsx)(f, {
                  className: `pointer-events-auto`,
                  radius: `full`,
                  type: `submit`,
                  disabled:
                    !r ||
                    l !== !1 ||
                    K ||
                    !R.card.front.trim() ||
                    !R.card.back.trim(),
                  children: (0, X.jsx)(p, {
                    id: `libraryNext.flashcards.save`,
                    defaultMessage: `Save`,
                    description: `Button in the saved flashcard editor that saves text edits or an added card to Library.`,
                  }),
                }),
              ],
            }),
          ],
        })),
      (t[109] = M?.title),
      (t[110] = ot),
      (t[111] = R),
      (t[112] = K),
      (t[113] = G),
      (t[114] = E),
      (t[115] = H),
      (t[116] = ce),
      (t[117] = y),
      (t[118] = b),
      (t[119] = We),
      (t[120] = l),
      (t[121] = r),
      (t[122] = C),
      (t[123] = ft))
    : (ft = t[123]);
  let pt;
  t[124] !== M ||
  t[125] !== R ||
  t[126] !== V ||
  t[127] !== J ||
  t[128] !== g ||
  t[129] !== _e ||
  t[130] !== ze?.card_progress ||
  t[131] !== l ||
  t[132] !== S ||
  t[133] !== Q
    ? ((pt =
        g == null &&
        M &&
        Q &&
        (0, X.jsxs)(`div`, {
          inert: R != null && l !== !0,
          "aria-hidden": (R != null && l !== !0) || void 0,
          className: `flex min-h-0 flex-1 flex-col`,
          children: [
            l === !1 &&
              (0, X.jsx)(`div`, {
                className: `flex h-14 shrink-0 items-center justify-between gap-1 px-2 select-none sm:px-4`,
                children: (0, X.jsx)(`div`, {
                  className: `flex min-w-0 gap-0 text-sm sm:gap-1`,
                  children: [
                    {
                      key: `all`,
                      name: (0, X.jsx)(p, {
                        id: `libraryNext.flashcards.filter.all`,
                        defaultMessage: `All`,
                        description: `Filter tab showing every card in a saved flashcard deck, including cards not yet reviewed.`,
                      }),
                    },
                    {
                      key: `reviewed`,
                      name: (0, X.jsx)(p, {
                        id: `libraryNext.flashcards.filter.known`,
                        defaultMessage: `Know`,
                        description: `Filter tab showing saved flashcards the learner marked as known in their latest review.`,
                      }),
                    },
                    {
                      key: `missed`,
                      name: (0, X.jsx)(p, {
                        id: `libraryNext.flashcards.filter.missed`,
                        defaultMessage: `Don’t know`,
                        description: `Filter tab showing saved flashcards the learner marked as missed in their latest review.`,
                      }),
                    },
                  ].map((e) => {
                    let { key: t, name: n } = e;
                    return (0, X.jsx)(
                      `button`,
                      {
                        type: `button`,
                        "aria-pressed": V === t,
                        className: `shrink-0 cursor-interaction rounded-full px-2 py-2 sm:px-3 ${V === t ? `bg-surface-tertiary text-default` : `text-secondary`}`,
                        onClick: () => {
                          t !== V &&
                            (z(S, `filter_changed`, J, {
                              filter: t,
                              previous_filter: V,
                            }),
                            ve(Q.map(Ae)),
                            pe(t));
                        },
                        children: n,
                      },
                      t,
                    );
                  }),
                }),
              }),
            (0, X.jsxs)(`div`, {
              className: `@container/flashcards min-h-0 flex-1 overflow-auto px-3 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-4 sm:pb-24`,
              children: [
                Q.length === 0 &&
                  V !== `all` &&
                  (0, X.jsx)(`p`, {
                    className: `px-3 py-10 text-center text-sm font-light text-tertiary select-none`,
                    role: `status`,
                    children:
                      V === `reviewed`
                        ? (0, X.jsx)(p, {
                            id: `libraryNext.flashcards.filter.emptyKnown`,
                            defaultMessage: `Review more cards to see which ones you know`,
                            description: `Empty state in the Know tab of a saved flashcard deck when the learner has not marked any cards as known.`,
                          })
                        : (0, X.jsx)(p, {
                            id: `libraryNext.flashcards.filter.emptyMissed`,
                            defaultMessage: `No cards missed yet`,
                            description: `Empty state in the Don't know tab of a saved flashcard deck when the learner has not marked any cards as missed.`,
                          }),
                  }),
                (0, X.jsx)(Ee, {
                  gridRef: Ke,
                  previousVisibleCardIds: _e,
                  cards: Q.map((e) => ({
                    ...e,
                    outcome: ze?.card_progress[e.id]?.reviews.at(-1)?.outcome,
                  })),
                  canAdd: l === !1 && V === `all` && M.cards.length < 100,
                  readOnly: l !== !1,
                  onEdit: (e, t) => {
                    ((T.current = t), be(!1), B({ card: e, previousCard: e }));
                  },
                  onAdd: () => {
                    ((T.current =
                      document.activeElement instanceof HTMLButtonElement
                        ? document.activeElement
                        : null),
                      be(!1));
                    let e = { id: crypto.randomUUID(), front: ``, back: `` };
                    (z(S, `add_card_clicked`, J, {
                      card_id: e.id,
                      card_count: M.cards.length,
                    }),
                      B({ card: e, previousCard: void 0 }));
                  },
                }),
              ],
            }),
          ],
        })),
      (t[124] = M),
      (t[125] = R),
      (t[126] = V),
      (t[127] = J),
      (t[128] = g),
      (t[129] = _e),
      (t[130] = ze?.card_progress),
      (t[131] = l),
      (t[132] = S),
      (t[133] = Q),
      (t[134] = pt))
    : (pt = t[134]);
  let mt;
  return (
    t[135] !== st ||
    t[136] !== ct ||
    t[137] !== lt ||
    t[138] !== ut ||
    t[139] !== dt ||
    t[140] !== ft ||
    t[141] !== pt
      ? ((mt = (0, X.jsxs)(`div`, {
          ref: w,
          className: st,
          children: [ct, lt, ut, dt, ft, pt],
        })),
        (t[135] = st),
        (t[136] = ct),
        (t[137] = lt),
        (t[138] = ut),
        (t[139] = dt),
        (t[140] = ft),
        (t[141] = pt),
        (t[142] = mt))
      : (mt = t[142]),
    mt
  );
}
function Ae(e) {
  let { id: t } = e;
  return t;
}
function je(e) {
  e.key === `Enter` &&
    (e.metaKey || e.ctrlKey) &&
    (e.preventDefault(), e.currentTarget.requestSubmit());
}
function Me(e) {
  return e.stopPropagation();
}
function Ne(e) {
  return e.preventDefault();
}
var Pe, Y, X;
function Z() {
  return (Z = e(() => {
    ((Pe = N()),
      se(),
      F(),
      D(),
      I(),
      (Y = w()),
      m(),
      oe(),
      s(),
      h(),
      P(),
      _(),
      L(),
      c(),
      u(),
      _e(),
      B(),
      Te(),
      De(),
      R(),
      me(),
      pe(),
      xe(),
      (X = E()));
  }))();
}
export { Z as n, J as t };
//# sourceMappingURL=preview-e4d22276e03c.js.map
