import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  ADt as r,
  B7t as i,
  Bvt as a,
  DCt as o,
  E7t as s,
  Eft as c,
  FDt as l,
  GJt as u,
  Gvt as d,
  KJt as f,
  L7t as p,
  OCt as m,
  QMt as h,
  R7t as g,
  ZRt as _,
  cft as v,
  f7t as y,
  iOt as b,
  lOt as x,
  mkt as S,
  oA as C,
  oft as w,
  sA as T,
  sMt as E,
  ukt as D,
} from "./app-shared-122c56612a72.js";
import {
  db as O,
  lb as k,
  nb as A,
  ob as j,
  sb as M,
} from "./app-primary-1a9a7a89414a.js";
import { O as N, a as P } from "./chatgpt_tpp-f471c7c8ab7d.js";
function F(e) {
  return (
    e === E.PLUS || e === E.PRO || e === E.PROMAX || e === E.PROLITE || x(e)
  );
}
var I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (N(),
      y(),
      T(),
      S(),
      r(),
      d(),
      v(),
      j(),
      _(),
      f(),
      h(),
      c(),
      o(),
      b(),
      (I = `merged-web-work-onboarding`),
      (L = g(u, ({ get: e }) => {
        let n = e(D),
          r = n.status === `allowed` && `plan` in n ? n.plan : null;
        return (
          e(k) != null &&
          e(l).status === `allowed` &&
          e(t, `3033586454`) &&
          !e(t, `3857987738`) &&
          F(r)
        );
      })),
      (R = i(u, ({ accountId: e, userId: t }) =>
        m(`merged-web-work-onboarding-tasks:${e}:${t}`, {}),
      )),
      (z = i(u, ({ accountId: e, userId: t }) =>
        m(`merged-web-work-discovery-reminder:${e}:${t}`, !1),
      )),
      (B = p(u, (e) => null)),
      (V = s(u, ({ scope: e }) => ({
        mutationKey: [`work-onboarding-completion`],
        scope: { id: I },
        mutationFn: async ({
          identity: t,
          sourceAttributionId: r,
          dismissed: i,
          generation: o,
        }) => {
          if (!M(e, t) || e.get(O, t) !== o) return;
          let s = e.query.snapshot(w);
          (await a.safePost(`/settings/announcement_viewed`, {
            additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
            parameters: { query: { announcement_id: A } },
          }),
            s.setData((e) =>
              e == null
                ? e
                : {
                    ...e,
                    seenAnnouncements: { ...e.seenAnnouncements, [A]: 1 },
                    eligibleAnnouncements: e.eligibleAnnouncements?.filter(
                      (e) => e !== A,
                    ),
                  },
            ),
            M(e, t) &&
              (t.userId,
              new Date().toISOString(),
              n(e, P, {
                onboardingPresentation: `task_tiles`,
                source: i ? `skip` : `suggestion`,
                skipSource: i ? `dismiss_button` : void 0,
                sourceAttributionId: r,
              }),
              e
                .get(C)
                .count(
                  `default`,
                  `tpp_onboarding_completed`,
                  i
                    ? { source: `skip`, skip_source: `dismiss_button` }
                    : { source: `suggestion` },
                )));
        },
      }))));
  }))();
}
export { L as a, z as c, F as i, V as n, B as o, H as r, R as s, I as t };
//# sourceMappingURL=state-56fce5fd92b1.js.map
