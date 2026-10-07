import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  FE as n,
  Gvt as r,
  IE as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  Rin as l,
  _7t as u,
  cfn as d,
  ckt as f,
  dYt as p,
  eln as m,
  f7t as h,
  ikt as g,
  mkt as _,
  sfn as v,
  uYt as y,
  y7t as b,
} from "./app-shared-122c56612a72.js";
import { Akn as x, Wxn as S } from "./app-initial-69cd8dbddec5.js";
import {
  n as C,
  t as w,
} from "./cloud-browser-control-overlay-c25427e71667.js";
function T(e) {
  let t = (0, k.c)(15),
    {
      conversationId: n,
      browserOwnerConversationId: r,
      isControlActivated: i,
      onControlActivation: a,
      targetTabId: o,
      fallback: s,
    } = e,
    c = u(x, n),
    l = r ?? c,
    d = b(g),
    p = b(f);
  if (o != null) return s;
  if (l == null || d == null || p == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, j.jsx)(O, {})), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let m;
  t[1] !== d || t[2] !== l || t[3] !== p
    ? ((m = JSON.stringify([l, d, p])),
      (t[1] = d),
      (t[2] = l),
      (t[3] = p),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] !== d || t[6] !== p
    ? ((h = { accountId: d, userId: p }), (t[5] = d), (t[6] = p), (t[7] = h))
    : (h = t[7]);
  let _;
  return (
    t[8] !== s ||
    t[9] !== i ||
    t[10] !== a ||
    t[11] !== l ||
    t[12] !== m ||
    t[13] !== h
      ? ((_ = (0, j.jsx)(
          E,
          {
            serverConversationId: l,
            identity: h,
            isControlActivated: i,
            onControlActivation: a,
            fallback: s,
          },
          m,
        )),
        (t[8] = s),
        (t[9] = i),
        (t[10] = a),
        (t[11] = l),
        (t[12] = m),
        (t[13] = h),
        (t[14] = _))
      : (_ = t[14]),
    _
  );
}
function E(e) {
  let r = (0, k.c)(27),
    {
      serverConversationId: i,
      identity: a,
      isControlActivated: s,
      onControlActivation: c,
      fallback: u,
    } = e,
    d = l(),
    [f, m] = (0, A.useState)(0),
    [h, g] = (0, A.useState)(!1),
    _;
  r[0] !== f || r[1] !== a.accountId || r[2] !== a.userId || r[3] !== i
    ? ((_ = [`cloud-browser-local-handoff`, i, a.accountId, a.userId, f]),
      (r[0] = f),
      (r[1] = a.accountId),
      (r[2] = a.userId),
      (r[3] = i),
      (r[4] = _))
    : (_ = r[4]);
  let v;
  r[5] !== a || r[6] !== i
    ? ((v = async (e) => {
        let { signal: n } = e,
          r = await t.safeGet(`/flora/browser/handoff`, {
            parameters: { query: { conversation_id: i } },
            additionalHeaders: { "ChatGPT-Account-ID": a.accountId },
            expectedIdentity: a,
            expectedErrorStatuses: [
              400, 401, 403, 404, 409, 429, 502, 503, 504,
            ],
            signal: AbortSignal.any([n, AbortSignal.timeout(2e4)]),
            retry: !1,
          });
        return (n.throwIfAborted(), r.novnc_url ?? null);
      }),
      (r[5] = a),
      (r[6] = i),
      (r[7] = v))
    : (v = r[7]);
  let y;
  r[8] !== _ || r[9] !== v
    ? ((y = {
        queryKey: _,
        queryFn: v,
        gcTime: 0,
        staleTime: 1 / 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (r[8] = _),
      (r[9] = v),
      (r[10] = y))
    : (y = r[10]);
  let { data: b, isPending: x, isError: S } = p(y);
  if (S) {
    let e;
    return (
      r[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, j.jsx)(O, {
            onRetry: () => {
              (g(!1), m(D));
            },
          })),
          (r[11] = e))
        : (e = r[11]),
      e
    );
  }
  if (!x && b == null) return u;
  let C;
  r[12] !== d || r[13] !== s || r[14] !== b
    ? ((C =
        b == null
          ? null
          : (0, j.jsx)(`iframe`, {
              ref: (e) => {
                s && e?.focus();
              },
              className: `size-full border-0`,
              "data-dd-privacy": `hidden`,
              inert: !s,
              src: b,
              tabIndex: s ? void 0 : -1,
              title: d.formatMessage({
                id: `chatgptConversations.cloudBrowser.liveView.ariaLabel`,
                defaultMessage: `Live cloud browser`,
                description: `Accessible label for the interactive video of the cloud browser used by a ChatGPT Work task`,
              }),
              allow: `clipboard-read; clipboard-write`,
              referrerPolicy: `no-referrer`,
              onLoad: () => g(!0),
            })),
      (r[12] = d),
      (r[13] = s),
      (r[14] = b),
      (r[15] = C))
    : (C = r[15]);
  let T;
  r[16] !== h || r[17] !== x
    ? ((T =
        x || !h
          ? (0, j.jsxs)(`div`, {
              className: `pointer-events-none absolute inset-0 flex items-center justify-center gap-2 text-sm text-media-foreground/70`,
              role: `status`,
              children: [
                (0, j.jsx)(n, { className: `icon-sm` }),
                (0, j.jsx)(o, {
                  id: `chatgptConversations.cloudBrowser.liveView.connecting`,
                  defaultMessage: `Connecting to cloud browser…`,
                  description: `Loading status shown while an interactive ChatGPT cloud browser session connects`,
                }),
              ],
            })
          : null),
      (r[16] = h),
      (r[17] = x),
      (r[18] = T))
    : (T = r[18]);
  let E;
  r[19] !== s || r[20] !== c || r[21] !== b
    ? ((E = b != null && !s ? (0, j.jsx)(w, { onActivate: c }) : null),
      (r[19] = s),
      (r[20] = c),
      (r[21] = b),
      (r[22] = E))
    : (E = r[22]);
  let M;
  return (
    r[23] !== C || r[24] !== T || r[25] !== E
      ? ((M = (0, j.jsx)(`div`, {
          className: `relative flex min-h-0 flex-1 bg-media-background pb-12`,
          "data-codex-cloud-browser": !0,
          children: (0, j.jsxs)(`div`, {
            className: `relative min-h-0 flex-1`,
            children: [C, T, E],
          }),
        })),
        (r[23] = C),
        (r[24] = T),
        (r[25] = E),
        (r[26] = M))
      : (M = r[26]),
    M
  );
}
function D(e) {
  return e + 1;
}
function O(e) {
  let t = (0, k.c)(5),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, j.jsx)(o, {
        id: `chatgptConversations.cloudBrowser.liveView.unavailable`,
        defaultMessage: `Cloud browser is unavailable`,
        description: `Error shown when an interactive ChatGPT cloud browser session cannot be opened`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === n
    ? (i = t[2])
    : ((i =
        n == null
          ? null
          : (0, j.jsx)(a, {
              color: `secondary`,
              onClick: n,
              children: (0, j.jsx)(o, {
                id: `chatgptConversations.cloudBrowser.liveView.retry`,
                defaultMessage: `Retry`,
                description: `Button that retries connecting to the cloud browser after a local browser session could not be opened`,
              }),
            })),
      (t[1] = n),
      (t[2] = i));
  let s;
  return (
    t[3] === i
      ? (s = t[4])
      : ((s = (0, j.jsxs)(`div`, {
          className: `flex min-h-0 flex-1 flex-col items-center justify-center gap-2 bg-media-background text-sm text-media-foreground/70 select-none`,
          role: `status`,
          children: [r, i],
        })),
        (t[3] = i),
        (t[4] = s)),
    s
  );
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = v()),
      y(),
      h(),
      (A = d()),
      s(),
      _(),
      c(),
      i(),
      r(),
      S(),
      C(),
      (j = m()));
  }))();
}
M();
export { T as LocalCloudBrowserLiveView };
//# sourceMappingURL=cloud-browser-local-live-view-304b7a60acbd.js.map
