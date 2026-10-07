import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  Igt as i,
  KJt as a,
  Nin as o,
  O5t as s,
  Oin as c,
  R7t as l,
  a_t as u,
  eln as d,
  f7t as f,
  l_t as p,
  sfn as m,
  vYt as h,
  zgt as g,
} from "./app-shared-122c56612a72.js";
import { Fhn as _, Ihn as v } from "./app-initial-69cd8dbddec5.js";
var y;
function b() {
  return (b = e(() => {
    (f(),
      h(),
      a(),
      _(),
      g(),
      u(),
      (y = l(n, ({ get: e }) => {
        let t = e(p);
        if (t == null) return null;
        let { data: n } = e(i, s(t)),
          r = n?.display_name.trim();
        return r && !v(r) ? r : null;
      })));
  }))();
}
function x(e, t) {
  return [`user-rules`, e, t];
}
function S(e, n, r = null, i = null) {
  return {
    queryKey: [...x(e, n), r, i],
    placeholderData: (t, r) =>
      r?.queryKey[1] === e && r.queryKey[2] === n ? t : void 0,
    queryFn: ({ signal: r }) =>
      t.safeGet(`/wham/user-rules`, {
        additionalHeaders: {
          "ChatGPT-Account-ID": e,
          "x-openai-use-sheep": `1`,
        },
        expectedIdentity: { accountId: e, userId: n },
        expectedErrorStatuses: [403, 404],
        signal: r,
        retry: !1,
      }),
    staleTime: 0,
    gcTime: 0,
    retry: !1,
    refetchOnWindowFocus: !0,
    refetchOnReconnect: !0,
  };
}
function C() {
  return (C = e(() => {
    r();
  }))();
}
function w() {
  let e = (0, T.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, E.jsx)(o, {
          id: `settings.userRules.title`,
          defaultMessage: `Custom rules`,
          description: `Title for account-wide custom action rules`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = m()), c(), (E = d()));
  }))();
}
export { b as a, S as i, D as n, y as o, C as r, w as t };
//# sourceMappingURL=title-ea935127ee49.js.map
