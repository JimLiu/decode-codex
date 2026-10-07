import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $k as n,
  ABt as r,
  BBt as i,
  FBt as a,
  Hdn as o,
  IBt as s,
  Kdn as ee,
  LBt as te,
  MBt as c,
  MKt as l,
  NBt as ne,
  Ndn as u,
  PBt as d,
  RBt as re,
  Rdn as ie,
  VBt as f,
  Vdn as p,
  Wdn as m,
  ZRt as h,
  cdn as ae,
  eA as g,
  jBt as _,
  kBt as v,
  ldn as y,
  udn as oe,
  zBt as b,
} from "./app-shared-122c56612a72.js";
import { Ub as se, Wb as ce } from "./app-initial-69cd8dbddec5.js";
function x(e) {
  return J.get(e.node);
}
function le(e) {
  (J.set(e.node, crypto.randomUUID()),
    L({
      scope: e,
      action: a.CODEX_CONVERSATIONAL_ONBOARDING_LIFECYCLE_ACTION_STARTED,
    }));
}
function ue(e, t) {
  L({
    scope: e,
    action: a.CODEX_CONVERSATIONAL_ONBOARDING_LIFECYCLE_ACTION_COMPLETED,
    selectedTask: t,
  });
}
function S(e, t) {
  L({
    scope: e,
    action: a.CODEX_CONVERSATIONAL_ONBOARDING_LIFECYCLE_ACTION_SKIPPED,
    selectedTask: t,
  });
}
function C(e, t) {
  L({
    scope: e,
    action: a.CODEX_CONVERSATIONAL_ONBOARDING_LIFECYCLE_ACTION_FAILED,
    failureKind: d.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_START_FAILED,
    selectedTask: t,
  });
}
function w(e, t) {
  U({
    scope: e,
    accessType: G(t),
    action: v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_STARTED,
    task: t,
  });
}
function T(e, t, n = `task`) {
  U({
    scope: e,
    accessType: G(t),
    action:
      n === `capability`
        ? v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_REQUESTED
        : v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_REQUESTED,
    task: t,
  });
}
function E(e, t, n = `task`) {
  U({
    scope: e,
    accessType: G(t),
    action:
      n === `capability`
        ? v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_COMPLETED
        : v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_COMPLETED,
    task: t,
  });
}
function D(e, t) {
  U({
    scope: e,
    accessType: G(t),
    action: v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_DENIED,
    task: t,
  });
}
function O(e, t) {
  R(
    e,
    t,
    d.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_HOST_SERVICE_UNAVAILABLE,
  );
}
function k(e, t) {
  R(e, t, d.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_PLUGIN_UNAVAILABLE);
}
function A(e, t, n = `task`) {
  R(e, t, d.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_REQUEST_FAILED, n);
}
function j(e, t, n) {
  let r = q.get(e.node);
  (r ?? ((r = new Set()), q.set(e.node, r)),
    !r.has(t) &&
      (r.add(t),
      y.info(`Conversational onboarding plugin task hidden`, {
        safe: { pluginName: n, task: t },
      }),
      k(e, t)));
}
function M(e, t, n) {
  W({
    scope: e,
    action:
      n?.isRevert === !0
        ? c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_REVERT_STARTED
        : c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_STARTED,
    task: t,
  });
}
function N(e, t, n) {
  W({
    scope: e,
    action:
      n?.isRevert === !0
        ? c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_REVERT_COMPLETED
        : c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_COMPLETED,
    task: t,
  });
}
function P(e, t, n) {
  W({
    scope: e,
    action:
      n?.isRevert === !0
        ? c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_REVERT_FAILED
        : c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_FAILED,
    failureKind: d.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_UNSPECIFIED,
    task: t,
  });
}
function F(e, t, n) {
  W({
    scope: e,
    action:
      n?.isRevert === !0
        ? c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_REVERT_FAILED
        : c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_FAILED,
    failureKind: d.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_START_FAILED,
    task: t,
  });
}
function I(e, t) {
  W({
    scope: e,
    action: c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_FAILED,
    failureKind:
      d.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_COMPLETION_MISSING,
    task: t,
  });
}
function de(e, t) {
  W({
    scope: e,
    action: c.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_CANCELLED,
    task: t,
  });
}
function L({ scope: e, action: n, failureKind: r, selectedTask: i }) {
  t(e, s, {
    action: n,
    failureKind: r,
    sourceAttributionId: x(e),
    taskType: i == null ? void 0 : K(i),
  });
}
function R(e, t, n, r = `task`) {
  U({
    scope: e,
    accessType: G(t),
    action:
      r === `capability`
        ? v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_FAILED
        : v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FAILED,
    failureKind: n,
    task: t,
  });
}
function z(e, n) {
  t(e, re, {
    action: te.CODEX_CONVERSATIONAL_ONBOARDING_ROLE_ACTION_SELECTED,
    roleType: n,
    sourceAttributionId: x(e),
  });
}
function B(e, n) {
  t(e, i, {
    action: b.CODEX_CONVERSATIONAL_ONBOARDING_TASK_ACTION_SELECTED,
    sourceAttributionId: x(e),
    taskType: K(n),
  });
}
function V(e, n) {
  t(e, i, {
    action: b.CODEX_CONVERSATIONAL_ONBOARDING_TASK_ACTION_REVERT_CLICKED,
    sourceAttributionId: x(e),
    taskType: K(n),
  });
}
function H(e, t, n, r) {
  U({
    scope: e,
    accessType:
      t === `computer-history`
        ? _.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_COMPUTER_HISTORY
        : _.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_LOCAL_FILES,
    action: {
      requested:
        v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_REQUESTED,
      completed:
        v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_COMPLETED,
      denied: v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_DENIED,
      failed: v.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_FAILED,
    }[n],
    failureKind:
      n === `failed`
        ? (r ?? d.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_REQUEST_FAILED)
        : void 0,
  });
}
function U({ scope: e, accessType: n, action: i, failureKind: a, task: o }) {
  t(e, r, {
    accessType: n,
    action: i,
    failureKind: a,
    sourceAttributionId: x(e),
    taskType: o == null ? void 0 : K(o),
  });
}
function W({ scope: e, action: n, failureKind: r, task: i }) {
  t(e, ne, {
    action: n,
    failureKind: r,
    sourceAttributionId: x(e),
    taskType: K(i),
  });
}
function G(e) {
  switch (e) {
    case `computer_use`:
      return _.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_COMPUTER_USE;
    case `desktop_note`:
      return _.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_DESKTOP;
    case `csv_chart`:
    case `data_science_csv_chart`:
      return _.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_CSV_PICKER;
    case `hold_next_free_hour`:
      return _.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_CALENDAR_APP;
    case `send_message_to_self`:
      return _.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_MESSAGING_APP;
    default:
      return _.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_UNSPECIFIED;
  }
}
function K(e) {
  switch (e) {
    case `computer_use`:
      return f.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_COMPUTER_USE;
    case `desktop_note`:
      return f.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_DESKTOP_NOTE;
    case `csv_chart`:
    case `data_science_csv_chart`:
      return f.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_CSV_CHART;
    case `hold_next_free_hour`:
      return f.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_HOLD_NEXT_FREE_HOUR;
    case `send_message_to_self`:
      return f.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_SEND_MESSAGE_TO_SELF;
    default:
      return f.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_UNSPECIFIED;
  }
}
var q, J;
function Y() {
  return (Y = e(() => {
    (l(), h(), ae(), (q = new WeakMap()), (J = new WeakMap()));
  }))();
}
async function fe({
  scope: e,
  argumentsValue: t,
  conversationId: r,
  hostId: i,
}) {
  let a = n.conversationalOnboarding;
  if (a == null) return null;
  let o = await a.completeTask({
    argumentsValue: t,
    conversationId: r,
    hostId: i,
  });
  return o == null
    ? null
    : (o.completion.outcome === `completed`
        ? N(e, o.selectedTask, { isRevert: o.isRevert })
        : P(e, o.selectedTask, { isRevert: o.isRevert }),
      o.completion);
}
function pe(e) {
  if (
    e.tool !== `complete_conversational_onboarding_task` ||
    e.status !== `completed`
  )
    return null;
  let t;
  if (e.type === `dynamicToolCall`) {
    if (e.namespace !== `codex_app` || e.success !== !0) return null;
    t = e.contentItems?.find((e) => e.type === `inputText`)?.text;
  } else {
    if (e.server !== `codex_app` || e.error != null || e.result == null)
      return null;
    for (let n of e.result.content) {
      let e = Q.safeParse(n);
      if (e.success) {
        t = e.data.text;
        break;
      }
    }
  }
  if (t == null) return null;
  try {
    let e = JSON.parse(t),
      n = Z.safeParse(e);
    return n.success ? n.data.result : null;
  } catch {
    return null;
  }
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    (ce(),
      oe(),
      Y(),
      g(),
      (X = p({ outcome: u(`completed`), url: ee() }).transform((e) => ({
        ...e,
        output: ``,
      }))),
      (Z = p({ accepted: u(!0), result: m([se, X]) })),
      (Q = ie({ type: u(`text`), text: o() })));
  }))();
}
export {
  C,
  B as E,
  S,
  V as T,
  M as _,
  Y as a,
  k as b,
  A as c,
  H as d,
  ue as f,
  F as g,
  I as h,
  x as i,
  T as l,
  N as m,
  $ as n,
  E as o,
  de as p,
  pe as r,
  D as s,
  fe as t,
  w as u,
  O as v,
  le as w,
  z as x,
  j as y,
};
//# sourceMappingURL=conversational-onboarding-task-completion-dynamic-tool-5f5f4049410e.js.map
