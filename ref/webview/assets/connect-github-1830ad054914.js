import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  GV as n,
  V0t as r,
  YV as i,
  tH as a,
  vYt as o,
  zPt as s,
} from "./app-shared-122c56612a72.js";
import { grn as c, mrn as l } from "./app-initial-69cd8dbddec5.js";
async function u(e, i, o) {
  let { promise: s, resolve: c, reject: u } = r(),
    d = await l(
      e,
      i,
      {
        onCancel: () => c({ didConnect: !1 }),
        onError: () =>
          u(
            Error(
              e.get(t).formatMessage({
                id: `defenseFactory.githubConnectionFailed`,
                defaultMessage: `GitHub connection failed`,
                description: `Error when connecting GitHub from a hosted app fails`,
              }),
            ),
          ),
        onSuccess: () => c({ didConnect: !0 }),
      },
      o,
    );
  if (d.status === `unavailable`)
    throw Error(
      e.get(t).formatMessage({
        id: `defenseFactory.githubUnavailable`,
        defaultMessage: `GitHub connection is unavailable in this workspace`,
        description: `Error when the hosted app requests an unavailable GitHub connector`,
      }),
    );
  if (d.status === `cancelled`) return { didConnect: !1 };
  let f = () => {
    (e.set(a, (e) =>
      e.kind !== `closed` && e.installAttemptId === d.installAttemptId
        ? n(e)
        : e,
    ),
      c({ didConnect: !1 }));
  };
  (o.addEventListener(`abort`, f, { once: !0 }), o.aborted && f());
  try {
    return await s;
  } finally {
    o.removeEventListener(`abort`, f);
  }
}
function d() {
  return (d = e(() => {
    (o(), c(), s(), i());
  }))();
}
d();
export { u as connectDefenseFactoryGithub };
//# sourceMappingURL=connect-github-1830ad054914.js.map
