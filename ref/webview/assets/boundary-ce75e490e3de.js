const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./home-b56685493547.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./chatgpt_tpp-f471c7c8ab7d.js",
      "./browser-composer-disclaimer-a4d189d4b9b7.js",
      "./state-56fce5fd92b1.js",
      "./sheep-kickoff-83bcda67ad4c.js",
      "./queries-64056a1ae58a.js",
      "./queries-8bb75661675a.js",
      "./work-area-messages-c3477ba70f83.js",
      "./cards-459201b8271a.js",
      "./recommendations-ae7db02f80e5.js",
      "./microsoft-outlook-e70ffb7e03a3.js",
      "./fallback-cards-6576df3a85a7.js",
      "./suggestions-e6133748b1fc.js",
      "./suggestions-d0c455708a27.css",
      "./writing-style-demo-cab6908153aa.js",
      "./home-49f9c30a8c63.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  HMt as n,
  Qun as r,
  TE as i,
  eln as a,
  f7t as o,
  g7t as s,
  qMt as c,
  sfn as l,
  wE as u,
  y7t as d,
} from "./app-shared-122c56612a72.js";
import { ab as f, lb as p, ob as m } from "./app-primary-1a9a7a89414a.js";
import { r as h } from "./state-56fce5fd92b1.js";
function g(e) {
  let t = (0, v.c)(4),
    { conversationId: n, isTurnActive: r } = e,
    i = d(p),
    a;
  return (
    t[0] !== n || t[1] !== i || t[2] !== r
      ? ((a =
          i == null
            ? null
            : (0, y.jsx)(
                _,
                { identity: i, conversationId: n, isTurnActive: r },
                `${i.accountId}:${i.userId}`,
              )),
        (t[0] = n),
        (t[1] = i),
        (t[2] = r),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function _(e) {
  let t = (0, v.c)(5),
    { identity: n, conversationId: r, isTurnActive: i } = e,
    a = d(s(f, n)),
    o = c();
  if (a == null || a.dismissed || !a.conversationIds.includes(r)) return null;
  let l = o
      .getExperiment(`364966874`, { disableExposureLog: !0 })
      .get(`new_static_onboarding_flow`, !1)
      ? `static`
      : `legacy`,
    u;
  return (
    t[0] !== r || t[1] !== n || t[2] !== i || t[3] !== l
      ? ((u = (0, y.jsx)(b, {
          identity: n,
          variant: l,
          direct: !1,
          fallback: null,
          retainedConversationId: r,
          isTurnActive: i,
        })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i),
        (t[3] = l),
        (t[4] = u))
      : (u = t[4]),
    u
  );
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = l()),
      o(),
      u(),
      m(),
      n(),
      h(),
      (y = a()),
      t(),
      (b = i(
        async () =>
          (
            await r(
              async () => {
                let { EnterpriseExperienceView: e } = await import(
                  `./home-b56685493547.js`
                );
                return { EnterpriseExperienceView: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22,
              ]),
              import.meta.url,
            )
          ).EnterpriseExperienceView,
      )));
  }))();
}
x();
export { g as EnterpriseOnboardingPrelude };
//# sourceMappingURL=boundary-ce75e490e3de.js.map
