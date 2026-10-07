import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Gjt as n,
  Wjt as r,
  dYt as i,
  eA as a,
  sfn as o,
  uYt as s,
} from "./app-shared-122c56612a72.js";
function c(e) {
  let n = (0, m.c)(9),
    { accountId: a, enabled: o, hostId: s } = e,
    c;
  n[0] !== a || n[1] !== s
    ? ((c = l(s, a)), (n[0] = a), (n[1] = s), (n[2] = c))
    : (c = n[2]);
  let u;
  n[3] === s
    ? (u = n[4])
    : ((u = async () =>
        (await t.ambientSuggestions?.hasAccessibleAndEnabledApp({
          hostId: s,
        })) ?? !1),
      (n[3] = s),
      (n[4] = u));
  let d;
  return (
    n[5] !== o || n[6] !== c || n[7] !== u
      ? ((d = {
          queryKey: c,
          queryFn: u,
          enabled: o,
          retry: !1,
          staleTime: r.FIVE_MINUTES,
        }),
        (n[5] = o),
        (n[6] = c),
        (n[7] = u),
        (n[8] = d))
      : (d = n[8]),
    i(d)
  );
}
function l(e, t) {
  return [...u(e), t];
}
function u(e) {
  return [
    `new-chat-suggestion-source`,
    `has-accessible-enabled-ambient-suggestion-app`,
    e,
  ];
}
function d({ debugOverride: e, experimentEligible: t, personalized: n }) {
  return e ?? (t && n ? `generated` : `curated`);
}
function f({
  canUsePersonalizedSuggestions: e,
  generatedSuggestionsEnabled: t,
  hasGeneratedSuggestionsReadSettled: n,
  shouldUseCuratedNewChatPageSuggestions: r,
}) {
  return r || !t || !e ? !0 : n;
}
function p({
  areNewChatPageSuggestionsLoading: e,
  hasProjectRoot: t,
  shouldShowHomeSuggestions: n,
  shouldUseCuratedNewChatPageSuggestions: r,
}) {
  return e ? !1 : r ? !0 : t && n;
}
var m;
function h() {
  return (h = e(() => {
    ((m = o()), s(), a(), n());
  }))();
}
export { h as a, f as i, u as n, c as o, d as r, p as t };
//# sourceMappingURL=new-chat-page-suggestions-eligibility-579c9bb94ff3.js.map
