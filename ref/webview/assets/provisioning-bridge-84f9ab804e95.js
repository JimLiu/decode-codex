import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  C5t as n,
  GDt as r,
  GJt as i,
  HE as a,
  KJt as o,
  UDt as s,
  VE as c,
  XI as l,
  ZI as u,
  cdn as d,
  cfn as f,
  dkt as p,
  eA as m,
  f7t as h,
  gOt as g,
  hOt as _,
  ldn as v,
  m7t as y,
  mPt as b,
  mkt as x,
  ndn as S,
  pPt as C,
  sfn as w,
  tdn as T,
  vOt as E,
  vYt as D,
} from "./app-shared-122c56612a72.js";
import {
  BSn as O,
  Dpn as k,
  HSn as A,
  Hpn as j,
  JSn as M,
  Opn as N,
  QSn as P,
  Tmn as F,
  Vpn as I,
  gXt as L,
  hXt as R,
  u4t as z,
  v4t as B,
  vXt as V,
  yXt as H,
  zpn as U,
} from "./app-initial-69cd8dbddec5.js";
import { t as W } from "./enroll-project-ac6b39e5ab63.js";
import { n as G, t as ee } from "./retirement-901b03db7058.js";
async function te(e, r, i, a) {
  let o = t?.projectChatGptProvisioning,
    c = r.name.trim(),
    l = Array.from(c).slice(0, 50).join(``),
    d = () => {
      let t = e.get(u),
        o = _(e.get, n.LOCAL_PROJECTS)?.[r.id],
        s = o?.chatGptBackingCreation;
      return (
        !a.aborted &&
        t?.accountId === i.accountId &&
        t.userId === i.userId &&
        o != null &&
        !o.id.startsWith(`g-p-`) &&
        o.name.trim() === c &&
        o.chatGptBacking == null &&
        o.retiredChatGptBacking == null &&
        (s == null || (s.accountId === i.accountId && s.userId === i.userId))
      );
    };
  if (o == null || c.length === 0 || !d()) return;
  let f = [
    ...I(e.query.getData(U)),
    ...(e.query.getData(z) ?? []).map(({ item: e }) => e),
  ].filter((e) => e.gizmo.display.name === l && A(e));
  if (f.length === 0) return;
  let { accounts: p } = await s(e, a),
    m = p?.find(({ id: e }) => e === i.accountId);
  if (m == null || !d()) return;
  let h = (t) =>
      t.gizmo.display.name === l &&
      A(t) &&
      (m.structure === `workspace`
        ? t.gizmo.workspace_id === m.id
        : t.gizmo.workspace_id == null) &&
      M(t, m, i.userId).isOwner &&
      !Object.values(_(e.get, n.LOCAL_PROJECTS) ?? {}).some((e) =>
        [e.chatGptBacking, e.retiredChatGptBacking].some(
          (e) =>
            e?.accountId === i.accountId &&
            e.userId === i.userId &&
            e.projectId === t.gizmo.id,
        ),
      ),
    g = f.filter(h).sort((e, t) => e.gizmo.id.localeCompare(t.gizmo.id))[0];
  if (g == null) return;
  let v = await F(g.gizmo.id);
  if (d() && v.gizmo.id === g.gizmo.id && h(v))
    return o.recoverByName({
      ...i,
      localProjectId: r.id,
      projectId: v.gizmo.id,
      name: c,
    });
}
function K() {
  return (K = e(() => {
    (D(), r(), j(), N(), O(), B(), E(), m(), l());
  }))();
}
function ne(e) {
  let r = t?.projectChatGptProvisioning;
  if (r == null) return () => {};
  let i = !0,
    a = null,
    o = [],
    s = !1,
    l,
    d = null,
    f = new Set(),
    m = new Map(),
    h = new Map(),
    y = new Set(),
    b = new Set(),
    x = new Map(),
    w = !1,
    T,
    E,
    D,
    O,
    A,
    j,
    M = 0,
    N = (t) => {
      let n = e.get(u),
        r = e.get(p);
      return (
        i &&
        !r.authLoading &&
        r.authMethod === `chatgpt` &&
        r.hasChatGptToken === !0 &&
        n?.accountId === t.accountId &&
        n.userId === t.userId &&
        e.get(c, { name: `chatgpt` }).isCapable
      );
    },
    P = (e, t) => J(e, t) || (b.has(JSON.stringify(t)) && q(e)),
    F = (t) => {
      if ((x.set(t, void 0), E != null)) return;
      let n = e.watch(({ get: e }) => {
        let t = e(U),
          n = e(z);
        ((T =
          t.isSuccess &&
          !t.isFetching &&
          !t.data.unverifiedProjectIds?.length &&
          !t.data.isRetryingAfterError &&
          t.data.pages.at(-1)?.cursor == null &&
          n.isSuccess &&
          !n.isFetching
            ? `${t.dataUpdatedAt}:${n.dataUpdatedAt}`
            : void 0),
          I());
      });
      ((E = n),
        Promise.all([e.query.invalidate(U), e.query.invalidate(z)])
          .then(() => {
            E === n && ((w = !0), I());
          })
          .catch(() => {}));
    },
    I = () => {
      if (!i || d != null || a == null) return;
      let c = a;
      if (!N(c)) return;
      let u = C(e.get, `statsig_evaluations`);
      if (
        u?.payload == null ||
        !u.executionValues.unifiedProjects ||
        u.accountId !== c.accountId ||
        u.userId !== c.userId ||
        u.authMethod !== `chatgpt` ||
        (u === D && O === A)
      )
        return;
      let p = O,
        g = JSON.stringify(c),
        S = !y.has(g),
        E = S
          ? void 0
          : (o.find(
              ({ identity: e, project: t }) =>
                !f.has(JSON.stringify([e, t.id])) && P(t, e) && (!s || !q(t)),
            ) ??
            o.find(({ identity: e, project: t }) => {
              let n = JSON.stringify([e, t.id]);
              return (
                w &&
                T != null &&
                x.has(n) &&
                x.get(n) !== `${T}:${t.name}` &&
                P(t, e)
              );
            }));
      if (!S && E == null) return;
      let L = E?.project,
        R = L != null && x.has(JSON.stringify([c, L.id])),
        z = new AbortController();
      d = { identity: c, controller: z };
      let B = (t) => {
          if (L == null) return;
          let r = JSON.stringify([c, L.id]);
          (clearTimeout(m.get(r)),
            m.set(
              r,
              setTimeout(
                () => {
                  (m.delete(r),
                    !z.signal.aborted &&
                      N(c) &&
                      P(_(e.get, n.LOCAL_PROJECTS)?.[L.id], c) &&
                      (f.delete(r), I()));
                },
                Math.max(0, Math.min(t - Date.now(), 864e5)),
              ),
            ));
        },
        V = (e) => {
          L != null &&
            (e.canRetry == null
              ? F(JSON.stringify([c, L.id]))
              : e.canRetry && B(e.retryAt ?? Date.now() + Y));
        },
        H = () => {
          ((D = u), (A = p));
          let e = [100, 250, 500, 1e3, 2e3, 5e3][M++] ?? Y;
          (clearTimeout(j),
            (j = setTimeout(() => {
              ((j = void 0), !z.signal.aborted && N(c) && ((D = void 0), I()));
            }, e)));
        };
      (async () => {
        let i = await t.statsigEvaluations?.readExecutionAssignments().catch(
          (e) => (
            v.warning(`Could not read project setup rollout readiness`, {
              safe: {},
              sensitive: { error: e },
            }),
            null
          ),
        );
        if (z.signal.aborted || !N(c)) return;
        if (
          !i?.values.unifiedProjects ||
          i.identity.accountId !== c.accountId ||
          i.identity.userId !== c.userId ||
          i.identity.authMethod !== `chatgpt`
        ) {
          (H(),
            v.debug(`Project setup deferred until host rollout is ready`, {
              safe: {},
              sensitive: {},
            }));
          return;
        }
        if (L == null) {
          y.add(g);
          let t = await r.recover(c);
          if (z.signal.aborted || !N(c)) return;
          let i = Object.values(_(e.get, n.LOCAL_PROJECTS) ?? {}).some(
            ({ chatGptBacking: e }) =>
              e?.accountId === c.accountId && e.userId === c.userId,
          );
          if (
            ((t.restoredChatGptProjectIds.length > 0 ||
              (t.status === `complete` && i)) &&
              (await Promise.all([
                e.query.invalidate(U),
                ...t.restoredChatGptProjectIds.map((t) =>
                  e.query.invalidate(k, t),
                ),
              ])),
            z.signal.aborted || !N(c))
          )
            return;
          if (t.status === `deferred`) {
            (y.delete(g), H());
            return;
          }
          for (let e of t.failedLocalProjectIds) f.add(JSON.stringify([c, e]));
          ((M = 0), clearTimeout(j), b.add(g));
          return;
        }
        f.add(JSON.stringify([c, L.id]));
        let a = { localProjectId: L.id, ...c };
        if (R) {
          let t = JSON.stringify([c, L.id]);
          x.set(t, `${T}:${L.name}`);
          let n = await r.read(a);
          if (z.signal.aborted || !N(c)) return;
          let i = n;
          if (
            (n.status === `pendingFinalization`
              ? (i = await r.ensure(a))
              : n.status === `needsRecovery` &&
                n.canRetry == null &&
                (i = await te(e, L, c, z.signal)),
            z.signal.aborted || !N(c))
          )
            return;
          i?.status === `backed`
            ? (x.delete(t),
              await Promise.all([
                e.query.invalidate(U),
                e.query.invalidate(k, i.projectId),
              ]))
            : i?.status === `retired` && x.delete(t);
          return;
        }
        let o = await r.read(a);
        if (o.status === `retired` || z.signal.aborted || !N(c)) return;
        if (o.status === `backed`) {
          await Promise.all([
            e.query.invalidate(U),
            e.query.invalidate(k, o.projectId),
          ]);
          return;
        }
        if (
          o.status === `needsRecovery` &&
          (!o.canRetry || (o.retryAt != null && o.retryAt > Date.now()))
        ) {
          V(o);
          return;
        }
        try {
          await re(e, c, z.signal);
        } catch (e) {
          throw (q(L) && !z.signal.aborted && N(c) && (s = !0), e);
        }
        if (
          !N(c) ||
          !P(_(e.get, n.LOCAL_PROJECTS)?.[L.id], c) ||
          (q(_(e.get, n.LOCAL_PROJECTS)?.[L.id]) &&
            ((await W(r, a)) === `retired` ||
              z.signal.aborted ||
              !N(c) ||
              !P(_(e.get, n.LOCAL_PROJECTS)?.[L.id], c)))
        )
          return;
        let l = await r.ensure(a);
        for (let e of [250, 1e3]) {
          if (l.status !== `busy` || l.retryAt != null) break;
          if (
            (await new Promise((t) => setTimeout(t, e)),
            z.signal.throwIfAborted(),
            !N(c))
          )
            return;
          l = await r.ensure(a);
        }
        if (!z.signal.aborted && N(c)) {
          if (l.status === `backed`)
            await Promise.all([
              e.query.invalidate(U),
              e.query.invalidate(k, l.projectId),
            ]);
          else if (l.status === `needsRecovery`) V(l);
          else if (l.status === `busy` && l.retryAt != null) B(l.retryAt);
          else if (l.status === `pendingFinalization`) {
            let e = JSON.stringify([c, L.id]),
              t = h.get(e) ?? 0;
            h.set(e, t + 1);
            let n = [1e3, 5e3, 15e3, 3e4][t] ?? Y;
            B(Date.now() + n);
          } else if (l.status === `busy` || l.status === `notOptedIn`)
            throw Error(`Project setup is not ready`);
        }
      })()
        .catch((e) => {
          if (!z.signal.aborted && N(c)) {
            if (R) {
              v.debug(`ChatGPT project name recovery deferred`, {
                safe: {},
                sensitive: { error: e },
              });
              return;
            }
            if (
              (v.debug(`ChatGPT project setup deferred`, {
                safe: { operation: L == null ? `recovery` : `creation` },
                sensitive: { error: e },
              }),
              L == null)
            ) {
              (y.delete(g), H());
              return;
            }
            s && q(L)
              ? (l ??= setTimeout(() => {
                  if (((l = void 0), N(c))) {
                    s = !1;
                    for (let e of o)
                      q(e.project) &&
                        f.delete(JSON.stringify([c, e.project.id]));
                    I();
                  }
                }, Y))
              : B(Date.now() + Y);
          }
        })
        .finally(() => {
          ((d = null), I());
        });
    },
    L = S.subscribe(`shared-object-updated`, (e) => {
      e.key === `statsig_evaluations` && ((O = e.value), I());
    }),
    R = e.watch(({ get: e }) => {
      let t = e(u),
        r = e(c, { name: `chatgpt` }),
        i = e(p),
        v = e(g, n.LOCAL_PROJECTS);
      if ((C(e, `statsig_evaluations`), a != null && !N(a))) {
        (f.clear(), h.clear());
        for (let e of m.values()) clearTimeout(e);
        (m.clear(),
          y.clear(),
          b.clear(),
          x.clear(),
          (w = !1),
          E?.(),
          (E = void 0),
          (T = void 0),
          (s = !1),
          clearTimeout(l),
          (l = void 0),
          (D = void 0),
          clearTimeout(j),
          (M = 0));
      }
      let S =
        t != null &&
        r.isCapable &&
        !i.authLoading &&
        i.authMethod === `chatgpt` &&
        i.hasChatGptToken === !0 &&
        v.data != null
          ? t
          : null;
      ((a = S),
        (o =
          S == null
            ? []
            : Object.values(_(e, n.LOCAL_PROJECTS) ?? {})
                .filter((e) => J(e, S) || q(e))
                .map((e) => ({ identity: S, project: e }))),
        d != null && !N(d.identity) && d.controller.abort(),
        I());
    });
  return () => {
    ((i = !1),
      R(),
      L(),
      E?.(),
      clearTimeout(j),
      clearTimeout(l),
      d?.controller.abort());
    for (let e of m.values()) clearTimeout(e);
    m.clear();
  };
}
function q(e) {
  return (
    e != null &&
    !P(e.id) &&
    e.retiredChatGptBacking == null &&
    e.chatGptBacking == null &&
    e.chatGptBackingCreation == null &&
    !e.chatGptBackingRecoveryPending
  );
}
function J(e, t) {
  return (
    e != null &&
    !P(e.id) &&
    e.retiredChatGptBacking == null &&
    e.chatGptBacking == null &&
    e.chatGptBackingCreation?.state === `requested` &&
    e.chatGptBackingCreation.accountId === t.accountId &&
    e.chatGptBackingCreation.userId === t.userId
  );
}
async function re(e, t, n) {
  let { accounts: r } = await s(e, n),
    i = r?.find(({ id: e }) => e === t.accountId);
  if (i == null) throw Error(`ChatGPT account is unavailable`);
  let a =
    i.structure === `workspace`
      ? await V(i.id, { signal: n, includeAccountHeader: !0 })
      : void 0;
  if (
    (n.throwIfAborted(),
    R({
      isCurrentAccountLoading: !1,
      isWorkspaceAccount: i.structure === `workspace`,
      isWorkspaceSettingsError: !1,
      isWorkspaceSettingsLoading: !1,
      shouldCheckWorkspaceSettings: i.structure === `workspace`,
      workspacePermissions: a?.permissions,
    }) !== `allowed`)
  )
    throw Error(`ChatGPT project creation is unavailable`);
}
var Y;
function X() {
  return (X = e(() => {
    (D(),
      a(),
      r(),
      x(),
      j(),
      N(),
      O(),
      B(),
      L(),
      H(),
      E(),
      T(),
      m(),
      b(),
      d(),
      l(),
      K(),
      (Y = 3e5));
  }))();
}
function ie() {
  let e = (0, Z.c)(6),
    n = y(i),
    r,
    a;
  (e[0] === n
    ? ((r = e[1]), (a = e[2]))
    : ((r = () => ne(n)), (a = [n]), (e[0] = n), (e[1] = r), (e[2] = a)),
    (0, Q.useEffect)(r, a));
  let o, s;
  return (
    e[3] === n
      ? ((o = e[4]), (s = e[5]))
      : ((o = () => {
          let e = !0,
            r;
          return (
            t?.projectChatGptProvisioning
              ?.subscribeRetirements((t) => {
                e && ee(n, t);
              })
              .then((t) => {
                ((r = () => {
                  t.unsubscribe();
                }),
                  e || r());
              })
              .catch(ae),
            () => {
              ((e = !1), r?.());
            }
          );
        }),
        (s = [n]),
        (e[3] = n),
        (e[4] = o),
        (e[5] = s)),
    (0, Q.useEffect)(o, s),
    null
  );
}
function ae() {}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = w()), h(), (Q = f()), m(), o(), X(), G());
  }))();
}
$();
export { ie as LinkedProjectProvisioningBridge };
//# sourceMappingURL=provisioning-bridge-84f9ab804e95.js.map
