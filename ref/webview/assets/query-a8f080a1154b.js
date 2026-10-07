import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Gjt as n,
  Oin as r,
  Wjt as i,
  jjt as a,
  kjt as o,
} from "./app-shared-122c56612a72.js";
import { r as s, t as c } from "./client-d1fa5314848a.js";
var l;
function u() {
  return (u = e(() => {
    (r(),
      (l = t({
        title: {
          id: `chatgpt.settings.security.history.title`,
          defaultMessage: `Security history`,
          description: `Short title for the nested Security history screen and its entry row in ChatGPT Settings > Security and login. End users open this surface to review security-related account activity.`,
        },
        description: {
          id: `chatgpt.settings.security.history.description`,
          defaultMessage: `Review login activity and changes to your security settings.`,
          description: `One-sentence description shown with the Security history entry and at the top of the nested Security history screen in ChatGPT Settings > Security and login. It explains that the list contains login activity and changes to security settings. This is compact supporting copy with no placeholders.`,
        },
      })));
  }))();
}
function d(e, t = {}) {}
function f(e, t) {}
function p() {
  return (p = e(() => {}))();
}
function m(e) {
  return {
    queryKey: [`chatgpt-security`, e, `history-availability`],
    queryFn: ({ signal: t }) => g(e, t),
    refetchOnMount: `always`,
    staleTime: i.ONE_MINUTE,
    retry: !1,
  };
}
function h(e) {
  return {
    queryKey: [`chatgpt-security`, e, `history`],
    queryFn: ({ pageParam: t, signal: n }) => _(e, t, n),
    initialPageParam: null,
    getNextPageParam: (e) => e.next_cursor ?? void 0,
    maxPages: 5,
    gcTime: 0,
    refetchOnMount: `always`,
    staleTime: i.ONE_MINUTE,
    retry: !1,
  };
}
async function g(e, t) {
  let n = performance.now(),
    r = { outcome: `scan_limit`, request_count: 0 },
    i,
    a = new Set();
  try {
    for (let n = 0; n < 5; n += 1) {
      r.request_count = n + 1;
      let o = await s.safeGet(`/accounts/user_events`, {
        additionalHeaders: { "ChatGPT-Account-ID": e },
        signal: t,
        parameters: { query: { limit: 20, cursor: i } },
      });
      if (o.events.length > 0) return ((r.outcome = `available`), !0);
      if (o.next_cursor == null || a.has(o.next_cursor))
        return (
          (r.outcome = o.next_cursor == null ? `empty` : `repeated_cursor`),
          !1
        );
      ((i = o.next_cursor), a.add(i));
    }
    return !1;
  } catch (e) {
    throw (
      (r.outcome = `error`),
      e instanceof o &&
        e.responseStatus != null &&
        (r.http_status = e.responseStatus),
      e
    );
  } finally {
    (({ ...r }), t.aborted || r.outcome, performance.now() - n);
  }
}
function _(e, t, n) {
  let r = performance.now(),
    i = s.safeGet(`/accounts/user_events`, {
      additionalHeaders: { "ChatGPT-Account-ID": e },
      signal: n,
      parameters: { query: { limit: 20, cursor: t ?? void 0 } },
    });
  return (
    i
      .then(
        (e) => {
          (n.aborted,
            performance.now() - r,
            e.events.length,
            e.events.length,
            e.next_cursor);
        },
        (e) => {
          (n.aborted,
            performance.now() - r,
            e instanceof o && e.responseStatus != null && e.responseStatus);
        },
      )
      .catch(() => {}),
    i
  );
}
function v() {
  return (v = e(() => {
    (n(), a(), c(), p());
  }))();
}
export { d as a, u as c, p as i, m as n, f as o, h as r, l as s, v as t };
//# sourceMappingURL=query-a8f080a1154b.js.map
