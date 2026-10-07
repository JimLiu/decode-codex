const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./open-348dd8ec8d5b.js",
      "./app-initial-69cd8dbddec5.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  F$ as n,
  M$ as r,
  P$ as i,
  P8t as a,
  Qun as o,
  vYt as s,
} from "./app-shared-122c56612a72.js";
import {
  Aut as c,
  Bin as l,
  Cut as u,
  D5t as d,
  Ddt as f,
  Ggn as p,
  Gin as m,
  H5t as h,
  Ian as g,
  Ift as _,
  Jen as v,
  Lft as y,
  Mft as b,
  Nft as x,
  Oft as S,
  Qdt as C,
  Sut as w,
  U5t as T,
  Uin as E,
  Utt as D,
  Win as O,
  Wtt as k,
  bk as A,
  dlt as j,
  e_n as M,
  flt as N,
  frt as P,
  glt as F,
  jan as I,
  kft as L,
  pk as R,
  plt as z,
  uk as B,
  urt as V,
  vk as H,
  wft as U,
  wut as W,
  ylt as G,
  zft as K,
  zin as q,
} from "./app-initial-69cd8dbddec5.js";
import { n as J, t as Y } from "./panel-deep-link-1a6bc1f4e403.js";
function X(e, t) {
  let { placement: i, target: s, threadId: u } = e,
    d = t.scope;
  if (d == null) throw Error(`windows.tabs.open requires an app view`);
  if (d.get(n)) throw Error(`Panels are unavailable in archived previews`);
  let f;
  switch (d.value.routeKind) {
    case `client-local-thread`:
      f = d.value.clientThreadId;
      break;
    case `local-thread`:
    case `chatgpt-thread`:
      f = d.value.conversationId;
      break;
    case `remote-thread`:
      f = d.value.taskId;
      break;
    case `home`:
    case `new-thread-panel`:
    case `other`:
      f = null;
  }
  let p = u ?? t.sourceThreadId ?? f;
  if (p == null || f == null)
    throw Error(`windows.tabs.open requires a visible thread`);
  if (p !== f)
    throw Error(
      `Thread ${p} is not visible in the targeted main window (showing ${f})`,
    );
  let m =
      t.sourceThreadId === p && t.sourceHostId != null
        ? t.sourceHostId
        : d.get(M),
    g = s.type === `browser` && s.url != null ? J(s.url, p) : null;
  if (g?.kind === `error`) throw Error(g.message);
  if (g?.kind === `pullRequestReview`)
    return o(
      async () => {
        let { openReviewLink: e } = await import(`./open-348dd8ec8d5b.js`);
        return { openReviewLink: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5]),
      import.meta.url,
    ).then(async ({ openReviewLink: e }) => {
      let t = await e(d, { hostId: m, target: g.target }, i);
      return { threadId: p, type: `review`, status: `superseded`, ...t };
    });
  if (g?.kind === `threadReview`)
    return X(
      {
        ...e,
        target: {
          type: `review`,
          view: g.target.reviewDiffFilter,
          path: g.target.reviewPath,
        },
      },
      t,
    );
  if (s.type !== `file` && I(j(s.type))?.isAvailable(d) !== !0)
    throw Error(N(s.type));
  switch (s.type) {
    case `file`: {
      let e = i ?? `right`,
        t = k(d, s.path, {
          hostId: m,
          line: s.line,
          fileOpenOrigin: `app`,
          target: e,
        });
      if (t == null) throw Error(`File tab could not be opened`);
      return { threadId: p, type: s.type, ...t };
    }
    case `page`: {
      let e = d.get(v);
      if (e == null) throw Error(`Page tab could not be opened`);
      let t = i ?? `right`,
        n = d.get(T, s.pageId),
        r = `space-page:${e}:${d.get(h, n)}`,
        a = O(d, r);
      if (!A(d, s.pageId, { target: t }))
        throw Error(`Page tab could not be opened`);
      return {
        threadId: p,
        type: s.type,
        placement: a ?? t,
        status: a == null ? `opened` : `existing`,
        tabId: r,
      };
    }
    case `browser`: {
      let e = i ?? `right`,
        t = y(d),
        n = P(d, {
          browserTabId: s.tabId == null ? void 0 : a(s.tabId),
          hostId: m,
          initialUrl: s.url,
          target: e,
        });
      if (n == null) throw Error(`Browser tab could not be opened`);
      let r = _(d, n);
      return {
        threadId: p,
        type: s.type,
        placement: r?.target ?? e,
        status: t.some((e) => e.browserTabId === n) ? `existing` : `opened`,
        tabId: n,
      };
    }
    case `terminal`: {
      if (!w(d)) throw Error(`Terminal tab is unavailable for this thread`);
      let e = i ?? d.get(c),
        t = q.flatMap((e) => d.get(E(e).tabIds$));
      return W(d, s.sessionId, e).then((n) => {
        if (n == null) throw Error(`Terminal tab could not be opened`);
        let r = `terminal:${n}`;
        return {
          threadId: p,
          type: s.type,
          placement: O(d, r) ?? e,
          status: t.includes(r) ? `existing` : `opened`,
          tabId: r,
        };
      });
    }
    case `review`: {
      let e = i ?? `right`,
        t = O(d, `diff`);
      if (
        ((`baseBranch` in s || s.view != null || s.path != null) &&
          d.set(x, null),
        `baseBranch` in s
          ? (C(d, r(d.value), s.baseBranch), L(d, `branch`))
          : s.view === `last-turn`
            ? S(d, null)
            : s.view != null && L(d, s.view),
        !(t == null ? R(d, !0, e) : l(d, t, `diff`)))
      )
        throw Error(`Review tab could not be opened`);
      return (
        s.path != null && G(d, s.path),
        {
          threadId: p,
          type: s.type,
          placement: O(d, `diff`) ?? e,
          status: t == null ? `opened` : `existing`,
          tabId: `diff`,
        }
      );
    }
  }
}
function Z() {
  return (Z = e(() => {
    (s(),
      z(),
      g(),
      V(),
      K(),
      H(),
      d(),
      U(),
      D(),
      b(),
      F(),
      f(),
      i(),
      p(),
      B(),
      u(),
      Y(),
      m(),
      t());
  }))();
}
Z();
export { X as runWindowsTabsOpen };
//# sourceMappingURL=open-in-codex-ab2b42c3e2cf.js.map
