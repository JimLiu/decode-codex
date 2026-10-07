const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./recording-control-1dc10c07e290.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BS as n,
  BT as r,
  Bg as i,
  Bvt as a,
  Dtn as o,
  Ev as s,
  FE as c,
  Gvt as l,
  Hy as u,
  IE as d,
  ME as f,
  Nin as p,
  Oin as m,
  Otn as h,
  PE as g,
  Q3 as _,
  QT as v,
  Qcn as y,
  Qun as b,
  R5 as x,
  Rin as ee,
  Rv as S,
  Stn as C,
  TE as w,
  Uy as te,
  VS as T,
  XT as E,
  _E as D,
  _Yt as O,
  aat as k,
  cS as A,
  cfn as j,
  dYt as M,
  eln as N,
  ex as ne,
  f7t as re,
  gYt as P,
  hE as ie,
  hst as ae,
  i9t as F,
  iat as I,
  jjt as oe,
  kjt as se,
  lkt as ce,
  mkt as le,
  mst as L,
  mtt as ue,
  ox as de,
  r9t as fe,
  ret as R,
  sS as pe,
  sfn as z,
  uYt as me,
  vtt as he,
  wE as ge,
  xtn as _e,
  y7t as B,
  zT as ve,
  zg as ye,
} from "./app-shared-122c56612a72.js";
import { Jen as V, qen as H } from "./app-initial-69cd8dbddec5.js";
import {
  n as be,
  r as xe,
} from "./PopcornCommentsSidebarLayout-2bd70ffdbb16.js";
function Se(e) {
  let t = (0, U.c)(27),
    {
      data: n,
      isFetching: r,
      isError: i,
      onRetry: a,
      pending: o,
      before: s,
      loadingHistory: c,
      historyError: l,
      onLoadHistory: u,
    } = e,
    d = o !== void 0 && o,
    m = s !== void 0 && s,
    h = c !== void 0 && c,
    g = l !== void 0 && l,
    _ = (0, W.useRef)(null),
    v = (0, W.useRef)(!0),
    y = (0, W.useRef)(null),
    b;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = () => {
        let e = _.current;
        if (!e) return;
        let t = e.getBoundingClientRect(),
          n = [...e.querySelectorAll(`[data-entry-key]`)].find(
            (e) => e.getBoundingClientRect().bottom > t.top,
          );
        y.current = n
          ? {
              key: n.dataset.entryKey ?? ``,
              top: n.getBoundingClientRect().top - t.top,
            }
          : null;
      }),
      (t[0] = b))
    : (b = t[0]);
  let ee = b,
    S;
  if (
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((S = () => {
          let e = _.current;
          if (e) {
            if (v.current) e.scrollTop = e.scrollHeight;
            else if (y.current) {
              let t = y.current,
                n = [...e.querySelectorAll(`[data-entry-key]`)].find(
                  (e) => e.dataset.entryKey === t.key,
                );
              n &&
                (e.scrollTop +=
                  n.getBoundingClientRect().top -
                  e.getBoundingClientRect().top -
                  t.top);
            }
            ee();
          }
        }),
        (t[1] = S))
      : (S = t[1]),
    (0, W.useLayoutEffect)(S),
    i && !r && n == null)
  ) {
    let e;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, G.jsx)(`p`, {
          role: `alert`,
          className: `text-secondary`,
          children: (0, G.jsx)(p, {
            id: `codex.space.page.transcript.error`,
            defaultMessage: `Couldn’t load the transcript`,
            description: `Error shown when the meeting transcript request fails`,
          }),
        })),
        (t[2] = e))
      : (e = t[2]);
    let n;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, G.jsx)(p, {
          id: `codex.space.page.transcript.retry`,
          defaultMessage: `Retry`,
          description: `Button to retry loading the meeting transcript`,
        })),
        (t[3] = n))
      : (n = t[3]);
    let r;
    return (
      t[4] === a
        ? (r = t[5])
        : ((r = (0, G.jsxs)(`div`, {
            className: `flex flex-col items-start gap-2 px-4 pt-2 pb-4`,
            children: [
              e,
              (0, G.jsx)(f, {
                color: `outline`,
                size: `compact`,
                onClick: a,
                children: n,
              }),
            ],
          })),
          (t[4] = a),
          (t[5] = r)),
      r
    );
  }
  if (n?.status === `available` && (n.entries.length > 0 || m)) {
    let e;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = () => {
          let e = _.current;
          e &&
            ((v.current = e.scrollHeight - e.scrollTop - e.clientHeight < 32),
            ee());
        }),
        (t[6] = e))
      : (e = t[6]);
    let o;
    t[7] !== m || t[8] !== h || t[9] !== u
      ? ((o = m
          ? (0, G.jsx)(f, {
              color: `ghost`,
              size: `compact`,
              loading: h,
              disabled: h,
              onClick: u,
              children: (0, G.jsx)(p, {
                id: `codex.space.page.transcript.earlier`,
                defaultMessage: `Load earlier transcript`,
                description: `Load the preceding part of a meeting transcript`,
              }),
            })
          : null),
        (t[7] = m),
        (t[8] = h),
        (t[9] = u),
        (t[10] = o))
      : (o = t[10]);
    let s;
    t[11] !== g || t[12] !== i || t[13] !== r || t[14] !== u || t[15] !== a
      ? ((s =
          i || g
            ? (0, G.jsx)(f, {
                color: `ghost`,
                size: `compact`,
                loading: r && !g,
                disabled: r && !g,
                onClick: g ? u : a,
                children: (0, G.jsx)(p, {
                  id: `codex.space.page.transcript.refreshError`,
                  defaultMessage: `Couldn’t update transcript. Retry`,
                  description: `Retry a transcript update while retaining already loaded text`,
                }),
              })
            : null),
        (t[11] = g),
        (t[12] = i),
        (t[13] = r),
        (t[14] = u),
        (t[15] = a),
        (t[16] = s))
      : (s = t[16]);
    let c;
    t[17] === n.entries
      ? (c = t[18])
      : ((c = n.entries.map(Ce)), (t[17] = n.entries), (t[18] = c));
    let l;
    return (
      t[19] !== c || t[20] !== o || t[21] !== s
        ? ((l = (0, G.jsxs)(`div`, {
            ref: _,
            className: `flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pt-2 pb-4 text-sm leading-5 select-text`,
            onScroll: e,
            children: [o, s, c],
          })),
          (t[19] = c),
          (t[20] = o),
          (t[21] = s),
          (t[22] = l))
        : (l = t[22]),
      l
    );
  }
  let C;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, G.jsx)(x, {})), (t[23] = C))
    : (C = t[23]);
  let w;
  return (
    t[24] !== n || t[25] !== d
      ? ((w = (0, G.jsx)(`div`, {
          className: `min-h-0 flex-1 overflow-y-auto px-2 pt-2 pb-4`,
          children: (0, G.jsxs)(`div`, {
            role: `status`,
            className: `flex flex-col items-center gap-4 px-8 pt-40 text-center text-secondary select-none`,
            children: [
              C,
              (0, G.jsx)(`p`, {
                className: `text-base leading-4 font-medium`,
                children:
                  d || n == null
                    ? (0, G.jsx)(p, {
                        id: `codex.space.page.transcript.emptyDescription`,
                        defaultMessage: `Transcript will appear here`,
                        description: `Empty state shown beneath a microphone icon while waiting for the first meeting transcript text`,
                      })
                    : (0, G.jsx)(p, {
                        id: `codex.space.page.transcript.unavailable`,
                        defaultMessage: `No transcript available`,
                        description: `Empty state for a completed meeting with no transcript text, or a transcript that is no longer accessible`,
                      }),
              }),
            ],
          }),
        })),
        (t[24] = n),
        (t[25] = d),
        (t[26] = w))
      : (w = t[26]),
    w
  );
}
function Ce(e, t) {
  return (0, G.jsxs)(
    `div`,
    {
      "data-entry-key": `id` in e ? String(e.id) : t,
      className: `flex flex-col gap-1`,
      children: [
        (0, G.jsx)(`p`, {
          className: `font-medium text-secondary`,
          dir: `auto`,
          children:
            e.speaker ??
            (0, G.jsx)(p, {
              id: `codex.space.page.transcript.speaker`,
              defaultMessage: `Speaker`,
              description: `Fallback label for a transcript utterance with no known speaker`,
            }),
        }),
        (0, G.jsx)(`p`, {
          className: `break-words whitespace-pre-wrap`,
          dir: `auto`,
          children: e.message,
        }),
      ],
    },
    `id` in e ? String(e.id) : t,
  );
}
var U, W, G;
function K() {
  return (K = e(() => {
    ((U = z()), (W = j()), m(), g(), he(), (G = N()));
  }))();
}
function we(e, t, n = !1) {
  if (t == null) return null;
  if (n && e?.source !== t.source) return e ?? null;
  if (
    !(
      e?.source === t.source &&
      (n || t.incremental || t.source.startsWith(`snapshot:`))
    ) ||
    e == null
  )
    return t;
  let r = new Map(e.updates.map((e) => [e.id, e]));
  for (let e of t.updates)
    (r.get(e.id)?.revision ?? -1) <= e.revision && r.set(e.id, e);
  return {
    ...(n ? e : t),
    updates: [...r.values()],
    before: n ? t.before : e.before,
  };
}
function Te(e) {
  let t = (e?.updates ?? [])
    .filter((e) => !e.isDeleted)
    .map((e) => ({
      ...e,
      speaker:
        e.speaker ?? e.speakerId ?? e.diarizationLabel ?? e.speakerSource,
    }))
    .sort(
      (t, n) =>
        (e?.source.startsWith(`snapshot:`)
          ? t.id.localeCompare(n.id, void 0, { numeric: !0 })
          : t.offsetSeconds - n.offsetSeconds) ||
        (t.logicalSegmentId ?? t.id).localeCompare(
          n.logicalSegmentId ?? n.id,
          void 0,
          { numeric: !0 },
        ) ||
        (t.fragmentIndex ?? 0) - (n.fragmentIndex ?? 0) ||
        t.id.localeCompare(n.id, void 0, { numeric: !0 }),
    );
  if (!e?.source.startsWith(`snapshot:`))
    return t.filter((e) => e.message.trim());
  let n = new Map();
  for (let e of t) {
    let t = /^(\d+):\d+$/.exec(e.id)?.[1] ?? e.id,
      r = n.get(t);
    r ? (r.message += e.message) : n.set(t, { ...e, id: t });
  }
  return [...n.values()].filter((e) => e.message.trim());
}
function Ee(e) {
  return (
    document.addEventListener(`visibilitychange`, e),
    () => document.removeEventListener(`visibilitychange`, e)
  );
}
function De() {
  return document.visibilityState !== `hidden`;
}
function Oe(e) {
  return e instanceof se && [401, 403, 404].includes(e.status);
}
function ke(e) {
  let t = (0, q.c)(13),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ pageId: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = B(V),
    a = B(ce);
  if (i == null || a == null) return null;
  let o;
  t[3] !== i || t[4] !== n || t[5] !== a
    ? ((o = JSON.stringify([i, a, n])),
      (t[3] = i),
      (t[4] = n),
      (t[5] = a),
      (t[6] = o))
    : (o = t[6]);
  let s;
  return (
    t[7] !== i || t[8] !== n || t[9] !== r || t[10] !== o || t[11] !== a
      ? ((s = (0, Y.jsx)(Ae, { accountId: i, pageId: n, userId: a, ...r }, o)),
        (t[7] = i),
        (t[8] = n),
        (t[9] = r),
        (t[10] = o),
        (t[11] = a),
        (t[12] = s))
      : (s = t[12]),
    s
  );
}
function Ae(e) {
  let t = (0, q.c)(119),
    {
      accountId: n,
      pageId: r,
      userId: i,
      open: o,
      panelContainer: s,
      onOpenChange: c,
    } = e,
    l = ee(),
    u;
  t[0] === l
    ? (u = t[1])
    : ((u = l.formatMessage({
        id: `codex.space.page.transcript.trigger`,
        defaultMessage: `Transcript`,
        description: `Label of the toolbar action that opens the meeting transcript associated with a Page`,
      })),
      (t[0] = l),
      (t[1] = u));
  let d = u,
    p = (0, J.useRef)(null),
    m;
  t[2] === l
    ? (m = t[3])
    : ((m = l.formatMessage({
        id: `codex.space.page.transcript.close`,
        defaultMessage: `Close transcript`,
        description: `Close the meeting transcript sidebar`,
      })),
      (t[2] = l),
      (t[3] = m));
  let h = m,
    g = O(),
    _ = (0, J.useSyncExternalStore)(Ee, De, Pe),
    v;
  t[4] !== n || t[5] !== r || t[6] !== i
    ? ((v = [`meeting-note-page-transcript-window`, n, i, r]),
      (t[4] = n),
      (t[5] = r),
      (t[6] = i),
      (t[7] = v))
    : (v = t[7]);
  let y = v,
    b;
  t[8] !== n || t[9] !== r || t[10] !== i
    ? ((b = [`meeting-note-page-state`, n, i, r]),
      (t[8] = n),
      (t[9] = r),
      (t[10] = i),
      (t[11] = b))
    : (b = t[11]);
  let x = b,
    S;
  t[12] === r
    ? (S = t[13])
    : ((S = async (e) => {
        let { signal: t } = e,
          n = performance.now();
        try {
          let e = await a.safeGet(`/record/pages/{page_id}`, {
            parameters: { path: { page_id: r } },
            signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
          });
          return {
            response: e,
            refreshDeadline:
              e?.refresh?.remainingMs == null
                ? null
                : n + e.refresh.remainingMs,
          };
        } catch (e) {
          let t = e;
          if (Oe(t)) return { response: null, refreshDeadline: null };
          throw t;
        }
      }),
      (t[12] = r),
      (t[13] = S));
  let C;
  t[14] !== g || t[15] !== x
    ? ((C = (e) => {
        let t = g.getQueryData(x)?.refreshDeadline;
        return e < 2 && (t == null || performance.now() + 4e3 * 2 ** e < t);
      }),
      (t[14] = g),
      (t[15] = x),
      (t[16] = C))
    : (C = t[16]);
  let w;
  t[17] !== x || t[18] !== S || t[19] !== C || t[20] !== _
    ? ((w = {
        queryKey: x,
        queryFn: S,
        enabled: _,
        gcTime: 0,
        staleTime: 0,
        refetchInterval: Ne,
        retry: C,
        retryDelay: Me,
      }),
      (t[17] = x),
      (t[18] = S),
      (t[19] = C),
      (t[20] = _),
      (t[21] = w))
    : (w = t[21]);
  let { data: te, isError: T, refetch: E } = M(w),
    D = te?.response,
    k = te?.refreshDeadline,
    [A, j] = (0, J.useState)(je),
    N = k != null && A >= k,
    ne,
    re;
  (t[22] !== k || t[23] !== _
    ? ((ne = () => {
        if (k == null || !_) return;
        let e = setTimeout(
          () => j(performance.now()),
          Math.max(0, k - performance.now()),
        );
        return () => clearTimeout(e);
      }),
      (re = [k, _]),
      (t[22] = k),
      (t[23] = _),
      (t[24] = ne),
      (t[25] = re))
    : ((ne = t[24]), (re = t[25])),
    (0, J.useEffect)(ne, re));
  let P = N || T ? `ready` : D?.phase,
    [ie, ae] = (0, J.useState)();
  ie === void 0 && P != null && ae(P === `transcribing` || P === `processing`);
  let F = o ?? ie ?? !1,
    I = D != null || T,
    oe = D?.phase,
    ce = N || T,
    le;
  t[26] !== y || t[27] !== oe || t[28] !== ce
    ? ((le = [...y, oe, ce]),
      (t[26] = y),
      (t[27] = oe),
      (t[28] = ce),
      (t[29] = le))
    : (le = t[29]);
  let L = le,
    de = (0, J.useRef)(0),
    R;
  t[30] !== r || t[31] !== g || t[32] !== L
    ? ((R = async (e) => {
        let { signal: t } = e,
          n = g.getQueryData(L);
        try {
          let e = await a.safeGet(`/record/pages/{page_id}/transcript-window`, {
            parameters: {
              path: { page_id: r },
              query: { cursor: n?.cursor ?? void 0 },
            },
            signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
          });
          return ((de.current = 0), we(g.getQueryData(L), e));
        } catch (e) {
          let n = e;
          if (Oe(n)) return ((de.current = 0), null);
          throw (t.aborted || (de.current += 1), n);
        }
      }),
      (t[30] = r),
      (t[31] = g),
      (t[32] = L),
      (t[33] = R))
    : (R = t[33]);
  let pe = F && _ && I,
    z;
  t[34] === P
    ? (z = t[35])
    : ((z = (e) =>
        (e.state.data !== void 0 && e.state.data == null) ||
        (P !== `transcribing` && P !== `processing`) ||
        (P === `processing` && e.state.data?.status === `final`)
          ? !1
          : Math.min(3e4, 3e3 * 2 ** Math.min(de.current, 4))),
      (t[34] = P),
      (t[35] = z));
  let me;
  t[36] !== L || t[37] !== R || t[38] !== pe || t[39] !== z
    ? ((me = {
        queryKey: L,
        queryFn: R,
        enabled: pe,
        gcTime: 0,
        staleTime: 0,
        refetchInterval: z,
        retry: !1,
      }),
      (t[36] = L),
      (t[37] = R),
      (t[38] = pe),
      (t[39] = z),
      (t[40] = me))
    : (me = t[40]);
  let { data: he, isError: ge, isFetching: _e, refetch: B } = M(me),
    [ve, ye] = (0, J.useState)(),
    V = he;
  (V === void 0 && (V = ve), I || (V = null), V !== ve && ye(V));
  let [H, xe] = (0, J.useState)(!1),
    [Ce, U] = (0, J.useState)(null),
    W,
    G;
  (t[41] !== n ||
  t[42] !== I ||
  t[43] !== F ||
  t[44] !== r ||
  t[45] !== g ||
  t[46] !== i ||
  t[47] !== _
    ? ((W = () => {
        ((!F || !_ || !I) &&
          g.cancelQueries({
            queryKey: [`meeting-note-page-transcript-window`, n, i, r],
          }),
          _ ||
            g.cancelQueries({
              queryKey: [`meeting-note-page-state`, n, i, r],
            }));
      }),
      (G = [F, _, I, g, n, i, r]),
      (t[41] = n),
      (t[42] = I),
      (t[43] = F),
      (t[44] = r),
      (t[45] = g),
      (t[46] = i),
      (t[47] = _),
      (t[48] = W),
      (t[49] = G))
    : ((W = t[48]), (G = t[49])),
    (0, J.useEffect)(W, G));
  let K, ke;
  (t[50] !== n || t[51] !== N || t[52] !== r || t[53] !== g || t[54] !== i
    ? ((K = () => {
        N &&
          g.cancelQueries({ queryKey: [`meeting-note-page-state`, n, i, r] });
      }),
      (ke = [N, g, n, i, r]),
      (t[50] = n),
      (t[51] = N),
      (t[52] = r),
      (t[53] = g),
      (t[54] = i),
      (t[55] = K),
      (t[56] = ke))
    : ((K = t[55]), (ke = t[56])),
    (0, J.useEffect)(K, ke));
  let Ae, X;
  (t[57] !== n || t[58] !== r || t[59] !== g || t[60] !== i
    ? ((Ae = () => () => {
        g.cancelQueries({
          queryKey: [`meeting-note-page-transcript-window`, n, i, r],
        });
      }),
      (X = [g, n, i, r]),
      (t[57] = n),
      (t[58] = r),
      (t[59] = g),
      (t[60] = i),
      (t[61] = Ae),
      (t[62] = X))
    : ((Ae = t[61]), (X = t[62])),
    (0, J.useEffect)(Ae, X));
  let Z = Te(V),
    Be;
  t[63] !== V ||
  t[64] !== r ||
  t[65] !== g ||
  t[66] !== L ||
  t[67] !== Z ||
  t[68] !== y ||
  t[69] !== x
    ? ((Be = () =>
        V?.before
          ? (async () => {
              let e = V,
                t = new Set();
              for (; e.before; ) {
                let n = e.before,
                  i = g.getQueryData(x),
                  o = g.getQueryState(L);
                if (
                  t.has(n) ||
                  o == null ||
                  (o.data !== void 0 && o.data == null) ||
                  (i !== void 0 && i.response == null)
                )
                  throw Error(`Transcript copy is no longer available`);
                t.add(n);
                let s = await g.fetchQuery({
                  queryKey: [...L, `copy`, n],
                  queryFn: async (e) => {
                    let { signal: t } = e;
                    try {
                      return await a.safeGet(
                        `/record/pages/{page_id}/transcript-window`,
                        {
                          parameters: {
                            path: { page_id: r },
                            query: { before: n },
                          },
                          signal: AbortSignal.any([
                            t,
                            AbortSignal.timeout(15e3),
                          ]),
                        },
                      );
                    } catch (e) {
                      let t = e;
                      if (Oe(t)) return null;
                      throw t;
                    }
                  },
                  gcTime: 0,
                  staleTime: 0,
                  retry: !1,
                });
                if (s == null)
                  throw (
                    g.cancelQueries({ queryKey: y }),
                    g.setQueriesData({ queryKey: y }, null),
                    Error(`Transcript copy is no longer available`)
                  );
                if (s.source !== e.source)
                  throw Error(`Transcript changed while preparing copy`);
                let c = we(e, s, !0);
                if (c == null)
                  throw Error(`Transcript copy is no longer available`);
                e = c;
              }
              let n = g.getQueryData(x),
                i = g.getQueryState(L);
              if (
                i == null ||
                (i.data !== void 0 && i.data == null) ||
                (n !== void 0 && n.response == null)
              )
                throw Error(`Transcript copy is no longer available`);
              return Te(e);
            })()
          : Z),
      (t[63] = V),
      (t[64] = r),
      (t[65] = g),
      (t[66] = L),
      (t[67] = Z),
      (t[68] = y),
      (t[69] = x),
      (t[70] = Be))
    : (Be = t[70]);
  let Ve = Be,
    He;
  t[71] !== V ||
  t[72] !== H ||
  t[73] !== r ||
  t[74] !== g ||
  t[75] !== L ||
  t[76] !== B ||
  t[77] !== y ||
  t[78] !== U ||
  t[79] !== xe
    ? ((He = async () => {
        if (V?.before && !H) {
          (xe(!0), U(null));
          try {
            let e = await g.fetchQuery({
              queryKey: [...L, `history`, V.before],
              queryFn: (e) => {
                let { signal: t } = e;
                return a.safeGet(`/record/pages/{page_id}/transcript-window`, {
                  parameters: {
                    path: { page_id: r },
                    query: { before: V.before },
                  },
                  signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
                });
              },
              gcTime: 0,
              staleTime: 0,
              retry: !1,
            });
            e == null
              ? (await g.cancelQueries({ queryKey: y }),
                g.setQueriesData({ queryKey: y }, null))
              : g.setQueryData(L, (t) => {
                  let n = t;
                  return (
                    n === void 0 && (n = V),
                    n?.before === V.before ? we(n, e, !0) : t
                  );
                });
          } catch (e) {
            let t = e;
            Oe(t)
              ? (await g.cancelQueries({ queryKey: y }),
                g.setQueriesData({ queryKey: y }, null))
              : t instanceof se && t.status === 409
                ? B()
                : t instanceof fe || U({ source: V.source, before: V.before });
          }
          xe(!1);
        }
      }),
      (t[71] = V),
      (t[72] = H),
      (t[73] = r),
      (t[74] = g),
      (t[75] = L),
      (t[76] = B),
      (t[77] = y),
      (t[78] = U),
      (t[79] = xe),
      (t[80] = He))
    : (He = t[80]);
  let Ue = He,
    We;
  t[81] !== I ||
  t[82] !== h ||
  t[83] !== Ve ||
  t[84] !== V ||
  t[85] !== Ce ||
  t[86] !== ge ||
  t[87] !== _e ||
  t[88] !== Ue ||
  t[89] !== H ||
  t[90] !== c ||
  t[91] !== F ||
  t[92] !== s ||
  t[93] !== B ||
  t[94] !== Z ||
  t[95] !== d
    ? ((We =
        s == null
          ? null
          : (0, Re.createPortal)(
              (0, Y.jsx)(Fe, {
                open: F && I,
                children: (0, Y.jsx)(be, {
                  embedded: !0,
                  labels: { sidebar: d, heading: d, close: h },
                  onClose: () => {
                    (c(!1), p.current?.focus());
                  },
                  closeButton: (0, Y.jsxs)(`div`, {
                    className: `flex items-center gap-1`,
                    children: [
                      I && V != null && (Z.length > 0 || V.before)
                        ? (0, Y.jsx)(Le, { copyEntries: Ve })
                        : null,
                      (0, Y.jsx)(f, {
                        "aria-label": h,
                        color: `ghostSecondary`,
                        size: `formatToolbar`,
                        uniform: !0,
                        onClick: () => {
                          (c(!1), p.current?.focus());
                        },
                        children: (0, Y.jsx)(ue, {}),
                      }),
                    ],
                  }),
                  children: (0, Y.jsx)(Se, {
                    data:
                      !I || V == null
                        ? null
                        : {
                            status:
                              Z.length || V.before
                                ? `available`
                                : `unavailable`,
                            entries: Z,
                          },
                    pending:
                      V?.status === `pending` || V?.status === `preliminary`,
                    before: V?.before != null,
                    loadingHistory: H,
                    historyError:
                      V?.before != null &&
                      Ce?.source === V.source &&
                      Ce.before === V.before,
                    onLoadHistory: () => void Ue(),
                    isFetching: _e,
                    isError: ge,
                    onRetry: () => void B(),
                  }),
                }),
              }),
              s,
            )),
      (t[81] = I),
      (t[82] = h),
      (t[83] = Ve),
      (t[84] = V),
      (t[85] = Ce),
      (t[86] = ge),
      (t[87] = _e),
      (t[88] = Ue),
      (t[89] = H),
      (t[90] = c),
      (t[91] = F),
      (t[92] = s),
      (t[93] = B),
      (t[94] = Z),
      (t[95] = d),
      (t[96] = We))
    : (We = t[96]);
  let Ge = We;
  if (!I || P == null) return Ge;
  let Ke;
  t[97] !== c || t[98] !== F || t[99] !== E || t[100] !== T
    ? ((Ke = () => {
        (!F && T && E(), c(!F));
      }),
      (t[97] = c),
      (t[98] = F),
      (t[99] = E),
      (t[100] = T),
      (t[101] = Ke))
    : (Ke = t[101]);
  let Q = Ke,
    qe;
  t[102] !== F || t[103] !== P || t[104] !== Q
    ? ((qe = (0, Y.jsx)(Ie, { phase: P, triggerRef: p, open: F, onToggle: Q })),
      (t[102] = F),
      (t[103] = P),
      (t[104] = Q),
      (t[105] = qe))
    : (qe = t[105]);
  let Je = qe,
    $;
  t[106] !== n ||
  t[107] !== Je ||
  t[108] !== N ||
  t[109] !== F ||
  t[110] !== D ||
  t[111] !== T ||
  t[112] !== Q ||
  t[113] !== i ||
  t[114] !== _
    ? (($ =
        D?.phase === `transcribing` && D.sourceMeetingId
          ? (0, Y.jsx)(J.Suspense, {
              fallback: Je,
              children: (0, Y.jsx)(
                ze,
                {
                  accountId: n,
                  userId: i,
                  meetingId: D.sourceMeetingId,
                  visible: _,
                  fallback: Je,
                  processing: (0, Y.jsx)(Ie, {
                    phase: N || T ? `ready` : `processing`,
                    triggerRef: p,
                    open: F,
                    onToggle: Q,
                  }),
                  children: (e) =>
                    (0, Y.jsx)(Ie, {
                      phase: `transcribing`,
                      triggerRef: p,
                      open: F,
                      onToggle: Q,
                      stop: e,
                    }),
                },
                D.sourceMeetingId,
              ),
            })
          : Je),
      (t[106] = n),
      (t[107] = Je),
      (t[108] = N),
      (t[109] = F),
      (t[110] = D),
      (t[111] = T),
      (t[112] = Q),
      (t[113] = i),
      (t[114] = _),
      (t[115] = $))
    : ($ = t[115]);
  let Ye;
  return (
    t[116] !== Ge || t[117] !== $
      ? ((Ye = (0, Y.jsxs)(Y.Fragment, { children: [$, Ge] })),
        (t[116] = Ge),
        (t[117] = $),
        (t[118] = Ye))
      : (Ye = t[118]),
    Ye
  );
}
function je() {
  return performance.now();
}
function Me(e) {
  return 4e3 * 2 ** e;
}
function Ne(e) {
  let t = e.state.data?.response;
  if (t == null || e.state.status === `error`) return !1;
  if (t.refresh === void 0)
    return t.phase === `transcribing` || t.phase === `processing` ? 4e3 : !1;
  if (t.refresh == null) return !1;
  let n = e.state.data?.refreshDeadline;
  return n != null && performance.now() + t.refresh.afterMs >= n
    ? !1
    : t.refresh.afterMs;
}
function Pe() {
  return !1;
}
function Fe(e) {
  let t = (0, q.c)(9),
    { open: n, children: r } = e,
    [i, a] = (0, J.useState)(null),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Y.jsx)(`div`, {
        ref: a,
        className: `flex h-full min-h-0 flex-col`,
      })),
      (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === n
    ? (s = t[2])
    : ((s = (0, Y.jsx)(S, { open: n, size: `compact`, children: o })),
      (t[1] = n),
      (t[2] = s));
  let c;
  t[3] !== r || t[4] !== i
    ? ((c = i == null ? null : (0, Re.createPortal)(r, i)),
      (t[3] = r),
      (t[4] = i),
      (t[5] = c))
    : (c = t[5]);
  let l;
  return (
    t[6] !== s || t[7] !== c
      ? ((l = (0, Y.jsxs)(Y.Fragment, { children: [s, c] })),
        (t[6] = s),
        (t[7] = c),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
function Ie(e) {
  let t = (0, q.c)(52),
    { phase: n, triggerRef: i, open: a, onToggle: s, stop: l } = e,
    u = ee(),
    d = r(),
    f = n === `transcribing` || n === `processing` || n === `personalizing`,
    p;
  t[0] === u
    ? (p = t[1])
    : ((p = u.formatMessage({
        id: `codex.space.page.transcript.trigger`,
        defaultMessage: `Transcript`,
        description: `Label of the toolbar action that opens the meeting transcript associated with a Page`,
      })),
      (t[0] = u),
      (t[1] = p));
  let m = p;
  if (n === `transcribing`) {
    let e;
    (t[2] === u
      ? (e = t[3])
      : ((e = u.formatMessage({
          id: `codex.space.page.meeting.takingNotes`,
          defaultMessage: `Taking notes`,
          description: `Transcript toolbar action while the meeting is recording`,
        })),
        (t[2] = u),
        (t[3] = e)),
      (m = e));
  } else if (n === `processing`) {
    let e;
    (t[4] === u
      ? (e = t[5])
      : ((e = u.formatMessage({
          id: `codex.space.page.meeting.processing`,
          defaultMessage: `Processing`,
          description: `Meeting notes are being prepared`,
        })),
        (t[4] = u),
        (t[5] = e)),
      (m = e));
  } else if (n === `personalizing`) {
    let e;
    (t[6] === u
      ? (e = t[7])
      : ((e = u.formatMessage({
          id: `codex.space.page.meeting.personalizing`,
          defaultMessage: `Personalizing`,
          description: `Meeting notes are saved and optional personalization is still in progress`,
        })),
        (t[6] = u),
        (t[7] = e)),
      (m = e));
  }
  let h;
  t[8] !== u || t[9] !== a
    ? ((h = a
        ? u.formatMessage({
            id: `codex.space.page.transcript.hide`,
            defaultMessage: `Hide transcript`,
            description: `Tooltip for closing the meeting transcript pane`,
          })
        : u.formatMessage({
            id: `codex.space.page.transcript.show`,
            defaultMessage: `Show transcript`,
            description: `Tooltip for opening the meeting transcript pane`,
          })),
      (t[8] = u),
      (t[9] = a),
      (t[10] = h))
    : (h = t[10]);
  let g = h,
    _;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Y.jsx)(ie, { icon: { assets: { 16: te, 20: k } } })),
      (t[11] = _))
    : (_ = t[11]);
  let v = _;
  if (f) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(c, { as: `span`, className: `icon-xs` })), (t[12] = e))
      : (e = t[12]),
      (v = e));
  }
  let y = l;
  if (n === `failed`) {
    let e;
    t[13] === u
      ? (e = t[14])
      : ((e = u.formatMessage({
          id: `codex.space.page.meeting.notesFailed`,
          defaultMessage: `Notes failed`,
          description: `Tooltip and accessible label for the meeting note processing failure indicator beside Transcript`,
        })),
        (t[13] = u),
        (t[14] = e));
    let n = e,
      r;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Y.jsx)(ie, {
          icon: { assets: { 16: pe, 20: L } },
          className: `text-danger`,
        })),
        (t[15] = r))
      : (r = t[15]);
    let i;
    t[16] === n
      ? (i = t[17])
      : ((i = (0, Y.jsx)(`span`, {
          className: `inline-flex items-center justify-center px-2`,
          "aria-label": n,
          role: `img`,
          tabIndex: 0,
          children: r,
        })),
        (t[16] = n),
        (t[17] = i));
    let a;
    (t[18] !== n || t[19] !== i
      ? ((a = (0, Y.jsx)(E, { tooltipContent: n, children: i })),
        (t[18] = n),
        (t[19] = i),
        (t[20] = a))
      : (a = t[20]),
      (y = a));
  }
  let b = !d,
    x;
  t[21] === d
    ? (x = t[22])
    : ((x = d ? { duration: 0 } : void 0), (t[21] = d), (t[22] = x));
  let S;
  t[23] === u
    ? (S = t[24])
    : ((S = u.formatMessage({
        id: `codex.space.page.header.meeting`,
        defaultMessage: `Meeting`,
        description: `Accessible label for the meeting transcript and recording controls in the Page header`,
      })),
      (t[23] = u),
      (t[24] = S));
  let w = a && !f ? `selected` : `default`,
    T;
  t[25] === m
    ? (T = t[26])
    : ((T = (0, Y.jsx)(`span`, {
        "data-page-transcript-label": !0,
        "data-viewer-header-collapsible": !0,
        className: `overflow-hidden whitespace-nowrap @max-md/page-toolbar:w-0`,
        children: m,
      })),
      (t[25] = m),
      (t[26] = T));
  let D;
  t[27] !== v ||
  t[28] !== m ||
  t[29] !== s ||
  t[30] !== a ||
  t[31] !== w ||
  t[32] !== T ||
  t[33] !== i
    ? ((D = (0, Y.jsxs)(ne, {
        ref: i,
        "aria-label": m,
        "aria-expanded": a,
        variant: w,
        onClick: s,
        children: [v, T],
      })),
      (t[27] = v),
      (t[28] = m),
      (t[29] = s),
      (t[30] = a),
      (t[31] = w),
      (t[32] = T),
      (t[33] = i),
      (t[34] = D))
    : (D = t[34]);
  let O;
  t[35] !== D || t[36] !== g
    ? ((O = (0, Y.jsx)(E, { tooltipContent: g, children: D })),
      (t[35] = D),
      (t[36] = g),
      (t[37] = O))
    : (O = t[37]);
  let A;
  t[38] !== n || t[39] !== d || t[40] !== y
    ? ((A =
        y != null &&
        (0, Y.jsx)(
          C.div,
          {
            className: `flex items-center gap-0.5 overflow-hidden`,
            initial: { width: 0, opacity: 0 },
            animate: { width: `auto`, opacity: 1 },
            exit: { width: 0, opacity: 0 },
            transition: d ? { duration: 0 } : void 0,
            children: y,
          },
          n === `failed` ? `failed` : `stop`,
        )),
      (t[38] = n),
      (t[39] = d),
      (t[40] = y),
      (t[41] = A))
    : (A = t[41]);
  let j;
  t[42] === A
    ? (j = t[43])
    : ((j = (0, Y.jsx)(o, { initial: !1, children: A })),
      (t[42] = A),
      (t[43] = j));
  let M;
  t[44] !== O || t[45] !== j || t[46] !== S
    ? ((M = (0, Y.jsxs)(de, { label: S, children: [O, j] })),
      (t[44] = O),
      (t[45] = j),
      (t[46] = S),
      (t[47] = M))
    : (M = t[47]);
  let N;
  return (
    t[48] !== M || t[49] !== b || t[50] !== x
      ? ((N = (0, Y.jsx)(C.div, {
          layout: b,
          className: `flex items-center`,
          transition: x,
          children: M,
        })),
        (t[48] = M),
        (t[49] = b),
        (t[50] = x),
        (t[51] = N))
      : (N = t[51]),
    N
  );
}
function Le(e) {
  let t = (0, q.c)(19),
    { copyEntries: r } = e,
    a = ee(),
    o = i(),
    [s, c] = (0, J.useState)(`idle`),
    l;
  t[0] !== a || t[1] !== s
    ? ((l =
        s === `copied`
          ? a.formatMessage({
              id: `codex.space.page.transcript.copied`,
              defaultMessage: `Copied`,
              description: `Confirmation after copying the full meeting transcript to the clipboard`,
            })
          : a.formatMessage({
              id: `codex.space.page.transcript.copy`,
              defaultMessage: `Copy transcript`,
              description: `Accessible label and tooltip for copying all speaker turns in the meeting transcript`,
            })),
      (t[0] = a),
      (t[1] = s),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    d = s === `copying` || void 0,
    p = s === `copying`,
    m;
  t[3] !== r || t[4] !== a || t[5] !== o || t[6] !== s
    ? ((m = (e) => {
        if (s !== `idle`) return;
        c(`copying`);
        let t = (e) =>
            e.map(
              (e) =>
                `${e.speaker ?? a.formatMessage({ id: `codex.space.page.transcript.speaker`, defaultMessage: `Speaker`, description: `Fallback label for a transcript utterance with no known speaker` })}\n${e.message}`,
            ).join(`

`),
          i = r(),
          l = i instanceof Promise ? i.then(t) : t(i);
        n(l, e).then((e) => {
          o() &&
            (c(e ? `copied` : `idle`),
            e &&
              setTimeout(() => {
                o() && c(`idle`);
              }, 2e3));
        });
      }),
      (t[3] = r),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] === s
    ? (h = t[9])
    : ((h =
        s !== `copying` &&
        (s === `copied` ? (0, Y.jsx)(_, {}) : (0, Y.jsx)(R, {}))),
      (t[8] = s),
      (t[9] = h));
  let g;
  t[10] !== u || t[11] !== d || t[12] !== p || t[13] !== m || t[14] !== h
    ? ((g = (0, Y.jsx)(f, {
        "aria-busy": d,
        "aria-label": u,
        color: `ghost`,
        loading: p,
        size: `composerSm`,
        uniform: !0,
        onClick: m,
        children: h,
      })),
      (t[10] = u),
      (t[11] = d),
      (t[12] = p),
      (t[13] = m),
      (t[14] = h),
      (t[15] = g))
    : (g = t[15]);
  let v;
  return (
    t[16] !== u || t[17] !== g
      ? ((v = (0, Y.jsx)(E, { tooltipContent: u, children: g })),
        (t[16] = u),
        (t[17] = g),
        (t[18] = v))
      : (v = t[18]),
    v
  );
}
var q, J, Re, Y, ze;
function X() {
  return (X = e(() => {
    ((q = z()),
      A(),
      ae(),
      u(),
      I(),
      xe(),
      F(),
      me(),
      P(),
      h(),
      _e(),
      re(),
      (J = j()),
      (Re = y()),
      m(),
      le(),
      l(),
      g(),
      he(),
      ge(),
      d(),
      D(),
      v(),
      ve(),
      H(),
      T(),
      ye(),
      s(),
      oe(),
      K(),
      (Y = N()),
      t(),
      (ze = w(
        async () =>
          (
            await b(
              async () => {
                let { PageRecordingControl: e } = await import(
                  `./recording-control-1dc10c07e290.js`
                );
                return { PageRecordingControl: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5]),
              import.meta.url,
            )
          ).PageRecordingControl,
        { suspendToParent: !0, errorFallback: (e) => e.fallback },
      )));
  }))();
}
X();
export { ke as PageTranscriptPopover };
//# sourceMappingURL=popover-73b4cf6d3cfe.js.map
