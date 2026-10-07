import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ZRt as t,
  i9t as n,
  nzt as r,
  r9t as i,
} from "./app-shared-122c56612a72.js";
import { ddn as a, fdn as o } from "./app-initial-69cd8dbddec5.js";
async function s(e, t, n) {
  c(e, l[t].started);
  let r;
  try {
    r = await n();
  } catch (n) {
    throw (
      !(n instanceof i) &&
        !(n instanceof Error && n.name === `AbortError`) &&
        c(e, l[t].failed),
      n
    );
  }
  return (c(e, l[t].succeeded), r);
}
async function c(e, t) {
  try {
    await e.get(r).trackCounter(t);
  } catch {}
}
var l;
function u() {
  return (u = e(() => {
    (o(),
      n(),
      t(),
      (l = {
        create: {
          started:
            a.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_CREATE_STARTED,
          succeeded:
            a.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_CREATE_SUCCEEDED,
          failed: a.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_CREATE_FAILED,
        },
        restore: {
          started:
            a.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_RESTORE_STARTED,
          succeeded:
            a.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_RESTORE_SUCCEEDED,
          failed: a.CHATGPT_FILE_LIBRARY_VERSION_HISTORY_COUNTER_RESTORE_FAILED,
        },
      }));
  }))();
}
export { s as n, u as t };
//# sourceMappingURL=version-history-mutation-50182d8212b2.js.map
