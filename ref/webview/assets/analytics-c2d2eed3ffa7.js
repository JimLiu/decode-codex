import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $Rt as t, ZRt as n } from "./app-shared-122c56612a72.js";
import {
  a as r,
  n as i,
  o as a,
  r as o,
  s,
} from "./chatgpt_tasks-da186264c842.js";
function c(e, { taskId: n, conversationId: a, destination: s, source: c }) {
  t(e, i, {
    type: o.CHATGPT_TASKS_EVENT_TYPE_TASK_OPENED,
    taskId: n,
    conversationId: a,
    openSource: c == null ? void 0 : u[c],
    openDestination:
      s === `conversation`
        ? r.CHATGPT_TASKS_OPEN_DESTINATION_CONVERSATION
        : r.CHATGPT_TASKS_OPEN_DESTINATION_EDITOR,
  });
}
function l(e, n) {
  t(e, i, {
    type: o.CHATGPT_TASKS_EVENT_TYPE_PAGE_VIEWED,
    openSource: n == null ? void 0 : u[n],
    openDestination: r.CHATGPT_TASKS_OPEN_DESTINATION_SCHEDULED_PAGE,
  });
}
var u;
function d() {
  return (d = e(() => {
    (s(),
      n(),
      (u = {
        scheduled_page: a.CHATGPT_TASKS_OPEN_SOURCE_SCHEDULED_PAGE,
        notification: a.CHATGPT_TASKS_OPEN_SOURCE_NOTIFICATION,
        conversation: a.CHATGPT_TASKS_OPEN_SOURCE_CONVERSATION,
        conversation_sidebar: a.CHATGPT_TASKS_OPEN_SOURCE_CONVERSATION_SIDEBAR,
        editor: a.CHATGPT_TASKS_OPEN_SOURCE_EDITOR,
      }));
  }))();
}
export { u as i, l as n, c as r, d as t };
//# sourceMappingURL=analytics-c2d2eed3ffa7.js.map
