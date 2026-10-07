import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  JS as n,
  Nin as r,
  Oin as i,
  Ry as a,
  YS as o,
  cfn as s,
  eln as c,
  sfn as l,
  zy as u,
} from "./app-shared-122c56612a72.js";
import { n as d, t as f } from "./feedback-legal-notice-85c1b33cf6c2.js";
import { n as p, t as m } from "./feedback-form-dialog-6f910adabaa9.js";
function h(e) {
  let t = (0, _.c)(32),
    {
      additionalOptionsEnabled: i,
      browserTabsAvailable: o,
      chatGptConversationAvailable: s,
      initialDetails: c,
      logsAvailable: l,
      documentAvailable: u,
      documentScope: d,
      onClose: p,
      onSubmit: h,
      processMemoryDiagnosticsAvailable: b,
    } = e,
    S = i !== void 0 && i,
    C = s !== void 0 && s,
    w = c === void 0 ? `` : c,
    T = l === void 0 || l,
    E = u !== void 0 && u,
    D = d === void 0 ? `page` : d,
    O = b !== void 0 && b,
    [k, A] = (0, v.useState)(o),
    [j, M] = (0, v.useState)(E),
    [N, P] = (0, v.useState)(T),
    F;
  t[0] !== S ||
  t[1] !== E ||
  t[2] !== k ||
  t[3] !== j ||
  t[4] !== N ||
  t[5] !== h
    ? ((F = (e) => {
        let { details: t, selectedOptionId: n } = e;
        return h({
          classification: n,
          description: t,
          extraTags: void 0,
          includeBrowserTabs: k,
          includeLogs: N,
          ...(E ? { includeDocument: j } : {}),
        });
      }),
      (t[0] = S),
      (t[1] = E),
      (t[2] = k),
      (t[3] = j),
      (t[4] = N),
      (t[5] = h),
      (t[6] = F))
    : (F = t[6]);
  let I;
  t[7] === O ? (I = t[8]) : ((I = O ? x : x.filter(g)), (t[7] = O), (t[8] = I));
  let L = O ? `xxwide` : `wide`,
    R;
  t[9] !== E || t[10] !== D || t[11] !== j
    ? ((R = E
        ? (0, y.jsxs)(n, {
            className: `relative text-codex-description`,
            children: [
              (0, y.jsx)(a, {
                id: `feedback-include-document`,
                checked: j,
                onCheckedChange: M,
              }),
              (0, y.jsx)(`label`, {
                htmlFor: `feedback-include-document`,
                children:
                  D === `thread`
                    ? (0, y.jsx)(r, {
                        id: `feedback.dialog.includeThreadDocuments`,
                        defaultMessage: `Include any thread documents`,
                        description: `Consent to attach all local documents belonging to this thread, including pending edits, to a feedback report. The thread may contain no documents.`,
                      })
                    : (0, y.jsx)(r, {
                        id: `feedback.dialog.includeDocument`,
                        defaultMessage: `Include this document and its current edits`,
                        description: `Consent to attach the currently selected Space document, including unsaved content, to a feedback report`,
                      }),
              }),
            ],
          })
        : null),
      (t[9] = E),
      (t[10] = D),
      (t[11] = j),
      (t[12] = R))
    : (R = t[12]);
  let z;
  t[13] !== C || t[14] !== N || t[15] !== T
    ? ((z = T
        ? (0, y.jsxs)(n, {
            className: `relative text-codex-description`,
            children: [
              (0, y.jsx)(a, {
                id: `feedback-include-logs`,
                checked: N,
                onCheckedChange: P,
              }),
              (0, y.jsx)(`label`, {
                htmlFor: `feedback-include-logs`,
                children: C
                  ? (0, y.jsx)(r, {
                      id: `feedback.dialog.includeChatGptConversationAndDiagnosticLogsLabel`,
                      defaultMessage: `Include this ChatGPT conversation and diagnostic logs`,
                      description: `Label for a checkbox in the feedback form opened from a ChatGPT conversation. When selected, the conversation and diagnostic logs are attached to the feedback report.`,
                    })
                  : (0, y.jsx)(r, {
                      id: `feedback.dialog.includeDiagnosticLogsLabel`,
                      defaultMessage: `Include ChatGPT diagnostic logs`,
                      description: `Label for the checkbox that toggles including diagnostic logs`,
                    }),
              }),
            ],
          })
        : null),
      (t[13] = C),
      (t[14] = N),
      (t[15] = T),
      (t[16] = z))
    : (z = t[16]);
  let B;
  t[17] !== o || t[18] !== k
    ? ((B = o
        ? (0, y.jsxs)(n, {
            className: `relative text-codex-description`,
            children: [
              (0, y.jsx)(a, {
                id: `feedback-include-browser-tabs`,
                checked: k,
                onCheckedChange: A,
              }),
              (0, y.jsx)(`label`, {
                htmlFor: `feedback-include-browser-tabs`,
                children: (0, y.jsx)(r, {
                  id: `feedback.dialog.includeBrowserTabsLabel`,
                  defaultMessage: `Include all browser tabs and browser logs`,
                  description: `Label for the checkbox that toggles including all browser tabs and browser logs`,
                }),
              }),
            ],
          })
        : null),
      (t[17] = o),
      (t[18] = k),
      (t[19] = B))
    : (B = t[19]);
  let V;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, y.jsx)(f, {})), (t[20] = V))
    : (V = t[20]);
  let H;
  t[21] !== R || t[22] !== z || t[23] !== B
    ? ((H = (0, y.jsxs)(y.Fragment, { children: [R, z, B, V] })),
      (t[21] = R),
      (t[22] = z),
      (t[23] = B),
      (t[24] = H))
    : (H = t[24]);
  let U;
  return (
    t[25] !== w ||
    t[26] !== p ||
    t[27] !== L ||
    t[28] !== H ||
    t[29] !== F ||
    t[30] !== I
      ? ((U = (0, y.jsx)(m, {
          freeformFeedbackRequired: !0,
          initialDetails: w,
          onClose: p,
          onSubmit: F,
          options: I,
          size: L,
          belowFreeformContent: H,
        })),
        (t[25] = w),
        (t[26] = p),
        (t[27] = L),
        (t[28] = H),
        (t[29] = F),
        (t[30] = I),
        (t[31] = U))
      : (U = t[31]),
    U
  );
}
function g(e) {
  let { id: t } = e;
  return t !== `high-ram-usage`;
}
var _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((_ = l()),
      (v = s()),
      i(),
      u(),
      o(),
      p(),
      d(),
      (y = c()),
      (b = t({
        bug: {
          id: `feedback.dialog.category.bug`,
          defaultMessage: `Bug`,
          description: `Category label for reporting a bug`,
        },
        badResult: {
          id: `feedback.dialog.category.badResult`,
          defaultMessage: `Bad result`,
          description: `Category label for reporting a bad result`,
        },
        goodResult: {
          id: `feedback.dialog.category.goodResult`,
          defaultMessage: `Good result`,
          description: `Category label for reporting a good result`,
        },
        safetyCheck: {
          id: `feedback.dialog.category.safetyCheck`,
          defaultMessage: `Safety check`,
          description: `Category label for safety-check feedback`,
        },
        researchFailure: {
          id: `feedback.dialog.category.researchFailure`,
          defaultMessage: `Research failure`,
          description: `Category label for reporting failures during research tasks, including refusals, noncompliance, or early stopping`,
        },
        highRamUsage: {
          id: `feedback.dialog.category.highRamUsage`,
          defaultMessage: `High RAM usage`,
          description: `Category label for reporting excessive RAM usage and attaching a process-memory diagnostic report`,
        },
        other: {
          id: `feedback.dialog.category.other`,
          defaultMessage: `Other`,
          description: `Category label for reporting other types of feedback`,
        },
      })),
      (x = [
        { id: `bug`, label: b.bug },
        { id: `bad-result`, label: b.badResult },
        { id: `good-result`, label: b.goodResult },
        { id: `safety_check`, label: b.safetyCheck },
        { id: `research-failure`, label: b.researchFailure },
        { id: `high-ram-usage`, label: b.highRamUsage },
        { id: `other`, label: b.other },
      ]));
  }))();
}
export { S as n, h as t };
//# sourceMappingURL=feedback-submission-dialog-546ac225f938.js.map
