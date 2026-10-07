import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  Dqt as n,
  EOt as r,
  Ejt as i,
  GJt as a,
  Hpt as o,
  KJt as s,
  KNt as c,
  L7t as l,
  O5t as u,
  SOt as d,
  T7t as f,
  UPt as p,
  V0t as m,
  YPt as h,
  _D as g,
  cD as _,
  dD as v,
  dDt as y,
  f7t as b,
  gD as x,
  ikt as S,
  kjt as C,
  mkt as w,
  pDt as T,
  vYt as E,
  zPt as D,
  zpt as O,
} from "./app-shared-122c56612a72.js";
import {
  KLn as k,
  YLn as A,
  hJt as j,
  lgn as M,
  mJt as N,
  ugn as P,
} from "./app-initial-69cd8dbddec5.js";
import { a as F, r as I, t as L } from "./conversation-actions-67f03443bff8.js";
import { a as R, t as z } from "./run-results-state-f49e31f911c5.js";
function B(e, t) {
  return e.destination?.type === `run`
    ? t.id === e.destination.id
    : e.destination?.type === `conversation` &&
        t.chat_ref?.id === e.destination.id &&
        (e.previousRunIds == null
          ? Date.parse(t.started_at ?? t.scheduled_for) >= e.requestedAt
          : !e.previousRunIds.includes(t.id));
}
var V;
function H() {
  return (H = e(() => {
    (b(), s(), (V = l(a, (e) => null)));
  }))();
}
var U, W;
function G() {
  return (G = e(() => {
    (b(),
      E(),
      w(),
      M(),
      g(),
      _(),
      I(),
      H(),
      z(),
      o(),
      T(),
      A(),
      p(),
      D(),
      s(),
      c(),
      N(),
      r(),
      i(),
      (U = f(a, (e, { scope: n }) => {
        let r = n.get(S),
          i = null;
        return {
          retry: !1,
          mutationFn: async ({
            item: t,
            navigate: a,
            onBeforeNavigate: o,
            navigationSignal: s,
            errorToastId: c,
            signal: l,
          }) => {
            if ((l?.throwIfAborted(), n.get(S) !== r))
              throw new DOMException(
                `The account is no longer active`,
                `AbortError`,
              );
            if (i != null) return i;
            let u = m();
            i = u.promise;
            let d = { accountId: r, automationId: e },
              f = crypto.randomUUID(),
              p = Date.now(),
              h =
                n.query
                  .getData(R, e)
                  ?.pages.flatMap((e) => e.runs.map((e) => e.id)) ?? null;
            n.set(V, d, {
              requestId: f,
              requestedAt: p,
              previousRunIds: h,
              status: `starting`,
              destination: null,
            });
            let g = () => {
                n.get(V, d)?.requestId === f && n.set(V, d, null);
              },
              _ = () => {
                let e = n.get(V, d);
                if (e?.requestId === f) {
                  let t = { ...e, status: `unconfirmed` };
                  n.set(V, d, t);
                }
              };
            try {
              if (t.teamId != null) {
                let t = await n.get(v).mutateAsync({
                  automationId: e,
                  requestBody: { idempotency_key: crypto.randomUUID() },
                  errorToastId: c,
                  signal: l,
                });
                (l?.throwIfAborted(),
                  n.set(V, d, {
                    requestId: f,
                    requestedAt: p,
                    previousRunIds: h,
                    status: `starting`,
                    destination: { type: `run`, id: t.run_id },
                  }));
                return;
              }
              let i = await F(n, {
                automation: t.automation,
                conversationId: O(),
                conversationOrigin: n.get(k) === `work` ? `tpp` : null,
                signal: l ?? new AbortController().signal,
              });
              if (
                (l?.throwIfAborted(),
                n.set(V, d, {
                  requestId: f,
                  requestedAt: p,
                  previousRunIds: h,
                  status: `starting`,
                  destination: { type: `conversation`, id: i },
                }),
                a == null || s?.aborted || n.get(S) !== r)
              )
                return;
              (o?.(),
                a(y(i), {
                  state: {
                    sidebarArea: `scheduled`,
                    sidebarAutomationId: e,
                    sidebarAutomationSource: `cloud`,
                  },
                }));
            } catch (e) {
              throw (
                e instanceof L ||
                (e instanceof C &&
                  [400, 401, 403, 404, 422, 429].includes(e.status))
                  ? g()
                  : _(),
                e
              );
            } finally {
              (u.resolve(void 0), (i = null));
              let t = n.get(V, d);
              if (t?.requestId === f) {
                let i = setTimeout(_, 3e4);
                n.queryClient
                  .invalidateQueries({
                    queryKey: [`cloud-automations`, `runs`, r, e],
                  })
                  .then(() => {
                    n.query
                      .getData(R, e)
                      ?.pages.some((e) => e.runs.some((e) => B(t, e))) &&
                      (clearTimeout(i), g());
                  });
              }
            }
          },
          onError: (e, { item: i, signal: a, errorToastId: o }) => {
            i.teamId != null ||
              a?.aborted ||
              n.get(S) !== r ||
              (e instanceof Error && e.name === `AbortError`) ||
              n.get(h).danger(
                n.get(t).formatMessage({
                  id: `automations.scheduled.runNow.error`,
                  defaultMessage: `Couldn’t run this task`,
                  description: `Error shown when starting an immediate run of a scheduled task fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: o ?? `automations.scheduled.runNow.error`,
                  },
                },
              );
          },
        };
      })),
      (W = f(a, (e, { scope: r }) => {
        let i = (e) => {
          r.get(h).danger(
            r.get(t).formatMessage({
              id: `inbox.automations.runNowError`,
              defaultMessage: `Could not start scheduled task`,
              description: `Toast title when starting a scheduled task immediately fails`,
            }),
            {
              description: e,
              errorAnalytics: { toastId: `inbox.automations.runNowError` },
            },
          );
        };
        return {
          mutationFn: (e) => d(`automation-run-now`, { params: e }),
          networkMode: `always`,
          onMutate: ({ id: e }) => {
            r.get(h).info(r.get(t).formatMessage(x.startingRun), {
              id: `local-automation-run-${e}`,
            });
          },
          onSuccess: ({ success: e }, { id: t }) => {
            if (!e) {
              i();
              return;
            }
            let a = r.query.getData(P)?.items.find((e) => e.id === t);
            a?.kind === `heartbeat` && j(r, n, u(a.targetThreadId));
          },
          onError: (e) => i(e.message),
        };
      })));
  }))();
}
export { B as a, H as i, U as n, V as o, W as r, G as t };
//# sourceMappingURL=run-now-7486b379a10d.js.map
