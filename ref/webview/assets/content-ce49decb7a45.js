import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $5 as t,
  GJt as n,
  Gjt as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  Rin as l,
  Wjt as u,
  _7t as d,
  _C as f,
  ajt as p,
  cfn as m,
  cjt as h,
  eln as g,
  f7t as _,
  ikt as v,
  k7t as y,
  lkt as b,
  mkt as x,
  sfn as S,
  vC as C,
  vtt as w,
  y7t as T,
  z3 as ee,
} from "./app-shared-122c56612a72.js";
import {
  $d as E,
  GFn as te,
  KFn as D,
  Xln as O,
  Zln as k,
  ef as A,
  eyn as j,
  os as M,
  qFn as N,
  ss as P,
  tyn as F,
} from "./app-initial-69cd8dbddec5.js";
import { n as I } from "./reference-6f6b15008207.js";
import { n as L, t as R } from "./static-thread-transcript-cda7dc1b4c3f.js";
import { a as z, o as B } from "./shared-codex-snapshot-de55c7fcb357.js";
async function V({ accountId: e, assetId: t, shareId: n, signal: r }) {
  let i = AbortSignal.any([r, AbortSignal.timeout(15e3)]),
    a = await p.getResponse(
      `/wham/shared_threads/{share_id}/assets/{asset_id}`,
      {
        parameters: { path: { share_id: n, asset_id: t } },
        additionalHeaders: { "ChatGPT-Account-Id": e },
        signal: i,
      },
    ),
    o = a.headers.get(`content-type`)?.split(`;`, 1)[0];
  if (
    o == null ||
    !/^image\/(?:png|jpeg|jpg|webp|gif|avif)$/i.test(o) ||
    Number(a.headers.get(`content-length`)) > H
  )
    throw (await a.body?.cancel(), Error(`Shared image is unavailable`));
  let s = a.body?.getReader();
  if (s == null) throw Error(`Shared image is unavailable`);
  let c = [],
    l = 0;
  try {
    for (;;) {
      let { done: e, value: t } = await s.read();
      if (e) break;
      if ((i.throwIfAborted(), (l += t.byteLength), l > H))
        throw Error(`Shared image is too large`);
      c.push(new Uint8Array(t));
    }
    return (i.throwIfAborted(), new Blob(c, { type: o }));
  } finally {
    (await s.cancel(), s.releaseLock());
  }
}
var H;
function U() {
  return (U = e(() => {
    (h(), (H = 26214400));
  }))();
}
var W;
function G() {
  return (G = e(() => {
    (_(),
      x(),
      i(),
      r(),
      h(),
      z(),
      (W = y(n, (e, { get: t, scope: n }) => {
        let r = t(v),
          i = t(b);
        return {
          queryKey: [`shared-snapshot-preview`, r, i, e],
          enabled: r != null && i != null,
          staleTime: u.THIRTY_SECONDS,
          gcTime: u.ONE_MINUTE,
          retry: !1,
          refetchOnMount: !0,
          refetchOnWindowFocus: !1,
          queryFn: async ({ signal: t }) => {
            let a = new AbortController(),
              o = AbortSignal.any([t, a.signal]),
              s = n.watch(({ get: e }) => {
                (e(v) !== r || e(b) !== i) && a.abort();
              });
            try {
              let t = await p.safeGet(`/wham/shared_threads/{share_id}`, {
                parameters: { path: { share_id: e } },
                additionalHeaders:
                  r == null ? void 0 : { "ChatGPT-Account-Id": r },
                expectedErrorStatuses: [401, 403, 404, 410],
                signal: o,
              });
              return (o.throwIfAborted(), B(t));
            } catch {
              return (o.throwIfAborted(), null);
            } finally {
              s();
            }
          },
        };
      })));
  }))();
}
function K(e) {
  let t = (0, X.c)(6),
    { href: n, actions: r } = e,
    i;
  t[0] === n ? (i = t[1]) : ((i = I(n)), (t[0] = n), (t[1] = i));
  let a = i,
    o;
  return (
    t[2] !== r || t[3] !== n || t[4] !== a
      ? ((o =
          a == null
            ? null
            : (0, Q.jsx)(q, { href: n, shareId: a.shareId, actions: r })),
        (t[2] = r),
        (t[3] = n),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function q(e) {
  let t = (0, X.c)(14),
    { href: n, shareId: r, actions: i } = e,
    a = T(v),
    o = T(b),
    { data: s, isLoading: c, isFetching: l, refetch: u } = d(W, r),
    f = `${a}:${o}:${r}`,
    p;
  t[0] === u ? (p = t[1]) : ((p = () => void u()), (t[0] = u), (t[1] = p));
  let m;
  t[2] !== a || t[3] !== r
    ? ((m =
        a == null
          ? void 0
          : (e, t) => V({ accountId: a, shareId: r, assetId: e, signal: t })),
      (t[2] = a),
      (t[3] = r),
      (t[4] = m))
    : (m = t[4]);
  let h;
  return (
    t[5] !== i ||
    t[6] !== s ||
    t[7] !== n ||
    t[8] !== l ||
    t[9] !== c ||
    t[10] !== f ||
    t[11] !== p ||
    t[12] !== m
      ? ((h = (0, Q.jsx)(
          J,
          {
            href: n,
            actions: i,
            snapshot: s,
            isLoading: c,
            isRetrying: l,
            onRetry: p,
            loadAsset: m,
          },
          f,
        )),
        (t[5] = i),
        (t[6] = s),
        (t[7] = n),
        (t[8] = l),
        (t[9] = c),
        (t[10] = f),
        (t[11] = p),
        (t[12] = m),
        (t[13] = h))
      : (h = t[13]),
    h
  );
}
function J(e) {
  let n = (0, X.c)(50),
    {
      href: r,
      snapshot: i,
      isLoading: s,
      isRetrying: c,
      onRetry: u,
      loadAsset: d,
      actions: p,
    } = e,
    m = s !== void 0 && s,
    h = c !== void 0 && c,
    g = l(),
    _ = `${(0, Z.useId)()}-`,
    v = (0, Z.useRef)(null),
    y = (0, Z.useRef)(null),
    b = (0, Z.useRef)(!1),
    x;
  n[0] === r ? (x = n[1]) : ((x = I(r)), (n[0] = r), (n[1] = x));
  let S = x,
    C;
  n[2] === i?.turns
    ? (C = n[3])
    : ((C = i?.turns.every(Y)), (n[2] = i?.turns), (n[3] = C));
  let w = C,
    T;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = () => {
        let e = v.current,
          t = y.current;
        if (e == null || t == null || b.current) return;
        b.current = !0;
        let n = e.getBoundingClientRect(),
          r = n.height / e.offsetHeight;
        r > 0 &&
          (e.scrollTop += (t.getBoundingClientRect().top - n.top) / r - 16);
      }),
      (n[4] = T))
    : (T = n[4]);
  let k;
  (n[5] === i ? (k = n[6]) : ((k = [i]), (n[5] = i), (n[6] = k)),
    (0, Z.useLayoutEffect)(T, k));
  let A;
  n[7] !== r || n[8] !== _
    ? ((A = function (e) {
        let t = v.current,
          n = t?.getBoundingClientRect().top,
          i =
            (e.target instanceof Element
              ? e.target.closest(`article[id]`)
              : null) ??
            (n == null
              ? void 0
              : Array.from(t?.querySelectorAll(`article[id]`) ?? []).find(
                  (e) => e.getBoundingClientRect().bottom > n,
                )),
          a = new URL(r);
        (i?.id.startsWith(_) && (a.hash = i.id.slice(_.length)),
          F({ event: e, href: a.href, initiator: `open_in_browser_bridge` }));
      }),
      (n[7] = r),
      (n[8] = _),
      (n[9] = A))
    : (A = n[9]);
  let j = A,
    N;
  n[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Q.jsx)(ee, { className: `text-secondary` })), (n[10] = N))
    : (N = n[10]);
  let P;
  n[11] !== m || n[12] !== i?.title
    ? ((P = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2 text-sm font-medium`,
        children: [
          N,
          m
            ? (0, Q.jsx)(te, { className: `w-32`, size: `sm` })
            : (0, Q.jsx)(`span`, {
                className: `truncate`,
                title: i?.title,
                children:
                  i?.title?.trim() ||
                  (0, Q.jsx)(o, {
                    id: `codex.sharedSnapshot.preview.title`,
                    defaultMessage: `Shared chat`,
                    description: `Fallback heading for the hover preview of a shared chat`,
                  }),
              }),
        ],
      })),
      (n[11] = m),
      (n[12] = i?.title),
      (n[13] = P))
    : (P = n[13]);
  let L;
  n[14] === g
    ? (L = n[15])
    : ((L = g.formatMessage({
        id: `codex.sharedSnapshot.preview.open`,
        defaultMessage: `Open shared chat`,
        description: `Open the full shared chat from its hover preview`,
      })),
      (n[14] = g),
      (n[15] = L));
  let z;
  n[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Q.jsx)(o, {
        id: `codex.sharedSnapshot.preview.openButton`,
        defaultMessage: `Open`,
        description: `Button to open the shared chat from its hover preview`,
      })),
      (n[16] = z))
    : (z = n[16]);
  let B;
  n[17] === r
    ? (B = n[18])
    : ((B = (0, Q.jsx)(O, { href: r, ExternalIcon: t })),
      (n[17] = r),
      (n[18] = B));
  let V;
  n[19] !== j || n[20] !== L || n[21] !== B
    ? ((V = (0, Q.jsxs)(a, {
        "aria-label": L,
        color: `ghostSecondary`,
        size: `compact`,
        onClick: j,
        children: [z, B],
      })),
      (n[19] = j),
      (n[20] = L),
      (n[21] = B),
      (n[22] = V))
    : (V = n[22]);
  let H;
  n[23] !== p || n[24] !== V
    ? ((H = (0, Q.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-1`,
        children: [V, p],
      })),
      (n[23] = p),
      (n[24] = V),
      (n[25] = H))
    : (H = n[25]);
  let U;
  n[26] === m
    ? (U = n[27])
    : ((U =
        m &&
        (0, Q.jsxs)(`div`, {
          className: `flex min-h-0 flex-1 flex-col gap-6 overflow-hidden p-5`,
          role: `status`,
          children: [
            (0, Q.jsx)(`span`, {
              className: `sr-only`,
              children: (0, Q.jsx)(o, {
                id: `codex.sharedSnapshot.preview.loading`,
                defaultMessage: `Loading shared chat…`,
                description: `Accessible status while a shared chat hover preview loads`,
              }),
            }),
            (0, Q.jsx)(D, { lines: 2, seed: `shared-chat-prompt` }),
            (0, Q.jsx)(D, { lines: 5, seed: `shared-chat-answer` }),
          ],
        })),
      (n[26] = m),
      (n[27] = U));
  let W;
  n[28] !== w || n[29] !== m || n[30] !== h || n[31] !== u || n[32] !== i
    ? ((W =
        !m &&
        (i == null || w) &&
        (0, Q.jsx)(E, {
          className: `min-h-0 flex-1 select-none`,
          children: (0, Q.jsxs)(`div`, {
            className: `flex max-w-64 flex-col items-center gap-3`,
            children: [
              (0, Q.jsx)(`span`, {
                role: `status`,
                children: w
                  ? (0, Q.jsx)(o, {
                      id: `codex.sharedSnapshot.preview.empty`,
                      defaultMessage: `This shared chat is empty`,
                      description: `Empty state in a shared chat hover preview`,
                    })
                  : (0, Q.jsx)(o, {
                      id: `codex.sharedSnapshot.preview.unavailable`,
                      defaultMessage: `This shared chat may have been removed or you may not have access`,
                      description: `Neutral unavailable state that does not reveal whether the shared chat exists`,
                    }),
              }),
              !w &&
                u != null &&
                (0, Q.jsx)(a, {
                  color: `secondary`,
                  size: `compact`,
                  loading: h,
                  onClick: u,
                  children: (0, Q.jsx)(o, {
                    id: `codex.sharedSnapshot.preview.retry`,
                    defaultMessage: `Try again`,
                    description: `Retry loading a shared chat hover preview`,
                  }),
                }),
            ],
          }),
        })),
      (n[28] = w),
      (n[29] = m),
      (n[30] = h),
      (n[31] = u),
      (n[32] = i),
      (n[33] = W))
    : (W = n[33]);
  let G;
  n[34] !== _ ||
  n[35] !== g ||
  n[36] !== w ||
  n[37] !== m ||
  n[38] !== d ||
  n[39] !== j ||
  n[40] !== S?.messageId ||
  n[41] !== S?.shareId ||
  n[42] !== i
    ? ((G =
        !m &&
        i != null &&
        !w &&
        (0, Q.jsx)(f, {
          className: `relative grid min-h-0 flex-1 overflow-hidden`,
          fade: `mask`,
          scrollClassName: `@container min-h-0 overflow-auto overscroll-contain`,
          scrollProps: {
            ref: v,
            role: `region`,
            tabIndex: 0,
            onClickCapture: (e) => {
              e.target instanceof Element &&
                e.target.closest(`[aria-haspopup="dialog"]`) != null &&
                (e.stopPropagation(), j(e));
            },
            onKeyDownCapture: (e) => {
              (e.key === `Enter` || e.key === ` `) &&
                e.target instanceof Element &&
                e.target.closest(`[aria-haspopup="dialog"]`) != null &&
                (e.preventDefault(), e.stopPropagation(), j(e));
            },
            "aria-label": g.formatMessage({
              id: `codex.sharedSnapshot.preview.content`,
              defaultMessage: `Shared chat content`,
              description: `Scrollable transcript inside a shared chat hover preview`,
            }),
          },
          children: (0, Q.jsx)(R, {
            idPrefix: _,
            initialMessageId: S?.messageId ?? ``,
            initialMessageRef: (e) => {
              y.current = e;
            },
            shareId: S?.shareId,
            snapshot: i,
            loadAsset: d,
          }),
        })),
      (n[34] = _),
      (n[35] = g),
      (n[36] = w),
      (n[37] = m),
      (n[38] = d),
      (n[39] = j),
      (n[40] = S?.messageId),
      (n[41] = S?.shareId),
      (n[42] = i),
      (n[43] = G))
    : (G = n[43]);
  let K;
  return (
    n[44] !== H || n[45] !== U || n[46] !== W || n[47] !== G || n[48] !== P
      ? ((K = (0, Q.jsxs)(M, { heading: P, action: H, children: [U, W, G] })),
        (n[44] = H),
        (n[45] = U),
        (n[46] = W),
        (n[47] = G),
        (n[48] = P),
        (n[49] = K))
      : (K = n[49]),
    K
  );
}
function Y(e) {
  return e.items.length === 0;
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = S()),
      _(),
      (Z = m()),
      s(),
      x(),
      c(),
      P(),
      j(),
      k(),
      w(),
      A(),
      C(),
      N(),
      L(),
      U(),
      G(),
      (Q = g()));
  }))();
}
$();
export { K as SharedSnapshotPreviewContent };
//# sourceMappingURL=content-ce49decb7a45.js.map
