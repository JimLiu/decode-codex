import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  F7t as n,
  G1t as r,
  GJt as i,
  KJt as a,
  Lun as o,
  P7t as s,
  UJt as c,
  WJt as l,
  ZA as u,
  cdn as d,
  dgt as f,
  f7t as p,
  fFt as m,
  fgt as h,
  lFt as g,
  ldn as _,
  lgt as v,
  vA as y,
  vYt as b,
} from "./app-shared-122c56612a72.js";
import {
  AQ as x,
  fpn as S,
  jQ as C,
  ppn as w,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as T,
  t as E,
} from "./pending-mcp-server-elicitation-signals-4b3a9d911d64.js";
import { n as D, r as O, t as k } from "./state-e7ded9175cc2.js";
function A(e) {
  return (
    !C(e) &&
    !(
      `type` in e &&
      (e.type === `child-elicitation` ||
        e.type === `voice-nux` ||
        e.type === `voice-presentation` ||
        e.type === `voice-transcript`)
    )
  );
}
function j() {
  return (j = e(() => {
    x();
  }))();
}
var M, N;
function P() {
  return (P = e(() => {
    (p(),
      b(),
      l(),
      m(),
      u(),
      E(),
      w(),
      f(),
      a(),
      d(),
      k(),
      (M = s(
        i,
        (e, { get: t }) => {
          let { status: n } = t(D, e);
          return (
            (n === `inProgress` || n === `needsInput`) &&
            v({ isHotkeyWindow: h(), isWindowActive: t(S) })
          );
        },
        { owner: (e) => e.threadId },
      )),
      (N = n(
        i,
        (e) => null,
        (e, { set: t, scope: n }) => {
          let i = n.watch(({ get: n }) => {
              t(n(T, e));
            }),
            a = n.watch(({ get: t }) => {
              if (!r(e.hostId) || !t(M, e) || t(g, e.hostId) !== `connected`)
                return;
              let i = t(y, e.hostId);
              if (i == null) return;
              let a = !0;
              return (
                c(n, e.hostId)
                  .resumeConversation({
                    conversationId: e.threadId,
                    preserveServerConfiguration: !0,
                    model: null,
                    reasoningEffort: null,
                    workspaceRoots: [i.getConversationCwd(e.threadId) ?? `/`],
                  })
                  .catch((t) => {
                    a &&
                      _.warning(
                        `Failed to observe an Orbit child elicitation`,
                        {
                          safe: {},
                          sensitive: {
                            error: t,
                            hostId: e.hostId,
                            threadId: e.threadId,
                          },
                        },
                      );
                  }),
                () => {
                  a = !1;
                }
              );
            });
          return () => {
            (a(), i());
          };
        },
        { autoDispose: !0, owner: (e) => e.threadId },
      )));
  }))();
}
function F(e, t, n, r = !0) {
  if (n.length === 0) return e;
  if (!e.some(A))
    return [
      ...e,
      ...t.filter(
        (e) =>
          `type` in e &&
          e.type === `child-elicitation` &&
          n.some(
            (t) =>
              t.hostId === e.hostId &&
              t.threadId === e.threadId &&
              t.requestId === e.requestId,
          ),
      ),
    ];
  let i = new Set(e.map((e) => e.turnKey)),
    a = new Map(t.map((e) => [e.turnKey, e])),
    o = n.flatMap((n) => {
      let o = `child-elicitation:${JSON.stringify([n.hostId, n.threadId, n.requestId])}`,
        s = a.get(o);
      if (s != null && `type` in s && s.type === `child-elicitation`) {
        if (s.afterTurnKey == null || i.has(s.afterTurnKey)) return [s];
        let e = t.findIndex((e) => e.turnKey === s.afterTurnKey),
          n = t.slice(0, e).findLast((e) => i.has(e.turnKey))?.turnKey ?? null;
        return [{ ...s, afterTurnKey: n }];
      }
      return r
        ? [
            {
              ...n,
              type: `child-elicitation`,
              turnKey: o,
              afterTurnKey: e.findLast(A)?.turnKey ?? null,
            },
          ]
        : [];
    }),
    s = new Map(t.map((e, t) => [e.turnKey, t]));
  o.sort((e, t) => (s.get(e.turnKey) ?? 1 / 0) - (s.get(t.turnKey) ?? 1 / 0));
  let c = new Map();
  for (let e of o) {
    let t = c.get(e.afterTurnKey) ?? [];
    (t.push(e), c.set(e.afterTurnKey, t));
  }
  return [
    ...(c.get(null) ?? []),
    ...e.flatMap((e) => [e, ...(c.get(e.turnKey) ?? [])]),
  ];
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = t(o(), 1)),
      p(),
      j(),
      a(),
      k(),
      P(),
      (L = s(
        i,
        (e, { get: t }) =>
          e == null
            ? []
            : (t(O, e)?.all ?? []).flatMap((e) =>
                (t(N, e) ?? []).map((t) => ({ ...e, requestId: t })),
              ),
        { isEqual: I.default, owner: (e) => e?.threadId },
      )));
  }))();
}
export { A as a, j as i, R as n, F as r, L as t };
//# sourceMappingURL=project-child-elicitations-c94939f9cc63.js.map
