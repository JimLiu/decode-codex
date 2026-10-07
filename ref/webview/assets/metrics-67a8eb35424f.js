import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  QMt as r,
  W7t as i,
  cfn as a,
  f7t as o,
  lA as s,
  sA as c,
  tNt as l,
} from "./app-shared-122c56612a72.js";
import { i as u, r as d, t as f } from "./frame-9a254b18dbb8.js";
import { T as p, w as m } from "./speech-f3ae65cfb9da.js";
import { r as h } from "./response-cb6f7c5b2930.js";
function g(e) {
  return y.encode(JSON.stringify(e)).byteLength;
}
function _() {
  try {
    if (typeof globalThis.crypto?.randomUUID == `function`)
      return globalThis.crypto.randomUUID();
  } catch {}
  let e = new Uint8Array(16);
  if (globalThis.crypto?.getRandomValues)
    try {
      globalThis.crypto.getRandomValues(e);
    } catch {
      v(e);
    }
  else v(e);
  ((e[6] = ((e[6] ?? 0) & 15) | 64), (e[8] = ((e[8] ?? 0) & 63) | 128));
  let t = Array.from(e, (e) => e.toString(16).padStart(2, `0`));
  return `${t.slice(0, 4).join(``)}-${t.slice(4, 6).join(``)}-${t.slice(6, 8).join(``)}-${t.slice(8, 10).join(``)}-${t.slice(10).join(``)}`;
}
function v(e) {
  for (let t = 0; t < e.length; t += 1) e[t] = Math.floor(Math.random() * 256);
}
var y;
function b() {
  return (b = e(() => {
    y = new TextEncoder();
  }))();
}
function x(e, t, n = u(t)) {
  let r = n.coverage === `unavailable` ? t.records : n.records,
    i =
      n.coverage === `complete` ||
      (n.coverage === `unavailable` && !t.truncated && t.dropped === 0),
    a = t.runnerId,
    o = r.filter((e) => e.runnerId === a);
  if (e === `frame_timeout`) {
    if (
      r.some(
        (e) =>
          e.operation === `module_load` &&
          e.reason === `runner_module_script_error`,
      )
    )
      return `runner_module_script_error`;
    if (
      r.some(
        (e) =>
          e.operation === `iframe_resource` &&
          e.httpStatus != null &&
          e.httpStatus >= 400,
      )
    )
      return `iframe_http_error`;
    if (
      i &&
      r.some((e) => e.operation === `observer_bootstrap`) &&
      !r.some((e) => e.operation === `module_entry`)
    )
      return `module_entry_unobserved`;
    if (
      i &&
      r.some((e) => e.operation === `iframe_load`) &&
      !r.some((e) => e.operation === `observer_bootstrap`)
    )
      return `iframe_loaded_bootstrap_unobserved`;
    if (
      i &&
      r.some(
        (e) => e.operation === `iframe_create` && e.phase === `returned`,
      ) &&
      !r.some((e) => e.operation === `iframe_load`)
    )
      return `iframe_load_unobserved`;
  }
  if (e === `worker_timeout`) {
    let e = o.find(
        (e) =>
          e.realm === `host` &&
          e.operation === `worker_timer` &&
          e.phase === `fired`,
      ),
      n = o.filter(
        (t) =>
          t.operation === `runner_create` &&
          t.phase === `received` &&
          e != null &&
          t.hostReceivedAtMs != null &&
          t.hostReceivedAtMs > e.localTimeMs,
      );
    if (n.some((e) => e.realm === `worker`))
      return `worker_evidence_after_timeout`;
    if (n.some((e) => e.realm === `iframe`))
      return `iframe_evidence_after_timeout`;
    if (e) {
      let t = o.filter(
        (t) =>
          t.operation === `runner_create` &&
          t.phase === `received` &&
          t.hostReceivedAtMs != null &&
          t.hostReceivedAtMs <= e.localTimeMs,
      );
      if (t.some((e) => e.realm === `worker`))
        return `worker_received_before_timeout`;
      if (t.some((e) => e.realm === `iframe`))
        return `iframe_received_worker_unobserved`;
    }
    let r = o.filter(
      (e) =>
        e.operation === `runner_create` &&
        e.phase === `received` &&
        e.hostReceivedAtMs == null,
    );
    if (r.some((e) => e.realm === `worker`))
      return `worker_receipt_time_unavailable`;
    if (r.some((e) => e.realm === `iframe`))
      return `iframe_receipt_time_unavailable`;
    if (t.postTimeoutCoverage === `frame_disposed`) return `frame_disposed`;
    if (
      t.postTimeoutCoverage === `observation_interrupted` ||
      t.postTimeoutCoverage === `window_shortened`
    )
      return `observation_interrupted`;
    let a =
      (!t.truncated && t.dropped === 0) ||
      o.some(
        (t) =>
          t.realm === `host` &&
          t.operation === `frame_probe` &&
          t.phase === `resolved` &&
          e != null &&
          t.localTimeMs >= e.localTimeMs,
      );
    if (e && i && a && t.observedRealms.includes(`iframe`)) {
      if (t.postTimeout) return `no_receipt_within_window`;
      if (
        o.some(
          (e) =>
            e.realm === `host` &&
            e.operation === `runner_create` &&
            e.phase === `sent`,
        )
      )
        return `iframe_creation_unobserved`;
    }
  }
  if (e === `runtime_error`) {
    let e = o.findLast(
        (e) => e.operation === `quarantine` && e.phase === `decision`,
      )?.reason,
      t = {
        control_unavailable: `supervisor_control_unavailable`,
        probe_healthy_unacknowledged: `supervisor_probe_healthy_unacknowledged`,
        probe_timeout: `supervisor_probe_timeout`,
        peer_probe_timeout: `supervisor_peer_probe_timeout`,
        startup_exhausted: `supervisor_startup_exhausted`,
        worker_restart: `supervisor_worker_restart`,
      };
    if (e && Object.hasOwn(t, e)) return t[e];
    if (
      a &&
      n.coverage !== `unavailable` &&
      o.some(
        (e) =>
          e.realm === `iframe` &&
          e.operation === `error` &&
          e.phase === `reported_error` &&
          e.reason === `worker_start_error`,
      )
    )
      return `supervisor_worker_start_error`;
  }
  return `unknown`;
}
function S(e) {
  let { diagnostics: t, ...n } = e,
    r = (e) => g(JSON.stringify(e)) - 2,
    i = t.records.map(r),
    a = t.openOperations.map(r),
    o = new Set(),
    s = new Set(),
    c =
      g({
        ...n,
        diagnostics_json: JSON.stringify({
          ...t,
          records: [],
          openOperations: [],
          dropped: t.dropped + i.length + a.length,
          truncated: !0,
        }),
      }) + 1,
    l = (e, t, n) => {
      let r = t[e];
      if (r === void 0 || n.has(e)) return;
      let i = r + (n.size === 0 ? 0 : 1);
      c + i <= 32768 && (n.add(e), (c += i));
    };
  l(
    t.records.findIndex((e) => e.fault != null),
    i,
    o,
  );
  for (let e = 0; e < a.length; e++) l(e, a, s);
  for (let e = 0; e < Math.min(8, i.length); e++) l(e, i, o);
  for (let e = i.length - 1; e >= 0; e--) l(e, i, o);
  let u = i.length + a.length - o.size - s.size;
  return {
    ...n,
    diagnostics_json: JSON.stringify({
      ...t,
      records: t.records.filter((e, t) => o.has(t)),
      openOperations: t.openOperations.filter((e, t) => s.has(t)),
      dropped: t.dropped + u,
      truncated: t.truncated || u > 0,
    }),
  };
}
function C({
  metrics: e,
  diagnosticsExpected: t = !1,
  startupReporting: n,
  presentation: r,
}) {
  let i = _(),
    a = new P(e, i),
    o = 0,
    s,
    c,
    l = !1,
    f,
    p,
    m = !1,
    h,
    g = new Set(),
    v = new Set(),
    y = new Set(),
    b = (
      e,
      t = e === `first_snapshot_success`
        ? `snapshot_effect`
        : `failure_observed`,
    ) => {
      if (s == null || !n) return;
      let a = e === `first_snapshot_success`;
      if (a) {
        if (
          c !== `first_snapshot_success` ||
          l ||
          ((l = !0), Math.random() >= A)
        )
          return;
      } else {
        let e = s.failureId ?? `host_error`;
        if (t === `post_timeout`) {
          if (!v.has(e) || y.has(e)) return;
          y.add(e);
        } else {
          if (g.has(e) || g.size >= j) return;
          g.add(e);
        }
      }
      try {
        if (!n.canPublish(e, t)) return;
        let o = d(s, `render_result`, `decision`, { reason: e }),
          l = u(o),
          f = S({
            ...r?.diagnosticContext(),
            render_attempt_id: i,
            failure_id: o.failureId,
            failure_boundary: a ? `unknown` : x(e, o, l),
            summary_coverage: l.coverage,
            observation_window_ms: o.postTimeoutWindowMs,
            observation_elapsed_ms: o.postTimeoutElapsedMs,
            observation_sample_rate: o.postTimeoutSampleRate,
            result: e,
            initial_result: c,
            after_initial_success: !a && c === `first_snapshot_success`,
            report_cutoff: t,
            diagnostics: o,
          });
        if (!n.publish(`DIL startup diagnostics`, f, a)) return;
        if ((r?.recordDiagnosticReport(), !a)) {
          let e = s.failureId ?? `host_error`;
          t !== `post_timeout` && v.add(e);
        }
      } catch {
        n.recordSuppression(e, t, `observer_error`);
      }
    },
    C = () => {
      if (m || !c || c === `first_snapshot_success` || (!p && !t)) return;
      ((m = !0), h && clearTimeout(h));
      let n = `unknown`,
        r = `unavailable`;
      try {
        if (p) {
          let e = u(p);
          ((r = e.coverage), (n = x(c, p, e)));
        }
      } catch {}
      try {
        T(e, `startup.failure_boundary`, {
          result: c,
          last_observed_boundary: n,
          summary_coverage: r,
          observation_window:
            c === `worker_timeout`
              ? p?.postTimeoutWindowMs === 1e4
                ? `extended`
                : `short`
              : `none`,
          observation_status:
            c === `worker_timeout`
              ? (p?.postTimeoutCoverage ?? `unavailable`)
              : `not_applicable`,
        });
      } catch {}
    },
    w = (e) => {
      let n = c === void 0;
      ((c ??= e),
        a.finishRender(e),
        b(e),
        n &&
          e !== `first_snapshot_success` &&
          ((f = s?.failureId),
          (p = s),
          e === `worker_timeout` && (p || t)
            ? (h = setTimeout(
                C,
                Math.min(1e4, Math.max(1e3, p?.postTimeoutWindowMs ?? 1e3)) + M,
              ))
            : C()));
    },
    E = () => a.beginRenderAttempt(),
    D = (e) => {
      (E(), a.recordFailureStage(e), w(e));
    };
  return {
    beginRenderAttempt: E,
    onDiagnostics: (e, t) => {
      s = e;
      let n = e.preReadyFrameRecovery;
      (n && r?.registerFrameRecovery(n, t),
        e.postTimeout &&
          c === `worker_timeout` &&
          e.failureId === f &&
          ((p = e), C(), b(`worker_timeout`, `post_timeout`)));
    },
    onActionResult: (t, n) => {
      T(e, `action.result`, { action_type: t, result: n });
    },
    onFallbackResult: (e, t) => {
      (E(), a.emitFallback(e, t ?? a.currentFailureStage()));
    },
    onTerminalFailure: D,
    onHostRenderFailure: (e) => {
      try {
        s &&= d(s, `host_error`, `threw`, { error: e });
      } catch {}
      D(`host_error`);
    },
    onInitialRenderCommit: () => {
      (E(), w(`first_snapshot_success`));
    },
    onComposition: (e) => {
      a.emitComposition(e);
    },
    onLifecycleEvent: (e) => {
      if (e.kind === `failure`) {
        D(e.stage);
        return;
      }
      (E(), a.recordLifecycleStage(e));
    },
    onSnapshot: (e) => {
      if (!(e.version <= 0 || e.version <= o)) {
        if ((E(), (o = e.version), e.error != null)) {
          let e = a.currentFailureStage() ?? `runtime_error`;
          (a.recordFailureStage(e), w(e));
          return;
        }
        (a.recordHostRender(), w(`first_snapshot_success`));
      }
    },
  };
}
function w() {
  return typeof performance > `u` ? Date.now() : performance.now();
}
function T(e, t, n, r) {
  let i = `${k}.${t}`;
  try {
    e.addAction?.(i, { ...n, ...r });
  } catch {}
  try {
    e.count(i, n);
  } catch {}
}
function E(e, t, n) {
  let r = `${k}.render.composition`,
    i = `${r}.result`;
  try {
    e.addAction?.(
      r,
      n.status === `complete`
        ? {
            client_widget_count: n.componentCounts.get(N) ?? 0,
            contains_svg: (n.componentCounts.get(`svg`) ?? 0) > 0,
            distinct_component_type_count: n.distinctComponentTypeCount,
            image_count: n.componentCounts.get(`image`) ?? 0,
            render_attempt_id: t,
            renderer: n.renderer,
            search_image_count: n.componentCounts.get(`search-image`) ?? 0,
            ...(n.renderer === `frame`
              ? { snapshot_version: n.snapshotVersion }
              : {}),
            status: n.status,
            svg_count: n.componentCounts.get(`svg`) ?? 0,
            total_component_count: n.totalComponentCount,
          }
        : {
            render_attempt_id: t,
            renderer: n.renderer,
            snapshot_version: n.snapshotVersion,
            status: n.status,
          },
    );
  } catch {}
  try {
    e.count(i, { renderer: n.renderer, result: n.status });
  } catch {}
  if (n.status === `complete`) {
    (D(e, `render.total_component_count`, {}, n.totalComponentCount),
      D(
        e,
        `render.distinct_component_type_count`,
        {},
        n.distinctComponentTypeCount,
      ));
    for (let [t, r] of n.componentCounts)
      D(e, `render.component_instances`, { component_type: t }, r);
    try {
      e.count(`${k}.render.contains_svg`, {
        contains_svg: String((n.componentCounts.get(`svg`) ?? 0) > 0),
      });
    } catch {}
  }
}
function D(e, t, n, r) {
  try {
    e.hist(`${k}.${t}`, n, r);
  } catch {}
}
function O(e, t, n, r) {
  try {
    e.hist(`${k}.${t}`, n, r);
  } catch {}
}
var k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (f(),
      b(),
      (k = `chatgpt.model_written_dil.v2`),
      (A = 0.01),
      (j = 3),
      (M = 500),
      (N = `__chatgptClientDefinedWidget`),
      (P = class {
        metrics;
        renderAttemptId;
        attempt = null;
        compositionEmitted = !1;
        constructor(e, t) {
          ((this.metrics = e), (this.renderAttemptId = t));
        }
        beginRenderAttempt() {
          if (this.attempt) return;
          let e = w();
          this.attempt = {
            fallbackEmitted: !1,
            failureStage: null,
            frameState: null,
            lastStage: null,
            lastStageAtMs: e,
            startedAtMs: e,
            terminalEmitted: !1,
          };
        }
        recordLifecycleStage(e) {
          let t = this.attempt;
          t &&
            !t.terminalEmitted &&
            (e.kind === `frame_ready` && t.lastStage == null
              ? ((t.frameState = e.wasReady ? `ready` : `waiting`),
                this.recordStage(`frame_wait`, t))
              : e.kind === `worker_ready` && t.lastStage === `frame_wait`
                ? this.recordStage(`worker_startup`, t)
                : e.kind === `first_snapshot_success` &&
                  t.lastStage === `worker_startup` &&
                  this.recordStage(`program_evaluation`, t));
        }
        recordHostRender() {
          let e = this.attempt;
          e?.lastStage === `program_evaluation` &&
            this.recordStage(`host_render`, e);
        }
        recordStage(e, t) {
          let n = w();
          (O(
            this.metrics,
            `render.stage.latency_ms`,
            { frame_state: t.frameState ?? `waiting`, stage: e },
            Math.max(0, n - t.lastStageAtMs),
          ),
            (t.lastStage = e),
            (t.lastStageAtMs = n));
        }
        recordFailureStage(e) {
          this.attempt && (this.attempt.failureStage = e);
        }
        currentFailureStage() {
          return this.attempt?.failureStage ?? null;
        }
        finishRender(e) {
          let t = this.attempt;
          if (!t || t.terminalEmitted) return;
          t.terminalEmitted = !0;
          let n = { result: e };
          (T(this.metrics, `render.result`, n, {
            render_attempt_id: this.renderAttemptId,
          }),
            O(
              this.metrics,
              `render.latency_ms`,
              n,
              Math.max(0, w() - t.startedAtMs),
            ));
        }
        emitFallback(e, t) {
          let n = this.attempt;
          n &&
            !n.fallbackEmitted &&
            ((n.fallbackEmitted = !0),
            T(this.metrics, `fallback.result`, {
              failure_stage: t ?? `host_error`,
              result: e,
            }));
        }
        emitComposition(e) {
          this.compositionEmitted ||
            ((this.compositionEmitted = !0),
            E(this.metrics, this.renderAttemptId, e));
        }
      }));
  }))();
}
function I(e, t) {
  let n = _(),
    r = !1,
    i = !0,
    a = !1,
    o = !1,
    s = 0,
    c = !1,
    l = !1,
    u = 0,
    d,
    f = `unknown`,
    p = 0,
    m = 0,
    h,
    g = 0,
    v,
    y,
    b = !1,
    x = !1,
    S = !1,
    C = !1,
    w = !1,
    T = !1,
    E = null,
    D,
    O,
    k = new Map(),
    A = `complete`,
    j = () => {
      if (k.size === 0) return;
      let e = [],
        t = 0;
      for (let { initial: n, read: r } of k.values())
        try {
          let i = r ? r() : n;
          i
            ? e.push({
                ...i,
                observation: r
                  ? i.runnerDisposed
                    ? `runner_disposed`
                    : `settlement`
                  : `snapshot`,
              })
            : t++;
        } catch {
          t++;
        }
      return JSON.stringify({
        attempts: e,
        coverage: A,
        unavailableAttempts: t,
      });
    },
    M = (t, n) => {
      try {
        e.count(`chatgpt.model_written_dil.v2.render.${t}`, {
          platform: `web`,
          cohort: f,
          ...n,
        });
      } catch {}
    },
    N = (e, t) => {
      c &&
        !h &&
        ((h = e),
        clearTimeout(y),
        M(`presentation_startup_result`, { result: e, reason: t }));
    },
    P = (r, i, a, u = performance.now()) => {
      if (!c || l) return;
      let d = u - p;
      (h ||
        (d > 5e3
          ? N(`unknown`, `late_observation`)
          : i === `abandon`
            ? N(`abandoned`, a)
            : i === `content` && r !== `unknown`
              ? N(`met`, `content_present`)
              : N(`unknown`, a)),
        (l = !0),
        (o = r === `abandoned` && a === `deselected`),
        clearTimeout(v),
        D?.(),
        (D = void 0),
        (O = void 0),
        M(`presentation_result`, {
          result: r,
          cutoff: i,
          reason: a,
          startup: h ?? `unknown`,
        }));
      try {
        if (t?.enabled()) {
          let e = C || r === `unrecovered` ? 1 : 0.01;
          Math.random() < e &&
            t.reporting.publish(
              `DIL presentation outcome`,
              {
                presentation_id: n,
                result: r,
                reason: a,
                cohort: f,
                report_cutoff: i,
                startup: h,
                elapsed_ms: Math.round(d),
                sample_rate: e,
                diagnostic_reports: s,
                ...(k.size > 0 ? { recovery_summary_json: j() } : {}),
              },
              r !== `unrecovered`,
            );
        }
      } catch {}
      if ((k.clear(), (A = `complete`), i === `content` && r !== `unknown`))
        try {
          e.hist(
            `chatgpt.model_written_dil.v2.render.presentation_first_content_ms`,
            { platform: `web`, cohort: f },
            d,
          );
        } catch {}
    },
    F = (e) => {
      if (!c || l || !i) return;
      let t = performance.now();
      !h && e !== `startup` && t - p > 5e3 && N(`unknown`, `late_observation`);
      let n = e === `startup` ? p + R : m,
        r =
          document.visibilityState === `visible`
            ? t - n > 1e3 || (e === `content` && t > m)
              ? `late_observation`
              : void 0
            : `background`;
      if (r) {
        (e === `startup` && N(`unknown`, r),
          e === `deadline` && P(`unknown`, e, r),
          e === `content` && t > m && P(`unknown`, `deadline`, r));
        return;
      }
      let a = `unknown`,
        o = performance.now();
      try {
        a = b ? `empty` : E && x && g < 64 ? L(E) : `unknown`;
      } catch {
        (e === `startup` && N(`unknown`, `observer_error`),
          e === `deadline` && P(`unknown`, e, `observer_error`));
        return;
      } finally {
        ((g += performance.now() - o),
          g >= 64 && (D?.(), (D = void 0), (O = void 0)));
      }
      if (
        (e === `startup` &&
          (a === `empty` || S
            ? N(`missed`, `content_not_observed`)
            : a !== `present` && N(`unknown`, `output_unobserved`)),
        a === `present`)
      ) {
        let e = performance.now();
        if (e > m) {
          P(`unknown`, `deadline`, `late_observation`);
          return;
        }
        P(
          T || w ? `usable_partial` : C ? `recovered` : `usable`,
          `content`,
          `content_present`,
          e,
        );
      } else
        e === `deadline` &&
          (S
            ? P(`unrecovered`, e, `host_failure`)
            : d === !1
              ? a === `empty`
                ? P(`unrecovered`, e, b ? `root_failure` : `empty_output`)
                : P(
                    `unknown`,
                    e,
                    g >= 64 ? `observer_budget` : `output_unobserved`,
                  )
              : P(`unknown`, e, d ? `streaming_unconfirmed` : `input_pending`));
    },
    I = () => {
      let e = E;
      if (!e || !c || l || !i || g >= 64) return;
      let t = 0,
        n = () => {
          !t &&
            i &&
            !l &&
            g < 64 &&
            (t = requestAnimationFrame(() => {
              ((t = 0), F(`content`));
            }));
        };
      O = n;
      let r = new MutationObserver(n);
      r.observe(e, {
        childList: !0,
        subtree: !0,
        characterData: !0,
        attributes: !0,
        attributeFilter: [`style`, `class`, `hidden`, `aria-hidden`],
      });
      let a = new ResizeObserver(n);
      a.observe(e);
      let o = [`load`, `transitionend`, `animationend`];
      for (let t of o) e.addEventListener(t, n, !0);
      (document.addEventListener(`visibilitychange`, n),
        (D = () => {
          (cancelAnimationFrame(t), r.disconnect(), a.disconnect());
          for (let t of o) e.removeEventListener(t, n, !0);
          document.removeEventListener(`visibilitychange`, n);
        }),
        n());
    },
    V = () => {
      r &&
        i &&
        (!c || o) &&
        (c && (n = _()),
        (c = !0),
        (l = !1),
        (o = !1),
        (h = void 0),
        (g = 0),
        a && (s = 0),
        a && (C = b || w || T),
        (f = d == null ? `unknown` : d ? `streaming` : `nonstreaming`),
        (p = performance.now()),
        (m = p + z),
        M(`presentation_started`, {}),
        (y = setTimeout(() => F(`startup`), R)),
        (v = setTimeout(() => F(`deadline`), z)),
        I(),
        F(`content`));
    };
  return {
    diagnosticContext: () => ({ presentation_id: n, presentation_settled: l }),
    recordDiagnosticReport: () => {
      i && !l && s++;
    },
    registerFrameRecovery: (e, t) => {
      if (!i || l) return;
      let n = `${e.frameId}:${e.runnerId ?? ``}`;
      k.has(n) || k.size < B
        ? k.set(n, { initial: e, read: t })
        : (A = `truncated`);
    },
    setPresented: (e) => {
      i !== e &&
        ((i = e),
        i ? V() : ((a = !0), P(`abandoned`, `abandon`, `deselected`)));
    },
    attach: (e) => {
      let t = ++u;
      return (
        (r = !0),
        (d = e),
        V(),
        () => {
          queueMicrotask(() => {
            t === u && ((r = !1), P(`abandoned`, `abandon`, `unmounted`));
          });
        }
      );
    },
    updateStreaming: (e) => {
      d = e;
    },
    observeRoot: (e) => {
      (D?.(), (D = void 0), (O = void 0), (x = !1), (E = e), I());
    },
    reportRootFailure: (e = !1) => {
      ((b = !0), (x = !1), (S ||= e), (C = !0));
    },
    reportTransientFailure: () => {
      ((C = !0), (w = !0));
    },
    reportCommittedRoot: () => {
      ((x = !0), (b = !1), (S = !1), (w = !1), O?.());
    },
    reportOmittedChild: (e) => {
      ((T = e), (C ||= e));
    },
    onPageHide: () => P(`abandoned`, `abandon`, `page_exit`),
  };
}
function L(e) {
  if (e == null) return `empty`;
  if (!e.isConnected) return `unknown`;
  let t = performance.now(),
    n = document.createTreeWalker(
      e,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    ),
    r = 0;
  for (let e = n.nextNode(); e != null; e = n.nextNode()) {
    if (++r > 4096 || performance.now() - t > 8) return `unknown`;
    let n =
        e.nodeType === Node.TEXT_NODE &&
        e.textContent?.replace(/[\u200B-\u200D\uFEFF]/g, ``).trim(),
      i = e instanceof HTMLImageElement && e.complete && e.naturalWidth > 0;
    if (!n && !i) continue;
    let a = e instanceof Element ? e : e.parentElement;
    if (!a || a.closest(`[hidden]`)) continue;
    let o = document.createRange();
    o.selectNodeContents(e);
    let s = Array.from(
        n ? o.getClientRects() : a.getClientRects(),
        ({ left: e, right: t, top: n, bottom: r }) => ({
          left: e,
          right: t,
          top: n,
          bottom: r,
        }),
      ),
      c = !0;
    for (let e = a; e != null; e = e.parentElement) {
      if (performance.now() - t > 8) return `unknown`;
      let n = getComputedStyle(e);
      if (
        n.display === `none` ||
        n.visibility !== `visible` ||
        n.contentVisibility === `hidden` ||
        n.opacity === `0`
      ) {
        c = !1;
        break;
      }
      let r = n.overflowX === `hidden` || n.overflowX === `clip`,
        i = n.overflowY === `hidden` || n.overflowY === `clip`;
      if (r || i) {
        let t = e.getBoundingClientRect();
        s = s.map((e) => ({
          left: r ? Math.max(e.left, t.left) : e.left,
          right: r ? Math.min(e.right, t.right) : e.right,
          top: i ? Math.max(e.top, t.top) : e.top,
          bottom: i ? Math.min(e.bottom, t.bottom) : e.bottom,
        }));
      }
    }
    if (c && s.some((e) => e.right > e.left && e.bottom > e.top))
      return `present`;
  }
  return e.querySelector(`canvas, iframe, svg, video, input, textarea`)
    ? `unknown`
    : `empty`;
}
var R, z, B;
function V() {
  return (V = e(() => {
    (b(), (R = 5e3), (z = 3e4), (B = 3));
  }))();
}
function H() {
  return (H = e(() => {
    (F(), V(), p(), m(), h(), b());
  }))();
}
function U(e) {
  let t = s(e);
  return {
    count: (e, n) =>
      t.count(`default`, e, { ...n, web_frontend: `codex_webview` }),
    hist: (e, n, r) =>
      t.hist(`default`, e, { ...n, web_frontend: `codex_webview` }, r),
  };
}
function W(e) {
  let t = U(e),
    n = e.get(K);
  return {
    metrics: t,
    diagnosticsEnabled: n,
    render: C({ metrics: t, diagnosticsExpected: n }),
    presentation: I(t),
  };
}
var G, K, q;
function J() {
  return (J = e(() => {
    (H(),
      o(),
      (G = a()),
      c(),
      n(),
      r(),
      (K = i(t, ({ scope: e }) => e.get(l)?.checkGate(`2608972388`) ?? !1)),
      (q = (0, G.createContext)(null)));
  }))();
}
export { H as i, W as n, J as r, q as t };
//# sourceMappingURL=metrics-67a8eb35424f.js.map
