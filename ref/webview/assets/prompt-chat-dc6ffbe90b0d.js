import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ayt as t,
  D$ as n,
  Dqt as r,
  G7t as i,
  GJt as a,
  KJt as o,
  KNt as s,
  Kbt as c,
  P$ as l,
  Uyt as u,
  V0t as d,
  W7t as f,
  Zyt as p,
  axt as m,
  dxt as h,
  f7t as g,
  j$ as _,
  rFt as v,
  tFt as y,
  vYt as b,
  x8t as x,
  z0t as S,
} from "./app-shared-122c56612a72.js";
import {
  $N as C,
  $rn as ee,
  AI as w,
  Acn as T,
  Cin as E,
  D5t as D,
  DI as te,
  FLn as O,
  GIt as k,
  HL as ne,
  Jen as A,
  KIt as re,
  KZ as j,
  MIt as M,
  Ncn as N,
  OFn as ie,
  OIt as ae,
  QZ as P,
  Qrn as F,
  S2t as I,
  Sin as oe,
  U5t as L,
  Ucn as R,
  VL as se,
  Wxn as z,
  YZ as B,
  Zin as ce,
  _Ln as V,
  aQ as le,
  ban as H,
  dan as ue,
  eP as U,
  gan as W,
  hI as de,
  hR as fe,
  i5 as pe,
  iAn as me,
  kI as he,
  mQ as ge,
  mR as _e,
  nQ as G,
  o5 as ve,
  ort as ye,
  ran as be,
  rrt as xe,
  sQ as K,
  uAn as Se,
  uR as Ce,
  vR as we,
  vcn as Te,
  wFn as Ee,
  win as De,
  x2t as Oe,
  xin as ke,
  yI as Ae,
  yR as je,
} from "./app-initial-69cd8dbddec5.js";
import { n as Me, r as Ne, t as q } from "./error-21e6fb16598c.js";
import { i as Pe, n as Fe } from "./actions-61ae8b004001.js";
function Ie(e, t) {
  let n = { scope: e, context: t };
  return (
    e.set(Q, n),
    e.set(G, t),
    () => {
      (e.get(Q) === n && e.set(Q, null), e.get(G) === t && e.set(G, null));
    }
  );
}
function Le(e, t) {
  let n = e.get(y);
  (e.set(X, { request: t, threadId: null }),
    e
      .when(({ get: e }) => {
        let r = e(y).pathname;
        return (
          e(X)?.request !== t ||
          e(A) !== t.accountId ||
          (e(y) !== n &&
            r !== `/space/${t.pageId}` &&
            r !== `/space/${e(L, t.pageId)}`)
        );
      })
      .then(() => {
        e.get(X)?.request === t && e.set(X, null);
      }));
}
function Re(e, t, n) {
  let r = e.get(X)?.request;
  r != null &&
    e.get(L, r.pageId) === t &&
    e
      .when((e) => e.get(X)?.request !== r || n(e))
      .then(() => {
        let t = e.get(X);
        t?.request === r && t.threadId == null && e.set(X, null);
      });
}
function ze(e, t, n) {
  let r = { kind: `chatgpt`, conversationId: t, submit: n };
  return (
    e.set($, r),
    () => {
      e.get($) === r && e.set($, null);
    }
  );
}
function Be(e, t) {
  let n = t == null ? null : { ...t };
  return (
    e.set(Z, n),
    () => {
      e.get(Z) === n && e.set(Z, null);
    }
  );
}
function Ve(e, t, n, r = () => null, i = null, a = () => !1) {
  let o = e.get(U);
  if (o != null && o.getSession(e)?.clientThreadId !== t.clientThreadId)
    return () => {};
  let s = {
    scope: e,
    kind: `codex`,
    session: t,
    submit: n,
    getModelSelection: r,
    hasUnsentContent: a,
    project: i,
  };
  return (
    e.set($, s),
    () => {
      if (e.get($) === s) {
        let n = r();
        e.set($, {
          scope: e,
          kind: `codex`,
          session: t,
          submit: null,
          project: i,
          getModelSelection: () => n,
          hasUnsentContent: a,
        });
      }
    }
  );
}
async function He(e, { accountId: t, pageId: n }, r) {
  if (!e.get(ve)) return;
  let i = AbortSignal.any([r, AbortSignal.timeout(3e4)]),
    a = (e) => {
      let r = e.get(Q),
        i = e.get(G),
        a = i?.kind === `codex` ? i : i?.page;
      return r?.context === i && a?.accountId === t && a.pageId === e.get(L, n)
        ? r.scope
        : null;
    },
    o = async (t) => {
      let n = d(),
        r = e.watch((e) => {
          let r = a(e);
          return r?.watch((e) => {
            t(e) && n.resolve(r);
          });
        });
      try {
        return await S(n.promise, i);
      } finally {
        r();
      }
    },
    s = await o((e) => {
      if (e.get(G)?.kind === `chatgpt`) return !0;
      let t = e.get(U),
        n = e.get(Z);
      return (
        !e.get(Pe) &&
        t != null &&
        n != null &&
        n.clientThreadId === t.getSession(e)?.clientThreadId
      );
    });
  if ((i.throwIfAborted(), s.get(G)?.kind === `chatgpt`)) return;
  let c = s.get(U);
  if (c == null) throw new q(`changed`);
  let l = await S(
    c.prepareFreshChat(s, () => i.aborted),
    i,
  );
  if (l == null) throw new q(`changed`);
  let u = await o((e) => e.value.clientThreadId === l.clientThreadId);
  (i.throwIfAborted(), u.set(he, `expanded`), u.get(Ae) || te(u));
}
async function Ue(e, t, n) {
  let r,
    i,
    a = !1,
    o = !1,
    s = (e) => ((a = n(e) || a), a),
    c = (e) => {
      let n = e.get(Q),
        r = e.get(G);
      if (n == null || n.context !== r) return null;
      let i = r?.kind === `codex` ? r : r?.page;
      if (i?.pageId !== t.pageId || i.accountId !== t.accountId) return null;
      if (r?.kind === `codex`) {
        let r = n.scope.get(U),
          a = r == null ? e.get(j) : r.getSession(n.scope),
          o = e.get(Z);
        if (
          a?.accountId !== t.accountId ||
          (r == null
            ? e.get(j)?.sourceId !== i.sourceId
            : o?.pageId !== t.pageId ||
              o.accountId !== t.accountId ||
              o.clientThreadId !== a.clientThreadId)
        )
          return null;
      } else if (t.project != null || e.get(K) == null) return null;
      return { scope: n.scope, sourceId: i.sourceId };
    };
  try {
    await new Promise((n, a) => {
      ((r = setTimeout(() => a(new q(`unavailable`)), 3e4)),
        (i = e.watch((e) => {
          let r = e.get(j);
          (!o &&
            !e.get(ve) &&
            !s(e) &&
            r?.pageId === t.pageId &&
            r.accountId === t.accountId &&
            ((o = !0), P(e)),
            (s(e) || c(e) != null) && n());
        })));
    });
    let n = c(e);
    if (s(e) || n == null) throw new q(`unavailable`);
    await We(n.scope, {
      pageId: t.pageId,
      sourceId: n.sourceId,
      prompt: t.prompt,
      setupInstructions: t.setupInstructions,
      project: t.project,
      turnTrigger: t.turnTrigger,
      keepPageOpen: t.keepPageOpen,
      prefillOnly: t.prefillOnly,
      isCancelled: s,
      waitForPageReady: !0,
      getPrompt: t.getPrompt,
      onSubmitStart: t.onSubmitStart,
      onSubmitted: t.onSubmitted,
    });
  } finally {
    (clearTimeout(r), i?.());
  }
}
async function We(
  e,
  {
    pageId: a,
    sourceId: o,
    prompt: s,
    project: c,
    turnTrigger: l,
    isCancelled: u,
    waitForPageReady: d = !1,
    getPrompt: f,
    onSubmitStart: g,
    onSubmitted: v,
    keepPageOpen: b = !1,
    prefillOnly: S = !1,
    setupInstructions: C,
  },
) {
  let w = e.get(G);
  if (c == null && w?.kind === `chatgpt` && w.page != null)
    return Ge(e, {
      pageId: a,
      sourceId: o,
      prompt: s,
      project: c,
      isCancelled: u,
      waitForPageReady: d,
      getPrompt: f,
      onSubmitStart: g,
      onSubmitted: v,
      setupInstructions: C,
      prefillOnly: S,
    });
  let T = e.get(j),
    E = e.get(U),
    D = E?.getSession(e),
    k = e.get($),
    A =
      k?.kind === `codex` &&
      k.session.clientThreadId === T?.clientThreadId &&
      k.hasUnsentContent(),
    re =
      f != null &&
      E == null &&
      T?.hasConversation === !1 &&
      T.conversationId == null &&
      !A;
  if (
    e.get(Y) ||
    u?.(e) ||
    e.get(_e) ||
    s.trim().length === 0 ||
    w?.kind !== `codex` ||
    (!d && w.disableSubmit) ||
    w.pageId !== a ||
    w.sourceId !== o ||
    (E == null
      ? T?.sourceId !== o || T.pageId !== a || T.accountId !== w.accountId
      : D?.accountId !== w.accountId)
  )
    throw new q(`unavailable`);
  e.set(Y, !0);
  let M,
    N,
    ae,
    F = !1;
  try {
    ((E != null || c !== void 0 || d) &&
      (M = setTimeout(() => {
        ((F = !0), e.set(Y, !1));
      }, 3e4)),
      E == null && !S && !re && fe(e, o),
      E ?? P(e));
    let w = E == null ? e.get(j) : D;
    if (
      (E != null &&
        !S &&
        (w = await E.prepareFreshChat(
          e,
          (t) =>
            F ||
            u?.(t) === !0 ||
            !t.get(Y) ||
            t.get(y).pathname !== e.value.pathname ||
            (t.get(y).search ?? ``) !== (e.value.search ?? ``),
        )),
      F || w == null)
    )
      throw new q(`unavailable`);
    let T = w;
    if (E != null) {
      let r = i(e, t, T.clientThreadId),
        o = r == null ? null : i(r, n, _(e.value));
      if (o == null) throw new q(`unavailable`);
      N = o.watch(({ get: e, set: t }) => {
        let n = e(H.activeTab$)?.durableRoute,
          r = n?.kind === `space-page` ? ne.safeParse(n.params) : null;
        (!e(De) ||
          r?.success !== !0 ||
          r.data.accountId !== T.accountId ||
          r.data.pageId !== a) &&
          t(Y, !1);
      });
    }
    let k = (t) => {
        if (!t.get(Y) || F || u?.(t)) return !1;
        let { get: n } = t;
        if (E != null) {
          let r = E.getSession(t);
          return (
            n(y).pathname === e.value.pathname &&
            (n(y).search ?? ``) === (e.value.search ?? ``) &&
            r != null &&
            r.accountKey === D?.accountKey &&
            r.accountId === T.accountId &&
            r.clientThreadId === T.clientThreadId
          );
        }
        let r = n(G);
        return (
          ((d && r == null) ||
            (r?.kind === `codex` &&
              (d || !r.disableSubmit) &&
              r.sourceId === o &&
              r.pageId === a &&
              r.accountId === T.accountId)) &&
          n(j)?.clientThreadId === T.clientThreadId &&
          n(le)
        );
      },
      A = (e) =>
        c === void 0 ||
        (c == null
          ? e == null
          : e?.type === c.type && e.projectId === c.projectId),
      I = () => {
        let t = e.get($);
        return (
          t?.kind === `codex` &&
          t.session.clientThreadId === T.clientThreadId &&
          t.hasUnsentContent()
        );
      },
      R = async (t) => {
        if (t && I()) return !1;
        if (c !== void 0) {
          if (
            (await e.when((e) => {
              let t = e.get($);
              return (
                !k(e) ||
                (t?.kind === `codex` &&
                  t.session.clientThreadId === T.clientThreadId &&
                  t.session.pageId === a &&
                  t.session.accountId === T.accountId &&
                  t.submit != null)
              );
            }),
            t && I())
          )
            return !1;
          let n = e.get($);
          if (
            !k(e) ||
            n?.kind !== `codex` ||
            n.session.clientThreadId !== T.clientThreadId ||
            n.session.accountId !== T.accountId ||
            n.session.pageId !== a ||
            n.submit == null
          )
            throw new q(F ? `unavailable` : `changed`);
          n.scope.set(ee, T.clientThreadId, c);
        }
        return (
          await e.when((e) => {
            let t = e.get($),
              n = e.get(E == null ? j : Z);
            return (
              !k(e) ||
              (e.get(G)?.disableSubmit === !1 &&
                t?.kind === `codex` &&
                t.session.clientThreadId === T.clientThreadId &&
                t.session.pageId === a &&
                t.session.accountId === T.accountId &&
                t.submit != null &&
                n?.clientThreadId === T.clientThreadId &&
                n.pageId === a &&
                n.accountId === T.accountId &&
                n.sourceId === t.session.sourceId &&
                A(t.project))
            );
          }),
          !t || !I()
        );
      },
      se = () => {
        if (!k(e)) throw new q(F ? `unavailable` : `changed`);
        (clearTimeout(M),
          (M = setTimeout(() => {
            ((F = !0), e.set(Y, !1));
          }, 3e4)),
          fe(e, o),
          P(e));
        let t = e.get(j);
        if (t == null) throw new q(`unavailable`);
        T = t;
      },
      z = !S && re;
    if (
      ((await R(z)) || (se(), (z = !1), await R(!1)),
      clearTimeout(M),
      F ||
        (f != null && (await e.when((e) => !k(e) || f(e) != null)),
        z && I() && (se(), await R(!1), clearTimeout(M), F)))
    )
      throw new q(`unavailable`);
    let B = e.get($),
      V = e.get(E == null ? j : Z);
    if (
      !k(e) ||
      e.get(G)?.disableSubmit !== !1 ||
      B?.kind !== `codex` ||
      B.session.clientThreadId !== T.clientThreadId ||
      B.submit == null ||
      !A(B.project) ||
      V?.clientThreadId !== T.clientThreadId ||
      V.pageId !== a ||
      V.accountId !== T.accountId ||
      B.session.pageId !== a ||
      B.session.accountId !== V.accountId ||
      B.session.sourceId !== V.sourceId
    ) {
      if (c !== void 0) throw new q(`changed`);
      return;
    }
    (N?.(), (N = void 0));
    let U = f == null ? s : f(e);
    if (U == null) throw new q(`changed`);
    if (
      (E != null &&
        b &&
        (B.scope.set(he, `expanded`), B.scope.get(Ae) || te(B.scope)),
      S)
    ) {
      if (!B.hasUnsentContent() && !ue(T.clientThreadId, (e, t) => (t ? e : U)))
        throw new q(`unavailable`);
      (E ?? je(B.scope, a, null), ce(T.clientThreadId));
      return;
    }
    let W = !1;
    (Re(e, a, ({ get: e }) => {
      let t = x(T.clientThreadId) ? e(p, T.clientThreadId) : T.conversationId,
        n = e(m, t == null ? null : { hostId: r, threadId: t })?.[0],
        i = e(h, n ?? null);
      return i != null && i !== `inProgress`;
    }),
      g?.());
    let de = B.submit({
        onSubmitted: () => {
          ((W = !0), v?.());
        },
        firstTurnReasoningEffort: `low`,
        focusComposerAfterSubmit: !0,
        literalPrompt: !0,
        persistedPromptRawOverride: U,
        promptRawOverride: U,
        additionalContextOverride:
          C == null
            ? void 0
            : { codex_apps_page_setup: { kind: `application`, value: C } },
        skipGoalSubmit: !0,
        turnTrigger: l ?? `page_prompt`,
      }),
      pe,
      me = B.scope.get(y);
    if (E != null && !b) {
      let e = B.scope.get(O),
        t = B.scope.get(H.activeTab$);
      ae = B.scope.watch((n) => {
        n.get(ie) &&
          n.get(O) === e &&
          n.get(H.activeTab$)?.tabId === t?.tabId &&
          k(n) &&
          (oe(n), (pe = n.get(O)));
      });
    } else E ?? je(B.scope, a, null);
    try {
      await de;
      let t = e.get(X);
      if (
        (!W && t != null && e.get(L, t.request.pageId) === a && e.set(X, null),
        f != null && !W)
      )
        throw new Me();
    } catch (e) {
      let t = B.scope.get(H.activeTab$);
      throw (
        E != null &&
          t != null &&
          pe === B.scope.get(O) &&
          me === B.scope.get(y) &&
          ye(B.scope, { kind: `content`, tab: t }),
        e
      );
    }
  } finally {
    (clearTimeout(M), N?.(), ae?.(), e.set(Y, !1));
  }
}
async function Ge(
  e,
  {
    pageId: t,
    sourceId: n,
    prompt: r,
    isCancelled: i,
    waitForPageReady: a,
    getPrompt: o,
    onSubmitStart: s,
    onSubmitted: c,
    setupInstructions: l,
    prefillOnly: u,
  },
) {
  let d = e.get(G),
    f = e.get(y);
  if (
    e.get(Y) ||
    i?.(e) ||
    e.get(_e) ||
    r.trim().length === 0 ||
    d?.kind !== `chatgpt` ||
    (!a && d.disableSubmit) ||
    d.page?.pageId !== t ||
    d.page.sourceId !== n
  )
    throw new q(`unavailable`);
  if (!u && J(e)) throw new q(`changed`);
  let p = e.get(K),
    m = o != null && p?.hasConversation === !1 && p.projectId == null,
    h = null,
    g;
  e.set(Y, !0);
  let _ = !1,
    v = setTimeout(() => {
      ((_ = !0), e.set(Y, !1));
    }, 3e4);
  try {
    let b = () => {
      (d.onNewChat?.(),
        ge(e, { preservePreviousSession: h != null, projectId: null }));
    };
    if (
      ((u ? p == null : !m) ? b() : P(e),
      (g = e.get(K)?.conversationId),
      g == null)
    )
      throw new q(`unavailable`);
    let x = (e) => {
        let { get: r } = e,
          o = r(G),
          s =
            r(y).pathname === f.pathname ||
            (f.pathname?.startsWith(`/space/local-page-`) === !0 &&
              r(L, f.pathname.slice(7)) === t &&
              r(y).pathname === `/space/${t}`);
        return (
          !_ &&
          !i?.(e) &&
          r(Y) &&
          s &&
          (r(y).search ?? ``) === (f.search ?? ``) &&
          (o == null ||
            (o.kind === `chatgpt` &&
              (a || !o.disableSubmit) &&
              o.page?.accountId === d.page?.accountId &&
              o.page?.pageId === t &&
              o.page.sourceId === n)) &&
          r(K)?.conversationId === g &&
          r(le) &&
          (u || m || !J(e))
        );
      },
      S = e.get($);
    for (;;) {
      if (
        (await e.when((e) => {
          let t = e.get($);
          return (
            !x(e) ||
            (e.get(G)?.disableSubmit === !1 &&
              t?.kind === `chatgpt` &&
              t.conversationId === g)
          );
        }),
        _)
      )
        throw new q(`unavailable`);
      if (!x(e)) {
        if (o != null) throw new q(`changed`);
        return;
      }
      if (
        ((S = e.get($)),
        e.get(G)?.disableSubmit === !1 &&
          S?.kind === `chatgpt` &&
          S.conversationId === g)
      )
        break;
    }
    if (
      (clearTimeout(v),
      o != null && (await e.when((e) => !x(e) || o(e) != null)),
      !u && m && x(e) && J(e))
    ) {
      if (
        ((h = e.get(K)),
        (v = setTimeout(() => {
          ((_ = !0), e.set(Y, !1));
        }, 3e4)),
        b(),
        (g = e.get(K)?.conversationId),
        g == null)
      )
        throw new q(`unavailable`);
      await e.when((e) => {
        let t = e.get($);
        return !x(e) || (t?.kind === `chatgpt` && t.conversationId === g);
      });
    }
    if (
      ((S = e.get($)),
      !x(e) ||
        (!u && J(e)) ||
        e.get(G)?.disableSubmit !== !1 ||
        S?.kind !== `chatgpt` ||
        S.conversationId !== g)
    ) {
      if (o != null) throw new q(`changed`);
      return;
    }
    let C = o == null ? r : o(e);
    if (C == null) throw new q(`changed`);
    if (u) {
      let t = `chatgpt:${g}`;
      if (!J(e) && !ue(t, (e, t) => (t ? e : C))) throw new q(`unavailable`);
      ce(t);
      return;
    }
    let ee = !1;
    if (
      (Re(e, t, ({ get: e }) => {
        let t = Se(e(me, g));
        return ((ee ||= t), ee && !t);
      }),
      s?.(),
      !(await S.submit(
        C,
        () => x(e) && !J(e) && e.get(G)?.disableSubmit === !1,
        void 0,
        l,
      )))
    )
      throw new q(`unavailable`);
    c?.();
  } finally {
    (clearTimeout(v),
      e.set(Y, !1),
      h != null && e.get(K)?.conversationId === g && e.set(K, h));
  }
}
function J(e) {
  let t = e.get(K)?.conversationId;
  return (
    e.get(k) != null ||
    (t != null &&
      (e.get(T, t).length > 0 ||
        e.get(Te, t).length > 0 ||
        e.get(N, t).length > 0 ||
        e.get(Oe, t).length > 0 ||
        e.get(ae, t).length > 0))
  );
}
var Y, Ke, X, Z, Q, $;
function qe() {
  return (qe = e(() => {
    (g(),
      b(),
      v(),
      c(),
      V(),
      W(),
      R(),
      z(),
      M(),
      B(),
      I(),
      be(),
      re(),
      we(),
      Ce(),
      Ne(),
      se(),
      D(),
      w(),
      o(),
      F(),
      l(),
      u(),
      s(),
      de(),
      xe(),
      C(),
      Ee(),
      E(),
      ke(),
      Fe(),
      pe(),
      (Y = f(a, !1)),
      (Ke = f(a, null)),
      (X = f(a, null)),
      (Z = f(a, null)),
      (Q = f(a, null)),
      ($ = f(a, null)));
  }))();
}
export {
  He as a,
  Ve as c,
  Ue as d,
  We as f,
  X as i,
  ze as l,
  Y as n,
  Be as o,
  Ke as r,
  Ie as s,
  qe as t,
  Le as u,
};
//# sourceMappingURL=prompt-chat-dc6ffbe90b0d.js.map
