const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./entity-fe4a42a1fcf8.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./conversation-37f3da4e9058.js",
      "./quick-chat-state-fedef597f76e.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  HE as n,
  Qun as r,
  TE as i,
  VE as a,
  X5t as o,
  Y5t as s,
  Zft as c,
  _Dt as l,
  cft as u,
  eln as d,
  gDt as f,
  ikt as p,
  lbt as m,
  lkt as h,
  mkt as g,
  pbt as _,
  rFt as v,
  sfn as y,
  tFt as b,
  wE as x,
} from "./app-shared-122c56612a72.js";
import {
  $8 as S,
  Ian as C,
  JHt as w,
  Lan as T,
  Q8 as ee,
  SQ as te,
  gan as ne,
  nA as E,
  ptt as D,
  qHt as O,
  rA as k,
  van as A,
  wQ as j,
  xL as M,
  yL as N,
  ytt as P,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as F,
  t as I,
} from "./chatgpt-entity-side-panel-tab-registry-7861cacc37dd.js";
import {
  n as L,
  t as R,
} from "./chatgpt-entity-side-panel-content-2affe43078bb.js";
import { n as z, r as B } from "./detail-panel-a85deea48bc1.js";
function V({ open: e }) {
  return T(N, U, {
    paneWidth: ({ params: e }) =>
      e.category === `ledger_detail_sidebar` ? m : void 0,
    getId: (e, { conversationId: t }) => `chatgpt-entity:${t}`,
    isAvailable: (e) =>
      e.value.routeKind === `chatgpt-thread` ||
      o({ path: `/finances`, end: !1 }, e.value.pathname) != null,
    renderThumbnail: (e, t) =>
      (0, H.jsx)(W, { conversationId: e.conversationId, title: t.title }),
    open: e,
  });
}
var H, U, W;
function G() {
  return (G = e(() => {
    (s(),
      C(),
      F(),
      M(),
      x(),
      _(),
      (H = d()),
      t(),
      (U = i(I, { propagateLoadError: !0 })),
      (W = i(
        async () => {
          let { RegisteredChatGptEntityThumbnail: e } = await r(
            async () => {
              let { RegisteredChatGptEntityThumbnail: e } = await import(
                `./entity-fe4a42a1fcf8.js`
              );
              return { RegisteredChatGptEntityThumbnail: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
            import.meta.url,
          );
          return e;
        },
        { propagateLoadError: !0 },
      )));
  }))();
}
function K(e) {
  let t = (0, q.c)(7),
    {
      accountId: n,
      conversationId: r,
      params: i,
      onClose: a,
      onRestart: o,
    } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = !1), (t[0] = s))
    : (s = t[0]);
  let c;
  return (
    t[1] !== n || t[2] !== r || t[3] !== a || t[4] !== o || t[5] !== i
      ? ((c = (0, J.jsxs)(`div`, {
          className: `relative h-full min-h-0 bg-surface text-default`,
          children: [
            s,
            i.category === `ledger_detail_sidebar`
              ? (0, J.jsx)(z, {
                  accountId: n,
                  conversationId: r,
                  params: i,
                  children: (0, J.jsx)(R, {
                    onRestart: o,
                    conversationId: r,
                    flushTop: !0,
                    params: i,
                    onClose: a,
                  }),
                })
              : (0, J.jsx)(`div`, {
                  className: `h-full min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain pb-6`,
                  children: (0, J.jsx)(`div`, {
                    className: `[container-type:inline-size] px-6 [container-name:thread-content]`,
                    children: (0, J.jsx)(R, {
                      onRestart: o,
                      conversationId: r,
                      flushTop: !0,
                      params: i,
                      onOpenLibrary: a,
                      onClose: a,
                      onRetry:
                        i.category === `ask_sidebar` ? () => o(i, !1) : void 0,
                    }),
                  }),
                }),
          ],
        })),
        (t[1] = n),
        (t[2] = r),
        (t[3] = a),
        (t[4] = o),
        (t[5] = i),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = y()), B(), L(), (J = d()));
  }))();
}
function X(e, t, n = j) {
  if (
    t.memorySource != null &&
    e.get(a, { name: `chatgpt.quick-chat` }).isCapable
  ) {
    let i = e.get(p),
      a = e.get(h);
    return r(
      async () => {
        let { openQuickChatEntity: e } = await import(
          `./quick-chat-state-fedef597f76e.js`
        );
        return { openQuickChatEntity: e };
      },
      __vite__mapDeps([9, 4, 1, 2, 3, 5]),
      import.meta.url,
    ).then(({ openQuickChatEntity: r }) => {
      e.get(p) === i && e.get(h) === a && r(e, t, n);
    });
  }
  let i =
      (t.memorySource == null &&
        (e.value.routeKind === `chatgpt-thread` ||
          l(e.value.pathname) != null)) ||
      e.value.pathname === `/maps` ||
      e.value.pathname === `/business-profiles` ||
      e.value.pathname === `/library` ||
      e.value.pathname.startsWith(`/library/d/`) ||
      S(e.value.pathname),
    o = e.get(c),
    s;
  function u(t, n) {
    if (t.category === `ledger_detail_sidebar` && e.get(c) !== o) return;
    let { cancel: r, completion: a, conversationId: l } = n(e, t),
      d = async (e, t) => {
        (r(), u(e, t || e.forceRegenerate ? j : n));
      };
    if (i) {
      let n = e.get(p),
        i = e.get(h),
        a = e.get(b).pathname,
        s,
        c = w(e, {
          label: t.query,
          content: (0, Z.jsx)(
            K,
            {
              accountId: o,
              conversationId: l,
              params: t,
              onRestart: d,
              onClose: () => c(),
            },
            l,
          ),
          onClose: () => {
            (s?.(), r());
          },
        });
      s = e.watch((e) => {
        (e.get(p) !== n || e.get(h) !== i || e.get(b).pathname !== a) && c();
      });
      return;
    }
    ((s ??= `chatgpt-entity:${l}`),
      A(e, Q, {
        revealAndFocus: !0,
        icon: (0, Z.jsx)(E, { className: `icon-sm` }),
        id: s,
        onClose: r,
        props: { accountId: o, conversationId: l, params: t, onRestart: d },
        title: t.query,
      }));
  }
  return (u(t, n), Promise.resolve());
}
var Z, Q;
function $() {
  return ($ = e(() => {
    (P(),
      D(),
      n(),
      v(),
      ne(),
      g(),
      k(),
      ee(),
      G(),
      O(),
      te(),
      Y(),
      u(),
      f(),
      (Z = d()),
      t(),
      (Q = V({ open: X })));
  }))();
}
export { X as n, $ as t };
//# sourceMappingURL=open-chatgpt-entity-side-panel-21a2942d0fff.js.map
