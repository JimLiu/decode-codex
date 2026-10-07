import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  Bgt as n,
  Bvt as r,
  CCt as i,
  Egt as a,
  GJt as o,
  Gvt as s,
  Igt as c,
  KJt as l,
  Ogt as u,
  P7t as d,
  SCt as f,
  TCt as p,
  cdn as m,
  f7t as h,
  ikt as g,
  jjt as _,
  k7t as v,
  kjt as y,
  ldn as b,
  lkt as x,
  mkt as S,
  oA as C,
  sA as w,
  zPt as T,
  zgt as E,
} from "./app-shared-122c56612a72.js";
import {
  BAn as D,
  Fhn as O,
  Ubn as k,
  qbn as A,
} from "./app-initial-69cd8dbddec5.js";
function j(e, t, n) {
  try {
    let r = e.get(C);
    for (let e of t.computers) {
      if (e.kind !== `user`) continue;
      let i = e.is_attached ? `attached` : `detached`;
      r.count(`orbit_computers`, `availability_observed`, {
        status: e.status,
        attachment: e.is_attached == null ? `unknown` : i,
      });
      let a =
        n?.thread_id === t.thread_id
          ? n.computers.find((t) => t.environment_id === e.environment_id)
          : void 0;
      if (
        e.is_attached &&
        a?.kind === `user` &&
        a.is_attached &&
        a.status !== e.status
      ) {
        let n = {
          event: `orbit.computer.availability_changed`,
          from_status: a.status,
          to_status: e.status,
        };
        (r.count(`orbit_computers`, `availability_changed`, {
          from_status: a.status,
          to_status: e.status,
        }),
          b.info(`Orbit computer availability changed`, {
            safe: n,
            sensitive: {
              conversationId: t.thread_id,
              environmentId: e.environment_id,
            },
          }));
      }
    }
  } catch {}
}
var M;
function N() {
  return (N = e(() => {
    (w(),
      D(),
      m(),
      _(),
      (M = class {
        scope;
        operation;
        conversationId;
        environmentId;
        constructor(e, t, n, r) {
          ((this.scope = e),
            (this.operation = t),
            (this.conversationId = n),
            (this.environmentId = r));
        }
        async measure(e, t, n) {
          let r = performance.now(),
            i = `success`,
            a;
          this.record(e, `started`);
          try {
            let e = await t();
            return ((i = n?.(e) ?? `success`), e);
          } catch (e) {
            throw (
              (i =
                e instanceof Error && e.name === `AbortError`
                  ? `cancelled`
                  : `error`),
              (a = e instanceof y ? e.status : void 0),
              e
            );
          } finally {
            let t = performance.now() - r;
            this.record(e, i, t, a);
          }
        }
        record(e, t, n, r) {
          try {
            let i = this.scope.get(C),
              a = { operation: this.operation, stage: e };
            if (
              (n == null
                ? i.count(`orbit_computers`, `stage_started`, a)
                : (i.count(`orbit_computers`, `stage_completed`, {
                    ...a,
                    outcome: t,
                  }),
                  i.hist(
                    `orbit_computers`,
                    `stage_duration_ms`,
                    { ...a, outcome: t },
                    n,
                  )),
              this.operation === `list` && (t === `success` || t === `started`))
            )
              return;
            let o = {
              event: `orbit.computer.stage`,
              operation: this.operation,
              stage: e,
              outcome: t,
              durationMs: n,
              httpStatus: r,
            };
            b.info(`Orbit computer stage`, {
              safe: o,
              sensitive: {
                conversationId: this.conversationId,
                environmentId: this.environmentId,
              },
            });
          } catch {}
        }
      }));
  }))();
}
async function P(e, a, o, s) {
  let l = new M(e, s ? `connect` : `disconnect`, a, o);
  await l.measure(`operation`, async () => {
    let d = [`orbit-computers`, e.get(g), e.get(x), a],
      f = await l.measure(`resolve_orbit`, () => e.query.getOrFetch(c, a));
    if (!n(f, a))
      throw Error(
        e.get(t).formatMessage(
          {
            id: `restricted.aeon.desktopConnection.environmentsUnavailable.productName`,
            defaultMessage: `Could not load your {dot}’s computers`,
            description: `Error when the agent's existing computers cannot be loaded before changing its desktop connection. dot is a common noun for the agent and must remain untranslated.`,
          },
          { dot: `dot` },
        ),
      );
    await e.queryClient.cancelQueries({ queryKey: d });
    try {
      await p(a, async () => {
        let t = i(a);
        return (
          await l.measure(`request`, () =>
            s
              ? r.safePost(
                  `/tbo/{tbo_id}/computers/{environment_id}/connect-and-replace`,
                  {
                    parameters: {
                      path: { tbo_id: f.id, environment_id: o },
                      query: { expected_thread_id: a },
                    },
                    retry: !1,
                  },
                )
              : r.safePost(
                  `/tbo/{tbo_id}/computers/{environment_id}/disconnect`,
                  {
                    parameters: {
                      path: { tbo_id: f.id, environment_id: o },
                      query: { expected_thread_id: a },
                    },
                    retry: !1,
                  },
                ),
          ),
          await e.queryClient.cancelQueries({ queryKey: d }),
          e.queryClient.setQueriesData({ queryKey: d }, (e) =>
            e == null
              ? e
              : {
                  ...e,
                  computers: e.computers.map((e) =>
                    e.kind === `user`
                      ? e.environment_id === o
                        ? { ...e, is_attached: s }
                        : s
                          ? { ...e, is_attached: !1 }
                          : e
                      : e,
                  ),
                },
          ),
          t &&
          (await l.measure(
            `reconcile`,
            () => u(e, a),
            (e) => (e == null ? `unconfirmed` : `success`),
          )) !== !1
            ? null
            : void 0
        );
      });
    } catch (t) {
      throw (await e.queryClient.invalidateQueries({ queryKey: d }), t);
    }
    e.queryClient.invalidateQueries({ queryKey: d });
  });
}
var F, I, L;
function R() {
  return (R = e(() => {
    (h(),
      S(),
      k(),
      s(),
      T(),
      l(),
      a(),
      f(),
      O(),
      E(),
      N(),
      (F = `codex_aeon_executors_testing_allowlist`),
      (I = v(o, (e, { get: t, scope: i }) => {
        let a = t(g),
          o = t(x),
          { data: s } = t(A),
          l = [`orbit-computers`, a, o, e, s?.environmentId, s?.ready];
        return {
          enabled: a != null && o != null,
          queryKey: l,
          queryFn: async ({ signal: t }) => {
            let a = await i.query.getOrFetch(c, e);
            if (!n(a, e)) return null;
            let o = await new M(i, `list`, e).measure(`request`, () =>
              r.safeGet(`/tbo/{tbo_id}/computers`, {
                parameters: {
                  path: { tbo_id: a.id },
                  query: { expected_thread_id: e },
                },
                signal: t,
              }),
            );
            return (
              !t.aborted &&
                o.thread_id === e &&
                j(i, o, i.queryClient.getQueryData(l)),
              o.thread_id === e ? o : null
            );
          },
          staleTime: 0,
          refetchInterval: 5e3,
        };
      })),
      (L = d(o, (e, { get: n }) => {
        let { data: r, isError: i, isLoading: a } = n(A),
          { data: o, isError: s, isLoading: c } = n(I, e),
          l = o?.computers
            .filter((e) => e.kind === `user` && e.environment_id != null)
            ?.find((e) => e.environment_id === r?.environmentId),
          u = l?.is_attached ?? void 0,
          d;
        return (
          (d =
            a || c
              ? `loading`
              : i || s || u == null
                ? `unknown`
                : r?.ready === !1 || l?.status === `offline`
                  ? `offline`
                  : l?.status === `connected`
                    ? u
                      ? `connected`
                      : `disconnected`
                    : `unknown`),
          {
            environmentId: r?.environmentId,
            computerName: l?.display_name ?? null,
            attached: u,
            connectionStatus: d,
            accessDisabledByAdmin: o?.local_computer_access_disabled_by_admin,
            disabled:
              a ||
              c ||
              i ||
              s ||
              u == null ||
              r?.environmentId == null ||
              !(u ? l?.can_disconnect : l?.can_connect),
            error:
              r?.error ??
              (s && o == null
                ? n(t).formatMessage(
                    {
                      id: `restricted.aeon.desktopConnection.environmentsUnavailable.productName`,
                      defaultMessage: `Could not load your {dot}’s computers`,
                      description: `Error when the agent's existing computers cannot be loaded before changing its desktop connection. dot is a common noun for the agent and must remain untranslated.`,
                    },
                    { dot: `dot` },
                  )
                : null),
          }
        );
      })));
  }))();
}
export { P as a, L as i, R as n, I as r, F as t };
//# sourceMappingURL=desktop-connection-d5bdc05adb4e.js.map
