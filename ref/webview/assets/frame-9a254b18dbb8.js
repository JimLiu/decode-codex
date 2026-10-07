import { n as e, t } from "./rolldown-runtime-2d059c5e81f4.js";
import { _ as n } from "./runtime-d6103eb57f8b.js";
var r = t((e, t) => {
  ((t.path = `dil_renderer/src/DILDictation`),
    Object.defineProperty(e, "__esModule", { value: !0 }),
    (e.normalizeDILDictationOptions =
      e.DILDictationEventKind =
      e.DILDictationStatus =
        void 0));
  var n;
  (function (e) {
    ((e.Idle = `idle`),
      (e.Starting = `starting`),
      (e.Recording = `recording`),
      (e.Stopping = `stopping`),
      (e.Done = `done`),
      (e.Error = `error`));
  })(n || (e.DILDictationStatus = n = {}));
  var r;
  (function (e) {
    ((e.Recording = `recording`),
      (e.Transcript = `transcript`),
      (e.Stopping = `stopping`),
      (e.Done = `done`),
      (e.Error = `error`),
      (e.Cancelled = `cancelled`));
  })(r || (e.DILDictationEventKind = r = {}));
  function i(e) {
    if (typeof e != `object` || !e || Array.isArray(e)) return null;
    let t = e.language;
    return t === void 0
      ? {}
      : typeof t != `string` || !t.trim() || t.length > 128
        ? null
        : { language: t };
  }
  e.normalizeDILDictationOptions = i;
});
function i(e) {
  if (e?.kind === `ready`) return e.service;
  if (e?.kind === `requires-auth`)
    return {
      createSession(t, n) {
        let r = !1,
          i = () => {
            r || ((r = !0), n({ kind: a.DILDictationEventKind.Cancelled }));
          };
        return {
          start() {
            r || (i(), e.requestAuthentication());
          },
          stop: i,
          cancel: i,
          dispose() {
            r = !0;
          },
        };
      },
    };
}
var a, o;
function s() {
  return (s = e(() => {
    ((a = r()), (o = r()));
  }))();
}
function c() {
  let e = Object.freeze({ [f]: !0 });
  return (p.set(e, { consumed: !1 }), e);
}
function l(e) {
  if (
    !(
      !e.isTrusted ||
      typeof navigator > `u` ||
      navigator.userActivation?.isActive !== !0
    )
  )
    return c();
}
function u() {
  if (h == null) return !1;
  let e = p.get(h);
  return !e || e.consumed ? !1 : ((e.consumed = !0), !0);
}
function d(e) {
  return p.get(e)?.consumed === !0;
}
function ee(e) {
  p.delete(e);
}
function te() {
  return h && p.has(h) ? m : void 0;
}
function ne(e, t, n) {
  if (!p.has(e)) return t();
  let r = h,
    i = m;
  ((h = e), (m = n));
  try {
    return t();
  } finally {
    ((h = r), (m = i));
  }
}
var f, p, m, h;
function g() {
  return (g = e(() => {
    ((f = Symbol(`DilInteractionCapability`)), (p = new WeakMap()), (h = null));
  }))();
}
function re(e) {
  if (!e || typeof e != `object`) return;
  let t = e;
  switch (t.kind) {
    case o.DILDictationEventKind.Recording:
    case o.DILDictationEventKind.Stopping:
    case o.DILDictationEventKind.Cancelled:
      return { kind: t.kind };
    case o.DILDictationEventKind.Transcript:
    case o.DILDictationEventKind.Done:
      return typeof t.transcript == `string`
        ? { kind: t.kind, transcript: t.transcript }
        : void 0;
    case o.DILDictationEventKind.Error:
      if (
        typeof t.error?.code == `string` &&
        typeof t.error.message == `string`
      )
        return {
          kind: t.kind,
          error: { code: t.error.code, message: t.error.message },
        };
  }
}
var _, v, y;
function b() {
  return (b = e(() => {
    (g(),
      s(),
      globalThis.crypto?.getRandomValues.bind(globalThis.crypto),
      (_ = (e, t) => ({
        kind: o.DILDictationEventKind.Error,
        error: { code: e, message: t },
      })),
      (v = () =>
        _(`host_error`, `Dictation could not complete. Please try again.`)),
      (y = class {
        service;
        sessions = new Map();
        constructor(e) {
          this.service = e;
        }
        command(e, t, n = !1) {
          if (
            !e ||
            typeof e.id != `string` ||
            e.id.length > 64 ||
            !/^[a-f0-9]{32}:\d+$/.test(e.id)
          )
            return;
          let { id: r } = e,
            i = this.sessions.get(r);
          if (e.action === `create`) {
            if (i) return;
            let n = e.options,
              a = n?.language;
            if (
              !n ||
              typeof n != `object` ||
              Array.isArray(n) ||
              (a !== void 0 &&
                (typeof a != `string` || !a.trim() || a.length > 128))
            ) {
              t({
                id: r,
                sequence: 1,
                event: _(`invalid_options`, `Invalid dictation language.`),
              });
              return;
            }
            if (!this.service || this.sessions.size >= 64) {
              t({
                id: r,
                sequence: 1,
                event: _(
                  `integration_error`,
                  `The dictation host service is not configured or has reached its session limit.`,
                ),
              });
              return;
            }
            i = { live: !0, started: !1, stopped: !1, sequence: 0 };
            let o = i;
            this.sessions.set(r, o);
            try {
              let e = this.service.createSession(
                a === void 0 ? {} : { language: a },
                (e) => this.publish(r, o, e, t),
              );
              ((o.session = e), o.live || this.disposeSession(e));
            } catch {
              this.publish(r, o, v(), t);
            }
            return;
          }
          if (i?.live)
            try {
              switch (e.action) {
                case `start`:
                  if (i.started) return;
                  if (!n || navigator.userActivation?.isActive !== !0 || !u()) {
                    this.publish(
                      r,
                      i,
                      _(
                        `interaction_required`,
                        `Start dictation from a direct user interaction.`,
                      ),
                      t,
                    );
                    return;
                  }
                  ((i.started = !0), i.session?.start());
                  break;
                case `stop`:
                  if (!i.started || i.stopped) return;
                  ((i.stopped = !0), i.session?.stop());
                  break;
                case `cancel`:
                  this.remove(r, i);
                  try {
                    i.session?.cancel();
                  } finally {
                    this.disposeSession(i.session);
                  }
                  break;
                case `dispose`:
                  (this.remove(r, i), this.disposeSession(i.session));
              }
            } catch {
              this.publish(r, i, v(), t);
            }
        }
        publish(e, t, n, r) {
          if (!t.live) return;
          let i = re(n) ?? v(),
            a =
              i.kind === o.DILDictationEventKind.Done ||
              i.kind === o.DILDictationEventKind.Error ||
              i.kind === o.DILDictationEventKind.Cancelled;
          a && this.remove(e, t);
          try {
            r({ id: e, sequence: ++t.sequence, event: i });
          } finally {
            a && this.disposeSession(t.session);
          }
        }
        remove(e, t) {
          ((t.live = !1),
            this.sessions.get(e) === t && this.sessions.delete(e));
        }
        disposeSession(e) {
          try {
            e?.dispose();
          } catch {}
        }
        reset() {
          let e = [...this.sessions.values()];
          this.sessions.clear();
          for (let t of e) t.live = !1;
          for (let t of e) this.disposeSession(t.session);
        }
      }));
  }))();
}
function x(e) {
  try {
    if (!e || typeof e != `object` || Array.isArray(e)) return;
    let t = e,
      n = {};
    for (let e of [
      `event_name`,
      `statsig_event_name`,
      `structured_event_name`,
    ]) {
      let r = t[e];
      if (r !== void 0) {
        if (typeof r != `string` || !r.trim() || r.length > 256) return;
        n[e] = r;
      }
    }
    if (Object.keys(n).length === 0) return;
    let r = t.event_data;
    if (r !== void 0) {
      if (!r || typeof r != `object` || Array.isArray(r)) return;
      let e = Object.keys(r);
      if (e.length > 32) return;
      n.event_data = Object.create(null);
      for (let t of e) {
        let e = r[t];
        if (
          t.length > 128 ||
          !(
            e === null ||
            typeof e == `boolean` ||
            (typeof e == `string` && e.length <= 2048) ||
            (typeof e == `number` && Number.isFinite(e))
          )
        )
          return;
        n.event_data[t] = e;
      }
    }
    if (JSON.stringify(n).length <= 16384) return n;
  } catch {}
}
function ie(e) {
  if (!e || typeof e != `object`) return null;
  let t = e;
  if (typeof t.text != `string` || !t.text.trim() || t.text.length > 32768)
    return null;
  let n = { text: t.text };
  for (let [e, r] of [
    [`language`, 128],
    [`pronunciationHint`, 4096],
    [`version`, 256],
    [`source`, 128],
  ]) {
    let i = t[e];
    if (i !== void 0) {
      if (typeof i != `string` || i.length > r) return null;
      (e !== `version` || i !== ``) && (n[e] = i);
    }
  }
  return (
    typeof t.playbackSpeed == `number` &&
      Number.isFinite(t.playbackSpeed) &&
      t.playbackSpeed >= 0.25 &&
      t.playbackSpeed <= 4 &&
      (n.playbackSpeed = t.playbackSpeed),
    n
  );
}
function ae(e) {
  if (!e || typeof e != `object`) return S;
  let t = e,
    n = null;
  if (t.error && typeof t.error == `object`) {
    let e = t.error,
      r = e.failureStage;
    (r === `play` ||
      r === `request` ||
      r === `response` ||
      r === `streaming`) &&
      ((n = { failureStage: r }),
      typeof e.httpStatus == `number` &&
        Number.isInteger(e.httpStatus) &&
        e.httpStatus >= 100 &&
        e.httpStatus <= 599 &&
        (n.httpStatus = e.httpStatus));
  }
  return {
    available: t.available === !0,
    status: n
      ? `idle`
      : t.status === `loading` || t.status === `playing`
        ? t.status
        : `idle`,
    error: n,
  };
}
var S;
function C() {
  return (C = e(() => {
    S = Object.freeze({ status: `idle`, available: !1, error: null });
  }))();
}
var w;
function T() {
  return (T = e(() => {
    (g(),
      C(),
      globalThis.crypto?.getRandomValues.bind(globalThis.crypto),
      (w = class {
        service;
        sessions = new Map();
        constructor(e) {
          this.service = e;
        }
        command(e, t) {
          if (
            !e ||
            typeof e.id != `string` ||
            e.id.length > 64 ||
            !/^[a-f0-9]{32}:\d+$/.test(e.id)
          )
            return;
          let { id: n } = e,
            r = this.sessions.get(n);
          if (e.action === `create`) {
            if (r) return;
            let i = ie(e.source);
            if (!i || !this.service || this.sessions.size >= 64) {
              t({ id: n, state: S });
              return;
            }
            let a = !0;
            try {
              let e = this.service.createSession(i, (e) => {
                a && t({ id: n, state: ae(e) });
              });
              this.sessions.set(n, {
                play: (t) => e.play(t),
                stop: (t) => e.stop(t),
                dispose: () => {
                  ((a = !1), e.dispose());
                },
              });
            } catch {
              ((a = !1), t({ id: n, state: S }));
            }
          } else
            e.action === `play`
              ? r &&
                navigator.userActivation?.isActive === !0 &&
                u() &&
                r.play(x(e.logging))
              : e.action === `stop`
                ? r?.stop(
                    e.logging !== void 0 &&
                      navigator.userActivation?.isActive === !0 &&
                      u()
                      ? x(e.logging)
                      : void 0,
                  )
                : e.action === `dispose` &&
                  (this.sessions.delete(n), r?.dispose());
        }
        reset() {
          for (let e of this.sessions.values()) e.dispose();
          this.sessions.clear();
        }
      }));
  }))();
}
function oe(e, t) {
  let n = new w(e.speechSynthesis),
    r = i(e.dictation),
    a = new y(r);
  return {
    initialization: {
      ...(e.speechSynthesis === void 0 ? {} : { speechSynthesis: !0 }),
      ...(r === void 0 ? {} : { dictation: !0 }),
    },
    handlers: (e) => ({
      dictation: (n) => {
        let r = (t) => e(`dictationEvent`, t);
        if (n?.action === `start`) {
          let e = !1;
          (t(n.interactionCapability, () => {
            ((e = !0), a.command(n, r, !0));
          }),
            e || a.command(n, r));
        } else a.command(n, r);
      },
      speech: (r) => {
        let i = !1,
          a = (t = r) => {
            i = !0;
            try {
              n.command(t, (t) => e(`speechState`, t));
            } catch {}
          };
        r.action === `play` || (r.action === `stop` && r.logging !== void 0)
          ? (t(r.interactionCapability, () => a()),
            r.action === `stop` && !i && a({ ...r, logging: void 0 }))
          : a();
      },
    }),
    reset: () => {
      (a.reset(), n.reset());
    },
  };
}
function E() {
  return (E = e(() => {
    (s(), b(), T());
  }))();
}
function D(e) {
  if (e.operation === `module_load` && e.reason === `runner_module_exception`)
    return `runner_module_exception`;
  if (e.fault || e.phase === `threw`) return `first_fault`;
  if (e.operation === `module_load` && e.phase === `reported_error`) {
    if (e.reason === `runner_module_script_error`)
      return `runner_module_script_error`;
    if (
      e.reason === `csp_violation` &&
      e.cspResource === `runner_module` &&
      e.cspDisposition === `enforce`
    )
      return `runner_module_csp_enforced`;
  }
  if (e.operation === `quarantine` || e.operation === `error`)
    return e.operation;
  if (
    e.operation === `worker_control` &&
    (e.reason === `execution_started` || e.reason === `execution_finished`)
  )
    return `worker_execution`;
  if (
    e.realm === `host` &&
    e.operation === `message` &&
    e.phase === `received` &&
    (e.command === `snapshot` || e.command === `lifecycle`)
  )
    return `host_ingress_${e.command}`;
  let t = `${e.operation}:${e.phase}`;
  if (Y.has(t)) return t;
  if (e.operation === `health_probe` && e.reason?.startsWith(`target_`))
    return `worker_target`;
  if (e.operation === `health_probe`)
    return e.phase === `fired` ? `health_probe_expired` : `health_probe`;
  if (e.operation === `recovery`) return `recovery`;
  if (e.operation === `event_loop`) return `event_loop`;
  if (
    [`visibility`, `pagehide`, `pageshow`, `freeze`, `resume`].includes(
      e.operation,
    )
  )
    return `lifecycle`;
  if (e.operation === `frame_probe`) return `frame_probe`;
  if (e.operation === `module_load` && e.reason === `document_state`)
    return `document_state`;
  if (e.operation === `module_resource`) return `module_resource`;
  if (e.operation !== `message` && e.operation !== `coverage`)
    return `last_progress`;
}
function se(e) {
  return [
    e.realm,
    e.documentBootId,
    e.realm === `worker` ? e.workerGeneration : void 0,
    e.sourceId,
  ].join(`:`);
}
function O(e) {
  let t = {};
  for (let n of he) {
    let r = e[n];
    typeof r == `number` &&
      Number.isFinite(r) &&
      r >= (n === `httpStatus` ? 100 : 0) &&
      (n !== `httpStatus` || r <= 599) &&
      (t[n] = r);
  }
  for (let n of ge) typeof e[n] == `boolean` && (t[n] = e[n]);
  for (let n of _e) {
    let r = e[n];
    typeof r == `string` && X.test(r) && (t[n] = r);
  }
  for (let n of [`command`, `triggerCommand`]) {
    let r = e[n];
    r && me.has(r) && (t[n] = r);
  }
  return (
    (e.documentReadyState === `loading` ||
      e.documentReadyState === `interactive` ||
      e.documentReadyState === `complete`) &&
      (t.documentReadyState = e.documentReadyState),
    e.cspDirective &&
      [
        `script-src`,
        `script-src-elem`,
        `script-src-attr`,
        `worker-src`,
        `other`,
      ].includes(e.cspDirective) &&
      (t.cspDirective = e.cspDirective),
    (e.cspDisposition === `enforce` || e.cspDisposition === `report`) &&
      (t.cspDisposition = e.cspDisposition),
    e.cspResource &&
      [`runner_module`, `inline`, `eval`, `unknown`].includes(e.cspResource) &&
      (t.cspResource = e.cspResource),
    typeof e.reason == `string` &&
      /^[a-z_]{1,48}$/.test(e.reason) &&
      (t.reason = e.reason),
    t
  );
}
function ce(e) {
  let t = [],
    n = `unknown`;
  try {
    if (R?.(e)) {
      n = z.get(L(e)) ?? n;
      let r = I(e, `name`)?.value;
      typeof r == `string` &&
        /^(Error|TypeError|RangeError|SyntaxError|ReferenceError|URIError|EvalError|AggregateError)$/.test(
          r,
        ) &&
        (n = r);
      let i = I(e, `stack`)?.value;
      if (typeof i == `string`) {
        n =
          /^(Error|TypeError|RangeError|SyntaxError|ReferenceError|URIError|EvalError|AggregateError)(?=:|$)/.exec(
            i,
          )?.[1] ?? n;
        for (let e of i
          .slice(0, 4096)
          .split(
            `
`,
          )
          .slice(1, 17)) {
          let n = /:(\d{1,7}):(\d{1,7})\)?$/.exec(e.trim());
          n && t.push({ line: Number(n[1]), column: Number(n[2]) });
        }
      }
    }
  } catch {}
  return Object.freeze({
    name: n,
    locations: Object.freeze(t.map((e) => Object.freeze(e))),
    stackUnavailable: t.length === 0,
  });
}
function k(e) {
  if (typeof e != `object` || !e) return;
  let t = e;
  if (
    ![`host`, `bootstrap`, `iframe`, `worker`].includes(t.realm) ||
    typeof t.operation != `string` ||
    !fe.has(t.operation) ||
    typeof t.phase != `string` ||
    !pe.has(t.phase) ||
    !Number.isSafeInteger(t.sequence) ||
    t.sequence < 0 ||
    typeof t.localTimeMs != `number` ||
    !Number.isFinite(t.localTimeMs) ||
    typeof t.timeOriginMs != `number` ||
    !Number.isFinite(t.timeOriginMs)
  )
    return;
  let n = {
    ...O(t),
    realm: t.realm,
    sequence: t.sequence,
    localTimeMs: t.localTimeMs,
    timeOriginMs: t.timeOriginMs,
    operation: t.operation,
    phase: t.phase,
  };
  Number.isSafeInteger(t.sourceId) &&
    t.sourceId >= 0 &&
    (n.sourceId = t.sourceId);
  let r = t.fault;
  if (
    r &&
    typeof r.name == `string` &&
    /^(unknown|Error|TypeError|RangeError|SyntaxError|ReferenceError|URIError|EvalError|AggregateError)$/.test(
      r.name,
    ) &&
    Array.isArray(r.locations) &&
    r.locations.length <= 16
  ) {
    let e = r.locations
      .filter(
        (e) =>
          e &&
          Number.isSafeInteger(e.line) &&
          e.line >= 0 &&
          e.line < 1e7 &&
          Number.isSafeInteger(e.column) &&
          e.column >= 0 &&
          e.column < 1e7,
      )
      .map(({ line: e, column: t }) => Object.freeze({ line: e, column: t }));
    n.fault = Object.freeze({
      name: r.name,
      locations: Object.freeze(e),
      stackUnavailable: e.length === 0,
    });
  }
  return n;
}
function A(e) {
  return [
    e.realm,
    e.documentBootId,
    e.workerGeneration,
    e.sourceId,
    e.runnerId,
    e.sessionGeneration,
    e.startupAttempt,
  ].join(`:`);
}
function j(e, t, n) {
  let r = n ? t.hostReceivedAtMs : P();
  return {
    ...e,
    ...(typeof r == `number` && Number.isFinite(r) && r >= 0
      ? { hostReceivedAtMs: r }
      : {}),
  };
}
function le(e, t, n, r) {
  let i = new Z({
    realm: `host`,
    context: { documentBootId: e.documentBootId, runnerId: e.runnerId },
  });
  (i.mergeSnapshot(e, !0, void 0, `replace`), i.record(t, n, r));
  let a = i.snapshot({ runnerId: e.runnerId });
  return Object.freeze({ ...e, ...a });
}
function M(e, t, n) {
  let r = e.filter(
      ({ context: e }) =>
        (!t || !e.runnerId || e.runnerId === t) &&
        (!n || !e.documentBootId || e.documentBootId === n),
    ),
    i = r.map((e) => e.context).filter((e) => e.runnerId === t),
    a = Math.max(-1, ...i.map((e) => e.workerGeneration ?? -1)),
    o = Math.max(
      -1,
      ...i
        .filter((e) => e.workerGeneration === a)
        .map((e) => e.sessionGeneration ?? -1),
    ),
    s = Math.max(
      -1,
      ...i
        .filter((e) => e.workerGeneration === a && e.sessionGeneration === o)
        .map((e) => e.startupAttempt ?? -1),
    );
  return r.filter(
    ({ context: e }) =>
      (e.workerGeneration === void 0 || e.workerGeneration === a) &&
      (e.sessionGeneration === void 0 || e.sessionGeneration === o) &&
      (e.startupAttempt === void 0 || e.startupAttempt === s),
  );
}
function ue(e) {
  if (!e.progress) return { records: [], coverage: `unavailable` };
  let t = M(e.progress, e.runnerId, e.documentBootId);
  return {
    records: t.flatMap((e) => e.records.map((t) => ({ ...e.context, ...t }))),
    coverage: t.length
      ? e.progressDropped || t.some((e) => e.coverage !== `complete`)
        ? `interrupted`
        : `complete`
      : `unavailable`,
  };
}
var N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  de,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  fe,
  pe,
  me,
  he,
  ge,
  _e,
  X,
  Z;
