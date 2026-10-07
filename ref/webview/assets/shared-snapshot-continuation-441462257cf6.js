import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DV as t,
  FG as n,
  MV as r,
  NV as i,
  Nin as a,
  Oin as o,
  PG as s,
  Rin as c,
  UPt as l,
  YPt as u,
  _7t as d,
  ajt as f,
  cjt as p,
  eln as m,
  f7t as h,
  k7t as g,
  kV as _,
  sfn as v,
} from "./app-shared-122c56612a72.js";
import {
  $In as y,
  Ggn as b,
  HIn as x,
  JZt as S,
  Rn as C,
  SQt as w,
  Wn as T,
  e0t as E,
  e_n as D,
  o0t as O,
  zQt as k,
} from "./app-initial-69cd8dbddec5.js";
import { a as A, o as j } from "./shared-codex-snapshot-de55c7fcb357.js";
function M(e) {
  let t = (0, N.c)(8),
    { shareId: r, handoffId: i } = e,
    a = c(),
    { accountId: o, userId: s } = n(),
    l;
  t[0] === a
    ? (l = t[1])
    : ((l = a.formatMessage({
        id: `codex.sharedSnapshot.continuationUntitled`,
        defaultMessage: `Shared Codex chat`,
        description: `Composer attachment title for a shared Codex thread that has no user-provided title`,
      })),
      (t[0] = a),
      (t[1] = l));
  let u;
  return (
    t[2] !== o || t[3] !== i || t[4] !== r || t[5] !== l || t[6] !== s
      ? ((u = {
          accountId: o,
          fallbackTitle: l,
          shareId: r,
          handoffId: i,
          userId: s,
        }),
        (t[2] = o),
        (t[3] = i),
        (t[4] = r),
        (t[5] = l),
        (t[6] = s),
        (t[7] = u))
      : (u = t[7]),
    d(F, u),
    null
  );
}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = v()),
      i(),
      h(),
      o(),
      s(),
      k(),
      T(),
      O(),
      l(),
      y(),
      b(),
      p(),
      A(),
      t(),
      (P = m()),
      (F = g(
        x,
        (
          {
            accountId: e,
            fallbackTitle: t,
            handoffId: n,
            shareId: i,
            userId: o,
          },
          { get: s, scope: c },
        ) => {
          let l = s(D);
          return {
            queryKey: [`shared-codex-snapshot-continuation`, e, o, l, i, n],
            enabled: e != null && o != null,
            gcTime: 0,
            staleTime: 1 / 0,
            retry: !1,
            queryFn: ({ signal: e }) => {
              _(c, r.CODEX_SHARED_THREAD_VIEWER_EVENT_TYPE_APP_RECEIVED, i, n);
              let o = c.get(S),
                s = E(c, { hostId: l, id: i, preview: t });
              return f
                .safeGet(`/wham/shared_threads/{share_id}`, {
                  parameters: { path: { share_id: i } },
                  signal: e,
                })
                .then(async (a) => {
                  e.throwIfAborted();
                  let u = j(a);
                  if (u == null) throw Error(`Invalid shared Codex snapshot`);
                  let d = u.title?.trim() || t,
                    f = JSON.stringify({
                      source: `codex_shared_thread`,
                      shareId: i,
                      snapshot: u,
                    }),
                    p = await C({
                      scope: c,
                      executionHostId: l,
                      label: d,
                      text: f,
                      shouldDiscard: () =>
                        e.aborted ||
                        !s.isPending() ||
                        c.get(S) !== o ||
                        c.get(D) !== l,
                    });
                  return (
                    p != null &&
                    (c.set(w, (e) => [
                      ...e,
                      {
                        file: { ...p, sharedThread: { shareId: i } },
                        hostId: l,
                        handoffId: n,
                      },
                    ]),
                    s.succeed(),
                    _(
                      c,
                      r.CODEX_SHARED_THREAD_VIEWER_EVENT_TYPE_SNAPSHOT_LOADED,
                      i,
                      n,
                    ),
                    !0)
                  );
                })
                .catch((t) => {
                  throw (
                    e.aborted ||
                      (_(
                        c,
                        r.CODEX_SHARED_THREAD_VIEWER_EVENT_TYPE_SNAPSHOT_LOAD_FAILED,
                        i,
                        n,
                      ),
                      c.get(u).danger(
                        (0, P.jsx)(a, {
                          id: `codex.sharedSnapshot.continuationUnavailable`,
                          defaultMessage: `This shared snapshot is unavailable`,
                          description: `Error shown when the current Codex account cannot access or validate a shared thread snapshot`,
                        }),
                        {
                          errorAnalytics: {
                            toastId: `codex.sharedSnapshot.continuationUnavailable`,
                          },
                        },
                      )),
                    t
                  );
                })
                .finally(() => s.fail());
            },
          };
        },
      )));
  }))();
}
I();
export { M as SharedSnapshotContinuation };
//# sourceMappingURL=shared-snapshot-continuation-441462257cf6.js.map
