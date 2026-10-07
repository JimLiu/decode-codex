import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  IA as n,
  O5t as r,
  UTt as i,
  Vj as a,
  Wj as o,
  ZA as s,
  aEt as c,
  hj as l,
  vYt as u,
  zPt as d,
} from "./app-shared-122c56612a72.js";
import {
  Ait as f,
  Dit as p,
  Hmn as m,
  Osn as h,
  Trt as g,
  Wmn as _,
  aat as v,
  iat as y,
  jit as b,
  ksn as x,
  wrt as S,
} from "./app-initial-69cd8dbddec5.js";
async function C({
  scope: e,
  environment: i = { type: `same-directory` },
  sourceThreadId: s,
  threadSource: u = `user`,
}) {
  let d = r(s),
    p = e.get(a, d),
    _ = e.get(n, d),
    v = e.get(o, d) ?? (_ == null ? [] : [_]),
    x = e.get(l, d);
  switch (i.type) {
    case `same-directory`: {
      let t = await y(e, p, {
          sourceConversationId: d,
          cwd: _ ?? void 0,
          workspaceRoots: _ == null ? void 0 : v,
          collaborationMode: x,
          threadSource: u,
        }),
        n = t.conversationId;
      return (
        f(e, { sourceConversationId: d, targetConversationId: n }),
        {
          status: `created`,
          synchronization: t.synchronization,
          environment: i,
          sourceThreadId: d,
          threadId: n,
          continuation:
            t.synchronization.status === `complete`
              ? w
              : `The fork exists, but required setup did not finish. Do not fork again or send a follow-up until setup is repaired for this threadId.`,
        }
      );
    }
    case `worktree`: {
      if (_ == null)
        throw Error(
          `Cannot fork into a worktree because the source thread has no current directory.`,
        );
      let n = e.get(t),
        { clientThreadId: r, pendingWorktreeId: i } = m({
          hostId: p,
          label: n.formatMessage(g.forkPendingWorktreeTitle),
          sourceWorkspaceRoot: _,
          sourceWorkspaceRoots: v,
          startingState: { type: `working-tree` },
          localEnvironmentConfigPath: null,
          launchMode: `fork-conversation`,
          projectAssignment: h({
            type: `assignment`,
            assignment: e.get(c)?.[d],
            executionHostId: p,
          }),
          prompt: n.formatMessage(g.forkPendingWorktreePrompt),
          startConversationParamsInput: null,
          sourceConversationId: d,
          sourceCollaborationMode: x,
          targetTurnId: null,
          threadSource: u,
        });
      return (
        b(e, {
          pendingWorktreeId: i,
          sourceConversationId: d,
          sourceWorkspaceRoot: _,
        }),
        {
          status: `queued`,
          environment: { type: `worktree` },
          clientThreadId: r,
          sourceThreadId: d,
          threadId: null,
          continuation: T,
        }
      );
    }
  }
}
var w, T;
function E() {
  return (E = e(() => {
    (u(),
      v(),
      s(),
      p(),
      d(),
      S(),
      i(),
      x(),
      _(),
      (w = `The fork retains the source task's history and may include an interrupted active turn. Send a follow-up message to threadId only if the task requires work to continue there.`),
      (T = `The worktree is being created asynchronously, so no child thread id exists yet. Wait for worktree setup to finish, then send a follow-up message to the child only if the task requires work to continue there.`));
  }))();
}
export { E as n, C as t };
//# sourceMappingURL=threads-fork-dbc3e4c6f0fd.js.map
