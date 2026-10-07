import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { j5t as t, l8t as n, vYt as r } from "./app-shared-122c56612a72.js";
import { go as i, ho as a } from "./app-initial-69cd8dbddec5.js";
function o(e, r) {
  let a = t(e);
  if (a == null) return null;
  if (a.destination === `review`) {
    let t = i(e);
    return t == null
      ? {
          kind: `error`,
          message: `Invalid PR review link. Provide a PR URL, file path, and positive line number.`,
        }
      : { kind: `pullRequestReview`, target: t };
  }
  if (a.destination === `threads`) {
    let e = n(a.url);
    if (e?.openReview === !0)
      return e.conversationId === r
        ? { kind: `threadReview`, target: e }
        : {
            kind: `error`,
            message: `Review link names a different task. Set threadId to that task to open its review panel.`,
          };
  }
  return {
    kind: `error`,
    message: `This Codex deep link is not supported by panel opens. Use a PR review link or a task link with view=review; use app navigation for other destinations.`,
  };
}
function s() {
  return (s = e(() => {
    (r(), a());
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=panel-deep-link-1a6bc1f4e403.js.map
