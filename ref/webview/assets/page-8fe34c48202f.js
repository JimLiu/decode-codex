const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./sites-handoff-dialog-487c2eb95ed3.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./sites-target-dd66b5e41f46.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  B5t as r,
  FE as i,
  GJt as a,
  IE as o,
  IKt as s,
  KJt as c,
  Oin as l,
  Qun as u,
  RKt as d,
  Rin as f,
  TE as p,
  UPt as m,
  Y5t as h,
  YPt as g,
  ZRt as _,
  _7t as v,
  cfn as y,
  dDt as b,
  eln as x,
  f7t as S,
  i7t as C,
  ikt as w,
  k7t as T,
  m7t as E,
  mkt as D,
  n7t as O,
  pDt as k,
  s7t as A,
  sfn as j,
  wE as M,
  y7t as N,
} from "./app-shared-122c56612a72.js";
import {
  GPt as P,
  IPt as F,
  LPt as I,
  RPt as L,
  Wxn as R,
  Zxn as z,
} from "./app-initial-69cd8dbddec5.js";
import { i as B, n as V, r as H } from "./sites-target-dd66b5e41f46.js";
function U() {
  let e = (0, G.c)(6),
    { conversationId: t, messageId: n } = A(),
    a = O(),
    o = N(w);
  if (!t || !n) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, q.jsx)(r, { to: `/`, replace: !0 })), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let s;
  return (
    e[1] !== o || e[2] !== t || e[3] !== a || e[4] !== n
      ? ((s =
          o == null
            ? (0, q.jsx)(i, {})
            : (0, q.jsx)(
                W,
                { conversationId: t, messageId: n, currentAccountId: o },
                a.key,
              )),
        (e[1] = o),
        (e[2] = t),
        (e[3] = a),
        (e[4] = n),
        (e[5] = s))
      : (s = e[5]),
    s
  );
}
function W(e) {
  let n = (0, G.c)(29),
    { conversationId: o, messageId: s, currentAccountId: c } = e,
    l = E(a),
    u = f(),
    p = O(),
    m = C(),
    [h] = (0, K.useState)(c),
    _ = (0, K.useRef)(!1),
    y;
  n[0] !== h || n[1] !== o || n[2] !== p.key || n[3] !== p.search || n[4] !== s
    ? ((y = {
        accountId: h,
        conversationId: o,
        messageId: s,
        search: p.search,
        navigationKey: p.key,
      }),
      (n[0] = h),
      (n[1] = o),
      (n[2] = p.key),
      (n[3] = p.search),
      (n[4] = s),
      (n[5] = y))
    : (y = n[5]);
  let { data: x, isError: S } = v(Y, y),
    w;
  n[6] !== o ||
  n[7] !== x ||
  n[8] !== u ||
  n[9] !== S ||
  n[10] !== p.pathname ||
  n[11] !== p.search ||
  n[12] !== m ||
  n[13] !== l
    ? ((w = () => {
        if (_.current) return;
        _.current = !0;
        let e = new URLSearchParams(p.search);
        if (x?.kind === `sites`) {
          (m(b(o), { replace: !0 }),
            x.target == null
              ? l.get(g).danger(u.formatMessage(B.sourceChanged), {
                  errorAnalytics: {
                    toastId: `sites_preview_handoff_invalid`,
                    operation: `sites_preview_handoff`,
                    errorCategory: `conversation`,
                    conversationId: o,
                    retryable: !1,
                  },
                })
              : d(l, J, {
                  target: x.target,
                  entryPath: p.pathname,
                  sourcePath: b(o),
                }));
          return;
        }
        (e.get(`surface`) === `work` &&
          t(l, F, {
            action: S
              ? L.CHATGPT_WEB_TRY_IN_WORK_MODE_MESSAGE_ACTION_TYPE_FAILED
              : L.CHATGPT_WEB_TRY_IN_WORK_MODE_MESSAGE_ACTION_TYPE_OPENED,
            entrypoint:
              e.get(`try_in_work_mode_entrypoint`) ===
              `assistant_turn_retry_menu`
                ? I.CHATGPT_WEB_TRY_IN_WORK_MODE_MESSAGE_ACTION_ENTRYPOINT_ASSISTANT_TURN_RETRY_MENU
                : I.CHATGPT_WEB_TRY_IN_WORK_MODE_MESSAGE_ACTION_ENTRYPOINT_ASSISTANT_TURN_MORE_MENU,
          }),
          S &&
            l.get(g).danger(
              u.formatMessage({
                id: `chatgptConversations.branchRoute.failed`,
                defaultMessage: `Failed to branch conversation`,
                description: `Error toast when opening a branch URL fails. The user is returned to the source conversation.`,
              }),
              {
                errorAnalytics: {
                  toastId: `branch_conversation_failed`,
                  operation: `branch_conversation`,
                  errorCategory: `conversation`,
                  conversationId: o,
                  retryable: !0,
                },
              },
            ),
          m(
            b(x?.kind === `branch` ? x.clientThreadId : o, {
              isTemporaryChat:
                e.get(`temporary-chat`) === `true` ||
                e.get(`training_disabled`) === `true`,
            }),
            { replace: !S },
          ));
      }),
      (n[6] = o),
      (n[7] = x),
      (n[8] = u),
      (n[9] = S),
      (n[10] = p.pathname),
      (n[11] = p.search),
      (n[12] = m),
      (n[13] = l),
      (n[14] = w))
    : (w = n[14]);
  let T = (0, K.useEffectEvent)(w),
    D;
  n[15] !== h || n[16] !== c || n[17] !== x || n[18] !== T || n[19] !== S
    ? ((D = () => {
        c === h && (x != null || S) && T();
      }),
      (n[15] = h),
      (n[16] = c),
      (n[17] = x),
      (n[18] = T),
      (n[19] = S),
      (n[20] = D))
    : (D = n[20]);
  let k;
  (n[21] !== h || n[22] !== c || n[23] !== x || n[24] !== S
    ? ((k = [h, c, x, S]),
      (n[21] = h),
      (n[22] = c),
      (n[23] = x),
      (n[24] = S),
      (n[25] = k))
    : (k = n[25]),
    (0, K.useEffect)(D, k));
  let A;
  return (
    n[26] !== h || n[27] !== c
      ? ((A =
          c === h
            ? (0, q.jsx)(`div`, {
                className: `flex h-full items-center justify-center`,
                children: (0, q.jsx)(i, {}),
              })
            : (0, q.jsx)(r, { to: `/`, replace: !0 })),
        (n[26] = h),
        (n[27] = c),
        (n[28] = A))
      : (A = n[28]),
    A
  );
}
var G, K, q, J, Y;
function X() {
  return (X = e(() => {
    ((G = j()),
      P(),
      S(),
      (K = y()),
      l(),
      h(),
      D(),
      M(),
      s(),
      o(),
      m(),
      _(),
      c(),
      R(),
      k(),
      H(),
      (q = x()),
      n(),
      (J = p(
        async () =>
          (
            await u(
              async () => {
                let { SitesHandoffDialog: e } = await import(
                  `./sites-handoff-dialog-487c2eb95ed3.js`
                );
                return { SitesHandoffDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4]),
              import.meta.url,
            )
          ).SitesHandoffDialog,
      )),
      (Y = T(a, (e, { scope: t, get: n }) => ({
        queryKey: [`chatgpt-branch-route`, e],
        enabled: n(w) === e.accountId,
        queryFn: async ({ signal: n }) => {
          let r = new URLSearchParams(e.search);
          if (r.has(`site_preview`))
            return {
              kind: `sites`,
              target: r.get(`surface`) === `work` ? V(r, e.messageId) : null,
            };
          let { clientThreadId: i } = await z(t, {
            conversationId: e.conversationId,
            messageId: e.messageId,
            inWorkMode: r.get(`surface`) === `work`,
            isTemporaryChat:
              r.get(`temporary-chat`) === `true` ||
              r.get(`training_disabled`) === `true` ||
              void 0,
            signal: n,
          });
          return { kind: `branch`, clientThreadId: i };
        },
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnReconnect: !1,
      }))));
  }))();
}
X();
export { U as BranchConversationPage };
//# sourceMappingURL=page-8fe34c48202f.js.map
