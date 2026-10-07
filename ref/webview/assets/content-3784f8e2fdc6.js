import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $5 as t,
  Bvt as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  KJt as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  Rin as d,
  Wjt as f,
  _7t as p,
  _C as m,
  eln as h,
  f7t as g,
  ikt as _,
  k7t as v,
  lkt as y,
  mkt as b,
  sfn as x,
  vC as S,
  vtt as C,
  y7t as w,
  z3 as T,
} from "./app-shared-122c56612a72.js";
import {
  $d as E,
  GFn as D,
  KFn as O,
  ef as k,
  hEt as A,
  os as j,
  qFn as M,
  ss as N,
  uEt as P,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as F,
  t as I,
} from "./chatgpt-conversation-share-preview-ad485d54a54b.js";
var L;
function R() {
  return (R = e(() => {
    (g(),
      b(),
      a(),
      o(),
      i(),
      (L = v(r, (e, { get: t, scope: r }) => {
        let i = t(_),
          a = t(y);
        return {
          queryKey: [`page-chat-preview`, i, a, e],
          enabled: i != null && a != null,
          staleTime: f.THIRTY_SECONDS,
          gcTime: f.ONE_MINUTE,
          retry: !1,
          refetchOnMount: !0,
          refetchOnWindowFocus: !1,
          queryFn: async ({ signal: t }) => {
            if (i == null || a == null) return null;
            let o = new AbortController(),
              s = AbortSignal.any([t, o.signal]),
              c = r.watch(({ get: e }) => {
                (e(_) !== i || e(y) !== a) && o.abort();
              });
            try {
              let t = await n.safeGet(`/conversation/{conversation_id}`, {
                parameters: { path: { conversation_id: e } },
                additionalHeaders: { "ChatGPT-Account-Id": i },
                expectedErrorStatuses: [401, 403, 404, 410],
                signal: s,
              });
              return (s.throwIfAborted(), t);
            } catch {
              return (s.throwIfAborted(), null);
            } finally {
              c();
            }
          },
        };
      })));
  }))();
}
function z(e) {
  let n = (0, B.c)(34),
    { conversationId: r, onOpen: i } = e,
    a = d(),
    o = w(_),
    l = w(y),
    { data: u, isLoading: f, isFetching: h, refetch: g } = p(L, r),
    v = f || h,
    b = v ? null : u,
    x;
  n[0] === b
    ? (x = n[1])
    : ((x = b == null ? void 0 : P(b, b.current_node ?? ``, 1 / 0)),
      (n[0] = b),
      (n[1] = x));
  let S = x,
    C;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, V.jsx)(T, { className: `text-secondary` })), (n[2] = C))
    : (C = n[2]);
  let k;
  n[3] !== b?.title || n[4] !== v
    ? ((k = (0, V.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2 text-sm font-medium`,
        children: [
          C,
          v
            ? (0, V.jsx)(D, { className: `w-32`, size: `sm` })
            : (0, V.jsx)(`span`, {
                className: `truncate`,
                title: b?.title ?? void 0,
                children:
                  b?.title?.trim() ||
                  (0, V.jsx)(c, {
                    id: `codex.pages.chatPreview.title`,
                    defaultMessage: `Chat`,
                    description: `Fallback heading for a referenced chat hover preview`,
                  }),
              }),
        ],
      })),
      (n[3] = b?.title),
      (n[4] = v),
      (n[5] = k))
    : (k = n[5]);
  let A;
  n[6] === a
    ? (A = n[7])
    : ((A = a.formatMessage({
        id: `codex.pages.chatPreview.open`,
        defaultMessage: `Open chat`,
        description: `Open the referenced chat from its hover preview`,
      })),
      (n[6] = a),
      (n[7] = A));
  let M, N;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, V.jsx)(c, {
        id: `codex.pages.chatPreview.openButton`,
        defaultMessage: `Open`,
        description: `Button to open the referenced chat from its hover preview`,
      })),
      (N = (0, V.jsx)(t, {})),
      (n[8] = M),
      (n[9] = N))
    : ((M = n[8]), (N = n[9]));
  let F;
  n[10] !== i || n[11] !== A
    ? ((F = (0, V.jsxs)(s, {
        "aria-label": A,
        color: `ghostSecondary`,
        size: `compact`,
        onClick: i,
        children: [M, N],
      })),
      (n[10] = i),
      (n[11] = A),
      (n[12] = F))
    : (F = n[12]);
  let R;
  n[13] === v
    ? (R = n[14])
    : ((R =
        v &&
        (0, V.jsxs)(`div`, {
          className: `flex min-h-0 flex-1 flex-col gap-6 overflow-hidden p-5`,
          role: `status`,
          children: [
            (0, V.jsx)(`span`, {
              className: `sr-only`,
              children: (0, V.jsx)(c, {
                id: `codex.pages.chatPreview.loading`,
                defaultMessage: `Loading chat…`,
                description: `Accessible status while a referenced chat hover preview loads`,
              }),
            }),
            (0, V.jsx)(O, { lines: 2, seed: `chat-preview-prompt` }),
            (0, V.jsx)(O, { lines: 5, seed: `chat-preview-answer` }),
          ],
        })),
      (n[13] = v),
      (n[14] = R));
  let z;
  n[15] !== b || n[16] !== v || n[17] !== g || n[18] !== S?.length
    ? ((z =
        !v &&
        (b == null || S?.length === 0) &&
        (0, V.jsx)(E, {
          className: `min-h-0 flex-1 select-none`,
          children: (0, V.jsxs)(`div`, {
            className: `flex max-w-64 flex-col items-center gap-3`,
            children: [
              (0, V.jsx)(`span`, {
                role: `status`,
                children:
                  b == null
                    ? (0, V.jsx)(c, {
                        id: `codex.pages.chatPreview.unavailable`,
                        defaultMessage: `This chat may have been removed or you may not have access`,
                        description: `Neutral unavailable state that does not reveal whether a referenced chat exists`,
                      })
                    : (0, V.jsx)(c, {
                        id: `codex.pages.chatPreview.empty`,
                        defaultMessage: `This chat is empty`,
                        description: `Empty state in a referenced chat hover preview`,
                      }),
              }),
              b == null &&
                (0, V.jsx)(s, {
                  color: `secondary`,
                  size: `compact`,
                  onClick: () => void g(),
                  children: (0, V.jsx)(c, {
                    id: `codex.pages.chatPreview.retry`,
                    defaultMessage: `Try again`,
                    description: `Retry loading a referenced chat hover preview`,
                  }),
                }),
            ],
          }),
        })),
      (n[15] = b),
      (n[16] = v),
      (n[17] = g),
      (n[18] = S?.length),
      (n[19] = z))
    : (z = n[19]);
  let H;
  n[20] !== o ||
  n[21] !== r ||
  n[22] !== a ||
  n[23] !== v ||
  n[24] !== i ||
  n[25] !== S ||
  n[26] !== l
    ? ((H =
        !v &&
        S != null &&
        S.length > 0 &&
        (0, V.jsx)(m, {
          className: `relative grid min-h-0 flex-1 overflow-hidden`,
          fade: `mask`,
          scrollClassName: `@container min-h-0 overflow-auto overscroll-contain`,
          scrollProps: {
            role: `region`,
            tabIndex: 0,
            onClickCapture: (e) => {
              e.target instanceof Element &&
                e.target.closest(`a, button, [role=button]`) != null &&
                (e.preventDefault(), e.stopPropagation(), i());
            },
            onKeyDownCapture: (e) => {
              (e.key === `Enter` || e.key === ` `) &&
                e.target instanceof Element &&
                e.target.closest(`a, button, [role=button]`) != null &&
                (e.preventDefault(), e.stopPropagation(), i());
            },
            "aria-label": a.formatMessage({
              id: `codex.pages.chatPreview.content`,
              defaultMessage: `Chat content`,
              description: `Scrollable transcript inside a referenced chat hover preview`,
            }),
          },
          children: (0, V.jsx)(
            I,
            { serverConversationId: r, turns: S },
            `${o}:${l}:${r}`,
          ),
        })),
      (n[20] = o),
      (n[21] = r),
      (n[22] = a),
      (n[23] = v),
      (n[24] = i),
      (n[25] = S),
      (n[26] = l),
      (n[27] = H))
    : (H = n[27]);
  let U;
  return (
    n[28] !== H || n[29] !== k || n[30] !== F || n[31] !== R || n[32] !== z
      ? ((U = (0, V.jsxs)(j, { heading: k, action: F, children: [R, z, H] })),
        (n[28] = H),
        (n[29] = k),
        (n[30] = F),
        (n[31] = R),
        (n[32] = z),
        (n[33] = U))
      : (U = n[33]),
    U
  );
}
var B, V;
function H() {
  return (H = e(() => {
    ((B = x()),
      g(),
      l(),
      b(),
      A(),
      F(),
      u(),
      N(),
      C(),
      k(),
      S(),
      M(),
      R(),
      (V = h()));
  }))();
}
H();
export { z as ChatPreviewContent };
//# sourceMappingURL=content-3784f8e2fdc6.js.map
