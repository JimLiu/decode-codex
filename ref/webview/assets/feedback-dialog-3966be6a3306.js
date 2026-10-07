import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  BPt as r,
  Cj as i,
  E_t as a,
  IKt as o,
  RKt as s,
  T_t as c,
  UPt as l,
  YPt as u,
  ZA as d,
  cdn as f,
  eA as p,
  ldn as m,
  vYt as h,
  zPt as g,
} from "./app-shared-122c56612a72.js";
import {
  DS as _,
  FS as v,
  IS as y,
  LS as b,
  N$t as x,
  OS as S,
  RS as C,
  TS as w,
  i_n as T,
  n_n as E,
  wS as D,
} from "./app-initial-69cd8dbddec5.js";
import { n as O, t as k } from "./feedback-submission-dialog-546ac225f938.js";
import { n as A, t as j } from "./feedback-upload-3d54ebd81c83.js";
async function M(e, t, a) {
  let { hostId: o, cwd: l } =
    t == null ? { hostId: c(), cwd: null } : e.get(T, t);
  if (!(await N(e, o, l))) return;
  let d = n.appInfo.get().catch(() => null),
    f = t == null ? null : e.get(i, t),
    p =
      n.workspaceFiles.createTemporaryFile != null &&
      n.workspaceFiles.releaseTemporaryFile != null
        ? S(e, { threadId: t, chatGptConversationId: null, hostId: o })
        : null;
  s(e, k, {
    initialDetails: a,
    browserTabsAvailable: n.debug != null,
    processMemoryDiagnosticsAvailable: n.processMemory != null,
    documentAvailable: p != null,
    documentScope: p?.documentScope,
    onSubmit: async (i) => {
      try {
        let r = (await d) ?? (await n.appInfo.get());
        if (!(await N(e, o, l))) return !1;
        let a = {
          ...i.extraTags,
          feedback_surface: `dots`,
          feedback_title: (0, P.default)(
            `Dots feedback: ${i.description.replace(/\s+/g, ` `).trim()}`,
            { length: 120, omission: `…` },
          ),
        };
        return (
          f != null && (a.turn_id = f),
          A({
            scope: e,
            hostId: o,
            initialCorrelationId: t,
            internalSlackMessage: void 0,
            submit: async () => {
              let n = {
                ...i,
                scope: e,
                appInfo: r,
                hostId: o,
                threadId: t,
                extraTags: a,
                includeDesktopLogArchive: !0,
                includeNativeHostDiagnostics: i.includeLogs,
                captureDocuments: i.includeDocument
                  ? p?.captureDocuments
                  : void 0,
              };
              return (o === `durable` ? await y(e, n) : await C(n)).feedbackId;
            },
          }),
          !0
        );
      } catch (t) {
        return (
          m.error(`Failed to prepare Dots feedback`, {
            safe: {},
            sensitive: { error: t },
          }),
          e.get(u).danger(
            e.get(r).formatMessage({
              id: `feedback.dialog.submitError`,
              defaultMessage: `We couldn't submit your feedback. Please try again in a moment`,
              description: `Toast shown when feedback submission fails`,
            }),
            { errorAnalytics: { toastId: `feedback.dialog.submitError` } },
          ),
          !1
        );
      }
    },
  });
}
async function N(e, t, n) {
  let i = await D(e, t, n);
  return (
    i != null &&
      e.get(u).info(
        e.get(r).formatMessage(
          {
            id: `orbit.feedback.unavailable`,
            defaultMessage: `{reason, select, policy {Your organization has turned off feedback} configuration {Feedback is turned off in your configuration} other {Couldn't verify feedback permissions. Please try again}}`,
            description: `Notice explaining why the Dots feedback form is unavailable`,
          },
          { reason: i },
        ),
      ),
    i == null
  );
}
var P;
function F() {
  return (F = e(() => {
    ((P = t(x(), 1)),
      h(),
      d(),
      o(),
      l(),
      a(),
      w(),
      O(),
      j(),
      b(),
      E(),
      g(),
      _(),
      p(),
      f(),
      v());
  }))();
}
F();
export { M as openOrbitFeedbackDialog };
//# sourceMappingURL=feedback-dialog-3966be6a3306.js.map
