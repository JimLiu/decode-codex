import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ZRt as n,
  oA as r,
  sA as i,
} from "./app-shared-122c56612a72.js";
import {
  i as a,
  n as o,
  r as s,
  s as c,
} from "./chatgpt_tasks-da186264c842.js";
function l(e, n, i, a = `sharing_sheet`, s) {
  (t(e, o, { type: d[n], taskId: i, source: f[a], ...s }),
    e.get(r).count(`default`, `automations.sharing.event`, {
      type: n,
      source: a === `scheduled_page` ? `tasks_page_task_row` : a,
      ...(s?.success == null ? {} : { success: String(s.success) }),
    }));
}
function u(e, n, i, s) {
  (t(e, o, {
    type: p[n],
    source: a.CHATGPT_TASKS_INTERACTION_SOURCE_SHARED_TASK_SHEET,
    sharePostId: i,
    ...s,
  }),
    e.get(r).count(`default`, `automations.sharing.event`, {
      type: n,
      source: `shared_task_sheet`,
      ...(s?.success == null ? {} : { success: String(s.success) }),
    }));
}
var d, f, p;
function m() {
  return (m = e(() => {
    (c(),
      i(),
      n(),
      (d = {
        task_share_button_clicked:
          s.CHATGPT_TASKS_EVENT_TYPE_TASK_SHARE_BUTTON_CLICKED,
        task_share_sheet_viewed:
          s.CHATGPT_TASKS_EVENT_TYPE_TASK_SHARE_SHEET_VIEWED,
        task_share_link_button_clicked:
          s.CHATGPT_TASKS_EVENT_TYPE_TASK_SHARE_LINK_BUTTON_CLICKED,
        task_share_link_created:
          s.CHATGPT_TASKS_EVENT_TYPE_TASK_SHARE_LINK_CREATED,
        task_share_link_refreshed:
          s.CHATGPT_TASKS_EVENT_TYPE_TASK_SHARE_LINK_REFRESHED,
        task_share_link_delete_button_clicked:
          s.CHATGPT_TASKS_EVENT_TYPE_TASK_SHARE_LINK_DELETE_BUTTON_CLICKED,
        task_share_link_deleted:
          s.CHATGPT_TASKS_EVENT_TYPE_TASK_SHARE_LINK_DELETED,
      }),
      (f = {
        site_scheduled_tab: a.CHATGPT_TASKS_INTERACTION_SOURCE_UNSPECIFIED,
        scheduled_page: a.CHATGPT_TASKS_INTERACTION_SOURCE_TASKS_PAGE_TASK_ROW,
        editor: a.CHATGPT_TASKS_INTERACTION_SOURCE_EDITOR,
        sharing_sheet: a.CHATGPT_TASKS_INTERACTION_SOURCE_SHARING_SHEET,
      }),
      (p = {
        shared_task_sheet_viewed:
          s.CHATGPT_TASKS_EVENT_TYPE_SHARED_TASK_SHEET_VIEWED,
        shared_task_save_button_clicked:
          s.CHATGPT_TASKS_EVENT_TYPE_SHARED_TASK_SAVE_BUTTON_CLICKED,
        shared_task_save_submitted:
          s.CHATGPT_TASKS_EVENT_TYPE_SHARED_TASK_SAVE_SUBMITTED,
        shared_task_report_button_clicked:
          s.CHATGPT_TASKS_EVENT_TYPE_SHARED_TASK_REPORT_BUTTON_CLICKED,
      }));
  }))();
}
export { l as n, u as r, m as t };
//# sourceMappingURL=share-analytics-f38cc72f09fc.js.map
