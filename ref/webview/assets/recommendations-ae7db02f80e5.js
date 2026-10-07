import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  KJt as i,
  f7t as a,
  k7t as o,
  sYt as s,
} from "./app-shared-122c56612a72.js";
import { a as c, i as l, o as u } from "./cards-459201b8271a.js";
function d(e, n = `post`) {
  let r = e.providerId === `enterprise-work-task-tiles`,
    i = [`merged-web-work-onboarding`, e, ...(r ? [`default`] : [])];
  return s({
    queryKey: i,
    staleTime: 6e4,
    retry: !1,
    refetchOnWindowFocus: !1,
    refetchInterval: r
      ? !1
      : (e) =>
          e.state.error == null &&
          (e.state.data?.status === `pending` ||
            e.state.data?.cards.length === 0) &&
          2e3,
    queryFn: async ({ signal: a, client: o }) => {
      if (r) {
        let n = await t.safeGet(`/onboarding/recommendations`, {
          additionalHeaders: {
            "ChatGPT-Account-ID": e.accountId,
            "x-openai-use-sheep": `1`,
          },
          parameters: {
            query: {
              provider_id: e.providerId,
              role: e.role ?? void 0,
              default: !0,
            },
          },
          signal: a,
        });
        return {
          status: n.status,
          cards: n.status === `ready` ? c(n.tasks) : [],
          startedAt: Date.now(),
          generationRequested: !1,
        };
      }
      let s = o.getQueryData(i),
        u =
          e.source === `temporal` &&
          n === `post` &&
          s?.generationRequested !== !0,
        d =
          u || (s?.status === `ready` && s.cards.length > 0)
            ? Date.now()
            : (s?.startedAt ?? Date.now()),
        p = f - (Date.now() - d);
      if (p <= 0) throw Error(`Onboarding recommendations timed out`);
      let m = AbortSignal.any([a, AbortSignal.timeout(p)]),
        h = { "ChatGPT-Account-ID": e.accountId },
        g;
      if (e.source === `temporal`) {
        let n = {
            additionalHeaders: { ...h, "x-openai-use-sheep": `1` },
            signal: m,
          },
          r = u
            ? await t.safePost(`/onboarding/recommendations`, {
                ...n,
                requestBody: {
                  provider_id: e.providerId,
                  role: e.role ?? void 0,
                },
              })
            : await t.safeGet(`/onboarding/recommendations`, {
                ...n,
                parameters: {
                  query: { provider_id: e.providerId, role: e.role ?? void 0 },
                },
              });
        g = {
          status: r.status,
          cards: r.status === `ready` ? c(r.tasks) : [],
          startedAt: d,
          generationRequested: u || s?.generationRequested === !0,
        };
      } else {
        let e = { additionalHeaders: h, signal: m },
          n =
            s == null
              ? await t.safePost(`/tpp/onboarding/suggestions`, e)
              : await t.safeGet(`/tpp/onboarding/suggestions`, e);
        g = {
          status: n.status ?? `ready`,
          cards: n.status === `pending` ? [] : l(n),
          startedAt: d,
          generationRequested: !0,
        };
      }
      return (
        s?.status === `ready` &&
          ((g.status = `ready`), g.cards.length === 0 && (g.cards = s.cards)),
        g
      );
    },
  });
}
var f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      r(),
      i(),
      u(),
      (f = 6e5),
      (p = o(n, (e) => d(e))),
      (m = o(n, (e) => ({
        queryKey: [`work-onboarding-mail-provider`, e],
        staleTime: 6e5,
        retry: !1,
        queryFn: async ({ signal: n }) =>
          t.safeGet(`/aip/workspace/connector-recommendation`, {
            additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
            signal: n,
          }),
      }))));
  }))();
}
export { p as i, m as n, d as r, h as t };
//# sourceMappingURL=recommendations-ae7db02f80e5.js.map
