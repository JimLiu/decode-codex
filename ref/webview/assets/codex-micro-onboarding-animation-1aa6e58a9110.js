import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  GJt as n,
  KJt as r,
  R7t as i,
  W7t as a,
  ZRt as o,
  f7t as s,
} from "./app-shared-122c56612a72.js";
import {
  Bw as c,
  Gw as l,
  Hw as u,
  Kw as d,
  Uw as f,
  Vw as p,
  Ww as m,
  zw as h,
} from "./app-initial-69cd8dbddec5.js";
function g(e, t, n, r, i) {
  (i === !1 &&
    (t.status === `detected` || t.status === `connected`) &&
    v(e, p.CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_FIRST_DETECTED, r),
    n != null && v(e, y(n), r));
}
function _(
  e,
  { flowId: n, inputMonitoringPermissionState: r, screen: i, step: a },
) {
  t(e, f, {
    flowId: n,
    inputMonitoringPermissionState: C(r),
    screen: S(i),
    stepType: x(a),
  });
}
function v(e, n, r) {
  t(e, c, { connectionTransport: b(r), stepType: n });
}
function y(e) {
  switch (e) {
    case `connected`:
      return p.CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_CONNECTED;
    case `connection-failed`:
      return p.CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_CONNECTION_FAILED;
    case `connection-lost`:
      return p.CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_CONNECTION_LOST;
    case `reconnected`:
      return p.CODEX_MICRO_DEVICE_LIFECYCLE_STEP_TYPE_RECONNECTED;
  }
}
function b(e) {
  switch (e) {
    case `bluetooth`:
      return h.CODEX_MICRO_CONNECTION_TRANSPORT_BLUETOOTH;
    case `usb`:
      return h.CODEX_MICRO_CONNECTION_TRANSPORT_USB;
    case `unknown`:
    case null:
      return h.CODEX_MICRO_CONNECTION_TRANSPORT_UNSPECIFIED;
  }
}
function x(e) {
  switch (e) {
    case `flow-completed`:
      return m.CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_FLOW_COMPLETED;
    case `flow-dismissed`:
      return m.CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_FLOW_DISMISSED;
    case `input-monitoring-permission-granted`:
      return m.CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_INPUT_MONITORING_PERMISSION_GRANTED;
    case `input-monitoring-settings-opened`:
      return m.CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_INPUT_MONITORING_SETTINGS_OPENED;
    case `screen-continued`:
      return m.CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_SCREEN_CONTINUED;
    case `screen-shown`:
      return m.CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_SCREEN_SHOWN;
    case `settings-opened`:
      return m.CODEX_MICRO_ONBOARDING_LIFECYCLE_STEP_TYPE_SETTINGS_OPENED;
  }
}
function S(e) {
  switch (e) {
    case `welcome`:
      return l.CODEX_MICRO_ONBOARDING_SCREEN_WELCOME;
    case `agent-keys`:
      return l.CODEX_MICRO_ONBOARDING_SCREEN_AGENT_KEYS;
    case `command-keys`:
      return l.CODEX_MICRO_ONBOARDING_SCREEN_COMMAND_KEYS;
  }
}
function C(e) {
  switch (e) {
    case `granted`:
      return u.CODEX_MICRO_INPUT_MONITORING_PERMISSION_STATE_GRANTED;
    case `denied`:
      return u.CODEX_MICRO_INPUT_MONITORING_PERMISSION_STATE_DENIED;
    case `unavailable`:
      return u.CODEX_MICRO_INPUT_MONITORING_PERMISSION_STATE_UNAVAILABLE;
    case `not-applicable`:
      return u.CODEX_MICRO_INPUT_MONITORING_PERMISSION_STATE_NOT_APPLICABLE;
  }
}
function w() {
  return (w = e(() => {
    (d(), o());
  }))();
}
function T(e, t) {
  let n = globalThis.performance.now();
  e.set(I, t ? -1 : 0);
  let r = t
    ? null
    : globalThis.setInterval(() => {
        e.set(I, globalThis.performance.now() - n);
      }, k);
  return () => {
    (r != null && globalThis.clearInterval(r), e.set(I, null));
  };
}
function E(e) {
  let t = e === -1,
    n = t ? 0 : e;
  return {
    actionKeycapIds: F.map((e, r) => D(e, n, t ? 0 : (r + 1) * M)),
    agentSlots: P.map((e, r) => ({
      id: r,
      threadKey: null,
      title: null,
      status: D(e, n, t ? 0 : r * j),
      selected: !1,
    })),
  };
}
function D(e, t, n) {
  return e[O((t + n) % A)];
}
function O(e) {
  return e < N[0] ? 0 : e < N[1] ? 1 : e < N[2] ? 2 : 0;
}
var k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      r(),
      (k = 100),
      (A = 12e3),
      (j = 800),
      (M = 700),
      (N = [
        [0.25, 0.33],
        [0.58, 0.66],
        [0.92, 1],
      ].map(([e, t]) => Math.round(((e + t) / 2) * A))),
      (P = [
        [`working`, `awaiting-approval`, `error`],
        [`unread`, `working`, `idle`],
        [`awaiting-approval`, `idle`, `working`],
        [`idle`, `error`, `unread`],
        [`working`, `unread`, `awaiting-response`],
        [`awaiting-response`, `working`, `idle`],
      ]),
      (F = [
        [`FAST`, `PLAY`, `BUG`],
        [`APPR`, `SPLIT`, `SETUP`],
        [`REJ`, `NEW`, `CODEX`],
        [`SPLIT`, `BUG`, `FAST`],
        [`MIC`, `NEW`, `PLAY`],
        [`CODEX`, `APPR`, `SETUP`],
      ]),
      (I = a(n, null)),
      (L = i(n, ({ get: e }) => {
        let t = e(I);
        return t == null ? null : E(t);
      })),
      (R = i(n, ({ get: e }) => e(L)?.agentSlots ?? null)));
  }))();
}
export { T as a, _ as c, z as i, R as n, w as o, E as r, g as s, L as t };
//# sourceMappingURL=codex-micro-onboarding-animation-1aa6e58a9110.js.map
