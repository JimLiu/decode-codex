import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  KJt as o,
  P7t as s,
  UE as c,
  WE as l,
  Wjt as u,
  f7t as d,
  j7t as f,
  mkt as p,
  ukt as m,
} from "./app-shared-122c56612a72.js";
import {
  Mcn as h,
  Ucn as g,
  _Nt as _,
  pNt as v,
  yNt as y,
} from "./app-initial-69cd8dbddec5.js";
import { bs as b, ys as x } from "./app-primary-1a9a7a89414a.js";
import { t as S } from "./shuffle-fbd6fc6eef6d.js";
import { n as C, t as w } from "./departments-6e7c5f8fb8a2.js";
function T(e) {
  return e != null && Object.hasOwn(w, e);
}
var E, D, O, k, A;
function j() {
  return (j = e(() => {
    ((E = t(S(), 1)),
      d(),
      p(),
      g(),
      a(),
      y(),
      b(),
      o(),
      i(),
      C(),
      l(),
      (D = [
        `clinical_decision_support`,
        `documentation_query`,
        `latest_guidelines`,
      ]),
      (O = {
        physician: `internal_medicine`,
        np_pa: `internal_medicine`,
        registered_nurse: `bedside_rn`,
        allied_health_professional: `physical_therapist`,
        student: `medical_student`,
      }),
      (k = f(r, ({ get: e }) => {
        let t = e(c),
          { accountId: r, userId: i } = t,
          a = e(m),
          o =
            t.isCapable &&
            r != null &&
            i != null &&
            `accountStructure` in a &&
            a.accountStructure === `workspace`
              ? e(x, { accountId: r, userId: i })
              : null,
          s = o?.data?.role?.trim(),
          l = T(s) ? s : `physician`,
          d = o?.data?.departments?.find((e) => w[l].includes(e)) ?? O[l];
        return {
          queryKey: [`quorum-starter-prompts`, r, i, l, d],
          enabled:
            t.isCapable && r != null && i != null && (o == null || o.isFetched),
          queryFn: async ({ signal: e }) => {
            if (r == null || i == null)
              throw Error(
                `Clinical starter prompts require a ChatGPT identity`,
              );
            let { examples: t } = await n.safePost(
              `/onboarding/quorum/examples`,
              {
                requestBody: {
                  source: `starter_prompts`,
                  role: l,
                  department: d,
                },
                additionalHeaders: { "ChatGPT-Account-ID": r },
                signal: e,
              },
            );
            return {
              accountId: r,
              userId: i,
              role: l,
              department: d,
              prompts: (0, E.default)(
                D.flatMap((e) => {
                  let n = t.find((t) => t.kind === e);
                  return n == null
                    ? []
                    : [
                        {
                          id: `health_${l}_${d}_${e}`,
                          kind: e,
                          prompt: n.prompt,
                        },
                      ];
                }),
              ),
            };
          },
          retry: !1,
          staleTime: u.ONE_MINUTE,
        };
      })),
      (A = s(
        r,
        ({ conversationId: e, isTemporaryChat: t }, { get: n, scope: r }) => {
          let i = n(v, e);
          if (!((t && i !== !0) || _(r, n(h, e), t, i).includes(`cme`)))
            return n(k).data;
        },
      )));
  }))();
}
export { j as n, A as t };
//# sourceMappingURL=state-384e2f0835a1.js.map