function Q() {
  return (Q = e(() => {
    ((N =
      `host_setup.encode_globals.read_persistence.acquire_frame.iframe_create.iframe_load.iframe_resource.observer_bootstrap.module_load.module_resource.module_entry.frame_ready.manager_create.worker_create.worker_control.worker_module.harden_worker.runner_create.worker_ready.decode_globals.decode_persistence.unsafe_runner.runtime_construct.seed_runtime.hydrate_state.prepare_source.update_source.compile.evaluate.render.render_operations.snapshot_post.commit_state.persist_state.flush.flush_render.flush_effects.restore_source.command.host_call.snapshot_receive.snapshot_forward.apply_tree.notify.react_snapshot.react_materialize.react_commit.react_snapshot_effect.react_node_error.host_error.fallback.render_result.frame_timer.worker_timer.request_timer.health_probe.idle_probe.visibility.pagehide.pageshow.freeze.resume.frame_probe.event_loop.recovery.quarantine.runner_dispose.worker_stop.frame_dispose.message.error.coverage`.split(
        `.`,
      )),
      (P =
        typeof performance > `u`
          ? Date.now.bind(Date)
          : performance.now.bind(performance)),
      (F = typeof performance > `u` ? 0 : performance.timeOrigin),
      (I = Object.getOwnPropertyDescriptor),
      (L = Object.getPrototypeOf),
      (R = Error.isError),
      (z = new Map([
        [Error.prototype, `Error`],
        [TypeError.prototype, `TypeError`],
        [RangeError.prototype, `RangeError`],
        [SyntaxError.prototype, `SyntaxError`],
        [ReferenceError.prototype, `ReferenceError`],
        [URIError.prototype, `URIError`],
        [EvalError.prototype, `EvalError`],
        [AggregateError.prototype, `AggregateError`],
      ])),
      (B = 0),
      (V = 256),
      (de = 32768),
      (H = 512),
      (U = 32),
      (W = 64),
      (G = 65536),
      (K = 8192),
      (q = 12288),
      (J = 40),
      (Y = new Set(
        `iframe_create:returned.iframe_load:received.iframe_resource:received.observer_bootstrap:returned.module_entry:returned.module_load:begin.module_resource:returned.module_load:reported_error.runner_module_script_error.runner_module_csp_enforced.runner_module_exception.frame_ready:sent.frame_ready:received.worker_create:begin.worker_create:returned.worker_control:sent.worker_control:received.worker_module:returned.harden_worker:begin.harden_worker:returned.runner_create:sent.runner_create:received.runner_create:begin.runner_create:returned.worker_ready:sent.worker_ready:received.snapshot_post:sent.snapshot_receive:received.host_ingress_lifecycle.host_ingress_snapshot.snapshot_forward:sent.apply_tree:returned.request_timer:fired.worker_timer:fired.frame_timer:fired`.split(
          `.`,
        ),
      )),
      (fe = new Set(N)),
      (pe = new Set([
        `begin`,
        `returned`,
        `threw`,
        `reported_error`,
        `sent`,
        `received`,
        `acknowledged`,
        `resolved`,
        `rejected`,
        `armed`,
        `paused`,
        `rearmed`,
        `cancelled`,
        `fired`,
        `ignored`,
        `decision`,
      ])),
      (me = new Set([
        `initialize`,
        `__dil_initialize`,
        `createRunner`,
        `disposeRunner`,
        `initializeControl`,
        `registerMessengerTransport`,
        `unregisterMessengerTransport`,
        `setCompiledDil`,
        `setData`,
        `setStateSnapshot`,
        `trigger`,
        `invokeGlobal`,
        `invokeMessengerCommand`,
        `snapshot`,
        `lifecycle`,
        `messengerEvent`,
      ])),
      (he = [
        `workerGeneration`,
        `sessionGeneration`,
        `startupAttempt`,
        `snapshotVersion`,
        `renderPass`,
        `spanId`,
        `parentSpanId`,
        `count`,
        `pendingRequests`,
        `pendingHostCalls`,
        `peers`,
        `budgetMs`,
        `deadlineMs`,
        `elapsedMs`,
        `httpStatus`,
        `resourceStartMs`,
        `resourceEndMs`,
        `navigationResponseEndMs`,
        `navigationDomInteractiveMs`,
      ]),
      (ge = [
        `triggerAcknowledged`,
        `workerReadySent`,
        `hidden`,
        `persisted`,
        `acknowledged`,
        `replaySafe`,
        `hasSuccessfulSnapshot`,
        `treePresent`,
        `hasError`,
        `moduleEvaluationSupported`,
      ]),
      (_e = [
        `documentBootId`,
        `artifactId`,
        `runnerId`,
        `activeRunnerId`,
        `resourceArtifactId`,
        `triggerRunnerId`,
        `triggerRequestId`,
        `requestId`,
        `relatedRequestId`,
      ]),
      (X = /^[a-zA-Z0-9_-]{1,96}$/),
      (Z = class {
        context;
        now = P;
        realm;
        emit;
        sequence = 0;
        sourceId = ++B;
        span = 0;
        parentSpanId;
        dropped = 0;
        bytes = 0;
        faultCount = 0;
        emitted = 0;
        open = new Map();
        completedSpans = new Map();
        observedRealms = new Set();
        upstreamDropped = new Map();
        upstreamTruncated = !1;
        entries = [];
        sequences = new Map();
        progress = new Map();
        progressSources = new Map();
        retainedRunners = new Map();
        progressBytes = 0;
        progressDropped = 0;
        progressLoss = new Map();
        constructor(e) {
          ((this.realm = e.realm),
            (this.context = Object.freeze(O(e.context ?? {}))),
            (this.emit = e.emit));
        }
        record(e, t, n = {}) {
          try {
            let r = {
              ...this.context,
              ...O(n),
              realm: this.realm,
              sequence: ++this.sequence,
              sourceId: this.sourceId,
              localTimeMs: P(),
              timeOriginMs: F,
              operation: e,
              phase: t,
            };
            (n.error !== void 0 &&
              this.faultCount < 4 &&
              ((r.fault = ce(n.error)), this.faultCount++),
              this.retain(r, `complete`),
              this.forward(r),
              this.sequence === H &&
                this.record(`coverage`, `ignored`, { reason: `overflow` }));
          } catch {
            this.dropped++;
          }
        }
        trace(e, t, n = {}) {
          let r = ++this.span,
            i = this.parentSpanId,
            a = { ...n, spanId: r, parentSpanId: i };
          (this.record(e, `begin`, a), (this.parentSpanId = r));
          try {
            let n = t();
            return (this.record(e, `returned`, a), n);
          } catch (t) {
            throw (this.fault(e, t, a), t);
          } finally {
            this.parentSpanId = i;
          }
        }
        fault(e, t, n = {}) {
          this.record(e, `threw`, { ...n, error: t });
        }
        ingest(e, t = !1, n = !1) {
          try {
            let r = k(e);
            if (!r) {
              this.dropped++;
              return;
            }
            let i = A(r);
            if (r.sequence <= (this.sequences.get(i) ?? -1)) return;
            (this.sequences.set(i, r.sequence),
              this.sequences.size > 32 &&
                this.sequences.delete(this.sequences.keys().next().value));
            let a = j(r, e, n),
              o = se(r),
              s = this.progressSources.get(o),
              c = s
                ? s.complete &&
                  r.sequence === s.sequence + 1 &&
                  r.operation !== `coverage`
                : r.sequence === 1 && r.operation !== `coverage`;
            if (
              r.sequence > (s?.sequence ?? -1) &&
              (this.progressSources.set(o, {
                sequence: r.sequence,
                complete: c,
              }),
              this.progressSources.size > W &&
                this.progressSources.delete(
                  this.progressSources.keys().next().value,
                ),
              !c)
            )
              for (let e of this.progress.values())
                se(e.slots.values().next().value) === o &&
                  (e.coverage = `interrupted`);
            (this.retain(a, c ? `complete` : `interrupted`),
              t && this.forward(r));
          } catch {
            this.dropped++;
          }
        }
        mergeSnapshot(e, t = !1, n, r = `merge`) {
          try {
            if (typeof e != `object` || !e) return (this.dropped++, !1);
            let i = e;
            if (
              i.schemaVersion !== 1 ||
              !Array.isArray(i.records) ||
              !Array.isArray(i.openOperations)
            )
              return (this.dropped++, !1);
            if (n) {
              let e = (e) =>
                  typeof e == `object` &&
                  !!e &&
                  Object.entries(n).every(
                    ([t, n]) => n === void 0 || e[t] === n,
                  ),
                t = [...i.records.slice(0, V), ...i.openOperations.slice(0, U)];
              if (Array.isArray(i.progress))
                for (let e of i.progress.slice(0, W)) {
                  if (!e || !Array.isArray(e.records))
                    return (this.markProgressDropped(n.runnerId), !1);
                  for (let n of e.records.slice(0, J))
                    t.push({ ...e.context, ...n });
                }
              if (!t.every(e))
                return (this.markProgressDropped(n.runnerId), !1);
            }
            if (Array.isArray(i.observedRealms))
              for (let e of i.observedRealms.slice(0, 4))
                (e === `host` ||
                  e === `bootstrap` ||
                  e === `iframe` ||
                  e === `worker`) &&
                  this.observedRealms.add(e);
            for (let e of i.records.slice(0, V)) this.ingest(e, !1, t);
            r === `replace` &&
              Array.isArray(i.progress) &&
              this.resetDocumentProgress();
            for (let e of i.openOperations.slice(0, U)) {
              let n = k(e);
              if (!n || n.phase !== `begin` || n.spanId === void 0) {
                this.dropped++;
                continue;
              }
              this.observeSpan(j(n, e, t));
            }
            let a = !0;
            if (Array.isArray(i.progress)) {
              let e = this.progressDropped;
              for (let e of i.progress.slice(0, W)) this.mergeProgress(e, t);
              (i.progress.length > W && this.markProgressDropped(),
                (a = e === this.progressDropped));
            }
            if (
              Number.isSafeInteger(i.progressDropped) &&
              i.progressDropped > 0
            ) {
              this.progressDropped = Math.max(
                this.progressDropped,
                i.progressDropped,
              );
              let e =
                typeof i.runnerId == `string` &&
                X.test(i.runnerId) &&
                (this.progressLoss.has(i.runnerId) ||
                  this.progressLoss.size < W)
                  ? i.runnerId
                  : ``;
              this.progressLoss.set(
                e,
                Math.max(this.progressLoss.get(e) ?? 0, i.progressDropped),
              );
            }
            let o = k(i.records[0] ?? i.openOperations[0]),
              s = o ? A(o) : `empty`,
              c = this.upstreamDropped.get(s) ?? 0,
              l =
                typeof i.dropped == `number` &&
                Number.isSafeInteger(i.dropped) &&
                i.dropped >= 0
                  ? i.dropped
                  : 0,
              u =
                Math.max(0, i.records.length - V) +
                Math.max(0, i.openOperations.length - U),
              d = Math.min(2 ** 53 - 1, l + u);
            return (
              (this.dropped = Math.min(
                2 ** 53 - 1,
                this.dropped + Math.max(0, d - c),
              )),
              this.upstreamDropped.set(s, Math.max(c, d)),
              this.upstreamDropped.size > 32 &&
                this.upstreamDropped.delete(
                  this.upstreamDropped.keys().next().value,
                ),
              (this.upstreamTruncated ||= i.truncated === !0 || u > 0),
              a
            );
          } catch {
            return (this.dropped++, !1);
          }
        }
        resetDocumentProgress() {
          (this.progress.clear(),
            this.progressSources.clear(),
            this.progressLoss.clear(),
            (this.progressBytes = 0),
            (this.progressDropped = 0),
            this.open.clear(),
            this.completedSpans.clear());
        }
        retainRunner(e) {
          if (!this.retainedRunners.has(e) && this.retainedRunners.size >= W)
            return (this.markProgressDropped(e), () => {});
          this.retainedRunners.set(e, (this.retainedRunners.get(e) ?? 0) + 1);
          let t = !1;
          return () => {
            if (t) return;
            t = !0;
            let n = (this.retainedRunners.get(e) ?? 1) - 1;
            n ? this.retainedRunners.set(e, n) : this.retainedRunners.delete(e);
          };
        }
        snapshot(e = {}) {
          let t = [...this.progress.values()]
              .filter((t) => {
                let n = t.slots.values().next().value;
                return !e.runnerId || !n.runnerId || n.runnerId === e.runnerId;
              })
              .map((e) => {
                let t = [...e.slots.values()],
                  {
                    realm: n,
                    sourceId: r,
                    timeOriginMs: i,
                    documentBootId: a,
                    artifactId: o,
                    runnerId: s,
                    workerGeneration: c,
                    sessionGeneration: l,
                    startupAttempt: u,
                  } = t[0];
                return {
                  context: {
                    realm: n,
                    sourceId: r,
                    timeOriginMs: i,
                    documentBootId: a,
                    artifactId: o,
                    runnerId: s,
                    workerGeneration: c,
                    sessionGeneration: l,
                    startupAttempt: u,
                  },
                  records: t.map(
                    ({
                      realm: e,
                      sourceId: t,
                      timeOriginMs: n,
                      documentBootId: r,
                      artifactId: i,
                      runnerId: a,
                      workerGeneration: o,
                      sessionGeneration: s,
                      startupAttempt: c,
                      ...l
                    }) => l,
                  ),
                  lastSequence: e.lastSequence,
                  coverage: e.coverage,
                };
              }),
            n = e.runnerId
              ? [...M(t, e.runnerId, this.context.documentBootId)].sort(
                  (t, n) =>
                    Number(n.context.runnerId === e.runnerId) -
                    Number(t.context.runnerId === e.runnerId),
                )
              : t,
            r = [],
            i = 2,
            a = 0;
          for (let e of n) {
            let t = JSON.stringify(JSON.stringify(e)).length + 1;
            if (i + t > K) {
              a++;
              continue;
            }
            ((i += t),
              r.push(
                Object.freeze({
                  ...e,
                  context: Object.freeze(e.context),
                  records: Object.freeze(
                    e.records.map((e) => Object.freeze(e)),
                  ),
                }),
              ));
          }
          return Object.freeze({
            schemaVersion: 1,
            observedRealms: Object.freeze([...this.observedRealms]),
            documentBootId: this.context.documentBootId,
            runnerId: e.runnerId,
            progress: Object.freeze(r),
            progressDropped:
              a +
              (e.runnerId
                ? (this.progressLoss.get(e.runnerId) ?? 0) +
                  (this.progressLoss.get(``) ?? 0)
                : this.progressDropped),
            records: Object.freeze(
              e.records === !1 ? [] : this.entries.map((e) => e.record),
            ),
            openOperations: Object.freeze(
              e.records === !1 ? [] : [...this.open.values()],
            ),
            dropped: this.dropped,
            truncated: this.dropped > 0 || this.upstreamTruncated,
          });
        }
        markProgressDropped(e) {
          this.progressDropped++;
          let t =
            e && (this.progressLoss.has(e) || this.progressLoss.size < W)
              ? e
              : ``;
          this.progressLoss.set(t, (this.progressLoss.get(t) ?? 0) + 1);
        }
        observeProgress(e, t, n) {
          let r = D(e);
          if (!r) return;
          let i = A(e),
            a = this.progress.get(i),
            o = a?.slots.get(r);
          if (
            (a && (a.lastSequence = Math.max(a.lastSequence, e.sequence)),
            (o &&
              r === `event_loop` &&
              (o.elapsedMs ?? 0) - (o.budgetMs ?? 0) >=
                (e.elapsedMs ?? 0) - (e.budgetMs ?? 0)) ||
              (o &&
                (r === `first_fault` || Y.has(r)
                  ? o.sequence <= e.sequence
                  : o.sequence >= e.sequence)))
          )
            return;
          n ??= JSON.stringify(e).length;
          let s = n - (o ? JSON.stringify(o).length : 0);
          for (
            ;
            (!a && this.progress.size >= W) || this.progressBytes + s > G;

          ) {
            let t = [...this.progress].find(([e, t]) => {
              let n = t.slots.values().next().value.runnerId;
              return e !== i && n && !this.retainedRunners.has(n);
            });
            if (!t) {
              (this.markProgressDropped(e.runnerId),
                a && (a.coverage = `interrupted`));
              return;
            }
            ((this.progressBytes -= t[1].bytes),
              this.progress.delete(t[0]),
              this.markProgressDropped(
                t[1].slots.values().next().value.runnerId,
              ));
          }
          if (
            (a ||
              ((a = {
                slots: new Map(),
                lastSequence: 0,
                coverage: t,
                bytes: 0,
              }),
              this.progress.set(i, a)),
            a.bytes + s > q || (!o && a.slots.size >= J))
          ) {
            (this.markProgressDropped(e.runnerId),
              (a.coverage = `interrupted`));
            return;
          }
          (a.slots.set(r, Object.freeze(e)),
            (a.lastSequence = Math.max(a.lastSequence, e.sequence)),
            t !== `complete` && (a.coverage = t),
            (a.bytes += s),
            (this.progressBytes += s));
        }
        mergeProgress(e, t) {
          if (!e || typeof e != `object`) {
            this.markProgressDropped();
            return;
          }
          let n = e;
          if (
            !Array.isArray(n.records) ||
            n.records.length === 0 ||
            n.records.length > J ||
            !Number.isSafeInteger(n.lastSequence) ||
            n.lastSequence < 0 ||
            ![`complete`, `interrupted`, `unavailable`].includes(
              n.coverage ?? ``,
            )
          ) {
            this.markProgressDropped();
            return;
          }
          let r = n.records.map((e) => k({ ...n.context, ...e })),
            i = r[0];
          if (
            !i ||
            r.some(
              (e) =>
                !e || A(e) !== A(i) || e.sequence > n.lastSequence || !D(e),
            )
          ) {
            this.markProgressDropped();
            return;
          }
          let a = this.progress.get(A(i));
          if (a && n.lastSequence < a.lastSequence) return;
          let o = this.progressDropped;
          for (let e = 0; e < r.length; e++)
            this.observeProgress(j(r[e], n.records[e], t), n.coverage);
          let s = this.progress.get(A(i));
          s &&
            ((s.lastSequence = Math.max(s.lastSequence, n.lastSequence)),
            (s.coverage =
              this.progressDropped === o ? n.coverage : `interrupted`));
        }
        observeSpan(e) {
          if (e.spanId !== void 0) {
            let t = `${A(e)}:${e.spanId}`;
            if (e.phase === `begin`) {
              if (
                (this.completedSpans.get(t) ?? -1) >= e.sequence ||
                (this.open.get(t)?.sequence ?? -1) >= e.sequence
              )
                return;
              this.open.has(t) || this.open.size < U
                ? this.open.set(t, Object.freeze(e))
                : this.dropped++;
            } else
              (e.phase === `returned` || e.phase === `threw`) &&
                (this.open.delete(t),
                this.completedSpans.set(t, e.sequence),
                this.completedSpans.size > V &&
                  this.completedSpans.delete(
                    this.completedSpans.keys().next().value,
                  ));
          }
        }
        retain(e, t) {
          let n = JSON.stringify(e).length;
          (this.observeProgress(e, t, n),
            this.observedRealms.add(e.realm),
            this.observeSpan(e));
          let r =
            this.entries.length < 8 ||
            (e.fault !== void 0 && !this.entries.some((e) => e.record.fault));
          for (; this.entries.length >= V || this.bytes + n > de; ) {
            let e = this.entries.findIndex((e) => !e.pinned);
            if (e < 0) {
              this.dropped++;
              return;
            }
            ((this.bytes -= this.entries[e].bytes),
              this.entries.splice(e, 1),
              this.dropped++);
          }
          (this.entries.push({ record: Object.freeze(e), bytes: n, pinned: r }),
            (this.bytes += n));
        }
        forward(e) {
          if (this.emit) {
            if (this.emitted++ >= 513) {
              this.dropped++;
              return;
            }
            try {
              this.emit(e);
            } catch {
              this.dropped++;
            }
          }
        }
      }));
  }))();
}
function ve() {
  return (ve = e(() => {
    (E(), Q());
  }))();
}
function $() {
  return ($ = e(() => {
    (n(), ve(), T(), E(), Q());
  }))();
}
export {
  o as _,
  Q as a,
  E as c,
  l as d,
  te as f,
  ne as g,
  d as h,
  ue as i,
  C as l,
  ee as m,
  Z as n,
  k as o,
  g as p,
  le as r,
  oe as s,
  $ as t,
  u,
  s as v,
  r as y,
};
//# sourceMappingURL=frame-9a254b18dbb8.js.map
