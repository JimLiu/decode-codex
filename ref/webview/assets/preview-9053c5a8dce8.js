import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  D7t as n,
  Ejt as r,
  FE as i,
  GJt as a,
  Gjt as o,
  Gvt as s,
  IE as c,
  KJt as l,
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  Rin as m,
  Wjt as h,
  ZRt as g,
  _7t as _,
  eln as v,
  f7t as y,
  i9t as b,
  k7t as x,
  nzt as S,
  r9t as C,
  sfn as w,
  wjt as T,
} from "./app-shared-122c56612a72.js";
import {
  ddn as E,
  fdn as D,
  gTn as O,
  vTn as k,
} from "./app-initial-69cd8dbddec5.js";
import { n as A, t as j } from "./editable-writing-block-ddbe880393a5.js";
import { i as M, t as N } from "./writing-block-surface-e355e6d61607.js";
async function P({ fileId: e, serverConversationId: t, signal: n }) {
  n?.throwIfAborted();
  let r = await k(e, {
    checkContextScopesForConversationId: t,
    downloadIntent: !1,
  });
  return (
    n?.throwIfAborted(),
    (
      await T.getInstance().fetch(r.downloadUrl, {
        headers: r.requestHeaders,
        signal: n,
      })
    ).text()
  );
}
function F() {
  return (F = e(() => {
    (O(), r());
  }))();
}
var I, L;
function R() {
  return (R = e(() => {
    (D(),
      b(),
      y(),
      s(),
      g(),
      l(),
      o(),
      F(),
      (I = n(
        a,
        (
          {
            libraryFileId: e,
            requestedVersionNumber: n,
            serverConversationId: r,
          },
          { scope: i },
        ) => ({
          initialPageParam: ``,
          getNextPageParam: (e, t, n) => e.cursor ?? void 0,
          queryFn: async ({ pageParam: r, signal: a }) => {
            let o = async (n, r) => {
                try {
                  let o = await t.safeGet(
                    `/files/library/files/{library_file_id}/versions`,
                    {
                      parameters: {
                        path: { library_file_id: e },
                        query: { cursor: n || void 0, limit: r },
                      },
                      signal: a,
                    },
                  );
                  return (
                    a.throwIfAborted(),
                    i
                      .get(S)
                      .trackCounter(
                        E.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOAD_SUCCEEDED,
                      ),
                    o.items.length > 0 &&
                      i
                        .get(S)
                        .trackCounter(
                          E.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOADED_ITEMS,
                          o.items.length,
                        ),
                    o
                  );
                } catch (e) {
                  throw (
                    !a.aborted &&
                      !(e instanceof C) &&
                      !(e instanceof Error && e.name === `AbortError`) &&
                      i
                        .get(S)
                        .trackCounter(
                          E.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_LOAD_FAILED,
                        ),
                    e
                  );
                }
              },
              s = await o(r, 20);
            if (r !== ``) return s;
            let c = [...s.items],
              l = s.cursor;
            for (
              ;
              n != null && l != null && !c.some((e) => e.version_number === n);

            ) {
              a.throwIfAborted();
              let e = await o(l, 100);
              (c.push(...e.items), (l = e.cursor));
            }
            return { items: c, cursor: l };
          },
          queryKey: [`writing-block-library-history`, e, n, r],
          refetchOnWindowFocus: !1,
          retry: !1,
          staleTime: 0,
        }),
      )),
      (L = x(a, ({ fileId: e, serverConversationId: t }) => ({
        queryFn: ({ signal: n }) =>
          P({ fileId: e, serverConversationId: t, signal: n }),
        queryKey: [`writing-block-library-version-content`, e, t],
        retry: !1,
        staleTime: h.INFINITE,
      }))));
  }))();
}
function z() {
  let e = (0, V.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, H.jsxs)(`div`, {
          role: `status`,
          className: `flex items-center gap-2 p-3 text-sm text-secondary select-none`,
          children: [
            (0, H.jsx)(i, { className: `icon-xs` }),
            (0, H.jsx)(d, {
              id: `codex.writingBlock.history.loading`,
              defaultMessage: `Loading…`,
              description: `Status while saved writing-block history or a selected revision preview is loading`,
            }),
          ],
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function B(e) {
  let t = (0, V.c)(9),
    { children: n, loading: r, onRetry: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = (0, H.jsx)(`span`, {
        className: `text-sm text-secondary`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = a));
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, H.jsx)(d, {
        id: `codex.writingBlock.history.retry`,
        defaultMessage: `Try again`,
        description: `Button that retries loading writing-block version history or a saved revision after a failed request`,
      })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] !== r || t[4] !== i
    ? ((s = (0, H.jsx)(u, {
        color: `secondary`,
        loading: r,
        size: `compact`,
        onClick: i,
        children: o,
      })),
      (t[3] = r),
      (t[4] = i),
      (t[5] = s))
    : (s = t[5]);
  let c;
  return (
    t[6] !== a || t[7] !== s
      ? ((c = (0, H.jsxs)(`div`, {
          role: `alert`,
          className: `flex items-center justify-between gap-3 p-3 select-none`,
          children: [a, s],
        })),
        (t[6] = a),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = w()), f(), p(), c(), (H = v()));
  }))();
}
function W(e) {
  let t = (0, K.c)(18),
    { serverConversationId: n, version: r } = e,
    i = m(),
    a;
  t[0] !== n || t[1] !== r.file_id
    ? ((a = { fileId: r.file_id, serverConversationId: n }),
      (t[0] = n),
      (t[1] = r.file_id),
      (t[2] = a))
    : (a = t[2]);
  let { data: o, isError: s, isPending: c, refetch: l } = _(L, a);
  if (c) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(z, {})), (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (s) {
    let e;
    t[4] === l ? (e = t[5]) : ((e = () => void l()), (t[4] = l), (t[5] = e));
    let n;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, q.jsx)(d, {
          id: `codex.writingBlock.history.previewError`,
          defaultMessage: `Could not load this version`,
          description: `Error when the exact saved writing-block revision cannot be downloaded for read-only preview`,
        })),
        (t[6] = n))
      : (n = t[6]);
    let r;
    return (
      t[7] === e
        ? (r = t[8])
        : ((r = (0, q.jsx)(B, { onRetry: e, children: n })),
          (t[7] = e),
          (t[8] = r)),
      r
    );
  }
  let u;
  t[9] !== i || t[10] !== r.version_number
    ? ((u = i.formatMessage(
        {
          id: `codex.writingBlock.history.previewLabel`,
          defaultMessage: `Version {version} preview`,
          description: `Accessible label for the read-only content of a selected writing-block revision`,
        },
        { version: r.version_number },
      )),
      (t[9] = i),
      (t[10] = r.version_number),
      (t[11] = u))
    : (u = t[11]);
  let f = `history:${r.file_id}`,
    p;
  t[12] !== o || t[13] !== f
    ? ((p = (0, q.jsx)(j, {
        content: o,
        editorKey: f,
        emailMetadata: void 0,
        isEditable: !1,
        hideFormatToolbar: !0,
        hideSlashMenu: !0,
        renderFrame: G,
        testId: `writing-block-version-preview`,
        title: void 0,
        variant: `document`,
      })),
      (t[12] = o),
      (t[13] = f),
      (t[14] = p))
    : (p = t[14]);
  let h;
  return (
    t[15] !== u || t[16] !== p
      ? ((h = (0, q.jsx)(`section`, { "aria-label": u, children: p })),
        (t[15] = u),
        (t[16] = p),
        (t[17] = h))
      : (h = t[17]),
    h
  );
}
function G(e) {
  let { children: t } = e;
  return (0, q.jsx)(N, {
    className: `mx-auto w-full max-w-(--thread-content-max-width) px-toolbar py-8 [--wb-editor-page-top-inset:0px]`,
    children: t,
  });
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = w()), y(), f(), A(), M(), R(), U(), (q = v()));
  }))();
}
export { P as a, I as i, J as n, F as o, R as r, W as t };
//# sourceMappingURL=preview-9053c5a8dce8.js.map
