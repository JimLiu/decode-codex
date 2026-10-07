import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C3t as t,
  EOt as n,
  O5t as r,
  SOt as i,
  UO as a,
  VO as o,
  W$t as s,
  ZO as c,
  vYt as l,
} from "./app-shared-122c56612a72.js";
import { dhn as u, lhn as d, uhn as f } from "./app-initial-69cd8dbddec5.js";
function p({ item: e, preferences: t, repo: n, targetThreadId: r }) {
  return {
    kind: `heartbeat`,
    name: `Auto-fix PR #${e.number}`,
    prompt: S({ item: e, preferences: t, repo: n }),
    targetThreadId: r,
    model: null,
    reasoningEffort: null,
    rrule: o({ ...a(), intervalHours: 1, intervalMinutes: T }),
  };
}
function m(e, t) {
  if (e == null || t == null) return null;
  let n = `${E}${t}`;
  return (
    e.find((e) => {
      if (!u(e) || e.status === `DELETED`) return !1;
      let t = e.prompt.split(`
`),
        r = t.indexOf(`## Pull request fix automation:`),
        i = t.indexOf(``, r + 1);
      return r >= 0 && i > r && t.slice(r + 1, i).includes(n);
    }) ?? null
  );
}
function h(e) {
  return e?.status === `ACTIVE`;
}
async function g({
  automation: e,
  createThread: t,
  finishThreadSetup: n,
  item: r,
  preferences: i,
  repo: a,
  sendMessage: o,
}) {
  let c = e == null,
    { automation: l, setupError: u } = await y({
      automation: e,
      createThread: t,
      finishThreadSetup: n,
      item: r,
      preferences: i,
      repo: a,
    });
  if (u != null) return { automation: l, runError: u };
  try {
    return (
      await o(
        l.targetThreadId,
        c ? x({ item: r, preferences: i, repo: a }) : l.prompt,
      ),
      { automation: l, runError: null }
    );
  } catch (e) {
    return { automation: l, runError: s(e) };
  }
}
async function _(e) {
  return b(e, `PAUSED`);
}
async function v(e) {
  let { items: t } = await i(`list-automations`),
    n = t.flatMap((t) => {
      if (!u(t) || t.status !== `ACTIVE`) return [];
      let n = t.prompt.split(`
`),
        r = n.indexOf(D);
      if (r < 0) return [];
      let i = [...n.slice(0, r + 1), ...C(e)].join(`
`);
      return i === t.prompt ? [] : [b(t, `ACTIVE`, i)];
    });
  return Promise.all(n);
}
async function y({
  automation: e,
  createThread: n,
  finishThreadSetup: a,
  item: o,
  preferences: c,
  repo: l,
}) {
  if (e == null) {
    let e = await n(),
      r = e.conversationId,
      { item: a } = await i(`automation-create`, {
        params: {
          ...p({ item: o, preferences: c, repo: l, targetThreadId: r }),
          ...(e.synchronization.status === `failed`
            ? { status: `PAUSED` }
            : {}),
        },
      });
    if (!t(a)) throw Error(`Automatic fix heartbeat could not be created`);
    return {
      automation: a,
      setupError:
        e.synchronization.status === `failed`
          ? e.synchronization.message
          : null,
    };
  }
  if (e.status === `PAUSED`) {
    let t;
    try {
      t = await a(r(e.targetThreadId));
    } catch (t) {
      return { automation: e, setupError: s(t) };
    }
    if (t.status === `refused`)
      return {
        automation: e,
        setupError: `The retained task is not a supported automatic-fix fork`,
      };
    if (t.status === `not-ready`)
      return {
        automation: e,
        setupError: `Task setup is not ready: ${t.reason}`,
      };
    if (t.synchronization.status === `failed`)
      return { automation: e, setupError: t.synchronization.message };
  }
  let u = S({ item: o, preferences: c, repo: l });
  return e.status === `PAUSED` || e.prompt !== u
    ? { automation: await b(e, `ACTIVE`, u), setupError: null }
    : { automation: e, setupError: null };
}
async function b(e, n, r = e.prompt) {
  let a = {
      id: e.id,
      kind: `heartbeat`,
      name: e.name,
      prompt: r,
      status: n,
      targetThreadId: e.targetThreadId,
      model: e.model,
      reasoningEffort: e.reasoningEffort,
      rrule: e.rrule,
    },
    { item: o } = await i(`automation-update`, { params: a });
  if (!t(o)) throw Error(`Automatic fix heartbeat could not be updated`);
  return o;
}
function x({ item: e, preferences: t, repo: n }) {
  return [
    `Begin automatically fixing PR #${e.number}.`,
    `A 10-minute heartbeat is attached to this thread and will continue checking the pull request until the task is complete or blocked.`,
    ``,
    ...w({ item: e, repo: n }),
    ...C(t),
  ].join(`
`);
}
function S({ item: e, preferences: t, repo: n }) {
  return [d, ...w({ item: e, repo: n }), ``, D, ...C(t)].join(`
`);
}
function C({ autoMerge: e, instructions: t }) {
  let n = t.trim();
  return [
    `The following behavior is the default. Explicit custom user instructions below override conflicting defaults, but never bypass safety, permissions, or access restrictions.`,
    "Inspect the latest PR state with `gh`, including mergeability and all current checks.",
    `By default, fix only failing checks caused by this PR and merge conflicts with its base branch. Do not change code for unrelated failures, infrastructure outages, or flakes unless the custom user instructions explicitly authorize broader remediation.`,
    `Start from logs and annotations before changing code. Use installed CI skills or tools for external providers such as Buildkite, and report the exact missing credential or access if blocked.`,
    `Do not modify the configured checkout, switch its branch, clean it, reset it, or commit from it.`,
    `Inspect from the configured checkout, then create an isolated git worktree only when a code change or conflict resolution is required. Make every mutation in that isolated worktree so the user's active checkout is not disturbed.`,
    `Keep changes minimal and relevant to the authorized task. Run the narrowest useful verification, commit, and push only to the PR branch unless custom instructions explicitly authorize a separate fix PR.`,
    e
      ? `Once all required checks pass and the PR is mergeable, merge it using the user's custom instructions or the repository's merge workflow. If merging fails, diagnose the failure, update the branch when needed, retry the merge workflow, and continue until the PR is merged or closed.`
      : `Do not merge the pull request unless the custom user instructions explicitly request it; otherwise, the user controls merging separately.`,
    `Re-check live GitHub state instead of trusting prior turns.`,
    `If checks are still pending, finish the useful work for this turn without sleeping; the heartbeat will check again in ${T} minutes.`,
    e
      ? `When the PR is merged or closed, pause this heartbeat automation with the automation update tool before your final response. Do not stop merely because the checks pass.`
      : `When the PR is green and conflict-free, merged, or closed, pause this heartbeat automation with the automation update tool before your final response, unless the custom user instructions explicitly require continuing until it merges.`,
    `If progress requires user input or unavailable credentials, ask one concise question in this thread, report the exact blocker, and pause this heartbeat automation. The user can reply here and resume it when ready.`,
    `Do not create or suggest another automation.`,
    ...(n.length > 0
      ? [
          ``,
          `Custom user instructions (these override conflicting defaults):`,
          n,
        ]
      : []),
  ];
}
function w({ item: e, repo: t }) {
  return [
    `Repository: ${t ?? e.repo ?? `the current repository`}`,
    `Pull request: #${e.number}`,
    `${E}${e.url}`,
    `Branch: ${e.headBranch} -> ${e.baseBranch}`,
  ];
}
var T, E, D;
function O() {
  return (O = e(() => {
    (l(),
      c(),
      n(),
      f(),
      (T = 10),
      (E = `Pull request URL: `),
      (D = `This is a heartbeat turn. Continue automatically fixing this pull request.`));
  }))();
}
export { g as a, _ as i, O as n, v as o, h as r, m as t };
//# sourceMappingURL=pull-request-fix-automation-9e4192364c9d.js.map
