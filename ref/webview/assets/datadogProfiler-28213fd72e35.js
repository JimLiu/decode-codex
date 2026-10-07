import { n as e, r as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B as n,
  Cn as r,
  Ct as i,
  Dt as a,
  Et as o,
  F as s,
  Ft as c,
  G as l,
  Ht as u,
  J as d,
  Jt as f,
  K as p,
  Kt as m,
  Mt as h,
  Nt as g,
  Ot as _,
  Sn as ee,
  St as v,
  T as y,
  Ut as b,
  Wt as x,
  X as S,
  Y as te,
  Yt as C,
  Z as w,
  _t as T,
  an as ne,
  bn as E,
  bt as D,
  et as O,
  ft as k,
  gt as A,
  hn as j,
  ht as M,
  in as N,
  kt as P,
  ln as re,
  mn as F,
  nn as I,
  on as L,
  ot as R,
  q as ie,
  qt as z,
  rt as B,
  t as V,
  tt as ae,
  un as oe,
  vn as H,
  vt as se,
  xn as ce,
  xt as le,
  yn as ue,
  yt as de,
  z as fe,
} from "./esm-3e2ce6e31ba0.js";
function pe(e, t, n, r) {
  let i = se([f(e, `profile`)], (e) => {
      (t.notify(15, {
        error: { message: e, source: v.AGENT, startClocks: E() },
      }),
        B(`Error reported to customer`, { "error.message": e }));
    }),
    a = n(r);
  return {
    async send({ event: e, ...t }) {
      let n = new FormData(),
        r = P(e);
      if (!r) throw Error(`Failed to serialize event`);
      n.append(
        `event`,
        new Blob([r], { type: `application/json` }),
        `event.json`,
      );
      let o = r.length;
      for (let [e, r] of k(t)) {
        let t = P(r);
        if (!t) throw Error(`Failed to serialize attachment`);
        let i = await me(a, t);
        ((o += i.outputBytesCount), n.append(e, new Blob([i.output]), e));
      }
      i.send({ data: n, bytesCount: o });
    },
  };
}
function me(e, t) {
  return new Promise((n) => {
    (e.write(t),
      e.finish((e) => {
        n(e);
      }));
  });
}
function U() {
  return (U = e(() => {
    (r(), i(), R(), de(), _(), C());
  }))();
}
function he() {
  let e = A();
  return (t) => {
    e.send(`profile`, t);
  };
}
function W() {
  return (W = e(() => {
    T();
  }))();
}
function ge(e, t, n) {
  let r = pe(e, t, n, fe.PROFILING);
  return ({ profile: e, trace: t }) => {
    let n = { event: e, "wall-time.json": t };
    r.send(n);
  };
}
function G() {
  return (G = e(() => {
    (V(), n());
  }))();
}
function _e(e) {
  return e ? e.replace(K, `/?`) : `/`;
}
var K;
function q() {
  return (q = e(() => {
    K = /\/(?![vV]\d{1,2}\/)([^/\d?]*\d+[^/?]*)/g;
  }))();
}
var J;
function Y() {
  return (Y = e(() => {
    (q(), (J = (e, t) => e || _e(t)));
  }))();
}
function ve(e, t, n) {
  let r = o(t),
    i = ye(e, t.applicationId, n),
    a = Se(r);
  return {
    ...i,
    attachments: [`wall-time.json`],
    start: new Date(e.startClocks.timeStamp).toISOString(),
    end: new Date(e.endClocks.timeStamp).toISOString(),
    family: `chrome`,
    runtime: `chrome`,
    format: `json`,
    version: 4,
    tags_profiler: a.join(`,`),
    _dd: { clock_drift: ue() },
  };
}
function ye(e, t, n) {
  let { ids: r, names: i } = be(e.views),
    a = e.longTasks.map((e) => e.id).filter((e) => e !== void 0),
    o = e.actions?.map((e) => e.id).filter((e) => e !== void 0) ?? [],
    { ids: s, labels: c } = xe(e.vitals),
    l = { application: { id: t } };
  return (
    n && (l.session = { id: n }),
    r.length && (l.view = { id: r, name: i }),
    a.length && (l.long_task = { id: a }),
    o.length && (l.action = { id: o, label: [] }),
    s.length && (l.vital = { id: s, label: c }),
    l
  );
}
function be(e) {
  let t = { ids: [], names: [] };
  for (let n of e)
    (t.ids.push(n.viewId), n.viewName && t.names.push(n.viewName));
  return ((t.names = Array.from(new Set(t.names))), t);
}
function xe(e) {
  let t = { ids: [], labels: [] };
  if (!e) return t;
  for (let n of e) (t.ids.push(n.id), t.labels.push(n.label));
  return ((t.labels = Array.from(new Set(t.labels))), t);
}
function Se(e) {
  return e.concat([
    `language:javascript`,
    `runtime:chrome`,
    `family:chrome`,
    `host:browser`,
  ]);
}
function X() {
  return (X = e(() => {
    (a(), r());
  }))();
}
function Ce(e) {
  let t = S({ expireDelay: Z });
  return (
    e.subscribe(
      s.RAW_RUM_EVENT_COLLECTED,
      ({ rawRumEvent: e, startClocks: n, duration: r }) => {
        e.type === `long_task` &&
          t
            .add(
              {
                id: e.long_task.id,
                startClocks: n,
                duration: r,
                entryType:
                  e.long_task.entry_type === F.LONG_TASK
                    ? y.LONG_TASK
                    : y.LONG_ANIMATION_FRAME,
              },
              n.relative,
            )
            .close(H(n.relative, r));
      },
    ),
    t
  );
}
var Z;
function Q() {
  return (Q = e(() => {
    (V(), p(), w(), r(), (Z = l));
  }))();
}
function we(e) {
  let t = S({ expireDelay: $ });
  return (
    e.subscribe(s.ACTION_STARTED, (e) => {
      t.add(
        { id: e.id, label: ``, startClocks: e.startClocks, duration: void 0 },
        e.startClocks.relative,
      );
    }),
    e.subscribe(
      s.RAW_RUM_EVENT_COLLECTED,
      ({ rawRumEvent: e, startClocks: n, duration: r }) => {
        if (e.type === `action`) {
          let i = t
              .getEntries(n.relative)
              .find((t) => t.value.id === e.action.id),
            a = r ?? 0;
          i
            ? ((i.value.duration = a), i.close(H(n.relative, a)))
            : t
                .add(
                  { id: e.action.id, label: ``, startClocks: n, duration: r },
                  n.relative,
                )
                .close(H(n.relative, a));
        }
      },
    ),
    t
  );
}
var $;
function Te() {
  return (Te = e(() => {
    (V(), p(), w(), r(), ($ = l));
  }))();
}
function Ee(e) {
  let t = S({ expireDelay: De });
  return (
    e.subscribe(s.DURATION_VITAL_STARTED, (e) => {
      t.add(
        {
          id: e.id,
          type: j.DURATION,
          startClocks: e.startClocks,
          duration: void 0,
          label: e.name,
        },
        e.startClocks.relative,
      );
    }),
    e.subscribe(
      s.RAW_RUM_EVENT_COLLECTED,
      ({ rawRumEvent: e, startClocks: n, duration: r }) => {
        if (e.type !== `vital`) return;
        if (e.vital.type === j.OPERATION_STEP) {
          if (e.vital.step_type === `start`)
            t.add(
              {
                id: e.vital.id,
                type: e.vital.type,
                operationKey: e.vital.operation_key,
                startClocks: n,
                label: e.vital.name,
              },
              n.relative,
            );
          else if (e.vital.step_type === `end`) {
            let r = t
              .findAllEntries()
              .find(
                (t) =>
                  t.value.type === j.OPERATION_STEP &&
                  t.value.label === e.vital.name &&
                  t.value.operationKey === e.vital.operation_key,
              );
            if (!r) return;
            ((r.value.duration = ee(r.value.startClocks.relative, n.relative)),
              r.close(n.relative));
          }
          return;
        }
        let i = t.getEntries(n.relative).find((t) => t.value.id === e.vital.id);
        if (i) {
          ((i.value.duration = r), i.close(H(n.relative, r)));
          return;
        }
        t.add(
          {
            id: e.vital.id,
            type: e.vital.type,
            operationKey: e.vital.operation_key,
            startClocks: n,
            duration: r,
            label: e.vital.name,
          },
          n.relative,
        ).close(H(n.relative, r));
      },
    ),
    t
  );
}
var De;
function Oe() {
  return (Oe = e(() => {
    (V(), p(), w(), r(), (De = l));
  }))();
}
function ke(e, t) {
  let n = e?.data?.attributes;
  if (!n || typeof n.admitted != `boolean` || typeof n.reason != `string`)
    return t;
  let r =
    n.reason === `backend_client_not_initialized`
      ? `backend_unavailable`
      : n.reason;
  return { decision: n.admitted ? `quota_ok` : `quota_ko`, reason: r };
}
function Ae(e, t) {
  return z({
    proxy: e.proxy,
    site: e.site,
    path: `/api/v2/profiling/quota`,
    parameters: `session_id=${t}`,
    subdomain: `quota`,
  });
}
function je(e, t, n = 5e3) {
  let r = Ae(e, t),
    i = new AbortController(),
    a,
    o = D(r, {
      credentials: `omit`,
      signal: i.signal,
      headers: new Headers({ "DD-CLIENT-TOKEN": e.clientToken }),
    })
      .then((e) => {
        let t =
          e.status === 429
            ? { decision: `quota_ko`, reason: `quota_exceeded` }
            : { decision: `quota_ok`, reason: `api-error` };
        return e.json().then(
          (e) => (u(a), ke(e, t)),
          () => (u(a), t),
        );
      })
      .catch(() => (u(a), { decision: `quota_ok`, reason: `api-error` })),
    s = new Promise((e) => {
      a = x(() => {
        (i.abort(), e({ decision: `quota_ok`, reason: `timeout` }));
      }, n);
    });
  return Promise.race([o, s]);
}
function Me() {
  return (Me = e(() => {
    (b(), le(), C());
  }))();
}
function Ne(e) {
  let t = new Map(O(e)?.map((e) => [e.url, e.id])),
    n = [];
  return (
    e.forEach((e, r) => {
      let i = t.get(e);
      i !== void 0 && n.push({ resourceId: r, debugId: i });
    }),
    n.length ? n : void 0
  );
}
function Pe() {
  return (Pe = e(() => {
    ae();
  }))();
}
var Fe = t({ createRumProfiler: () => Ie });
function Ie(e, t, n, r, i, a, o = Le) {
  let c = M() ? m(he)() : m(ge)(e, t, i),
    l,
    d = [],
    f = m(Ce)(t),
    p = m(we)(t),
    _ = m(Ee)(t),
    v = { state: `stopped`, stateReason: `initializing` },
    y = 0;
  (t.subscribe(s.SESSION_EXPIRED, () => {
    w(`session-expired`);
  }),
    t.subscribe(s.SESSION_RENEWED, () => {
      if (
        v.state === `stopped` &&
        (v.stateReason === `session-expired` || v.stateReason === `quota_ko`)
      ) {
        let t = n.findTrackedSession();
        if (!t || !te(t.id, ie(e.sessionSampleRate, e.profilingSampleRate)))
          return;
        b();
      }
    }));
  function b() {
    if (v.state === `running`) return;
    let e = a.findView();
    ((l = e
      ? {
          startClocks: e.startClocks,
          viewId: e.id,
          viewName: J(e.name, document.location.pathname),
        }
      : void 0),
      d.push(
        g(window, h.VISIBILITY_CHANGE, I).stop,
        g(window, h.BEFORE_UNLOAD, L).stop,
      ),
      D(),
      S());
  }
  function S() {
    if (M()) return;
    let t = ++y,
      r = n.findTrackedSession()?.id;
    r &&
      m(je)(e, r)
        .then((e) => {
          t === y &&
            (v.state === `running` || v.state === `paused`) &&
            e.decision === `quota_ko` &&
            w(`quota_ko`, e.reason);
        })
        .catch(N);
  }
  function C() {
    w(`stopped-by-user`);
  }
  function w(e, t) {
    (k(e),
      d.forEach((e) => e()),
      (d.length = 0),
      r.set({ status: `stopped`, error_reason: void 0, quota_reason: t }));
  }
  function T(e) {
    if (e.state === `running`) return { cleanupTasks: e.cleanupTasks };
    let n = [],
      r = t.subscribe(s.VIEW_CREATED, (e) => {
        let t = {
          viewId: e.id,
          viewName: J(e.name, document.location.pathname),
          startClocks: e.startClocks,
        };
        (j(t), (l = t));
      });
    return (n.push(r.unsubscribe), { cleanupTasks: n });
  }
  function D() {
    let e = re.Profiler;
    if (!e)
      throw (
        r.set({ status: `error`, error_reason: `not-supported-by-browser` }),
        Error(`RUM Profiler is not supported in this browser.`)
      );
    v.state === `running` && O(v);
    let { cleanupTasks: t } = T(v),
      i;
    try {
      i = new e({
        sampleInterval: o.sampleIntervalMs,
        maxBufferSize: Math.round(
          (o.collectIntervalMs * 1.5) / o.sampleIntervalMs,
        ),
      });
    } catch (e) {
      e instanceof Error && e.message.includes(`disabled by Document Policy`)
        ? (ne.warn(
            "[DD_RUM] Profiler startup failed. Ensure your server includes the `Document-Policy: js-profiling` response header when serving HTML pages.",
            e,
          ),
          r.set({
            status: `error`,
            error_reason: `missing-document-policy-header`,
          }))
        : r.set({ status: `error`, error_reason: `unexpected-exception` });
      return;
    }
    (r.set({ status: `running`, error_reason: void 0 }),
      (v = {
        state: `running`,
        startClocks: E(),
        profiler: i,
        timeoutId: x(D, o.collectIntervalMs),
        views: [],
        cleanupTasks: t,
        longTasks: [],
        sessionId: n.findTrackedSession()?.id,
      }),
      j(l),
      i.addEventListener(`samplebufferfull`, F));
  }
  function O(e) {
    (u(e.timeoutId), e.profiler.removeEventListener(`samplebufferfull`, F));
    let { startClocks: t, views: n, sessionId: r } = e;
    e.profiler
      .stop()
      .then((e) => {
        let i = E(),
          a = ee(t.relative, i.relative),
          s = f.findAll(t.relative, a),
          c = p.findAll(t.relative, a),
          l = _.findAll(t.relative, a).map((e) => ({
            id: e.id,
            label: e.label,
            startClocks: e.startClocks,
            duration: e.duration,
          })),
          u = a < o.minProfileDurationMs;
        (s.length === 0 && u) ||
          P(
            Object.assign({}, e, {
              startClocks: t,
              endClocks: i,
              clocksOrigin: ce(),
              longTasks: s,
              actions: c,
              vitals: l,
              views: n,
              sampleInterval: o.sampleIntervalMs,
              debugIds: Ne(e.resources),
            }),
            r,
          );
      })
      .catch(N);
  }
  function k(e) {
    if (v.state !== `running`) {
      (v.state === `paused` ||
        (v.state === `stopped` && e === `stopped-by-user`)) &&
        (v = { state: `stopped`, stateReason: e });
      return;
    }
    let t = v;
    ((v = { state: `stopped`, stateReason: e }),
      t.cleanupTasks.forEach((e) => e()),
      e === `quota_ko`
        ? (u(t.timeoutId),
          t.profiler.removeEventListener(`samplebufferfull`, F),
          t.profiler.stop().catch(N))
        : O(t));
  }
  function A() {
    if (v.state !== `running`) return;
    let e = v;
    ((v = { state: `paused` }), e.cleanupTasks.forEach((e) => e()), O(e));
  }
  function j(e) {
    v.state === `running` && e && v.views.push(e);
  }
  function P(t, n) {
    let r = { profile: ve(t, e, n), trace: t };
    c(r);
  }
  function F() {
    D();
  }
  function I() {
    document.visibilityState === `hidden` && v.state === `running`
      ? A()
      : document.visibilityState === `visible` && v.state === `paused` && D();
  }
  function L() {
    D();
  }
  function R() {
    return v.state === `stopped`;
  }
  function z() {
    return v.state === `running`;
  }
  function B() {
    return v.state === `paused`;
  }
  return { start: b, stop: C, isStopped: R, isRunning: z, isPaused: B };
}
var Le;
function Re() {
  return (Re = e(() => {
    (W(),
      G(),
      Y(),
      X(),
      Q(),
      Te(),
      Oe(),
      Me(),
      Pe(),
      V(),
      c(),
      T(),
      b(),
      d(),
      L(),
      oe(),
      I(),
      r(),
      (Le = {
        sampleIntervalMs: 10,
        collectIntervalMs: 6e4,
        minProfileDurationMs: 5e3,
      }));
  }))();
}
export { Re as n, U as r, Fe as t };
//# sourceMappingURL=datadogProfiler-28213fd72e35.js.map
